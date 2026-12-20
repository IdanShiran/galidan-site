// One dedicated worker per selected TV. The application never receives a
// pairing key. No user-supplied URLs, plaintext fallback or network scans.
'use strict'
function tvAddress(ip) {
  if (
    typeof ip !== 'string' ||
    !/^(?:0|[1-9]\d{0,2})(?:\.(?:0|[1-9]\d{0,2})){3}$/.test(ip)
  )
    return false
  const [a, b, c, d] = ip.split('.').map(Number)
  return (
    [a, b, c, d].every((n) => n < 256) &&
    d > 0 &&
    d < 255 &&
    (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168))
  )
}
async function credential(id, operation = 'get', record) {
  const db = await new Promise((resolve, reject) => {
    const req = indexedDB.open('galidan-webos-v1', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('keys')
    req.onsuccess = () => resolve(req.result)
    req.onerror = req.onblocked = () => reject(Error('storage'))
  })
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(
        'keys',
        operation === 'get' ? 'readonly' : 'readwrite',
      )
      const store = tx.objectStore('keys')
      const req =
        operation === 'put' ? store.put(record, id) : store[operation](id)
      tx.oncomplete = () => resolve(req.result)
      tx.onabort = () => reject(Error('storage'))
    })
  } finally {
    db.close()
  }
}
const buttons = new Set([
  'UP',
  'DOWN',
  'LEFT',
  'RIGHT',
  'ENTER',
  'BACK',
  'HOME',
  'MENU',
  'EXIT',
  'MUTE',
  'PLAYPAUSE',
  'INFO',
  ...'0123456789',
])
const commands = new Map(
  Object.entries({
    louder: 'audio/volumeUp',
    quieter: 'audio/volumeDown',
    next: 'tv/channelUp',
    previous: 'tv/channelDown',
    play: 'media.controls/play',
    pause: 'media.controls/pause',
    rewind: 'media.controls/rewind',
    forward: 'media.controls/fastForward',
    off: 'system/turnOff',
    inputs: 'tv/getExternalInputList',
    apps: 'com.webos.applicationManager/listLaunchPoints',
  }),
)
const permissions = [
  'CONTROL_AUDIO',
  'CONTROL_INPUT_TV',
  'CONTROL_INPUT_MEDIA_PLAYBACK',
  'CONTROL_POWER',
  'CONTROL_MOUSE_AND_KEYBOARD',
  'READ_INPUT_DEVICE_LIST',
  'READ_INSTALLED_APPS',
  'LAUNCH',
]
let started = false,
  closed = false,
  ready = false,
  control,
  pointer,
  deadline,
  heartbeat,
  seq = 0,
  ip,
  storageId,
  known,
  identity,
  muted,
  awaitMute = false
const pending = new Map(),
  choices = new Map()
function emit(type, data = {}) {
  if (!closed) self.postMessage({ type, ...data })
}
function finish(reason) {
  if (closed) return
  emit('failed', { reason })
  closed = true
  clearTimeout(deadline)
  clearInterval(heartbeat)
  for (const task of pending.values()) clearTimeout(task.timer)
  pending.clear()
  pointer?.close()
  control?.close()
}
function limit(ms, reason) {
  clearTimeout(deadline)
  deadline = setTimeout(() => finish(reason), ms)
}
function send(packet) {
  if (closed || control?.readyState !== 1) return
  try {
    control.send(JSON.stringify(packet))
  } catch {
    finish('lost')
  }
}
function request(
  uri,
  payload = {},
  onResult = (ok) => {
    if (!ok) emit('unsupported')
  },
) {
  if (!ready || closed || pending.size >= 40) return
  const id = 'r' + ++seq
  const timer = setTimeout(() => {
    pending.delete(id)
    onResult(false, {})
  }, 4500)
  pending.set(id, { timer, onResult })
  send({ id, type: 'request', uri: 'ssap://' + uri, payload })
}
function audio(value) {
  const v = value?.volumeStatus || value || {}
  const flag = v.muteStatus ?? v.muted ?? v.mute
  if (typeof flag === 'boolean') muted = flag
  const level =
    Number.isInteger(v.volume) && v.volume >= 0 && v.volume <= 100
      ? v.volume
      : undefined
  if (level !== undefined || typeof flag === 'boolean')
    emit('audio', { level, muted })
}
function openPointer(ok, value) {
  let u
  try {
    if (!ok || typeof value.socketPath !== 'string') throw Error()
    u = new URL(value.socketPath)
    // Some firmware advertises the port 3000 pointer resource even over
    // secure SSAP. Reuse its path only on the already selected secure host.
    if (u.hostname !== ip || u.username || u.password || u.hash) throw Error()
    if (u.protocol === 'ws:' && u.port === '3000') {
      u.protocol = 'wss:'
      u.port = '3001'
    }
    if (u.protocol !== 'wss:' || u.port !== '3001') throw Error()
    pointer = new WebSocket(u.href)
  } catch {
    emit('pointer', { enabled: false })
    return
  }
  const timer = setTimeout(() => pointer.close(), 6000)
  pointer.onopen = () => {
    clearTimeout(timer)
    emit('pointer', { enabled: true })
  }
  pointer.onclose = () => {
    clearTimeout(timer)
    emit('pointer', { enabled: false })
  }
  pointer.onerror = () => pointer.close()
}
function active(value) {
  if (ready || closed) return
  const key = value['client-key'] || known?.key
  if (typeof key !== 'string' || !key || key.length > 1024)
    return finish('rejected')
  ready = true
  clearTimeout(deadline)
  emit('ready')
  if (identity)
    credential(storageId, 'put', { identity, key }).catch(() =>
      emit('volatile'),
    )
  else emit('volatile')
  request(
    'com.webos.service.networkinput/getPointerInputSocket',
    {},
    openPointer,
  )
  send({
    type: 'subscribe',
    id: 'volume',
    uri: 'ssap://audio/getVolume',
    payload: {},
  })
  heartbeat = setInterval(
    () =>
      request('audio/getVolume', {}, (ok, v) => {
        if (ok) audio(v)
        else if (!v.error) finish('lost')
      }),
    24000,
  )
}
function register(value) {
  identity =
    typeof value.deviceUUID === 'string' ? value.deviceUUID.slice(0, 200) : ''
  if (known && (!identity || identity !== known.identity))
    return finish('changed')
  limit(40000, 'timeout')
  emit(known ? 'connecting' : 'approval')
  const payload = {
    forcePairing: false,
    pairingType: 'PROMPT',
    manifest: { manifestVersion: 1, appVersion: '1.0', permissions },
  }
  if (known) payload['client-key'] = known.key
  send({ type: 'register', id: 'pair', payload })
}
function receive(event) {
  if (closed || typeof event.data !== 'string' || event.data.length > 2000000)
    return
  let msg
  try {
    msg = JSON.parse(event.data)
  } catch {
    return finish('protocol')
  }
  if (!msg || typeof msg !== 'object') return
  const { type, id } = msg,
    v = msg.payload || {}
  if (!ready) {
    if (type === 'error') return finish('rejected')
    if (identity === undefined) {
      if (type === 'hello') register(v)
      return
    }
    if (type === 'registered') active(v)
    else if (type === 'response' && v.pairingType) emit('approval')
    return
  }
  if (id === 'volume') {
    if (type === 'response') audio(v)
    return
  }
  const task = pending.get(id)
  if (!task) return
  clearTimeout(task.timer)
  pending.delete(id)
  task.onResult(
    type === 'response' && v.returnValue !== false,
    type === 'error' ? { error: true } : v,
  )
}
async function start(m) {
  if (started || !tvAddress(m.ip) || !/^([012]):[a-f0-9-]{36}$/.test(m.id))
    return finish('address')
  started = true
  storageId = self.location.pathname + ':' + m.id
  ip = m.ip
  limit(10000, 'blocked')
  try {
    if (m.forget) {
      await credential(storageId, 'delete')
      clearTimeout(deadline)
      emit('forgot')
      return
    }
    known = await credential(storageId)
  } catch {
    if (m.forget) return finish('storage')
    known = null
  }
  if (closed) return
  try {
    control = new WebSocket('wss://' + ip + ':3001/')
    control.onopen = () => {
      limit(6500, 'protocol')
      send({
        type: 'hello',
        id: 'hello',
        payload: {
          appName: 'Galidan Remote',
          appId: 'io.github.idanshiran.galidan',
        },
      })
    }
    control.onmessage = receive
    control.onclose = () =>
      finish(ready ? 'lost' : identity === undefined ? 'blocked' : 'rejected')
    control.onerror = () => finish(ready ? 'lost' : 'blocked')
  } catch {
    finish('blocked')
  }
}
function selectList(kind, ok, v) {
  const list = kind === 'apps' ? v.launchPoints : v.devices
  if (!ok || !Array.isArray(list)) return emit('unavailable', { kind })
  const options = []
  const allowed = new Set()
  for (const item of list) {
    const id = kind === 'apps' ? item?.id || item?.appId : item?.id
    const name = kind === 'apps' ? item?.title : item?.label
    if (
      !id ||
      typeof id !== 'string' ||
      id.length > 180 ||
      allowed.has(id) ||
      item.visible === false
    )
      continue
    allowed.add(id)
    options.push({
      id,
      name: typeof name === 'string' ? name.slice(0, 70) : id,
    })
    if (options.length >= 150) break
  }
  choices.set(kind, allowed)
  emit('options', { kind, options })
}
function press(m) {
  const key = m.key
  if (!ready || closed) return
  if (key === 'mute' && typeof muted === 'boolean') {
    if (awaitMute) return
    awaitMute = true
    const target = !muted
    request('audio/setMute', { mute: target }, (ok) => {
      awaitMute = false
      if (ok) audio({ muted: target })
      else emit('unsupported')
    })
  } else if (key === 'choose') {
    if (!choices.get(m.kind)?.has(m.value)) return
    if (m.kind === 'apps') request('system.launcher/launch', { id: m.value })
    else request('tv/switchInput', { inputId: m.value })
  } else if (key === 'apps' || key === 'inputs') {
    request(commands.get(key), {}, (ok, v) => selectList(key, ok, v))
  } else if (commands.has(key)) {
    request(commands.get(key), {}, (ok) => {
      if (!ok) emit('unsupported')
      else if (key === 'off') finish('off')
    })
  } else {
    if (pointer?.readyState !== 1) return emit('unsupported')
    let packet
    if (
      key === 'move' &&
      [m.dx, m.dy].every((n) => Number.isInteger(n) && Math.abs(n) <= 100)
    )
      packet = 'type:move\ndx:' + m.dx + '\ndy:' + m.dy + '\ndown:0\n\n'
    else if (key === 'click') packet = 'type:click\n\n'
    else if (key === 'mute' || buttons.has(key))
      packet = 'type:button\nname:' + (key === 'mute' ? 'MUTE' : key) + '\n\n'
    if (packet)
      try {
        pointer.send(packet)
      } catch {
        emit('pointer', { enabled: false })
      }
  }
}
self.onmessage = ({ data: m }) => {
  if (!m || closed) return
  if (m.type === 'start') start(m)
  if (m.type === 'press') press(m)
}
