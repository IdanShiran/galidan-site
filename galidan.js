(() => {
  // node_modules/tslib/tslib.es6.mjs
  function __rest(s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
          t[p[i]] = s[p[i]];
      }
    return t;
  }

  // node_modules/@supabase/auth-js/dist/module/lib/version.js
  var version = "2.120.1";

  // node_modules/@supabase/auth-js/dist/module/lib/constants.js
  var AUTO_REFRESH_TICK_DURATION_MS = 30 * 1e3;
  var AUTO_REFRESH_TICK_THRESHOLD = 3;
  var EXPIRY_MARGIN_MS = AUTO_REFRESH_TICK_THRESHOLD * AUTO_REFRESH_TICK_DURATION_MS;
  var REFRESH_FAILURE_COOLDOWN_MS = 2 * AUTO_REFRESH_TICK_DURATION_MS;
  var GOTRUE_URL = "http://localhost:9999";
  var STORAGE_KEY = "supabase.auth.token";
  var DEFAULT_HEADERS = { "X-Client-Info": `gotrue-js/${version}` };
  var API_VERSION_HEADER_NAME = "X-Supabase-Api-Version";
  var API_VERSIONS = {
    "2024-01-01": {
      timestamp: Date.parse("2024-01-01T00:00:00.0Z"),
      name: "2024-01-01"
    }
  };
  var BASE64URL_REGEX = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i;
  var PKCE_FLOW_ID_PARAM = "sb_flow_id";
  var PKCE_MAX_CONCURRENT_FLOWS = 5;
  var JWKS_TTL = 10 * 60 * 1e3;

  // node_modules/@supabase/auth-js/dist/module/lib/errors.js
  var AuthError = class extends Error {
    constructor(message, status, code) {
      super(message);
      this.__isAuthError = true;
      this.name = "AuthError";
      this.status = status;
      this.code = code;
    }
    toJSON() {
      return {
        name: this.name,
        message: this.message,
        status: this.status,
        code: this.code
      };
    }
  };
  function isAuthError(error) {
    return typeof error === "object" && error !== null && "__isAuthError" in error;
  }
  var AuthApiError = class extends AuthError {
    constructor(message, status, code) {
      super(message, status, code);
      this.name = "AuthApiError";
      this.status = status;
      this.code = code;
    }
  };
  function isAuthApiError(error) {
    return isAuthError(error) && error.name === "AuthApiError";
  }
  var AuthUnknownError = class extends AuthError {
    constructor(message, originalError) {
      super(message);
      this.name = "AuthUnknownError";
      this.originalError = originalError;
    }
  };
  var CustomAuthError = class extends AuthError {
    constructor(message, name, status, code) {
      super(message, status, code);
      this.name = name;
      this.status = status;
    }
  };
  var AuthSessionMissingError = class extends CustomAuthError {
    constructor() {
      super("Auth session missing!", "AuthSessionMissingError", 400, void 0);
    }
  };
  function isAuthSessionMissingError(error) {
    return isAuthError(error) && error.name === "AuthSessionMissingError";
  }
  var AuthInvalidTokenResponseError = class extends CustomAuthError {
    constructor() {
      super("Auth session or user missing", "AuthInvalidTokenResponseError", 500, void 0);
    }
  };
  var AuthInvalidCredentialsError = class extends CustomAuthError {
    constructor(message) {
      super(message, "AuthInvalidCredentialsError", 400, void 0);
    }
  };
  var AuthImplicitGrantRedirectError = class extends CustomAuthError {
    constructor(message, details = null) {
      super(message, "AuthImplicitGrantRedirectError", 500, void 0);
      this.details = null;
      this.details = details;
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
    }
  };
  function isAuthImplicitGrantRedirectError(error) {
    return isAuthError(error) && error.name === "AuthImplicitGrantRedirectError";
  }
  var AuthPKCEGrantCodeExchangeError = class extends CustomAuthError {
    constructor(message, details = null) {
      super(message, "AuthPKCEGrantCodeExchangeError", 500, void 0);
      this.details = null;
      this.details = details;
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
    }
  };
  var AuthPKCECodeVerifierMissingError = class extends CustomAuthError {
    constructor() {
      super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.", "AuthPKCECodeVerifierMissingError", 400, "pkce_code_verifier_not_found");
    }
  };
  var AuthRetryableFetchError = class extends CustomAuthError {
    constructor(message, status) {
      super(message, "AuthRetryableFetchError", status, void 0);
    }
  };
  function isAuthRetryableFetchError(error) {
    return isAuthError(error) && error.name === "AuthRetryableFetchError";
  }
  var AuthRefreshDiscardedError = class extends CustomAuthError {
    constructor(message = "Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)") {
      super(message, "AuthRefreshDiscardedError", 409, void 0);
    }
  };
  function isAuthRefreshDiscardedError(error) {
    return isAuthError(error) && error.name === "AuthRefreshDiscardedError";
  }
  var AuthWeakPasswordError = class extends CustomAuthError {
    constructor(message, status, reasons) {
      super(message, "AuthWeakPasswordError", status, "weak_password");
      this.reasons = reasons;
    }
    toJSON() {
      return Object.assign(Object.assign({}, super.toJSON()), { reasons: this.reasons });
    }
  };
  var AuthInvalidJwtError = class extends CustomAuthError {
    constructor(message) {
      super(message, "AuthInvalidJwtError", 400, "invalid_jwt");
    }
  };

  // node_modules/@supabase/auth-js/dist/module/lib/base64url.js
  var TO_BASE64URL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split("");
  var IGNORE_BASE64URL = " 	\n\r=".split("");
  var FROM_BASE64URL = (() => {
    const charMap = new Array(128);
    for (let i = 0; i < charMap.length; i += 1) {
      charMap[i] = -1;
    }
    for (let i = 0; i < IGNORE_BASE64URL.length; i += 1) {
      charMap[IGNORE_BASE64URL[i].charCodeAt(0)] = -2;
    }
    for (let i = 0; i < TO_BASE64URL.length; i += 1) {
      charMap[TO_BASE64URL[i].charCodeAt(0)] = i;
    }
    return charMap;
  })();
  function byteToBase64URL(byte, state2, emit) {
    if (byte !== null) {
      state2.queue = state2.queue << 8 | byte;
      state2.queuedBits += 8;
      while (state2.queuedBits >= 6) {
        const pos = state2.queue >> state2.queuedBits - 6 & 63;
        emit(TO_BASE64URL[pos]);
        state2.queuedBits -= 6;
      }
    } else if (state2.queuedBits > 0) {
      state2.queue = state2.queue << 6 - state2.queuedBits;
      state2.queuedBits = 6;
      while (state2.queuedBits >= 6) {
        const pos = state2.queue >> state2.queuedBits - 6 & 63;
        emit(TO_BASE64URL[pos]);
        state2.queuedBits -= 6;
      }
    }
  }
  function byteFromBase64URL(charCode, state2, emit) {
    const bits = FROM_BASE64URL[charCode];
    if (bits > -1) {
      state2.queue = state2.queue << 6 | bits;
      state2.queuedBits += 6;
      while (state2.queuedBits >= 8) {
        emit(state2.queue >> state2.queuedBits - 8 & 255);
        state2.queuedBits -= 8;
      }
    } else if (bits === -2) {
      return;
    } else {
      throw new Error(`Invalid Base64-URL character "${String.fromCharCode(charCode)}"`);
    }
  }
  function stringFromBase64URL(str) {
    const conv = [];
    const utf8Emit = (codepoint) => {
      conv.push(String.fromCodePoint(codepoint));
    };
    const utf8State = {
      utf8seq: 0,
      codepoint: 0
    };
    const b64State = { queue: 0, queuedBits: 0 };
    const byteEmit = (byte) => {
      stringFromUTF8(byte, utf8State, utf8Emit);
    };
    for (let i = 0; i < str.length; i += 1) {
      byteFromBase64URL(str.charCodeAt(i), b64State, byteEmit);
    }
    return conv.join("");
  }
  function codepointToUTF8(codepoint, emit) {
    if (codepoint <= 127) {
      emit(codepoint);
      return;
    } else if (codepoint <= 2047) {
      emit(192 | codepoint >> 6);
      emit(128 | codepoint & 63);
      return;
    } else if (codepoint <= 65535) {
      emit(224 | codepoint >> 12);
      emit(128 | codepoint >> 6 & 63);
      emit(128 | codepoint & 63);
      return;
    } else if (codepoint <= 1114111) {
      emit(240 | codepoint >> 18);
      emit(128 | codepoint >> 12 & 63);
      emit(128 | codepoint >> 6 & 63);
      emit(128 | codepoint & 63);
      return;
    }
    throw new Error(`Unrecognized Unicode codepoint: ${codepoint.toString(16)}`);
  }
  function stringToUTF8(str, emit) {
    for (let i = 0; i < str.length; i += 1) {
      let codepoint = str.charCodeAt(i);
      if (codepoint > 55295 && codepoint <= 56319) {
        const highSurrogate = (codepoint - 55296) * 1024 & 65535;
        const lowSurrogate = str.charCodeAt(i + 1) - 56320 & 65535;
        codepoint = (lowSurrogate | highSurrogate) + 65536;
        i += 1;
      }
      codepointToUTF8(codepoint, emit);
    }
  }
  function stringFromUTF8(byte, state2, emit) {
    if (state2.utf8seq === 0) {
      if (byte <= 127) {
        emit(byte);
        return;
      }
      for (let leadingBit = 1; leadingBit < 6; leadingBit += 1) {
        if ((byte >> 7 - leadingBit & 1) === 0) {
          state2.utf8seq = leadingBit;
          break;
        }
      }
      if (state2.utf8seq === 2) {
        state2.codepoint = byte & 31;
      } else if (state2.utf8seq === 3) {
        state2.codepoint = byte & 15;
      } else if (state2.utf8seq === 4) {
        state2.codepoint = byte & 7;
      } else {
        throw new Error("Invalid UTF-8 sequence");
      }
      state2.utf8seq -= 1;
    } else if (state2.utf8seq > 0) {
      if (byte <= 127) {
        throw new Error("Invalid UTF-8 sequence");
      }
      state2.codepoint = state2.codepoint << 6 | byte & 63;
      state2.utf8seq -= 1;
      if (state2.utf8seq === 0) {
        emit(state2.codepoint);
      }
    }
  }
  function base64UrlToUint8Array(str) {
    const result = [];
    const state2 = { queue: 0, queuedBits: 0 };
    const onByte = (byte) => {
      result.push(byte);
    };
    for (let i = 0; i < str.length; i += 1) {
      byteFromBase64URL(str.charCodeAt(i), state2, onByte);
    }
    return new Uint8Array(result);
  }
  function stringToUint8Array(str) {
    const result = [];
    stringToUTF8(str, (byte) => result.push(byte));
    return new Uint8Array(result);
  }
  function bytesToBase64URL(bytes2) {
    const result = [];
    const state2 = { queue: 0, queuedBits: 0 };
    const onChar = (char) => {
      result.push(char);
    };
    bytes2.forEach((byte) => byteToBase64URL(byte, state2, onChar));
    byteToBase64URL(null, state2, onChar);
    return result.join("");
  }

  // node_modules/@supabase/auth-js/dist/module/lib/helpers.js
  function expiresAt(expiresIn) {
    const timeNow = Math.round(Date.now() / 1e3);
    return timeNow + expiresIn;
  }
  function generateCallbackId() {
    return /* @__PURE__ */ Symbol("auth-callback");
  }
  var isBrowser = () => typeof window !== "undefined" && typeof document !== "undefined";
  var localStorageWriteTests = {
    tested: false,
    writable: false
  };
  var supportsLocalStorage = () => {
    if (!isBrowser()) {
      return false;
    }
    try {
      if (typeof globalThis.localStorage !== "object") {
        return false;
      }
    } catch (e) {
      return false;
    }
    if (localStorageWriteTests.tested) {
      return localStorageWriteTests.writable;
    }
    const randomKey = `lswt-${Math.random()}${Math.random()}`;
    try {
      globalThis.localStorage.setItem(randomKey, randomKey);
      globalThis.localStorage.removeItem(randomKey);
      localStorageWriteTests.tested = true;
      localStorageWriteTests.writable = true;
    } catch (e) {
      localStorageWriteTests.tested = true;
      localStorageWriteTests.writable = false;
    }
    return localStorageWriteTests.writable;
  };
  function parseParametersFromURL(href) {
    const result = {};
    const url = new URL(href);
    if (url.hash && url.hash[0] === "#") {
      try {
        const hashSearchParams = new URLSearchParams(url.hash.substring(1));
        hashSearchParams.forEach((value, key) => {
          result[key] = value;
        });
      } catch (_e) {
      }
    }
    url.searchParams.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  }
  var resolveFetch = (customFetch) => {
    if (customFetch) {
      return (...args) => customFetch(...args);
    }
    return (...args) => fetch(...args);
  };
  var looksLikeFetchResponse = (maybeResponse) => {
    return typeof maybeResponse === "object" && maybeResponse !== null && "status" in maybeResponse && "ok" in maybeResponse && "json" in maybeResponse && typeof maybeResponse.json === "function";
  };
  var setItemAsync = async (storage, key, data2) => {
    await storage.setItem(key, JSON.stringify(data2));
  };
  var getItemAsync = async (storage, key) => {
    const value = await storage.getItem(key);
    if (!value) {
      return null;
    }
    try {
      return JSON.parse(value);
    } catch (_a) {
      return null;
    }
  };
  var removeItemAsync = async (storage, key) => {
    await storage.removeItem(key);
  };
  var Deferred = class _Deferred {
    constructor() {
      ;
      this.promise = new _Deferred.promiseConstructor((res, rej) => {
        ;
        this.resolve = res;
        this.reject = rej;
      });
    }
  };
  Deferred.promiseConstructor = Promise;
  function decodeJWT(token) {
    const parts = token.split(".");
    if (parts.length !== 3) {
      throw new AuthInvalidJwtError("Invalid JWT structure");
    }
    for (let i = 0; i < parts.length; i++) {
      if (!BASE64URL_REGEX.test(parts[i])) {
        throw new AuthInvalidJwtError("JWT not in base64url format");
      }
    }
    let header;
    let payload;
    try {
      header = JSON.parse(stringFromBase64URL(parts[0]));
      payload = JSON.parse(stringFromBase64URL(parts[1]));
    } catch (_a) {
      throw new AuthInvalidJwtError("JWT header or payload is not valid JSON");
    }
    const data2 = {
      header,
      payload,
      signature: base64UrlToUint8Array(parts[2]),
      raw: {
        header: parts[0],
        payload: parts[1]
      }
    };
    return data2;
  }
  async function sleep(time) {
    return await new Promise((accept) => {
      setTimeout(() => accept(null), time);
    });
  }
  function retryable(fn, isRetryable) {
    const promise = new Promise((accept, reject) => {
      ;
      (async () => {
        for (let attempt = 0; attempt < Infinity; attempt++) {
          try {
            const result = await fn(attempt);
            if (!isRetryable(attempt, null, result)) {
              accept(result);
              return;
            }
          } catch (e) {
            if (!isRetryable(attempt, e)) {
              reject(e);
              return;
            }
          }
        }
      })();
    });
    return promise;
  }
  function dec2hex(dec) {
    return ("0" + dec.toString(16)).substr(-2);
  }
  function generatePKCEVerifier() {
    const verifierLength = 56;
    const array = new Uint32Array(verifierLength);
    if (typeof crypto === "undefined") {
      const charSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
      const charSetLen = charSet.length;
      let verifier = "";
      for (let i = 0; i < verifierLength; i++) {
        verifier += charSet.charAt(Math.floor(Math.random() * charSetLen));
      }
      return verifier;
    }
    crypto.getRandomValues(array);
    return Array.from(array, dec2hex).join("");
  }
  async function sha256(randomString) {
    const encoder = new TextEncoder();
    const encodedData = encoder.encode(randomString);
    const hash = await crypto.subtle.digest("SHA-256", encodedData);
    const bytes2 = new Uint8Array(hash);
    return Array.from(bytes2).map((c) => String.fromCharCode(c)).join("");
  }
  async function generatePKCEChallenge(verifier) {
    const hasCryptoSupport = typeof crypto !== "undefined" && typeof crypto.subtle !== "undefined" && typeof TextEncoder !== "undefined";
    if (!hasCryptoSupport) {
      console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256.");
      return verifier;
    }
    const hashed = await sha256(verifier);
    return btoa(hashed).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  var PKCE_FLOW_ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/;
  function validatePKCEFlowId(flowId) {
    return typeof flowId === "string" && PKCE_FLOW_ID_PATTERN.test(flowId) ? flowId : null;
  }
  function generatePKCEFlowId() {
    if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
      const bytes2 = new Uint8Array(16);
      crypto.getRandomValues(bytes2);
      return Array.from(bytes2, dec2hex).join("");
    }
    let flowId = "";
    for (let i = 0; i < 32; i++) {
      flowId += Math.floor(Math.random() * 16).toString(16);
    }
    return flowId;
  }
  var pkceVerifierSlotKey = (storageKey, flowId) => `${storageKey}-flow-${flowId}-code-verifier`;
  var pkceFlowIndexKey = (storageKey) => `${storageKey}-flows-code-verifier`;
  async function getPKCEFlowIndex(storage, storageKey) {
    const index = await getItemAsync(storage, pkceFlowIndexKey(storageKey));
    return Array.isArray(index) ? index.filter((id2) => validatePKCEFlowId(id2) !== null) : [];
  }
  async function storePKCEVerifier(storage, storageKey, flowId, verifier, onEvictFlow) {
    await setItemAsync(storage, pkceVerifierSlotKey(storageKey, flowId), verifier);
    const index = (await getPKCEFlowIndex(storage, storageKey)).filter((id2) => id2 !== flowId);
    index.push(flowId);
    while (index.length > PKCE_MAX_CONCURRENT_FLOWS) {
      const evicted = index.shift();
      await removeItemAsync(storage, pkceVerifierSlotKey(storageKey, evicted));
      onEvictFlow === null || onEvictFlow === void 0 ? void 0 : onEvictFlow(evicted);
    }
    await setItemAsync(storage, pkceFlowIndexKey(storageKey), index);
    await setItemAsync(storage, `${storageKey}-code-verifier`, verifier);
  }
  async function retrievePKCEVerifier(storage, storageKey, flowId) {
    if (flowId) {
      const verifier2 = await getItemAsync(storage, pkceVerifierSlotKey(storageKey, flowId));
      return { verifier: typeof verifier2 === "string" ? verifier2 : null, flowId };
    }
    const verifier = await getItemAsync(storage, `${storageKey}-code-verifier`);
    return { verifier: typeof verifier === "string" ? verifier : null, flowId: null };
  }
  async function removePKCEVerifier(storage, storageKey, flowId) {
    const legacyKey = `${storageKey}-code-verifier`;
    if (!flowId) {
      await removeItemAsync(storage, legacyKey);
      return;
    }
    const slotKey = pkceVerifierSlotKey(storageKey, flowId);
    const slotValue = await getItemAsync(storage, slotKey);
    await removeItemAsync(storage, slotKey);
    const index = await getPKCEFlowIndex(storage, storageKey);
    const remaining = index.filter((id2) => id2 !== flowId);
    if (remaining.length !== index.length) {
      if (remaining.length > 0) {
        await setItemAsync(storage, pkceFlowIndexKey(storageKey), remaining);
      } else {
        await removeItemAsync(storage, pkceFlowIndexKey(storageKey));
      }
    }
    if (slotValue != null && slotValue === await getItemAsync(storage, legacyKey)) {
      await removeItemAsync(storage, legacyKey);
    }
  }
  async function removeAllPKCEVerifiers(storage, storageKey) {
    const index = await getPKCEFlowIndex(storage, storageKey);
    for (const flowId of index) {
      await removeItemAsync(storage, pkceVerifierSlotKey(storageKey, flowId));
    }
    await removeItemAsync(storage, pkceFlowIndexKey(storageKey));
    await removeItemAsync(storage, `${storageKey}-code-verifier`);
  }
  function appendFlowIdToRedirectTo(redirectTo, flowId) {
    const hashIndex = redirectTo.indexOf("#");
    let base2 = hashIndex === -1 ? redirectTo : redirectTo.slice(0, hashIndex);
    const fragment = hashIndex === -1 ? "" : redirectTo.slice(hashIndex);
    const queryIndex = base2.indexOf("?");
    if (queryIndex !== -1) {
      const path = base2.slice(0, queryIndex);
      const remaining = base2.slice(queryIndex + 1).split("&").filter((pair) => pair !== "" && pair !== PKCE_FLOW_ID_PARAM && !pair.startsWith(`${PKCE_FLOW_ID_PARAM}=`));
      base2 = remaining.length > 0 ? `${path}?${remaining.join("&")}` : path;
    }
    const separator = base2.includes("?") ? "&" : "?";
    return `${base2}${separator}${PKCE_FLOW_ID_PARAM}=${encodeURIComponent(flowId)}${fragment}`;
  }
  async function getCodeChallengeAndMethod(storage, storageKey, isPasswordRecovery = false, onEvictFlow) {
    const codeVerifier = generatePKCEVerifier();
    let storedCodeVerifier = codeVerifier;
    if (isPasswordRecovery) {
      storedCodeVerifier += "/recovery";
    }
    const flowId = generatePKCEFlowId();
    await storePKCEVerifier(storage, storageKey, flowId, storedCodeVerifier, onEvictFlow);
    const codeChallenge = await generatePKCEChallenge(codeVerifier);
    const codeChallengeMethod = codeVerifier === codeChallenge ? "plain" : "s256";
    return [codeChallenge, codeChallengeMethod, flowId];
  }
  var API_VERSION_REGEX = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
  function parseResponseAPIVersion(response) {
    const apiVersion = response.headers.get(API_VERSION_HEADER_NAME);
    if (!apiVersion) {
      return null;
    }
    if (!apiVersion.match(API_VERSION_REGEX)) {
      return null;
    }
    try {
      const date = /* @__PURE__ */ new Date(`${apiVersion}T00:00:00.0Z`);
      return date;
    } catch (_e) {
      return null;
    }
  }
  function validateExp(exp) {
    if (!exp) {
      throw new Error("Missing exp claim");
    }
    const timeNow = Math.floor(Date.now() / 1e3);
    if (exp <= timeNow) {
      throw new Error("JWT has expired");
    }
  }
  function getAlgorithm(alg) {
    switch (alg) {
      case "RS256":
        return {
          name: "RSASSA-PKCS1-v1_5",
          hash: { name: "SHA-256" }
        };
      case "ES256":
        return {
          name: "ECDSA",
          namedCurve: "P-256",
          hash: { name: "SHA-256" }
        };
      default:
        throw new Error("Invalid alg claim");
    }
  }
  var UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function validateUUID(str) {
    if (!UUID_REGEX.test(str)) {
      throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not");
    }
  }
  function assertRecoveryCodesExperimentalEnabled(experimental) {
    if (!experimental.recoveryCodes) {
      throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).");
    }
  }
  function userNotAvailableProxy() {
    const proxyTarget = {};
    return new Proxy(proxyTarget, {
      get: (target, prop) => {
        if (prop === "__isUserNotAvailableProxy") {
          return true;
        }
        if (typeof prop === "symbol") {
          const sProp = prop.toString();
          if (sProp === "Symbol(Symbol.toPrimitive)" || sProp === "Symbol(Symbol.toStringTag)" || sProp === "Symbol(util.inspect.custom)") {
            return void 0;
          }
        }
        throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${prop}" property of the session object is not supported. Please use getUser() instead.`);
      },
      set: (_target, prop) => {
        throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${prop}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`);
      },
      deleteProperty: (_target, prop) => {
        throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${prop}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`);
      }
    });
  }
  function insecureUserWarningProxy(user, suppressWarningRef) {
    return new Proxy(user, {
      get: (target, prop, receiver) => {
        if (prop === "__isInsecureUserWarningProxy") {
          return true;
        }
        if (typeof prop === "symbol") {
          const sProp = prop.toString();
          if (sProp === "Symbol(Symbol.toPrimitive)" || sProp === "Symbol(Symbol.toStringTag)" || sProp === "Symbol(util.inspect.custom)" || sProp === "Symbol(nodejs.util.inspect.custom)") {
            return Reflect.get(target, prop, receiver);
          }
        }
        if (!suppressWarningRef.value && typeof prop === "string") {
          console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server.");
          suppressWarningRef.value = true;
        }
        return Reflect.get(target, prop, receiver);
      }
    });
  }
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // node_modules/@supabase/auth-js/dist/module/lib/fetch.js
  var _getErrorMessage = (err) => {
    if (typeof err === "object" && err !== null) {
      const e = err;
      if (typeof e.msg === "string")
        return e.msg;
      if (typeof e.message === "string")
        return e.message;
      if (typeof e.error_description === "string")
        return e.error_description;
      if (typeof e.error === "string")
        return e.error;
    }
    return JSON.stringify(err);
  };
  var NETWORK_ERROR_CODES = [
    500,
    501,
    502,
    503,
    504,
    520,
    521,
    522,
    523,
    524,
    525,
    526,
    527,
    528,
    529,
    530
  ];
  async function handleError(error) {
    var _a;
    if (!looksLikeFetchResponse(error)) {
      throw new AuthRetryableFetchError(_getErrorMessage(error), 0);
    }
    let data2;
    try {
      data2 = await error.json();
    } catch (e) {
      if (NETWORK_ERROR_CODES.includes(error.status)) {
        throw new AuthRetryableFetchError(error.statusText || `HTTP ${error.status}`, error.status);
      }
      throw new AuthUnknownError(_getErrorMessage(e), e);
    }
    if (NETWORK_ERROR_CODES.includes(error.status)) {
      throw new AuthRetryableFetchError(_getErrorMessage(data2), error.status);
    }
    let errorCode = void 0;
    const responseAPIVersion = parseResponseAPIVersion(error);
    if (responseAPIVersion && responseAPIVersion.getTime() >= API_VERSIONS["2024-01-01"].timestamp && typeof data2 === "object" && data2 && typeof data2.code === "string") {
      errorCode = data2.code;
    } else if (typeof data2 === "object" && data2 && typeof data2.error_code === "string") {
      errorCode = data2.error_code;
    }
    if (!errorCode) {
      if (typeof data2 === "object" && data2 && typeof data2.weak_password === "object" && data2.weak_password && Array.isArray(data2.weak_password.reasons) && data2.weak_password.reasons.length && data2.weak_password.reasons.reduce((a, i) => a && typeof i === "string", true)) {
        throw new AuthWeakPasswordError(_getErrorMessage(data2), error.status, data2.weak_password.reasons);
      }
    } else if (errorCode === "weak_password") {
      throw new AuthWeakPasswordError(_getErrorMessage(data2), error.status, ((_a = data2.weak_password) === null || _a === void 0 ? void 0 : _a.reasons) || []);
    } else if (errorCode === "session_not_found") {
      throw new AuthSessionMissingError();
    }
    throw new AuthApiError(_getErrorMessage(data2), error.status || 500, errorCode);
  }
  var _getRequestParams = (method, options2, parameters, body) => {
    const params = { method, headers: (options2 === null || options2 === void 0 ? void 0 : options2.headers) || {} };
    if (method === "GET") {
      return params;
    }
    params.headers = Object.assign({ "Content-Type": "application/json;charset=UTF-8" }, options2 === null || options2 === void 0 ? void 0 : options2.headers);
    params.body = JSON.stringify(body);
    return Object.assign(Object.assign({}, params), parameters);
  };
  async function _request(fetcher, method, url, options2) {
    var _a;
    const headers = Object.assign({}, options2 === null || options2 === void 0 ? void 0 : options2.headers);
    if (!headers[API_VERSION_HEADER_NAME]) {
      headers[API_VERSION_HEADER_NAME] = API_VERSIONS["2024-01-01"].name;
    }
    if (options2 === null || options2 === void 0 ? void 0 : options2.jwt) {
      headers["Authorization"] = `Bearer ${options2.jwt}`;
    }
    const qs = (_a = options2 === null || options2 === void 0 ? void 0 : options2.query) !== null && _a !== void 0 ? _a : {};
    if (options2 === null || options2 === void 0 ? void 0 : options2.redirectTo) {
      qs["redirect_to"] = options2.redirectTo;
    }
    const queryString = Object.keys(qs).length ? "?" + new URLSearchParams(qs).toString() : "";
    const data2 = await _handleRequest(fetcher, method, url + queryString, {
      headers,
      noResolveJson: options2 === null || options2 === void 0 ? void 0 : options2.noResolveJson
    }, {}, options2 === null || options2 === void 0 ? void 0 : options2.body);
    return (options2 === null || options2 === void 0 ? void 0 : options2.xform) ? options2 === null || options2 === void 0 ? void 0 : options2.xform(data2) : { data: Object.assign({}, data2), error: null };
  }
  async function _handleRequest(fetcher, method, url, options2, parameters, body) {
    const requestParams = _getRequestParams(method, options2, parameters, body);
    let result;
    try {
      result = await fetcher(url, Object.assign({}, requestParams));
    } catch (e) {
      throw new AuthRetryableFetchError(_getErrorMessage(e), 0);
    }
    if (!result.ok) {
      await handleError(result);
    }
    if (options2 === null || options2 === void 0 ? void 0 : options2.noResolveJson) {
      return result;
    }
    try {
      return await result.json();
    } catch (e) {
      await handleError(e);
    }
  }
  function _sessionResponse(data2) {
    var _a;
    let session = null;
    if (hasSession(data2)) {
      session = Object.assign({}, data2);
      if (!data2.expires_at) {
        session.expires_at = expiresAt(data2.expires_in);
      }
    }
    const user = (_a = data2.user) !== null && _a !== void 0 ? _a : typeof (data2 === null || data2 === void 0 ? void 0 : data2.id) === "string" ? data2 : null;
    return { data: { session, user }, error: null };
  }
  function _sessionResponsePassword(data2) {
    const response = _sessionResponse(data2);
    if (!response.error && data2.weak_password && typeof data2.weak_password === "object" && Array.isArray(data2.weak_password.reasons) && data2.weak_password.reasons.length && data2.weak_password.message && typeof data2.weak_password.message === "string" && data2.weak_password.reasons.reduce((a, i) => a && typeof i === "string", true)) {
      response.data.weak_password = data2.weak_password;
    }
    return response;
  }
  function _userResponse(data2) {
    var _a;
    const user = (_a = data2.user) !== null && _a !== void 0 ? _a : data2;
    return { data: { user }, error: null };
  }
  function _ssoResponse(data2) {
    return { data: data2, error: null };
  }
  function _generateLinkResponse(data2) {
    const { action_link, email_otp, hashed_token, redirect_to, verification_type } = data2, rest = __rest(data2, ["action_link", "email_otp", "hashed_token", "redirect_to", "verification_type"]);
    const properties = {
      action_link,
      email_otp,
      hashed_token,
      redirect_to,
      verification_type
    };
    const user = Object.assign({}, rest);
    return {
      data: {
        properties,
        user
      },
      error: null
    };
  }
  function _noResolveJsonResponse(data2) {
    return data2;
  }
  function hasSession(data2) {
    return !!data2.access_token && !!data2.refresh_token && !!data2.expires_in;
  }

  // node_modules/@supabase/auth-js/dist/module/lib/types.js
  var SIGN_OUT_SCOPES = ["global", "local", "others"];

  // node_modules/@supabase/auth-js/dist/module/GoTrueAdminApi.js
  var GoTrueAdminApi = class {
    /**
     * Creates an admin API client that can be used to manage users and OAuth clients.
     *
     * @example Using supabase-js (recommended)
     * ```ts
     * import { createClient } from '@supabase/supabase-js'
     *
     * const supabase = createClient('https://xyzcompany.supabase.co', 'your-secret-key')
     * const { data, error } = await supabase.auth.admin.listUsers()
     * ```
     *
     * @example Standalone import for bundle-sensitive environments
     * ```ts
     * import { GoTrueAdminApi } from '@supabase/auth-js'
     *
     * const admin = new GoTrueAdminApi({
     *   url: 'https://xyzcompany.supabase.co/auth/v1',
     *   headers: { Authorization: `Bearer ${process.env.SUPABASE_SECRET_KEY}` },
     * })
     * ```
     */
    constructor({ url = "", headers = {}, fetch: fetch2, experimental }) {
      this.url = url;
      this.headers = headers;
      this.fetch = resolveFetch(fetch2);
      this.experimental = experimental !== null && experimental !== void 0 ? experimental : {};
      this.mfa = {
        listFactors: this._listFactors.bind(this),
        deleteFactor: this._deleteFactor.bind(this)
      };
      this.oauth = {
        listClients: this._listOAuthClients.bind(this),
        createClient: this._createOAuthClient.bind(this),
        getClient: this._getOAuthClient.bind(this),
        updateClient: this._updateOAuthClient.bind(this),
        deleteClient: this._deleteOAuthClient.bind(this),
        regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this)
      };
      this.customProviders = {
        listProviders: this._listCustomProviders.bind(this),
        createProvider: this._createCustomProvider.bind(this),
        getProvider: this._getCustomProvider.bind(this),
        updateProvider: this._updateCustomProvider.bind(this),
        deleteProvider: this._deleteCustomProvider.bind(this)
      };
      this.passkey = {
        listPasskeys: this._adminListPasskeys.bind(this),
        deletePasskey: this._adminDeletePasskey.bind(this)
      };
    }
    /**
     * Removes a logged-in session.
     * @param jwt A valid, logged-in JWT.
     * @param scope The logout sope.
     *
     * @category Auth
     * @subcategory Auth Admin
     */
    async signOut(jwt, scope2 = SIGN_OUT_SCOPES[0]) {
      if (SIGN_OUT_SCOPES.indexOf(scope2) < 0) {
        throw new Error(`@supabase/auth-js: Parameter scope must be one of ${SIGN_OUT_SCOPES.join(", ")}`);
      }
      try {
        await _request(this.fetch, "POST", `${this.url}/logout?scope=${scope2}`, {
          headers: this.headers,
          jwt,
          noResolveJson: true
        });
        return { data: null, error: null };
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Sends an invite link to an email address.
     * @param email The email address of the user.
     * @param options Additional options to be included when inviting.
     *
     * @category Auth
     * @subcategory Auth Admin
     *
     * @remarks
     * - Sends an invite link to the user's email address.
     * - The `inviteUserByEmail()` method is typically used by administrators to invite users to join the application.
     * - Note that PKCE is not supported when using `inviteUserByEmail`. This is because the browser initiating the invite is often different from the browser accepting the invite which makes it difficult to provide the security guarantees required of the PKCE flow.
     *
     * @example Invite a user
     * ```js
     * const { data, error } = await supabase.auth.admin.inviteUserByEmail('email@example.com')
     * ```
     *
     * @exampleResponse Invite a user
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "example@email.com",
     *       "invited_at": "2024-01-01T00:00:00Z",
     *       "phone": "",
     *       "confirmation_sent_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         "provider": "email",
     *         "providers": [
     *           "email"
     *         ]
     *       },
     *       "user_metadata": {},
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "example@email.com"
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z",
     *       "is_anonymous": false
     *     }
     *   },
     *   "error": null
     * }
     * ```
     */
    async inviteUserByEmail(email, options2 = {}) {
      try {
        return await _request(this.fetch, "POST", `${this.url}/invite`, {
          body: { email, data: options2.data },
          headers: this.headers,
          redirectTo: options2.redirectTo,
          xform: _userResponse
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: { user: null }, error };
        }
        throw error;
      }
    }
    /**
     * Generates email links and OTPs to be sent via a custom email provider.
     * @param params The parameters for generating the link, including the link `type`, the user's `email`, and type-specific options such as `password`, `data`, and `redirectTo`.
     *
     * @category Auth
     * @subcategory Auth Admin
     *
     * @remarks
     * - The following types can be passed into `generateLink()`: `signup`, `magiclink`, `invite`, `recovery`, `email_change_current`, `email_change_new`, `phone_change`.
     * - `generateLink()` only generates the email link for `email_change_email` if the **Secure email change** is enabled in your project's [email auth provider settings](/dashboard/project/_/auth/providers).
     * - `generateLink()` handles the creation of the user for `signup`, `invite` and `magiclink`.
     *
     * @example Generate a signup link
     * ```js
     * const { data, error } = await supabase.auth.admin.generateLink({
     *   type: 'signup',
     *   email: 'email@example.com',
     *   password: 'secret'
     * })
     * ```
     *
     * @exampleResponse Generate a signup link
     * ```json
     * {
     *   "data": {
     *     "properties": {
     *       "action_link": "<LINK_TO_SEND_TO_USER>",
     *       "email_otp": "999999",
     *       "hashed_token": "<HASHED_TOKEN",
     *       "redirect_to": "<REDIRECT_URL>",
     *       "verification_type": "signup"
     *     },
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "email@example.com",
     *       "phone": "",
     *       "confirmation_sent_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         "provider": "email",
     *         "providers": [
     *           "email"
     *         ]
     *       },
     *       "user_metadata": {},
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "email@example.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "email@example.com"
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z",
     *       "is_anonymous": false
     *     }
     *   },
     *   "error": null
     * }
     * ```
     *
     * @example Generate an invite link
     * ```js
     * const { data, error } = await supabase.auth.admin.generateLink({
     *   type: 'invite',
     *   email: 'email@example.com'
     * })
     * ```
     *
     * @example Generate a magic link
     * ```js
     * const { data, error } = await supabase.auth.admin.generateLink({
     *   type: 'magiclink',
     *   email: 'email@example.com'
     * })
     * ```
     *
     * @example Generate a recovery link
     * ```js
     * const { data, error } = await supabase.auth.admin.generateLink({
     *   type: 'recovery',
     *   email: 'email@example.com'
     * })
     * ```
     *
     * @example Generate links to change current email address
     * ```js
     * // generate an email change link to be sent to the current email address
     * const { data, error } = await supabase.auth.admin.generateLink({
     *   type: 'email_change_current',
     *   email: 'current.email@example.com',
     *   newEmail: 'new.email@example.com'
     * })
     *
     * // generate an email change link to be sent to the new email address
     * const { data, error } = await supabase.auth.admin.generateLink({
     *   type: 'email_change_new',
     *   email: 'current.email@example.com',
     *   newEmail: 'new.email@example.com'
     * })
     * ```
     */
    async generateLink(params) {
      try {
        const { options: options2 } = params, rest = __rest(params, ["options"]);
        const body = Object.assign(Object.assign({}, rest), options2);
        if ("newEmail" in rest) {
          body.new_email = rest === null || rest === void 0 ? void 0 : rest.newEmail;
          delete body["newEmail"];
        }
        return await _request(this.fetch, "POST", `${this.url}/admin/generate_link`, {
          body,
          headers: this.headers,
          xform: _generateLinkResponse,
          redirectTo: options2 === null || options2 === void 0 ? void 0 : options2.redirectTo
        });
      } catch (error) {
        if (isAuthError(error)) {
          return {
            data: {
              properties: null,
              user: null
            },
            error
          };
        }
        throw error;
      }
    }
    // User Admin API
    /**
     * Creates a new user.
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     *
     * @category Auth
     * @subcategory Auth Admin
     *
     * @remarks
     * - To confirm the user's email address or phone number, set `email_confirm` or `phone_confirm` to true. Both arguments default to false.
     * - `createUser()` will not send a confirmation email to the user. You can use [`inviteUserByEmail()`](/docs/reference/javascript/auth-admin-inviteuserbyemail) if you want to send them an email invite instead.
     * - If you are sure that the created user's email or phone number is legitimate and verified, you can set the `email_confirm` or `phone_confirm` param to `true`.
     *
     * @example With custom user metadata
     * ```js
     * const { data, error } = await supabase.auth.admin.createUser({
     *   email: 'user@email.com',
     *   password: 'password',
     *   user_metadata: { name: 'Yoda' }
     * })
     * ```
     *
     * @exampleResponse With custom user metadata
     * ```json
     * {
     *   data: {
     *     user: {
     *       id: '1',
     *       aud: 'authenticated',
     *       role: 'authenticated',
     *       email: 'example@email.com',
     *       email_confirmed_at: '2024-01-01T00:00:00Z',
     *       phone: '',
     *       confirmation_sent_at: '2024-01-01T00:00:00Z',
     *       confirmed_at: '2024-01-01T00:00:00Z',
     *       last_sign_in_at: '2024-01-01T00:00:00Z',
     *       app_metadata: {},
     *       user_metadata: {},
     *       identities: [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "1",
     *           "user_id": "1",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": true,
     *             "phone_verified": false,
     *             "sub": "1"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "email@example.com"
     *         },
     *       ],
     *       created_at: '2024-01-01T00:00:00Z',
     *       updated_at: '2024-01-01T00:00:00Z',
     *       is_anonymous: false,
     *     }
     *   }
     *   error: null
     * }
     * ```
     *
     * @example Auto-confirm the user's email
     * ```js
     * const { data, error } = await supabase.auth.admin.createUser({
     *   email: 'user@email.com',
     *   email_confirm: true
     * })
     * ```
     *
     * @example Auto-confirm the user's phone number
     * ```js
     * const { data, error } = await supabase.auth.admin.createUser({
     *   phone: '1234567890',
     *   phone_confirm: true
     * })
     * ```
     */
    async createUser(attributes) {
      try {
        return await _request(this.fetch, "POST", `${this.url}/admin/users`, {
          body: attributes,
          headers: this.headers,
          xform: _userResponse
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: { user: null }, error };
        }
        throw error;
      }
    }
    /**
     * Get a list of users.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     * @param params An object which supports `page` and `perPage` as numbers, to alter the paginated results.
     *
     * @category Auth
     * @subcategory Auth Admin
     *
     * @remarks
     * - Defaults to return 50 users per page.
     *
     * @example Get a page of users
     * ```js
     * const { data: { users }, error } = await supabase.auth.admin.listUsers()
     * ```
     *
     * @example Paginated list of users
     * ```js
     * const { data: { users }, error } = await supabase.auth.admin.listUsers({
     *   page: 1,
     *   perPage: 1000
     * })
     * ```
     */
    async listUsers(params) {
      var _a, _b, _c, _d, _e, _f, _g;
      try {
        const pagination = { nextPage: null, lastPage: 0, total: 0 };
        const response = await _request(this.fetch, "GET", `${this.url}/admin/users`, {
          headers: this.headers,
          noResolveJson: true,
          query: {
            page: (_b = (_a = params === null || params === void 0 ? void 0 : params.page) === null || _a === void 0 ? void 0 : _a.toString()) !== null && _b !== void 0 ? _b : "",
            per_page: (_d = (_c = params === null || params === void 0 ? void 0 : params.perPage) === null || _c === void 0 ? void 0 : _c.toString()) !== null && _d !== void 0 ? _d : ""
          },
          xform: _noResolveJsonResponse
        });
        if (response.error)
          throw response.error;
        const users = await response.json();
        const total = (_e = response.headers.get("x-total-count")) !== null && _e !== void 0 ? _e : 0;
        const links = (_g = (_f = response.headers.get("link")) === null || _f === void 0 ? void 0 : _f.split(",")) !== null && _g !== void 0 ? _g : [];
        if (links.length > 0) {
          links.forEach((link) => {
            const page = parseInt(link.split(";")[0].split("=")[1].substring(0, 1));
            const rel = JSON.parse(link.split(";")[1].split("=")[1]);
            pagination[`${rel}Page`] = page;
          });
          pagination.total = parseInt(total);
        }
        return { data: Object.assign(Object.assign({}, users), pagination), error: null };
      } catch (error) {
        if (isAuthError(error)) {
          return { data: { users: [] }, error };
        }
        throw error;
      }
    }
    /**
     * Get user by id.
     *
     * @param uid The user's unique identifier
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     *
     * @category Auth
     * @subcategory Auth Admin
     *
     * @remarks
     * - Fetches the user object from the database based on the user's id.
     * - The `getUserById()` method requires the user's id which maps to the `auth.users.id` column.
     *
     * @example Fetch the user object using the access_token jwt
     * ```js
     * const { data, error } = await supabase.auth.admin.getUserById(1)
     * ```
     *
     * @exampleResponse Fetch the user object using the access_token jwt
     * ```json
     * {
     *   data: {
     *     user: {
     *       id: '1',
     *       aud: 'authenticated',
     *       role: 'authenticated',
     *       email: 'example@email.com',
     *       email_confirmed_at: '2024-01-01T00:00:00Z',
     *       phone: '',
     *       confirmation_sent_at: '2024-01-01T00:00:00Z',
     *       confirmed_at: '2024-01-01T00:00:00Z',
     *       last_sign_in_at: '2024-01-01T00:00:00Z',
     *       app_metadata: {},
     *       user_metadata: {},
     *       identities: [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "1",
     *           "user_id": "1",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": true,
     *             "phone_verified": false,
     *             "sub": "1"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "email@example.com"
     *         },
     *       ],
     *       created_at: '2024-01-01T00:00:00Z',
     *       updated_at: '2024-01-01T00:00:00Z',
     *       is_anonymous: false,
     *     }
     *   }
     *   error: null
     * }
     * ```
     */
    async getUserById(uid) {
      validateUUID(uid);
      try {
        return await _request(this.fetch, "GET", `${this.url}/admin/users/${uid}`, {
          headers: this.headers,
          xform: _userResponse
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: { user: null }, error };
        }
        throw error;
      }
    }
    /**
     * Updates the user data. Changes are applied directly without confirmation flows.
     *
     * @param uid The user's unique identifier
     * @param attributes The data you want to update.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     *
     * @remarks
     * **Important:** This is a server-side operation and does **not** trigger client-side
     * [`onAuthStateChange`](/docs/reference/javascript/auth-onauthstatechange) listeners. The admin API has no connection to client state.
     *
     * To sync changes to the client after calling this method:
     * 1. On the client, call `supabase.auth.refreshSession()` to fetch the updated user data
     * 2. This will trigger the `TOKEN_REFRESHED` event and notify all listeners
     *
     * @example
     * ```typescript
     * // Server-side (Edge Function)
     * const { data, error } = await supabase.auth.admin.updateUserById(
     *   userId,
     *   { user_metadata: { preferences: { theme: 'dark' } } }
     * )
     *
     * // Client-side (to sync the changes)
     * const { data, error } = await supabase.auth.refreshSession()
     * // onAuthStateChange listeners will now be notified with updated user
     * ```
     *
     * @see {@link GoTrueClient.refreshSession} for syncing admin changes to the client
     * @see {@link GoTrueClient.updateUser} for client-side user updates (triggers listeners automatically)
     *
     * @category Auth
     * @subcategory Auth Admin
     *
     * @example Updates a user's email
     * ```js
     * const { data: user, error } = await supabase.auth.admin.updateUserById(
     *   '11111111-1111-1111-1111-111111111111',
     *   { email: 'new@email.com' }
     * )
     * ```
     *
     * @exampleResponse Updates a user's email
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "new@email.com",
     *       "email_confirmed_at": "2024-01-01T00:00:00Z",
     *       "phone": "",
     *       "confirmed_at": "2024-01-01T00:00:00Z",
     *       "recovery_sent_at": "2024-01-01T00:00:00Z",
     *       "last_sign_in_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         "provider": "email",
     *         "providers": [
     *           "email"
     *         ]
     *       },
     *       "user_metadata": {
     *         "email": "example@email.com",
     *         "email_verified": false,
     *         "phone_verified": false,
     *         "sub": "11111111-1111-1111-1111-111111111111"
     *       },
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "example@email.com"
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z",
     *       "is_anonymous": false
     *     }
     *   },
     *   "error": null
     * }
     * ```
     *
     * @example Updates a user's password
     * ```js
     * const { data: user, error } = await supabase.auth.admin.updateUserById(
     *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
     *   { password: 'new_password' }
     * )
     * ```
     *
     * @example Updates a user's metadata
     * ```js
     * const { data: user, error } = await supabase.auth.admin.updateUserById(
     *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
     *   { user_metadata: { hello: 'world' } }
     * )
     * ```
     *
     * @example Updates a user's app_metadata
     * ```js
     * const { data: user, error } = await supabase.auth.admin.updateUserById(
     *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
     *   { app_metadata: { plan: 'trial' } }
     * )
     * ```
     *
     * @example Confirms a user's email address
     * ```js
     * const { data: user, error } = await supabase.auth.admin.updateUserById(
     *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
     *   { email_confirm: true }
     * )
     * ```
     *
     * @example Confirms a user's phone number
     * ```js
     * const { data: user, error } = await supabase.auth.admin.updateUserById(
     *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
     *   { phone_confirm: true }
     * )
     * ```
     *
     * @example Ban a user for 100 years
     * ```js
     * const { data: user, error } = await supabase.auth.admin.updateUserById(
     *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
     *   { ban_duration: '876000h' }
     * )
     * ```
     */
    async updateUserById(uid, attributes) {
      validateUUID(uid);
      try {
        return await _request(this.fetch, "PUT", `${this.url}/admin/users/${uid}`, {
          body: attributes,
          headers: this.headers,
          xform: _userResponse
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: { user: null }, error };
        }
        throw error;
      }
    }
    /**
     * Delete a user. Requires a `service_role` key.
     * Returns the user that was deleted. In cases of concurrent updates, the user object returned
     * might not accurately reflect the user information at the time of deletion.
     *
     * @param id The user id you want to remove.
     * @param shouldSoftDelete If true, then the user will be soft-deleted from the auth schema. Soft deletion allows user identification from the hashed user ID but is not reversible.
     * Defaults to false for backward compatibility.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     *
     * @category Auth
     * @subcategory Auth Admin
     *
     * @remarks
     * - The `deleteUser()` method requires the user's ID, which maps to the `auth.users.id` column.
     *
     * @example Removes a user
     * ```js
     * const { data, error } = await supabase.auth.admin.deleteUser(
     *   '715ed5db-f090-4b8c-a067-640ecee36aa0'
     * )
     * ```
     *
     * @exampleResponse Removes a user
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "715ed5db-f090-4b8c-a067-640ecee36aa0",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "example@email.com",
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z"
     *     }
     *   },
     *   "error": null
     * }
     * ```
     */
    async deleteUser(id2, shouldSoftDelete = false) {
      validateUUID(id2);
      try {
        const { data: data2, error } = await this.getUserById(id2);
        if (error) {
          return { data: { user: null }, error };
        }
        await _request(this.fetch, "DELETE", `${this.url}/admin/users/${id2}`, {
          headers: this.headers,
          body: {
            should_soft_delete: shouldSoftDelete
          },
          noResolveJson: true
        });
        return { data: data2, error: null };
      } catch (error) {
        if (isAuthError(error)) {
          return { data: { user: null }, error };
        }
        throw error;
      }
    }
    async _listFactors(params) {
      validateUUID(params.userId);
      try {
        const { data: data2, error } = await _request(this.fetch, "GET", `${this.url}/admin/users/${params.userId}/factors`, {
          headers: this.headers,
          xform: (factors) => {
            return { data: { factors }, error: null };
          }
        });
        return { data: data2, error };
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    async _deleteFactor(params) {
      validateUUID(params.userId);
      validateUUID(params.id);
      try {
        const data2 = await _request(this.fetch, "DELETE", `${this.url}/admin/users/${params.userId}/factors/${params.id}`, {
          headers: this.headers
        });
        return { data: data2, error: null };
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Lists all OAuth clients with optional pagination.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _listOAuthClients(params) {
      var _a, _b, _c, _d, _e, _f, _g;
      try {
        const pagination = { nextPage: null, lastPage: 0, total: 0 };
        const response = await _request(this.fetch, "GET", `${this.url}/admin/oauth/clients`, {
          headers: this.headers,
          noResolveJson: true,
          query: {
            page: (_b = (_a = params === null || params === void 0 ? void 0 : params.page) === null || _a === void 0 ? void 0 : _a.toString()) !== null && _b !== void 0 ? _b : "",
            per_page: (_d = (_c = params === null || params === void 0 ? void 0 : params.perPage) === null || _c === void 0 ? void 0 : _c.toString()) !== null && _d !== void 0 ? _d : ""
          },
          xform: _noResolveJsonResponse
        });
        if (response.error)
          throw response.error;
        const clients = await response.json();
        const total = (_e = response.headers.get("x-total-count")) !== null && _e !== void 0 ? _e : 0;
        const links = (_g = (_f = response.headers.get("link")) === null || _f === void 0 ? void 0 : _f.split(",")) !== null && _g !== void 0 ? _g : [];
        if (links.length > 0) {
          links.forEach((link) => {
            const page = parseInt(link.split(";")[0].split("=")[1].substring(0, 1));
            const rel = JSON.parse(link.split(";")[1].split("=")[1]);
            pagination[`${rel}Page`] = page;
          });
          pagination.total = parseInt(total);
        }
        return { data: Object.assign(Object.assign({}, clients), pagination), error: null };
      } catch (error) {
        if (isAuthError(error)) {
          return { data: { clients: [] }, error };
        }
        throw error;
      }
    }
    /**
     * Creates a new OAuth client.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _createOAuthClient(params) {
      try {
        return await _request(this.fetch, "POST", `${this.url}/admin/oauth/clients`, {
          body: params,
          headers: this.headers,
          xform: (client) => {
            return { data: client, error: null };
          }
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Gets details of a specific OAuth client.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _getOAuthClient(clientId) {
      try {
        return await _request(this.fetch, "GET", `${this.url}/admin/oauth/clients/${clientId}`, {
          headers: this.headers,
          xform: (client) => {
            return { data: client, error: null };
          }
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Updates an existing OAuth client.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _updateOAuthClient(clientId, params) {
      try {
        return await _request(this.fetch, "PUT", `${this.url}/admin/oauth/clients/${clientId}`, {
          body: params,
          headers: this.headers,
          xform: (client) => {
            return { data: client, error: null };
          }
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Deletes an OAuth client.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _deleteOAuthClient(clientId) {
      try {
        await _request(this.fetch, "DELETE", `${this.url}/admin/oauth/clients/${clientId}`, {
          headers: this.headers,
          noResolveJson: true
        });
        return { data: null, error: null };
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Regenerates the secret for an OAuth client.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _regenerateOAuthClientSecret(clientId) {
      try {
        return await _request(this.fetch, "POST", `${this.url}/admin/oauth/clients/${clientId}/regenerate_secret`, {
          headers: this.headers,
          xform: (client) => {
            return { data: client, error: null };
          }
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Lists all custom providers with optional type filter.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _listCustomProviders(params) {
      try {
        const query2 = {};
        if (params === null || params === void 0 ? void 0 : params.type) {
          query2.type = params.type;
        }
        return await _request(this.fetch, "GET", `${this.url}/admin/custom-providers`, {
          headers: this.headers,
          query: query2,
          xform: (data2) => {
            var _a;
            return { data: { providers: (_a = data2 === null || data2 === void 0 ? void 0 : data2.providers) !== null && _a !== void 0 ? _a : [] }, error: null };
          }
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: { providers: [] }, error };
        }
        throw error;
      }
    }
    /**
     * Creates a new custom OIDC/OAuth provider.
     *
     * For OIDC providers, the server fetches and validates the OpenID Connect discovery document
     * from the issuer's well-known endpoint (or the provided `discovery_url`) at creation time.
     * This may return a validation error (`error_code: "validation_failed"`) if the discovery
     * document is unreachable, not valid JSON, missing required fields, or if the issuer
     * in the document does not match the expected issuer.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _createCustomProvider(params) {
      try {
        return await _request(this.fetch, "POST", `${this.url}/admin/custom-providers`, {
          body: params,
          headers: this.headers,
          xform: (provider) => {
            return { data: provider, error: null };
          }
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Gets details of a specific custom provider by identifier.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _getCustomProvider(identifier) {
      try {
        return await _request(this.fetch, "GET", `${this.url}/admin/custom-providers/${identifier}`, {
          headers: this.headers,
          xform: (provider) => {
            return { data: provider, error: null };
          }
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Updates an existing custom provider.
     *
     * When `issuer` or `discovery_url` is changed on an OIDC provider, the server re-fetches and
     * validates the discovery document before persisting. This may return a validation error
     * (`error_code: "validation_failed"`) if the discovery document is unreachable, invalid, or
     * the issuer does not match.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _updateCustomProvider(identifier, params) {
      try {
        return await _request(this.fetch, "PUT", `${this.url}/admin/custom-providers/${identifier}`, {
          body: params,
          headers: this.headers,
          xform: (provider) => {
            return { data: provider, error: null };
          }
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Deletes a custom provider.
     *
     * This function should only be called on a server. Never expose your `service_role` key in the browser.
     */
    async _deleteCustomProvider(identifier) {
      try {
        await _request(this.fetch, "DELETE", `${this.url}/admin/custom-providers/${identifier}`, {
          headers: this.headers,
          noResolveJson: true
        });
        return { data: null, error: null };
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Lists all passkeys for a user.
     *
     * This function should only be called on a server. Never expose your secret key in the browser.
     */
    async _adminListPasskeys(params) {
      validateUUID(params.userId);
      try {
        return await _request(this.fetch, "GET", `${this.url}/admin/users/${params.userId}/passkeys`, { headers: this.headers, xform: (data2) => ({ data: data2, error: null }) });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
    /**
     * Deletes a user's passkey.
     *
     * This function should only be called on a server. Never expose your secret key in the browser.
     */
    async _adminDeletePasskey(params) {
      validateUUID(params.userId);
      validateUUID(params.passkeyId);
      try {
        await _request(this.fetch, "DELETE", `${this.url}/admin/users/${params.userId}/passkeys/${params.passkeyId}`, { headers: this.headers, noResolveJson: true });
        return { data: null, error: null };
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        throw error;
      }
    }
  };

  // node_modules/@supabase/auth-js/dist/module/lib/local-storage.js
  function memoryLocalStorageAdapter(store = {}) {
    return {
      getItem: (key) => {
        return store[key] || null;
      },
      setItem: (key, value) => {
        store[key] = value;
      },
      removeItem: (key) => {
        delete store[key];
      }
    };
  }

  // node_modules/@supabase/auth-js/dist/module/lib/locks.js
  var internals = {
    /**
     * @experimental
     */
    debug: !!(globalThis && supportsLocalStorage() && globalThis.localStorage && globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug") === "true")
  };
  var LockAcquireTimeoutError = class extends Error {
    constructor(message) {
      super(message);
      this.isAcquireTimeout = true;
    }
  };

  // node_modules/@supabase/auth-js/dist/module/lib/polyfills.js
  function polyfillGlobalThis() {
    if (typeof globalThis === "object")
      return;
    try {
      Object.defineProperty(Object.prototype, "__magic__", {
        get: function() {
          return this;
        },
        configurable: true
      });
      __magic__.globalThis = __magic__;
      delete Object.prototype.__magic__;
    } catch (e) {
      if (typeof self !== "undefined") {
        self.globalThis = self;
      }
    }
  }

  // node_modules/@supabase/auth-js/dist/module/lib/web3/ethereum.js
  function getAddress(address) {
    if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
      throw new Error(`@supabase/auth-js: Address "${address}" is invalid.`);
    }
    return address.toLowerCase();
  }
  function fromHex(hex) {
    return parseInt(hex, 16);
  }
  function toHex(value) {
    const bytes2 = new TextEncoder().encode(value);
    const hex = Array.from(bytes2, (byte) => byte.toString(16).padStart(2, "0")).join("");
    return "0x" + hex;
  }
  function createSiweMessage(parameters) {
    var _a;
    const { chainId, domain, expirationTime, issuedAt = /* @__PURE__ */ new Date(), nonce, notBefore, requestId, resources, scheme, uri, version: version2 } = parameters;
    {
      if (!Number.isInteger(chainId))
        throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${chainId}`);
      if (!domain)
        throw new Error(`@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.`);
      if (nonce && nonce.length < 8)
        throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${nonce}`);
      if (!uri)
        throw new Error(`@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.`);
      if (version2 !== "1")
        throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${version2}`);
      if ((_a = parameters.statement) === null || _a === void 0 ? void 0 : _a.includes("\n"))
        throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${parameters.statement}`);
    }
    const address = getAddress(parameters.address);
    const origin = scheme ? `${scheme}://${domain}` : domain;
    const statement = parameters.statement ? `${parameters.statement}
` : "";
    const prefix = `${origin} wants you to sign in with your Ethereum account:
${address}

${statement}`;
    let suffix = `URI: ${uri}
Version: ${version2}
Chain ID: ${chainId}${nonce ? `
Nonce: ${nonce}` : ""}
Issued At: ${issuedAt.toISOString()}`;
    if (expirationTime)
      suffix += `
Expiration Time: ${expirationTime.toISOString()}`;
    if (notBefore)
      suffix += `
Not Before: ${notBefore.toISOString()}`;
    if (requestId)
      suffix += `
Request ID: ${requestId}`;
    if (resources) {
      let content = "\nResources:";
      for (const resource of resources) {
        if (!resource || typeof resource !== "string")
          throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${resource}`);
        content += `
- ${resource}`;
      }
      suffix += content;
    }
    return `${prefix}
${suffix}`;
  }

  // node_modules/@supabase/auth-js/dist/module/lib/webauthn.errors.js
  var WebAuthnError = class extends Error {
    constructor({ message, code, cause, name }) {
      var _a;
      super(message, { cause });
      this.__isWebAuthnError = true;
      this.name = (_a = name !== null && name !== void 0 ? name : cause instanceof Error ? cause.name : void 0) !== null && _a !== void 0 ? _a : "Unknown Error";
      this.code = code;
    }
    toJSON() {
      return {
        name: this.name,
        message: this.message,
        code: this.code
      };
    }
  };
  var WebAuthnUnknownError = class extends WebAuthnError {
    constructor(message, originalError) {
      super({
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: originalError,
        message
      });
      this.name = "WebAuthnUnknownError";
      this.originalError = originalError;
    }
  };
  function identifyRegistrationError({ error, options: options2 }) {
    var _a, _b, _c;
    const { publicKey } = options2;
    if (!publicKey) {
      throw Error("options was missing required publicKey property");
    }
    if (error.name === "AbortError") {
      if (options2.signal instanceof AbortSignal) {
        return new WebAuthnError({
          message: "Registration ceremony was sent an abort signal",
          code: "ERROR_CEREMONY_ABORTED",
          cause: error
        });
      }
    } else if (error.name === "ConstraintError") {
      if (((_a = publicKey.authenticatorSelection) === null || _a === void 0 ? void 0 : _a.requireResidentKey) === true) {
        return new WebAuthnError({
          message: "Discoverable credentials were required but no available authenticator supported it",
          code: "ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",
          cause: error
        });
      } else if (
        // @ts-ignore: `mediation` doesn't yet exist on CredentialCreationOptions but it's possible as of Sept 2024
        options2.mediation === "conditional" && ((_b = publicKey.authenticatorSelection) === null || _b === void 0 ? void 0 : _b.userVerification) === "required"
      ) {
        return new WebAuthnError({
          message: "User verification was required during automatic registration but it could not be performed",
          code: "ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",
          cause: error
        });
      } else if (((_c = publicKey.authenticatorSelection) === null || _c === void 0 ? void 0 : _c.userVerification) === "required") {
        return new WebAuthnError({
          message: "User verification was required but no available authenticator supported it",
          code: "ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",
          cause: error
        });
      }
    } else if (error.name === "InvalidStateError") {
      return new WebAuthnError({
        message: "The authenticator was previously registered",
        code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",
        cause: error
      });
    } else if (error.name === "NotAllowedError") {
      return new WebAuthnError({
        message: error.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: error
      });
    } else if (error.name === "NotSupportedError") {
      const validPubKeyCredParams = publicKey.pubKeyCredParams.filter((param) => param.type === "public-key");
      if (validPubKeyCredParams.length === 0) {
        return new WebAuthnError({
          message: 'No entry in pubKeyCredParams was of type "public-key"',
          code: "ERROR_MALFORMED_PUBKEYCREDPARAMS",
          cause: error
        });
      }
      return new WebAuthnError({
        message: "No available authenticator supported any of the specified pubKeyCredParams algorithms",
        code: "ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",
        cause: error
      });
    } else if (error.name === "SecurityError") {
      const effectiveDomain = window.location.hostname;
      if (!isValidDomain(effectiveDomain)) {
        return new WebAuthnError({
          message: `${window.location.hostname} is an invalid domain`,
          code: "ERROR_INVALID_DOMAIN",
          cause: error
        });
      } else if (publicKey.rp.id !== effectiveDomain) {
        return new WebAuthnError({
          message: `The RP ID "${publicKey.rp.id}" is invalid for this domain`,
          code: "ERROR_INVALID_RP_ID",
          cause: error
        });
      }
    } else if (error.name === "TypeError") {
      if (publicKey.user.id.byteLength < 1 || publicKey.user.id.byteLength > 64) {
        return new WebAuthnError({
          message: "User ID was not between 1 and 64 characters",
          code: "ERROR_INVALID_USER_ID_LENGTH",
          cause: error
        });
      }
    } else if (error.name === "UnknownError") {
      return new WebAuthnError({
        message: "The authenticator was unable to process the specified options, or could not create a new credential",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: error
      });
    }
    return new WebAuthnError({
      message: "a Non-Webauthn related error has occurred",
      code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
      cause: error
    });
  }
  function identifyAuthenticationError({ error, options: options2 }) {
    const { publicKey } = options2;
    if (!publicKey) {
      throw Error("options was missing required publicKey property");
    }
    if (error.name === "AbortError") {
      if (options2.signal instanceof AbortSignal) {
        return new WebAuthnError({
          message: "Authentication ceremony was sent an abort signal",
          code: "ERROR_CEREMONY_ABORTED",
          cause: error
        });
      }
    } else if (error.name === "NotAllowedError") {
      return new WebAuthnError({
        message: error.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: error
      });
    } else if (error.name === "SecurityError") {
      const effectiveDomain = window.location.hostname;
      if (!isValidDomain(effectiveDomain)) {
        return new WebAuthnError({
          message: `${window.location.hostname} is an invalid domain`,
          code: "ERROR_INVALID_DOMAIN",
          cause: error
        });
      } else if (publicKey.rpId !== effectiveDomain) {
        return new WebAuthnError({
          message: `The RP ID "${publicKey.rpId}" is invalid for this domain`,
          code: "ERROR_INVALID_RP_ID",
          cause: error
        });
      }
    } else if (error.name === "UnknownError") {
      return new WebAuthnError({
        message: "The authenticator was unable to process the specified options, or could not create a new assertion signature",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: error
      });
    }
    return new WebAuthnError({
      message: "a Non-Webauthn related error has occurred",
      code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
      cause: error
    });
  }

  // node_modules/@supabase/auth-js/dist/module/lib/webauthn.js
  var WebAuthnAbortService = class {
    /**
     * Create an abort signal for a new WebAuthn operation.
     * Automatically cancels any existing operation.
     *
     * @returns {AbortSignal} Signal to pass to navigator.credentials.create() or .get()
     * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal MDN - AbortSignal}
     */
    createNewAbortSignal() {
      if (this.controller) {
        const abortError = new Error("Cancelling existing WebAuthn API call for new one");
        abortError.name = "AbortError";
        this.controller.abort(abortError);
      }
      const newController = new AbortController();
      this.controller = newController;
      return newController.signal;
    }
    /**
     * Manually cancel the current WebAuthn operation.
     * Useful for cleaning up when user cancels or navigates away.
     *
     * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort MDN - AbortController.abort}
     */
    cancelCeremony() {
      if (this.controller) {
        const abortError = new Error("Manually cancelling existing WebAuthn API call");
        abortError.name = "AbortError";
        this.controller.abort(abortError);
        this.controller = void 0;
      }
    }
  };
  var webAuthnAbortService = new WebAuthnAbortService();
  function deserializeCredentialCreationOptions(options2) {
    if (!options2) {
      throw new Error("Credential creation options are required");
    }
    if (typeof PublicKeyCredential !== "undefined" && "parseCreationOptionsFromJSON" in PublicKeyCredential && typeof PublicKeyCredential.parseCreationOptionsFromJSON === "function") {
      return PublicKeyCredential.parseCreationOptionsFromJSON(
        /** we assert the options here as typescript still doesn't know about future webauthn types */
        options2
      );
    }
    const { challenge: challengeStr, user: userOpts, excludeCredentials } = options2, restOptions = __rest(
      options2,
      ["challenge", "user", "excludeCredentials"]
    );
    const challenge = base64UrlToUint8Array(challengeStr).buffer;
    const user = Object.assign(Object.assign({}, userOpts), { id: base64UrlToUint8Array(userOpts.id).buffer });
    const result = Object.assign(Object.assign({}, restOptions), {
      challenge,
      user
    });
    if (excludeCredentials && excludeCredentials.length > 0) {
      result.excludeCredentials = new Array(excludeCredentials.length);
      for (let i = 0; i < excludeCredentials.length; i++) {
        const cred = excludeCredentials[i];
        result.excludeCredentials[i] = Object.assign(Object.assign({}, cred), {
          id: base64UrlToUint8Array(cred.id).buffer,
          type: cred.type || "public-key",
          // Cast transports to handle future transport types like "cable"
          transports: cred.transports
        });
      }
    }
    return result;
  }
  function deserializeCredentialRequestOptions(options2) {
    if (!options2) {
      throw new Error("Credential request options are required");
    }
    if (typeof PublicKeyCredential !== "undefined" && "parseRequestOptionsFromJSON" in PublicKeyCredential && typeof PublicKeyCredential.parseRequestOptionsFromJSON === "function") {
      return PublicKeyCredential.parseRequestOptionsFromJSON(options2);
    }
    const { challenge: challengeStr, allowCredentials } = options2, restOptions = __rest(
      options2,
      ["challenge", "allowCredentials"]
    );
    const challenge = base64UrlToUint8Array(challengeStr).buffer;
    const result = Object.assign(Object.assign({}, restOptions), { challenge });
    if (allowCredentials && allowCredentials.length > 0) {
      result.allowCredentials = new Array(allowCredentials.length);
      for (let i = 0; i < allowCredentials.length; i++) {
        const cred = allowCredentials[i];
        result.allowCredentials[i] = Object.assign(Object.assign({}, cred), {
          id: base64UrlToUint8Array(cred.id).buffer,
          type: cred.type || "public-key",
          // Cast transports to handle future transport types like "cable"
          transports: cred.transports
        });
      }
    }
    return result;
  }
  function serializeCredentialCreationResponse(credential) {
    var _a;
    if ("toJSON" in credential && typeof credential.toJSON === "function") {
      return credential.toJSON();
    }
    const credentialWithAttachment = credential;
    return {
      id: credential.id,
      rawId: credential.id,
      response: {
        attestationObject: bytesToBase64URL(new Uint8Array(credential.response.attestationObject)),
        clientDataJSON: bytesToBase64URL(new Uint8Array(credential.response.clientDataJSON))
      },
      type: "public-key",
      clientExtensionResults: credential.getClientExtensionResults(),
      // Convert null to undefined and cast to AuthenticatorAttachment type
      authenticatorAttachment: (_a = credentialWithAttachment.authenticatorAttachment) !== null && _a !== void 0 ? _a : void 0
    };
  }
  function serializeCredentialRequestResponse(credential) {
    var _a;
    if ("toJSON" in credential && typeof credential.toJSON === "function") {
      return credential.toJSON();
    }
    const credentialWithAttachment = credential;
    const clientExtensionResults = credential.getClientExtensionResults();
    const assertionResponse = credential.response;
    return {
      id: credential.id,
      rawId: credential.id,
      // W3C spec expects rawId to match id for JSON format
      response: {
        authenticatorData: bytesToBase64URL(new Uint8Array(assertionResponse.authenticatorData)),
        clientDataJSON: bytesToBase64URL(new Uint8Array(assertionResponse.clientDataJSON)),
        signature: bytesToBase64URL(new Uint8Array(assertionResponse.signature)),
        userHandle: assertionResponse.userHandle ? bytesToBase64URL(new Uint8Array(assertionResponse.userHandle)) : void 0
      },
      type: "public-key",
      clientExtensionResults,
      // Convert null to undefined and cast to AuthenticatorAttachment type
      authenticatorAttachment: (_a = credentialWithAttachment.authenticatorAttachment) !== null && _a !== void 0 ? _a : void 0
    };
  }
  function isValidDomain(hostname) {
    return (
      // Consider localhost valid as well since it's okay wrt Secure Contexts
      hostname === "localhost" || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(hostname)
    );
  }
  function browserSupportsWebAuthn() {
    var _a, _b;
    return !!(isBrowser() && "PublicKeyCredential" in window && window.PublicKeyCredential && "credentials" in navigator && typeof ((_a = navigator === null || navigator === void 0 ? void 0 : navigator.credentials) === null || _a === void 0 ? void 0 : _a.create) === "function" && typeof ((_b = navigator === null || navigator === void 0 ? void 0 : navigator.credentials) === null || _b === void 0 ? void 0 : _b.get) === "function");
  }
  async function createCredential(options2) {
    try {
      const response = await navigator.credentials.create(
        /** we assert the type here until typescript types are updated */
        options2
      );
      if (!response) {
        return {
          data: null,
          error: new WebAuthnUnknownError("Empty credential response", response)
        };
      }
      if (!(response instanceof PublicKeyCredential)) {
        return {
          data: null,
          error: new WebAuthnUnknownError("Browser returned unexpected credential type", response)
        };
      }
      return { data: response, error: null };
    } catch (err) {
      return {
        data: null,
        error: identifyRegistrationError({
          error: err,
          options: options2
        })
      };
    }
  }
  async function getCredential(options2) {
    try {
      const response = await navigator.credentials.get(
        /** we assert the type here until typescript types are updated */
        options2
      );
      if (!response) {
        return {
          data: null,
          error: new WebAuthnUnknownError("Empty credential response", response)
        };
      }
      if (!(response instanceof PublicKeyCredential)) {
        return {
          data: null,
          error: new WebAuthnUnknownError("Browser returned unexpected credential type", response)
        };
      }
      return { data: response, error: null };
    } catch (err) {
      return {
        data: null,
        error: identifyAuthenticationError({
          error: err,
          options: options2
        })
      };
    }
  }
  var DEFAULT_CREATION_OPTIONS = {
    hints: ["security-key"],
    authenticatorSelection: {
      authenticatorAttachment: "cross-platform",
      requireResidentKey: false,
      /** set to preferred because older yubikeys don't have PIN/Biometric */
      userVerification: "preferred",
      residentKey: "discouraged"
    },
    attestation: "direct"
  };
  var DEFAULT_REQUEST_OPTIONS = {
    /** set to preferred because older yubikeys don't have PIN/Biometric */
    userVerification: "preferred",
    hints: ["security-key"],
    attestation: "direct"
  };
  function deepMerge(...sources) {
    const isObject = (val2) => val2 !== null && typeof val2 === "object" && !Array.isArray(val2);
    const isArrayBufferLike = (val2) => val2 instanceof ArrayBuffer || ArrayBuffer.isView(val2);
    const result = {};
    for (const source of sources) {
      if (!source)
        continue;
      for (const key in source) {
        const value = source[key];
        if (value === void 0)
          continue;
        if (Array.isArray(value)) {
          result[key] = value;
        } else if (isArrayBufferLike(value)) {
          result[key] = value;
        } else if (isObject(value)) {
          const existing = result[key];
          if (isObject(existing)) {
            result[key] = deepMerge(existing, value);
          } else {
            result[key] = deepMerge(value);
          }
        } else {
          result[key] = value;
        }
      }
    }
    return result;
  }
  function mergeCredentialCreationOptions(baseOptions, overrides) {
    return deepMerge(DEFAULT_CREATION_OPTIONS, baseOptions, overrides || {});
  }
  function mergeCredentialRequestOptions(baseOptions, overrides) {
    return deepMerge(DEFAULT_REQUEST_OPTIONS, baseOptions, overrides || {});
  }
  var WebAuthnApi = class {
    constructor(client) {
      this.client = client;
      this.enroll = this._enroll.bind(this);
      this.challenge = this._challenge.bind(this);
      this.verify = this._verify.bind(this);
      this.authenticate = this._authenticate.bind(this);
      this.register = this._register.bind(this);
    }
    /**
     * Enroll a new WebAuthn factor.
     * Creates an unverified WebAuthn factor that must be verified with a credential.
     *
     * @experimental This method is experimental and may change in future releases
     * @param {Omit<MFAEnrollWebauthnParams, 'factorType'>} params - Enrollment parameters (friendlyName required)
     * @returns {Promise<AuthMFAEnrollWebauthnResponse>} Enrolled factor details or error
     * @see {@link https://w3c.github.io/webauthn/#sctn-registering-a-new-credential W3C WebAuthn Spec - Registering a New Credential}
     */
    async _enroll(params) {
      return this.client.mfa.enroll(Object.assign(Object.assign({}, params), { factorType: "webauthn" }));
    }
    /**
     * Challenge for WebAuthn credential creation or authentication.
     * Combines server challenge with browser credential operations.
     * Handles both registration (create) and authentication (request) flows.
     *
     * @experimental This method is experimental and may change in future releases
     * @param {MFAChallengeWebauthnParams & { friendlyName?: string; signal?: AbortSignal }} params - Challenge parameters including factorId
     * @param {Object} overrides - Allows you to override the parameters passed to navigator.credentials
     * @param {PublicKeyCredentialCreationOptionsFuture} overrides.create - Override options for credential creation
     * @param {PublicKeyCredentialRequestOptionsFuture} overrides.request - Override options for credential request
     * @returns {Promise<RequestResult>} Challenge response with credential or error
     * @see {@link https://w3c.github.io/webauthn/#sctn-credential-creation W3C WebAuthn Spec - Credential Creation}
     * @see {@link https://w3c.github.io/webauthn/#sctn-verifying-assertion W3C WebAuthn Spec - Verifying Assertion}
     */
    async _challenge({ factorId, webauthn, friendlyName, signal }, overrides) {
      var _a;
      try {
        const { data: challengeResponse, error: challengeError } = await this.client.mfa.challenge({
          factorId,
          webauthn
        });
        if (!challengeResponse) {
          return { data: null, error: challengeError };
        }
        const abortSignal = signal !== null && signal !== void 0 ? signal : webAuthnAbortService.createNewAbortSignal();
        if (challengeResponse.webauthn.type === "create") {
          const { user } = challengeResponse.webauthn.credential_options.publicKey;
          if (!user.name) {
            const nameToUse = friendlyName;
            if (!nameToUse) {
              const currentUser = await this.client.getUser();
              const userData = currentUser.data.user;
              const fallbackName = ((_a = userData === null || userData === void 0 ? void 0 : userData.user_metadata) === null || _a === void 0 ? void 0 : _a.name) || (userData === null || userData === void 0 ? void 0 : userData.email) || (userData === null || userData === void 0 ? void 0 : userData.id) || "User";
              user.name = `${user.id}:${fallbackName}`;
            } else {
              user.name = `${user.id}:${nameToUse}`;
            }
          }
          if (!user.displayName) {
            user.displayName = user.name;
          }
        }
        switch (challengeResponse.webauthn.type) {
          case "create": {
            const options2 = mergeCredentialCreationOptions(challengeResponse.webauthn.credential_options.publicKey, overrides === null || overrides === void 0 ? void 0 : overrides.create);
            const { data: data2, error } = await createCredential({
              publicKey: options2,
              signal: abortSignal
            });
            if (data2) {
              return {
                data: {
                  factorId,
                  challengeId: challengeResponse.id,
                  webauthn: {
                    type: challengeResponse.webauthn.type,
                    credential_response: data2
                  }
                },
                error: null
              };
            }
            return { data: null, error };
          }
          case "request": {
            const options2 = mergeCredentialRequestOptions(challengeResponse.webauthn.credential_options.publicKey, overrides === null || overrides === void 0 ? void 0 : overrides.request);
            const { data: data2, error } = await getCredential(Object.assign(Object.assign({}, challengeResponse.webauthn.credential_options), { publicKey: options2, signal: abortSignal }));
            if (data2) {
              return {
                data: {
                  factorId,
                  challengeId: challengeResponse.id,
                  webauthn: {
                    type: challengeResponse.webauthn.type,
                    credential_response: data2
                  }
                },
                error: null
              };
            }
            return { data: null, error };
          }
        }
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        return {
          data: null,
          error: new AuthUnknownError("Unexpected error in challenge", error)
        };
      }
    }
    /**
     * Verify a WebAuthn credential with the server.
     * Completes the WebAuthn ceremony by sending the credential to the server for verification.
     *
     * @experimental This method is experimental and may change in future releases
     * @param {Object} params - Verification parameters
     * @param {string} params.challengeId - ID of the challenge being verified
     * @param {string} params.factorId - ID of the WebAuthn factor
     * @param {MFAVerifyWebauthnParams<T>['webauthn']} params.webauthn - WebAuthn credential response
     * @returns {Promise<AuthMFAVerifyResponse>} Verification result with session or error
     * @see {@link https://w3c.github.io/webauthn/#sctn-verifying-assertion W3C WebAuthn Spec - Verifying an Authentication Assertion}
     * */
    async _verify({ challengeId, factorId, webauthn }) {
      return this.client.mfa.verify({
        factorId,
        challengeId,
        webauthn
      });
    }
    /**
     * Complete WebAuthn authentication flow.
     * Performs challenge and verification in a single operation for existing credentials.
     *
     * @experimental This method is experimental and may change in future releases
     * @param {Object} params - Authentication parameters
     * @param {string} params.factorId - ID of the WebAuthn factor to authenticate with
     * @param {Object} params.webauthn - WebAuthn configuration
     * @param {string} params.webauthn.rpId - Relying Party ID (defaults to current hostname)
     * @param {string[]} params.webauthn.rpOrigins - Allowed origins (defaults to current origin)
     * @param {AbortSignal} params.webauthn.signal - Optional abort signal
     * @param {PublicKeyCredentialRequestOptionsFuture} overrides - Override options for navigator.credentials.get
     * @returns {Promise<RequestResult<AuthMFAVerifyResponseData, WebAuthnError | AuthError>>} Authentication result
     * @see {@link https://w3c.github.io/webauthn/#sctn-authentication W3C WebAuthn Spec - Authentication Ceremony}
     * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/PublicKeyCredentialRequestOptions MDN - PublicKeyCredentialRequestOptions}
     */
    async _authenticate({ factorId, webauthn: { rpId = typeof window !== "undefined" ? window.location.hostname : void 0, rpOrigins = typeof window !== "undefined" ? [window.location.origin] : void 0, signal } = {} }, overrides) {
      if (!rpId) {
        return {
          data: null,
          error: new AuthError("rpId is required for WebAuthn authentication")
        };
      }
      try {
        if (!browserSupportsWebAuthn()) {
          return {
            data: null,
            error: new AuthUnknownError("Browser does not support WebAuthn", null)
          };
        }
        const { data: challengeResponse, error: challengeError } = await this.challenge({
          factorId,
          webauthn: { rpId, rpOrigins },
          signal
        }, { request: overrides });
        if (!challengeResponse) {
          return { data: null, error: challengeError };
        }
        const { webauthn } = challengeResponse;
        return this._verify({
          factorId,
          challengeId: challengeResponse.challengeId,
          webauthn: {
            type: webauthn.type,
            rpId,
            rpOrigins,
            credential_response: webauthn.credential_response
          }
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        return {
          data: null,
          error: new AuthUnknownError("Unexpected error in authenticate", error)
        };
      }
    }
    /**
     * Complete WebAuthn registration flow.
     * Performs enrollment, challenge, and verification in a single operation for new credentials.
     *
     * @experimental This method is experimental and may change in future releases
     * @param {Object} params - Registration parameters
     * @param {string} params.friendlyName - User-friendly name for the credential
     * @param {string} params.rpId - Relying Party ID (defaults to current hostname)
     * @param {string[]} params.rpOrigins - Allowed origins (defaults to current origin)
     * @param {AbortSignal} params.signal - Optional abort signal
     * @param {PublicKeyCredentialCreationOptionsFuture} overrides - Override options for navigator.credentials.create
     * @returns {Promise<RequestResult<AuthMFAVerifyResponseData, WebAuthnError | AuthError>>} Registration result
     * @see {@link https://w3c.github.io/webauthn/#sctn-registering-a-new-credential W3C WebAuthn Spec - Registration Ceremony}
     * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/PublicKeyCredentialCreationOptions MDN - PublicKeyCredentialCreationOptions}
     */
    async _register({ friendlyName, webauthn: { rpId = typeof window !== "undefined" ? window.location.hostname : void 0, rpOrigins = typeof window !== "undefined" ? [window.location.origin] : void 0, signal } = {} }, overrides) {
      if (!rpId) {
        return {
          data: null,
          error: new AuthError("rpId is required for WebAuthn registration")
        };
      }
      try {
        if (!browserSupportsWebAuthn()) {
          return {
            data: null,
            error: new AuthUnknownError("Browser does not support WebAuthn", null)
          };
        }
        const { data: factor, error: enrollError } = await this._enroll({
          friendlyName
        });
        if (!factor) {
          await this.client.mfa.listFactors().then((factors) => {
            var _a;
            return (_a = factors.data) === null || _a === void 0 ? void 0 : _a.all.find((v) => v.factor_type === "webauthn" && v.friendly_name === friendlyName && v.status === "unverified");
          }).then((factor2) => factor2 ? this.client.mfa.unenroll({ factorId: factor2 === null || factor2 === void 0 ? void 0 : factor2.id }) : void 0);
          return { data: null, error: enrollError };
        }
        const { data: challengeResponse, error: challengeError } = await this._challenge({
          factorId: factor.id,
          friendlyName: factor.friendly_name,
          webauthn: { rpId, rpOrigins },
          signal
        }, {
          create: overrides
        });
        if (!challengeResponse) {
          return { data: null, error: challengeError };
        }
        return this._verify({
          factorId: factor.id,
          challengeId: challengeResponse.challengeId,
          webauthn: {
            rpId,
            rpOrigins,
            type: challengeResponse.webauthn.type,
            credential_response: challengeResponse.webauthn.credential_response
          }
        });
      } catch (error) {
        if (isAuthError(error)) {
          return { data: null, error };
        }
        return {
          data: null,
          error: new AuthUnknownError("Unexpected error in register", error)
        };
      }
    }
  };

  // node_modules/@supabase/auth-js/dist/module/GoTrueClient.js
  polyfillGlobalThis();
  var DEFAULT_OPTIONS = {
    url: GOTRUE_URL,
    storageKey: STORAGE_KEY,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    headers: DEFAULT_HEADERS,
    flowType: "implicit",
    debug: false,
    hasCustomAuthorizationHeader: false,
    throwOnError: false,
    lockAcquireTimeout: 5e3,
    // 5 seconds. Only used when a custom `lock` is supplied. TODO(v3): remove.
    skipAutoInitialize: false,
    experimental: {}
  };
  var GLOBAL_JWKS = {};
  var deprecatedLockWarned = false;
  var GoTrueClient = class _GoTrueClient {
    /**
     * The JWKS used for verifying asymmetric JWTs
     */
    get jwks() {
      var _a, _b;
      return (_b = (_a = GLOBAL_JWKS[this.storageKey]) === null || _a === void 0 ? void 0 : _a.jwks) !== null && _b !== void 0 ? _b : { keys: [] };
    }
    set jwks(value) {
      GLOBAL_JWKS[this.storageKey] = Object.assign(Object.assign({}, GLOBAL_JWKS[this.storageKey]), { jwks: value });
    }
    get jwks_cached_at() {
      var _a, _b;
      return (_b = (_a = GLOBAL_JWKS[this.storageKey]) === null || _a === void 0 ? void 0 : _a.cachedAt) !== null && _b !== void 0 ? _b : Number.MIN_SAFE_INTEGER;
    }
    set jwks_cached_at(value) {
      GLOBAL_JWKS[this.storageKey] = Object.assign(Object.assign({}, GLOBAL_JWKS[this.storageKey]), { cachedAt: value });
    }
    /**
     * Create a new client for use in the browser.
     *
     * @example Using supabase-js (recommended)
     * ```ts
     * import { createClient } from '@supabase/supabase-js'
     *
     * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
     * const { data, error } = await supabase.auth.getUser()
     * ```
     *
     * @example Standalone import for bundle-sensitive environments
     * ```ts
     * import { GoTrueClient } from '@supabase/auth-js'
     *
     * const auth = new GoTrueClient({
     *   url: 'https://xyzcompany.supabase.co/auth/v1',
     *   headers: { apikey: 'your-publishable-key' },
     *   storageKey: 'supabase-auth',
     * })
     * ```
     */
    constructor(options2) {
      var _a, _b, _c;
      this.userStorage = null;
      this.memoryStorage = null;
      this.stateChangeEmitters = /* @__PURE__ */ new Map();
      this.autoRefreshTicker = null;
      this.autoRefreshTickTimeout = null;
      this.visibilityChangedCallback = null;
      this.refreshingDeferred = null;
      this.lastRefreshFailure = null;
      this._sessionRemovalEpoch = 0;
      this.initializePromise = null;
      this._pendingInitNotifications = null;
      this.detectSessionInUrl = true;
      this.hasCustomAuthorizationHeader = false;
      this.suppressGetSessionWarning = false;
      this.lock = null;
      this.lockAcquired = false;
      this.pendingInLock = [];
      this.broadcastChannel = null;
      this.logger = console.log;
      const settings2 = Object.assign(Object.assign({}, DEFAULT_OPTIONS), options2);
      this.storageKey = settings2.storageKey;
      this.instanceID = (_a = _GoTrueClient.nextInstanceID[this.storageKey]) !== null && _a !== void 0 ? _a : 0;
      _GoTrueClient.nextInstanceID[this.storageKey] = this.instanceID + 1;
      this.logDebugMessages = !!settings2.debug;
      if (typeof settings2.debug === "function") {
        this.logger = settings2.debug;
      }
      if (this.instanceID > 0 && isBrowser()) {
        const message = `${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;
        console.warn(message);
        if (this.logDebugMessages) {
          console.trace(message);
        }
      }
      this.persistSession = settings2.persistSession;
      this.autoRefreshToken = settings2.autoRefreshToken;
      this.experimental = (_b = settings2.experimental) !== null && _b !== void 0 ? _b : {};
      this.admin = new GoTrueAdminApi({
        url: settings2.url,
        headers: settings2.headers,
        fetch: settings2.fetch,
        experimental: this.experimental
      });
      this.url = settings2.url;
      this.headers = settings2.headers;
      this.fetch = resolveFetch(settings2.fetch);
      this.detectSessionInUrl = settings2.detectSessionInUrl;
      this.flowType = settings2.flowType;
      this.hasCustomAuthorizationHeader = settings2.hasCustomAuthorizationHeader;
      this.throwOnError = settings2.throwOnError;
      this.lockAcquireTimeout = settings2.lockAcquireTimeout;
      if (settings2.lock != null) {
        this.lock = settings2.lock;
        if (!deprecatedLockWarned) {
          deprecatedLockWarned = true;
          console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`);
        }
      }
      if (!this.jwks) {
        this.jwks = { keys: [] };
        this.jwks_cached_at = Number.MIN_SAFE_INTEGER;
      }
      this.mfa = {
        verify: this._verify.bind(this),
        enroll: this._enroll.bind(this),
        unenroll: this._unenroll.bind(this),
        challenge: this._challenge.bind(this),
        listFactors: this._listFactors.bind(this),
        challengeAndVerify: this._challengeAndVerify.bind(this),
        getAuthenticatorAssuranceLevel: this._getAuthenticatorAssuranceLevel.bind(this),
        webauthn: new WebAuthnApi(this),
        recoveryCodes: {
          getStatus: this._getRecoveryCodesStatus.bind(this),
          generate: this._generateRecoveryCodes.bind(this),
          verify: this._verifyRecoveryCode.bind(this),
          regenerate: this._regenerateRecoveryCodes.bind(this),
          unenroll: this._unenrollRecoveryCodes.bind(this)
        }
      };
      this.oauth = {
        getAuthorizationDetails: this._getAuthorizationDetails.bind(this),
        approveAuthorization: this._approveAuthorization.bind(this),
        denyAuthorization: this._denyAuthorization.bind(this),
        listGrants: this._listOAuthGrants.bind(this),
        revokeGrant: this._revokeOAuthGrant.bind(this)
      };
      this.passkey = {
        startRegistration: this._startPasskeyRegistration.bind(this),
        verifyRegistration: this._verifyPasskeyRegistration.bind(this),
        startAuthentication: this._startPasskeyAuthentication.bind(this),
        verifyAuthentication: this._verifyPasskeyAuthentication.bind(this),
        list: this._listPasskeys.bind(this),
        update: this._updatePasskey.bind(this),
        delete: this._deletePasskey.bind(this)
      };
      if (this.persistSession) {
        if (settings2.storage) {
          this.storage = settings2.storage;
        } else {
          if (supportsLocalStorage()) {
            this.storage = globalThis.localStorage;
          } else {
            this.memoryStorage = {};
            this.storage = memoryLocalStorageAdapter(this.memoryStorage);
          }
        }
        if (settings2.userStorage) {
          this.userStorage = settings2.userStorage;
        }
      } else {
        this.memoryStorage = {};
        this.storage = memoryLocalStorageAdapter(this.memoryStorage);
      }
      if (isBrowser() && globalThis.BroadcastChannel && this.persistSession && this.storageKey) {
        try {
          this.broadcastChannel = new globalThis.BroadcastChannel(this.storageKey);
        } catch (e) {
          console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available", e);
        }
        (_c = this.broadcastChannel) === null || _c === void 0 ? void 0 : _c.addEventListener("message", async (event) => {
          this._debug("received broadcast notification from other tab or client", event);
          if (event.data.event === "TOKEN_REFRESHED" || event.data.event === "SIGNED_IN") {
            this.lastRefreshFailure = null;
          }
          try {
            await this._notifyAllSubscribers(event.data.event, event.data.session, false);
          } catch (error) {
            this._debug("#broadcastChannel", "error", error);
          }
        });
      }
      if (!settings2.skipAutoInitialize) {
        this.initialize().catch((error) => {
          this._debug("#initialize()", "error", error);
        });
      }
    }
    /**
     * Returns whether error throwing mode is enabled for this client.
     */
    isThrowOnErrorEnabled() {
      return this.throwOnError;
    }
    /**
     * Centralizes return handling with optional error throwing. When `throwOnError` is enabled
     * and the provided result contains a non-nullish error, the error is thrown instead of
     * being returned. This ensures consistent behavior across all public API methods.
     */
    _returnResult(result) {
      if (this.throwOnError && result && result.error) {
        throw result.error;
      }
      return result;
    }
    _logPrefix() {
      return `GoTrueClient@${this.storageKey}:${this.instanceID} (${version}) ${(/* @__PURE__ */ new Date()).toISOString()}`;
    }
    _debug(...args) {
      if (this.logDebugMessages) {
        this.logger(this._logPrefix(), ...args);
      }
      return this;
    }
    /**
     * Initialize the auth client by loading the session from storage or
     * detecting it from the URL after an OAuth, magic-link, or password-recovery
     * redirect.
     *
     * **Most callers do not need to invoke this directly.** The client calls it
     * automatically during construction, and to react to sign-in events (including
     * post-redirect events) you should subscribe to [`onAuthStateChange`](/docs/reference/javascript/auth-onauthstatechange) rather
     * than awaiting `initialize()`.
     *
     * You only need to call it manually when you have opted out of the automatic
     * call by passing `skipAutoInitialize: true` — for example, in an SSR context
     * where you need to control initialization timing. In that case, awaiting
     * `initialize()` returns the resolved session result (or any error encountered
     * while detecting it from the URL).
     *
     * @category Auth
     */
    async initialize() {
      var _a;
      if (this.initializePromise) {
        return await this.initializePromise;
      }
      this._pendingInitNotifications = [];
      this.initializePromise = (async () => {
        if (this.lock != null) {
          return await this._acquireLock(this.lockAcquireTimeout, async () => {
            return await this._initialize();
          });
        }
        return await this._initialize();
      })();
      const result = await this.initializePromise;
      const queue2 = (_a = this._pendingInitNotifications) !== null && _a !== void 0 ? _a : [];
      this._pendingInitNotifications = null;
      for (const n of queue2) {
        await this._notifyAllSubscribers(n.event, n.session, n.broadcast);
      }
      return result;
    }
    /**
     * IMPORTANT:
     * 1. Never throw in this method, as it is called from the constructor
     * 2. Never return a session from this method as it would be cached over
     *    the whole lifetime of the client
     */
    async _initialize() {
      var _a;
      try {
        let params = {};
        let callbackUrlType = "none";
        if (isBrowser()) {
          params = parseParametersFromURL(window.location.href);
          if (this._isImplicitGrantCallback(params)) {
            callbackUrlType = "implicit";
          } else if (await this._isPKCECallback(params)) {
            callbackUrlType = "pkce";
          }
        }
        if (isBrowser() && this.detectSessionInUrl && callbackUrlType !== "none") {
          const { data: data2, error } = await this._getSessionFromURL(params, callbackUrlType);
          if (error) {
            this._debug("#_initialize()", "error detecting session from URL", error);
            if (isAuthImplicitGrantRedirectError(error)) {
              const errorCode = (_a = error.details) === null || _a === void 0 ? void 0 : _a.code;
              if (errorCode === "identity_already_exists" || errorCode === "identity_not_found" || errorCode === "single_identity_not_deletable") {
                return { error };
              }
            }
            return { error };
          }
          const { session, redirectType } = data2;
          this._debug("#_initialize()", "detected session in URL", session, "redirect type", redirectType);
          await this._saveSession(session);
          setTimeout(async () => {
            if (redirectType === "recovery") {
              await this._notifyAllSubscribers("PASSWORD_RECOVERY", session);
            } else {
              await this._notifyAllSubscribers("SIGNED_IN", session);
            }
          }, 0);
          return { error: null };
        }
        await this._recoverAndRefresh();
        return { error: null };
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ error });
        }
        return this._returnResult({
          error: new AuthUnknownError("Unexpected error during initialization", error)
        });
      } finally {
        await this._handleVisibilityChange();
        this._debug("#_initialize()", "end");
      }
    }
    /**
     * Creates a new anonymous user.
     *
     * @returns A session where the is_anonymous claim in the access token JWT set to true
     *
     * @category Auth
     *
     * @remarks
     * - Returns an anonymous user
     * - It is recommended to set up captcha for anonymous sign-ins to prevent abuse. You can pass in the captcha token in the `options` param.
     *
     * @example Create an anonymous user
     * ```js
     * const { data, error } = await supabase.auth.signInAnonymously({
     *   options: {
     *     captchaToken
     *   }
     * });
     * ```
     *
     * @exampleResponse Create an anonymous user
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "",
     *       "phone": "",
     *       "last_sign_in_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {},
     *       "user_metadata": {},
     *       "identities": [],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z",
     *       "is_anonymous": true
     *     },
     *     "session": {
     *       "access_token": "<ACCESS_TOKEN>",
     *       "token_type": "bearer",
     *       "expires_in": 3600,
     *       "expires_at": 1700000000,
     *       "refresh_token": "<REFRESH_TOKEN>",
     *       "user": {
     *         "id": "11111111-1111-1111-1111-111111111111",
     *         "aud": "authenticated",
     *         "role": "authenticated",
     *         "email": "",
     *         "phone": "",
     *         "last_sign_in_at": "2024-01-01T00:00:00Z",
     *         "app_metadata": {},
     *         "user_metadata": {},
     *         "identities": [],
     *         "created_at": "2024-01-01T00:00:00Z",
     *         "updated_at": "2024-01-01T00:00:00Z",
     *         "is_anonymous": true
     *       }
     *     }
     *   },
     *   "error": null
     * }
     * ```
     *
     * @example Create an anonymous user with custom user metadata
     * ```js
     * const { data, error } = await supabase.auth.signInAnonymously({
     *   options: {
     *     data
     *   }
     * })
     * ```
     */
    async signInAnonymously(credentials) {
      var _a, _b, _c;
      try {
        const res = await _request(this.fetch, "POST", `${this.url}/signup`, {
          headers: this.headers,
          body: {
            data: (_b = (_a = credentials === null || credentials === void 0 ? void 0 : credentials.options) === null || _a === void 0 ? void 0 : _a.data) !== null && _b !== void 0 ? _b : {},
            gotrue_meta_security: { captcha_token: (_c = credentials === null || credentials === void 0 ? void 0 : credentials.options) === null || _c === void 0 ? void 0 : _c.captchaToken }
          },
          xform: _sessionResponse
        });
        const { data: data2, error } = res;
        if (error || !data2) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        const session = data2.session;
        const user = data2.user;
        if (data2.session) {
          await this._saveSession(data2.session);
          await this._notifyAllSubscribers("SIGNED_IN", session);
        }
        return this._returnResult({ data: { user, session }, error: null });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    /**
     * Creates a new user.
     *
     * Be aware that if a user account exists in the system you may get back an
     * error message that attempts to hide this information from the user.
     * This method has support for [PKCE](/docs/guides/auth/sessions/pkce-flow) via email signups. The PKCE flow cannot be used when autoconfirm is enabled.
     *
     * @returns A logged-in session if the server has "autoconfirm" ON
     * @returns A user if the server has "autoconfirm" OFF
     *
     * @category Auth
     *
     * @remarks
     * - By default, the user needs to verify their email address before logging in. To turn this off, disable **Confirm email** in [your project](/dashboard/project/_/auth/providers).
     * - **Confirm email** determines if users need to confirm their email address after signing up.
     *   - If **Confirm email** is enabled, a `user` is returned but `session` is null.
     *   - If **Confirm email** is disabled, both a `user` and a `session` are returned.
     * - When the user confirms their email address, they are redirected to the [`SITE_URL`](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls) by default. You can modify your `SITE_URL` or add additional redirect URLs in [your project](/dashboard/project/_/auth/url-configuration).
     * - If signUp() is called for an existing confirmed user:
     *   - When both **Confirm email** and **Confirm phone** (even when phone provider is disabled) are enabled in [your project](/dashboard/project/_/auth/providers), an obfuscated/fake user object is returned.
     *   - When either **Confirm email** or **Confirm phone** (even when phone provider is disabled) is disabled, the error message, `User already registered` is returned.
     * - To fetch the currently logged-in user, refer to [`getUser()`](/docs/reference/javascript/auth-getuser).
     *
     * @example Sign up with an email and password
     * ```js
     * const { data, error } = await supabase.auth.signUp({
     *   email: 'example@email.com',
     *   password: 'example-password',
     * })
     * ```
     *
     * @exampleResponse Sign up with an email and password
     * ```json
     * // Some fields may be null if "confirm email" is enabled.
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "example@email.com",
     *       "email_confirmed_at": "2024-01-01T00:00:00Z",
     *       "phone": "",
     *       "last_sign_in_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         "provider": "email",
     *         "providers": [
     *           "email"
     *         ]
     *       },
     *       "user_metadata": {},
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "example@email.com"
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z"
     *     },
     *     "session": {
     *       "access_token": "<ACCESS_TOKEN>",
     *       "token_type": "bearer",
     *       "expires_in": 3600,
     *       "expires_at": 1700000000,
     *       "refresh_token": "<REFRESH_TOKEN>",
     *       "user": {
     *         "id": "11111111-1111-1111-1111-111111111111",
     *         "aud": "authenticated",
     *         "role": "authenticated",
     *         "email": "example@email.com",
     *         "email_confirmed_at": "2024-01-01T00:00:00Z",
     *         "phone": "",
     *         "last_sign_in_at": "2024-01-01T00:00:00Z",
     *         "app_metadata": {
     *           "provider": "email",
     *           "providers": [
     *             "email"
     *           ]
     *         },
     *         "user_metadata": {},
     *         "identities": [
     *           {
     *             "identity_id": "22222222-2222-2222-2222-222222222222",
     *             "id": "11111111-1111-1111-1111-111111111111",
     *             "user_id": "11111111-1111-1111-1111-111111111111",
     *             "identity_data": {
     *               "email": "example@email.com",
     *               "email_verified": false,
     *               "phone_verified": false,
     *               "sub": "11111111-1111-1111-1111-111111111111"
     *             },
     *             "provider": "email",
     *             "last_sign_in_at": "2024-01-01T00:00:00Z",
     *             "created_at": "2024-01-01T00:00:00Z",
     *             "updated_at": "2024-01-01T00:00:00Z",
     *             "email": "example@email.com"
     *           }
     *         ],
     *         "created_at": "2024-01-01T00:00:00Z",
     *         "updated_at": "2024-01-01T00:00:00Z"
     *       }
     *     }
     *   },
     *   "error": null
     * }
     * ```
     *
     * @example Sign up with a phone number and password (SMS)
     * ```js
     * const { data, error } = await supabase.auth.signUp({
     *   phone: '123456789',
     *   password: 'example-password',
     *   options: {
     *     channel: 'sms'
     *   }
     * })
     * ```
     *
     * @exampleDescription Sign up with a phone number and password (whatsapp)
     * The user will be sent a WhatsApp message which contains a OTP. By default, a given user can only request a OTP once every 60 seconds. Note that a user will need to have a valid WhatsApp account that is linked to Twilio in order to use this feature.
     *
     * @example Sign up with a phone number and password (whatsapp)
     * ```js
     * const { data, error } = await supabase.auth.signUp({
     *   phone: '123456789',
     *   password: 'example-password',
     *   options: {
     *     channel: 'whatsapp'
     *   }
     * })
     * ```
     *
     * @example Sign up with additional user metadata
     * ```js
     * const { data, error } = await supabase.auth.signUp(
     *   {
     *     email: 'example@email.com',
     *     password: 'example-password',
     *     options: {
     *       data: {
     *         first_name: 'John',
     *         age: 27,
     *       }
     *     }
     *   }
     * )
     * ```
     *
     * @exampleDescription Sign up with a redirect URL
     * - See [redirect URLs and wildcards](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls) to add additional redirect URLs to your project.
     *
     * @example Sign up with a redirect URL
     * ```js
     * const { data, error } = await supabase.auth.signUp(
     *   {
     *     email: 'example@email.com',
     *     password: 'example-password',
     *     options: {
     *       emailRedirectTo: 'https://example.com/welcome'
     *     }
     *   }
     * )
     * ```
     */
    async signUp(credentials) {
      var _a, _b, _c;
      let flowId = null;
      try {
        let res;
        if ("email" in credentials) {
          const { email, password, options: options2 } = credentials;
          let codeChallenge = null;
          let codeChallengeMethod = null;
          if (this.flowType === "pkce") {
            ;
            [codeChallenge, codeChallengeMethod, flowId] = await this._getCodeChallengeAndMethod();
          }
          res = await _request(this.fetch, "POST", `${this.url}/signup`, {
            headers: this.headers,
            redirectTo: this._maybeAppendFlowIdToRedirect(options2 === null || options2 === void 0 ? void 0 : options2.emailRedirectTo, flowId),
            body: {
              email,
              password,
              data: (_a = options2 === null || options2 === void 0 ? void 0 : options2.data) !== null && _a !== void 0 ? _a : {},
              gotrue_meta_security: { captcha_token: options2 === null || options2 === void 0 ? void 0 : options2.captchaToken },
              code_challenge: codeChallenge,
              code_challenge_method: codeChallengeMethod
            },
            xform: _sessionResponse
          });
        } else if ("phone" in credentials) {
          const { phone, password, options: options2 } = credentials;
          res = await _request(this.fetch, "POST", `${this.url}/signup`, {
            headers: this.headers,
            body: {
              phone,
              password,
              data: (_b = options2 === null || options2 === void 0 ? void 0 : options2.data) !== null && _b !== void 0 ? _b : {},
              channel: (_c = options2 === null || options2 === void 0 ? void 0 : options2.channel) !== null && _c !== void 0 ? _c : "sms",
              gotrue_meta_security: { captcha_token: options2 === null || options2 === void 0 ? void 0 : options2.captchaToken }
            },
            xform: _sessionResponse
          });
        } else {
          throw new AuthInvalidCredentialsError("You must provide either an email or phone number and a password");
        }
        const { data: data2, error } = res;
        if (error || !data2) {
          await removePKCEVerifier(this.storage, this.storageKey, flowId);
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        const session = data2.session;
        const user = data2.user;
        if (data2.session) {
          await this._saveSession(data2.session);
          await this._notifyAllSubscribers("SIGNED_IN", session);
        }
        return this._returnResult({ data: { user, session }, error: null });
      } catch (error) {
        await removePKCEVerifier(this.storage, this.storageKey, flowId);
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    /**
     * Log in an existing user with an email and password or phone and password.
     *
     * Be aware that you may get back an error message that will not distinguish
     * between the cases where the account does not exist or that the
     * email/phone and password combination is wrong or that the account can only
     * be accessed via social sign-in.
     *
     * @category Auth
     *
     * @remarks
     * - Requires either an email and password or a phone number and password.
     *
     * @example Sign in with email and password
     * ```js
     * const { data, error } = await supabase.auth.signInWithPassword({
     *   email: 'example@email.com',
     *   password: 'example-password',
     * })
     * ```
     *
     * @exampleResponse Sign in with email and password
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "example@email.com",
     *       "email_confirmed_at": "2024-01-01T00:00:00Z",
     *       "phone": "",
     *       "last_sign_in_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         "provider": "email",
     *         "providers": [
     *           "email"
     *         ]
     *       },
     *       "user_metadata": {},
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "example@email.com"
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z"
     *     },
     *     "session": {
     *       "access_token": "<ACCESS_TOKEN>",
     *       "token_type": "bearer",
     *       "expires_in": 3600,
     *       "expires_at": 1700000000,
     *       "refresh_token": "<REFRESH_TOKEN>",
     *       "user": {
     *         "id": "11111111-1111-1111-1111-111111111111",
     *         "aud": "authenticated",
     *         "role": "authenticated",
     *         "email": "example@email.com",
     *         "email_confirmed_at": "2024-01-01T00:00:00Z",
     *         "phone": "",
     *         "last_sign_in_at": "2024-01-01T00:00:00Z",
     *         "app_metadata": {
     *           "provider": "email",
     *           "providers": [
     *             "email"
     *           ]
     *         },
     *         "user_metadata": {},
     *         "identities": [
     *           {
     *             "identity_id": "22222222-2222-2222-2222-222222222222",
     *             "id": "11111111-1111-1111-1111-111111111111",
     *             "user_id": "11111111-1111-1111-1111-111111111111",
     *             "identity_data": {
     *               "email": "example@email.com",
     *               "email_verified": false,
     *               "phone_verified": false,
     *               "sub": "11111111-1111-1111-1111-111111111111"
     *             },
     *             "provider": "email",
     *             "last_sign_in_at": "2024-01-01T00:00:00Z",
     *             "created_at": "2024-01-01T00:00:00Z",
     *             "updated_at": "2024-01-01T00:00:00Z",
     *             "email": "example@email.com"
     *           }
     *         ],
     *         "created_at": "2024-01-01T00:00:00Z",
     *         "updated_at": "2024-01-01T00:00:00Z"
     *       }
     *     }
     *   },
     *   "error": null
     * }
     * ```
     *
     * @example Sign in with phone and password
     * ```js
     * const { data, error } = await supabase.auth.signInWithPassword({
     *   phone: '+13334445555',
     *   password: 'some-password',
     * })
     * ```
     *
     * @exampleDescription Handling errors
     * Log the full `error` object so fields like `code`, `status`, and `name` aren't hidden. The `error.code` (e.g. `'invalid_credentials'`, `'email_not_confirmed'`) is often more useful for branching than `error.message`, and the full object surfaces both.
     *
     * @example Handling errors
     * ```js
     * const { data, error } = await supabase.auth.signInWithPassword({
     *   email: 'example@email.com',
     *   password: 'example-password',
     * })
     * if (error) {
     *   console.error(error)
     *   return
     * }
     * ```
     */
    async signInWithPassword(credentials) {
      try {
        let res;
        if ("email" in credentials) {
          const { email, password, options: options2 } = credentials;
          res = await _request(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
            headers: this.headers,
            body: {
              email,
              password,
              gotrue_meta_security: { captcha_token: options2 === null || options2 === void 0 ? void 0 : options2.captchaToken }
            },
            xform: _sessionResponsePassword
          });
        } else if ("phone" in credentials) {
          const { phone, password, options: options2 } = credentials;
          res = await _request(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
            headers: this.headers,
            body: {
              phone,
              password,
              gotrue_meta_security: { captcha_token: options2 === null || options2 === void 0 ? void 0 : options2.captchaToken }
            },
            xform: _sessionResponsePassword
          });
        } else {
          throw new AuthInvalidCredentialsError("You must provide either an email or phone number and a password");
        }
        const { data: data2, error } = res;
        if (error) {
          return this._returnResult({ data: { user: null, session: null }, error });
        } else if (!data2 || !data2.session || !data2.user) {
          const invalidTokenError = new AuthInvalidTokenResponseError();
          return this._returnResult({ data: { user: null, session: null }, error: invalidTokenError });
        }
        if (data2.session) {
          await this._saveSession(data2.session);
          await this._notifyAllSubscribers("SIGNED_IN", data2.session);
        }
        return this._returnResult({
          data: Object.assign({ user: data2.user, session: data2.session }, data2.weak_password ? { weakPassword: data2.weak_password } : null),
          error
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    /**
     * Log in an existing user via a third-party provider.
     * This method supports the [PKCE flow](/docs/guides/auth/sessions/pkce-flow).
     *
     * @category Auth
     *
     * @remarks
     * - This method is used for signing in using [social sign-in (OAuth) providers](/docs/guides/auth/social-sign-in).
     * - It works by redirecting your application to the provider's authorization screen, before bringing back the user to your app.
     *
     * @example Sign in using a third-party provider
     * ```js
     * const { data, error } = await supabase.auth.signInWithOAuth({
     *   provider: 'github'
     * })
     * ```
     *
     * @exampleResponse Sign in using a third-party provider
     * ```json
     * {
     *   data: {
     *     provider: 'github',
     *     url: <PROVIDER_URL_TO_REDIRECT_TO>,
     *     flowId: <PKCE_FLOW_ID_OR_NULL>
     *   },
     *   error: null
     * }
     * ```
     *
     * @exampleDescription Sign in using a third-party provider with redirect
     * - When the OAuth provider successfully authenticates the user, they are redirected to the URL specified in the `redirectTo` parameter. This parameter defaults to the [`SITE_URL`](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls). It does not redirect the user immediately after invoking this method.
     * - See [redirect URLs and wildcards](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls) to add additional redirect URLs to your project.
     *
     * @example Sign in using a third-party provider with redirect
     * ```js
     * const { data, error } = await supabase.auth.signInWithOAuth({
     *   provider: 'github',
     *   options: {
     *     redirectTo: 'https://example.com/welcome'
     *   }
     * })
     * ```
     *
     * @exampleDescription Sign in with scopes and access provider tokens
     * If you need additional access from an OAuth provider, in order to access provider specific APIs in the name of the user, you can do this by passing in the scopes the user should authorize for your application. Note that the `scopes` option takes in **a space-separated list** of scopes.
     *
     * Because OAuth sign-in often includes redirects, you should register an [`onAuthStateChange`](/docs/reference/javascript/auth-onauthstatechange) callback immediately after you create the Supabase client. This callback will listen for the presence of `provider_token` and `provider_refresh_token` properties on the `session` object and store them in local storage. The client library will emit these values **only once** immediately after the user signs in. You can then access them by looking them up in local storage, or send them to your backend servers for further processing.
     *
     * Finally, make sure you remove them from local storage on the `SIGNED_OUT` event. If the OAuth provider supports token revocation, make sure you call those APIs either from the frontend or schedule them to be called on the backend.
     *
     * @example Sign in with scopes and access provider tokens
     * ```js
     * // Register this immediately after calling createClient!
     * // Because signInWithOAuth causes a redirect, you need to fetch the
     * // provider tokens from the callback.
     * supabase.auth.onAuthStateChange((event, session) => {
     *   if (session && session.provider_token) {
     *     window.localStorage.setItem('oauth_provider_token', session.provider_token)
     *   }
     *
     *   if (session && session.provider_refresh_token) {
     *     window.localStorage.setItem('oauth_provider_refresh_token', session.provider_refresh_token)
     *   }
     *
     *   if (event === 'SIGNED_OUT') {
     *     window.localStorage.removeItem('oauth_provider_token')
     *     window.localStorage.removeItem('oauth_provider_refresh_token')
     *   }
     * })
     *
     * // Call this on your Sign in with GitHub button to initiate OAuth
     * // with GitHub with the requested elevated scopes.
     * await supabase.auth.signInWithOAuth({
     *   provider: 'github',
     *   options: {
     *     scopes: 'repo gist notifications'
     *   }
     * })
     * ```
     */
    async signInWithOAuth(credentials) {
      var _a, _b, _c, _d;
      return await this._handleProviderSignIn(credentials.provider, {
        redirectTo: (_a = credentials.options) === null || _a === void 0 ? void 0 : _a.redirectTo,
        scopes: (_b = credentials.options) === null || _b === void 0 ? void 0 : _b.scopes,
        queryParams: (_c = credentials.options) === null || _c === void 0 ? void 0 : _c.queryParams,
        skipBrowserRedirect: (_d = credentials.options) === null || _d === void 0 ? void 0 : _d.skipBrowserRedirect
      });
    }
    /**
     * Log in an existing user by exchanging an Auth Code issued during the [PKCE flow](/docs/guides/auth/sessions/pkce-flow).
     *
     * @category Auth
     *
     * @remarks
     * - Used when `flowType` is set to `pkce` in client options.
     * - When several PKCE flows are in flight at once, pass `options.flowId` so
     *   the code is exchanged with the verifier created by that specific flow.
     *   The flow id is returned by `signInWithOAuth`, and with
     *   `experimental.appendPkceFlowIdToRedirects` enabled it also arrives on
     *   your callback URL as the reserved `sb_flow_id` query parameter (read
     *   automatically in a browser).
     * - When a flow id is present but its stored verifier is gone (evicted,
     *   already used, or from another device), the call fails with a verifier
     *   missing error instead of trying another flow's verifier — a mismatched
     *   verifier would consume the single-use code. Without any flow id the
     *   most recently stored verifier is used, as before.
     *
     * @example Exchange Auth Code
     * ```js
     * supabase.auth.exchangeCodeForSession('34e770dd-9ff9-416c-87fa-43b31d7ef225')
     * ```
     *
     * @example Exchange Auth Code for a specific flow (e.g. in a server-side callback handler)
     * ```js
     * const flowId = requestUrl.searchParams.get('sb_flow_id')
     * supabase.auth.exchangeCodeForSession(code, flowId ? { flowId } : undefined)
     * ```
     *
     * @exampleResponse Exchange Auth Code
     * ```json
     * {
     *   "data": {
     *     session: {
     *       access_token: '<ACCESS_TOKEN>',
     *       token_type: 'bearer',
     *       expires_in: 3600,
     *       expires_at: 1700000000,
     *       refresh_token: '<REFRESH_TOKEN>',
     *       user: {
     *         id: '11111111-1111-1111-1111-111111111111',
     *         aud: 'authenticated',
     *         role: 'authenticated',
     *         email: 'example@email.com'
     *         email_confirmed_at: '2024-01-01T00:00:00Z',
     *         phone: '',
     *         confirmation_sent_at: '2024-01-01T00:00:00Z',
     *         confirmed_at: '2024-01-01T00:00:00Z',
     *         last_sign_in_at: '2024-01-01T00:00:00Z',
     *         app_metadata: {
     *           "provider": "email",
     *           "providers": [
     *             "email",
     *             "<OTHER_PROVIDER>"
     *           ]
     *         },
     *         user_metadata: {
     *           email: 'email@email.com',
     *           email_verified: true,
     *           full_name: 'User Name',
     *           iss: '<ISS>',
     *           name: 'User Name',
     *           phone_verified: false,
     *           provider_id: '<PROVIDER_ID>',
     *           sub: '<SUB>'
     *         },
     *         identities: [
     *           {
     *             "identity_id": "22222222-2222-2222-2222-222222222222",
     *             "id": "11111111-1111-1111-1111-111111111111",
     *             "user_id": "11111111-1111-1111-1111-111111111111",
     *             "identity_data": {
     *               "email": "example@email.com",
     *               "email_verified": false,
     *               "phone_verified": false,
     *               "sub": "11111111-1111-1111-1111-111111111111"
     *             },
     *             "provider": "email",
     *             "last_sign_in_at": "2024-01-01T00:00:00Z",
     *             "created_at": "2024-01-01T00:00:00Z",
     *             "updated_at": "2024-01-01T00:00:00Z",
     *             "email": "email@example.com"
     *           },
     *           {
     *             "identity_id": "33333333-3333-3333-3333-333333333333",
     *             "id": "<ID>",
     *             "user_id": "<USER_ID>",
     *             "identity_data": {
     *               "email": "example@email.com",
     *               "email_verified": true,
     *               "full_name": "User Name",
     *               "iss": "<ISS>",
     *               "name": "User Name",
     *               "phone_verified": false,
     *               "provider_id": "<PROVIDER_ID>",
     *               "sub": "<SUB>"
     *             },
     *             "provider": "<PROVIDER>",
     *             "last_sign_in_at": "2024-01-01T00:00:00Z",
     *             "created_at": "2024-01-01T00:00:00Z",
     *             "updated_at": "2024-01-01T00:00:00Z",
     *             "email": "example@email.com"
     *           }
     *         ],
     *         created_at: '2024-01-01T00:00:00Z',
     *         updated_at: '2024-01-01T00:00:00Z',
     *         is_anonymous: false
     *       },
     *       provider_token: '<PROVIDER_TOKEN>',
     *       provider_refresh_token: '<PROVIDER_REFRESH_TOKEN>'
     *     },
     *     user: {
     *       id: '11111111-1111-1111-1111-111111111111',
     *       aud: 'authenticated',
     *       role: 'authenticated',
     *       email: 'example@email.com',
     *       email_confirmed_at: '2024-01-01T00:00:00Z',
     *       phone: '',
     *       confirmation_sent_at: '2024-01-01T00:00:00Z',
     *       confirmed_at: '2024-01-01T00:00:00Z',
     *       last_sign_in_at: '2024-01-01T00:00:00Z',
     *       app_metadata: {
     *         provider: 'email',
     *         providers: [
     *           "email",
     *           "<OTHER_PROVIDER>"
     *         ]
     *       },
     *       user_metadata: {
     *         email: 'email@email.com',
     *         email_verified: true,
     *         full_name: 'User Name',
     *         iss: '<ISS>',
     *         name: 'User Name',
     *         phone_verified: false,
     *         provider_id: '<PROVIDER_ID>',
     *         sub: '<SUB>'
     *       },
     *       identities: [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "email@example.com"
     *         },
     *         {
     *           "identity_id": "33333333-3333-3333-3333-333333333333",
     *           "id": "<ID>",
     *           "user_id": "<USER_ID>",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": true,
     *             "full_name": "User Name",
     *             "iss": "<ISS>",
     *             "name": "User Name",
     *             "phone_verified": false,
     *             "provider_id": "<PROVIDER_ID>",
     *             "sub": "<SUB>"
     *           },
     *           "provider": "<PROVIDER>",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "example@email.com"
     *         }
     *       ],
     *       created_at: '2024-01-01T00:00:00Z',
     *       updated_at: '2024-01-01T00:00:00Z',
     *       is_anonymous: false
     *     },
     *     redirectType: null
     *   },
     *   "error": null
     * }
     * ```
     */
    async exchangeCodeForSession(authCode, options2) {
      await this.initializePromise;
      if (this.lock != null) {
        return this._acquireLock(this.lockAcquireTimeout, async () => {
          return this._exchangeCodeForSession(authCode, options2);
        });
      }
      return this._exchangeCodeForSession(authCode, options2);
    }
    /**
     * Signs in a user by verifying a message signed by the user's private key.
     * Supports Ethereum (via Sign-In-With-Ethereum) & Solana (Sign-In-With-Solana) standards,
     * both of which derive from the EIP-4361 standard
     * With slight variation on Solana's side.
     * @reference https://eips.ethereum.org/EIPS/eip-4361
     *
     * @category Auth
     *
     * @remarks
     * - Uses a Web3 (Ethereum, Solana) wallet to sign a user in.
     * - Read up on the [potential for abuse](/docs/guides/auth/auth-web3#potential-for-abuse) before using it.
     *
     * @example Sign in with Solana or Ethereum (Window API)
     * ```js
     *   // uses window.ethereum for the wallet
     *   const { data, error } = await supabase.auth.signInWithWeb3({
     *     chain: 'ethereum',
     *     statement: 'I accept the Terms of Service at https://example.com/tos'
     *   })
     *
     *   // uses window.solana for the wallet
     *   const { data, error } = await supabase.auth.signInWithWeb3({
     *     chain: 'solana',
     *     statement: 'I accept the Terms of Service at https://example.com/tos'
     *   })
     * ```
     *
     * @example Sign in with Ethereum (Message and Signature)
     * ```js
     *   const { data, error } = await supabase.auth.signInWithWeb3({
     *     chain: 'ethereum',
     *     message: '<sign in with ethereum message>',
     *     signature: '<hex of the ethereum signature over the message>',
     *   })
     * ```
     *
     * @example Sign in with Solana (Brave)
     * ```js
     *   const { data, error } = await supabase.auth.signInWithWeb3({
     *     chain: 'solana',
     *     statement: 'I accept the Terms of Service at https://example.com/tos',
     *     wallet: window.braveSolana
     *   })
     * ```
     *
     * @example Sign in with Solana (Wallet Adapter)
     * ```jsx
     *   function SignInButton() {
     *   const wallet = useWallet()
     *
     *   return (
     *     <>
     *       {wallet.connected ? (
     *         <button
     *           onClick={() => {
     *             supabase.auth.signInWithWeb3({
     *               chain: 'solana',
     *               statement: 'I accept the Terms of Service at https://example.com/tos',
     *               wallet,
     *             })
     *           }}
     *         >
     *           Sign in with Solana
     *         </button>
     *       ) : (
     *         <WalletMultiButton />
     *       )}
     *     </>
     *   )
     * }
     *
     * function App() {
     *   const endpoint = clusterApiUrl('devnet')
     *   const wallets = useMemo(() => [], [])
     *
     *   return (
     *     <ConnectionProvider endpoint={endpoint}>
     *       <WalletProvider wallets={wallets}>
     *         <WalletModalProvider>
     *           <SignInButton />
     *         </WalletModalProvider>
     *       </WalletProvider>
     *     </ConnectionProvider>
     *   )
     * }
     * ```
     */
    async signInWithWeb3(credentials) {
      const { chain } = credentials;
      switch (chain) {
        case "ethereum":
          return await this.signInWithEthereum(credentials);
        case "solana":
          return await this.signInWithSolana(credentials);
        default:
          throw new Error(`@supabase/auth-js: Unsupported chain "${chain}"`);
      }
    }
    async signInWithEthereum(credentials) {
      var _a, _b, _c, _d, _f, _g, _h, _j, _k, _l, _m;
      let message;
      let signature;
      if ("message" in credentials) {
        message = credentials.message;
        signature = credentials.signature;
      } else {
        const { chain, wallet, statement, options: options2 } = credentials;
        let resolvedWallet;
        if (!isBrowser()) {
          if (typeof wallet !== "object" || !(options2 === null || options2 === void 0 ? void 0 : options2.url)) {
            throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
          }
          resolvedWallet = wallet;
        } else if (typeof wallet === "object") {
          resolvedWallet = wallet;
        } else {
          const windowAny = window;
          if ("ethereum" in windowAny && typeof windowAny.ethereum === "object" && "request" in windowAny.ethereum && typeof windowAny.ethereum.request === "function") {
            resolvedWallet = windowAny.ethereum;
          } else {
            throw new Error(`@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.`);
          }
        }
        const url = new URL((_a = options2 === null || options2 === void 0 ? void 0 : options2.url) !== null && _a !== void 0 ? _a : window.location.href);
        const accounts = await resolvedWallet.request({
          method: "eth_requestAccounts"
        }).then((accs) => accs).catch(() => {
          throw new Error(`@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid`);
        });
        if (!accounts || accounts.length === 0) {
          throw new Error(`@supabase/auth-js: No accounts available. Please ensure the wallet is connected.`);
        }
        const address = getAddress(accounts[0]);
        let chainId = (_b = options2 === null || options2 === void 0 ? void 0 : options2.signInWithEthereum) === null || _b === void 0 ? void 0 : _b.chainId;
        if (!chainId) {
          const chainIdHex = await resolvedWallet.request({
            method: "eth_chainId"
          });
          chainId = fromHex(chainIdHex);
        }
        const siweMessage = {
          domain: url.host,
          address,
          statement,
          uri: url.href,
          version: "1",
          chainId,
          nonce: (_c = options2 === null || options2 === void 0 ? void 0 : options2.signInWithEthereum) === null || _c === void 0 ? void 0 : _c.nonce,
          issuedAt: (_f = (_d = options2 === null || options2 === void 0 ? void 0 : options2.signInWithEthereum) === null || _d === void 0 ? void 0 : _d.issuedAt) !== null && _f !== void 0 ? _f : /* @__PURE__ */ new Date(),
          expirationTime: (_g = options2 === null || options2 === void 0 ? void 0 : options2.signInWithEthereum) === null || _g === void 0 ? void 0 : _g.expirationTime,
          notBefore: (_h = options2 === null || options2 === void 0 ? void 0 : options2.signInWithEthereum) === null || _h === void 0 ? void 0 : _h.notBefore,
          requestId: (_j = options2 === null || options2 === void 0 ? void 0 : options2.signInWithEthereum) === null || _j === void 0 ? void 0 : _j.requestId,
          resources: (_k = options2 === null || options2 === void 0 ? void 0 : options2.signInWithEthereum) === null || _k === void 0 ? void 0 : _k.resources
        };
        message = createSiweMessage(siweMessage);
        signature = await resolvedWallet.request({
          method: "personal_sign",
          params: [toHex(message), address]
        });
      }
      try {
        const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
          headers: this.headers,
          body: Object.assign({
            chain: "ethereum",
            message,
            signature
          }, ((_l = credentials.options) === null || _l === void 0 ? void 0 : _l.captchaToken) ? { gotrue_meta_security: { captcha_token: (_m = credentials.options) === null || _m === void 0 ? void 0 : _m.captchaToken } } : null),
          xform: _sessionResponse
        });
        if (error) {
          throw error;
        }
        if (!data2 || !data2.session || !data2.user) {
          const invalidTokenError = new AuthInvalidTokenResponseError();
          return this._returnResult({ data: { user: null, session: null }, error: invalidTokenError });
        }
        if (data2.session) {
          await this._saveSession(data2.session);
          await this._notifyAllSubscribers("SIGNED_IN", data2.session);
        }
        return this._returnResult({ data: Object.assign({}, data2), error });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    async signInWithSolana(credentials) {
      var _a, _b, _c, _d, _f, _g, _h, _j, _k, _l, _m, _o;
      let message;
      let signature;
      if ("message" in credentials) {
        message = credentials.message;
        signature = credentials.signature;
      } else {
        const { chain, wallet, statement, options: options2 } = credentials;
        let resolvedWallet;
        if (!isBrowser()) {
          if (typeof wallet !== "object" || !(options2 === null || options2 === void 0 ? void 0 : options2.url)) {
            throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
          }
          resolvedWallet = wallet;
        } else if (typeof wallet === "object") {
          resolvedWallet = wallet;
        } else {
          const windowAny = window;
          if ("solana" in windowAny && typeof windowAny.solana === "object" && ("signIn" in windowAny.solana && typeof windowAny.solana.signIn === "function" || "signMessage" in windowAny.solana && typeof windowAny.solana.signMessage === "function")) {
            resolvedWallet = windowAny.solana;
          } else {
            throw new Error(`@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.`);
          }
        }
        const url = new URL((_a = options2 === null || options2 === void 0 ? void 0 : options2.url) !== null && _a !== void 0 ? _a : window.location.href);
        if ("signIn" in resolvedWallet && resolvedWallet.signIn) {
          const output = await resolvedWallet.signIn(Object.assign(Object.assign(Object.assign({ issuedAt: (/* @__PURE__ */ new Date()).toISOString() }, options2 === null || options2 === void 0 ? void 0 : options2.signInWithSolana), {
            // non-overridable properties
            version: "1",
            domain: url.host,
            uri: url.href
          }), statement ? { statement } : null));
          let outputToProcess;
          if (Array.isArray(output) && output[0] && typeof output[0] === "object") {
            outputToProcess = output[0];
          } else if (output && typeof output === "object" && "signedMessage" in output && "signature" in output) {
            outputToProcess = output;
          } else {
            throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");
          }
          if ("signedMessage" in outputToProcess && "signature" in outputToProcess && (typeof outputToProcess.signedMessage === "string" || outputToProcess.signedMessage instanceof Uint8Array) && outputToProcess.signature instanceof Uint8Array) {
            message = typeof outputToProcess.signedMessage === "string" ? outputToProcess.signedMessage : new TextDecoder().decode(outputToProcess.signedMessage);
            signature = outputToProcess.signature;
          } else {
            throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields");
          }
        } else {
          if (!("signMessage" in resolvedWallet) || typeof resolvedWallet.signMessage !== "function" || !("publicKey" in resolvedWallet) || typeof resolvedWallet !== "object" || !resolvedWallet.publicKey || !("toBase58" in resolvedWallet.publicKey) || typeof resolvedWallet.publicKey.toBase58 !== "function") {
            throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");
          }
          message = [
            `${url.host} wants you to sign in with your Solana account:`,
            resolvedWallet.publicKey.toBase58(),
            ...statement ? ["", statement, ""] : [""],
            "Version: 1",
            `URI: ${url.href}`,
            `Issued At: ${(_c = (_b = options2 === null || options2 === void 0 ? void 0 : options2.signInWithSolana) === null || _b === void 0 ? void 0 : _b.issuedAt) !== null && _c !== void 0 ? _c : (/* @__PURE__ */ new Date()).toISOString()}`,
            ...((_d = options2 === null || options2 === void 0 ? void 0 : options2.signInWithSolana) === null || _d === void 0 ? void 0 : _d.notBefore) ? [`Not Before: ${options2.signInWithSolana.notBefore}`] : [],
            ...((_f = options2 === null || options2 === void 0 ? void 0 : options2.signInWithSolana) === null || _f === void 0 ? void 0 : _f.expirationTime) ? [`Expiration Time: ${options2.signInWithSolana.expirationTime}`] : [],
            ...((_g = options2 === null || options2 === void 0 ? void 0 : options2.signInWithSolana) === null || _g === void 0 ? void 0 : _g.chainId) ? [`Chain ID: ${options2.signInWithSolana.chainId}`] : [],
            ...((_h = options2 === null || options2 === void 0 ? void 0 : options2.signInWithSolana) === null || _h === void 0 ? void 0 : _h.nonce) ? [`Nonce: ${options2.signInWithSolana.nonce}`] : [],
            ...((_j = options2 === null || options2 === void 0 ? void 0 : options2.signInWithSolana) === null || _j === void 0 ? void 0 : _j.requestId) ? [`Request ID: ${options2.signInWithSolana.requestId}`] : [],
            ...((_l = (_k = options2 === null || options2 === void 0 ? void 0 : options2.signInWithSolana) === null || _k === void 0 ? void 0 : _k.resources) === null || _l === void 0 ? void 0 : _l.length) ? [
              "Resources:",
              ...options2.signInWithSolana.resources.map((resource) => `- ${resource}`)
            ] : []
          ].join("\n");
          const maybeSignature = await resolvedWallet.signMessage(new TextEncoder().encode(message), "utf8");
          if (!maybeSignature || !(maybeSignature instanceof Uint8Array)) {
            throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");
          }
          signature = maybeSignature;
        }
      }
      try {
        const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
          headers: this.headers,
          body: Object.assign({ chain: "solana", message, signature: bytesToBase64URL(signature) }, ((_m = credentials.options) === null || _m === void 0 ? void 0 : _m.captchaToken) ? { gotrue_meta_security: { captcha_token: (_o = credentials.options) === null || _o === void 0 ? void 0 : _o.captchaToken } } : null),
          xform: _sessionResponse
        });
        if (error) {
          throw error;
        }
        if (!data2 || !data2.session || !data2.user) {
          const invalidTokenError = new AuthInvalidTokenResponseError();
          return this._returnResult({ data: { user: null, session: null }, error: invalidTokenError });
        }
        if (data2.session) {
          await this._saveSession(data2.session);
          await this._notifyAllSubscribers("SIGNED_IN", data2.session);
        }
        return this._returnResult({ data: Object.assign({}, data2), error });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    async _exchangeCodeForSession(authCode, options2) {
      const hasExplicitFlowId = (options2 === null || options2 === void 0 ? void 0 : options2.flowId) != null;
      const requestedFlowId = hasExplicitFlowId ? validatePKCEFlowId(options2 === null || options2 === void 0 ? void 0 : options2.flowId) : isBrowser() ? validatePKCEFlowId(parseParametersFromURL(window.location.href)[PKCE_FLOW_ID_PARAM]) : null;
      if (hasExplicitFlowId && !requestedFlowId) {
        this._debug("#_exchangeCodeForSession()", "provided flowId is not a valid flow id", options2 === null || options2 === void 0 ? void 0 : options2.flowId);
      }
      const { verifier: storageItem, flowId } = hasExplicitFlowId && !requestedFlowId ? { verifier: null, flowId: null } : await retrievePKCEVerifier(this.storage, this.storageKey, requestedFlowId);
      const [codeVerifier, redirectType] = (storageItem !== null && storageItem !== void 0 ? storageItem : "").split("/");
      try {
        if (!codeVerifier && this.flowType === "pkce") {
          throw new AuthPKCECodeVerifierMissingError();
        }
        const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/token?grant_type=pkce`, {
          headers: this.headers,
          body: {
            auth_code: authCode,
            code_verifier: codeVerifier
          },
          xform: _sessionResponse
        });
        await removePKCEVerifier(this.storage, this.storageKey, flowId);
        if (error) {
          throw error;
        }
        if (!data2 || !data2.session || !data2.user) {
          const invalidTokenError = new AuthInvalidTokenResponseError();
          return this._returnResult({
            data: { user: null, session: null, redirectType: null },
            error: invalidTokenError
          });
        }
        if (data2.session) {
          await this._saveSession(data2.session);
          await this._notifyAllSubscribers(redirectType === "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN", data2.session);
        }
        return this._returnResult({ data: Object.assign(Object.assign({}, data2), { redirectType: redirectType !== null && redirectType !== void 0 ? redirectType : null }), error });
      } catch (error) {
        await removePKCEVerifier(this.storage, this.storageKey, flowId);
        if (isAuthError(error)) {
          return this._returnResult({
            data: { user: null, session: null, redirectType: null },
            error
          });
        }
        throw error;
      }
    }
    /**
     * Allows signing in with an OIDC ID token. The authentication provider used
     * should be enabled and configured.
     *
     * @category Auth
     *
     * @remarks
     * - Use an ID token to sign in.
     * - Especially useful when implementing sign in using native platform dialogs in mobile or desktop apps using Sign in with Apple or Sign in with Google on iOS and Android.
     * - You can also use Google's [One Tap](https://developers.google.com/identity/gsi/web/guides/display-google-one-tap) and [Automatic sign-in](https://developers.google.com/identity/gsi/web/guides/automatic-sign-in-sign-out) via this API.
     *
     * @example Sign In using ID Token
     * ```js
     * const { data, error } = await supabase.auth.signInWithIdToken({
     *   provider: 'google',
     *   token: 'your-id-token'
     * })
     * ```
     *
     * @exampleResponse Sign In using ID Token
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "last_sign_in_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         ...
     *       },
     *       "user_metadata": {
     *         ...
     *       },
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "provider": "google",
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z",
     *     },
     *     "session": {
     *       "access_token": "<ACCESS_TOKEN>",
     *       "token_type": "bearer",
     *       "expires_in": 3600,
     *       "expires_at": 1700000000,
     *       "refresh_token": "<REFRESH_TOKEN>",
     *       "user": {
     *         "id": "11111111-1111-1111-1111-111111111111",
     *         "aud": "authenticated",
     *         "role": "authenticated",
     *         "last_sign_in_at": "2024-01-01T00:00:00Z",
     *         "app_metadata": {
     *           ...
     *         },
     *         "user_metadata": {
     *           ...
     *         },
     *         "identities": [
     *           {
     *             "identity_id": "22222222-2222-2222-2222-222222222222",
     *             "provider": "google",
     *           }
     *         ],
     *         "created_at": "2024-01-01T00:00:00Z",
     *         "updated_at": "2024-01-01T00:00:00Z",
     *       }
     *     }
     *   },
     *   "error": null
     * }
     * ```
     */
    async signInWithIdToken(credentials) {
      try {
        const { options: options2, provider, token, access_token, nonce } = credentials;
        const res = await _request(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
          headers: this.headers,
          body: {
            provider,
            id_token: token,
            access_token,
            nonce,
            gotrue_meta_security: { captcha_token: options2 === null || options2 === void 0 ? void 0 : options2.captchaToken }
          },
          xform: _sessionResponse
        });
        const { data: data2, error } = res;
        if (error) {
          return this._returnResult({ data: { user: null, session: null }, error });
        } else if (!data2 || !data2.session || !data2.user) {
          const invalidTokenError = new AuthInvalidTokenResponseError();
          return this._returnResult({ data: { user: null, session: null }, error: invalidTokenError });
        }
        if (data2.session) {
          await this._saveSession(data2.session);
          await this._notifyAllSubscribers("SIGNED_IN", data2.session);
        }
        return this._returnResult({ data: data2, error });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    /**
     * Log in a user using magiclink or a one-time password (OTP).
     *
     * If the `{{ .ConfirmationURL }}` variable is specified in the email template, a magiclink will be sent.
     * If the `{{ .Token }}` variable is specified in the email template, an OTP will be sent.
     * If you're using phone sign-ins, only an OTP will be sent. You won't be able to send a magiclink for phone sign-ins.
     *
     * Be aware that you may get back an error message that will not distinguish
     * between the cases where the account does not exist or, that the account
     * can only be accessed via social sign-in.
     *
     * Do note that you will need to configure a Whatsapp sender on Twilio
     * if you are using phone sign in with the 'whatsapp' channel. The whatsapp
     * channel is not supported on other providers
     * at this time.
     * This method supports PKCE when an email is passed.
     *
     * @category Auth
     *
     * @remarks
     * - Requires either an email or phone number.
     * - This method is used for passwordless sign-ins where a OTP is sent to the user's email or phone number.
     * - If the user doesn't exist, `signInWithOtp()` will signup the user instead. To restrict this behavior, you can set `shouldCreateUser` in `SignInWithPasswordlessCredentials.options` to `false`.
     * - If you're using an email, you can configure whether you want the user to receive a magiclink or a OTP.
     * - If you're using phone, you can configure whether you want the user to receive a OTP.
     * - The magic link's destination URL is determined by the [`SITE_URL`](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls).
     * - See [redirect URLs and wildcards](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls) to add additional redirect URLs to your project.
     * - Magic links and OTPs share the same implementation. To send users a one-time code instead of a magic link, [modify the magic link email template](/dashboard/project/_/auth/templates) to include `{{ .Token }}` instead of `{{ .ConfirmationURL }}`.
     * - See our [Twilio Phone Auth Guide](/docs/guides/auth/phone-login?showSMSProvider=Twilio) for details about configuring WhatsApp sign in.
     *
     * @exampleDescription Sign in with email
     * The user will be sent an email which contains either a magiclink or a OTP or both. By default, a given user can only request a OTP once every 60 seconds.
     *
     * @example Sign in with email
     * ```js
     * const { data, error } = await supabase.auth.signInWithOtp({
     *   email: 'example@email.com',
     *   options: {
     *     emailRedirectTo: 'https://example.com/welcome'
     *   }
     * })
     * ```
     *
     * @exampleResponse Sign in with email
     * ```json
     * {
     *   "data": {
     *     "user": null,
     *     "session": null
     *   },
     *   "error": null
     * }
     * ```
     *
     * @exampleDescription Sign in with SMS OTP
     * The user will be sent a SMS which contains a OTP. By default, a given user can only request a OTP once every 60 seconds.
     *
     * @example Sign in with SMS OTP
     * ```js
     * const { data, error } = await supabase.auth.signInWithOtp({
     *   phone: '+13334445555',
     * })
     * ```
     *
     * @exampleDescription Sign in with WhatsApp OTP
     * The user will be sent a WhatsApp message which contains a OTP. By default, a given user can only request a OTP once every 60 seconds. Note that a user will need to have a valid WhatsApp account that is linked to Twilio in order to use this feature.
     *
     * @example Sign in with WhatsApp OTP
     * ```js
     * const { data, error } = await supabase.auth.signInWithOtp({
     *   phone: '+13334445555',
     *   options: {
     *     channel:'whatsapp',
     *   }
     * })
     * ```
     */
    async signInWithOtp(credentials) {
      var _a, _b, _c, _d, _f;
      let flowId = null;
      try {
        if ("email" in credentials) {
          const { email, options: options2 } = credentials;
          let codeChallenge = null;
          let codeChallengeMethod = null;
          if (this.flowType === "pkce") {
            ;
            [codeChallenge, codeChallengeMethod, flowId] = await this._getCodeChallengeAndMethod();
          }
          const { error } = await _request(this.fetch, "POST", `${this.url}/otp`, {
            headers: this.headers,
            body: {
              email,
              data: (_a = options2 === null || options2 === void 0 ? void 0 : options2.data) !== null && _a !== void 0 ? _a : {},
              create_user: (_b = options2 === null || options2 === void 0 ? void 0 : options2.shouldCreateUser) !== null && _b !== void 0 ? _b : true,
              gotrue_meta_security: { captcha_token: options2 === null || options2 === void 0 ? void 0 : options2.captchaToken },
              code_challenge: codeChallenge,
              code_challenge_method: codeChallengeMethod
            },
            redirectTo: this._maybeAppendFlowIdToRedirect(options2 === null || options2 === void 0 ? void 0 : options2.emailRedirectTo, flowId)
          });
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        if ("phone" in credentials) {
          const { phone, options: options2 } = credentials;
          const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/otp`, {
            headers: this.headers,
            body: {
              phone,
              data: (_c = options2 === null || options2 === void 0 ? void 0 : options2.data) !== null && _c !== void 0 ? _c : {},
              create_user: (_d = options2 === null || options2 === void 0 ? void 0 : options2.shouldCreateUser) !== null && _d !== void 0 ? _d : true,
              gotrue_meta_security: { captcha_token: options2 === null || options2 === void 0 ? void 0 : options2.captchaToken },
              channel: (_f = options2 === null || options2 === void 0 ? void 0 : options2.channel) !== null && _f !== void 0 ? _f : "sms"
            }
          });
          return this._returnResult({
            data: { user: null, session: null, messageId: data2 === null || data2 === void 0 ? void 0 : data2.message_id },
            error
          });
        }
        throw new AuthInvalidCredentialsError("You must provide either an email or phone number.");
      } catch (error) {
        await removePKCEVerifier(this.storage, this.storageKey, flowId);
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    /**
     * Log in a user given a User supplied OTP or TokenHash received through mobile or email.
     *
     * @category Auth
     *
     * @remarks
     * - The `verifyOtp` method takes in different verification types.
     * - If a phone number is used, the type can either be:
     *   1. `sms` – Used when verifying a one-time password (OTP) sent via SMS during sign-up or sign-in.
     *   2. `phone_change` – Used when verifying an OTP sent to a new phone number during a phone number update process.
     * - If an email address is used, the type can be one of the following (note: `signup` and `magiclink` types are deprecated):
     *   1. `email` – Used when verifying an OTP sent to the user's email during sign-up or sign-in.
     *   2. `recovery` – Used when verifying an OTP sent for account recovery, typically after a password reset request.
     *   3. `invite` – Used when verifying an OTP sent as part of an invitation to join a project or organization.
     *   4. `email_change` – Used when verifying an OTP sent to a new email address during an email update process.
     * - The verification type used should be determined based on the corresponding auth method called before `verifyOtp` to sign up / sign-in a user.
     * - The `TokenHash` is contained in the [email templates](/docs/guides/auth/auth-email-templates) and can be used to sign in.  You may wish to use the hash for the PKCE flow for Server Side Auth. Read [the Password-based Auth guide](/docs/guides/auth/passwords) for more details.
     *
     * @example Verify Signup One-Time Password (OTP)
     * ```js
     * const { data, error } = await supabase.auth.verifyOtp({ email, token, type: 'email'})
     * ```
     *
     * @exampleResponse Verify Signup One-Time Password (OTP)
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "example@email.com",
     *       "email_confirmed_at": "2024-01-01T00:00:00Z",
     *       "phone": "",
     *       "confirmed_at": "2024-01-01T00:00:00Z",
     *       "recovery_sent_at": "2024-01-01T00:00:00Z",
     *       "last_sign_in_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         "provider": "email",
     *         "providers": [
     *           "email"
     *         ]
     *       },
     *       "user_metadata": {
     *         "email": "example@email.com",
     *         "email_verified": false,
     *         "phone_verified": false,
     *         "sub": "11111111-1111-1111-1111-111111111111"
     *       },
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "example@email.com"
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z",
     *       "is_anonymous": false
     *     },
     *     "session": {
     *       "access_token": "<ACCESS_TOKEN>",
     *       "token_type": "bearer",
     *       "expires_in": 3600,
     *       "expires_at": 1700000000,
     *       "refresh_token": "<REFRESH_TOKEN>",
     *       "user": {
     *         "id": "11111111-1111-1111-1111-111111111111",
     *         "aud": "authenticated",
     *         "role": "authenticated",
     *         "email": "example@email.com",
     *         "email_confirmed_at": "2024-01-01T00:00:00Z",
     *         "phone": "",
     *         "confirmed_at": "2024-01-01T00:00:00Z",
     *         "recovery_sent_at": "2024-01-01T00:00:00Z",
     *         "last_sign_in_at": "2024-01-01T00:00:00Z",
     *         "app_metadata": {
     *           "provider": "email",
     *           "providers": [
     *             "email"
     *           ]
     *         },
     *         "user_metadata": {
     *           "email": "example@email.com",
     *           "email_verified": false,
     *           "phone_verified": false,
     *           "sub": "11111111-1111-1111-1111-111111111111"
     *         },
     *         "identities": [
     *           {
     *             "identity_id": "22222222-2222-2222-2222-222222222222",
     *             "id": "11111111-1111-1111-1111-111111111111",
     *             "user_id": "11111111-1111-1111-1111-111111111111",
     *             "identity_data": {
     *               "email": "example@email.com",
     *               "email_verified": false,
     *               "phone_verified": false,
     *               "sub": "11111111-1111-1111-1111-111111111111"
     *             },
     *             "provider": "email",
     *             "last_sign_in_at": "2024-01-01T00:00:00Z",
     *             "created_at": "2024-01-01T00:00:00Z",
     *             "updated_at": "2024-01-01T00:00:00Z",
     *             "email": "example@email.com"
     *           }
     *         ],
     *         "created_at": "2024-01-01T00:00:00Z",
     *         "updated_at": "2024-01-01T00:00:00Z",
     *         "is_anonymous": false
     *       }
     *     }
     *   },
     *   "error": null
     * }
     * ```
     *
     * @example Verify SMS One-Time Password (OTP)
     * ```js
     * const { data, error } = await supabase.auth.verifyOtp({ phone, token, type: 'sms'})
     * ```
     *
     * @example Verify Email Auth (Token Hash)
     * ```js
     * const { data, error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: 'email'})
     * ```
     */
    async verifyOtp(params) {
      var _a, _b;
      try {
        let redirectTo = void 0;
        let captchaToken = void 0;
        if ("options" in params) {
          redirectTo = (_a = params.options) === null || _a === void 0 ? void 0 : _a.redirectTo;
          captchaToken = (_b = params.options) === null || _b === void 0 ? void 0 : _b.captchaToken;
        }
        const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/verify`, {
          headers: this.headers,
          body: Object.assign(Object.assign({}, params), { gotrue_meta_security: { captcha_token: captchaToken } }),
          redirectTo,
          xform: _sessionResponse
        });
        if (error) {
          throw error;
        }
        if (!data2) {
          const tokenVerificationError = new Error("An error occurred on token verification.");
          throw tokenVerificationError;
        }
        const session = data2.session;
        const user = data2.user;
        if (session === null || session === void 0 ? void 0 : session.access_token) {
          await this._saveSession(session);
          await this._notifyAllSubscribers(params.type == "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN", session);
        }
        return this._returnResult({ data: { user, session }, error: null });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    /**
     * Attempts a single-sign on using an enterprise Identity Provider. A
     * successful SSO attempt will redirect the current page to the identity
     * provider authorization page. The redirect URL is implementation and SSO
     * protocol specific.
     *
     * You can use it by providing a SSO domain. Typically you can extract this
     * domain by asking users for their email address. If this domain is
     * registered on the Auth instance the redirect will use that organization's
     * currently active SSO Identity Provider for the login.
     *
     * If you have built an organization-specific login page, you can use the
     * organization's SSO Identity Provider UUID directly instead.
     *
     * @category Auth
     *
     * @remarks
     * - Before you can call this method you need to [establish a connection](/docs/guides/auth/sso/auth-sso-saml#managing-saml-20-connections) to an identity provider. Use the [CLI commands](/docs/reference/cli/supabase-sso) to do this.
     * - If you've associated an email domain to the identity provider, you can use the `domain` property to start a sign-in flow.
     * - In case you need to use a different way to start the authentication flow with an identity provider, you can use the `providerId` property. For example:
     *     - Mapping specific user email addresses with an identity provider.
     *     - Using different hints to identity the identity provider to be used by the user, like a company-specific page, IP address or other tracking information.
     *
     * @example Sign in with email domain
     * ```js
     *   // You can extract the user's email domain and use it to trigger the
     *   // authentication flow with the correct identity provider.
     *
     *   const { data, error } = await supabase.auth.signInWithSSO({
     *     domain: 'company.com'
     *   })
     *
     *   if (data?.url) {
     *     // redirect the user to the identity provider's authentication flow
     *     window.location.href = data.url
     *   }
     * ```
     *
     * @example Sign in with provider UUID
     * ```js
     *   // Useful when you need to map a user's sign in request according
     *   // to different rules that can't use email domains.
     *
     *   const { data, error } = await supabase.auth.signInWithSSO({
     *     providerId: '21648a9d-8d5a-4555-a9d1-d6375dc14e92'
     *   })
     *
     *   if (data?.url) {
     *     // redirect the user to the identity provider's authentication flow
     *     window.location.href = data.url
     *   }
     * ```
     */
    async signInWithSSO(params) {
      var _a, _b, _c, _d;
      let flowId = null;
      try {
        let codeChallenge = null;
        let codeChallengeMethod = null;
        if (this.flowType === "pkce") {
          ;
          [codeChallenge, codeChallengeMethod, flowId] = await this._getCodeChallengeAndMethod();
        }
        const result = await _request(this.fetch, "POST", `${this.url}/sso`, {
          body: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, "providerId" in params ? { provider_id: params.providerId } : null), "domain" in params ? { domain: params.domain } : null), { redirect_to: this._maybeAppendFlowIdToRedirect((_a = params.options) === null || _a === void 0 ? void 0 : _a.redirectTo, flowId) }), ((_b = params === null || params === void 0 ? void 0 : params.options) === null || _b === void 0 ? void 0 : _b.captchaToken) ? { gotrue_meta_security: { captcha_token: params.options.captchaToken } } : null), { skip_http_redirect: true, code_challenge: codeChallenge, code_challenge_method: codeChallengeMethod }),
          headers: this.headers,
          xform: _ssoResponse
        });
        if (((_c = result.data) === null || _c === void 0 ? void 0 : _c.url) && isBrowser() && !((_d = params.options) === null || _d === void 0 ? void 0 : _d.skipBrowserRedirect)) {
          window.location.assign(result.data.url);
        }
        return this._returnResult(result);
      } catch (error) {
        await removePKCEVerifier(this.storage, this.storageKey, flowId);
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Sends a reauthentication OTP to the user's email or phone number.
     * Requires the user to be signed-in.
     *
     * @category Auth
     *
     * @remarks
     * - This method is used together with `updateUser()` when a user's password needs to be updated.
     * - If you require your user to reauthenticate before updating their password, you need to enable the **Secure password change** option in your [project's email provider settings](/dashboard/project/_/auth/providers).
     * - A user is only require to reauthenticate before updating their password if **Secure password change** is enabled and the user **hasn't recently signed in**. A user is deemed recently signed in if the session was created in the last 24 hours.
     * - This method will send a nonce to the user's email. If the user doesn't have a confirmed email address, the method will send the nonce to the user's confirmed phone number instead.
     * - After receiving the OTP, include it as the `nonce` in your `updateUser()` call to finalize the password change.
     *
     * @exampleDescription Send reauthentication nonce
     * Sends a reauthentication nonce to the user's email or phone number.
     *
     * @example Send reauthentication nonce
     * ```js
     * const { error } = await supabase.auth.reauthenticate()
     * ```
     */
    async reauthenticate() {
      await this.initializePromise;
      if (this.lock != null) {
        return await this._acquireLock(this.lockAcquireTimeout, async () => {
          return await this._reauthenticate();
        });
      }
      return await this._reauthenticate();
    }
    async _reauthenticate() {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError)
            throw sessionError;
          if (!session)
            throw new AuthSessionMissingError();
          const { error } = await _request(this.fetch, "GET", `${this.url}/reauthenticate`, {
            headers: this.headers,
            jwt: session.access_token
          });
          return this._returnResult({ data: { user: null, session: null }, error });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    /**
     * Resends an existing signup confirmation email, email change email, SMS OTP or phone change OTP.
     *
     * @category Auth
     *
     * @remarks
     * - Resends a signup confirmation, email change or phone change email to the user.
     * - Passwordless sign-ins can be resent by calling the `signInWithOtp()` method again.
     * - Password recovery emails can be resent by calling the `resetPasswordForEmail()` method again.
     * - This method will only resend an email or phone OTP to the user if there was an initial signup, email change or phone change request being made(note: For existing users signing in with OTP, you should use `signInWithOtp()` again to resend the OTP).
     * - You can specify a redirect url when you resend an email link using the `emailRedirectTo` option.
     *
     * @exampleDescription Resend an email signup confirmation
     * Resends the email signup confirmation to the user
     *
     * @example Resend an email signup confirmation
     * ```js
     * const { error } = await supabase.auth.resend({
     *   type: 'signup',
     *   email: 'email@example.com',
     *   options: {
     *     emailRedirectTo: 'https://example.com/welcome'
     *   }
     * })
     * ```
     *
     * @exampleDescription Resend a phone signup confirmation
     * Resends the phone signup confirmation email to the user
     *
     * @example Resend a phone signup confirmation
     * ```js
     * const { error } = await supabase.auth.resend({
     *   type: 'sms',
     *   phone: '1234567890'
     * })
     * ```
     *
     * @exampleDescription Resend email change email
     * Resends the email change email to the user
     *
     * @example Resend email change email
     * ```js
     * const { error } = await supabase.auth.resend({
     *   type: 'email_change',
     *   email: 'email@example.com'
     * })
     * ```
     *
     * @exampleDescription Resend phone change OTP
     * Resends the phone change OTP to the user
     *
     * @example Resend phone change OTP
     * ```js
     * const { error } = await supabase.auth.resend({
     *   type: 'phone_change',
     *   phone: '1234567890'
     * })
     * ```
     */
    async resend(credentials) {
      let flowId = null;
      try {
        const endpoint2 = `${this.url}/resend`;
        if ("email" in credentials) {
          const { email, type, options: options2 } = credentials;
          let codeChallenge = null;
          let codeChallengeMethod = null;
          if (this.flowType === "pkce") {
            ;
            [codeChallenge, codeChallengeMethod, flowId] = await this._getCodeChallengeAndMethod();
          }
          const { error } = await _request(this.fetch, "POST", endpoint2, {
            headers: this.headers,
            body: {
              email,
              type,
              gotrue_meta_security: { captcha_token: options2 === null || options2 === void 0 ? void 0 : options2.captchaToken },
              code_challenge: codeChallenge,
              code_challenge_method: codeChallengeMethod
            },
            redirectTo: this._maybeAppendFlowIdToRedirect(options2 === null || options2 === void 0 ? void 0 : options2.emailRedirectTo, flowId)
          });
          if (error) {
            await removePKCEVerifier(this.storage, this.storageKey, flowId);
          }
          return this._returnResult({ data: { user: null, session: null }, error });
        } else if ("phone" in credentials) {
          const { phone, type, options: options2 } = credentials;
          const { data: data2, error } = await _request(this.fetch, "POST", endpoint2, {
            headers: this.headers,
            body: {
              phone,
              type,
              gotrue_meta_security: { captcha_token: options2 === null || options2 === void 0 ? void 0 : options2.captchaToken }
            }
          });
          return this._returnResult({
            data: { user: null, session: null, messageId: data2 === null || data2 === void 0 ? void 0 : data2.message_id },
            error
          });
        }
        throw new AuthInvalidCredentialsError("You must provide either an email or phone number and a type");
      } catch (error) {
        await removePKCEVerifier(this.storage, this.storageKey, flowId);
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    /**
     * Returns the session, refreshing it if necessary.
     *
     * The session returned can be null if the session is not detected which can happen in the event a user is not signed-in or has logged out.
     *
     * **IMPORTANT:** This method loads values directly from the storage attached
     * to the client. If that storage is based on request cookies for example,
     * the values in it may not be authentic and therefore it's strongly advised
     * against using this method and its results in such circumstances. A warning
     * will be emitted if this is detected. Use {@link GoTrueClient.getUser} instead.
     *
     * @category Auth
     *
     * @remarks
     * - Since the introduction of [asymmetric JWT signing keys](/docs/guides/auth/signing-keys), this method is considered low-level and we encourage you to use `getClaims()` or `getUser()` instead.
     * - Retrieves the current [user session](/docs/guides/auth/sessions) from the storage medium (local storage, cookies).
     * - The session contains an access token (signed JWT), a refresh token and the user object.
     * - If the session's access token is expired or is about to expire, this method will use the refresh token to refresh the session.
     * - When using in a browser, or you've called `startAutoRefresh()` in your environment (React Native, etc.) this function always returns a valid access token without refreshing the session itself, as this is done in the background. This function returns very fast.
     * - **IMPORTANT SECURITY NOTICE:** If using an insecure storage medium, such as cookies or request headers, the user object returned by this function **must not be trusted**. Always verify the JWT using `getClaims()` or your own JWT verification library to securely establish the user's identity and access. You can also use `getUser()` to fetch the user object directly from the Auth server for this purpose.
     * - Cross-tab refresh races are handled by the GoTrue server (the rotated token from the first tab is returned to subsequent tabs via the parent-of-active mechanism), so no client-side serialization is needed.
     *
     * @example Get the session data
     * ```js
     * const { data, error } = await supabase.auth.getSession()
     * ```
     *
     * @exampleResponse Get the session data
     * ```json
     * {
     *   "data": {
     *     "session": {
     *       "access_token": "<ACCESS_TOKEN>",
     *       "token_type": "bearer",
     *       "expires_in": 3600,
     *       "expires_at": 1700000000,
     *       "refresh_token": "<REFRESH_TOKEN>",
     *       "user": {
     *         "id": "11111111-1111-1111-1111-111111111111",
     *         "aud": "authenticated",
     *         "role": "authenticated",
     *         "email": "example@email.com",
     *         "email_confirmed_at": "2024-01-01T00:00:00Z",
     *         "phone": "",
     *         "last_sign_in_at": "2024-01-01T00:00:00Z",
     *         "app_metadata": {
     *           "provider": "email",
     *           "providers": [
     *             "email"
     *           ]
     *         },
     *         "user_metadata": {
     *           "email": "example@email.com",
     *           "email_verified": false,
     *           "phone_verified": false,
     *           "sub": "11111111-1111-1111-1111-111111111111"
     *         },
     *         "identities": [
     *           {
     *             "identity_id": "22222222-2222-2222-2222-222222222222",
     *             "id": "11111111-1111-1111-1111-111111111111",
     *             "user_id": "11111111-1111-1111-1111-111111111111",
     *             "identity_data": {
     *               "email": "example@email.com",
     *               "email_verified": false,
     *               "phone_verified": false,
     *               "sub": "11111111-1111-1111-1111-111111111111"
     *             },
     *             "provider": "email",
     *             "last_sign_in_at": "2024-01-01T00:00:00Z",
     *             "created_at": "2024-01-01T00:00:00Z",
     *             "updated_at": "2024-01-01T00:00:00Z",
     *             "email": "example@email.com"
     *           }
     *         ],
     *         "created_at": "2024-01-01T00:00:00Z",
     *         "updated_at": "2024-01-01T00:00:00Z",
     *         "is_anonymous": false
     *       }
     *     }
     *   },
     *   "error": null
     * }
     * ```
     */
    async getSession() {
      await this.initializePromise;
      if (this.lock != null) {
        return await this._acquireLock(this.lockAcquireTimeout, async () => {
          return this._useSession(async (result) => {
            return result;
          });
        });
      }
      return await this._useSession(async (result) => {
        return result;
      });
    }
    /**
     * Acquires a global lock based on the storage key.
     *
     * TODO(v3): remove along with the legacy lock path. Only called when
     * `this.lock` is non-null (custom lock supplied via constructor). The
     * default lockless path bypasses this entirely.
     */
    async _acquireLock(acquireTimeout, fn) {
      this._debug("#_acquireLock", "begin", acquireTimeout);
      try {
        if (this.lockAcquired) {
          const last = this.pendingInLock.length ? this.pendingInLock[this.pendingInLock.length - 1] : Promise.resolve();
          const result = (async () => {
            await last;
            return await fn();
          })();
          this.pendingInLock.push((async () => {
            try {
              await result;
            } catch (_e) {
            }
          })());
          return result;
        }
        return await this.lock(`lock:${this.storageKey}`, acquireTimeout, async () => {
          this._debug("#_acquireLock", "lock acquired for storage key", this.storageKey);
          try {
            this.lockAcquired = true;
            const result = fn();
            this.pendingInLock.push((async () => {
              try {
                await result;
              } catch (e) {
              }
            })());
            await result;
            while (this.pendingInLock.length) {
              const waitOn = [...this.pendingInLock];
              await Promise.all(waitOn);
              this.pendingInLock.splice(0, waitOn.length);
            }
            return await result;
          } finally {
            this._debug("#_acquireLock", "lock released for storage key", this.storageKey);
            this.lockAcquired = false;
          }
        });
      } finally {
        this._debug("#_acquireLock", "end");
      }
    }
    /**
     * Use instead of {@link GoTrueClient.getSession} inside the library. Loads the session
     * via `__loadSession` (which may trigger a refresh if the access token is
     * within the expiry margin) and runs `fn` with the result.
     */
    async _useSession(fn) {
      this._debug("#_useSession", "begin");
      try {
        const result = await this.__loadSession();
        return await fn(result);
      } finally {
        this._debug("#_useSession", "end");
      }
    }
    /**
     * NEVER USE DIRECTLY!
     *
     * Always use `_useSession`.
     */
    async __loadSession() {
      this._debug("#__loadSession()", "begin");
      if (this.lock != null && !this.lockAcquired) {
        this._debug("#__loadSession()", "used outside of an acquired lock!", new Error().stack);
      }
      try {
        let currentSession = null;
        const maybeSession = await getItemAsync(this.storage, this.storageKey);
        this._debug("#getSession()", "session from storage", maybeSession);
        if (maybeSession !== null) {
          if (this._isValidSession(maybeSession)) {
            currentSession = maybeSession;
          } else {
            this._debug("#getSession()", "session from storage is not valid");
            await this._removeSession();
          }
        }
        if (!currentSession) {
          return { data: { session: null }, error: null };
        }
        const hasExpired = currentSession.expires_at ? currentSession.expires_at * 1e3 - Date.now() < EXPIRY_MARGIN_MS : false;
        this._debug("#__loadSession()", `session has${hasExpired ? "" : " not"} expired`, "expires_at", currentSession.expires_at);
        if (!hasExpired) {
          return { data: { session: await this._hydrateSessionUser(currentSession) }, error: null };
        }
        const { data: session, error } = await this._callRefreshToken(currentSession.refresh_token);
        if (error) {
          const stored = await getItemAsync(this.storage, this.storageKey);
          if (stored && this._isValidSession(stored) && stored.expires_at && stored.expires_at * 1e3 > Date.now()) {
            return this._returnResult({
              data: { session: await this._hydrateSessionUser(stored) },
              error: null
            });
          }
          return this._returnResult({ data: { session: null }, error });
        }
        return this._returnResult({ data: { session }, error: null });
      } finally {
        this._debug("#__loadSession()", "end");
      }
    }
    /**
     * Completes a session read back from storage so it matches what callers of
     * `getSession()` expect: fills in `session.user` from `userStorage` when the
     * client keeps the user in split storage, and wraps the user in the
     * insecure-access warning proxy on the server.
     */
    async _hydrateSessionUser(session) {
      if (this.userStorage) {
        const maybeUser = await getItemAsync(this.userStorage, this.storageKey + "-user");
        session.user = (maybeUser === null || maybeUser === void 0 ? void 0 : maybeUser.user) ? maybeUser.user : userNotAvailableProxy();
      }
      if (this.storage.isServer && session.user && !session.user.__isUserNotAvailableProxy) {
        const suppressWarningRef = { value: this.suppressGetSessionWarning };
        session.user = insecureUserWarningProxy(session.user, suppressWarningRef);
        if (suppressWarningRef.value) {
          this.suppressGetSessionWarning = true;
        }
      }
      return session;
    }
    /**
     * Gets the current user details if there is an existing session. This method
     * performs a network request to the Supabase Auth server, so the returned
     * value is authentic and can be used to base authorization rules on.
     *
     * @param jwt Takes in an optional access token JWT. If no JWT is provided, the JWT from the current session is used.
     *
     * @category Auth
     *
     * @remarks
     * - This method fetches the user object from the database instead of local session.
     * - This method is useful for checking if the user is authorized because it validates the user's access token JWT on the server.
     * - Should always be used when checking for user authorization on the server. On the client, you can instead use `getSession().session.user` for faster results. `getSession` is insecure on the server.
     *
     * @example Get the logged in user with the current existing session
     * ```js
     * const { data: { user } } = await supabase.auth.getUser()
     * ```
     *
     * @exampleResponse Get the logged in user with the current existing session
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "example@email.com",
     *       "email_confirmed_at": "2024-01-01T00:00:00Z",
     *       "phone": "",
     *       "confirmed_at": "2024-01-01T00:00:00Z",
     *       "last_sign_in_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         "provider": "email",
     *         "providers": [
     *           "email"
     *         ]
     *       },
     *       "user_metadata": {
     *         "email": "example@email.com",
     *         "email_verified": false,
     *         "phone_verified": false,
     *         "sub": "11111111-1111-1111-1111-111111111111"
     *       },
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "example@email.com"
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z",
     *       "is_anonymous": false
     *     }
     *   },
     *   "error": null
     * }
     * ```
     *
     * @example Get the logged in user with a custom access token jwt
     * ```js
     * const { data: { user } } = await supabase.auth.getUser(jwt)
     * ```
     */
    async getUser(jwt) {
      if (jwt) {
        return await this._getUser(jwt);
      }
      await this.initializePromise;
      let result;
      if (this.lock != null) {
        result = await this._acquireLock(this.lockAcquireTimeout, async () => {
          return await this._getUser();
        });
      } else {
        result = await this._getUser();
      }
      if (result.data.user) {
        this.suppressGetSessionWarning = true;
      }
      return result;
    }
    async _getUser(jwt) {
      try {
        if (jwt) {
          return await _request(this.fetch, "GET", `${this.url}/user`, {
            headers: this.headers,
            jwt,
            xform: _userResponse
          });
        }
        return await this._useSession(async (result) => {
          var _a, _b, _c;
          const { data: data2, error } = result;
          if (error) {
            throw error;
          }
          if (!((_a = data2.session) === null || _a === void 0 ? void 0 : _a.access_token) && !this.hasCustomAuthorizationHeader) {
            return { data: { user: null }, error: new AuthSessionMissingError() };
          }
          return await _request(this.fetch, "GET", `${this.url}/user`, {
            headers: this.headers,
            jwt: (_c = (_b = data2.session) === null || _b === void 0 ? void 0 : _b.access_token) !== null && _c !== void 0 ? _c : void 0,
            xform: _userResponse
          });
        });
      } catch (error) {
        if (isAuthError(error)) {
          if (isAuthSessionMissingError(error)) {
            await this._removeSession();
          }
          return this._returnResult({ data: { user: null }, error });
        }
        throw error;
      }
    }
    /**
     * Updates user data for a logged in user.
     *
     * @category Auth
     *
     * @remarks
     * - In order to use the `updateUser()` method, the user needs to be signed in first.
     * - By default, email updates sends a confirmation link to both the user's current and new email.
     * To only send a confirmation link to the user's new email, disable **Secure email change** in your project's [email auth provider settings](/dashboard/project/_/auth/providers).
     *
     * @exampleDescription Update the email for an authenticated user
     * Sends a "Confirm Email Change" email to the new address. If **Secure Email Change** is enabled (default), confirmation is also required from the **old email** before the change is applied. To skip dual confirmation and apply the change after only the new email is verified, disable **Secure Email Change** in the [Email Auth Provider settings](/dashboard/project/_/auth/providers?provider=Email).
     *
     * @example Update the email for an authenticated user
     * ```js
     * const { data, error } = await supabase.auth.updateUser({
     *   email: 'new@email.com'
     * })
     * ```
     *
     * @exampleResponse Update the email for an authenticated user
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "example@email.com",
     *       "email_confirmed_at": "2024-01-01T00:00:00Z",
     *       "phone": "",
     *       "confirmed_at": "2024-01-01T00:00:00Z",
     *       "new_email": "new@email.com",
     *       "email_change_sent_at": "2024-01-01T00:00:00Z",
     *       "last_sign_in_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         "provider": "email",
     *         "providers": [
     *           "email"
     *         ]
     *       },
     *       "user_metadata": {
     *         "email": "example@email.com",
     *         "email_verified": false,
     *         "phone_verified": false,
     *         "sub": "11111111-1111-1111-1111-111111111111"
     *       },
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "example@email.com"
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z",
     *       "is_anonymous": false
     *     }
     *   },
     *   "error": null
     * }
     * ```
     *
     * @exampleDescription Update the phone number for an authenticated user
     * Sends a one-time password (OTP) to the new phone number.
     *
     * @example Update the phone number for an authenticated user
     * ```js
     * const { data, error } = await supabase.auth.updateUser({
     *   phone: '123456789'
     * })
     * ```
     *
     * @example Update the password for an authenticated user
     * ```js
     * const { data, error } = await supabase.auth.updateUser({
     *   password: 'new password'
     * })
     * ```
     *
     * @exampleDescription Update the user's metadata
     * Updates the user's custom metadata.
     *
     * **Note**: The `data` field maps to the `auth.users.raw_user_meta_data` column in your Supabase database. When calling `getUser()`, the data will be available as `user.user_metadata`.
     *
     * @example Update the user's metadata
     * ```js
     * const { data, error } = await supabase.auth.updateUser({
     *   data: { hello: 'world' }
     * })
     * ```
     *
     * @exampleDescription Update the user's password with a nonce
     * If **Secure password change** is enabled in your [project's email provider settings](/dashboard/project/_/auth/providers), updating the user's password would require a nonce if the user **hasn't recently signed in**. The nonce is sent to the user's email or phone number. A user is deemed recently signed in if the session was created in the last 24 hours.
     *
     * @example Update the user's password with a nonce
     * ```js
     * const { data, error } = await supabase.auth.updateUser({
     *   password: 'new password',
     *   nonce: '123456'
     * })
     * ```
     */
    async updateUser(attributes, options2 = {}) {
      await this.initializePromise;
      if (this.lock != null) {
        return await this._acquireLock(this.lockAcquireTimeout, async () => {
          return await this._updateUser(attributes, options2);
        });
      }
      return await this._updateUser(attributes, options2);
    }
    async _updateUser(attributes, options2 = {}) {
      let flowId = null;
      try {
        return await this._useSession(async (result) => {
          const { data: sessionData, error: sessionError } = result;
          if (sessionError) {
            throw sessionError;
          }
          if (!sessionData.session) {
            throw new AuthSessionMissingError();
          }
          const session = sessionData.session;
          let codeChallenge = null;
          let codeChallengeMethod = null;
          if (this.flowType === "pkce" && attributes.email != null) {
            ;
            [codeChallenge, codeChallengeMethod, flowId] = await this._getCodeChallengeAndMethod();
          }
          const { data: data2, error: userError } = await _request(this.fetch, "PUT", `${this.url}/user`, {
            headers: this.headers,
            redirectTo: this._maybeAppendFlowIdToRedirect(options2 === null || options2 === void 0 ? void 0 : options2.emailRedirectTo, flowId),
            body: Object.assign(Object.assign({}, attributes), { code_challenge: codeChallenge, code_challenge_method: codeChallengeMethod }),
            jwt: session.access_token,
            xform: _userResponse
          });
          if (userError) {
            throw userError;
          }
          session.user = data2.user;
          await this._saveSession(session);
          await this._notifyAllSubscribers("USER_UPDATED", session);
          return this._returnResult({ data: { user: session.user }, error: null });
        });
      } catch (error) {
        await removePKCEVerifier(this.storage, this.storageKey, flowId);
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null }, error });
        }
        throw error;
      }
    }
    /**
     * Sets the session data from the current session. If the current session is expired, setSession will take care of refreshing it to obtain a new session.
     * If the refresh token or access token in the current session is invalid, an error will be thrown.
     * @param currentSession The current session that minimally contains an access token and refresh token.
     *
     * @category Auth
     *
     * @remarks
     * - This method sets the session using an `access_token` and `refresh_token`.
     * - If successful, a `SIGNED_IN` event is emitted.
     *
     * @exampleDescription Set the session
     * Sets the session data from an access_token and refresh_token, then returns an auth response or error.
     *
     * @example Set the session
     * ```js
     *   const { data, error } = await supabase.auth.setSession({
     *     access_token,
     *     refresh_token
     *   })
     * ```
     *
     * @exampleResponse Set the session
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "example@email.com",
     *       "email_confirmed_at": "2024-01-01T00:00:00Z",
     *       "phone": "",
     *       "confirmed_at": "2024-01-01T00:00:00Z",
     *       "last_sign_in_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         "provider": "email",
     *         "providers": [
     *           "email"
     *         ]
     *       },
     *       "user_metadata": {
     *         "email": "example@email.com",
     *         "email_verified": false,
     *         "phone_verified": false,
     *         "sub": "11111111-1111-1111-1111-111111111111"
     *       },
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "example@email.com"
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z",
     *       "is_anonymous": false
     *     },
     *     "session": {
     *       "access_token": "<ACCESS_TOKEN>",
     *       "refresh_token": "<REFRESH_TOKEN>",
     *       "user": {
     *         "id": "11111111-1111-1111-1111-111111111111",
     *         "aud": "authenticated",
     *         "role": "authenticated",
     *         "email": "example@email.com",
     *         "email_confirmed_at": "2024-01-01T00:00:00Z",
     *         "phone": "",
     *         "confirmed_at": "2024-01-01T00:00:00Z",
     *         "last_sign_in_at": "11111111-1111-1111-1111-111111111111",
     *         "app_metadata": {
     *           "provider": "email",
     *           "providers": [
     *             "email"
     *           ]
     *         },
     *         "user_metadata": {
     *           "email": "example@email.com",
     *           "email_verified": false,
     *           "phone_verified": false,
     *           "sub": "11111111-1111-1111-1111-111111111111"
     *         },
     *         "identities": [
     *           {
     *             "identity_id": "2024-01-01T00:00:00Z",
     *             "id": "11111111-1111-1111-1111-111111111111",
     *             "user_id": "11111111-1111-1111-1111-111111111111",
     *             "identity_data": {
     *               "email": "example@email.com",
     *               "email_verified": false,
     *               "phone_verified": false,
     *               "sub": "11111111-1111-1111-1111-111111111111"
     *             },
     *             "provider": "email",
     *             "last_sign_in_at": "2024-01-01T00:00:00Z",
     *             "created_at": "2024-01-01T00:00:00Z",
     *             "updated_at": "2024-01-01T00:00:00Z",
     *             "email": "example@email.com"
     *           }
     *         ],
     *         "created_at": "2024-01-01T00:00:00Z",
     *         "updated_at": "2024-01-01T00:00:00Z",
     *         "is_anonymous": false
     *       },
     *       "token_type": "bearer",
     *       "expires_in": 3500,
     *       "expires_at": 1700000000
     *     }
     *   },
     *   "error": null
     * }
     * ```
     */
    async setSession(currentSession) {
      await this.initializePromise;
      if (this.lock != null) {
        return await this._acquireLock(this.lockAcquireTimeout, async () => {
          return await this._setSession(currentSession);
        });
      }
      return await this._setSession(currentSession);
    }
    async _setSession(currentSession) {
      try {
        if (!currentSession.access_token || !currentSession.refresh_token) {
          throw new AuthSessionMissingError();
        }
        const timeNow = Date.now() / 1e3;
        let expiresAt2 = timeNow;
        let hasExpired = true;
        let session = null;
        const { payload } = decodeJWT(currentSession.access_token);
        if (payload.exp) {
          expiresAt2 = payload.exp;
          hasExpired = expiresAt2 <= timeNow;
        }
        if (hasExpired) {
          const { data: refreshedSession, error } = await this._callRefreshToken(currentSession.refresh_token);
          if (error) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          if (!refreshedSession) {
            return { data: { user: null, session: null }, error: null };
          }
          session = refreshedSession;
        } else {
          const { data: data2, error } = await this._getUser(currentSession.access_token);
          if (error) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          session = {
            access_token: currentSession.access_token,
            refresh_token: currentSession.refresh_token,
            user: data2.user,
            token_type: "bearer",
            expires_in: expiresAt2 - timeNow,
            expires_at: expiresAt2
          };
          await this._saveSession(session);
          await this._notifyAllSubscribers("SIGNED_IN", session);
        }
        return this._returnResult({ data: { user: session.user, session }, error: null });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: { session: null, user: null }, error });
        }
        throw error;
      }
    }
    /**
     * Returns a new session, regardless of expiry status.
     * Takes in an optional current session. If not passed in, then refreshSession() will attempt to retrieve it from getSession().
     * If the current session's refresh token is invalid, an error will be thrown.
     * @param currentSession The current session. If passed in, it must contain a refresh token.
     *
     * @category Auth
     *
     * @remarks
     * - This method will refresh and return a new session whether the current one is expired or not.
     *
     * @example Refresh session using the current session
     * ```js
     * const { data, error } = await supabase.auth.refreshSession()
     * const { session, user } = data
     * ```
     *
     * @exampleResponse Refresh session using the current session
     * ```json
     * {
     *   "data": {
     *     "user": {
     *       "id": "11111111-1111-1111-1111-111111111111",
     *       "aud": "authenticated",
     *       "role": "authenticated",
     *       "email": "example@email.com",
     *       "email_confirmed_at": "2024-01-01T00:00:00Z",
     *       "phone": "",
     *       "confirmed_at": "2024-01-01T00:00:00Z",
     *       "last_sign_in_at": "2024-01-01T00:00:00Z",
     *       "app_metadata": {
     *         "provider": "email",
     *         "providers": [
     *           "email"
     *         ]
     *       },
     *       "user_metadata": {
     *         "email": "example@email.com",
     *         "email_verified": false,
     *         "phone_verified": false,
     *         "sub": "11111111-1111-1111-1111-111111111111"
     *       },
     *       "identities": [
     *         {
     *           "identity_id": "22222222-2222-2222-2222-222222222222",
     *           "id": "11111111-1111-1111-1111-111111111111",
     *           "user_id": "11111111-1111-1111-1111-111111111111",
     *           "identity_data": {
     *             "email": "example@email.com",
     *             "email_verified": false,
     *             "phone_verified": false,
     *             "sub": "11111111-1111-1111-1111-111111111111"
     *           },
     *           "provider": "email",
     *           "last_sign_in_at": "2024-01-01T00:00:00Z",
     *           "created_at": "2024-01-01T00:00:00Z",
     *           "updated_at": "2024-01-01T00:00:00Z",
     *           "email": "example@email.com"
     *         }
     *       ],
     *       "created_at": "2024-01-01T00:00:00Z",
     *       "updated_at": "2024-01-01T00:00:00Z",
     *       "is_anonymous": false
     *     },
     *     "session": {
     *       "access_token": "<ACCESS_TOKEN>",
     *       "token_type": "bearer",
     *       "expires_in": 3600,
     *       "expires_at": 1700000000,
     *       "refresh_token": "<REFRESH_TOKEN>",
     *       "user": {
     *         "id": "11111111-1111-1111-1111-111111111111",
     *         "aud": "authenticated",
     *         "role": "authenticated",
     *         "email": "example@email.com",
     *         "email_confirmed_at": "2024-01-01T00:00:00Z",
     *         "phone": "",
     *         "confirmed_at": "2024-01-01T00:00:00Z",
     *         "last_sign_in_at": "2024-01-01T00:00:00Z",
     *         "app_metadata": {
     *           "provider": "email",
     *           "providers": [
     *             "email"
     *           ]
     *         },
     *         "user_metadata": {
     *           "email": "example@email.com",
     *           "email_verified": false,
     *           "phone_verified": false,
     *           "sub": "11111111-1111-1111-1111-111111111111"
     *         },
     *         "identities": [
     *           {
     *             "identity_id": "22222222-2222-2222-2222-222222222222",
     *             "id": "11111111-1111-1111-1111-111111111111",
     *             "user_id": "11111111-1111-1111-1111-111111111111",
     *             "identity_data": {
     *               "email": "example@email.com",
     *               "email_verified": false,
     *               "phone_verified": false,
     *               "sub": "11111111-1111-1111-1111-111111111111"
     *             },
     *             "provider": "email",
     *             "last_sign_in_at": "2024-01-01T00:00:00Z",
     *             "created_at": "2024-01-01T00:00:00Z",
     *             "updated_at": "2024-01-01T00:00:00Z",
     *             "email": "example@email.com"
     *           }
     *         ],
     *         "created_at": "2024-01-01T00:00:00Z",
     *         "updated_at": "2024-01-01T00:00:00Z",
     *         "is_anonymous": false
     *       }
     *     }
     *   },
     *   "error": null
     * }
     * ```
     *
     * @example Refresh session using a refresh token
     * ```js
     * const { data, error } = await supabase.auth.refreshSession({ refresh_token })
     * const { session, user } = data
     * ```
     */
    async refreshSession(currentSession) {
      await this.initializePromise;
      if (this.lock != null) {
        return await this._acquireLock(this.lockAcquireTimeout, async () => {
          return await this._refreshSession(currentSession);
        });
      }
      return await this._refreshSession(currentSession);
    }
    async _refreshSession(currentSession) {
      try {
        return await this._useSession(async (result) => {
          var _a;
          if (!currentSession) {
            const { data: data2, error: error2 } = result;
            if (error2) {
              throw error2;
            }
            currentSession = (_a = data2.session) !== null && _a !== void 0 ? _a : void 0;
          }
          if (!(currentSession === null || currentSession === void 0 ? void 0 : currentSession.refresh_token)) {
            throw new AuthSessionMissingError();
          }
          const { data: session, error } = await this._callRefreshToken(currentSession.refresh_token);
          if (error) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          if (!session) {
            return this._returnResult({ data: { user: null, session: null }, error: null });
          }
          return this._returnResult({ data: { user: session.user, session }, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: { user: null, session: null }, error });
        }
        throw error;
      }
    }
    /**
     * Gets the session data from a URL string
     */
    async _getSessionFromURL(params, callbackUrlType) {
      var _a;
      try {
        if (!isBrowser())
          throw new AuthImplicitGrantRedirectError("No browser detected.");
        if (params.error || params.error_description || params.error_code) {
          throw new AuthImplicitGrantRedirectError(params.error_description || "Error in URL with unspecified error_description", {
            error: params.error || "unspecified_error",
            code: params.error_code || "unspecified_code"
          });
        }
        switch (callbackUrlType) {
          case "implicit":
            if (this.flowType === "pkce") {
              throw new AuthPKCEGrantCodeExchangeError("Not a valid PKCE flow url.");
            }
            break;
          case "pkce":
            if (this.flowType === "implicit") {
              throw new AuthImplicitGrantRedirectError("Not a valid implicit grant flow url.");
            }
            break;
          default:
        }
        if (callbackUrlType === "pkce") {
          this._debug("#_initialize()", "begin", "is PKCE flow", true);
          if (!params.code)
            throw new AuthPKCEGrantCodeExchangeError("No code detected.");
          const { data: data3, error: error2 } = await this._exchangeCodeForSession(params.code, {
            flowId: params[PKCE_FLOW_ID_PARAM]
          });
          if (error2)
            throw error2;
          const url = new URL(window.location.href);
          url.searchParams.delete("code");
          url.searchParams.delete(PKCE_FLOW_ID_PARAM);
          window.history.replaceState(window.history.state, "", url.toString());
          return {
            data: { session: data3.session, redirectType: (_a = data3.redirectType) !== null && _a !== void 0 ? _a : null },
            error: null
          };
        }
        const { provider_token, provider_refresh_token, access_token, refresh_token, expires_in, expires_at, token_type } = params;
        if (!access_token || !expires_in || !refresh_token || !token_type) {
          throw new AuthImplicitGrantRedirectError("No session defined in URL");
        }
        const timeNow = Math.round(Date.now() / 1e3);
        const expiresIn = parseInt(expires_in);
        let expiresAt2 = timeNow + expiresIn;
        if (expires_at) {
          expiresAt2 = parseInt(expires_at);
        }
        const actuallyExpiresIn = expiresAt2 - timeNow;
        if (actuallyExpiresIn * 1e3 <= AUTO_REFRESH_TICK_DURATION_MS) {
          console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${actuallyExpiresIn}s, should have been closer to ${expiresIn}s`);
        }
        const issuedAt = expiresAt2 - expiresIn;
        if (timeNow - issuedAt >= 120) {
          console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale", issuedAt, expiresAt2, timeNow);
        } else if (timeNow - issuedAt < 0) {
          console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew", issuedAt, expiresAt2, timeNow);
        }
        const { data: data2, error } = await this._getUser(access_token);
        if (error)
          throw error;
        const session = {
          provider_token,
          provider_refresh_token,
          access_token,
          expires_in: expiresIn,
          expires_at: expiresAt2,
          refresh_token,
          token_type,
          user: data2.user
        };
        window.location.hash = "";
        this._debug("#_getSessionFromURL()", "clearing window.location.hash");
        return this._returnResult({ data: { session, redirectType: params.type }, error: null });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: { session: null, redirectType: null }, error });
        }
        throw error;
      }
    }
    /**
     * Checks if the current URL contains parameters given by an implicit oauth grant flow (https://www.rfc-editor.org/rfc/rfc6749.html#section-4.2)
     *
     * If `detectSessionInUrl` is a function, it will be called with the URL and params to determine
     * if the URL should be processed as a Supabase auth callback. This allows users to exclude
     * URLs from other OAuth providers (e.g., Facebook Login) that also return access_token in the fragment.
     */
    _isImplicitGrantCallback(params) {
      if (typeof this.detectSessionInUrl === "function") {
        return this.detectSessionInUrl(new URL(window.location.href), params);
      }
      return Boolean(params.access_token || params.error || params.error_description || params.error_code);
    }
    /**
     * Checks if the current URL and backing storage contain parameters given by a PKCE flow
     */
    async _isPKCECallback(params) {
      if (!params.code) {
        return false;
      }
      const flowId = validatePKCEFlowId(params[PKCE_FLOW_ID_PARAM]);
      if (flowId && await getItemAsync(this.storage, pkceVerifierSlotKey(this.storageKey, flowId))) {
        return true;
      }
      const currentStorageContent = await getItemAsync(this.storage, `${this.storageKey}-code-verifier`);
      return !!currentStorageContent;
    }
    /**
     * Inside a browser context, `signOut()` will remove the logged in user from the browser session
     * and log them out - removing all items from localstorage and then trigger a `"SIGNED_OUT"`
     * event.
     *
     * For server-side management, you can revoke all refresh tokens for a user by passing a user's
     * JWT through to `auth.api.signOut(JWT: string)`.
     *
     * There is no way to revoke a user's access token jwt until it expires. It is recommended to set
     * a shorter expiry on the jwt for this reason.
     *
     * `signOut` behavior depends on the selected scope:
     *
     * - `local`: The local session is removed first and a `SIGNED_OUT` event is fired, then the client
     *   makes a best-effort request to revoke the refresh token on the server. If the request fails,
     *   the client is still signed out locally and the error is returned, but the server may retain
     *   the refresh token until it expires.
     *
     * - `global`: All of the user's sessions are first invalidated on the server. Once the server
     *   acknowledges the request, the local session is cleared. If server logout fails, the local
     *   session is retained, no `SIGNED_OUT` event is triggered, and the server or network error is
     *   returned. A 401, 403, or 404 response counts as a successful sign-out.
     *
     * - `others`: All other sessions are invalidated when the server accepts the request; the
     *   current local session remains unchanged. In case of server or network failures, the error is
     *   returned. A `SIGNED_OUT` event is never triggered, regardless of the outcome.
     *
     * **Warning:** the default `scope` is `'global'`. This signs the user out of
     * **every device they are currently signed in on**, not just the current
     * tab/session. If you only want to sign the user out of the current session
     * (the behavior most other auth libraries default to), pass
     * `{ scope: 'local' }` explicitly.
     *
     * @category Auth
     *
     * @remarks
     * - In order to use the `signOut()` method, the user needs to be signed in first.
     * - By default, `signOut()` uses the **global** scope, which signs out the user
     *   on every device they are signed in on (not just the current one). Pass
     *   `{ scope: 'local' }` to only sign out the current session. This is
     *   usually what apps want on a "Sign out" button, especially when users
     *   sign in from multiple devices and do not expect signing out of one to
     *   terminate the others.
     * - With the default `global` scope, `signOut()` while offline returns an error and keeps the user
     *   signed in. To sign out regardless, fall back to `signOut({ scope: 'local' })` when the call
     *   returns an error.
     * - Since Supabase Auth uses JWTs for authentication, the access token JWT will be valid until
     *   it's expired. When the user signs out, Supabase revokes the refresh token and deletes the
     *   JWT from the client-side. This does not revoke the JWT and it will still be valid until it
     *   expires.
     *
     * @example Sign out of every device (global – default)
     * ```js
     * const { error } = await supabase.auth.signOut()
     * ```
     *
     * @example Sign out only the current session (recommended for most apps)
     * ```js
     * const { error } = await supabase.auth.signOut({ scope: 'local' })
     * ```
     *
     * @example Sign out of all other sessions, keep the current one
     * ```js
     * const { error } = await supabase.auth.signOut({ scope: 'others' })
     * ```
     */
    async signOut(options2 = { scope: "global" }) {
      await this.initializePromise;
      if (this.lock != null) {
        return await this._acquireLock(this.lockAcquireTimeout, async () => {
          return await this._signOut(options2);
        });
      }
      return await this._signOut(options2);
    }
    async _signOut({ scope: scope2 = "global" } = {}) {
      return await this._useSession(async (result) => {
        var _a;
        const removeCurrentSession = async () => {
          await this._removeSession();
        };
        const { data: data2, error: sessionError } = result;
        if (sessionError && !isAuthSessionMissingError(sessionError)) {
          if (scope2 === "local" && isAuthRetryableFetchError(sessionError)) {
            await removeCurrentSession();
          }
          return this._returnResult({ error: sessionError });
        }
        const accessToken = (_a = data2.session) === null || _a === void 0 ? void 0 : _a.access_token;
        let removeError = null;
        const finish = (value) => {
          if (removeError) {
            throw removeError.thrown;
          }
          return value;
        };
        if (scope2 === "local") {
          try {
            await removeCurrentSession();
          } catch (thrown) {
            removeError = { thrown };
          }
        }
        if (accessToken) {
          const { error } = await this.admin.signOut(accessToken, scope2);
          if (error && !(isAuthApiError(error) && (error.status === 404 || error.status === 401 || error.status === 403) || isAuthSessionMissingError(error))) {
            return finish(this._returnResult({ error }));
          }
        }
        if (scope2 === "global") {
          await removeCurrentSession();
        }
        return finish(this._returnResult({ error: null }));
      });
    }
    /**  *
     * @category Auth
     *
     * @remarks
     * - Subscribes to important events occurring on the user's session.
     * - Use on the frontend/client. It is less useful on the server.
     * - Events are emitted across tabs to keep your application's UI up-to-date. Some events can fire very frequently, based on the number of tabs open. Use a quick and efficient callback function, and defer or debounce as many operations as you can to be performed outside of the callback.
     * - Callbacks can be `async` and can safely call other Supabase auth methods (`getUser`, `setSession`, etc.) from inside the callback.
     * - Keep callbacks quick. Events are awaited in order, so a slow callback delays subsequent events to subscribers in this tab.
     * - Emitted events:
     *   - `INITIAL_SESSION`
     *     - Emitted right after the Supabase client is constructed and the initial session from storage is loaded.
     *   - `SIGNED_IN`
     *     - Emitted each time a user session is confirmed or re-established, including on user sign in and when refocusing a tab.
     *     - Avoid making assumptions as to when this event is fired, this may occur even when the user is already signed in. Instead, check the user object attached to the event to see if a new user has signed in and update your application's UI.
     *     - This event can fire very frequently depending on the number of tabs open in your application.
     *   - `SIGNED_OUT`
     *     - Emitted when the user signs out. This can be after:
     *       - A call to `supabase.auth.signOut()`.
     *       - After the user's session has expired for any reason:
     *         - User has signed out on another device.
     *         - The session has reached its timebox limit or inactivity timeout.
     *         - User has signed in on another device with single session per user enabled.
     *         - Check the [User Sessions](/docs/guides/auth/sessions) docs for more information.
     *     - Use this to clean up any local storage your application has associated with the user.
     *   - `TOKEN_REFRESHED`
     *     - Emitted each time a new access and refresh token are fetched for the signed in user.
     *     - It's best practice and highly recommended to extract the access token (JWT) and store it in memory for further use in your application.
     *       - Avoid frequent calls to `supabase.auth.getSession()` for the same purpose.
     *     - There is a background process that keeps track of when the session should be refreshed so you will always receive valid tokens by listening to this event.
     *     - The frequency of this event is related to the JWT expiry limit configured on your project.
     *   - `USER_UPDATED`
     *     - Emitted each time the `supabase.auth.updateUser()` method finishes successfully. Listen to it to update your application's UI based on new profile information.
     *   - `PASSWORD_RECOVERY`
     *     - Emitted instead of the `SIGNED_IN` event when the user lands on a page that includes a password recovery link in the URL.
     *     - Use it to show a UI to the user where they can [reset their password](/docs/guides/auth/passwords#resetting-a-users-password-forgot-password).
     *
     * @example Listen to auth changes
     * ```js
     * const { data } = supabase.auth.onAuthStateChange((event, session) => {
     *   console.log(event, session)
     *
     *   if (event === 'INITIAL_SESSION') {
     *     // handle initial session
     *   } else if (event === 'SIGNED_IN') {
     *     // handle sign in event
     *   } else if (event === 'SIGNED_OUT') {
     *     // handle sign out event
     *   } else if (event === 'PASSWORD_RECOVERY') {
     *     // handle password recovery event
     *   } else if (event === 'TOKEN_REFRESHED') {
     *     // handle token refreshed event
     *   } else if (event === 'USER_UPDATED') {
     *     // handle user updated event
     *   }
     * })
     *
     * // call unsubscribe to remove the callback
     * data.subscription.unsubscribe()
     * ```
     *
     * @exampleDescription Listen to sign out
     * Make sure you clear out any local data, such as local and session storage, after the client library has detected the user's sign out.
     *
     * @example Listen to sign out
     * ```js
     * supabase.auth.onAuthStateChange((event, session) => {
     *   if (event === 'SIGNED_OUT') {
     *     console.log('SIGNED_OUT', session)
     *
     *     // clear local and session storage
     *     [
     *       window.localStorage,
     *       window.sessionStorage,
     *     ].forEach((storage) => {
     *       Object.entries(storage)
     *         .forEach(([key]) => {
     *           storage.removeItem(key)
     *         })
     *     })
     *   }
     * })
     * ```
     *
     * @exampleDescription Store OAuth provider tokens on sign in
     * When using [OAuth (social sign-in)](/docs/guides/auth/social-sign-in) you sometimes wish to get access to the provider's access token and refresh token, in order to call provider APIs in the name of the user.
     *
     * For example, if you are using [Sign in with Google](/docs/guides/auth/social-sign-in/auth-google) you may want to use the provider token to call Google APIs on behalf of the user. Supabase Auth does not keep track of the provider access and refresh token, but does return them for you once, immediately after sign in. You can use the `onAuthStateChange` method to listen for the presence of the provider tokens and store them in local storage. You can further send them to your server's APIs for use on the backend.
     *
     * Finally, make sure you remove them from local storage on the `SIGNED_OUT` event. If the OAuth provider supports token revocation, make sure you call those APIs either from the frontend or schedule them to be called on the backend.
     *
     * @example Store OAuth provider tokens on sign in
     * ```js
     * // Register this immediately after calling createClient!
     * // Because signInWithOAuth causes a redirect, you need to fetch the
     * // provider tokens from the callback.
     * supabase.auth.onAuthStateChange((event, session) => {
     *   if (session && session.provider_token) {
     *     window.localStorage.setItem('oauth_provider_token', session.provider_token)
     *   }
     *
     *   if (session && session.provider_refresh_token) {
     *     window.localStorage.setItem('oauth_provider_refresh_token', session.provider_refresh_token)
     *   }
     *
     *   if (event === 'SIGNED_OUT') {
     *     window.localStorage.removeItem('oauth_provider_token')
     *     window.localStorage.removeItem('oauth_provider_refresh_token')
     *   }
     * })
     * ```
     *
     * @exampleDescription Use React Context for the User's session
     * Instead of relying on `supabase.auth.getSession()` within your React components, you can use a [React Context](https://react.dev/reference/react/createContext) to store the latest session information from the `onAuthStateChange` callback and access it that way.
     *
     * @example Use React Context for the User's session
     * ```js
     * const SessionContext = React.createContext(null)
     *
     * function main() {
     *   const [session, setSession] = React.useState(null)
     *
     *   React.useEffect(() => {
     *     const {data: { subscription }} = supabase.auth.onAuthStateChange(
     *       (event, session) => {
     *         if (event === 'SIGNED_OUT') {
     *           setSession(null)
     *         } else if (session) {
     *           setSession(session)
     *         }
     *       })
     *
     *     return () => {
     *       subscription.unsubscribe()
     *     }
     *   }, [])
     *
     *   return (
     *     <SessionContext.Provider value={session}>
     *       <App />
     *     </SessionContext.Provider>
     *   )
     * }
     * ```
     *
     * @example Listen to password recovery events
     * ```js
     * supabase.auth.onAuthStateChange((event, session) => {
     *   if (event === 'PASSWORD_RECOVERY') {
     *     console.log('PASSWORD_RECOVERY', session)
     *     // show screen to update user's password
     *     showPasswordResetScreen(true)
     *   }
     * })
     * ```
     *
     * @example Listen to sign in
     * ```js
     * supabase.auth.onAuthStateChange((event, session) => {
     *   if (event === 'SIGNED_IN') console.log('SIGNED_IN', session)
     * })
     * ```
     *
     * @example Listen to token refresh
     * ```js
     * supabase.auth.onAuthStateChange((event, session) => {
     *   if (event === 'TOKEN_REFRESHED') console.log('TOKEN_REFRESHED', session)
     * })
     * ```
     *
     * @example Listen to user updates
     * ```js
     * supabase.auth.onAuthStateChange((event, session) => {
     *   if (event === 'USER_UPDATED') console.log('USER_UPDATED', session)
     * })
     * ```
     */
    onAuthStateChange(callback) {
      const id2 = generateCallbackId();
      const subscription = {
        id: id2,
        callback,
        unsubscribe: () => {
          this._debug("#unsubscribe()", "state change callback with id removed", id2);
          this.stateChangeEmitters.delete(id2);
        }
      };
      this._debug("#onAuthStateChange()", "registered callback with id", id2);
      this.stateChangeEmitters.set(id2, subscription);
      (async () => {
        await this.initializePromise;
        if (this.lock != null) {
          await this._acquireLock(this.lockAcquireTimeout, async () => {
            this._emitInitialSession(id2);
          });
        } else {
          await this._emitInitialSession(id2);
        }
      })();
      return { data: { subscription } };
    }
    async _emitInitialSession(id2) {
      return await this._useSession(async (result) => {
        var _a, _b;
        try {
          const { data: { session }, error } = result;
          if (error)
            throw error;
          await ((_a = this.stateChangeEmitters.get(id2)) === null || _a === void 0 ? void 0 : _a.callback("INITIAL_SESSION", session));
          this._debug("INITIAL_SESSION", "callback id", id2, "session", session);
        } catch (err) {
          await ((_b = this.stateChangeEmitters.get(id2)) === null || _b === void 0 ? void 0 : _b.callback("INITIAL_SESSION", null));
          this._debug("INITIAL_SESSION", "callback id", id2, "error", err);
          if (isAuthRefreshDiscardedError(err)) {
            return;
          }
          if (isAuthSessionMissingError(err) || isAuthRetryableFetchError(err) || isAuthApiError(err) && (err.code === "refresh_token_not_found" || err.code === "refresh_token_already_used" || err.code === "session_expired")) {
            console.warn(err);
          } else {
            console.error(err);
          }
        }
      });
    }
    /**
     * Sends a password reset request to an email address. This method supports the [PKCE flow](/docs/guides/auth/sessions/pkce-flow).
     *
     * @param email The email address of the user.
     * @param options.redirectTo The URL to send the user to after they click the password reset link.
     * @param options.captchaToken Verification token received when the user completes the captcha on the site.
     *
     * @category Auth
     *
     * @remarks
     * - The password reset flow consist of 2 broad steps: (i) Allow the user to login via the password reset link; (ii) Update the user's password.
     * - The `resetPasswordForEmail()` only sends a password reset link to the user's email.
     * To update the user's password, see [`updateUser()`](/docs/reference/javascript/auth-updateuser).
     * - A `PASSWORD_RECOVERY` event will be emitted when the password recovery link is clicked.
     * You can use [`onAuthStateChange()`](/docs/reference/javascript/auth-onauthstatechange) to listen and invoke a callback function on these events.
     * - When the user clicks the reset link in the email they are redirected back to your application.
     * You can configure the URL that the user is redirected to with the `redirectTo` parameter.
     * See [redirect URLs and wildcards](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls) to add additional redirect URLs to your project.
     * - After the user has been redirected successfully, prompt them for a new password and call `updateUser()`:
     * ```js
     * const { data, error } = await supabase.auth.updateUser({
     *   password: new_password
     * })
     * ```
     *
     * @example Reset password
     * ```js
     * const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
     *   redirectTo: 'https://example.com/update-password',
     * })
     * ```
     *
     * @exampleResponse Reset password
     * ```json
     * {
     *   data: {}
     *   error: null
     * }
     * ```
     *
     * @example Reset password (React)
     * ```js
     * /**
     *  * Step 1: Send the user an email to get a password reset token.
     *  * This email contains a link which sends the user back to your application.
     *  *\/
     * const { data, error } = await supabase.auth
     *   .resetPasswordForEmail('user@email.com')
     *
     * /**
     *  * Step 2: Once the user is redirected back to your application,
     *  * ask the user to reset their password.
     *  *\/
     *  useEffect(() => {
     *    supabase.auth.onAuthStateChange(async (event, session) => {
     *      if (event == "PASSWORD_RECOVERY") {
     *        const newPassword = prompt("What would you like your new password to be?");
     *        const { data, error } = await supabase.auth
     *          .updateUser({ password: newPassword })
     *
     *        if (data) alert("Password updated successfully!")
     *        if (error) alert("There was an error updating your password.")
     *      }
     *    })
     *  }, [])
     * ```
     */
    async resetPasswordForEmail(email, options2 = {}) {
      let codeChallenge = null;
      let codeChallengeMethod = null;
      let flowId = null;
      if (this.flowType === "pkce") {
        ;
        [codeChallenge, codeChallengeMethod, flowId] = await this._getCodeChallengeAndMethod(
          true
          // isPasswordRecovery
        );
      }
      try {
        return await _request(this.fetch, "POST", `${this.url}/recover`, {
          body: {
            email,
            code_challenge: codeChallenge,
            code_challenge_method: codeChallengeMethod,
            gotrue_meta_security: { captcha_token: options2.captchaToken }
          },
          headers: this.headers,
          redirectTo: this._maybeAppendFlowIdToRedirect(options2.redirectTo, flowId)
        });
      } catch (error) {
        await removePKCEVerifier(this.storage, this.storageKey, flowId);
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Gets all the identities linked to a user.
     *
     * @category Auth
     *
     * @remarks
     * - The user needs to be signed in to call `getUserIdentities()`.
     *
     * @example Returns a list of identities linked to the user
     * ```js
     * const { data, error } = await supabase.auth.getUserIdentities()
     * ```
     *
     * @exampleResponse Returns a list of identities linked to the user
     * ```json
     * {
     *   "data": {
     *     "identities": [
     *       {
     *         "identity_id": "22222222-2222-2222-2222-222222222222",
     *         "id": "2024-01-01T00:00:00Z",
     *         "user_id": "2024-01-01T00:00:00Z",
     *         "identity_data": {
     *           "email": "example@email.com",
     *           "email_verified": false,
     *           "phone_verified": false,
     *           "sub": "11111111-1111-1111-1111-111111111111"
     *         },
     *         "provider": "email",
     *         "last_sign_in_at": "2024-01-01T00:00:00Z",
     *         "created_at": "2024-01-01T00:00:00Z",
     *         "updated_at": "2024-01-01T00:00:00Z",
     *         "email": "example@email.com"
     *       }
     *     ]
     *   },
     *   "error": null
     * }
     * ```
     */
    async getUserIdentities() {
      var _a;
      try {
        const { data: data2, error } = await this.getUser();
        if (error)
          throw error;
        return this._returnResult({ data: { identities: (_a = data2.user.identities) !== null && _a !== void 0 ? _a : [] }, error: null });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**  *
     * @category Auth
     *
     * @remarks
     * - The **Enable Manual Linking** option must be enabled from your [project's authentication settings](/dashboard/project/_/auth/providers).
     * - The user needs to be signed in to call `linkIdentity()`.
     * - If the candidate identity is already linked to the existing user or another user, `linkIdentity()` will fail.
     * - If `linkIdentity` is run in the browser, the user is automatically redirected to the returned URL. On the server, you should handle the redirect.
     *
     * @example Link an identity to a user
     * ```js
     * const { data, error } = await supabase.auth.linkIdentity({
     *   provider: 'github'
     * })
     * ```
     *
     * @exampleResponse Link an identity to a user
     * ```json
     * {
     *   data: {
     *     provider: 'github',
     *     url: <PROVIDER_URL_TO_REDIRECT_TO>,
     *     flowId: <PKCE_FLOW_ID_OR_NULL>
     *   },
     *   error: null
     * }
     * ```
     */
    async linkIdentity(credentials) {
      if ("token" in credentials) {
        return this.linkIdentityIdToken(credentials);
      }
      return this.linkIdentityOAuth(credentials);
    }
    async linkIdentityOAuth(credentials) {
      var _a;
      let flowId = null;
      try {
        const { data: data2, error } = await this._useSession(async (result) => {
          var _a2, _b, _c, _d, _f;
          const { data: data3, error: error2 } = result;
          if (error2)
            throw error2;
          const { url, flowId: urlFlowId } = await this._getUrlForProvider(`${this.url}/user/identities/authorize`, credentials.provider, {
            redirectTo: (_a2 = credentials.options) === null || _a2 === void 0 ? void 0 : _a2.redirectTo,
            scopes: (_b = credentials.options) === null || _b === void 0 ? void 0 : _b.scopes,
            queryParams: (_c = credentials.options) === null || _c === void 0 ? void 0 : _c.queryParams,
            skipBrowserRedirect: true
          });
          flowId = urlFlowId;
          return await _request(this.fetch, "GET", url, {
            headers: this.headers,
            jwt: (_f = (_d = data3.session) === null || _d === void 0 ? void 0 : _d.access_token) !== null && _f !== void 0 ? _f : void 0
          });
        });
        if (error)
          throw error;
        if (isBrowser() && !((_a = credentials.options) === null || _a === void 0 ? void 0 : _a.skipBrowserRedirect)) {
          window.location.assign(data2 === null || data2 === void 0 ? void 0 : data2.url);
        }
        return this._returnResult({
          data: { provider: credentials.provider, url: data2 === null || data2 === void 0 ? void 0 : data2.url, flowId },
          error: null
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({
            data: { provider: credentials.provider, url: null, flowId },
            error
          });
        }
        throw error;
      }
    }
    async linkIdentityIdToken(credentials) {
      return await this._useSession(async (result) => {
        var _a;
        try {
          const { error: sessionError, data: { session } } = result;
          if (sessionError)
            throw sessionError;
          const { options: options2, provider, token, access_token, nonce } = credentials;
          const res = await _request(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
            headers: this.headers,
            jwt: (_a = session === null || session === void 0 ? void 0 : session.access_token) !== null && _a !== void 0 ? _a : void 0,
            body: {
              provider,
              id_token: token,
              access_token,
              nonce,
              link_identity: true,
              gotrue_meta_security: { captcha_token: options2 === null || options2 === void 0 ? void 0 : options2.captchaToken }
            },
            xform: _sessionResponse
          });
          const { data: data2, error } = res;
          if (error) {
            return this._returnResult({ data: { user: null, session: null }, error });
          } else if (!data2 || !data2.session || !data2.user) {
            return this._returnResult({
              data: { user: null, session: null },
              error: new AuthInvalidTokenResponseError()
            });
          }
          if (data2.session) {
            await this._saveSession(data2.session);
            await this._notifyAllSubscribers("USER_UPDATED", data2.session);
          }
          return this._returnResult({ data: data2, error });
        } catch (error) {
          await removePKCEVerifier(this.storage, this.storageKey, null);
          if (isAuthError(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      });
    }
    /**
     * Unlinks an identity from a user by deleting it. The user will no longer be able to sign in with that identity once it's unlinked.
     *
     * @category Auth
     *
     * @remarks
     * - The **Enable Manual Linking** option must be enabled from your [project's authentication settings](/dashboard/project/_/auth/providers).
     * - The user needs to be signed in to call `unlinkIdentity()`.
     * - The user must have at least 2 identities in order to unlink an identity.
     * - The identity to be unlinked must belong to the user.
     *
     * @example Unlink an identity
     * ```js
     * // retrieve all identities linked to a user
     * const identities = await supabase.auth.getUserIdentities()
     *
     * // find the google identity
     * const googleIdentity = identities.find(
     *   identity => identity.provider === 'google'
     * )
     *
     * // unlink the google identity
     * const { error } = await supabase.auth.unlinkIdentity(googleIdentity)
     * ```
     */
    async unlinkIdentity(identity) {
      try {
        return await this._useSession(async (result) => {
          var _a, _b;
          const { data: data2, error } = result;
          if (error) {
            throw error;
          }
          return await _request(this.fetch, "DELETE", `${this.url}/user/identities/${identity.identity_id}`, {
            headers: this.headers,
            jwt: (_b = (_a = data2.session) === null || _a === void 0 ? void 0 : _a.access_token) !== null && _b !== void 0 ? _b : void 0
          });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Generates a new JWT.
     * @param refreshToken A valid refresh token that was returned on login.
     */
    async _refreshAccessToken(refreshToken) {
      const debugName = `#_refreshAccessToken()`;
      this._debug(debugName, "begin");
      try {
        const startedAt = Date.now();
        return await retryable(async (attempt) => {
          if (attempt > 0) {
            await sleep(200 * Math.pow(2, attempt - 1));
          }
          this._debug(debugName, "refreshing attempt", attempt);
          return await _request(this.fetch, "POST", `${this.url}/token?grant_type=refresh_token`, {
            body: { refresh_token: refreshToken },
            headers: this.headers,
            xform: _sessionResponse
          });
        }, (attempt, error) => {
          const nextBackOffInterval = 200 * Math.pow(2, attempt);
          return error && isAuthRetryableFetchError(error) && // retryable only if the request can be sent before the backoff overflows the tick duration
          Date.now() + nextBackOffInterval - startedAt < AUTO_REFRESH_TICK_DURATION_MS;
        });
      } catch (error) {
        this._debug(debugName, "error", error);
        if (isAuthError(error)) {
          return this._returnResult({ data: { session: null, user: null }, error });
        }
        throw error;
      } finally {
        this._debug(debugName, "end");
      }
    }
    _isValidSession(maybeSession) {
      const isValidSession = typeof maybeSession === "object" && maybeSession !== null && "access_token" in maybeSession && "refresh_token" in maybeSession && "expires_at" in maybeSession;
      return isValidSession;
    }
    async _handleProviderSignIn(provider, options2) {
      const { url, flowId } = await this._getUrlForProvider(`${this.url}/authorize`, provider, {
        redirectTo: options2.redirectTo,
        scopes: options2.scopes,
        queryParams: options2.queryParams
      });
      this._debug("#_handleProviderSignIn()", "provider", provider, "options", options2, "url", url);
      if (isBrowser() && !options2.skipBrowserRedirect) {
        window.location.assign(url);
      }
      return { data: { provider, url, flowId }, error: null };
    }
    /**
     * Recovers the session from LocalStorage and refreshes the token
     * Note: this method is async to accommodate for AsyncStorage e.g. in React native.
     */
    async _recoverAndRefresh() {
      var _a, _b;
      const debugName = "#_recoverAndRefresh()";
      this._debug(debugName, "begin");
      try {
        const currentSession = await getItemAsync(this.storage, this.storageKey);
        if (currentSession && this.userStorage) {
          let maybeUser = await getItemAsync(this.userStorage, this.storageKey + "-user");
          if (!this.storage.isServer && Object.is(this.storage, this.userStorage) && !maybeUser) {
            maybeUser = { user: currentSession.user };
            await setItemAsync(this.userStorage, this.storageKey + "-user", maybeUser);
          }
          currentSession.user = (_a = maybeUser === null || maybeUser === void 0 ? void 0 : maybeUser.user) !== null && _a !== void 0 ? _a : userNotAvailableProxy();
        } else if (currentSession && !currentSession.user) {
          if (!currentSession.user) {
            const separateUser = await getItemAsync(this.storage, this.storageKey + "-user");
            if (separateUser && (separateUser === null || separateUser === void 0 ? void 0 : separateUser.user)) {
              currentSession.user = separateUser.user;
              await removeItemAsync(this.storage, this.storageKey + "-user");
              await setItemAsync(this.storage, this.storageKey, currentSession);
            } else {
              currentSession.user = userNotAvailableProxy();
            }
          }
        }
        this._debug(debugName, "session from storage", currentSession);
        if (!this._isValidSession(currentSession)) {
          this._debug(debugName, "session is not valid");
          if (currentSession !== null) {
            await this._removeSession();
          }
          return;
        }
        const expiresWithMargin = ((_b = currentSession.expires_at) !== null && _b !== void 0 ? _b : Infinity) * 1e3 - Date.now() < EXPIRY_MARGIN_MS;
        this._debug(debugName, `session has${expiresWithMargin ? "" : " not"} expired with margin of ${EXPIRY_MARGIN_MS}s`);
        if (expiresWithMargin) {
          if (this.autoRefreshToken && currentSession.refresh_token) {
            const { error } = await this._callRefreshToken(currentSession.refresh_token);
            if (error) {
              if (isAuthRefreshDiscardedError(error)) {
                this._debug(debugName, "refresh discarded by commit guard", error);
              } else {
                this._debug(debugName, "refresh failed", error);
              }
            }
          }
        } else if (currentSession.user && currentSession.user.__isUserNotAvailableProxy === true) {
          try {
            const { data: data2, error: userError } = await this._getUser(currentSession.access_token);
            if (!userError && (data2 === null || data2 === void 0 ? void 0 : data2.user)) {
              currentSession.user = data2.user;
              await this._saveSession(currentSession);
              await this._notifyAllSubscribers("SIGNED_IN", currentSession);
            } else {
              this._debug(debugName, "could not get user data, skipping SIGNED_IN notification");
            }
          } catch (getUserError) {
            console.error("Error getting user data:", getUserError);
            this._debug(debugName, "error getting user data, skipping SIGNED_IN notification", getUserError);
          }
        } else {
          await this._notifyAllSubscribers("SIGNED_IN", currentSession);
        }
      } catch (err) {
        this._debug(debugName, "error", err);
        if (isAuthRetryableFetchError(err)) {
          console.warn(err);
        } else {
          console.error(err);
        }
        return;
      } finally {
        this._debug(debugName, "end");
      }
    }
    async _callRefreshToken(refreshToken) {
      var _a, _b;
      if (!refreshToken) {
        throw new AuthSessionMissingError();
      }
      if (this.refreshingDeferred) {
        return this.refreshingDeferred.promise;
      }
      if (this.lastRefreshFailure && this.lastRefreshFailure.refreshToken === refreshToken && Date.now() < this.lastRefreshFailure.expiresAt) {
        this._debug("#_callRefreshToken()", "returning cached failure (cooldown active)");
        return this.lastRefreshFailure.result;
      }
      const debugName = `#_callRefreshToken()`;
      this._debug(debugName, "begin");
      try {
        this.refreshingDeferred = new Deferred();
        this.refreshingDeferred.promise.then(void 0, () => {
        });
        const storedAtStart = await getItemAsync(this.storage, this.storageKey);
        const { data: data2, error } = await this._refreshAccessToken(refreshToken);
        if (error)
          throw error;
        if (!data2.session)
          throw new AuthSessionMissingError();
        const storedAfter = await getItemAsync(this.storage, this.storageKey);
        const storageChangedUnderUs = storedAtStart !== null && (storedAfter === null || storedAfter.refresh_token !== storedAtStart.refresh_token);
        if (storageChangedUnderUs) {
          this._debug(debugName, "commit guard: storage changed since refresh started, discarding rotated tokens", {
            // Presence indicators only — never log refresh token fragments,
            // even partial. Logs may be forwarded to third-party services.
            startedWith: "present",
            nowHolds: storedAfter ? "replaced" : "cleared"
          });
          const discarded = {
            data: null,
            error: new AuthRefreshDiscardedError()
          };
          this.refreshingDeferred.resolve(discarded);
          return discarded;
        }
        const epochBeforeSave = this._sessionRemovalEpoch;
        await this._saveSession(data2.session);
        if (this._sessionRemovalEpoch !== epochBeforeSave) {
          this._debug(debugName, "commit guard (post-save): _removeSession ran during _saveSession, undoing write");
          await removeItemAsync(this.storage, this.storageKey);
          if (this.userStorage) {
            await removeItemAsync(this.userStorage, this.storageKey + "-user");
          }
          const discarded = {
            data: null,
            error: new AuthRefreshDiscardedError()
          };
          this.refreshingDeferred.resolve(discarded);
          return discarded;
        }
        await this._notifyAllSubscribers("TOKEN_REFRESHED", data2.session);
        const result = { data: data2.session, error: null };
        this.lastRefreshFailure = null;
        this.refreshingDeferred.resolve(result);
        return result;
      } catch (error) {
        this._debug(debugName, "error", error);
        if (isAuthError(error)) {
          const result = { data: null, error };
          if (!isAuthRetryableFetchError(error)) {
            const storedNow = await getItemAsync(this.storage, this.storageKey);
            const accessTokenStillValid = !!((storedNow === null || storedNow === void 0 ? void 0 : storedNow.expires_at) && storedNow.expires_at * 1e3 > Date.now());
            if (accessTokenStillValid) {
              this._debug(debugName, "proactive refresh failed, access token still valid \u2014 preserving session");
            } else {
              await this._removeSession();
            }
          }
          this.lastRefreshFailure = {
            refreshToken,
            result,
            expiresAt: Date.now() + REFRESH_FAILURE_COOLDOWN_MS
          };
          (_a = this.refreshingDeferred) === null || _a === void 0 ? void 0 : _a.resolve(result);
          return result;
        }
        (_b = this.refreshingDeferred) === null || _b === void 0 ? void 0 : _b.reject(error);
        throw error;
      } finally {
        this.refreshingDeferred = null;
        this._debug(debugName, "end");
      }
    }
    async _notifyAllSubscribers(event, session, broadcast = true) {
      if (this._pendingInitNotifications !== null && broadcast) {
        this._pendingInitNotifications.push({ event, session, broadcast });
        return;
      }
      const debugName = `#_notifyAllSubscribers(${event})`;
      this._debug(debugName, "begin", session, `broadcast = ${broadcast}`);
      try {
        if (this.broadcastChannel && broadcast) {
          this.broadcastChannel.postMessage({ event, session });
        }
        const errors = [];
        const promises = Array.from(this.stateChangeEmitters.values()).map(async (x) => {
          try {
            await x.callback(event, session);
          } catch (e) {
            errors.push(e);
          }
        });
        await Promise.all(promises);
        if (errors.length > 0) {
          for (let i = 0; i < errors.length; i += 1) {
            console.error(errors[i]);
          }
          throw errors[0];
        }
      } finally {
        this._debug(debugName, "end");
      }
    }
    /**
     * set currentSession and currentUser
     * process to _startAutoRefreshToken if possible
     */
    async _saveSession(session) {
      this._debug("#_saveSession()", session);
      this.suppressGetSessionWarning = true;
      const sessionToProcess = Object.assign({}, session);
      const userIsProxy = sessionToProcess.user && sessionToProcess.user.__isUserNotAvailableProxy === true;
      if (this.userStorage) {
        if (!userIsProxy && sessionToProcess.user) {
          await setItemAsync(this.userStorage, this.storageKey + "-user", {
            user: sessionToProcess.user
          });
        } else if (userIsProxy) {
        }
        const mainSessionData = Object.assign({}, sessionToProcess);
        delete mainSessionData.user;
        const clonedMainSessionData = deepClone(mainSessionData);
        await setItemAsync(this.storage, this.storageKey, clonedMainSessionData);
      } else {
        const clonedSession = deepClone(sessionToProcess);
        await setItemAsync(this.storage, this.storageKey, clonedSession);
      }
    }
    async _removeSession() {
      this._sessionRemovalEpoch += 1;
      this._debug("#_removeSession()");
      this.lastRefreshFailure = null;
      this.suppressGetSessionWarning = false;
      await removeItemAsync(this.storage, this.storageKey);
      await removeAllPKCEVerifiers(this.storage, this.storageKey);
      await removeItemAsync(this.storage, this.storageKey + "-user");
      if (this.userStorage) {
        await removeItemAsync(this.userStorage, this.storageKey + "-user");
      }
      await this._notifyAllSubscribers("SIGNED_OUT", null);
    }
    /**
     * Removes any registered visibilitychange callback.
     *
     * {@link GoTrueClient.startAutoRefresh}
     * {@link GoTrueClient.stopAutoRefresh}
     */
    _removeVisibilityChangedCallback() {
      this._debug("#_removeVisibilityChangedCallback()");
      const callback = this.visibilityChangedCallback;
      this.visibilityChangedCallback = null;
      try {
        if (callback && isBrowser() && (window === null || window === void 0 ? void 0 : window.removeEventListener)) {
          window.removeEventListener("visibilitychange", callback);
        }
      } catch (e) {
        console.error("removing visibilitychange callback failed", e);
      }
    }
    /**
     * This is the private implementation of {@link GoTrueClient.startAutoRefresh}. Use this
     * within the library.
     */
    async _startAutoRefresh() {
      await this._stopAutoRefresh();
      this._debug("#_startAutoRefresh()");
      const ticker = setInterval(() => this._autoRefreshTokenTick(), AUTO_REFRESH_TICK_DURATION_MS);
      this.autoRefreshTicker = ticker;
      if (ticker && typeof ticker === "object" && typeof ticker.unref === "function") {
        ticker.unref();
      } else if (typeof Deno !== "undefined" && typeof Deno.unrefTimer === "function") {
        Deno.unrefTimer(ticker);
      }
      const timeout = setTimeout(async () => {
        await this.initializePromise;
        await this._autoRefreshTokenTick();
      }, 0);
      this.autoRefreshTickTimeout = timeout;
      if (timeout && typeof timeout === "object" && typeof timeout.unref === "function") {
        timeout.unref();
      } else if (typeof Deno !== "undefined" && typeof Deno.unrefTimer === "function") {
        Deno.unrefTimer(timeout);
      }
    }
    /**
     * This is the private implementation of {@link GoTrueClient.stopAutoRefresh}. Use this
     * within the library.
     */
    async _stopAutoRefresh() {
      this._debug("#_stopAutoRefresh()");
      const ticker = this.autoRefreshTicker;
      this.autoRefreshTicker = null;
      if (ticker) {
        clearInterval(ticker);
      }
      const timeout = this.autoRefreshTickTimeout;
      this.autoRefreshTickTimeout = null;
      if (timeout) {
        clearTimeout(timeout);
      }
    }
    /**
     * Starts an auto-refresh process in the background. The session is checked
     * every few seconds. Close to the time of expiration a process is started to
     * refresh the session. If refreshing fails it will be retried for as long as
     * necessary.
     *
     * If you set the {@link GoTrueClientOptions#autoRefreshToken} you don't need
     * to call this function, it will be called for you.
     *
     * On browsers the refresh process works only when the tab/window is in the
     * foreground to conserve resources as well as prevent race conditions and
     * flooding auth with requests. If you call this method any managed
     * visibility change callback will be removed and you must manage visibility
     * changes on your own.
     *
     * On non-browser platforms the refresh process works *continuously* in the
     * background, which may not be desirable. You should hook into your
     * platform's foreground indication mechanism and call these methods
     * appropriately to conserve resources.
     *
     * {@link GoTrueClient.stopAutoRefresh}
     *
     * @category Auth
     *
     * @remarks
     * - Only useful in non-browser environments such as React Native or Electron.
     * - The Supabase Auth library automatically starts and stops proactively refreshing the session when a tab is focused or not.
     * - On non-browser platforms, such as mobile or desktop apps built with web technologies, the library is not able to effectively determine whether the application is _focused_ or not.
     * - To give this hint to the application, you should be calling this method when the app is in focus and calling `supabase.auth.stopAutoRefresh()` when it's out of focus.
     *
     * @example Start and stop auto refresh in React Native
     * ```js
     * import { AppState } from 'react-native'
     *
     * // make sure you register this only once!
     * AppState.addEventListener('change', (state) => {
     *   if (state === 'active') {
     *     supabase.auth.startAutoRefresh()
     *   } else {
     *     supabase.auth.stopAutoRefresh()
     *   }
     * })
     * ```
     */
    async startAutoRefresh() {
      this._removeVisibilityChangedCallback();
      await this._startAutoRefresh();
    }
    /**
     * Stops an active auto refresh process running in the background (if any).
     *
     * If you call this method any managed visibility change callback will be
     * removed and you must manage visibility changes on your own.
     *
     * See {@link GoTrueClient.startAutoRefresh} for more details.
     *
     * @category Auth
     *
     * @remarks
     * - Only useful in non-browser environments such as React Native or Electron.
     * - The Supabase Auth library automatically starts and stops proactively refreshing the session when a tab is focused or not.
     * - On non-browser platforms, such as mobile or desktop apps built with web technologies, the library is not able to effectively determine whether the application is _focused_ or not.
     * - When your application goes in the background or out of focus, call this method to stop the proactive refreshing of the session.
     *
     * @example Start and stop auto refresh in React Native
     * ```js
     * import { AppState } from 'react-native'
     *
     * // make sure you register this only once!
     * AppState.addEventListener('change', (state) => {
     *   if (state === 'active') {
     *     supabase.auth.startAutoRefresh()
     *   } else {
     *     supabase.auth.stopAutoRefresh()
     *   }
     * })
     * ```
     */
    async stopAutoRefresh() {
      this._removeVisibilityChangedCallback();
      await this._stopAutoRefresh();
    }
    /**
     * Tears down the client's background work: stops the auto-refresh interval,
     * removes the `visibilitychange` listener, closes the cross-tab
     * `BroadcastChannel`, and clears registered `onAuthStateChange` subscribers.
     *
     * Call this from cleanup hooks when the client is being replaced before
     * its JS realm is destroyed. React Strict Mode and HMR are the common
     * cases. Any in-flight `fetch` calls continue to completion and may still
     * write to storage; dispose doesn't abort them or erase storage.
     *
     * Lifecycle caveat: because in-flight refreshes are not aborted, a
     * disposed instance can still persist a rotated session to storage after
     * `dispose()` returns. A subsequent `createClient` against the same
     * `storageKey` will pick up that session on its next read. If you need
     * strict isolation between client lifecycles, await any pending auth
     * operation before calling `dispose()` (or change the `storageKey` for
     * the replacement client).
     *
     * Safe to call repeatedly.
     *
     * @category Auth
     *
     * @example Cleanup on React unmount
     * ```ts
     * useEffect(() => {
     *   const client = createClient(...)
     *   return () => { client.auth.dispose() }
     * }, [])
     * ```
     */
    async dispose() {
      var _a;
      this._removeVisibilityChangedCallback();
      await this._stopAutoRefresh();
      (_a = this.broadcastChannel) === null || _a === void 0 ? void 0 : _a.close();
      this.broadcastChannel = null;
      this.stateChangeEmitters.clear();
    }
    /**
     * Runs the auto refresh token tick.
     */
    async _autoRefreshTokenTick() {
      this._debug("#_autoRefreshTokenTick()", "begin");
      if (this.lock != null) {
        try {
          await this._acquireLock(0, async () => {
            try {
              const now2 = Date.now();
              try {
                return await this._useSession(async (result) => {
                  const { data: { session } } = result;
                  if (!session || !session.refresh_token || !session.expires_at) {
                    this._debug("#_autoRefreshTokenTick()", "no session");
                    return;
                  }
                  const expiresInTicks = Math.floor((session.expires_at * 1e3 - now2) / AUTO_REFRESH_TICK_DURATION_MS);
                  this._debug("#_autoRefreshTokenTick()", `access token expires in ${expiresInTicks} ticks, a tick lasts ${AUTO_REFRESH_TICK_DURATION_MS}ms, refresh threshold is ${AUTO_REFRESH_TICK_THRESHOLD} ticks`);
                  if (expiresInTicks <= AUTO_REFRESH_TICK_THRESHOLD) {
                    await this._callRefreshToken(session.refresh_token);
                  }
                });
              } catch (e) {
                console.error("Auto refresh tick failed with error. This is likely a transient error.", e);
              }
            } finally {
              this._debug("#_autoRefreshTokenTick()", "end");
            }
          });
        } catch (e) {
          if (e instanceof LockAcquireTimeoutError) {
            this._debug("auto refresh token tick lock not available");
          } else {
            throw e;
          }
        }
        return;
      }
      if (this.refreshingDeferred !== null) {
        this._debug("#_autoRefreshTokenTick()", "refresh already in flight, skipping");
        return;
      }
      try {
        const now2 = Date.now();
        try {
          await this._useSession(async (result) => {
            const { data: { session } } = result;
            if (!session || !session.refresh_token || !session.expires_at) {
              this._debug("#_autoRefreshTokenTick()", "no session");
              return;
            }
            const expiresInTicks = Math.floor((session.expires_at * 1e3 - now2) / AUTO_REFRESH_TICK_DURATION_MS);
            this._debug("#_autoRefreshTokenTick()", `access token expires in ${expiresInTicks} ticks, a tick lasts ${AUTO_REFRESH_TICK_DURATION_MS}ms, refresh threshold is ${AUTO_REFRESH_TICK_THRESHOLD} ticks`);
            if (expiresInTicks <= AUTO_REFRESH_TICK_THRESHOLD) {
              await this._callRefreshToken(session.refresh_token);
            }
          });
        } catch (e) {
          console.error("Auto refresh tick failed with error. This is likely a transient error.", e);
        }
      } finally {
        this._debug("#_autoRefreshTokenTick()", "end");
      }
    }
    /**
     * Registers callbacks on the browser / platform, which in-turn run
     * algorithms when the browser window/tab are in foreground. On non-browser
     * platforms it assumes always foreground.
     */
    async _handleVisibilityChange() {
      this._debug("#_handleVisibilityChange()");
      if (!isBrowser() || !(window === null || window === void 0 ? void 0 : window.addEventListener)) {
        if (this.autoRefreshToken) {
          this.startAutoRefresh();
        }
        return false;
      }
      try {
        this.visibilityChangedCallback = async () => {
          try {
            await this._onVisibilityChanged(false);
          } catch (error) {
            this._debug("#visibilityChangedCallback", "error", error);
          }
        };
        window === null || window === void 0 ? void 0 : window.addEventListener("visibilitychange", this.visibilityChangedCallback);
        await this._onVisibilityChanged(true);
      } catch (error) {
        console.error("_handleVisibilityChange", error);
      }
    }
    /**
     * Callback registered with `window.addEventListener('visibilitychange')`.
     */
    async _onVisibilityChanged(calledFromInitialize) {
      const methodName = `#_onVisibilityChanged(${calledFromInitialize})`;
      this._debug(methodName, "visibilityState", document.visibilityState);
      if (document.visibilityState === "visible") {
        if (this.autoRefreshToken) {
          this._startAutoRefresh();
        }
        if (!calledFromInitialize) {
          await this.initializePromise;
          if (this.lock != null) {
            await this._acquireLock(this.lockAcquireTimeout, async () => {
              if (document.visibilityState !== "visible") {
                this._debug(methodName, "acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");
                return;
              }
              await this._recoverAndRefresh();
            });
          } else {
            if (document.visibilityState !== "visible") {
              this._debug(methodName, "visibilityState is no longer visible, skipping recovery");
              return;
            }
            await this._recoverAndRefresh();
          }
        }
      } else if (document.visibilityState === "hidden") {
        if (this.autoRefreshToken) {
          this._stopAutoRefresh();
        }
      }
    }
    /**
     * Generates the relevant login URL for a third-party provider.
     * @param options.redirectTo A URL or mobile address to send the user to after they are confirmed.
     * @param options.scopes A space-separated list of scopes granted to the OAuth application.
     * @param options.queryParams An object of key-value pairs containing query parameters granted to the OAuth application.
     */
    async _getUrlForProvider(url, provider, options2) {
      let redirectTo = options2 === null || options2 === void 0 ? void 0 : options2.redirectTo;
      let codeChallenge = null;
      let codeChallengeMethod = null;
      let flowId = null;
      if (this.flowType === "pkce") {
        ;
        [codeChallenge, codeChallengeMethod, flowId] = await this._getCodeChallengeAndMethod();
        redirectTo = this._maybeAppendFlowIdToRedirect(redirectTo, flowId);
      }
      const urlParams = [`provider=${encodeURIComponent(provider)}`];
      if (redirectTo) {
        urlParams.push(`redirect_to=${encodeURIComponent(redirectTo)}`);
      }
      if (options2 === null || options2 === void 0 ? void 0 : options2.scopes) {
        urlParams.push(`scopes=${encodeURIComponent(options2.scopes)}`);
      }
      if (codeChallenge != null && codeChallengeMethod != null) {
        const flowParams = new URLSearchParams({
          code_challenge: `${encodeURIComponent(codeChallenge)}`,
          code_challenge_method: `${encodeURIComponent(codeChallengeMethod)}`
        });
        urlParams.push(flowParams.toString());
      }
      if (options2 === null || options2 === void 0 ? void 0 : options2.queryParams) {
        const query2 = new URLSearchParams(options2.queryParams);
        urlParams.push(query2.toString());
      }
      if (options2 === null || options2 === void 0 ? void 0 : options2.skipBrowserRedirect) {
        urlParams.push(`skip_http_redirect=${options2.skipBrowserRedirect}`);
      }
      return { url: `${url}?${urlParams.join("&")}`, flowId };
    }
    /**
     * Appends the reserved flow id parameter to a redirect URL so the callback
     * can be matched to the verifier stored for its flow. Opt-in via
     * `experimental.appendPkceFlowIdToRedirects`: redirect URLs are validated
     * against the project's allow list including the query string, so an extra
     * parameter can stop exact (non-wildcard) entries from matching.
     */
    _maybeAppendFlowIdToRedirect(redirectTo, flowId) {
      if (!redirectTo || !flowId || !this.experimental.appendPkceFlowIdToRedirects) {
        return redirectTo !== null && redirectTo !== void 0 ? redirectTo : void 0;
      }
      return appendFlowIdToRedirectTo(redirectTo, flowId);
    }
    /**
     * Generates and stores a PKCE challenge/verifier pair for a new flow,
     * logging any pending verifier the bounded slot ring evicts.
     */
    async _getCodeChallengeAndMethod(isPasswordRecovery = false) {
      return getCodeChallengeAndMethod(this.storage, this.storageKey, isPasswordRecovery, (evictedFlowId) => this._debug("#_getCodeChallengeAndMethod()", "evicted oldest pending PKCE verifier slot", evictedFlowId));
    }
    async _unenroll(params) {
      try {
        return await this._useSession(async (result) => {
          var _a;
          const { data: sessionData, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          return await _request(this.fetch, "DELETE", `${this.url}/factors/${params.factorId}`, {
            headers: this.headers,
            jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
          });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    async _enroll(params) {
      try {
        return await this._useSession(async (result) => {
          var _a, _b;
          const { data: sessionData, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          const body = Object.assign({ friendly_name: params.friendlyName, factor_type: params.factorType }, params.factorType === "phone" ? { phone: params.phone } : params.factorType === "totp" ? { issuer: params.issuer } : {});
          const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/factors`, {
            body,
            headers: this.headers,
            jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
          });
          if (error) {
            return this._returnResult({ data: null, error });
          }
          if (params.factorType === "totp" && data2.type === "totp" && ((_b = data2 === null || data2 === void 0 ? void 0 : data2.totp) === null || _b === void 0 ? void 0 : _b.qr_code)) {
            data2.totp.qr_code = `data:image/svg+xml;utf-8,${data2.totp.qr_code}`;
          }
          return this._returnResult({ data: data2, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    async _verify(params) {
      const run = async () => {
        try {
          return await this._useSession(async (result) => {
            var _a;
            const { data: sessionData, error: sessionError } = result;
            if (sessionError) {
              return this._returnResult({ data: null, error: sessionError });
            }
            const body = Object.assign({ challenge_id: params.challengeId }, "webauthn" in params ? {
              webauthn: Object.assign(Object.assign({}, params.webauthn), { credential_response: params.webauthn.type === "create" ? serializeCredentialCreationResponse(params.webauthn.credential_response) : serializeCredentialRequestResponse(params.webauthn.credential_response) })
            } : { code: params.code });
            const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/factors/${params.factorId}/verify`, {
              body,
              headers: this.headers,
              jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
            });
            if (error) {
              return this._returnResult({ data: null, error });
            }
            await this._saveSession(Object.assign({ expires_at: Math.round(Date.now() / 1e3) + data2.expires_in }, data2));
            await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", data2);
            return this._returnResult({ data: data2, error });
          });
        } catch (error) {
          if (isAuthError(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      };
      if (this.lock != null) {
        return this._acquireLock(this.lockAcquireTimeout, run);
      }
      return run();
    }
    async _challenge(params) {
      const run = async () => {
        try {
          return await this._useSession(async (result) => {
            var _a;
            const { data: sessionData, error: sessionError } = result;
            if (sessionError) {
              return this._returnResult({ data: null, error: sessionError });
            }
            const response = await _request(this.fetch, "POST", `${this.url}/factors/${params.factorId}/challenge`, {
              body: params,
              headers: this.headers,
              jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
            });
            if (response.error) {
              return response;
            }
            const { data: data2 } = response;
            if (data2.type !== "webauthn") {
              return { data: data2, error: null };
            }
            switch (data2.webauthn.type) {
              case "create":
                return {
                  data: Object.assign(Object.assign({}, data2), { webauthn: Object.assign(Object.assign({}, data2.webauthn), { credential_options: Object.assign(Object.assign({}, data2.webauthn.credential_options), { publicKey: deserializeCredentialCreationOptions(data2.webauthn.credential_options.publicKey) }) }) }),
                  error: null
                };
              case "request":
                return {
                  data: Object.assign(Object.assign({}, data2), { webauthn: Object.assign(Object.assign({}, data2.webauthn), { credential_options: Object.assign(Object.assign({}, data2.webauthn.credential_options), { publicKey: deserializeCredentialRequestOptions(data2.webauthn.credential_options.publicKey) }) }) }),
                  error: null
                };
            }
          });
        } catch (error) {
          if (isAuthError(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      };
      if (this.lock != null) {
        return this._acquireLock(this.lockAcquireTimeout, run);
      }
      return run();
    }
    /**
     * {@link GoTrueMFAApi#challengeAndVerify}
     */
    async _challengeAndVerify(params) {
      const { data: challengeData, error: challengeError } = await this._challenge({
        factorId: params.factorId
      });
      if (challengeError) {
        return this._returnResult({ data: null, error: challengeError });
      }
      return await this._verify({
        factorId: params.factorId,
        challengeId: challengeData.id,
        code: params.code
      });
    }
    /**
     * {@link GoTrueMFAApi#listFactors}
     */
    async _listFactors() {
      var _a;
      const { data: { user }, error: userError } = await this.getUser();
      if (userError) {
        return { data: null, error: userError };
      }
      const data2 = {
        all: [],
        phone: [],
        totp: [],
        webauthn: [],
        recovery_code: []
      };
      for (const factor of (_a = user === null || user === void 0 ? void 0 : user.factors) !== null && _a !== void 0 ? _a : []) {
        data2.all.push(factor);
        if (factor.status === "verified" && factor.factor_type in data2 && Array.isArray(data2[factor.factor_type])) {
          ;
          data2[factor.factor_type].push(factor);
        }
      }
      return {
        data: data2,
        error: null
      };
    }
    /**
     * {@link GoTrueMFAApi#getAuthenticatorAssuranceLevel}
     */
    async _getAuthenticatorAssuranceLevel(jwt) {
      var _a, _b, _c, _d;
      if (jwt) {
        try {
          const { payload: payload2 } = decodeJWT(jwt);
          let currentLevel2 = null;
          if (payload2.aal) {
            currentLevel2 = payload2.aal;
          }
          let nextLevel2 = currentLevel2;
          const { data: { user }, error: userError } = await this.getUser(jwt);
          if (userError) {
            return this._returnResult({ data: null, error: userError });
          }
          const verifiedFactors2 = (_b = (_a = user === null || user === void 0 ? void 0 : user.factors) === null || _a === void 0 ? void 0 : _a.filter((factor) => factor.status === "verified")) !== null && _b !== void 0 ? _b : [];
          if (verifiedFactors2.length > 0) {
            nextLevel2 = "aal2";
          }
          const currentAuthenticationMethods2 = payload2.amr || [];
          return { data: { currentLevel: currentLevel2, nextLevel: nextLevel2, currentAuthenticationMethods: currentAuthenticationMethods2 }, error: null };
        } catch (error) {
          if (isAuthError(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      const { data: { session }, error: sessionError } = await this.getSession();
      if (sessionError) {
        return this._returnResult({ data: null, error: sessionError });
      }
      if (!session) {
        return {
          data: { currentLevel: null, nextLevel: null, currentAuthenticationMethods: [] },
          error: null
        };
      }
      const { payload } = decodeJWT(session.access_token);
      let currentLevel = null;
      if (payload.aal) {
        currentLevel = payload.aal;
      }
      let nextLevel = currentLevel;
      const verifiedFactors = (_d = (_c = session.user.factors) === null || _c === void 0 ? void 0 : _c.filter((factor) => factor.status === "verified")) !== null && _d !== void 0 ? _d : [];
      if (verifiedFactors.length > 0) {
        nextLevel = "aal2";
      }
      const currentAuthenticationMethods = payload.amr || [];
      return { data: { currentLevel, nextLevel, currentAuthenticationMethods }, error: null };
    }
    /**
     * {@link AuthMFARecoveryCodesApi#getStatus}
     */
    async _getRecoveryCodesStatus() {
      assertRecoveryCodesExperimentalEnabled(this.experimental);
      try {
        return await this._useSession(async (result) => {
          var _a;
          const { data: sessionData, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          const { data: data2, error } = await _request(this.fetch, "GET", `${this.url}/factors/recovery-codes`, {
            headers: this.headers,
            jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
          });
          if (error) {
            return this._returnResult({ data: null, error });
          }
          return this._returnResult({ data: data2, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * {@link AuthMFARecoveryCodesApi#generate}
     */
    async _generateRecoveryCodes(params) {
      assertRecoveryCodesExperimentalEnabled(this.experimental);
      try {
        return await this._useSession(async (result) => {
          var _a;
          const { data: sessionData, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/factors/recovery-codes`, {
            // The body is optional server-side; only send one when a name was given.
            body: (params === null || params === void 0 ? void 0 : params.friendlyName) ? { friendly_name: params.friendlyName } : void 0,
            headers: this.headers,
            jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
          });
          if (error) {
            return this._returnResult({ data: null, error });
          }
          return this._returnResult({ data: data2, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * {@link AuthMFARecoveryCodesApi#verify}
     */
    async _verifyRecoveryCode(params) {
      assertRecoveryCodesExperimentalEnabled(this.experimental);
      const run = async () => {
        try {
          return await this._useSession(async (result) => {
            var _a;
            const { data: sessionData, error: sessionError } = result;
            if (sessionError) {
              return this._returnResult({ data: null, error: sessionError });
            }
            const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/factors/recovery-codes/verify`, {
              body: { code: params.code },
              headers: this.headers,
              jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
            });
            if (error) {
              return this._returnResult({ data: null, error });
            }
            const session = Object.assign({ expires_at: expiresAt(data2.expires_in) }, data2);
            await this._saveSession(session);
            await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", session);
            return this._returnResult({ data: data2, error: null });
          });
        } catch (error) {
          if (isAuthError(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      };
      if (this.lock != null) {
        return this._acquireLock(this.lockAcquireTimeout, run);
      }
      return run();
    }
    /**
     * {@link AuthMFARecoveryCodesApi#regenerate}
     */
    async _regenerateRecoveryCodes() {
      assertRecoveryCodesExperimentalEnabled(this.experimental);
      try {
        return await this._useSession(async (result) => {
          var _a;
          const { data: sessionData, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/factors/recovery-codes/regenerate`, {
            headers: this.headers,
            jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
          });
          if (error) {
            return this._returnResult({ data: null, error });
          }
          return this._returnResult({ data: data2, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * {@link AuthMFARecoveryCodesApi#unenroll}
     */
    async _unenrollRecoveryCodes() {
      assertRecoveryCodesExperimentalEnabled(this.experimental);
      try {
        return await this._useSession(async (result) => {
          var _a;
          const { data: sessionData, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          const { data: data2, error } = await _request(this.fetch, "DELETE", `${this.url}/factors/recovery-codes`, {
            headers: this.headers,
            jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
          });
          if (error) {
            return this._returnResult({ data: null, error });
          }
          return this._returnResult({ data: data2, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Retrieves details about an OAuth authorization request.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     *
     * Returns authorization details including client info, scopes, and user information.
     * If the response includes only a redirect_url field, it means consent was already given - the caller
     * should handle the redirect manually if needed.
     */
    async _getAuthorizationDetails(authorizationId) {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          if (!session) {
            return this._returnResult({ data: null, error: new AuthSessionMissingError() });
          }
          return await _request(this.fetch, "GET", `${this.url}/oauth/authorizations/${authorizationId}`, {
            headers: this.headers,
            jwt: session.access_token,
            xform: (data2) => ({ data: data2, error: null })
          });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Approves an OAuth authorization request.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     */
    async _approveAuthorization(authorizationId, options2) {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          if (!session) {
            return this._returnResult({ data: null, error: new AuthSessionMissingError() });
          }
          const response = await _request(this.fetch, "POST", `${this.url}/oauth/authorizations/${authorizationId}/consent`, {
            headers: this.headers,
            jwt: session.access_token,
            body: { action: "approve" },
            xform: (data2) => ({ data: data2, error: null })
          });
          if (response.data && response.data.redirect_url) {
            if (isBrowser() && !(options2 === null || options2 === void 0 ? void 0 : options2.skipBrowserRedirect)) {
              window.location.assign(response.data.redirect_url);
            }
          }
          return response;
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Denies an OAuth authorization request.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     */
    async _denyAuthorization(authorizationId, options2) {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          if (!session) {
            return this._returnResult({ data: null, error: new AuthSessionMissingError() });
          }
          const response = await _request(this.fetch, "POST", `${this.url}/oauth/authorizations/${authorizationId}/consent`, {
            headers: this.headers,
            jwt: session.access_token,
            body: { action: "deny" },
            xform: (data2) => ({ data: data2, error: null })
          });
          if (response.data && response.data.redirect_url) {
            if (isBrowser() && !(options2 === null || options2 === void 0 ? void 0 : options2.skipBrowserRedirect)) {
              window.location.assign(response.data.redirect_url);
            }
          }
          return response;
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Lists all OAuth grants that the authenticated user has authorized.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     */
    async _listOAuthGrants() {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          if (!session) {
            return this._returnResult({ data: null, error: new AuthSessionMissingError() });
          }
          return await _request(this.fetch, "GET", `${this.url}/user/oauth/grants`, {
            headers: this.headers,
            jwt: session.access_token,
            xform: (data2) => ({ data: data2, error: null })
          });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Revokes a user's OAuth grant for a specific client.
     * Only relevant when the [OAuth 2.1 server](/docs/guides/auth/oauth-server) is enabled in Supabase Auth.
     */
    async _revokeOAuthGrant(options2) {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          if (!session) {
            return this._returnResult({ data: null, error: new AuthSessionMissingError() });
          }
          await _request(this.fetch, "DELETE", `${this.url}/user/oauth/grants`, {
            headers: this.headers,
            jwt: session.access_token,
            query: { client_id: options2.clientId },
            noResolveJson: true
          });
          return { data: {}, error: null };
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    async fetchJwk(kid, jwks = { keys: [] }) {
      let jwk = jwks.keys.find((key) => key.kid === kid);
      if (jwk) {
        return jwk;
      }
      const now2 = Date.now();
      jwk = this.jwks.keys.find((key) => key.kid === kid);
      if (jwk && this.jwks_cached_at + JWKS_TTL > now2) {
        return jwk;
      }
      const { data: data2, error } = await _request(this.fetch, "GET", `${this.url}/.well-known/jwks.json`, {
        headers: this.headers
      });
      if (error) {
        throw error;
      }
      if (!data2.keys || data2.keys.length === 0) {
        return null;
      }
      this.jwks = data2;
      this.jwks_cached_at = now2;
      jwk = data2.keys.find((key) => key.kid === kid);
      if (!jwk) {
        return null;
      }
      return jwk;
    }
    /**
     * Extracts the JWT claims present in the access token by first verifying the
     * JWT against the server's JSON Web Key Set endpoint
     * `/.well-known/jwks.json` which is often cached, resulting in significantly
     * faster responses. Prefer this method over {@link GoTrueClient.getUser} which always
     * sends a request to the Auth server for each JWT.
     *
     * If the project is not using an asymmetric JWT signing key (like ECC or
     * RSA) it always sends a request to the Auth server (similar to
     * {@link GoTrueClient.getUser}) to verify the JWT.
     *
     * @param jwt An optional specific JWT you wish to verify, not the one you
     *            can obtain from {@link GoTrueClient.getSession}.
     * @param options Various additional options that allow you to customize the
     *                behavior of this method.
     *
     * @category Auth
     *
     * @remarks
     * - Parses the user's [access token](/docs/guides/auth/sessions#access-token-jwt-claims) as a [JSON Web Token (JWT)](/docs/guides/auth/jwts) and returns its components if valid and not expired.
     * - If your project is using asymmetric JWT signing keys, then the verification is done locally usually without a network request using the [WebCrypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API).
     * - A network request is sent to your project's JWT signing key discovery endpoint `https://project-id.supabase.co/auth/v1/.well-known/jwks.json`, which is cached locally. If your environment is ephemeral, such as a Lambda function that is destroyed after every request, a network request will be sent for each new invocation. Supabase provides a network-edge cache providing fast responses for these situations.
     * - If the user's access token is about to expire when calling this function, the user's session will first be refreshed before validating the JWT.
     * - If your project is using a symmetric secret to sign the JWT, it always sends a request similar to `getUser()` to validate the JWT at the server before returning the decoded token. This is also used if the WebCrypto API is not available in the environment. Make sure you polyfill it in such situations.
     * - The returned claims can be customized per project using the [Custom Access Token Hook](/docs/guides/auth/auth-hooks/custom-access-token-hook).
     *
     * @example Get JWT claims, header and signature
     * ```js
     * const { data, error } = await supabase.auth.getClaims()
     * ```
     *
     * @exampleResponse Get JWT claims, header and signature
     * ```json
     * {
     *   "data": {
     *     "claims": {
     *       "aal": "aal1",
     *       "amr": [{
     *         "method": "email",
     *         "timestamp": 1715766000
     *       }],
     *       "app_metadata": {},
     *       "aud": "authenticated",
     *       "email": "example@email.com",
     *       "exp": 1715769600,
     *       "iat": 1715766000,
     *       "is_anonymous": false,
     *       "iss": "https://project-id.supabase.co/auth/v1",
     *       "phone": "+13334445555",
     *       "role": "authenticated",
     *       "session_id": "11111111-1111-1111-1111-111111111111",
     *       "sub": "11111111-1111-1111-1111-111111111111",
     *       "user_metadata": {}
     *     },
     *     "header": {
     *       "alg": "RS256",
     *       "typ": "JWT",
     *       "kid": "11111111-1111-1111-1111-111111111111"
     *     },
     *     "signature": [/** Uint8Array *\/],
     *   },
     *   "error": null
     * }
     * ```
     */
    async getClaims(jwt, options2 = {}) {
      try {
        let token = jwt;
        if (!token) {
          const { data: data2, error } = await this.getSession();
          if (error || !data2.session) {
            return this._returnResult({ data: null, error });
          }
          token = data2.session.access_token;
        }
        const { header, payload, signature, raw: { header: rawHeader, payload: rawPayload } } = decodeJWT(token);
        if (!(options2 === null || options2 === void 0 ? void 0 : options2.allowExpired)) {
          try {
            validateExp(payload.exp);
          } catch (e) {
            throw new AuthInvalidJwtError(e instanceof Error ? e.message : "JWT validation failed");
          }
        }
        const signingKey = !header.alg || header.alg.startsWith("HS") || !header.kid || !("crypto" in globalThis && "subtle" in globalThis.crypto) ? null : await this.fetchJwk(header.kid, (options2 === null || options2 === void 0 ? void 0 : options2.keys) ? { keys: options2.keys } : options2 === null || options2 === void 0 ? void 0 : options2.jwks);
        if (!signingKey) {
          const { error } = await this.getUser(token);
          if (error) {
            throw error;
          }
          return {
            data: {
              claims: payload,
              header,
              signature
            },
            error: null
          };
        }
        const algorithm = getAlgorithm(header.alg);
        const publicKey = await crypto.subtle.importKey("jwk", signingKey, algorithm, true, [
          "verify"
        ]);
        const isValid = await crypto.subtle.verify(algorithm, publicKey, signature, stringToUint8Array(`${rawHeader}.${rawPayload}`));
        if (!isValid) {
          throw new AuthInvalidJwtError("Invalid JWT signature");
        }
        return {
          data: {
            claims: payload,
            header,
            signature
          },
          error: null
        };
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    // --- Passkey Methods ---
    /**
     * Sign in with a passkey. Handles the full WebAuthn ceremony:
     * 1. Fetches authentication challenge from server
     * 2. Prompts user via navigator.credentials.get()
     * 3. Verifies credential with server and creates session
     *
     * Pass `options.mediation: 'conditional'` to use WebAuthn Conditional UI
     * (passkey autofill) instead of the modal picker; the value is forwarded to
     * `navigator.credentials.get()` unchanged.
     *
     * The challenge fetched in step 1 expires after the server's
     * GOTRUE_WEBAUTHN_CHALLENGE_EXPIRY_DURATION (5 minutes by default). With
     * `mediation: 'conditional'` the autofill prompt can stay pending for longer
     * than that: the browser ceremony then still succeeds, but verification fails
     * with `error_code: "webauthn_challenge_expired"`. Recover by calling
     * `signInWithPasskey()` again. It fetches a fresh challenge and, unless you
     * passed your own `options.signal`, cancels the pending ceremony first, so
     * the browser never sees two concurrent WebAuthn requests; the earlier call
     * resolves with a `WebAuthnError` whose code is `ERROR_CEREMONY_ABORTED`. If
     * you pass your own `signal`, abort it before retrying.
     *
     * @category Auth
     *
     * @example Sign in with Conditional UI (passkey autofill)
     * ```js
     * // <input autocomplete="username webauthn" /> somewhere on the page
     * const { data, error } = await supabase.auth.signInWithPasskey({
     *   options: {
     *     mediation: 'conditional'
     *   }
     * });
     * ```
     */
    async signInWithPasskey(credentials) {
      var _a, _b, _c, _d;
      try {
        if (!browserSupportsWebAuthn()) {
          return this._returnResult({
            data: null,
            error: new AuthUnknownError("Browser does not support WebAuthn", null)
          });
        }
        const { data: options2, error: optionsError } = await this._startPasskeyAuthentication({
          options: { captchaToken: (_a = credentials === null || credentials === void 0 ? void 0 : credentials.options) === null || _a === void 0 ? void 0 : _a.captchaToken }
        });
        if (optionsError || !options2) {
          return this._returnResult({ data: null, error: optionsError });
        }
        const publicKeyOptions = deserializeCredentialRequestOptions(options2.options);
        const signal = (_c = (_b = credentials === null || credentials === void 0 ? void 0 : credentials.options) === null || _b === void 0 ? void 0 : _b.signal) !== null && _c !== void 0 ? _c : webAuthnAbortService.createNewAbortSignal();
        const { data: credential, error: credentialError } = await getCredential({
          publicKey: publicKeyOptions,
          signal,
          mediation: (_d = credentials === null || credentials === void 0 ? void 0 : credentials.options) === null || _d === void 0 ? void 0 : _d.mediation
        });
        if (credentialError || !credential) {
          return this._returnResult({
            data: null,
            error: credentialError !== null && credentialError !== void 0 ? credentialError : new AuthUnknownError("WebAuthn ceremony failed", null)
          });
        }
        const serialized = serializeCredentialRequestResponse(credential);
        return this._verifyPasskeyAuthentication({
          challengeId: options2.challenge_id,
          credential: serialized
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Register a passkey for the current authenticated user. Handles the full WebAuthn ceremony:
     * 1. Fetches registration challenge from server
     * 2. Prompts user via navigator.credentials.create()
     * 3. Verifies credential with server
     *
     * Requires an active session.
     *
     * @category Auth
     */
    async registerPasskey(credentials) {
      var _a, _b;
      try {
        if (!browserSupportsWebAuthn()) {
          return this._returnResult({
            data: null,
            error: new AuthUnknownError("Browser does not support WebAuthn", null)
          });
        }
        const { data: options2, error: optionsError } = await this._startPasskeyRegistration();
        if (optionsError || !options2) {
          return this._returnResult({ data: null, error: optionsError });
        }
        const publicKeyOptions = deserializeCredentialCreationOptions(options2.options);
        const signal = (_b = (_a = credentials === null || credentials === void 0 ? void 0 : credentials.options) === null || _a === void 0 ? void 0 : _a.signal) !== null && _b !== void 0 ? _b : webAuthnAbortService.createNewAbortSignal();
        const { data: credential, error: credentialError } = await createCredential({
          publicKey: publicKeyOptions,
          signal
        });
        if (credentialError || !credential) {
          return this._returnResult({
            data: null,
            error: credentialError !== null && credentialError !== void 0 ? credentialError : new AuthUnknownError("WebAuthn ceremony failed", null)
          });
        }
        const serialized = serializeCredentialCreationResponse(credential);
        return this._verifyPasskeyRegistration({
          challengeId: options2.challenge_id,
          credential: serialized
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Start passkey registration for the current authenticated user.
     * Returns WebAuthn credential creation options to pass to navigator.credentials.create().
     */
    async _startPasskeyRegistration() {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          if (!session) {
            return this._returnResult({ data: null, error: new AuthSessionMissingError() });
          }
          const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/passkeys/registration/options`, {
            headers: this.headers,
            jwt: session.access_token,
            body: {}
          });
          if (error) {
            return this._returnResult({ data: null, error });
          }
          return this._returnResult({ data: data2, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Verify passkey registration with the credential response.
     * The credentialResponse should be the serialized output of navigator.credentials.create().
     */
    async _verifyPasskeyRegistration(params) {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          if (!session) {
            return this._returnResult({ data: null, error: new AuthSessionMissingError() });
          }
          const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/passkeys/registration/verify`, {
            headers: this.headers,
            jwt: session.access_token,
            body: {
              challenge_id: params.challengeId,
              credential: params.credential
            }
          });
          if (error) {
            return this._returnResult({ data: null, error });
          }
          return this._returnResult({ data: data2, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Start passkey authentication.
     * Returns WebAuthn credential request options to pass to navigator.credentials.get().
     */
    async _startPasskeyAuthentication(params) {
      var _a;
      try {
        const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/passkeys/authentication/options`, {
          headers: this.headers,
          body: {
            gotrue_meta_security: { captcha_token: (_a = params === null || params === void 0 ? void 0 : params.options) === null || _a === void 0 ? void 0 : _a.captchaToken }
          }
        });
        if (error) {
          return this._returnResult({ data: null, error });
        }
        return this._returnResult({ data: data2, error: null });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Verify passkey authentication and create a session.
     * The credential should be the serialized output of navigator.credentials.get().
     */
    async _verifyPasskeyAuthentication(params) {
      try {
        const { data: data2, error } = await _request(this.fetch, "POST", `${this.url}/passkeys/authentication/verify`, {
          headers: this.headers,
          body: {
            challenge_id: params.challengeId,
            credential: params.credential
          },
          xform: _sessionResponse
        });
        if (error) {
          return this._returnResult({ data: null, error });
        }
        if (data2.session) {
          await this._saveSession(data2.session);
          await this._notifyAllSubscribers("SIGNED_IN", data2.session);
        }
        return this._returnResult({ data: data2, error: null });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * List all passkeys for the current user.
     */
    async _listPasskeys() {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          if (!session) {
            return this._returnResult({ data: null, error: new AuthSessionMissingError() });
          }
          const { data: data2, error } = await _request(this.fetch, "GET", `${this.url}/passkeys`, {
            headers: this.headers,
            jwt: session.access_token,
            xform: (data3) => ({ data: data3, error: null })
          });
          if (error) {
            return this._returnResult({ data: null, error });
          }
          return this._returnResult({ data: data2, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Update a passkey.
     */
    async _updatePasskey(params) {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          if (!session) {
            return this._returnResult({ data: null, error: new AuthSessionMissingError() });
          }
          const { data: data2, error } = await _request(this.fetch, "PATCH", `${this.url}/passkeys/${params.passkeyId}`, {
            headers: this.headers,
            jwt: session.access_token,
            body: { friendly_name: params.friendlyName }
          });
          if (error) {
            return this._returnResult({ data: null, error });
          }
          return this._returnResult({ data: data2, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
    /**
     * Delete a passkey.
     */
    async _deletePasskey(params) {
      try {
        return await this._useSession(async (result) => {
          const { data: { session }, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ data: null, error: sessionError });
          }
          if (!session) {
            return this._returnResult({ data: null, error: new AuthSessionMissingError() });
          }
          const { error } = await _request(this.fetch, "DELETE", `${this.url}/passkeys/${params.passkeyId}`, {
            headers: this.headers,
            jwt: session.access_token,
            noResolveJson: true
          });
          if (error) {
            return this._returnResult({ data: null, error });
          }
          return this._returnResult({ data: null, error: null });
        });
      } catch (error) {
        if (isAuthError(error)) {
          return this._returnResult({ data: null, error });
        }
        throw error;
      }
    }
  };
  GoTrueClient.nextInstanceID = {};
  var GoTrueClient_default = GoTrueClient;

  // node_modules/@supabase/auth-js/dist/module/AuthClient.js
  var AuthClient = GoTrueClient_default;
  var AuthClient_default = AuthClient;

  // galidan.js
  var icons = { "image": '  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />\n  <circle cx="9" cy="9" r="2" />\n  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />\n', "qr-code": '  <rect width="5" height="5" x="3" y="3" rx="1" />\n  <rect width="5" height="5" x="16" y="3" rx="1" />\n  <rect width="5" height="5" x="3" y="16" rx="1" />\n  <path d="M21 16h-3a2 2 0 0 0-2 2v3" />\n  <path d="M21 21v.01" />\n  <path d="M12 7v3a2 2 0 0 1-2 2H7" />\n  <path d="M3 12h.01" />\n  <path d="M12 3h.01" />\n  <path d="M12 16v.01" />\n  <path d="M16 12h1" />\n  <path d="M21 12v.01" />\n  <path d="M12 21v-1" />\n', "clipboard-paste": '  <path d="M12 14h8" />\n  <path d="M16 4h2a2 2 0 0 1 2 2v2.37" />\n  <path d="m17 17 3-3-3-3" />\n  <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" />\n  <rect x="8" y="2" width="8" height="4" rx="1" />\n', "ticket-check": '  <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />\n  <path d="m9 12 2 2 4-4" />\n', "external-link": '  <path d="M15 3h6v6" />\n  <path d="M10 14 21 3" />\n  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />\n', "badge-percent": '  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />\n  <path d="m15 9-6 6" />\n  <path d="M9 9h.01" />\n  <path d="M15 15h.01" />\n', "arrow-up-left": '  <path d="M7 17V7h10" />\n  <path d="M17 17 7 7" />\n', "share": '  <path d="M12 2v13" />\n  <path d="m16 6-4-4-4 4" />\n  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />\n', "lightbulb": '  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />\n  <path d="M9 18h6" />\n  <path d="M10 22h4" />\n', "book-open": '  <path d="M12 5v16" />\n  <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />\n', "list-checks": '  <path d="M13 5h8" />\n  <path d="M13 12h8" />\n  <path d="M13 19h8" />\n  <path d="m3 17 2 2 4-4" />\n  <path d="m3 7 2 2 4-4" />\n', "layout-dashboard": '  <rect width="7" height="9" x="3" y="3" rx="1" />\n  <rect width="7" height="5" x="14" y="3" rx="1" />\n  <rect width="7" height="9" x="14" y="12" rx="1" />\n  <rect width="7" height="5" x="3" y="16" rx="1" />\n', "chart-pie": '  <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />\n  <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />\n', "arrow-left-right": '  <path d="M8 3 4 7l4 4" />\n  <path d="M4 7h16" />\n  <path d="m16 21 4-4-4-4" />\n  <path d="M20 17H4" />\n', "wallet": '  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />\n  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />\n', "wallet-cards": '  <path d="M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21" />\n  <path d="M3 7h18" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />\n', "piggy-bank": '  <path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" />\n  <path d="M16 10h.01" />\n  <path d="M2 8v1a2 2 0 0 0 2 2h1" />\n', "chart-no-axes-combined": '  <path d="M12 16v5" />\n  <path d="M16 14.639V21" />\n  <path d="M20 10.656V21" />\n  <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />\n  <path d="M4 18.463V21" />\n  <path d="M8 14.656V21" />\n', "settings-2": '  <path d="M14 17H5" />\n  <path d="M19 7h-9" />\n  <circle cx="17" cy="17" r="3" />\n  <circle cx="7" cy="7" r="3" />\n', "settings": '  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />\n  <circle cx="12" cy="12" r="3" />\n', "calendar-days": '  <path d="M8 2v3" />\n  <path d="M16 2v3" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M8 13h.01" />\n  <path d="M12 13h.01" />\n  <path d="M16 13h.01" />\n  <path d="M8 17h.01" />\n  <path d="M12 17h.01" />\n  <path d="M16 17h.01" />\n', "chevron-left": '  <path d="m15 18-6-6 6-6" />\n', "chevron-right": '  <path d="m9 18 6-6-6-6" />\n', "chevron-down": '  <path d="m6 9 6 6 6-6" />\n', "plus": '  <path d="M5 12h14" />\n  <path d="M12 5v14" />\n', "upload": '  <path d="M12 3v12" />\n  <path d="m17 8-5-5-5 5" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n', "cloud-upload": '  <path d="M12 13v8" />\n  <path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />\n  <path d="m9 16 3-3 3 3" />\n', "eye": '  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />\n  <circle cx="12" cy="12" r="3" />\n', "eye-off": '  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />\n  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />\n  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />\n  <path d="m2 2 20 20" />\n', "trending-up": '  <path d="M16 7h6v6" />\n  <path d="m22 7-8.5 8.5-5-5L2 17" />\n', "trending-down": '  <path d="M16 17h6v-6" />\n  <path d="m22 17-8.5-8.5-5 5L2 7" />\n', "landmark": '  <path d="M10 18v-7" />\n  <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />\n  <path d="M14 18v-7" />\n  <path d="M18 18v-7" />\n  <path d="M3 22h18" />\n  <path d="M6 18v-7" />\n', "credit-card": '  <rect width="20" height="14" x="2" y="5" rx="2" />\n  <line x1="2" x2="22" y1="10" y2="10" />\n  <path d="M6 14h2" />\n', "banknote": '  <rect width="20" height="12" x="2" y="6" rx="2" />\n  <circle cx="12" cy="12" r="2" />\n  <path d="M6 12h.01M18 12h.01" />\n', "arrow-down-left": '  <path d="M17 7 7 17" />\n  <path d="M17 17H7V7" />\n', "arrow-up-right": '  <path d="M7 7h10v10" />\n  <path d="M7 17 17 7" />\n', "target": '  <circle cx="12" cy="12" r="10" />\n  <circle cx="12" cy="12" r="6" />\n  <circle cx="12" cy="12" r="2" />\n', "plane": '  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" />\n', "shield-check": '  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />\n  <path d="m9 12 2 2 4-4" />\n', "house": '  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />\n  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />\n', "heart": '  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />\n', "shopping-cart": '  <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />\n  <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />\n  <circle cx="18" cy="20" r="2" />\n  <circle cx="8" cy="20" r="2" />\n', "utensils": '  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />\n  <path d="M7 2v20" />\n  <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />\n', "shopping-bag": '  <path d="M16 10a4 4 0 0 1-8 0" />\n  <path d="M3.103 6.034h17.794" />\n  <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />\n', "car": '  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />\n  <circle cx="7" cy="17" r="2" />\n  <path d="M9 17h6" />\n  <circle cx="17" cy="17" r="2" />\n', "dumbbell": '  <path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" />\n  <path d="m2.5 21.5 1.4-1.4" />\n  <path d="m20.1 3.9 1.4-1.4" />\n  <path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z" />\n  <path d="m9.6 14.4 4.8-4.8" />\n', "ticket": '  <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />\n  <path d="M13 5v2" />\n  <path d="M13 17v2" />\n  <path d="M13 11v2" />\n', "smartphone": '  <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />\n  <path d="M12 18h.01" />\n', "tv": '  <path d="m17 2-5 5-5-5" />\n  <rect width="20" height="15" x="2" y="7" rx="2" />\n', "zap": '  <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />\n', "droplet": '  <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7" />\n', "wifi": '  <path d="M12 20h.01" />\n  <path d="M2 8.82a15 15 0 0 1 20 0" />\n  <path d="M5 12.859a10 10 0 0 1 14 0" />\n  <path d="M8.5 16.429a5 5 0 0 1 7 0" />\n', "briefcase-business": '  <path d="M12 12h.01" />\n  <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />\n  <path d="M22 13a18.15 18.15 0 0 1-20 0" />\n  <rect width="20" height="14" x="2" y="6" rx="2" />\n', "gift": '  <path d="M12 7v14" />\n  <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />\n  <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />\n  <rect x="3" y="7" width="18" height="4" rx="1" />\n', "circle-dollar-sign": '  <circle cx="12" cy="12" r="10" />\n  <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />\n  <path d="M12 18V6" />\n', "receipt-text": '  <path d="M13 16H8" />\n  <path d="M14 8H8" />\n  <path d="M16 12H8" />\n  <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />\n', "paw-print": '  <circle cx="11" cy="4" r="2" />\n  <circle cx="18" cy="8" r="2" />\n  <circle cx="20" cy="16" r="2" />\n  <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z" />\n', "ellipsis": '  <circle cx="12" cy="12" r="1" />\n  <circle cx="19" cy="12" r="1" />\n  <circle cx="5" cy="12" r="1" />\n', "pencil": '  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />\n  <path d="m15 5 4 4" />\n', "trash-2": '  <path d="M10 11v6" />\n  <path d="M14 11v6" />\n  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />\n  <path d="M3 6h18" />\n  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />\n', "x": '  <path d="M18 6 6 18" />\n  <path d="m6 6 12 12" />\n', "check": '  <path d="M20 6 9 17l-5-5" />\n', "info": '  <circle cx="12" cy="12" r="10" />\n  <path d="M12 16v-4" />\n  <path d="M12 8h.01" />\n', "circle-check": '  <circle cx="12" cy="12" r="10" />\n  <path d="m16 9-5.5 5.5L8 12" />\n', "circle-alert": '  <circle cx="12" cy="12" r="10" />\n  <line x1="12" x2="12" y1="8" y2="12" />\n  <line x1="12" x2="12.01" y1="16" y2="16" />\n', "download": '  <path d="M12 15V3" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n  <path d="m7 10 5 5 5-5" />\n', "search": '  <path d="m21 21-4.34-4.34" />\n  <circle cx="11" cy="11" r="8" />\n', "file-text": '  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />\n  <path d="M14 2v5a1 1 0 0 0 1 1h5" />\n  <path d="M10 9H8" />\n  <path d="M16 13H8" />\n  <path d="M16 17H8" />\n', "files": '  <path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />\n  <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />\n  <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />\n', "folder-open": '  <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />\n', "refresh-cw": '  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />\n  <path d="M21 3v5h-5" />\n  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />\n  <path d="M8 16H3v5" />\n', "copy": '  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />\n  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />\n', "coins": '  <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" />\n  <path d="M15 6h1v4" />\n  <path d="m6.134 14.768.866-.5 2 3.464" />\n  <circle cx="16" cy="8" r="6" />\n', "sliders-horizontal": '  <path d="M10 5H3" />\n  <path d="M12 19H3" />\n  <path d="M14 3v4" />\n  <path d="M16 17v4" />\n  <path d="M21 12h-9" />\n  <path d="M21 19h-5" />\n  <path d="M21 5h-7" />\n  <path d="M8 10v4" />\n  <path d="M8 12H3" />\n', "train-front": '  <path d="M8 3.1V7a4 4 0 0 0 8 0V3.1" />\n  <path d="m9 15-1-1" />\n  <path d="m15 15 1-1" />\n  <path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" />\n  <path d="m8 19-2 3" />\n  <path d="m16 19 2 3" />\n', "graduation-cap": '  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />\n  <path d="M22 10v6" />\n  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />\n', "building-2": '  <path d="M10 12h4" />\n  <path d="M10 8h4" />\n  <path d="M14 21v-3a2 2 0 0 0-4 0v3" />\n  <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />\n  <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />\n', "sprout": '  <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />\n  <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />\n  <path d="M5 21h14" />\n', "coffee": '  <path d="M10 2v2" />\n  <path d="M14 2v2" />\n  <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />\n  <path d="M6 2v2" />\n', "music": '  <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />\n  <circle cx="18" cy="16" r="3" />\n  <circle cx="6" cy="19" r="3" />\n', "shirt": '  <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />\n', "fuel": '  <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />\n  <path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" />\n  <path d="M2 21h13" />\n  <path d="M3 9h11" />\n', "clapperboard": '  <path d="m12.296 3.464 3.02 3.956" />\n  <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />\n  <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />\n  <path d="m6.18 5.276 3.1 3.899" />\n', "repeat-2": '  <path d="m2 9 3-3 3 3" />\n  <path d="M13 18H7a2 2 0 0 1-2-2V6" />\n  <path d="m22 15-3 3-3-3" />\n  <path d="M11 6h6a2 2 0 0 1 2 2v10" />\n', "list-filter": '  <path d="M2 5h20" />\n  <path d="M6 12h12" />\n  <path d="M9 19h6" />\n', "save": '  <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />\n  <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />\n  <path d="M7 3v4a1 1 0 0 0 1 1h7" />\n', "rotate-ccw": '  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />\n  <path d="M3 3v5h5" />\n', "database": '  <ellipse cx="12" cy="5" rx="9" ry="3" />\n  <path d="M3 5v14a9 3 0 0 0 18 0V5" />\n  <path d="M3 12a9 3 0 0 0 18 0" />\n', "circle-plus": '  <circle cx="12" cy="12" r="10" />\n  <path d="M8 12h8" />\n  <path d="M12 8v8" />\n', "minus": '  <path d="M5 12h14" />\n', "hand-coins": '  <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />\n  <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />\n  <path d="m2 16 6 6" />\n  <circle cx="16" cy="9" r="2.9" />\n  <circle cx="6" cy="5" r="3" />\n', "layers": '  <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />\n  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />\n  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />\n', "moon": '  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />\n', "sun": '  <circle cx="12" cy="12" r="4" />\n  <path d="M12 2v2" />\n  <path d="M12 20v2" />\n  <path d="m4.93 4.93 1.41 1.41" />\n  <path d="m17.66 17.66 1.41 1.41" />\n  <path d="M2 12h2" />\n  <path d="M20 12h2" />\n  <path d="m6.34 17.66-1.41 1.41" />\n  <path d="m19.07 4.93-1.41 1.41" />\n', "chart-column": '  <path d="M3 3v16a2 2 0 0 0 2 2h16" />\n  <path d="M18 17V9" />\n  <path d="M13 17V5" />\n  <path d="M8 17v-3" />\n', "chart-spline": '  <path d="M3 3v16a2 2 0 0 0 2 2h16" />\n  <path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7" />\n', "tag": '  <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />\n  <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />\n', "file-up": '  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />\n  <path d="M14 2v5a1 1 0 0 0 1 1h5" />\n  <path d="M12 12v6" />\n  <path d="m15 15-3-3-3 3" />\n', "user-round": '  <circle cx="12" cy="8" r="5" />\n  <path d="M20 21a8 8 0 0 0-16 0" />\n', "users-round": '  <path d="M18 21a8 8 0 0 0-16 0" />\n  <circle cx="10" cy="8" r="5" />\n  <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />\n', "badge-check": '  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />\n  <path d="m16 9-5.5 5.5L8 12" />\n', "undo-2": '  <path d="M9 14 4 9l5-5" />\n  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />\n', "circle-help": '  <circle cx="12" cy="12" r="10" />\n  <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />\n  <path d="M12 17h.01" />\n', "lock-keyhole": '  <circle cx="12" cy="16" r="1" />\n  <rect x="3" y="10" width="18" height="12" rx="2" />\n  <path d="M7 10V7a5 5 0 0 1 10 0v3" />\n', "menu": '  <path d="M4 5h16" />\n  <path d="M4 12h16" />\n  <path d="M4 19h16" />\n', "wallet-minimal": '  <path d="M17 14h.01" />\n  <path d="M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14" />\n', "scale": '  <path d="M12 3v18" />\n  <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" />\n  <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />\n  <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" />\n  <path d="M7 21h10" />\n', "calendar-range": '  <rect x="3" y="3" width="18" height="18" rx="2" />\n  <path d="M16 2v3" />\n  <path d="M3 9h18" />\n  <path d="M8 2v3" />\n  <path d="M17 13h-6" />\n  <path d="M13 17H7" />\n  <path d="M7 13h.01" />\n  <path d="M17 17h.01" />\n', "arrow-down-to-line": '  <path d="M12 17V3" />\n  <path d="m6 11 6 6 6-6" />\n  <path d="M19 21H5" />\n', "arrow-up-from-line": '  <path d="m18 9-6-6-6 6" />\n  <path d="M12 3v14" />\n  <path d="M5 21h14" />\n', "power": '  <path d="M12 2v10" />\n  <path d="M18.4 6.6a9 9 0 1 1-12.77.04" />\n', "volume-x": '  <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" />\n  <path d="m16.5 14.5 5-5" />\n  <path d="m16.5 9.5 5 5" />\n', "chevron-up": '  <path d="m18 15-6-6-6 6" />\n', "corner-up-left": '  <path d="M20 20v-7a4 4 0 0 0-4-4H4" />\n  <path d="M9 14 4 9l5-5" />\n', "play": '  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />\n', "pause": '  <rect x="14" y="3" width="5" height="18" rx="1" />\n  <rect x="5" y="3" width="5" height="18" rx="1" />\n', "rewind": '  <path d="M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z" />\n  <path d="M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z" />\n', "fast-forward": '  <path d="M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z" />\n  <path d="M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z" />\n', "grid-2x2": '  <path d="M12 3v18" />\n  <path d="M3 12h18" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />\n', "hdmi-port": '  <path d="M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h.5a2 2 0 0 1 1.6.8l.3.4A2 2 0 0 0 7 16h10a2 2 0 0 0 1.6-.8l.3-.4a2 2 0 0 1 1.6-.8h.5a1 1 0 0 0 1-1z" />\n  <path d="M8 12h8" />\n', "mouse-pointer-2": '  <path d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />\n', "touchpad": '  <rect width="20" height="16" x="2" y="4" rx="2" />\n  <path d="M2 14h20" />\n  <path d="M12 20v-6" />\n', "log-out": '  <path d="m16 17 5-5-5-5" />\n  <path d="M21 12H9" />\n  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />\n', "face-id": '<g stroke-width="1.75">\n    <path d="M3 8V6a3 3 0 0 1 3-3h2m8 0h2a3 3 0 0 1 3 3v2m0 8v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2"/>\n    <path d="M8 8.5v2m8-2v2m-3.8-2v4q0 1-1 1h-.4M8.5 16q3.5 2.8 7 0"/>\n  </g>' };
  var $ = (s) => document.querySelector(s);
  var esc = (x) => String(x ?? "").replace(
    /[&<>"']/g,
    (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]
  );
  var pad = (n) => String(n).padStart(2, "0");
  var id = () => crypto.randomUUID?.() ?? "10000000-1000-4000-8000-100000000000".replace(
    /[018]/g,
    (c) => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
  );
  var today = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jerusalem" }).format(
    /* @__PURE__ */ new Date()
  );
  var now = today().slice(0, 7);
  var demoMonth = "2026-12";
  var months = "\u05D9\u05E0\u05D5\u05D0\u05E8 \u05E4\u05D1\u05E8\u05D5\u05D0\u05E8 \u05DE\u05E8\u05E5 \u05D0\u05E4\u05E8\u05D9\u05DC \u05DE\u05D0\u05D9 \u05D9\u05D5\u05E0\u05D9 \u05D9\u05D5\u05DC\u05D9 \u05D0\u05D5\u05D2\u05D5\u05E1\u05D8 \u05E1\u05E4\u05D8\u05DE\u05D1\u05E8 \u05D0\u05D5\u05E7\u05D8\u05D5\u05D1\u05E8 \u05E0\u05D5\u05D1\u05DE\u05D1\u05E8 \u05D3\u05E6\u05DE\u05D1\u05E8".split(
    " "
  );
  var shift = (m, n) => {
    let [y, k] = m.split("-").map(Number);
    return new Date(Date.UTC(y, k + n - 1, 1)).toISOString().slice(0, 7);
  };
  var label = (m) => months[+m.slice(5) - 1] + " " + m.slice(0, 4);
  var day = (m) => m === now ? today() : m + "-01";
  var short = (d) => d.slice(8) + "." + d.slice(5, 7) + "." + d.slice(2, 4);
  var sum = (a, f = (x) => x.amount) => a.reduce((n, x) => n + f(x), 0);
  var money = (n) => (n < 0 ? "\u2212\u20AA" : "\u20AA") + (Math.abs(n) / 100).toLocaleString("en-US", {
    minimumFractionDigits: n % 100 ? 2 : 0,
    maximumFractionDigits: 2
  });
  var cents = (s) => Math.round((Number(String(s).replace(/,/g, "")) + Number.EPSILON) * 100);
  var people = ["\u05DE\u05E9\u05D5\u05EA\u05E3", "\u05E2\u05D9\u05D3\u05DF", "\u05D2\u05DC"];
  var methods = [
    "\u05DB\u05E8\u05D8\u05D9\u05E1 \u05D0\u05E9\u05E8\u05D0\u05D9",
    "\u05D4\u05E2\u05D1\u05E8\u05D4 \u05D1\u05E0\u05E7\u05D0\u05D9\u05EA",
    "\u05D4\u05D5\u05E8\u05D0\u05EA \u05E7\u05D1\u05E2",
    "\u05DE\u05D6\u05D5\u05DE\u05DF",
    "\u05D1\u05D9\u05D8 / \u05E4\u05D9\u05D9\u05D1\u05D5\u05E7\u05E1",
    "\u05D0\u05D7\u05E8"
  ];
  var types = {
    income: "\u05D4\u05DB\u05E0\u05E1\u05D4",
    fixed: "\u05D4\u05D5\u05E6\u05D0\u05D4 \u05E7\u05D1\u05D5\u05E2\u05D4",
    variable: "\u05D4\u05D5\u05E6\u05D0\u05D4 \u05DE\u05E9\u05EA\u05E0\u05D4",
    debt: "\u05D4\u05D7\u05D6\u05E8 \u05D7\u05D5\u05D1",
    save: "\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF"
  };
  var groups = {
    income: "\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA",
    fixed: "\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA",
    variable: "\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05DE\u05E9\u05EA\u05E0\u05D5\u05EA",
    debt: "\u05D4\u05D7\u05D6\u05E8\u05D9 \u05D7\u05D5\u05D1\u05D5\u05EA",
    save: "\u05D4\u05E4\u05E7\u05D3\u05D5\u05EA \u05DC\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF"
  };
  var palette = [
    "#16b4a0",
    "#7689e8",
    "#f5ae60",
    "#cf92e6",
    "#60b7e6",
    "#f08492",
    "#91a5b7"
  ];
  var base = [
    ["i", "\u05DE\u05E9\u05DB\u05D5\u05E8\u05EA \u05E2\u05D9\u05D3\u05DF", "income", "briefcase-business", 9e3, 1, 1],
    ["g", "\u05DE\u05E9\u05DB\u05D5\u05E8\u05EA \u05D2\u05DC", "income", "briefcase-business", 10800, 2, 1],
    ["otherin", "\u05D4\u05DB\u05E0\u05E1\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA", "income", "coins", 0],
    ["rent", "\u05E9\u05DB\u05D9\u05E8\u05D5\u05EA / \u05DE\u05E9\u05DB\u05E0\u05EA\u05D0", "fixed", "house", 5400, 0, 1, "home"],
    ["tax", "\u05D0\u05E8\u05E0\u05D5\u05E0\u05D4", "fixed", "building-2", 700, 0, 2, "home"],
    ["power", "\u05D7\u05E9\u05DE\u05DC", "fixed", "zap", 300, 0, 2, "home"],
    ["water", "\u05DE\u05D9\u05DD", "fixed", "droplet", 150, 0, 2, "home"],
    ["net", "\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8", "fixed", "wifi", 100, 0, 2, "bills"],
    ["phone", "\u05E1\u05DC\u05D5\u05DC\u05E8", "fixed", "smartphone", 120, 0, 2, "bills"],
    ["media", "\u05DE\u05E0\u05D5\u05D9\u05D9\u05DD", "fixed", "tv", 100, 0, 0, "bills"],
    ["market", "\u05E1\u05D5\u05E4\u05E8", "variable", "shopping-cart", 2200, 0, 0, "food"],
    ["food", "\u05DE\u05E1\u05E2\u05D3\u05D5\u05EA \u05D5\u05D0\u05D5\u05DB\u05DC \u05D1\u05D7\u05D5\u05E5", "variable", "utensils", 1300, 0, 0, "food"],
    ["shop", "\u05E7\u05E0\u05D9\u05D5\u05EA \u05D5\u05D1\u05D9\u05D2\u05D5\u05D3", "variable", "shopping-bag", 600, 0, 0, "shop"],
    ["gym", "\u05D7\u05D3\u05E8 \u05DB\u05D5\u05E9\u05E8", "variable", "dumbbell", 400, 0, 0, "fun"],
    ["gas", "\u05D3\u05DC\u05E7 \u05D5\u05EA\u05D7\u05D1\u05D5\u05E8\u05D4", "variable", "car", 900, 0, 0, "travel"],
    ["fun", "\u05D1\u05D9\u05DC\u05D5\u05D9\u05D9\u05DD", "variable", "ticket", 500, 0, 0, "fun"],
    ["pets", "\u05D7\u05D9\u05D5\u05EA \u05DE\u05D7\u05DE\u05D3", "variable", "paw-print", 0],
    ["health", "\u05D1\u05E8\u05D9\u05D0\u05D5\u05EA", "variable", "heart", 0],
    ["other", "\u05D0\u05D7\u05E8", "variable", "ellipsis", 0],
    ["car", "\u05EA\u05E9\u05DC\u05D5\u05DD \u05E2\u05DC \u05D4\u05E8\u05DB\u05D1", "debt", "car", 1500, 0, 2, "debt"],
    ["loan", "\u05D4\u05D7\u05D6\u05E8 \u05D4\u05DC\u05D5\u05D5\u05D0\u05D4", "debt", "landmark", 280, 0, 2, "debt"],
    ["credit", "\u05EA\u05E9\u05DC\u05D5\u05DE\u05D9 \u05D0\u05E9\u05E8\u05D0\u05D9", "debt", "credit-card", 550, 0, 0, "debt"],
    ["house", "\u05D3\u05D9\u05E8\u05D4 \u05DE\u05E9\u05DC\u05E0\u05D5", "save", "house", 2500, 0, 1, null, 25e4, 78500],
    ["sos", "\u05E7\u05E8\u05DF \u05D7\u05D9\u05E8\u05D5\u05DD", "save", "shield-check", 1e3, 0, 1, null, 4e4, 13e3],
    ["trip", "\u05D7\u05D5\u05E4\u05E9\u05D4 \u05DE\u05E9\u05E4\u05D7\u05EA\u05D9\u05EA", "save", "plane", 800, 0, 1, null, 18e3, 4e3],
    ["gift", "\u05DE\u05EA\u05E0\u05D5\u05EA \u05DC\u05DE\u05E9\u05E4\u05D7\u05D4", "save", "gift", 400, 0, 1, null, 5e3, 300]
  ];
  var segments = {
    home: "\u05D3\u05D9\u05D5\u05E8 \u05D5\u05D7\u05E9\u05D1\u05D5\u05E0\u05D5\u05EA",
    food: "\u05DE\u05D6\u05D5\u05DF \u05D5\u05DE\u05E1\u05E2\u05D3\u05D5\u05EA",
    travel: "\u05EA\u05D7\u05D1\u05D5\u05E8\u05D4",
    shop: "\u05E7\u05E0\u05D9\u05D5\u05EA \u05D5\u05D1\u05D9\u05D2\u05D5\u05D3",
    bills: "\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05D5\u05DE\u05E0\u05D5\u05D9\u05D9\u05DD",
    fun: "\u05E4\u05E0\u05D0\u05D9 \u05D5\u05E1\u05E4\u05D5\u05E8\u05D8",
    debt: "\u05D4\u05D7\u05D6\u05E8\u05D9 \u05D7\u05D5\u05D1\u05D5\u05EA",
    other: "\u05D0\u05D7\u05E8"
  };
  var expense = (c) => ["fixed", "variable", "debt"].includes(c.type);
  function fresh(demo = false) {
    let cats = base.map(
      ([
        key,
        name,
        type,
        icon2,
        p,
        person2 = 0,
        method = 0,
        segment = "other",
        goal = 0,
        opening = 0
      ]) => ({
        key,
        name,
        type,
        icon: icon2,
        person: person2,
        method,
        segment,
        goal: goal * 100,
        opening: demo ? opening * 100 : 0
      })
    );
    let a = { cats, plans: {}, rows: [], rules: {} };
    if (!demo) return a;
    let first = shift(demoMonth, -11);
    a.plans[first] = Object.fromEntries(base.map((b) => [b[0], b[4] * 100]));
    for (let j = -11; j <= 0; j++) {
      let add = function(key, name, value, d, person2, method) {
        let c = cats.find((c2) => c2.key === key);
        a.rows.push({
          id: id(),
          date: m + "-" + pad(d),
          cat: key,
          name: name || c.name,
          amount: cents(value),
          person: person2 ?? c.person,
          method: method ?? c.method
        });
      };
      let m = shift(demoMonth, j);
      if (j === 0) {
        add("i", "", 9e3, 1);
        add("g", "", 10800, 1);
        add("rent", "", 5400, 2);
        add("tax", "", 700, 2);
        add("power", "", 318, 3);
        add("water", "", 122, 3);
        add("net", "", 100, 3);
        add("phone", "", 120, 4);
        add("house", "", 2500, 4);
        add("sos", "", 1e3, 4);
        add("trip", "", 600, 4);
        add("market", "\u05E8\u05DE\u05D9 \u05DC\u05D5\u05D9", 672, 5);
        add("gas", "\u05D3\u05DC\u05E7", 265, 6, 1);
        add("gym", "\u05D7\u05D3\u05E8 \u05DB\u05D5\u05E9\u05E8", 400, 7);
        add("car", "", 1500, 8);
        add("food", "\u05E7\u05E4\u05D4 \u05E0\u05D7\u05EA", 84, 9, 1);
        add("fun", "\u05E1\u05D9\u05E0\u05DE\u05D4 \u05E1\u05D9\u05D8\u05D9", 108, 10);
        add("shop", "ZARA", 349, 11, 2);
        add("gas", "\u05E4\u05D6", 246, 12, 1);
        add("media", "Netflix", 54.9, 13);
        add("market", "\u05E9\u05D5\u05E4\u05E8\u05E1\u05DC", 426.5, 14, 2);
        add("food", "Wolt", 128, 15, 1);
      } else
        for (let [k, n, t, , v] of base) {
          if (!v) continue;
          let f = j === -1 || t === "debt" || k === "rent" ? 1 : t === "income" ? 1 + 0.05 * Math.cos(j) : t === "save" ? 0.83 + 0.19 * Math.sin(j * 2) : 0.96 + 0.21 * Math.cos(j * 1.5 + k.length);
          add(
            k,
            n,
            Math.round(v * f),
            t === "income" ? 1 : t === "save" ? 25 : 3 + k.length
          );
        }
    }
    return a;
  }
  var state;
  var remote = false;
  var throughDay = 31;
  var temporary = false;
  var month = now;
  var tab = "home";
  var filter = "all";
  var person = "all";
  var catFilter = "";
  var query = "";
  var period = 6;
  var scope = "month";
  var hidden = false;
  var defaultMonth = () => state.mode === "demo" ? demoMonth : now;
  var data = () => state[state.mode];
  var cat = (k) => data().cats.find((c) => c.key === k);
  var salaryKeys = ["i", "g"];
  var isSalary = (k) => salaryKeys.includes(k);
  function salaryBook() {
    const d = data(), book = { i: {}, g: {} };
    for (const r of d.rows)
      if (isSalary(r.cat)) {
        const m = r.date.slice(0, 7), rates = book[r.cat];
        rates[m] = (rates[m] ?? 0) + r.amount;
      }
    book.lastRecorded = Object.fromEntries(
      salaryKeys.map((k) => [k, Object.keys(book[k]).sort().at(-1)])
    );
    for (const [m, changes] of Object.entries(d.salaries ?? {}))
      for (const k of salaryKeys)
        if (Object.hasOwn(changes, k)) book[k][m] = changes[k];
    return book;
  }
  function salaryAt(m = month, book = salaryBook()) {
    const values = {};
    for (const k of salaryKeys) {
      const dates = Object.keys(book[k]).sort(), from = dates.filter((date) => date <= m).at(-1);
      const explicit = Object.hasOwn(data().salaries?.[from] ?? {}, k);
      values[k] = from && (from === m || explicit || from === book.lastRecorded[k]) ? book[k][from] : 0;
    }
    return values;
  }
  function setSalary(k, amount, m = month) {
    const d = data();
    d.salaries ??= {};
    d.salaries[m] = { ...d.salaries[m], [k]: amount };
  }
  var billingDay = () => data().billingDay ?? 10;
  var validDay = (n) => Number.isInteger(n) && n >= 1 && n <= 31;
  var cycleStart = (m, n) => m + "-" + pad(
    Math.min(
      n,
      new Date(Date.parse(shift(m, 1) + "-01") - 864e5).getUTCDate()
    )
  );
  function cycleRange(m, n) {
    const end = new Date(Date.parse(cycleStart(shift(m, 1), n)) - 864e5);
    return short(cycleStart(m, n)) + " \u2013 " + short(end.toISOString().slice(0, 10));
  }
  function budgetMonth(r) {
    const m = r.date.slice(0, 7);
    if (!r.maxDay || !expense(cat(r.cat))) return m;
    if (r.installment) return shift(r.billed.slice(0, 7), -1);
    const first = r.maxDay <= 28 ? r.maxDay : +cycleStart(m, r.maxDay).slice(-2);
    return +r.date.slice(-2) < first ? shift(m, -1) : m;
  }
  var throughDate = (r, m, cutoff) => cutoff === 31 || (r.installment ? r.billed : r.date) <= m + "-" + pad(cutoff);
  function rows(m = month) {
    const d = data(), book = salaryBook();
    const list = d.rows.filter(
      (r) => (!m || budgetMonth(r) === m) && !(isSalary(r.cat) && Object.hasOwn(d.salaries?.[r.date.slice(0, 7)] ?? {}, r.cat))
    );
    const dates = new Set(m ? [m] : Object.keys(d.salaries ?? {}));
    if (!m) {
      const end = month > defaultMonth() ? month : defaultMonth();
      const first = [...Object.keys(book.i), ...Object.keys(book.g)].sort()[0];
      if (first)
        for (let d2 = first < "1900-01" ? "1900-01" : first; d2 <= end && d2 <= "2200-12"; d2 = shift(d2, 1))
          dates.add(d2);
    }
    for (const date of dates) {
      const rates = salaryAt(date, book);
      for (const k of salaryKeys) {
        if (!rates[k] || Object.hasOwn(book[k], date) && !Object.hasOwn(d.salaries?.[date] ?? {}, k))
          continue;
        list.push({
          id: "salary-" + k + "-" + date,
          date: date + "-01",
          cat: k,
          person: k === "i" ? 1 : 2,
          method: 1,
          name: cat(k).name,
          amount: rates[k],
          recurring: true
        });
      }
    }
    return list.reverse().sort((a, b) => b.date.localeCompare(a.date));
  }
  var isAuto = (m = month) => !data().manual?.[m];
  var plan = (m = month) => {
    const d = data();
    if (!isAuto(m)) return { ...d.plans[m], ...salaryAt(m) };
    const out = {};
    for (const k of Object.keys(d.plans).sort())
      if (k <= m && (k === m || isAuto(k))) Object.assign(out, d.plans[k]);
    return { ...out, ...salaryAt(m) };
  };
  var setPlan = (k, c, m = month) => {
    const d = data();
    d.plans[m] = { ...isAuto(m) ? d.plans[m] : plan(m), [k]: c };
  };
  var fmtAmount = (raw) => {
    const neg = /^\s*-/.test(raw) ? "-" : "";
    let [i, ...f] = String(raw).replace(/[^\d.]/g, "").split(".");
    i = i.replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return neg + (f.length ? i + "." + f.join("").slice(0, 2) : i);
  };
  var amountText = (c) => c ? fmtAmount(String(c / 100)) : "";
  var actual = (k, m = month) => sum(rows(m).filter((r) => r.cat === k));
  function totals(m = month, forecast = false, draft) {
    let a = { inc: 0, out: 0, sav: 0 };
    const add = (c, v) => a[c.type === "income" ? "inc" : expense(c) ? "out" : "sav"] += v;
    if (forecast) {
      const p = draft ?? plan(m);
      data().cats.forEach((c) => add(c, p[c.key] || 0));
    } else rows(m).forEach((r) => add(cat(r.cat), r.amount));
    return {
      ...a,
      net: a.inc - a.out - a.sav,
      rate: a.inc ? Math.round(100 * a.sav / a.inc) : 0
    };
  }
  function valid(x) {
    const safe = (s) => typeof s === "string" && s.length < 512, key = (k) => safe(k) && /^[a-z0-9-]+$/.test(k) && !Object.hasOwn(Object.prototype, k), amt = (v) => Number.isSafeInteger(v) && Math.abs(v) < 1e14, ym = (m) => /^\d{4}-(0[1-9]|1[0-2])$/.test(m), who = (a) => [0, 1, 2].includes(a.person) && Number.isInteger(a.method) && !!methods[a.method];
    try {
      let keys = new Set(x.cats.map((c) => c.key));
      return (x.billingDay === void 0 || validDay(x.billingDay)) && (x.rentTransfer === void 0 || amt(x.rentTransfer.amount) && x.rentTransfer.amount > 0 && Number.isInteger(x.rentTransfer.day) && x.rentTransfer.day >= 1 && x.rentTransfer.day <= 31) && keys.size === x.cats.length && base.every((b) => keys.has(b[0])) && x.cats.every(
        (c) => key(c.key) && safe(c.name) && Object.hasOwn(types, c.type) && Object.hasOwn(icons, c.icon) && amt(c.goal) && amt(c.opening) && who(c) && (!c.segment || Object.hasOwn(segments, c.segment))
      ) && new Set(x.rows.map((r) => r.id)).size === x.rows.length && x.rows.every(
        (r) => keys.has(r.cat) && key(r.id) && safe(r.name) && (r.sourceKey === void 0 || safe(r.sourceKey)) && (r.maxDay === void 0 || validDay(r.maxDay)) && (r.batchKey === void 0 || safe(r.batchKey) && !!r.maxDay && !!r.billed) && (r.billed === void 0 || typeof r.billed === "string" && ym(r.billed.slice(0, 7)) && new Date(r.billed).toISOString().slice(0, 10) === r.billed) && (r.installment === void 0 || r.installment === true && !!r.billed && !!r.maxDay) && amt(r.amount) && who(r) && ym(r.date.slice(0, 7)) && new Date(r.date).toISOString().slice(0, 10) === r.date
      ) && (x.salaries === void 0 || x.salaries && typeof x.salaries === "object" && !Array.isArray(x.salaries) && Object.entries(x.salaries).every(
        ([m, rates]) => ym(m) && m >= "1900-01" && m <= "2200-12" && rates && typeof rates === "object" && !Array.isArray(rates) && Object.entries(rates).every(
          ([k, v]) => isSalary(k) && amt(v) && v >= 0 && v <= 99999999900
        )
      )) && Object.entries(x.plans).every(
        ([m, p]) => ym(m) && Object.entries(p).every(([k, v]) => keys.has(k) && amt(v))
      ) && Object.values(x.rules).every((k) => keys.has(k));
    } catch {
      return false;
    }
  }
  var spin = `<svg class="spin" width="20" height="20" viewBox="0 0 20 20" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">
  <path d="M6 6h3v1h2V6h3v2h1v3h-1v1h-1v1h-2v2H9v-2H7v-1H6v-1H5V8h1z"/>
  <path fill="#fff" opacity=".7" d="M7 8h2v1H8v1H7z"/>
  ${[
    [9, 0],
    [15, 2],
    [18, 9],
    [15, 16],
    [9, 18],
    [3, 16],
    [0, 9],
    [3, 2]
  ].map(
    ([x, y], i) => `<rect x="${x}" y="${y}" width="2" height="2" style="--phase:${(i - 8) * 125}ms"/>`
  ).join("")}</svg>`;
  var ghost = (width, height = 12) => `<i aria-hidden="true" class="skeleton" style="width:${width};height:${height}px"></i>`;
  function skeletonRows(count, cards = false) {
    return Array.from(
      { length: count },
      (_, i) => `<div aria-hidden="true" class="skeleton-row${cards ? " card coupon-card" : ""}">
      <div>${ghost("38px", 38)}<div>${ghost(i % 2 ? "52%" : "70%", 14)}${ghost(i % 2 ? "76%" : "44%")}</div>${ghost("17%", 16)}</div>
      ${cards ? ghost(i % 2 ? "48%" : "61%") : ""}
    </div>`
    ).join("");
  }
  function loadingBlock(label2, count = 2) {
    return `<div class="loading-block" role="status"><div class="load-caption">${spin}${label2}</div>${skeletonRows(count)}</div>`;
  }
  async function boundedRead(read) {
    let timer;
    try {
      return await Promise.race([
        read,
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(Error("timeout")), 12e3);
        })
      ]);
    } finally {
      clearTimeout(timer);
    }
  }
  var supportsSwitch = "switch" in document.createElement("input");
  if (supportsSwitch) document.documentElement.classList.add("system-switches");
  var directSwitchTap = supportsSwitch && navigator.maxTouchPoints > 0 && typeof navigator.vibrate !== "function" && Boolean(window.customElements);
  if (directSwitchTap) {
    customElements.define(
      "galidan-tap",
      class extends HTMLElement {
        constructor() {
          super();
          const input = document.createElement("input");
          input.type = "checkbox";
          input.setAttribute("switch", "");
          input.tabIndex = -1;
          input.setAttribute("aria-hidden", "true");
          input.style.cssText = "position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;appearance:auto;cursor:pointer";
          this.attachShadow({ mode: "open" }).append(input);
          let start = null, cancelled = false;
          const track = (e) => {
            const t = e.touches[0];
            if (e.type === "touchstart" && e.touches.length === 1) {
              start = t;
              cancelled = false;
            } else if (!start || e.touches.length !== 1 || e.type === "touchcancel" || t.identifier !== start.identifier || Math.hypot(t.clientX - start.clientX, t.clientY - start.clientY) >= 9) {
              cancelled = true;
            }
          };
          for (const type of ["touchstart", "touchmove", "touchcancel"])
            input.addEventListener(type, track, { passive: true });
          input.addEventListener("click", (e) => {
            if (cancelled || !this.closest("button:enabled") || !this.isConnected) {
              e.preventDefault();
              e.stopPropagation();
            }
          });
        }
      }
    );
  }
  function tapSurface(action, cls) {
    if (!directSwitchTap) return "";
    return action.startsWith("tvKey:") && action !== "tvKey:click" || action === "tvPad" || action === "tvOff" || /^(tab:|walletTab:)/.test(action) && ["", "active", "current"].includes(cls) || ["help", "close"].includes(action) && cls.startsWith("ib ") || ["financeHome", "walletHome", "next", "prev", "month"].includes(action) || /(^| )(quick|spaces-toggle|duo)( |$)/.test(cls) ? '<galidan-tap aria-hidden="true"></galidan-tap>' : "";
  }
  var lastHaptic = -Infinity;
  function haptic(event, duration = 8) {
    if (typeof navigator.vibrate !== "function" || !event.isTrusted || document.hidden || performance.now() - lastHaptic < 80)
      return;
    lastHaptic = performance.now();
    try {
      navigator.vibrate(duration);
    } catch {
    }
  }
  document.addEventListener(
    "click",
    (e) => {
      const button = e.target.closest("button,summary,input[type=checkbox]");
      if (!button || button.matches(":disabled,[aria-disabled=true],.active,.current") || !e.detail || e.pointerType === "mouse")
        return;
      haptic(e);
    },
    { capture: true, passive: true }
  );
  function nativeToggle(action, checked, name = "") {
    return `<input type="checkbox" class="native-toggle" switch role="switch" data-a="${action}"
    aria-checked="${checked}" ${name ? 'aria-label="' + esc(name) + '"' : ""} ${checked ? "checked" : ""}>`;
  }
  function sourceRows(items) {
    const counts = /* @__PURE__ */ new Map();
    for (const x of items) {
      if (!x.source) continue;
      const base2 = JSON.stringify([
        x.source,
        x.date,
        norm(x.sourceName || x.name),
        x.amount,
        x.discriminator
      ]);
      const occurrence = (counts.get(base2) || 0) + 1;
      counts.set(base2, occurrence);
      x.sourceKey = base2 + "#" + occurrence;
      if (occurrence > 1)
        x.detail = [x.detail, "\u05E2\u05E1\u05E7\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA \u05D1\u05D3\u05D5\u05D7 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05E1\u05DB\u05D5\u05DD"].filter(Boolean).join(" \xB7 ");
    }
    return items;
  }
  function bankHeader(cells) {
    const columns = [
      /^תאריך$/,
      /^תאריך ערך$/,
      /^סוג תנועה$/,
      /^(זכות\/חובה|חובה\/זכות)$/,
      /^יתרה/,
      /^אסמכת[אה]$/
    ];
    const headers = columns.map(
      (rx) => cells.find((c) => rx.test(norm(c.str).replace(/\s*\/\s*/g, "/")))
    );
    if (headers.some((c) => !c)) return null;
    const ends = headers.map((c) => c.transform[4] + c.width);
    if (ends.some((v, i) => i && ends[i - 1] <= v)) return null;
    return ends;
  }
  function bankItem(date, description, signed, ref, person2) {
    const debit = signed < 0;
    const name = description.replace(/\s*\([יפ]\)\s*$/, "").trim();
    const day2 = Number(date.slice(-2));
    const rent = data().rentTransfer;
    const isRent = debit && /^העברה לבנק אחר$/.test(name) && rent?.amount === -signed && rent.day === day2;
    const fee = /^עמלת? |^דמי (?:ניהול|חשבון)/.test(name);
    const refund = !debit && /^החזר עמל/.test(name);
    const card = /מקס איט|לאומי קארד|ישראכרט|כרטיסי? אשראי|כאל(?:\s|$)/.test(name);
    const review = !debit ? "\u05D6\u05D9\u05DB\u05D5\u05D9 \u05D1\u05E0\u05E7\u05D0\u05D9 \xB7 \u05D1\u05D3\u05E7\u05D5 \u05D0\u05DD \u05D6\u05D5 \u05D4\u05DB\u05E0\u05E1\u05D4, \u05DE\u05E9\u05DB\u05D5\u05E8\u05EA \u05E9\u05DB\u05D1\u05E8 \u05E0\u05E1\u05E4\u05E8\u05D4 \u05D0\u05D5 \u05D4\u05E2\u05D1\u05E8\u05D4" : /כספ|כספומט|משיכת מזומן/.test(name) ? "\u05DE\u05E9\u05D9\u05DB\u05EA \u05DE\u05D6\u05D5\u05DE\u05DF \xB7 \u05D1\u05D3\u05E7\u05D5 \u05E9\u05DC\u05D0 \u05E0\u05E8\u05E9\u05DE\u05D5 \u05D2\u05DD \u05D4\u05E7\u05E0\u05D9\u05D5\u05EA \u05D1\u05DE\u05D6\u05D5\u05DE\u05DF" : "\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05DE\u05D8\u05E8\u05EA \u05D4\u05EA\u05E9\u05DC\u05D5\u05DD \u05DC\u05E4\u05E0\u05D9 \u05E9\u05D9\u05D5\u05DA \u05DC\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA";
    return {
      date,
      person: person2,
      source: "bank",
      sourceName: name,
      discriminator: ref,
      name: isRent ? "\u05E9\u05DB\u05D9\u05E8\u05D5\u05EA" : name,
      method: isRent ? 2 : 1,
      amount: debit || refund ? -signed : signed,
      cat: isRent ? "rent" : refund ? "other" : !debit ? "otherin" : guess(name),
      detail: isRent ? "\u05D4\u05D5\u05E8\u05D0\u05EA \u05E7\u05D1\u05E2 \xB7 " + name : refund ? "\u05D4\u05D7\u05D6\u05E8 \u05E2\u05DE\u05DC\u05D4" : card ? "\u05D7\u05D9\u05D5\u05D1 \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D1\u05D1\u05E0\u05E7" : "\u05DE\u05D6\u05E8\u05D7\u05D9 \u05D8\u05E4\u05D7\u05D5\u05EA",
      skip: !(isRent || fee && debit || refund),
      flag: isRent || fee && debit || refund ? "" : card ? "\u05D7\u05D9\u05D5\u05D1 \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D1\u05D1\u05E0\u05E7 \xB7 \u05DC\u05D0 \u05E0\u05DB\u05DC\u05DC \u05D1\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA" : review,
      settlement: card && debit,
      signed
    };
  }
  function bankStatement(groups2, person2) {
    let header, miss = 0, previous = null, delta = 0, checks = 0, unbalanced = false;
    const items = [];
    for (const cells of groups2) {
      const next = bankHeader(cells);
      if (next) {
        header = next;
        continue;
      }
      if (!header) continue;
      const columns = header.map(() => []);
      for (const c of cells) {
        const right = c.transform[4] + c.width;
        const slot2 = header.findIndex(
          (end, i) => right <= end + 5 && (i === header.length - 1 || right > header[i + 1] + 5)
        );
        if (slot2 >= 0) columns[slot2].push(c);
      }
      const [day2, , description, value, balance, ref] = columns.map(
        (col) => col.sort((a, b) => b.transform[4] - a.transform[4]).map((c) => c.str).join(" ").trim()
      );
      if (!/^\d{1,2}[./-]\d{1,2}[./-]\d{2,4}$/.test(norm(day2))) {
        if (cells.some((c) => /^\d\d\/\d\d\/\d{4}$/.test(norm(c.str)))) miss++;
        continue;
      }
      const date = getDate(day2), signed = getAmount(value), after = getAmount(balance);
      if (!date || !description || !Number.isSafeInteger(signed) || !signed || !/\d\.\d{2}[-−–]?$/.test(norm(value)) || !columns[3].some(
        (c) => Math.abs(c.transform[4] + c.width - header[3]) < 5
      )) {
        miss++;
        continue;
      }
      const x = bankItem(date, description, signed, ref, person2);
      items.push(x);
      delta += signed;
      if (balance) {
        if (!Number.isSafeInteger(after)) {
          unbalanced = true;
          continue;
        }
        if (previous !== null) {
          checks++;
          if (previous + delta !== after) unbalanced = true;
        }
        previous = after;
        delta = 0;
      }
    }
    if (!header) return null;
    if (delta !== 0 && previous !== null) unbalanced = true;
    if (unbalanced || miss)
      for (const x of items) {
        x.skip = true;
        x.flag = "\u05DC\u05D0 \u05DB\u05DC \u05D4\u05D9\u05EA\u05E8\u05D5\u05EA \u05D5\u05D4\u05E9\u05D5\u05E8\u05D5\u05EA \u05D4\u05D5\u05EA\u05D0\u05DE\u05D5 \xB7 \u05D1\u05D3\u05E7\u05D5 \u05DE\u05D5\u05DC \u05D4\u05D3\u05D5\u05D7";
      }
    return {
      items: sourceRows(items),
      miss,
      checks,
      unbalanced,
      closing: previous,
      summary: unbalanced || miss ? "\u05E0\u05D3\u05E8\u05E9\u05EA \u05D1\u05D3\u05D9\u05E7\u05EA \u05D9\u05EA\u05E8\u05D5\u05EA \u05D5\u05E9\u05D5\u05E8\u05D5\u05EA \u05D7\u05E1\u05E8\u05D5\u05EA" : checks ? "\u05D9\u05EA\u05E8\u05D5\u05EA \u05D4\u05D1\u05E0\u05E7 \u05E0\u05D1\u05D3\u05E7\u05D5 \xB7 \u05D6\u05D9\u05DB\u05D5\u05D9\u05D9\u05DD \u05D5\u05D4\u05E2\u05D1\u05E8\u05D5\u05EA \u05DC\u05D0 \u05DE\u05D6\u05D5\u05D4\u05D5\u05EA \u05DE\u05DE\u05EA\u05D9\u05E0\u05D9\u05DD \u05DC\u05D1\u05D3\u05D9\u05E7\u05D4" : "\u05D6\u05D5\u05D4\u05D5 \u05E2\u05DE\u05D5\u05D3\u05D5\u05EA \u05D4\u05D1\u05E0\u05E7"
    };
  }
  function bankGrid(grid, person2) {
    const index = grid.findIndex(
      (r) => r.some((v) => /^אסמכת[אה]$/.test(norm(v))) && r.some((v) => /זכות|חובה/.test(norm(v))) && r.some((v) => /^סוג תנועה$/.test(norm(v)))
    );
    if (index < 0) return null;
    const groups2 = grid.slice(index).map(
      (r) => r.map((v, i) => ({
        str: String(v ?? ""),
        width: 0,
        transform: [0, 0, 0, 0, -100 * i]
      }))
    );
    return bankStatement(groups2, person2) || { items: [], miss: 1, unbalanced: true };
  }
  function cardCategory(name, category2) {
    const saved2 = data().rules[norm(name)];
    if (saved2 && cat(saved2) && expense(cat(saved2))) return saved2;
    const hints = [
      [/פרופיט|חדר כושר/, "gym"],
      [/פט אנד|חיות/, "pets"],
      [/סיטי מרקט|סופר יודה|סופרמרקט/, "market"],
      [/דליקטסן|בראסרי|מקדונלד|פלאפל/, "food"],
      [/apple\.com\/bill/i, "media"],
      [/ביטוח.*רכב|רכב חובה/, "gas"]
    ];
    const direct = hints.find(([rx]) => rx.test(name))?.[1] || guess(name);
    if (direct !== "other") return direct;
    return [
      ["\u05DE\u05E1\u05E2\u05D3\u05D5\u05EA", "food"],
      ["\u05DE\u05D6\u05D5\u05DF", "market"],
      ["\u05EA\u05D7\u05D1\u05D5\u05E8\u05D4", "gas"],
      ["\u05D3\u05DC\u05E7", "gas"],
      ["\u05E4\u05E0\u05D0\u05D9", "fun"],
      ["\u05D0\u05D5\u05E4\u05E0\u05D4", "shop"],
      ["\u05D8\u05D9\u05E4\u05D5\u05D7", "shop"],
      ["\u05E8\u05E4\u05D5\u05D0\u05D4", "health"],
      ["\u05E2\u05D9\u05E6\u05D5\u05D1 \u05D4\u05D1\u05D9\u05EA", "shop"]
    ].find(([word]) => category2.includes(word))?.[1] || "other";
  }
  function maxSheet(grid, person2) {
    const index = grid.findIndex(
      (r) => r.map(norm).includes("\u05E1\u05DB\u05D5\u05DD \u05D7\u05D9\u05D5\u05D1") && r.some((v) => /ספרות אחרונות של כרטיס/.test(norm(v)))
    );
    if (index < 0) return null;
    const h = grid[index].map(norm), col = (rx) => h.findIndex((v) => rx.test(v));
    const date = col(/^תאריך (?:ה)?עסקה$/), name = col(/^שם בית העסק$/), amount = col(/^סכום חיוב$/), currency = col(/^מטבע חיוב$/), due = col(/^תאריך חיוב$/), card = col(/ספרות אחרונות של כרטיס/), kind = col(/^סוג עסקה$/), note = col(/^הערות$/), category2 = col(/^קטגוריה$/);
    if ([date, name, amount, currency, due].some((i) => i < 0))
      return { items: [], miss: 1, unbalanced: true };
    const items = [];
    let total = null, miss = 0;
    for (let i = index + 1; i < grid.length; i++) {
      const row = grid[i];
      if (row.some((c) => /^סך הכל$|^סה["״']?כ$/.test(norm(c)))) {
        const cell = [...row, ...grid[i + 1] || []].find(
          (c) => c !== "" && Number.isFinite(getAmount(c))
        );
        if (cell != null) total = getAmount(cell);
        break;
      }
      if (!row.some((c) => norm(c))) continue;
      const bought = getDate(row[date]), billed = getDate(row[due]), merchant = String(row[name] || "").trim(), charge = getAmount(row[amount]), installment = norm(row[note]).match(/תשלום\s*(\d+)\s*מתוך\s*(\d+)/), split = !!installment || norm(row[kind]) === "\u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD";
      if (!bought || !merchant || !Number.isSafeInteger(charge) || !charge || !billed) {
        miss++;
        continue;
      }
      const foreign = !/^(₪|ils|nis|ש["״']?ח)$/.test(norm(row[currency]));
      const part = installment ? installment[1] + "/" + installment[2] : "";
      items.push({
        name: merchant.slice(0, 120),
        date: split ? billed : bought,
        amount: charge,
        cat: cardCategory(merchant, norm(row[category2])),
        person: person2,
        method: 0,
        source: "max",
        billed,
        bought,
        split,
        cardGroup: String(row[card] ?? ""),
        discriminator: [
          String(row[card] ?? ""),
          bought,
          split ? billed : "",
          part
        ],
        skip: foreign,
        detail: [
          "MAX",
          split ? "\u05EA\u05E9\u05DC\u05D5\u05DD " + part : charge < 0 ? "\u05D6\u05D9\u05DB\u05D5\u05D9" : "",
          split ? "\u05E8\u05DB\u05D9\u05E9\u05D4 " + short(bought) : "\u05D7\u05D9\u05D5\u05D1 " + short(billed)
        ].filter(Boolean).join(" \xB7 "),
        flag: foreign ? "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D7\u05D9\u05D5\u05D1 \u05D0\u05D9\u05E0\u05D5 \u05D1\u05E9\u05E7\u05DC\u05D9\u05DD \xB7 \u05D9\u05E9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05E9\u05D5\u05D5\u05D9" : ""
      });
    }
    const unbalanced = total !== null && total !== sum(items) || !!miss;
    if (unbalanced)
      for (const x of items) {
        x.skip = true;
        x.flag = "\u05E1\u05DB\u05D5\u05DD \u05D4\u05E9\u05D5\u05E8\u05D5\u05EA \u05D0\u05D9\u05E0\u05D5 \u05EA\u05D5\u05D0\u05DD \u05DC\u05E1\u05D9\u05DB\u05D5\u05DD \u05D4\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \xB7 \u05D1\u05D3\u05E7\u05D5 \u05DE\u05D5\u05DC \u05D4\u05DE\u05E7\u05D5\u05E8";
      }
    return { items, miss, total, unbalanced };
  }
  function readStatements(sheets, person2, invert) {
    const items = [];
    let miss = 0, unbalanced = false, verified = 0;
    for (const g of sheets) {
      const part = maxSheet(g, person2) || bankGrid(g, person2) || tableRows(g, person2, invert);
      items.push(...part.items);
      miss += part.miss;
      if (part.unbalanced) unbalanced = true;
      else if (part.total != null) verified++;
    }
    const summary2 = unbalanced ? "\u05E4\u05E2\u05E8 \u05D1\u05D9\u05DF \u05D4\u05E9\u05D5\u05E8\u05D5\u05EA \u05DC\u05E1\u05D9\u05DB\u05D5\u05DD \xB7 \u05D1\u05D3\u05E7\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D9\u05D9\u05D1\u05D5\u05D0" : verified === sheets.length && verified ? "MAX \xB7 \u05D4\u05E1\u05DB\u05D5\u05DD \u05EA\u05D5\u05D0\u05DD \u05DC\u05D3\u05D5\u05D7 " + (hidden ? "" : money(sum(items))) + " \xB7 \u05DB\u05D5\u05DC\u05DC \u05D6\u05D9\u05DB\u05D5\u05D9\u05D9\u05DD" : "";
    return { items: sourceRows(items), miss, unbalanced, summary: summary2 };
  }
  var norm = (s) => String(s ?? "").replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  function getDate(v) {
    if (typeof v === "number" && v > 15e3 && v < 96e3)
      return new Date(Math.floor(v - 25569) * 864e5).toISOString().slice(0, 10);
    let m = norm(v).match(/^(\d{1,4})[./-](\d{1,2})[./-](\d{1,4})(?:\s|$|t)/);
    if (!m) return "";
    let [_, d, k, y] = m;
    if (d.length === 4) [y, d] = [d, y];
    if (y.length === 2) y = "20" + y;
    const iso = y + "-" + pad(k) + "-" + pad(d);
    if (!/^\d{4}-\d\d-\d\d$/.test(iso)) return "";
    let dt = new Date(iso);
    return !isNaN(dt) && iso === dt.toISOString().slice(0, 10) ? iso : "";
  }
  function getAmount(v) {
    let s = norm(v).replace(/[₪\s]/g, "").replace(/ש["״']?ח|ils|nis/gi, "").replace(/[−–]/g, "-");
    if (/^-?\d+,\d{1,2}$/.test(s)) s = s.replace(",", ".");
    if (!/^(?:[-+]?\d[\d,]*(?:\.\d+)?-?|\([\d,.]+\))$/.test(s)) return NaN;
    let n = Number(s.replace(/[()+,-]/g, ""));
    return cents(n) * (/[-(]/.test(s) ? -1 : 1);
  }
  function guess(name) {
    let s = norm(name);
    if (Object.hasOwn(data().rules, s)) return data().rules[s];
    const rules = {
      market: /סופרמרקט|שופרסל|רמי לוי|יוחננוף|אושר עד|חצי חינם|ויקטורי|קרפור|סופר סל|טיב טעם|market/,
      food: /מסעד|קפה|וולט|wolt|תן ביס|פיצה|בורגר|סושי|קונדיטור|ארומה|coffee|cafe/,
      gas: /דלק|סונול|פז |דור אלון|רכבת|מוביט|חניה|פנגו|סלופארק|gett|yango/,
      shop: /zara|asos|shein|amazon|ali.express|aliexpress|fox|castro|h&m|ביגוד/,
      gym: /כושר|הולמס|gym|פיטנס/,
      fun: /סינמה|קולנוע|תיאטרון|יס פלאנט/,
      media: /netflix|spotify|disney|נטפליקס|ספוטיפיי|youtube/,
      power: /חברת החשמל/,
      tax: /ארנונה/,
      water: /מי אביבים|תאגיד מים/,
      phone: /פלאפון|סלקום|גולן טלקום/,
      net: /בזק|אינטרנט/,
      pets: /וטרינר|חיות/,
      health: /מכבי שירותי|בית מרקחת|כללית/,
      rent: /שכירות|משכנתא/
    };
    return Object.keys(rules).find((k) => rules[k].test(s)) || "other";
  }
  function tableRows(grid, owner, invert = false) {
    let fields = null, items = [], miss = 0;
    const maxHeader = grid.slice(0, 5).some(
      (line) => line.length && /^(?:max|מקס)(?:\s*[-–·]\s*פירוט חיובים)?$/i.test(norm(line[0])) && line.slice(1).every((v) => !norm(v))
    );
    for (let line of grid) {
      let h = line.map(norm), find = (re) => h.findIndex((v2) => re.test(v2)), first = (...res) => res.map(find).find((i) => i >= 0) ?? -1;
      let date = first(
        /תאריך (ביצוע|עסקה|העסקה|רכישה)|transaction date/,
        /תאריך|^date$|posting date/
      ), name = first(
        /בית (ה)?עסק|merchant|שם ספק/,
        /תיאור|פרטים|פירוט|פעולה|שם|description|payee|name|details/
      ), amount = first(
        /סכום (ה?חיוב|לחיוב|בשקלים|בש"ח)|billed amount|amount ils/,
        /סכום|amount|^חיוב$/
      ), debit = find(/חובה|^debit$/), credit = find(/זכות|^credit$/), currency = first(/מטבע (ה?חיוב|לחיוב)/, /^מטבע$|^currency$/);
      if (date >= 0 && name >= 0 && Math.max(amount, debit, credit) >= 0) {
        fields = { date, name, amount, debit, credit, currency };
        continue;
      }
      if (!fields) continue;
      let f = fields, d = getDate(line[f.date]), n = String(line[f.name] ?? "").trim();
      if (!d || !n || /^(סה["״׳']?כ|total)/i.test(n)) {
        if (n && line[f.date]) miss++;
        continue;
      }
      let cr = getAmount(line[f.credit]), v = f.debit !== -1 || f.credit !== -1 ? cr ? -Math.abs(cr) : Math.abs(getAmount(line[f.debit])) : getAmount(line[f.amount]) * (invert ? -1 : 1);
      if (!v || !Number.isFinite(v)) {
        miss++;
        continue;
      }
      const currencyValue = h[f.currency] || "", foreign = currencyValue && !/^(₪|ils|nis|ש["״׳']?ח|שקל.*)$/.test(currencyValue);
      let income = f.credit !== -1 && cr;
      items.push({
        date: d,
        name: n.slice(0, 120),
        amount: income ? -v : v,
        cat: income ? "otherin" : guess(n),
        person: owner,
        method: f.debit !== -1 ? 1 : 0,
        ...maxHeader && f.debit === -1 && f.credit === -1 ? { source: "max" } : {},
        flag: foreign ? "\u05DE\u05D8\u05D1\u05E2 \u05D6\u05E8 \xB7 \u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05D0\u05EA \u05E1\u05DB\u05D5\u05DD \u05D4\u05D7\u05D9\u05D5\u05D1 \u05D1\u05E9\u05E7\u05DC\u05D9\u05DD" : income ? "\u05D6\u05DB\u05D5\u05EA \u05D1\u05D1\u05E0\u05E7 \xB7 \u05D1\u05D3\u05E7\u05D5 \u05D0\u05DD \u05D6\u05D5 \u05D4\u05DB\u05E0\u05E1\u05D4 \u05D0\u05D5 \u05D4\u05E2\u05D1\u05E8\u05D4 \u05E4\u05E0\u05D9\u05DE\u05D9\u05EA" : "",
        skip: !!foreign || !!income
      });
    }
    return { items, miss };
  }
  var dateRx = /\b(?:\d{1,2}[./-]\d{1,2}[./-](?:\d{4}|\d{2})|\d{4}-\d\d-\d\d)\b/g;
  var amountRx = /(?:^|\s|₪)([-−(]?\d[\d,]*(?:\.\d{1,2})?[)-]?)(?=\s|₪|$)/g;
  function statementText(text, person2, invert) {
    let items = [], miss = 0;
    if (/אסמכת[אה]/.test(text) && /יתרה|זכות|חובה/.test(text))
      return {
        items,
        miss: 1,
        unbalanced: true,
        summary: "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D6\u05D4\u05D5\u05EA \u05D0\u05EA \u05E2\u05DE\u05D5\u05D3\u05D5\u05EA \u05D4\u05D1\u05E0\u05E7. \u05D1\u05D7\u05E8\u05D5 \u05D0\u05EA \u05D3\u05D5\u05D7 \u05D4\u05BEPDF \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9."
      };
    for (let line of text.split("\n")) {
      let s = norm(line), dates = s.match(dateRx);
      if (!dates) continue;
      let date = getDate(dates[0]);
      s = s.replace(dateRx, " ");
      let amounts2 = [...s.matchAll(amountRx)], a = amounts2.length === 1 ? amounts2[0][1] : void 0, amount = getAmount(a) * (invert ? -1 : 1);
      let name = s.replace(amountRx, " ").replace(/₪/g, "").trim();
      if (!date || !amount || !name || /סה["״]?כ|total/.test(name)) {
        miss++;
        continue;
      }
      items.push({
        date,
        name: name.slice(0, 120),
        amount,
        person: person2,
        cat: guess(name),
        method: 0,
        flag: "\u05D6\u05D9\u05D4\u05D5\u05D9 \u05DE\u05D8\u05E7\u05E1\u05D8 \xB7 \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05E9\u05D5\u05E8\u05D4 \u05DE\u05D5\u05DC \u05D4\u05DE\u05E7\u05D5\u05E8",
        skip: true
      });
    }
    return { items, miss };
  }
  function payslip(text, person2) {
    const lines = text.split("\n").map(norm).filter(Boolean), key = person2 === 2 ? "g" : "i";
    let result = 0, source = "";
    for (let rx of [
      /נטו ל[תט]שלום|סכום להעברה|נטו להעברה|לתשלום נטו|net (?:salary|pay)\b|take.home pay|םולשתל וטנ/,
      /שכר נטו|נטו בבנק|^נטו\b|משכורת נטו|לתשלום בבנק|וטנ/
    ]) {
      for (let [i, l] of lines.entries()) {
        if (!rx.test(l)) continue;
        let line = l.replace(dateRx, " ").replace(/[:=|]/g, " "), values = [...line.matchAll(amountRx)].map((x) => getAmount(x[1])).filter((n) => n > 0);
        if (!values.length && lines[i + 1]) {
          let next = getAmount(lines[i + 1]);
          if (next > 0) values = [next];
        }
        if (values.length === 1) {
          result = values[0];
          source = l;
          break;
        }
      }
      if (result) break;
    }
    const m = lines.join(" ").match(
      /(?:חודש|תקופה|period|pay month|משכורת|תלוש שכר)[^\d]{0,18}(\d{1,2})[./-](20\d\d)\b/
    );
    const dt = m && +m[1] > 0 && +m[1] < 13 ? m[2] + "-" + pad(m[1]) + "-01" : day(month);
    return {
      items: [
        {
          date: dt,
          amount: result,
          person: person2,
          cat: key,
          name: cat(key).name,
          method: 1,
          flag: (source ? "\u05E0\u05D8\u05D5 \u05DE\u05E9\u05D5\u05E2\u05E8 \xB7 " + source.slice(0, 120) : "\u05DC\u05D0 \u05D6\u05D5\u05D4\u05D4 \u05E0\u05D8\u05D5 \u05D7\u05D3\u05BE\u05DE\u05E9\u05DE\u05E2\u05D9. \u05D4\u05D6\u05D9\u05E0\u05D5 \u05E1\u05DB\u05D5\u05DD \u05D9\u05D3\u05E0\u05D9\u05EA") + " \xB7 \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05DE\u05D5\u05E2\u05D3 \u05D4\u05D4\u05E4\u05E7\u05D3\u05D4",
          skip: true
        }
      ],
      miss: 0
    };
  }
  function duplicateKey(x) {
    return [x.date, norm(x.name), x.person, x.amount].join("|");
  }
  function groupMax(items) {
    const keys = /* @__PURE__ */ new Map();
    for (const x of items) {
      if (x.source !== "max" || !x.billed || !x.sourceKey) continue;
      const key = JSON.stringify([x.billed, x.cardGroup]);
      if (!keys.has(key)) keys.set(key, x.sourceKey);
      x.batchKey = keys.get(key);
    }
  }
  function matchMaxDebits(items, saved2) {
    const groups2 = /* @__PURE__ */ new Map(), seen = /* @__PURE__ */ new Set(), matches = /* @__PURE__ */ new Map();
    const stored = new Map(
      saved2.filter((x) => x.batchKey).map((x) => [x.sourceKey, x.batchKey])
    );
    const overlap = /* @__PURE__ */ new Map();
    for (const x of items) {
      if (x.batchKey && stored.has(x.sourceKey))
        overlap.set(x.batchKey, stored.get(x.sourceKey));
    }
    for (const x of items) {
      if (overlap.has(x.batchKey)) x.batchKey = overlap.get(x.batchKey);
    }
    for (const x of [...items, ...saved2]) {
      if (!(x.source === "max" || x.maxDay) || !x.billed || !x.sourceKey || seen.has(x.sourceKey))
        continue;
      seen.add(x.sourceKey);
      if (!groups2.has(x.billed)) groups2.set(x.billed, /* @__PURE__ */ new Map());
      const day2 = groups2.get(x.billed);
      const group = x.batchKey ?? x.cardGroup;
      day2.set(group, (day2.get(group) ?? 0) + x.amount);
    }
    const bank = /* @__PURE__ */ new Map();
    for (const x of items) {
      if (x.method !== 1 || x.amount <= 0 || x.cat === "otherin" || !/(?:^|\s)(?:מקס איט|לאומי קארד|max it)(?:$|[\s־-])|^(?:הרשאה |חיוב )?(?:מקס|MAX)$/i.test(
        norm(x.name)
      ))
        continue;
      if (!bank.has(x.date)) bank.set(x.date, []);
      bank.get(x.date).push(x);
    }
    for (const [date, debits] of bank) {
      const amounts2 = [...groups2.get(date)?.values() ?? []];
      const combined = debits.length === 1 && amounts2.length > 1 && amounts2.reduce((a, b) => a + b, 0) === debits[0].amount;
      const used = /* @__PURE__ */ new Set();
      for (const x of debits) {
        const i = amounts2.indexOf(x.amount);
        const repeated = x.sourceKey && used.has(x.sourceKey);
        if (x.sourceKey) used.add(x.sourceKey);
        if (!repeated && (combined || i >= 0)) {
          if (i >= 0) amounts2.splice(i, 1);
          matches.set(x, {
            matched: true,
            message: "\u05D7\u05D9\u05D5\u05D1 \u05D1\u05E0\u05E7 \u05EA\u05D5\u05D0\u05DD \u05DC\u05E4\u05D9\u05E8\u05D5\u05D8 MAX \xB7 \u05DC\u05D0 \u05E0\u05E1\u05E4\u05E8 \u05E9\u05D5\u05D1"
          });
        } else
          matches.set(x, {
            matched: false,
            message: groups2.has(date) ? "\u05D0\u05D9\u05DF \u05D4\u05EA\u05D0\u05DE\u05D4 \u05DE\u05DC\u05D0\u05D4 \u05DC\u05E1\u05DB\u05D5\u05DD \u05D4\u05D7\u05D9\u05D5\u05D1 \u05D1\u05BEMAX \xB7 \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05E4\u05D9\u05E8\u05D5\u05D8. \u05D4\u05D7\u05D9\u05D5\u05D1 \u05DC\u05D0 \u05D9\u05D9\u05E1\u05E4\u05E8 \u05DB\u05D4\u05D5\u05E6\u05D0\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA" : "\u05D7\u05D9\u05D5\u05D1 \u05DE\u05E8\u05D5\u05DB\u05D6 \xB7 \u05D7\u05E1\u05E8 \u05E4\u05D9\u05E8\u05D5\u05D8 MAX \u05DC\u05DE\u05D5\u05E2\u05D3 \u05D4\u05D7\u05D9\u05D5\u05D1 \xB7 \u05D9\u05D9\u05D1\u05D0\u05D5 \u05D0\u05EA \u05E4\u05D9\u05E8\u05D5\u05D8 \u05D4\u05DB\u05E8\u05D8\u05D9\u05E1. \u05D4\u05D7\u05D9\u05D5\u05D1 \u05D1\u05D1\u05E0\u05E7 \u05DC\u05D0 \u05D9\u05D9\u05E1\u05E4\u05E8 \u05DB\u05D4\u05D5\u05E6\u05D0\u05D4"
          });
      }
    }
    return matches;
  }
  function flagDuplicates(items) {
    const saved2 = data().rows;
    const known = new Set(saved2.map(duplicateKey)), exact = new Set(saved2.map((r) => r.sourceKey).filter(Boolean));
    const legacy = /* @__PURE__ */ new Map();
    const byKey = new Map(
      saved2.filter((r) => r.sourceKey).map((r) => [r.sourceKey, r])
    );
    const loose = (x, date = x.date) => JSON.stringify([date, norm(x.name), x.amount]);
    for (const r of saved2) {
      if (r.sourceKey) continue;
      const key = loose(r);
      if (!legacy.has(key)) legacy.set(key, []);
      legacy.get(key).push(r);
    }
    const matches = matchMaxDebits(items, saved2);
    const sal = new Set(
      saved2.filter((r) => isSalary(r.cat)).map((r) => r.date.slice(0, 7) + r.cat)
    );
    for (const x of items) {
      delete x.matchedDebit;
      delete x.bankOnly;
      delete x.existingMonth;
      if (x.source === "max") {
        x.maxDay ??= billingDay();
        if (x.split) x.installment = true;
      }
      delete x.move;
      x.confirmedDuplicate = false;
      const k = duplicateKey(x), s = x.date.slice(0, 7) + x.cat;
      if (x.cat === "otherin" && /משכורת|משכורות|שכר|salary|payroll/i.test(x.name)) {
        x.skip = true;
        x.flag = "\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA \u05E0\u05DB\u05DC\u05DC\u05D5\u05EA \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA. \u05E1\u05DE\u05E0\u05D5 \u05E8\u05E7 \u05D0\u05DD \u05D6\u05D5 \u05D4\u05DB\u05E0\u05E1\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA.";
      }
      if (matches.has(x) || x.settlement || x.method === 1 && x.amount > 0 && x.cat !== "otherin" && /(?:^|[^a-z])max(?:$|[^a-z])|(?:^|\s)מקס(?:ימום)?(?:\s|$|[-־])|לאומי קארד|כרטיסי? אשראי|חיוב אשראי|ישראכרט|כאל(?:\s|$)/i.test(
        norm(x.name)
      )) {
        x.skip = true;
        if (matches.has(x)) {
          x.bankOnly = true;
          x.matchedDebit = matches.get(x).matched;
          x.flag = matches.get(x).message;
        } else
          x.flag = "\u05D7\u05D9\u05D5\u05D1 \u05DE\u05E8\u05D5\u05DB\u05D6 \u05D0\u05E4\u05E9\u05E8\u05D9 \xB7 \u05D0\u05DD \u05D9\u05D9\u05D1\u05D0\u05EA\u05DD \u05D0\u05EA \u05E4\u05D9\u05E8\u05D5\u05D8 \u05D4\u05DB\u05E8\u05D8\u05D9\u05E1, \u05D4\u05E9\u05D0\u05D9\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DE\u05D7\u05D5\u05E5 \u05DC\u05D9\u05D9\u05D1\u05D5\u05D0.";
      }
      let duplicate = known.has(k);
      if (x.sourceKey) {
        x.confirmedDuplicate = exact.has(x.sourceKey);
        const original = byKey.get(x.sourceKey);
        if (original) x.existingMonth = budgetMonth(original);
        duplicate = x.confirmedDuplicate;
        if (!duplicate) {
          const old = legacy.get(loose(x))?.shift();
          if (old) duplicate = true;
          else if (x.split && x.date !== x.bought && !x.skip) {
            const prev = legacy.get(loose(x, x.bought));
            if (prev?.length === 1 && prev[0].method === 0) {
              const existing = prev.shift();
              x.move = existing.id;
              x.cat = existing.cat;
              x.person = existing.person;
              x.flag = "\u05E2\u05D3\u05DB\u05D5\u05DF \u05DE\u05D5\u05E2\u05D3 \u05E9\u05DC \u05EA\u05E9\u05DC\u05D5\u05DD \u05E7\u05D9\u05D9\u05DD \u05DE\u05BE" + short(x.bought) + " \u05DC\u05BE" + short(x.date) + " \xB7 \u05DC\u05DC\u05D0 \u05D7\u05D9\u05D5\u05D1 \u05E0\u05D5\u05E1\u05E3";
            }
          }
        }
        exact.add(x.sourceKey);
      }
      if (duplicate || isSalary(x.cat) && sal.has(s)) {
        x.flag = x.confirmedDuplicate ? "\u05DB\u05D1\u05E8 \u05E0\u05E7\u05DC\u05D8 \u05DE\u05D4\u05D3\u05D5\u05D7 \u05D0\u05D5 \u05DE\u05D5\u05E4\u05D9\u05E2 \u05D1\u05E7\u05D5\u05D1\u05E5 \u05E0\u05D5\u05E1\u05E3" : "\u05DB\u05E4\u05D9\u05DC\u05D5\u05EA \u05D0\u05E4\u05E9\u05E8\u05D9\u05EA \xB7 " + (x.flag || "\u05DB\u05D1\u05E8 \u05E7\u05D9\u05D9\u05DE\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4 \u05D3\u05D5\u05DE\u05D4");
        x.skip = true;
        x.dup = true;
      }
      known.add(k);
      if (isSalary(x.cat)) sal.add(s);
    }
  }
  var bundles = /* @__PURE__ */ new Map();
  var bytes = (k) => bundles.get(k);
  function scriptUrl(key) {
    return new URL(
      "./" + key + (["eng", "heb"].includes(key) ? ".bin" : key === "qr" ? ".js?v=3" : ".js"),
      location.href
    ).href;
  }
  async function fetchModules(keys) {
    await Promise.all(
      keys.map(async (key) => {
        if (bundles.has(key)) return;
        const r = await fetch(scriptUrl(key));
        if (!r.ok || r.headers.get("content-type")?.includes("text/html"))
          throw Error("reader");
        bundles.set(key, new Uint8Array(await r.arrayBuffer()));
      })
    );
  }
  function script(k) {
    return new Promise((ok, fail) => {
      let s = document.createElement("script");
      s.src = scriptUrl(k);
      s.onload = () => {
        URL.revokeObjectURL(s.src);
        ok();
      };
      s.onerror = fail;
      document.head.append(s);
    });
  }
  var pdfjs;
  async function readGrid(file) {
    if (!window.XLSX) await script("sheet");
    let b = await file.arrayBuffer(), isText = /\.(csv|tsv|txt)$/i.test(file.name);
    if (isText) {
      let mark = new Uint8Array(b)[0];
      let t = new TextDecoder(
        mark === 255 ? "utf-16le" : mark === 254 ? "utf-16be" : "utf-8"
      ).decode(b);
      b = t.includes("\uFFFD") ? new TextDecoder("windows-1255").decode(b) : t;
    }
    let wb = XLSX.read(b, {
      type: isText ? "string" : "array",
      raw: true,
      cellDates: false,
      sheetRows: 10001
    });
    return wb.SheetNames.map(
      (n) => XLSX.utils.sheet_to_json(wb.Sheets[n], {
        header: 1,
        defval: "",
        blankrows: false,
        raw: true
      })
    );
  }
  async function ocr(file, pageMode, layout = false, retryRegion) {
    if (!window.Tesseract) await script("ocr");
    await fetchModules(["core", "worker", "heb", "eng"]);
    const setup = "self.addEventListener('message',({data})=>{if(data.action==='initialize')data.payload.langs='heb+eng'})";
    let url = URL.createObjectURL(
      new Blob([bytes("core"), "\n;", setup, ";\n", bytes("worker")], {
        type: "text/javascript"
      })
    ), worker, timer;
    const limit = new Promise(
      (_, reject) => timer = setTimeout(() => reject(Error("timeout")), 75e3)
    );
    try {
      worker = await Promise.race([
        limit,
        Tesseract.createWorker(
          ["heb", "eng"].map((code) => ({ code, data: bytes(code) })),
          1,
          {
            workerPath: url,
            workerBlobURL: false,
            cacheMethod: "none",
            errorHandler: () => {
            }
          }
        )
      ]);
      if (pageMode)
        await Promise.race([
          limit,
          worker.setParameters({ tessedit_pageseg_mode: String(pageMode) })
        ]);
      const result = await Promise.race([
        limit,
        layout ? worker.recognize(file, {}, { text: true, tsv: true }) : worker.recognize(file)
      ]);
      if (!layout) return result.data.text;
      const retry = retryRegion?.(result.data);
      if (retry) {
        try {
          await Promise.race([
            limit,
            worker.setParameters({
              tessedit_pageseg_mode: retry.rectangle ? "6" : "11"
            })
          ]);
          const extra = await Promise.race([
            limit,
            worker.recognize(file, retry, { text: true, tsv: true })
          ]);
          return { ...result.data, sparse: extra.data };
        } catch {
        }
      }
      return result.data;
    } finally {
      clearTimeout(timer);
      if (worker) await worker.terminate();
      URL.revokeObjectURL(url);
    }
  }
  async function pdfText(file, layout = []) {
    if (!pdfjs) {
      pdfjs = await import(scriptUrl("pdf"));
      pdfjs.GlobalWorkerOptions.workerSrc = scriptUrl("pdfworker");
    }
    let task = pdfjs.getDocument({
      data: new Uint8Array(await file.arrayBuffer()),
      isEvalSupported: false,
      useSystemFonts: true
    });
    task.onPassword = (cb) => {
      let p = prompt("\u05E1\u05D9\u05E1\u05DE\u05D4 \u05DC\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5 \u05D1\u05DC\u05D1\u05D3");
      if (p) cb(p);
      else cb(new Error("password"));
    };
    let doc = await task.promise, lines = [];
    try {
      if (doc.numPages > 30) throw Error("pages");
      for (let j = 1; j <= doc.numPages; j++) {
        let page = await doc.getPage(j), content = await page.getTextContent(), groups2 = [];
        for (let it of content.items) {
          if (!it.str?.trim()) continue;
          let y = it.transform[5], g = groups2.find((g2) => Math.abs(g2.y - y) < 2.6);
          if (!g) {
            g = { y, items: [] };
            groups2.push(g);
          }
          g.items.push(it);
        }
        if (groups2.length < 2) {
          let viewport = page.getViewport({
            scale: Math.min(2.3, 2400 / page.getViewport({ scale: 1 }).height)
          }), canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
          lines.push(await ocr(canvas));
        } else
          for (let g of groups2.sort((a, b) => b.y - a.y)) {
            layout.push(g.items);
            let dir = g.items.some((it) => /[א-ת]/.test(it.str)) ? -1 : 1;
            lines.push(
              g.items.sort((a, b) => dir * (a.transform[4] - b.transform[4])).map((it) => it.str).join(" ")
            );
          }
      }
    } finally {
      await doc.destroy();
    }
    return lines.join("\n");
  }
  async function parseFile(file, mode, p, invert) {
    if (file.size > 2e7) throw Error("size");
    let text = "", result;
    if (/\.(xlsx?|csv|tsv)$/i.test(file.name)) {
      let sheets = await readGrid(file);
      if (sheets.some((g) => g.length >= 10001)) throw Error("size");
      text = sheets.map((sheet) => sheet.map((r) => r.join(" ")).join("\n")).join("\n");
      if (mode === "card") result = readStatements(sheets, p, invert);
    } else if (/\.pdf$/i.test(file.name)) {
      const layout = [];
      text = await pdfText(file, layout);
      if (mode === "card") result = bankStatement(layout, p);
    } else if (/\.(png|jpe?g|webp)$/i.test(file.name)) text = await ocr(file);
    else if (/\.txt$/i.test(file.name)) text = await file.text();
    else throw Error("format");
    if (mode === "salary") result = payslip(text, p);
    else if (!result || !result.items.length && !result.unbalanced && result.checks === void 0)
      result = statementText(text, p, invert);
    if (result.items.some((x) => x.sourceKey)) {
      const encoder = new TextEncoder();
      for (let i = 0; i < result.items.length; i += 100) {
        await Promise.all(
          result.items.slice(i, i + 100).map(async (x) => {
            if (!x.sourceKey) return;
            const bytes2 = await crypto.subtle.digest(
              "SHA-256",
              encoder.encode(x.sourceKey)
            );
            x.sourceKey = "v1." + btoa(String.fromCharCode(...new Uint8Array(bytes2)));
          })
        );
      }
    }
    groupMax(result.items);
    return { ...result, text };
  }
  function providerLinks(apple = onApple()) {
    const sources = [
      [
        "MAX",
        "credit-card",
        "https://www.max.co.il/",
        "https://www.max.co.il/application-navigation"
      ],
      [
        "\u05DE\u05D6\u05E8\u05D7\u05D9\u05BE\u05D8\u05E4\u05D7\u05D5\u05EA",
        "landmark",
        "https://www.mizrahi-tefahot.co.il/login/index.html#/auth-page-he",
        "https://www.mizrahi-tefahot.co.il/applink"
      ]
    ];
    const anchor = (url, body, aria) => `<a href="${url}" rel="noopener noreferrer" referrerpolicy="no-referrer" target="_blank" aria-label="${aria}">${body}</a>`;
    return `<section class="import-sources" id="sources" aria-label="\u05E7\u05D9\u05E6\u05D5\u05E8\u05D9\u05DD \u05DC\u05E4\u05D9\u05E8\u05D5\u05D8">
   <strong>\u05E6\u05E8\u05D9\u05DB\u05D9\u05DD \u05D0\u05EA \u05D4\u05E4\u05D9\u05E8\u05D5\u05D8?</strong>
   <div class="provider-pair">${sources.map(([name, ic, web, app]) => anchor(apple ? app : web, icon(ic, 19) + "<bdi>" + name + "</bdi>" + icon("arrow-up-left", 15), (apple ? "\u05E4\u05EA\u05D9\u05D7\u05EA \u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D9\u05EA " : "\u05E4\u05EA\u05D9\u05D7\u05EA \u05D0\u05EA\u05E8 ") + name)).join("")}</div>
   ${apple ? '<div class="provider-web">\u05DC\u05D0 \u05E0\u05E4\u05EA\u05D7? \u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05D0\u05EA\u05E8 ' + sources.map(([name, , web]) => anchor(web, "<bdi>" + name + "</bdi>", "\u05E4\u05EA\u05D9\u05D7\u05EA \u05D0\u05EA\u05E8 " + name)).join(" \xB7 ") + "</div>" : ""}
   <small>\u05D7\u05D6\u05E8\u05D5 \u05DC\u05DB\u05D0\u05DF \u05D5\u05D1\u05D7\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D0\u05D9\u05DF \u05DC\u05D2\u05DC\u05D9\u05D3\u05DF \u05D2\u05D9\u05E9\u05D4 \u05DC\u05D7\u05E9\u05D1\u05D5\u05DF.</small>
   </section>`;
  }
  var statementTypes = /* @__PURE__ */ new Map([
    ["application/pdf", "pdf"],
    ["com.adobe.pdf", "pdf"],
    ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "xlsx"],
    ["org.openxmlformats.spreadsheetml.sheet", "xlsx"],
    ["application/vnd.ms-excel", "xls"],
    ["com.microsoft.excel.xls", "xls"],
    ["text/csv", "csv"],
    ["public.comma-separated-values-text", "csv"],
    ["text/tab-separated-values", "tsv"],
    ["public.tab-separated-values-text", "tsv"],
    ["image/png", "png"],
    ["image/jpeg", "jpg"],
    ["image/webp", "webp"]
  ]);
  var reportType = (type) => (type || "").toLowerCase().replace(/^web /, "").split(";")[0].trim();
  var documentName = /\.(?:xlsx?|pdf|csv|tsv|txt)$/i;
  var previewName = /\.(?:xlsx?|pdf|csv|tsv)\.(?:png|jpe?g|webp)$/i;
  function documentSignature(prefix) {
    if (prefix.startsWith("%PDF-")) return "pdf";
    if (prefix.startsWith("PK")) return "xlsx";
    if (prefix.startsWith("\xD0\xCF\xE0")) return "xls";
  }
  async function pastedReport(blob, hint = "") {
    if (!blob?.size) throw Error("empty");
    if (blob.size > 2e7) throw Error("size");
    const name = blob.name || "";
    const bytes2 = new Uint8Array(await blob.slice(0, 8).arrayBuffer());
    let ext = documentSignature(String.fromCharCode(...bytes2));
    if (!ext) {
      if (previewName.test(name)) throw Error("preview");
      ext = statementTypes.get(reportType(hint)) || statementTypes.get(reportType(blob.type)) || name.split(".").pop().toLowerCase();
      if (!["csv", "tsv", "txt", "png", "jpg", "jpeg", "webp"].includes(ext))
        throw Error("unsupported");
    }
    return name.toLowerCase().endsWith("." + ext) ? blob : new File([blob], "\u05D3\u05D5\u05D7." + ext, { type: blob.type });
  }
  function pastedTable(text) {
    const raw = (text || "").trim();
    if (!raw || /^(https?|file|blob):/i.test(raw)) throw Error("text");
    if (raw.length > 29e6) throw Error("size");
    if (/^(?:UEsDB|JVBERi|0M8R4|data:[^,]{1,140};base64,)/i.test(raw)) {
      const encoded = raw.replace(/^data:[^,]{1,140};base64,/i, "").replace(/\s/g, "");
      if (encoded.length > 26666668) throw Error("size");
      const data2 = atob(encoded);
      const ext = documentSignature(data2);
      if (!ext) throw Error("unsupported");
      if (data2.length > 2e7) throw Error("size");
      if (ext === "xlsx" && (!data2.includes("xl/workbook.xml") || !data2.includes("[Content_Types].xml")))
        throw Error("unsupported");
      const bytes2 = new Uint8Array(data2.length);
      for (let i = 0; i < data2.length; i++) bytes2[i] = data2.charCodeAt(i);
      return new File([bytes2], "\u05D3\u05D5\u05D7." + ext);
    }
    const lines = raw.split(/\r?\n/);
    const sep = ["	", ",", ";"].find(
      (d) => lines.some(
        (l) => l.split(d).length >= 3 && /תאריך|date/i.test(l) && /סכום|זכות|חובה|amount|debit/i.test(l)
      )
    );
    if (!sep || lines.length < 2) throw Error("text");
    return new File([raw], sep === "	" ? "\u05D8\u05D1\u05DC\u05D4.tsv" : "\u05D8\u05D1\u05DC\u05D4.csv", {
      type: "text/plain"
    });
  }
  function tableMarkup(html) {
    if (!html || html.length > 2e7 || !/<table\b/i.test(html))
      throw Error("text");
    const template = document.createElement("template");
    template.innerHTML = html;
    const table = template.content.querySelector("table");
    if (!table) throw Error("text");
    return pastedTable(
      [...table.rows].map(
        (row) => [...row.cells].map((c) => c.textContent.replace(/\s+/g, " ").trim()).join("	")
      ).join("\n")
    );
  }
  function clipboardText(plain, html) {
    try {
      return pastedTable(plain);
    } catch (e) {
      if (!html || e.message === "size") throw e;
    }
    return tableMarkup(html);
  }
  function reportTransfer(clip) {
    const files = Array.from(clip?.files || []);
    for (const item of clip?.items || []) {
      if (item.kind !== "file") continue;
      const file = item.getAsFile?.();
      if (file && !files.some(
        (f) => f === file || f.name && f.name === file.name && f.size === file.size && f.type === file.type
      ))
        files.push(file);
    }
    const plain = clip?.getData?.("text/plain") || "";
    const html = clip?.getData?.("text/html") || "";
    if (!files.length) return [clipboardText(plain, html)];
    const documents = files.filter(
      (f) => documentName.test(f.name) || !/^image\//.test(f.type) && !previewName.test(f.name || "")
    );
    if (!documents.length && /\.(xlsx?|pdf|csv|tsv)\b/i.test(plain))
      return [clipboardText(plain, html)];
    const wanted = documents.length ? files.filter(
      (f) => !previewName.test(f.name || "") && !(onApple() && /^image\//.test(f.type) && (!f.name || /^(image|preview)\.(png|jpe?g)$/i.test(f.name)))
    ) : files;
    return Promise.all(wanted.map((f) => pastedReport(f)));
  }
  document.addEventListener("paste", (e) => {
    const target = $("#drop");
    if (dlg.open && !e.defaultPrevented && target?.onpaste) target.onpaste(e);
  });
  function importer(start = "card") {
    modal(
      "\u05D9\u05D9\u05D1\u05D5\u05D0 \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA",
      `
 ${state.mode === "demo" ? btn("profile", "\u05DE\u05E6\u05D1 \u05D3\u05D5\u05D2\u05DE\u05D4 \xB7 \u05DE\u05E2\u05D1\u05E8 \u05DC\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D9\u05D9\u05D1\u05D5\u05D0 \u05D0\u05DE\u05D9\u05EA\u05D9", "demo") : ""}
 <div class="fields">${field("\u05E1\u05D5\u05D2 \u05D4\u05E7\u05D5\u05D1\u05E5", select("mode", opt("card", "\u05D0\u05E9\u05E8\u05D0\u05D9 \u05D0\u05D5 \u05D1\u05E0\u05E7", "card") + opt("salary", "\u05EA\u05DC\u05D5\u05E9 \u05E9\u05DB\u05E8", "")))}${field("\u05E9\u05D9\u05D5\u05DA", select("owner", options(people, 0)))}</div>
 <button type="button" class="drop statement-drop" id="drop">${icon("cloud-upload", 28)}<strong>\u05D1\u05D7\u05D9\u05E8\u05EA \u05E7\u05D1\u05E6\u05D9\u05DD \u05D0\u05D5 \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA</strong><small dir="ltr">Excel \xB7 CSV \xB7 PDF \xB7 JPG \xB7 PNG \xB7 TXT</small></button>
 <input id="upload" type="file" hidden multiple accept=".csv,.xls,.xlsx,.pdf,.jpg,.jpeg,.png,.webp,.txt,.tsv">
 <label class="flex import-sign" id="sign"><input type="checkbox" id="invert">\u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05D1\u05E7\u05D5\u05D1\u05E5 \u05DE\u05E1\u05D5\u05DE\u05E0\u05D5\u05EA \u05D1\u05DE\u05D9\u05E0\u05D5\u05E1</label>
 <small id="hint">\u05D0\u05D7\u05E8\u05D9 \u05D4\u05E7\u05E8\u05D9\u05D0\u05D4 \u05EA\u05D5\u05DB\u05DC\u05D5 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D5\u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05E2\u05E1\u05E7\u05D0\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05E9\u05DE\u05D9\u05E8\u05D4.</small>
 ${providerLinks()}
 <small class="import-privacy">${icon("lock-keyhole", 15)}\u05D4\u05E7\u05D1\u05E6\u05D9\u05DD \u05E0\u05E7\u05E8\u05D0\u05D9\u05DD \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D1\u05DC\u05D1\u05D3 \xB7 \u05E2\u05D3 20 \u05DE\u05F4\u05D1 \u05DC\u05E7\u05D5\u05D1\u05E5</small>`
    );
    const statementHint = $("#hint").textContent;
    $("#drop").onclick = () => $("#upload").click();
    $("#f-mode").onchange = (e) => {
      let pay = e.target.value === "salary";
      $("#sign").style.display = pay ? "none" : "flex";
      $("#modaltitle").textContent = pay ? "\u05D9\u05D9\u05D1\u05D5\u05D0 \u05EA\u05DC\u05D5\u05E9 \u05E9\u05DB\u05E8" : "\u05D9\u05D9\u05D1\u05D5\u05D0 \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA";
      $("#sources").hidden = pay;
      $("#drop strong").textContent = pay ? "\u05D1\u05D7\u05D9\u05E8\u05EA \u05EA\u05DC\u05D5\u05E9 \u05E9\u05DB\u05E8" : "\u05D1\u05D7\u05D9\u05E8\u05EA \u05E7\u05D1\u05E6\u05D9\u05DD \u05D0\u05D5 \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA";
      $("#upload").multiple = !pay;
      $("#invert").checked = false;
      $("#f-owner").innerHTML = pay ? [1, 2].map(
        (i) => opt(
          i,
          people[i],
          rows().some((r) => r.cat === "i") && !rows().some((r) => r.cat === "g") ? 2 : 1
        )
      ).join("") : options(people, 0);
      $("#hint").textContent = pay ? "\u05D1\u05D7\u05E8\u05D5 \u05EA\u05DC\u05D5\u05E9 \u05D0\u05D7\u05D3. \u05EA\u05D5\u05DB\u05DC\u05D5 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05E0\u05D8\u05D5 \u05D5\u05D0\u05EA \u05D7\u05D5\u05D3\u05E9 \u05D4\u05E2\u05D3\u05DB\u05D5\u05DF \u05DC\u05E4\u05E0\u05D9 \u05E9\u05DE\u05D9\u05E8\u05EA \u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05EA \u05D4\u05E7\u05D1\u05D5\u05E2\u05D4." : statementHint;
    };
    if (start === "salary") {
      $("#f-mode").value = "salary";
      $("#f-mode").dispatchEvent(new Event("change"));
    }
    let run = async (files) => {
      if (!files.length) return;
      let p = +$("#f-owner").value, mode = $("#f-mode").value, inv = $("#invert").checked, items = [], notes = [], texts = [], incomplete = false;
      if (mode === "salary" && files.length !== 1) {
        toast("\u05D1\u05D7\u05E8\u05D5 \u05EA\u05DC\u05D5\u05E9 \u05D0\u05D7\u05D3 \u05DC\u05E2\u05D3\u05DB\u05D5\u05DF \u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05EA");
        return;
      }
      modal(
        "\u05E7\u05E8\u05D9\u05D0\u05EA \u05E7\u05D1\u05E6\u05D9\u05DD",
        `<div role="status" class="loading-block"><div class="load-caption">${spin}<span id="reading">\u05D6\u05D9\u05D4\u05D5\u05D9 \u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8\u2026</span></div>${skeletonRows(3)}</div>`
      );
      let reading = $("#reading");
      for (let f of files) {
        if (!dlg.open || !reading.isConnected) return;
        reading.textContent = "\u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05D0\u05EA " + f.name + "\u2026";
        try {
          let result = await parseFile(f, mode, p, inv);
          if (!result.items.length || result.miss || result.unbalanced)
            incomplete = true;
          items.push(...result.items);
          notes.push(
            f.name + " \xB7 " + result.items.length + " \u05E9\u05D5\u05E8\u05D5\u05EA \u05DC\u05D1\u05D3\u05D9\u05E7\u05D4" + (result.summary ? " \xB7 " + result.summary : "") + (result.miss ? " \xB7 " + result.miss + " \u05E9\u05D5\u05E8\u05D5\u05EA \u05DC\u05D0 \u05D6\u05D5\u05D4\u05D5" : "")
          );
          texts.push(result.text.slice(0, 22e3));
        } catch (err) {
          incomplete = true;
          notes.push(
            f.name + " \xB7 " + (err.message === "size" ? "\u05D4\u05E7\u05D5\u05D1\u05E5 \u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9" : err.message === "pages" ? "\u05DE\u05E2\u05DC 30 \u05E2\u05DE\u05D5\u05D3\u05D9\u05DD" : "\u05D4\u05E7\u05E8\u05D9\u05D0\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4. \u05E0\u05E1\u05D5 \u05DC\u05D9\u05D9\u05E6\u05D0 \u05DE\u05D7\u05D3\u05E9 \u05D0\u05D5 \u05DC\u05D4\u05D6\u05D9\u05DF \u05D9\u05D3\u05E0\u05D9\u05EA")
          );
        }
      }
      if (!dlg.open || !reading.isConnected) return;
      if (mode === "salary" && items.length) {
        const item = items[0];
        if (!item.amount || item.amount < 0 || item.amount > 99999999900) {
          modal(
            "\u05D1\u05D3\u05D9\u05E7\u05EA \u05EA\u05DC\u05D5\u05E9 \u05D4\u05E9\u05DB\u05E8",
            "<p>\u05DC\u05D0 \u05D6\u05D5\u05D4\u05D4 \u05E1\u05DB\u05D5\u05DD \u05E0\u05D8\u05D5 \u05D1\u05E8\u05D5\u05E8 \u05D1\u05EA\u05DC\u05D5\u05E9. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D6\u05D9\u05DF \u05D0\u05EA \u05D4\u05E1\u05DB\u05D5\u05DD \u05D9\u05D3\u05E0\u05D9\u05EA.</p>" + btn("salaries", "\u05E2\u05E8\u05D9\u05DB\u05EA \u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA", "primary pill")
          );
          return;
        }
        salaries(item.date.slice(0, 7), { [item.cat]: item.amount });
        return;
      }
      chooseImportMonths(items, notes, texts, mode, incomplete);
    };
    $("#upload").onchange = (e) => run([...e.target.files]);
    const drop = $("#drop");
    let pending2 = false;
    async function acceptTransfer(transfer) {
      const active = () => dlg.open && drop.isConnected && !dlg.classList.contains("leaving");
      if (pending2 || !active()) return;
      pending2 = true;
      try {
        const files = await reportTransfer(transfer);
        if (active()) await run(files);
      } catch (err) {
        if (active())
          toast(
            err.message === "size" ? "\u05D1\u05D7\u05E8\u05D5 \u05E7\u05D5\u05D1\u05E5 \u05E2\u05D3 20 \u05DE\u05F4\u05D1." : "\u05DC\u05D0 \u05D4\u05EA\u05E7\u05D1\u05DC \u05DE\u05E1\u05DE\u05DA \u05E0\u05EA\u05DE\u05DA. \u05D1\u05D7\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5 \u05DE\u05D4\u05DE\u05DB\u05E9\u05D9\u05E8."
          );
      } finally {
        pending2 = false;
      }
    }
    drop.onpaste = (e) => {
      e.preventDefault();
      acceptTransfer(e.clipboardData);
    };
    drop.ondragover = (e) => {
      e.preventDefault();
      drop.classList.add("receiving");
    };
    drop.ondragleave = () => drop.classList.remove("receiving");
    drop.ondrop = (e) => {
      e.preventDefault();
      drop.classList.remove("receiving");
      acceptTransfer(e.dataTransfer);
    };
  }
  var transactionCount = (n) => n === 1 ? "\u05E2\u05E1\u05E7\u05D4 \u05D0\u05D7\u05EA" : n.toLocaleString("en-US") + " \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA";
  var statementMonth = (x) => x.existingMonth || budgetMonth(x);
  function maxFields(x) {
    return x.source === "max" ? {
      maxDay: x.maxDay,
      billed: x.billed,
      batchKey: x.batchKey,
      ...x.split ? { installment: true } : {}
    } : {};
  }
  function chooseImportMonths(items, notes = [], texts = [], mode = "card", incomplete = false) {
    const fileNotes = notes.length ? '<div class="file-notes">' + notes.map(esc).join("<br>") + "</div>" : "";
    const source = texts.some(Boolean) ? '<details class="file-details"><summary>\u05D4\u05E6\u05D2\u05EA \u05D8\u05E7\u05E1\u05D8 \u05D4\u05DE\u05E7\u05D5\u05E8</summary><div>' + esc(texts.join("\n")) + "</div></details>" : "";
    if (!items.length) {
      modal(
        "\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA",
        fileNotes + source + '<p>\u05E0\u05E1\u05D5 \u05E7\u05D5\u05D1\u05E5 \u05E2\u05DD \u05EA\u05D0\u05E8\u05D9\u05DA, \u05E9\u05DD \u05D5\u05E1\u05DB\u05D5\u05DD, \u05D0\u05D5 \u05D4\u05D5\u05E1\u05D9\u05E4\u05D5 \u05EA\u05E0\u05D5\u05E2\u05D4 \u05D9\u05D3\u05E0\u05D9\u05EA.</p><button class="primary pill" id="again">\u05D1\u05D7\u05D9\u05E8\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D0\u05D7\u05E8</button>' + btn("add", "\u05D4\u05D5\u05E1\u05E4\u05D4 \u05D9\u05D3\u05E0\u05D9\u05EA", "link")
      );
      $("#again").onclick = () => importer(mode);
      return;
    }
    const drafts = items.map((x) => ({ ...x }));
    const initialDay = billingDay();
    const initialRows = new Set(data().rows.map((r) => r.id));
    const sourceFlags = new Map(
      drafts.map((x) => [x, { flag: x.flag, skip: x.skip }])
    );
    const order = new Set(drafts);
    function recheck(edited) {
      if (edited) {
        order.delete(edited);
        order.add(edited);
      }
      const previous = drafts.map((x) => x.flag);
      for (const x of drafts) Object.assign(x, sourceFlags.get(x), { dup: false });
      flagDuplicates(order);
      drafts.forEach((x, i) => {
        if (x.skip && (x === edited || previous[i] !== x.flag)) x.selected = false;
      });
    }
    recheck();
    for (const x of drafts) x.selected = !x.skip;
    const chosen = new Set(drafts.map(statementMonth));
    let committed = false;
    const active = () => drafts.filter((x) => chosen.has(statementMonth(x)));
    function groups2() {
      const byMonth = /* @__PURE__ */ new Map();
      for (const x of drafts) {
        const m = statementMonth(x);
        if (!byMonth.has(m)) byMonth.set(m, []);
        byMonth.get(m).push(x);
      }
      return [...byMonth.keys()].sort().reverse().map((m) => [m, byMonth.get(m)]);
    }
    function choose() {
      const months2 = groups2();
      const bankChecks = drafts.filter((x) => x.bankOnly && !x.dup);
      const matched = bankChecks.filter((x) => x.matchedDebit).length;
      const info = notes.length ? '<details class="file-details"' + (incomplete ? " open" : "") + "><summary>" + (incomplete ? "\u05D7\u05DC\u05E7 \u05DE\u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05DC\u05D0 \u05E0\u05E7\u05E8\u05D0\u05D5" : "\u05E4\u05E8\u05D8\u05D9 \u05D4\u05E7\u05E8\u05D9\u05D0\u05D4") + " \xB7 " + (notes.length === 1 ? "\u05E7\u05D5\u05D1\u05E5 \u05D0\u05D7\u05D3" : notes.length + " \u05E7\u05D1\u05E6\u05D9\u05DD") + "</summary>" + fileNotes + "</details>" : "";
      modal(
        "\u05D0\u05D9\u05DC\u05D5 \u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05DC\u05E2\u05D3\u05DB\u05DF?",
        `
      <div class="import-top"><span>${drafts.length === 1 ? "\u05D6\u05D5\u05D4\u05EA\u05D4" : "\u05D6\u05D5\u05D4\u05D5"} ${transactionCount(drafts.length)}</span><button class="link" id="toggle-months"></button></div>
      <div class="import-months" role="group" aria-label="\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05DC\u05D9\u05D9\u05D1\u05D5\u05D0">${months2.map(([m, rows2]) => {
          const dup = rows2.filter((x) => x.dup && !x.confirmedDuplicate).length, seen = rows2.filter((x) => x.confirmedDuplicate).length, check = rows2.filter((x) => x.skip && !x.dup && !x.bankOnly).length, bankCount = rows2.filter((x) => x.bankOnly && !x.dup).length;
          const flags = [
            seen ? "\u05DB\u05D1\u05E8 \u05E0\u05E7\u05DC\u05D8\u05D5 \u05D0\u05D5 \u05D7\u05D5\u05D6\u05E8\u05D5\u05EA \u05D1\u05D3\u05D5\u05D7 \xB7 " + seen : "",
            dup ? dup === 1 ? "\u05DB\u05E4\u05D9\u05DC\u05D5\u05EA \u05D0\u05E4\u05E9\u05E8\u05D9\u05EA" : dup + " \u05DB\u05E4\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05D0\u05E4\u05E9\u05E8\u05D9\u05D5\u05EA" : "",
            check ? check + " \u05DC\u05D1\u05D3\u05D9\u05E7\u05D4" : "",
            bankCount ? "\u05DC\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4 \u05D1\u05DC\u05D1\u05D3 \xB7 " + bankCount : "",
            rows2.some((x) => x.source === "max" && !x.existingMonth) ? "MAX \xB7 " + cycleRange(m, initialDay) : ""
          ].filter(Boolean).join(" \xB7 ");
          return `<label class="import-month"><input type="checkbox" value="${m}" ${chosen.has(m) ? "checked" : ""}><span><strong>${label(m)}</strong>${flags ? "<small>" + flags + "</small>" : ""}</span><b>${transactionCount(rows2.length)}</b></label>`;
        }).join("")}</div>
      ${drafts.some((x) => x.source === "max") ? "<small>\u05DE\u05D7\u05D6\u05D5\u05E8 MAX \u05DE\u05EA\u05D7\u05D9\u05DC \u05D1\u05BE" + initialDay + " \u05D1\u05D7\u05D5\u05D3\u05E9. \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05E0\u05DB\u05DC\u05DC\u05D9\u05DD \u05D1\u05DE\u05D7\u05D6\u05D5\u05E8 \u05E9\u05E0\u05E1\u05D2\u05E8 \u05D1\u05DE\u05D5\u05E2\u05D3 \u05D4\u05D7\u05D9\u05D5\u05D1. \u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05D1\u05E0\u05E7 \u05DC\u05E4\u05D9 \u05D4\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E7\u05DC\u05E0\u05D3\u05E8\u05D9.</small>" : ""}
      ${bankChecks.length ? "<small>\u05D4\u05EA\u05D0\u05DE\u05D5\u05EA \u05DC\u05D7\u05D9\u05D5\u05D1\u05D9 MAX \u05D1\u05D1\u05E0\u05E7 \xB7 " + matched + " \u05DE\u05EA\u05D5\u05DA " + bankChecks.length + " \u05DC\u05E4\u05D9 \u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05E1\u05DB\u05D5\u05DD, \u05DB\u05D5\u05DC\u05DC \u05D6\u05D9\u05DB\u05D5\u05D9\u05D9\u05DD. \u05D7\u05D9\u05D5\u05D1\u05D9 \u05D4\u05D1\u05E0\u05E7 \u05DC\u05D0 \u05D9\u05D9\u05E1\u05E4\u05E8\u05D5 \u05E9\u05D5\u05D1.</small>" : ""}
      <small>\u05DB\u05E4\u05D9\u05DC\u05D5\u05D9\u05D5\u05EA \u05D5\u05E9\u05D5\u05E8\u05D5\u05EA \u05D1\u05E1\u05E4\u05E7 \u05D0\u05D9\u05E0\u05DF \u05DE\u05E1\u05D5\u05DE\u05E0\u05D5\u05EA \u05DE\u05E8\u05D0\u05E9.</small>
      ${info}
      <small role="alert" id="month-limit" hidden></small>
      <button id="review-months" class="primary pill"></button>`
      );
      const boxes = [...dlg.querySelectorAll(".import-month input")];
      function update() {
        chosen.clear();
        for (const b of boxes) if (b.checked) chosen.add(b.value);
        const n = active().length;
        $("#toggle-months").textContent = chosen.size === boxes.length ? "\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4" : "\u05D1\u05D7\u05D9\u05E8\u05EA \u05D4\u05DB\u05D5\u05DC";
        $("#review-months").textContent = n ? "\u05D4\u05DE\u05E9\u05DA \u05DC\u05D1\u05D3\u05D9\u05E7\u05D4 \xB7 " + transactionCount(n) : "\u05D1\u05D7\u05E8\u05D5 \u05D7\u05D5\u05D3\u05E9 \u05DC\u05D4\u05DE\u05E9\u05DA";
        $("#review-months").disabled = !n || n > 1500;
        $("#month-limit").hidden = n <= 1500;
        $("#month-limit").textContent = n > 1500 ? "\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05E2\u05D3 1,500 \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA \u05D1\u05DB\u05DC \u05E4\u05E2\u05DD. \u05D1\u05D7\u05E8\u05D5 \u05E4\u05D7\u05D5\u05EA \u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D0\u05D5 \u05E4\u05E6\u05DC\u05D5 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5." : "";
      }
      $(".import-months").onchange = update;
      $("#toggle-months").onclick = () => {
        const all = chosen.size === boxes.length;
        for (const b of boxes) b.checked = !all;
        update();
      };
      $("#review-months").onclick = () => {
        if (active().length && active().length <= 1500) review();
      };
      update();
    }
    function review(scroll = 0) {
      const sections = groups2().filter(([m]) => chosen.has(m));
      const list = sections.flatMap(([, rows2]) => rows2);
      const clean = list.filter((x) => !x.skip);
      let i = 0;
      modal(
        "\u05D1\u05D3\u05D9\u05E7\u05EA \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA",
        `
      <div class="import-top"><button class="link" id="back-months">${icon("chevron-right", 17)}\u05D1\u05D7\u05D9\u05E8\u05EA \u05D7\u05D5\u05D3\u05E9\u05D9\u05DD</button><span id="count" aria-live="polite"></span></div>
      <label class="flex import-sign"><input id="all" type="checkbox">\u05DB\u05DC \u05D4\u05E2\u05E1\u05E7\u05D0\u05D5\u05EA \u05DC\u05DC\u05D0 \u05D0\u05D6\u05D4\u05E8\u05D4</label>
      <div id="review">${sections.map(
          ([m, rows2]) => `<section><h3>${label(m)}<small>${transactionCount(rows2.length)}</small></h3>${rows2.map((x) => {
            const n = i++;
            return `<div class="statement-row">
          <label><input type="checkbox" data-row="${n}" aria-label="\u05D9\u05D9\u05D1\u05D5\u05D0 ${esc(x.name)} \xB7 ${short(x.date)}" ${x.selected ? "checked" : ""} ${x.confirmedDuplicate || x.bankOnly ? "disabled" : ""}></label>
          <button type="button" data-edit-row="${n}" ${x.confirmedDuplicate || x.bankOnly || x.move ? "disabled" : ""} aria-label="${x.confirmedDuplicate || x.bankOnly || x.move ? "" : "\u05E2\u05E8\u05D9\u05DB\u05EA "}${esc(x.name)}" >
            <span class="statement-desc"><strong dir="auto">${esc(x.name)}</strong><small>${short(x.date)} \xB7 ${esc(cat(x.cat).name)} \xB7 ${people[x.person]}</small>${x.detail ? `<small>${esc(x.detail)}</small>` : ""}</span>
            ${val(x.amount, x.amount < 0 ? "green" : "")}${x.confirmedDuplicate || x.bankOnly || x.move ? "" : icon("pencil", 15)}
          </button>
          ${x.flag ? '<small class="statement-flag">' + esc(x.flag) + "</small>" : ""}
        </div>`;
          }).join("")}</section>`
        ).join("")}</div>
      ${source}
      <button class="primary pill" id="commit"></button>`,
        true
      );
      dlg.classList.add("import-review");
      const checks = [...dlg.querySelectorAll("[data-row]")];
      function recount() {
        const n = list.filter((x) => x.selected).length, selected = clean.filter((x) => x.selected).length;
        $("#count").textContent = "\u05E0\u05D1\u05D7\u05E8\u05D5 " + n + " \u05DE\u05EA\u05D5\u05DA " + list.length;
        $("#all").disabled = !clean.length;
        $("#all").checked = !!clean.length && selected === clean.length;
        $("#all").indeterminate = selected > 0 && selected < clean.length;
        $("#commit").disabled = !n;
        const moves = list.filter((x) => x.selected && x.move).length;
        $("#commit").textContent = moves ? "\u05D4\u05D5\u05E1\u05E4\u05D4 \u05E9\u05DC " + (n - moves) + " \u05D5\u05E2\u05D3\u05DB\u05D5\u05DF " + moves + " \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD" : n ? "\u05D9\u05D9\u05D1\u05D5\u05D0 " + transactionCount(n) + (state.mode === "demo" ? " \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4" : "") : "\u05D1\u05D7\u05E8\u05D5 \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA \u05DC\u05D9\u05D9\u05D1\u05D5\u05D0";
      }
      $("#review").scrollTop = scroll;
      $("#back-months").onclick = choose;
      $("#all").onchange = (e) => {
        list.forEach((x, i2) => {
          if (!x.skip) checks[i2].checked = x.selected = e.target.checked;
        });
        recount();
      };
      $("#review").onchange = (e) => {
        if (!e.target.matches("[data-row]")) return;
        list[+e.target.dataset.row].selected = e.target.checked;
        recount();
      };
      $("#review").onclick = (e) => {
        const b = e.target.closest("[data-edit-row]");
        if (b && !b.disabled)
          editDraft(list[+b.dataset.editRow], $("#review").scrollTop);
      };
      recount();
      $("#commit").onclick = () => {
        if (committed || locked) return;
        const approved = active().filter(
          (x) => x.selected && !x.bankOnly && !x.confirmedDuplicate
        );
        if (!approved.length || approved.length > 1500) return;
        if (billingDay() !== initialDay || data().rows.length !== initialRows.size || data().rows.some((r) => !initialRows.has(r.id))) {
          toast("\u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D4\u05E9\u05EA\u05E0\u05D4. \u05D1\u05D7\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D3\u05D5\u05D7 \u05DE\u05D7\u05D3\u05E9");
          return;
        }
        const moves = approved.filter((x) => x.move);
        if (moves.some(
          (x) => !data().rows.some(
            (r) => r.id === x.move && r.date === x.bought && r.amount === x.amount
          )
        )) {
          toast("\u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D4\u05E9\u05EA\u05E0\u05D4. \u05D1\u05D7\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D3\u05D5\u05D7 \u05DE\u05D7\u05D3\u05E9");
          return;
        }
        const batch = approved.filter((x) => !x.move).map((x) => {
          const { cat: cat2, name, date, amount, person: person2, method, sourceKey } = x;
          return {
            ...maxFields(x),
            ...sourceKey ? { sourceKey } : {},
            id: id(),
            cat: cat2,
            name,
            date,
            amount,
            person: person2,
            method
          };
        });
        committed = true;
        $("#commit").disabled = true;
        for (const x of moves) {
          const row = data().rows.find((r) => r.id === x.move);
          row.date = x.date;
          row.sourceKey = x.sourceKey;
          Object.assign(row, maxFields(x));
        }
        for (const x of approved)
          if (!x.move && x.source !== "bank" && expense(cat(x.cat)) && norm(x.name) !== "__proto__")
            data().rules[norm(x.name)] = x.cat;
        data().rows.push(...batch);
        const saved2 = [...new Set(approved.map(statementMonth))].sort();
        if (!saved2.includes(month)) month = saved2.at(-1);
        go("home");
        persist(
          moves.length ? "\u05E0\u05D5\u05E1\u05E4\u05D5 " + batch.length + " \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA \u05D5\u05E2\u05D5\u05D3\u05DB\u05E0\u05D5 " + moves.length + " \u05DE\u05D5\u05E2\u05D3\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD" : batch.length === 1 ? "\u05E0\u05D5\u05E1\u05E4\u05D4 \u05E2\u05E1\u05E7\u05D4 \u05D0\u05D7\u05EA" : "\u05E0\u05D5\u05E1\u05E4\u05D5 " + transactionCount(batch.length) + (saved2.length > 1 ? " \u05D1\u05BE" + saved2.length + " \u05D7\u05D5\u05D3\u05E9\u05D9\u05DD" : "")
        );
      };
    }
    function editDraft(x, scroll) {
      const opts = catopts(
        x.cat,
        data().cats.filter((c) => !isSalary(c.key))
      );
      form(
        "\u05E2\u05E8\u05D9\u05DB\u05EA \u05E2\u05E1\u05E7\u05D4",
        `
      ${field("\u05E9\u05DD", inp("name", x.name, "text", 'maxlength="120"'))}
      <div class="fields">${field("\u05EA\u05D0\u05E8\u05D9\u05DA", inp("date", x.date, "date", 'min="1900-01-01" max="2200-12-31"'))}
      ${field("\u05E1\u05DB\u05D5\u05DD (\u20AA)", inp("value", amountText(x.amount), "text", 'class="amt" dir="ltr" inputmode="decimal" maxlength="16"'))}</div>
      <div class="fields">${field("\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4", select("category", opts))}${field("\u05E9\u05D9\u05D5\u05DA", select("person", options(people, x.person)))}</div>
      <small id="edit-tip" role="status">${esc(x.flag) || "\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05D1\u05E1\u05DB\u05D5\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9, \u05D6\u05D9\u05DB\u05D5\u05D9\u05D9\u05DD \u05D1\u05DE\u05D9\u05E0\u05D5\u05E1. \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05D9\u05D9\u05E9\u05DE\u05E8\u05D5 \u05E8\u05E7 \u05D1\u05D0\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D9\u05D9\u05D1\u05D5\u05D0."}</small>`,
        (f) => {
          const amount = cents(f.value);
          if (!getDate(f.date) || !f.name.trim() || !Number.isSafeInteger(amount) || !amount || Math.abs(amount) > 99999999900) {
            $("#edit-tip").textContent = "\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05E9\u05DD, \u05D4\u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05D4\u05E1\u05DB\u05D5\u05DD.";
            return;
          }
          const updated = {
            date: f.date,
            name: f.name.trim(),
            amount,
            cat: f.category,
            person: +f.person
          };
          const changed = duplicateKey(x) !== duplicateKey(updated) || x.cat !== updated.cat;
          Object.assign(x, updated);
          if (changed) recheck(x);
          if (!chosen.has(statementMonth(x))) {
            choose();
            toast(
              "\u05D1\u05D7\u05E8\u05D5 \u05D2\u05DD \u05D0\u05EA " + label(statementMonth(x)) + " \u05DB\u05D3\u05D9 \u05DC\u05D9\u05D9\u05D1\u05D0 \u05D0\u05EA \u05D4\u05E2\u05E1\u05E7\u05D4"
            );
          } else review(scroll);
        },
        "\u05E2\u05D3\u05DB\u05D5\u05DF \u05D1\u05E8\u05E9\u05D9\u05DE\u05D4",
        '<button class="link" id="cancel-edit">\u05D7\u05D6\u05E8\u05D4 \u05DC\u05DC\u05D0 \u05E9\u05D9\u05E0\u05D5\u05D9</button>'
      );
      $("#cancel-edit").onclick = () => review(scroll);
    }
    choose();
  }
  var newVoucher = () => ({
    merchant: "",
    title: "",
    issuer: "",
    value: 0,
    code: "",
    pin: "",
    card: "",
    expires: "",
    owner: 0,
    url: "",
    note: ""
  });
  var voucherKey = (s) => s.replace(/[\s-]/g, "").toUpperCase();
  function copiedVoucherCode(raw) {
    return /^[\d\s-]+$/.test(raw) ? raw.replace(/[\s-]/g, "") : raw;
  }
  function displayVoucherCode(raw) {
    if (!/^\d[\d -]*\d$/.test(raw)) return raw;
    const digits = voucherKey(raw);
    return digits.length >= 10 ? digits.match(/.{1,4}/g).join("-") : raw;
  }
  var voucherState = (x, day2 = today()) => (x.value ? x.spent >= x.value : x.count > 0) ? "used" : x.expires && x.expires < day2 ? "expired" : "available";
  var walletDate = (s) => s ? s.split("-").reverse().join(".") : "\u05DC\u05DC\u05D0 \u05EA\u05D0\u05E8\u05D9\u05DA \u05EA\u05E4\u05D5\u05D2\u05D4";
  function safeVoucherUrl(s) {
    if (!s || !/^https:\/\/[^/@\s]+(?:\/|$)/i.test(s)) return "";
    try {
      const u = new URL(s);
      if (u.username || u.password || !u.hostname.includes(".") || /[\\\s]/.test(s))
        return "";
      return u.href;
    } catch {
      return "";
    }
  }
  function invoiceExpiry(s, n) {
    if (!s || !getDate(s) || n < 1 || n > 120) return "";
    const [year, m, d] = s.split("-").map(Number);
    const last = new Date(Date.UTC(year, m + n, 0));
    last.setUTCDate(Math.min(d, last.getUTCDate()));
    return last.toISOString().slice(0, 10);
  }
  function parseVoucher(message) {
    const x = newVoucher();
    const text = message.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").trim();
    const s = text.replace(
      /\b\d{4}(?:[ \t]*[-–—][ \t]*\d{4}){2,4}\b/g,
      (code) => code.replace(/[ \t]*[-–—][ \t]*/g, "-")
    ).replace(/\s+/g, " ");
    const take = (rx) => s.match(rx)?.[1]?.trim() || "";
    const urls = s.match(/https:\/\/[^\s<>"']+/gi) || [];
    x.url = safeVoucherUrl((urls[0] || "").replace(/[.,;!?)]+$/, ""));
    x.note = text.slice(0, 6e3);
    const codes = [
      ...s.matchAll(
        /(?:קוד קופון נוצר עבורך|קוד(?: המימוש| למימוש| הקופון| קופון| השובר)?|קופון|מספר שובר|הינו|voucher(?: code)?|coupon(?: code)?|code)\s*(?:הוא|הינו)?\s*[:：#-]?\s*([a-z0-9][a-z0-9_-]{3,79}(?![a-z0-9_-]))/gi
      )
    ].map((m) => m[1]).filter((v) => !/^\d{1,2}-\d{1,2}-\d{2,4}$/.test(v));
    x.code = codes[0] || "";
    x.pin = take(
      /(?:קוד אימות|קוד ביטחון|קוד סודי|cvv|pin)\s*[:：-]?\s*(\d{3,10})\b/i
    );
    x.card = take(
      /(?:תוקף(?: הכרטיס)?|exp)\s*[:：]\s*((?:0[1-9]|1[0-2])\/\d{2})(?![\d/])/i
    );
    const dates = [
      ...s.matchAll(
        /(?:בתוקף עד(?: לתאריך)?|תוקף(?: למימוש ההטבה| למימוש| המימוש)?|בתוקף|למימוש עד|valid until|expires?)\s*[:：]?\s*(\d{1,2}[./-]\d{1,2}[./-]\d{2,4})(?!\d)/gi
      )
    ];
    x.expires = getDate(dates.at(-1)?.[1] || "");
    const relative = +take(/(\d{1,2})\s*חודשים\s*(?:מיום|מתאריך|ממועד)/);
    const amount = take(/(?:בשווי|בסך|של|על סך)\s*₪\s*([\d,]+(?:\.\d{1,2})?)/) || take(/(?:בשווי|בסך|של|על סך)\s*([\d,]+(?:\.\d{1,2})?)\s*(?:₪|ש["״']?ח)/) || take(/(?:^|\s)([\d,]+(?:\.\d{1,2})?)\s*₪/) || take(/₪\s*([\d,]+(?:\.\d{1,2})?)/);
    if (amount && getAmount(amount) > 0) x.value = getAmount(amount);
    const product = take(/הקוד למימוש ההטבה (.+?)\s+הינו\s*:/);
    const offer = take(
      /(?:קופון|שובר)\s+[\w-]+\s+ל(.+?)(?:,?\s+(?:הקופון|השובר|בתוקף)|$)/
    );
    const parts = offer.split(/\s+[-–—]\s+/);
    x.merchant = take(/לרשת\s+(.+?)\s+(?:הינו|קוד|בתוקף)/) || product.match(/מבית\s+(.+)$/)?.[1] || parts[0] || take(/(?:בית העסק|שם העסק|למימוש ב)\s*:\s*([^,;]+?)(?= קוד| תוקף|$)/) || take(/(?:באתר|ברשת)\s+([A-Z][A-Z0-9.-]{1,25})\b/) || (x.url ? new URL(x.url).hostname.replace(/^www\./, "").split(".")[0].toUpperCase() : "");
    x.title = parts.slice(1).join(" \u2013 ") || (product.includes("\u05DE\u05D1\u05D9\u05EA") ? product.split(" \u05DE\u05D1\u05D9\u05EA")[0] : product.startsWith("\u05EA\u05D5 \u05E7\u05E0\u05D9\u05D9\u05D4") ? "\u05EA\u05D5 \u05E7\u05E0\u05D9\u05D9\u05D4" : product) || (s.includes("\u05D4\u05D7\u05D6\u05E8 \u05DC\u05E8\u05DB\u05D9\u05E9\u05D4") ? "\u05D4\u05D7\u05D6\u05E8 \u05DC\u05E8\u05DB\u05D9\u05E9\u05D4 \u05D4\u05D1\u05D0\u05D4" : "");
    x.issuer = take(/(?:באתר (?:מועדון )?|דרך מועדון (?:לקוחות )?)(טוב\+)/) || take(/דרך מועדון (?:לקוחות )?([^.,]+?)(?:[.,]|$)/);
    x.owner = /(?:שלום|מזל טוב|היי)\s+גל(?:\s|,|!)/.test(s) ? 2 : /(?:שלום|מזל טוב|היי)\s+עידן(?:\s|,|!)/.test(s) ? 1 : 0;
    const many = new Set(codes.map(voucherKey)).size > 1;
    const missingDate = !!relative && !x.expires;
    const certain = !!(x.merchant && x.code && x.expires && !many && !missingDate && dates.length === 1 && text.length <= 6e3 && x.merchant.length <= 80 && x.title.length <= 180 && x.value < 1e10 && urls.length <= 1 && (!urls.length || x.url) && !/(?:מספר אשראי|כרטיס אשראי|מספר כרטיס בנקאי)/.test(s));
    return { x, relative: missingDate ? relative : 0, many, certain };
  }
  var couponRemote = () => hosted && state.mode === "real";
  var demoCoupons = /* @__PURE__ */ new Map();
  function walletSummary(x) {
    const {
      id: id2,
      rev,
      merchant,
      title,
      issuer,
      value,
      spent,
      owner,
      expires,
      uses
    } = x;
    return {
      id: id2,
      rev,
      merchant,
      title,
      issuer,
      value,
      spent,
      owner,
      expires,
      count: uses.length
    };
  }
  async function walletCall(op, row = null, payload = null) {
    const cid = row?.id || null, expected = row?.rev || 0;
    if (couponRemote())
      return request("/rest/v1/rpc/galidan_wallet", {
        op,
        cid,
        expected,
        payload
      });
    if (op === "list") return [...demoCoupons.values()].map(walletSummary);
    const old = demoCoupons.get(cid);
    if (cid && old?.rev !== expected) throw Error("conflict");
    if (op === "get") return structuredClone(old);
    if (op === "delete") return demoCoupons.delete(cid);
    const x = old ? structuredClone(old) : { id: id(), rev: 0, spent: 0, uses: [] };
    if (op === "save") {
      if ([...demoCoupons.values()].some(
        (v) => v.id !== cid && voucherKey(v.code) === voucherKey(payload.code)
      ))
        return { duplicate: true };
      Object.assign(x, payload);
    } else if (op === "use") {
      if (voucherState(walletSummary(x)) !== "available" || payload > x.value - x.spent)
        throw Error("conflict");
      x.uses.push({ amount: payload, by: 0, day: today() });
      x.spent += payload;
    } else if (op === "undo") x.spent -= x.uses.pop().amount;
    x.rev++;
    x.count = x.uses.length;
    demoCoupons.set(x.id, x);
    return x.id;
  }
  var voucherReader;
  async function voucherQR() {
    if (!window.VoucherQR) {
      voucherReader ??= script("qr").catch((err) => {
        voucherReader = null;
        throw err;
      });
      await voucherReader;
    }
    return window.VoucherQR;
  }
  var timedVoucherWarning = "\u05D4\u05E7\u05D5\u05D3 \u05D1\u05E6\u05D9\u05DC\u05D5\u05DD \u05D7\u05D3\u05BE\u05E4\u05E2\u05DE\u05D9 \u05D5\u05DE\u05D5\u05D2\u05D1\u05DC \u05D1\u05D6\u05DE\u05DF. \u05D9\u05E9 \u05DC\u05D4\u05E4\u05D9\u05E7 \u05E7\u05D5\u05D3 \u05E2\u05D3\u05DB\u05E0\u05D9 \u05D1\u05BEBUYME \u05DC\u05E4\u05E0\u05D9 \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9.";
  function printedNumbers(text, tsv = "") {
    const rows2 = /* @__PURE__ */ new Map();
    for (const line of tsv.split("\n")) {
      const cells = line.split("	");
      if (cells[0] !== "5" || cells.length < 12) continue;
      const key = cells.slice(1, 5).join(".");
      if (!rows2.has(key)) rows2.set(key, []);
      rows2.get(key).push({
        left: +cells[6],
        text: cells[11].replace(/[\u200e\u200f]/g, "").trim()
      });
    }
    const numbers = /* @__PURE__ */ new Set();
    const read = (line) => {
      if (/ח\s*[.״"']?\s*פ|טלפון|הודפס|phone|invoice|[/:]/i.test(
        line.replace(/^(?:קוד|מספר שובר|code)\s*:/i, "")
      ))
        return;
      for (const m of line.matchAll(
        /(?<![\w-])(?:\d{4}(?:\s*[-–— ]\s*\d{4}){2,4}|\d{12,20})(?![\w-])/g
      ))
        numbers.add(m[0].replace(/\D/g, ""));
    };
    for (const words of rows2.values())
      read(
        words.sort((a, b) => a.left - b.left).map((w) => w.text).join(" ")
      );
    if (!numbers.size) for (const line of text.split("\n")) read(line);
    return [...numbers];
  }
  function voucherFromScan(raw, qr, failures = [], tsv = "") {
    const clean = raw.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").replace(/[ \t]+/g, " ").trim();
    const lines = clean.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    const { x, relative, many } = parseVoucher(clean.slice(0, 6e3));
    const notes = [...failures];
    x.note = "";
    const range = clean.match(
      /(\d{1,2}[./-]\d{1,2}[./-]\d{4})\s*[-–—]\s*(\d{1,2}[./-]\d{1,2}[./-]\d{4})/
    );
    if (range) {
      const dates = range.slice(1).map(getDate);
      x.expires = dates.every(Boolean) ? dates.sort()[1] : "";
    }
    const idLine = clean.match(
      /(?:מזהה\s*(?:[שע]ו+בר|עובר)|מספר\s*שובר|voucher\s*id)\s*[:#-]?\s*([a-z0-9_-]{4,180})(?![\w-])/i
    );
    const numbers = printedNumbers(clean, tsv);
    const isBarcode = !!qr?.format && qr.format !== "QRCode";
    const isBuyme = /\bbuyme\b|ביי\s*מי/i.test(clean);
    let printed = idLine?.[1] || x.code;
    if (numbers.length === 1 && (!printed || /^\d{4}$/.test(printed) || isBuyme))
      printed = numbers[0];
    const ambiguous = many || qr?.multiple || numbers.length > 1 && !printed && !qr?.code;
    if (ambiguous) {
      notes.push(
        "\u05D6\u05D5\u05D4\u05D5 \u05DB\u05DE\u05D4 \u05E7\u05D5\u05D3\u05D9\u05DD. \u05D1\u05D7\u05E8\u05D5 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05E9\u05DC \u05E9\u05D5\u05D1\u05E8 \u05D0\u05D7\u05D3 \u05D0\u05D5 \u05D1\u05D3\u05E7\u05D5 \u05D0\u05D9\u05D6\u05D4 \u05E7\u05D5\u05D3 \u05DC\u05D4\u05E7\u05DC\u05D9\u05D3."
      );
      x.code = "";
    } else if (qr?.code) {
      x.code = qr.code;
      if (qr.grid && !isBarcode) x.qrGrid = qr.grid;
      if (printed && !samePrintedCode(printed, qr.code)) {
        notes.push(
          "\u05D4\u05E7\u05D5\u05D3 \u05D4\u05DE\u05D5\u05D3\u05E4\u05E1 \u05E9\u05D5\u05E0\u05D4 \u05DE" + (isBarcode ? "\u05D4\u05D1\u05E8\u05E7\u05D5\u05D3" : "\u05D4\u05BEQR") + ". \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05E9\u05E0\u05D9 \u05D4\u05E7\u05D5\u05D3\u05D9\u05DD \u05DE\u05D5\u05DC \u05D4\u05E9\u05D5\u05D1\u05E8 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05E9\u05DE\u05D9\u05E8\u05D4."
        );
        x.note = "\u05DE\u05D6\u05D4\u05D4 \u05DE\u05D5\u05D3\u05E4\u05E1: " + printed;
      }
    } else {
      x.code = printed;
      if (qr?.unsupported)
        notes.push("\u05EA\u05D5\u05DB\u05DF \u05D4\u05E7\u05D5\u05D3 \u05DC\u05D0 \u05E0\u05EA\u05DE\u05DA. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05DE\u05D5\u05D3\u05E4\u05E1 \u05D0\u05D5 \u05D4\u05D6\u05D9\u05E0\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05D9\u05D3\u05E0\u05D9\u05EA.");
      else if (printed)
        notes.push("\u05D4\u05E7\u05D5\u05D3 \u05D6\u05D5\u05D4\u05D4 \u05DE\u05D8\u05E7\u05E1\u05D8 \u05D1\u05DC\u05D1\u05D3. \u05D4\u05E9\u05D5\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05EA\u05DE\u05D5\u05E0\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05E9\u05DE\u05D9\u05E8\u05D4.");
    }
    if (isBuyme) {
      x.merchant = /buyme\s+all/i.test(clean) ? "BUYME ALL" : "BUYME";
      x.title = "\u05E9\u05D5\u05D1\u05E8 \u05DE\u05EA\u05E0\u05D4";
      const amount = clean.match(/המתנה[ \t:₪]*([\d,]+(?:\.\d{1,2})?)(?!\d)/)?.[1];
      if (amount && getAmount(amount) > 0) x.value = getAmount(amount);
      if (/פעמי|(?:תוך|דקות).{0,15}\d{1,2}:\d{2}|\d{1,2}:\d{2}\s*דקות/.test(clean)) {
        notes.push(timedVoucherWarning);
        x.note = [x.note, timedVoucherWarning].filter(Boolean).join("\n");
      }
    }
    const snack = clean.match(
      /פופ(?:קורן)?\s+רגיל[^\n]*?פחיות[^\n]*?(?:קטן|גדול|בינוני)/
    )?.[0];
    if (snack) x.title = snack.replace(/רגיל 21 פחיות/, "\u05E8\u05D2\u05D9\u05DC \u05D5\u05BE2 \u05E4\u05D7\u05D9\u05D5\u05EA");
    const ticket = /pres[.\s]+global/i.test(clean) && (snack || /שובר זוגי לסרט/.test(clean));
    if (ticket) {
      x.issuer = "PRES.global";
      if (!/בשווי|בסך|סכום השובר/.test(clean)) x.value = 0;
    }
    if (!x.expires) {
      const dated = lines.find((line) => /תוקף|תקף עד|בתוקף|expir/i.test(line));
      const date = dated?.match(/\d{1,2}[./-]\d{1,2}[./-]\d{4}/)?.[0];
      if (date && !range) x.expires = getDate(date);
    }
    if (!x.title) {
      const title = lines.find(
        (line) => /^(?:[שע]ו+בר|קופון|כרטיס|הטבה)\s*[א-ת]/.test(line) && !/מזהה|בתוקף|למימוש עד|קוד[: ]/.test(line)
      );
      if (title) x.title = title.replace(/^[שע]ו+בר\s*/, "\u05E9\u05D5\u05D1\u05E8 ").slice(0, 180);
    }
    const cinema = ticket || /סינמה\s*סיטי|cinema[\s-]*city/i.test(clean) || /(?:^|[^a-z])(?:inem|nem|em|m)?a-city\.co\.?i[l1]\b/im.test(clean) && /זוגי|קולנוע|סרט/.test(x.title);
    if (!x.merchant && cinema) x.merchant = "\u05E1\u05D9\u05E0\u05DE\u05D4 \u05E1\u05D9\u05D8\u05D9";
    const labeled = (key) => lines.map((line) => line.match(key)?.[1]).find(Boolean);
    const store = labeled(
      /^(?:בית העסק|שם העסק|merchant|store)\s*[:：]\s*(.{1,180})$/i
    );
    if (store && !/(?: קוד| תוקף| code)/i.test(store)) x.merchant = store;
    if (!x.title)
      x.title = labeled(/^(?:שם השובר|הטבה|תיאור|offer)\s*[:：]\s*(.{1,180})$/i) || "";
    if (x.title.includes("?"))
      notes.push("\u05D7\u05DC\u05E7 \u05DE\u05E9\u05DD \u05D4\u05D4\u05D8\u05D1\u05D4 \u05DC\u05D0 \u05D1\u05E8\u05D5\u05E8. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DE\u05D5\u05DC \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4.");
    const issuer = lines.find(
      (line) => /^(רשות |מועדון |עיריית |משרד |ארגון )/.test(line)
    );
    if (issuer && !x.issuer) x.issuer = issuer.slice(0, 180);
    if (!x.merchant || x.merchant.length > 180) x.merchant = "";
    if (x.title.length > 180) x.title = x.title.slice(0, 180);
    if (/יתרה\s*[:：]\s*0(?![.,]\d)\b|מומש במלואו/.test(clean))
      notes.push("\u05DC\u05E4\u05D9 \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D4\u05E9\u05D5\u05D1\u05E8 \u05DB\u05D1\u05E8 \u05DE\u05D5\u05DE\u05E9. \u05D1\u05D3\u05E7\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05D5\u05E1\u05E4\u05D4.");
    if (!clean && !qr?.code)
      notes.push(
        "\u05DC\u05D0 \u05D6\u05D5\u05D4\u05D5 \u05E4\u05E8\u05D8\u05D9\u05DD. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D7\u05D6\u05D5\u05E8 \u05D5\u05DC\u05D1\u05D7\u05D5\u05E8 \u05E6\u05D9\u05DC\u05D5\u05DD \u05D1\u05E8\u05D5\u05E8 \u05D9\u05D5\u05EA\u05E8 \u05D0\u05D5 \u05DC\u05DE\u05DC\u05D0 \u05D9\u05D3\u05E0\u05D9\u05EA."
      );
    return {
      x,
      relative: x.expires ? 0 : relative,
      text: clean.slice(0, 6e3),
      qr: !!qr?.code && !qr.noGrid && !ambiguous && !isBarcode,
      barcode: !!qr?.code && !ambiguous && isBarcode,
      checked: !!qr?.code && !ambiguous && !!printed && samePrintedCode(printed, qr.code),
      corroborated: !ambiguous && qr?.corroborated,
      notes
    };
  }
  function samePrintedCode(a, b) {
    return a === b || /^[0-9 -]+$/.test(a) && /^[0-9 -]+$/.test(b) && voucherKey(a) === voucherKey(b);
  }
  async function scanSymbols(pixels, failures) {
    let hit, second, reader;
    try {
      if (!window.VoucherReader) await boundedRead(script("scan"));
      hit = await boundedRead(window.VoucherReader.scan(pixels));
    } catch {
      failures.push("\u05E7\u05D5\u05E8\u05D0 \u05D4\u05D1\u05E8\u05E7\u05D5\u05D3\u05D9\u05DD \u05DC\u05D0 \u05D6\u05DE\u05D9\u05DF. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3 \u05DE\u05D5\u05DC \u05D4\u05DE\u05E7\u05D5\u05E8.");
    }
    if (hit?.multiple || hit?.unsupported) return hit;
    try {
      reader = await boundedRead(voucherQR());
      second = reader.read(pixels);
    } catch {
      failures.push("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05D4\u05D9\u05D4 \u05DC\u05D4\u05E9\u05DC\u05D9\u05DD \u05D0\u05EA \u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05BEQR.");
    }
    if (hit?.code && second?.code && hit.code !== second.code)
      return { multiple: true };
    const result = hit || second;
    if (!result?.grid) return result;
    for (const grid of new Set([result.grid, second?.grid].filter(Boolean))) {
      try {
        reader.draw(document.createElement("canvas"), result.code, grid);
        return {
          ...result,
          grid,
          corroborated: !!hit && hit.grid === second?.grid
        };
      } catch {
      }
    }
    failures.push(
      "\u05D4\u05BEQR \u05DC\u05D0 \u05E2\u05D1\u05E8 \u05D1\u05D3\u05D9\u05E7\u05D4 \u05D5\u05DC\u05D0 \u05D9\u05D9\u05E9\u05DE\u05E8. \u05E0\u05E1\u05D5 \u05E6\u05D9\u05DC\u05D5\u05DD \u05E0\u05D5\u05E1\u05E3 \u05D0\u05D5 \u05E9\u05DE\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3 \u05D1\u05DC\u05D1\u05D3."
    );
    return { code: result.code, format: result.format, noGrid: true };
  }
  async function scanCouponImage(file, status, active) {
    if (!file || !/^image\/(?:png|jpeg|jpg|webp|heic|heif|avif|gif|bmp)$/i.test(
      file.type || ""
    ) && !(file.type === "" && /\.(?:png|jpe?g|webp|heic|heif|avif)$/i.test(file.name)))
      throw Error("\u05D1\u05D7\u05E8\u05D5 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D0\u05D5 \u05E6\u05D9\u05DC\u05D5\u05DD \u05DE\u05E1\u05DA \u05D1\u05E4\u05D5\u05E8\u05DE\u05D8 \u05E0\u05EA\u05DE\u05DA.");
    if (file.size > 20 * 1024 * 1024)
      throw Error("\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D2\u05D3\u05D5\u05DC\u05D4 \u05DE\u05D3\u05D9. \u05D1\u05D7\u05E8\u05D5 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05E2\u05D3 20 \u05DE\u05F4\u05D1.");
    const url = URL.createObjectURL(file);
    const img = new Image();
    const canvas = document.createElement("canvas");
    let reviewed = false;
    try {
      try {
        img.src = url;
        await img.decode();
      } catch {
        throw Error("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4. \u05E0\u05E1\u05D5 \u05E6\u05D9\u05DC\u05D5\u05DD \u05DE\u05E1\u05DA \u05D1\u05E4\u05D5\u05E8\u05DE\u05D8 PNG \u05D0\u05D5 JPG.");
      }
      if (!active()) return;
      const w = img.naturalWidth, h = img.naturalHeight;
      const scale = Math.min(
        1,
        3e3 / Math.max(w, h),
        Math.sqrt(4e6 / (w * h))
      );
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const failures = [];
      const qr = await scanSymbols(
        ctx.getImageData(0, 0, canvas.width, canvas.height),
        failures
      );
      if (!active()) return;
      status.textContent = qr?.code ? "\u05E0\u05DE\u05E6\u05D0 \u05E7\u05D5\u05D3, \u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05D0\u05EA \u05E4\u05E8\u05D8\u05D9 \u05D4\u05E9\u05D5\u05D1\u05E8\u2026" : "\u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4\u2026";
      let data2;
      try {
        data2 = await ocr(canvas, 6, true, (first) => {
          if (!active() || qr?.multiple || qr?.unsupported) return false;
          if (qr?.code && !/^\d{12,20}$/.test(qr.code)) return false;
          if (printedNumbers(first.text || "", first.tsv).length || parseVoucher(first.text || "").x.code)
            return false;
          status.textContent = "\u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05E9\u05D5\u05D1 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05DE\u05D5\u05D3\u05E4\u05E1\u2026";
          if (qr?.position && w > h) {
            const { topRight, bottomRight } = qr.position;
            const size = bottomRight.y - topRight.y;
            const left = topRight.x;
            const top = Math.max(0, Math.floor(topRight.y - size * 0.2));
            if (size > 0 && canvas.width - left > 3 * size)
              return {
                rectangle: {
                  left,
                  top,
                  width: Math.min(canvas.width - left, Math.floor(5.5 * size)),
                  height: Math.min(canvas.height - top, Math.floor(1.45 * size))
                }
              };
          }
          return {};
        });
      } catch {
        failures.push("\u05E7\u05E8\u05D9\u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05DC\u05D0 \u05D4\u05E6\u05DC\u05D9\u05D7\u05D4. \u05D4\u05E9\u05DC\u05D9\u05DE\u05D5 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05D9\u05D3\u05E0\u05D9\u05EA.");
      }
      if (active()) {
        const extra = data2?.sparse ? printedNumbers(data2.sparse.text || "", data2.sparse.tsv) : [];
        const text = [data2?.text, ...extra].filter(Boolean).join("\n");
        const result = voucherFromScan(text, qr, failures, data2?.tsv);
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4 \u05DC\u05D1\u05D3\u05D9\u05E7\u05D4");
        reviewed = true;
        return { ...result, preview: canvas };
      }
    } finally {
      URL.revokeObjectURL(url);
      img.removeAttribute("src");
      if (!reviewed) canvas.width = canvas.height = 0;
    }
  }
  function bindCouponScan(box) {
    const picker2 = $("#coupon-photo"), choose = $("#choose-photo"), status = $("#scan-status");
    const sheet = box.closest(".wallet-sheet");
    const active = () => box.isConnected && dlg.open && !dlg.classList.contains("leaving") && tab === "coupons";
    const scan = async (file) => {
      if (!file || !active() || sheet.hasAttribute("aria-busy")) return;
      sheet.setAttribute("aria-busy", "true");
      $("#voucher-error").textContent = "";
      const controls = [...sheet.querySelectorAll("button,textarea")];
      controls.forEach((el) => el.disabled = true);
      status.textContent = "\u05DE\u05D7\u05E4\u05E9\u05D9\u05DD QR \u05D0\u05D5 \u05D1\u05E8\u05E7\u05D5\u05D3 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4\u2026";
      try {
        const scan2 = await scanCouponImage(file, status, active);
        if (scan2 && active()) {
          voucherForm(scan2.x, null, scan2.relative, scan2);
          $("#scan-original").append(scan2.preview);
        }
      } catch (e) {
        if (active())
          voucherError(
            /^[א-ת]/.test(e.message) ? e.message : "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E1\u05E8\u05D5\u05E7 \u05D0\u05EA \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4. \u05E0\u05E1\u05D5 \u05E6\u05D9\u05DC\u05D5\u05DD \u05DE\u05E1\u05DA \u05D0\u05D7\u05E8."
          );
      } finally {
        sheet.removeAttribute("aria-busy");
        controls.forEach((el) => el.disabled = false);
        status.textContent = "";
        picker2.value = "";
      }
    };
    choose.onclick = () => picker2.click();
    picker2.onchange = () => scan(picker2.files[0]);
    sheet.ondragover = (e) => {
      if (e.dataTransfer?.types.includes("Files")) e.preventDefault();
    };
    sheet.ondrop = (e) => {
      if (!e.dataTransfer?.files.length) return;
      e.preventDefault();
      if (e.dataTransfer.files.length > 1)
        return voucherError("\u05D1\u05D7\u05E8\u05D5 \u05E6\u05D9\u05DC\u05D5\u05DD \u05E9\u05DC \u05E9\u05D5\u05D1\u05E8 \u05D0\u05D7\u05D3 \u05D1\u05DB\u05DC \u05E4\u05E2\u05DD.");
      scan(e.dataTransfer.files[0]);
    };
    return scan;
  }
  function scanReview(scan) {
    const label2 = scan.qr && scan.x.qrGrid ? "\u05E7\u05D5\u05D3 \u05D4\u05BEQR \u05E0\u05E7\u05E8\u05D0" : scan.barcode ? "\u05D4\u05D1\u05E8\u05E7\u05D5\u05D3 \u05E0\u05E7\u05E8\u05D0" : "\u05D1\u05D3\u05D9\u05E7\u05EA \u05E4\u05E8\u05D8\u05D9 \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4";
    return `<div class="scan-review tip">
  <strong>${icon(scan.qr ? "qr-code" : "image", 18)}${label2}</strong>
  ${scan.x.qrGrid ? '<div id="scan-qr-preview"></div>' : ""}
  ${scan.checked ? "<small>\u05D4\u05E7\u05D5\u05D3 \u05EA\u05D5\u05D0\u05DD \u05DC\u05DE\u05E1\u05E4\u05E8 \u05D4\u05DE\u05D5\u05D3\u05E4\u05E1.</small>" : scan.corroborated ? "<small>\u05E9\u05E0\u05D9 \u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05D6\u05D9\u05D4\u05D5 QR \u05D6\u05D4\u05D4.</small>" : ""}
  <small>\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3, \u05D4\u05D4\u05D8\u05D1\u05D4 \u05D5\u05D4\u05EA\u05D5\u05E7\u05E3 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05E9\u05DE\u05D9\u05E8\u05D4. \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05DC\u05D0 \u05EA\u05D9\u05E9\u05DE\u05E8.</small>
  ${scan.notes.map((n) => `<small class="bad">${esc(n)}</small>`).join("")}
  <details><summary>\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4 \u05DC\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9\u05EA</summary><div id="scan-original"></div></details>
  ${scan.text ? `<details><summary>\u05D4\u05D8\u05E7\u05E1\u05D8 \u05E9\u05D6\u05D5\u05D4\u05D4</summary><p dir="auto">${esc(scan.text)}</p></details>` : ""}
  </div>`;
  }
  async function showVoucherQR(target, code, grid) {
    target.innerHTML = '<div class="skeleton-qr" role="status" aria-label="\u05D8\u05D5\u05E2\u05E0\u05D9\u05DD QR"><i class="skeleton"></i></div>';
    try {
      const reader = await boundedRead(voucherQR());
      if (!target.isConnected || document.hidden || !dlg.open) return;
      const canvas = document.createElement("canvas");
      reader.draw(canvas, code, grid);
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", "\u05E7\u05D5\u05D3 \u05D4\u05BEQR \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9 \u05DC\u05DE\u05D9\u05DE\u05D5\u05E9");
      target.replaceChildren(canvas);
      if (target.id === "voucher-qr")
        canvas.scrollIntoView?.({ block: "nearest" });
    } catch {
      if (!target.isConnected || document.hidden || !dlg.open) return;
      target.innerHTML = '<small role="status">\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05D4\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05BEQR. \u05D4\u05E7\u05D5\u05D3 \u05D6\u05DE\u05D9\u05DF \u05DC\u05D4\u05E2\u05EA\u05E7\u05D4.</small><button type="button" class="link">\u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05E0\u05D5\u05E1\u05E3</button>';
      target.querySelector("button").onclick = () => showVoucherQR(target, code, grid);
    }
  }
  var walletRows = null;
  var walletTab = "available";
  var walletFind = "";
  var walletOwner = "all";
  var walletBusy = false;
  var walletSeq = 0;
  var walletRead = null;
  var walletError = false;
  var financeTab = "home";
  var revealTimer;
  var walletTabs = { available: "\u05D6\u05DE\u05D9\u05E0\u05D9\u05DD", used: "\u05DE\u05D5\u05DE\u05E9\u05D5", expired: "\u05E4\u05D2 \u05EA\u05D5\u05E7\u05E3" };
  function spaceIcon(name) {
    if (name === "remote") return tvMark;
    const green = name === "finance";
    return `<svg class="space-icon" aria-hidden="true" viewBox="0 0 128 128">
 <rect width="128" height="128" rx="31" fill="${green ? "#123e32" : "#38225d"}"/>
 <path d="M74 42A31 31 0 1 0 76 87V66H56M97 62V93" stroke="${green ? "#88f2b5" : "#e0c3ff"}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
 ${green ? '<path fill="#72ecab" d="M84 49V38h7v11zm10 0V31h7v18zm10 0V23h7v26z"/>' : '<g transform="rotate(-16 98 37)"><path fill="#ffa8cd" d="M82 26h32v8a4 4 0 0 0 0 8v7H82v-7a4 4 0 0 0 0-8z"/><path d="M103 28v19" stroke="#38225d" stroke-width="3" stroke-dasharray="4 3"/></g>'}
 </svg>`;
  }
  var spaceBrand = (name) => name === "remote" ? btn("tvMenu", tvMark + '<strong dir="ltr">Remote</strong>', "brand space-brand", "Remote \xB7 \u05D1\u05D7\u05D9\u05E8\u05EA \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4") : btn(
    name === "finance" ? "financeHome" : "walletHome",
    spaceIcon(name) + '<strong dir="ltr">' + (name === "finance" ? "Finance" : "Coupons") + "</strong>",
    "brand space-brand",
    name === "finance" ? "Finance \xB7 \u05E8\u05E2\u05E0\u05D5\u05DF \u05D5\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D1\u05D9\u05EA \u05D1\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9" : "Coupons \xB7 \u05E8\u05E2\u05E0\u05D5\u05DF \u05D5\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05DE\u05D9\u05E0\u05D9\u05DD"
  );
  var spaceLauncher = () => btn(
    "spaces",
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">' + Array.from(
      { length: 9 },
      (_, i) => `<circle cx="${5 + i % 3 * 7}" cy="${5 + Math.floor(i / 3) * 7}" r="2" fill="currentColor"/>`
    ).join("") + "</svg>",
    "ib glass spaces-toggle",
    "\u05D4\u05DE\u05E8\u05D7\u05D1\u05D9\u05DD \u05E9\u05DC Galidan"
  );
  function spaceTiles(active = "") {
    const tile = (key, name, subtitle) => {
      const current = active === key;
      return `<button type="button" class="space-tile ${key}" data-a="space:${key}" ${current ? 'aria-current="true"' : ""}>${current ? '<span class="space-tick">' + icon("check", 15) + "</span>" : ""}${spaceIcon(key)}<strong dir="ltr">${name}</strong><small>${subtitle}</small></button>`;
    };
    return `<div class="space-grid">${tile("finance", "Finance", "\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D5\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA")}${tile("coupons", "Coupons", "\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05D5\u05E9\u05D5\u05D1\u05E8\u05D9\u05DD")}${tile("remote", "Remote", "\u05E9\u05DC\u05D8 \u05DC\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4")}</div>`;
  }
  function spaces() {
    modal(
      "\u05D4\u05DE\u05E8\u05D7\u05D1\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5",
      spaceTiles(["coupons", "remote"].includes(tab) ? tab : "finance") + `<div class="space-sign">${symbol} Galidan</div>`
    );
  }
  function clearWallet() {
    walletSeq++;
    walletRows = null;
    walletFind = "";
    walletOwner = "all";
    walletTab = "available";
    walletError = false;
    concealCoupon();
  }
  function walletAction(a, k) {
    if (a === "spaces") {
      spaces();
      return true;
    }
    if (a === "space") {
      if (k === tab) {
        closeModal();
        return true;
      }
      if (tab === "remote") leaveRemote();
      if (!["coupons", "remote", "spaces"].includes(tab)) financeTab = tab;
      if (k === "remote") {
        go("remote");
        openRemote();
      } else if (k === "coupons") {
        clearWallet();
        go("coupons");
        refreshWallet(true);
      } else if (k === "finance" && ["coupons", "remote", "spaces"].includes(tab)) {
        if (hosted && !state.rev) {
          clearWallet();
          tab = "home";
          welcome();
        } else if (tab === "spaces") go("home");
        else {
          closeModal();
          clearWallet();
          tab = financeTab;
          render();
          window.scrollTo(0, 0);
        }
      } else closeModal();
      return true;
    }
    if (tab !== "coupons") return false;
    switch (a) {
      case "settings":
        modal(
          "\u05D4\u05D0\u05E8\u05E0\u05E7 \u05D4\u05DE\u05E9\u05D5\u05EA\u05E3",
          `<div class="settings-content"><div class="settings-context"><strong>${hosted ? accountCaption() : "\u05EA\u05E6\u05D5\u05D2\u05D4 \u05DE\u05E7\u05D5\u05DE\u05D9\u05EA"}</strong>
      <p>${couponRemote() ? "\u05D4\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05D6\u05DE\u05D9\u05E0\u05D9\u05DD \u05DC\u05E2\u05D9\u05D3\u05DF \u05D5\u05DC\u05D2\u05DC. \u05D4\u05DD \u05E0\u05E9\u05DE\u05E8\u05D9\u05DD \u05D1\u05E0\u05E4\u05E8\u05D3 \u05DE\u05D4\u05D2\u05D9\u05D1\u05D5\u05D9\u05D9\u05DD \u05E9\u05DC Finance." : "\u05D4\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05D1\u05EA\u05E6\u05D5\u05D2\u05D4 \u05D4\u05D6\u05D5 \u05D6\u05DE\u05E0\u05D9\u05D9\u05DD \u05D1\u05DC\u05D1\u05D3."}</p></div>
      <section class="setting-group">${hosted ? passkeyRow() : ""}${settingRow("help", "circle-help", "\u05D0\u05D9\u05DA \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD?")}${settingRow("spaces", "layers", "\u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E8\u05D7\u05D1")}</section>
      ${hosted ? btn("logout", icon("log-out", 18) + "\u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05D4\u05D7\u05E9\u05D1\u05D5\u05DF", "settings-logout") : ""}</div>`
        );
        break;
      case "walletTab":
        walletTab = k;
        paintWallet();
        window.scrollTo(0, 0);
        break;
      case "walletReload": {
        if (walletBusy) break;
        resetRefreshView();
        const button = $('footer [data-a="walletReload"]');
        if (button && !button.disabled) {
          const original = button.innerHTML;
          button.disabled = true;
          button.innerHTML = spin + "\u05E8\u05E2\u05E0\u05D5\u05DF";
          Promise.resolve(refreshWallet(true)).finally(() => {
            button.innerHTML = original;
            button.disabled = false;
          });
        }
        break;
      }
      case "walletAdd":
        addVoucher();
        break;
      case "walletView":
        openVoucher(k);
        break;
      case "help":
        modal(
          "\u05D0\u05D9\u05DA \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD?",
          `<div class="stack"><p>\u05D4\u05D3\u05D1\u05D9\u05E7\u05D5 \u05D4\u05D5\u05D3\u05E2\u05D4, \u05D1\u05D7\u05E8\u05D5 \u05E6\u05D9\u05DC\u05D5\u05DD \u05DE\u05E1\u05DA \u05D0\u05D5 \u05D4\u05D6\u05D9\u05E0\u05D5 \u05E4\u05E8\u05D8\u05D9\u05DD \u05D9\u05D3\u05E0\u05D9\u05EA. \u05D4\u05D5\u05D3\u05E2\u05D4 \u05DE\u05DC\u05D0\u05D4 \u05EA\u05EA\u05D5\u05D5\u05E1\u05E3 \u05DE\u05D9\u05D3. \u05D1\u05E1\u05E8\u05D9\u05E7\u05EA \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05D5\u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D4\u05D5\u05E1\u05E4\u05D4.</p><p>\u05D1\u05E7\u05D5\u05E4\u05D4, \u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05D4\u05E9\u05D5\u05D1\u05E8 \u05D5\u05D4\u05E6\u05D9\u05D2\u05D5 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD. \u05D0\u05DD \u05E1\u05E8\u05E7\u05EA\u05DD QR, \u05D4\u05D5\u05D0 \u05D9\u05D5\u05E4\u05D9\u05E2 \u05E8\u05D0\u05E9\u05D5\u05DF \u05D5\u05DE\u05EA\u05D7\u05EA\u05D9\u05D5 \u05D4\u05E7\u05D5\u05D3 \u05DC\u05D4\u05E2\u05EA\u05E7\u05D4. \u05D0\u05D7\u05E8\u05D9 \u05D4\u05E8\u05DB\u05D9\u05E9\u05D4 \u05E8\u05E9\u05DE\u05D5 \u05DB\u05DE\u05D4 \u05E0\u05D9\u05E6\u05DC\u05EA\u05DD. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D8\u05DC \u05D0\u05EA \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9 \u05D4\u05D0\u05D7\u05E8\u05D5\u05DF.</p><p>\u05D4\u05D9\u05EA\u05E8\u05D4 \u05DE\u05EA\u05E2\u05D3\u05DB\u05E0\u05EA \u05DC\u05E4\u05D9 \u05DE\u05D4 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05DD \u05DB\u05D0\u05DF. \u05D0\u05D9\u05DF \u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05D1\u05D9\u05EA \u05D4\u05E2\u05E1\u05E7 \u05D0\u05D5 \u05E8\u05D9\u05E9\u05D5\u05DD \u05D4\u05D5\u05E6\u05D0\u05D4 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9.</p>${btn("close", "\u05D4\u05D1\u05E0\u05EA\u05D9", "primary pill")}</div>`
        );
        break;
      default:
        return false;
    }
    return true;
  }
  function couponBadge() {
    return `<div class="coupon-badge" role="img" aria-label="\u05E2\u05D9\u05D3\u05DF, \u05D2\u05DC, \u05D1\u05D0\u05E0\u05D4, \u05D8\u05D9\u05DE\u05D5\u05DF, \u05D1\u05DC \u05D5\u05DE\u05D9\u05DC\u05E7\u05D9 \u05E2\u05DD \u05E9\u05D5\u05D1\u05E8 \u05E1\u05D2\u05D5\u05DC \u05D5\u05D6\u05D4\u05D5\u05D1">
  ${portrait("together", "couple")}${portrait("bana", "pup")}${portrait("milkey", "kitten")}
  <svg aria-hidden="true" viewBox="0 0 124 76" shape-rendering="crispEdges">
    <path fill="#9b78c4" opacity=".24" d="M25 69h74v1h8v3h-8v1H25v-1h-8v-3h8z"/>
    <path fill="#392548" d="M23 31h52v2h4v-2h22v2h2v2h2v11h-3v2h-2v5h2v2h3v11h-2v2h-2v2H79v-2h-4v2H23v-2h-2v-2h-2V55h3v-2h2v-5h-2v-2h-3V35h2v-2h2z"/>
    <path fill="#6a39a4" d="M23 33h51v2h3v31h-3v2H23v-2h-2v-9h2v-2h3v-9h-3v-2h-2v-9h2z"/>
    <path fill="#a772ed" d="M23 33h51v2h3v28h-3v2H23v-2h-2v-6h2v-2h3v-9h-3v-2h-2v-9h2z"/>
    <path fill="#bd92ff" d="M23 35h23v2h-2v3h-3v4h-3v3h-3v3h-3v4h-3v3h-5v-2h2v-9h-3v-2h-2v-9zM50 35h6v2h-3v3h-3v3h-3v3h-6v-2h3v-3h3v-3h3z"/>
    <path fill="#efdbff" d="M23 33h51v2H23v9h-2v-9h2zM23 57h3v-2h2v3h-3v2h-2z"/>
    <path fill="#eb863f" d="M78 35h2v-2h21v2h2v9h-2v2h-3v9h3v2h2v9h-2v2H80v-2h-2z"/>
    <path fill="#ffcc58" d="M78 35h2v-2h21v2h2v9h-2v2h-3v9h3v2h2v6h-2v2H80v-2h-2z"/>
    <path fill="#fff3ac" d="M80 33h21v2H80zm19 2h2v8h-2zM80 37h15v3H80z"/>
    <path fill="#513460" d="M76 35h2v4h-2zm0 7h2v4h-2zm0 7h2v4h-2zm0 7h2v4h-2zm0 7h2v3h-2zM82 42h2v16h-2zm4 0h1v16h-1zm3 0h3v16h-3zm5 0h1v16h-1zM82 60h6v2h-6zm8 0h5v2h-5z"/>
    <path fill="#713f9e" d="M41 41h9v9h-9zm13 13h9v9h-9zm14-12h2v15h-2zM33 42h2v15h-2z"/>
    <path fill="#fff6d8" fill-rule="evenodd" d="M41 39h9v9h-9zm3 3v3h3v-3zM54 52h9v9h-9zm3 3v3h3v-3zM59 39h4v3h-3v3h-3v3h-3v3h-3v3h-3v4h-3v3h-4v-4h3v-3h3v-3h3v-3h3v-3h3v-3h3z"/>
    <path fill="#ffe080" d="M32 46h2v3h3v2h-3v3h-2v-3h-3v-2h3zM68 45h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/>
    <path fill="#e99a37" d="M8 16h2v4h3v2h-3v4H8v-4H5v-2h3zM112 5h2v5h4v2h-4v5h-2v-5h-4v-2h4zM30 4h3v3h-3zM115 62h3v3h-3z"/>
    <path fill="#fff5a9" d="M8 18h2v4H8zM112 8h2v4h-2z"/>
  </svg>
  ${portrait("timon", "left-cat")}${portrait("belle", "right-cat")}
  </div>`;
  }
  function couponIcon(state2) {
    const { paper, shade, light: light2, glyph } = {
      available: {
        paper: "#a772ed",
        shade: "#693ca5",
        light: "#e9cfff",
        glyph: `<path fill="#fff5ce" d="M5 10h4v4H5zm7 7h4v4h-4zM14 10h2v2h-2v2h-2v2h-2v2H8v2H5v-2h2v-2h2v-2h2v-2h3z"/>
       <path fill="#cb722a" d="M7 1h2v2h2v2H9v2H7V5H5V3h2zM24 25h2v2h-2z"/>
       <path fill="#ffda61" d="M7 2h2v3H7zM6 3h4v1H6z"/>`
      },
      used: {
        paper: "#48bd96",
        shade: "#237967",
        light: "#b3f6c6",
        glyph: `<path fill="#1e6a58" d="M5 15h3v2h2v-2h2v-2h2v-2h3v4h-2v2h-2v2h-2v2H8v-2H6v-2H5z"/>
       <path fill="#fffce1" d="M5 14h3v2h2v-2h2v-2h2v-2h3v3h-2v2h-2v2h-2v2H8v-2H6v-1H5z"/>`
      },
      expired: {
        paper: "#ed9485",
        shade: "#b95760",
        light: "#ffd7b7",
        glyph: `<path fill="#63354a" d="M5 9h11v2h-1v2h-2v2h-1v1h1v2h2v2h1v2H5v-2h1v-2h2v-2h1v-1H8v-2H6v-2H5z"/>
       <path fill="#fff7da" d="M8 11h5v2h-2v2h-1v-2H8zm2 5h1v2h2v2H8v-2h2z"/>
       <path fill="#ffbd50" d="M9 12h3v1H9zm0 7h3v1H9z"/>`
      }
    }[state2];
    return `<svg class="pixel coupon-icon" viewBox="0 0 30 30" shape-rendering="crispEdges" aria-hidden="true">
   <path fill="#392548" d="M3 6h15v1h2V6h7v1h2v7h-2v3h2v6h-2v2h-7v-1h-2v1H3v-2H1v-6h2v-3H1V8h2z"/>
   <path fill="${shade}" d="M3 8h15v15H3v-5h2v-5H3z"/>
   <path fill="${paper}" d="M3 8h15v13H3v-3h2v-5H3z"/>
   <path fill="${light2}" d="M3 8h15v1H4v3H3zm0 10h2v1H3z"/>
   <path fill="#ed8739" d="M20 8h7v5h-2v5h2v5h-7z"/>
   <path fill="#ffcb58" d="M20 8h7v5h-2v5h2v3h-7zM18 10h2v2h-2zm0 5h2v2h-2zm0 5h2v2h-2z"/>
   <path fill="#fff1a7" d="M20 8h7v1h-7z"/>
   <path fill="#663b50" d="M22 11h2v1h-2zm0 3h2v1h-2zm0 2h2v3h-2z"/>
   ${glyph}</svg>`;
  }
  var couponAmount = (cents2) => `<bdi dir="ltr" class="num">${money(cents2)}</bdi>`;
  function walletNav() {
    return spaceNav(
      "wallet-tabs",
      "\u05DE\u05E6\u05D1 \u05D4\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD",
      Object.entries(walletTabs).map(([k, n]) => ({
        action: "walletTab:" + k,
        artwork: couponIcon(k),
        title: `<span>${n} <small></small></span>`
      })),
      Object.keys(walletTabs).indexOf(walletTab)
    );
  }
  function updateWalletNav(rows2, day2) {
    const bar = $("#wallet-tabs"), buttons = [...bar.querySelectorAll("button")];
    const from = buttons.findIndex((b) => b.classList.contains("active"));
    const to = Object.keys(walletTabs).indexOf(walletTab);
    if (from !== to) {
      bar.classList.remove("landed");
      bar.querySelector(".lens").outerHTML = lens(to, from, buttons.length);
    }
    buttons.forEach((b, i) => {
      const k = Object.keys(walletTabs)[i];
      b.classList.toggle("active", i === to);
      b.setAttribute("aria-pressed", String(i === to));
      const count = b.querySelector("small");
      const text = walletRows ? String(rows2.filter((x) => voucherState(x, day2) === k).length) : "";
      if (count.textContent !== text) count.textContent = text;
    });
  }
  function renderWallet() {
    $("#app").innerHTML = spaceHeader("coupons", walletNav(), "\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05D0\u05E8\u05E0\u05E7") + `<main class="wrap wallet" data-screen="coupons">
 ${couponRemote() ? "" : '<p class="warning">\u05EA\u05E6\u05D5\u05D2\u05D4 \u05D6\u05DE\u05E0\u05D9\u05EA \u05D1\u05DC\u05D1\u05D3 \xB7 \u05D4\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05D1\u05D3\u05D5\u05D2\u05DE\u05D4 \u05E0\u05DE\u05D7\u05E7\u05D9\u05DD \u05D1\u05E1\u05D2\u05D9\u05E8\u05EA \u05D4\u05D7\u05DC\u05D5\u05DF.</p>'}
 <div class="toolbar"><h1>\u05D4\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5</h1>${quickButton("walletAdd", "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E7\u05D5\u05E4\u05D5\u05DF")}</div>
 <div class="content">
 <section id="wallet-summary" class="wallet-hero"><div class="wallet-total"></div>${couponBadge()}</section>
 <div class="wallet-filter flex">${searchBox("wallet-query", "\u05D7\u05D9\u05E4\u05D5\u05E9 \u05DC\u05E4\u05D9 \u05E2\u05E1\u05E7 \u05D0\u05D5 \u05D4\u05D8\u05D1\u05D4", walletFind, "wallet-search")}
 <select aria-label="\u05E9\u05D9\u05D5\u05DA \u05D4\u05E7\u05D5\u05E4\u05D5\u05DF" id="wallet-owner">${opt("all", "\u05DB\u05D5\u05DC\u05DD", walletOwner) + options(people, walletOwner)}</select></div>
 <div id="wallet-list"></div></div>
 <footer>${btn("walletReload", icon("refresh-cw", 15) + "\u05E8\u05E2\u05E0\u05D5\u05DF", "link")}<span id="wallet-status" role="status"></span></footer>
 </main>`;
    $(".wallet-search input").oninput = (e) => {
      walletFind = e.target.value;
      paintWallet();
    };
    $("#wallet-owner").onchange = (e) => {
      walletOwner = e.target.value;
      paintWallet();
    };
    paintWallet();
  }
  var walletContent = /* @__PURE__ */ new WeakMap();
  function setWalletContent(target, html) {
    if (walletContent.get(target) === html) return;
    const focus = target.contains(document.activeElement) ? document.activeElement.dataset.a : null;
    target.innerHTML = html;
    walletContent.set(target, html);
    if (focus)
      Array.from(target.querySelectorAll("button")).find((b) => b.dataset.a === focus)?.focus({ preventScroll: true });
  }
  function paintWallet() {
    if (!$("#wallet-list")) return;
    const day2 = today(), rows2 = walletRows || [], active = rows2.filter((x) => voucherState(x, day2) === "available");
    const sumLeft = sum(active, (x) => x.value - x.spent), benefits = active.filter((x) => !x.value).length;
    const soon = active.filter(
      (x) => x.expires && Date.parse(x.expires) - Date.parse(day2) <= 30 * 864e5
    ).length;
    updateWalletNav(rows2, day2);
    const ledger = $("#wallet-summary .wallet-total");
    const description = !walletRows ? "" : !rows2.length ? "\u05E9\u05D5\u05DE\u05E8\u05D9\u05DD \u05DB\u05D0\u05DF \u05E9\u05D5\u05D1\u05E8\u05D9\u05DD \u05D5\u05D4\u05D8\u05D1\u05D5\u05EA \u05DC\u05E9\u05E0\u05D9\u05DB\u05DD" : [
      active.length === 1 ? "\u05E7\u05D5\u05E4\u05D5\u05DF \u05D6\u05DE\u05D9\u05DF \u05D0\u05D7\u05D3" : active.length + "\xA0\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05D6\u05DE\u05D9\u05E0\u05D9\u05DD",
      benefits && (benefits === 1 ? "\u05D4\u05D8\u05D1\u05D4 \u05D0\u05D7\u05EA" : benefits + "\xA0\u05D4\u05D8\u05D1\u05D5\u05EA"),
      soon && (soon === 1 ? "\u05D0\u05D7\u05D3 \u05D9\u05E4\u05D5\u05D2 \u05D1\u05E7\u05E8\u05D5\u05D1" : soon + "\xA0\u05D9\u05E4\u05D5\u05D2\u05D5 \u05D1\u05E7\u05E8\u05D5\u05D1")
    ].filter(Boolean).join(" \xB7 ");
    const summary2 = `<div class="wallet-caption">\u05D9\u05EA\u05E8\u05EA \u05D4\u05E9\u05D5\u05D1\u05E8\u05D9\u05DD</div>
 <strong>${walletRows ? couponAmount(sumLeft) : "\u2014"}</strong>
 <p>${description}</p>`;
    const heading2 = {
      available: "\u05D4\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5",
      used: "\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05E9\u05DE\u05D5\u05DE\u05E9\u05D5",
      expired: "\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05E9\u05E4\u05D2 \u05EA\u05D5\u05E7\u05E4\u05DD"
    };
    $(".wallet .toolbar h1").textContent = heading2[walletTab];
    $("#wallet-summary").hidden = walletTab !== "available";
    const waiting = !walletRows && !walletError;
    setWalletContent(
      ledger,
      waiting ? `<div class="skeleton-total">${ghost("58%")}${ghost("78%", 30)}${ghost("94%")}</div>` : summary2
    );
    const selected = rows2.filter(
      (x) => voucherState(x, day2) === walletTab && (walletOwner === "all" || x.owner === +walletOwner) && norm([x.merchant, x.title, x.issuer].join(" ")).includes(
        norm(walletFind)
      )
    );
    if (walletTab !== "used")
      selected.sort(
        (a, b) => (a.expires || "9999").localeCompare(b.expires || "9999") * (walletTab === "expired" ? -1 : 1)
      );
    const emptyWallet = (title, desc, action = "") => `<section class="card wallet-blank">${icon("ticket", 30)}<h2>${title}</h2><p>${desc}</p>${action}</section>`;
    const list = walletError && !walletRows ? emptyWallet(
      "\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05E8\u05E2\u05E0\u05DF \u05D0\u05EA \u05D4\u05D0\u05E8\u05E0\u05E7",
      "\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1.",
      btn("walletReload", "\u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05E0\u05D5\u05E1\u05E3", "link")
    ) : !walletRows ? skeletonRows(4, true) : selected.length ? selected.map((x) => walletCard(x, day2)).join("") : walletFind || walletOwner !== "all" ? emptyWallet("\u05D0\u05D9\u05DF \u05EA\u05D5\u05E6\u05D0\u05D5\u05EA", "\u05E0\u05E1\u05D5 \u05E9\u05DD \u05D0\u05D7\u05E8 \u05D0\u05D5 \u05E9\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E1\u05D9\u05E0\u05D5\u05DF.") : walletTab === "used" ? emptyWallet(
      "\u05E2\u05D3\u05D9\u05D9\u05DF \u05D0\u05D9\u05DF \u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05E9\u05DE\u05D5\u05DE\u05E9\u05D5",
      "\u05DB\u05D0\u05DF \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05E9\u05E0\u05D5\u05E6\u05DC\u05D5 \u05D1\u05DE\u05DC\u05D5\u05D0\u05DD."
    ) : walletTab === "expired" ? emptyWallet(
      "\u05D0\u05D9\u05DF \u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05E9\u05E4\u05D2 \u05EA\u05D5\u05E7\u05E4\u05DD",
      "\u05DB\u05D0\u05DF \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05E9\u05D5\u05D1\u05E8\u05D9\u05DD \u05E9\u05E2\u05D1\u05E8 \u05DE\u05D5\u05E2\u05D3 \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9 \u05E9\u05DC\u05D4\u05DD."
    ) : emptyWallet(
      rows2.length ? "\u05D0\u05D9\u05DF \u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD \u05D6\u05DE\u05D9\u05E0\u05D9\u05DD" : "\u05D4\u05E7\u05D5\u05E4\u05D5\u05DF \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05E9\u05DC\u05DB\u05DD",
      "\u05D4\u05D3\u05D1\u05D9\u05E7\u05D5 \u05D4\u05D5\u05D3\u05E2\u05D4, \u05E1\u05E8\u05E7\u05D5 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D0\u05D5 \u05D4\u05E7\u05DC\u05D9\u05D3\u05D5 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD.",
      btn(
        "walletAdd",
        icon("clipboard-paste", 18) + "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E7\u05D5\u05E4\u05D5\u05DF",
        "pill glass"
      )
    );
    const container = $("#wallet-list");
    container.setAttribute("aria-busy", String(waiting));
    if (container.querySelector(".skeleton-row") && !waiting) {
      container.setAttribute("data-loaded", "");
      setTimeout(() => container.removeAttribute("data-loaded"), 300);
    }
    setWalletContent(container, list);
    $("#wallet-status").textContent = walletError ? "\u05DC\u05D0 \u05DE\u05E1\u05D5\u05E0\u05DB\u05E8\u05DF" : !walletRows ? "\u05D8\u05D5\u05E2\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD\u2026" : couponRemote() ? "\u05DE\u05E9\u05D5\u05EA\u05E3 \u05DC\u05E2\u05D9\u05D3\u05DF \u05D5\u05DC\u05D2\u05DC" : "\u05DE\u05E6\u05D1 \u05D6\u05DE\u05E0\u05D9";
  }
  function walletCard(x, day2) {
    const left = x.value - x.spent;
    const partial = x.spent > 0 && left > 0;
    const date = x.expires ? (walletTab === "expired" ? "\u05E4\u05D2 \u05D1\u05BE" : "\u05E2\u05D3 ") + walletDate(x.expires) : "\u05DC\u05DC\u05D0 \u05EA\u05D0\u05E8\u05D9\u05DA \u05EA\u05E4\u05D5\u05D2\u05D4";
    const palette2 = [...x.merchant].reduce((a, c) => a + c.codePointAt(0), 0) % 5;
    const urgent = walletTab === "available" && x.expires && Date.parse(x.expires) - Date.parse(day2) <= 30 * 864e5;
    return btn(
      "walletView:" + x.id,
      `<span class="coupon-head"><span aria-hidden="true" class="circle shop-stamp shade-${palette2}">${esc(Array.from(x.merchant)[0])}</span>
 <span class="coupon-label"><strong dir="auto">${esc(x.merchant)}</strong><small>${esc(x.title || x.issuer || (x.value ? "\u05E9\u05D5\u05D1\u05E8 \u05DB\u05E1\u05E4\u05D9" : "\u05D4\u05D8\u05D1\u05D4 \u05D7\u05D3\u05BE\u05E4\u05E2\u05DE\u05D9\u05EA"))}</small></span>
 <span class="coupon-balance">${x.value ? couponAmount(walletTab === "used" ? x.value : left) : icon("ticket", 22)}${partial ? "<small>\u05DE\u05EA\u05D5\u05DA " + couponAmount(x.value) + "</small>" : ""}</span></span>
 <span class="coupon-foot"><span class="${urgent ? "urgent" : ""}">${icon(walletTab === "used" ? "circle-check" : "calendar-days", 15)}${walletTab === "used" ? "\u05DE\u05D5\u05DE\u05E9 \u05D1\u05DE\u05DC\u05D5\u05D0\u05D5" : date}</span><span>${people[x.owner]}${icon("chevron-left", 16)}</span></span>`,
      "card coupon-card"
    );
  }
  function refreshWallet(force = false) {
    if (!state || tab !== "coupons" || walletBusy || !force && dlg.open) return;
    if (walletRead && walletRead.seq === walletSeq) return walletRead.promise;
    const seq = ++walletSeq;
    const promise = readWalletList(seq).finally(() => {
      if (walletRead?.seq === seq) walletRead = null;
    });
    walletRead = { seq, promise };
    return promise;
  }
  async function readWalletList(seq) {
    try {
      const list = await boundedRead(walletCall("list"));
      if (seq !== walletSeq || !state || tab !== "coupons") return;
      if (!Array.isArray(list) || list.some((x) => !/^[-a-f0-9]{36}$/.test(x.id)))
        throw Error("invalid");
      walletRows = list;
      walletError = false;
    } catch (e) {
      if (seq !== walletSeq) return;
      if (e.message === "denied" && hosted) return leaveHousehold(true);
      walletError = true;
    }
    paintWallet();
    return !walletError;
  }
  function walletModal(title, body) {
    modal(title, '<div class="wallet-sheet stack">' + body + "</div>");
  }
  function concealCoupon() {
    clearTimeout(revealTimer);
    const box = $("#voucher-private");
    if (box) box.replaceChildren();
    const reveal = $("#reveal-voucher");
    if (reveal) reveal.hidden = false;
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) concealCoupon();
  });
  function voucherError(msg) {
    const error = $("#voucher-error");
    if (error) {
      error.textContent = msg;
      error.scrollIntoView?.({ block: "nearest" });
    } else toast(msg);
  }
  var walletAlert = '<small role="alert" id="voucher-error"></small>';
  async function mutateVoucher(op, row, payload, message, retry) {
    if (walletBusy || tab !== "coupons") return;
    walletBusy = true;
    walletSeq++;
    let confirmed = false;
    const sheet = $(".wallet-sheet");
    sheet?.setAttribute("inert", "");
    if ($("#voucher-error")) $("#voucher-error").innerHTML = spin + " \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD\u2026";
    try {
      const result = await walletCall(op, row, payload);
      if (!state || tab !== "coupons" || !sheet?.isConnected) return;
      if (result?.duplicate) {
        if (retry) retry();
        voucherError("\u05D4\u05E7\u05D5\u05D3 \u05D4\u05D6\u05D4 \u05DB\u05D1\u05E8 \u05E0\u05DE\u05E6\u05D0 \u05D1\u05D0\u05E8\u05E0\u05E7. \u05D4\u05E7\u05D5\u05E4\u05D5\u05DF \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8 \u05E9\u05D5\u05D1.");
        if (op === "save" && !row && payload.note?.includes("[galidan-qr-v1:")) {
          const scan = unpackVoucherQR(payload);
          if (scan.qrGrid) offerQRRepair(scan);
        }
        return;
      }
      confirmed = true;
      walletRows = null;
      walletBusy = false;
      closeModal();
      walletOwner = "all";
      walletFind = "";
      $(".wallet-search input").value = "";
      $("#wallet-owner").value = "all";
      walletTab = op === "delete" ? walletTab : "available";
      await refreshWallet(true);
      if (!state || tab !== "coupons") return;
      const saved2 = walletRows?.find((x) => x.id === result);
      if (saved2) {
        walletTab = voucherState(saved2);
        paintWallet();
      }
      toast(message);
    } catch (e) {
      if (e.message === "denied" && hosted) return leaveHousehold(true);
      if (!state || !sheet?.isConnected) return;
      if (e.message === "conflict") {
        walletBusy = false;
        walletModal(
          "\u05D4\u05E7\u05D5\u05E4\u05D5\u05DF \u05D4\u05E9\u05EA\u05E0\u05D4",
          "<p>\u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05E2\u05D5\u05D3\u05DB\u05E0\u05D5 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D0\u05D7\u05E8. \u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05D4\u05E7\u05D5\u05E4\u05D5\u05DF \u05DE\u05D7\u05D3\u05E9 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9.</p>" + btn("close", "\u05E1\u05D2\u05D9\u05E8\u05D4", "primary pill")
        );
        refreshWallet(true);
      } else {
        if (retry) retry();
        voucherError(
          "\u05D4\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D0\u05D5\u05E9\u05E8\u05D4. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05E0\u05D5\u05E1\u05E3."
        );
      }
    } finally {
      if (!confirmed) walletBusy = false;
      sheet?.removeAttribute("inert");
    }
  }
  function addVoucher() {
    walletModal(
      "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E7\u05D5\u05E4\u05D5\u05DF",
      `<p>\u05D4\u05D3\u05D1\u05D9\u05E7\u05D5 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D0\u05D5 \u05D8\u05E7\u05E1\u05D8 \u05E9\u05DC \u05E7\u05D5\u05E4\u05D5\u05DF \u05D0\u05D7\u05D3, \u05D0\u05D5 \u05D1\u05D7\u05E8\u05D5 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05DE\u05D4\u05DE\u05DB\u05E9\u05D9\u05E8.</p>
 <textarea id="coupon-message" autocomplete="off" rows="3" maxlength="6000" placeholder="\u05D4\u05D3\u05D1\u05D9\u05E7\u05D5 \u05DB\u05D0\u05DF \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D0\u05D5 \u05D8\u05E7\u05E1\u05D8 \u05E9\u05DC \u05E7\u05D5\u05E4\u05D5\u05DF\u2026" aria-label="\u05D4\u05D3\u05D1\u05E7\u05EA \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D0\u05D5 \u05D8\u05E7\u05E1\u05D8 \u05E9\u05DC \u05E7\u05D5\u05E4\u05D5\u05DF"></textarea>
 <small>\u05D4\u05D5\u05D3\u05E2\u05D4 \u05DE\u05DC\u05D0\u05D4 \u05EA\u05D9\u05E9\u05DE\u05E8 \u05DE\u05D9\u05D3 ${couponRemote() ? "\u05D1\u05D0\u05E8\u05E0\u05E7 \u05D4\u05DE\u05E9\u05D5\u05EA\u05E3" : "\u05D1\u05EA\u05E6\u05D5\u05D2\u05D4 \u05D4\u05D6\u05DE\u05E0\u05D9\u05EA"}. \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4 \u05EA\u05D5\u05DB\u05DC\u05D5 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05E9\u05DE\u05D9\u05E8\u05D4.</small>
 <input id="coupon-photo" type="file" accept="image/*" hidden>
 <div class="load-scan"><div class="load-caption">${spin}<span id="scan-status" role="status"></span></div>${skeletonRows(2)}</div>${walletAlert}
 <button id="paste-coupon" class="primary pill">${icon("clipboard-paste")}<span>\u05D4\u05D3\u05D1\u05E7\u05D4 \u05D5\u05D4\u05D5\u05E1\u05E4\u05D4</span></button>
 <button id="choose-photo" class="pill glass">${icon("image")}\u05E1\u05E8\u05D9\u05E7\u05EA \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D0\u05D5 \u05E6\u05D9\u05DC\u05D5\u05DD \u05DE\u05E1\u05DA</button>
 <small class="scan-privacy">\u05D4\u05D6\u05D9\u05D4\u05D5\u05D9 \u05E0\u05E2\u05E9\u05D4 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8. \u05D0\u05D9\u05DF \u05DC\u05D4\u05D5\u05E1\u05D9\u05E3 \u05E4\u05E8\u05D8\u05D9 \u05D0\u05E9\u05E8\u05D0\u05D9 \u05D0\u05D5 \u05E1\u05D9\u05E1\u05DE\u05D0\u05D5\u05EA.</small>
 <button id="manual-coupon" class="link">\u05D4\u05D6\u05E0\u05D4 \u05D9\u05D3\u05E0\u05D9\u05EA</button>`
    );
    const box = $("#coupon-message"), paste = $("#paste-coupon"), scan = bindCouponScan(box);
    const accept = (raw) => {
      if (!box.isConnected || !dlg.open || dlg.classList.contains("leaving") || walletBusy)
        return;
      if (!raw?.trim()) {
        box.focus();
        return voucherError("\u05D4\u05D3\u05D1\u05D9\u05E7\u05D5 \u05D4\u05D5\u05D3\u05E2\u05D4 \u05D1\u05E9\u05D3\u05D4 \u05D0\u05D5 \u05D1\u05D7\u05E8\u05D5 \u05D1\u05D4\u05D6\u05E0\u05D4 \u05D9\u05D3\u05E0\u05D9\u05EA.");
      }
      box.value = raw;
      if (raw.length > 6e3)
        return voucherError("\u05D4\u05D4\u05D5\u05D3\u05E2\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D4 \u05DE\u05D3\u05D9. \u05E7\u05E6\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05BE6,000 \u05EA\u05D5\u05D5\u05D9\u05DD.");
      if (raw.includes("[galidan-qr-v1:"))
        return voucherError(
          "\u05D4\u05E1\u05D9\u05E8\u05D5 \u05D0\u05EA \u05E1\u05D9\u05DE\u05D5\u05DF \u05D4\u05BEQR \u05DE\u05D4\u05D4\u05D5\u05D3\u05E2\u05D4 \u05D0\u05D5 \u05E1\u05E8\u05E7\u05D5 \u05D0\u05EA \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9\u05EA."
        );
      const { x, relative, many, certain } = parseVoucher(raw);
      if (many) return voucherError("\u05D6\u05D5\u05D4\u05D5 \u05DB\u05DE\u05D4 \u05E7\u05D5\u05D3\u05D9\u05DD. \u05D4\u05D3\u05D1\u05D9\u05E7\u05D5 \u05D1\u05DB\u05DC \u05E4\u05E2\u05DD \u05E7\u05D5\u05E4\u05D5\u05DF \u05D0\u05D7\u05D3.");
      if (!certain) return voucherForm(x, null, relative, true);
      mutateVoucher(
        "save",
        null,
        x,
        "\u05E0\u05D5\u05E1\u05E3 \u05E7\u05D5\u05E4\u05D5\u05DF \xB7 " + x.merchant,
        () => voucherForm(x, null, 0, true)
      );
    };
    box.oninput = () => paste.querySelector("span").textContent = box.value.trim() ? "\u05D6\u05D9\u05D4\u05D5\u05D9 \u05D5\u05D4\u05D5\u05E1\u05E4\u05D4" : "\u05D4\u05D3\u05D1\u05E7\u05D4 \u05D5\u05D4\u05D5\u05E1\u05E4\u05D4";
    box.closest(".wallet-sheet").onpaste = (e) => {
      const files = e.clipboardData?.files;
      if (files?.length) {
        e.preventDefault();
        if (files.length > 1) return voucherError("\u05D4\u05D3\u05D1\u05D9\u05E7\u05D5 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D0\u05D7\u05EA \u05D1\u05DB\u05DC \u05E4\u05E2\u05DD.");
        return scan(files[0]);
      }
      const raw = e.clipboardData?.getData("text/plain");
      if (!raw || box.value.trim()) return;
      e.preventDefault();
      accept(raw);
    };
    paste.onclick = async () => {
      if (box.value.trim()) return accept(box.value);
      try {
        if (!navigator.clipboard.read)
          return accept(await navigator.clipboard.readText());
        const items = await navigator.clipboard.read();
        const photo = items.find(
          (item2) => item2.types.some((type) => type.startsWith("image/"))
        );
        if (photo)
          return scan(
            await photo.getType(
              photo.types.find((type) => type.startsWith("image/"))
            )
          );
        const item = items.find((item2) => item2.types.includes("text/plain"));
        accept(item ? await (await item.getType("text/plain")).text() : "");
      } catch {
        if (box.isConnected) {
          box.focus();
          voucherError("\u05DC\u05D7\u05E6\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D4 \u05D1\u05E9\u05D3\u05D4 \u05D5\u05D1\u05D7\u05E8\u05D5 \u05F4\u05D4\u05D3\u05D1\u05E7\u05F4.");
        }
      }
    };
    $("#manual-coupon").onclick = () => voucherForm(newVoucher());
  }
  function unpackVoucherQR(x) {
    const tail = x.note?.match(
      /\n\[galidan-qr-v1:(\d{2,3}\.[A-Za-z0-9+/]{1,5300}={0,2})\]$/
    );
    return tail ? { ...x, note: x.note.slice(0, tail.index), qrGrid: tail[1] } : x;
  }
  function offerQRRepair(scan) {
    const box = $("#voucher-error");
    if (!box || !walletRows?.length) return;
    const list = [...walletRows].sort((a, b) => {
      const score = (v) => Number(v.merchant === scan.merchant) * 2 + Number(v.title === scan.title);
      return score(b) - score(a);
    });
    const repair = document.createElement("div");
    repair.className = "stack";
    repair.innerHTML = `<select aria-label="\u05D1\u05D7\u05D9\u05E8\u05EA \u05D4\u05E7\u05D5\u05E4\u05D5\u05DF \u05DC\u05E2\u05D3\u05DB\u05D5\u05DF" id="repair-row">
    <option value="">\u05D1\u05D7\u05D9\u05E8\u05EA \u05E7\u05D5\u05E4\u05D5\u05DF \u05DC\u05E2\u05D3\u05DB\u05D5\u05DF \u05D4\u05BEQR</option>
    ${list.map((v, i) => `<option value="${i}">${esc([v.merchant, v.title, walletDate(v.expires)].filter(Boolean).join(" \xB7 "))}</option>`).join("")}
  </select><span role="status"></span><button type="button" class="pill glass" id="repair-qr" hidden>\u05E9\u05DE\u05D9\u05E8\u05EA \u05D4\u05BEQR \u05D1\u05E7\u05D5\u05E4\u05D5\u05DF \u05D4\u05E7\u05D9\u05D9\u05DD</button>`;
    box.append(repair);
    const select2 = $("#repair-row"), save = $("#repair-qr"), message = repair.querySelector("span");
    select2.onchange = async () => {
      save.hidden = true;
      save.onclick = null;
      message.textContent = "";
      if (!select2.value) return;
      select2.disabled = true;
      message.textContent = "\u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05D4\u05EA\u05D0\u05DE\u05D4\u2026";
      try {
        const current = unpackVoucherQR(
          await boundedRead(walletCall("get", list[+select2.value]))
        );
        if (!repair.isConnected || !dlg.open || tab !== "coupons") return;
        if (!samePrintedCode(current.code, scan.code)) {
          message.textContent = "\u05D4\u05E7\u05D5\u05D3\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD. \u05D1\u05D7\u05E8\u05D5 \u05E7\u05D5\u05E4\u05D5\u05DF \u05D0\u05D7\u05E8.";
          return;
        }
        if (current.qrGrid === scan.qrGrid) {
          message.textContent = "\u05D4\u05BEQR \u05D4\u05D6\u05D4 \u05DB\u05D1\u05E8 \u05E9\u05DE\u05D5\u05E8 \u05D1\u05E7\u05D5\u05E4\u05D5\u05DF \u05E9\u05D1\u05D7\u05E8\u05EA\u05DD.";
          return;
        }
        const payload = newVoucher();
        for (const k of Object.keys(payload)) payload[k] = current[k];
        payload.code = scan.code;
        payload.note += "\n[galidan-qr-v1:" + scan.qrGrid + "]";
        if (payload.note.length > 6e3) {
          message.textContent = "\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05DC\u05BEQR. \u05E7\u05E6\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D4\u05E2\u05E8\u05D5\u05EA \u05D1\u05E7\u05D5\u05E4\u05D5\u05DF \u05D4\u05E7\u05D9\u05D9\u05DD.";
          return;
        }
        message.textContent = "\u05D4\u05E7\u05D5\u05D3 \u05EA\u05D5\u05D0\u05DD. \u05E8\u05E7 \u05D4\u05BEQR \u05D9\u05EA\u05E2\u05D3\u05DB\u05DF. \u05D4\u05D9\u05EA\u05E8\u05D4, \u05E4\u05E8\u05D8\u05D9 \u05D4\u05E7\u05D5\u05E4\u05D5\u05DF \u05D5\u05D4\u05DE\u05D9\u05DE\u05D5\u05E9\u05D9\u05DD \u05D9\u05D9\u05E9\u05DE\u05E8\u05D5.";
        save.hidden = false;
        save.onclick = () => mutateVoucher("save", current, payload, "\u05D4\u05BEQR \u05E0\u05E9\u05DE\u05E8 \u05D1\u05E7\u05D5\u05E4\u05D5\u05DF \u05D4\u05E7\u05D9\u05D9\u05DD");
      } catch (e) {
        if (e.message === "denied" && hosted) return leaveHousehold(true);
        message.textContent = "\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05D0\u05DE\u05EA \u05D0\u05EA \u05D4\u05E7\u05D5\u05E4\u05D5\u05DF. \u05E8\u05E2\u05E0\u05E0\u05D5 \u05D5\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1.";
      } finally {
        select2.disabled = false;
      }
    };
    repair.scrollIntoView?.({ block: "nearest" });
  }
  function copyWholeVoucher(event, displayed, raw) {
    if (!event.clipboardData || !displayed || displayed !== displayVoucherCode(raw))
      return;
    event.clipboardData.setData("text/plain", copiedVoucherCode(raw));
    event.preventDefault();
  }
  function voucherForm(x, row = null, relative = 0, review = false) {
    const text = (k, label2, extra = "", type = "text") => field(
      label2,
      `<input type="${type}" id="v-${k}" name="${k}" value="${esc(k === "code" ? displayVoucherCode(x[k]) : x[k])}" maxlength="${k === "url" ? 2e3 : k === "pin" ? 32 : k === "code" ? 224 : 180}" ${extra}>`
    );
    const amount = field(
      "\u05E9\u05D5\u05D5\u05D9 \u05D1\u05E9\u05F4\u05D7",
      `<input type="text" name="value" class="amt" dir="ltr" inputmode="decimal" value="${amountText(x.value)}" placeholder="\u05DC\u05DC\u05D0 \u05E1\u05DB\u05D5\u05DD" ${row?.count ? "readonly" : ""}>`
    );
    walletModal(
      row ? "\u05E2\u05E8\u05D9\u05DB\u05EA \u05E7\u05D5\u05E4\u05D5\u05DF" : review?.x ? "\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05E7\u05D5\u05E4\u05D5\u05DF" : review ? "\u05D4\u05E9\u05DC\u05DE\u05EA \u05E4\u05E8\u05D8\u05D9\u05DD" : "\u05E7\u05D5\u05E4\u05D5\u05DF \u05D7\u05D3\u05E9",
      `<form id="voucher-form" autocomplete="off">
 ${review?.x ? scanReview(review) : review ? "<small>\u05D6\u05D9\u05D4\u05D9\u05E0\u05D5 \u05D7\u05DC\u05E7 \u05DE\u05D4\u05E4\u05E8\u05D8\u05D9\u05DD. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05D5\u05EA\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05E9\u05DE\u05D9\u05E8\u05D4.</small>" : ""}
 ${text("merchant", "\u05D1\u05D9\u05EA \u05D4\u05E2\u05E1\u05E7", 'required dir="auto"') + text("title", "\u05D4\u05D4\u05D8\u05D1\u05D4", 'placeholder="\u05DC\u05D3\u05D5\u05D2\u05DE\u05D4, \u05D0\u05E8\u05D5\u05D7\u05D4 \u05D6\u05D5\u05D2\u05D9\u05EA"') + text("code", "\u05E7\u05D5\u05D3 \u05DC\u05DE\u05D9\u05DE\u05D5\u05E9", 'required dir="ltr" autocapitalize="off" spellcheck="false"')}
 ${x.qrGrid ? '<small id="qr-change" role="status" hidden>\u05E9\u05DE\u05D9\u05E8\u05EA \u05E7\u05D5\u05D3 \u05D0\u05D7\u05E8 \u05EA\u05E1\u05D9\u05E8 \u05D0\u05EA \u05D4\u05BEQR \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9 \u05DE\u05D4\u05E7\u05D5\u05E4\u05D5\u05DF.</small>' : ""}
 ${relative ? `<div class="invoice tip">${field("\u05EA\u05D0\u05E8\u05D9\u05DA \u05D4\u05D7\u05E9\u05D1\u05D5\u05E0\u05D9\u05EA", '<input type="date" id="invoice" min="1900-01-01" max="2200-12-31">')}<small>\u05D4\u05EA\u05D5\u05E7\u05E3 \u05D9\u05D7\u05D5\u05E9\u05D1 \u05DC\u05E4\u05D9 ${relative} \u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05DE\u05EA\u05D0\u05E8\u05D9\u05DA \u05D4\u05D7\u05E9\u05D1\u05D5\u05E0\u05D9\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05DC\u05D4\u05D6\u05D9\u05DF \u05EA\u05D5\u05E7\u05E3 \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA.</small></div>` : ""}
 <div class="fields">${amount}${text("expires", "\u05D1\u05EA\u05D5\u05E7\u05E3 \u05E2\u05D3", 'min="1900-01-01" max="2200-12-31" ' + (relative ? "required" : ""), "date")}</div>
 ${row?.count ? "<small>\u05DB\u05D3\u05D9 \u05DC\u05E2\u05E8\u05D5\u05DA \u05D0\u05EA \u05D4\u05E9\u05D5\u05D5\u05D9 \u05D1\u05D8\u05DC\u05D5 \u05E7\u05D5\u05D3\u05DD \u05D0\u05EA \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9\u05D9\u05DD.</small>" : ""}
 <div class="fields">${field("\u05E9\u05D9\u05D5\u05DA", select("owner", options(people, x.owner))) + text("issuer", "\u05DE\u05D5\u05E2\u05D3\u05D5\u05DF \u05D0\u05D5 \u05DE\u05E0\u05E4\u05D9\u05E7")}</div>
 <details class="voucher-options" ${x.card || x.pin || x.url ? "open" : ""}><summary>\u05E4\u05E8\u05D8\u05D9 \u05DE\u05D9\u05DE\u05D5\u05E9 \u05E0\u05D5\u05E1\u05E4\u05D9\u05DD${icon("chevron-down", 18)}</summary>
 <div class="fields">${text("pin", "\u05E7\u05D5\u05D3 \u05D0\u05D9\u05DE\u05D5\u05EA \u05DC\u05E9\u05D5\u05D1\u05E8", 'dir="ltr" inputmode="numeric"') + text("card", "\u05EA\u05D5\u05E7\u05E3 \u05D1\u05E7\u05D5\u05E4\u05D4", 'dir="ltr" placeholder="MM/YY"')}</div>
 ${text("url", "\u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05DE\u05D9\u05DE\u05D5\u05E9", 'dir="ltr" placeholder="https://"', "url")}
 <small>\u05D4\u05D6\u05D9\u05E0\u05D5 \u05E8\u05E7 \u05E4\u05E8\u05D8\u05D9\u05DD \u05E9\u05DC \u05E9\u05D5\u05D1\u05E8. \u05D0\u05D9\u05DF \u05DC\u05D4\u05D6\u05D9\u05DF \u05E4\u05E8\u05D8\u05D9 \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D0\u05E9\u05E8\u05D0\u05D9.</small></details>
 ${field("\u05D4\u05D5\u05E8\u05D0\u05D5\u05EA \u05D0\u05D5 \u05D4\u05D5\u05D3\u05E2\u05D4 \u05DE\u05E7\u05D5\u05E8\u05D9\u05EA", `<textarea name="note" dir="auto" rows="3" maxlength="6000">${esc(x.note)}</textarea>`)}
 ${walletAlert}<button class="primary pill">${row ? "\u05E9\u05DE\u05D9\u05E8\u05EA \u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD" : "\u05D4\u05D5\u05E1\u05E4\u05D4 \u05DC\u05D0\u05E8\u05E0\u05E7"}</button>
 <button type="button" class="link" id="voucher-back">\u05D7\u05D6\u05E8\u05D4</button></form>`
    );
    if (relative)
      $("#invoice").onchange = (e) => $("#v-expires").value = invoiceExpiry(e.target.value, relative);
    $("#voucher-back").onclick = () => row ? voucherDetail(row) : addVoucher();
    const form2 = $("#voucher-form");
    const input = form2.elements.code;
    if ($("#scan-qr-preview"))
      showVoucherQR($("#scan-qr-preview"), x.code, x.qrGrid);
    input.oncopy = (e) => copyWholeVoucher(
      e,
      input.value.slice(input.selectionStart, input.selectionEnd),
      input.value
    );
    let insertedGroups = false;
    const rawCode = () => {
      const value = input.value.trim();
      if (samePrintedCode(value, x.code)) return x.code;
      return /^\d{4}(?:-\d{4})+-\d{1,4}$/.test(value) ? voucherKey(value) : value;
    };
    input.oninput = (e) => {
      if (insertedGroups && e.inputType === "insertText" && /[^\d -]/.test(e.data || "")) {
        input.value = input.value.replace(/(\d{4})-(?=\d)/g, "$1");
        insertedGroups = false;
      }
      const current = input.value;
      const formatted = displayVoucherCode(current);
      if (!e.isComposing && formatted !== current) {
        const count = current.slice(0, input.selectionStart).replace(/\D/g, "").length;
        insertedGroups = true;
        input.value = formatted;
        const pos = count + Math.max(0, Math.floor((count - 1) / 4));
        input.setSelectionRange(pos, pos);
      }
      if (x.qrGrid) {
        const changed = rawCode() !== x.code;
        $("#qr-change").hidden = !changed;
        if ($("#scan-qr-preview")) $("#scan-qr-preview").hidden = changed;
      }
      $("#voucher-error").replaceChildren();
    };
    form2.onsubmit = (e) => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(form2));
      for (const key in v) v[key] = v[key].trim();
      v.code = rawCode();
      if (v.code.length > 180) return voucherError("\u05E7\u05D5\u05D3 \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9 \u05D0\u05E8\u05D5\u05DA \u05DE\u05D3\u05D9.");
      v.owner = +v.owner;
      v.value = cents(v.value || 0);
      if (!v.merchant || !voucherKey(v.code))
        return voucherError("\u05DE\u05DC\u05D0\u05D5 \u05D0\u05EA \u05E9\u05DD \u05D4\u05E2\u05E1\u05E7 \u05D5\u05E7\u05D5\u05D3 \u05D4\u05E9\u05D5\u05D1\u05E8.");
      if (!Number.isSafeInteger(v.value) || v.value < 0 || v.value >= 1e10)
        return voucherError("\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05E9\u05D5\u05D5\u05D9 \u05D0\u05D5 \u05D4\u05E9\u05D0\u05D9\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05E8\u05D9\u05E7.");
      if (v.card && !/^(0[1-9]|1[0-2])\/\d{2}$/.test(v.card))
        return voucherError("\u05D4\u05D6\u05D9\u05E0\u05D5 \u05EA\u05D5\u05E7\u05E3 \u05D1\u05E7\u05D5\u05E4\u05D4 \u05D1\u05DE\u05D1\u05E0\u05D4 MM/YY.");
      if (v.pin.length > 32) return voucherError("\u05E7\u05D5\u05D3 \u05D4\u05D0\u05D9\u05DE\u05D5\u05EA \u05D0\u05E8\u05D5\u05DA \u05DE\u05D3\u05D9.");
      if (v.url && !safeVoucherUrl(v.url))
        return voucherError(
          "\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D1\u05BEhttps:// \u05D5\u05DC\u05DB\u05DC\u05D5\u05DC \u05DB\u05EA\u05D5\u05D1\u05EA \u05D0\u05EA\u05E8 \u05EA\u05E7\u05D9\u05E0\u05D4."
        );
      v.url = safeVoucherUrl(v.url);
      if (v.note.includes("[galidan-qr-v1:"))
        return voucherError("\u05D4\u05E1\u05D9\u05E8\u05D5 \u05D0\u05EA \u05E1\u05D9\u05DE\u05D5\u05DF \u05D4\u05BEQR \u05DE\u05D4\u05D4\u05E2\u05E8\u05D5\u05EA.");
      if (x.qrGrid && x.code === v.code) {
        v.note += "\n[galidan-qr-v1:" + x.qrGrid + "]";
        if (v.note.length > 6e3)
          return voucherError(
            "\u05D0\u05D9\u05DF \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05E7\u05D5\u05DD \u05DC\u05BEQR. \u05E7\u05E6\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D4\u05D5\u05E8\u05D0\u05D5\u05EA \u05D1\u05BE" + (v.note.length - 6e3) + " \u05EA\u05D5\u05D5\u05D9\u05DD."
          );
      }
      mutateVoucher("save", row, v, row ? "\u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05D5" : "\u05D4\u05E7\u05D5\u05E4\u05D5\u05DF \u05E0\u05D5\u05E1\u05E3 \u05DC\u05D0\u05E8\u05E0\u05E7");
    };
  }
  async function openVoucher(key) {
    const row = walletRows?.find((x) => x.id === key);
    if (!row || walletBusy) return;
    const seq = ++walletSeq;
    walletModal(
      esc(row.merchant),
      `<div id="voucher-wait">${loadingBlock("\u05D8\u05D5\u05E2\u05E0\u05D9\u05DD \u05D0\u05EA \u05E4\u05E8\u05D8\u05D9 \u05D4\u05E7\u05D5\u05E4\u05D5\u05DF\u2026", 3)}</div>`
    );
    const wait = $("#voucher-wait");
    try {
      const x = unpackVoucherQR(await boundedRead(walletCall("get", row)));
      if (seq === walletSeq && wait.isConnected && dlg.open && !dlg.classList.contains("leaving"))
        voucherDetail(x);
    } catch (e) {
      if (e.message === "denied" && hosted) return leaveHousehold(true);
      if (seq !== walletSeq || !wait.isConnected) return;
      wait.textContent = e.message === "conflict" ? "\u05D4\u05E7\u05D5\u05E4\u05D5\u05DF \u05D4\u05E9\u05EA\u05E0\u05D4. \u05E4\u05EA\u05D7\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DE\u05D7\u05D3\u05E9." : "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05D4\u05E7\u05D5\u05E4\u05D5\u05DF. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1.";
      refreshWallet(true);
    }
  }
  function voucherDetail(x) {
    const status = voucherState(x), left = x.value - x.spent;
    const url = safeVoucherUrl(x.url);
    walletModal(
      esc(x.merchant),
      `<section class="voucher-focus tip">
 <strong>${esc(x.title || "\u05E9\u05D5\u05D1\u05E8 \u05DE\u05EA\u05E0\u05D4")}</strong>
 ${x.value ? "<div>" + couponAmount(left) + "<small>" + (x.spent ? "\u05D9\u05EA\u05E8\u05D4 \u05DE\u05EA\u05D5\u05DA " + money(x.value) : "\u05D9\u05EA\u05E8\u05D4 \u05DC\u05DE\u05D9\u05DE\u05D5\u05E9") + "</small></div>" : "<small>\u05D4\u05D8\u05D1\u05D4 \u05D7\u05D3\u05BE\u05E4\u05E2\u05DE\u05D9\u05EA</small>"}
 <span>${status === "used" ? "\u05DE\u05D5\u05DE\u05E9 \u05D1\u05DE\u05DC\u05D5\u05D0\u05D5" : status === "expired" ? "\u05E4\u05D2 \u05EA\u05D5\u05E7\u05E3" : x.expires ? "\u05D1\u05EA\u05D5\u05E7\u05E3 \u05E2\u05D3 " + walletDate(x.expires) : "\u05DC\u05DC\u05D0 \u05EA\u05D0\u05E8\u05D9\u05DA \u05EA\u05E4\u05D5\u05D2\u05D4"}</span>
 <small>${[people[x.owner], esc(x.issuer)].filter(Boolean).join(" \xB7 ")}</small></section>
 <div class="voucher-secret"><button class="pill glass" id="reveal-voucher">${x.qrGrid ? icon("qr-code", 18) + "\u05D4\u05E6\u05D2\u05EA \u05E4\u05E8\u05D8\u05D9\u05DD \u05D5\u05BEQR" : icon("eye", 18) + "\u05D4\u05E6\u05D2\u05EA \u05D4\u05E7\u05D5\u05D3 \u05D5\u05D4\u05D4\u05D5\u05E8\u05D0\u05D5\u05EA"}</button><div id="voucher-private"></div></div>
 ${status === "available" ? '<button class="primary pill" id="redeem-voucher">' + icon("ticket-check", 19) + "\u05E8\u05D9\u05E9\u05D5\u05DD \u05DE\u05D9\u05DE\u05D5\u05E9</button>" : ""}
 ${x.uses.length ? `<details class="voucher-options"><summary>\u05D4\u05D9\u05E1\u05D8\u05D5\u05E8\u05D9\u05D9\u05EA \u05DE\u05D9\u05DE\u05D5\u05E9\u05D9\u05DD (${x.uses.length})${icon("chevron-down", 18)}</summary>${[
        ...x.uses
      ].reverse().map(
        (u) => `<div class="between"><span>${walletDate(u.day)} \xB7 ${people[u.by]}</span>${u.amount ? couponAmount(u.amount) : "\u05DE\u05D5\u05DE\u05E9"}</div>`
      ).join(
        ""
      )}<button class="link" id="undo-voucher">${icon("undo-2", 17)}\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9 \u05D4\u05D0\u05D7\u05E8\u05D5\u05DF</button></details>` : ""}
 <div class="voucher-actions"><button class="link" id="edit-voucher">${icon("pencil", 17)}\u05E2\u05E8\u05D9\u05DB\u05D4</button><button class="link bad" id="delete-voucher">${icon("trash-2", 17)}\u05DE\u05D7\u05D9\u05E7\u05D4</button></div>${walletAlert}`
    );
    const reveal = $("#reveal-voucher");
    reveal.onclick = () => {
      reveal.hidden = true;
      $("#voucher-private").innerHTML = `${x.qrGrid ? '<div id="voucher-qr"></div>' : ""}
  ${x.note?.includes(timedVoucherWarning) ? '<small class="bad">' + timedVoucherWarning + "</small>" : ""}
  <div class="coupon-code"><bdi dir="ltr">${esc(displayVoucherCode(x.code))}</bdi><button id="copy-code" class="ib glass" aria-label="\u05D4\u05E2\u05EA\u05E7\u05EA \u05D4\u05E7\u05D5\u05D3">${icon("copy", 20)}</button></div>
  ${x.pin || x.card ? `<div class="voucher-pair">${x.pin ? '<span>\u05E7\u05D5\u05D3 \u05D0\u05D9\u05DE\u05D5\u05EA <bdi dir="ltr">' + esc(x.pin) + "</bdi></span>" : ""}${x.card ? '<span>\u05EA\u05D5\u05E7\u05E3 \u05D1\u05E7\u05D5\u05E4\u05D4 <bdi dir="ltr">' + esc(x.card) + "</bdi></span>" : ""}</div>` : ""}
  ${url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${icon("external-link", 16)}\u05E4\u05EA\u05D9\u05D7\u05D4 \u05D1\u05D0\u05EA\u05E8 <bdi>${esc(new URL(url).hostname)}</bdi></a>` : ""}
  ${x.note ? '<details class="voucher-options"><summary>\u05D4\u05D5\u05E8\u05D0\u05D5\u05EA \u05D5\u05D4\u05D5\u05D3\u05E2\u05D4 \u05DE\u05E7\u05D5\u05E8\u05D9\u05EA</summary><p dir="auto">' + esc(x.note) + "</p></details>" : ""}
  <button class="link" id="hide-code">${icon("eye-off", 17)}\u05D4\u05E1\u05EA\u05E8\u05D4</button>`;
      if (x.qrGrid) showVoucherQR($("#voucher-qr"), x.code, x.qrGrid);
      $("#hide-code").onclick = concealCoupon;
      $(".coupon-code bdi").oncopy = (e) => copyWholeVoucher(e, window.getSelection()?.toString(), x.code);
      $("#copy-code").onclick = async () => {
        try {
          await navigator.clipboard.writeText(copiedVoucherCode(x.code));
          $("#copy-code")?.setAttribute("aria-label", "\u05D4\u05E7\u05D5\u05D3 \u05D4\u05D5\u05E2\u05EA\u05E7");
          if ($("#copy-code")) $("#copy-code").innerHTML = icon("check");
        } catch {
          voucherError("\u05D1\u05D7\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3 \u05D5\u05D4\u05E2\u05EA\u05D9\u05E7\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05D9\u05D3\u05E0\u05D9\u05EA.");
        }
      };
      clearTimeout(revealTimer);
      revealTimer = setTimeout(concealCoupon, 9e4);
    };
    $("#edit-voucher").onclick = () => voucherForm(x, x);
    $("#delete-voucher").onclick = () => walletConfirm(
      x,
      "delete",
      "\u05DE\u05D7\u05D9\u05E7\u05EA \u05E7\u05D5\u05E4\u05D5\u05DF",
      "\u05D4\u05E7\u05D5\u05E4\u05D5\u05DF \u05D5\u05D4\u05D9\u05E1\u05D8\u05D5\u05E8\u05D9\u05D9\u05EA \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9\u05D9\u05DD \u05E9\u05DC\u05D5 \u05D9\u05D9\u05DE\u05D7\u05E7\u05D5 \u05DC\u05E9\u05E0\u05D9\u05DB\u05DD.",
      "\u05DE\u05D7\u05D9\u05E7\u05D4",
      "\u05D4\u05E7\u05D5\u05E4\u05D5\u05DF \u05E0\u05DE\u05D7\u05E7"
    );
    if ($("#undo-voucher"))
      $("#undo-voucher").onclick = () => walletConfirm(
        x,
        "undo",
        "\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9 \u05D4\u05D0\u05D7\u05E8\u05D5\u05DF",
        "\u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05D0\u05EA \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9 \u05D4\u05D0\u05D7\u05E8\u05D5\u05DF \u05DC\u05D9\u05EA\u05E8\u05D4 \u05D1\u05D0\u05E8\u05E0\u05E7? \u05D4\u05E4\u05E2\u05D5\u05DC\u05D4 \u05DC\u05D0 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9 \u05D1\u05D1\u05D9\u05EA \u05D4\u05E2\u05E1\u05E7.",
        "\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05DE\u05D9\u05DE\u05D5\u05E9",
        "\u05D4\u05DE\u05D9\u05DE\u05D5\u05E9 \u05D1\u05D5\u05D8\u05DC"
      );
    if ($("#redeem-voucher"))
      $("#redeem-voucher").onclick = () => {
        walletModal(
          "\u05E8\u05D9\u05E9\u05D5\u05DD \u05DE\u05D9\u05DE\u05D5\u05E9",
          `<strong>${esc(x.merchant)}</strong><p>${x.value ? "\u05D9\u05EA\u05E8\u05D4 \u05D6\u05DE\u05D9\u05E0\u05D4 " + money(left) + ". \u05DC\u05DE\u05D9\u05DE\u05D5\u05E9 \u05D7\u05DC\u05E7\u05D9, \u05D4\u05D6\u05D9\u05E0\u05D5 \u05E8\u05E7 \u05D0\u05EA \u05D4\u05E1\u05DB\u05D5\u05DD \u05E9\u05E0\u05D5\u05E6\u05DC." : "\u05DC\u05E1\u05DE\u05DF \u05D0\u05EA \u05D4\u05D4\u05D8\u05D1\u05D4 \u05DB\u05DE\u05DE\u05D5\u05DE\u05E9\u05EA?"}</p>${x.value ? field("\u05E1\u05DB\u05D5\u05DD \u05E9\u05E0\u05D5\u05E6\u05DC (\u20AA)", amountInput("redeemed", left / 100)) : ""}
  <small>\u05D4\u05E8\u05D9\u05E9\u05D5\u05DD \u05DE\u05E2\u05D3\u05DB\u05DF \u05D0\u05EA \u05D4\u05D0\u05E8\u05E0\u05E7 \u05D4\u05DE\u05E9\u05D5\u05EA\u05E3 \u05D1\u05DC\u05D1\u05D3.</small>${walletAlert}
  <button class="primary pill" id="apply-use">\u05D0\u05D9\u05E9\u05D5\u05E8 \u05DE\u05D9\u05DE\u05D5\u05E9</button><button class="link" id="return-code">\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E7\u05D5\u05E4\u05D5\u05DF</button>`
        );
        $("#return-code").onclick = () => voucherDetail(x);
        $("#apply-use").onclick = () => {
          const value = x.value ? cents($("#f-redeemed").value) : 0;
          if (x.value && (!Number.isSafeInteger(value) || value <= 0 || value > left))
            return voucherError("\u05D4\u05D6\u05D9\u05E0\u05D5 \u05E1\u05DB\u05D5\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9 \u05E2\u05D3 \u05D2\u05D5\u05D1\u05D4 \u05D4\u05D9\u05EA\u05E8\u05D4.");
          mutateVoucher("use", x, value, "\u05D4\u05DE\u05D9\u05DE\u05D5\u05E9 \u05E0\u05E8\u05E9\u05DD");
        };
      };
  }
  function walletConfirm(x, op, title, body, action, msg) {
    walletModal(
      title,
      `<p>${body}</p>${walletAlert}<button class="primary pill" id="wallet-confirm">${action}</button><button class="link" id="wallet-cancel">\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E7\u05D5\u05E4\u05D5\u05DF</button>`
    );
    $("#wallet-confirm").onclick = () => mutateVoucher(op, x, null, msg);
    $("#wallet-cancel").onclick = () => voucherDetail(x);
  }
  var tvMark = `<svg class="space-icon" aria-hidden="true" viewBox="0 0 128 128">
<rect width="128" height="128" rx="31" fill="#132f58"/>
<path d="M74 42A31 31 0 1 0 76 87V66H56M97 66V93" stroke="#99daff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<g fill="none" stroke="#aaeaff" stroke-width="5" stroke-linecap="round"><rect x="83" y="29" width="31" height="21" rx="5"/><path d="M94 56h9"/></g><path fill="#aaeaff" d="M95 34v11l9-5z"/></svg>`;
  var tvArt = `<svg class="tv-art" viewBox="0 0 100 62" shape-rendering="crispEdges" aria-hidden="true">
<ellipse fill="#25488d" opacity=".11" cx="50" cy="57" rx="46" ry="3"/>
<path fill="#243357" d="M14 9h70v2h2v40H75v3h3v2h-9v-5H27v5h-9v-2h3v-3H12V11h2z"/>
<path fill="#5879af" d="M14 11h70v37H14z"/><path fill="#1c2b54" d="M15 12h68v35H15z"/>
<path fill="#4674cf" d="M17 14h64v31H17z"/><path fill="#759bfa" d="M17 21h64v24H17z"/>
<path fill="#a2c3ff" d="M17 27h64v14H17z"/><path fill="#ffd6bc" d="M17 32h64v12H17z"/>
<path fill="#fff5c3" d="M55 23h6v1h2v2h2v7h-2v2h-2v1h-6v-1h-2v-2h-2v-7h2v-2h2z"/>
<path fill="#827ad0" d="M17 33h5v-2h4v-3h4v-2h4v3h4v2h3v3h4v2h11v-2h5v-2h7v-2h4v-2h5v3h4v14H17z"/>
<path fill="#364f92" d="M17 36h11v-3h5v2h5v3h7v2h15v-3h3v-1h7v-2h5v-1h6v12H17z"/>
<path fill="#7cd5fa" d="M36 40h27v1h-4v1h-4v1h7v2H38v-1h5v-2h-7z"/>
<path fill="#fff" d="M25 19h2v2h-2zM42 17h1v1h1v1h-1v1h-1v-1h-1v-1h1zM72 23h2v1h-2zM53 41h4v1h-4zM49 43h5v1h-5z"/>
<path fill="#a8e7ff" d="M47 48h4v1h-4z"/>
<g fill="#283555"><path d="M63 43h2V33h3v2h3v2h6v-2h3v-2h3v10h2v8h-2v3h7v-5h-2v-4h5v2h2v8h-2v2H65v-2h-2z"/>
<path fill="#f3a257" d="M65 43h2v-7h1v2h3v1h6v-1h3v-2h1v7h2v7h-2v4h-3v1H67v-2h-2zM83 54h9v-6h-2v-1h3v7h-2v1h-8z"/>
<path fill="#fff2db" d="M67 46h13v3h-2v2h-9v-2h-2zM67 53h4v2h-4zM75 53h4v2h-4z"/>
<path d="M68 43h2v3h-2zM77 43h2v3h-2zM72 47h3v1h-3z"/><path fill="#bc673b" d="M72 39h2v3h-2zM76 39h1v2h-1zM65 48h2v2h-2z"/>
<path d="M7 39h17v6h-1v6h-1v6H9v-6H8v-6H7z"/><path fill="#ff8175" d="M9 42h13v4h-1v5h-1v4h-9v-4h-1v-5H9z"/>
<path fill="#fff1df" d="M13 42h4v13h-4z"/><path fill="#ffe2a2" d="M8 40v-4h3v-2h3v-2h4v3h3v1h3v4z"/><path fill="#fff5d0" d="M10 36h3v2h-3zM14 34h3v2h-3zM18 37h3v2h-3z"/></g>
<path class="tv-glint" fill="#4783d4" d="M7 16h2v3h3v2H9v3H7v-3H4v-2h3zM90 5h2v3h3v2h-3v3h-2v-3h-3V8h3zM19 3h2v2h-2zM92 26h3v3h-3z"/></svg>`;
  var tv = {
    list: [],
    selected: "",
    status: "idle",
    worker: null,
    pointer: null,
    pad: false,
    muted: null,
    volume: null,
    options: [],
    demo: false,
    hold: null
  };
  var tvScope = () => hosted ? Number(slot) : 0;
  var tvStore = () => "galidan:" + location.pathname + ":webos:" + tvScope();
  var currentTV = () => tv.list.find((x) => x.id === tv.selected);
  var tvOnline = () => tv.status === "ready" || tv.demo;
  function validTVAddress(ip) {
    const octets = ip.split(".");
    if (octets.length !== 4 || octets.some((x) => !/^(0|[1-9]\d{0,2})$/.test(x) || +x > 255))
      return false;
    const [a, b, , d] = octets.map(Number);
    return d > 0 && d < 255 && (a === 10 || a === 172 && b >= 16 && b <= 31 || a === 192 && b === 168);
  }
  function saveTVs() {
    try {
      localStorage.setItem(
        tvStore(),
        JSON.stringify({ list: tv.list, selected: tv.selected })
      );
    } catch {
      toast("\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05DC\u05D0 \u05E9\u05DE\u05E8 \u05D0\u05EA \u05E8\u05E9\u05D9\u05DE\u05EA \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D5\u05EA");
    }
  }
  function openRemote() {
    try {
      const saved2 = JSON.parse(localStorage.getItem(tvStore()));
      tv.list = (saved2?.list || []).filter(
        (x) => x && typeof x.name === "string" && x.name.length <= 36 && typeof x.ip === "string" && validTVAddress(x.ip) && /^[a-f0-9-]{36}$/.test(x.id)
      );
      tv.selected = saved2?.selected || "";
    } catch {
      tv.list = [];
    }
    if (!currentTV()) tv.selected = tv.list[0]?.id || "";
    if (currentTV()) connectTV();
    else renderRemote();
  }
  function stopLink() {
    stopTVHold();
    tv.worker?.terminate();
    Object.assign(tv, {
      worker: null,
      volume: null,
      muted: null,
      pointer: null,
      pad: false,
      options: [],
      demo: false,
      status: "idle"
    });
  }
  function leaveRemote() {
    stopLink();
    tv.list = [];
    tv.selected = "";
  }
  function tvWorker() {
    return new Worker(new URL("tv-link.js?v=1", location.href));
  }
  function tvTarget(device) {
    return { type: "start", ip: device.ip, id: tvScope() + ":" + device.id };
  }
  function connectTV() {
    stopLink();
    const device = currentTV();
    if (!device || tab !== "remote" || document.hidden || hosted && (ending || expired()))
      return;
    tv.status = "connecting";
    renderRemote();
    let worker;
    try {
      worker = tvWorker();
      tv.worker = worker;
      worker.onmessage = ({ data: data2 }) => {
        if (tv.worker !== worker || tab !== "remote" || currentTV() !== device)
          return;
        if (data2.type === "audio") {
          if (data2.level !== void 0) tv.volume = data2.level;
          if (data2.muted !== void 0) tv.muted = data2.muted;
          updateTVAudio();
        } else if (data2.type === "pointer") {
          tv.pointer = data2.enabled;
          if (!tv.pointer) {
            tv.pad = false;
            if (dlg.querySelector(".tv-numbers")) closeModal();
          }
          paintTVPad();
        } else if (data2.type === "failed") tvFailure(data2.reason);
        else if (data2.type === "volatile")
          toast("\u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D6\u05DE\u05E0\u05D9. \u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D9\u05D9\u05D3\u05E8\u05E9 \u05D0\u05D9\u05E9\u05D5\u05E8 \u05E0\u05D5\u05E1\u05E3 \u05D1\u05E4\u05E2\u05DD \u05D4\u05D1\u05D0\u05D4");
        else if (data2.type === "unsupported")
          toast("\u05D4\u05E4\u05E2\u05D5\u05DC\u05D4 \u05DC\u05D0 \u05D6\u05DE\u05D9\u05E0\u05D4 \u05DB\u05E8\u05D2\u05E2 \u05D1\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4");
        else if (data2.type === "options" || data2.type === "unavailable") {
          if (!dlg.open || !dlg.querySelector('[data-tv-list="' + data2.kind + '"]'))
            return;
          tv.options = data2.options || [];
          tvChoices(data2.kind);
        } else if (["connecting", "approval", "ready"].includes(data2.type)) {
          tv.status = data2.type;
          renderRemote();
        }
      };
      worker.onerror = () => {
        if (tv.worker === worker) tvFailure("blocked");
      };
      worker.postMessage(tvTarget(device));
    } catch {
      tvFailure("blocked");
    }
  }
  function tvFailure(reason) {
    stopLink();
    tv.status = reason;
    if (dlg.querySelector("[data-tv-list],.tv-numbers")) closeModal();
    renderRemote();
  }
  function selectTV(device) {
    closeModal();
    tv.selected = device.id;
    saveTVs();
    connectTV();
  }
  function forgetTV(device) {
    if (currentTV() === device) stopLink();
    tv.list = tv.list.filter((x) => x !== device);
    if (device.id === tv.selected) tv.selected = "";
    saveTVs();
    renderRemote();
    try {
      const worker = tvWorker();
      const done2 = () => worker.terminate();
      worker.onmessage = ({ data: data2 }) => {
        done2();
        if (data2.type !== "forgot")
          toast("\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D8\u05DC \u05D0\u05EA \u05D4\u05E6\u05D9\u05DE\u05D5\u05D3 \u05D2\u05DD \u05D1\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4");
      };
      worker.onerror = done2;
      worker.postMessage({ ...tvTarget(device), forget: true });
      setTimeout(done2, 12e3);
    } catch {
      toast("\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D8\u05DC \u05D0\u05EA \u05D4\u05E6\u05D9\u05DE\u05D5\u05D3 \u05D2\u05DD \u05D1\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4");
    }
  }
  function editTV(device) {
    form(
      device ? "\u05E4\u05E8\u05D8\u05D9 \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4" : "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4",
      `
    <p class="why">\u05D4\u05D3\u05DC\u05D9\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D5\u05D7\u05D1\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D4 \u05D5\u05D0\u05EA \u05D4\u05D8\u05DC\u05E4\u05D5\u05DF \u05DC\u05D0\u05D5\u05EA\u05D4 \u05E8\u05E9\u05EA \u05D1\u05D9\u05EA\u05D9\u05EA.</p>
    ${field("\u05E9\u05DD \u05D4\u05D7\u05D3\u05E8", inp("room", device?.name || "", "text", 'placeholder="\u05DC\u05DE\u05E9\u05DC, \u05E1\u05DC\u05D5\u05DF" maxlength="36" autocomplete="off"'))}
    ${field("\u05DB\u05EA\u05D5\u05D1\u05EA IP \u05E9\u05DC \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4", inp("ip", device?.ip || "", "text", 'dir="ltr" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="192.168.1.20" maxlength="15"'))}
    <details class="tv-help"><summary>\u05D0\u05D9\u05E4\u05D4 \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA \u05DB\u05EA\u05D5\u05D1\u05EA \u05D4\u05BEIP?</summary>
    <p>\u05D1\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05E4\u05E8\u05D8\u05D9 \u05D4\u05E8\u05E9\u05EA \u05D4\u05DE\u05D7\u05D5\u05D1\u05E8\u05EA. \u05D1\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D0\u05DC\u05D7\u05D5\u05D8\u05D9 \u05D1\u05D7\u05E8\u05D5 \u05D1\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA Wi-Fi \u05DE\u05EA\u05E7\u05D3\u05DE\u05D5\u05EA.</p>
    <p>webOS 5 \xB7 \u05DB\u05DC \u05D4\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u2190 \u05D7\u05D9\u05D1\u05D5\u05E8 \u2190 \u05D7\u05D9\u05D1\u05D5\u05E8 Wi-Fi</p>
    <p>webOS 22 \xB7 \u05DB\u05DC \u05D4\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u2190 \u05DB\u05DC\u05DC\u05D9 \u2190 \u05E8\u05E9\u05EA \u2190 \u05D7\u05D9\u05D1\u05D5\u05E8 Wi-Fi</p>
    </details>
    <small>\u05D0\u05DD \u05EA\u05D5\u05E4\u05D9\u05E2 \u05D1\u05E7\u05E9\u05D4 \u05D1\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4, \u05D0\u05E9\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D4. \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05D9\u05DD \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05D1\u05DC\u05D1\u05D3. \u05D7\u05DC\u05E7 \u05DE\u05D4\u05D3\u05D2\u05DE\u05D9\u05DD \u05D7\u05D5\u05E1\u05DE\u05D9\u05DD \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D9\u05E9\u05D9\u05E8 \u05DE\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF.</small>
    <small role="alert" class="bad" id="tv-validation"></small>`,
      (f) => {
        const name = f.room.trim(), ip = f.ip.trim();
        const error = (txt) => $("#tv-validation").textContent = txt;
        if (!name || !validTVAddress(ip))
          return error("\u05D4\u05D6\u05D9\u05E0\u05D5 \u05E9\u05DD \u05D5\u05DB\u05EA\u05D5\u05D1\u05EA IP \u05DE\u05E7\u05D5\u05DE\u05D9\u05EA \u05EA\u05E7\u05D9\u05E0\u05D4");
        if (tv.list.some((x) => x !== device && (x.ip === ip || x.name === name)))
          return error("\u05D4\u05E9\u05DD \u05D0\u05D5 \u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05DB\u05D1\u05E8 \u05DE\u05E9\u05D5\u05D9\u05DB\u05D9\u05DD \u05DC\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D0\u05D7\u05E8\u05EA");
        const row = device || { id: id() };
        Object.assign(row, { ip, name });
        if (!device) tv.list.push(row);
        selectTV(row);
      },
      device ? "\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D5\u05D7\u05D9\u05D1\u05D5\u05E8" : "\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4",
      device ? btn(
        "tvForget:" + device.id,
        icon("trash-2", 17) + "\u05D4\u05E1\u05E8\u05D4 \u05DE\u05D4\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4",
        "bad"
      ) : ""
    );
  }
  var tvState = {
    idle: ["\u05D0\u05D9\u05DF \u05D7\u05D9\u05D1\u05D5\u05E8", "\u05D4\u05D3\u05DC\u05D9\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D5\u05D4\u05EA\u05D7\u05D1\u05E8\u05D5 \u05DC\u05D0\u05D5\u05EA\u05D4 \u05E8\u05E9\u05EA \u05D1\u05D9\u05EA\u05D9\u05EA."],
    connecting: [
      "\u05DE\u05EA\u05D7\u05D1\u05E8\u05D9\u05DD \u05DC\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4",
      "\u05D5\u05D3\u05D0\u05D5 \u05E9\u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D3\u05D5\u05DC\u05E7\u05EA. \u05D0\u05DD \u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05DE\u05D1\u05E7\u05E9 \u05D2\u05D9\u05E9\u05D4 \u05DC\u05E8\u05E9\u05EA \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05EA, \u05D0\u05E9\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D4."
    ],
    approval: [
      "\u05DE\u05DE\u05EA\u05D9\u05E0\u05D9\u05DD \u05DC\u05D0\u05D9\u05E9\u05D5\u05E8",
      "\u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D1\u05E7\u05E9\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05E2\u05DC \u05DE\u05E1\u05DA \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D1\u05E2\u05D6\u05E8\u05EA \u05D4\u05E9\u05DC\u05D8 \u05E9\u05DC\u05D4."
    ],
    blocked: [
      "\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05D4\u05EA\u05D7\u05D1\u05E8",
      "\u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D3\u05D5\u05DC\u05E7\u05EA, \u05E9\u05DB\u05EA\u05D5\u05D1\u05EA \u05D4\u05BEIP \u05E0\u05DB\u05D5\u05E0\u05D4 \u05D5\u05E9\u05D0\u05EA\u05DD \u05D1\u05D0\u05D5\u05EA\u05D4 \u05E8\u05E9\u05EA. \u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05D0\u05D5 \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D7\u05D5\u05E1\u05DE\u05D9\u05DD \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D4\u05DE\u05D0\u05D5\u05D1\u05D8\u05D7."
    ],
    protocol: [
      "\u05D0\u05D9\u05DF \u05EA\u05D2\u05D5\u05D1\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4",
      "\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05D5\u05D0\u05EA \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05E9\u05DC\u05D9\u05D8\u05D4 \u05DE\u05E8\u05D7\u05D5\u05E7 \u05D1\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4. \u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D4\u05D3\u05D2\u05DD \u05DC\u05D0 \u05DE\u05D0\u05E4\u05E9\u05E8 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05DE\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF."
    ],
    rejected: [
      "\u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05D0 \u05D0\u05D5\u05E9\u05E8",
      "\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05D5\u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D1\u05E7\u05E9\u05D4 \u05D1\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4. \u05D0\u05DD \u05D4\u05E6\u05D9\u05DE\u05D5\u05D3 \u05D1\u05D5\u05D8\u05DC, \u05D4\u05E1\u05D9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D5\u05D4\u05D5\u05E1\u05D9\u05E4\u05D5 \u05D0\u05D5\u05EA\u05D4 \u05DE\u05D7\u05D3\u05E9."
    ],
    timeout: ["\u05D6\u05DE\u05DF \u05D4\u05D0\u05D9\u05E9\u05D5\u05E8 \u05D4\u05E1\u05EA\u05D9\u05D9\u05DD", "\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05DB\u05E9\u05D0\u05EA\u05DD \u05DC\u05D9\u05D3 \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4."],
    changed: [
      "\u05D6\u05D5\u05D4\u05EA\u05D4 \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D0\u05D7\u05E8\u05EA",
      "\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8. \u05D0\u05DD \u05D4\u05D7\u05DC\u05E4\u05EA\u05DD \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4, \u05D4\u05D5\u05E1\u05D9\u05E4\u05D5 \u05D0\u05D5\u05EA\u05D4 \u05D1\u05E0\u05E4\u05E8\u05D3."
    ],
    lost: ["\u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05E0\u05D5\u05EA\u05E7", "\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05E8\u05E9\u05EA \u05D5\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1."],
    off: ["\u05E0\u05E9\u05DC\u05D7\u05D4 \u05D1\u05E7\u05E9\u05EA \u05DB\u05D9\u05D1\u05D5\u05D9", "\u05DB\u05D3\u05D9 \u05DC\u05D4\u05EA\u05D7\u05D1\u05E8 \u05E9\u05D5\u05D1, \u05D4\u05D3\u05DC\u05D9\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05E2\u05DD \u05D4\u05E9\u05DC\u05D8 \u05E9\u05DC\u05D4."]
  };
  function tvMenu() {
    modal(
      "\u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D5\u05EA \u05E9\u05DC\u05E0\u05D5",
      tv.list.map(
        (d) => '<div class="tv-row">' + btn(
          "tvSelect:" + d.id,
          icon("tv") + "<bdi>" + esc(d.name) + "</bdi>" + (d === currentTV() && !tv.demo ? icon("check") : "")
        ) + ib("tvEdit:" + d.id, "pencil", "\u05E2\u05E8\u05D9\u05DB\u05EA " + d.name) + "</div>"
      ).join("") + btn("tvAdd", icon("plus") + "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4", "primary pill") + (tv.demo ? btn("tvExit", "\u05E1\u05D9\u05D5\u05DD \u05D4\u05D4\u05D3\u05D2\u05DE\u05D4", "link") : tv.worker ? btn("tvStop", "\u05E0\u05D9\u05EA\u05D5\u05E7 \u05DE\u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4", "link") : "") + (hosted ? btn(
        "logout",
        icon("log-out", 18) + "\u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05D4\u05D7\u05E9\u05D1\u05D5\u05DF",
        "settings-logout"
      ) : "")
    );
  }
  function tvHelp() {
    modal(
      "\u05D0\u05D9\u05DA \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05E9\u05DC\u05D8?",
      `<div class="tv-help">
  <strong>\u05D7\u05D9\u05D1\u05D5\u05E8 \u05E8\u05D0\u05E9\u05D5\u05DF</strong><p>\u05D4\u05D5\u05E1\u05D9\u05E4\u05D5 \u05DB\u05DC \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05DC\u05E4\u05D9 \u05E9\u05DD \u05D4\u05D7\u05D3\u05E8 \u05D5\u05DB\u05EA\u05D5\u05D1\u05EA \u05D4\u05BEIP \u05D4\u05DE\u05E7\u05D5\u05DE\u05D9\u05EA \u05E9\u05DC\u05D4. \u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D1\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4. \u05DB\u05DC \u05D0\u05D7\u05D3 \u05DE\u05DB\u05DD \u05DE\u05D7\u05D1\u05E8 \u05D0\u05EA \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8 \u05E9\u05DC\u05D5 \u05D1\u05E0\u05E4\u05E8\u05D3.</p>
  <strong>\u05E9\u05DC\u05D9\u05D8\u05D4 \u05D5\u05DE\u05E2\u05D1\u05E8 \u05D1\u05D9\u05DF \u05D7\u05D3\u05E8\u05D9\u05DD</strong><p>\u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05E9\u05DD \u05D4\u05D7\u05D3\u05E8 \u05DC\u05D1\u05D7\u05D9\u05E8\u05EA \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4. \u05DC\u05D7\u05E6\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D4 \u05E2\u05DC \u05D7\u05E5, \u05E2\u05E8\u05D5\u05E5 \u05D0\u05D5 \u05E2\u05D5\u05E6\u05DE\u05D4 \u05DC\u05E4\u05E2\u05D5\u05DC\u05D4 \u05D7\u05D5\u05D6\u05E8\u05EA. \u05D1\u05DE\u05E9\u05D8\u05D7 \u05D4\u05DE\u05D2\u05E2 \u05DE\u05D7\u05DC\u05D9\u05E7\u05D9\u05DD \u05DC\u05D4\u05D6\u05D6\u05EA \u05D4\u05E1\u05DE\u05DF \u05D5\u05DE\u05E7\u05D9\u05E9\u05D9\u05DD \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4.</p>
  <strong>\u05D0\u05DD \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05E0\u05DB\u05E9\u05DC</strong><p>\u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05E9\u05DC\u05D9\u05D8\u05D4 \u05DE\u05DE\u05DB\u05E9\u05D9\u05E8 \u05E0\u05D9\u05D9\u05D3 \u05DE\u05D5\u05E4\u05E2\u05DC\u05EA \u05D1\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D5\u05E9\u05DB\u05EA\u05D5\u05D1\u05EA \u05D4\u05E8\u05E9\u05EA \u05DC\u05D0 \u05D4\u05E9\u05EA\u05E0\u05EA\u05D4. \u05D3\u05E4\u05D3\u05E4\u05E0\u05D9\u05DD \u05D5\u05D3\u05D2\u05DE\u05D9\u05DD \u05DE\u05E1\u05D5\u05D9\u05DE\u05D9\u05DD \u05D7\u05D5\u05E1\u05DE\u05D9\u05DD \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D9\u05E9\u05D9\u05E8 \u05D2\u05DD \u05DB\u05E9\u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05E0\u05DB\u05D5\u05E0\u05D4. \u05D0\u05D9\u05DF \u05DC\u05E2\u05E7\u05D5\u05E3 \u05D0\u05D6\u05D4\u05E8\u05D5\u05EA \u05D0\u05D1\u05D8\u05D7\u05D4.</p>
  <p>\u05D4\u05E9\u05DC\u05D8 \u05E4\u05D5\u05E2\u05DC \u05D1\u05E8\u05E9\u05EA \u05D4\u05D1\u05D9\u05EA\u05D9\u05EA \u05D1\u05DC\u05D1\u05D3. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DB\u05D1\u05D5\u05EA \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05DE\u05D7\u05D5\u05D1\u05E8\u05EA. \u05DC\u05D4\u05D3\u05DC\u05E7\u05D4 \u05D4\u05E9\u05EA\u05DE\u05E9\u05D5 \u05D1\u05E9\u05DC\u05D8 \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9.</p></div>`
    );
  }
  function renderRemote() {
    const device = currentTV(), live = tvOnline(), [title, description] = tvState[tv.status] || tvState.idle;
    const waiting = ["connecting", "approval"].includes(tv.status);
    $("#app").innerHTML = spaceHeader("remote", "", "\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05E9\u05DC\u05D8") + `<main class="tv-room" data-screen="remote">
    ${live ? `<div class="tv-head">${btn("tvMenu", tvArt + "<span><bdi>" + esc(tv.demo ? "\u05E9\u05DC\u05D8 \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4" : device.name) + "</bdi><small>" + (tv.demo ? "\u05D4\u05D3\u05D2\u05DE\u05D4 \xB7 \u05DC\u05DC\u05D0 \u05D7\u05D9\u05D1\u05D5\u05E8" : "\u05DE\u05D7\u05D5\u05D1\u05E8") + "</small></span>" + icon("chevron-down", 18), "tv-select" + (tv.demo ? " preview" : ""))}${tv.demo ? ib("tvExit", "x", "\u05E1\u05D9\u05D5\u05DD \u05D4\u05D4\u05D3\u05D2\u05DE\u05D4", "glass") : ""}</div>${tvControls()}` : `<section class="tv-welcome">
      ${device ? btn("tvMenu", "<bdi>" + esc(device.name) + "</bdi>" + icon("chevron-down", 17), "tv-name") : ""}
      ${tvArt}
      <div role="status"><h1>${waiting ? spin : ""}${device ? title : "\u05D4\u05E9\u05DC\u05D8 \u05E9\u05DC\u05E0\u05D5"}</h1>
      <p>${device ? description : "\u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D9\u05EA LG \u05D3\u05E8\u05DA \u05D4\u05E8\u05E9\u05EA \u05D4\u05D1\u05D9\u05EA\u05D9\u05EA. \u05D4\u05E9\u05DC\u05D8 \u05D9\u05D6\u05DB\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D7\u05D3\u05E8 \u05E9\u05D1\u05D7\u05E8\u05EA\u05DD."}</p></div>
      ${waiting ? btn("tvStop", "\u05D1\u05D9\u05D8\u05D5\u05DC", "pill") : device ? btn(
      "tvConnect",
      icon("refresh-cw", 17) + "\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DE\u05D7\u05D3\u05E9",
      "primary pill"
    ) + btn("tvEdit:" + device.id, "\u05E2\u05E8\u05D9\u05DB\u05EA \u05E4\u05E8\u05D8\u05D9 \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8", "link") : btn(
      tv.list.length ? "tvMenu" : "tvAdd",
      icon(tv.list.length ? "tv" : "plus") + (tv.list.length ? "\u05D1\u05D7\u05D9\u05E8\u05EA \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4" : "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4"),
      "primary pill"
    )}
      ${waiting ? "" : btn("tvDemo", "\u05D4\u05EA\u05E0\u05E1\u05D5\u05EA \u05D1\u05E9\u05DC\u05D8", "link")}</section>`}
    </main>`;
    if (live) {
      paintTVPad();
      updateTVAudio();
    }
  }
  var tvKey = (key, glyph, label2, cls = "") => btn("tvKey:" + key, glyph ? icon(glyph, 23) : label2, "tv-key " + cls, label2);
  function tvControls() {
    return `<section class="tv-shell" aria-label="\u05E9\u05DC\u05D8">
    <div class="tv-line">
    ${btn("tvOff", icon("power", 22), "tv-key tv-power", "\u05DB\u05D9\u05D1\u05D5\u05D9")}
    ${tvKey("inputs", "hdmi-port", "\u05DB\u05E0\u05D9\u05E1\u05D5\u05EA")}
    ${btn("tvPad", icon("touchpad", 24), "tv-key", "\u05DE\u05E9\u05D8\u05D7 \u05DE\u05D2\u05E2")}
    ${tvKey("apps", "grid-2x2", "\u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D5\u05EA")}</div>
    <div id="tv-pad"></div>
    <div class="tv-line tv-shortcuts">${tvKey("BACK", "corner-up-left", "\u05D7\u05D6\u05E8\u05D4")}${tvKey("HOME", "house", "\u05D1\u05D9\u05EA")}${tvKey("more", "ellipsis", "\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA")}</div>
    <div class="tv-lower">
      <div class="tv-rocker">${tvKey("louder", "plus", "\u05D4\u05D2\u05D1\u05E8\u05EA \u05E2\u05D5\u05E6\u05DE\u05EA \u05D4\u05E7\u05D5\u05DC")}<span id="tv-level">VOL</span>${tvKey("quieter", "minus", "\u05D4\u05E0\u05DE\u05DB\u05EA \u05E2\u05D5\u05E6\u05DE\u05EA \u05D4\u05E7\u05D5\u05DC")}</div>
      <div class="tv-center">${tvKey("mute", "volume-x", "\u05D4\u05E9\u05EA\u05E7\u05D4")}${tvKey("numbers", "", "123")}</div>
      <div class="tv-rocker">${tvKey("next", "chevron-up", "\u05E2\u05E8\u05D5\u05E5 \u05D4\u05D1\u05D0")}<span>CH</span>${tvKey("previous", "chevron-down", "\u05E2\u05E8\u05D5\u05E5 \u05E7\u05D5\u05D3\u05DD")}</div>
    </div>
    <div class="tv-line tv-media">${tvKey("rewind", "rewind", "\u05D4\u05E8\u05E6\u05D4 \u05DC\u05D0\u05D7\u05D5\u05E8")}${tvKey("play", "play", "\u05E0\u05D9\u05D2\u05D5\u05DF")}${tvKey("pause", "pause", "\u05D4\u05E9\u05D4\u05D9\u05D4")}${tvKey("forward", "fast-forward", "\u05D4\u05E8\u05E6\u05D4 \u05E7\u05D3\u05D9\u05DE\u05D4")}</div>
  </section>`;
  }
  function updateTVAudio() {
    const level = $("#tv-level"), mute = $('[data-a="tvKey:mute"]');
    if (!level || !mute) return;
    level.textContent = tv.volume ?? "VOL";
    mute.setAttribute("aria-pressed", String(!!tv.muted));
    mute.setAttribute("aria-label", tv.muted ? "\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05E9\u05EA\u05E7\u05D4" : "\u05D4\u05E9\u05EA\u05E7\u05D4");
  }
  function paintTVPad() {
    const area = $("#tv-pad");
    if (!area) return;
    stopTVHold();
    const toggle = $('[data-a="tvPad"]');
    toggle.setAttribute("aria-pressed", String(tv.pad));
    toggle.title = tv.pad ? "\u05DE\u05E2\u05D1\u05E8 \u05DC\u05D7\u05E6\u05D9\u05DD" : "\u05DE\u05E9\u05D8\u05D7 \u05DE\u05D2\u05E2";
    toggle.setAttribute("aria-label", toggle.title);
    for (const key of ["BACK", "HOME", "numbers", "more"])
      $('[data-a="tvKey:' + key + '"]').disabled = !tv.pointer;
    toggle.disabled = !tv.pointer;
    if (!tv.pointer) {
      area.innerHTML = tv.pointer === null ? spin : '<p dir="rtl">\u05D4\u05E0\u05D9\u05D5\u05D5\u05D8 \u05DC\u05D0 \u05D6\u05DE\u05D9\u05DF \u05DB\u05E8\u05D2\u05E2.<br>\u05E9\u05D0\u05E8 \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05E2\u05D3\u05D9\u05D9\u05DF \u05E4\u05E2\u05D9\u05DC\u05D9\u05DD.</p>';
      return;
    }
    if (tv.pad) {
      area.innerHTML = btn(
        "tvKey:click",
        icon("mouse-pointer-2", 28) + "<span>\u05D4\u05D7\u05DC\u05D9\u05E7\u05D5 \u05DC\u05D4\u05D6\u05D6\u05D4 \xB7 \u05D4\u05E7\u05D9\u05E9\u05D5 \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4</span>",
        "tv-track",
        "\u05DE\u05E9\u05D8\u05D7 \u05DE\u05D2\u05E2, \u05D4\u05E7\u05E9\u05D4 \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4"
      );
      bindTrack(area.firstElementChild);
    } else
      area.innerHTML = '<div class="tv-ring">' + ["UP", "LEFT", "ENTER", "RIGHT", "DOWN"].map(
        (key, i) => tvKey(
          key,
          ["chevron-up", "chevron-left", "", "chevron-right", "chevron-down"][i],
          ["\u05DC\u05DE\u05E2\u05DC\u05D4", "\u05E9\u05DE\u05D0\u05DC\u05D4", "OK", "\u05D9\u05DE\u05D9\u05E0\u05D4", "\u05DC\u05DE\u05D8\u05D4"][i],
          "tv-" + key
        )
      ).join("") + "</div>";
  }
  function tvSend(key, extra = {}) {
    if (!tvOnline() || tab !== "remote" || document.hidden || hosted && (ending || expired()))
      return;
    if (!tv.demo) {
      tv.worker?.postMessage({ type: "press", key, ...extra });
      return;
    }
    if (["louder", "quieter", "mute"].includes(key)) {
      if (key === "mute") tv.muted = !tv.muted;
      else
        tv.volume = Math.max(
          0,
          Math.min(100, tv.volume + (key === "louder" ? 1 : -1))
        );
      updateTVAudio();
    } else if (key !== "move") toast("\u05DE\u05E6\u05D1 \u05D4\u05D3\u05D2\u05DE\u05D4 \xB7 \u05DC\u05D0 \u05E0\u05E9\u05DC\u05D7\u05D5\u05EA \u05E4\u05E7\u05D5\u05D3\u05D5\u05EA");
  }
  function tvChoices(kind) {
    const area = dlg.querySelector('[data-tv-list="' + kind + '"]');
    if (!area) return;
    area.innerHTML = tv.options.map(
      (o, i) => btn(
        "tvChoice:" + i,
        icon(kind === "apps" ? "grid-2x2" : "hdmi-port") + "<bdi>" + esc(o.name) + "</bdi>",
        "tv-option"
      )
    ).join("") || "<p>\u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05DC\u05D0 \u05D4\u05D7\u05D6\u05D9\u05E8\u05D4 \u05E8\u05E9\u05D9\u05DE\u05D4 \u05D6\u05DE\u05D9\u05E0\u05D4.</p>";
  }
  function tvAction(a, k) {
    const device = tv.list.find((x) => x.id === k);
    switch (a) {
      case "help":
        tvHelp();
        break;
      case "settings":
      case "tvMenu":
        tvMenu();
        break;
      case "tvAdd":
        editTV();
        break;
      case "tvEdit":
        if (device) editTV(device);
        break;
      case "tvForget":
        if (device)
          confirmBox(
            "\u05D4\u05E1\u05E8\u05EA \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4",
            "\u05DC\u05D4\u05E1\u05D9\u05E8 \u05D0\u05EA " + esc(device.name) + " \u05D5\u05D0\u05EA \u05E4\u05E8\u05D8\u05D9 \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DE\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4?",
            () => forgetTV(device),
            "\u05D4\u05E1\u05E8\u05D4"
          );
        break;
      case "tvSelect":
        if (device === currentTV() && tv.status === "ready") closeModal();
        else if (device) selectTV(device);
        break;
      case "tvConnect":
        connectTV();
        break;
      case "tvStop":
      case "tvExit":
        closeModal();
        stopLink();
        renderRemote();
        break;
      case "tvDemo":
        stopLink();
        Object.assign(tv, { demo: true, volume: 15, pointer: true });
        renderRemote();
        break;
      case "tvPad":
        if (tv.pointer) {
          tv.pad = !tv.pad;
          paintTVPad();
        }
        break;
      case "tvOff": {
        const worker = tv.worker;
        if (tv.demo) tvSend("off");
        else if (worker)
          confirmBox(
            "\u05DB\u05D9\u05D1\u05D5\u05D9 \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4",
            "\u05DC\u05DB\u05D1\u05D5\u05EA \u05D0\u05EA \u05D4\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4 \u05D1\u05D7\u05D3\u05E8 " + esc(currentTV().name) + "? \u05DC\u05D4\u05D3\u05DC\u05E7\u05D4 \u05DE\u05D7\u05D3\u05E9 \u05D4\u05E9\u05EA\u05DE\u05E9\u05D5 \u05D1\u05E9\u05DC\u05D8 \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9.",
            () => {
              if (worker === tv.worker) tvSend("off");
            },
            "\u05DB\u05D9\u05D1\u05D5\u05D9"
          );
        break;
      }
      case "tvChoice": {
        const kind = dlg.querySelector("[data-tv-list]")?.dataset.tvList;
        if (kind && tv.options[k])
          tvSend("choose", { kind, value: tv.options[k].id });
        closeModal();
        break;
      }
      case "tvKey":
        if (!tvOnline()) break;
        if (k === "inputs" || k === "apps") {
          tv.options = [];
          modal(
            k === "apps" ? "\u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D5\u05EA" : "\u05DB\u05E0\u05D9\u05E1\u05D5\u05EA",
            `<div class="tv-options" data-tv-list="${k}">${spin}</div>`
          );
          if (tv.demo) {
            tv.options = (k === "apps" ? ["Netflix", "YouTube"] : ["HDMI 1", "HDMI 2"]).map((name) => ({ name, id: name }));
            tvChoices(k);
          } else tvSend(k);
        } else if (k === "numbers")
          modal(
            "\u05E2\u05E8\u05D5\u05E6\u05D9\u05DD",
            '<div class="tv-numbers">' + [..."123456789", "BACK", "0", "ENTER"].map(
              (n) => tvKey(
                n,
                n === "BACK" ? "corner-up-left" : "",
                n === "ENTER" ? "OK" : n === "BACK" ? "\u05D7\u05D6\u05E8\u05D4" : n
              )
            ).join("") + "</div>"
          );
        else if (k === "more")
          modal(
            "\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA",
            '<div class="tv-numbers">' + tvKey("MENU", "settings", "\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA") + tvKey("INFO", "info", "\u05DE\u05D9\u05D3\u05E2") + tvKey("EXIT", "x", "\u05D9\u05E6\u05D9\u05D0\u05D4") + "</div>"
          );
        else {
          tvSend(k);
          if (["MENU", "INFO", "EXIT", "ENTER"].includes(k) && dlg.open)
            closeModal();
        }
        break;
      default:
        return false;
    }
    return true;
  }
  var tvConsumed = /* @__PURE__ */ new WeakSet();
  function stopTVHold() {
    if (tv.hold) {
      clearTimeout(tv.hold.timer);
      tv.hold = null;
    }
    tv.endDrag?.();
  }
  document.addEventListener("pointerdown", (e) => {
    if (tab !== "remote" || !tvOnline() || e.button !== 0 || !e.isPrimary) return;
    const el = e.target.closest(".tv-key");
    if (!el || el.disabled) return;
    tvConsumed.delete(el);
    const key = el.dataset.a.split(":")[1];
    if (![
      "UP",
      "DOWN",
      "LEFT",
      "RIGHT",
      "louder",
      "quieter",
      "next",
      "previous"
    ].includes(key))
      return;
    stopTVHold();
    const hold = tv.hold = { el, pointer: e.pointerId };
    function repeat() {
      if (tv.hold !== hold || !el.isConnected || !tvOnline() || document.hidden || dlg.open)
        return stopTVHold();
      tvConsumed.add(el);
      tvSend(key);
      haptic(e, 5);
      hold.timer = setTimeout(repeat, 145);
    }
    hold.timer = setTimeout(repeat, 350);
  });
  document.addEventListener(
    "click",
    (e) => {
      const el = e.target.closest(".tv-key,.tv-track");
      if (el && tvConsumed.delete(el) && e.detail) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true
  );
  document.addEventListener("pointermove", (e) => {
    if (!tv.hold || tv.hold.pointer !== e.pointerId) return;
    const { el } = tv.hold, r = el.getBoundingClientRect();
    if (e.clientX < r.left - 7 || e.clientY < r.top - 7 || e.clientX > r.right + 7 || e.clientY > r.bottom + 7) {
      tvConsumed.add(el);
      stopTVHold();
    }
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
    document.addEventListener(
      type,
      (e) => {
        if (tv.hold && e.pointerId === tv.hold.pointer) {
          if (e.type === "pointercancel") tvConsumed.add(tv.hold.el);
          stopTVHold();
        }
      },
      true
    );
  window.addEventListener("blur", stopTVHold);
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest(".tv-shell")) e.preventDefault();
  });
  function bindTrack(el) {
    let drag2;
    el.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      stopTVHold();
      tvConsumed.delete(el);
      el.setPointerCapture(e.pointerId);
      drag2 = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
      tv.endDrag = () => {
        if (drag2) cancelAnimationFrame(drag2.frame);
        drag2 = tv.endDrag = null;
      };
    };
    function flush() {
      if (!drag2) return;
      drag2.frame = null;
      const scale = (v) => Math.max(-100, Math.min(100, Math.round(v * 2.7)));
      tvSend("move", { dx: scale(drag2.dx), dy: scale(drag2.dy) });
      drag2.dx = drag2.dy = 0;
    }
    el.onpointermove = (e) => {
      if (!drag2 || drag2.id !== e.pointerId) return;
      const dx = e.clientX - drag2.x, dy = e.clientY - drag2.y;
      if (!tvConsumed.has(el) && Math.hypot(dx, dy) < 5) return;
      tvConsumed.add(el);
      drag2.dx += dx;
      drag2.dy += dy;
      drag2.x = e.clientX;
      drag2.y = e.clientY;
      if (!drag2.frame) drag2.frame = requestAnimationFrame(flush);
    };
    el.onpointerup = el.onlostpointercapture = el.onpointercancel = (e) => {
      if (drag2 && drag2.id === e.pointerId) {
        if (drag2.frame && e.type === "pointerup") {
          cancelAnimationFrame(drag2.frame);
          flush();
        }
        stopTVHold();
      }
    };
  }
  function suspendRemote() {
    if (tab !== "remote" || !tv.worker) return;
    const resume = tv.status === "ready";
    stopLink();
    if (dlg.querySelector("[data-tv-list],.tv-numbers,#yes")) closeModal();
    if (resume) tv.status = "suspended";
    renderRemote();
  }
  function restoreRemote() {
    if (tab === "remote" && !document.hidden && tv.status === "suspended")
      connectTV();
  }
  document.addEventListener(
    "visibilitychange",
    () => document.hidden ? suspendRemote() : restoreRemote()
  );
  window.addEventListener("pagehide", suspendRemote);
  window.addEventListener("pageshow", restoreRemote);
  var icon = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n] || ""}</svg>`;
  var btn = (action, body, cls = "", title = "") => `<button type="button" data-a="${action}" class="${cls}" ${title ? 'aria-label="' + esc(title) + '" title="' + esc(title) + '"' : ""}>${body}${tapSurface(action, cls)}</button>`;
  var ib = (a, n, t, cls = "") => btn(a, icon(n), "ib " + cls, t);
  var val = (n, cl = "") => `<bdi dir="ltr" class="num ${cl}" ${hidden ? "" : "data-amount=" + n}>${hidden ? "\u2022\u2022\u2022\u2022" : money(n)}</bdi>`;
  var opt = (v, n, s) => `<option value="${esc(v)}" ${s == v ? "selected" : ""}>${esc(n)}</option>`;
  var options = (arr, s) => arr.map((n, i) => opt(i, n, s)).join("");
  var catopts = (k, arr = data().cats) => Object.keys(groups).map((t) => {
    let cs = arr.filter((c) => c.type === t);
    return cs.length ? `<optgroup label="${groups[t]}">${cs.map((c) => opt(c.key, c.name, k)).join("")}</optgroup>` : "";
  }).join("");
  var empty = (msg, action = "add", title = "\u05D4\u05D5\u05E1\u05E4\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4") => `<div class="empty">${icon("wallet", 34)}<p>${msg}</p>${btn(action, title, "link")}</div>`;
  var titles = {
    home: ["\u05D1\u05D9\u05EA", "house", "\u05D4\u05D7\u05D5\u05D3\u05E9 \u05E9\u05DC\u05E0\u05D5"],
    budget: ["\u05EA\u05DB\u05E0\u05D5\u05DF", "wallet", "\u05EA\u05DB\u05E0\u05D5\u05DF \u05D7\u05D5\u05D3\u05E9\u05D9"],
    rows: ["\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA", "arrow-left-right", "\u05D4\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05E9\u05DC\u05E0\u05D5"],
    goals: ["\u05D7\u05E1\u05DB\u05D5\u05E0\u05D5\u05EA", "piggy-bank", "\u05D4\u05D7\u05E1\u05DB\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC\u05E0\u05D5"],
    trends: ["\u05EA\u05D5\u05D1\u05E0\u05D5\u05EA", "chart-no-axes-combined", "\u05D4\u05EA\u05D5\u05D1\u05E0\u05D5\u05EA \u05E9\u05DC\u05E0\u05D5"]
  };
  var pets = {
    home: "bana",
    rows: "timon",
    budget: "belle",
    goals: "belle",
    trends: "milkey"
  };
  function portrait(name, cls = "") {
    if (hosted) return privatePortrait(name, cls);
    return '<picture aria-hidden="true" class="pixel ' + cls + '"><source media="(prefers-reduced-motion: reduce)" srcset="art/' + name + '.png"><img alt="" src="art/' + name + '.webp"></picture>';
  }
  var symbol = '<img class="monogram" src="mark.svg" alt="">';
  var art = () => '<div class="family" role="img" aria-label="\u05E2\u05D9\u05D3\u05DF, \u05D2\u05DC, \u05D1\u05D0\u05E0\u05D4, \u05D8\u05D9\u05DE\u05D5\u05DF, \u05D1\u05DC \u05D5\u05DE\u05D9\u05DC\u05E7\u05D9 \u05DE\u05D5\u05DC \u05D4\u05D9\u05DD"><i></i><i></i><i></i><i></i></div>';
  var visibilityButton = () => `<label class="ib amount-visibility" title="${hidden ? "\u05D4\u05E6\u05D2\u05EA \u05E1\u05DB\u05D5\u05DE\u05D9\u05DD" : "\u05D4\u05E1\u05EA\u05E8\u05EA \u05E1\u05DB\u05D5\u05DE\u05D9\u05DD"}">
    ${icon(hidden ? "eye-off" : "eye")}${nativeToggle("hide", hidden, "\u05D4\u05E1\u05EA\u05E8\u05EA \u05E1\u05DB\u05D5\u05DE\u05D9\u05DD")}
  </label>`;
  var quickButton = (action, label2) => btn(
    action,
    icon("plus", 21) + "<span>\u05D4\u05D5\u05E1\u05E4\u05D4</span>",
    "primary pill quick",
    label2
  );
  var searchBox = (id2, label2, value, cls = "") => `<div class="search ${cls}">${icon("search", 18)}<input type="search" dir="rtl" id="${id2}" aria-label="${label2}" placeholder="${label2}" value="${esc(value)}"></div>`;
  function spaceHeader(space, navigation, settings2) {
    return `<header><div class="wrap bar">
 ${spaceBrand(space)}
 ${navigation}
 <div class="flex tools">${spaceLauncher()}${btn("settings", portrait("together"), "duo glass", "\u05E2\u05D9\u05D3\u05DF \u05D5\u05D2\u05DC \xB7 " + settings2)}${ib("help", "circle-help", "\u05D0\u05D9\u05DA \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD?", "glass")}</div></div></header>`;
  }
  function spaceNav(id2, label2, items, index, previous = index) {
    return `<nav id="${id2}" aria-label="${label2}" style="--tabs:${items.length}">${lens(index, previous, items.length)}${items.map(({ action, artwork, title }, i) => btn(action, artwork + title, i === index ? "active" : "")).join("")}</nav>`;
  }
  var lastTab = "home";
  var trendView = "month";
  function lens(selected, previous, count) {
    return '<i class="lens" style="--n:' + count + ";--i:" + selected + ";--from:" + (selected - previous) + '"></i>';
  }
  function render() {
    if (hosted && tab === "spaces") return showSpacePicker();
    if (tab === "remote") return renderRemote();
    if (tab === "coupons") return renderWallet();
    const before = captureView();
    let openGroups = lastTab === tab && tab === "budget" ? Array.from(document.querySelectorAll("details.btable"), (el) => el.open) : [];
    let demo = state.mode === "demo", tabs = ["home", "rows", "budget", "trends"], index = (t) => tabs.indexOf(t === "goals" ? "budget" : t);
    const header = spaceHeader(
      "finance",
      spaceNav(
        "finance-tabs",
        "\u05E0\u05D9\u05D5\u05D5\u05D8 \u05E8\u05D0\u05E9\u05D9",
        tabs.map((k) => ({
          action: "tab:" + k,
          artwork: portrait(pets[k]),
          title: titles[k][0]
        })),
        index(tab),
        index(lastTab)
      ),
      "\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D5\u05D2\u05D9\u05D1\u05D5\u05D9"
    );
    $("#app").innerHTML = header + `<main class="wrap ${tab}">
 ${temporary ? '<div class="warning">\u05D4\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D0\u05D9\u05E0\u05D4 \u05D6\u05DE\u05D9\u05E0\u05D4. \u05D9\u05E9 \u05DC\u05D9\u05D9\u05E6\u05D0 \u05D2\u05D9\u05D1\u05D5\u05D9 \u05DC\u05E4\u05E0\u05D9 \u05E1\u05D2\u05D9\u05E8\u05EA \u05D4\u05D7\u05DC\u05D5\u05DF.</div>' : ""}
 ${demo ? '<div class="trial">\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D3\u05D5\u05D2\u05DE\u05D4 \u05D1\u05DC\u05D1\u05D3 ' + btn("switch", "\u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05D4\u05D3\u05D5\u05D2\u05DE\u05D4" + icon("chevron-left", 16), "link") + "</div>" : ""}
 <div class="toolbar"><h1>${titles[tab][2]}</h1>
 <div class="picker glass">${ib("next", "chevron-right", "\u05D4\u05D7\u05D5\u05D3\u05E9 \u05D4\u05D1\u05D0")}${btn("month", label(month), "date")}${ib("prev", "chevron-left", "\u05D4\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E7\u05D5\u05D3\u05DD")}</div>
 ${toolbarActions()}</div>
 <div class="content">${{ home, budget, rows: transactions, goals, trends: explore }[tab]()}</div>
 <footer>${saveStatus()} \xB7 ${btn("settings", "\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D5\u05D2\u05D9\u05D1\u05D5\u05D9", "link")}</footer></main>
 ${tab === "budget" && !hidden ? `<div id="planbar" role="group" aria-label="\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF" hidden>
   <span role="status" id="plan-count"></span>
   ${btn("resetplan", icon("rotate-ccw", 17) + "\u05D0\u05D9\u05E4\u05D5\u05E1", "pill plan-reset", "\u05D0\u05D9\u05E4\u05D5\u05E1 \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD")}
   ${btn("saveplan", icon("check", 19) + "\u05E9\u05DE\u05D9\u05E8\u05D4", "primary pill")}
 </div>` : ""}`;
    document.querySelectorAll("details.btable").forEach((group, i) => {
      group.open = !!openGroups[i];
    });
    document.querySelector("nav .active").setAttribute("aria-current", "page");
    document.querySelector(".subnav .current")?.setAttribute("aria-pressed", "true");
    for (const el of document.querySelectorAll(".netvalue .num, .summary .num")) {
      const room = el.parentElement.clientWidth;
      if (room && el.scrollWidth > room)
        el.style.fontSize = Math.max(
          14,
          Math.floor(
            parseFloat(getComputedStyle(el).fontSize) * room / el.scrollWidth
          )
        ) + "px";
    }
    revealView(before);
    lastTab = tab;
  }
  function explore() {
    let nav = '<div class="subnav glass">' + lens(+(trendView === "period"), +(previousTrend === "period"), 2) + btn("explore:month", "\u05D4\u05D7\u05D5\u05D3\u05E9", trendView === "month" ? "current" : "") + btn(
      "explore:period",
      "\u05DC\u05D0\u05D5\u05E8\u05DA \u05D6\u05DE\u05DF",
      trendView === "period" ? "current" : ""
    ) + "</div>";
    previousTrend = trendView;
    if (trendView === "period")
      return nav + '<p class="why">\u05D1\u05D7\u05E8\u05D5 \u05EA\u05E7\u05D5\u05E4\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05DD \u05D4\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF \u05D2\u05D3\u05DC \u05DE\u05D7\u05D5\u05D3\u05E9 \u05DC\u05D7\u05D5\u05D3\u05E9. \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05E2\u05DE\u05D5\u05D3\u05D4 \u05EA\u05E4\u05EA\u05D7 \u05D0\u05EA \u05D4\u05D7\u05D5\u05D3\u05E9 \u05E9\u05DC\u05D4.</p>' + trends();
    return nav + insights() + (categories(month).length ? '<details class="card fold"><summary>\u05DC\u05D0\u05DF \u05D4\u05DC\u05DA \u05D4\u05DB\u05E1\u05E3?</summary>' + breakdown() + "</details>" : "");
  }
  var previousTrend = "month";
  function heading(title, action, link) {
    return `<div class="between heading"><h2>${title}</h2>${action ? btn(action, link + icon("chevron-left", 16), "link") : ""}</div>`;
  }
  function history(n) {
    return Array.from({ length: n }, (_, i) => {
      let m = shift(month, i - n + 1);
      return { m, ...totals(m) };
    });
  }
  function home() {
    const t = totals();
    if (!rows().length) return emptyMonth();
    return `<section class="postcard">
 ${art()}
 <div class="ledger">
 <div class="flex netlabel">\u05DB\u05DE\u05D4 \u05E0\u05E9\u05D0\u05E8 \u05D4\u05D7\u05D5\u05D3\u05E9? ${ib("balance", "info", "\u05D0\u05D9\u05DA \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D9\u05EA\u05E8\u05D4?")}${visibilityButton()}</div>
 ${btn("balance", val(t.net, t.net < 0 ? "bad" : ""), "netvalue")}
 <div class="totals">${[
      ["inc", "\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA", "#009879"],
      ["out", "\u05D9\u05E6\u05D0", "#f27456"],
      ["sav", "\u05DC\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF", "#8973dc"]
    ].map(
      ([k, n, c]) => btn(
        "view:" + k,
        '<span><i style="background:' + c + '"></i>' + n + "</span>" + val(t[k])
      )
    ).join("")}</div>
 </div>
 </section>
 ${homeInsight()}
 <section class="card recent">${heading("\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05E0\u05D5\u05EA", "tab:rows", "\u05D4\u05DB\u05D5\u05DC")}${rowList(rows().slice(0, 3))}</section>`;
  }
  function breakdown() {
    let a = {};
    rows().forEach((r) => {
      let c = cat(r.cat);
      if (expense(c)) {
        let k = c.segment || "other";
        a[k] = (a[k] || 0) + r.amount;
      }
    });
    let items = Object.entries(a).filter((x) => x[1] > 0).sort((a2, b) => b[1] - a2[1]);
    if (!items.length) return empty("\u05D0\u05D9\u05DF \u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05DC\u05D4\u05E6\u05D2\u05D4 \u05D1\u05D7\u05D5\u05D3\u05E9 \u05D4\u05D6\u05D4");
    let total = sum(items, (x) => x[1]), pos = 0;
    if (items.length > 5)
      items = [...items.slice(0, 4), ["rest", sum(items.slice(4), (x) => x[1])]];
    return `<div class="break"><div class="donut"><svg viewBox="0 0 220 220">${items.map(([k, v], i) => {
      let len = v / total * 100, gap = items.length === 1 ? 0 : Math.min(1.05, len * 0.22), off = pos + gap / 2;
      pos += len;
      return `<circle cx="110" cy="110" r="93" pathLength="100" fill="none" stroke="${palette[i]}" stroke-width="28" stroke-dasharray="${len - gap} 100" stroke-dashoffset="-${off}" transform="rotate(-90 110 110)"><title>${segments[k] || "\u05E9\u05D0\u05E8 \u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA"} ${hidden ? "" : money(v)}</title></circle>`;
    }).join(
      ""
    )}</svg><div><small>\u05E1\u05D4\u05F4\u05DB \u05D4\u05D5\u05E6\u05D0\u05D5\u05EA</small>${val(totals().out)}</div></div>
 <div class="legend">${items.map(([k, v], i) => btn("seg:" + k, `<i style="background:${palette[i]}"></i><span>${segments[k] || "\u05E9\u05D0\u05E8 \u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA"}</span>${val(v)}<small>${Math.round(v / total * 100)}%</small>`)).join("")}</div></div>${Object.values(a).some((v) => v < 0) ? "<small>\u05D4\u05EA\u05E8\u05E9\u05D9\u05DD \u05DE\u05E6\u05D9\u05D2 \u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D5\u05EA \u05E2\u05DD \u05D4\u05D5\u05E6\u05D0\u05D4 \u05E0\u05D8\u05D5 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA. \u05D4\u05E1\u05DB\u05D5\u05DD \u05D4\u05DB\u05D5\u05DC\u05DC \u05DB\u05D5\u05DC\u05DC \u05D2\u05DD \u05D6\u05D9\u05DB\u05D5\u05D9\u05D9\u05DD.</small>" : ""}`;
  }
  function rowList(rr) {
    return rr.length ? rr.map((r) => {
      let c = cat(r.cat), isIn = c.type === "income", sgn = isIn ? 1 : -1, v = sgn * r.amount;
      let logos = {
        wolt: '<em class="wolt">Wolt</em>',
        netflix: '<em class="netflix">N</em>',
        zara: '<em class="zara">ZARA</em>',
        \u05E9\u05D5\u05E4\u05E8\u05E1\u05DC: '<em class="shop">\u05E9</em>',
        \u05E4\u05D6: '<em class="paz">\u05E4\u05D6</em>'
      };
      let logo = Object.hasOwn(logos, r.name.toLowerCase()) ? logos[r.name.toLowerCase()] : `<em style="--c:${isIn ? "#119d7b" : c.type === "save" ? "#9367da" : palette[c.name.length % 6]}">${icon(c.icon, 22)}</em>`;
      return btn(
        isSalary(r.cat) ? "salaries:" + r.date.slice(0, 7) : "edit:" + r.id,
        `${logo}<span class="desc"><strong dir="auto">${esc(r.name)}</strong><small>${esc(c.name === r.name ? types[c.type] : c.name)} \xB7 ${people[r.person]}${r.maxDay ? r.installment ? " \xB7 \u05EA\u05E9\u05DC\u05D5\u05DD MAX" : " \xB7 MAX" : ""}</small></span><span class="cost"><bdi dir="ltr" class="num ${v > 0 ? "green" : c.type === "save" ? "purple" : ""}">${hidden ? "\u2022\u2022\u2022\u2022" : (v > 0 ? "+" : "\u2212") + money(Math.abs(v))}</bdi><small>${r.recurring ? "\u05E7\u05D1\u05D5\u05E2\u05D4 \xB7 " + r.date.slice(5, 7) + "/" + r.date.slice(2, 4) : short(r.date)}</small></span>`,
        "row"
      );
    }).join("") : empty("\u05D0\u05D9\u05DF \u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05DC\u05D4\u05E6\u05D2\u05D4");
  }
  function summary(arr) {
    return '<section class="card summary">' + arr.map(
      ([n, v]) => "<div><small>" + n + "</small>" + (typeof v === "number" ? val(v) : "<strong>" + v + "</strong>") + "</div>"
    ).join("") + "</section>";
  }
  icons.sparkles ??= '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>';
  var autoChip = () => isAuto() ? '<span class="autochip on">' + icon("sparkles", 14) + "\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9</span>" : '<span class="autochip">\u05D9\u05D3\u05E0\u05D9</span>';
  function budgetBar() {
    return `<div class="budgetintro"><p class="why">${isAuto() ? "\u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05E9\u05DC " + label(month) + " \u05D9\u05DE\u05E9\u05D9\u05DA \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05DC\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D4\u05D1\u05D0\u05D9\u05DD, \u05E2\u05D3 \u05E9\u05EA\u05E9\u05E0\u05D5 \u05D7\u05D5\u05D3\u05E9 \u05DE\u05E1\u05D5\u05D9\u05DD." : "\u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05E9\u05DC " + label(month) + " \u05D9\u05D3\u05E0\u05D9 \u05D5\u05DC\u05D0 \u05DE\u05DE\u05E9\u05D9\u05DA \u05DC\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D4\u05D1\u05D0\u05D9\u05DD."}</p>${btn("planningHelp", icon("sliders-horizontal", 19) + "<span>\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05EA\u05E7\u05E6\u05D9\u05D1</span>" + autoChip(), "primary pill budgetopt")}</div>`;
  }
  function budget() {
    const p = plan(), t = totals(month, true);
    return planningTabs() + (hidden ? btn("clearhide", "\u05D4\u05E6\u05D2\u05EA \u05D4\u05E1\u05DB\u05D5\u05DE\u05D9\u05DD \u05DC\u05E2\u05E8\u05D9\u05DB\u05D4", "soft") : "") + summary([
      ["\u05D4\u05DB\u05E0\u05E1\u05D4 \u05DE\u05EA\u05D5\u05DB\u05E0\u05E0\u05EA", t.inc],
      ["\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D4\u05D5\u05E6\u05D0\u05D5\u05EA", t.out],
      ["\u05D9\u05E2\u05D3 \u05D7\u05D9\u05E1\u05DB\u05D5\u05DF", t.sav],
      ["\u05D9\u05D9\u05E9\u05D0\u05E8 \u05DC\u05E4\u05D9 \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF", t.net]
    ]) + btn(
      "salaries",
      '<span class="pay-title">' + icon("banknote", 21) + '\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA</span><span class="pay-value">' + val(p.i + p.g) + icon("pencil", 16) + "</span>",
      "card salary-card"
    ) + budgetBar() + Object.keys(groups).map((g) => {
      let list = data().cats.filter((c) => c.type === g && !isSalary(c.key)), good = expense(list[0]), s = sum(list, (c) => p[c.key] || 0), u = sum(list, (c) => actual(c.key));
      return `<details class="card btable fold"><summary><span class="gname"><span class="gicon">${icon({ income: "trending-up", fixed: "house", variable: "shopping-cart", debt: "credit-card", save: "piggy-bank" }[g] || "tag", 19)}</span>${g === "income" ? "\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA" : groups[g]}</span><span class="planline">\u05EA\u05DB\u05E0\u05D5\u05DF ${val(s)}</span></summary><div class="between heading"><small>\u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05E1\u05DB\u05D5\u05DD \u05D1\u05E4\u05D5\u05E2\u05DC \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DE\u05D4 \u05E0\u05E8\u05E9\u05DD.</small>${btn("newcat:" + g, icon("plus", 17) + "\u05D4\u05D5\u05E1\u05E4\u05D4", "link")}</div><div class="brow meta"><span>\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4</span><span>\u05EA\u05DB\u05E0\u05D5\u05DF (\u20AA)</span><span>\u05D1\u05E4\u05D5\u05E2\u05DC</span><span>\u05D4\u05E4\u05E8\u05E9</span></div>` + list.map((c) => {
        let v = actual(c.key), target = p[c.key] || 0, d = (target - v) * (good ? 1 : -1);
        return `<div class="brow">${btn("cat:" + c.key, icon(c.icon, 18) + "<span>" + esc(c.name) + "</span>", "cname")}<span class="planedit"><input ${hidden ? "disabled" : ""} type="${hidden ? "password" : "text"}" inputmode="decimal" autocomplete="off" class="amt" value="${hidden ? "" : target ? amountText(target) : "0"}" placeholder="0" enterkeyhint="done" data-plan="${c.key}" data-orig="${target}" aria-label="\u05EA\u05DB\u05E0\u05D5\u05DF ${esc(c.name)}"></span>${btn("actual:" + c.key, val(v) + icon("pencil", 14), "act")}${val(d, d < 0 ? "bad" : d ? "green" : "")}</div>`;
      }).join("") + `<div class="brow sum">\u05E1\u05D4\u05F4\u05DB ${val(s)}${val(u)}${val((s - u) * (good ? 1 : -1))}</div></details>`;
    }).join("");
  }
  var segFilter = "";
  function filtered() {
    let rr = rows(scope === "month" ? month : null);
    return rr.filter((r) => {
      let c = cat(r.cat);
      return throughDate(r, month, throughDay) && (person === "all" || person == r.person) && (!catFilter || catFilter === c.key) && (!segFilter || segFilter.split(",").includes(c.segment || "other")) && (filter === "all" || (filter === "out" ? expense(c) : c.type === filter)) && [r.name, c.name, methods[r.method], short(r.date)].join(" ").toLowerCase().includes(query.toLowerCase());
    });
  }
  function maxPeriodNote(list, m) {
    const days = new Set(
      list.filter((r) => r.maxDay && expense(cat(r.cat))).map((r) => r.maxDay)
    );
    if (!days.size) return "";
    return '<p class="why">' + (days.size === 1 ? '\u05DE\u05D7\u05D6\u05D5\u05E8 MAX \xB7 <bdi dir="ltr">' + cycleRange(m, [...days][0]) + "</bdi>" : "\u05E2\u05E1\u05E7\u05D0\u05D5\u05EA MAX \u05DE\u05E9\u05D5\u05D9\u05DB\u05D5\u05EA \u05DC\u05E4\u05D9 \u05DE\u05D5\u05E2\u05D3 \u05D4\u05D7\u05D9\u05D5\u05D1 \u05E9\u05E0\u05E9\u05DE\u05E8 \u05D1\u05DB\u05DC \u05D9\u05D9\u05D1\u05D5\u05D0") + "</p>";
  }
  function results() {
    let list = filtered();
    return `<div class="between note"><span>${list.length} \u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \xB7 \u05E0\u05D8\u05D5 ${val(sum(list, (r) => r.amount * (cat(r.cat).type === "income" ? 1 : -1)))}</span>${btn("csv", icon("download", 16) + "\u05D9\u05D9\u05E6\u05D5\u05D0 CSV", "link")}</div>${scope === "month" ? maxPeriodNote(list, month) : ""}${rowList(list)}`;
  }
  function transactions() {
    const active = filter !== "all" || scope !== "month" || person !== "all" || catFilter || segFilter || throughDay < 31;
    return `<section class="card"><p class="why rowhelp">\u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05EA\u05E0\u05D5\u05E2\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05EA\u05E7\u05DF \u05E1\u05DB\u05D5\u05DD \u05D0\u05D5 \u05DC\u05E9\u05E0\u05D5\u05EA \u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4.</p><div class="flex">${searchBox("query", "\u05D7\u05D9\u05E4\u05D5\u05E9 \u05EA\u05E0\u05D5\u05E2\u05D4", query)}${btn("filters", icon("list-filter", 18) + "\u05E1\u05D9\u05E0\u05D5\u05DF", "soft")}</div><div class="filters" id="advanced" style="margin:14px 0;display:${active ? "flex" : "none"}">
 <select id="scope" aria-label="\u05D8\u05D5\u05D5\u05D7">${opt("month", "\u05D4\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E0\u05D1\u05D7\u05E8", scope) + opt("all", "\u05DB\u05DC \u05D4\u05EA\u05E7\u05D5\u05E4\u05D5\u05EA", scope)}</select>
 <select id="person" aria-label="\u05DE\u05D9 \u05E9\u05D9\u05DC\u05DD">${opt("all", "\u05DB\u05D5\u05DC\u05DD", person) + options(people, person)}</select><select id="filter" aria-label="\u05E1\u05D5\u05D2">${Object.entries(
      { all: "\u05DB\u05DC \u05D4\u05E1\u05D5\u05D2\u05D9\u05DD", out: "\u05DB\u05DC \u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA", ...groups }
    ).map(([k, n]) => opt(k, n, filter)).join("")}</select>
 <select id="catFilter" aria-label="\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4">${opt("", "\u05DB\u05DC \u05D4\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D5\u05EA", catFilter) + catopts(catFilter)}</select>${btn("reset", "\u05E0\u05D9\u05E7\u05D5\u05D9", "link")}</div>
 ${throughDay < 31 ? btn("reset", "\u05D9\u05DE\u05D9\u05DD 1\u2013" + throughDay + icon("x", 14), "demo") : ""}${segFilter ? btn("reset", (segments[segFilter] || "\u05E9\u05D0\u05E8 \u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA") + icon("x", 14), "demo") : ""}<div id="results">${results()}</div></section>`;
  }
  var saved = (k) => cat(k).opening + sum(data().rows.filter((r) => r.cat === k && r.date.slice(0, 7) <= month));
  function goalCards(n) {
    return data().cats.filter((c) => c.type === "save").slice(0, n).map((c, i) => {
      let v = saved(c.key), pct = c.goal ? Math.round(100 * v / c.goal) : 0;
      return `<div class="goal" style="--c:${palette[i % 6]}"><div class="between"><h3>${icon(c.icon, 21)} ${esc(c.name)}</h3>${ib("cat:" + c.key, "pencil", "\u05E2\u05E8\u05D9\u05DB\u05EA \u05D9\u05E2\u05D3")}</div>
 <div class="between">${val(v)}<small>${c.goal ? "\u05DE\u05EA\u05D5\u05DA " + val(c.goal) : "\u05DC\u05DC\u05D0 \u05EA\u05E7\u05E8\u05D4"}</small></div>
 <div class="track"><i style="width:${Math.min(Math.max(pct, 0), 100)}%"></i></div><div class="between"><small>${c.goal ? pct + "% \u05DE\u05D4\u05D9\u05E2\u05D3" : ""}</small>${btn("actual:" + c.key, "\u05D4\u05E4\u05E7\u05D3\u05D5\u05EA \u05D5\u05DE\u05E9\u05D9\u05DB\u05D5\u05EA", "link")}</div></div>`;
    }).join("");
  }
  function goals() {
    let cs = data().cats.filter((c) => c.type === "save"), t = totals();
    let recent = history(4).slice(0, 3).map((m) => m.out).filter((v) => v > 0), avg = recent.length ? sum(recent, (v) => v) / recent.length : 0, reserve = saved("sos");
    return planningTabs() + '<p class="why">\u05DB\u05D3\u05D9 \u05DC\u05E8\u05D0\u05D5\u05EA \u05DB\u05DE\u05D4 \u05DB\u05D1\u05E8 \u05E6\u05D1\u05E8\u05EA\u05DD, \u05D4\u05D2\u05D3\u05D9\u05E8\u05D5 \u05DC\u05DB\u05DC \u05D9\u05E2\u05D3 \u05D9\u05EA\u05E8\u05EA \u05E4\u05EA\u05D9\u05D7\u05D4 \u05D5\u05E8\u05E9\u05DE\u05D5 \u05E8\u05E7 \u05D4\u05E4\u05E7\u05D3\u05D5\u05EA \u05D5\u05DE\u05E9\u05D9\u05DB\u05D5\u05EA \u05E9\u05D1\u05D9\u05E6\u05E2\u05EA\u05DD \u05DE\u05D0\u05D6.</p>' + summary([
      ["\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF \u05DE\u05E6\u05D8\u05D1\u05E8", sum(cs, (c) => saved(c.key))],
      ["\u05D4\u05E4\u05E7\u05D3\u05D5\u05EA \u05E0\u05D8\u05D5 \u05D4\u05D7\u05D5\u05D3\u05E9", t.sav],
      ["\u05E9\u05D9\u05E2\u05D5\u05E8 \u05D7\u05D9\u05E1\u05DB\u05D5\u05DF", t.inc ? t.rate + "%" : "\u2014"],
      ["\u05D9\u05E2\u05D3 \u05D7\u05D5\u05D3\u05E9\u05D9", totals(month, true).sav]
    ]) + `<section class="card">${heading("\u05D4\u05D9\u05E2\u05D3\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5", "newcat:save", "\u05D9\u05E2\u05D3 \u05D7\u05D3\u05E9")}<div class="goalgrid">${goalCards()}</div></section><section class="card stack"><h2>\u05DB\u05DE\u05D4 \u05D6\u05DE\u05DF \u05DE\u05DB\u05E1\u05D4 ${esc(cat("sos").name)}?</h2><div class="tip">${avg ? (hidden ? "\u2022\u2022\u2022\u2022" : (reserve / avg).toFixed(1)) + " \u05D7\u05D5\u05D3\u05E9\u05D9 \u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \xB7 \u05DC\u05E4\u05D9 \u05DE\u05DE\u05D5\u05E6\u05E2 \u05E9\u05DC " + val(Math.round(avg)) + " \u05D1\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05E2\u05DD \u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05DE\u05EA\u05D5\u05DA \u05E9\u05DC\u05D5\u05E9\u05EA \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D4\u05E7\u05D5\u05D3\u05DE\u05D9\u05DD." : "\u05DC\u05D0 \u05E0\u05E8\u05E9\u05DE\u05D5 \u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05D1\u05E9\u05DC\u05D5\u05E9\u05EA \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D4\u05E7\u05D5\u05D3\u05DE\u05D9\u05DD."}</div></section>`;
  }
  function splitPanel(title, names, field2, entries) {
    const aggr = names.map((name, i) => [
      name,
      sum(entries.filter((r) => r[field2] === i))
    ]);
    let largest = Math.max(1, ...aggr.map(([, n]) => Math.abs(n)));
    return '<section class="card">' + heading(title) + aggr.map(
      ([name, n], i) => `<div class="split" style="--c:${palette[i]}"><div class="between"><span>${name}</span>${val(n)}</div><div class="track"><i style="width:${Math.abs(n) / largest * 100}%"></i></div></div>`
    ).join("") + "</section>";
  }
  function trends() {
    const list = period ? history(period) : [
      ...new Set(
        rows(null).map(budgetMonth).filter((m) => m <= month)
      )
    ].sort().map((m) => ({ m, ...totals(m) })), max = Math.max(
      1,
      ...list.flatMap((r) => [r.inc, r.out, r.sav].map(Math.abs))
    ), obj = { inc: "\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA", out: "\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA", sav: "\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF" }, colors = ["#13ae97", "#fa947c", "#9884ea"];
    const selected = new Set(list.map((t) => t.m)), entries = data().rows.filter(
      (r) => selected.has(budgetMonth(r)) && expense(cat(r.cat))
    );
    return `<div class="between"><h2>\u05E1\u05D9\u05DB\u05D5\u05DD \u05DC\u05EA\u05E7\u05D5\u05E4\u05D4</h2><select id="period" aria-label="\u05EA\u05E7\u05D5\u05E4\u05D4">${[3, 6, 12, 24].map((n) => opt(n, n + " \u05D7\u05D5\u05D3\u05E9\u05D9\u05DD", period)).join("") + opt(0, "\u05DE\u05D0\u05D6 \u05D4\u05D4\u05EA\u05D7\u05DC\u05D4 \u05E2\u05D3 \u05D4\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E0\u05D1\u05D7\u05E8", period)}</select></div>` + summary([
      ...Object.entries(obj).map(([k, n]) => [n, sum(list, (t) => t[k])]),
      ["\u05D9\u05EA\u05E8\u05D4", sum(list, (t) => t.net)]
    ]) + `<section class="card"><div class="flex keys">${Object.values(obj).map(
      (v, i) => '<span><i style="background:' + colors[i] + '"></i>' + v + "</span>"
    ).join(
      ""
    )}</div><div class="scroll"><div class="chart" style="min-width:${list.length * 65}px">${list.map(
      (t) => btn(
        "goto:" + t.m,
        Object.keys(obj).map(
          (k, i) => `<i style="height:${Math.abs(t[k]) * 88 / max}%;background:${colors[i]};${t[k] < 0 ? "opacity:.4;border:1px dashed black" : ""}"></i>`
        ).join("") + "<small>" + t.m.slice(5) + "/" + t.m.slice(2, 4) + "</small>",
        "",
        label(t.m)
      )
    ).join("")}</div></div>
 ${list.some((t) => Math.min(t.inc, t.sav, t.out) < 0) ? "<small>\u05DE\u05E1\u05D2\u05E8\u05EA \u05D1\u05E7\u05D5 \u05DE\u05E7\u05D5\u05D5\u05E7\u05D5 \u05DE\u05E6\u05D9\u05D9\u05E0\u05EA \u05E1\u05DB\u05D5\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D1\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8.</small>" : ""}<details class="fold figures"><summary>\u05E1\u05DB\u05D5\u05DE\u05D9\u05DD \u05DC\u05E4\u05D9 \u05D7\u05D5\u05D3\u05E9</summary><div class="scroll"><div class="history"><div class="brow meta"><span>\u05D7\u05D5\u05D3\u05E9</span><span>\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA</span><span>\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA</span><span>\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF</span><span>\u05D9\u05EA\u05E8\u05D4</span></div>${list.reverse().map(
      (t) => btn(
        "goto:" + t.m,
        "<span>" + label(t.m) + "</span>" + val(t.inc) + val(t.out) + val(t.sav) + val(t.net),
        "brow"
      )
    ).join(
      ""
    )}</div></div></details></section><details class="card fold"><summary>\u05DE\u05D9 \u05E9\u05D9\u05DC\u05DD \u05D5\u05D0\u05D9\u05DA?</summary><div class="grid">${splitPanel("\u05DE\u05D9 \u05E9\u05D9\u05DC\u05DD?", people, "person", entries)}${splitPanel("\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05DC\u05E4\u05D9 \u05D0\u05DE\u05E6\u05E2\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD", methods, "method", entries)}</div></details>`;
  }
  var installed = () => window.navigator.standalone === true || window.matchMedia?.("(display-mode: standalone)").matches;
  var onApple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  var brandMark = () => '<div class="brand introbrand">' + symbol + '<strong dir="ltr">Galidan</strong></div>';
  function welcome() {
    closeModal();
    const shortcut = !installed() && onApple();
    $("#app").innerHTML = `<main class="arrival">
 <div class="cover">
 ${art()}
 <div class="story">
 ${brandMark()}
 <h1>\u05D4\u05D9\u05D9 \u05E2\u05D9\u05D3\u05DF \u05D5\u05D2\u05DC!</h1>
 <p>\u05DB\u05DE\u05D4 \u05E0\u05E9\u05D0\u05E8 \u05DC\u05DB\u05DD \u05D1\u05E1\u05D5\u05E3 \u05D4\u05D7\u05D5\u05D3\u05E9, \u05D5\u05DB\u05DE\u05D4 \u05D1\u05D0\u05DE\u05EA \u05E2\u05D1\u05E8 \u05DC\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF? \u05D1\u05D5\u05D0\u05D5 \u05E0\u05D2\u05DC\u05D4 \u05D9\u05D7\u05D3.</p>
 ${temporary ? '<div class="warning">\u05D0\u05D9\u05DF \u05E9\u05DE\u05D9\u05E8\u05D4 \u05E7\u05D1\u05D5\u05E2\u05D4 \u05D1\u05D7\u05DC\u05D5\u05DF \u05D4\u05D6\u05D4. \u05E4\u05EA\u05D7\u05D5 \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05E8\u05D2\u05D9\u05DC \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D6\u05E0\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD.</div>' : ""}
 ${btn("start", "\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D9\u05D7\u05D3" + icon("chevron-left", 19), "primary pill begin")}
 ${btn("demo", "\u05E7\u05D5\u05D3\u05DD \u05E0\u05E8\u05D0\u05D4 \u05D3\u05D5\u05D2\u05DE\u05D4", "link preview")}
 <div class="safety">${icon("lock-keyhole", 15)} ${hosted ? "\u05E8\u05E7 \u05DC\u05E9\u05E0\u05D9 \u05D4\u05D7\u05E9\u05D1\u05D5\u05E0\u05D5\u05EA \u05E9\u05D0\u05D5\u05E9\u05E8\u05D5 \u05D9\u05E9 \u05D2\u05D9\u05E9\u05D4 \u05DC\u05EA\u05E7\u05E6\u05D9\u05D1" : remote ? "\u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05D9\u05DD \u05D1\u05DE\u05D7\u05E9\u05D1 \u05D4\u05D1\u05D9\u05EA\u05D9 \u05D5\u05DE\u05E9\u05D5\u05EA\u05E4\u05D9\u05DD \u05DC\u05E9\u05E0\u05D9\u05E0\u05D5" : "\u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05D9\u05DD \u05E8\u05E7 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4"}</div>
 </div></div>
 <div class="coverlinks">${shortcut ? btn("install", icon("share", 16) + "\u05D4\u05D5\u05E1\u05E4\u05D4 \u05DC\u05DE\u05E1\u05DA \u05D4\u05D1\u05D9\u05EA", "link") : ""}${btn("recover", "\u05E9\u05D7\u05D6\u05D5\u05E8 \u05DE\u05D2\u05D9\u05D1\u05D5\u05D9", "link")}${hosted ? btn("logout", "\u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05D4\u05D7\u05E9\u05D1\u05D5\u05DF", "link") : ""}</div></main>`;
    window.scrollTo(0, 0);
  }
  function enter(mode) {
    state.mode = mode;
    month = defaultMonth();
    hidden = false;
    if (mode === "real") state.started = true;
    go("home");
    persist();
  }
  function installHelp() {
    modal(
      "Galidan \u05D1\u05DE\u05E1\u05DA \u05D4\u05D1\u05D9\u05EA",
      `<div class="flex"><img src="gi-180.png" width="58" height="58" style="border-radius:15px" alt=""><h3>Galidan</h3></div>
 <p>\u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D1\u05BESafari \u05D1\u05D0\u05D9\u05D9\u05E4\u05D5\u05DF.</p>
 <div class="tip">1. \u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05E9\u05D9\u05EA\u05D5\u05E3 ${icon("share", 17)}<br>2. \u05D1\u05D7\u05E8\u05D5 \u05F4\u05D4\u05D5\u05E1\u05E4\u05D4 \u05DC\u05DE\u05E1\u05DA \u05D4\u05D1\u05D9\u05EA\u05F4.<br>3. \u05D4\u05E4\u05E2\u05D9\u05DC\u05D5 \u05F4\u05E4\u05EA\u05D9\u05D7\u05D4 \u05DB\u05D9\u05D9\u05E9\u05D5\u05DD \u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8\u05F4 \u05D5\u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05F4\u05D4\u05D5\u05E1\u05E3\u05F4.</div>
 <p>\u05D4\u05D9\u05DB\u05E0\u05E1\u05D5 \u05DE\u05D4\u05E1\u05DE\u05DC \u05D4\u05D7\u05D3\u05E9 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D6\u05E0\u05EA \u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD. \u05D0\u05DD \u05DB\u05D1\u05E8 \u05D4\u05EA\u05D7\u05DC\u05EA\u05DD \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF, \u05D9\u05D9\u05E6\u05D0\u05D5 \u05D2\u05D9\u05D1\u05D5\u05D9 \u05D1\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D5\u05E9\u05D7\u05D6\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05D1\u05D9\u05D9\u05E9\u05D5\u05DD \u05D0\u05DD \u05D4\u05E8\u05E9\u05D5\u05DE\u05D5\u05EA \u05D0\u05D9\u05E0\u05DF \u05DE\u05D5\u05E4\u05D9\u05E2\u05D5\u05EA.</p>
 ${btn("close", "\u05D4\u05D1\u05E0\u05EA\u05D9", "primary pill")}`
    );
  }
  function toolbarActions() {
    if (tab !== "rows" && tab !== "home") return "";
    return quickButton("quick", "\u05D4\u05D5\u05E1\u05E4\u05D4 \u05D0\u05D5 \u05D9\u05D9\u05D1\u05D5\u05D0");
  }
  function planningTabs() {
    let i = +(tab === "goals");
    return `<div class="subnav glass">${lens(i, ["budget", "goals"].includes(lastTab) ? +(lastTab === "goals") : i, 2)}${btn("tab:budget", "\u05EA\u05E7\u05E6\u05D9\u05D1", i ? "" : "current")}${btn("tab:goals", "\u05D7\u05E1\u05DB\u05D5\u05E0\u05D5\u05EA", i ? "current" : "")}</div>`;
  }
  function emptyMonth() {
    return `<section class="postcard blankhero">
 ${art()}
 <div class="ledger">
 <div class="stepcount"><i></i><i></i><i></i> \u05D4\u05DB\u05E0\u05E1\u05D5\u05EA \xB7 \u05E9\u05DC\u05D1 1 \u05DE\u05EA\u05D5\u05DA 3</div>
 <h2>\u05DE\u05D4 \u05D4\u05E0\u05D8\u05D5 \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9 \u05E9\u05DC\u05DB\u05DD?</h2>
 <p>\u05DE\u05D2\u05D3\u05D9\u05E8\u05D9\u05DD \u05E4\u05E2\u05DD \u05D0\u05D7\u05EA \u05D0\u05EA \u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E9\u05DC \u05E9\u05E0\u05D9\u05DB\u05DD. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05D5\u05EA\u05DF \u05D1\u05DB\u05DC \u05E2\u05EA.</p>
 ${btn("salaries", icon("pencil", 18) + "\u05D4\u05D2\u05D3\u05E8\u05EA \u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA", "primary pill")}
 ${btn("salary", icon("upload", 18) + "\u05D4\u05E2\u05DC\u05D0\u05EA \u05EA\u05DC\u05D5\u05E9 \u05E9\u05DB\u05E8", "link")}
 </div></section>
 ${btn("quick", "\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D1\u05D4\u05D5\u05E6\u05D0\u05D4 \u05D0\u05D5 \u05D1\u05D4\u05E4\u05E7\u05D3\u05D4?" + icon("chevron-left", 16), "link alternate")}`;
  }
  function quick() {
    modal(
      "\u05DE\u05D4 \u05EA\u05E8\u05E6\u05D5 \u05DC\u05D4\u05D5\u05E1\u05D9\u05E3?",
      `<div class="emptytools">
 ${taskButton("add", "pencil", "\u05EA\u05E0\u05D5\u05E2\u05D4 \u05D0\u05D7\u05EA", "\u05E8\u05DB\u05D9\u05E9\u05D4, \u05EA\u05E9\u05DC\u05D5\u05DD \u05D1\u05DE\u05D6\u05D5\u05DE\u05DF \u05D0\u05D5 \u05D4\u05D7\u05D6\u05E8")}
 ${taskButton("import", "credit-card", "\u05E4\u05D9\u05E8\u05D5\u05D8 \u05D0\u05E9\u05E8\u05D0\u05D9 \u05D0\u05D5 \u05D1\u05E0\u05E7", "\u05DE\u05E2\u05DC\u05D9\u05DD \u05E7\u05D1\u05E6\u05D9\u05DD \u05D5\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D0\u05D9\u05DC\u05D5 \u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05DC\u05E2\u05D3\u05DB\u05DF")}
 ${taskButton("howIncome", "banknote", "\u05D4\u05DB\u05E0\u05E1\u05D4", "\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA \u05D0\u05D5 \u05D4\u05DB\u05E0\u05E1\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA")}
 ${taskButton("deposit", "piggy-bank", "\u05D4\u05E4\u05E7\u05D3\u05D4 \u05DC\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF", "\u05E8\u05D5\u05E9\u05DE\u05D9\u05DD \u05DB\u05E1\u05E3 \u05E9\u05DB\u05D1\u05E8 \u05D4\u05E2\u05D1\u05E8\u05EA\u05DD \u05DC\u05D9\u05E2\u05D3")}
 </div>`
    );
  }
  function taskButton(action, i, t, s) {
    return btn(
      action,
      icon(i, 22) + "<span><b>" + t + "</b><small>" + s + "</small></span>" + icon("chevron-left", 18),
      "task"
    );
  }
  function salaries(effective = month, draft = {}) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(effective) || effective < "1900-01" || effective > "2200-12") {
      toast("\u05D1\u05D7\u05E8\u05D5 \u05D7\u05D5\u05D3\u05E9 \u05EA\u05E7\u05D9\u05DF");
      return;
    }
    if (hidden) {
      modal(
        "\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA",
        '<p>\u05D4\u05E1\u05DB\u05D5\u05DE\u05D9\u05DD \u05DE\u05D5\u05E1\u05EA\u05E8\u05D9\u05DD. \u05DB\u05D3\u05D9 \u05DC\u05E2\u05E8\u05D5\u05DA \u05D0\u05EA \u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA, \u05D4\u05E6\u05D9\u05D2\u05D5 \u05D0\u05EA \u05D4\u05E1\u05DB\u05D5\u05DE\u05D9\u05DD.</p><button type="button" class="primary pill" id="show-pay">\u05D4\u05E6\u05D2\u05EA \u05D4\u05E1\u05DB\u05D5\u05DE\u05D9\u05DD \u05D5\u05E2\u05E8\u05D9\u05DB\u05D4</button>'
      );
      $("#show-pay").onclick = () => {
        hidden = false;
        render();
        salaries(effective, draft);
      };
      return;
    }
    const current = salaryAt(effective);
    const amounts2 = { ...current, ...draft };
    form(
      "\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA",
      `<p class="pay-period">\u05D4\u05D7\u05DC \u05DE${label(effective)} \u05D5\u05D1\u05DB\u05DC \u05D7\u05D5\u05D3\u05E9 \u05D0\u05D7\u05E8\u05D9\u05D5, \u05E2\u05D3 \u05DC\u05E2\u05D3\u05DB\u05D5\u05DF \u05D4\u05D1\u05D0. \u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05E7\u05D5\u05D3\u05DE\u05D9\u05DD \u05D9\u05D9\u05E9\u05D0\u05E8\u05D5 \u05DC\u05DC\u05D0 \u05E9\u05D9\u05E0\u05D5\u05D9.</p>
    <div class="pay-inputs">${salaryKeys.map((k, i) => field('<span class="payname">' + portrait(k === "i" ? "idan" : "gal") + people[i + 1] + " \xB7 \u05E0\u05D8\u05D5 \u05D7\u05D5\u05D3\u05E9\u05D9 (\u20AA)</span>", amountInput(k, amounts2[k] ? amounts2[k] / 100 : "").replace("required", 'placeholder="0"'))).join("")}</div>
    <div class="pay-total"><span>\u05E1\u05D4\u05F4\u05DB \u05E0\u05D8\u05D5 \u05DC\u05D7\u05D5\u05D3\u05E9</span><output id="pay-total" dir="ltr" aria-live="polite"></output></div>
    <small id="payinfo" role="status">${Object.keys(draft).length ? "\u05D4\u05E1\u05DB\u05D5\u05DD \u05DE\u05D4\u05EA\u05DC\u05D5\u05E9 \u05D9\u05E2\u05D5\u05D3\u05DB\u05DF \u05E8\u05E7 \u05DC\u05D0\u05D7\u05E8 \u05E9\u05DE\u05D9\u05E8\u05D4. " : ""}\u05DB\u05D3\u05D9 \u05DC\u05D4\u05E4\u05E1\u05D9\u05E7 \u05DE\u05E9\u05DB\u05D5\u05E8\u05EA, \u05D4\u05D6\u05D9\u05E0\u05D5 0.</small>`,
      (f) => {
        const changes = {};
        for (const k of salaryKeys) {
          const value = cents(f[k]);
          if (!f[k].trim() && current[k] || !Number.isSafeInteger(value) || value < 0 || value > 99999999900) {
            $("#payinfo").textContent = "\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05E1\u05DB\u05D5\u05DE\u05D9 \u05D4\u05E0\u05D8\u05D5. \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E4\u05E1\u05D9\u05E7 \u05DE\u05E9\u05DB\u05D5\u05E8\u05EA \u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF 0.";
            $("#f-" + k).focus();
            return;
          }
          if (current[k] !== value) changes[k] = value;
        }
        if (!Object.keys(changes).length) {
          closeModal();
          return;
        }
        for (const [k, v] of Object.entries(changes)) setSalary(k, v, effective);
        month = effective;
        done("\u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E2\u05D5\u05D3\u05DB\u05E0\u05D5 \u05D4\u05D7\u05DC \u05DE" + label(effective));
      },
      "\u05E9\u05DE\u05D9\u05E8\u05EA \u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA"
    );
    const update = () => {
      const total = sum(salaryKeys, (k) => cents(fmtAmount($("#f-" + k).value)));
      $("#pay-total").textContent = Number.isFinite(total) ? money(total) : "\u2014";
    };
    dlg.querySelector("form").addEventListener("input", update);
    update();
  }
  function filterBy(kind, k = "", m = month, end = 31) {
    reset();
    throughDay = end;
    filter = kind;
    catFilter = k;
    month = m;
    tab = "rows";
    closeModal();
    render();
    window.scrollTo(0, 0);
  }
  function activity(m) {
    const rr = rows(m);
    return {
      income: rr.some((r) => cat(r.cat).type === "income"),
      expenses: rr.some((r) => expense(cat(r.cat))),
      savings: rr.some((r) => cat(r.cat).type === "save")
    };
  }
  function coachLine(ic, t, desc, a, n) {
    const pet = ic === "credit-card" ? "timon" : ic === "piggy-bank" ? "belle" : ic === "lightbulb" ? "milkey" : "bana";
    return `<section class="card coachline">${portrait(pet)}<div><h3>${t}</h3><p>${desc}</p></div>${btn(a, n + icon("chevron-left", 16), "link")}</section>`;
  }
  function homeInsight() {
    const a = activity(month), t = totals(), p = totals(month, true), top = categories(month).find((x) => x.v > 0);
    if (!a.income)
      return coachLine(
        "banknote",
        "\u05DE\u05D4 \u05E2\u05D5\u05D3 \u05E0\u05DB\u05E0\u05E1 \u05D4\u05D7\u05D5\u05D3\u05E9?",
        "\u05D1\u05DC\u05D9 \u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA, \u05D4\u05D9\u05EA\u05E8\u05D4 \u05DE\u05E9\u05E7\u05E4\u05EA \u05E8\u05E7 \u05D0\u05EA \u05D4\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05E9\u05DB\u05D1\u05E8 \u05D4\u05D5\u05E1\u05E4\u05EA\u05DD.",
        "howIncome",
        "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D4\u05DB\u05E0\u05E1\u05D4"
      );
    if (!a.expenses)
      return coachLine(
        "credit-card",
        "\u05E9\u05DC\u05D1 2 \xB7 \u05DB\u05DE\u05D4 \u05D9\u05E6\u05D0?",
        "\u05DB\u05D3\u05D9 \u05DC\u05E7\u05D1\u05DC \u05D9\u05EA\u05E8\u05D4 \u05DE\u05D3\u05D5\u05D9\u05E7\u05EA, \u05D9\u05D9\u05D1\u05D0\u05D5 \u05D0\u05EA \u05D4\u05E2\u05E1\u05E7\u05D0\u05D5\u05EA \u05DE\u05DB\u05DC \u05DB\u05E8\u05D8\u05D9\u05E1 \u05E4\u05E2\u05DD \u05D0\u05D7\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05EA\u05E7\u05DF \u05DC\u05E4\u05E0\u05D9 \u05D4\u05E9\u05DE\u05D9\u05E8\u05D4.",
        "import",
        "\u05D9\u05D9\u05D1\u05D5\u05D0 \u05E4\u05D9\u05E8\u05D5\u05D8"
      );
    if (t.net < 0)
      return coachLine(
        "circle-alert",
        "\u05D9\u05E6\u05D0 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05DE\u05D4 \u05E9\u05E0\u05DB\u05E0\u05E1",
        "\u05DC\u05E4\u05E0\u05D9 \u05E9\u05DE\u05E9\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05E7\u05E6\u05D9\u05D1, \u05D1\u05D3\u05E7\u05D5 \u05D0\u05DD \u05D7\u05E1\u05E8\u05D4 \u05DE\u05E9\u05DB\u05D5\u05E8\u05EA \u05D0\u05D5 \u05E0\u05E8\u05E9\u05DD \u05D7\u05D9\u05D5\u05D1 \u05DB\u05E4\u05D5\u05DC.",
        "balance",
        "\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05D7\u05D9\u05E9\u05D5\u05D1"
      );
    if (!a.savings)
      return coachLine(
        "piggy-bank",
        "\u05E9\u05DC\u05D1 3 \xB7 \u05D4\u05E2\u05D1\u05E8\u05EA\u05DD \u05DB\u05E1\u05E3 \u05DC\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF?",
        "\u05E8\u05E9\u05DE\u05D5 \u05E8\u05E7 \u05E1\u05DB\u05D5\u05DD \u05E9\u05DB\u05D1\u05E8 \u05D4\u05E4\u05E7\u05D3\u05EA\u05DD. \u05D0\u05DD \u05D4\u05DB\u05E1\u05E3 \u05E0\u05E9\u05D0\u05E8 \u05D1\u05E2\u05D5\u05F4\u05E9, \u05E1\u05D9\u05D9\u05DE\u05EA\u05DD \u05DC\u05D7\u05D5\u05D3\u05E9 \u05D4\u05D6\u05D4.",
        "deposit",
        "\u05E8\u05D9\u05E9\u05D5\u05DD \u05D4\u05E4\u05E7\u05D3\u05D4"
      );
    if (p.out > 0 && t.out > p.out)
      return coachLine(
        "lightbulb",
        "\u05D7\u05E8\u05D2\u05EA\u05DD \u05DE\u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D1\u05BE" + val(t.out - p.out),
        "\u05D1\u05D3\u05E7\u05D5 \u05D1\u05D0\u05D9\u05D6\u05D5 \u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4 \u05D4\u05D9\u05D4 \u05D4\u05E4\u05E2\u05E8 \u05D4\u05D2\u05D3\u05D5\u05DC \u05D1\u05D9\u05D5\u05EA\u05E8.",
        "tab:trends",
        "\u05DC\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05E4\u05E2\u05E8"
      );
    return coachLine(
      "lightbulb",
      top ? "\u05D4\u05DB\u05D9 \u05D4\u05E8\u05D1\u05D4 \u05D4\u05D5\u05E6\u05D0\u05EA\u05DD \u05E2\u05DC " + esc(top.c.name) : "\u05DE\u05D4 \u05D4\u05E9\u05EA\u05E0\u05D4 \u05D4\u05D7\u05D5\u05D3\u05E9?",
      top ? val(top.v) + " \u05D1\u05D7\u05D5\u05D3\u05E9 \u05D4\u05D6\u05D4. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05DD \u05D6\u05D5 \u05D4\u05D5\u05E6\u05D0\u05D4 \u05E7\u05D1\u05D5\u05E2\u05D4 \u05D0\u05D5 \u05E7\u05E0\u05D9\u05D9\u05D4 \u05D7\u05D3\u05BE\u05E4\u05E2\u05DE\u05D9\u05EA." : "\u05D4\u05E9\u05D5\u05D5 \u05D1\u05D9\u05DF \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D6\u05D4\u05D5\u05EA \u05D3\u05E4\u05D5\u05E1\u05D9 \u05D4\u05D5\u05E6\u05D0\u05D4.",
      top ? "drill:" + top.c.key : "tab:trends",
      top ? "\u05DC\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05D7\u05D9\u05D5\u05D1\u05D9\u05DD" : "\u05DC\u05EA\u05D5\u05D1\u05E0\u05D5\u05EA"
    );
  }
  function balanceHelp() {
    const t = totals();
    modal(
      "\u05D0\u05D9\u05DA \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D9\u05EA\u05E8\u05D4?",
      `<p>\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D1\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05D4\u05E7\u05D1\u05D5\u05E2\u05D5\u05EA \u05D5\u05D1\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA \u05D4\u05E0\u05D5\u05E1\u05E4\u05D5\u05EA \u05E9\u05DC ${label(month)}, \u05DE\u05E4\u05D7\u05D9\u05EA\u05D9\u05DD \u05D0\u05EA \u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05D5\u05D0\u05EA \u05DE\u05D4 \u05E9\u05E2\u05D1\u05E8 \u05DC\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF \u05D5\u05DE\u05D5\u05E1\u05D9\u05E4\u05D9\u05DD \u05DE\u05E9\u05D9\u05DB\u05D5\u05EA \u05DE\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF.</p>
 <div class="calc">${[
        ["inc", "\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA", t.inc],
        ["out", "\u05E4\u05D7\u05D5\u05EA \u05D4\u05D5\u05E6\u05D0\u05D5\u05EA", t.out],
        ["sav", "\u05E4\u05D7\u05D5\u05EA \u05D4\u05E4\u05E7\u05D3\u05D5\u05EA \u05E0\u05D8\u05D5", t.sav]
      ].map(([k, n, v]) => btn("view:" + k, n + val(v), "between")).join("")}
 <div class="between"><b>\u05D9\u05EA\u05E8\u05D4 \u05D4\u05D7\u05D5\u05D3\u05E9</b>${val(t.net)}</div></div>
 <small>\u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E0\u05DB\u05DC\u05DC\u05D5\u05EA \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA, \u05D2\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D9\u05D5\u05DD \u05D4\u05D4\u05E4\u05E7\u05D3\u05D4. \u05D9\u05EA\u05E8\u05EA \u05D4\u05D1\u05E0\u05E7 \u05DB\u05D5\u05DC\u05DC\u05EA \u05D2\u05DD \u05D0\u05EA \u05D4\u05DB\u05E1\u05E3 \u05E9\u05D4\u05D9\u05D4 \u05E9\u05DD \u05D1\u05EA\u05D7\u05D9\u05DC\u05EA \u05D4\u05D7\u05D5\u05D3\u05E9.</small>
 ${btn("tab:rows", "\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA", "primary pill")}`
    );
  }
  function categories(m, cutoff = 31) {
    let byCat = /* @__PURE__ */ new Map();
    for (const r of rows(m)) {
      let c = cat(r.cat);
      if (expense(c) && throughDate(r, m, cutoff))
        byCat.set(c, (byCat.get(c) || 0) + r.amount);
    }
    return [...byCat].map(([c, v]) => ({ c, v })).sort((a, b) => b.v - a.v);
  }
  function comparison() {
    const demo = state.mode === "demo" && month === demoMonth, prev = shift(month, -1), current = demo || month === now, cutoff = current ? Math.min(
      demo ? 15 : +today().slice(-2),
      new Date(+prev.slice(0, 4), +prev.slice(5), 0).getDate()
    ) : 31;
    const left = categories(month, cutoff), right = categories(prev, cutoff);
    if (!left.length || !right.length || month > now) return null;
    const total = (ls) => sum(ls, (x) => x.v);
    const delta = total(left) - total(right);
    const change = data().cats.filter(expense).map((c) => {
      let a = left.find((x) => x.c === c)?.v || 0, b = right.find((x) => x.c === c)?.v || 0;
      return { c, a, b, d: a - b };
    }).sort((a, b) => Math.abs(b.d) - Math.abs(a.d)).find((x) => delta ? x.d * delta > 0 : x.d !== 0);
    return {
      prev,
      cutoff,
      periodText: current ? "\u05D9\u05DE\u05D9\u05DD 1\u2013" + cutoff + " \u05D1\u05E9\u05E0\u05D9 \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD" : "\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05DE\u05DC\u05D0\u05D9\u05DD",
      a: total(left),
      b: total(right),
      delta,
      change
    };
  }
  function insight(ic, head, txt, action, cta) {
    return `<article class="card insight"><div class="flex">${portrait(ic === "piggy-bank" ? "belle" : ic === "chart-no-axes-combined" || ic === "calendar-days" ? "milkey" : "timon")}<h3>${head}</h3></div><p>${txt}</p>${btn(action, cta + icon("chevron-left", 16), "link")}</article>`;
  }
  function insights() {
    const t = totals(), a = activity(month), p = plan(), cmp = comparison(), list = categories(month), top = list.find((x) => x.v > 0);
    const over = list.filter((x) => p[x.c.key] > 0 && x.v > p[x.c.key]).sort((x, y) => y.v - p[y.c.key] - (x.v - p[x.c.key]))[0];
    const cards = [];
    if (!a.expenses && !a.income && !a.savings)
      return coachLine(
        "wallet",
        "\u05E2\u05D5\u05D3 \u05D0\u05D9\u05DF \u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05D1\u05D7\u05D5\u05D3\u05E9 \u05D4\u05D6\u05D4",
        "\u05DB\u05D3\u05D9 \u05DC\u05E8\u05D0\u05D5\u05EA \u05EA\u05D5\u05D1\u05E0\u05D5\u05EA, \u05D4\u05D5\u05E1\u05D9\u05E4\u05D5 \u05D4\u05DB\u05E0\u05E1\u05D5\u05EA \u05D5\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05D0\u05D5 \u05D1\u05D7\u05E8\u05D5 \u05D7\u05D5\u05D3\u05E9 \u05D0\u05D7\u05E8.",
        "tab:home",
        "\u05DC\u05D4\u05EA\u05D7\u05DC\u05D4"
      );
    if (over)
      cards.push(
        insight(
          "wallet",
          "\u05D0\u05D9\u05E4\u05D4 \u05D7\u05E8\u05D2\u05E0\u05D5 \u05DE\u05D4\u05EA\u05DB\u05E0\u05D5\u05DF?",
          esc(over.c.name) + " \xB7 \u05D4\u05D5\u05E6\u05D0\u05EA\u05DD " + val(over.v) + " \u05DE\u05EA\u05D5\u05DA " + val(p[over.c.key]) + ". \u05D4\u05D7\u05E8\u05D9\u05D2\u05D4 \u05D4\u05D9\u05D0 " + val(over.v - p[over.c.key]) + ".",
          "drill:" + over.c.key,
          "\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05D7\u05D9\u05D5\u05D1\u05D9\u05DD"
        )
      );
    else if (top)
      cards.push(
        insight(
          "chart-pie",
          "\u05E2\u05DC \u05DE\u05D4 \u05D4\u05D5\u05E6\u05D0\u05E0\u05D5 \u05D4\u05DB\u05D9 \u05D4\u05E8\u05D1\u05D4?",
          esc(top.c.name) + " \u05D1\u05E1\u05DA " + val(top.v) + ". " + (t.out >= top.v ? Math.round(top.v / t.out * 100) + "% \u05DE\u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05E0\u05D8\u05D5 \u05D1\u05D7\u05D5\u05D3\u05E9 \u05D4\u05D6\u05D4." : "\u05D4\u05E1\u05DB\u05D5\u05DD \u05DB\u05D5\u05DC\u05DC \u05D6\u05D9\u05DB\u05D5\u05D9\u05D9\u05DD \u05D1\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4."),
          "drill:" + top.c.key,
          "\u05DC\u05DB\u05DC \u05D4\u05D7\u05D9\u05D5\u05D1\u05D9\u05DD \u05D1\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4"
        )
      );
    else
      cards.push(
        insight(
          "credit-card",
          "\u05DE\u05D4 \u05D4\u05D9\u05D5 \u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA?",
          "\u05E2\u05D3\u05D9\u05D9\u05DF \u05D0\u05D9\u05DF \u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05D7\u05D9\u05D5\u05D1\u05D9\u05D5\u05EA. \u05D9\u05D9\u05D1\u05D0\u05D5 \u05E4\u05D9\u05E8\u05D5\u05D8 \u05D0\u05D5 \u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05D6\u05D9\u05DB\u05D5\u05D9\u05D9\u05DD \u05E0\u05E8\u05E9\u05DE\u05D5 \u05E0\u05DB\u05D5\u05DF.",
          "import",
          "\u05D9\u05D9\u05D1\u05D5\u05D0 \u05E4\u05D9\u05E8\u05D5\u05D8"
        )
      );
    if (cmp) {
      let x = cmp.change;
      cards.push(
        insight(
          "chart-no-axes-combined",
          "\u05DE\u05D4 \u05D4\u05E9\u05EA\u05E0\u05D4?",
          (cmp.delta ? "\u05D4\u05D5\u05E6\u05D0\u05EA\u05DD " + val(Math.abs(cmp.delta)) + (cmp.delta > 0 ? " \u05D9\u05D5\u05EA\u05E8" : " \u05E4\u05D7\u05D5\u05EA") : "\u05D4\u05E1\u05DB\u05D5\u05DD \u05D6\u05D4\u05D4") + " \u05D1\u05D9\u05D7\u05E1 \u05DC" + label(cmp.prev) + " (" + cmp.periodText + "). " + (x ? "\u05D4\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05D1\u05D5\u05DC\u05D8 \u05D4\u05D9\u05D4 \u05D1\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D9\u05EA " + esc(x.c.name) + "." : ""),
          "compare",
          "\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4 \u05DE\u05E4\u05D5\u05E8\u05D8\u05EA"
        )
      );
    } else
      cards.push(
        insight(
          "calendar-days",
          "\u05DE\u05D4 \u05D4\u05E9\u05EA\u05E0\u05D4?",
          "\u05E6\u05E8\u05D9\u05DA \u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05D1\u05E9\u05E0\u05D9 \u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05E8\u05E6\u05D5\u05E4\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D9\u05D9\u05D1\u05D0 \u05D2\u05DD \u05D0\u05EA \u05D4\u05E4\u05D9\u05E8\u05D5\u05D8 \u05E9\u05DC " + label(shift(month, -1)) + ".",
          "import",
          "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05D9\u05E8\u05D5\u05D8"
        )
      );
    if (t.inc > 0 && a.savings) {
      let goal = totals(month, true).sav;
      cards.push(
        insight(
          "piggy-bank",
          "\u05DB\u05DE\u05D4 \u05E9\u05DE\u05E0\u05D5 \u05D1\u05E6\u05D3?",
          (t.sav < 0 ? "\u05DE\u05E9\u05DB\u05EA\u05DD \u05E0\u05D8\u05D5 " + val(-t.sav) : "\u05D4\u05E4\u05E7\u05D3\u05EA\u05DD " + val(t.sav) + " \u05E0\u05D8\u05D5, \u05E9\u05D4\u05DD " + (100 * t.sav / t.inc).toFixed(1).replace(/\.0$/, "") + "% \u05DE\u05D4\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA.") + (goal > 0 ? t.sav >= goal ? " \u05D4\u05D2\u05E2\u05EA\u05DD \u05DC\u05D9\u05E2\u05D3 \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9." : " \u05E0\u05E9\u05D0\u05E8\u05D5 " + val(goal - t.sav) + " \u05DC\u05D9\u05E2\u05D3." : " \u05D4\u05D9\u05E2\u05D3 \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9 \u05E2\u05D3\u05D9\u05D9\u05DF \u05E4\u05EA\u05D5\u05D7."),
          "savingDetail",
          "\u05D0\u05D9\u05DA \u05D7\u05D9\u05E9\u05D1\u05E0\u05D5?"
        )
      );
    } else
      cards.push(
        insight(
          "piggy-bank",
          "\u05DB\u05DE\u05D4 \u05E9\u05DE\u05E0\u05D5 \u05D1\u05E6\u05D3?",
          t.inc <= 0 ? "\u05D4\u05D5\u05E1\u05D9\u05E4\u05D5 \u05D4\u05DB\u05E0\u05E1\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05DB\u05D3\u05D9 \u05DC\u05D7\u05E9\u05D1 \u05D0\u05EA \u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF." : "\u05E2\u05D3\u05D9\u05D9\u05DF \u05DC\u05D0 \u05E0\u05E8\u05E9\u05DE\u05D5 \u05D4\u05E4\u05E7\u05D3\u05D5\u05EA \u05D0\u05D5 \u05DE\u05E9\u05D9\u05DB\u05D5\u05EA. \u05DB\u05E1\u05E3 \u05E9\u05E0\u05E9\u05D0\u05E8 \u05D1\u05E2\u05D5\u05F4\u05E9 \u05D0\u05D9\u05E0\u05D5 \u05E0\u05E1\u05E4\u05E8 \u05DB\u05D4\u05E4\u05E7\u05D3\u05D4.",
          t.inc <= 0 ? "howIncome" : "deposit",
          t.inc <= 0 ? "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D4\u05DB\u05E0\u05E1\u05D4" : "\u05E8\u05D9\u05E9\u05D5\u05DD \u05D4\u05E4\u05E7\u05D3\u05D4"
        )
      );
    return `<div class="answers">${cards.join("")}</div><small class="insnote">\u05D4\u05EA\u05D5\u05D1\u05E0\u05D5\u05EA \u05DE\u05D1\u05D5\u05E1\u05E1\u05D5\u05EA \u05E2\u05DC \u05DE\u05D4 \u05E9\u05E8\u05E9\u05DE\u05EA\u05DD. \u05DC\u05E4\u05E0\u05D9 \u05D4\u05E1\u05E7\u05EA \u05DE\u05E1\u05E7\u05E0\u05D5\u05EA, \u05D5\u05D3\u05D0\u05D5 \u05E9\u05DB\u05DC \u05D4\u05DB\u05E8\u05D8\u05D9\u05E1\u05D9\u05DD \u05D5\u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E0\u05DB\u05DC\u05DC\u05D5 \u05E4\u05E2\u05DD \u05D0\u05D7\u05EA.</small>`;
  }
  function compareDetail() {
    const c = comparison();
    if (!c) return;
    const x = c.change;
    modal(
      "\u05D4\u05E9\u05D5\u05D5\u05D0\u05EA \u05D4\u05D5\u05E6\u05D0\u05D5\u05EA",
      `<p>${c.periodText}. \u05DB\u05DC \u05D4\u05E1\u05DB\u05D5\u05DE\u05D9\u05DD \u05DB\u05D5\u05DC\u05DC\u05D9\u05DD \u05D4\u05D7\u05D6\u05E8\u05D9 \u05D7\u05D5\u05D1 \u05D5\u05D6\u05D9\u05DB\u05D5\u05D9\u05D9\u05DD.</p>
 <div class="calc"><div class="between">${label(c.prev)}${val(c.b)}</div><div class="between">${label(month)}${val(c.a)}</div><div class="between">\u05D4\u05E4\u05E8\u05E9${val(c.delta)}</div></div>
 ${x ? `<p>\u05D1\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D9\u05EA <b>${esc(x.c.name)}</b> \u05E0\u05E8\u05E9\u05DE\u05D5 ${val(x.a)} \u05DC\u05E2\u05D5\u05DE\u05EA ${val(x.b)}. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05DD \u05D6\u05D5 \u05E7\u05E0\u05D9\u05D9\u05D4 \u05D7\u05D3\u05BE\u05E4\u05E2\u05DE\u05D9\u05EA \u05D0\u05D5 \u05D4\u05D5\u05E6\u05D0\u05D4 \u05E9\u05D7\u05D5\u05D6\u05E8\u05EA \u05E2\u05DC \u05E2\u05E6\u05DE\u05D4.</p>
 ${btn("currdrill:" + x.c.key, "\u05D4\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05D1" + label(month), "soft")}${btn("prevdrill:" + x.c.key, "\u05D4\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05D1" + label(c.prev), "soft")}` : "<p>\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0 \u05E9\u05D9\u05E0\u05D5\u05D9 \u05D1\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05DC\u05E4\u05D9 \u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4.</p>"}`
    );
  }
  function help(page = tab) {
    const guides = {
      home: [
        "\u05DB\u05DE\u05D4 \u05D1\u05D0\u05DE\u05EA \u05E0\u05E9\u05D0\u05E8 \u05DC\u05E0\u05D5?",
        "\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D1\u05E0\u05D8\u05D5 \u05E9\u05DC \u05DB\u05DC \u05D0\u05D7\u05D3 \u05DE\u05DB\u05DD, \u05DE\u05D5\u05E1\u05D9\u05E4\u05D9\u05DD \u05DE\u05D4 \u05E9\u05E9\u05D9\u05DC\u05DE\u05EA\u05DD \u05D5\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05DE\u05D4 \u05E9\u05D4\u05E2\u05D1\u05E8\u05EA\u05DD \u05DC\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF. \u05D4\u05E1\u05DB\u05D5\u05DD \u05D4\u05D2\u05D3\u05D5\u05DC \u05D4\u05D5\u05D0 \u05DE\u05D4 \u05E9\u05E0\u05E9\u05D0\u05E8 \u05DE\u05D4\u05D7\u05D5\u05D3\u05E9 \u05D4\u05D6\u05D4 \u05D1\u05DC\u05D1\u05D3.",
        "\u05DC\u05D3\u05D5\u05D2\u05DE\u05D4, \u05D0\u05DD \u05E0\u05DB\u05E0\u05E1\u05D5 15,000 \u20AA, \u05D4\u05D5\u05E6\u05D0\u05EA\u05DD 10,000 \u20AA \u05D5\u05D4\u05E4\u05E7\u05D3\u05EA\u05DD 2,000 \u20AA, \u05E0\u05E9\u05D0\u05E8\u05D5 3,000 \u20AA \u05D1\u05E2\u05D5\u05F4\u05E9 \u05DE\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA \u05D4\u05D7\u05D5\u05D3\u05E9.",
        rows().length ? "balance" : "howIncome",
        rows().length ? "\u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05EA \u05D4\u05D7\u05D9\u05E9\u05D5\u05D1 \u05E9\u05DC\u05E0\u05D5" : "\u05E0\u05EA\u05D7\u05D9\u05DC \u05D1\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA"
      ],
      rows: [
        "\u05D0\u05D9\u05DA \u05DE\u05D5\u05D5\u05D3\u05D0\u05D9\u05DD \u05E9\u05D4\u05DB\u05D5\u05DC \u05E0\u05E1\u05E4\u05E8 \u05E4\u05E2\u05DD \u05D0\u05D7\u05EA?",
        "\u05DE\u05D9\u05D9\u05D1\u05D0\u05D9\u05DD \u05DB\u05DC \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D1\u05E0\u05E4\u05E8\u05D3 \u05D5\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05DC\u05DE\u05D9 \u05D4\u05D5\u05D0 \u05E9\u05D9\u05D9\u05DA. \u05D0\u05DD \u05DB\u05D1\u05E8 \u05D4\u05D5\u05E1\u05E4\u05EA\u05DD \u05D0\u05EA \u05D4\u05E2\u05E1\u05E7\u05D0\u05D5\u05EA, \u05D3\u05DC\u05D2\u05D5 \u05E2\u05DC \u05D4\u05D7\u05D9\u05D5\u05D1 \u05D4\u05DE\u05E8\u05D5\u05DB\u05D6 \u05E9\u05DC \u05D7\u05D1\u05E8\u05EA \u05D4\u05D0\u05E9\u05E8\u05D0\u05D9 \u05D1\u05E4\u05D9\u05E8\u05D5\u05D8 \u05D4\u05D1\u05E0\u05E7.",
        "\u05DE\u05E9\u05D4\u05D5 \u05E0\u05E8\u05D0\u05D4 \u05D2\u05D1\u05D5\u05D4 \u05DE\u05D3\u05D9? \u05D7\u05E4\u05E9\u05D5 \u05D0\u05EA \u05E9\u05DD \u05D4\u05E2\u05E1\u05E7. \u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05D4\u05D7\u05D9\u05D5\u05D1 \u05DB\u05D3\u05D9 \u05DC\u05EA\u05E7\u05DF \u05E1\u05DB\u05D5\u05DD, \u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4 \u05D0\u05D5 \u05E9\u05D9\u05D5\u05DA.",
        "import",
        "\u05D9\u05D9\u05D1\u05D5\u05D0 \u05E4\u05D9\u05E8\u05D5\u05D8"
      ],
      budget: [
        "\u05D0\u05D9\u05DA \u05D9\u05D5\u05D3\u05E2\u05D9\u05DD \u05DB\u05DE\u05D4 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D5\u05E6\u05D9\u05D0?",
        "\u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05DE\u05EA\u05E2\u05D3\u05DB\u05E0\u05D5\u05EA \u05DE\u05D4\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA. \u05D4\u05D6\u05D9\u05E0\u05D5 \u05D0\u05EA \u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA \u05D4\u05E7\u05D1\u05D5\u05E2\u05D5\u05EA \u05D5\u05D4\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF \u05D4\u05E8\u05E6\u05D5\u05D9. \u05D4\u05D9\u05EA\u05E8\u05D4 \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF \u05DE\u05E8\u05D0\u05D4 \u05DB\u05DE\u05D4 \u05E4\u05E0\u05D5\u05D9 \u05DC\u05E9\u05D0\u05E8 \u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA.",
        "\u05E4\u05EA\u05D7\u05D5 \u05E7\u05D1\u05D5\u05E6\u05D4 \u05D5\u05E2\u05E8\u05DB\u05D5 \u05DB\u05DE\u05D4 \u05E1\u05DB\u05D5\u05DE\u05D9\u05DD \u05D9\u05D7\u05D3. \u05E9\u05D3\u05D4 \u05E8\u05D9\u05E7 \u05E0\u05D7\u05E9\u05D1 \u05DC\u05D0\u05E4\u05E1. \u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05E9\u05DE\u05D9\u05E8\u05D4 \u05DC\u05E2\u05D3\u05DB\u05D5\u05DF \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05D0\u05D5 \u05E2\u05DC \u05D0\u05D9\u05E4\u05D5\u05E1 \u05DC\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05E2\u05E8\u05D9\u05DB\u05D5\u05EA. \u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05F4\u05D1\u05E4\u05D5\u05E2\u05DC\u05F4 \u05DB\u05D3\u05D9 \u05DC\u05D2\u05DC\u05D5\u05EA \u05D0\u05D9\u05DC\u05D5 \u05D7\u05D9\u05D5\u05D1\u05D9\u05DD \u05D9\u05E6\u05E8\u05D5 \u05E4\u05E2\u05E8. \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05DE\u05DE\u05E9\u05D9\u05DA \u05DC\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D4\u05D1\u05D0\u05D9\u05DD \u05E2\u05D3 \u05E9\u05EA\u05E2\u05D3\u05DB\u05E0\u05D5 \u05D0\u05D5\u05EA\u05D5.",
        "tab:budget",
        "\u05DC\u05EA\u05E7\u05E6\u05D9\u05D1 \u05E9\u05DC\u05E0\u05D5"
      ],
      goals: [
        "\u05DE\u05D4 \u05E0\u05D7\u05E9\u05D1 \u05DC\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF?",
        "\u05E7\u05D1\u05E2\u05D5 \u05DC\u05DB\u05DC \u05DE\u05D8\u05E8\u05D4 \u05D0\u05EA \u05D4\u05E1\u05DB\u05D5\u05DD \u05E9\u05DB\u05D1\u05E8 \u05D4\u05D9\u05D4 \u05D1\u05D4 \u05DB\u05E9\u05D4\u05EA\u05D7\u05DC\u05EA\u05DD \u05DC\u05E2\u05E7\u05D5\u05D1. \u05DC\u05DB\u05DC \u05D7\u05D5\u05D3\u05E9 \u05D4\u05D5\u05E1\u05D9\u05E4\u05D5 \u05E8\u05E7 \u05D0\u05EA \u05DE\u05D4 \u05E9\u05D4\u05E4\u05E7\u05D3\u05EA\u05DD \u05D0\u05D5 \u05DE\u05E9\u05DB\u05EA\u05DD \u05D1\u05E4\u05D5\u05E2\u05DC.",
        "\u05DC\u05D3\u05D5\u05D2\u05DE\u05D4, \u05D0\u05DD \u05D4\u05EA\u05D7\u05DC\u05EA\u05DD \u05E2\u05DD 5,000 \u20AA \u05D5\u05D4\u05E2\u05D1\u05E8\u05EA\u05DD \u05E2\u05D5\u05D3 500 \u20AA, \u05D4\u05D9\u05EA\u05E8\u05D4 \u05D1\u05D9\u05E2\u05D3 \u05EA\u05D2\u05D9\u05E2 \u05DC\u05BE5,500 \u20AA. \u05D4\u05D7\u05D5\u05D3\u05E9 \u05D9\u05D9\u05E1\u05E4\u05E8\u05D5 \u05E8\u05E7 500 \u20AA.",
        "tab:goals",
        "\u05DC\u05D7\u05E1\u05DB\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC\u05E0\u05D5"
      ],
      trends: [
        "\u05D4\u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05D4\u05E9\u05EA\u05E0\u05D4 \u05D1\u05D4\u05E8\u05D2\u05DC\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5?",
        "\u05D5\u05D3\u05D0\u05D5 \u05E9\u05DB\u05DC \u05D4\u05DB\u05E8\u05D8\u05D9\u05E1\u05D9\u05DD \u05E0\u05DB\u05DC\u05DC\u05D5 \u05D1\u05E9\u05E0\u05D9 \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD. \u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05D4\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4 \u05D5\u05D1\u05D3\u05E7\u05D5 \u05D0\u05D9\u05D6\u05D5 \u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4 \u05DE\u05E1\u05D1\u05D9\u05E8\u05D4 \u05D0\u05EA \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9. \u05D1\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9 \u05DE\u05E9\u05D5\u05D5\u05D9\u05DD \u05D0\u05EA \u05D0\u05D5\u05EA\u05DD \u05D4\u05D9\u05DE\u05D9\u05DD.",
        "\u05E7\u05E0\u05D9\u05D9\u05D4 \u05D0\u05D7\u05EA \u05D2\u05D3\u05D5\u05DC\u05D4 \u05D9\u05DB\u05D5\u05DC\u05D4 \u05DC\u05D4\u05D8\u05D5\u05EA \u05D7\u05D5\u05D3\u05E9 \u05E9\u05DC\u05DD. \u05D0\u05DD \u05D4\u05E2\u05DC\u05D9\u05D9\u05D4 \u05D7\u05D5\u05D6\u05E8\u05EA \u05D2\u05DD \u05D1\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D0\u05D7\u05E8\u05D9\u05DD, \u05D1\u05D3\u05E7\u05D5 \u05D0\u05DD \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05EA \u05D4\u05EA\u05E7\u05E6\u05D9\u05D1.",
        "tab:trends",
        "\u05DC\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD"
      ]
    };
    if (!Object.hasOwn(guides, page)) page = tab;
    const [title, body, example, action, label2] = guides[page];
    modal(
      "\u05D4\u05DE\u05D3\u05E8\u05D9\u05DA \u05E9\u05DC\u05E0\u05D5",
      `<div class="guideTabs">${Object.keys(guides).map((k) => btn("guide:" + k, titles[k][0], page === k ? "selected" : "")).join("")}</div>
   <div class="lesson"><h3>${portrait(pets[page])}${title}</h3><p>${body}</p><p class="tip">${example}</p></div>
   ${btn(action, label2, "primary pill")}`
    );
  }
  function coachAction(a, k) {
    switch (a) {
      case "guide":
        help(k);
        break;
      case "explore":
        trendView = k;
        render();
        break;
      case "quick":
        quick();
        break;
      case "billingDay":
        billingOptions();
        break;
      case "planningHelp":
        budgetOptions();
        break;
      case "autoplan":
        if (isAuto()) {
          data().plans[month] = { ...plan() };
          data().manual = { ...data().manual, [month]: true };
        } else {
          delete data().manual[month];
        }
        render();
        budgetOptions();
        persist(isAuto() ? "\u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9 \u05D4\u05D5\u05E4\u05E2\u05DC" : "\u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9 \u05DB\u05D5\u05D1\u05D4");
        break;
      case "saveplan":
        finishPlan(true);
        break;
      case "resetplan":
        finishPlan(false);
        break;
      case "install":
        installHelp();
        break;
      case "help":
        help();
        break;
      case "balance":
        balanceHelp();
        break;
      case "start":
        enter("real");
        break;
      case "demo":
        enter("demo");
        break;
      case "recover":
        state.mode = "real";
        backupSettings();
        $("#restore").click();
        break;
      case "howIncome":
        modal(
          "\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA",
          '<div class="emptytools">' + taskButton(
            "salaries",
            "banknote",
            "\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA",
            "\u05E2\u05E8\u05D9\u05DB\u05EA \u05D4\u05E0\u05D8\u05D5 \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9 \u05E9\u05DC \u05E2\u05D9\u05D3\u05DF \u05D5\u05D2\u05DC"
          ) + taskButton(
            "newrow:otherin",
            "coins",
            "\u05D4\u05DB\u05E0\u05E1\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA",
            "\u05D1\u05D5\u05E0\u05D5\u05E1, \u05DE\u05EA\u05E0\u05D4 \u05D0\u05D5 \u05D4\u05DB\u05E0\u05E1\u05D4 \u05D7\u05D3\u05BE\u05E4\u05E2\u05DE\u05D9\u05EA"
          ) + taskButton(
            "salary",
            "upload",
            "\u05D4\u05E2\u05DC\u05D0\u05EA \u05EA\u05DC\u05D5\u05E9 \u05E9\u05DB\u05E8",
            "\u05E2\u05D3\u05DB\u05D5\u05DF \u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05EA \u05D4\u05E7\u05D1\u05D5\u05E2\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05EA\u05DC\u05D5\u05E9"
          ) + "</div>"
        );
        break;
      case "salary":
        if (state.mode === "demo")
          confirmBox(
            "\u05D9\u05D9\u05D1\u05D5\u05D0 \u05EA\u05DC\u05D5\u05E9",
            "\u05D4\u05EA\u05DC\u05D5\u05E9 \u05D9\u05E9\u05DE\u05E9 \u05DC\u05E2\u05D3\u05DB\u05D5\u05DF \u05D4\u05DE\u05E9\u05DB\u05D5\u05E8\u05EA \u05D4\u05E7\u05D1\u05D5\u05E2\u05D4 \u05D1\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D4\u05D0\u05D9\u05E9\u05D9. \u05DC\u05E2\u05D1\u05D5\u05E8 \u05DC\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD?",
            () => {
              enter("real");
              importer("salary");
            },
            "\u05DE\u05E2\u05D1\u05E8 \u05D5\u05D9\u05D9\u05D1\u05D5\u05D0"
          );
        else importer("salary");
        break;
      case "salaries":
        salaries(k || month);
        break;
      case "deposit":
        edit(null, "sos");
        break;
      case "compare":
        compareDetail();
        break;
      case "drill":
        filterBy("out", k);
        break;
      case "currdrill":
        filterBy("out", k, month, comparison().cutoff);
        break;
      case "prevdrill":
        filterBy("out", k, shift(month, -1), comparison().cutoff);
        break;
      case "filters":
        toggleFilters();
        break;
      case "savingDetail":
        modal(
          "\u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF",
          `<p>\u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D0\u05EA \u05D4\u05D4\u05E4\u05E7\u05D3\u05D5\u05EA \u05E0\u05D8\u05D5 \u05D1\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA \u05D5\u05DE\u05DB\u05E4\u05D9\u05DC\u05D9\u05DD \u05D1\u05DE\u05D0\u05D4. \u05DE\u05E9\u05D9\u05DB\u05D5\u05EA \u05DE\u05E7\u05D8\u05D9\u05E0\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05DB\u05D5\u05DD \u05E9\u05D7\u05E1\u05DB\u05EA\u05DD.</p><div class="calc"><div class="between">\u05D4\u05DB\u05E0\u05E1\u05D5\u05EA${val(totals().inc)}</div><div class="between">\u05D4\u05E4\u05E7\u05D3\u05D5\u05EA \u05E4\u05D7\u05D5\u05EA \u05DE\u05E9\u05D9\u05DB\u05D5\u05EA${val(totals().sav)}</div><div class="between">\u05E9\u05D9\u05E2\u05D5\u05E8 \u05D7\u05D9\u05E1\u05DB\u05D5\u05DF<b>${(100 * totals().sav / totals().inc).toFixed(1)}%</b></div></div>${btn("view:sav", "\u05DC\u05DB\u05DC \u05D4\u05D4\u05E4\u05E7\u05D3\u05D5\u05EA \u05D5\u05D4\u05DE\u05E9\u05D9\u05DB\u05D5\u05EA", "primary pill")}${btn("tab:goals", "\u05DC\u05D9\u05E2\u05D3\u05D9 \u05D4\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF", "link")}`
        );
        break;
      default:
        return false;
    }
    return true;
  }
  var moving = () => typeof Element.prototype.animate === "function" && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  var easeOut = "cubic-bezier(.19,.82,.24,1)";
  var bounce = "cubic-bezier(.22,1.38,.4,1)";
  function tween(el, frames, duration = 310, delay = 0, easing = easeOut) {
    if (!el || !moving()) return;
    return el.animate(frames, { duration, delay, easing, fill: "backwards" });
  }
  var amounts = ".netvalue .num,.totals .num,.summary .num,.goal > .between:nth-child(2) > .num";
  var counting = /* @__PURE__ */ new WeakMap();
  function countAmount(el, prior = 0, delay = 0) {
    const goal = Number(el.dataset.amount), start = Number(prior);
    cancelAnimationFrameSafe(el);
    if (!moving() || hidden || !Number.isFinite(goal) || !Number.isFinite(start) || start === goal || !el.getClientRects().length)
      return;
    const amount = el.textContent;
    const overlay = document.createElement("span");
    overlay.setAttribute("aria-hidden", "true");
    overlay.className = "ticker";
    const fixed = document.createElement("span");
    fixed.className = "exact";
    fixed.textContent = amount;
    el.replaceChildren(fixed, overlay);
    el.classList.add("rolling");
    const t0 = performance.now() + delay, duration = el.closest(".netvalue") ? 675 : 455;
    const fraction = goal % 100 !== 0;
    function tick(t) {
      if (!el.isConnected || !overlay.isConnected) return;
      let p = Math.max(0, Math.min(1, (t - t0) / duration));
      if (p >= 1 || !moving() || hidden) {
        el.textContent = hidden ? "\u2022\u2022\u2022\u2022" : amount;
        el.classList.remove("rolling");
        counting.delete(el);
        return;
      }
      let value = start + (goal - start) * (1 - (1 - p) ** 3);
      let rounded = fraction ? Math.round(value) : 100 * Math.round(value / 100);
      overlay.textContent = money(rounded) + (fraction && rounded % 100 === 0 ? ".00" : "");
      counting.set(el, requestAnimationFrame(tick));
    }
    tick(t0);
  }
  function cancelAnimationFrameSafe(el) {
    if (counting.has(el)) {
      cancelAnimationFrame(counting.get(el));
      counting.delete(el);
      el.classList.remove("rolling");
    }
  }
  function captureView() {
    const root = $("main.wrap");
    if (!root) return null;
    return {
      tab: root.dataset.screen,
      month: root.dataset.month,
      section: root.dataset.section,
      mode: root.dataset.mode,
      values: [...root.querySelectorAll(amounts)].map((x) => x.dataset.amount)
    };
  }
  function stagger(list, dx = 0, dy = 10, interval = 33) {
    ;
    [...list].slice(0, 12).forEach(
      (el, i) => tween(
        el,
        [
          { opacity: 0, translate: dx + "px " + dy + "px" },
          { opacity: 1, translate: "0px 0px" }
        ],
        300,
        Math.min(i, 6) * interval
      )
    );
  }
  function revealView(old) {
    const root = $("main.wrap");
    Object.assign(root.dataset, {
      screen: tab,
      month,
      mode: state.mode,
      section: trendView
    });
    const filters = $("[data-a=filters]");
    if (filters)
      filters.setAttribute(
        "aria-expanded",
        String($("#advanced").style.display !== "none")
      );
    if (!moving()) return;
    const screens = ["home", "rows", "budget", "goals", "trends"];
    const change = !old || old.tab !== tab || old.mode !== state.mode;
    const date = old && old.month !== month;
    const segment = old && tab === "trends" && old.section !== trendView;
    const dx = !old ? 0 : change ? Math.sign(screens.indexOf(old.tab) - screens.indexOf(tab)) * 35 : date ? old.month > month ? -30 : 30 : segment ? trendView === "period" ? -24 : 24 : 0;
    if (change || date || segment) {
      stagger(
        root.querySelectorAll(".content > :not(.subnav)"),
        dx,
        dx ? 3 : 15,
        42
      );
      if (change) {
        tween($(".toolbar h1"), [
          { opacity: 0, translate: dx / 2 + "px 0" },
          { opacity: 1, translate: "0 0" }
        ]);
        tween(
          $("nav .active picture"),
          [
            { transform: "scale(.85)" },
            { transform: "translateY(-5px) scale(1.15)", offset: 0.5 },
            { transform: "scale(1)" }
          ],
          440,
          50
        );
      }
      if (date)
        tween($(".picker .date"), [
          { translate: dx / 2 + "px 0", opacity: 0 },
          { translate: "0 0", opacity: 1 }
        ]);
      stagger(
        root.querySelectorAll(
          ".answers .insight,.goal,.recent .row,#results .row"
        ),
        0,
        9,
        42
      );
      root.querySelectorAll(".chart i,.track i").forEach((bar, i) => {
        const axis = bar.closest(".chart") ? "scaleY" : "scaleX";
        tween(
          bar,
          [{ transform: axis + "(0)" }, { transform: axis + "(1)" }],
          545,
          80 + Math.min(i, 18) * 21
        );
      });
    }
    root.querySelectorAll(amounts).forEach(
      (el, i) => countAmount(el, change || segment ? 0 : old.values[i], i * 35)
    );
    if (!change && !date && !segment && tab === "rows")
      stagger(root.querySelectorAll("#results .row"), 0, 6, 16);
  }
  var exiting;
  function prepareSheet() {
    if (exiting) {
      exiting.cancel();
      exiting = null;
    }
    return dlg.open ? dlg.getBoundingClientRect().height : 0;
  }
  function presentSheet(previous) {
    if (!moving()) return;
    const mobile = matchMedia("(max-width:540px)").matches;
    if (previous) {
      const end = dlg.getBoundingClientRect().height;
      if (Math.abs(previous - end) > 2)
        tween(dlg, [{ height: previous + "px" }, { height: end + "px" }], 290);
      stagger(dlg.querySelectorAll(":scope > .heading,:scope > .stack"), -16, 0);
    } else {
      tween(
        dlg,
        [
          {
            opacity: mobile ? 0.65 : 0,
            transform: mobile ? "translateY(103%)" : "translateY(24px) scale(.935)"
          },
          { opacity: 1, transform: "none" }
        ],
        mobile ? 425 : 310,
        0,
        "cubic-bezier(.17,.94,.31,1.025)"
      );
    }
    stagger(
      dlg.querySelectorAll(".task,.stack>form>.fields,.lesson,.calc .between"),
      0,
      12,
      38
    );
    dlg.querySelectorAll(".calc .num").forEach((el, i) => countAmount(el, 0, 50 + i * 30));
  }
  function dismissSheet() {
    if (walletBusy && dlg.querySelector(".wallet-sheet")) return;
    if (dlg.querySelector(".wallet-sheet")) concealCoupon();
    const finish = () => {
      dlg.close();
      dlg.innerHTML = "";
      dlg.classList.remove("leaving");
      exiting = null;
    };
    if (!dlg.open || !moving()) {
      finish();
      return;
    }
    if (exiting) return;
    const mobile = matchMedia("(max-width:540px)").matches;
    dlg.classList.add("leaving");
    const anim = exiting = tween(
      dlg,
      [
        { transform: getComputedStyle(dlg).transform, opacity: 1 },
        {
          transform: mobile ? "translateY(105%)" : "translateY(12px) scale(.96)",
          opacity: mobile ? 0.6 : 0
        }
      ],
      mobile ? 235 : 160,
      0,
      "cubic-bezier(.4,0,.8,.4)"
    );
    anim.onfinish = () => {
      if (exiting === anim) finish();
    };
  }
  document.addEventListener(
    "cancel",
    (e) => {
      if (e.target === dlg) {
        e.preventDefault();
        dismissSheet();
      }
    },
    true
  );
  var expanding = /* @__PURE__ */ new WeakMap();
  function disclosure(el, initial, apply) {
    const active = expanding.get(el);
    const open = !(active ? active.open : initial);
    const from = el.getBoundingClientRect().height;
    active?.anim.cancel();
    apply(true);
    const full = el.getBoundingClientRect().height;
    const summary2 = el.querySelector(":scope > summary");
    let folded = 0;
    if (summary2) {
      const style = getComputedStyle(el);
      folded = summary2.getBoundingClientRect().height + [
        "paddingTop",
        "paddingBottom",
        "borderTopWidth",
        "borderBottomWidth"
      ].reduce((v, k) => v + parseFloat(style[k]), 0);
    }
    el.classList.toggle("folding", !open);
    el.style.overflow = "hidden";
    const anim = tween(
      el,
      [{ height: from + "px" }, { height: (open ? full : folded) + "px" }],
      open ? 355 : 265
    );
    expanding.set(el, { open, anim });
    if (open) stagger(el.querySelectorAll(":scope > :not(summary)"), 0, -6, 18);
    anim.onfinish = () => {
      if (expanding.get(el)?.anim !== anim) return;
      expanding.delete(el);
      apply(open);
      el.style.overflow = "";
      el.classList.remove("folding");
    };
  }
  function toggleFilters() {
    const el = $("#advanced"), btn2 = $("[data-a=filters]");
    const apply = (open2) => {
      el.style.display = open2 ? "flex" : "none";
      btn2.setAttribute("aria-expanded", String(open2));
    };
    const open = el.style.display !== "none";
    if (moving()) disclosure(el, open, apply);
    else apply(!open);
  }
  document.addEventListener("click", (e) => {
    const s = e.target.closest("summary");
    if (!s || !moving() || e.target.closest("a,button,input")) return;
    e.preventDefault();
    const el = s.parentElement;
    disclosure(el, el.open, (open) => {
      el.open = open;
    });
  });
  document.addEventListener(
    "pointerdown",
    (e) => {
      const hit = e.target.closest("button,summary,.drop");
      if (!hit || !moving() || e.button !== 0 || hit.disabled) return;
      const icon2 = hit.querySelector("svg,picture,.monogram");
      const b = hit.getBoundingClientRect();
      hit.style.setProperty("--press-x", Math.round(e.clientX - b.left) + "px");
      hit.style.setProperty("--press-y", Math.round(e.clientY - b.top) + "px");
      tween(
        hit,
        [
          { scale: "1" },
          { scale: b.width > 210 ? ".978" : ".925", offset: 0.31 },
          { scale: "1.012", offset: 0.73 },
          { scale: "1" }
        ],
        310
      );
      if (icon2)
        tween(
          icon2,
          [
            { transform: "scale(1)" },
            { transform: "scale(.84) rotate(-6deg)" },
            { transform: "scale(1)" }
          ],
          325
        );
    },
    { passive: true }
  );
  document.addEventListener("change", (e) => {
    if (e.target.matches("select,input[type=checkbox]"))
      tween(e.target, [{ scale: ".96" }, { scale: "1" }], 270, 0, bounce);
  });
  document.addEventListener(
    "invalid",
    (e) => tween(
      e.target,
      [
        { translate: "0" },
        { translate: "4px" },
        { translate: "-4px" },
        { translate: "2px" },
        { translate: "0" }
      ],
      265
    ),
    true
  );
  var pull;
  document.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0 || !e.target.closest("dialog > .heading,.sheetHandle") || e.target.closest("button") || !moving() || !matchMedia("(max-width:540px)").matches || exiting)
      return;
    pull = {
      id: e.pointerId,
      begin: e.clientY,
      distance: 0,
      time: performance.now()
    };
    dlg.setPointerCapture(e.pointerId);
  });
  document.addEventListener("pointermove", (e) => {
    if (!pull || e.pointerId !== pull.id) return;
    pull.distance = Math.max(0, e.clientY - pull.begin);
    dlg.style.transform = "translateY(" + pull.distance + "px)";
  });
  function endPull(e) {
    if (!pull || pull.id !== e.pointerId) return;
    const { distance, time } = pull;
    pull = null;
    const close = e.type === "pointerup" && (distance > Math.min(100, dlg.offsetHeight * 0.25) || distance > 28 && distance / (performance.now() - time) > 0.6);
    if (close) closeModal();
    dlg.style.transform = "";
    if (!close)
      tween(
        dlg,
        [
          { transform: "translateY(" + distance + "px)" },
          { transform: "translateY(0)" }
        ],
        330,
        0,
        bounce
      );
  }
  document.addEventListener("pointerup", endPull);
  document.addEventListener("pointercancel", endPull);
  var hosted = true;
  var pending = 0;
  var auth;
  var slot;
  var ending = false;
  var budgetRead = null;
  var disconnected = false;
  var lastActivity = Date.now();
  var artUrls = /* @__PURE__ */ new Map();
  var endpoint = "https://xjbcczqefjyldzjkawjb.supabase.co";
  var publishable = "sb_publishable_cBZKItWkfADF3qxz42QU7g_tKtq9Zff";
  var homeUrl = new URL("./", location.href).href;
  function createAuth() {
    const memory = /* @__PURE__ */ new Map();
    const verifier = "galidan:" + new URL(homeUrl).pathname + ":pkce";
    const isVerifier = (key) => key.endsWith("-code-verifier");
    return new AuthClient_default({
      url: endpoint + "/auth/v1",
      headers: { apikey: publishable },
      flowType: "pkce",
      experimental: { passkey: true },
      detectSessionInUrl: false,
      storageKey: "galidan-" + crypto.randomUUID(),
      storage: {
        getItem: (k) => isVerifier(k) ? sessionStorage.getItem(verifier) : memory.get(k) ?? null,
        setItem: (k, v) => isVerifier(k) ? sessionStorage.setItem(verifier, v) : memory.set(k, v),
        removeItem: (k) => isVerifier(k) ? sessionStorage.removeItem(verifier) : memory.delete(k)
      },
      fetch: (url, opts) => fetch(url, {
        ...opts,
        cache: "no-store",
        signal: AbortSignal.timeout(2e4)
      })
    });
  }
  function supportsPasskeys() {
    return !!window.PublicKeyCredential && typeof navigator.credentials?.get === "function" && typeof navigator.credentials?.create === "function";
  }
  var autoKey = "galidan:" + new URL(homeUrl).pathname + ":auto-passkey";
  function autoPrompt(value) {
    try {
      if (value === null) localStorage.removeItem(autoKey);
      else if (value !== void 0) localStorage.setItem(autoKey, value);
      return localStorage.getItem(autoKey);
    } catch {
      return null;
    }
  }
  function rememberPasskey() {
    if (autoPrompt() !== "off") autoPrompt("on");
  }
  function spaceMark() {
    return `<div class="arrival-mark" aria-hidden="true">${symbol}</div><strong class="arrival-name" dir="ltr">Galidan</strong>`;
  }
  function showSpacePicker() {
    if ($("#space-picker")) return;
    $("#app").innerHTML = `<main class="space-entry" id="space-picker">
    <section aria-labelledby="space-heading">
      ${spaceMark()}
      <h1 id="space-heading">\u05DC\u05D0\u05D9\u05D6\u05D4 \u05DE\u05E8\u05D7\u05D1 \u05E0\u05DB\u05E0\u05E1\u05D9\u05DD?</h1>
      ${spaceTiles()}
      ${btn("logout", icon("log-out", 16) + "\u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05D4\u05D7\u05E9\u05D1\u05D5\u05DF", "link picker-logout")}
    </section>
  </main>`;
    window.scrollTo(0, 0);
  }
  function checkingAccess(cancel) {
    $("#app").innerHTML = `<main class="space-entry"><section>
    ${spaceMark()}
    <p role="status">${spin}${cancel ? "\u05DE\u05DE\u05EA\u05D9\u05E0\u05D9\u05DD \u05DC\u05D0\u05D9\u05E9\u05D5\u05E8 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8\u2026" : "\u05E4\u05D5\u05EA\u05D7\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E8\u05D7\u05D1\u05D9\u05DD\u2026"}</p>
    ${cancel ? '<button type="button" class="link" id="stop-quick">\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05DB\u05E0\u05D9\u05E1\u05D4 \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA</button>' : ""}
  </section></main>`;
    if (cancel) $("#stop-quick").onclick = cancel;
  }
  function signInScreen(message = "") {
    const quick2 = supportsPasskeys();
    $("#app").innerHTML = `<main class="gate">
    <section class="entry"><div class="horizon" aria-hidden="true"></div>
    <div class="entry-copy">${brandMark()}
    <h1>\u05D4\u05DE\u05E8\u05D7\u05D1\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5</h1>
    <p>${quick2 ? "\u05D9\u05E9 \u05DC\u05DB\u05DD \u05DE\u05E4\u05EA\u05D7 \u05D2\u05D9\u05E9\u05D4? \u05D4\u05D9\u05DB\u05E0\u05E1\u05D5 \u05E2\u05DD <bdi>Face ID</bdi>, \u05D8\u05D1\u05D9\u05E2\u05EA \u05D0\u05E6\u05D1\u05E2 \u05D0\u05D5 \u05E7\u05D5\u05D3 \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8. \u05D1\u05E4\u05E2\u05DD \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05D4\u05D9\u05DB\u05E0\u05E1\u05D5 \u05E2\u05DD Google." : "\u05D4\u05D9\u05DB\u05E0\u05E1\u05D5 \u05E2\u05DD \u05D7\u05E9\u05D1\u05D5\u05DF Google \u05E9\u05DC\u05DB\u05DD \u05DB\u05D3\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05DE\u05E8\u05D7\u05D1\u05D9\u05DD \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD."}</p>
    ${quick2 ? '<button type="button" class="primary pill quick-login" id="quick">' + icon("face-id", 23) + "\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DE\u05D4\u05D9\u05E8\u05D4</button>" : ""}
    <button type="button" class="google-login" id="google">
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.09-1.92 3.27-4.75 3.27-8.09Z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"/>
      <path fill="#FBBC05" d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11.02 11.02 0 0 0 0 9.9z"/>
      <path fill="#EA4335" d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.56 10.56 0 0 0 12 1a11 11 0 0 0-9.82 6.05l3.66 2.84C6.71 7.29 9.14 5.36 12 5.36Z"/>
    </svg>\u05DB\u05E0\u05D9\u05E1\u05D4 \u05E2\u05DD Google</button>
    ${message ? '<p class="gate-error" role="alert">' + esc(message) + "</p>" : ""}
    <small>${icon("lock-keyhole", 15)} \u05D4\u05D2\u05D9\u05E9\u05D4 \u05DE\u05D5\u05D2\u05D1\u05DC\u05EA \u05DC\u05E9\u05E0\u05D9 \u05D7\u05E9\u05D1\u05D5\u05E0\u05D5\u05EA \u05DE\u05D0\u05D5\u05E9\u05E8\u05D9\u05DD</small>
    </div></section></main>`;
    if ($("#quick")) $("#quick").onclick = () => enterHousehold();
    $("#google").onclick = async () => {
      $("#google").disabled = true;
      if ($("#quick")) $("#quick").disabled = true;
      try {
        const { error } = await auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: homeUrl,
            queryParams: { prompt: "select_account" }
          }
        });
        if (error) throw error;
      } catch {
        signInScreen("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D4\u05EA\u05D7\u05D1\u05E8 \u05DB\u05E8\u05D2\u05E2. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1.");
      }
    };
  }
  async function request(path, body) {
    const {
      data: { session }
    } = await auth.getSession();
    if (!session || ending) throw Error("denied");
    const response = await fetch(endpoint + path, {
      method: body ? "POST" : "GET",
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
      signal: AbortSignal.timeout(2e4),
      headers: {
        apikey: publishable,
        Authorization: "Bearer " + session.access_token,
        "Content-Type": "application/json"
      },
      body: body ? JSON.stringify(body) : void 0
    });
    if (response.status === 401 || response.status === 403) throw Error("denied");
    if (response.status === 409) throw Error("conflict");
    if (!response.ok) throw Error("unavailable");
    return response.json();
  }
  async function readBudget(known = -1) {
    const result = await request("/rest/v1/rpc/galidan_read", {
      known_rev: known
    });
    if (![1, 2].includes(result?.slot) || slot && slot !== result.slot)
      throw Error("denied");
    if (!Number.isSafeInteger(result.rev) || result.rev < 0 || result.rev !== known && result.rev > 0 && !valid(result.body?.real) || result.rev === 0 && result.body !== null)
      throw Error("invalid");
    return result;
  }
  async function loadArtwork() {
    try {
      const files = await boundedRead(
        request("/storage/v1/object/authenticated/galidan-art/family.json")
      );
      if (ending) return;
      for (const [path, b64] of Object.entries(files)) {
        if (!/^(family\.webp|art\/[a-z]+\.(webp|png))$/.test(path) || typeof b64 !== "string")
          continue;
        const blob = new Blob(
          [Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))],
          { type: "image/" + path.split(".").pop() }
        );
        artUrls.set(path, URL.createObjectURL(blob));
      }
      const family = artUrls.get("family.webp");
      if (family)
        document.documentElement.style.setProperty(
          "--household-image",
          'url("' + family + '")'
        );
      document.querySelectorAll("[data-portrait]").forEach((el) => {
        el.outerHTML = privatePortrait(el.dataset.portrait, el.dataset.style);
      });
    } catch {
    } finally {
      document.documentElement.classList.remove("skeleton-art");
      if (!ending && artUrls.size) {
        document.documentElement.classList.add("art-loaded");
        setTimeout(
          () => document.documentElement.classList.remove("art-loaded"),
          320
        );
      }
    }
  }
  function privatePortrait(name, cls = "") {
    const webp = artUrls.get("art/" + name + ".webp"), png = artUrls.get("art/" + name + ".png");
    if (webp && png)
      return `<picture class="pixel ${cls}" aria-hidden="true"><source media="(prefers-reduced-motion: reduce)" srcset="${png}"><img alt="" src="${webp}"></picture>`;
    const fallback = {
      bana: "house",
      timon: "arrow-left-right",
      belle: "wallet",
      milkey: "chart-no-axes-combined",
      together: "users-round"
    };
    return `<span class="pixel ${cls}" data-portrait="${name}" data-style="${cls}" aria-hidden="true">${icon(fallback[name] || "user-round")}</span>`;
  }
  function accountCaption() {
    return "\u05DE\u05D7\u05D5\u05D1\u05E8\u05D9\u05DD \u05D1\u05EA\u05D5\u05E8 " + esc(people[slot]);
  }
  function passkeyRow() {
    return settingRow(
      "manage-keys",
      "face-id",
      "\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DE\u05D4\u05D9\u05E8\u05D4",
      "<bdi>Face ID</bdi>"
    );
  }
  async function offerPasskey() {
    try {
      const { data: keys, error } = await boundedRead(auth.passkey.list());
      if (error || !Array.isArray(keys) || keys.length || ending || locked || !state || dlg.open)
        return;
      const offer = document.createElement("aside");
      offer.id = "key-offer";
      offer.innerHTML = `${icon("face-id", 24)}<span>\u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05DB\u05E0\u05D9\u05E1\u05D4 \u05DE\u05D4\u05D9\u05E8\u05D4 \u05D1\u05E4\u05E2\u05DD \u05D4\u05D1\u05D0\u05D4?</span>
      <button type="button" class="soft" id="enable-key">\u05D4\u05D5\u05E1\u05E4\u05EA \u05DE\u05E4\u05EA\u05D7 \u05D2\u05D9\u05E9\u05D4</button>
      <button type="button" class="link" id="skip-key">\u05D0\u05D7\u05E8 \u05DB\u05DA</button>`;
      $("#app").before(offer);
      $("#skip-key").onclick = () => offer.remove();
      $("#enable-key").onclick = () => showKeys();
    } catch {
    }
  }
  async function showKeys(message = "") {
    $("#key-offer")?.remove();
    modal(
      "\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DE\u05D4\u05D9\u05E8\u05D4",
      `<div class="settings-content">
    <div class="settings-context"><strong>\u05DE\u05E4\u05EA\u05D7\u05D5\u05EA \u05D4\u05D2\u05D9\u05E9\u05D4 \u05E9\u05DC ${esc(people[slot])}</strong>
      <p>\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D9\u05DB\u05E0\u05E1 \u05E2\u05DD <bdi>Face ID</bdi>, \u05D8\u05D1\u05D9\u05E2\u05EA \u05D0\u05E6\u05D1\u05E2 \u05D0\u05D5 \u05E7\u05D5\u05D3 \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8. \u05D4\u05DB\u05E0\u05D9\u05E1\u05D4 \u05E2\u05DD Google \u05EA\u05DE\u05D9\u05D3 \u05D6\u05DE\u05D9\u05E0\u05D4.</p></div>
    <div class="setting-group">
      <div id="key-list" aria-live="polite">${loadingBlock("\u05D8\u05D5\u05E2\u05E0\u05D9\u05DD \u05DE\u05E4\u05EA\u05D7\u05D5\u05EA\u2026", 1)}</div>
      ${supportsPasskeys() ? '<button type="button" class="setting-row" id="add-key" disabled><span class="setting-icon">' + icon("face-id", 21) + '</span><span class="setting-label">\u05D4\u05D5\u05E1\u05E4\u05EA \u05DE\u05E4\u05EA\u05D7 \u05D2\u05D9\u05E9\u05D4<small>\u05E8\u05E7 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D0\u05D9\u05E9\u05D9</small></span></button>' : '<p class="key-unavailable">\u05DC\u05D4\u05D5\u05E1\u05E4\u05EA \u05DE\u05E4\u05EA\u05D7 \u05D2\u05D9\u05E9\u05D4, \u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05D4\u05D0\u05EA\u05E8 \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05E9\u05EA\u05D5\u05DE\u05DA \u05D1\u05DE\u05E4\u05EA\u05D7\u05D5\u05EA \u05D2\u05D9\u05E9\u05D4.</p>'}
    </div>
    ${supportsPasskeys() ? `<div class="setting-group" id="auto-pref" hidden>
      <label class="setting-row"><span class="setting-icon">${icon("face-id", 21)}</span>
      <span class="setting-label">\u05D1\u05E7\u05E9\u05EA \u05DB\u05E0\u05D9\u05E1\u05D4 \u05D1\u05E4\u05EA\u05D9\u05D7\u05D4<small>\u05D4\u05E6\u05D2\u05EA \u05D1\u05E7\u05E9\u05EA \u05D0\u05D9\u05DE\u05D5\u05EA \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05D1\u05DC\u05D1\u05D3</small></span>
      ${nativeToggle("auto-passkey", autoPrompt() === "on", "\u05D1\u05E7\u05E9\u05EA \u05DB\u05E0\u05D9\u05E1\u05D4 \u05D1\u05E4\u05EA\u05D9\u05D7\u05D4")}</label></div>` : ""}
    <div role="status" id="key-status">${esc(message)}</div>
    ${settingsBack()}
    </div>`
    );
    const list = $("#key-list"), add = $("#add-key"), status = $("#key-status");
    const active = () => !ending && !locked && dlg.open && list.isConnected;
    try {
      const { data: keys, error } = await boundedRead(auth.passkey.list());
      if (!active()) return;
      if (error || !Array.isArray(keys)) throw Error();
      list.replaceChildren();
      const preference = $("#auto-pref");
      if (preference && keys.length) {
        preference.hidden = false;
        const toggle = preference.querySelector("input");
        toggle.onchange = () => {
          const requested = toggle.checked ? "on" : "off";
          const saved2 = autoPrompt(requested);
          toggle.checked = saved2 === "on";
          toggle.setAttribute("aria-checked", String(toggle.checked));
          status.textContent = saved2 === requested ? "" : "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E9\u05DE\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D4\u05E2\u05D3\u05E4\u05D4 \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4.";
        };
      }
      if (!keys.length) list.textContent = "\u05E2\u05D3\u05D9\u05D9\u05DF \u05D0\u05D9\u05DF \u05DE\u05E4\u05EA\u05D7\u05D5\u05EA \u05D2\u05D9\u05E9\u05D4 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05D4\u05D6\u05D4.";
      for (const key of keys) {
        const row = document.createElement("div");
        row.className = "between key-row";
        const name = key.friendly_name || "\u05DE\u05E4\u05EA\u05D7 \u05D2\u05D9\u05E9\u05D4";
        const created = new Date(key.created_at).toLocaleString("he-IL", {
          dateStyle: "short",
          timeStyle: "short"
        });
        row.innerHTML = `<div><strong><bdi>${esc(name)}</bdi></strong><small>\u05E0\u05D5\u05E1\u05E3 \u05D1\u05BE<bdi>${esc(created)}</bdi></small></div>
        <button type="button" class="link">\u05D4\u05E1\u05E8\u05D4</button>`;
        row.querySelector("button").onclick = () => {
          modal(
            "\u05DC\u05D4\u05E1\u05D9\u05E8 \u05D0\u05EA \u05DE\u05E4\u05EA\u05D7 \u05D4\u05D2\u05D9\u05E9\u05D4?",
            `<p>\u05D4\u05DE\u05E4\u05EA\u05D7 <bdi>${esc(name)}</bdi> \u05E9\u05E0\u05D5\u05E1\u05E3 \u05D1\u05BE<bdi>${esc(created)}</bdi> \u05DC\u05D0 \u05D9\u05D0\u05E4\u05E9\u05E8 \u05E2\u05D5\u05D3 \u05DB\u05E0\u05D9\u05E1\u05D4, \u05D2\u05DD \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8\u05D9\u05DD \u05E9\u05D0\u05DC\u05D9\u05D4\u05DD \u05E1\u05D5\u05E0\u05DB\u05E8\u05DF. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05DE\u05E9\u05D9\u05DA \u05DC\u05D4\u05D9\u05DB\u05E0\u05E1 \u05E2\u05DD Google.</p>
          <button type="button" class="primary pill" id="remove-key">\u05D4\u05E1\u05E8\u05EA \u05D4\u05DE\u05E4\u05EA\u05D7</button>
          <button type="button" class="link" id="keep-key">\u05D1\u05D9\u05D8\u05D5\u05DC</button>`
          );
          const remove = $("#remove-key"), keep = $("#keep-key");
          keep.onclick = () => showKeys();
          remove.onclick = async () => {
            remove.disabled = keep.disabled = true;
            let result = "\u05D4\u05D4\u05E1\u05E8\u05D4 \u05DC\u05D0 \u05D0\u05D5\u05E9\u05E8\u05D4. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05E8\u05E9\u05D9\u05DE\u05EA \u05D4\u05DE\u05E4\u05EA\u05D7\u05D5\u05EA \u05D5\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1.";
            try {
              const { error: error2 } = await auth.passkey.delete({ passkeyId: key.id });
              if (!error2) {
                if (autoPrompt() === "on") autoPrompt(null);
                result = "\u05DE\u05E4\u05EA\u05D7 \u05D4\u05D2\u05D9\u05E9\u05D4 \u05D4\u05D5\u05E1\u05E8.";
              }
            } catch {
            }
            if (remove.isConnected && dlg.open && !ending && !locked)
              showKeys(result);
          };
        };
        list.append(row);
      }
      if (!add) return;
      add.disabled = false;
      add.onclick = async () => {
        add.disabled = true;
        for (const button of list.querySelectorAll("button"))
          button.disabled = true;
        status.textContent = "\u05D0\u05E9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D1\u05E7\u05E9\u05D4 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05E9\u05DC\u05DB\u05DD.";
        let result = "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D4\u05DE\u05E4\u05EA\u05D7 \u05DC\u05D0 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05D0\u05D5 \u05DC\u05D4\u05DE\u05E9\u05D9\u05DA \u05E2\u05DD Google.";
        try {
          const { error: error2 } = await auth.registerPasskey();
          if (!error2) {
            rememberPasskey();
            result = autoPrompt() === "on" ? "\u05DE\u05E4\u05EA\u05D7 \u05D4\u05D2\u05D9\u05E9\u05D4 \u05E0\u05D5\u05E1\u05E3. \u05D1\u05E4\u05EA\u05D9\u05D7\u05D4 \u05D4\u05D1\u05D0\u05D4 \u05E0\u05D1\u05E7\u05E9 \u05D0\u05D9\u05E9\u05D5\u05E8 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8." : "\u05DE\u05E4\u05EA\u05D7 \u05D4\u05D2\u05D9\u05E9\u05D4 \u05E0\u05D5\u05E1\u05E3. \u05D1\u05E4\u05E2\u05DD \u05D4\u05D1\u05D0\u05D4 \u05D1\u05D7\u05E8\u05D5 \u05F4\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DE\u05D4\u05D9\u05E8\u05D4\u05F4.";
          }
        } catch {
        }
        if (active()) showKeys(result);
      };
    } catch {
      if (active())
        list.textContent = "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05D4\u05DE\u05E4\u05EA\u05D7\u05D5\u05EA \u05DB\u05E8\u05D2\u05E2. \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05DE\u05D0\u05D5\u05D7\u05E8 \u05D9\u05D5\u05EA\u05E8.";
    }
  }
  function cloudNote() {
    return "";
  }
  async function leaveHousehold(force = false) {
    if (ending) return;
    if (!force && (pending || walletBusy)) {
      toast("\u05DE\u05DE\u05EA\u05D9\u05E0\u05D9\u05DD \u05DC\u05E1\u05D9\u05D5\u05DD \u05D4\u05E9\u05DE\u05D9\u05E8\u05D4");
      return;
    }
    ending = true;
    leaveRemote();
    clearWallet();
    state = lastGood = null;
    slot = null;
    if (dlg.open) dlg.close();
    dlg.replaceChildren();
    document.documentElement.style.removeProperty("--household-image");
    for (const url of artUrls.values()) URL.revokeObjectURL(url);
    artUrls.clear();
    document.body.replaceChildren();
    try {
      await Promise.race([
        auth.signOut({ scope: "local" }),
        new Promise((r) => setTimeout(r, 2500))
      ]);
    } finally {
      location.replace(homeUrl + "?signed-out=1");
    }
  }
  async function load() {
    const params = new URLSearchParams(location.search), code = params.get("code");
    const signedOut = params.has("signed-out");
    const rejected = params.has("error") || location.hash.includes("error=");
    window.history.replaceState(null, "", homeUrl);
    if (window.top !== window.self || !window.isSecureContext) {
      $("#app").textContent = "\u05E4\u05EA\u05D7\u05D5 \u05D0\u05EA \u05D4\u05D0\u05EA\u05E8 \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05D1\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DE\u05D0\u05D5\u05D1\u05D8\u05D7.";
      return;
    }
    auth = createAuth();
    if (rejected)
      return signInScreen("\u05D4\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05D0 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4. \u05D1\u05D7\u05E8\u05D5 \u05D7\u05E9\u05D1\u05D5\u05DF \u05DE\u05D0\u05D5\u05E9\u05E8 \u05D5\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1.");
    if (code) return enterHousehold(code);
    if (!signedOut && supportsPasskeys() && autoPrompt() === "on") {
      if (!document.hidden) return enterHousehold(void 0, true);
      signInScreen();
      const initial = $("#quick");
      document.addEventListener(
        "visibilitychange",
        () => {
          if (!document.hidden && initial?.isConnected && !initial.disabled && autoPrompt() === "on")
            enterHousehold(void 0, true);
        },
        { once: true }
      );
      return;
    }
    signInScreen();
  }
  async function enterHousehold(code, automatic = false) {
    const controller = automatic ? new AbortController() : null;
    const stop = () => controller.abort();
    const timer = automatic ? setTimeout(stop, 45e3) : null;
    checkingAccess(automatic ? stop : null);
    let authenticated = false;
    try {
      const { data: login, error } = code ? await auth.exchangeCodeForSession(code) : await auth.signInWithPasskey(
        controller ? { options: { signal: controller.signal } } : void 0
      );
      clearTimeout(timer);
      if (error || !login?.session || controller?.signal.aborted)
        throw Error("denied");
      authenticated = true;
      if (automatic) checkingAccess();
      lastActivity = Date.now();
      const result = await readBudget();
      slot = result.slot;
      remote = true;
      state = {
        rev: result.rev,
        real: result.body?.real ?? fresh(),
        started: result.body?.started ?? false,
        mode: "real",
        demo: fresh(true)
      };
      lastGood = structuredClone(state);
      month = defaultMonth();
      document.documentElement.classList.add("skeleton-art");
      if (!code) rememberPasskey();
      tab = "spaces";
      showSpacePicker();
      loadArtwork();
      if (code && supportsPasskeys()) {
        for (const tile of document.querySelectorAll("#space-picker .space-tile"))
          tile.addEventListener("click", offerPasskey, { once: true });
      }
    } catch (e) {
      clearTimeout(timer);
      state = lastGood = null;
      slot = null;
      await auth.signOut({ scope: "local" }).catch(() => {
      });
      if (automatic && !authenticated) return signInScreen();
      return signInScreen(
        !code && !authenticated ? "\u05D4\u05DB\u05E0\u05D9\u05E1\u05D4 \u05D4\u05DE\u05D4\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4. \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05D0\u05D5 \u05D4\u05D9\u05DB\u05E0\u05E1\u05D5 \u05E2\u05DD Google." : e.message === "denied" ? "\u05D0\u05D9\u05DF \u05D2\u05D9\u05E9\u05D4. \u05D1\u05D7\u05E8\u05D5 \u05D7\u05E9\u05D1\u05D5\u05DF \u05DE\u05D0\u05D5\u05E9\u05E8 \u05D5\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1." : "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05D4\u05EA\u05E7\u05E6\u05D9\u05D1. \u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05DC\u05D0 \u05E9\u05D5\u05E0\u05D5. \u05E0\u05E1\u05D5 \u05DC\u05D4\u05EA\u05D7\u05D1\u05E8 \u05E9\u05D5\u05D1."
      );
    }
    auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT" && !ending)
        setTimeout(() => leaveHousehold(true), 0);
    });
    setInterval(refresh, 15e3);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    for (const type of ["pointerdown", "keydown", "touchstart", "input"])
      document.addEventListener(
        type,
        () => {
          if (!expired()) lastActivity = Date.now();
          else if (!pending) leaveHousehold(true);
        },
        { passive: true, capture: true }
      );
    window.addEventListener("beforeunload", (event) => {
      if ((pending || walletBusy || hasPlanDraft()) && !ending) {
        event.preventDefault();
        event.returnValue = true;
      }
    });
  }
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) location.reload();
  });
  function expired() {
    return Date.now() - lastActivity > 30 * 60 * 1e3;
  }
  function editing() {
    return pending || locked || hasPlanDraft() || dlg.open || document.activeElement?.matches("input,select,textarea");
  }
  function refresh() {
    if (!state || ending || pending) return;
    if (expired()) return leaveHousehold(true);
    if (document.hidden) return;
    const wallet = tab === "coupons" && !dlg.open ? refreshWallet() : null;
    budgetRead ??= refreshBudget().finally(() => {
      budgetRead = null;
    });
    return wallet || budgetRead;
  }
  async function refreshBudget() {
    const known = state.rev;
    try {
      const result = await boundedRead(readBudget(known));
      disconnected = false;
      if (!state || ending || editing() || known !== state.rev) return;
      if (known === result.rev) return true;
      if (result.rev < known) throw Error("invalid");
      state.rev = result.rev;
      state.real = result.body.real;
      state.started = result.body.started;
      lastGood = structuredClone(state);
      if (state.mode === "real" && tab !== "coupons" && tab !== "spaces" && tab !== "remote") render();
      return true;
    } catch (e) {
      if (e.message === "denied") return leaveHousehold(true);
      disconnected = true;
      return false;
    } finally {
      updateStatus();
    }
  }
  function saveStatus() {
    const warn = locked || disconnected;
    const text = locked ? "\u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8\u05D5" : pending ? "\u05E9\u05D5\u05DE\u05E8\u2026" : disconnected ? "\u05D0\u05D9\u05DF \u05D7\u05D9\u05D1\u05D5\u05E8 \xB7 \u05DE\u05E0\u05E1\u05D9\u05DD \u05E9\u05D5\u05D1" : state.mode === "demo" ? "\u05D3\u05D5\u05D2\u05DE\u05D4 \u05D6\u05DE\u05E0\u05D9\u05EA" : "\u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05DE\u05E1\u05D5\u05E0\u05DB\u05E8\u05DF";
    return `<span id="savestate" class="savestate ${warn ? "warn" : pending ? "busy" : "ok"}" role="status">${pending && !warn ? spin : icon(warn ? "circle-alert" : "circle-check", 16)}${text}</span>`;
  }
  function updateStatus() {
    const el = $("#savestate");
    if (el && state) el.outerHTML = saveStatus();
  }
  function persist(msg) {
    if (locked || ending || !state) return;
    if (!valid(data())) {
      state[state.mode] = structuredClone(lastGood[state.mode]);
      render();
      return modal("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E9\u05DE\u05D5\u05E8", "<p>\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD \u05D5\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1.</p>");
    }
    if (state.mode === "demo") {
      lastGood.demo = structuredClone(state.demo);
      if (msg) toast("\u05DE\u05E6\u05D1 \u05D3\u05D5\u05D2\u05DE\u05D4 \xB7 \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D6\u05DE\u05E0\u05D9");
      return;
    }
    const expected = state.rev++;
    const snapshot = {
      real: structuredClone(state.real),
      started: !!state.started
    };
    pending++;
    updateStatus();
    queue = queue.then(async () => {
      if (locked || ending) return;
      try {
        const rev = await request("/rest/v1/rpc/galidan_save", {
          expected_rev: expected,
          snapshot
        });
        if (ending) return;
        if (rev !== expected + 1) throw Error("invalid");
        disconnected = false;
        lastGood.real = snapshot.real;
        lastGood.rev = rev;
        if (msg) toast(msg);
      } catch (e) {
        if (ending) return;
        if (e.message === "denied") return leaveHousehold(true);
        $("#key-offer")?.remove();
        locked = true;
        state.mode = "real";
        const reason = e.message === "conflict" ? "\u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05E2\u05D5\u05D3\u05DB\u05DF \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D0\u05D7\u05E8." : "\u05DC\u05D0 \u05D4\u05EA\u05E7\u05D1\u05DC \u05D0\u05D9\u05E9\u05D5\u05E8 \u05E9\u05DE\u05D9\u05E8\u05D4 \u05DE\u05D4\u05E9\u05E8\u05EA.";
        if (dlg.open) dlg.close();
        dlg.replaceChildren();
        $("#app").innerHTML = `<main class="gate"><section class="recovery"><h1>\u05D4\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4</h1><p>${reason} \u05D9\u05D9\u05E6\u05D0\u05D5 \u05E2\u05D5\u05EA\u05E7 \u05E4\u05E8\u05D8\u05D9 \u05E9\u05DC \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D8\u05E2\u05D9\u05E0\u05D4 \u05DE\u05D7\u05D3\u05E9. \u05DC\u05D0\u05D7\u05E8 \u05D4\u05DB\u05E0\u05D9\u05E1\u05D4 \u05D1\u05D3\u05E7\u05D5 \u05DE\u05D4 \u05E0\u05E9\u05DE\u05E8 \u05D5\u05D4\u05E9\u05DC\u05D9\u05DE\u05D5 \u05E8\u05E7 \u05D0\u05EA \u05D4\u05D7\u05E1\u05E8.</p>${btn("backup", "\u05D9\u05D9\u05E6\u05D5\u05D0 \u05E2\u05D5\u05EA\u05E7 JSON \u05DC\u05DC\u05D0 \u05D4\u05E6\u05E4\u05E0\u05D4", "primary pill")}${btn("reload", "\u05D8\u05E2\u05D9\u05E0\u05EA \u05D4\u05D2\u05E8\u05E1\u05D4 \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4", "link")}${btn("logout", "\u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05D4\u05D7\u05E9\u05D1\u05D5\u05DF", "link")}</section></main>`;
      }
    }).finally(() => {
      pending--;
      updateStatus();
    });
  }
  var dlg = $("#dialog");
  var toastTimer;
  var queue = Promise.resolve();
  var lastGood;
  var locked = false;
  function toast(msg) {
    let t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2900);
  }
  function modal(title, body, wide = false) {
    const previous = prepareSheet();
    dlg.className = wide ? "wide" : "";
    dlg.innerHTML = `<div class="sheetHandle" aria-hidden="true"></div><div class="between heading"><h2 id="modaltitle">${title}</h2>${ib("close", "x", "\u05E1\u05D2\u05D9\u05E8\u05D4")}</div><div class="stack">${body}</div>`;
    dlg.setAttribute("aria-labelledby", "modaltitle");
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    presentSheet(previous);
  }
  function closeModal() {
    dismissSheet();
  }
  function form(title, body, fn, submit = "\u05E9\u05DE\u05D9\u05E8\u05D4", extra = "") {
    modal(
      title,
      "<form>" + body + '<button class="primary pill" type="submit">' + submit + "</button></form>" + extra
    );
    dlg.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      fn(Object.fromEntries(new FormData(e.target)));
    };
  }
  function confirmBox(t, msg, f, label2 = "\u05D0\u05D9\u05E9\u05D5\u05E8") {
    modal(
      t,
      "<p>" + msg + '</p><button class="primary pill" id="yes">' + label2 + "</button>" + btn("close", "\u05D1\u05D9\u05D8\u05D5\u05DC", "link")
    );
    $("#yes").onclick = () => {
      closeModal();
      f();
    };
  }
  var field = (n, c) => "<label>" + n + c + "</label>";
  var select = (n, opts) => '<select name="' + n + '" id="f-' + n + '">' + opts + "</select>";
  var inp = (n, v, t = "text", more = "") => `<input required type="${t}" name="${n}" id="f-${n}" value="${esc(v)}" ${more}>`;
  var amountInput = (n, v) => inp(
    n,
    v === "" ? "" : fmtAmount(String(v)),
    "text",
    'class="amt" inputmode="decimal" autocomplete="off" maxlength="15" pattern="\\d{1,3}(,\\d{3})*(\\.\\d{1,2})?|\\d+(\\.\\d{1,2})?"'
  );
  function done(msg) {
    closeModal();
    render();
    persist(msg);
  }
  function reset() {
    throughDay = 31;
    filter = person = "all";
    catFilter = query = segFilter = "";
    scope = "month";
  }
  function go(k) {
    if (tab === "coupons" && k !== "coupons") clearWallet();
    if (k === "trends") trendView = "month";
    tab = k;
    reset();
    closeModal();
    render();
    window.scrollTo(0, 0);
  }
  function resetRefreshView() {
    now = today().slice(0, 7);
    if (tab === "coupons") {
      walletTab = "available";
      walletOwner = "all";
      walletFind = "";
      $("#wallet-query").value = "";
      $("#wallet-owner").value = "all";
      paintWallet();
      window.scrollTo(0, 0);
    } else {
      month = now;
      go("home");
    }
  }
  function setMonth(m) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(m)) return;
    throughDay = 31;
    month = m;
    scope = "month";
    closeModal();
    render();
  }
  function picker(y = +month.slice(0, 4)) {
    modal(
      "\u05D1\u05D7\u05D9\u05E8\u05EA \u05D7\u05D5\u05D3\u05E9",
      `<div class="between">${ib("year:" + (y + 1), "chevron-right", "\u05E9\u05E0\u05D4 \u05D4\u05D1\u05D0\u05D4")}<h2>${y}</h2>${ib("year:" + (y - 1), "chevron-left", "\u05E9\u05E0\u05D4 \u05E7\u05D5\u05D3\u05DE\u05EA")}</div><div class="months">${months.map((n, i) => btn("monthgo:" + y + "-" + pad(i + 1), n, (y + "-" + pad(i + 1) === month ? "primary" : "soft") + " pill")).join("")}</div>${btn("monthgo:" + now, "\u05D4\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9", "link")}`
    );
  }
  function edit(r, key) {
    if (isSalary(r?.cat || key)) return salaries(r?.date.slice(0, 7) || month);
    const c = cat(r?.cat || key || "market"), g = c.type === "save" ? "save" : c.type === "income" ? "income" : "out", kind = r?.amount < 0 ? g === "out" ? "refund" : g === "save" ? "withdraw" : "adjust" : g;
    let opts = {
      out: "\u05D4\u05D5\u05E6\u05D0\u05D4",
      income: "\u05D4\u05DB\u05E0\u05E1\u05D4",
      save: "\u05D4\u05E4\u05E7\u05D3\u05D4 \u05DC\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF",
      withdraw: "\u05DE\u05E9\u05D9\u05DB\u05D4 \u05DE\u05D7\u05D9\u05E1\u05DB\u05D5\u05DF",
      refund: "\u05D6\u05D9\u05DB\u05D5\u05D9 \u05D4\u05D5\u05E6\u05D0\u05D4",
      adjust: "\u05D4\u05D7\u05D6\u05E8 \u05D4\u05DB\u05E0\u05E1\u05D4"
    };
    function cats(k) {
      return data().cats.filter(
        (c2) => ["save", "withdraw"].includes(k) ? c2.type === "save" : ["income", "adjust"].includes(k) ? c2.type === "income" && !isSalary(c2.key) : expense(c2)
      );
    }
    form(
      r ? "\u05E2\u05E8\u05D9\u05DB\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4" : "\u05D4\u05D5\u05E1\u05E4\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4",
      `
 ${state.mode === "demo" ? btn("profile", "\u05DE\u05E6\u05D1 \u05D3\u05D5\u05D2\u05DE\u05D4 \xB7 \u05DE\u05E2\u05D1\u05E8 \u05DC\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5", "demo") : ""}
 <div class="fields">${field(
        "\u05E1\u05D5\u05D2 \u05EA\u05E0\u05D5\u05E2\u05D4",
        select(
          "kind",
          Object.entries(opts).map(([k, n]) => opt(k, n, kind)).join("")
        )
      )}${field("\u05E1\u05DB\u05D5\u05DD (\u20AA)", amountInput("amount", r ? Math.abs(r.amount) / 100 : key && plan()[key] > actual(key) ? (plan()[key] - actual(key)) / 100 : ""))}</div>
 ${field("\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4", select("cat", catopts(c.key, cats(kind))))}
 ${field("\u05E9\u05DD \u05D4\u05EA\u05E0\u05D5\u05E2\u05D4", inp("name", r?.name || "", "text", 'maxlength="120" placeholder="' + esc(c.name) + '"').replace("required", ""))}
 <div class="fields">${field("\u05E9\u05D9\u05D5\u05DA", select("person", options(people, r?.person ?? c.person)))}${field("\u05D0\u05DE\u05E6\u05E2\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD", select("method", options(methods, r?.method ?? c.method)))}</div>
 ${field("\u05EA\u05D0\u05E8\u05D9\u05DA", inp("date", r?.date || day(month), "date", 'min="1900-01-01" max="2200-12-31"'))}
 ${r?.maxDay ? "<small>MAX \xB7 " + (r.installment ? "\u05EA\u05E9\u05DC\u05D5\u05DD \xB7 " : "") + label(budgetMonth(r)) + (r.billed ? " \xB7 \u05D7\u05D9\u05D5\u05D1 \u05D1\u05D1\u05E0\u05E7 " + short(r.billed) : "") + "</small>" : ""}
 `,
      (f) => {
        let v = cents(f.amount) * (["refund", "withdraw", "adjust"].includes(f.kind) ? -1 : 1);
        let obj = {
          id: r?.id || id(),
          name: f.name.trim() || cat(f.cat).name,
          person: +f.person,
          method: +f.method,
          cat: f.cat,
          date: f.date,
          amount: v
        };
        if (r) Object.assign(r, obj);
        else data().rows.push(obj);
        month = budgetMonth(r || obj);
        done("\u05D4\u05EA\u05E0\u05D5\u05E2\u05D4 \u05E0\u05E9\u05DE\u05E8\u05D4");
      },
      "\u05E9\u05DE\u05D9\u05E8\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4",
      r ? btn("delete:" + r.id, icon("trash-2", 17) + "\u05DE\u05D7\u05D9\u05E7\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4", "bad") : ""
    );
    $("#f-amount").min = "0.01";
    const change = () => {
      let x = cat($("#f-cat").value);
      $("#f-name").placeholder = x.name;
      $("#f-person").value = x.person;
      $("#f-method").value = x.method;
    };
    $("#f-kind").onchange = (e) => {
      $("#f-cat").innerHTML = catopts("", cats(e.target.value));
      change();
    };
    $("#f-cat").onchange = change;
  }
  function actualEditor(k) {
    let c = cat(k), rr = rows().filter((r) => r.cat === k);
    modal(
      esc(c.name),
      `<div class="tip">\u05EA\u05DB\u05E0\u05D5\u05DF ${val(plan()[k] || 0)} \xB7 \u05D1\u05E4\u05D5\u05E2\u05DC ${val(actual(k))}</div><div>${rowList(rr).replace('data-a="add"', 'data-a="newrow:' + k + '"')}</div>${rr.length ? btn("newrow:" + k, icon("plus", 18) + "\u05D4\u05D5\u05E1\u05E4\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4", "primary pill") : ""}`
    );
  }
  function category(c, g) {
    let save = g === "save", isExpense = expense({ type: g });
    form(
      (c ? "\u05E2\u05E8\u05D9\u05DB\u05EA " : "\u05D4\u05D5\u05E1\u05E4\u05EA ") + (save ? "\u05D9\u05E2\u05D3" : "\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4"),
      `
 ${field("\u05E9\u05DD", inp("name", c?.name || "", "text", 'maxlength="48" pattern=".*\\S.*"'))}
 ${field("\u05EA\u05DB\u05E0\u05D5\u05DF \u05D7\u05D5\u05D3\u05E9\u05D9 (\u20AA)", amountInput("p", (plan()[c?.key] || 0) / 100))}
 ${save ? '<div class="fields">' + field("\u05E1\u05DB\u05D5\u05DD \u05D4\u05D9\u05E2\u05D3 (\u20AA)", amountInput("goal", (c?.goal || 0) / 100)) + field("\u05D9\u05EA\u05E8\u05EA \u05E4\u05EA\u05D9\u05D7\u05D4 (\u20AA)", amountInput("opening", (c?.opening || 0) / 100)) + "</div><small>\u05D9\u05EA\u05E8\u05EA \u05D4\u05E4\u05EA\u05D9\u05D7\u05D4 \u05DE\u05EA\u05D5\u05D5\u05E1\u05E4\u05EA \u05DC\u05DB\u05DC \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD, \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D4\u05E4\u05E7\u05D3\u05D5\u05EA \u05E9\u05E0\u05E8\u05E9\u05DE\u05D5.</small>" : ""}
 ${isExpense ? field(
        "\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D1\u05E4\u05D9\u05DC\u05D5\u05D7 \u05D4\u05D4\u05D5\u05E6\u05D0\u05D5\u05EA",
        select(
          "segment",
          Object.entries(segments).map(([k, n]) => opt(k, n, c?.segment || "other")).join("")
        )
      ) : ""}
 <div class="fields">${field("\u05E9\u05D9\u05D5\u05DA \u05D1\u05E8\u05D9\u05E8\u05EA \u05DE\u05D7\u05D3\u05DC", select("person", options(people, c?.person || 0)))}${field("\u05D0\u05DE\u05E6\u05E2\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD", select("method", options(methods, c?.method || 0)))}</div>
 <small>\u05E9\u05D9\u05E0\u05D5\u05D9 \u05E9\u05DD \u05D0\u05D5 \u05E7\u05D1\u05D5\u05E6\u05D4 \u05D7\u05DC \u05E2\u05DC \u05DB\u05DC \u05D4\u05D4\u05D9\u05E1\u05D8\u05D5\u05E8\u05D9\u05D4. \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05DE\u05EA\u05D7\u05D9\u05DC \u05D1\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E0\u05D1\u05D7\u05E8.</small>`,
      (f) => {
        let x = {
          name: f.name.trim(),
          key: c?.key || id(),
          type: g,
          segment: f.segment || "other",
          icon: c?.icon || (save ? "target" : "tag"),
          goal: cents(f.goal || 0),
          opening: cents(f.opening || 0),
          person: +f.person,
          method: +f.method
        };
        if (c) Object.assign(c, x);
        else data().cats.push(x);
        setPlan(x.key, cents(f.p));
        done("\u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05D5");
      },
      "\u05E9\u05DE\u05D9\u05E8\u05D4",
      c && !base.find((b) => b[0] === c.key) && !data().rows.some((r) => r.cat === c.key) ? btn("delcat:" + c.key, "\u05DE\u05D7\u05D9\u05E7\u05D4", "bad") : ""
    );
  }
  function profile() {
    let demo = state.mode === "demo";
    modal(
      "\u05D1\u05D7\u05D9\u05E8\u05EA \u05EA\u05E7\u05E6\u05D9\u05D1",
      `<div class="tip">${demo ? "\u05D0\u05EA\u05DD \u05D1\u05DE\u05E6\u05D1 \u05D3\u05D5\u05D2\u05DE\u05D4. \u05D4\u05E1\u05DB\u05D5\u05DE\u05D9\u05DD \u05DC\u05D4\u05DE\u05D7\u05E9\u05D4 \u05D1\u05DC\u05D1\u05D3. \u05D1\u05E0\u05D5\u05D1\u05DE\u05D1\u05E8 2026 \u05DE\u05D5\u05E6\u05D2\u05EA \u05D7\u05DC\u05D5\u05E7\u05EA \u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05DE\u05D4\u05E1\u05E8\u05D8\u05D5\u05DF." : "\u05D0\u05EA\u05DD \u05D1\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D4\u05D0\u05D9\u05E9\u05D9 \u05E9\u05DC\u05DB\u05DD. \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4 \u05E0\u05E9\u05DE\u05E8\u05D9\u05DD \u05D1\u05E0\u05E4\u05E8\u05D3."}</div>
 <p>${hosted ? "\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4 \u05D6\u05DE\u05D9\u05E0\u05D9\u05DD \u05E8\u05E7 \u05D1\u05D7\u05DC\u05D5\u05DF \u05D4\u05D6\u05D4 \u05D5\u05D0\u05D9\u05E0\u05DD \u05DE\u05E9\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D4\u05DE\u05E9\u05D5\u05EA\u05E3." : "\u05D4\u05DE\u05E2\u05D1\u05E8 \u05D1\u05D9\u05DF \u05D4\u05DE\u05E6\u05D1\u05D9\u05DD \u05E9\u05D5\u05DE\u05E8 \u05D1\u05E0\u05E4\u05E8\u05D3 \u05D0\u05EA \u05DB\u05DC \u05D4\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA, \u05D4\u05D9\u05E2\u05D3\u05D9\u05DD \u05D5\u05D4\u05EA\u05E7\u05E6\u05D9\u05D1\u05D9\u05DD \u05D1\u05DB\u05DC \u05DE\u05E6\u05D1."}</p>${btn("switch", demo ? "\u05DE\u05E2\u05D1\u05E8 \u05DC\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5" : "\u05E6\u05E4\u05D9\u05D9\u05D4 \u05D1\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D3\u05D5\u05D2\u05DE\u05D4", "primary pill")}${settingsBack()}`
    );
  }
  function backupData(obj) {
    const value = obj?.format === "tandem1" ? obj.data : Number.isSafeInteger(obj?.rev) && obj.demo && obj.real;
    return valid(value) ? value : null;
  }
  function settingRow(action, glyph, label2, value = "") {
    return btn(
      action,
      `<span class="setting-icon">${icon(glyph, 21)}</span>
    <span class="setting-label">${label2}</span>
    ${value ? '<span class="setting-value">' + value + "</span>" : ""}
    ${icon("chevron-left", 17)}`,
      "setting-row"
    );
  }
  function settingsBack() {
    return btn(
      "settings",
      icon("chevron-right", 17) + "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA",
      "link settings-back"
    );
  }
  function settings() {
    const demo = state.mode === "demo";
    const caption = hosted ? accountCaption() : temporary ? "\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D6\u05DE\u05E0\u05D9\u05EA \u05D1\u05DC\u05D1\u05D3" : remote ? "\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D1\u05DE\u05D7\u05E9\u05D1 \u05D4\u05D1\u05D9\u05EA\u05D9" : "\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4";
    modal(
      "\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D5\u05D2\u05D9\u05D1\u05D5\u05D9",
      `<div class="settings-content">
    ${btn(
        "profile",
        `<span class="settings-avatar">${portrait("together", "settingsDuo")}</span>
      <span class="setting-label"><strong>${demo ? "\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D3\u05D5\u05D2\u05DE\u05D4" : "\u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05E9\u05DC\u05E0\u05D5"}</strong><small>${caption}</small></span>
      <span class="setting-value">\u05D4\u05D7\u05DC\u05E4\u05D4</span>${icon("chevron-left", 17)}`,
        "setting-row settings-account"
      )}
    <section aria-label="\u05D4\u05E2\u05D3\u05E4\u05D5\u05EA \u05D5\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD" class="setting-group">
      ${settingRow("salaries", "banknote", "\u05DE\u05E9\u05DB\u05D5\u05E8\u05D5\u05EA \u05E7\u05D1\u05D5\u05E2\u05D5\u05EA", hidden ? "\u2022\u2022\u2022\u2022" : money(sum(Object.values(salaryAt(month)), (v) => v)))}
      ${hosted ? passkeyRow() : ""}
      <label class="setting-row">
        <span class="setting-icon">${icon("eye-off", 21)}</span>
        <span class="setting-label">\u05D4\u05E1\u05EA\u05E8\u05EA \u05E1\u05DB\u05D5\u05DE\u05D9\u05DD \u05D1\u05E1\u05E7\u05D9\u05E8\u05D4</span>
        ${nativeToggle("hide", hidden)}
      </label>
      ${settingRow("backup-settings", "database", "\u05D2\u05D9\u05D1\u05D5\u05D9 \u05D5\u05E9\u05D7\u05D6\u05D5\u05E8")}
    </section>
    <section aria-label="\u05E2\u05D6\u05E8\u05D4" class="setting-group">
      ${settingRow("help", "circle-help", "\u05D0\u05D9\u05DA \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD?")}
      ${installed() ? "" : settingRow("install", "share", "\u05D4\u05D5\u05E1\u05E4\u05D4 \u05DC\u05DE\u05E1\u05DA \u05D4\u05D1\u05D9\u05EA")}
    </section>
    ${hosted ? btn("logout", icon("log-out", 18) + "\u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05D4\u05D7\u05E9\u05D1\u05D5\u05DF", "settings-logout") : ""}
    </div>`
    );
  }
  function backupSettings() {
    const demo = state.mode === "demo";
    const source = demo ? "\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4" : "\u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05E9\u05DC\u05E0\u05D5";
    const note = demo && hosted ? "\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4 \u05D6\u05DE\u05D9\u05E0\u05D9\u05DD \u05E2\u05D3 \u05DC\u05E1\u05D2\u05D9\u05E8\u05EA \u05D4\u05D7\u05DC\u05D5\u05DF." : hosted ? "\u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05DE\u05E9\u05D5\u05EA\u05E3 \u05DC\u05E9\u05E0\u05D9 \u05D4\u05D7\u05E9\u05D1\u05D5\u05E0\u05D5\u05EA." : temporary ? "\u05D4\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D0\u05D9\u05E0\u05D4 \u05D6\u05DE\u05D9\u05E0\u05D4. \u05D9\u05D9\u05E6\u05D0\u05D5 \u05D2\u05D9\u05D1\u05D5\u05D9 \u05DC\u05E4\u05E0\u05D9 \u05E1\u05D2\u05D9\u05E8\u05EA \u05D4\u05D7\u05DC\u05D5\u05DF." : remote ? "\u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05D9\u05DD \u05D1\u05DE\u05D7\u05E9\u05D1 \u05D4\u05D1\u05D9\u05EA\u05D9 \u05D5\u05DE\u05E9\u05D5\u05EA\u05E4\u05D9\u05DD \u05DC\u05E9\u05E0\u05D9\u05E0\u05D5." : "\u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05D9\u05DD \u05E8\u05E7 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4.";
    modal(
      "\u05D2\u05D9\u05D1\u05D5\u05D9 \u05D5\u05E9\u05D7\u05D6\u05D5\u05E8",
      `<div class="settings-content">
    <div class="settings-context"><strong>${source}</strong><p>${note} \u05E7\u05D5\u05D1\u05E6\u05D9 \u05D4\u05DE\u05E7\u05D5\u05E8 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8\u05D9\u05DD. \u05D4\u05D2\u05D9\u05D1\u05D5\u05D9 \u05D5\u05D4\u05E9\u05D7\u05D6\u05D5\u05E8 \u05E9\u05DC Finance \u05D0\u05D9\u05E0\u05DD \u05DB\u05D5\u05DC\u05DC\u05D9\u05DD \u05E7\u05D5\u05E4\u05D5\u05E0\u05D9\u05DD.</p>${cloudNote()}</div>
    <section class="setting-group" aria-label="\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D2\u05D9\u05D1\u05D5\u05D9">
      ${btn("backup", `<span class="setting-icon">${icon("download", 21)}</span><span class="setting-label">\u05D9\u05D9\u05E6\u05D5\u05D0 \u05D2\u05D9\u05D1\u05D5\u05D9 <bdi>JSON</bdi><small>\u05E9\u05DE\u05D9\u05E8\u05EA \u05E2\u05D5\u05EA\u05E7 \u05E9\u05DC ${source} \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8</small></span>`, "setting-row")}
      ${btn("restore", `<span class="setting-icon">${icon("upload", 21)}</span><span class="setting-label">\u05E9\u05D7\u05D6\u05D5\u05E8 \u05DE\u05D2\u05D9\u05D1\u05D5\u05D9<small>\u05D1\u05D7\u05D9\u05E8\u05EA \u05E7\u05D5\u05D1\u05E5 \u05DC\u05D4\u05D7\u05DC\u05E4\u05EA \u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05D4\u05E7\u05D9\u05D9\u05DE\u05D9\u05DD</small></span>`, "setting-row")}
    </section>
    <input hidden id="restore" type="file" accept=".json,application/json">
    <p class="backup-warning">${icon("lock-keyhole", 17)}<span>\u05E7\u05D5\u05D1\u05E5 \u05D4\u05D2\u05D9\u05D1\u05D5\u05D9 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05E6\u05E4\u05DF. \u05E9\u05DE\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05D1\u05DE\u05E7\u05D5\u05DD \u05E4\u05E8\u05D8\u05D9.</span></p>
    ${settingsBack()}
  </div>`
    );
    $("#restore").onchange = async (e) => {
      try {
        let obj = JSON.parse(await e.target.files[0].text());
        const restored = backupData(obj);
        if (!restored) throw Error();
        if (state.mode === "demo" && obj.real) throw Error();
        confirmBox(
          "\u05E9\u05D7\u05D6\u05D5\u05E8 \u05D2\u05D9\u05D1\u05D5\u05D9",
          `\u05D9\u05D5\u05D7\u05DC\u05E4\u05D5 \u05DB\u05DC \u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05D1${state.mode === "demo" ? "\u05DE\u05E6\u05D1 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4" : "\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D4\u05D0\u05D9\u05E9\u05D9"} \u05D1\u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05D2\u05D9\u05D1\u05D5\u05D9 (${restored.rows.length} \u05EA\u05E0\u05D5\u05E2\u05D5\u05EA). \u05DE\u05D5\u05DE\u05DC\u05E5 \u05DC\u05D9\u05D9\u05E6\u05D0 \u05E7\u05D5\u05D3\u05DD \u05D2\u05D9\u05D1\u05D5\u05D9 \u05E0\u05D5\u05DB\u05D7\u05D9.`,
          () => {
            state[state.mode] = restored;
            if (state.mode === "real") state.started = true;
            go("home");
            persist("\u05D4\u05D2\u05D9\u05D1\u05D5\u05D9 \u05E9\u05D5\u05D7\u05D6\u05E8");
          },
          "\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D5\u05E9\u05D7\u05D6\u05D5\u05E8"
        );
      } catch {
        modal("\u05D2\u05D9\u05D1\u05D5\u05D9 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF", "<p>\u05D1\u05D7\u05E8\u05D5 \u05D2\u05D9\u05D1\u05D5\u05D9 JSON \u05E9\u05E0\u05D5\u05E6\u05E8 \u05D1\u05BEGalidan.</p>");
      }
    };
  }
  function download(name, s, type) {
    let url = URL.createObjectURL(new Blob([s], { type })), a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 6e3);
  }
  function csv() {
    let list = [
      ["\u05EA\u05D0\u05E8\u05D9\u05DA", "\u05D7\u05D5\u05D3\u05E9 \u05EA\u05E7\u05E6\u05D9\u05D1", "\u05E9\u05DD", "\u05E1\u05D5\u05D2", "\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4", "\u05E9\u05D9\u05D5\u05DA", "\u05D0\u05DE\u05E6\u05E2\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD", "\u05E1\u05DB\u05D5\u05DD \u05D1\u05E9\u05E7\u05DC\u05D9\u05DD"],
      ...filtered().map((r) => [
        r.recurring ? r.date.slice(0, 7) : r.date,
        budgetMonth(r),
        r.name,
        types[cat(r.cat).type],
        cat(r.cat).name,
        people[r.person],
        r.recurring ? "\u05DE\u05E9\u05DB\u05D5\u05E8\u05EA \u05E7\u05D1\u05D5\u05E2\u05D4" : methods[r.method],
        r.amount / 100
      ])
    ];
    download(
      "Galidan-" + month + ".csv",
      "\uFEFF" + list.map(
        (row) => row.map(
          (v) => '"' + (typeof v === "string" && /^\s*[-+=@]/.test(v) ? "'" : "") + String(v).replaceAll('"', '""') + '"'
        ).join(",")
      ).join("\r\n"),
      "text/csv"
    );
  }
  document.addEventListener("click", (e) => {
    let el = e.target.closest("[data-a]");
    if (!el) return;
    let [a, k] = el.dataset.a.split(":"), r = state && data()?.rows.find((r2) => r2.id === k);
    if (hosted && a === "logout") return leaveHousehold();
    if (hosted && (!state || locked && !["backup", "reload"].includes(a)))
      return;
    if (hasPlanDraft() && !dlg.open && !["saveplan", "resetplan"].includes(a)) {
      modal(
        "\u05D9\u05E9 \u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF",
        '<p>\u05DC\u05E9\u05DE\u05D5\u05E8 \u05D0\u05EA \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9 \u05E9\u05DE\u05DE\u05E9\u05D9\u05DB\u05D9\u05DD?</p><button class="primary pill" id="keep-plan">\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D5\u05D4\u05DE\u05E9\u05DA</button><button class="link" id="discard-plan">\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05D5\u05D4\u05DE\u05E9\u05DA</button>' + btn("close", "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E2\u05E8\u05D9\u05DB\u05D4", "link")
      );
      const resume = (save) => {
        closeModal();
        if (finishPlan(save)) el.click();
      };
      $("#keep-plan").onclick = () => resume(true);
      $("#discard-plan").onclick = () => resume(false);
      return;
    }
    if (a === "financeHome" || a === "walletHome") {
      refreshFromBrand();
      return;
    }
    if (walletAction(a, k)) return;
    if (tab === "remote" && tvAction(a, k)) return;
    if (coachAction(a, k)) return;
    switch (a) {
      case "tab":
        go(k);
        break;
      case "view":
        closeModal();
        reset();
        filter = { inc: "income", out: "out", sav: "save" }[k];
        tab = "rows";
        render();
        window.scrollTo(0, 0);
        break;
      case "seg": {
        reset();
        filter = "out";
        let segs = {};
        rows().forEach((r2) => {
          let c = cat(r2.cat);
          if (expense(c)) segs[c.segment] = (segs[c.segment] || 0) + r2.amount;
        });
        segFilter = k === "rest" ? Object.keys(segs).filter((s) => segs[s] > 0).sort((a2, b) => segs[b] - segs[a2]).slice(4).join(",") : k;
        tab = "rows";
        render();
        window.scrollTo(0, 0);
        break;
      }
      case "reset":
        reset();
        render();
        break;
      case "close":
        closeModal();
        break;
      case "clearhide":
        hidden = false;
        render();
        break;
      case "reload":
        location.reload();
        break;
      case "next":
      case "prev":
        setMonth(shift(month, a === "next" ? 1 : -1));
        break;
      case "month":
        picker();
        break;
      case "year":
        picker(+k);
        break;
      case "monthgo":
        setMonth(k);
        break;
      case "goto":
        month = k;
        go("home");
        break;
      case "hide":
        hidden = !hidden;
        if (el.getAttribute("role") === "switch") {
          el.setAttribute("aria-checked", String(hidden));
          el.checked = hidden;
          const salaryValue = dlg.querySelector(
            '[data-a="salaries"] .setting-value'
          );
          if (salaryValue)
            salaryValue.textContent = hidden ? "\u2022\u2022\u2022\u2022" : money(sum(Object.values(salaryAt(month)), (v) => v));
        }
        render();
        break;
      case "add":
        edit();
        break;
      case "edit":
        edit(r);
        break;
      case "delete":
        confirmBox(
          "\u05DE\u05D7\u05D9\u05E7\u05EA \u05EA\u05E0\u05D5\u05E2\u05D4",
          "\u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05EA " + esc(r.name) + " \u05DE\u05D4\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA?",
          () => {
            data().rows = data().rows.filter((x) => x.id !== k);
            done("\u05D4\u05EA\u05E0\u05D5\u05E2\u05D4 \u05E0\u05DE\u05D7\u05E7\u05D4");
          },
          "\u05DE\u05D7\u05D9\u05E7\u05D4"
        );
        break;
      case "newcat":
        category(null, k);
        break;
      case "cat":
        category(cat(k), cat(k).type);
        break;
      case "delcat":
        confirmBox(
          "\u05DE\u05D7\u05D9\u05E7\u05EA \u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4",
          "\u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05EA \u05D4\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4 \u05D5\u05D0\u05EA \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05E9\u05DC\u05D4 \u05D1\u05DB\u05DC \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD?",
          () => {
            data().cats = data().cats.filter((c) => c.key !== k);
            Object.values(data().plans).forEach((p) => delete p[k]);
            Object.keys(data().rules).forEach((s) => {
              if (data().rules[s] === k) delete data().rules[s];
            });
            done("\u05D4\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D4 \u05E0\u05DE\u05D7\u05E7\u05D4");
          },
          "\u05DE\u05D7\u05D9\u05E7\u05D4"
        );
        break;
      case "newrow":
        edit(null, k);
        break;
      case "actual":
        actualEditor(k);
        break;
      case "template":
        confirmBox(
          "\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D1\u05EA\u05E7\u05E6\u05D9\u05D1 \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4",
          "\u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05DC\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E0\u05D1\u05D7\u05E8 \u05D9\u05D5\u05D7\u05DC\u05E3 \u05D1\u05E1\u05DB\u05D5\u05DE\u05D9 \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF \u05DC\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D5\u05EA \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9\u05D5\u05EA. \u05DC\u05D0 \u05D9\u05D5\u05E2\u05EA\u05E7\u05D5 \u05D9\u05EA\u05E8\u05D5\u05EA \u05E4\u05EA\u05D9\u05D7\u05D4 \u05D0\u05D5 \u05EA\u05E0\u05D5\u05E2\u05D5\u05EA, \u05D5\u05D4\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D5\u05EA \u05E9\u05D4\u05D5\u05E1\u05E4\u05EA\u05DD \u05D9\u05D9\u05E9\u05DE\u05E8\u05D5.",
          () => {
            data().plans[month] = {
              ...plan(),
              ...Object.fromEntries(base.map((b) => [b[0], b[4] * 100]))
            };
            done("\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4 \u05D4\u05D5\u05E2\u05EA\u05E7");
          },
          "\u05D4\u05D7\u05DC\u05EA \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF"
        );
        break;
      case "copy":
        confirmBox(
          "\u05D4\u05E2\u05EA\u05E7\u05EA \u05EA\u05E7\u05E6\u05D9\u05D1",
          "\u05DC\u05D4\u05D7\u05DC\u05D9\u05E3 \u05D0\u05EA \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05D4\u05D7\u05D5\u05D3\u05E9\u05D9 \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF \u05E9\u05DC \u05D4\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E7\u05D5\u05D3\u05DD? \u05D4\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05D9\u05D9\u05E9\u05D0\u05E8\u05D5 \u05DC\u05DC\u05D0 \u05E9\u05D9\u05E0\u05D5\u05D9.",
          () => {
            data().plans[month] = { ...plan(shift(month, -1)) };
            done("\u05D4\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D4\u05D5\u05E2\u05EA\u05E7");
          }
        );
        break;
      case "settings":
        settings();
        break;
      case "manage-keys":
        if (hosted) showKeys();
        break;
      case "backup-settings":
        backupSettings();
        break;
      case "profile":
        profile();
        break;
      case "switch":
        if (state.mode === "demo" && !state.started && !state.real.rows.length) {
          closeModal();
          state.mode = "real";
          month = now;
          welcome();
          break;
        }
        state.mode = state.mode === "demo" ? "real" : "demo";
        month = defaultMonth();
        go("home");
        if (!hosted) persist("\u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05D4\u05D5\u05D7\u05DC\u05E4\u05D5");
        break;
      case "csv":
        csv();
        break;
      case "backup":
        download(
          "Galidan-" + state.mode + "-" + today() + ".json",
          JSON.stringify({ format: "tandem1", data: data() }),
          "application/json"
        );
        break;
      case "restore":
        $("#restore").click();
        break;
      case "import":
        if (state.mode === "demo") {
          confirmBox(
            "\u05DE\u05E2\u05D1\u05E8 \u05DC\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5",
            "\u05DB\u05D3\u05D9 \u05DC\u05E9\u05DE\u05D5\u05E8 \u05E2\u05DC \u05D4\u05E4\u05E8\u05D3\u05D4 \u05D1\u05D9\u05DF \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4 \u05DC\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD, \u05E0\u05E2\u05D1\u05D5\u05E8 \u05DC\u05EA\u05E7\u05E6\u05D9\u05D1 \u05D4\u05D0\u05D9\u05E9\u05D9 \u05DC\u05E4\u05E0\u05D9 \u05D1\u05D7\u05D9\u05E8\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5.",
            () => {
              enter("real");
              importer();
            },
            "\u05DE\u05E2\u05D1\u05E8 \u05D5\u05D9\u05D9\u05D1\u05D5\u05D0"
          );
          break;
        }
        importer();
        break;
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "query") {
      query = e.target.value;
      $("#results").innerHTML = results();
    }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.plan) return normalizePlanField(t);
    switch (t.id) {
      case "scope":
        throughDay = 31;
        scope = t.value;
        break;
      case "person":
        person = t.value;
        break;
      case "filter":
        filter = t.value;
        segFilter = "";
        break;
      case "catFilter":
        catFilter = t.value;
        break;
      case "period":
        period = +t.value;
        break;
      default:
        return;
    }
    render();
  });
  var hasPlanDraft = () => !!$("#planbar:not([hidden])");
  var planFields = () => [
    ...document.querySelectorAll(".btable [data-plan]:not(:disabled)")
  ];
  function planValue(t) {
    const raw = t.value.trim() || "0";
    const value = cents(raw);
    return /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(raw) && Number.isSafeInteger(value) && value <= 99999999900 ? value : null;
  }
  function normalizePlanField(t) {
    if (!t.isConnected || t.disabled) return;
    const n = planValue(t);
    if (n !== null) t.value = amountText(n) || "0";
    updatePlanDraft();
  }
  function placePlanBar() {
    const bar = $("#planbar"), viewport = window.visualViewport;
    if (!bar || bar.hidden || !viewport) return;
    const inset = Math.max(
      0,
      window.innerHeight - viewport.height - viewport.offsetTop
    );
    bar.style.setProperty("--keyboard", Math.round(inset) + "px");
  }
  window.visualViewport?.addEventListener("resize", placePlanBar);
  window.visualViewport?.addEventListener("scroll", placePlanBar);
  function updatePlanDraft() {
    const bar = $("#planbar");
    if (!bar || hidden) return;
    const draft = plan();
    let count = 0;
    for (const t2 of planFields()) {
      const n = planValue(t2), dirty = n !== +t2.dataset.orig;
      t2.closest(".planedit").classList.toggle("dirty", dirty);
      if (n === null) t2.setAttribute("aria-invalid", "true");
      else t2.removeAttribute("aria-invalid");
      if (dirty) count++;
      if (n !== null) draft[t2.dataset.plan] = n;
    }
    bar.hidden = !count;
    $("#plan-count").textContent = count === 1 ? "\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D0\u05D7\u05D3" : count + " \u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD";
    placePlanBar();
    function show(el, value, color = false) {
      if (+el.dataset.amount === value) return;
      cancelAnimationFrameSafe(el);
      el.dataset.amount = value;
      el.textContent = money(value);
      if (color) {
        el.classList.toggle("bad", value < 0);
        el.classList.toggle("green", value > 0);
      }
    }
    const t = totals(month, true, draft);
    document.querySelectorAll(".budget .summary .num").forEach((el, i) => show(el, [t.inc, t.out, t.sav, t.net][i]));
    for (const group of document.querySelectorAll(".btable")) {
      let planned = 0, delta = 0;
      for (const field2 of group.querySelectorAll("[data-plan]")) {
        const key = field2.dataset.plan, target = draft[key] || 0;
        const [actual2, difference] = field2.closest(".brow").querySelectorAll(".num");
        const d = (target - Number(actual2.dataset.amount)) * (expense(cat(key)) ? 1 : -1);
        planned += target;
        delta += d;
        show(difference, d, true);
      }
      const cells = group.querySelectorAll(".sum .num");
      show(group.querySelector(".planline .num"), planned);
      show(cells[0], planned);
      show(cells[2], delta);
    }
  }
  function finishPlan(save) {
    if (!hasPlanDraft() || hidden || locked) return false;
    const fields = planFields();
    if (save) {
      const invalid = fields.find((t) => planValue(t) === null);
      if (invalid) {
        invalid.closest("details").open = true;
        invalid.focus();
        toast("\u05D4\u05D6\u05D9\u05E0\u05D5 \u05E1\u05DB\u05D5\u05DD \u05EA\u05E7\u05D9\u05DF \u05D0\u05D5 \u05D4\u05E9\u05D0\u05D9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E9\u05D3\u05D4 \u05E8\u05D9\u05E7");
        return false;
      }
    }
    for (const t of fields) {
      const original = +t.dataset.orig, n = save ? planValue(t) : original;
      if (n !== original) setPlan(t.dataset.plan, n);
      t.dataset.orig = n;
      t.value = amountText(n) || "0";
    }
    document.activeElement?.closest("[data-plan]")?.blur();
    updatePlanDraft();
    if (save) persist("\u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05E0\u05E9\u05DE\u05E8");
    return true;
  }
  document.addEventListener("focusout", (e) => {
    if (e.target.dataset?.plan) normalizePlanField(e.target);
  });
  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("#planbar button") && document.activeElement?.matches("[data-plan]"))
      e.preventDefault();
  });
  function billingOptions() {
    const choices = Array.from(
      { length: 31 },
      (_, i) => opt(i + 1, i + 1 + " \u05D1\u05D7\u05D5\u05D3\u05E9", billingDay())
    ).join("");
    form(
      "\u05DE\u05D5\u05E2\u05D3 \u05D7\u05D9\u05D5\u05D1 MAX",
      field("\u05D9\u05D5\u05DD \u05EA\u05D7\u05D9\u05DC\u05EA \u05D4\u05DE\u05D7\u05D6\u05D5\u05E8", select("billingDay", choices)) + '<div class="tip" id="cycle-example" aria-live="polite"></div><small>\u05D4\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D9\u05D7\u05D5\u05DC \u05E8\u05E7 \u05E2\u05DC \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA MAX \u05D7\u05D3\u05E9\u05D5\u05EA \u05E9\u05EA\u05D9\u05D9\u05D1\u05D0\u05D5. \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA \u05E9\u05DB\u05D1\u05E8 \u05E0\u05E9\u05DE\u05E8\u05D5, \u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05D1\u05E0\u05E7 \u05D5\u05D4\u05D6\u05E0\u05D4 \u05D9\u05D3\u05E0\u05D9\u05EA \u05D9\u05D9\u05E9\u05D0\u05E8\u05D5 \u05D1\u05D7\u05D5\u05D3\u05E9 \u05E9\u05DC\u05D4\u05DF.</small><small>\u05D1\u05D7\u05D5\u05D3\u05E9 \u05E7\u05E6\u05E8 \u05D4\u05DE\u05D7\u05D6\u05D5\u05E8 \u05DE\u05EA\u05D7\u05D9\u05DC \u05D1\u05D9\u05D5\u05DD \u05D4\u05D0\u05D7\u05E8\u05D5\u05DF \u05D0\u05DD \u05D4\u05DE\u05D5\u05E2\u05D3 \u05E9\u05E0\u05D1\u05D7\u05E8 \u05D0\u05D9\u05E0\u05D5 \u05E7\u05D9\u05D9\u05DD.</small>',
      (f) => {
        const n = Number(f.billingDay);
        if (!validDay(n)) return;
        data().billingDay = n;
        done("\u05DE\u05D5\u05E2\u05D3 \u05D4\u05D7\u05D9\u05D5\u05D1 \u05E0\u05E9\u05DE\u05E8 \u05DC\u05D9\u05D9\u05D1\u05D5\u05D0 \u05D4\u05D1\u05D0");
      },
      "\u05E9\u05DE\u05D9\u05E8\u05D4",
      btn("planningHelp", "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05EA\u05E7\u05E6\u05D9\u05D1", "link")
    );
    const picker2 = $("#f-billingDay");
    picker2.onchange = () => {
      $("#cycle-example").innerHTML = "\u05E8\u05DB\u05D9\u05E9\u05D5\u05EA MAX \u05E9\u05DC " + label(month) + '<br><bdi dir="ltr">' + cycleRange(month, +picker2.value) + "</bdi>";
    };
    picker2.onchange();
  }
  function budgetOptions() {
    const on = isAuto(), row = (a, ic, title, desc) => {
      const content = `<span class="opticon">${icon(ic, 22)}</span><span class="opttext"><strong>${title}</strong><small>${desc}</small></span>`;
      return a === "autoplan" ? `<label class="optrow">${content}${nativeToggle(a, on)}</label>` : btn(a, content, "optrow");
    };
    modal(
      "\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05EA\u05E7\u05E6\u05D9\u05D1",
      '<div class="optlist">' + row(
        "autoplan",
        "sparkles",
        "\u05EA\u05DB\u05E0\u05D5\u05DF \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9",
        on ? "\u05D4\u05E1\u05DB\u05D5\u05DE\u05D9\u05DD \u05E9\u05DC " + label(month) + " \u05DE\u05DE\u05E9\u05D9\u05DB\u05D9\u05DD \u05DC\u05D1\u05D3 \u05DC\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D4\u05D1\u05D0\u05D9\u05DD, \u05E2\u05D3 \u05E9\u05EA\u05E9\u05E0\u05D5 \u05D7\u05D5\u05D3\u05E9 \u05DE\u05E1\u05D5\u05D9\u05DD." : "\u05DB\u05D1\u05D5\u05D9: " + label(month) + " \u05E2\u05D5\u05DE\u05D3 \u05D1\u05E4\u05E0\u05D9 \u05E2\u05E6\u05DE\u05D5 \u05D5\u05DC\u05D0 \u05DE\u05DE\u05E9\u05D9\u05DA \u05DC\u05D7\u05D5\u05D3\u05E9\u05D9\u05DD \u05D4\u05D1\u05D0\u05D9\u05DD."
      ) + row(
        "billingDay",
        "calendar-days",
        "\u05DE\u05D5\u05E2\u05D3 \u05D7\u05D9\u05D5\u05D1 MAX",
        billingDay() + " \u05D1\u05D7\u05D5\u05D3\u05E9 \xB7 \u05DC\u05D9\u05D9\u05D1\u05D5\u05D0 \u05D4\u05D1\u05D0"
      ) + row(
        "copy",
        "copy",
        "\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DE\u05D4\u05D7\u05D5\u05D3\u05E9 \u05D4\u05E7\u05D5\u05D3\u05DD",
        "\u05DE\u05D7\u05DC\u05D9\u05E3 \u05D0\u05EA \u05D4\u05EA\u05DB\u05E0\u05D5\u05DF \u05E9\u05DC \u05D4\u05D7\u05D5\u05D3\u05E9 \u05D1\u05EA\u05DB\u05E0\u05D5\u05DF \u05E9\u05DC " + label(shift(month, -1)) + "."
      ) + row(
        "template",
        "layers",
        "\u05EA\u05DB\u05E0\u05D5\u05DF \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4",
        "\u05DE\u05DE\u05DC\u05D0 \u05D0\u05EA \u05D4\u05E7\u05D8\u05D2\u05D5\u05E8\u05D9\u05D5\u05EA \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9\u05D5\u05EA \u05D1\u05E1\u05DB\u05D5\u05DE\u05D9 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4."
      ) + "</div><small>\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05E8\u05D5\u05DA \u05DB\u05DE\u05D4 \u05E1\u05DB\u05D5\u05DE\u05D9\u05DD \u05D9\u05D7\u05D3 \u05D5\u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05E9\u05DE\u05D9\u05E8\u05D4. \u05D0\u05D9\u05E4\u05D5\u05E1 \u05DE\u05D1\u05D8\u05DC \u05D0\u05EA \u05D4\u05E2\u05E8\u05D9\u05DB\u05D5\u05EA \u05E9\u05D8\u05E8\u05DD \u05E0\u05E9\u05DE\u05E8\u05D5.</small>"
    );
  }
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (!t.classList?.contains("amt") || t.type !== "text") return;
    const pos = t.selectionStart, digits = t.value.slice(0, pos).replace(/[^\d.]/g, "").length;
    t.value = fmtAmount(t.value);
    let i = 0, n = 0;
    for (; i < t.value.length && n < digits; i++) if (t.value[i] !== ",") n++;
    t.setSelectionRange(i, i);
    if (t.dataset.plan) updatePlanDraft();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.dataset.plan) e.target.blur();
    if (e.key === "Escape" && e.target.dataset?.plan) {
      e.target.value = amountText(+e.target.dataset.orig) || "0";
      updatePlanDraft();
    }
  });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) {
      let b = dlg.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
        closeModal();
    }
  });
  window.addEventListener("DOMContentLoaded", load);
  function light(e) {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const item = e.target.closest("nav,.glass,.primary");
    if (!item) return;
    const b = item.getBoundingClientRect();
    item.style.setProperty(
      "--lx",
      Math.round((e.clientX - b.left) * 100 / b.width) + "%"
    );
  }
  document.addEventListener("pointerdown", light, { passive: true });
  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "mouse") light(e);
    },
    { passive: true }
  );
  var drag = null;
  document.addEventListener("pointerdown", (e) => {
    const bar = e.target.closest("nav,.subnav");
    if (!bar || !e.isPrimary || e.button !== 0 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
      return;
    const active = bar.querySelector(".active,.current");
    const b = active.getBoundingClientRect();
    drag = {
      bar,
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      center: b.left + b.width / 2,
      buttons: [...bar.querySelectorAll("button")],
      target: active,
      sliding: false
    };
  });
  document.addEventListener("pointermove", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const { bar, buttons, x, y, center } = drag;
    if (!drag.sliding) {
      if (Math.abs(e.clientY - y) > 10) {
        drag = null;
        return;
      }
      if (Math.abs(e.clientX - x) < 9) return;
      bar.setPointerCapture(e.pointerId);
      bar.classList.remove("landed");
      bar.classList.add("sliding");
      drag.sliding = true;
    }
    const r = bar.getBoundingClientRect(), size = (r.width - 12) / buttons.length;
    const which = Math.min(
      buttons.length - 1,
      Math.max(0, Math.floor((r.right - 6 - e.clientX) / size))
    );
    drag.target = buttons[which];
    const pos = Math.max(
      r.left + 6 + size / 2,
      Math.min(r.right - 6 - size / 2, e.clientX)
    );
    bar.style.setProperty("--slide", pos - center + "px");
  });
  function releaseLens(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const { bar, sliding, target } = drag;
    drag = null;
    if (!sliding) return;
    bar.classList.remove("sliding");
    if (e.type === "pointerup" && !target.matches(".active,.current")) {
      target.click();
    }
    const next = document.querySelector(bar.matches("nav") ? "nav" : ".subnav");
    next?.classList.add("landed");
  }
  document.addEventListener("pointerup", releaseLens);
  document.addEventListener("pointercancel", releaseLens);
  var refreshFromBrand;
  {
    let resetPull = function() {
      gesture = null;
      surface.classList.remove("drag-refresh", "wait-refresh");
      surface.style.removeProperty("--reveal");
      indicator.className = "";
      indicator.setAttribute("aria-hidden", "true");
      indicator.style.removeProperty("--pull");
      indicator.style.removeProperty("--progress");
    }, cancelPull = function() {
      if (!run && gesture) resetPull();
    }, abandonPull = function() {
      run = null;
      resetPull();
    }, blocked = function() {
      return !state || tab === "spaces" || tab === "remote" || locked || pending || walletBusy || dlg.open || hasPlanDraft() || document.hidden || temporary || document.activeElement?.matches(
        "input:not([type=checkbox]),textarea,select,[contenteditable=true]"
      );
    };
    const indicator = document.createElement("div");
    indicator.id = "ptr";
    indicator.setAttribute("aria-hidden", "true");
    indicator.innerHTML = spin;
    document.body.append(indicator);
    const surface = $("#app");
    const threshold = 94;
    let gesture = null, run = null;
    refreshFromBrand = () => {
      if (!run && !blocked()) return runRefresh();
    };
    async function runRefresh() {
      const current = { tab };
      gesture = null;
      run = current;
      surface.classList.remove("drag-refresh");
      surface.classList.add("wait-refresh");
      indicator.className = "busy";
      indicator.setAttribute("role", "status");
      indicator.setAttribute("aria-label", "\u05DE\u05E8\u05E2\u05E0\u05E0\u05D9\u05DD\u2026");
      indicator.removeAttribute("aria-hidden");
      try {
        resetRefreshView();
        current.tab = tab;
        const [ok] = await Promise.all([
          refresh(true),
          new Promise((resolve) => setTimeout(resolve, 420))
        ]);
        if (ok === false && run === current && state && tab === current.tab && !dlg.open)
          toast("\u05D4\u05E8\u05E2\u05E0\u05D5\u05DF \u05DC\u05D0 \u05D4\u05E6\u05DC\u05D9\u05D7. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1.");
      } finally {
        if (run === current) abandonPull();
      }
    }
    addEventListener(
      "touchstart",
      (e) => {
        if (run && run.tab !== tab) abandonPull();
        if (run) return;
        if (gesture) cancelPull();
        if (blocked() || scrollY > 1 || e.touches.length !== 1 || (window.visualViewport?.scale ?? 1) > 1 || e.target.closest?.(
          "input,select,textarea,[contenteditable],dialog,nav,.subnav,audio,video"
        ))
          return;
        const t = e.touches[0];
        gesture = {
          x: t.clientX,
          y: t.clientY,
          id: t.identifier,
          tab,
          pulled: false,
          ready: false
        };
      },
      { passive: true }
    );
    addEventListener(
      "touchmove",
      (e) => {
        if (!gesture) return;
        const t = e.touches[0];
        if (e.touches.length !== 1 || t.identifier !== gesture.id || scrollY > 1 || gesture.tab !== tab || blocked())
          return cancelPull();
        const dx = Math.abs(t.clientX - gesture.x), dy = t.clientY - gesture.y;
        if (!gesture.pulled) {
          if (Math.max(dx, Math.abs(dy)) < 6) return;
          if (dy <= dx * 1.2) return cancelPull();
          gesture.pulled = true;
          indicator.classList.add("pulling");
          surface.classList.add("drag-refresh");
        }
        if (e.cancelable) e.preventDefault();
        const progress = Math.max(0, dy / threshold);
        const distance = Math.min(74, 52 * progress);
        surface.style.setProperty("--reveal", Math.max(0, distance - 8) + "px");
        indicator.style.setProperty("--pull", distance + "px");
        indicator.style.setProperty("--progress", Math.min(1, progress * 1.5));
        gesture.ready = progress >= 1;
        indicator.classList.toggle("ready", gesture.ready);
        if (gesture.ready && !gesture.ticked) {
          gesture.ticked = true;
          haptic(e, 12);
        }
      },
      { passive: false }
    );
    addEventListener(
      "touchend",
      async (e) => {
        if (!gesture) return;
        if (!gesture.pulled) {
          gesture = null;
          return;
        }
        if (!gesture.ready || e.touches.length || blocked() || scrollY > 1 || gesture.tab !== tab)
          return cancelPull();
        return runRefresh();
      },
      { passive: true }
    );
    addEventListener("touchcancel", cancelPull, { passive: true });
    addEventListener("blur", cancelPull);
    addEventListener(
      "scroll",
      () => {
        if (gesture && scrollY > 1) cancelPull();
      },
      { passive: true }
    );
    addEventListener("pagehide", abandonPull);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) abandonPull();
    });
  }
})();
