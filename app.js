(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __export = (target, all2) => {
    for (var name in all2)
      __defProp(target, name, { get: all2[name], enumerable: true });
  };

  // work/build/node_modules/@trystero-p2p/core/dist/primitives.mjs
  var encoder, decoder, libName, libId, domainTag, socketInitialFailureSymbol, pluginSlotSymbol, mkErr, unreachable, toJson, fromJson, encodeBytes, encodeBytesInto, utf8ByteLength, decodeBytes, b64UrlEncodeOpts, b64UrlDecodeOpts, nativeToBase64, nativeFromBase64, toBase64Url, fromBase64Url, base62Alphabet, base64UrlRe, bytesToBigInt, bytesMatch, hash32, createBoundedCache, createBoundedSet;
  var init_primitives = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/primitives.mjs"() {
      encoder = /* @__PURE__ */ new TextEncoder();
      decoder = /* @__PURE__ */ new TextDecoder();
      libName = "Trystero";
      libId = "trystero";
      domainTag = (name, version) => `${libId}:${name}:v${version}`;
      socketInitialFailureSymbol = /* @__PURE__ */ Symbol.for(`${libId}.socketInitialFailure`);
      pluginSlotSymbol = /* @__PURE__ */ Symbol.for(`${libId}.slot`);
      mkErr = (msg) => /* @__PURE__ */ new Error(`${libName}: ${msg}`);
      unreachable = (x) => {
        throw mkErr(x);
      };
      toJson = JSON.stringify;
      fromJson = (s) => {
        try {
          return JSON.parse(s);
        } catch {
          throw mkErr(`failed to parse JSON (${s.length} bytes)`);
        }
      };
      encodeBytes = (txt) => encoder.encode(txt);
      encodeBytesInto = (txt, dest) => encoder.encodeInto(txt, dest);
      utf8ByteLength = (txt) => {
        let bytes = 0;
        for (let i = 0; i < txt.length; i++) {
          const code = txt.charCodeAt(i);
          if (code < 128) bytes += 1;
          else if (code < 2048) bytes += 2;
          else if (code >= 55296 && code <= 56319 && i + 1 < txt.length && (txt.charCodeAt(i + 1) & 64512) === 56320) {
            bytes += 4;
            i++;
          } else bytes += 3;
        }
        return bytes;
      };
      decodeBytes = (buf) => decoder.decode(buf);
      b64UrlEncodeOpts = {
        alphabet: "base64url",
        omitPadding: true
      };
      b64UrlDecodeOpts = { alphabet: "base64url" };
      nativeToBase64 = Uint8Array.prototype.toBase64;
      nativeFromBase64 = Uint8Array.fromBase64;
      toBase64Url = typeof nativeToBase64 === "function" ? (bytes) => nativeToBase64.call(bytes, b64UrlEncodeOpts) : (bytes) => {
        let bin = "";
        for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
        return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
      };
      fromBase64Url = typeof nativeFromBase64 === "function" ? (b64url) => nativeFromBase64(b64url, b64UrlDecodeOpts) : (b64url) => {
        const padded = b64url.replace(/-/g, "+").replace(/_/g, "/");
        const bin = atob(padded + "=".repeat((4 - padded.length % 4) % 4));
        const out = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
        return out;
      };
      base62Alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      base64UrlRe = /^[A-Za-z0-9_-]+$/;
      bytesToBigInt = (bytes) => {
        let res = 0n;
        for (const b of bytes) res = res << 8n | BigInt(b);
        return res;
      };
      bytesMatch = (a, b) => {
        if (a.byteLength !== b.byteLength) return false;
        for (let i = 0; i < a.byteLength; i++) if (a[i] !== b[i]) return false;
        return true;
      };
      hash32 = (str) => {
        const bytes = encodeBytes(str);
        let h = 2166136261;
        for (let i = 0; i < bytes.byteLength; i++) h = Math.imul(h ^ bytes[i], 16777619);
        h ^= h >>> 16;
        h = Math.imul(h, 2246822507);
        h ^= h >>> 13;
        h = Math.imul(h, 3266489909);
        return (h ^ h >>> 16) >>> 0;
      };
      createBoundedCache = (maxSize = 4096) => {
        const map = /* @__PURE__ */ new Map();
        return {
          get size() {
            return map.size;
          },
          get: (key) => {
            if (!map.has(key)) return;
            const value = map.get(key);
            map.delete(key);
            map.set(key, value);
            return value;
          },
          has: (key) => map.has(key),
          set: (key, value) => {
            if (map.has(key)) map.delete(key);
            else if (map.size >= maxSize) {
              const oldest = map.keys().next().value;
              if (oldest !== void 0) map.delete(oldest);
            }
            map.set(key, value);
          },
          delete: (key) => map.delete(key),
          clear: () => map.clear(),
          keys: () => [...map.keys()],
          entries: () => [...map.entries()]
        };
      };
      createBoundedSet = (maxSize = 4096) => {
        const set = /* @__PURE__ */ new Set();
        return {
          has: (value) => set.has(value),
          add: (value) => {
            if (set.has(value)) return false;
            if (set.size >= maxSize) {
              const oldest = set.keys().next().value;
              if (oldest !== void 0) set.delete(oldest);
            }
            set.add(value);
            return true;
          },
          clear: () => set.clear()
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/emitter.mjs
  var noOp, logHandlerErr, createEventEmitter, initSingleHandler;
  var init_emitter = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/emitter.mjs"() {
      init_primitives();
      noOp = () => {
      };
      logHandlerErr = (kind, err) => console.error(`${libName} ${kind} error:`, err);
      createEventEmitter = (kind, onActiveChange) => {
        const subs = /* @__PURE__ */ new Set();
        let clearEpoch = 0;
        const invoke = (handler, args) => {
          try {
            const res = handler(...args);
            if (res && typeof res.then === "function") Promise.resolve(res).catch((err) => logHandlerErr(kind, err));
          } catch (err) {
            logHandlerErr(kind, err);
          }
        };
        return [
          (handler, options, getReplayItems) => {
            if (typeof handler !== "function") throw mkErr(`${kind.endsWith("handler") ? kind : `${kind} handler`} must be a function`);
            const signal = options?.signal;
            if (signal?.aborted) return noOp;
            const once = Boolean(options?.once);
            const abortCleanup = signal ? new AbortController() : null;
            let state;
            const unsub = () => {
              switch (state.phase) {
                case "closed":
                  return;
                case "replaying": {
                  const cleanup = state.abortCleanup;
                  state = { phase: "closed" };
                  cleanup?.abort();
                  return;
                }
                case "live": {
                  const { entry: liveEntry, abortCleanup: cleanup } = state;
                  state = { phase: "closed" };
                  cleanup?.abort();
                  if (subs.delete(liveEntry) && subs.size === 0) onActiveChange?.(false);
                  return;
                }
                default:
                  unreachable(state);
              }
            };
            const entry = [(...args) => {
              if (state.phase !== "live") return;
              if (once) unsub();
              invoke(handler, args);
            }, unsub];
            const activateAfterReplay = () => {
              switch (state.phase) {
                case "replaying": {
                  if (state.epoch !== clearEpoch) {
                    unsub();
                    return;
                  }
                  const wasEmpty = subs.size === 0;
                  state = {
                    phase: "live",
                    entry,
                    abortCleanup: state.abortCleanup
                  };
                  subs.add(entry);
                  if (wasEmpty) onActiveChange?.(true);
                  return;
                }
                case "live":
                case "closed":
                  return;
                default:
                  unreachable(state);
              }
            };
            state = {
              phase: "replaying",
              epoch: clearEpoch,
              abortCleanup
            };
            if (abortCleanup && signal) signal.addEventListener("abort", unsub, {
              once: true,
              signal: abortCleanup.signal
            });
            if (options?.replay && getReplayItems) {
              const currentPhase = () => state;
              for (const item of getReplayItems()) {
                const cur = currentPhase();
                if (cur.phase !== "replaying" || cur.epoch !== clearEpoch) {
                  unsub();
                  break;
                }
                if (once) unsub();
                invoke(handler, item);
              }
            }
            activateAfterReplay();
            return unsub;
          },
          (...args) => {
            for (const sub of Array.from(subs)) sub[0](...args);
          },
          () => {
            clearEpoch++;
            for (const sub of Array.from(subs)) sub[1]();
          },
          () => subs.size > 0
        ];
      };
      initSingleHandler = (name, onChange2) => {
        let current = null;
        return [
          (handler, options) => {
            if (typeof handler !== "function") throw mkErr(`${name} handler must be a function`);
            const signal = options?.signal;
            if (signal?.aborted) return noOp;
            if (current) throw mkErr(`${name} handler already registered; unsubscribe first`);
            const once = Boolean(options?.once);
            const abortCleanup = signal ? new AbortController() : null;
            let active = true;
            const unsub = () => {
              if (!active) return;
              active = false;
              abortCleanup?.abort();
              if (current?.[1] === unsub) {
                current = null;
                onChange2?.(null);
              }
            };
            const call = ((...args) => {
              if (!active) return;
              if (once) unsub();
              return handler(...args);
            });
            current = [call, unsub];
            if (abortCleanup && signal) signal.addEventListener("abort", unsub, {
              once: true,
              signal: abortCleanup.signal
            });
            onChange2?.(call);
            return unsub;
          },
          () => current?.[0] ?? null,
          () => current?.[1]()
        ];
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/utils.mjs
  var lockMethods, authMetaKey, cmpStr, warn, warnNoPeer, warnEphemeralAdmin, logErr, logActionHandlerErr, peerDisconnectedMsg, peerDisconnectedErr, peerBannedMsg, peerBannedErr, mkBannedErr, peerLeftRoomErr, roomLeftErr, roomFullMsg, roomFullErr, operationAbortedMsg, insufficientAuthPrefix, invalidP256KeyErr, posSafeIntErr, requiresRolesErr, selfCertRoomRolesErr, actionRedefinedErr, invalidActionMsg, noActivePeerMsg, requiredErr, floor, alloc, base62UnbiasedLimit, genId, all, isBrowser, entries, fromEntries, keys, values, noOp2, candidateType, resetTimer, unrefTimer, toErrorMessage, toError, topicPath, shuffle, strToNum, protocolViolations, markProtocolViolation, isProtocolViolation, mkViolationErr, userIdRegex, selfCertifyingRoomRegex, splitSelfCertRoom, formatSelfCertifyingRoomId, toPayloadSource, hasIceUrl, isObj, isStr, isPosSafeInt, isValidSig, validateRoleCertificateShape, createWindowCounter;
  var init_utils = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/utils.mjs"() {
      init_primitives();
      lockMethods = (target, methodNames) => {
        for (const name of methodNames) {
          const fn = target[name];
          Object.defineProperty(target, name, {
            get: () => fn,
            set: () => {
              throw new TypeError(`${libName}: ${name} is a method; call ${name}(handler), which returns an unsubscribe function`);
            },
            enumerable: true,
            configurable: true
          });
        }
        return target;
      };
      authMetaKey = `__${libId}Auth`;
      cmpStr = (a, b) => a < b ? -1 : a > b ? 1 : 0;
      warn = (msg) => console.warn(`${libName}: ${msg}`);
      warnNoPeer = (id) => warn(`no peer with id ${id} found`);
      warnEphemeralAdmin = () => warn("roles({selfAsAdmin: true}) with an ephemeral identity orphans the room on close; use identity: 'local' or an imported UserIdentity");
      logErr = (kind, err) => console.error(`${libName} ${kind} error:`, err);
      logActionHandlerErr = (err) => logErr("action handler", err);
      peerDisconnectedMsg = "peer disconnected";
      peerDisconnectedErr = /* @__PURE__ */ mkErr(peerDisconnectedMsg);
      peerBannedMsg = "peer banned";
      peerBannedErr = /* @__PURE__ */ mkErr(peerBannedMsg);
      mkBannedErr = (reason, peerId) => ({
        code: "banned",
        message: reason ? `${peerBannedMsg}: ${reason}` : peerBannedMsg,
        ...reason !== void 0 ? { reason } : {},
        ...peerId ? { peerId } : {}
      });
      peerLeftRoomErr = /* @__PURE__ */ mkErr("peer left room");
      roomLeftErr = /* @__PURE__ */ mkErr("room left");
      roomFullMsg = "room full";
      roomFullErr = /* @__PURE__ */ mkErr(roomFullMsg);
      operationAbortedMsg = "operation aborted";
      insufficientAuthPrefix = "insufficient authority";
      invalidP256KeyErr = /* @__PURE__ */ mkErr("invalid ECDSA P-256 public key");
      posSafeIntErr = (name) => mkErr(`${name} must be a positive safe integer`);
      requiresRolesErr = (feature) => mkErr(`${feature} requires roles() in joinRoom config`);
      selfCertRoomRolesErr = /* @__PURE__ */ requiresRolesErr("self-certifying room ID");
      actionRedefinedErr = (type) => mkErr(`action type "${type}" cannot be redefined`);
      invalidActionMsg = (what) => `invalid action ${what}`;
      noActivePeerMsg = (id) => `no active peer with id ${id}`;
      requiredErr = (field) => mkErr(`${field} is required`);
      ({ floor } = Math);
      alloc = (n, f) => Array(n).fill(void 0).map(f);
      base62UnbiasedLimit = 248;
      genId = (n) => {
        if (n <= 0) return "";
        const buf = new Uint8Array(Math.ceil(n * 1.15) + 4);
        let out = "";
        while (out.length < n) {
          crypto.getRandomValues(buf);
          for (let i = 0; i < buf.byteLength && out.length < n; i++) {
            const b = buf[i];
            if (b < base62UnbiasedLimit) out += base62Alphabet[b % 62];
          }
        }
        return out;
      };
      all = /* @__PURE__ */ Promise.all.bind(Promise);
      isBrowser = typeof window !== "undefined";
      entries = Object.entries;
      fromEntries = Object.fromEntries;
      keys = Object.keys;
      values = Object.values;
      noOp2 = () => {
      };
      candidateType = "candidate";
      resetTimer = (timer2) => {
        if (timer2 !== null && timer2 !== void 0) clearTimeout(timer2);
        return null;
      };
      unrefTimer = (t) => {
        t?.unref?.();
      };
      toErrorMessage = (reason, fallback) => {
        if (reason instanceof Error && reason.message) return reason.message;
        if (typeof reason === "string" && reason) return reason;
        return toJson(reason ?? fallback);
      };
      toError = (reason, fallback) => reason instanceof Error ? reason : mkErr(toErrorMessage(reason, fallback));
      topicPath = (...parts) => toJson(parts);
      shuffle = (xs, seed) => {
        const a = [...xs];
        let state = (Math.trunc(seed) || 1) >>> 0;
        const rand2 = () => {
          state = state + 1831565813 >>> 0;
          let t = Math.imul(state ^ state >>> 15, 1 | state);
          t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
          return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
        let i = a.length;
        while (i) {
          const j = floor(rand2() * i--);
          const tmp = a[i];
          a[i] = a[j];
          a[j] = tmp;
        }
        return a;
      };
      strToNum = (str, limit = Number.MAX_SAFE_INTEGER) => hash32(str) % limit;
      protocolViolations = /* @__PURE__ */ new WeakSet();
      markProtocolViolation = (err) => {
        protocolViolations.add(err);
        return err;
      };
      isProtocolViolation = (err) => err instanceof Error && protocolViolations.has(err);
      mkViolationErr = (msg) => markProtocolViolation(mkErr(msg));
      userIdRegex = /* @__PURE__ */ new RegExp(`^[0-9A-Za-z]{${22}}$`);
      selfCertifyingRoomRegex = /* @__PURE__ */ new RegExp(`^(.+)~([0-9A-Za-z]{${22}})$`);
      splitSelfCertRoom = (roomId) => {
        const match = selfCertifyingRoomRegex.exec(roomId);
        return match?.[1] && match[2] ? [match[1], match[2]] : [roomId, null];
      };
      formatSelfCertifyingRoomId = (base, userId) => `${splitSelfCertRoom(base)[0]}~${userId}`;
      toPayloadSource = (data) => {
        if (typeof Blob !== "undefined" && data instanceof Blob) return [2, data];
        if (data instanceof ArrayBuffer || ArrayBuffer.isView(data)) return [2, data instanceof ArrayBuffer ? new Uint8Array(data) : new Uint8Array(data.buffer, data.byteOffset, data.byteLength)];
        const isText = typeof data === "string";
        return [isText ? 0 : 1, encodeBytes(isText ? data : toJson(data))];
      };
      hasIceUrl = (servers, pattern) => servers.some(({ urls }) => [urls].flat().some((url) => pattern.test(url)));
      isObj = (v) => Boolean(v && typeof v === "object" && !Array.isArray(v));
      isStr = (v) => typeof v === "string" && v.length > 0;
      isPosSafeInt = (n) => typeof n === "number" && Number.isSafeInteger(n) && n > 0;
      isValidSig = (s) => typeof s === "string" && s.length >= 64 && s.length <= 128;
      validateRoleCertificateShape = (c) => isObj(c) && c["v"] === 1 && isStr(c["certId"]) && isStr(c["issuerPubKey"]) && isStr(c["subUserId"]) && isStr(c["appId"]) && isStr(c["roomId"]) && Array.isArray(c["roles"]) && c["roles"].length > 0 && c["roles"].every(isStr) && isPosSafeInt(c["seq"]) && isPosSafeInt(c["iat"]) && isValidSig(c["sig"]);
      createWindowCounter = (maxEntries, limit, windowMs = 3e4) => {
        const map = createBoundedCache(maxEntries);
        return [
          (id) => {
            const now2 = Date.now();
            let cur = map.get(id);
            if (!cur || now2 - cur[1] > windowMs) {
              cur = [0, now2];
              map.set(id, cur);
            }
            return ++cur[0] >= limit;
          },
          (id) => {
            map.delete(id);
          },
          (id) => {
            const cur = map.get(id);
            return Boolean(cur && Date.now() - cur[1] <= windowMs && cur[0] >= limit);
          }
        ];
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/anti-entropy.mjs
  var defaultFanout, defaultPullTimeoutMs, defaultPeriodicIntervalMs, defaultMaxPages, timeoutCooldownMs, isValidSyncCursor, hashWithSeed, occupiesFanoutSlot, createAntiEntropySync;
  var init_anti_entropy = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/anti-entropy.mjs"() {
      init_primitives();
      init_utils();
      defaultFanout = 2;
      defaultPullTimeoutMs = 1500;
      defaultPeriodicIntervalMs = 15e3;
      defaultMaxPages = 32;
      timeoutCooldownMs = 1e4;
      isValidSyncCursor = (c) => c === void 0 || typeof c === "string" && c.length <= 512;
      hashWithSeed = (value, seed) => {
        let h = (2166136261 ^ seed) >>> 0;
        for (let i = 0; i < value.length; i++) {
          h ^= value.charCodeAt(i);
          h = Math.imul(h, 16777619) >>> 0;
        }
        return h;
      };
      occupiesFanoutSlot = (state) => state.phase === "in-flight" || state.phase === "completed";
      createAntiEntropySync = ({ fanout = defaultFanout, pullTimeoutMs = defaultPullTimeoutMs, periodicIntervalMs = defaultPeriodicIntervalMs, maxPages = defaultMaxPages, canSync = () => true, getDirectPeers, isPeerSendable, sendPull }) => {
        const seed = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0];
        const peerStates = /* @__PURE__ */ new Map();
        let schedulerPhase = "active";
        let periodicCursor = 0;
        const countCompleted = () => {
          let count = 0;
          for (const state of peerStates.values()) if (state.phase === "completed") count++;
          return count;
        };
        const countActiveOrCompleted = () => {
          let count = 0;
          for (const state of peerStates.values()) if (occupiesFanoutSlot(state)) count++;
          return count;
        };
        const hasInFlight = () => {
          for (const state of peerStates.values()) if (state.phase === "in-flight") return true;
          return false;
        };
        const clearPeerState = (peerId) => {
          const cur = peerStates.get(peerId);
          if (!cur) return;
          switch (cur.phase) {
            case "in-flight":
              resetTimer(cur.timer);
              peerStates.delete(peerId);
              return;
            case "completed":
            case "cooldown":
              peerStates.delete(peerId);
              return;
            default:
              unreachable(cur);
          }
        };
        const isCoolingDown = (peerId, now2) => {
          const cur = peerStates.get(peerId);
          if (cur?.phase !== "cooldown") return false;
          if (now2 >= cur.until) {
            peerStates.delete(peerId);
            return false;
          }
          return true;
        };
        const selectRankedPeers = (skipCooldown = true) => {
          const now2 = Date.now();
          return getDirectPeers().filter((id) => isPeerSendable(id) && (!skipCooldown || !isCoolingDown(id, now2))).map((id) => [id, hashWithSeed(id, seed)]).sort((a, b) => a[1] - b[1] || cmpStr(a[0], b[0])).map(([id]) => id);
        };
        const transitionFailedPull = (peerId, pullId) => {
          const cur = peerStates.get(peerId);
          if (schedulerPhase === "closed" || cur?.phase !== "in-flight" || cur.pullId !== pullId) return;
          resetTimer(cur.timer);
          if (isPeerSendable(peerId)) peerStates.set(peerId, {
            phase: "cooldown",
            until: Date.now() + timeoutCooldownMs
          });
          else peerStates.delete(peerId);
          if (countCompleted() < fanout) fillFanout();
        };
        const makePullTimer = (peerId, pullId) => {
          const timer2 = setTimeout(() => transitionFailedPull(peerId, pullId), pullTimeoutMs);
          unrefTimer(timer2);
          return timer2;
        };
        const startPull = (peerId, cursor, pages = 0, preserveStaleDigest = false) => {
          if (schedulerPhase === "closed" || !canSync() || pages >= maxPages || !isPeerSendable(peerId)) {
            clearPeerState(peerId);
            return false;
          }
          const prev = peerStates.get(peerId);
          if (prev?.phase === "in-flight") resetTimer(prev.timer);
          const pullId = /* @__PURE__ */ Symbol();
          const timer2 = makePullTimer(peerId, pullId);
          peerStates.set(peerId, {
            phase: "in-flight",
            pullId,
            timer: timer2,
            pages: pages + 1,
            staleDigest: preserveStaleDigest
          });
          Promise.resolve().then(() => sendPull(peerId, cursor)).catch(() => transitionFailedPull(peerId, pullId));
          return true;
        };
        const fillFanout = () => {
          if (schedulerPhase === "closed" || !canSync()) return;
          let activeOrCompleted = countActiveOrCompleted();
          for (const candidate of selectRankedPeers()) {
            if (activeOrCompleted >= fanout) break;
            if (!peerStates.has(candidate) && startPull(candidate)) activeOrCompleted++;
          }
        };
        const pullPeer = (peerId, force = false) => {
          if (schedulerPhase === "closed" || !canSync()) return;
          const cur = peerStates.get(peerId);
          if (!cur) {
            startPull(peerId);
            return;
          }
          switch (cur.phase) {
            case "in-flight":
              if (force && !cur.staleDigest) peerStates.set(peerId, {
                ...cur,
                staleDigest: true
              });
              return;
            case "completed":
              if (force) startPull(peerId);
              return;
            case "cooldown":
              startPull(peerId);
              return;
            default:
              unreachable(cur);
          }
        };
        const onSyncPage = (fromPeerId, nextCursor) => {
          const cur = peerStates.get(fromPeerId);
          if (schedulerPhase === "closed" || cur?.phase !== "in-flight") return;
          if (nextCursor && cur.pages < maxPages) {
            startPull(fromPeerId, nextCursor, cur.pages, cur.staleDigest);
            return;
          }
          resetTimer(cur.timer);
          if (cur.staleDigest) {
            peerStates.delete(fromPeerId);
            startPull(fromPeerId);
            return;
          }
          peerStates.set(fromPeerId, { phase: "completed" });
        };
        const onPeerJoined = (peerId, forcePull = false) => {
          if (schedulerPhase === "closed") return;
          const cur = peerStates.get(peerId);
          if (cur?.phase === "in-flight") {
            if (!cur.staleDigest) peerStates.set(peerId, {
              ...cur,
              staleDigest: true
            });
          } else peerStates.delete(peerId);
          if (forcePull) pullPeer(peerId, true);
          fillFanout();
        };
        const onPeerDisconnected = (peerId) => {
          clearPeerState(peerId);
          if (schedulerPhase !== "closed" && countCompleted() < fanout) fillFanout();
        };
        const scheduleRepull = () => {
          if (schedulerPhase !== "active" || getDirectPeers().length === 0) return;
          schedulerPhase = "repull-queued";
          queueMicrotask(() => {
            if (schedulerPhase !== "repull-queued") return;
            schedulerPhase = "active";
            if (!canSync()) return;
            for (const [pid, state] of peerStates) switch (state.phase) {
              case "completed":
                peerStates.delete(pid);
                break;
              case "in-flight":
                if (!state.staleDigest) peerStates.set(pid, {
                  ...state,
                  staleDigest: true
                });
                break;
              case "cooldown":
                break;
              default:
                unreachable(state);
            }
            fillFanout();
          });
        };
        const periodicTimer = periodicIntervalMs > 0 ? setInterval(() => {
          if (schedulerPhase === "closed" || !canSync() || hasInFlight()) return;
          let ranked = selectRankedPeers();
          if (ranked.length === 0) ranked = selectRankedPeers(false);
          if (ranked.length === 0) return;
          const pick = ranked[periodicCursor++ % ranked.length];
          startPull(pick);
        }, periodicIntervalMs) : void 0;
        unrefTimer(periodicTimer);
        const destroy = () => {
          schedulerPhase = "closed";
          if (periodicTimer !== void 0) clearInterval(periodicTimer);
          for (const state of peerStates.values()) if (state.phase === "in-flight") resetTimer(state.timer);
          peerStates.clear();
        };
        return {
          pullPeer,
          onSyncPage,
          onPeerJoined,
          onPeerDisconnected,
          scheduleRepull,
          isPullInFlight: (peerId) => peerStates.get(peerId)?.phase === "in-flight",
          destroy
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/crypto.mjs
  var ecdsaKeyAlgo, ecdhKeyAlgo, ecdsaSignAlgo, algo, gcmIvBytes, hmacAlgo, pbkdf2Iterations, emptyHkdfSalt, roomAesInfo, roomHmacInfo, topicHashCache, derivedRoomKeysCache, p256N, p256HalfN, p256NBytes, isValidP256PrivateScalar, normalizeLowSP256Signature, isLowSP256Signature, sha256, ecdsaSign, ecdsaVerify, hashTopic, derivePasswordRoomKeys, genKey, roomAuthPayload, signRoomAuth, verifyRoomAuth, derivePairwiseAesKey, gcmParams, encrypt, decrypt;
  var init_crypto = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/crypto.mjs"() {
      init_primitives();
      ecdsaKeyAlgo = {
        name: "ECDSA",
        namedCurve: "P-256"
      };
      ecdhKeyAlgo = {
        name: "ECDH",
        namedCurve: "P-256"
      };
      ecdsaSignAlgo = {
        name: "ECDSA",
        hash: "SHA-256"
      };
      algo = "AES-GCM";
      gcmIvBytes = 12;
      hmacAlgo = "HMAC";
      pbkdf2Iterations = 6e5;
      emptyHkdfSalt = /* @__PURE__ */ new Uint8Array(32);
      roomAesInfo = /* @__PURE__ */ encodeBytes(domainTag("room-aes", 3));
      roomHmacInfo = /* @__PURE__ */ encodeBytes(domainTag("room-hmac", 3));
      topicHashCache = /* @__PURE__ */ createBoundedCache(4096);
      derivedRoomKeysCache = /* @__PURE__ */ createBoundedCache(64);
      p256N = 115792089210356248762697446949407573529996955224135760342422259061068512044369n;
      p256HalfN = p256N >> 1n;
      p256NBytes = /* @__PURE__ */ new Uint8Array([
        255,
        255,
        255,
        255,
        0,
        0,
        0,
        0,
        255,
        255,
        255,
        255,
        255,
        255,
        255,
        255,
        188,
        230,
        250,
        173,
        167,
        23,
        158,
        132,
        243,
        185,
        202,
        194,
        252,
        99,
        37,
        81
      ]);
      isValidP256PrivateScalar = (bytes) => {
        if (bytes.byteLength !== 32) return false;
        let nonZero = 0;
        let borrow = 0;
        for (let i = 31; i >= 0; i--) {
          const b = bytes[i];
          nonZero |= b;
          borrow = b - p256NBytes[i] - borrow >> 8 & 1;
        }
        return nonZero !== 0 && borrow === 1;
      };
      normalizeLowSP256Signature = (sig) => {
        if (sig.byteLength !== 64) return sig;
        const s = bytesToBigInt(sig.subarray(32, 64));
        if (s <= p256HalfN) return sig;
        const out = sig.slice();
        let lowS = p256N - s;
        for (let i = 63; i >= 32; i--) {
          out[i] = Number(lowS & 255n);
          lowS >>= 8n;
        }
        return out;
      };
      isLowSP256Signature = (sig) => {
        if (sig.byteLength !== 64) return false;
        const r = bytesToBigInt(sig.subarray(0, 32));
        const s = bytesToBigInt(sig.subarray(32, 64));
        return r > 0n && r < p256N && s > 0n && s <= p256HalfN;
      };
      sha256 = async (input) => new Uint8Array(await crypto.subtle.digest("SHA-256", typeof input === "string" ? encodeBytes(input) : input));
      ecdsaSign = async (privateKey, data) => normalizeLowSP256Signature(new Uint8Array(await crypto.subtle.sign(ecdsaSignAlgo, privateKey, data)));
      ecdsaVerify = (publicKey, sig, data) => crypto.subtle.verify(ecdsaSignAlgo, publicKey, sig, data);
      hashTopic = async (str) => {
        const cached = topicHashCache.get(str);
        if (cached !== void 0) return cached;
        const digest = toBase64Url(await sha256(str));
        topicHashCache.set(str, digest);
        return digest;
      };
      derivePasswordRoomKeys = (secret, appId, roomId) => {
        const cacheKey = toJson([
          secret,
          appId,
          roomId
        ]);
        const existing = derivedRoomKeysCache.get(cacheKey);
        if (existing) return existing;
        const deriveP = (async () => {
          const [baseKey, salt] = await Promise.all([crypto.subtle.importKey("raw", encodeBytes(secret), "PBKDF2", false, ["deriveBits"]), sha256(toJson([
            domainTag("pbkdf2-master", 3),
            appId,
            roomId
          ]))]);
          const masterBits = new Uint8Array(await crypto.subtle.deriveBits({
            name: "PBKDF2",
            salt,
            iterations: pbkdf2Iterations,
            hash: "SHA-256"
          }, baseKey, 256));
          try {
            const hkdfKey = await crypto.subtle.importKey("raw", masterBits, "HKDF", false, ["deriveKey"]);
            const [aesKey, hmacKey] = await Promise.all([crypto.subtle.deriveKey({
              name: "HKDF",
              hash: "SHA-256",
              salt: emptyHkdfSalt,
              info: roomAesInfo
            }, hkdfKey, {
              name: algo,
              length: 256
            }, false, ["encrypt", "decrypt"]), crypto.subtle.deriveKey({
              name: "HKDF",
              hash: "SHA-256",
              salt: emptyHkdfSalt,
              info: roomHmacInfo
            }, hkdfKey, {
              name: hmacAlgo,
              hash: "SHA-256",
              length: 256
            }, false, ["sign", "verify"])]);
            return {
              aesKey,
              hmacKey
            };
          } finally {
            masterBits.fill(0);
          }
        })();
        deriveP.catch(() => {
          derivedRoomKeysCache.delete(cacheKey);
        });
        derivedRoomKeysCache.set(cacheKey, deriveP);
        return deriveP;
      };
      genKey = async (secret, appId, roomId) => {
        if (!secret) {
          const aesRaw = await sha256(toJson([
            domainTag("room-aes", 3),
            appId,
            roomId
          ]));
          return crypto.subtle.importKey("raw", aesRaw, { name: algo }, false, ["encrypt", "decrypt"]);
        }
        return (await derivePasswordRoomKeys(secret, appId, roomId)).aesKey;
      };
      roomAuthPayload = (appId, roomId, peerId, seq) => encodeBytes(toJson([
        domainTag("ov-auth", 3),
        appId,
        roomId,
        peerId,
        seq
      ]));
      signRoomAuth = async (secret, appId, roomId, peerId, seq) => {
        if (!secret) throw mkErr("room password is required");
        const { hmacKey } = await derivePasswordRoomKeys(secret, appId, roomId);
        const mac = await crypto.subtle.sign(hmacAlgo, hmacKey, roomAuthPayload(appId, roomId, peerId, seq));
        return toBase64Url(new Uint8Array(mac));
      };
      verifyRoomAuth = async (secret, appId, roomId, peerId, seq, token) => {
        if (!secret || typeof token !== "string" || !base64UrlRe.test(token)) return false;
        try {
          const sigBytes = fromBase64Url(token);
          if (sigBytes.byteLength !== 32 || toBase64Url(sigBytes) !== token) return false;
          const { hmacKey } = await derivePasswordRoomKeys(secret, appId, roomId);
          return await crypto.subtle.verify(hmacAlgo, hmacKey, sigBytes, roomAuthPayload(appId, roomId, peerId, seq));
        } catch {
          return false;
        }
      };
      derivePairwiseAesKey = async (privateKey, remoteUncompressedPub, appId, roomId, peerA, peerB) => {
        const remotePub = await crypto.subtle.importKey("raw", remoteUncompressedPub, ecdhKeyAlgo, false, []);
        const sharedBits = new Uint8Array(await crypto.subtle.deriveBits({
          name: "ECDH",
          public: remotePub
        }, privateKey, 256));
        try {
          const [hkdfKey, salt] = await Promise.all([crypto.subtle.importKey("raw", sharedBits, "HKDF", false, ["deriveKey"]), sha256(toJson([
            domainTag("e2e-salt", 2),
            appId,
            roomId
          ]))]);
          const [firstPeer, secondPeer] = peerA < peerB ? [peerA, peerB] : [peerB, peerA];
          const info = encodeBytes(toJson([
            domainTag("e2e-info", 2),
            appId,
            roomId,
            firstPeer,
            secondPeer
          ]));
          return await crypto.subtle.deriveKey({
            name: "HKDF",
            hash: "SHA-256",
            salt,
            info
          }, hkdfKey, {
            name: algo,
            length: 256
          }, false, ["encrypt", "decrypt"]);
        } finally {
          sharedBits.fill(0);
        }
      };
      gcmParams = (iv, aad) => aad === void 0 ? {
        name: algo,
        iv
      } : {
        name: algo,
        iv,
        additionalData: encodeBytes(aad)
      };
      encrypt = async (keyP, plaintext, aad) => {
        const iv = crypto.getRandomValues(new Uint8Array(gcmIvBytes));
        const ct = new Uint8Array(await crypto.subtle.encrypt(gcmParams(iv, aad), await keyP, encodeBytes(plaintext)));
        const packed = new Uint8Array(gcmIvBytes + ct.byteLength);
        packed.set(iv, 0);
        packed.set(ct, gcmIvBytes);
        return toBase64Url(packed);
      };
      decrypt = async (keyP, raw, aad) => {
        if (typeof raw !== "string" || !base64UrlRe.test(raw)) throw mkErr("invalid ciphertext");
        const packed = fromBase64Url(raw);
        if (packed.byteLength < 28 || toBase64Url(packed) !== raw) throw mkErr("invalid ciphertext");
        return decodeBytes(await crypto.subtle.decrypt(gcmParams(packed.subarray(0, gcmIvBytes), aad), await keyP, packed.subarray(gcmIvBytes)));
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/identity-idb.mjs
  var lockPrefix, idbDbName, idbStoreName, idbErr, idbProbeBytes, buildUserIdentityFromIdbRecord, openIdentityDb, idbGetRecord, idbWriteTx, idbPutRecord, checkThenAddIdbRecord, isValidStoredIdbRecord, withNavigatorLock, loadOrCreateIdbIdentity, deleteIdbIdentity;
  var init_identity_idb = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/identity-idb.mjs"() {
      init_crypto();
      init_primitives();
      lockPrefix = `${libId}:user_identity:v1:`;
      idbDbName = `${libId}_identity_v1`;
      idbStoreName = "identities";
      idbErr = (op) => mkErr(`IndexedDB ${op} failed`);
      idbProbeBytes = /* @__PURE__ */ encodeBytes(domainTag("idb-key-probe", 1));
      buildUserIdentityFromIdbRecord = (rec) => ({
        userId: rec.userId,
        signPubJwk: rec.signPubJwk,
        sign: (payload) => ecdsaSign(rec.privateKey, payload)
      });
      openIdentityDb = () => new Promise((resolve, reject) => {
        const req = indexedDB.open(idbDbName, 1);
        req.onupgradeneeded = () => {
          const db2 = req.result;
          if (!db2.objectStoreNames.contains(idbStoreName)) db2.createObjectStore(idbStoreName);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error ?? idbErr("open"));
      });
      idbGetRecord = (db2, appId) => new Promise((resolve, reject) => {
        const req = db2.transaction(idbStoreName, "readonly").objectStore(idbStoreName).get(appId);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error ?? idbErr("get"));
      });
      idbWriteTx = (db2, run, op) => new Promise((resolve, reject) => {
        const tx = db2.transaction(idbStoreName, "readwrite");
        let state;
        const stageResult = (value) => {
          switch (state.phase) {
            case "pending":
            case "staged":
              state = {
                phase: "staged",
                value
              };
              return;
            case "done":
              return;
            default:
              unreachable(state);
          }
        };
        const fail = (err) => {
          switch (state.phase) {
            case "pending":
            case "staged":
              state = { phase: "done" };
              reject(err instanceof Error ? err : tx.error ?? idbErr(op));
              return;
            case "done":
              return;
            default:
              unreachable(state);
          }
        };
        state = { phase: "pending" };
        tx.oncomplete = () => {
          switch (state.phase) {
            case "staged": {
              const { value } = state;
              state = { phase: "done" };
              resolve(value);
              return;
            }
            case "pending":
              state = { phase: "done" };
              reject(idbErr(op));
              return;
            case "done":
              return;
            default:
              unreachable(state);
          }
        };
        tx.onabort = () => fail(tx.error);
        tx.onerror = (event) => fail(event?.target?.error ?? tx.error);
        try {
          run(tx.objectStore(idbStoreName), stageResult);
        } catch (err) {
          fail(err);
        }
      });
      idbPutRecord = (db2, appId, candidate) => idbWriteTx(db2, (store, setResult) => {
        setResult(candidate);
        store.put(candidate, appId);
      }, "put");
      checkThenAddIdbRecord = (db2, idbKey, candidate) => idbWriteTx(db2, (store, setResult) => {
        const getReq = store.get(idbKey);
        getReq.onsuccess = () => {
          const found = getReq.result;
          if (found !== void 0) {
            setResult([found, true]);
            return;
          }
          setResult([candidate, false]);
          store.add(candidate, idbKey);
        };
      }, "add");
      isValidStoredIdbRecord = async (rec, verifyUserIdKey2, verifyWithP2562) => {
        if (!rec || typeof rec !== "object" || !rec.userId || !rec.signPubJwk || !rec.privateKey || !await verifyUserIdKey2(rec.userId, rec.signPubJwk)) return false;
        try {
          return await verifyWithP2562(await ecdsaSign(rec.privateKey, idbProbeBytes), idbProbeBytes, rec.signPubJwk);
        } catch {
          return false;
        }
      };
      withNavigatorLock = async (appId, fn) => {
        const lockName = `${lockPrefix}${appId}`;
        const run = async () => {
          const db2 = await openIdentityDb();
          try {
            return await fn(db2);
          } finally {
            db2.close();
          }
        };
        const locks = typeof navigator !== "undefined" ? navigator.locks : void 0;
        return typeof locks?.request === "function" ? locks.request(lockName, run) : run();
      };
      loadOrCreateIdbIdentity = (idbKey, generateRecord, verifyUserIdKey2, verifyWithP2562) => withNavigatorLock(idbKey, async (db2) => {
        const validateOrRepair = async (rec) => await isValidStoredIdbRecord(rec, verifyUserIdKey2, verifyWithP2562) ? rec : idbPutRecord(db2, idbKey, await generateRecord());
        const existing = await idbGetRecord(db2, idbKey);
        if (existing !== void 0) return buildUserIdentityFromIdbRecord(await validateOrRepair(existing));
        const candidate = await generateRecord();
        const [record, wasExisting] = await checkThenAddIdbRecord(db2, idbKey, candidate);
        return buildUserIdentityFromIdbRecord(wasExisting ? await validateOrRepair(record) : record);
      });
      deleteIdbIdentity = (appId) => withNavigatorLock(appId, (db2) => idbWriteTx(db2, (store, setResult) => {
        setResult(void 0);
        store.delete(appId);
      }, "delete"));
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/identity.mjs
  var base62Radix, userKeyPrefix, maxCachedSigPayloadBytes, maxSigCacheTotalBytes, maxSigCacheEntries, keyPairTestPayload, invalidKeyMaterialErr, userIdMismatchErr, invalidCustomIdentityErr, invalidCustomSignatureErr, encodeBase62, pubJwkToUncompressedBytes, makeP256Jwk, toCompactPub, jwkToCompactPub, compactPubToJwk, resolvedPubKeyCache, cleanJwkRecordCache, pendingPubKeyCache, getCachedPubKeyRecord, getVerifiedPubKeyRecord, isValidUserId, createByteBoundedPayloadCache, verifiedSigPayloads, inFlightSigVerifies, verifyWithP256, verifyWithP256Async, verifyIdKey, verifyPeerIdKey, verifyUserIdKey, generateP256KeyMaterial, defaultAppKey, maxEpochResolveRetries, normalizeAppId, appControllers, appEndpointCache, runtimeUserIdentityBySlot, getAppController, enqueueControllerOp, nextIdentityClientSeq, createIdentityClientId, slotForAppKey, createEndpointIdentity, getDefaultEndpointIdentity, extractableUserKeys, trustedUserIdentities, buildExtractableUserIdentity, createUserIdentity, generateNonExtractableIdbRecord, createNonExtractableUserIdentity, tryParsePrivateJwk, importUserIdentity, exportUserIdentity, isUserIdentityObjectStructural, withPersistence, coerceCustomUserIdentity, hasIndexedDB, isEphemeralIdentityConfig, validateIdentityConfig, getOrCreateEphemeralIdentity, epochSupersededErr, startAppLocalLoad, clearUserIdentity, resolveUserIdentity, userEndpointProofPayload, signUserEndpointProof, verifyUserEndpointProof;
  var init_identity = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/identity.mjs"() {
      init_crypto();
      init_identity_idb();
      init_primitives();
      init_utils();
      base62Radix = 62n;
      userKeyPrefix = `${libId}_uk_`;
      maxCachedSigPayloadBytes = 4096;
      maxSigCacheTotalBytes = 2097152;
      maxSigCacheEntries = 8192;
      keyPairTestPayload = /* @__PURE__ */ encodeBytes(domainTag("identity-self-test", 1));
      invalidKeyMaterialErr = /* @__PURE__ */ mkErr("invalid user identity key material; expected exported userKey or P-256 JWK");
      userIdMismatchErr = /* @__PURE__ */ mkErr("invalid custom user identity; userId does not match signPubJwk");
      invalidCustomIdentityErr = /* @__PURE__ */ mkErr('invalid custom user identity; use "local", "none", loader, or importUserIdentity()');
      invalidCustomSignatureErr = /* @__PURE__ */ mkErr("invalid custom user identity signature; sign() must return a valid 64-byte IEEE P1363 ECDSA P-256 SHA-256 signature");
      encodeBase62 = (bytes, length) => {
        const modulus = base62Radix ** BigInt(length);
        let val = bytesToBigInt(bytes) % modulus;
        let out = "";
        for (let i = 0; i < length; i++) {
          out = base62Alphabet[Number(val % base62Radix)] + out;
          val /= base62Radix;
        }
        return out;
      };
      pubJwkToUncompressedBytes = (pubKeyOrJwk) => {
        let x;
        let y;
        if (typeof pubKeyOrJwk === "string") {
          if (pubKeyOrJwk.length !== 87 || pubKeyOrJwk[43] !== ".") return null;
          x = pubKeyOrJwk.slice(0, 43);
          y = pubKeyOrJwk.slice(44);
        } else {
          if (!pubKeyOrJwk || typeof pubKeyOrJwk !== "object" || pubKeyOrJwk.d !== void 0 || pubKeyOrJwk.kty && pubKeyOrJwk.kty !== "EC" || pubKeyOrJwk.crv && pubKeyOrJwk.crv !== "P-256" || typeof pubKeyOrJwk.x !== "string" || typeof pubKeyOrJwk.y !== "string" || !pubKeyOrJwk.x || !pubKeyOrJwk.y) return null;
          x = pubKeyOrJwk.x;
          y = pubKeyOrJwk.y;
        }
        try {
          const xBytes = fromBase64Url(x);
          const yBytes = fromBase64Url(y);
          if (xBytes.byteLength !== 32 || yBytes.byteLength !== 32 || toBase64Url(xBytes) !== x || toBase64Url(yBytes) !== y) return null;
          const uncompressed = /* @__PURE__ */ new Uint8Array(65);
          uncompressed[0] = 4;
          uncompressed.set(xBytes, 1);
          uncompressed.set(yBytes, 33);
          return uncompressed;
        } catch {
          return null;
        }
      };
      makeP256Jwk = (x = "", y = "", crv = "P-256", kty = "EC") => ({
        crv,
        kty,
        x,
        y
      });
      toCompactPub = (pubKeyOrJwk) => {
        if (typeof pubKeyOrJwk === "object" && pubKeyOrJwk !== null) {
          const byRef = cleanJwkRecordCache.get(pubKeyOrJwk);
          if (byRef) return byRef.compactPub;
        }
        if (!pubJwkToUncompressedBytes(pubKeyOrJwk)) return null;
        return typeof pubKeyOrJwk === "string" ? pubKeyOrJwk : `${pubKeyOrJwk.x}.${pubKeyOrJwk.y}`;
      };
      jwkToCompactPub = (pubKeyOrJwk) => {
        const compact = toCompactPub(pubKeyOrJwk);
        if (!compact) throw invalidP256KeyErr;
        return compact;
      };
      compactPubToJwk = (pub) => typeof pub === "string" && pubJwkToUncompressedBytes(pub) ? makeP256Jwk(pub.slice(0, 43), pub.slice(44)) : null;
      resolvedPubKeyCache = /* @__PURE__ */ createBoundedCache();
      cleanJwkRecordCache = /* @__PURE__ */ new WeakMap();
      pendingPubKeyCache = /* @__PURE__ */ new Map();
      getCachedPubKeyRecord = (pubKeyOrJwk) => {
        if (typeof pubKeyOrJwk === "object" && pubKeyOrJwk !== null) {
          const byRef = cleanJwkRecordCache.get(pubKeyOrJwk);
          if (byRef) return byRef;
        }
        const compactPub = toCompactPub(pubKeyOrJwk);
        return compactPub ? resolvedPubKeyCache.get(compactPub) : void 0;
      };
      getVerifiedPubKeyRecord = (pubKeyOrJwk, preimportedVerifyKey) => {
        if (typeof pubKeyOrJwk === "object" && pubKeyOrJwk !== null) {
          const byRef = cleanJwkRecordCache.get(pubKeyOrJwk);
          if (byRef) return Promise.resolve(byRef);
        }
        const uncompressed = pubJwkToUncompressedBytes(pubKeyOrJwk);
        if (!uncompressed) return Promise.resolve(null);
        const x = typeof pubKeyOrJwk === "string" ? pubKeyOrJwk.slice(0, 43) : pubKeyOrJwk.x;
        const y = typeof pubKeyOrJwk === "string" ? pubKeyOrJwk.slice(44) : pubKeyOrJwk.y;
        const compactPub = `${x}.${y}`;
        const existing = resolvedPubKeyCache.get(compactPub);
        if (existing) return Promise.resolve(existing);
        const inflight = pendingPubKeyCache.get(compactPub);
        if (inflight) return inflight;
        const p = (async () => {
          try {
            const [verifyKey, peerDigest, userDigest] = await Promise.all([
              preimportedVerifyKey ? Promise.resolve(preimportedVerifyKey) : crypto.subtle.importKey("raw", uncompressed, ecdsaKeyAlgo, false, ["verify"]),
              sha256(`${domainTag("pid", 1)}:${compactPub}`),
              sha256(`${domainTag("uid", 1)}:${compactPub}`)
            ]);
            const cleanJwk = Object.freeze(makeP256Jwk(x, y));
            const record = {
              compactPub,
              cleanJwk,
              verifyKey,
              peerId: encodeBase62(peerDigest, 20),
              userId: encodeBase62(userDigest, 22)
            };
            cleanJwkRecordCache.set(cleanJwk, record);
            resolvedPubKeyCache.set(compactPub, record);
            return record;
          } catch {
            return null;
          } finally {
            pendingPubKeyCache.delete(compactPub);
          }
        })();
        pendingPubKeyCache.set(compactPub, p);
        return p;
      };
      isValidUserId = (id) => typeof id === "string" && userIdRegex.test(id);
      createByteBoundedPayloadCache = () => {
        const map = /* @__PURE__ */ new Map();
        let totalBytes = 0;
        return {
          get: (key) => {
            const val = map.get(key);
            if (val !== void 0) {
              map.delete(key);
              map.set(key, val);
            }
            return val;
          },
          set: (key, val) => {
            const prev = map.get(key);
            if (prev !== void 0) {
              totalBytes -= prev.byteLength;
              map.delete(key);
            }
            while (map.size >= maxSigCacheEntries || map.size > 0 && totalBytes + val.byteLength > maxSigCacheTotalBytes) {
              const oldestKey = map.keys().next().value;
              if (oldestKey === void 0) break;
              const oldestVal = map.get(oldestKey);
              if (oldestVal) totalBytes -= oldestVal.byteLength;
              map.delete(oldestKey);
            }
            map.set(key, val);
            totalBytes += val.byteLength;
          }
        };
      };
      verifiedSigPayloads = /* @__PURE__ */ createByteBoundedPayloadCache();
      inFlightSigVerifies = /* @__PURE__ */ new Map();
      verifyWithP256 = (sigBytes, payload, pubKeyOrJwk) => {
        if (!sigBytes || sigBytes.byteLength !== 64) return false;
        const cachedRec = getCachedPubKeyRecord(pubKeyOrJwk);
        if (cachedRec && payload.byteLength <= maxCachedSigPayloadBytes) {
          const cached = verifiedSigPayloads.get(`${cachedRec.compactPub}:${toBase64Url(sigBytes)}`);
          if (cached) return bytesMatch(cached, payload);
        }
        return verifyWithP256Async(sigBytes, payload, pubKeyOrJwk, cachedRec);
      };
      verifyWithP256Async = async (sigBytes, payload, pubKeyOrJwk, cachedRec) => {
        const rec = cachedRec ?? await getVerifiedPubKeyRecord(pubKeyOrJwk);
        if (!rec) return false;
        if (payload.byteLength > maxCachedSigPayloadBytes) {
          if (!isLowSP256Signature(sigBytes)) return false;
          try {
            return await ecdsaVerify(rec.verifyKey, sigBytes, payload);
          } catch {
            return false;
          }
        }
        const cacheKey = `${rec.compactPub}:${toBase64Url(sigBytes)}`;
        const cached = verifiedSigPayloads.get(cacheKey);
        if (cached) return bytesMatch(cached, payload);
        if (!isLowSP256Signature(sigBytes)) return false;
        const inFlight = inFlightSigVerifies.get(cacheKey);
        if (inFlight && bytesMatch(inFlight[0], payload)) return inFlight[1];
        const snapshot = payload.slice();
        const promise = ecdsaVerify(rec.verifyKey, sigBytes, snapshot).then((ok) => {
          if (ok) {
            verifiedSigPayloads.set(cacheKey, snapshot);
            if (inFlightSigVerifies.get(cacheKey)?.[1] === promise) inFlightSigVerifies.delete(cacheKey);
            return true;
          }
          if (inFlightSigVerifies.get(cacheKey)?.[1] === promise) inFlightSigVerifies.delete(cacheKey);
          return false;
        }, () => {
          if (inFlightSigVerifies.get(cacheKey)?.[1] === promise) inFlightSigVerifies.delete(cacheKey);
          return false;
        });
        inFlightSigVerifies.set(cacheKey, [snapshot, promise]);
        return promise;
      };
      verifyIdKey = (id, pubKeyOrJwk, field) => {
        const cached = getCachedPubKeyRecord(pubKeyOrJwk);
        return cached ? cached[field] === id : getVerifiedPubKeyRecord(pubKeyOrJwk).then((rec) => Boolean(rec && rec[field] === id));
      };
      verifyPeerIdKey = (peerId, pubKeyOrJwk) => Boolean(peerId && typeof peerId === "string") && verifyIdKey(peerId, pubKeyOrJwk, "peerId");
      verifyUserIdKey = (userId, pubKeyOrJwk) => isValidUserId(userId) && verifyIdKey(userId, pubKeyOrJwk, "userId");
      generateP256KeyMaterial = async (extractable) => {
        const keyPair = await crypto.subtle.generateKey(ecdsaKeyAlgo, extractable, ["sign", "verify"]);
        const rawJwk = await crypto.subtle.exportKey("jwk", extractable ? keyPair.privateKey : keyPair.publicKey);
        const rec = await getVerifiedPubKeyRecord(makeP256Jwk(rawJwk.x, rawJwk.y), keyPair.publicKey);
        if (!rec) throw invalidP256KeyErr;
        return [
          keyPair,
          rawJwk,
          rec
        ];
      };
      defaultAppKey = "__default__";
      maxEpochResolveRetries = 8;
      normalizeAppId = (appId) => appId || defaultAppKey;
      appControllers = /* @__PURE__ */ new Map();
      appEndpointCache = /* @__PURE__ */ createBoundedCache();
      runtimeUserIdentityBySlot = /* @__PURE__ */ createBoundedCache();
      getAppController = (appKey) => {
        let ctrl = appControllers.get(appKey);
        if (!ctrl) {
          ctrl = {
            epoch: 0,
            inFlightLoad: null,
            opTail: Promise.resolve()
          };
          appControllers.set(appKey, ctrl);
        }
        return ctrl;
      };
      enqueueControllerOp = (ctrl, fn) => {
        const next = ctrl.opTail.catch(noOp2).then(fn);
        ctrl.opTail = next.catch(noOp2);
        return next;
      };
      nextIdentityClientSeq = 0;
      createIdentityClientId = () => `c${++nextIdentityClientSeq}`;
      slotForAppKey = (appKey, clientId = "", epoch = getAppController(appKey).epoch) => `${clientId}\0${epoch}\0${appKey}`;
      createEndpointIdentity = () => generateP256KeyMaterial(false).then(([keyPair, , rec]) => ({
        peerId: rec.peerId,
        signPrivateKey: keyPair.privateKey,
        signPublicKey: keyPair.publicKey,
        signPubJwk: rec.cleanJwk,
        sign: (payload) => ecdsaSign(keyPair.privateKey, payload)
      }));
      getDefaultEndpointIdentity = (appId, clientId) => {
        const appKey = normalizeAppId(appId);
        const slot = slotForAppKey(appKey, clientId);
        const existing = appEndpointCache.get(slot);
        if (existing) return existing;
        const created = createEndpointIdentity();
        created.catch(() => {
          if (appEndpointCache.get(slot) === created) appEndpointCache.delete(slot);
        });
        appEndpointCache.set(slot, created);
        return created;
      };
      extractableUserKeys = /* @__PURE__ */ new WeakMap();
      trustedUserIdentities = /* @__PURE__ */ new WeakSet();
      buildExtractableUserIdentity = (privateKey, rec, secretScalarD) => {
        const { cleanJwk } = rec;
        const userKey = userKeyPrefix + toBase64Url(encodeBytes(toJson({
          d: secretScalarD,
          x: cleanJwk.x,
          y: cleanJwk.y
        })));
        const identity = {
          userId: rec.userId,
          signPubJwk: cleanJwk,
          sign: (payload) => ecdsaSign(privateKey, payload)
        };
        extractableUserKeys.set(identity, userKey);
        trustedUserIdentities.add(identity);
        return identity;
      };
      createUserIdentity = async () => {
        const [keyPair, rawJwk, rec] = await generateP256KeyMaterial(true);
        return buildExtractableUserIdentity(keyPair.privateKey, rec, rawJwk.d ?? "");
      };
      generateNonExtractableIdbRecord = async () => {
        const [keyPair, , rec] = await generateP256KeyMaterial(false);
        return {
          userId: rec.userId,
          signPubJwk: rec.cleanJwk,
          privateKey: keyPair.privateKey
        };
      };
      createNonExtractableUserIdentity = () => generateNonExtractableIdbRecord().then((rec) => {
        const id = buildUserIdentityFromIdbRecord(rec);
        trustedUserIdentities.add(id);
        return id;
      });
      tryParsePrivateJwk = (keyOrJwk) => {
        try {
          let jwkObj = null;
          if (typeof keyOrJwk === "string") {
            const trimmed = keyOrJwk.trim();
            if (!trimmed) return null;
            jwkObj = trimmed.startsWith(userKeyPrefix) ? fromJson(decodeBytes(fromBase64Url(trimmed.slice(userKeyPrefix.length)))) : trimmed.startsWith("{") ? fromJson(trimmed) : null;
          } else if (keyOrJwk && typeof keyOrJwk === "object") jwkObj = keyOrJwk;
          if (!jwkObj || typeof jwkObj.d !== "string" || !jwkObj.d || typeof jwkObj.x !== "string" || !jwkObj.x || typeof jwkObj.y !== "string" || !jwkObj.y || jwkObj.kty && jwkObj.kty !== "EC" || jwkObj.crv && jwkObj.crv !== "P-256") return null;
          const secretKey = fromBase64Url(jwkObj.d);
          const canonicalSecret = secretKey.byteLength === 32 && toBase64Url(secretKey) === jwkObj.d && isValidP256PrivateScalar(secretKey);
          secretKey.fill(0);
          return canonicalSecret && pubJwkToUncompressedBytes(makeP256Jwk(jwkObj.x, jwkObj.y)) ? [
            jwkObj.d,
            jwkObj.x,
            jwkObj.y
          ] : null;
        } catch {
          return null;
        }
      };
      importUserIdentity = async (keyOrJwk) => {
        const parsed = tryParsePrivateJwk(keyOrJwk);
        if (!parsed) throw invalidKeyMaterialErr;
        try {
          const [privateKey, rec] = await Promise.all([crypto.subtle.importKey("jwk", {
            crv: "P-256",
            d: parsed[0],
            ext: true,
            key_ops: ["sign"],
            kty: "EC",
            x: parsed[1],
            y: parsed[2]
          }, ecdsaKeyAlgo, true, ["sign"]), getVerifiedPubKeyRecord(makeP256Jwk(parsed[1], parsed[2]))]);
          if (!rec || !await ecdsaVerify(rec.verifyKey, await ecdsaSign(privateKey, keyPairTestPayload), keyPairTestPayload)) throw invalidKeyMaterialErr;
          return buildExtractableUserIdentity(privateKey, rec, parsed[0]);
        } catch {
          throw invalidKeyMaterialErr;
        }
      };
      exportUserIdentity = (identity) => {
        const userKey = identity ? extractableUserKeys.get(identity) : void 0;
        if (!userKey) throw mkErr("user identity private key is non-extractable");
        return userKey;
      };
      isUserIdentityObjectStructural = (val) => Boolean(val && typeof val === "object" && typeof val.userId === "string" && isValidUserId(val.userId) && val.signPubJwk && pubJwkToUncompressedBytes(val.signPubJwk) && typeof val.sign === "function");
      withPersistence = (val, persistence, cleanJwk = val.signPubJwk) => {
        const isKnownTrusted = trustedUserIdentities.has(val);
        const wrapped = {
          userId: val.userId,
          signPubJwk: cleanJwk,
          sign: isKnownTrusted ? val.sign : async (payload) => normalizeLowSP256Signature(new Uint8Array(await val.sign(payload))),
          persistence
        };
        const userKey = extractableUserKeys.get(val);
        if (userKey !== void 0) extractableUserKeys.set(wrapped, userKey);
        if (isKnownTrusted) trustedUserIdentities.add(wrapped);
        return wrapped;
      };
      coerceCustomUserIdentity = async (val) => {
        if (!isUserIdentityObjectStructural(val)) throw invalidCustomIdentityErr;
        const rec = await getVerifiedPubKeyRecord(val.signPubJwk);
        if (!rec || rec.userId !== val.userId) throw userIdMismatchErr;
        if (!trustedUserIdentities.has(val)) {
          let rawSig;
          try {
            rawSig = new Uint8Array(await val.sign(keyPairTestPayload.slice()));
          } catch (cause) {
            throw mkErr(`custom user identity sign() failed startup check: ${cause instanceof Error ? cause.message : String(cause)}`);
          }
          const normalizedSig = normalizeLowSP256Signature(rawSig);
          if (normalizedSig.byteLength !== 64 || !await ecdsaVerify(rec.verifyKey, normalizedSig, keyPairTestPayload)) throw invalidCustomSignatureErr;
        }
        return withPersistence(val, val.persistence ?? "custom", rec.cleanJwk);
      };
      hasIndexedDB = () => {
        try {
          return typeof globalThis !== "undefined" && "indexedDB" in globalThis && Boolean(globalThis.indexedDB);
        } catch {
          return false;
        }
      };
      isEphemeralIdentityConfig = (identity) => identity === "none" || (identity === void 0 || identity === "local") && !hasIndexedDB();
      validateIdentityConfig = (config) => {
        const raw = config?.identity;
        if (raw === void 0 || raw === "none" || raw === "local" || typeof raw === "function") return;
        if (isUserIdentityObjectStructural(raw)) {
          const cached = getCachedPubKeyRecord(raw.signPubJwk);
          if (cached && cached.userId !== raw.userId) throw userIdMismatchErr;
          return;
        }
        throw invalidCustomIdentityErr;
      };
      getOrCreateEphemeralIdentity = (appKey, clientId = "", epoch = getAppController(appKey).epoch) => {
        const slot = slotForAppKey(appKey, clientId, epoch);
        const existing = runtimeUserIdentityBySlot.get(slot);
        if (existing) return existing;
        const created = createNonExtractableUserIdentity().then((id) => withPersistence(id, "none"));
        created.catch(() => {
          if (runtimeUserIdentityBySlot.get(slot) === created) runtimeUserIdentityBySlot.delete(slot);
        });
        runtimeUserIdentityBySlot.set(slot, created);
        return created;
      };
      epochSupersededErr = /* @__PURE__ */ mkErr("identity epoch superseded by clearUserIdentity");
      startAppLocalLoad = (appKey, ctrl, targetEpoch) => {
        const promise = enqueueControllerOp(ctrl, async () => {
          if (ctrl.epoch !== targetEpoch) throw epochSupersededErr;
          const id = await loadOrCreateIdbIdentity(appKey, generateNonExtractableIdbRecord, verifyUserIdKey, verifyWithP256);
          trustedUserIdentities.add(id);
          return withPersistence(id, "local");
        }).finally(() => {
          if (ctrl.inFlightLoad?.promise === promise) ctrl.inFlightLoad = null;
        });
        ctrl.inFlightLoad = {
          epoch: targetEpoch,
          promise
        };
        return promise;
      };
      clearUserIdentity = async (appId) => {
        if (typeof appId !== "string" || !appId.trim()) throw requiredErr("clearUserIdentity: appId");
        const appKey = normalizeAppId(appId);
        const ctrl = getAppController(appKey);
        ctrl.epoch += 1;
        ctrl.inFlightLoad = null;
        return enqueueControllerOp(ctrl, async () => {
          if (hasIndexedDB()) await deleteIdbIdentity(appKey);
        });
      };
      resolveUserIdentity = async (appId, roomId, config, clientId) => {
        const raw = config?.identity;
        if (typeof raw === "function") return coerceCustomUserIdentity(await raw({
          appId,
          roomId
        }));
        if (raw !== void 0 && raw !== "none" && raw !== "local") return coerceCustomUserIdentity(raw);
        const appKey = normalizeAppId(appId);
        const ctrl = getAppController(appKey);
        if ((raw === "none" || raw === "local" ? raw : hasIndexedDB() ? "local" : "none") === "none") return getOrCreateEphemeralIdentity(appKey, clientId, ctrl.epoch);
        if (!hasIndexedDB()) {
          warn("IndexedDB unavailable; falling back to identity: 'none'");
          return getOrCreateEphemeralIdentity(appKey, clientId, ctrl.epoch);
        }
        for (let attempt = 0; attempt < maxEpochResolveRetries; attempt++) {
          const targetEpoch = ctrl.epoch;
          const loadPromise = ctrl.inFlightLoad?.epoch === targetEpoch ? ctrl.inFlightLoad.promise : startAppLocalLoad(appKey, ctrl, targetEpoch);
          try {
            const resolved = await loadPromise;
            if (ctrl.epoch === targetEpoch) return resolved;
          } catch {
            if (ctrl.epoch !== targetEpoch) continue;
            warn("IndexedDB unavailable; falling back to identity: 'none'");
            return getOrCreateEphemeralIdentity(appKey, clientId, targetEpoch);
          }
        }
        return getOrCreateEphemeralIdentity(appKey, clientId, ctrl.epoch);
      };
      userEndpointProofPayload = (params) => encodeBytes(toJson([
        domainTag("user-proof", 3),
        params.appId,
        params.roomId,
        params.peerId,
        jwkToCompactPub(params.peerPubJwk),
        params.seq ?? 0
      ]));
      signUserEndpointProof = async (userIdentity, params) => toBase64Url(normalizeLowSP256Signature(new Uint8Array(await userIdentity.sign(userEndpointProofPayload(params)))));
      verifyUserEndpointProof = (params) => {
        const userPub = params.userPubJwk;
        if (!params.proof || typeof params.proof !== "string" || !userPub) return false;
        const peerOk = verifyPeerIdKey(params.peerId, params.peerPubJwk);
        const userOk = verifyUserIdKey(params.userId, userPub);
        if (peerOk === false || userOk === false) return false;
        const verifySig2 = () => {
          try {
            return verifyWithP256(fromBase64Url(params.proof), userEndpointProofPayload(params), userPub);
          } catch {
            return false;
          }
        };
        return peerOk === true && userOk === true ? verifySig2() : Promise.all([peerOk, userOk]).then(([p, u]) => p && u ? verifySig2() : false);
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/signed-record.mjs
  var zeroHlc, defaultMaxClockSkewMs, stateMaxFutureSkewMs, maxObservedClockDragMs, maxJsonDepth, canonTag, isValidHlc, compareHlc, signWith, verifySig, canonicalizeAndMeasureJson, canonicalizeJson, createMonotonicClock, roleCertPayload, invalidRoles, signRoleCertInternal, createSlidingReplayWindow, createTokenBucketLimiter;
  var init_signed_record = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/signed-record.mjs"() {
      init_primitives();
      init_crypto();
      init_identity();
      init_utils();
      zeroHlc = [0, 0];
      defaultMaxClockSkewMs = 6e4;
      stateMaxFutureSkewMs = 1e4;
      maxObservedClockDragMs = 5e3;
      maxJsonDepth = 64;
      canonTag = (tag, items, version = 1) => toJson([domainTag(tag, version), ...items]);
      isValidHlc = (v) => Array.isArray(v) && v.length === 2 && isPosSafeInt(v[0]) && typeof v[1] === "number" && Number.isSafeInteger(v[1]) && v[1] >= 0;
      compareHlc = (a, b) => a[0] - b[0] || a[1] - b[1];
      signWith = async (signer, payload) => {
        const bytes = encodeBytes(payload);
        const signature = typeof signer === "function" ? normalizeLowSP256Signature(await signer(bytes)) : await ecdsaSign(signer, bytes);
        return toBase64Url(signature);
      };
      verifySig = (pub, payload, sig) => {
        try {
          const res = verifyWithP256(fromBase64Url(sig), encodeBytes(payload), pub);
          return typeof res === "boolean" ? res : res.catch(() => false);
        } catch {
          return false;
        }
      };
      canonicalizeAndMeasureJson = (value, maxBytes = Number.POSITIVE_INFINITY) => {
        const seen = /* @__PURE__ */ new Set();
        const walk = (item, depth) => {
          if (depth > maxJsonDepth) return null;
          if (item === null || typeof item === "boolean") return String(item);
          if (typeof item === "number") return Number.isFinite(item) ? toJson(item) : null;
          if (typeof item === "string") return toJson(item);
          if (typeof item !== "object") return null;
          const obj = item;
          if (seen.has(obj)) return null;
          const isArr = Array.isArray(obj);
          if (!isArr) {
            const proto = Object.getPrototypeOf(obj);
            if (proto !== Object.prototype && proto !== null) return null;
          }
          seen.add(obj);
          try {
            if (isArr) {
              const parts2 = [];
              for (let i = 0; i < obj.length; i++) {
                const serialized = walk(obj[i], depth + 1);
                if (serialized === null) return null;
                parts2.push(serialized);
              }
              return `[${parts2.join(",")}]`;
            }
            const record = obj;
            const sortedKeys = keys(record).sort();
            const parts = [];
            for (let i = 0; i < sortedKeys.length; i++) {
              const key = sortedKeys[i];
              const prop = record[key];
              if (prop === void 0) continue;
              const serialized = walk(prop, depth + 1);
              if (serialized === null) return null;
              parts.push(`${toJson(key)}:${serialized}`);
            }
            return `{${parts.join(",")}}`;
          } finally {
            seen.delete(obj);
          }
        };
        const json = walk(value, 0);
        if (json === null) return 0;
        const bytes = utf8ByteLength(json);
        return bytes > maxBytes ? 1 : [json, bytes];
      };
      canonicalizeJson = (value) => {
        const res = canonicalizeAndMeasureJson(value);
        if (!Array.isArray(res)) throw mkErr("value must be valid finite JSON");
        return res[0];
      };
      createMonotonicClock = (initial2 = 0) => {
        let lastWall = initial2;
        let lastCounter = 0;
        return {
          peek: () => lastWall,
          observe: (ts, maxForwardMs = maxObservedClockDragMs) => {
            const bounded = Math.min(ts, Date.now() + maxForwardMs);
            if (bounded > lastWall) {
              lastWall = bounded;
              lastCounter = 0;
            }
          },
          next: (minTs = 0) => {
            const now2 = Date.now();
            const target = Math.max(now2, lastWall + 1, minTs);
            const maxGlobal = now2 + maxObservedClockDragMs;
            if (target <= maxGlobal) lastWall = target;
            else if (maxGlobal > lastWall) lastWall = maxGlobal;
            lastCounter = 0;
            return target;
          },
          nextHlc: (ns, minHlc = zeroHlc, maxSkewMs = stateMaxFutureSkewMs) => {
            const now2 = Date.now();
            const targetWall = Math.max(now2, lastWall, minHlc[0]);
            if (targetWall > now2 + maxSkewMs) throw mkErr(`state clock skew exceeded for "${ns}"`);
            const counter = targetWall > lastWall && targetWall > minHlc[0] ? 0 : Math.max(targetWall === lastWall ? lastCounter : -1, targetWall === minHlc[0] ? minHlc[1] : -1) + 1;
            const maxGlobal = now2 + maxObservedClockDragMs;
            if (targetWall <= maxGlobal) {
              lastWall = targetWall;
              lastCounter = counter;
            } else if (maxGlobal > lastWall) {
              lastWall = maxGlobal;
              lastCounter = 0;
            }
            return [targetWall, counter];
          }
        };
      };
      roleCertPayload = (cert) => canonTag("role-cert", [
        cert.v,
        cert.certId,
        cert.issuerPubKey,
        cert.subUserId,
        cert.appId,
        cert.roomId,
        cert.roles.toSorted(),
        cert.seq,
        cert.iat
      ], 2);
      invalidRoles = () => ({
        valid: false,
        roles: []
      });
      signRoleCertInternal = async (signer, issuerPubJwk, subUserId, appId, roomId, roles3, iat, seq = 1) => {
        const unsigned = {
          v: 1,
          certId: crypto.randomUUID(),
          issuerPubKey: jwkToCompactPub(issuerPubJwk),
          subUserId,
          appId,
          roomId,
          roles: [...new Set(roles3)].sort(),
          seq,
          iat
        };
        return {
          ...unsigned,
          sig: await signWith(signer, roleCertPayload(unsigned))
        };
      };
      createSlidingReplayWindow = (maxKeys, isPinnedKey, windowBits = 256n) => {
        const windowMask = (1n << windowBits) - 1n;
        const map = /* @__PURE__ */ new Map();
        const evictIfFull = () => {
          if (map.size < maxKeys) return;
          if (isPinnedKey) {
            let oldestKey = null;
            let oldestTime = Infinity;
            for (const [k, v] of map) if (!isPinnedKey(k) && v[2] < oldestTime) {
              oldestTime = v[2];
              oldestKey = k;
            }
            if (oldestKey !== null) map.delete(oldestKey);
          } else {
            const oldest = map.keys().next().value;
            if (oldest !== void 0) map.delete(oldest);
          }
        };
        return {
          has: (key, seq) => {
            const state = map.get(key);
            if (!state || seq > state[0]) return false;
            if (seq === state[0]) return true;
            const offset = BigInt(state[0] - seq);
            return offset >= windowBits || (state[1] & 1n << offset) !== 0n;
          },
          record: (key, seq) => {
            const now2 = Date.now();
            const state = map.get(key);
            if (!state) {
              evictIfFull();
              map.set(key, [
                seq,
                1n,
                now2
              ]);
              return true;
            }
            if (seq > state[0]) {
              const shift = BigInt(seq - state[0]);
              state[1] = shift >= windowBits ? 1n : (state[1] << shift | 1n) & windowMask;
              state[0] = seq;
              state[2] = now2;
              return true;
            }
            if (seq === state[0]) return false;
            const offset = BigInt(state[0] - seq);
            if (offset >= windowBits) return false;
            const bit = 1n << offset;
            if ((state[1] & bit) !== 0n) return false;
            state[1] |= bit;
            state[2] = now2;
            return true;
          },
          seed: (key, seq) => {
            if (seq <= 0) return;
            const now2 = Date.now();
            const state = map.get(key);
            if (!state) {
              evictIfFull();
              map.set(key, [
                seq,
                windowMask,
                now2
              ]);
            } else if (seq > state[0]) {
              state[0] = seq;
              state[1] = windowMask;
              state[2] = now2;
            }
          },
          delete: (key) => {
            map.delete(key);
          },
          clear: () => {
            map.clear();
          }
        };
      };
      createTokenBucketLimiter = (ratePerSec, burst, maxKeys = 512) => {
        const buckets = createBoundedCache(maxKeys);
        return {
          consume: (key, cost = 1) => {
            const now2 = Date.now();
            const cur = buckets.get(key);
            if (!cur) {
              if (burst < cost) return false;
              buckets.set(key, [burst - cost, now2]);
              return true;
            }
            const elapsedSec = Math.max(0, now2 - cur[1]) / 1e3;
            if (elapsedSec > 0) {
              cur[0] = Math.min(burst, cur[0] + elapsedSec * ratePerSec);
              cur[1] = now2;
            }
            if (cur[0] < cost) return false;
            cur[0] -= cost;
            return true;
          },
          delete: (key) => {
            buckets.delete(key);
          },
          clear: () => {
            buckets.clear();
          }
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/authority.mjs
  var authSyncPageSize, maxStoredTargets, maxStoredModerations, frozenEmptyRoles, freezeRoles, rolesEqual, hasStrs, hasAnyRole, sig8, rootAdminProtectErr, normalizeRolesConfig, revocationCanonicalPayload, moderationCanonicalPayload, isRootAdminRecordBase, validateRoleRevocationShape, validatePeerModerationShape, compareCertOrder, compareRevocationOrder, compareModerationOrder, mkSyncMsg, isBootstrapInFlight, createRoomAuthority, roles2;
  var init_authority = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/authority.mjs"() {
      init_anti_entropy();
      init_emitter();
      init_identity();
      init_primitives();
      init_signed_record();
      init_utils();
      authSyncPageSize = 256;
      maxStoredTargets = 1024;
      maxStoredModerations = 4096;
      frozenEmptyRoles = Object.freeze([]);
      freezeRoles = (roles3) => roles3.length === 0 ? frozenEmptyRoles : Object.freeze([...roles3]);
      rolesEqual = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
      hasStrs = (obj, fieldNames) => fieldNames.every((name) => isStr(obj[name]));
      hasAnyRole = (held, required) => required.some((role) => held.includes(role));
      sig8 = (item) => item.sig.slice(0, 8);
      rootAdminProtectErr = (scope, verb) => mkErr(`${scope}: cannot ${verb} a root admin`);
      normalizeRolesConfig = (config) => {
        if (!isObj(config)) return {};
        for (const key of keys(config)) if (key !== "selfAsAdmin" && key !== "admins") throw mkErr(`Unknown roles config option "${key}"`);
        let admins;
        if (config.admins !== void 0) {
          if (!Array.isArray(config.admins)) throw mkErr("roles admins must be an array of userIds");
          admins = config.admins.map((raw) => {
            const entry = isStr(raw) ? raw.trim() : "";
            if (!isValidUserId(entry)) throw mkErr(`invalid admin userId "${String(raw)}"; expected a 22-character Base62 userId`);
            return entry;
          });
          if (!admins.length) admins = void 0;
        }
        return {
          ...config.selfAsAdmin ? { selfAsAdmin: true } : {},
          ...admins ? { admins } : {}
        };
      };
      revocationCanonicalPayload = (rev) => canonTag("role-revoke", [
        rev.v,
        rev.appId,
        rev.roomId,
        rev.issuerUserId,
        rev.targetUserId,
        rev.role ?? "*",
        rev.seq,
        rev.ts
      ]);
      moderationCanonicalPayload = (mod2) => canonTag("peer-mod", [
        mod2.v,
        mod2.op,
        mod2.appId,
        mod2.roomId,
        mod2.issuerUserId,
        mod2.targetUserId,
        mod2.reason ?? "",
        mod2.seq,
        mod2.ts
      ]);
      isRootAdminRecordBase = (rec) => rec["v"] === 1 && hasStrs(rec, [
        "appId",
        "roomId",
        "issuerUserId",
        "targetUserId"
      ]) && isPosSafeInt(rec["seq"]) && isPosSafeInt(rec["ts"]) && typeof rec["signerPubKey"] === "string" && Boolean(compactPubToJwk(rec["signerPubKey"])) && isValidSig(rec["sig"]);
      validateRoleRevocationShape = (rec) => isObj(rec) && isRootAdminRecordBase(rec) && (rec["role"] === void 0 || isStr(rec["role"]));
      validatePeerModerationShape = (rec) => isObj(rec) && isRootAdminRecordBase(rec) && (rec["op"] === "ban" || rec["op"] === "unban") && (rec["reason"] === void 0 || typeof rec["reason"] === "string");
      compareCertOrder = (a, b) => a.iat - b.iat || a.seq - b.seq || cmpStr(a.issuerPubKey, b.issuerPubKey) || cmpStr(a.sig, b.sig);
      compareRevocationOrder = (a, b) => a.ts - b.ts || a.seq - b.seq || cmpStr(a.issuerUserId, b.issuerUserId) || cmpStr(a.sig, b.sig);
      compareModerationOrder = (a, b) => a.ts - b.ts || a.seq - b.seq || cmpStr(a.issuerUserId, b.issuerUserId) || (a.op === b.op ? 0 : a.op === "ban" ? 1 : -1) || cmpStr(a.sig, b.sig);
      mkSyncMsg = (certs, revocations, moderations, nextCursor, forwarded) => certs.length || revocations.length || moderations.length || nextCursor ? {
        t: "sync",
        ...certs.length ? { certs } : {},
        ...revocations.length ? { revocations } : {},
        ...moderations.length ? { moderations } : {},
        ...nextCursor ? { n: nextCursor } : {},
        ...forwarded ? { f: 1 } : {}
      } : null;
      isBootstrapInFlight = (s) => s.phase === "loading" || s.phase === "resolving-room";
      createRoomAuthority = ({ selfId, appId, initialRoomId, effectiveRoomIdP, admin: rawAdmin, getLocalUserIdentity, isOverlayPeerBanned, getKnownPeerUserId, onRoomIdResolved, onLocalRoleCertificate, onRolesChanged, onPeerBanned, onPeerUnbanned, onSignatureFailure }) => {
        const admin = normalizeRolesConfig(rawAdmin);
        const clockSkewMs = defaultMaxClockSkewMs;
        const clock = createMonotonicClock();
        const certs = /* @__PURE__ */ new Map();
        const revocationsByTarget = /* @__PURE__ */ new Map();
        const moderations = /* @__PURE__ */ new Map();
        const verifiedCertCache = createBoundedCache(512);
        const knownPeerUsers = createBoundedCache(2048);
        const roleSnapshotCache = /* @__PURE__ */ new Map();
        const lastKnownRoles = /* @__PURE__ */ new Map();
        const [subRoleChange, emitRoleChange, clearRoleChange] = createEventEmitter("role change handler");
        const rememberPeerUser = (peerId, userId) => {
          if (peerId && userId && peerId !== userId) knownPeerUsers.set(peerId, userId);
        };
        const lookupPeerUid = (id) => {
          const live = getKnownPeerUserId?.(id);
          if (live) {
            rememberPeerUser(id, live);
            return live;
          }
          return knownPeerUsers.get(id);
        };
        let localCert = null;
        let localModSeq = 0;
        let localIssueTail = Promise.resolve();
        const rootUserIds = new Set(admin.admins);
        const enqueueLocalIssue = (fn) => {
          const next = localIssueTail.catch(noOp2).then(fn);
          localIssueTail = next.catch(noOp2);
          return next;
        };
        const parseRoomScope = (rid, prevAdminUserId) => {
          const [base, uid] = splitSelfCertRoom(rid);
          if (uid) rootUserIds.add(uid);
          return {
            effectiveRoomId: rid,
            baseRoomId: base,
            roomAdminUserId: uid ?? prevAdminUserId
          };
        };
        let bootstrap = {
          phase: "unresolved",
          room: parseRoomScope(initialRoomId, null),
          pendingReplays: /* @__PURE__ */ new Set()
        };
        const getLocalUser = () => {
          switch (bootstrap.phase) {
            case "unresolved":
            case "loading":
              return null;
            case "resolving-room":
            case "resolved":
              return bootstrap.localUser;
            default:
              return unreachable(bootstrap);
          }
        };
        const getEffectiveRoomId = () => bootstrap.room.effectiveRoomId;
        const getBaseRoomId = () => bootstrap.room.baseRoomId;
        const isAuthorityResolved = () => bootstrap.phase === "resolved";
        const failSig = (fromPeerId) => (onSignatureFailure?.(fromPeerId), false);
        const getSelfId = typeof selfId === "function" ? selfId : () => selfId;
        const resolveUid = (id) => {
          const curLocal = getLocalUser();
          const curSelf = getSelfId();
          const target = id ?? curSelf;
          if (!target) return curLocal?.userId ?? "";
          return target === curSelf && curLocal ? curLocal.userId : lookupPeerUid(target) ?? target;
        };
        const candidateUids = (id) => {
          const curSelf = getSelfId();
          const target = id ?? curSelf;
          const resolved = resolveUid(target);
          const set = /* @__PURE__ */ new Set();
          if (resolved) set.add(resolved);
          if (target) {
            set.add(target);
            const mapped = lookupPeerUid(target);
            if (mapped) set.add(mapped);
          }
          return [...set];
        };
        const isRootUid = (uid) => rootUserIds.has(uid);
        const isTargetBanned = (uid) => !isRootUid(uid) && moderations.get(uid)?.op === "ban";
        const effectiveRoles = (cert) => {
          const subUid = cert.subUserId;
          const isRoot = isRootUid(subUid);
          const mod2 = moderations.get(subUid);
          if (mod2 && !isRoot && (mod2.op === "ban" || cert.iat < mod2.ts || cert.iat === mod2.ts && cert.seq <= mod2.seq)) return [];
          const revoked = /* @__PURE__ */ new Set();
          const revMap = revocationsByTarget.get(subUid);
          if (revMap) {
            for (const [roleKey, rev] of revMap) if (rev.ts > cert.iat || rev.ts === cert.iat && rev.seq >= cert.seq) {
              if (roleKey === "*") return isRoot ? ["admin"] : [];
              if (!isRoot || roleKey !== "admin") revoked.add(roleKey);
            }
          }
          const active = cert.roles.filter((role) => !revoked.has(role));
          return isRoot && !active.includes("admin") ? ["admin", ...active] : active;
        };
        const computeRolesForUid = (uid) => {
          if (!uid || isTargetBanned(uid)) return frozenEmptyRoles;
          const cached = roleSnapshotCache.get(uid);
          if (cached) return cached;
          const cert = certs.get(uid);
          const raw = cert ? effectiveRoles(cert) : isRootUid(uid) ? ["admin"] : [];
          const frozen = freezeRoles(raw);
          if (frozen.length > 0) roleSnapshotCache.set(uid, frozen);
          return frozen;
        };
        const seedRootKnownRoles = () => {
          const newlySeeded = [];
          for (const rootUid of rootUserIds) if (!lastKnownRoles.has(rootUid)) {
            const currentRoles = computeRolesForUid(rootUid);
            if (currentRoles.length > 0) {
              lastKnownRoles.set(rootUid, currentRoles);
              newlySeeded.push(rootUid);
            }
          }
          return newlySeeded;
        };
        seedRootKnownRoles();
        const reconcileRoleChanges = (local) => {
          roleSnapshotCache.clear();
          const allTracked = /* @__PURE__ */ new Set([
            ...rootUserIds,
            ...certs.keys(),
            ...lastKnownRoles.keys()
          ]);
          let anyChanged = false;
          for (const uid of allTracked) {
            const prev = lastKnownRoles.get(uid) ?? frozenEmptyRoles;
            const next = computeRolesForUid(uid);
            if (!rolesEqual(prev, next)) {
              anyChanged = true;
              if (next.length > 0) lastKnownRoles.set(uid, next);
              else lastKnownRoles.delete(uid);
              emitRoleChange({
                userId: uid,
                roles: next,
                previousRoles: prev,
                local
              });
            }
          }
          if (anyChanged) onRolesChanged?.();
        };
        const syncLocalCert = () => {
          const curLocal = getLocalUser();
          if (!curLocal) return;
          const stored = certs.get(curLocal.userId);
          const activeRoles = stored ? effectiveRoles(stored) : [];
          const nonIntrinsicRoles = isRootUid(curLocal.userId) ? activeRoles.filter((r) => r !== "admin") : activeRoles;
          if (!(stored && !isTargetBanned(curLocal.userId) && nonIntrinsicRoles.length > 0)) {
            if (localCert !== null) {
              localCert = null;
              onLocalRoleCertificate?.(null);
            }
            return;
          }
          if (localCert?.sig !== stored.sig) {
            localCert = stored;
            onLocalRoleCertificate?.(stored);
          }
        };
        const certCacheKey = (cert) => `${roleCertPayload(cert)}\0${cert.sig}`;
        const verifyCertCached = async (cert) => {
          if (!validateRoleCertificateShape(cert) || cert.appId !== appId || cert.roomId !== getEffectiveRoomId() || cert.iat > Date.now() + clockSkewMs || (rootUserIds.has(cert.subUserId) ? !cert.roles.includes("admin") : cert.roles.includes("admin"))) return invalidRoles();
          const cacheKey = certCacheKey(cert);
          const cachedRoles = verifiedCertCache.get(cacheKey);
          if (cachedRoles) return {
            valid: true,
            roles: [...cachedRoles]
          };
          const issuer = await getVerifiedPubKeyRecord(cert.issuerPubKey);
          if (!issuer || !rootUserIds.has(issuer.userId)) return invalidRoles();
          if (!await verifySig(cert.issuerPubKey, roleCertPayload(cert), cert.sig)) return invalidRoles();
          verifiedCertCache.set(cacheKey, [...cert.roles]);
          return {
            valid: true,
            roles: [...cert.roles]
          };
        };
        const verifyRootAdminRecord = async (rec, payload) => {
          if (rec.appId !== appId || rec.roomId !== getEffectiveRoomId() || rec.ts > Date.now() + clockSkewMs || !isRootUid(rec.issuerUserId)) return false;
          const signer = await getVerifiedPubKeyRecord(rec.signerPubKey);
          if (!signer || signer.userId !== rec.issuerUserId) return false;
          return verifySig(rec.signerPubKey, payload, rec.sig);
        };
        const nonRootUids = (id) => {
          const uids = candidateUids(id);
          return uids.some(isRootUid) ? null : uids;
        };
        const getPeerRoles = (...args) => {
          if (args.length > 0 && !args[0]) return frozenEmptyRoles;
          let target;
          if (args.length === 0) {
            target = getLocalUser()?.userId ?? getSelfId();
            if (!target) return frozenEmptyRoles;
          } else target = args[0];
          const uids = candidateUids(target);
          if (uids.some(isTargetBanned)) return frozenEmptyRoles;
          for (const uid of uids) if (certs.has(uid) || isRootUid(uid)) return computeRolesForUid(uid);
          return frozenEmptyRoles;
        };
        const isPeerBanned = (peerOrUserId) => {
          const uids = nonRootUids(peerOrUserId);
          return Boolean(uids && (isOverlayPeerBanned?.(peerOrUserId) || uids.some(isTargetBanned)));
        };
        const getBanReason = (peerOrUserId) => {
          for (const uid of nonRootUids(peerOrUserId) ?? []) {
            const rec = moderations.get(uid);
            if (rec?.op === "ban" && rec.reason !== void 0) return rec.reason;
          }
        };
        const ensureResolved = () => {
          switch (bootstrap.phase) {
            case "resolved":
              return Promise.resolve();
            case "loading":
            case "resolving-room":
              return bootstrap.promise;
            case "unresolved": {
              const { room: initialRoom, pendingReplays } = bootstrap;
              const { promise: runPromise, resolve: resolveRun, reject: rejectRun } = Promise.withResolvers();
              bootstrap = {
                phase: "loading",
                room: initialRoom,
                promise: runPromise,
                pendingReplays
              };
              (async () => {
                try {
                  const resolvedUser = getLocalUserIdentity ? await getLocalUserIdentity() : null;
                  let nextRoom = bootstrap.room;
                  if (effectiveRoomIdP) {
                    bootstrap = {
                      phase: "resolving-room",
                      room: nextRoom,
                      localUser: resolvedUser,
                      promise: runPromise,
                      pendingReplays
                    };
                    const resolvedRid = await effectiveRoomIdP;
                    if (resolvedRid && resolvedRid !== nextRoom.effectiveRoomId) {
                      nextRoom = parseRoomScope(resolvedRid, nextRoom.roomAdminUserId);
                      onRoomIdResolved?.(nextRoom.effectiveRoomId);
                    } else nextRoom = parseRoomScope(nextRoom.effectiveRoomId, nextRoom.roomAdminUserId);
                  } else if (!nextRoom.roomAdminUserId && admin.selfAsAdmin && resolvedUser) {
                    const formattedRid = formatSelfCertifyingRoomId(initialRoomId, resolvedUser.userId);
                    nextRoom = parseRoomScope(formattedRid, resolvedUser.userId);
                    onRoomIdResolved?.(nextRoom.effectiveRoomId);
                  }
                  bootstrap = {
                    phase: "resolved",
                    room: nextRoom,
                    localUser: resolvedUser
                  };
                  roleSnapshotCache.clear();
                  const newlySeeded = seedRootKnownRoles();
                  if (newlySeeded.length > 0) {
                    onRolesChanged?.();
                    for (const [handler, replayed] of pendingReplays) for (const uid of newlySeeded) if (!replayed.has(uid)) {
                      replayed.add(uid);
                      const currentRoles = computeRolesForUid(uid);
                      if (currentRoles.length > 0) try {
                        handler({
                          userId: uid,
                          roles: currentRoles,
                          previousRoles: frozenEmptyRoles,
                          local: false
                        });
                      } catch {
                      }
                    }
                  }
                  pendingReplays.clear();
                  syncLocalCert();
                  resolveRun();
                } catch (err) {
                  if (isBootstrapInFlight(bootstrap) && bootstrap.promise === runPromise) bootstrap = {
                    phase: "unresolved",
                    room: bootstrap.room,
                    pendingReplays: bootstrap.pendingReplays
                  };
                  rejectRun(err);
                }
              })();
              return runPromise;
            }
            default:
              return unreachable(bootstrap);
          }
        };
        ensureResolved().catch(noOp2);
        const onRoleChange = (handler, options) => {
          let trackedEntry = null;
          const unsub = subRoleChange(handler, options, () => {
            const items = [];
            const replayed = /* @__PURE__ */ new Set();
            const uids = /* @__PURE__ */ new Set([...rootUserIds, ...certs.keys()]);
            for (const uid of uids) {
              const currentRoles = computeRolesForUid(uid);
              if (currentRoles.length > 0) {
                replayed.add(uid);
                items.push([{
                  userId: uid,
                  roles: currentRoles,
                  previousRoles: frozenEmptyRoles,
                  local: false
                }]);
              }
            }
            if (bootstrap.phase !== "resolved") {
              trackedEntry = [handler, replayed];
              bootstrap.pendingReplays.add(trackedEntry);
            }
            return items;
          });
          return () => {
            if (trackedEntry && bootstrap.phase !== "resolved") bootstrap.pendingReplays.delete(trackedEntry);
            unsub();
          };
        };
        const guardApply = async (fn, onBootstrapFailed, onApplyFailed) => {
          try {
            await ensureResolved();
          } catch {
            return onBootstrapFailed();
          }
          try {
            return await fn();
          } catch {
            return onApplyFailed();
          }
        };
        const evictOldestTargetIfNeeded = (map, limit, canEvict) => {
          if (map.size < limit) return true;
          for (const [k, val] of map) if (!canEvict || canEvict(val, k)) {
            map.delete(k);
            roleSnapshotCache.delete(k);
            return true;
          }
          return false;
        };
        const stageCertInternal = async (cert, fromPeerId) => {
          if (!validateRoleCertificateShape(cert) || cert.appId !== appId || cert.roomId !== getEffectiveRoomId() || cert.iat > Date.now() + clockSkewMs) return failSig(fromPeerId);
          const prev = certs.get(cert.subUserId);
          if (prev && (prev.sig === cert.sig || compareCertOrder(cert, prev) <= 0)) return false;
          if (!(await verifyCertCached(cert)).valid) return failSig(fromPeerId);
          const cur = certs.get(cert.subUserId);
          if (cur && (cur.sig === cert.sig || compareCertOrder(cert, cur) <= 0)) return false;
          const localUid = getLocalUser()?.userId;
          if (!cur && !evictOldestTargetIfNeeded(certs, maxStoredTargets, (_, uid) => uid !== localUid)) return false;
          clock.observe(cert.iat);
          certs.set(cert.subUserId, cert);
          roleSnapshotCache.delete(cert.subUserId);
          return true;
        };
        const canRevokeTarget = (rev) => {
          if (!isRootUid(rev.targetUserId)) return true;
          return Boolean(rev.role && rev.role !== "*" && rev.role !== "admin");
        };
        const stageRevocationInternal = async (rev, fromPeerId) => {
          if (!validateRoleRevocationShape(rev) || !canRevokeTarget(rev)) return failSig(fromPeerId);
          const roleKey = rev.role ?? "*";
          const prev = revocationsByTarget.get(rev.targetUserId)?.get(roleKey);
          if (prev && (prev.sig === rev.sig || compareRevocationOrder(rev, prev) <= 0)) return false;
          if (!await verifyRootAdminRecord(rev, revocationCanonicalPayload(rev))) return failSig(fromPeerId);
          let targetMap = revocationsByTarget.get(rev.targetUserId);
          const cur = targetMap?.get(roleKey);
          if (cur && (cur.sig === rev.sig || compareRevocationOrder(rev, cur) <= 0)) return false;
          if (!targetMap) {
            if (!evictOldestTargetIfNeeded(revocationsByTarget, maxStoredTargets)) return false;
            targetMap = /* @__PURE__ */ new Map();
            revocationsByTarget.set(rev.targetUserId, targetMap);
          }
          clock.observe(rev.ts);
          targetMap.set(roleKey, rev);
          roleSnapshotCache.delete(rev.targetUserId);
          return true;
        };
        const stageModerationInternal = async (mod2, fromPeerId) => {
          if (!validatePeerModerationShape(mod2) || isRootUid(mod2.targetUserId)) return failSig(fromPeerId);
          const prev = moderations.get(mod2.targetUserId);
          if (prev && (prev.sig === mod2.sig || compareModerationOrder(mod2, prev) <= 0)) return false;
          if (!await verifyRootAdminRecord(mod2, moderationCanonicalPayload(mod2))) return failSig(fromPeerId);
          const cur = moderations.get(mod2.targetUserId);
          if (cur && (cur.sig === mod2.sig || compareModerationOrder(mod2, cur) <= 0)) return false;
          if (!cur && !evictOldestTargetIfNeeded(moderations, maxStoredModerations, (val) => val.op === "unban")) return false;
          clock.observe(mod2.ts);
          const wasBanned = cur?.op === "ban";
          moderations.set(mod2.targetUserId, mod2);
          roleSnapshotCache.delete(mod2.targetUserId);
          if (!wasBanned && mod2.op === "ban") return "ban";
          if (wasBanned && mod2.op === "unban") return "unban";
          return "updated";
        };
        const applyCertWithOrigin = (cert, local, fromPeerId) => guardApply(async () => {
          if (!await stageCertInternal(cert, fromPeerId)) return false;
          syncLocalCert();
          reconcileRoleChanges(local);
          return true;
        }, () => false, () => local ? false : failSig(fromPeerId));
        const verifyAndApplyCert = (cert, fromPeerId) => applyCertWithOrigin(cert, false, fromPeerId);
        const applyRevocationWithOrigin = (rev, local, fromPeerId) => guardApply(async () => {
          if (!await stageRevocationInternal(rev, fromPeerId)) return false;
          syncLocalCert();
          reconcileRoleChanges(local);
          return true;
        }, () => false, () => local ? false : failSig(fromPeerId));
        const verifyAndApplyRevocation = (rev, fromPeerId) => applyRevocationWithOrigin(rev, false, fromPeerId);
        const notifyModerationTransition = (transition, mod2, local, fromPeerId) => {
          syncLocalCert();
          reconcileRoleChanges(local);
          if (transition === "ban") onPeerBanned?.(mod2.targetUserId, mod2, fromPeerId);
          else if (transition === "unban") onPeerUnbanned?.(mod2.targetUserId, mod2, fromPeerId);
        };
        const applyModerationWithOrigin = (mod2, local, fromPeerId) => guardApply(async () => {
          const res = await stageModerationInternal(mod2, fromPeerId);
          if (!res) return false;
          notifyModerationTransition(res, mod2, local, fromPeerId);
          return true;
        }, () => false, () => local ? false : failSig(fromPeerId));
        const verifyAndApplyModeration = (mod2, fromPeerId) => applyModerationWithOrigin(mod2, false, fromPeerId);
        const applySyncBatch = (batch, fromPeerId, shouldAbort) => guardApply(async () => {
          const takeArr = (val, max) => Array.isArray(val) ? val.slice(0, max) : [];
          const appliedCerts = [];
          const appliedRevs = [];
          const appliedMods = [];
          for (const cert of takeArr(batch.certs, authSyncPageSize)) {
            if (shouldAbort?.()) break;
            if (await stageCertInternal(cert, fromPeerId)) appliedCerts.push(cert);
          }
          for (const rev of takeArr(batch.revocations, authSyncPageSize)) {
            if (shouldAbort?.()) break;
            if (await stageRevocationInternal(rev, fromPeerId)) appliedRevs.push(rev);
          }
          for (const mod2 of takeArr(batch.moderations, authSyncPageSize)) {
            if (shouldAbort?.()) break;
            const res = await stageModerationInternal(mod2, fromPeerId);
            if (res) appliedMods.push([mod2, res]);
          }
          if (appliedCerts.length > 0 || appliedRevs.length > 0 || appliedMods.length > 0) {
            syncLocalCert();
            reconcileRoleChanges(false);
            for (const [mod2, res] of appliedMods) if (res === "ban") onPeerBanned?.(mod2.targetUserId, mod2, fromPeerId);
            else if (res === "unban") onPeerUnbanned?.(mod2.targetUserId, mod2, fromPeerId);
          }
          return {
            certs: appliedCerts,
            revocations: appliedRevs,
            moderations: appliedMods.map(([mod2]) => mod2)
          };
        }, () => ({
          certs: [],
          revocations: [],
          moderations: []
        }), () => {
          failSig(fromPeerId);
          return {
            certs: [],
            revocations: [],
            moderations: []
          };
        });
        const getSortedAuthItems = () => {
          const items = [];
          for (const [uid, cert] of certs) items.push([
            `c:${uid}`,
            "c",
            cert
          ]);
          for (const [uid, targetMap] of revocationsByTarget) for (const [roleKey, rev] of targetMap) items.push([
            `r:${uid}\0${roleKey}`,
            "r",
            rev
          ]);
          for (const [uid, mod2] of moderations) items.push([
            `m:${uid}`,
            "m",
            mod2
          ]);
          items.sort((a, b) => cmpStr(a[0], b[0]));
          return items;
        };
        const collectKnownSig8Set = () => {
          const set = /* @__PURE__ */ new Set();
          for (const cert of certs.values()) set.add(sig8(cert));
          for (const targetMap of revocationsByTarget.values()) for (const rev of targetMap.values()) set.add(sig8(rev));
          for (const mod2 of moderations.values()) set.add(sig8(mod2));
          return set;
        };
        const hasUnknownRecordSigs = (remoteSigs) => {
          if (!Array.isArray(remoteSigs) || remoteSigs.length === 0) return false;
          const localSet = collectKnownSig8Set();
          return remoteSigs.some((sig) => isStr(sig) && !localSet.has(sig));
        };
        const buildPullMessage = async (cursor) => {
          await ensureResolved();
          const s = getSortedAuthItems().filter(([k]) => cursor === void 0 || cmpStr(k, cursor) > 0).slice(0, authSyncPageSize).map(([, , item]) => sig8(item));
          return {
            t: "pull",
            ...s.length ? { s } : {},
            ...cursor !== void 0 ? { c: cursor } : {}
          };
        };
        const buildDiffSyncMessage = async (knownSigs, cursor) => {
          await ensureResolved();
          const known = new Set(Array.isArray(knownSigs) ? knownSigs.filter(isStr) : []);
          const afterCursor = getSortedAuthItems().filter(([k]) => cursor === void 0 || cmpStr(k, cursor) > 0);
          const page = afterCursor.slice(0, authSyncPageSize);
          const nextCursor = afterCursor.length > authSyncPageSize ? page[page.length - 1][0] : void 0;
          const outCerts = [];
          const outRevs = [];
          const outMods = [];
          for (const [, kind, item] of page) {
            if (known.has(sig8(item))) continue;
            if (kind === "c") outCerts.push(item);
            else if (kind === "r") outRevs.push(item);
            else outMods.push(item);
          }
          return mkSyncMsg(outCerts, outRevs, outMods, nextCursor);
        };
        const buildPushSyncMessages = async () => {
          await ensureResolved();
          const items = getSortedAuthItems();
          const msgs = [];
          for (let i = 0; i < items.length; i += authSyncPageSize) {
            const slice = items.slice(i, i + authSyncPageSize);
            const outCerts = [];
            const outRevs = [];
            const outMods = [];
            for (const [, kind, item] of slice) if (kind === "c") outCerts.push(item);
            else if (kind === "r") outRevs.push(item);
            else outMods.push(item);
            const msg = mkSyncMsg(outCerts, outRevs, outMods, void 0, true);
            if (msg) msgs.push(msg);
          }
          return msgs;
        };
        const requireLocalCertOrIntrinsicAdmin = (requiredRoles, forState, namespace) => {
          const myRoles = getPeerRoles();
          if (!hasAnyRole(myRoles, requiredRoles)) throw mkErr(`${insufficientAuthPrefix} ${forState ? "to update state" : "for action"} "${namespace}": requires [${requiredRoles.join(", ")}]`);
          if (localCert) return [localCert, [...myRoles]];
          const curLocal = getLocalUser();
          if (curLocal && isRootUid(curLocal.userId) && requiredRoles.includes("admin")) return [null, [...myRoles]];
          throw mkErr(`missing local role certificate for ${forState ? "state" : "action"} "${namespace}"`);
        };
        const getLocalActionCert = async (requiredRoles, namespace = "") => {
          await ensureResolved();
          if (!requiredRoles.length) return null;
          const [cert] = requireLocalCertOrIntrinsicAdmin(requiredRoles, false, namespace);
          return cert;
        };
        const authorizePeerAction = (peerId, requiredRoles, inlineCert) => {
          if (isPeerBanned(peerId)) return false;
          if (!requiredRoles.length) return true;
          if (!isAuthorityResolved()) return ensureResolved().then(() => authorizePeerAction(peerId, requiredRoles, inlineCert));
          const peerUid = lookupPeerUid(peerId);
          if (!peerUid || isTargetBanned(peerUid)) return false;
          if (hasAnyRole(getPeerRoles(peerUid), requiredRoles)) return true;
          if (!inlineCert || inlineCert.subUserId !== peerUid) return false;
          return verifyAndApplyCert(inlineCert, peerId).then(() => !isPeerBanned(peerId) && !isTargetBanned(peerUid) && hasAnyRole(getPeerRoles(peerUid), requiredRoles));
        };
        const getStateWriteCert = async (requiredRoles, namespace) => {
          await ensureResolved();
          if (!requiredRoles || requiredRoles.length === 0) {
            const myRoles = [...getPeerRoles()];
            return {
              cert: localCert && !isTargetBanned(localCert.subUserId) && myRoles.length ? localCert : null,
              roles: myRoles
            };
          }
          const [cert, roles3] = requireLocalCertOrIntrinsicAdmin(requiredRoles, true, namespace);
          return {
            cert,
            roles: roles3
          };
        };
        const verifyStateRecordRoles = async (rec, requiredRoles, fromPeerId) => {
          await ensureResolved();
          if (isPeerBanned(rec.userId)) return invalidRoles();
          if (rec.cert) {
            if (!(await verifyCertCached(rec.cert)).valid || rec.cert.subUserId !== rec.userId || rec.hlc[0] < rec.cert.iat) {
              failSig(fromPeerId);
              return invalidRoles();
            }
            clock.observe(rec.cert.iat);
            const roles3 = effectiveRoles(rec.cert);
            const localUid = getLocalUser()?.userId;
            const prev = certs.get(rec.userId);
            if ((!prev || compareCertOrder(rec.cert, prev) > 0) && (prev || evictOldestTargetIfNeeded(certs, maxStoredTargets, (_, uid) => uid !== localUid))) {
              certs.set(rec.userId, rec.cert);
              roleSnapshotCache.delete(rec.userId);
              syncLocalCert();
              reconcileRoleChanges(false);
            }
            return requiredRoles?.length && !hasAnyRole(roles3, requiredRoles) ? invalidRoles() : {
              valid: true,
              roles: roles3
            };
          }
          if (requiredRoles?.length) {
            const intrinsicRoles = isRootUid(rec.userId) ? ["admin"] : [];
            return hasAnyRole(intrinsicRoles, requiredRoles) ? {
              valid: true,
              roles: [...getPeerRoles(rec.userId)]
            } : invalidRoles();
          }
          return {
            valid: true,
            roles: [...getPeerRoles(rec.userId)]
          };
        };
        const requireRootSigner = async (errMsg, targetId) => {
          await ensureResolved();
          const curLocal = getLocalUser();
          if (!curLocal || !isRootUid(curLocal.userId)) throw mkErr(errMsg);
          return [curLocal, resolveUid(targetId)];
        };
        const advanceFloor = (cur, ts, seq) => ts > cur[0] || ts === cur[0] && seq > cur[1] ? [ts, seq] : cur;
        const nextAuthorityStamp = (floor2) => {
          const safeCeiling = Math.max(floor2[0], Date.now() + clockSkewMs - 2e3);
          if (floor2[0] <= 0) return [Math.min(clock.next(), safeCeiling), ++localModSeq];
          const desiredTs = Math.max(clock.next(), floor2[0] + 1);
          const ts = Math.min(desiredTs, safeCeiling);
          const seq = Math.max(++localModSeq, floor2[1] + 1);
          localModSeq = seq;
          return [ts, seq];
        };
        const issueRoleCertificate = (targetId, role) => enqueueLocalIssue(async () => {
          const rolesToGrant = [role].flat().filter(Boolean);
          if (!rolesToGrant.length) throw mkErr("grantRole requires at least one non-empty role name");
          const [user, targetUserId] = await requireRootSigner(`${insufficientAuthPrefix} to grant role [${rolesToGrant.join(", ")}]`, targetId);
          if (!isRootUid(targetUserId) && rolesToGrant.includes("admin")) throw mkErr("'admin' role is reserved for room root admins");
          if (isTargetBanned(targetUserId)) throw mkErr("cannot grant role to a banned user");
          const mergedRoles = [.../* @__PURE__ */ new Set([...getPeerRoles(targetUserId), ...rolesToGrant])];
          let floor2 = [0, 0];
          const prevCert = certs.get(targetUserId);
          if (prevCert) floor2 = advanceFloor(floor2, prevCert.iat, prevCert.seq);
          const prevMod = moderations.get(targetUserId);
          if (prevMod) floor2 = advanceFloor(floor2, prevMod.ts, prevMod.seq);
          for (const rev of revocationsByTarget.get(targetUserId)?.values() ?? []) floor2 = advanceFloor(floor2, rev.ts, rev.seq);
          const [iat, seq] = nextAuthorityStamp(floor2);
          const cert = await signRoleCertInternal(user.sign, user.signPubJwk, targetUserId, appId, getEffectiveRoomId(), mergedRoles, iat, seq);
          if (!await applyCertWithOrigin(cert, true)) throw mkErr("failed to apply issued role certificate");
          return cert;
        });
        const issueRoleRevocation = (targetId, role) => enqueueLocalIssue(async () => {
          const [user, targetUid] = await requireRootSigner(`${insufficientAuthPrefix} to revoke role`, targetId);
          if (isRootUid(targetUid) && (!role || role === "*" || role === "admin")) throw rootAdminProtectErr("authority", "revoke");
          const roleKey = role ?? "*";
          let floor2 = [0, 0];
          const prevCert = certs.get(targetUid);
          if (prevCert) floor2 = advanceFloor(floor2, prevCert.iat, prevCert.seq);
          const prevRev = revocationsByTarget.get(targetUid)?.get(roleKey);
          if (prevRev) floor2 = advanceFloor(floor2, prevRev.ts, prevRev.seq);
          const [ts, seq] = nextAuthorityStamp(floor2);
          const unsigned = {
            v: 1,
            appId,
            roomId: getEffectiveRoomId(),
            issuerUserId: user.userId,
            targetUserId: targetUid,
            ...role ? { role } : {},
            seq,
            ts,
            signerPubKey: jwkToCompactPub(user.signPubJwk)
          };
          const rev = {
            ...unsigned,
            sig: await signWith(user.sign, revocationCanonicalPayload(unsigned))
          };
          if (!await applyRevocationWithOrigin(rev, true)) throw mkErr("failed to apply issued role revocation");
          return rev;
        });
        const issuePeerModeration = (op, targetId, options) => enqueueLocalIssue(async () => {
          const [user, targetUid] = await requireRootSigner(`${insufficientAuthPrefix}: only a root admin can ${op} a peer`, targetId);
          if (isRootUid(targetUid)) throw rootAdminProtectErr(op, op);
          const prevMod = moderations.get(targetUid);
          if (!prevMod && moderations.size >= maxStoredModerations && ![...moderations.values()].some((m) => m.op === "unban")) throw mkErr(`moderation capacity reached (${maxStoredModerations} active bans)`);
          let floor2 = [0, 0];
          const prevCert = certs.get(targetUid);
          if (prevCert) floor2 = advanceFloor(floor2, prevCert.iat, prevCert.seq);
          if (prevMod) floor2 = advanceFloor(floor2, prevMod.ts, prevMod.seq);
          const [ts, seq] = nextAuthorityStamp(floor2);
          const unsigned = {
            v: 1,
            op,
            appId,
            roomId: getEffectiveRoomId(),
            issuerUserId: user.userId,
            targetUserId: targetUid,
            ...op === "ban" && options?.reason ? { reason: options.reason } : {},
            seq,
            ts,
            signerPubKey: jwkToCompactPub(user.signPubJwk)
          };
          const mod2 = {
            ...unsigned,
            sig: await signWith(user.sign, moderationCanonicalPayload(unsigned))
          };
          if (!await applyModerationWithOrigin(mod2, true)) throw mkErr(`failed to apply issued ${op} record`);
          return mod2;
        });
        return {
          isAuthorityResolved,
          getEffectiveRoomId,
          getAuthorityInfo: async () => {
            await ensureResolved();
            const currentRoles = [...getPeerRoles()];
            return {
              userId: getLocalUser()?.userId ?? resolveUid(getSelfId()),
              roomId: getEffectiveRoomId(),
              baseRoomId: getBaseRoomId(),
              isAdmin: currentRoles.includes("admin"),
              roles: currentRoles
            };
          },
          getPeerRoles,
          isPeerBanned,
          getBanReason,
          getLocalActionCert,
          authorizePeerAction,
          getStateWriteCert,
          verifyStateRecordRoles,
          onRoleChange,
          clearRoleListeners: () => {
            if (bootstrap.phase !== "resolved") bootstrap.pendingReplays.clear();
            clearRoleChange();
          },
          verifyAndApplyCert,
          verifyAndApplyRevocation,
          verifyAndApplyModeration,
          applySyncBatch,
          hasUnknownRecordSigs,
          buildPullMessage,
          buildDiffSyncMessage,
          buildPushSyncMessages,
          rememberPeerUser,
          issueRoleCertificate,
          issueRoleRevocation,
          issuePeerModeration
        };
      };
      roles2 = (config) => {
        const normalized = normalizeRolesConfig(config);
        const setup = (kernel, effectiveRoomIdP) => {
          const [hitAuthFailure, , overAuthFailure] = createWindowCounter(512, 8);
          const [hitAuthSyncQuota] = createWindowCounter(512, 96);
          const [hitAuthFwdSyncQuota] = createWindowCounter(512, 96);
          const scaleProv = () => kernel.getScaleProvider();
          let destroyed = false;
          let didReportSelfBan = false;
          let offlineSyncState = { phase: "offline" };
          let resolvedLocalUid;
          kernel.getLocalUserIdentity().then((u) => {
            resolvedLocalUid = u.userId;
          }, noOp2);
          const isSelfUid = (uid) => {
            const curSelf = kernel.selfId;
            const localUid = resolvedLocalUid ?? (curSelf ? kernel.getKnownPeerUserId(curSelf) : void 0);
            return Boolean(curSelf && uid === curSelf || localUid && uid === localUid);
          };
          const recordPeerAuthFailure = (fromPeerId) => {
            if (!fromPeerId || fromPeerId === kernel.selfId) return;
            if (hitAuthFailure(fromPeerId)) {
              const err = mkViolationErr("excessive invalid authority records");
              kernel.emitError({
                code: "peer-error",
                peerId: fromPeerId,
                message: err.message,
                cause: err
              });
              kernel.kickPeer(fromPeerId, err);
            }
          };
          const rawAuth = kernel.makeInternalAction("auth", { maxPayloadBytes: 262144 });
          const sendAuth = (msg, targets) => rawAuth.send(msg, targets === void 0 ? void 0 : { target: targets }).catch(noOp2);
          const bannedPeerIdsByUser = /* @__PURE__ */ new Map();
          const banKick = (pid, uid) => {
            if (uid) {
              authority.rememberPeerUser(pid, uid);
              let set = bannedPeerIdsByUser.get(uid);
              if (!set) {
                set = /* @__PURE__ */ new Set();
                bannedPeerIdsByUser.set(uid, set);
              }
              set.add(pid);
            }
            scaleProv()?.markPeerBanned(pid);
            kernel.kickPeer(pid, peerBannedErr);
          };
          const authority = createRoomAuthority({
            selfId: () => kernel.selfId,
            appId: kernel.appId,
            initialRoomId: kernel.getRoomId(),
            ...effectiveRoomIdP ? { effectiveRoomIdP } : {},
            admin: normalized,
            getLocalUserIdentity: kernel.getLocalUserIdentity,
            isOverlayPeerBanned: (pid) => scaleProv()?.isPeerBanned(pid) ?? false,
            getKnownPeerUserId: kernel.getKnownPeerUserId,
            onRoomIdResolved: kernel.setEffectiveRoomId,
            onLocalRoleCertificate: (cert) => scaleProv()?.setLocalRoleCertificate(cert),
            onRolesChanged: kernel.onRolesChanged,
            onPeerBanned: (bannedUid, banRec, fromPeerId) => {
              if (isSelfUid(bannedUid)) {
                if (!didReportSelfBan) {
                  didReportSelfBan = true;
                  kernel.emitError(mkBannedErr(banRec.reason, fromPeerId));
                }
                return;
              }
              kernel.purgeBannedUserState(bannedUid);
              scaleProv()?.markPeerBanned(bannedUid);
              const userPeers = new Set(kernel.getUserPeerIds(bannedUid));
              const toKick = new Set(userPeers);
              for (const pid of kernel.getAllPeerIds()) if (authority.isPeerBanned(pid)) toKick.add(pid);
              const activeKickTargets = [...toKick].filter(kernel.isPeerActive);
              if (activeKickTargets.length > 0) sendAuth({
                t: "mod",
                moderation: banRec
              }, activeKickTargets);
              toKick.forEach((pid) => banKick(pid, userPeers.has(pid) ? bannedUid : kernel.getKnownPeerUserId(pid)));
            },
            onPeerUnbanned: (unbannedUid) => {
              if (isSelfUid(unbannedUid)) didReportSelfBan = false;
              scaleProv()?.unmarkPeerBanned(unbannedUid);
              const unbanPeers = new Set(kernel.getUserPeerIds(unbannedUid));
              const prevBanned = bannedPeerIdsByUser.get(unbannedUid);
              if (prevBanned) {
                bannedPeerIdsByUser.delete(unbannedUid);
                prevBanned.forEach((pid) => unbanPeers.add(pid));
              }
              for (const pid of unbanPeers) scaleProv()?.unmarkPeerBanned(pid);
            },
            onSignatureFailure: recordPeerAuthFailure
          });
          const isDirectSendable = (pid) => kernel.getDirectActivePeerIds().includes(pid) && !authority.isPeerBanned(pid);
          const antiEntropy = createAntiEntropySync({
            getDirectPeers: kernel.getDirectActivePeerIds,
            isPeerSendable: isDirectSendable,
            sendPull: async (peerId, cursor) => {
              const payload = await authority.buildPullMessage(cursor);
              if (!destroyed && isDirectSendable(peerId)) await rawAuth.send(payload, { target: peerId });
            }
          });
          rawAuth.onMessage((raw, { peerId: fromPeerId }) => {
            const msg = raw;
            if (destroyed || !isObj(msg) || authority.isPeerBanned(fromPeerId) || overAuthFailure(fromPeerId)) return;
            if (msg.t === "pull" && hitAuthSyncQuota(fromPeerId) || msg.t === "sync" && (msg.f ? hitAuthFwdSyncQuota : hitAuthSyncQuota)(fromPeerId)) return;
            const arrOver = (arr, max) => Array.isArray(arr) && arr.length > max;
            if (msg.t === "pull") {
              if (arrOver(msg.s, authSyncPageSize) || !isValidSyncCursor(msg.c)) {
                recordPeerAuthFailure(fromPeerId);
                return;
              }
              if (msg.c === void 0 && authority.hasUnknownRecordSigs(msg.s)) antiEntropy.pullPeer(fromPeerId, true);
              authority.buildDiffSyncMessage(msg.s, msg.c).then((diff2) => {
                if (!destroyed && kernel.isPeerActive(fromPeerId) && !authority.isPeerBanned(fromPeerId)) sendAuth(diff2 ?? { t: "sync" }, fromPeerId);
              });
            } else if (msg.t === "sync") {
              if (arrOver(msg.certs, authSyncPageSize) || arrOver(msg.revocations, authSyncPageSize) || arrOver(msg.moderations, authSyncPageSize) || !isValidSyncCursor(msg.n)) {
                recordPeerAuthFailure(fromPeerId);
                return;
              }
              if (!msg.f) antiEntropy.onSyncPage(fromPeerId, msg.n);
              authority.applySyncBatch({
                ...msg.certs !== void 0 ? { certs: msg.certs } : {},
                ...msg.revocations !== void 0 ? { revocations: msg.revocations } : {},
                ...msg.moderations !== void 0 ? { moderations: msg.moderations } : {}
              }, fromPeerId, () => overAuthFailure(fromPeerId)).then(({ certs, revocations, moderations }) => {
                const fwd = mkSyncMsg(certs, revocations, moderations, void 0, true);
                if (!fwd || destroyed) return;
                const directOthers = kernel.getDirectActivePeerIds().filter((id) => id !== fromPeerId && !authority.isPeerBanned(id));
                if (directOthers.length > 0) sendAuth(fwd, directOthers);
              });
            } else if (msg.t === "cert") authority.verifyAndApplyCert(msg.cert, fromPeerId);
            else if (msg.t === "revoke") authority.verifyAndApplyRevocation(msg.revocation, fromPeerId);
            else if (msg.t === "mod") authority.verifyAndApplyModeration(msg.moderation, fromPeerId);
          });
          const provider = {
            ...authority,
            onPeerDescriptorCert: (pid, uid, cert) => {
              authority.rememberPeerUser(pid, uid);
              if (authority.isPeerBanned(pid) || authority.isPeerBanned(uid)) banKick(pid, uid);
              else if (cert && cert.subUserId === uid) authority.verifyAndApplyCert(cert, pid);
            }
          };
          const startOfflinePush = (preferredPeerId, attempted = /* @__PURE__ */ new Set()) => {
            if (destroyed || !isDirectSendable(preferredPeerId)) return;
            attempted.add(preferredPeerId);
            const pushId = /* @__PURE__ */ Symbol();
            offlineSyncState = {
              phase: "pushing",
              pushId,
              targetPeerId: preferredPeerId
            };
            authority.buildPushSyncMessages().then((msgs) => {
              if (destroyed || offlineSyncState.phase !== "pushing" || offlineSyncState.pushId !== pushId) return;
              const sendTarget = isDirectSendable(offlineSyncState.targetPeerId) ? offlineSyncState.targetPeerId : kernel.getDirectActivePeerIds().find(isDirectSendable);
              if (!sendTarget) {
                offlineSyncState = { phase: "offline" };
                return;
              }
              offlineSyncState = { phase: "done" };
              for (const msg of msgs) sendAuth(msg, sendTarget);
            }, () => {
              if (destroyed || offlineSyncState.phase !== "pushing" || offlineSyncState.pushId !== pushId) return;
              offlineSyncState = { phase: "offline" };
              const fallbackTarget = kernel.getDirectActivePeerIds().find((id) => !attempted.has(id) && isDirectSendable(id));
              if (fallbackTarget) startOfflinePush(fallbackTarget, attempted);
            });
          };
          kernel.onPeerActivated((pid) => {
            if (!kernel.getDirectActivePeerIds().includes(pid)) return;
            if (offlineSyncState.phase === "offline" && isDirectSendable(pid)) startOfflinePush(pid);
            antiEntropy.onPeerJoined(pid, Boolean(scaleProv()));
          }, { replay: true });
          kernel.onPeerDeactivated((pid) => {
            const remainingDirect = kernel.getDirectActivePeerIds();
            if (remainingDirect.length === 0) offlineSyncState = { phase: "offline" };
            else if (offlineSyncState.phase === "pushing" && offlineSyncState.targetPeerId === pid) {
              const nextTarget = remainingDirect.find(isDirectSendable);
              offlineSyncState = nextTarget ? {
                ...offlineSyncState,
                targetPeerId: nextTarget
              } : { phase: "offline" };
            }
            antiEntropy.onPeerDisconnected(pid);
          });
          kernel.onLeave(() => {
            destroyed = true;
            offlineSyncState = { phase: "offline" };
            antiEntropy.destroy();
            authority.clearRoleListeners();
          });
          return {
            provider,
            api: lockMethods({
              grantRole: async (id, role) => {
                const cert = await authority.issueRoleCertificate(id, role);
                await sendAuth({
                  t: "cert",
                  cert
                });
                return cert;
              },
              revokeRole: async (id, role) => {
                const revocation = await authority.issueRoleRevocation(id, role);
                await sendAuth({
                  t: "revoke",
                  revocation
                });
              },
              getRoles: (...args) => authority.getPeerRoles(...args),
              ban: async (id, opts) => {
                const moderation = await authority.issuePeerModeration("ban", id, opts);
                await sendAuth({
                  t: "mod",
                  moderation
                });
              },
              unban: async (id) => {
                const moderation = await authority.issuePeerModeration("unban", id);
                await sendAuth({
                  t: "mod",
                  moderation
                });
              },
              isBanned: authority.isPeerBanned,
              onRoleChange: authority.onRoleChange
            }, ["onRoleChange"])
          };
        };
        const plugin = { name: "roles" };
        const slot = {
          kind: "roles",
          selfAsAdmin: Boolean(normalized.selfAsAdmin),
          setup
        };
        Object.defineProperty(plugin, pluginSlotSymbol, {
          value: slot,
          enumerable: false
        });
        return plugin;
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/relay-manager.mjs
  var min, defaultRetryMs, maxRetryMs, socketClosedErr, socketRetryPeriods, hasLiveSocket, isSocketDormant, socketControllers, socketWakeFns, defaultIsRelayClosed, relayConnectivity, isRelayOffline, stopWatchingOnline, getRelays, holdRelaySockets, reconnectRelaySockets, attachOnlineWatcher, detachOnlineWatcher, setRelayConnectivity, detachWebSocket, makeSocket, createRelayScopedStore, relayLeaseReleases, releaseRelayLease, createRelayManager;
  var init_relay_manager = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/relay-manager.mjs"() {
      init_primitives();
      init_utils();
      ({ min } = Math);
      defaultRetryMs = 3333;
      maxRetryMs = 6e4;
      socketClosedErr = /* @__PURE__ */ mkErr("relay socket closed");
      socketRetryPeriods = /* @__PURE__ */ createBoundedCache(256);
      hasLiveSocket = (s) => s.phase === "connecting" || s.phase === "open";
      isSocketDormant = (s) => s.phase === "backoff-wait" || s.phase === "parked-offline";
      socketControllers = /* @__PURE__ */ new Set();
      socketWakeFns = /* @__PURE__ */ new WeakMap();
      defaultIsRelayClosed = (relay) => Boolean(relay.isClosed);
      relayConnectivity = "auto";
      isRelayOffline = false;
      stopWatchingOnline = null;
      getRelays = (config, defaults2, defaultN, deriveFromAppId = false) => config.relayConfig?.urls || (deriveFromAppId ? shuffle(defaults2, strToNum(config.appId)) : defaults2).slice(0, config.relayConfig?.redundancy ?? defaultN);
      holdRelaySockets = () => {
        isRelayOffline = true;
        socketControllers.forEach((c) => c[0]());
      };
      reconnectRelaySockets = () => {
        isRelayOffline = false;
        socketRetryPeriods.clear();
        socketControllers.forEach((c) => c[1]());
      };
      attachOnlineWatcher = () => {
        if (stopWatchingOnline || typeof addEventListener !== "function") return;
        const controller = new AbortController();
        const { signal } = controller;
        addEventListener("online", reconnectRelaySockets, { signal });
        addEventListener("offline", holdRelaySockets, { signal });
        if (typeof document !== "undefined" && typeof document.addEventListener === "function") document.addEventListener("visibilitychange", () => {
          if (!isRelayOffline && document.visibilityState === "visible") reconnectRelaySockets();
        }, { signal });
        stopWatchingOnline = () => controller.abort();
      };
      detachOnlineWatcher = () => {
        stopWatchingOnline?.();
        stopWatchingOnline = null;
      };
      setRelayConnectivity = (mode) => {
        if (mode === void 0) return relayConnectivity;
        if (mode !== "online" && mode !== "offline" && mode !== "auto") throw mkErr(`invalid relay connectivity mode "${String(mode)}"`);
        if (mode === "auto") {
          const wasOffline = relayConnectivity !== "auto" && isRelayOffline;
          relayConnectivity = "auto";
          attachOnlineWatcher();
          if (wasOffline) reconnectRelaySockets();
          return relayConnectivity;
        }
        detachOnlineWatcher();
        relayConnectivity = mode;
        if (mode === "offline") holdRelaySockets();
        else reconnectRelaySockets();
        return relayConnectivity;
      };
      detachWebSocket = (socket) => {
        socket.onopen = socket.onclose = socket.onmessage = null;
        socket.close();
      };
      makeSocket = (url, onMessage, onReconnect) => {
        const client = {
          url,
          isClosed: false,
          send: noOp2
        };
        const failureWaiters = /* @__PURE__ */ new Set();
        let lifecycle = {
          phase: "parked-offline",
          didOpen: false
        };
        const settleAttempt = (err) => {
          failureWaiters.forEach((w) => w(err));
          failureWaiters.clear();
        };
        const createReadyGate = () => {
          const { promise, resolve, reject } = Promise.withResolvers();
          promise.catch(noOp2);
          Object.defineProperty(promise, socketInitialFailureSymbol, {
            value: () => {
              if (lifecycle.phase === "open" || lifecycle.phase === "closed" || isRelayOffline) return Promise.resolve(null);
              if (lifecycle.phase === "backoff-wait" && lifecycle.attemptFailure) return Promise.resolve(lifecycle.attemptFailure);
              return new Promise((res) => {
                failureWaiters.add(res);
              });
            },
            enumerable: false,
            configurable: true
          });
          return {
            promise,
            resolve,
            reject
          };
        };
        let readyGate = createReadyGate();
        client.ready = readyGate.promise;
        const rotateReadyGateAfterDisconnect = () => {
          readyGate = createReadyGate();
          client.ready = readyGate.promise;
        };
        if (relayConnectivity === "auto") attachOnlineWatcher();
        const getDidOpen = (state) => state.phase === "open" ? true : state.didOpen;
        const init = () => {
          switch (lifecycle.phase) {
            case "closed":
            case "connecting":
            case "open":
              return;
            case "backoff-wait":
              clearTimeout(lifecycle.timer);
              if (isRelayOffline) {
                lifecycle = {
                  phase: "parked-offline",
                  didOpen: lifecycle.didOpen
                };
                return;
              }
              break;
            case "parked-offline":
              if (isRelayOffline) return;
              break;
            default:
              unreachable(lifecycle);
          }
          const didOpen = lifecycle.didOpen;
          const socket = new WebSocket(url);
          client.socket = socket;
          client.url = socket.url ?? url;
          lifecycle = {
            phase: "connecting",
            socket,
            didOpen
          };
          socket.onclose = () => {
            if (!hasLiveSocket(lifecycle) || lifecycle.socket !== socket) return;
            const wasOpen = lifecycle.phase === "open";
            const nextDidOpen = getDidOpen(lifecycle);
            client.send = noOp2;
            if (wasOpen) rotateReadyGateAfterDisconnect();
            if (isRelayOffline) {
              lifecycle = {
                phase: "parked-offline",
                didOpen: nextDidOpen
              };
              if (!wasOpen) settleAttempt(null);
              return;
            }
            const attemptFailure = wasOpen ? null : mkErr(`failed to connect to relay ${client.url}`);
            if (attemptFailure) settleAttempt(attemptFailure);
            const period = socketRetryPeriods.get(url) ?? defaultRetryMs;
            socketRetryPeriods.set(url, period);
            const timer2 = setTimeout(init, Math.random() * period);
            socketRetryPeriods.set(url, min(period * 2, maxRetryMs));
            lifecycle = {
              phase: "backoff-wait",
              didOpen: nextDidOpen,
              timer: timer2,
              attemptFailure
            };
          };
          socket.onmessage = (e) => {
            try {
              onMessage(String(e.data));
            } catch {
            }
          };
          socket.onopen = () => {
            if (lifecycle.phase !== "connecting" || lifecycle.socket !== socket) return;
            const isReconnect = lifecycle.didOpen;
            lifecycle = {
              phase: "open",
              socket
            };
            settleAttempt(null);
            readyGate.resolve(client);
            socketRetryPeriods.set(url, defaultRetryMs);
            if (isReconnect) onReconnect?.();
          };
          client.send = (data) => {
            if (socket.readyState === 1) socket.send(data);
          };
        };
        const controller = [() => {
          switch (lifecycle.phase) {
            case "closed":
            case "parked-offline":
              return;
            case "backoff-wait":
              clearTimeout(lifecycle.timer);
              lifecycle = {
                phase: "parked-offline",
                didOpen: lifecycle.didOpen
              };
              settleAttempt(null);
              return;
            case "connecting":
            case "open": {
              const wasOpen = lifecycle.phase === "open";
              const didOpen = getDidOpen(lifecycle);
              const activeSocket = lifecycle.socket;
              client.send = noOp2;
              lifecycle = {
                phase: "parked-offline",
                didOpen
              };
              if (wasOpen) rotateReadyGateAfterDisconnect();
              settleAttempt(null);
              detachWebSocket(activeSocket);
              return;
            }
            default:
              unreachable(lifecycle);
          }
        }, () => {
          if (lifecycle.phase === "closed") return;
          socketRetryPeriods.set(url, defaultRetryMs);
          if (isSocketDormant(lifecycle)) init();
        }];
        socketControllers.add(controller);
        socketWakeFns.set(client, () => {
          if (!isRelayOffline && isSocketDormant(lifecycle)) controller[1]();
        });
        client.close = () => {
          if (lifecycle.phase === "closed") return;
          const prev = lifecycle;
          client.isClosed = true;
          client.send = noOp2;
          lifecycle = { phase: "closed" };
          settleAttempt(null);
          readyGate.reject(socketClosedErr);
          socketControllers.delete(controller);
          socketWakeFns.delete(client);
          socketRetryPeriods.delete(url);
          switch (prev.phase) {
            case "parked-offline":
              break;
            case "backoff-wait":
              clearTimeout(prev.timer);
              break;
            case "connecting":
            case "open":
              detachWebSocket(prev.socket);
              break;
            default:
              unreachable(prev);
          }
        };
        if (!isRelayOffline) init();
        return client;
      };
      createRelayScopedStore = () => {
        const store = /* @__PURE__ */ new WeakMap();
        return { forRelay: (relay) => {
          let map = store.get(relay);
          if (!map) {
            map = /* @__PURE__ */ Object.create(null);
            store.set(relay, map);
          }
          return map;
        } };
      };
      relayLeaseReleases = /* @__PURE__ */ new WeakMap();
      releaseRelayLease = (leaseTarget) => {
        if (leaseTarget && typeof leaseTarget === "object") {
          const release = relayLeaseReleases.get(leaseTarget);
          if (release) {
            relayLeaseReleases.delete(leaseTarget);
            release();
          }
        }
      };
      createRelayManager = (getSocket, closeRelay, isRelayClosed) => {
        const pooledByKey = /* @__PURE__ */ new Map();
        const relayKeys = /* @__PURE__ */ new WeakMap();
        const leaseCounts = /* @__PURE__ */ new WeakMap();
        const closedRelays = /* @__PURE__ */ new WeakSet();
        const checkClosed = isRelayClosed ?? defaultIsRelayClosed;
        const unpool = (relay) => {
          const key = relayKeys.get(relay);
          if (key !== void 0 && pooledByKey.get(key) === relay) pooledByKey.delete(key);
        };
        return {
          register: (key, createRelay) => {
            let relay = pooledByKey.get(key);
            if (relay && checkClosed(relay)) {
              unpool(relay);
              leaseCounts.delete(relay);
              relay = void 0;
            }
            if (!relay) {
              relay = createRelay();
              pooledByKey.set(key, relay);
              relayKeys.set(relay, key);
            } else socketWakeFns.get(relay)?.();
            return relay;
          },
          lease: (relay, readyP) => {
            socketWakeFns.get(relay)?.();
            leaseCounts.set(relay, (leaseCounts.get(relay) ?? 0) + 1);
            const leasedP = Promise.resolve(readyP).then((r) => r);
            leasedP.catch(noOp2);
            const getInitialFailure = readyP[socketInitialFailureSymbol];
            if (typeof getInitialFailure === "function") Object.defineProperty(leasedP, socketInitialFailureSymbol, {
              value: getInitialFailure,
              enumerable: false,
              configurable: true
            });
            let released = false;
            relayLeaseReleases.set(leasedP, () => {
              if (released) return;
              released = true;
              const prev = leaseCounts.get(relay);
              if (!prev || prev <= 0) return;
              if (prev > 1) {
                leaseCounts.set(relay, prev - 1);
                return;
              }
              leaseCounts.delete(relay);
              unpool(relay);
              if (!closedRelays.has(relay) && !checkClosed(relay)) {
                closedRelays.add(relay);
                closeRelay?.(relay);
              }
            });
            return leasedP;
          },
          evict: unpool,
          getSockets: () => fromEntries([...pooledByKey.entries()].flatMap(([key, relay]) => {
            const socket = checkClosed(relay) ? void 0 : getSocket(relay);
            return socket ? [[key, socket]] : [];
          }))
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/data-limits.mjs
  var maxActionFrameBytes, maxBulkFrameBytes, maxRoomFrameBytes, pendingDataTimeoutMs, transferTimeoutMs;
  var init_data_limits = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/data-limits.mjs"() {
      maxActionFrameBytes = 16384;
      maxBulkFrameBytes = 65536;
      maxRoomFrameBytes = 17408;
      pendingDataTimeoutMs = 1e4;
      transferTimeoutMs = 12e4;
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/scale/crypto-frame.mjs
  var isPeerUsable, getPeerBufferedBytes, packOverlayBinary, unpackOverlayFrame, packOverlayControl, gossipEnvelopeOverheadBytes, descByteLengthCache, packGossipControlFrames, isValidOverlayMsgId, canonicalBroadcastHeader, canonicalUnicastHeader, canonicalLeaveHeader, buildOverlaySignedBytes, descriptorCanonicalPayload, verifyBase64Sig, signOverlayPayload, signPeerDescriptor, aesGcmParams, encryptUnicastPayload, decryptUnicastPayload;
  var init_crypto_frame = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/scale/crypto-frame.mjs"() {
      init_crypto();
      init_data_limits();
      init_identity();
      init_primitives();
      init_signed_record();
      init_utils();
      isPeerUsable = (peer) => Boolean(peer && !peer.isDead && peer.channel?.readyState !== "closed");
      getPeerBufferedBytes = (peer) => typeof peer?.channel?.bufferedAmount === "number" ? peer.channel.bufferedAmount : 0;
      packOverlayBinary = (kind, ttl, header, payload) => {
        const headerJson = toJson(header);
        const headerByteLen = utf8ByteLength(headerJson);
        const frame = new Uint8Array(5 + headerByteLen + payload.byteLength);
        frame[0] = 4;
        frame[1] = kind;
        frame[2] = ttl & 255;
        frame[3] = headerByteLen >>> 8 & 255;
        frame[4] = headerByteLen & 255;
        encodeBytesInto(headerJson, frame.subarray(5, 5 + headerByteLen));
        frame.set(payload, 5 + headerByteLen);
        return frame;
      };
      unpackOverlayFrame = (bytes) => {
        if (bytes.byteLength < 5 || bytes[0] !== 4) return null;
        const headerLen = bytes[3] << 8 | bytes[4];
        if (headerLen <= 0 || headerLen > 1024 || 5 + headerLen > bytes.byteLength) return null;
        try {
          const header = fromJson(decodeBytes(bytes.subarray(5, 5 + headerLen)));
          return isObj(header) ? [
            bytes[1],
            bytes[2],
            header,
            bytes.subarray(5 + headerLen)
          ] : null;
        } catch {
          return null;
        }
      };
      packOverlayControl = (msg) => {
        const body = encodeBytes(toJson(msg));
        const frame = new Uint8Array(2 + body.byteLength);
        frame[0] = 4;
        frame[1] = 1;
        frame.set(body, 2);
        return frame;
      };
      gossipEnvelopeOverheadBytes = 32;
      descByteLengthCache = /* @__PURE__ */ new WeakMap();
      packGossipControlFrames = (descriptors, maxFrameBytes = maxActionFrameBytes) => {
        if (!descriptors.length) return [];
        const frames = [];
        let currentDescs = [];
        let currentBytes = gossipEnvelopeOverheadBytes;
        for (const desc of descriptors) {
          let descBytes = descByteLengthCache.get(desc);
          if (descBytes === void 0) {
            descBytes = encodeBytes(toJson(desc)).byteLength;
            descByteLengthCache.set(desc, descBytes);
          }
          const addedBytes = (currentDescs.length > 0 ? 1 : 0) + descBytes;
          if (currentDescs.length > 0 && currentBytes + addedBytes > maxFrameBytes) {
            frames.push(packOverlayControl({
              t: "gossip",
              descriptors: currentDescs
            }));
            currentDescs = [desc];
            currentBytes = gossipEnvelopeOverheadBytes + descBytes;
          } else {
            currentDescs.push(desc);
            currentBytes += addedBytes;
          }
        }
        if (currentDescs.length > 0) frames.push(packOverlayControl({
          t: "gossip",
          descriptors: currentDescs
        }));
        return frames;
      };
      isValidOverlayMsgId = (msgId) => {
        if (!msgId.length || msgId.length > 128) return false;
        for (let i = 0; i < msgId.length; i++) {
          const code = msgId.charCodeAt(i);
          if (code <= 31 || code === 127) return false;
        }
        return true;
      };
      canonicalBroadcastHeader = (origin, msgId, seq, ts, appId, roomId) => canonTag("broadcast-v4", [
        appId,
        roomId,
        origin,
        seq,
        ts,
        msgId
      ]);
      canonicalUnicastHeader = (origin, dest, msgId, ivB64, seq, ts, appId, roomId) => canonTag("unicast-v4", [
        appId,
        roomId,
        origin,
        dest,
        seq,
        ts,
        msgId,
        ivB64
      ]);
      canonicalLeaveHeader = (leavingId, seq, appId, roomId) => canonTag("leave-v4", [
        appId,
        roomId,
        leavingId,
        seq
      ]);
      buildOverlaySignedBytes = (canonicalHeader, payload) => {
        const headerByteLen = utf8ByteLength(canonicalHeader);
        const combined = new Uint8Array(4 + headerByteLen + payload.byteLength);
        new DataView(combined.buffer).setUint32(0, headerByteLen);
        encodeBytesInto(canonicalHeader, combined.subarray(4, 4 + headerByteLen));
        combined.set(payload, 4 + headerByteLen);
        return combined;
      };
      descriptorCanonicalPayload = (d, appId, roomId) => canonTag("desc-v4", [
        appId,
        roomId,
        d.peerId,
        d.seq,
        d.pktSeq ?? 0,
        d.neighbors,
        d.signPubKey ?? null,
        d.encPubKey ?? null,
        d.roomAuth ?? null,
        d.cert?.sig ?? null,
        ...d.userId ? [
          d.userId,
          d.userPubKey ?? null,
          d.userProof ?? null
        ] : []
      ]);
      verifyBase64Sig = (sig, signedBytes, pubKey) => {
        if (!sig || !base64UrlRe.test(sig)) return false;
        try {
          return verifyWithP256(fromBase64Url(sig), signedBytes, pubKey);
        } catch {
          return false;
        }
      };
      signOverlayPayload = async (signPrivateKey, canonicalHeader, payload) => {
        const combined = buildOverlaySignedBytes(canonicalHeader, payload);
        return toBase64Url(await ecdsaSign(signPrivateKey, combined));
      };
      signPeerDescriptor = async (descriptor, id, appId, roomId, password, userIdentity) => {
        if (password) descriptor.roomAuth = await signRoomAuth(password, appId, roomId, descriptor.peerId, descriptor.seq);
        if (userIdentity) {
          descriptor.userId = userIdentity.userId;
          descriptor.userPubKey = jwkToCompactPub(userIdentity.signPubJwk);
          descriptor.userProof = await signUserEndpointProof(userIdentity, {
            appId,
            roomId,
            peerId: descriptor.peerId,
            peerPubJwk: id.signPubKey,
            seq: descriptor.seq
          });
        }
        const canonicalBytes = encodeBytes(descriptorCanonicalPayload(descriptor, appId, roomId));
        descriptor.sig = toBase64Url(await ecdsaSign(id.signPrivateKey, canonicalBytes));
        return descriptor;
      };
      aesGcmParams = (iv, canonicalHeader) => ({
        name: "AES-GCM",
        iv,
        additionalData: encodeBytes(canonicalHeader)
      });
      encryptUnicastPayload = async (aesKey, iv, canonicalHeader, plainPayload) => new Uint8Array(await crypto.subtle.encrypt(aesGcmParams(iv, canonicalHeader), aesKey, plainPayload));
      decryptUnicastPayload = async (aesKey, ivB64, canonicalHeader, ciphertext) => {
        if (ivB64.length !== 16 || !base64UrlRe.test(ivB64)) throw mkErr("invalid unicast iv");
        const iv = fromBase64Url(ivB64);
        if (iv.byteLength !== 12) throw mkErr("invalid unicast iv");
        return new Uint8Array(await crypto.subtle.decrypt(aesGcmParams(iv, canonicalHeader), aesKey, ciphertext));
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/action-wire.mjs
  var inlineKind, offerKind, chunkKind, acceptedKind, rejectedKind, cancelledKind, wideBulkFlag, inlineHeaderSize, offerHeaderSize, controlHeaderSize, chunkHeaderSize, minChunkSize, maxChunkSize, defaultMaxReceiveBytes, maxControlBufferedBytes, maxPendingTransfers, maxPendingPerPeer, maxDecisions, maxDecisionsPerPeer, maxPreListenerMessages, sizeLimitMsg, invalidPayloadMsg, textFormat, jsonFormat, binaryFormat, bulkPhaseClass, isBulkSettled, makeActionError, throwIfAborted, viewOf, buildControlPacket, startIdleTimer, decodeActionType, decideReceive, decodePayload, emitRxProgress, deliverPayload, createActionWireManager, inspectActionWireHeader;
  var init_action_wire = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/action-wire.mjs"() {
      init_primitives();
      init_data_limits();
      init_utils();
      inlineKind = 0;
      offerKind = 1;
      chunkKind = 2;
      acceptedKind = 3;
      rejectedKind = 4;
      cancelledKind = 5;
      wideBulkFlag = 64;
      inlineHeaderSize = 36;
      offerHeaderSize = 48;
      controlHeaderSize = 6;
      chunkHeaderSize = 14;
      minChunkSize = maxActionFrameBytes - chunkHeaderSize;
      maxChunkSize = maxBulkFrameBytes - chunkHeaderSize;
      defaultMaxReceiveBytes = 256 * 1024 ** 2;
      maxControlBufferedBytes = 1024 ** 2;
      maxPendingTransfers = 1024;
      maxPendingPerPeer = 64;
      maxDecisions = 128;
      maxDecisionsPerPeer = 8;
      maxPreListenerMessages = 32;
      sizeLimitMsg = "payload exceeds receiver size limit";
      invalidPayloadMsg = invalidActionMsg("payload");
      textFormat = 0;
      jsonFormat = 1;
      binaryFormat = 2;
      bulkPhaseClass = {
        pending: {
          waiting: true,
          reserved: false,
          active: false,
          admitted: false
        },
        deciding: {
          waiting: true,
          reserved: false,
          active: false,
          admitted: false
        },
        queued: {
          waiting: true,
          reserved: false,
          active: false,
          admitted: true
        },
        accepted: {
          waiting: false,
          reserved: true,
          active: true,
          admitted: true
        },
        receiving: {
          waiting: false,
          reserved: true,
          active: true,
          admitted: true
        },
        buffered: {
          waiting: false,
          reserved: true,
          active: false,
          admitted: true
        },
        closed: {
          waiting: false,
          reserved: false,
          active: false,
          admitted: false
        }
      };
      isBulkSettled = (s) => s.phase === "failed" || s.phase === "done";
      makeActionError = (kind, message) => {
        const error = Object.assign(mkErr(message), { kind });
        if (kind === "aborted") error.name = "AbortError";
        return error;
      };
      throwIfAborted = (signal) => {
        if (signal?.aborted) throw makeActionError("aborted", operationAbortedMsg);
      };
      viewOf = (bytes) => new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      buildControlPacket = (kind, id, size = controlHeaderSize) => {
        const bytes = new Uint8Array(size);
        bytes[0] = 3;
        bytes[1] = kind;
        viewOf(bytes).setUint32(2, id);
        return bytes;
      };
      startIdleTimer = (getLast, onTimeout, onReschedule) => {
        const tick = () => {
          const remaining = transferTimeoutMs - (Date.now() - getLast());
          if (remaining > 0) {
            const next = setTimeout(tick, remaining);
            unrefTimer(next);
            onReschedule(next);
          } else onTimeout();
        };
        const initial2 = setTimeout(tick, transferTimeoutMs);
        unrefTimer(initial2);
        return initial2;
      };
      decodeActionType = (frame) => decodeBytes(frame.subarray(2, 34)).replaceAll("\0", "");
      decideReceive = (decide, settle) => {
        let result;
        try {
          result = decide();
        } catch {
          return settle(false);
        }
        return typeof result === "boolean" ? settle(result) : Promise.resolve(result).then((value) => settle(value === true), () => settle(false));
      };
      decodePayload = (bytes, format, copy) => format === binaryFormat ? copy ? bytes.slice() : bytes : format === jsonFormat ? fromJson(decodeBytes(bytes)) : decodeBytes(bytes);
      emitRxProgress = (registration, value, peerId, metadata) => {
        try {
          registration.onProgress(value, peerId, metadata);
        } catch (error) {
          logErr("progress handler", error);
        }
      };
      deliverPayload = (registration, data, peerId, metadata) => {
        emitRxProgress(registration, 1, peerId, metadata);
        try {
          registration.receiver?.(data, peerId, metadata);
        } catch (error) {
          logActionHandlerErr(error);
        }
      };
      createActionWireManager = ({ resolveTransport, getPeerIds, canReceiveFromPeer, onPeerError, broadcastInline, checkAborted = throwIfAborted, onUnknownType, maxReceiveBytes = defaultMaxReceiveBytes }) => {
        if (!Number.isSafeInteger(maxReceiveBytes) || maxReceiveBytes <= 0) throw posSafeIntErr("maxReceiveBytes");
        const actions = /* @__PURE__ */ new Map();
        const rxActions = /* @__PURE__ */ new Map();
        const outgoing = /* @__PURE__ */ new Map();
        const outgoingInlineQueues = /* @__PURE__ */ new Map();
        const peers = /* @__PURE__ */ new Map();
        const preListenerQueues = /* @__PURE__ */ new Map();
        const waitingBulk = /* @__PURE__ */ new Set();
        const decisions = /* @__PURE__ */ new Map();
        const failedTransports = /* @__PURE__ */ new WeakSet();
        let preListenerSweepTimer = null;
        let nextTransferId = 0;
        let pendingCount = 0;
        let decisionCount = 0;
        let reservedBytes = 0;
        let draining = false;
        let drainDirty = false;
        const disconnectedTransferErr = () => makeActionError("disconnected", peerDisconnectedMsg);
        const invalidFrameMsg = invalidActionMsg("frame");
        const isCurrent = (transfer) => transfer.state.phase !== "closed";
        const payloadLimit = (registration) => Math.min(maxReceiveBytes, registration?.maxPayloadBytes ?? maxReceiveBytes);
        const markDrainDirty = () => {
          if (draining) drainDirty = true;
        };
        const failPeer = (peerId, reason, protocolViolation = true) => {
          const target = resolveTransport(peerId, true);
          if (target && !failedTransports.has(target)) {
            failedTransports.add(target);
            warn(`${reason}; disconnecting peer ${peerId}`);
            onPeerError(peerId, protocolViolation ? mkViolationErr(reason) : mkErr(reason));
          }
        };
        const sendControlFrame = (peerId, target, id, kind, reason = "") => {
          if (!target || !target.isOpen) return;
          const text = encodeBytes(reason).subarray(0, 200);
          const bytes = buildControlPacket(kind, id, controlHeaderSize + text.length);
          bytes.set(text, controlHeaderSize);
          try {
            if (target.bufferedAmount > maxControlBufferedBytes) throw mkErr("control send buffer is full");
            target.sendFrame(bytes, id);
          } catch {
            failPeer(peerId, "unable to send action control", false);
          }
        };
        const sendControl = (peerId, id, kind, reason = "") => {
          sendControlFrame(peerId, resolveTransport(peerId, true), id, kind, reason);
        };
        const notifyRejected = (message, reason, scope, bulkId) => {
          scope?.[3](reason);
          rxActions.get(message.type)?.onReject?.(message.peerId, message.metadata, reason);
          if (bulkId !== void 0) sendControl(message.peerId, bulkId, rejectedKind, reason);
        };
        const rotateWaitingForPeer = (peerId) => {
          for (const queued of Array.from(waitingBulk)) if (queued.message.peerId === peerId) {
            waitingBulk.delete(queued);
            waitingBulk.add(queued);
          }
        };
        const releaseDecisionSlot = (peerId) => {
          decisionCount--;
          const count = (decisions.get(peerId) ?? 1) - 1;
          if (count > 0) decisions.set(peerId, count);
          else decisions.delete(peerId);
        };
        const transitionBulk = (transfer, next) => {
          const from = bulkPhaseClass[transfer.state.phase];
          const to = bulkPhaseClass[next.phase];
          const { peerId, size } = transfer.message;
          const peer = peers.get(peerId);
          if (from.reserved !== to.reserved) {
            reservedBytes += to.reserved ? size : -size;
            if (!to.reserved) markDrainDirty();
          }
          if (from.waiting !== to.waiting) {
            if (to.waiting) waitingBulk.add(transfer);
            else waitingBulk.delete(transfer);
          }
          if (from.active !== to.active && peer) {
            if (to.active) peer.activeBulk = transfer;
            else if (peer.activeBulk === transfer) {
              peer.activeBulk = null;
              rotateWaitingForPeer(peerId);
            }
          }
          transfer.state = next;
          if (next.phase === "buffered") markDrainDirty();
        };
        const releaseTransfer = (transfer) => {
          if (transfer.state.phase === "closed") return false;
          const { peerId } = transfer.message;
          const peer = peers.get(peerId);
          transfer.unbindScopeAbort?.();
          transfer.unbindScopeAbort = null;
          transfer.timer = resetTimer(transfer.timer);
          const admissionController = transfer.controller;
          transfer.controller = null;
          if (transfer.kind === "inline") {
            transfer.state = { phase: "closed" };
            const queue = peer?.inlineQueues.get(transfer.queueKey);
            if (queue) {
              const idx = queue.indexOf(transfer);
              if (idx >= 0) queue.splice(idx, 1);
              if (!queue.length) peer.inlineQueues.delete(transfer.queueKey);
            }
          } else {
            peer?.bulkTransfers.delete(transfer.transferId);
            transitionBulk(transfer, { phase: "closed" });
          }
          if (peer) {
            peer.pendingCount--;
            pendingCount--;
            if (!peer.pendingCount) peers.delete(peerId);
          }
          admissionController?.abort();
          return true;
        };
        const rejectRx = (transfer, reason) => {
          if (!releaseTransfer(transfer)) return;
          notifyRejected(transfer.message, reason, transfer.scope, transfer.kind === "bulk" ? transfer.transferId : void 0);
        };
        const enterDeciding = (transfer) => {
          if (transfer.state.phase !== "pending") return null;
          const { peerId } = transfer.message;
          if (decisionCount >= maxDecisions || (decisions.get(peerId) ?? 0) >= maxDecisionsPerPeer) {
            rejectRx(transfer, "too many pending receive decisions");
            return null;
          }
          const controller = new AbortController();
          transfer.controller = controller;
          decisionCount++;
          decisions.set(peerId, (decisions.get(peerId) ?? 0) + 1);
          if (transfer.kind === "inline") transfer.state = {
            phase: "deciding",
            data: transfer.state.data
          };
          else transitionBulk(transfer, { phase: "deciding" });
          return controller;
        };
        const enterReady = (transfer) => {
          if (transfer.kind === "inline") switch (transfer.state.phase) {
            case "pending":
            case "deciding":
              transfer.state = {
                phase: "ready",
                data: transfer.state.data
              };
              return true;
            case "ready":
              return true;
            case "closed":
              return false;
            default:
              return unreachable(transfer.state);
          }
          switch (transfer.state.phase) {
            case "pending":
            case "deciding":
              transitionBulk(transfer, { phase: "queued" });
              return true;
            case "queued":
            case "accepted":
            case "receiving":
            case "buffered":
              return true;
            case "closed":
              return false;
            default:
              return unreachable(transfer.state);
          }
        };
        const acceptBulk = (transfer) => {
          if (transfer.state.phase !== "queued") return;
          const peer = peers.get(transfer.message.peerId);
          if (!peer || peer.activeBulk !== null || reservedBytes + transfer.message.size > maxReceiveBytes) return;
          transfer.lastSeenAt = Date.now();
          transitionBulk(transfer, { phase: "accepted" });
          sendControl(transfer.message.peerId, transfer.transferId, acceptedKind);
        };
        const beginReceivingChunks = (transfer) => {
          switch (transfer.state.phase) {
            case "receiving":
              return transfer.state;
            case "accepted": {
              const totalSize = transfer.message.size;
              try {
                const nextState = {
                  phase: "receiving",
                  data: new Uint8Array(totalSize),
                  seenChunks: new Uint8Array(Math.ceil(Math.ceil(totalSize / transfer.chunkSize) / 8)),
                  offset: 0
                };
                transitionBulk(transfer, nextState);
                return nextState;
              } catch {
                rejectRx(transfer, "unable to allocate receive buffer");
                drain();
                return null;
              }
            }
            case "pending":
            case "deciding":
            case "queued":
            case "buffered":
            case "closed":
              return null;
            default:
              return unreachable(transfer.state);
          }
        };
        const parkCompletedBulk = (transfer) => {
          if (transfer.state.phase !== "receiving") return;
          const { data } = transfer.state;
          transitionBulk(transfer, {
            phase: "buffered",
            data
          });
        };
        const isAdmittedTransfer = (transfer) => transfer.kind === "inline" ? transfer.state.phase === "ready" : bulkPhaseClass[transfer.state.phase].admitted;
        const admit = (transfer, registration) => {
          if (transfer.state.phase !== "pending") return isAdmittedTransfer(transfer);
          if (transfer.message.size > payloadLimit(registration)) {
            rejectRx(transfer, sizeLimitMsg);
            return false;
          }
          const receive = transfer.scope ? transfer.scope[2] : registration.receiveGate;
          if (!receive) {
            if (!registration.receiver) return false;
            return enterReady(transfer);
          }
          const controller = enterDeciding(transfer);
          if (!controller) return false;
          const { peerId } = transfer.message;
          let settled = false;
          const result = decideReceive(() => receive({
            byteLength: transfer.message.size,
            peerId,
            signal: controller.signal,
            ...transfer.message.metadata === void 0 ? {} : { metadata: transfer.message.metadata }
          }), (allow) => {
            if (!settled) {
              settled = true;
              releaseDecisionSlot(peerId);
            }
            if (transfer.state.phase !== "deciding") return false;
            if (allow) return enterReady(transfer);
            rejectRx(transfer, "payload rejected by receiver");
            return false;
          });
          if (typeof result === "boolean") return result;
          result.then(() => drain());
          return false;
        };
        const complete = (transfer, registration, bytes, copyBinary) => {
          let payload;
          try {
            payload = decodePayload(bytes, transfer.message.format, copyBinary);
          } catch {
            releaseTransfer(transfer);
            failPeer(transfer.message.peerId, invalidPayloadMsg);
            return;
          }
          releaseTransfer(transfer);
          deliverPayload(registration, payload, transfer.message.peerId, transfer.message.metadata);
        };
        const tryInline = (transfer) => {
          const registration = rxActions.get(transfer.message.type);
          if (!registration) return;
          if (transfer.state.phase === "pending" && !admit(transfer, registration)) return;
          if (transfer.state.phase !== "ready") return;
          if (registration.receiver) complete(transfer, registration, transfer.state.data, true);
          else if (!transfer.scope) {
            const { data } = transfer.state;
            const { lastSeenAt, message } = transfer;
            releaseTransfer(transfer);
            bufferPreListenerInline(message, data, true, true, lastSeenAt);
          }
        };
        const tryBulk = (transfer) => {
          const registration = rxActions.get(transfer.message.type);
          if (!registration) return;
          switch (transfer.state.phase) {
            case "pending":
              if (admit(transfer, registration) && registration.receiver) acceptBulk(transfer);
              return;
            case "queued":
              if (registration.receiver) acceptBulk(transfer);
              return;
            case "buffered":
              if (registration.receiver) complete(transfer, registration, transfer.state.data, false);
              return;
            case "deciding":
            case "accepted":
            case "receiving":
            case "closed":
              return;
            default:
              unreachable(transfer.state);
          }
        };
        const drainInline = (peerId, queueKey) => {
          const queue = peers.get(peerId)?.inlineQueues.get(queueKey);
          while (queue?.[0]) {
            const head = queue[0];
            tryInline(head);
            if (isCurrent(head)) break;
          }
        };
        const drain = () => {
          if (draining) {
            drainDirty = true;
            return;
          }
          draining = true;
          try {
            do {
              drainDirty = false;
              for (const transfer of waitingBulk) tryBulk(transfer);
              for (const [id, peer] of peers) {
                for (const transfer of peer.bulkTransfers.values()) if (transfer.state.phase === "buffered") tryBulk(transfer);
                for (const key of peer.inlineQueues.keys()) drainInline(id, key);
              }
            } while (drainDirty);
          } finally {
            draining = false;
            drainDirty = false;
          }
        };
        const ensurePreListenerSweepTimer = () => {
          if (!preListenerSweepTimer) {
            preListenerSweepTimer = setTimeout(sweepPreListenerQueues, pendingDataTimeoutMs);
            unrefTimer(preListenerSweepTimer);
          }
        };
        const sweepPreListenerQueues = () => {
          preListenerSweepTimer = resetTimer(preListenerSweepTimer);
          const now2 = Date.now();
          let hasRemaining = false;
          for (const [peerId, byType] of preListenerQueues) {
            for (const [type, ring] of byType) {
              while (ring.length > 0 && now2 - ring[0].receivedAt > 1e4) ring.shift();
              if (ring.length === 0) byType.delete(type);
              else hasRemaining = true;
            }
            if (byType.size === 0) preListenerQueues.delete(peerId);
          }
          if (hasRemaining) ensurePreListenerSweepTimer();
        };
        const bufferPreListenerInline = (message, dataSlice, admitted = false, alreadyOwned = false, receivedAt = Date.now()) => {
          const now2 = Date.now();
          let byType = preListenerQueues.get(message.peerId);
          if (!byType) {
            byType = /* @__PURE__ */ new Map();
            preListenerQueues.set(message.peerId, byType);
          }
          let ring = byType.get(message.type);
          if (!ring) {
            ring = [];
            byType.set(message.type, ring);
          }
          while (ring.length > 0 && now2 - ring[0].receivedAt > 1e4) ring.shift();
          if (ring.length >= maxPreListenerMessages) ring.shift();
          ring.push({
            admitted,
            message,
            data: alreadyOwned ? dataSlice : dataSlice.slice(),
            receivedAt
          });
          ensurePreListenerSweepTimer();
        };
        const createTransferBase = (message, scope) => ({
          message,
          scope,
          unbindScopeAbort: null,
          controller: null,
          lastSeenAt: Date.now(),
          timer: null
        });
        const ensureIdleTimer = (transfer) => {
          if (!isCurrent(transfer) || transfer.timer) return;
          transfer.timer = startIdleTimer(() => transfer.lastSeenAt, () => {
            rejectRx(transfer, "action transfer timed out");
            drain();
          }, (nextTimer) => {
            if (isCurrent(transfer)) transfer.timer = nextTimer;
            else clearTimeout(nextTimer);
          });
        };
        const enqueueTransfer = (transfer, deferTimer = false) => {
          const { peerId } = transfer.message;
          let peer = peers.get(peerId);
          if (pendingCount >= maxPendingTransfers || (peer?.pendingCount ?? 0) >= maxPendingPerPeer) {
            notifyRejected(transfer.message, "too many pending transfers", transfer.scope, transfer.kind === "bulk" ? transfer.transferId : void 0);
            return false;
          }
          if (!peer) {
            peer = {
              bulkTransfers: /* @__PURE__ */ new Map(),
              inlineQueues: /* @__PURE__ */ new Map(),
              activeBulk: null,
              pendingCount: 0
            };
            peers.set(peerId, peer);
          }
          peer.pendingCount++;
          pendingCount++;
          if (transfer.kind === "inline") {
            const queue = peer.inlineQueues.get(transfer.queueKey) ?? [];
            queue.push(transfer);
            peer.inlineQueues.set(transfer.queueKey, queue);
          } else {
            peer.bulkTransfers.set(transfer.transferId, transfer);
            transitionBulk(transfer, { phase: "pending" });
          }
          if (!deferTimer) ensureIdleTimer(transfer);
          if (transfer.scope) {
            const sig = transfer.scope[1];
            const cancel3 = () => {
              rejectRx(transfer, "receive cancelled");
              drain();
            };
            if (sig.aborted) {
              cancel3();
              return false;
            }
            const ac = new AbortController();
            sig.addEventListener("abort", cancel3, {
              once: true,
              signal: ac.signal
            });
            transfer.unbindScopeAbort = () => ac.abort();
          }
          return true;
        };
        const flushPreListenerType = (type, registration) => {
          const isFlushable = () => Boolean(registration.receiver || registration.receiveGate);
          if (!isFlushable()) return;
          const now2 = Date.now();
          for (const peerId of Array.from(preListenerQueues.keys())) {
            if (!isFlushable()) break;
            while (isFlushable()) {
              const byType = preListenerQueues.get(peerId);
              const ring = byType?.get(type);
              if (!ring || ring.length === 0) {
                if (byType) {
                  byType.delete(type);
                  if (byType.size === 0) preListenerQueues.delete(peerId);
                }
                break;
              }
              if (now2 - ring[0].receivedAt > 1e4) {
                ring.shift();
                continue;
              }
              if (ring[0].admitted && !registration.receiver) break;
              const entry = ring.shift();
              if (ring.length === 0) {
                byType.delete(type);
                if (byType.size === 0) preListenerQueues.delete(peerId);
              }
              if (entry.message.size > payloadLimit(registration)) {
                notifyRejected(entry.message, sizeLimitMsg);
                continue;
              }
              if (entry.admitted || registration.receiver && !registration.receiveGate && !peers.get(peerId)?.inlineQueues.has(type)) {
                let payload;
                try {
                  payload = decodePayload(entry.data, entry.message.format, false);
                } catch {
                  if (byType) {
                    byType.delete(type);
                    if (byType.size === 0) preListenerQueues.delete(peerId);
                  }
                  failPeer(peerId, invalidPayloadMsg);
                  break;
                }
                deliverPayload(registration, payload, peerId, entry.message.metadata);
              } else {
                const transfer = {
                  ...createTransferBase(entry.message),
                  kind: "inline",
                  queueKey: type,
                  state: {
                    phase: "pending",
                    data: entry.data
                  }
                };
                if (enqueueTransfer(transfer, true)) {
                  drainInline(peerId, type);
                  ensureIdleTimer(transfer);
                }
              }
            }
          }
        };
        const resolveAdmission = (message, bulkId) => {
          const registration = rxActions.get(message.type);
          if (!registration) {
            if (bulkId !== void 0) sendControl(message.peerId, bulkId, rejectedKind, "unregistered action");
            return null;
          }
          const scope = registration.receiveScope?.(message.peerId, message.metadata);
          if (scope === null || scope?.[1].aborted) {
            if (bulkId !== void 0) sendControl(message.peerId, bulkId, rejectedKind, "unexpected response");
            return null;
          }
          if (message.size > payloadLimit(registration)) {
            notifyRejected(message, sizeLimitMsg, scope, bulkId);
            return null;
          }
          return [registration, scope];
        };
        const clearPeer = (peerId) => {
          for (const transfer of outgoing.get(peerId)?.values() ?? []) transfer.fail(disconnectedTransferErr());
          outgoing.delete(peerId);
          outgoingInlineQueues.delete(peerId);
          preListenerQueues.delete(peerId);
          const peer = peers.get(peerId);
          if (peer) {
            for (const transfer of Array.from(peer.bulkTransfers.values())) releaseTransfer(transfer);
            for (const queue of Array.from(peer.inlineQueues.values())) queue.slice().forEach((transfer) => {
              releaseTransfer(transfer);
            });
          }
          drain();
        };
        const raceAbort = (p, signal) => new Promise((resolve, reject) => {
          const onAbort = () => {
            try {
              checkAborted(signal);
            } catch (err) {
              reject(err);
            }
          };
          if (signal.aborted) {
            onAbort();
            return;
          }
          const ac = new AbortController();
          signal.addEventListener("abort", onAbort, {
            once: true,
            signal: ac.signal
          });
          p.then(resolve, reject).finally(() => {
            ac.abort();
          });
        });
        const sendFrameToTransport = async (transport, bytes, check, signal, transferId, isOffer, initialDrain, onBeforeSend, onSendFailed) => {
          check();
          const drainRes = initialDrain ?? transport.waitForDrain(signal);
          if (drainRes !== true) {
            if (!await drainRes) {
              checkAborted(signal);
              throw makeActionError("disconnected", "data channel stopped draining");
            }
            check();
          }
          onBeforeSend?.();
          try {
            transport.sendFrame(bytes, transferId, isOffer);
          } catch {
            const err = disconnectedTransferErr();
            onSendFailed?.(err);
            throw err;
          }
        };
        const sendBulkToPeer = async (peerId, transport, offerFrame, transferId, source, size, metadata, progressCb, signal) => {
          const { promise: permission, resolve: acceptOffer, reject: rejectOffer } = Promise.withResolvers();
          permission.catch(noOp2);
          const transfers = outgoing.get(peerId) ?? /* @__PURE__ */ new Map();
          if (transfers.has(transferId)) throw mkErr("action transfer id in use");
          outgoing.set(peerId, transfers);
          const failTransfer = (error, fromReceiver = false, didSendOfferOverride) => {
            if (isBulkSettled(bulkState)) return;
            let didSendOffer = true;
            if (bulkState.phase === "offering") {
              didSendOffer = bulkState.sent;
              clearTimeout(bulkState.timer);
              bulkState = {
                phase: "failed",
                error,
                fromReceiver,
                didSendOffer: didSendOfferOverride ?? didSendOffer
              };
              rejectOffer(error);
              return;
            }
            bulkState = {
              phase: "failed",
              error,
              fromReceiver,
              didSendOffer: didSendOfferOverride ?? didSendOffer
            };
          };
          let bulkState = {
            phase: "offering",
            sent: false,
            timer: startIdleTimer(() => bulkState.phase === "offering" ? bulkState.lastSeen : 0, () => failTransfer(makeActionError("timeout", "action offer timed out")), (nextTimer) => {
              if (bulkState.phase === "offering") bulkState.timer = nextTimer;
              else clearTimeout(nextTimer);
            }),
            lastSeen: Date.now()
          };
          const currentBulkState = () => bulkState;
          const check = () => {
            if (bulkState.phase === "failed") throw bulkState.error;
            try {
              checkAborted(signal);
              if (!transport.isOpen) throw disconnectedTransferErr();
            } catch (err) {
              failTransfer(err);
              throw err;
            }
          };
          transfers.set(transferId, {
            accept: () => {
              if (bulkState.phase === "offering" && bulkState.sent) {
                clearTimeout(bulkState.timer);
                bulkState = { phase: "streaming" };
                acceptOffer();
                return true;
              }
              return false;
            },
            fail: (error, fromReceiver = false) => {
              failTransfer(error, fromReceiver);
            },
            touch: () => {
              if (bulkState.phase === "offering") bulkState.lastSeen = Date.now();
            }
          });
          const abortCleanup = signal ? new AbortController() : null;
          if (abortCleanup && signal) signal.addEventListener("abort", () => {
            try {
              checkAborted(signal);
            } catch (error) {
              failTransfer(error);
            }
          }, {
            once: true,
            signal: abortCleanup.signal
          });
          try {
            const useWideChunks = (transport.maxBulkFrameBytes ?? 16384) >= maxBulkFrameBytes;
            const txChunkSize = useWideChunks ? maxChunkSize : minChunkSize;
            let peerOfferFrame = offerFrame;
            if (useWideChunks) {
              peerOfferFrame = offerFrame.slice();
              peerOfferFrame[1] = peerOfferFrame[1] | wideBulkFlag;
            }
            await sendFrameToTransport(transport, peerOfferFrame, check, signal, transferId, true, void 0, () => {
              if (bulkState.phase === "offering") bulkState.sent = true;
            }, (err) => {
              failTransfer(err, false, false);
            });
            await permission;
            for (let offset = 0; offset < size; offset += txChunkSize) {
              check();
              const length = Math.min(txChunkSize, size - offset);
              const bytes = buildControlPacket(chunkKind, transferId, chunkHeaderSize + length);
              viewOf(bytes).setFloat64(controlHeaderSize, offset);
              bytes.set(source instanceof Uint8Array ? source.subarray(offset, offset + length) : new Uint8Array(await source.slice(offset, offset + length).arrayBuffer()), chunkHeaderSize);
              await sendFrameToTransport(transport, bytes, check, signal, transferId);
              transfers.forEach((t) => t.touch());
              progressCb?.((offset + length) / size, peerId, metadata);
            }
            check();
            if (currentBulkState().phase === "streaming") bulkState = { phase: "done" };
          } catch (error) {
            failTransfer(error);
            const failedState = currentBulkState();
            if (failedState.phase === "failed" && failedState.didSendOffer && !failedState.fromReceiver && transport.isOpen && transport.bufferedAmount <= maxControlBufferedBytes) sendControlFrame(peerId, transport, transferId, cancelledKind);
            throw failedState.phase === "failed" ? failedState.error : error;
          } finally {
            const finalState = currentBulkState();
            if (finalState.phase === "offering") clearTimeout(finalState.timer);
            abortCleanup?.abort();
            transfers.delete(transferId);
            if (!transfers.size && outgoing.get(peerId) === transfers) outgoing.delete(peerId);
          }
        };
        const handleControlOrChunk = (peerId, bytes, kind, view) => {
          if (bytes.length < controlHeaderSize || (kind === acceptedKind || kind === cancelledKind) && bytes.length !== controlHeaderSize || kind === rejectedKind && bytes.length > 206) {
            failPeer(peerId, invalidActionMsg("control"));
            return;
          }
          const id = view.getUint32(2);
          if (kind === acceptedKind) {
            const transfers = outgoing.get(peerId);
            if (transfers?.get(id)?.accept()) transfers.forEach((t) => t.touch());
            return;
          }
          if (kind === rejectedKind) {
            outgoing.get(peerId)?.get(id)?.fail(makeActionError("rejected", decodeBytes(bytes.subarray(controlHeaderSize))), true);
            return;
          }
          if (kind === cancelledKind) {
            const transfer2 = peers.get(peerId)?.bulkTransfers.get(id);
            if (transfer2) {
              releaseTransfer(transfer2);
              transfer2.scope?.[3]("response cancelled by sender");
            }
            drain();
            return;
          }
          const offset = bytes.length >= chunkHeaderSize ? view.getFloat64(controlHeaderSize) : NaN;
          const chunkData = bytes.subarray(chunkHeaderSize);
          const transfer = peers.get(peerId)?.bulkTransfers.get(id);
          if (!transfer) return;
          const totalSize = transfer.message.size;
          const rxChunkSize = transfer.chunkSize;
          if (!bulkPhaseClass[transfer.state.phase].active || !Number.isSafeInteger(offset) || offset < 0 || offset >= totalSize || offset % rxChunkSize !== 0 || !chunkData.length || chunkData.length !== Math.min(rxChunkSize, totalSize - offset)) {
            failPeer(peerId, invalidActionMsg("chunk"));
            return;
          }
          const rxState = beginReceivingChunks(transfer);
          if (!rxState) return;
          const chunkIdx = offset / rxChunkSize;
          const byteIdx = chunkIdx >>> 3;
          const bitMask = 1 << (chunkIdx & 7);
          if ((rxState.seenChunks[byteIdx] & bitMask) !== 0) {
            failPeer(peerId, invalidActionMsg("chunk"));
            return;
          }
          rxState.seenChunks[byteIdx] |= bitMask;
          rxState.data.set(chunkData, offset);
          rxState.offset += chunkData.length;
          const now2 = Date.now();
          transfer.lastSeenAt = now2;
          for (const queued of waitingBulk) if (queued.state.phase === "queued" && rxActions.get(queued.message.type)?.receiver) queued.lastSeenAt = now2;
          if (rxState.offset === totalSize) {
            const registration = rxActions.get(transfer.message.type);
            if (registration?.receiver) complete(transfer, registration, rxState.data, false);
            else parkCompletedBulk(transfer);
            drain();
          } else {
            const registration = rxActions.get(transfer.message.type);
            if (registration) emitRxProgress(registration, rxState.offset / totalSize, peerId, transfer.message.metadata);
          }
        };
        const makeWireAction = (type, options = {}) => {
          const sendToPending = Boolean(options.sendToPending);
          const receiveWhilePending = Boolean(options.receiveWhilePending);
          const { maxPayloadBytes, receiveScope } = options;
          const cached = actions.get(type);
          if (cached) {
            if (cached.sendToPending !== sendToPending || cached.receiveWhilePending !== receiveWhilePending || cached.maxPayloadBytes !== maxPayloadBytes || cached.receiveScope !== receiveScope) throw actionRedefinedErr(type);
            return cached.action;
          }
          const typeBytes = encodeBytes(type);
          if (!type || type.includes("\0") || typeBytes.length > 32) throw mkErr("action type must be 1\u201332 non-null UTF-8 bytes");
          const registration = {
            ...maxPayloadBytes === void 0 ? {} : { maxPayloadBytes },
            ...receiveScope ? { receiveScope } : {},
            receiver: null,
            receiveGate: null,
            onReject: null,
            onProgress: noOp2
          };
          rxActions.set(type, registration);
          const actionObj = {
            onMessage: (handler) => {
              registration.receiver = handler;
              flushPreListenerType(type, registration);
              drain();
            },
            onReceive: (handler) => {
              registration.receiveGate = handler;
              if (handler) flushPreListenerType(type, registration);
              drain();
            },
            onReject: (handler) => {
              registration.onReject = handler;
            },
            onProgress: (handler) => {
              registration.onProgress = handler;
            },
            send: async (data, targets, metadata, progressCb, signal) => {
              checkAborted(signal);
              if (data === void 0) throw mkErr("action data cannot be undefined");
              const [format, source] = toPayloadSource(data);
              const size = source instanceof Uint8Array ? source.byteLength : source.size;
              const metaJson = metadata === void 0 ? "" : toJson(metadata);
              const metaByteLen = metadata === void 0 ? 0 : utf8ByteLength(metaJson);
              if (metaByteLen > 16384 - offerHeaderSize) throw mkErr("action metadata is too large");
              const isSmall = inlineHeaderSize + metaByteLen + size <= maxActionFrameBytes;
              const transferId = isSmall ? 0 : nextTransferId++ >>> 0;
              const headerSize = isSmall ? inlineHeaderSize : offerHeaderSize;
              const startFrame = new Uint8Array(headerSize + metaByteLen + (isSmall ? size : 0));
              startFrame[0] = 3;
              startFrame[1] = (isSmall ? inlineKind : offerKind) | format << 4;
              startFrame.set(typeBytes, 2);
              const view = viewOf(startFrame);
              view.setUint16(34, metaByteLen);
              if (!isSmall) {
                view.setUint32(36, transferId);
                view.setFloat64(40, size);
              }
              if (metaByteLen > 0) encodeBytesInto(metaJson, startFrame.subarray(headerSize, headerSize + metaByteLen));
              if (isSmall) startFrame.set(source instanceof Uint8Array ? source : new Uint8Array(await source.arrayBuffer()), headerSize + metaByteLen);
              const isExplicitTarget = targets !== void 0 && targets !== null;
              if (!isExplicitTarget && isSmall && !sendToPending && broadcastInline) {
                const bcastResult = broadcastInline(startFrame, (peerId) => progressCb?.(1, peerId, metadata), signal);
                if (typeof bcastResult === "boolean" ? bcastResult : await bcastResult) return;
              }
              const rawIds = isExplicitTarget ? [targets].flat() : getPeerIds(sendToPending);
              const uniqueIds = [...new Set(rawIds)];
              if (isExplicitTarget && uniqueIds.length === 0) throw makeActionError("disconnected", "target peer list must not be empty");
              const resolvedTargets = [];
              for (const peerId of uniqueIds) {
                const transport = resolveTransport(peerId, sendToPending);
                if (!transport || !transport.isOpen) {
                  if (isExplicitTarget) throw makeActionError("disconnected", noActivePeerMsg(peerId));
                  continue;
                }
                resolvedTargets.push([peerId, transport]);
              }
              const pendingPromises = [];
              const pushPending = (p) => {
                p.catch(noOp2);
                pendingPromises.push(p);
              };
              for (const [peerId, transport] of resolvedTargets) if (isSmall) {
                checkAborted(signal);
                const prevQueue = outgoingInlineQueues.get(peerId);
                const drainRes = prevQueue ? void 0 : transport.waitForDrain(signal);
                if (drainRes === true) {
                  try {
                    transport.sendFrame(startFrame);
                  } catch {
                    throw disconnectedTransferErr();
                  }
                  progressCb?.(1, peerId, metadata);
                  continue;
                }
                const task = (async () => {
                  await prevQueue;
                  await sendFrameToTransport(transport, startFrame, () => {
                    checkAborted(signal);
                    if (!transport.isOpen) throw disconnectedTransferErr();
                  }, signal, void 0, void 0, drainRes);
                  progressCb?.(1, peerId, metadata);
                })();
                const tail = task.catch(noOp2).finally(() => {
                  if (outgoingInlineQueues.get(peerId) === tail) outgoingInlineQueues.delete(peerId);
                });
                outgoingInlineQueues.set(peerId, tail);
                pushPending(prevQueue && signal ? raceAbort(task, signal) : task);
              } else pushPending(sendBulkToPeer(peerId, transport, startFrame, transferId, source, size, metadata, progressCb, signal));
              if (pendingPromises.length > 0) await all(pendingPromises);
            }
          };
          actions.set(type, {
            sendToPending,
            receiveWhilePending,
            maxPayloadBytes,
            receiveScope,
            action: actionObj
          });
          return actionObj;
        };
        const handleData = (peerId, data) => {
          if (data.byteLength < 2 || data.byteLength > 65536) {
            failPeer(peerId, invalidFrameMsg);
            return;
          }
          const bytes = new Uint8Array(data);
          if (bytes[0] !== 3) {
            failPeer(peerId, "incompatible action protocol version");
            return;
          }
          const kind = bytes[1] & 15;
          const format = bytes[1] >>> 4 & 3;
          const flags = bytes[1] >>> 6;
          const view = viewOf(bytes);
          if (kind > cancelledKind || format > binaryFormat || flags > (kind === offerKind ? 1 : 0) || kind > offerKind && format !== textFormat || kind !== chunkKind && bytes.length > 16384) {
            failPeer(peerId, invalidFrameMsg);
            return;
          }
          if (kind >= chunkKind) {
            handleControlOrChunk(peerId, bytes, kind, view);
            return;
          }
          const headerSize = kind === inlineKind ? inlineHeaderSize : offerHeaderSize;
          if (bytes.length < headerSize) {
            failPeer(peerId, invalidActionMsg("header"));
            return;
          }
          const type = decodeActionType(bytes);
          let registered = actions.get(type);
          if (!registered && onUnknownType) {
            onUnknownType(type);
            registered = actions.get(type);
          }
          if (!canReceiveFromPeer(peerId, Boolean(registered?.receiveWhilePending))) return;
          const metaLength = view.getUint16(34);
          const payloadIndex = headerSize + metaLength;
          const size = kind === inlineKind ? bytes.length - payloadIndex : view.getFloat64(40);
          const transferId = kind === offerKind ? view.getUint32(36) : 0;
          if (!type || payloadIndex > bytes.length || !Number.isSafeInteger(size) || size < 0 || kind === offerKind && (size === 0 || payloadIndex !== bytes.length)) {
            failPeer(peerId, invalidActionMsg("proposal"));
            return;
          }
          let metadata;
          try {
            if (metaLength) metadata = fromJson(decodeBytes(bytes.subarray(headerSize, payloadIndex)));
          } catch {
            failPeer(peerId, invalidActionMsg("metadata"));
            return;
          }
          const message = {
            peerId,
            type,
            format,
            size,
            metadata
          };
          if (kind === inlineKind) {
            const dataSlice = bytes.subarray(payloadIndex);
            const resolved2 = resolveAdmission(message);
            if (!resolved2) return;
            const [registration, scope] = resolved2;
            const queueKey = scope ? `${type}\0${scope[0]}` : type;
            const hasGate = Boolean(scope ? scope[2] : registration.receiveGate);
            if (registration.receiver && !hasGate && !peers.get(peerId)?.inlineQueues.has(queueKey)) {
              let payload;
              try {
                payload = decodePayload(dataSlice, format, true);
              } catch {
                failPeer(peerId, invalidPayloadMsg);
                return;
              }
              deliverPayload(registration, payload, peerId, metadata);
              return;
            }
            if (!registration.receiver && !hasGate && !peers.get(peerId)?.inlineQueues.has(queueKey)) {
              bufferPreListenerInline(message, dataSlice);
              return;
            }
            const transfer2 = {
              ...createTransferBase(message, scope),
              kind: "inline",
              queueKey,
              state: {
                phase: "pending",
                data: dataSlice.slice()
              }
            };
            if (enqueueTransfer(transfer2, true)) {
              drainInline(peerId, queueKey);
              ensureIdleTimer(transfer2);
            }
            return;
          }
          if (peers.get(peerId)?.bulkTransfers.has(transferId)) {
            failPeer(peerId, "duplicate action offer");
            return;
          }
          const resolved = resolveAdmission(message, transferId);
          if (!resolved) return;
          const transfer = {
            ...createTransferBase(message, resolved[1]),
            kind: "bulk",
            transferId,
            chunkSize: flags === 1 ? maxChunkSize : minChunkSize,
            state: { phase: "closed" }
          };
          if (enqueueTransfer(transfer)) drain();
        };
        return {
          makeWireAction,
          handleData,
          clearPeer
        };
      };
      inspectActionWireHeader = (frame) => {
        if (frame.byteLength < inlineHeaderSize || frame[0] !== 3) return null;
        const kind = frame[1] & 15;
        if (kind !== inlineKind && kind !== offerKind) return null;
        const headerLen = kind === inlineKind ? inlineHeaderSize : offerHeaderSize;
        if (frame.byteLength < headerLen) return null;
        const type = decodeActionType(frame);
        if (!type) return null;
        const metaLen = viewOf(frame).getUint16(34);
        if (metaLen > 0 && headerLen + metaLen <= frame.byteLength) try {
          return {
            type,
            metadata: fromJson(decodeBytes(frame.subarray(headerLen, headerLen + metaLen)))
          };
        } catch {
          return { type };
        }
        return { type };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/peer-transport.mjs
  var backpressureWaitTimeoutMs, waitForBufferedAmountLow, destroyAfterFlush, createDirectPeerTransport;
  var init_peer_transport = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/peer-transport.mjs"() {
      init_primitives();
      init_data_limits();
      init_utils();
      backpressureWaitTimeoutMs = 1e4;
      waitForBufferedAmountLow = (channel, signal, timeoutMs = backpressureWaitTimeoutMs) => {
        if (signal?.aborted) return false;
        if (channel.readyState !== "open" || channel.bufferedAmount <= (channel.bufferedAmountLowThreshold ?? 0)) return channel.readyState === "open";
        return new Promise((res) => {
          let settled = false;
          let timeout = null;
          const abortCleanup = new AbortController();
          const onBufferLow = () => finish(true);
          const onCloseOrError = () => finish(false);
          const toggleChannel = (op) => {
            channel[op]("bufferedamountlow", onBufferLow);
            channel[op]("close", onCloseOrError);
            channel[op]("error", onCloseOrError);
          };
          const finish = (didDrain) => {
            if (settled) return;
            settled = true;
            toggleChannel("removeEventListener");
            abortCleanup.abort();
            timeout = resetTimer(timeout);
            res(didDrain);
          };
          timeout = setTimeout(() => finish(false), timeoutMs);
          unrefTimer(timeout);
          toggleChannel("addEventListener");
          signal?.addEventListener("abort", onCloseOrError, {
            once: true,
            signal: abortCleanup.signal
          });
          if (channel.readyState !== "open" || signal?.aborted) {
            finish(false);
            return;
          }
          if (channel.bufferedAmount <= (channel.bufferedAmountLowThreshold ?? 0)) finish(true);
        });
      };
      destroyAfterFlush = (peer, graceMs = 40, capMs = 150, onDone) => {
        if (peer.isDead) {
          onDone?.();
          return noOp2;
        }
        peer.setHandlers({
          connect: noOp2,
          data: noOp2,
          stream: noOp2,
          close: noOp2,
          error: noOp2
        });
        const channel = peer.channel;
        if (!channel || channel.readyState !== "open") {
          peer.destroy();
          onDone?.();
          return noOp2;
        }
        const hasEventTarget = typeof channel.addEventListener === "function";
        let state;
        const finish = () => {
          switch (state.phase) {
            case "done":
              return;
            case "grace-hold":
              resetTimer(state.graceTimer);
              resetTimer(state.capTimer);
              break;
            case "draining":
              resetTimer(state.capTimer);
              break;
            default:
              unreachable(state);
          }
          state = { phase: "done" };
          if (hasEventTarget) {
            channel.removeEventListener("bufferedamountlow", maybeFinish);
            channel.removeEventListener("close", finish);
            channel.removeEventListener("error", finish);
          }
          peer.destroy();
          onDone?.();
        };
        const isBufferDrained = () => channel.readyState !== "open" || typeof channel.bufferedAmount !== "number" || channel.bufferedAmount <= 0;
        const maybeFinish = () => {
          if (state.phase === "draining" && isBufferDrained()) finish();
        };
        const capTimer = setTimeout(finish, Math.max(graceMs, capMs));
        unrefTimer(capTimer);
        if (graceMs > 0) {
          const graceTimer = setTimeout(() => {
            if (state.phase === "grace-hold") {
              state = {
                phase: "draining",
                capTimer: state.capTimer
              };
              maybeFinish();
            }
          }, graceMs);
          unrefTimer(graceTimer);
          state = {
            phase: "grace-hold",
            graceTimer,
            capTimer
          };
        } else state = {
          phase: "draining",
          capTimer
        };
        if (hasEventTarget) {
          try {
            channel.bufferedAmountLowThreshold = 0;
          } catch {
          }
          channel.addEventListener("bufferedamountlow", maybeFinish);
          channel.addEventListener("close", finish);
          channel.addEventListener("error", finish);
        }
        if (graceMs <= 0) maybeFinish();
        return finish;
      };
      createDirectPeerTransport = (peer, isCurrent) => ({
        get isOpen() {
          const channelState = peer.channel?.readyState;
          return (!isCurrent || isCurrent()) && !peer.isDead && channelState !== "closing" && channelState !== "closed";
        },
        get bufferedAmount() {
          return typeof peer.channel?.bufferedAmount === "number" ? peer.channel.bufferedAmount : 0;
        },
        get maxBulkFrameBytes() {
          const sctpMax = peer.connection?.sctp?.maxMessageSize;
          return typeof sctpMax === "number" && Number.isFinite(sctpMax) && sctpMax >= 65536 ? maxBulkFrameBytes : maxActionFrameBytes;
        },
        sendFrame: (bytes) => {
          peer.sendData(bytes);
        },
        waitForDrain: (signal) => {
          if (signal?.aborted || isCurrent && !isCurrent() || peer.isDead) return false;
          if (!peer.channel) return true;
          return waitForBufferedAmountLow(peer.channel, signal);
        },
        close: () => peer.destroy()
      });
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/signal-handler.mjs
  var signalKeys, maxSignalMessageChars, maxSignalOfferIdChars, maxSignalSdpChars, maxSignalCandidateChars, maxTrackedSignalPeers, decryptErrDedupeTtlMs, signalPeerIdPattern, signalIdPattern, buildSignalAad, isValidSignalId, isValidSignalPeerId, isValidSignalOfferId, toPayload, getString, isPeerHandle, parseSignalEnvelope, hasTurnServer, isDeadConnState, getConnectedPeerHealth, offerPostAnswerTtlMs, offerTtl, offerIdSize, disconnectedPeerGraceMs, answeringTtlMs, isSlotAnnounceable, hasCandidateSender, clearRelaySlots, freezeRelayRetriesKeepSenders, clearOfferRelaySlot, clearOfferRelayIfReserved, hasLiveOutboundOffer, hasOutboundActivity, countPendingPeerConnections, isPeerStateIdle, prunePeerStates, counterAnnounceTimestamps, destroyAlive, resetAnsweringState, clearAnswering, markPeerConnected, detachConnectedPeer, clearConnectedPeer, resetOfferState, createPeerState, getState, createSignalHandler;
  var init_signal_handler = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/signal-handler.mjs"() {
      init_primitives();
      init_crypto();
      init_utils();
      signalKeys = [
        "offer",
        "answer",
        "candidate"
      ];
      maxSignalMessageChars = 131072;
      maxSignalOfferIdChars = 64;
      maxSignalSdpChars = 65536;
      maxSignalCandidateChars = 4096;
      maxTrackedSignalPeers = 256;
      decryptErrDedupeTtlMs = 6e4;
      signalPeerIdPattern = /^[0-9A-Za-z]{20}$/;
      signalIdPattern = /^[\w.~:!-]{1,64}$/;
      buildSignalAad = (type, peerId, offerId) => `${type}|${peerId}|${offerId}`;
      isValidSignalId = (value, maxLen) => typeof value === "string" && value.length > 0 && value.length <= maxLen && signalIdPattern.test(value);
      isValidSignalPeerId = (value) => typeof value === "string" && signalPeerIdPattern.test(value);
      isValidSignalOfferId = (value) => isValidSignalId(value, maxSignalOfferIdChars);
      toPayload = (msg) => {
        if (typeof msg === "string") {
          if (msg.length > maxSignalMessageChars) return null;
          try {
            const parsed = fromJson(msg);
            return isObj(parsed) ? parsed : null;
          } catch {
            return null;
          }
        }
        return isObj(msg) ? msg : null;
      };
      getString = (payload, key) => typeof payload[key] === "string" && payload[key] ? payload[key] : void 0;
      isPeerHandle = (value) => Boolean(value && typeof value === "object" && typeof value.signal === "function" && typeof value.destroy === "function" && typeof value.setHandlers === "function");
      parseSignalEnvelope = (msg) => {
        const payload = toPayload(msg);
        if (!payload) return null;
        const isRawString = typeof msg === "string";
        const hasSignalContent = signalKeys.some((k) => k in payload);
        if ("peerId" in payload && !isValidSignalPeerId(payload["peerId"]) || (hasSignalContent || payload["offerId"] !== void 0) && !isValidSignalOfferId(payload["offerId"]) || signalKeys.some((k) => {
          if (!(k in payload)) return false;
          const val = payload[k];
          return typeof val !== "string" || val === "" || val.length > (k === "candidate" ? maxSignalCandidateChars : maxSignalSdpChars);
        }) || "peer" in payload && (isRawString || payload["peer"] !== void 0 && !isPeerHandle(payload["peer"]))) return null;
        return [
          getString(payload, "peerId") ?? "",
          getString(payload, "offer"),
          getString(payload, "answer"),
          getString(payload, "candidate"),
          getString(payload, "offerId"),
          isPeerHandle(payload["peer"]) ? payload["peer"] : void 0
        ];
      };
      hasTurnServer = (config) => hasIceUrl([...config.turnConfig ?? [], ...config.rtcConfig?.iceServers ?? []], /^turns?:/i);
      isDeadConnState = (s) => s === "closed" || s === "failed";
      getConnectedPeerHealth = (peer) => {
        const { connection: pc, channel: ch } = peer;
        return peer.isDead || isDeadConnState(pc.connectionState) || isDeadConnState(pc.iceConnectionState) || ch?.readyState === "closing" || ch?.readyState === "closed" ? "stale" : !ch || ch.readyState !== "open" ? "transient" : "live";
      };
      offerPostAnswerTtlMs = 23333;
      offerTtl = 57333;
      offerIdSize = 12;
      disconnectedPeerGraceMs = 7533;
      answeringTtlMs = 23333;
      isSlotAnnounceable = (slot) => !slot || slot.phase === "exhausted";
      hasCandidateSender = (slot) => slot?.phase === "retrying" || slot?.phase === "exhausted";
      clearRelaySlots = (slots) => {
        for (let i = 0; i < slots.length; i++) {
          const slot = slots[i];
          if (slot?.phase === "retrying") resetTimer(slot.retryTimer);
          slots[i] = void 0;
        }
        slots.length = 0;
      };
      freezeRelayRetriesKeepSenders = (slots) => {
        for (let i = 0; i < slots.length; i++) {
          const slot = slots[i];
          if (!slot) continue;
          switch (slot.phase) {
            case "reserved":
              slots[i] = void 0;
              break;
            case "retrying":
              resetTimer(slot.retryTimer);
              slots[i] = {
                phase: "exhausted",
                sendCandidate: slot.sendCandidate
              };
              break;
            case "exhausted":
              break;
            default:
              unreachable(slot);
          }
        }
      };
      clearOfferRelaySlot = (state, relayId) => {
        const current = state.relaySlots[relayId];
        if (!current) return;
        if (current.phase === "retrying") resetTimer(current.retryTimer);
        state.relaySlots[relayId] = void 0;
      };
      clearOfferRelayIfReserved = (state, relayId) => {
        if (state?.relaySlots[relayId]?.phase === "reserved") state.relaySlots[relayId] = void 0;
      };
      hasLiveOutboundOffer = (state, peer, offerId) => (state.outbound.phase === "advertising" || state.outbound.phase === "answered") && (!peer || state.outbound.peer === peer) && (offerId === void 0 || state.outbound.offerId === offerId);
      hasOutboundActivity = (state) => {
        switch (state.outbound.phase) {
          case "idle":
            return state.relaySlots.some(Boolean);
          case "allocating":
          case "advertising":
          case "answered":
            return true;
          default:
            return unreachable(state.outbound);
        }
      };
      countPendingPeerConnections = (peerStates, excludePeerId) => {
        let count = 0;
        for (const [id, s] of peerStates) {
          if (id === excludePeerId || s.connection.phase === "connected") continue;
          if (s.outbound.phase === "allocating" || hasLiveOutboundOffer(s) && !s.outbound.peer.isDead) count++;
          if (s.inbound.phase === "answering" && !s.inbound.peer.isDead) count++;
        }
        return count;
      };
      isPeerStateIdle = (s) => s.connection.phase === "disconnected" && s.inbound.phase === "idle" && !hasOutboundActivity(s);
      prunePeerStates = (peerStates) => {
        for (const [peerId, s] of peerStates) if (isPeerStateIdle(s)) peerStates.delete(peerId);
      };
      counterAnnounceTimestamps = /* @__PURE__ */ new WeakMap();
      destroyAlive = (peer) => {
        if (peer && !peer.isDead) peer.destroy();
      };
      resetAnsweringState = (state) => {
        counterAnnounceTimestamps.delete(state);
        if (state.inbound.phase === "answering") resetTimer(state.inbound.expiryTimer);
        state.inbound = { phase: "idle" };
      };
      clearAnswering = (state, peer) => {
        if (state.inbound.phase === "answering" && state.inbound.peer === peer) {
          resetAnsweringState(state);
          if (state.connectedPeer !== peer) destroyAlive(peer);
        }
      };
      markPeerConnected = (state, physical) => {
        if (state.inbound.phase === "answering" && state.inbound.peer !== physical) destroyAlive(state.inbound.peer);
        resetAnsweringState(state);
        state.connection = {
          phase: "connected",
          peer: physical,
          unhealthySince: null
        };
      };
      detachConnectedPeer = (state, physical) => {
        if (state?.connection.phase === "connected" && state.connection.peer === physical) state.connection = { phase: "disconnected" };
      };
      clearConnectedPeer = (state) => {
        if (state.connection.phase !== "connected") return;
        const { peer } = state.connection;
        state.connection = { phase: "disconnected" };
        destroyAlive(peer);
      };
      resetOfferState = (state) => {
        counterAnnounceTimestamps.delete(state);
        clearRelaySlots(state.relaySlots);
        switch (state.outbound.phase) {
          case "idle":
          case "allocating":
            break;
          case "advertising":
          case "answered":
            resetTimer(state.outbound.expiryTimer);
            if (state.outbound.peer !== state.connectedPeer) destroyAlive(state.outbound.peer);
            break;
          default:
            unreachable(state.outbound);
        }
        state.outbound = { phase: "idle" };
        state.didReportFailure = false;
      };
      createPeerState = () => ({
        outbound: { phase: "idle" },
        inbound: { phase: "idle" },
        connection: { phase: "disconnected" },
        relaySlots: [],
        didReportFailure: false,
        get offerPeer() {
          return hasLiveOutboundOffer(this) ? this.outbound.peer : null;
        },
        get answeringPeer() {
          return this.inbound.phase === "answering" ? this.inbound.peer : null;
        },
        get connectedPeer() {
          return this.connection.phase === "connected" ? this.connection.peer : null;
        }
      });
      getState = (peerStates, peerId) => {
        const existing = peerStates.get(peerId);
        if (existing) return existing;
        if (peerStates.size >= maxTrackedSignalPeers) {
          let evictKey;
          let fallbackKey;
          for (const [k, s] of peerStates) {
            if (isPeerStateIdle(s)) {
              evictKey = k;
              break;
            }
            if (fallbackKey === void 0 && s.connection.phase === "disconnected") fallbackKey = k;
          }
          const targetKey = evictKey ?? fallbackKey;
          if (targetKey !== void 0) {
            const evicted = peerStates.get(targetKey);
            if (evicted) {
              destroyAlive(evicted.answeringPeer);
              resetOfferState(evicted);
              resetAnsweringState(evicted);
            }
            peerStates.delete(targetKey);
          }
        }
        const created = createPeerState();
        peerStates.set(peerId, created);
        return created;
      };
      createSignalHandler = (ctx) => {
        const { appId, getRoomId, config, peerStates, getRootTopicPlaintext, rootTopicP, selfTopicP, toPlain, toCipher, isLeaving, onError, checkoutOffers, claimLeasedOffer, reclaimLeasedOffer, encryptOffer, initPeer: initPeerFn, connectPeer, disconnectPeer, announceIntervals, announceIntervalMs: announceIntervalMs2, getSelfIdNow, selfIdP, onPeerDiscovered, shouldConnectPeer } = ctx;
        const relaySignalPeers = [];
        const recentDecryptErrors = createBoundedCache(512);
        const dialBackoffs = createBoundedCache(512);
        const inFlightOfferDecrypts = /* @__PURE__ */ new Map();
        const getSelfId = () => selfIdP;
        const peerTopicOf = (peerId) => hashTopic(topicPath(getRootTopicPlaintext(), peerId));
        const atPendingCap = (peerId) => countPendingPeerConnections(peerStates, peerId) >= 64;
        const reportSdpFailure = (state, peerId) => {
          if (isLeaving() || state.connection.phase === "connected" || state.didReportFailure) return;
          state.didReportFailure = true;
          const turnConfigured = hasTurnServer(config);
          onError?.({
            code: "peer-connect-failed",
            peerId,
            turnConfigured,
            message: `could not connect to peer ${peerId} after exchanging SDP; ${turnConfigured ? "verify TURN server URLs and credentials" : "configure TURN via turnConfig or rtcConfig.iceServers"}`,
            appId,
            roomId: getRoomId()
          });
        };
        const reportDecryptErr = (peerId, stage, cause) => {
          const key = `${peerId}:${stage}`;
          const now2 = Date.now();
          const prev = recentDecryptErrors.get(key);
          if (prev !== void 0 && now2 - prev < decryptErrDedupeTtlMs) return;
          recentDecryptErrors.set(key, now2);
          onError?.({
            code: "decrypt-failed",
            peerId,
            stage,
            message: `failed to decrypt ${stage} (incorrect password or corrupted signal)`,
            appId,
            roomId: getRoomId(),
            cause
          });
        };
        const createAnsweringExpiryTimer = (peerId, peer) => {
          const timer2 = setTimeout(() => {
            const current = peerStates.get(peerId);
            if (!current || current.connection.phase === "connected" || current.inbound.phase !== "answering" || current.inbound.peer !== peer) return;
            if (current.inbound.didSendAnswer) reportSdpFailure(current, peerId);
            clearAnswering(current, peer);
            prunePeerStates(peerStates);
          }, answeringTtlMs);
          unrefTimer(timer2);
          return timer2;
        };
        const createOfferExpiryTimer = (peerId, offerId, ttlMs = offerTtl) => {
          const timer2 = setTimeout(() => {
            const current = peerStates.get(peerId);
            if (!current || current.connection.phase === "connected" || !hasLiveOutboundOffer(current, void 0, offerId)) return;
            if (current.outbound.phase === "answered") reportSdpFailure(current, peerId);
            resetOfferState(current);
            prunePeerStates(peerStates);
          }, ttlMs);
          unrefTimer(timer2);
          return timer2;
        };
        const bindOfferPeerHandlers = (state, peerId, peer, onSignal) => {
          const onClosedOrError = () => {
            if (state.offerPeer === peer && state.connection.phase !== "connected") {
              if (state.outbound.phase === "answered") reportSdpFailure(state, peerId);
              resetOfferState(state);
            }
            disconnectPeer(peer, peerId);
            prunePeerStates(peerStates);
          };
          peer.setHandlers({
            connect: () => {
              dialBackoffs.delete(peerId);
              connectPeer(peer, peerId);
            },
            ...onSignal ? { signal: onSignal } : {},
            close: onClosedOrError,
            error: onClosedOrError
          });
        };
        const ensureOffer = (state, peerId) => {
          switch (state.outbound.phase) {
            case "advertising":
              return Promise.resolve([
                state.outbound.peer,
                state.outbound.offerSdp,
                state.outbound.offerId
              ]);
            case "allocating":
              return state.outbound.promise;
            case "answered":
              return Promise.resolve(null);
            case "idle":
              break;
            default:
              return unreachable(state.outbound);
          }
          if (atPendingCap(peerId)) return Promise.resolve(null);
          const isAllocCanceled = () => isLeaving() || state.outbound.phase !== "allocating" || state.outbound.promise !== pending;
          const allocateOffer = async () => {
            const localSelfId = getSelfIdNow() ?? await getSelfId();
            let firstOffer;
            try {
              firstOffer = (await checkoutOffers(1, false, (peer2, oid) => encryptOffer(peer2, localSelfId, oid), offerIdSize))[0];
            } catch (error) {
              if (isAllocCanceled()) return null;
              throw error;
            }
            if (!firstOffer) {
              if (isAllocCanceled()) return null;
              throw mkErr("failed to allocate offer peer");
            }
            const { peer, offer } = firstOffer;
            const offerId = firstOffer.offerId || genId(offerIdSize);
            if (isAllocCanceled()) {
              peer.destroy();
              return null;
            }
            const bufferedCandidates = [];
            const expiryTimer = createOfferExpiryTimer(peerId, offerId);
            state.didReportFailure = false;
            state.outbound = {
              phase: "advertising",
              peer,
              offerId,
              offerSdp: offer,
              expiryTimer,
              bufferedCandidates
            };
            bindOfferPeerHandlers(state, peerId, peer, (signal) => {
              if (state.connection.phase !== "connected" && hasLiveOutboundOffer(state, peer, offerId)) {
                state.outbound.bufferedCandidates.push(signal);
                for (const slot of state.relaySlots) if (hasCandidateSender(slot)) slot.sendCandidate(signal);
              }
            });
            return [
              peer,
              offer,
              offerId
            ];
          };
          const pending = allocateOffer().finally(() => {
            if (state.outbound.phase === "allocating" && state.outbound.promise === pending) state.outbound = { phase: "idle" };
          });
          state.outbound = {
            phase: "allocating",
            promise: pending
          };
          return pending;
        };
        const transitionOutboundToAnswered = (state, peerId, peer, offerId) => {
          let bufferedCandidates = [];
          if (hasLiveOutboundOffer(state)) {
            resetTimer(state.outbound.expiryTimer);
            if (state.outbound.peer === peer && state.outbound.offerId === offerId) {
              bufferedCandidates = state.outbound.bufferedCandidates;
              freezeRelayRetriesKeepSenders(state.relaySlots);
            } else {
              clearRelaySlots(state.relaySlots);
              if (state.connectedPeer !== state.outbound.peer) destroyAlive(state.outbound.peer);
            }
          } else clearRelaySlots(state.relaySlots);
          state.outbound = {
            phase: "answered",
            peer,
            offerId,
            expiryTimer: createOfferExpiryTimer(peerId, offerId, offerPostAnswerTtlMs),
            bufferedCandidates
          };
        };
        const handleAnnouncement = async (relayId, peerId, signalPeer, retryAttempt = 0) => {
          const state = peerStates.get(peerId);
          if (!state || state.connection.phase === "connected" || state.inbound.phase !== "idle" || state.outbound.phase === "answered") {
            clearOfferRelayIfReserved(state, relayId);
            return;
          }
          if (state.relaySlots[relayId]?.phase !== "reserved") return;
          let peerTopic;
          let offerInfo;
          let localSelfId;
          try {
            [peerTopic, offerInfo, localSelfId] = await all([
              peerTopicOf(peerId),
              ensureOffer(state, peerId),
              getSelfId()
            ]);
          } catch (err) {
            clearOfferRelayIfReserved(state, relayId);
            prunePeerStates(peerStates);
            throw err;
          }
          if (!offerInfo) {
            clearOfferRelayIfReserved(state, relayId);
            return;
          }
          if (isLeaving()) {
            resetOfferState(state);
            return;
          }
          const isStateConnected = (s) => s.connection.phase === "connected";
          if (isStateConnected(state) || state.inbound.phase !== "idle" || state.outbound.phase !== "advertising" || state.relaySlots[relayId]?.phase !== "reserved") {
            clearOfferRelayIfReserved(state, relayId);
            return;
          }
          const [offerPeer, offerSdp, offerId] = offerInfo;
          const sendCandidate = (signal) => {
            if (isLeaving() || state.connection.phase === "connected" || !hasLiveOutboundOffer(state, offerPeer, offerId) || signal.type !== "candidate") return;
            toCipher(signal, localSelfId, offerId).then((enc) => {
              if (!isLeaving() && state.connection.phase !== "connected" && hasLiveOutboundOffer(state, offerPeer, offerId)) signalPeer(peerTopic, toJson({
                peerId: localSelfId,
                offerId,
                candidate: enc.sdp
              }));
            }).catch(noOp2);
          };
          const retryTimer = setTimeout(() => {
            if (retryAttempt >= 2 || isLeaving() || state.connection.phase === "connected" || state.inbound.phase !== "idle" || state.outbound.phase !== "advertising" || state.outbound.peer !== offerPeer || state.outbound.offerId !== offerId) {
              const cur = peerStates.get(peerId);
              if (cur && cur.connection.phase !== "connected") {
                if (retryAttempt >= 2 && hasLiveOutboundOffer(cur, offerPeer, offerId)) cur.relaySlots[relayId] = {
                  phase: "exhausted",
                  sendCandidate
                };
                else clearOfferRelaySlot(cur, relayId);
                prunePeerStates(peerStates);
              }
              return;
            }
            state.relaySlots[relayId] = { phase: "reserved" };
            handleAnnouncement(relayId, peerId, signalPeer, retryAttempt + 1).catch((err) => {
              if (!isLeaving()) logErr("signal", err);
            });
          }, retryAttempt === 0 && announceIntervals[relayId] === void 0 ? 2e3 : (announceIntervals[relayId] ?? announceIntervalMs2) * 0.9);
          unrefTimer(retryTimer);
          signalPeer(peerTopic, toJson({
            peerId: localSelfId,
            offerId,
            offer: offerSdp
          }));
          state.relaySlots[relayId] = {
            phase: "retrying",
            retryTimer,
            sendCandidate
          };
          state.outbound.bufferedCandidates.forEach(sendCandidate);
        };
        const replayExistingAnswerIfMatch = async (state, relayId, peerId, offer, offerId, signalPeer) => {
          if (state.inbound.phase !== "answering" || state.inbound.peer.isDead || state.inbound.replay.offer !== offer || state.inbound.replay.offerId !== offerId) return;
          const { replay } = state.inbound;
          const lastSentAt = replay.lastSentAt[relayId];
          if (lastSentAt !== void 0 && Date.now() - lastSentAt < 1e3) return;
          replay.lastSentAt[relayId] = Date.now();
          const peerTopic = await peerTopicOf(peerId);
          if (!isLeaving() && state.connection.phase !== "connected" && state.inbound.phase === "answering" && state.inbound.replay === replay) {
            const send = (message) => {
              signalPeer(peerTopic, message);
            };
            replay.relays[relayId] = send;
            replay.messages.forEach(send);
          }
        };
        const decryptOfferDeduped = (peerId, offer, offerId) => {
          const key = `${peerId}|${offerId}|${offer}`;
          const existing = inFlightOfferDecrypts.get(key);
          if (existing) return existing;
          const task = toPlain({
            type: "offer",
            sdp: offer
          }, peerId, offerId).catch((err) => {
            reportDecryptErr(peerId, "offer", err);
            return null;
          }).finally(() => {
            inFlightOfferDecrypts.delete(key);
          });
          inFlightOfferDecrypts.set(key, task);
          return task;
        };
        const handleOffer = async (relayId, peerId, offer, offerId, signalPeer) => {
          if (!offerId) return;
          const localSelfId = getSelfIdNow() ?? await getSelfId();
          if (shouldConnectPeer && !shouldConnectPeer(peerId, "inbound")) return;
          const existingState = peerStates.get(peerId);
          if (existingState && (existingState.inbound.phase === "answering" || existingState.outbound.phase === "answered")) return replayExistingAnswerIfMatch(existingState, relayId, peerId, offer, offerId, signalPeer);
          if (existingState && hasOutboundActivity(existingState) && localSelfId < peerId) return;
          if (atPendingCap(peerId)) return;
          const plainOffer = await decryptOfferDeduped(peerId, offer, offerId);
          if (!plainOffer || isLeaving()) return;
          const state = getState(peerStates, peerId);
          if (state.connection.phase === "connected") return;
          if (state.inbound.phase === "answering" || state.outbound.phase === "answered") return replayExistingAnswerIfMatch(state, relayId, peerId, offer, offerId, signalPeer);
          if (hasOutboundActivity(state)) {
            if (localSelfId < peerId) return;
            resetOfferState(state);
          }
          if (atPendingCap(peerId)) {
            prunePeerStates(peerStates);
            return;
          }
          const answerPeer = initPeerFn(false, config);
          const replay = {
            offer,
            offerId,
            messages: [],
            lastSentAt: [],
            relays: []
          };
          replay.lastSentAt[relayId] = Date.now();
          const expiryTimer = createAnsweringExpiryTimer(peerId, answerPeer);
          let preAnswerCandidates = [];
          state.didReportFailure = false;
          state.inbound = {
            phase: "answering",
            peer: answerPeer,
            offerId,
            expiryTimer,
            didSendAnswer: false,
            replay
          };
          const isActiveAnswering = (s) => !isLeaving() && s.inbound.phase === "answering" && s.inbound.peer === answerPeer && !answerPeer.isDead;
          const onClosedOrError = () => {
            if (state.inbound.phase === "answering" && state.inbound.peer === answerPeer && state.connection.phase !== "connected" && state.inbound.didSendAnswer) reportSdpFailure(state, peerId);
            clearAnswering(state, answerPeer);
            disconnectPeer(answerPeer, peerId);
            prunePeerStates(peerStates);
          };
          answerPeer.setHandlers({
            connect: () => {
              dialBackoffs.delete(peerId);
              connectPeer(answerPeer, peerId);
            },
            close: onClosedOrError,
            error: onClosedOrError
          });
          if (answerPeer.isDead) {
            clearAnswering(state, answerPeer);
            prunePeerStates(peerStates);
            return;
          }
          const peerTopic = await peerTopicOf(peerId);
          if (!isActiveAnswering(state) || state.inbound.replay !== replay) return;
          replay.relays[relayId] = (message) => {
            signalPeer(peerTopic, message);
          };
          let publishQueue = Promise.resolve();
          const enqueueEncryptedPublish = (signal) => {
            publishQueue = publishQueue.then(async () => {
              const enc = await toCipher(signal, localSelfId, offerId);
              if (!isActiveAnswering(state)) return;
              const isAnswer = signal.type === "answer";
              const message = toJson({
                peerId: localSelfId,
                offerId,
                ...isAnswer ? { answer: enc.sdp } : { candidate: enc.sdp }
              });
              const now2 = Date.now();
              replay.messages.push(message);
              replay.relays.forEach((send, id) => {
                if (send) {
                  replay.lastSentAt[id] = now2;
                  send(message);
                }
              });
              if (isAnswer && preAnswerCandidates) {
                state.inbound.didSendAnswer = true;
                const queued = preAnswerCandidates;
                preAnswerCandidates = null;
                queued.forEach(enqueueEncryptedPublish);
              }
            }).catch(noOp2);
          };
          answerPeer.setHandlers({ signal: (signal) => {
            if (!isActiveAnswering(state) || signal.type !== "answer" && signal.type !== "candidate") return;
            if (signal.type === "candidate" && preAnswerCandidates) preAnswerCandidates.push(signal);
            else enqueueEncryptedPublish(signal);
          } });
          await answerPeer.signal(plainOffer);
        };
        const handleCandidate = async (peerId, candidate, offerId, peer) => {
          if (!offerId) return;
          const state = peerStates.get(peerId);
          if (!peer && !state?.offerPeer && !state?.answeringPeer) return;
          let plainCandidate;
          try {
            plainCandidate = await toPlain({
              type: candidateType,
              sdp: candidate
            }, peerId, offerId);
          } catch {
            return;
          }
          const currentState = peerStates.get(peerId);
          const targetPeer = peer && !peer.isDead ? peer : currentState && hasLiveOutboundOffer(currentState, void 0, offerId) ? currentState.outbound.peer : currentState?.inbound.phase === "answering" && currentState.inbound.offerId === offerId ? currentState.inbound.peer : null;
          if (targetPeer && !targetPeer.isDead) targetPeer.signal(plainCandidate);
        };
        const handleAnswer = async (peerId, answer, offerId, peer) => {
          if (!offerId) return;
          if (shouldConnectPeer && !shouldConnectPeer(peerId, peer ? "outbound" : "inbound")) {
            if (peer) {
              reclaimLeasedOffer(peer);
              destroyAlive(peer);
            } else {
              const currentState = peerStates.get(peerId);
              if (currentState && hasLiveOutboundOffer(currentState, void 0, offerId)) resetOfferState(currentState);
            }
            return;
          }
          const localSelfId = getSelfIdNow() ?? await getSelfId();
          let plainAnswer;
          try {
            plainAnswer = await toPlain({
              type: "answer",
              sdp: answer
            }, peerId, offerId);
          } catch (err) {
            if (peer) {
              reclaimLeasedOffer(peer);
              destroyAlive(peer);
            }
            reportDecryptErr(peerId, "answer", err);
            return;
          }
          if (peer) {
            if (!claimLeasedOffer(peer) || peer.isDead) {
              destroyAlive(peer);
              return;
            }
            const state2 = getState(peerStates, peerId);
            if (state2.connection.phase === "connected" || state2.outbound.phase === "answered" || state2.inbound.phase === "answering" && !state2.inbound.peer.isDead && localSelfId > peerId) {
              peer.destroy();
              return;
            }
            if (state2.inbound.phase === "answering") clearAnswering(state2, state2.inbound.peer);
            resetOfferState(state2);
            transitionOutboundToAnswered(state2, peerId, peer, offerId);
            bindOfferPeerHandlers(state2, peerId, peer);
            peer.signal(plainAnswer);
            return;
          }
          const state = peerStates.get(peerId);
          if (!state || state.outbound.phase !== "advertising" || state.outbound.offerId !== offerId || state.outbound.peer.isDead) return;
          const offerPeer = state.outbound.peer;
          transitionOutboundToAnswered(state, peerId, offerPeer, offerId);
          offerPeer.signal(plainAnswer);
        };
        const sendDirectPing = (peerId, localSelfId, state, signalPeer) => peerTopicOf(peerId).then((peerSelfTopic) => {
          if (!isLeaving() && state.connection.phase !== "connected" && state.inbound.phase === "idle" && state.outbound.phase !== "answered") signalPeer(peerSelfTopic, toJson({ peerId: localSelfId }));
        });
        return {
          handleMessage: (relayId) => async (topic, msg, signalPeer) => {
            try {
              if (isLeaving()) return;
              relaySignalPeers[relayId] = signalPeer;
              const parsed = parseSignalEnvelope(msg);
              if (!parsed) return;
              const [peerId, offer, answer, candidate, offerId, peer] = parsed;
              const knownSelfId = getSelfIdNow();
              if (!peerId || knownSelfId && peerId === knownSelfId) return;
              const [rootTopic, selfTopic, localSelfId] = await all([
                rootTopicP,
                selfTopicP,
                getSelfId()
              ]);
              if (peerId === localSelfId || isLeaving() || topic !== rootTopic && topic !== selfTopic) return;
              onPeerDiscovered?.(peerId, relayId, signalPeer);
              const state = peerStates.get(peerId);
              if (state?.connection.phase === "connected") {
                const health = getConnectedPeerHealth(state.connection.peer);
                if (health === "live") {
                  state.connection.unhealthySince = null;
                  return;
                }
                if (health === "stale") clearConnectedPeer(state);
                else {
                  const nowMs = Date.now();
                  if (nowMs - (state.connection.unhealthySince ??= nowMs) < disconnectedPeerGraceMs) return;
                  clearConnectedPeer(state);
                }
              }
              if (!offer && !answer && !candidate) {
                if (shouldConnectPeer && !shouldConnectPeer(peerId, "outbound") || !peerStates.has(peerId) && atPendingCap(peerId)) return;
                const announceState = getState(peerStates, peerId);
                if (announceState.inbound.phase !== "idle" || announceState.connection.phase === "connected" || announceState.outbound.phase === "answered") return;
                if (localSelfId >= peerId && !announceState.offerPeer) {
                  let lastSentByRelay = counterAnnounceTimestamps.get(announceState);
                  if (!lastSentByRelay) {
                    lastSentByRelay = [];
                    counterAnnounceTimestamps.set(announceState, lastSentByRelay);
                  }
                  const lastSentAt = lastSentByRelay[relayId];
                  if (lastSentAt !== void 0 && Date.now() - lastSentAt < 1e3) return;
                  lastSentByRelay[relayId] = Date.now();
                  await sendDirectPing(peerId, localSelfId, announceState, signalPeer);
                  return;
                }
                if (isSlotAnnounceable(announceState.relaySlots[relayId])) {
                  announceState.relaySlots[relayId] = { phase: "reserved" };
                  await handleAnnouncement(relayId, peerId, signalPeer);
                }
                return;
              }
              if (offer) {
                await handleOffer(relayId, peerId, offer, offerId, signalPeer);
                return;
              }
              if (candidate) {
                await handleCandidate(peerId, candidate, offerId, peer);
                return;
              }
              if (answer) await handleAnswer(peerId, answer, offerId, peer);
            } catch (err) {
              if (!isLeaving()) logErr("signal", err);
            }
          },
          dialPeer: (peerId) => {
            if (!isValidSignalPeerId(peerId)) return;
            getSelfId().then((localSelfId) => {
              if (isLeaving() || !peerId || peerId === localSelfId || shouldConnectPeer && !shouldConnectPeer(peerId, "outbound") || !peerStates.has(peerId) && atPendingCap(peerId)) return;
              const state = getState(peerStates, peerId);
              if (state.connection.phase === "connected" || state.inbound.phase !== "idle" || state.outbound.phase !== "idle" || !relaySignalPeers.some(Boolean)) return;
              const now2 = Date.now();
              const backoff = dialBackoffs.get(peerId);
              if (backoff && now2 < backoff[1]) return;
              const attempts = (backoff?.[0] ?? 0) + 1;
              dialBackoffs.set(peerId, [attempts, now2 + Math.min(6e4, 2e3 * 2 ** (attempts - 1))]);
              relaySignalPeers.forEach((signalPeer, relayId) => {
                if (!signalPeer) return;
                if (localSelfId < peerId) {
                  if (state.outbound.phase !== "answered" && isSlotAnnounceable(state.relaySlots[relayId])) {
                    state.relaySlots[relayId] = { phase: "reserved" };
                    handleAnnouncement(relayId, peerId, signalPeer).catch((err) => {
                      if (!isLeaving()) logErr("signal", err);
                    });
                  }
                } else sendDirectPing(peerId, localSelfId, state, signalPeer).catch(noOp2);
              });
            }).catch((err) => {
              if (!isLeaving()) logErr("signal", err);
            });
          }
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/scale/data-plane.mjs
  var maxQueuedUnicastBeforeBackpressure, maxBufferedEarlyOrigins, maxBufferedEarlyFramesPerOrigin, createOverlayDataPlane;
  var init_data_plane = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/scale/data-plane.mjs"() {
      init_action_wire();
      init_crypto();
      init_identity();
      init_peer_transport();
      init_primitives();
      init_signal_handler();
      init_utils();
      init_crypto_frame();
      maxQueuedUnicastBeforeBackpressure = 4;
      maxBufferedEarlyOrigins = 64;
      maxBufferedEarlyFramesPerOrigin = 8;
      createOverlayDataPlane = (deps) => {
        const { appId, seq, descriptors, getRouter, stats, isDestroyed, getSelfId, getRoomId, loadLocalCryptoIdentity, syncSelfIdFromIdentity, getDirectPeer, isDirectPeer, getDirectPeerIds, getDirectPeerCount, hasUsableDirectPeer, sendToDirectNeighbor, isPeerBanned, getActionRequiredRoles, authorizePeerAction, onDeliverData } = deps;
        const pairwiseKeys = createBoundedCache(512);
        const outboundUnicastByPeer = /* @__PURE__ */ new Map();
        const originBuffers = createBoundedCache(maxBufferedEarlyOrigins);
        const virtualTransportControls = /* @__PURE__ */ new WeakMap();
        const forwardedUnicastEdges = createBoundedCache(4096);
        let roomEpoch = 0;
        const failSig = () => {
          stats.signatureFailures++;
          return false;
        };
        const invalidatePairwiseKey = (peerId) => {
          pairwiseKeys.delete(peerId);
        };
        const getPairwiseKey = (remotePeerId) => {
          const remoteKey = descriptors.getDescriptor(remotePeerId)?.encPubKey;
          const remoteUncompressed = remoteKey ? pubJwkToUncompressedBytes(remoteKey) : null;
          if (!remoteKey || !remoteUncompressed) return null;
          const curRoomId = getRoomId();
          const existing = pairwiseKeys.get(remotePeerId);
          if (existing && existing.roomId === curRoomId && existing.encPubKey === remoteKey) return existing.keyPromise;
          const keyPromise = loadLocalCryptoIdentity().then((id) => derivePairwiseAesKey(id.encPrivateKey, remoteUncompressed, appId, curRoomId, id.peerId, remotePeerId));
          const entry = {
            roomId: curRoomId,
            encPubKey: remoteKey,
            keyPromise
          };
          pairwiseKeys.set(remotePeerId, entry);
          keyPromise.catch(() => {
            if (pairwiseKeys.get(remotePeerId) === entry) pairwiseKeys.delete(remotePeerId);
          });
          return keyPromise;
        };
        const verifyPacketSig = async (originPeerId, signPubKey, canonicalHeader, payload, sig) => {
          if (!sig || !descriptors.isPinnedKeyMatch(originPeerId, signPubKey)) return failSig();
          return await verifyBase64Sig(sig, buildOverlaySignedBytes(canonicalHeader, payload), signPubKey) ? true : failSig();
        };
        const routeUnicastPacket = (destPeerId, packet, excludePeerId) => {
          const hop = getRouter().resolveHealthyNextHopId(destPeerId, excludePeerId);
          return Boolean(hop && sendToDirectNeighbor(hop, packet));
        };
        const trySendDirect = (targetPeerId, frame) => {
          if (isDirectPeer(targetPeerId) && sendToDirectNeighbor(targetPeerId, frame)) {
            stats.messagesSent++;
            return true;
          }
          return false;
        };
        const isOriginInvalid = (origin, expectedEpoch) => isDestroyed() || expectedEpoch !== roomEpoch || descriptors.hasLeft(origin) || isPeerBanned(origin);
        const sendUnicastInternal = (targetPeerId, frame, promoteDirect, strict) => {
          if (isOriginInvalid(targetPeerId, roomEpoch)) {
            if (strict) throw peerDisconnectedErr;
            return;
          }
          const router = getRouter();
          const existingState = outboundUnicastByPeer.get(targetPeerId);
          if (!(existingState && existingState.depth > 0) && trySendDirect(targetPeerId, frame)) return;
          if (promoteDirect) router.requireDirectPeer(targetPeerId, true);
          if (!isDirectPeer(targetPeerId)) {
            if (!getPairwiseKey(targetPeerId) || !router.resolveHealthyNextHopId(targetPeerId)) {
              if (strict) throw peerDisconnectedErr;
              return;
            }
          }
          const enqueuedEpoch = roomEpoch;
          const frameCopy = frame.slice();
          let state = outboundUnicastByPeer.get(targetPeerId);
          if (!state) {
            state = {
              token: /* @__PURE__ */ Symbol(),
              tail: Promise.resolve(),
              depth: 0
            };
            outboundUnicastByPeer.set(targetPeerId, state);
          }
          const stateRef = state;
          stateRef.depth++;
          const isStillActive = () => !isOriginInvalid(targetPeerId, enqueuedEpoch) && outboundUnicastByPeer.get(targetPeerId)?.token === stateRef.token;
          const nextTail = stateRef.tail.then(async () => {
            if (!isStillActive() || trySendDirect(targetPeerId, frameCopy)) return;
            const latestKeyP = getPairwiseKey(targetPeerId);
            if (!latestKeyP) return;
            let aesKey;
            let localId;
            try {
              [aesKey, localId] = await Promise.all([latestKeyP, loadLocalCryptoIdentity()]);
            } catch {
              return;
            }
            syncSelfIdFromIdentity(localId.peerId);
            if (!isStillActive() || trySendDirect(targetPeerId, frameCopy)) return;
            const curSelfId = getSelfId();
            const curRoomId = getRoomId();
            const pktSeq = seq.nextPktSeq();
            const msgId = `${curSelfId}:${pktSeq}:${genId(8)}`;
            seq.originReplay.record(curSelfId, pktSeq);
            seq.seenMsgIds.add(msgId);
            const ts = Date.now();
            const iv = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12));
            const ivB64 = toBase64Url(iv);
            const canonical = canonicalUnicastHeader(curSelfId, targetPeerId, msgId, ivB64, pktSeq, ts, appId, curRoomId);
            let payloadToSend;
            let sig;
            try {
              payloadToSend = await encryptUnicastPayload(aesKey, iv, canonical, frameCopy);
              sig = await signOverlayPayload(localId.signPrivateKey, canonical, payloadToSend);
            } catch {
              return;
            }
            if (!isStillActive() || trySendDirect(targetPeerId, frameCopy)) return;
            const packet = packOverlayBinary(3, router.currentMaxHops(), {
              o: curSelfId,
              d: targetPeerId,
              q: pktSeq,
              t: ts,
              m: msgId,
              iv: ivB64,
              s: sig
            }, payloadToSend);
            if (routeUnicastPacket(targetPeerId, packet)) stats.messagesSent++;
          }).catch(noOp2).finally(() => {
            if (outboundUnicastByPeer.get(targetPeerId)?.token !== stateRef.token) return;
            stateRef.depth--;
            if (stateRef.depth <= 0 && stateRef.tail === nextTail) outboundUnicastByPeer.delete(targetPeerId);
          });
          stateRef.tail = nextTail;
        };
        const createVirtualTransport = (peerId) => {
          const router = getRouter();
          const existing = router.getVirtualTransport(peerId);
          const existingControl = existing ? virtualTransportControls.get(existing) : void 0;
          if (existing && existingControl && existingControl.getState() === "active") return existing;
          let state = "active";
          const isReachable = () => {
            if (isOriginInvalid(peerId, roomEpoch)) return false;
            switch (state) {
              case "active":
                return Boolean(router.resolveHealthyNextHopId(peerId));
              case "detached":
              case "closed":
                return isDirectPeer(peerId) && isPeerUsable(getDirectPeer(peerId));
              default:
                return unreachable(state);
            }
          };
          const transport = {
            get isOpen() {
              return isReachable();
            },
            get bufferedAmount() {
              if (!isReachable()) return 0;
              const hop = router.resolveHealthyNextHopId(peerId);
              return hop ? getPeerBufferedBytes(getDirectPeer(hop)) : 0;
            },
            sendFrame: (bytes, transferId, isOffer) => {
              if (!isReachable()) throw peerDisconnectedErr;
              if (transferId !== void 0) router.requireDirectPeer(peerId, Boolean(isOffer));
              sendUnicastInternal(peerId, bytes, false, true);
            },
            waitForDrain: (signal) => {
              if (signal?.aborted || !isReachable()) return false;
              const hop = router.resolveHealthyNextHopId(peerId);
              const hopChannel = hop ? getDirectPeer(hop)?.channel : null;
              const outState = outboundUnicastByPeer.get(peerId);
              const queuePromise = outState && outState.depth >= maxQueuedUnicastBeforeBackpressure ? outState.tail : void 0;
              const channelNeedsWait = Boolean(hopChannel && (hopChannel.readyState !== "open" || hopChannel.bufferedAmount > (hopChannel.bufferedAmountLowThreshold ?? 0)));
              if (!queuePromise && !channelNeedsWait) return true;
              return (async () => {
                if (queuePromise) {
                  if (signal) {
                    const ac = new AbortController();
                    const abortP = new Promise((res) => {
                      signal.addEventListener("abort", () => res(false), {
                        once: true,
                        signal: ac.signal
                      });
                    });
                    try {
                      if (!await Promise.race([queuePromise.then(() => true), abortP])) return false;
                    } finally {
                      ac.abort();
                    }
                  } else await queuePromise;
                }
                if (signal?.aborted || !isReachable()) return false;
                const latestHop = router.resolveHealthyNextHopId(peerId);
                const latestChannel = latestHop ? getDirectPeer(latestHop)?.channel : null;
                if (latestChannel && !await waitForBufferedAmountLow(latestChannel, signal)) return false;
                return isReachable();
              })();
            },
            close: () => {
              if (state === "closed") return;
              state = "closed";
              router.detachVirtualTransport(peerId, transport);
            }
          };
          virtualTransportControls.set(transport, {
            getState: () => state,
            markDetached: () => {
              if (state === "active") state = "detached";
            }
          });
          router.setVirtualTransport(peerId, transport);
          return transport;
        };
        const ensureOriginBuffer = (origin) => {
          let entry = originBuffers.get(origin);
          if (!entry) {
            entry = {
              early: [],
              replayToken: null,
              verified: []
            };
            originBuffers.set(origin, entry);
          }
          return entry;
        };
        const flushBufferedForOrigin = (origin) => {
          const entry = originBuffers.get(origin);
          if (!entry || entry.verified.length === 0) return;
          const broadcasts = entry.verified.splice(0);
          if (entry.early.length === 0 && entry.replayToken === null) originBuffers.delete(origin);
          for (const buf of broadcasts) {
            if (isOriginInvalid(origin, roomEpoch)) break;
            stats.messagesReceived++;
            onDeliverData(origin, buf);
          }
        };
        const bufferEarlyUnverifiedFrame = (origin, fromPeerId, frame) => {
          const entry = ensureOriginBuffer(origin);
          if (entry.early.length < maxBufferedEarlyFramesPerOrigin) entry.early.push([fromPeerId, [
            frame[0],
            frame[1],
            frame[2],
            frame[3].slice()
          ]]);
        };
        const bufferVerifiedBroadcast = (origin, payload) => {
          const entry = ensureOriginBuffer(origin);
          if (entry.verified.length < maxBufferedEarlyFramesPerOrigin) entry.verified.push(payload.slice().buffer);
        };
        const forwardBroadcastPacket = (originPeerId, ttl, header, payload, fromPeerId) => {
          if (ttl <= 0) return 0;
          const packet = packOverlayBinary(2, ttl, header, payload);
          let sentCount = 0;
          for (const neighborId of getDirectPeerIds()) if (neighborId !== fromPeerId && neighborId !== originPeerId && sendToDirectNeighbor(neighborId, packet)) sentCount++;
          return sentCount;
        };
        const broadcastInline = (frame, onProgress, signal) => {
          if (isDestroyed() || signal?.aborted) return false;
          if (getDirectPeerCount() === 0 || !hasUsableDirectPeer()) return false;
          const router = getRouter();
          const expectedEpoch = roomEpoch;
          return (async () => {
            const id = await loadLocalCryptoIdentity();
            syncSelfIdFromIdentity(id.peerId);
            if (isDestroyed() || signal?.aborted || expectedEpoch !== roomEpoch) return false;
            const curSelfId = getSelfId();
            const pktSeq = seq.nextPktSeq();
            const ts = Date.now();
            const msgId = `${curSelfId}:${pktSeq}:${genId(8)}`;
            seq.originReplay.record(curSelfId, pktSeq);
            seq.seenMsgIds.add(msgId);
            const sig = await signOverlayPayload(id.signPrivateKey, canonicalBroadcastHeader(curSelfId, msgId, pktSeq, ts, appId, getRoomId()), frame);
            if (isDestroyed() || signal?.aborted || expectedEpoch !== roomEpoch) return false;
            if (forwardBroadcastPacket(curSelfId, router.currentMaxHops(), {
              o: curSelfId,
              q: pktSeq,
              m: msgId,
              t: ts,
              s: sig
            }, frame) === 0) return false;
            stats.messagesSent++;
            if (onProgress) for (const peerId of router.getReachablePeerIds()) onProgress(peerId);
            return true;
          })();
        };
        const handleOverlayBinary = async (fromPeerId, frame, isReplay = false) => {
          if (isDestroyed()) return;
          const [kind, rawTtl, header, payload] = frame;
          const router = getRouter();
          const ttl = Math.min(rawTtl, 64);
          const curSelfId = getSelfId();
          const curRoomId = getRoomId();
          const expectedEpoch = roomEpoch;
          const origin = isStr(header["o"]) ? header["o"] : "";
          const pktSeq = header["q"];
          const msgId = isStr(header["m"]) ? header["m"] : "";
          const sig = isStr(header["s"]) ? header["s"] : void 0;
          if (!isValidSignalPeerId(origin) || !msgId || origin === curSelfId || descriptors.hasLeft(origin)) return;
          if (!isValidOverlayMsgId(msgId) || !isPosSafeInt(pktSeq) || isPeerBanned(origin) || isPeerBanned(fromPeerId)) {
            failSig();
            return;
          }
          if (kind === 3 && header["d"] !== curSelfId) {
            if (forwardedUnicastEdges.get(msgId)?.inbound.has(fromPeerId)) {
              stats.duplicatesDropped++;
              return;
            }
          } else if (seq.originReplay.has(origin, pktSeq) || seq.seenMsgIds.has(msgId)) {
            stats.duplicatesDropped++;
            return;
          }
          const signPubKey = descriptors.getSignPubKey(origin);
          const bufEntry = originBuffers.get(origin);
          if (!signPubKey || !isReplay && bufEntry && (bufEntry.early.length > 0 || bufEntry.replayToken !== null)) {
            if (!isReplay) bufferEarlyUnverifiedFrame(origin, fromPeerId, frame);
            return;
          }
          const commitPacketReplay = () => {
            if (!seq.originReplay.record(origin, pktSeq) || !seq.seenMsgIds.add(msgId)) {
              stats.duplicatesDropped++;
              return false;
            }
            descriptors.touchOriginActivity(origin);
            return true;
          };
          if (kind === 2) {
            const ts = header["t"];
            if (!isPosSafeInt(ts)) {
              failSig();
              return;
            }
            if (Math.abs(Date.now() - ts) > 6e4) return;
            if (!await verifyPacketSig(origin, signPubKey, canonicalBroadcastHeader(origin, msgId, pktSeq, ts, appId, curRoomId), payload, sig) || isOriginInvalid(origin, expectedEpoch)) return;
            const wireHeader = inspectActionWireHeader(payload);
            if (wireHeader) {
              const requiredRoles = getActionRequiredRoles(wireHeader.type);
              if (requiredRoles && requiredRoles.length > 0 && authorizePeerAction) {
                const rawCert = isObj(wireHeader.metadata) ? wireHeader.metadata[authMetaKey] : void 0;
                const inlineCert = validateRoleCertificateShape(rawCert) ? rawCert : void 0;
                if (!await authorizePeerAction(origin, requiredRoles, inlineCert) || isOriginInvalid(origin, expectedEpoch)) return;
              }
            }
            if (!commitPacketReplay()) return;
            if (isDirectPeer(origin) || router.isVirtualPeer(origin) || Boolean(descriptors.getDescriptor(origin)?.encPubKey)) {
              if (router.ensureOriginVirtualPeer(origin, fromPeerId)) {
                flushBufferedForOrigin(origin);
                stats.messagesReceived++;
                onDeliverData(origin, payload.slice().buffer);
              }
            } else if (!router.isPeerQuarantined(origin)) bufferVerifiedBroadcast(origin, payload);
            if (ttl > 1 && forwardBroadcastPacket(origin, ttl - 1, {
              o: origin,
              q: pktSeq,
              m: msgId,
              t: ts,
              ...sig ? { s: sig } : {}
            }, payload, fromPeerId) > 0) stats.messagesForwarded++;
            return;
          }
          if (kind === 3) {
            const dest = isStr(header["d"]) ? header["d"] : "";
            const ivB64 = isStr(header["iv"]) ? header["iv"] : void 0;
            const ts = header["t"];
            if (!isValidSignalPeerId(dest) || descriptors.hasLeft(dest)) return;
            if (!ivB64 || ivB64.length !== 16 || !base64UrlRe.test(ivB64) || !isPosSafeInt(ts) || isPeerBanned(dest)) {
              failSig();
              return;
            }
            if (Math.abs(Date.now() - ts) > 6e4) return;
            const canonical = canonicalUnicastHeader(origin, dest, msgId, ivB64, pktSeq, ts, appId, curRoomId);
            if (dest !== curSelfId) {
              if (ttl <= 1 || !await verifyPacketSig(origin, signPubKey, canonical, payload, sig) || isDestroyed() || expectedEpoch !== roomEpoch || descriptors.hasLeft(origin) || descriptors.hasLeft(dest)) return;
              let edgeState = forwardedUnicastEdges.get(msgId);
              if (edgeState?.inbound.has(fromPeerId)) {
                stats.duplicatesDropped++;
                return;
              }
              if (!edgeState) {
                edgeState = {
                  inbound: /* @__PURE__ */ new Set(),
                  outbound: /* @__PURE__ */ new Set()
                };
                forwardedUnicastEdges.set(msgId, edgeState);
              }
              edgeState.inbound.add(fromPeerId);
              if (edgeState.outbound.size >= 4) return;
              descriptors.touchOriginActivity(origin);
              const exclude = new Set(edgeState.outbound);
              for (const inId of edgeState.inbound) exclude.add(inId);
              let hop = router.resolveHealthyNextHopId(dest, exclude);
              if (!hop && !edgeState.outbound.has(fromPeerId) && isPeerUsable(getDirectPeer(fromPeerId))) hop = fromPeerId;
              if (hop) {
                edgeState.outbound.add(hop);
                if (sendToDirectNeighbor(hop, packOverlayBinary(3, ttl - 1, header, payload))) stats.messagesForwarded++;
              }
              return;
            }
            if (router.isPeerQuarantined(origin) || !await verifyPacketSig(origin, signPubKey, canonical, payload, sig) || isOriginInvalid(origin, expectedEpoch)) return;
            const pairwiseKeyP = getPairwiseKey(origin);
            if (!pairwiseKeyP) {
              if (!isReplay && !descriptors.hasDescriptor(origin)) bufferEarlyUnverifiedFrame(origin, fromPeerId, frame);
              return;
            }
            let plainPayload;
            try {
              plainPayload = await decryptUnicastPayload(await pairwiseKeyP, ivB64, canonical, payload);
            } catch {
              failSig();
              return;
            }
            if (isOriginInvalid(origin, expectedEpoch) || router.isPeerQuarantined(origin)) return;
            if (seq.originReplay.has(origin, pktSeq) || seq.seenMsgIds.has(msgId)) {
              stats.duplicatesDropped++;
              return;
            }
            if (!router.ensureOriginVirtualPeer(origin, fromPeerId)) return;
            if (!commitPacketReplay()) return;
            flushBufferedForOrigin(origin);
            stats.messagesReceived++;
            onDeliverData(origin, plainPayload.slice().buffer);
          }
        };
        return {
          createVirtualTransport,
          onVirtualTransportDetached: (_peerId, transport) => {
            virtualTransportControls.get(transport)?.markDetached();
          },
          hasBufferedFrames: (origin) => {
            const entry = originBuffers.get(origin);
            return Boolean(entry && (entry.early.length > 0 || entry.verified.length > 0));
          },
          broadcastInline,
          sendUnicast: (targetPeerId, frame) => {
            const isChunkedAction = frame.byteLength >= 2 && frame[0] === 3 && ((frame[1] & 15) === 1 || (frame[1] & 15) === 2);
            sendUnicastInternal(targetPeerId, frame, isChunkedAction, false);
          },
          handleOverlayBinary,
          flushBufferedForOrigin,
          replayEarlyFramesForOrigin: (origin) => {
            const current = originBuffers.get(origin);
            if (!current || current.replayToken !== null) return;
            if (current.early.length === 0) {
              if (current.verified.length === 0) originBuffers.delete(origin);
              return;
            }
            const token = /* @__PURE__ */ Symbol();
            const replayEpoch = roomEpoch;
            current.replayToken = token;
            const drainNext = () => {
              const active = originBuffers.get(origin);
              if (!active || active.replayToken !== token) return;
              if (isDestroyed() || replayEpoch !== roomEpoch) {
                active.early.length = 0;
                active.replayToken = null;
                if (active.verified.length === 0) originBuffers.delete(origin);
                return;
              }
              const item = active.early.shift();
              if (!item) {
                active.replayToken = null;
                if (active.verified.length === 0) originBuffers.delete(origin);
                return;
              }
              seq.enqueuePeerTask(item[0], async () => {
                try {
                  const latest = originBuffers.get(origin);
                  if (!latest || latest.replayToken !== token || isDestroyed() || replayEpoch !== roomEpoch) return;
                  await handleOverlayBinary(item[0], item[1], true);
                } finally {
                  drainNext();
                }
              });
            };
            drainNext();
          },
          invalidatePairwiseKey,
          purgePeerDataState: (peerId) => {
            invalidatePairwiseKey(peerId);
            outboundUnicastByPeer.delete(peerId);
            originBuffers.delete(peerId);
          },
          resetRoomCryptoState: () => {
            roomEpoch++;
            pairwiseKeys.clear();
            outboundUnicastByPeer.clear();
            originBuffers.clear();
            forwardedUnicastEdges.clear();
          },
          destroy: () => {
            roomEpoch++;
            pairwiseKeys.clear();
            outboundUnicastByPeer.clear();
            originBuffers.clear();
            forwardedUnicastEdges.clear();
          }
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/scale/descriptors.mjs
  var maxTrackedOverlayPeers, maxPeersPerUser, maxGossipEntriesPerFrame, replaySeedCushionPackets, emptyBytes, createDescriptorStore;
  var init_descriptors = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/scale/descriptors.mjs"() {
      init_primitives();
      init_crypto();
      init_identity();
      init_signal_handler();
      init_signed_record();
      init_utils();
      init_crypto_frame();
      maxTrackedOverlayPeers = 2048;
      maxPeersPerUser = 16;
      maxGossipEntriesPerFrame = 64;
      replaySeedCushionPackets = 32;
      emptyBytes = /* @__PURE__ */ new Uint8Array(0);
      createDescriptorStore = (deps) => {
        const { appId, password, descriptorTtlMs, maxUsers, seq, isDestroyed, canPublish, getSelfId, getRoomId, getLocalUserId, getLocalUserIdentity, loadLocalCryptoIdentity, syncSelfIdFromIdentity, isDirectPeer, isVirtualPeer, getDirectPeerIds, getDirectPeerCount, getDiscoveredCandidateCount, computeEffectiveTargets, sendToDirectNeighbor, isPeerBanned, recordSignatureFailure, onTopologyChanged, onEvictVirtualPeer, onOriginDescriptorVerified, hasBufferedFramesForOrigin, onPeerDescriptorCert, onError } = deps;
        const remoteDescriptors = /* @__PURE__ */ new Map();
        const adjacency = /* @__PURE__ */ new Map();
        const initialSelf = getSelfId();
        const knownRoster = new Set(initialSelf ? [initialSelf] : []);
        const pinnedSignKeys = createBoundedCache(maxTrackedOverlayPeers);
        const leftPeersSeq = createBoundedCache(maxTrackedOverlayPeers);
        const descLimiter = createTokenBucketLimiter(8, 16, maxTrackedOverlayPeers);
        const senderInvalidDescCounts = createBoundedCache(512);
        const inFlightDescriptors = /* @__PURE__ */ new Map();
        const pendingUserAdmissions = /* @__PURE__ */ new Map();
        let localDescriptor = null;
        let lastLocalPublishAt = 0;
        let localRoleCert = null;
        let localPublishState = { phase: "idle" };
        let descriptorEpoch = 0;
        const pendingGossipDescriptors = /* @__PURE__ */ new Map();
        const pendingGossipSources = /* @__PURE__ */ new Set();
        let gossipFlush = null;
        let pendingTopologyDirty = false;
        const isPublishAllowed = () => !isDestroyed() && (canPublish ? canPublish() : true);
        const failSig = () => {
          recordSignatureFailure();
          return false;
        };
        const recordSenderInvalid = (fromPeerId) => {
          senderInvalidDescCounts.set(fromPeerId, (senderInvalidDescCounts.get(fromPeerId) ?? 0) + 1);
        };
        const addMapSet = (m, k, v) => {
          let s = m.get(k);
          if (!s) {
            s = /* @__PURE__ */ new Set();
            m.set(k, s);
          }
          s.add(v);
        };
        const getDescriptorCount = () => remoteDescriptors.size + (localDescriptor ? 1 : 0);
        const getAnyDescriptor = (peerId) => {
          if (localDescriptor && peerId === getSelfId()) return localDescriptor;
          return remoteDescriptors.get(peerId)?.descriptor;
        };
        const purgeActiveRemoteDescriptor = (peerId) => {
          remoteDescriptors.delete(peerId);
          adjacency.delete(peerId);
          knownRoster.delete(peerId);
          for (const set of adjacency.values()) set.delete(peerId);
        };
        const markPeerLeft = (peerId, seqVal) => {
          if (!peerId || peerId === getSelfId()) return;
          const activeSeq = remoteDescriptors.get(peerId)?.descriptor.seq ?? 0;
          const prevLeftSeq = leftPeersSeq.get(peerId) ?? 0;
          const tombstoneSeq = Math.max(seqVal ?? activeSeq, activeSeq, prevLeftSeq);
          purgeActiveRemoteDescriptor(peerId);
          pendingGossipDescriptors.delete(peerId);
          leftPeersSeq.set(peerId, tombstoneSeq);
        };
        const cancelGossipFlush = () => {
          if (gossipFlush !== null && gossipFlush !== "microtask") resetTimer(gossipFlush);
          gossipFlush = null;
        };
        const flushPendingTopology = () => {
          if (!pendingTopologyDirty || isDestroyed()) return;
          pendingTopologyDirty = false;
          onTopologyChanged();
        };
        const findEvictable = (now2, limit, filter) => {
          let count = 0;
          if (localDescriptor && (!filter || filter(localDescriptor))) count++;
          let oldestId = null;
          let oldestTime = Infinity;
          for (const { descriptor: d, receivedAt } of remoteDescriptors.values()) if (!filter || filter(d)) {
            count++;
            if (!isDirectPeer(d.peerId) && receivedAt < oldestTime) {
              oldestTime = receivedAt;
              oldestId = d.peerId;
            }
          }
          return count < limit ? null : oldestId && now2 - oldestTime > descriptorTtlMs ? oldestId : false;
        };
        const canAdmitWithinUserLimit = (d, now2) => {
          if (maxUsers === void 0) return true;
          const selfId = getSelfId();
          const activeIdentityKeys = /* @__PURE__ */ new Set([getLocalUserId() ?? localDescriptor?.userId ?? (selfId || "__self__")]);
          for (const directId of getDirectPeerIds()) activeIdentityKeys.add(remoteDescriptors.get(directId)?.descriptor.userId ?? directId);
          for (const [descPeerId, entry] of remoteDescriptors.entries()) if (isDirectPeer(descPeerId) || now2 - entry.receivedAt <= descriptorTtlMs) activeIdentityKeys.add(entry.descriptor.userId ?? descPeerId);
          for (const pendingKey of pendingUserAdmissions.keys()) activeIdentityKeys.add(pendingKey);
          const candidateKey = d.userId ?? d.peerId;
          return activeIdentityKeys.has(candidateKey) || activeIdentityKeys.size < maxUsers;
        };
        const tryAdmitNewDescriptor = (d, commitEvictions) => {
          if (isDirectPeer(d.peerId)) return true;
          const now2 = Date.now();
          if (!canAdmitWithinUserLimit(d, now2)) return false;
          if (d.userId) {
            const evictUidPeer = findEvictable(now2, maxPeersPerUser, (item) => item.peerId !== d.peerId && item.userId === d.userId);
            if (evictUidPeer === false) return false;
            if (commitEvictions && evictUidPeer) onEvictVirtualPeer(evictUidPeer, peerDisconnectedErr);
          }
          const evictStale = getDescriptorCount() < maxTrackedOverlayPeers ? null : findEvictable(now2, maxTrackedOverlayPeers);
          if (evictStale === false) return false;
          if (commitEvictions && evictStale) onEvictVirtualPeer(evictStale, peerDisconnectedErr);
          return true;
        };
        const hasValidDescriptorShape = (d) => Boolean(d && isValidSignalPeerId(d.peerId) && isPosSafeInt(d.seq) && (d.pktSeq === void 0 || Number.isSafeInteger(d.pktSeq) && d.pktSeq >= 0) && isStr(d.signPubKey) && Boolean(pubJwkToUncompressedBytes(d.signPubKey)) && isStr(d.sig) && Array.isArray(d.neighbors) && d.neighbors.length <= 64 && d.neighbors.every((n) => isValidSignalPeerId(n) && n !== d.peerId) && (d.encPubKey === void 0 || isStr(d.encPubKey) && Boolean(pubJwkToUncompressedBytes(d.encPubKey))) && (d.userPubKey === void 0 || isStr(d.userPubKey) && Boolean(pubJwkToUncompressedBytes(d.userPubKey))));
        const verifyDescriptor = (d, expectedRoomId) => {
          const keyThumbprint = d.signPubKey;
          const pinned = pinnedSignKeys.get(d.peerId);
          if (pinned && pinned !== keyThumbprint) return failSig();
          const checkUser = Boolean(getLocalUserIdentity) || d.userId !== void 0 || d.userPubKey !== void 0 || d.userProof !== void 0;
          if (checkUser && (!d.userId || !d.userPubKey || !d.userProof) || password && !isStr(d.roomAuth)) return failSig();
          const checkEndpointProof = () => verifyUserEndpointProof({
            appId,
            roomId: expectedRoomId,
            peerId: d.peerId,
            peerPubJwk: d.signPubKey,
            userId: d.userId,
            userPubJwk: d.userPubKey,
            proof: d.userProof,
            seq: d.seq
          });
          const peerOk = password ? null : verifyPeerIdKey(d.peerId, d.signPubKey);
          if (peerOk === false) return failSig();
          const userOk = peerOk === true && checkUser ? checkEndpointProof() : checkUser ? null : true;
          if (userOk === false) return failSig();
          const verifyDescSig = () => {
            const sigOk = verifyBase64Sig(d.sig, encodeBytes(descriptorCanonicalPayload(d, appId, expectedRoomId)), d.signPubKey);
            const done = (ok) => {
              if (isDestroyed() || getRoomId() !== expectedRoomId) return false;
              const latest = pinnedSignKeys.get(d.peerId);
              if (!ok || latest && latest !== keyThumbprint) return failSig();
              pinnedSignKeys.set(d.peerId, keyThumbprint);
              onPeerDescriptorCert?.(d.peerId, d.signPubKey, d.cert, d.userId);
              return true;
            };
            return typeof sigOk === "boolean" ? done(sigOk) : sigOk.then(done);
          };
          if (peerOk === true && userOk === true) return verifyDescSig();
          return (async () => {
            if (password && !await verifyRoomAuth(password, appId, expectedRoomId, d.peerId, d.seq, d.roomAuth)) return failSig();
            if (!await (peerOk ?? verifyPeerIdKey(d.peerId, d.signPubKey))) return failSig();
            if (checkUser && !await (userOk ?? checkEndpointProof())) return failSig();
            return verifyDescSig();
          })();
        };
        const sendGossipToNeighbors = (list, excludePeerId) => {
          const packets = packGossipControlFrames(list);
          if (!packets.length) return;
          for (const neighborId of getDirectPeerIds()) if (neighborId !== excludePeerId) for (const packet of packets) sendToDirectNeighbor(neighborId, packet);
        };
        const buildLocalDescriptor = async () => {
          const id = await loadLocalCryptoIdentity();
          const userIdentity = getLocalUserIdentity ? await getLocalUserIdentity() : null;
          syncSelfIdFromIdentity(id.peerId);
          const selfId = getSelfId();
          const signingRoomId = getRoomId();
          const descSeq = seq.nextDescSeq();
          const pktSeq = seq.peekPktSeq();
          const allDirect = [...getDirectPeerIds()];
          const targets = allDirect.length <= 64 ? null : computeEffectiveTargets();
          const neighbors = (!targets ? allDirect : allDirect.sort((a, b) => Number(targets.has(b)) - Number(targets.has(a)) || cmpStr(a, b)).slice(0, 64)).sort();
          return {
            descriptor: await signPeerDescriptor({
              peerId: selfId,
              seq: descSeq,
              pktSeq,
              neighbors,
              signPubKey: id.signPubKey,
              encPubKey: id.encPubKey,
              ...localRoleCert ? { cert: localRoleCert } : {}
            }, id, appId, signingRoomId, password, userIdentity),
            roomId: signingRoomId
          };
        };
        const runPublishLoop = async (promise, resolve) => {
          if (!isPublishAllowed() || localPublishState.phase !== "queued" || localPublishState.promise !== promise) {
            resolve();
            return;
          }
          const token = /* @__PURE__ */ Symbol();
          localPublishState = {
            phase: "signing",
            token,
            promise,
            dirty: false
          };
          try {
            while (isPublishAllowed() && localPublishState.phase === "signing" && localPublishState.token === token) {
              localPublishState = {
                phase: "signing",
                token,
                promise,
                dirty: false
              };
              const { descriptor: signedDescriptor, roomId: signedRoomId } = await buildLocalDescriptor();
              if (!isPublishAllowed() || localPublishState.phase !== "signing" || localPublishState.token !== token) break;
              if (getRoomId() !== signedRoomId) {
                if (localPublishState.dirty || getDirectPeerCount() > 0) continue;
                break;
              }
              const selfId = getSelfId();
              localDescriptor = signedDescriptor;
              lastLocalPublishAt = Date.now();
              if (selfId) adjacency.set(selfId, new Set(signedDescriptor.neighbors));
              onTopologyChanged();
              if (!localPublishState.dirty) {
                sendGossipToNeighbors([signedDescriptor]);
                break;
              }
            }
          } catch (err) {
            if (!isDestroyed()) onError?.(err);
          } finally {
            if (localPublishState.phase === "signing" && localPublishState.token === token) localPublishState = { phase: "idle" };
            resolve();
          }
        };
        const publishLocalDescriptor = () => {
          if (!isPublishAllowed()) return Promise.resolve();
          switch (localPublishState.phase) {
            case "queued":
              return localPublishState.promise;
            case "signing":
              localPublishState = {
                ...localPublishState,
                dirty: true
              };
              return localPublishState.promise;
            case "idle": {
              const { promise, resolve } = Promise.withResolvers();
              localPublishState = {
                phase: "queued",
                promise
              };
              queueMicrotask(() => {
                runPublishLoop(promise, resolve);
              });
              return promise;
            }
            default:
              return unreachable(localPublishState);
          }
        };
        const flushPendingGossip = () => {
          if (gossipFlush === null) return;
          cancelGossipFlush();
          const shouldRecompute = pendingTopologyDirty;
          pendingTopologyDirty = false;
          if (isDestroyed()) {
            pendingGossipDescriptors.clear();
            pendingGossipSources.clear();
            return;
          }
          const batch = [...pendingGossipDescriptors.values()];
          const excludeId = pendingGossipSources.size === 1 ? [...pendingGossipSources][0] : void 0;
          pendingGossipDescriptors.clear();
          pendingGossipSources.clear();
          if (shouldRecompute) onTopologyChanged();
          if (batch.length > 0) sendGossipToNeighbors(batch, excludeId);
        };
        const scheduleGossipFlush = () => {
          if (gossipFlush !== null || isDestroyed()) return;
          if (getDescriptorCount() > 32 || getDiscoveredCandidateCount() > 32) {
            const handle = setTimeout(flushPendingGossip, 8);
            unrefTimer(handle);
            gossipFlush = handle;
          } else {
            gossipFlush = "microtask";
            queueMicrotask(flushPendingGossip);
          }
        };
        const isStaleOrLeftSeq = (id, descSeq) => {
          const leftSeq = leftPeersSeq.get(id);
          return leftSeq !== void 0 && descSeq <= leftSeq || (remoteDescriptors.get(id)?.descriptor.seq ?? 0) >= descSeq;
        };
        const applyVerifiedDescriptor = (fromPeerId, d, isValid, expectedEpoch) => {
          if (expectedEpoch !== descriptorEpoch || isDestroyed() || !isValid || d.peerId === getSelfId() || isPeerBanned(d.peerId) || isStaleOrLeftSeq(d.peerId, d.seq)) {
            if (!isValid && !isDestroyed() && expectedEpoch === descriptorEpoch) recordSenderInvalid(fromPeerId);
            return;
          }
          const latest = remoteDescriptors.get(d.peerId)?.descriptor;
          if (!latest && !tryAdmitNewDescriptor(d, true)) return;
          const encKeyRotated = Boolean(!latest || latest.encPubKey && d.encPubKey && latest.encPubKey !== d.encPubKey);
          if (!latest && d.pktSeq && d.pktSeq > replaySeedCushionPackets) seq.originReplay.seed(d.peerId, d.pktSeq - replaySeedCushionPackets);
          const selfId = getSelfId();
          const wasMarkedLeft = leftPeersSeq.has(d.peerId);
          const prevAdj = adjacency.get(d.peerId);
          leftPeersSeq.delete(d.peerId);
          knownRoster.add(d.peerId);
          remoteDescriptors.set(d.peerId, {
            descriptor: d,
            receivedAt: Date.now()
          });
          const nextAdj = new Set(d.neighbors.filter((n) => !leftPeersSeq.has(n) && !isPeerBanned(n) && (n !== selfId || isDirectPeer(d.peerId))));
          let adjChanged = !prevAdj || prevAdj.size !== nextAdj.size;
          if (!adjChanged && prevAdj) {
            for (const n of nextAdj) if (!prevAdj.has(n)) {
              adjChanged = true;
              break;
            }
          }
          adjacency.set(d.peerId, nextAdj);
          if (wasMarkedLeft) {
            for (const [otherId, { descriptor: otherDesc }] of remoteDescriptors) if (otherId !== d.peerId && !leftPeersSeq.has(otherId) && otherDesc.neighbors.includes(d.peerId)) {
              addMapSet(adjacency, otherId, d.peerId);
              adjChanged = true;
            }
          }
          if (!latest || wasMarkedLeft || adjChanged || encKeyRotated || !isDirectPeer(d.peerId) && !isVirtualPeer(d.peerId)) pendingTopologyDirty = true;
          if (pendingTopologyDirty && (hasBufferedFramesForOrigin ? hasBufferedFramesForOrigin(d.peerId) : !latest)) flushPendingTopology();
          onOriginDescriptorVerified(d.peerId, encKeyRotated);
          const prev = pendingGossipDescriptors.get(d.peerId);
          if (!prev || prev.seq < d.seq) pendingGossipDescriptors.set(d.peerId, d);
          pendingGossipSources.add(fromPeerId);
          scheduleGossipFlush();
        };
        const processDescriptorStep = (fromPeerId, d) => {
          if (isDestroyed() || !d || d.peerId === getSelfId() || isPeerBanned(d.peerId) || isStaleOrLeftSeq(d.peerId, d.seq)) return;
          const existing = remoteDescriptors.get(d.peerId)?.descriptor;
          if (!hasValidDescriptorShape(d)) {
            failSig();
            recordSenderInvalid(fromPeerId);
            return;
          }
          const expectedRoomId = getRoomId();
          const expectedEpoch = descriptorEpoch;
          const descInFlightKey = `${expectedEpoch}\0${d.peerId}:${d.seq}:${d.sig}`;
          const existingInFlight = inFlightDescriptors.get(descInFlightKey);
          if (!existingInFlight) {
            if (existing) {
              if (!descLimiter.consume(d.peerId)) return;
            } else {
              if ((senderInvalidDescCounts.get(fromPeerId) ?? 0) >= 16) return;
              if (!tryAdmitNewDescriptor(d, false)) return;
            }
          }
          const verifyRes = existingInFlight ?? verifyDescriptor(d, expectedRoomId);
          if (typeof verifyRes === "boolean") {
            applyVerifiedDescriptor(fromPeerId, d, verifyRes, expectedEpoch);
            return;
          }
          const reservedUserKey = !existingInFlight && !existing && !isDirectPeer(d.peerId) && maxUsers !== void 0 ? d.userId ?? d.peerId : null;
          if (reservedUserKey) pendingUserAdmissions.set(reservedUserKey, (pendingUserAdmissions.get(reservedUserKey) ?? 0) + 1);
          if (!existingInFlight) inFlightDescriptors.set(descInFlightKey, verifyRes);
          return verifyRes.then((isValid) => {
            applyVerifiedDescriptor(fromPeerId, d, isValid, expectedEpoch);
          }).finally(() => {
            if (inFlightDescriptors.get(descInFlightKey) === verifyRes) inFlightDescriptors.delete(descInFlightKey);
            if (reservedUserKey && expectedEpoch === descriptorEpoch) {
              const next = (pendingUserAdmissions.get(reservedUserKey) ?? 1) - 1;
              if (next <= 0) pendingUserAdmissions.delete(reservedUserKey);
              else pendingUserAdmissions.set(reservedUserKey, next);
            }
          });
        };
        const getSignPubKey = (peerId) => pinnedSignKeys.get(peerId) ?? getAnyDescriptor(peerId)?.signPubKey;
        const isPinnedKeyMatch = (peerId, pubKey) => {
          const compact = toCompactPub(pubKey);
          if (!compact) return false;
          const pinned = pinnedSignKeys.get(peerId);
          return !pinned || pinned === compact;
        };
        const verifyControlLeave = async (leavingId, leaveSeq, sig, expectedRoomId) => {
          const signPubKey = getSignPubKey(leavingId);
          if (!signPubKey || !isPinnedKeyMatch(leavingId, signPubKey)) return failSig();
          const ok = await verifyBase64Sig(sig, buildOverlaySignedBytes(canonicalLeaveHeader(leavingId, leaveSeq, appId, expectedRoomId), emptyBytes), signPubKey);
          if (isDestroyed() || getRoomId() !== expectedRoomId) return false;
          return ok ? true : failSig();
        };
        const baseHeartbeatMs = Math.max(200, Math.min(3e4, Math.floor(descriptorTtlMs / 3)));
        const heartbeatIntervalMs = baseHeartbeatMs >= 2e3 ? baseHeartbeatMs + Math.floor(Math.random() * Math.floor(baseHeartbeatMs * 0.5)) : baseHeartbeatMs;
        const heartbeatTimer = setInterval(() => {
          if (isDestroyed()) return;
          const now2 = Date.now();
          let expiredAny = false;
          for (const [peerId, entry] of Array.from(remoteDescriptors.entries())) if (!isDirectPeer(peerId) && now2 - entry.receivedAt > descriptorTtlMs) {
            markPeerLeft(peerId, entry.descriptor.seq);
            onEvictVirtualPeer(peerId, peerDisconnectedErr);
            expiredAny = true;
          }
          if (expiredAny) onTopologyChanged();
          if (isPublishAllowed() && getDirectPeerCount() > 0 && now2 - lastLocalPublishAt >= Math.floor(baseHeartbeatMs * 0.75)) publishLocalDescriptor().catch(noOp2);
        }, heartbeatIntervalMs);
        unrefTimer(heartbeatTimer);
        return {
          hasDescriptor: (peerId) => peerId === getSelfId() ? localDescriptor !== null : remoteDescriptors.has(peerId),
          getDescriptor: getAnyDescriptor,
          getDescriptorCount,
          getKnownRoster: () => knownRoster,
          addKnownPeer: (peerId) => {
            if (peerId) knownRoster.add(peerId);
          },
          deleteKnownPeer: (peerId) => {
            knownRoster.delete(peerId);
          },
          hasLeft: (peerId) => leftPeersSeq.has(peerId),
          markLeft: (peerId, seqVal) => {
            markPeerLeft(peerId, seqVal);
          },
          clearLeft: (peerId) => {
            leftPeersSeq.delete(peerId);
          },
          getAdjacency: () => adjacency,
          setLocalAdjacency: (neighbors) => {
            const selfId = getSelfId();
            if (selfId) adjacency.set(selfId, new Set(neighbors));
          },
          onDirectPeerDisconnected: (peerId) => {
            const selfId = getSelfId();
            if (selfId) {
              adjacency.get(selfId)?.delete(peerId);
              adjacency.get(peerId)?.delete(selfId);
            }
          },
          syncSelfIdChange: (prevSelfId, nextSelfId) => {
            if (prevSelfId) {
              knownRoster.delete(prevSelfId);
              adjacency.delete(prevSelfId);
            }
            if (localDescriptor && localDescriptor.peerId !== nextSelfId) {
              localDescriptor = null;
              lastLocalPublishAt = 0;
            }
            if (nextSelfId) knownRoster.add(nextSelfId);
          },
          resetForRoomIdChange: (activeDirectPeerIds) => {
            descriptorEpoch++;
            cancelGossipFlush();
            pendingTopologyDirty = false;
            pendingGossipDescriptors.clear();
            pendingGossipSources.clear();
            localDescriptor = null;
            lastLocalPublishAt = 0;
            if (localPublishState.phase === "signing") localPublishState = {
              ...localPublishState,
              dirty: true
            };
            remoteDescriptors.clear();
            leftPeersSeq.clear();
            descLimiter.clear();
            senderInvalidDescCounts.clear();
            inFlightDescriptors.clear();
            pendingUserAdmissions.clear();
            adjacency.clear();
            knownRoster.clear();
            const selfId = getSelfId();
            if (selfId) knownRoster.add(selfId);
            const directSet = /* @__PURE__ */ new Set();
            for (const directId of activeDirectPeerIds) if (directId) {
              knownRoster.add(directId);
              directSet.add(directId);
            }
            if (selfId) adjacency.set(selfId, directSet);
          },
          flushPendingTopology,
          hasConvergedComponent: () => {
            if (getDirectPeerCount() === 0) return false;
            const selfId = getSelfId();
            for (const dId of getDirectPeerIds()) if (!remoteDescriptors.has(dId)) return false;
            if (localDescriptor) {
              for (const nId of localDescriptor.neighbors) if (nId !== selfId && !leftPeersSeq.has(nId) && !isPeerBanned(nId) && !remoteDescriptors.has(nId)) return false;
            }
            for (const { descriptor: desc } of remoteDescriptors.values()) for (const nId of desc.neighbors) if (nId !== selfId && !leftPeersSeq.has(nId) && !isPeerBanned(nId) && !remoteDescriptors.has(nId)) return false;
            return true;
          },
          hasConvergedDirectMesh: () => {
            if (getDirectPeerCount() === 0) return false;
            const selfId = getSelfId();
            for (const dId of getDirectPeerIds()) {
              const desc = remoteDescriptors.get(dId)?.descriptor;
              if (!desc) return false;
              for (const nId of desc.neighbors) if (nId !== selfId && !isDirectPeer(nId) && !leftPeersSeq.has(nId) && !isPeerBanned(nId)) return false;
            }
            return true;
          },
          getSignPubKey,
          isPinnedKeyMatch,
          setPeerSignPublicKey: (peerId, pubKey) => {
            if (isDestroyed()) return;
            const compact = toCompactPub(pubKey);
            if (!isValidSignalPeerId(peerId) || !compact) return;
            if (pinnedSignKeys.get(peerId) !== void 0) return;
            const commitKey = (ok) => {
              if (!ok || isDestroyed()) return;
              if (!pinnedSignKeys.get(peerId)) pinnedSignKeys.set(peerId, compact);
            };
            const res = verifyPeerIdKey(peerId, compact);
            if (typeof res === "boolean") commitKey(res);
            else res.then(commitKey).catch(noOp2);
          },
          setLocalRoleCertificate: (cert) => {
            localRoleCert = cert;
            if (getDirectPeerCount() > 0) publishLocalDescriptor().catch(noOp2);
          },
          touchOriginActivity: (originPeerId) => {
            const entry = remoteDescriptors.get(originPeerId);
            if (entry) entry.receivedAt = Date.now();
          },
          publishLocalDescriptor,
          sendInitialKnownDescriptors: (peerId) => {
            const initialKnownIds = /* @__PURE__ */ new Set();
            for (const remoteId of remoteDescriptors.keys()) if (remoteId !== peerId) initialKnownIds.add(remoteId);
            publishLocalDescriptor().then(() => {
              if (isDestroyed() || !initialKnownIds.size) return;
              const initialKnown = [];
              for (const knownId of initialKnownIds) {
                const d = remoteDescriptors.get(knownId)?.descriptor;
                if (d) initialKnown.push(d);
              }
              for (const packet of packGossipControlFrames(initialKnown)) sendToDirectNeighbor(peerId, packet);
            }).catch(noOp2);
          },
          dispatchControlMessage: (fromPeerId, msg) => {
            if (isDestroyed() || !msg || typeof msg !== "object") return;
            const selfId = getSelfId();
            if (msg.t === "leave") {
              const leavingId = msg.peerId;
              if (!isValidSignalPeerId(leavingId) || leavingId === selfId) return;
              if (!isPosSafeInt(msg.seq) || !isStr(msg.sig)) {
                failSig();
                return;
              }
              const existingDesc = remoteDescriptors.get(leavingId)?.descriptor;
              const prevLeftSeq = leftPeersSeq.get(leavingId);
              if (existingDesc && msg.seq < existingDesc.seq || prevLeftSeq !== void 0 && msg.seq <= prevLeftSeq) return;
              const knownKey = getSignPubKey(leavingId);
              if (!knownKey || !isPinnedKeyMatch(leavingId, knownKey)) {
                failSig();
                return;
              }
              const leaveSeq = msg.seq;
              const leaveSig = msg.sig;
              const expectedRoomId = getRoomId();
              const expectedEpoch = descriptorEpoch;
              seq.enqueuePeerTask(`ctrl:${fromPeerId}`, async () => {
                if (isDestroyed() || expectedEpoch !== descriptorEpoch || getRoomId() !== expectedRoomId) return;
                const curDesc = remoteDescriptors.get(leavingId)?.descriptor;
                const curLeftSeq = leftPeersSeq.get(leavingId);
                if (curDesc && leaveSeq < curDesc.seq || curLeftSeq !== void 0 && leaveSeq <= curLeftSeq) return;
                if (!await verifyControlLeave(leavingId, leaveSeq, leaveSig, expectedRoomId) || isDestroyed() || expectedEpoch !== descriptorEpoch || getRoomId() !== expectedRoomId) return;
                markPeerLeft(leavingId, leaveSeq);
                onEvictVirtualPeer(leavingId, peerLeftRoomErr);
                onTopologyChanged();
                const fwd = packOverlayControl(msg);
                for (const neighborId of getDirectPeerIds()) if (neighborId !== fromPeerId && neighborId !== leavingId) sendToDirectNeighbor(neighborId, fwd);
              });
              return;
            }
            if (msg.t === "gossip" && Array.isArray(msg.descriptors)) {
              const dedupedByOrigin = /* @__PURE__ */ new Map();
              for (const d of msg.descriptors.slice(0, maxGossipEntriesPerFrame)) {
                if (!d || typeof d !== "object") continue;
                if (typeof d.peerId !== "string" || !isValidSignalPeerId(d.peerId)) {
                  failSig();
                  recordSenderInvalid(fromPeerId);
                  continue;
                }
                const prev = dedupedByOrigin.get(d.peerId);
                if (!prev || typeof d.seq === "number" && d.seq > prev.seq) dedupedByOrigin.set(d.peerId, d);
              }
              for (const [originId, desc] of dedupedByOrigin.entries()) {
                if (originId === selfId || isStaleOrLeftSeq(originId, desc.seq)) continue;
                seq.enqueuePeerTask(`ctrl:${fromPeerId}`, () => Promise.resolve(processDescriptorStep(fromPeerId, desc)));
              }
            }
          },
          purgePeer: (peerId) => {
            purgeActiveRemoteDescriptor(peerId);
            pendingGossipDescriptors.delete(peerId);
            descLimiter.delete(peerId);
            senderInvalidDescCounts.delete(peerId);
          },
          destroy: () => {
            descriptorEpoch++;
            resetTimer(heartbeatTimer);
            cancelGossipFlush();
            pendingTopologyDirty = false;
            localPublishState = { phase: "idle" };
            localDescriptor = null;
            lastLocalPublishAt = 0;
            remoteDescriptors.clear();
            adjacency.clear();
            knownRoster.clear();
            pinnedSignKeys.clear();
            leftPeersSeq.clear();
            descLimiter.clear();
            senderInvalidDescCounts.clear();
            inFlightDescriptors.clear();
            pendingUserAdmissions.clear();
            pendingGossipDescriptors.clear();
            pendingGossipSources.clear();
          }
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/scale/topology.mjs
  var defaultMaxDirectPeers, minMaxDirectPeers, maxMaxDirectPeers, defaultDescriptorTtlMs, defaultUnreachableGraceMs, deriveMaxHops, normalizeTopologyConfig, ringKeyCache, hashRingKey, computeTargetNeighbors, buildUndirectedGraph, isExcludedPeer, computeShortestPathRoutes;
  var init_topology = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/scale/topology.mjs"() {
      init_primitives();
      init_utils();
      defaultMaxDirectPeers = 6;
      minMaxDirectPeers = 4;
      maxMaxDirectPeers = 32;
      defaultDescriptorTtlMs = 18e4;
      defaultUnreachableGraceMs = 1200;
      deriveMaxHops = (rosterSize, maxDirectPeers = defaultMaxDirectPeers) => {
        const n = Math.max(2, rosterSize);
        const dims = Math.max(2, Math.floor(maxDirectPeers / 2));
        const theoreticalDiameter = Math.ceil(dims * Math.pow(n, 1 / dims));
        return Math.min(64, Math.max(12, theoreticalDiameter * 2));
      };
      normalizeTopologyConfig = (config) => {
        if (config === void 0) return { maxDirectPeers: defaultMaxDirectPeers };
        if (!config || typeof config !== "object" || Array.isArray(config)) throw mkErr("scale config must be an object");
        const maxDirectPeers = config.maxDirectPeers ?? defaultMaxDirectPeers;
        if (!Number.isSafeInteger(maxDirectPeers) || maxDirectPeers < minMaxDirectPeers || maxDirectPeers > maxMaxDirectPeers) throw mkErr(`scale.maxDirectPeers must be an integer between ${minMaxDirectPeers} and ${maxMaxDirectPeers}`);
        return { maxDirectPeers };
      };
      ringKeyCache = /* @__PURE__ */ createBoundedCache(8192);
      hashRingKey = (ringSalt, peerId) => {
        const input = toJson([ringSalt, peerId]);
        const cached = ringKeyCache.get(input);
        if (cached !== void 0) return cached;
        const h1 = hash32(`0:${input}`);
        const h2 = hash32(`1:${input}`);
        const res = `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}:${peerId}`;
        ringKeyCache.set(input, res);
        return res;
      };
      computeTargetNeighbors = (localPeerId, rosterIds, maxDirectPeers = defaultMaxDirectPeers, roomSalt = "") => {
        const unique = new Set(rosterIds);
        unique.add(localPeerId);
        const total = unique.size;
        const targets = /* @__PURE__ */ new Set();
        if (total <= 1 || !unique.has(localPeerId)) return targets;
        if (total - 1 <= maxDirectPeers) {
          for (const id of [...unique].sort()) if (id !== localPeerId) targets.add(id);
          return targets;
        }
        const numRings = Math.max(2, Math.floor(maxDirectPeers / 2));
        const uniqueList = [...unique];
        for (let r = 0; r < numRings; r++) {
          const ringSalt = toJson([
            roomSalt,
            "ring",
            r
          ]);
          const ringSorted = uniqueList.map((id) => [id, hashRingKey(ringSalt, id)]).sort((a, b) => cmpStr(a[1], b[1])).map((e) => e[0]);
          const idx = ringSorted.indexOf(localPeerId);
          if (idx < 0) continue;
          const forward = ringSorted[(idx + 1) % total];
          const backward = ringSorted[(idx - 1 + total) % total];
          if (forward && forward !== localPeerId) targets.add(forward);
          if (backward && backward !== localPeerId) targets.add(backward);
        }
        return targets;
      };
      buildUndirectedGraph = (adjacency, localPeerId, directSet) => {
        const graph = /* @__PURE__ */ new Map();
        const ensureNode = (u) => {
          let set = graph.get(u);
          if (!set) {
            set = /* @__PURE__ */ new Set();
            graph.set(u, set);
          }
          return set;
        };
        if (localPeerId && directSet) for (const d of directSet) {
          ensureNode(localPeerId).add(d);
          ensureNode(d).add(localPeerId);
        }
        for (const [u, neighbors] of adjacency.entries()) for (const v of neighbors) if (adjacency.get(v)?.has(u)) {
          ensureNode(u).add(v);
          ensureNode(v).add(u);
        }
        const sortedGraph = /* @__PURE__ */ new Map();
        for (const [u, set] of graph.entries()) sortedGraph.set(u, [...set].sort());
        return sortedGraph;
      };
      isExcludedPeer = (peerId, exclude) => exclude === void 0 ? false : typeof exclude === "string" ? peerId === exclude : exclude.has(peerId);
      computeShortestPathRoutes = (localPeerId, adjacency, directPeerIds, maxHops = 64, excludePeerIds, directOnlyExclude = false) => {
        const routes = {};
        if (maxHops < 1) return routes;
        const baseDirectSet = new Set(directPeerIds);
        if (typeof excludePeerIds === "string") baseDirectSet.delete(excludePeerIds);
        const directSet = excludePeerIds !== void 0 && typeof excludePeerIds !== "string" ? baseDirectSet.difference(excludePeerIds) : baseDirectSet;
        const graph = buildUndirectedGraph(adjacency, localPeerId, directSet);
        const visited = /* @__PURE__ */ new Map();
        const queue = [];
        for (const d of [...directSet].sort()) {
          visited.set(d, [d, 1]);
          queue.push([
            d,
            d,
            1
          ]);
        }
        let head = 0;
        while (head < queue.length) {
          const [node2, nextHop, hops] = queue[head++];
          if (hops >= maxHops) continue;
          const neighbors = graph.get(node2);
          if (!neighbors) continue;
          for (const neighbor of neighbors) {
            if (neighbor === localPeerId || !directOnlyExclude && isExcludedPeer(neighbor, excludePeerIds) || visited.has(neighbor)) continue;
            visited.set(neighbor, [nextHop, hops + 1]);
            queue.push([
              neighbor,
              nextHop,
              hops + 1
            ]);
          }
        }
        for (const [peerId, info] of visited.entries()) routes[peerId] = {
          nextHop: info[0],
          hops: info[1]
        };
        return routes;
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/scale/routing.mjs
  var maxDiscoveredCandidates, maxLocalRequiredPeers, isolatedDialGraceMs, defaultRequiredPeerIdleTtlMs, defaultQuarantineTtlMs, idlePeer, createOverlayRouter;
  var init_routing = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/scale/routing.mjs"() {
      init_primitives();
      init_crypto();
      init_signal_handler();
      init_signed_record();
      init_utils();
      init_crypto_frame();
      init_topology();
      maxDiscoveredCandidates = 512;
      maxLocalRequiredPeers = 2048;
      isolatedDialGraceMs = 1500;
      defaultRequiredPeerIdleTtlMs = 6e4;
      defaultQuarantineTtlMs = 3e4;
      idlePeer = {
        state: { phase: "none" },
        hadRoute: false,
        grace: null
      };
      createOverlayRouter = (deps) => {
        const { appId, password, maxDirectPeers, unreachableGraceMs, requiredPeerIdleTtlMs, quarantineTtlMs, descriptors, isDestroyed, getSelfId, getRoomId, getDirectPeer, isDirectPeer, getDirectPeerIds, getDirectPeerCount, isPeerBanned, createVirtualTransport, onVirtualTransportDetached, onVirtualPeerJoin, onVirtualPeerLeave, onVirtualPeerReady } = deps;
        const peers = /* @__PURE__ */ new Map();
        const virtualTransportsView = /* @__PURE__ */ new Map();
        const everConfirmedNeighbors = /* @__PURE__ */ new Map();
        const discoveredCandidates = createBoundedCache(maxDiscoveredCandidates);
        const quarantinedPeers = createBoundedCache(maxDiscoveredCandidates);
        const directRequirements = /* @__PURE__ */ new Map();
        const connectLimiter = createTokenBucketLimiter(0.5, 2, 512);
        let routes = {};
        let topologyVersion = 0;
        let hasCompletedInitialBootstrap = false;
        let firstDiscoveryAt = 0;
        let derivedSalt = "";
        let saltToken = 0;
        let isRecomputing = false;
        let cachedTargetsVersion = -1;
        let cachedEffectiveTargets = null;
        let targetsChangedCallback = null;
        let targetsNotifyScheduled = false;
        const setPeer = (peerId, patch) => {
          const prev = peers.get(peerId) ?? idlePeer;
          const next = {
            ...prev,
            ...patch
          };
          if (prev.grace && prev.grace !== next.grace) resetTimer(prev.grace);
          switch (next.state.phase) {
            case "active":
              virtualTransportsView.set(peerId, next.state.transport);
              break;
            case "none":
            case "routed-awaiting-descriptor":
            case "capacity-rejected":
              virtualTransportsView.delete(peerId);
              break;
            default:
              unreachable(next.state);
          }
          if (next.state.phase === "none" && !next.hadRoute && !next.grace) {
            peers.delete(peerId);
            return;
          }
          peers.set(peerId, next);
        };
        const hasCapacityRejectedPeers = () => {
          for (const rec of peers.values()) if (rec.state.phase === "capacity-rejected") return true;
          return false;
        };
        const isPeerCapacityRejected = (peerId) => peers.get(peerId)?.state.phase === "capacity-rejected";
        const getRoomSalt = () => {
          const roomId = getRoomId();
          return derivedSalt ? toJson([
            appId,
            roomId,
            derivedSalt
          ]) : appId || roomId ? toJson([appId, roomId]) : "";
        };
        const isPeerQuarantined = (peerId) => {
          const expiresAt = quarantinedPeers.get(peerId);
          if (expiresAt === void 0) return false;
          if (Date.now() > expiresAt) {
            quarantinedPeers.delete(peerId);
            topologyVersion++;
            return false;
          }
          return true;
        };
        const quarantinePeer = (peerId) => {
          if (quarantineTtlMs > 0 && isValidSignalPeerId(peerId) && peerId !== getSelfId()) {
            quarantinedPeers.set(peerId, Date.now() + quarantineTtlMs);
            topologyVersion++;
          }
        };
        const clearQuarantined = (peerId) => {
          if (quarantinedPeers.delete(peerId)) topologyVersion++;
        };
        const isAllowedTargetPeer = (peerId) => !isDestroyed() && isValidSignalPeerId(peerId) && peerId !== getSelfId() && !isPeerBanned(peerId) && !isPeerQuarantined(peerId);
        const pruneExpiredRequiredPeers = (now2 = Date.now()) => {
          let changed = false;
          for (const [peerId, expiresAt] of directRequirements.entries()) if (now2 > expiresAt) {
            directRequirements.delete(peerId);
            changed = true;
          }
          if (changed) topologyVersion++;
        };
        const isRequiredDirectPeer = (peerId) => {
          const expiresAt = directRequirements.get(peerId);
          if (expiresAt === void 0) return false;
          if (Date.now() > expiresAt) {
            directRequirements.delete(peerId);
            topologyVersion++;
            return false;
          }
          return true;
        };
        const getActiveRequiredPeers = () => {
          pruneExpiredRequiredPeers();
          return new Set(directRequirements.keys());
        };
        const capRoster = (base) => {
          if (base.size <= maxDirectPeers + 1) return base;
          const selfId = getSelfId();
          const maxSlots = Math.max(1, Math.floor(maxDirectPeers / 3));
          const byUser = /* @__PURE__ */ new Map();
          for (const id of base) {
            const uid = id !== selfId ? descriptors.getDescriptor(id)?.userId : void 0;
            if (uid) {
              const list = byUser.get(uid) ?? [];
              list.push(id);
              byUser.set(uid, list);
            }
          }
          if (!byUser.size) return base;
          const filtered = new Set(base);
          for (const peers2 of byUser.values()) if (peers2.length > maxSlots && base.size - 1 - peers2.length >= maxDirectPeers) for (const id of [...peers2].sort().slice(maxSlots)) filtered.delete(id);
          return filtered;
        };
        const computeEffectiveTargets = () => {
          pruneExpiredRequiredPeers();
          if (!hasCompletedInitialBootstrap && descriptors.hasConvergedComponent()) {
            hasCompletedInitialBootstrap = true;
            topologyVersion++;
          }
          const selfId = getSelfId();
          if (!selfId) return getActiveRequiredPeers();
          if (cachedEffectiveTargets && cachedTargetsVersion === topologyVersion) return cachedEffectiveTargets;
          const knownRoster = descriptors.getKnownRoster();
          const rawRoster = hasCompletedInitialBootstrap ? knownRoster : /* @__PURE__ */ new Set([...knownRoster, ...discoveredCandidates.keys()]);
          const targets = computeTargetNeighbors(selfId, capRoster(rawRoster), maxDirectPeers, getRoomSalt());
          for (const reqId of getActiveRequiredPeers()) targets.add(reqId);
          cachedEffectiveTargets = targets;
          cachedTargetsVersion = topologyVersion;
          return targets;
        };
        const scheduleTargetsNotification = () => {
          if (targetsNotifyScheduled || isDestroyed() || !targetsChangedCallback) return;
          targetsNotifyScheduled = true;
          queueMicrotask(() => {
            targetsNotifyScheduled = false;
            if (isDestroyed() || !targetsChangedCallback) return;
            const missing = [...getDirectPeerCount() >= maxDirectPeers ? getActiveRequiredPeers() : computeEffectiveTargets()].filter((id) => !isDirectPeer(id));
            if (missing.length > 0) targetsChangedCallback(missing);
          });
        };
        const requireDirectPeer = (peerId, dial = true) => {
          if (!isAllowedTargetPeer(peerId)) return;
          const now2 = Date.now();
          pruneExpiredRequiredPeers(now2);
          const existing = directRequirements.get(peerId);
          if (existing === Infinity) {
            if (dial && !isDirectPeer(peerId)) targetsChangedCallback?.([peerId]);
            return;
          }
          if (existing === void 0 && directRequirements.size >= maxLocalRequiredPeers) {
            for (const [candidate, exp] of directRequirements.entries()) if (exp < Infinity) {
              directRequirements.delete(candidate);
              break;
            }
          }
          if (existing !== void 0) directRequirements.delete(peerId);
          directRequirements.set(peerId, now2 + requiredPeerIdleTtlMs);
          if (existing === void 0) topologyVersion++;
          if (dial && !isDirectPeer(peerId)) targetsChangedCallback?.([peerId]);
        };
        const setPeerMediaPinned = (peerId, pinned) => {
          if (!isValidSignalPeerId(peerId) || peerId === getSelfId()) return;
          const existing = directRequirements.get(peerId);
          if (pinned) {
            if (!isAllowedTargetPeer(peerId)) return;
            if (existing !== Infinity) {
              directRequirements.set(peerId, Infinity);
              topologyVersion++;
            }
          } else if (existing === Infinity) {
            directRequirements.delete(peerId);
            directRequirements.set(peerId, Date.now() + requiredPeerIdleTtlMs);
            topologyVersion++;
          }
        };
        const acceptMediaConnectRequest = (fromPeerId) => {
          if (!isAllowedTargetPeer(fromPeerId) || descriptors.hasLeft(fromPeerId)) return false;
          if (isDirectPeer(fromPeerId)) return true;
          if (!descriptors.getKnownRoster().has(fromPeerId) && !descriptors.hasDescriptor(fromPeerId)) return false;
          const activeRequired = getActiveRequiredPeers();
          if (!activeRequired.has(fromPeerId) && getDirectPeerCount() + activeRequired.size >= maxDirectPeers * 3) return false;
          const userId = descriptors.getDescriptor(fromPeerId)?.userId;
          if (!connectLimiter.consume(userId ?? fromPeerId)) return false;
          requireDirectPeer(fromPeerId, true);
          return true;
        };
        const clearUnreachableTimer = (peerId) => {
          if (peers.get(peerId)?.grace) setPeer(peerId, { grace: null });
        };
        const clearCapacityRejected = (peerId) => {
          const clearOne = (id, rec) => {
            if (rec?.state.phase === "capacity-rejected") setPeer(id, {
              state: rec.hadRoute ? { phase: "routed-awaiting-descriptor" } : { phase: "none" },
              grace: null
            });
          };
          if (peerId === void 0) {
            for (const [id, rec] of Array.from(peers.entries())) clearOne(id, rec);
            return;
          }
          clearOne(peerId, peers.get(peerId));
        };
        const purgeConnectionPolicyPeer = (peerId) => {
          directRequirements.delete(peerId);
          discoveredCandidates.delete(peerId);
          topologyVersion++;
        };
        const purgePeerRoutingState = (peerId) => {
          purgeConnectionPolicyPeer(peerId);
          setPeer(peerId, idlePeer);
          everConfirmedNeighbors.delete(peerId);
          for (const set of everConfirmedNeighbors.values()) set.delete(peerId);
          topologyVersion++;
        };
        const closeVirtualTransport = (peerId) => {
          const existing = virtualTransportsView.get(peerId);
          if (!existing) return {
            closed: false,
            hadCapacityRejected: false
          };
          const hadCapacityRejected = hasCapacityRejectedPeers();
          clearCapacityRejected();
          setPeer(peerId, {
            state: { phase: "none" },
            grace: null
          });
          existing.close?.();
          return {
            closed: true,
            hadCapacityRejected
          };
        };
        const deactivateVirtualPeerNow = (peerId, reason) => {
          const { closed, hadCapacityRejected } = closeVirtualTransport(peerId);
          setPeer(peerId, idlePeer);
          if (!closed) return;
          onVirtualPeerLeave(peerId, reason);
          if (hadCapacityRejected && !isRecomputing && !isDestroyed()) recomputeTopologyAndRoutes();
        };
        const evictVirtualPeerNow = (peerId, reason) => {
          const { closed, hadCapacityRejected } = closeVirtualTransport(peerId);
          descriptors.purgePeer(peerId);
          purgePeerRoutingState(peerId);
          if (closed) {
            onVirtualPeerLeave(peerId, reason);
            if (hadCapacityRejected && !isRecomputing && !isDestroyed()) recomputeTopologyAndRoutes();
          }
        };
        const resolveHealthyNextHopId = (destPeerId, excludePeerIds) => {
          if (!isExcludedPeer(destPeerId, excludePeerIds) && isPeerUsable(getDirectPeer(destPeerId))) return destPeerId;
          const route = routes[destPeerId];
          if (route && !isExcludedPeer(route.nextHop, excludePeerIds) && isPeerUsable(getDirectPeer(route.nextHop))) return route.nextHop;
          const usableDirects = [];
          for (const id of getDirectPeerIds()) if (!isExcludedPeer(id, excludePeerIds) && isPeerUsable(getDirectPeer(id))) usableDirects.push(id);
          if (!usableDirects.length) return;
          const adjacency = descriptors.getAdjacency();
          const maxHops = currentMaxHops();
          const alt = computeShortestPathRoutes(getSelfId(), adjacency, usableDirects, maxHops, excludePeerIds)[destPeerId];
          if (alt) return alt.nextHop;
          if (excludePeerIds !== void 0) return computeShortestPathRoutes(getSelfId(), adjacency, usableDirects, maxHops, excludePeerIds, true)[destPeerId]?.nextHop;
        };
        const admitVirtualPeer = (peerId) => {
          const vTransport = createVirtualTransport(peerId);
          if (onVirtualPeerJoin(peerId, vTransport) === false) {
            vTransport.close?.();
            setPeer(peerId, {
              state: { phase: "capacity-rejected" },
              grace: null
            });
            return false;
          }
          setPeer(peerId, {
            state: {
              phase: "active",
              transport: vTransport
            },
            grace: null
          });
          return true;
        };
        const ensureOriginVirtualPeer = (origin, fromPeerId) => {
          if (isDirectPeer(origin)) return true;
          if (virtualTransportsView.has(origin)) {
            if (!routes[origin]) routes[origin] = {
              nextHop: fromPeerId,
              hops: 2
            };
            setPeer(origin, {
              hadRoute: true,
              grace: null
            });
            return true;
          }
          if (isPeerCapacityRejected(origin) || isPeerBanned(origin) || isPeerQuarantined(origin)) return false;
          descriptors.addKnownPeer(origin);
          topologyVersion++;
          if (!routes[origin]) routes[origin] = {
            nextHop: fromPeerId,
            hops: 2
          };
          setPeer(origin, {
            hadRoute: true,
            grace: null
          });
          return admitVirtualPeer(origin);
        };
        const currentMaxHops = () => deriveMaxHops(Math.max(descriptors.getKnownRoster().size, descriptors.getDescriptorCount(), getDirectPeerCount() + 1), maxDirectPeers);
        const addMapSet = (m, k, v) => {
          let s = m.get(k);
          if (!s) {
            s = /* @__PURE__ */ new Set();
            m.set(k, s);
          }
          s.add(v);
        };
        const recomputeTopologyAndRoutes = () => {
          if (isDestroyed()) return;
          const prevRecomputing = isRecomputing;
          isRecomputing = true;
          try {
            const selfId = getSelfId();
            topologyVersion++;
            descriptors.setLocalAdjacency(getDirectPeerIds());
            if (!hasCompletedInitialBootstrap && descriptors.hasConvergedComponent()) hasCompletedInitialBootstrap = true;
            const adjacency = descriptors.getAdjacency();
            for (const [u, uNeighbors] of adjacency.entries()) for (const v of uNeighbors) if (adjacency.get(v)?.has(u)) addMapSet(everConfirmedNeighbors, u, v);
            routes = computeShortestPathRoutes(selfId, adjacency, getDirectPeerIds(), currentMaxHops());
            for (const peerId of keys(routes)) {
              if (peerId === selfId || isPeerQuarantined(peerId)) continue;
              if (isDirectPeer(peerId)) {
                setPeer(peerId, {
                  state: { phase: "none" },
                  hadRoute: true,
                  grace: null
                });
                continue;
              }
              setPeer(peerId, {
                hadRoute: true,
                grace: null
              });
              const curState = peers.get(peerId)?.state;
              if (curState?.phase === "capacity-rejected") continue;
              if (!descriptors.hasDescriptor(peerId)) {
                if (curState?.phase !== "active") setPeer(peerId, { state: { phase: "routed-awaiting-descriptor" } });
                continue;
              }
              if (curState?.phase !== "active" && !admitVirtualPeer(peerId)) continue;
              if (descriptors.getDescriptor(peerId)?.encPubKey) onVirtualPeerReady?.(peerId);
            }
            for (const peerId of Array.from(peers.keys())) {
              if (peerId === selfId || isDirectPeer(peerId) || routes[peerId]) continue;
              const cur = peers.get(peerId);
              if (!cur) continue;
              const desc = descriptors.getDescriptor(peerId);
              const confirmedSet = everConfirmedNeighbors.get(peerId);
              let anyConfirmedNeighborDropped = false;
              if (Boolean(desc && desc.neighbors.length > 0 && confirmedSet && confirmedSet.size > 0 && desc.neighbors.every((n) => {
                if (!confirmedSet.has(n)) return false;
                if (n === selfId) {
                  if (!isDirectPeer(peerId)) {
                    anyConfirmedNeighborDropped = true;
                    return true;
                  }
                  return false;
                }
                const nDesc = descriptors.getDescriptor(n);
                if (nDesc && !nDesc.neighbors.includes(peerId)) {
                  anyConfirmedNeighborDropped = true;
                  return true;
                }
                return !isDirectPeer(n) && !routes[n];
              }) && anyConfirmedNeighborDropped)) {
                if (desc) descriptors.markLeft(peerId, desc.seq);
                evictVirtualPeerNow(peerId, peerDisconnectedErr);
              } else if (!cur.grace) {
                const timer2 = setTimeout(() => {
                  if (peers.get(peerId)?.grace === timer2) setPeer(peerId, { grace: null });
                  if (!isDestroyed() && !isDirectPeer(peerId) && !routes[peerId]) deactivateVirtualPeerNow(peerId, peerDisconnectedErr);
                }, unreachableGraceMs);
                unrefTimer(timer2);
                setPeer(peerId, { grace: timer2 });
              }
            }
            if (targetsChangedCallback) scheduleTargetsNotification();
          } finally {
            isRecomputing = prevRecomputing;
          }
        };
        const maxBridgePeerDegree = maxDirectPeers * 2;
        const isDesignatedComponentBridge = (peerId, directCount) => {
          if (directCount >= maxBridgePeerDegree) return false;
          const selfId = getSelfId();
          if (!selfId) return false;
          const wantLower = selfId < peerId;
          const bridgeSalt = toJson([
            getRoomSalt(),
            wantLower ? "bridge-lo" : "bridge-hi",
            peerId
          ]);
          const selfKey = hashRingKey(bridgeSalt, selfId);
          const candidates = /* @__PURE__ */ new Set([
            selfId,
            ...getDirectPeerIds(),
            ...keys(routes)
          ]);
          let betterCount = 0;
          for (const id of candidates) {
            if (!id || id === selfId) continue;
            if (wantLower ? !(id < peerId) : !(id > peerId)) continue;
            if ((descriptors.getDescriptor(id)?.neighbors.length ?? 0) >= maxBridgePeerDegree) continue;
            if (cmpStr(hashRingKey(bridgeSalt, id), selfKey) < 0) {
              betterCount++;
              if (betterCount >= 2) return false;
            }
          }
          return true;
        };
        const refreshPasswordSalt = () => {
          const token = ++saltToken;
          derivedSalt = "";
          if (!password) return;
          const targetRoomId = getRoomId();
          signRoomAuth(password, appId, targetRoomId, "@topology", 0).then((salt) => {
            if (isDestroyed() || saltToken !== token || getRoomId() !== targetRoomId || !salt) return;
            derivedSalt = salt;
            recomputeTopologyAndRoutes();
            scheduleTargetsNotification();
          }).catch(noOp2);
        };
        refreshPasswordSalt();
        return {
          bumpTopologyVersion: () => {
            topologyVersion++;
          },
          currentMaxHops,
          isAllowedTargetPeer,
          getDiscoveredCandidateCount: () => discoveredCandidates.size,
          computeEffectiveTargets,
          getTargetNeighbors: () => new Set(computeEffectiveTargets()),
          setOnTargetsChanged: (cb) => {
            targetsChangedCallback = cb;
          },
          scheduleTargetsNotification,
          requireDirectPeer,
          setPeerMediaPinned,
          acceptMediaConnectRequest,
          notePeerDiscovered: (peerId) => {
            if (!isAllowedTargetPeer(peerId) || descriptors.getKnownRoster().has(peerId) || discoveredCandidates.has(peerId)) return false;
            if (!firstDiscoveryAt) firstDiscoveryAt = Date.now();
            discoveredCandidates.set(peerId, true);
            topologyVersion++;
            if (descriptors.getDescriptorCount() <= 1) scheduleTargetsNotification();
            return true;
          },
          shouldConnectPeer: (peerId, direction) => {
            if (!isAllowedTargetPeer(peerId)) return false;
            if (isDirectPeer(peerId) || isRequiredDirectPeer(peerId)) return true;
            if (!descriptors.getKnownRoster().has(peerId) && !discoveredCandidates.has(peerId)) {
              if (!firstDiscoveryAt) firstDiscoveryAt = Date.now();
              discoveredCandidates.set(peerId, true);
              topologyVersion++;
            }
            const targets = computeEffectiveTargets();
            const directCount = getDirectPeerCount();
            if (targets.has(peerId) && directCount < maxDirectPeers) return true;
            if (directCount === 0 && (targets.size === 0 || firstDiscoveryAt > 0 && Date.now() - firstDiscoveryAt >= isolatedDialGraceMs)) return true;
            if (direction === "outbound" && hasCompletedInitialBootstrap && !routes[peerId] && !descriptors.hasLeft(peerId) && !isPeerCapacityRejected(peerId) && isDesignatedComponentBridge(peerId, directCount)) return true;
            return direction === "inbound" && directCount < maxBridgePeerDegree;
          },
          resolveHealthyNextHopId,
          getRoute: (peerId) => {
            const r = routes[peerId];
            return r ? { ...r } : void 0;
          },
          getRoutesCopy: () => fromEntries(entries(routes).map(([id, r]) => [id, { ...r }])),
          getReachablePeerIds: () => {
            const allReachable = /* @__PURE__ */ new Set([...getDirectPeerIds(), ...keys(routes)]);
            const out = [];
            for (const id of allReachable) if (resolveHealthyNextHopId(id)) out.push(id);
            return out;
          },
          isVirtualPeer: (peerId) => virtualTransportsView.has(peerId),
          getVirtualPeerIds: () => virtualTransportsView.keys(),
          getVirtualPeerCount: () => virtualTransportsView.size,
          getVirtualTransport: (peerId) => virtualTransportsView.get(peerId),
          setVirtualTransport: (peerId, transport) => {
            setPeer(peerId, {
              state: {
                phase: "active",
                transport
              },
              ...routes[peerId] ? { hadRoute: true } : {},
              grace: null
            });
          },
          detachVirtualTransport: (peerId, transport) => {
            const curTransport = virtualTransportsView.get(peerId);
            if (!curTransport) {
              if (transport) onVirtualTransportDetached?.(peerId, transport);
              return;
            }
            if (transport && curTransport !== transport) return;
            onVirtualTransportDetached?.(peerId, curTransport);
            setPeer(peerId, {
              state: { phase: "none" },
              grace: null
            });
          },
          clearUnreachableTimer,
          clearCapacityRejected,
          ensureOriginVirtualPeer,
          recomputeTopologyAndRoutes,
          deactivateVirtualPeerNow,
          evictVirtualPeerNow,
          quarantinePeer,
          clearQuarantined,
          isPeerQuarantined,
          purgeConnectionPolicyPeer,
          purgePeerRoutingState,
          refreshPasswordSalt,
          resetForRoomIdChange: () => {
            for (const [id, rec] of Array.from(peers.entries())) {
              const vt = rec.state.phase === "active" ? rec.state.transport : null;
              setPeer(id, idlePeer);
              vt?.close?.();
            }
            routes = {};
            everConfirmedNeighbors.clear();
            quarantinedPeers.clear();
            directRequirements.clear();
            hasCompletedInitialBootstrap = false;
            firstDiscoveryAt = 0;
            topologyVersion++;
          },
          destroy: () => {
            ++saltToken;
            derivedSalt = "";
            for (const [id, rec] of Array.from(peers.entries())) {
              const vt = rec.state.phase === "active" ? rec.state.transport : null;
              setPeer(id, idlePeer);
              vt?.close?.();
            }
            routes = {};
            everConfirmedNeighbors.clear();
            discoveredCandidates.clear();
            quarantinedPeers.clear();
            directRequirements.clear();
            connectLimiter.clear();
          }
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/scale/seq.mjs
  var maxTrackedOrigins, maxQueuedTasksPerPeer, lastLocalSeqByRoomPeer, createOverlaySequencer;
  var init_seq = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/scale/seq.mjs"() {
      init_primitives();
      init_signed_record();
      init_utils();
      maxTrackedOrigins = 2048;
      maxQueuedTasksPerPeer = 8192;
      lastLocalSeqByRoomPeer = /* @__PURE__ */ createBoundedCache(4096);
      createOverlaySequencer = (deps) => {
        let descSeq = 0;
        let pktSeq = 0;
        let flooredSelfId = "";
        let queueEpoch = 0;
        const ensureFloor = (id) => {
          if (!id || flooredSelfId === id) return;
          flooredSelfId = id;
          const key = `${deps.getAppId()}\0${deps.getRoomId()}\0${id}`;
          const prev = lastLocalSeqByRoomPeer.get(key);
          if (prev) {
            descSeq = Math.max(descSeq, prev[0] + 1024);
            pktSeq = Math.max(pktSeq, prev[1] + 1024);
          }
        };
        const persistSeqs = (id = deps.getSelfId()) => {
          if (!id) return;
          ensureFloor(id);
          const key = `${deps.getAppId()}\0${deps.getRoomId()}\0${id}`;
          const prev = lastLocalSeqByRoomPeer.get(key);
          lastLocalSeqByRoomPeer.set(key, [Math.max(descSeq, prev?.[0] ?? 0), Math.max(pktSeq, prev?.[1] ?? 0)]);
        };
        const originReplay = createSlidingReplayWindow(maxTrackedOrigins, deps.isPinnedOrigin);
        const seenMsgIds = createBoundedSet(4096);
        const queueBuckets = /* @__PURE__ */ new Map();
        const peerQueueBindings = /* @__PURE__ */ new Map();
        return {
          syncSeqFloor: (id) => persistSeqs(id ?? deps.getSelfId()),
          resetFloor: () => {
            flooredSelfId = "";
            persistSeqs(deps.getSelfId());
          },
          nextDescSeq: () => {
            const id = deps.getSelfId();
            ensureFloor(id);
            descSeq++;
            persistSeqs(id);
            return descSeq;
          },
          nextPktSeq: () => {
            const id = deps.getSelfId();
            ensureFloor(id);
            pktSeq++;
            persistSeqs(id);
            return pktSeq;
          },
          peekPktSeq: () => pktSeq,
          originReplay,
          seenMsgIds,
          enqueuePeerTask: (peerId, fn) => {
            const existingBinding = peerQueueBindings.get(peerId);
            const qKey = existingBinding ? existingBinding.key : queueBuckets.has(peerId) || queueBuckets.size < maxTrackedOrigins ? peerId : `overflow:${hash32(peerId) & 63}`;
            let bucket = queueBuckets.get(qKey);
            if (bucket && bucket.depth >= maxQueuedTasksPerPeer) return;
            if (!bucket) {
              bucket = {
                tail: Promise.resolve(),
                depth: 0
              };
              queueBuckets.set(qKey, bucket);
            }
            const activeBucket = bucket;
            const activeBinding = existingBinding ?? {
              key: qKey,
              count: 0
            };
            if (!existingBinding) peerQueueBindings.set(peerId, activeBinding);
            activeBucket.depth++;
            activeBinding.count++;
            const epoch = queueEpoch;
            const next = activeBucket.tail.then(fn).catch(noOp2).finally(() => {
              if (epoch !== queueEpoch) return;
              activeBinding.count--;
              if (activeBinding.count <= 0 && peerQueueBindings.get(peerId) === activeBinding) peerQueueBindings.delete(peerId);
              activeBucket.depth--;
              if (activeBucket.depth <= 0 && queueBuckets.get(qKey) === activeBucket && activeBucket.tail === next) queueBuckets.delete(qKey);
            });
            activeBucket.tail = next;
          },
          clear: () => {
            queueEpoch++;
            queueBuckets.clear();
            peerQueueBindings.clear();
            originReplay.clear();
            seenMsgIds.clear();
          }
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/scale/manager.mjs
  var emptyBytes2, maxBufferedPreDirectPeers, maxBufferedPreDirectFramesPerPeer, createNeighborSlots, createOverlayManager;
  var init_manager = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/scale/manager.mjs"() {
      init_primitives();
      init_identity();
      init_utils();
      init_crypto_frame();
      init_data_plane();
      init_descriptors();
      init_routing();
      init_seq();
      init_topology();
      emptyBytes2 = /* @__PURE__ */ new Uint8Array(0);
      maxBufferedPreDirectPeers = 256;
      maxBufferedPreDirectFramesPerPeer = 32;
      createNeighborSlots = () => {
        const slots = /* @__PURE__ */ new Map();
        const direct = /* @__PURE__ */ new Map();
        let buffered = 0;
        return {
          get: (id) => slots.get(id),
          entries: () => slots.entries(),
          directPeers: direct,
          bufferedCount: () => buffered,
          clear: () => {
            slots.clear();
            direct.clear();
            buffered = 0;
          },
          transition: (peerId, next) => {
            if (slots.get(peerId)?.phase === "buffered") buffered--;
            if (next === null) {
              slots.delete(peerId);
              direct.delete(peerId);
              return;
            }
            switch (next.phase) {
              case "buffered":
                buffered++;
                direct.delete(peerId);
                break;
              case "direct":
                direct.set(peerId, next.peer);
                break;
              case "banned":
                direct.delete(peerId);
                break;
              default:
                unreachable(next);
            }
            slots.set(peerId, next);
          }
        };
      };
      createOverlayManager = ({ selfId: initialSelfId, appId = "", roomId: initialRoomId = "", password = "", config: rawConfig, descriptorTtlMs = defaultDescriptorTtlMs, unreachableGraceMs = defaultUnreachableGraceMs, requiredPeerIdleTtlMs = defaultRequiredPeerIdleTtlMs, quarantineTtlMs = defaultQuarantineTtlMs, maxUsers, getLocalEndpointIdentity, getLocalUserIdentity, onVirtualPeerJoin, onVirtualPeerLeave, onDeliverData, authorizePeerAction, onPeerDescriptorCert, onError }) => {
        const config = normalizeTopologyConfig(rawConfig);
        let selfId = initialSelfId ?? "";
        let roomId = initialRoomId;
        let lifecycle = "active";
        let localCryptoIdentityP = null;
        const neighbors = createNeighborSlots();
        const activeDirectPeers = neighbors.directPeers;
        const transitionNeighborSlot = neighbors.transition;
        const actionAuthorities = /* @__PURE__ */ new Map();
        const isDestroyed = () => lifecycle === "closed";
        const isPeerBanned = (id) => neighbors.get(id)?.phase === "banned";
        const stats = {
          messagesSent: 0,
          messagesReceived: 0,
          messagesForwarded: 0,
          duplicatesDropped: 0,
          signatureFailures: 0
        };
        let localUserId;
        if (getLocalUserIdentity) Promise.resolve(getLocalUserIdentity()).then((u) => {
          if (u?.userId && !isDestroyed()) localUserId = u.userId;
        }).catch(noOp2);
        const sendToDirectNeighbor = (peerId, frame) => {
          const peer = activeDirectPeers.get(peerId);
          if (!isPeerUsable(peer)) return false;
          try {
            peer.sendData(frame);
            return true;
          } catch {
            return false;
          }
        };
        const hasUsableDirectPeer = () => {
          for (const peer of activeDirectPeers.values()) if (isPeerUsable(peer)) return true;
          return false;
        };
        const seq = createOverlaySequencer({
          getAppId: () => appId,
          getRoomId: () => roomId,
          getSelfId: () => selfId,
          isPinnedOrigin: (k) => activeDirectPeers.has(k) || descriptors.hasDescriptor(k)
        });
        if (selfId) seq.syncSeqFloor(selfId);
        const syncSelfIdFromIdentity = (peerId) => {
          if (!initialSelfId && peerId && peerId !== selfId) {
            const prevSelfId = selfId;
            selfId = peerId;
            descriptors?.syncSelfIdChange(prevSelfId, selfId);
            seq.syncSeqFloor(selfId);
            router?.recomputeTopologyAndRoutes();
            router?.scheduleTargetsNotification();
            return;
          }
          seq.syncSeqFloor(selfId);
        };
        if (getLocalEndpointIdentity) Promise.resolve(getLocalEndpointIdentity()).then((ep) => {
          if (ep?.peerId && !isDestroyed()) syncSelfIdFromIdentity(ep.peerId);
        }).catch(noOp2);
        const maybePublishDescriptor = () => {
          if (lifecycle === "active" && activeDirectPeers.size > 0) descriptors.publishLocalDescriptor().catch(noOp2);
        };
        const loadLocalCryptoIdentity = () => localCryptoIdentityP ??= (async () => {
          const [endpointId, encPair] = await all([getLocalEndpointIdentity ? Promise.resolve(getLocalEndpointIdentity()) : createEndpointIdentity(), crypto.subtle.generateKey({
            name: "ECDH",
            namedCurve: "P-256"
          }, false, ["deriveKey", "deriveBits"])]);
          const rawEncPubJwk = await crypto.subtle.exportKey("jwk", encPair.publicKey);
          syncSelfIdFromIdentity(endpointId.peerId);
          const identity = {
            peerId: endpointId.peerId,
            signPrivateKey: endpointId.signPrivateKey,
            signPubKey: jwkToCompactPub(endpointId.signPubJwk),
            encPrivateKey: encPair.privateKey,
            encPubKey: jwkToCompactPub(rawEncPubJwk)
          };
          maybePublishDescriptor();
          return identity;
        })().catch((err) => {
          localCryptoIdentityP = null;
          throw err;
        });
        const descriptors = createDescriptorStore({
          appId,
          password,
          descriptorTtlMs,
          maxUsers,
          seq,
          isDestroyed,
          canPublish: () => lifecycle === "active",
          getSelfId: () => selfId,
          getRoomId: () => roomId,
          getLocalUserId: () => localUserId,
          getLocalUserIdentity,
          loadLocalCryptoIdentity,
          syncSelfIdFromIdentity,
          isDirectPeer: (id) => activeDirectPeers.has(id),
          isVirtualPeer: (id) => router.isVirtualPeer(id),
          getDirectPeerIds: () => activeDirectPeers.keys(),
          getDirectPeerCount: () => activeDirectPeers.size,
          getDiscoveredCandidateCount: () => router.getDiscoveredCandidateCount(),
          computeEffectiveTargets: () => router.computeEffectiveTargets(),
          sendToDirectNeighbor,
          isPeerBanned,
          recordSignatureFailure: () => {
            stats.signatureFailures++;
          },
          onTopologyChanged: () => router.recomputeTopologyAndRoutes(),
          onEvictVirtualPeer: (peerId, reason) => {
            dataPlane.purgePeerDataState(peerId);
            router.evictVirtualPeerNow(peerId, reason);
          },
          onOriginDescriptorVerified: (peerId, encKeyRotated) => {
            if (encKeyRotated) dataPlane.invalidatePairwiseKey(peerId);
            dataPlane.replayEarlyFramesForOrigin(peerId);
          },
          hasBufferedFramesForOrigin: (peerId) => dataPlane.hasBufferedFrames(peerId),
          onPeerDescriptorCert,
          onError
        });
        const dataPlane = createOverlayDataPlane({
          appId,
          seq,
          descriptors,
          getRouter: () => router,
          stats,
          isDestroyed,
          getSelfId: () => selfId,
          getRoomId: () => roomId,
          loadLocalCryptoIdentity,
          syncSelfIdFromIdentity,
          getDirectPeer: (id) => activeDirectPeers.get(id),
          isDirectPeer: (id) => activeDirectPeers.has(id),
          getDirectPeerIds: () => activeDirectPeers.keys(),
          getDirectPeerCount: () => activeDirectPeers.size,
          hasUsableDirectPeer,
          sendToDirectNeighbor,
          isPeerBanned,
          getActionRequiredRoles: (type) => actionAuthorities.get(type),
          authorizePeerAction,
          onDeliverData
        });
        const router = createOverlayRouter({
          appId,
          password,
          maxDirectPeers: config.maxDirectPeers,
          unreachableGraceMs,
          requiredPeerIdleTtlMs,
          quarantineTtlMs,
          descriptors,
          isDestroyed,
          getSelfId: () => selfId,
          getRoomId: () => roomId,
          getDirectPeer: (id) => activeDirectPeers.get(id),
          isDirectPeer: (id) => activeDirectPeers.has(id),
          getDirectPeerIds: () => activeDirectPeers.keys(),
          getDirectPeerCount: () => activeDirectPeers.size,
          isPeerBanned,
          createVirtualTransport: (id) => dataPlane.createVirtualTransport(id),
          onVirtualTransportDetached: (id, transport) => dataPlane.onVirtualTransportDetached(id, transport),
          onVirtualPeerJoin,
          onVirtualPeerLeave,
          onVirtualPeerReady: (id) => dataPlane.flushBufferedForOrigin(id)
        });
        loadLocalCryptoIdentity().catch((err) => {
          if (!isDestroyed()) onError?.(err);
        });
        const purgePeerFromGraph = (peerId) => {
          descriptors.purgePeer(peerId);
          router.purgePeerRoutingState(peerId);
          dataPlane.purgePeerDataState(peerId);
        };
        const applyPeerBan = (peerId) => {
          const wasDirect = neighbors.get(peerId)?.phase === "direct";
          transitionNeighborSlot(peerId, { phase: "banned" });
          if (wasDirect) router.clearCapacityRejected();
          router.purgeConnectionPolicyPeer(peerId);
          descriptors.markLeft(peerId, descriptors.getDescriptor(peerId)?.seq ?? Number.MAX_SAFE_INTEGER);
          router.purgePeerRoutingState(peerId);
          dataPlane.purgePeerDataState(peerId);
          router.evictVirtualPeerNow(peerId, peerBannedErr);
          router.recomputeTopologyAndRoutes();
          maybePublishDescriptor();
        };
        const isOverlayFrame = (data) => data.byteLength >= 2 && new Uint8Array(data, 0, 1)[0] === 4;
        const handleOverlayFrame = (fromPeerId, data) => {
          if (isDestroyed() || data.byteLength > 17408) return;
          if (isPeerBanned(fromPeerId)) {
            stats.signatureFailures++;
            return;
          }
          const bytes = new Uint8Array(data);
          if (bytes.byteLength < 2 || bytes[0] !== 4) return;
          const kind = bytes[1];
          if (kind === 1) {
            try {
              descriptors.dispatchControlMessage(fromPeerId, fromJson(decodeBytes(bytes.subarray(2))));
            } catch {
            }
            return;
          }
          if (kind === 2 || kind === 3) {
            const parsed = unpackOverlayFrame(bytes.slice());
            if (!parsed) return;
            seq.enqueuePeerTask(fromPeerId, () => dataPlane.handleOverlayBinary(fromPeerId, parsed));
          }
        };
        return {
          config,
          isOverlayFrame,
          handleOverlayFrame,
          handleFrame: (fromPeerId, data) => {
            if (!isOverlayFrame(data)) return false;
            if (isDestroyed() || data.byteLength > 17408) return true;
            const slot = neighbors.get(fromPeerId);
            if (!slot) {
              if (neighbors.bufferedCount() >= maxBufferedPreDirectPeers) {
                for (const [id, candidate] of neighbors.entries()) if (candidate.phase === "buffered") {
                  transitionNeighborSlot(id, null);
                  break;
                }
              }
              transitionNeighborSlot(fromPeerId, {
                phase: "buffered",
                frames: [data.slice(0)]
              });
              return true;
            }
            switch (slot.phase) {
              case "banned":
                stats.signatureFailures++;
                return true;
              case "direct":
                handleOverlayFrame(fromPeerId, data);
                return true;
              case "buffered":
                if (slot.frames.length < maxBufferedPreDirectFramesPerPeer) slot.frames.push(data.slice(0));
                return true;
              default:
                return unreachable(slot);
            }
          },
          addDirectPeer: (peerId, peer) => {
            if (isDestroyed()) return;
            router.clearQuarantined(peerId);
            const prevSlot = neighbors.get(peerId);
            if (!router.isAllowedTargetPeer(peerId)) {
              if (prevSlot?.phase === "buffered") transitionNeighborSlot(peerId, null);
              return;
            }
            const queuedFrames = prevSlot?.phase === "buffered" ? prevSlot.frames : void 0;
            descriptors.clearLeft(peerId);
            router.clearCapacityRejected(peerId);
            descriptors.addKnownPeer(peerId);
            router.bumpTopologyVersion();
            router.clearUnreachableTimer(peerId);
            router.detachVirtualTransport(peerId);
            transitionNeighborSlot(peerId, {
              phase: "direct",
              peer
            });
            router.recomputeTopologyAndRoutes();
            if (queuedFrames) for (const frame of queuedFrames) {
              if (neighbors.get(peerId)?.phase !== "direct") break;
              handleOverlayFrame(peerId, frame);
            }
            if (lifecycle === "active" && neighbors.get(peerId)?.phase === "direct") descriptors.sendInitialKnownDescriptors(peerId);
          },
          removeDirectPeer: (peerId, peer, reason) => {
            if (isDestroyed()) return;
            if (reason === peerBannedErr) {
              applyPeerBan(peerId);
              return;
            }
            const slot = neighbors.get(peerId);
            if (slot?.phase === "banned") return;
            if (slot?.phase === "direct" && peer && slot.peer !== peer) return;
            if (slot?.phase !== "direct") {
              if (slot?.phase === "buffered") transitionNeighborSlot(peerId, null);
              const violation = isProtocolViolation(reason);
              if (peer) {
                if (violation) {
                  router.quarantinePeer(peerId);
                  dataPlane.purgePeerDataState(peerId);
                  router.deactivateVirtualPeerNow(peerId, reason);
                  router.recomputeTopologyAndRoutes();
                  return;
                }
                const existingVTransport = router.getVirtualTransport(peerId);
                if (existingVTransport && router.getRoute(peerId)) onVirtualPeerJoin(peerId, existingVTransport);
                else if (!existingVTransport) {
                  if (!descriptors.hasDescriptor(peerId)) purgePeerFromGraph(peerId);
                  router.recomputeTopologyAndRoutes();
                }
                return;
              }
              if (reason === peerLeftRoomErr) {
                descriptors.markLeft(peerId, descriptors.getDescriptor(peerId)?.seq ?? 0);
                dataPlane.purgePeerDataState(peerId);
                router.evictVirtualPeerNow(peerId, reason);
                router.recomputeTopologyAndRoutes();
                return;
              }
              if (violation) {
                router.quarantinePeer(peerId);
                dataPlane.purgePeerDataState(peerId);
              }
              router.deactivateVirtualPeerNow(peerId, reason ?? peerDisconnectedErr);
              if (violation) router.recomputeTopologyAndRoutes();
              return;
            }
            transitionNeighborSlot(peerId, null);
            router.clearCapacityRejected();
            router.bumpTopologyVersion();
            if (isProtocolViolation(reason)) router.quarantinePeer(peerId);
            descriptors.markLeft(peerId);
            purgePeerFromGraph(peerId);
            if (reason === peerLeftRoomErr) router.evictVirtualPeerNow(peerId, reason);
            router.recomputeTopologyAndRoutes();
            maybePublishDescriptor();
          },
          isDirectPeer: (peerId) => activeDirectPeers.has(peerId),
          isVirtualPeer: (peerId) => router.isVirtualPeer(peerId),
          canBroadcastDirectMesh: () => activeDirectPeers.size === 0 || router.getVirtualPeerCount() === 0 && descriptors.hasConvergedDirectMesh(),
          getRoute: (peerId) => router.getRoute(peerId),
          broadcastInline: dataPlane.broadcastInline,
          sendUnicast: dataPlane.sendUnicast,
          requireDirectPeer: (peerId, options) => router.requireDirectPeer(peerId, options?.dial !== false),
          setPeerMediaPinned: router.setPeerMediaPinned,
          acceptMediaConnectRequest: router.acceptMediaConnectRequest,
          notePeerDiscovered: router.notePeerDiscovered,
          shouldConnectPeer: router.shouldConnectPeer,
          getTargetNeighbors: router.getTargetNeighbors,
          setOnTargetsChanged: router.setOnTargetsChanged,
          announceLeave: async () => {
            if (lifecycle !== "active") return;
            lifecycle = "leaving";
            if (!activeDirectPeers.size) return;
            const leaveSeq = seq.nextDescSeq();
            try {
              const id = await loadLocalCryptoIdentity();
              syncSelfIdFromIdentity(id.peerId);
              if (isDestroyed() || !selfId) return;
              const sig = await signOverlayPayload(id.signPrivateKey, canonicalLeaveHeader(selfId, leaveSeq, appId, roomId), emptyBytes2);
              if (isDestroyed() || !activeDirectPeers.size) return;
              const packet = packOverlayControl({
                t: "leave",
                peerId: selfId,
                seq: leaveSeq,
                sig
              });
              for (const neighborId of activeDirectPeers.keys()) sendToDirectNeighbor(neighborId, packet);
            } catch {
            }
          },
          destroy: () => {
            if (lifecycle === "closed") return;
            lifecycle = "closed";
            descriptors.destroy();
            router.destroy();
            dataPlane.destroy();
            seq.clear();
            neighbors.clear();
            actionAuthorities.clear();
          },
          getSnapshot: () => {
            const directPeerIds = [...activeDirectPeers.keys()].sort();
            return {
              peerId: selfId,
              directPeerIds,
              roomPeerIds: [.../* @__PURE__ */ new Set([...directPeerIds, ...router.getVirtualPeerIds()])].sort(),
              routes: router.getRoutesCopy(),
              stats: { ...stats }
            };
          },
          getLocalCryptoIdentity: loadLocalCryptoIdentity,
          getPeerUserId: (peerId) => descriptors.getDescriptor(peerId)?.userId,
          getPeerSignPublicKey: descriptors.getSignPubKey,
          setPeerSignPublicKey: descriptors.setPeerSignPublicKey,
          setLocalRoleCertificate: descriptors.setLocalRoleCertificate,
          markPeerBanned: (peerId) => {
            if (isDestroyed()) return;
            applyPeerBan(peerId);
          },
          unmarkPeerBanned: (peerId) => {
            if (isDestroyed() || neighbors.get(peerId)?.phase !== "banned") return;
            transitionNeighborSlot(peerId, null);
            descriptors.clearLeft(peerId);
            router.bumpTopologyVersion();
            router.recomputeTopologyAndRoutes();
          },
          isPeerBanned,
          registerActionAuthority: (actionType, roles3) => {
            if (roles3.length > 0) actionAuthorities.set(actionType, [...roles3]);
            else actionAuthorities.delete(actionType);
          },
          setRoomId: (effectiveRoomId) => {
            if (isDestroyed() || !effectiveRoomId || effectiveRoomId === roomId) return;
            roomId = effectiveRoomId;
            for (const vPeerId of Array.from(router.getVirtualPeerIds())) if (!activeDirectPeers.has(vPeerId)) {
              dataPlane.purgePeerDataState(vPeerId);
              router.evictVirtualPeerNow(vPeerId, peerDisconnectedErr);
            }
            seq.originReplay.clear();
            seq.seenMsgIds.clear();
            seq.resetFloor();
            descriptors.resetForRoomIdChange(activeDirectPeers.keys());
            dataPlane.resetRoomCryptoState();
            router.resetForRoomIdChange();
            router.refreshPasswordSalt();
            router.recomputeTopologyAndRoutes();
            maybePublishDescriptor();
          }
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/scale/index.mjs
  var scale;
  var init_scale = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/scale/index.mjs"() {
      init_primitives();
      init_utils();
      init_manager();
      init_topology();
      scale = (config) => {
        normalizeTopologyConfig(config);
        const setup = (kernel) => {
          const pendingMediaPeers = /* @__PURE__ */ new Map();
          const mediaControlAction = kernel.makeInternalAction("mctrl");
          const takePromotion = (id, token) => {
            const entry = pendingMediaPeers.get(id);
            if (!entry || token !== void 0 && entry.token !== token) return;
            pendingMediaPeers.delete(id);
            resetTimer(entry.timeoutTimer);
            switch (entry.phase) {
              case "awaiting-ack":
                resetTimer(entry.fallbackDialTimer);
                break;
              case "dialing":
                break;
              default:
                unreachable(entry);
            }
            return entry;
          };
          const resolvePromotion = (id, peer, token) => {
            takePromotion(id, token)?.resolve(peer);
          };
          const rejectPromotion = (id, reason, token) => {
            takePromotion(id, token)?.reject(reason);
          };
          const rejectAllPromotions = (reason) => {
            for (const [id, entry] of Array.from(pendingMediaPeers.entries())) rejectPromotion(id, reason, entry.token);
          };
          const manager = createOverlayManager({
            selfId: kernel.selfId,
            appId: kernel.appId,
            roomId: kernel.getRoomId(),
            password: kernel.password,
            ...config ? { config } : {},
            ...kernel.maxUsers !== void 0 ? { maxUsers: kernel.maxUsers } : {},
            getLocalEndpointIdentity: kernel.getLocalEndpointIdentity,
            getLocalUserIdentity: kernel.getLocalUserIdentity,
            onVirtualPeerJoin: kernel.activateVirtualPeer,
            onVirtualPeerLeave: kernel.deactivateVirtualPeer,
            onDeliverData: kernel.deliverRawData,
            authorizePeerAction: (peerId, requiredRoles, inlineCert) => kernel.getRolesProvider()?.authorizePeerAction(peerId, requiredRoles, inlineCert) ?? true,
            onPeerDescriptorCert: (peerId, _signPubKey, cert, userId) => {
              if (!userId) return;
              const knownUid = kernel.getKnownPeerUserId(peerId);
              if (knownUid && knownUid !== userId) return;
              kernel.setPeerUserId(peerId, userId);
              kernel.getRolesProvider()?.onPeerDescriptorCert(peerId, userId, cert);
            },
            onError: (cause) => kernel.emitError({
              code: "plugin-failed",
              plugin: "scale",
              message: toError(cause, "scale plugin failed").message,
              cause
            })
          });
          const transitionPromotionToDialing = (id, expectedToken) => {
            const entry = pendingMediaPeers.get(id);
            if (!entry || expectedToken !== void 0 && entry.token !== expectedToken) return;
            switch (entry.phase) {
              case "awaiting-ack":
                resetTimer(entry.fallbackDialTimer);
                pendingMediaPeers.set(id, {
                  phase: "dialing",
                  token: entry.token,
                  promise: entry.promise,
                  resolve: entry.resolve,
                  reject: entry.reject,
                  timeoutTimer: entry.timeoutTimer
                });
                break;
              case "dialing":
                break;
              default:
                unreachable(entry);
            }
            if (!manager.isDirectPeer(id)) manager.requireDirectPeer(id);
          };
          const prepareMediaPeer = (id) => {
            const existingDirect = kernel.getPeerHandle(id, false);
            if (existingDirect && manager.isDirectPeer(id)) {
              resolvePromotion(id, existingDirect);
              return Promise.resolve(existingDirect);
            }
            const pending = pendingMediaPeers.get(id);
            if (pending) return pending.promise;
            const token = /* @__PURE__ */ Symbol();
            const { promise, resolve, reject } = Promise.withResolvers();
            const timeoutTimer = setTimeout(() => {
              rejectPromotion(id, mkErr("timed out connecting media peer"), token);
            }, 1e4);
            unrefTimer(timeoutTimer);
            const fallbackDialTimer = setTimeout(() => {
              transitionPromotionToDialing(id, token);
            }, 150);
            unrefTimer(fallbackDialTimer);
            pendingMediaPeers.set(id, {
              phase: "awaiting-ack",
              token,
              promise,
              resolve,
              reject,
              timeoutTimer,
              fallbackDialTimer
            });
            manager.requireDirectPeer(id, { dial: false });
            mediaControlAction.send({ op: "connect" }, { target: id }).catch((err) => {
              const direct = kernel.getPeerHandle(id, false);
              if (direct && manager.isDirectPeer(id)) {
                resolvePromotion(id, direct, token);
                return;
              }
              rejectPromotion(id, toError(err, "failed connecting media peer"), token);
            });
            return promise;
          };
          mediaControlAction.onMessage((msg, { peerId: id }) => {
            if (msg?.op === "connect") {
              if (manager.acceptMediaConnectRequest(id)) mediaControlAction.send({ op: "ack" }, { target: id }).catch(noOp2);
            } else if (msg?.op === "ack") transitionPromotionToDialing(id);
          });
          kernel.onPeerActivated((id, peer) => {
            resolvePromotion(id, peer);
          });
          kernel.onPeerDeactivated((id) => {
            rejectPromotion(id, peerDisconnectedErr);
          });
          kernel.onLeave(() => {
            rejectAllPromotions(peerDisconnectedErr);
          });
          const provider = {
            isDirectPeer: manager.isDirectPeer,
            isVirtualPeer: manager.isVirtualPeer,
            getRoute: manager.getRoute,
            getSnapshot: manager.getSnapshot,
            handleFrame: manager.handleFrame,
            addDirectPeer: manager.addDirectPeer,
            removeDirectPeer: (peerId, peer, reason) => {
              if (reason) rejectPromotion(peerId, reason);
              manager.removeDirectPeer(peerId, peer, reason);
            },
            prepareMediaPeer,
            setPeerMediaPinned: manager.setPeerMediaPinned,
            broadcastInline: (frame, onProgress, signal) => manager.canBroadcastDirectMesh() ? false : manager.broadcastInline(frame, onProgress, signal),
            requireDirectPeer: (id) => manager.requireDirectPeer(id),
            notePeerDiscovered: manager.notePeerDiscovered,
            shouldConnectPeer: manager.shouldConnectPeer,
            getTargetNeighbors: manager.getTargetNeighbors,
            setOnTargetsChanged: manager.setOnTargetsChanged,
            announceLeave: manager.announceLeave,
            destroy: () => {
              rejectAllPromotions(peerDisconnectedErr);
              manager.destroy();
            },
            getPeerUserId: manager.getPeerUserId,
            setPeerSignPublicKey: manager.setPeerSignPublicKey,
            setLocalRoleCertificate: manager.setLocalRoleCertificate,
            markPeerBanned: (peerId) => {
              rejectPromotion(peerId, peerBannedErr);
              manager.markPeerBanned(peerId);
            },
            unmarkPeerBanned: manager.unmarkPeerBanned,
            isPeerBanned: manager.isPeerBanned,
            registerActionAuthority: manager.registerActionAuthority
          };
          kernel.onRoomIdChanged(manager.setRoomId);
          return {
            provider,
            api: { getTopology: manager.getSnapshot }
          };
        };
        const plugin = { name: "scale" };
        Object.defineProperty(plugin, pluginSlotSymbol, {
          value: {
            kind: "scale",
            setup
          },
          enumerable: false
        });
        return plugin;
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/offer-manager.mjs
  var offerLeaseTtlMs, defaultOfferIdSize, offerRoomLeftErr, createOfferManager;
  var init_offer_manager = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/offer-manager.mjs"() {
      init_primitives();
      init_utils();
      offerLeaseTtlMs = 18e4;
      defaultOfferIdSize = 20;
      offerRoomLeftErr = /* @__PURE__ */ mkErr("room left while preparing offer");
      createOfferManager = (makeOffer) => {
        const leaseStates = /* @__PURE__ */ new WeakMap();
        const activeLeases = /* @__PURE__ */ new Set();
        let destroyed = false;
        const closeLease = (peer) => {
          const entry = leaseStates.get(peer);
          if (entry?.phase === "leased") resetTimer(entry.timer);
          activeLeases.delete(peer);
          leaseStates.set(peer, { phase: "closed" });
          peer.destroy();
        };
        const claimLeased = (peer) => {
          if (destroyed || peer.isDead) return false;
          const entry = leaseStates.get(peer);
          if (!entry) return true;
          switch (entry.phase) {
            case "leased":
              resetTimer(entry.timer);
              activeLeases.delete(peer);
              leaseStates.set(peer, { phase: "claimed" });
              return true;
            case "claimed":
              return true;
            case "closed":
              return false;
            default:
              return unreachable(entry);
          }
        };
        const reclaimLeased = (peer) => {
          if (leaseStates.get(peer)?.phase === "leased") closeLease(peer);
        };
        const checkout = (n, leaseOffers, encryptOffer, offerIdSize2 = defaultOfferIdSize) => {
          const toRecord = async (didRetry = false) => {
            if (destroyed) throw offerRoomLeftErr;
            const peer = makeOffer();
            const offerId = genId(offerIdSize2);
            try {
              const offer = await encryptOffer(peer, offerId);
              if (destroyed) throw offerRoomLeftErr;
              if (leaseOffers) {
                const timer2 = setTimeout(() => {
                  if (leaseStates.get(peer)?.phase === "leased") closeLease(peer);
                }, offerLeaseTtlMs);
                unrefTimer(timer2);
                leaseStates.set(peer, {
                  phase: "leased",
                  timer: timer2
                });
                activeLeases.add(peer);
                return {
                  peer,
                  offer,
                  offerId,
                  claim: () => {
                    claimLeased(peer);
                  },
                  reclaim: () => reclaimLeased(peer)
                };
              }
              return {
                peer,
                offer,
                offerId
              };
            } catch (error) {
              peer.destroy();
              if (!didRetry && !destroyed) return toRecord(true);
              throw error;
            }
          };
          return all(alloc(n, () => toRecord()));
        };
        return {
          checkout,
          getOffers: (n, encryptOffer) => checkout(n, true, encryptOffer),
          claimLeased,
          reclaimLeased,
          destroy: () => {
            if (destroyed) return;
            destroyed = true;
            for (const peer of Array.from(activeLeases)) closeLease(peer);
          }
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/peer.mjs
  var iceTimeout, iceCandidateSettleMs, disconnectedCloseDelayMs, iceCandidateEvent, iceStateEvent, iceConnectionStateEvent, offerType, answerType, outOfRangePattern, maxPendingRemoteCandidates, maxRemoteCandidateSdpLength, peer_default, defaultIceServers;
  var init_peer = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/peer.mjs"() {
      init_primitives();
      init_data_limits();
      init_utils();
      iceTimeout = 15e3;
      iceCandidateSettleMs = 150;
      disconnectedCloseDelayMs = 5e3;
      iceCandidateEvent = "icecandidate";
      iceStateEvent = "icegatheringstatechange";
      iceConnectionStateEvent = "iceconnectionstatechange";
      offerType = "offer";
      answerType = "answer";
      outOfRangePattern = /out of range/i;
      maxPendingRemoteCandidates = 128;
      maxRemoteCandidateSdpLength = 8192;
      peer_default = (initiator, config) => {
        const { trickleIce, rtcConfig, rtcPolyfill, turnConfig } = config;
        const iceServers = [...rtcConfig?.iceServers ?? defaultIceServers, ...turnConfig ?? []];
        const pc = new (rtcPolyfill ?? RTCPeerConnection)({
          ...rtcConfig,
          iceServers
        });
        let connectHandler;
        let closeHandler;
        let errorHandler;
        const pendingIceGathering = /* @__PURE__ */ new Set();
        const shouldTrickleIce = trickleIce !== false;
        const pendingRemoteCandidates = [];
        let activeCandidateFlush = null;
        const streamSenders = /* @__PURE__ */ new WeakMap();
        const trackSender = (stream, sender) => {
          let senders = streamSenders.get(stream);
          if (!senders) {
            senders = /* @__PURE__ */ new Set();
            streamSenders.set(stream, senders);
          }
          senders.add(sender);
        };
        let lifecycle = { phase: "open" };
        let negotiation = { phase: "idle" };
        let offerGeneration = 0;
        let dataState = { phase: "unbound-idle" };
        let signalHandler;
        const pendingSignals = [];
        let streamHandler;
        const pendingStreams = [];
        let dataChannel = null;
        let settledOffer;
        let resolveInitialOffer = null;
        const initialOfferP = initiator ? new Promise((resolve) => {
          resolveInitialOffer = resolve;
        }) : void 0;
        const settleInitialOffer = (signal) => {
          if (resolveInitialOffer) {
            const resolve = resolveInitialOffer;
            resolveInitialOffer = null;
            settledOffer = signal;
            resolve(signal);
          }
        };
        const clearDisconnectedGrace = () => {
          if (lifecycle.phase === "disconnected-grace") {
            resetTimer(lifecycle.timer);
            lifecycle = { phase: "open" };
          }
        };
        const emitClose = () => {
          if (lifecycle.phase === "closed") return;
          if (lifecycle.phase === "disconnected-grace") resetTimer(lifecycle.timer);
          lifecycle = { phase: "closed" };
          offerGeneration += 1;
          negotiation = { phase: "idle" };
          settleInitialOffer();
          if (dataState.phase === "unbound-buffering") {
            resetTimer(dataState.deadlineTimer);
            dataState.queue.length = 0;
          }
          dataState = { phase: "closed" };
          signalHandler = void 0;
          pendingSignals.length = 0;
          streamHandler = void 0;
          pendingStreams.length = 0;
          pendingRemoteCandidates.length = 0;
          pendingIceGathering.forEach((finish) => finish());
          closeHandler?.();
        };
        const isClosed = () => {
          if (lifecycle.phase !== "closed" && pc.connectionState === "closed") emitClose();
          return lifecycle.phase === "closed";
        };
        const emitSignal = (signal) => {
          if (isClosed()) return;
          if (signal.type === offerType) {
            const wasInitialOfferPending = resolveInitialOffer !== null;
            settleInitialOffer(signal);
            if (wasInitialOfferPending && !signalHandler && !pc.remoteDescription) return;
          }
          if (signalHandler) signalHandler(signal);
          else pendingSignals.push(signal);
        };
        const appendSignalHandler = (handler) => {
          if (isClosed()) return;
          if (signalHandler) {
            const prev = signalHandler;
            signalHandler = (sig) => {
              prev(sig);
              handler(sig);
            };
            return;
          }
          signalHandler = handler;
          for (const queued of pendingSignals.splice(0)) {
            if (isClosed() || !signalHandler) break;
            signalHandler(queued);
          }
        };
        const localDescriptionSignal = (peerConnection) => ({
          type: peerConnection.localDescription?.type ?? offerType,
          sdp: peerConnection.localDescription?.sdp ?? ""
        });
        const getRemoteUfrag = () => pc.remoteDescription?.sdp?.match(/a=ice-ufrag:(\S+)/)?.[1] ?? null;
        const canApplyRemoteCandidate = (candidate) => {
          if (!pc.remoteDescription) return false;
          const remoteMLineCount = (pc.remoteDescription.sdp?.match(/^m=/gm) ?? []).length;
          if (typeof candidate.sdpMLineIndex === "number" && remoteMLineCount > 0 && candidate.sdpMLineIndex >= remoteMLineCount) return false;
          const remoteUfrag = getRemoteUfrag();
          return !(remoteUfrag && candidate.usernameFragment && candidate.usernameFragment !== remoteUfrag);
        };
        const addIceCandidateSafe = async (candidate) => {
          try {
            await pc.addIceCandidate(candidate);
            return true;
          } catch (err) {
            if (err instanceof Error && outOfRangePattern.test(err.message) && typeof candidate.sdpMLineIndex === "number") return false;
            throw err;
          }
        };
        const queueRemoteCandidate = (candidate) => {
          if (isClosed()) return;
          if (pendingRemoteCandidates.length >= maxPendingRemoteCandidates) pendingRemoteCandidates.shift();
          pendingRemoteCandidates.push(candidate);
        };
        const flushPendingRemoteCandidates = async () => {
          if (isClosed() || !pc.remoteDescription) return;
          if (activeCandidateFlush) {
            await activeCandidateFlush;
            if (isClosed() || !pc.remoteDescription) return;
          }
          if (!pendingRemoteCandidates.length) return;
          const runFlush = (async () => {
            const stillPending = [];
            try {
              while (!isClosed() && pc.remoteDescription && pendingRemoteCandidates.length > 0) {
                const remoteUfrag = getRemoteUfrag();
                for (const candidate of pendingRemoteCandidates.splice(0)) {
                  if (isClosed()) return;
                  if (remoteUfrag && candidate.usernameFragment && candidate.usernameFragment !== remoteUfrag) continue;
                  if (!canApplyRemoteCandidate(candidate) || !await addIceCandidateSafe(candidate)) stillPending.push(candidate);
                }
              }
            } finally {
              if (!isClosed() && stillPending.length > 0) {
                const tail = pendingRemoteCandidates.splice(0);
                for (const item of [...stillPending, ...tail]) queueRemoteCandidate(item);
              }
              activeCandidateFlush = null;
            }
          })();
          activeCandidateFlush = runFlush;
          await runFlush;
        };
        const addRemoteCandidate = async (candidate) => {
          if (activeCandidateFlush || !canApplyRemoteCandidate(candidate)) {
            queueRemoteCandidate(candidate);
            return;
          }
          if (!await addIceCandidateSafe(candidate)) queueRemoteCandidate(candidate);
        };
        const setupDataChannel = (channel) => {
          channel.binaryType = "arraybuffer";
          channel.bufferedAmountLowThreshold = 65535;
          const failData = () => {
            warn("excessive pre-handler data; disconnecting peer");
            channel.close();
            pc.close();
            emitClose();
          };
          channel.onmessage = (e) => {
            if (dataChannel !== channel || dataState.phase === "closed") return;
            const data = e.data;
            const maxFrameBytes = dataState.phase === "bound" ? maxBulkFrameBytes : maxRoomFrameBytes;
            if (!(data instanceof ArrayBuffer) && !ArrayBuffer.isView(data) || data.byteLength > maxFrameBytes) {
              failData();
              return;
            }
            switch (dataState.phase) {
              case "bound":
                dataState.handler(data);
                break;
              case "unbound-idle": {
                const deadlineTimer = setTimeout(failData, pendingDataTimeoutMs);
                unrefTimer(deadlineTimer);
                dataState = {
                  phase: "unbound-buffering",
                  queue: [data],
                  deadlineTimer
                };
                break;
              }
              case "unbound-buffering":
                if (dataState.queue.length >= 64) {
                  failData();
                  return;
                }
                dataState.queue.push(data);
                break;
              default:
                unreachable(dataState);
            }
          };
          channel.onopen = () => {
            if (dataChannel === channel && !isClosed()) connectHandler?.();
          };
          channel.onclose = () => {
            if (dataChannel === channel) emitClose();
          };
          channel.onerror = ({ error }) => {
            if (dataChannel !== channel || isClosed() || error?.errorDetail === "sctp-failure" && (error.sctpCauseCode === 12 || /^User-Initiated Abort\b/.test(error.message))) return;
            errorHandler?.(toError(error, "data channel error"));
          };
        };
        const expectsTurnCandidate = hasIceUrl(iceServers, /^turns?:/i);
        const expectsStunCandidate = !expectsTurnCandidate && hasIceUrl(iceServers, /^stuns?:/i);
        const targetCandidatePattern = expectsTurnCandidate ? /\btyp relay\b/ : expectsStunCandidate ? /\btyp (?:srflx|relay|prflx)\b/ : /\btyp (?:host|srflx|relay|prflx)\b/;
        const waitForIceGathering = async (peerConnection) => {
          await new Promise((resolve) => {
            let done = false;
            let settleTimeout = null;
            const finish = () => {
              if (done) return;
              done = true;
              resetTimer(timeout);
              resetTimer(settleTimeout);
              peerConnection.removeEventListener(iceStateEvent, checkState);
              peerConnection.removeEventListener(iceCandidateEvent, onCandidate);
              pendingIceGathering.delete(finish);
              resolve();
            };
            const scheduleSettle = (candidateLine = "") => {
              if (done) return;
              const sdp = `${peerConnection.localDescription?.sdp ?? ""}
${candidateLine}`;
              if (targetCandidatePattern.test(sdp)) {
                resetTimer(settleTimeout);
                settleTimeout = setTimeout(finish, iceCandidateSettleMs);
                unrefTimer(settleTimeout);
              }
            };
            const checkState = () => {
              if (peerConnection.iceGatheringState === "complete" || isClosed()) finish();
              else scheduleSettle();
            };
            const onCandidate = (event) => {
              const { candidate } = event;
              if (candidate) scheduleSettle(candidate.candidate);
              else finish();
            };
            const timeout = setTimeout(finish, iceTimeout);
            unrefTimer(timeout);
            pendingIceGathering.add(finish);
            peerConnection.addEventListener(iceStateEvent, checkState);
            peerConnection.addEventListener(iceCandidateEvent, onCandidate);
            checkState();
          });
          return localDescriptionSignal(peerConnection);
        };
        const readLocalDescription = () => shouldTrickleIce ? localDescriptionSignal(pc) : waitForIceGathering(pc);
        const emitLocalDescriptionSignal = async (expectedGen) => {
          const signal = await readLocalDescription();
          if (isClosed() || expectedGen !== void 0 && offerGeneration !== expectedGen) return;
          emitSignal(signal);
          return signal;
        };
        if (initiator) {
          dataChannel = pc.createDataChannel("data");
          setupDataChannel(dataChannel);
        } else pc.ondatachannel = ({ channel }) => {
          if (dataChannel && dataChannel !== channel) {
            dataChannel.onopen = dataChannel.onclose = dataChannel.onmessage = dataChannel.onerror = null;
            dataChannel.close();
          }
          dataChannel = channel;
          setupDataChannel(channel);
        };
        const createOffer = async () => {
          if (isClosed() || negotiation.phase !== "idle" || pc.signalingState !== "stable") {
            if (isClosed()) settleInitialOffer();
            return;
          }
          const gen = ++offerGeneration;
          negotiation = {
            phase: "making-offer",
            gen
          };
          try {
            await pc.setLocalDescription();
            if (isClosed() || offerGeneration !== gen) return;
            return await emitLocalDescriptionSignal(gen);
          } catch (err) {
            if (offerGeneration !== gen) return;
            settleInitialOffer();
            errorHandler?.(toError(err, "failed to create local offer"));
          } finally {
            if (negotiation.phase === "making-offer" && negotiation.gen === gen) negotiation = { phase: "idle" };
          }
        };
        pc.onnegotiationneeded = () => {
          createOffer();
        };
        pc.onicecandidate = ({ candidate }) => {
          if (!shouldTrickleIce || !candidate || isClosed()) return;
          const candidatePayload = typeof candidate.toJSON === "function" ? candidate.toJSON() : {
            candidate: candidate.candidate,
            sdpMid: candidate.sdpMid,
            sdpMLineIndex: candidate.sdpMLineIndex,
            usernameFragment: candidate.usernameFragment
          };
          emitSignal({
            type: candidateType,
            sdp: JSON.stringify(candidatePayload)
          });
        };
        const isDisconnectedState = () => pc.connectionState === "disconnected" || pc.iceConnectionState === "disconnected";
        const handleConnectionStateChange = () => {
          if (lifecycle.phase === "closed") return;
          const cs = pc.connectionState;
          const is = pc.iceConnectionState;
          if (cs === "failed" || cs === "closed" || is === "failed" || is === "closed") {
            emitClose();
            return;
          }
          if (cs === "connected" || cs === "connecting" || is === "connected" || is === "completed" || is === "checking") {
            clearDisconnectedGrace();
            return;
          }
          if (isDisconnectedState() && lifecycle.phase === "open") {
            const timer2 = setTimeout(() => {
              if (lifecycle.phase !== "disconnected-grace") return;
              lifecycle = { phase: "open" };
              if (isDisconnectedState()) emitClose();
            }, disconnectedCloseDelayMs);
            unrefTimer(timer2);
            lifecycle = {
              phase: "disconnected-grace",
              timer: timer2
            };
          }
        };
        pc.onconnectionstatechange = handleConnectionStateChange;
        pc.addEventListener(iceConnectionStateEvent, handleConnectionStateChange);
        pc.ontrack = (e) => {
          const stream = e.streams[0];
          if (stream && !isClosed()) {
            if (streamHandler) streamHandler(stream);
            else pendingStreams.push(stream);
          }
        };
        if (initiator) queueMicrotask(() => {
          if (!isClosed() && negotiation.phase === "idle" && pc.signalingState === "stable" && !pc.localDescription) pc.onnegotiationneeded?.(new Event("negotiationneeded"));
        });
        return {
          connection: pc,
          get channel() {
            return dataChannel;
          },
          get isDead() {
            return isClosed();
          },
          getOffer: async () => {
            if (!initiator) return;
            if (resolveInitialOffer !== null) return initialOfferP;
            if (settledOffer && !pc.remoteDescription) return settledOffer;
            return pc.localDescription?.type === offerType ? readLocalDescription() : settledOffer;
          },
          async signal(sdp) {
            if (isClosed()) return;
            if (sdp.type === "candidate") {
              if (sdp.sdp.length > maxRemoteCandidateSdpLength) return;
              try {
                const candidate = JSON.parse(sdp.sdp);
                if (candidate && typeof candidate === "object") await addRemoteCandidate(candidate);
              } catch (err) {
                errorHandler?.(toError(err, "failed to parse remote candidate"));
              }
              return;
            }
            if (dataChannel?.readyState === "open" && !sdp.sdp?.includes("a=rtpmap")) return;
            try {
              const rtcSdp = { ...sdp };
              if (sdp.type === offerType) {
                const isCollision = negotiation.phase === "making-offer" || pc.signalingState !== "stable" && negotiation.phase !== "applying-remote-answer";
                if (isCollision && initiator) return;
                offerGeneration += 1;
                if (negotiation.phase === "making-offer") negotiation = { phase: "idle" };
                if (isCollision && pc.signalingState !== "stable") await all([pc.setLocalDescription({ type: "rollback" }), pc.setRemoteDescription(rtcSdp)]);
                else await pc.setRemoteDescription(rtcSdp);
                await flushPendingRemoteCandidates();
                await pc.setLocalDescription();
                return await emitLocalDescriptionSignal();
              }
              if (sdp.type === answerType) {
                negotiation = { phase: "applying-remote-answer" };
                try {
                  await pc.setRemoteDescription(rtcSdp);
                  await flushPendingRemoteCandidates();
                } finally {
                  if (negotiation.phase === "applying-remote-answer") negotiation = { phase: "idle" };
                }
              }
            } catch (err) {
              if (!isClosed()) errorHandler?.(toError(err, "failed to apply remote signal"));
            }
          },
          sendData: (data) => {
            if (isClosed() || !dataChannel || dataChannel.readyState === "closing" || dataChannel.readyState === "closed") throw mkErr(peerDisconnectedMsg);
            dataChannel.send(data);
          },
          destroy: () => {
            clearDisconnectedGrace();
            settleInitialOffer();
            dataChannel?.close();
            if (pc.connectionState !== "closed") pc.close();
            emitClose();
          },
          setHandlers: (newHandlers) => {
            if ("connect" in newHandlers) connectHandler = newHandlers.connect;
            if ("close" in newHandlers) closeHandler = newHandlers.close;
            if ("error" in newHandlers) errorHandler = newHandlers.error;
            if ("data" in newHandlers && dataState.phase !== "closed") {
              const nextDataHandler = newHandlers.data;
              if (nextDataHandler) {
                let queuedData = [];
                if (dataState.phase === "unbound-buffering") {
                  resetTimer(dataState.deadlineTimer);
                  queuedData = dataState.queue.splice(0);
                }
                dataState = {
                  phase: "bound",
                  handler: nextDataHandler
                };
                for (const frame of queuedData) {
                  if (dataState.phase !== "bound") break;
                  dataState.handler(frame);
                }
              } else {
                if (dataState.phase === "unbound-buffering") resetTimer(dataState.deadlineTimer);
                dataState = { phase: "unbound-idle" };
              }
            }
            if (newHandlers.signal) appendSignalHandler(newHandlers.signal);
            if ("stream" in newHandlers && !isClosed()) {
              streamHandler = newHandlers.stream;
              if (streamHandler) for (const stream of pendingStreams.splice(0)) {
                if (isClosed() || !streamHandler) break;
                streamHandler(stream);
              }
            }
          },
          addStream: (stream) => {
            stream.getTracks().forEach((track) => {
              const sender = pc.addTrack(track, stream);
              if (sender) trackSender(stream, sender);
            });
          },
          removeStream: (stream) => {
            const senders = streamSenders.get(stream);
            if (senders) {
              streamSenders.delete(stream);
              senders.forEach((sender) => pc.removeTrack(sender));
              return;
            }
            const tracks = stream.getTracks();
            pc.getSenders().forEach((sender) => {
              if (sender.track && tracks.includes(sender.track)) pc.removeTrack(sender);
            });
          },
          addTrack: (track, stream) => {
            const sender = pc.addTrack(track, stream);
            if (sender && stream) trackSender(stream, sender);
          },
          removeTrack: (track, stream) => {
            const sender = pc.getSenders().find((s) => s.track === track);
            if (sender) {
              if (stream) streamSenders.get(stream)?.delete(sender);
              pc.removeTrack(sender);
            }
          },
          replaceTrack: (oldTrack, newTrack) => {
            const sender = pc.getSenders().find((s) => s.track === oldTrack);
            if (sender) return sender.replaceTrack(newTrack);
          }
        };
      };
      defaultIceServers = [...alloc(3, (_, i) => `stun:stun${i || ""}.l.google.com:19302`), "stun:stun.cloudflare.com:3478"].map((url) => ({ urls: url }));
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/actions.mjs
  var maxConcurrentRequestsPerPeer, requestFailedMsg, getEnvelopeRecord, getRequestMetadata, getResponseMetadata, withMetadata, wrapAuthMetadata, extractAuthMetadata, normalizeRequiredRoles, sameSortedRoles, createActionManager;
  var init_actions = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/actions.mjs"() {
      init_primitives();
      init_emitter();
      init_action_wire();
      init_utils();
      maxConcurrentRequestsPerPeer = 64;
      requestFailedMsg = "request failed";
      getEnvelopeRecord = (metadata) => isObj(metadata) && typeof metadata["r"] === "string" ? metadata : null;
      getRequestMetadata = (metadata) => {
        const record = getEnvelopeRecord(metadata);
        return record ? [record.r, Object.hasOwn(record, "m") ? record.m : void 0] : null;
      };
      getResponseMetadata = (metadata) => {
        const record = getEnvelopeRecord(metadata);
        return record ? [record.r, typeof record.e === "string" ? record.e : void 0] : null;
      };
      withMetadata = (context, metadata) => metadata === void 0 ? context : {
        ...context,
        metadata
      };
      wrapAuthMetadata = (cert, userMetadata) => cert ? {
        [authMetaKey]: cert,
        ...userMetadata === void 0 ? {} : { m: userMetadata }
      } : userMetadata;
      extractAuthMetadata = (wireMeta) => {
        if (isObj(wireMeta) && authMetaKey in wireMeta) {
          const rawCert = wireMeta[authMetaKey];
          return [validateRoleCertificateShape(rawCert) ? rawCert : void 0, Object.hasOwn(wireMeta, "m") ? wireMeta["m"] : void 0];
        }
        return [void 0, wireMeta];
      };
      normalizeRequiredRoles = (roles3) => {
        if (roles3 === void 0) return [];
        const list = [roles3].flat().filter(Boolean);
        if (list.length === 0) throw mkErr("action roles must contain at least one non-empty role name");
        return [...new Set(list)].sort();
      };
      sameSortedRoles = (a, b) => a.length === b.length && a.every((role, idx) => role === b[idx]);
      createActionManager = (deps) => {
        const resolveTransport = deps.getTransport;
        const userIdOf = (peerId) => deps.getPeerUserId ? deps.getPeerUserId(peerId) : peerId;
        const rolesOf = (peerId) => deps.getPeerRoles ? [...deps.getPeerRoles(peerId)] : [];
        const hasActivePeer = (peerId) => Boolean(resolveTransport(peerId, false)?.isOpen);
        const publicActions = /* @__PURE__ */ Object.create(null);
        const internalActions = /* @__PURE__ */ new Map();
        const requestWaiters = /* @__PURE__ */ new Map();
        const activeRequestControllers = /* @__PURE__ */ new Map();
        const { makeWireAction, handleData, clearPeer: clearWirePeer } = createActionWireManager({
          resolveTransport,
          getPeerIds: deps.getPeerIds,
          canReceiveFromPeer: deps.canReceiveFromPeer,
          onPeerError: deps.onPeerError,
          ...deps.broadcastInline ? { broadcastInline: deps.broadcastInline } : {},
          ...deps.onUnknownType ? { onUnknownType: deps.onUnknownType } : {},
          ...deps.maxReceiveBytes === void 0 ? {} : { maxReceiveBytes: deps.maxReceiveBytes }
        });
        const toProgressBridge = (handler, metadata) => handler ? (progress, peerId) => {
          const res = handler(progress, withMetadata({
            peerId,
            userId: userIdOf(peerId)
          }, metadata));
          if (res && typeof res.then === "function") Promise.resolve(res).catch((err) => logErr("progress handler", err));
        } : void 0;
        const makeInternalAction = (type, options = {}) => {
          const wireType = type.startsWith("@_") ? type : `${"@_"}${type}`;
          const sendToPending = Boolean(options.sendToPending);
          const wireAction = makeWireAction(wireType, options);
          const existing = internalActions.get(wireType);
          if (existing) return existing;
          const [subProgress, emitProgress, , hasProgressListeners] = createEventEmitter("progress handler");
          const [subMessage, emitMessage] = createEventEmitter("internal action handler", (active) => {
            wireAction.onMessage(active ? (payload, peerId, metadata) => {
              emitMessage(payload, withMetadata({
                peerId,
                userId: userIdOf(peerId)
              }, metadata));
            } : null);
          });
          const [setReceiveGate, getReceiveGate] = initSingleHandler("onReceive", (handler) => {
            wireAction.onReceive(handler ? (ctx) => handler(withMetadata({
              peerId: ctx.peerId,
              userId: userIdOf(ctx.peerId),
              byteLength: ctx.byteLength,
              signal: ctx.signal
            }, ctx.metadata)) : null);
          });
          wireAction.onProgress((progress, peerId, metadata) => {
            if (hasProgressListeners()) emitProgress(progress, withMetadata({
              peerId,
              userId: userIdOf(peerId)
            }, metadata));
          });
          const action = lockMethods({
            send: (data, sendOpts = {}) => wireAction.send(data, deps.resolveSendTarget ? deps.resolveSendTarget(sendOpts.target, sendToPending) : sendOpts.target, sendOpts.metadata, toProgressBridge(sendOpts.onProgress, sendOpts.metadata), sendOpts.signal),
            onMessage: (handler, listenerOpts) => subMessage(handler, listenerOpts),
            onReceiveProgress: (handler, listenerOpts) => subProgress(handler, listenerOpts),
            onReceive: (handler, listenerOpts) => setReceiveGate(handler ?? getReceiveGate(), listenerOpts)
          }, [
            "onMessage",
            "onReceive",
            "onReceiveProgress"
          ]);
          internalActions.set(wireType, action);
          return action;
        };
        const closeWaiter = (waiter) => {
          const prev = waiter.state;
          switch (prev.phase) {
            case "done":
              return false;
            case "preparing":
              waiter.state = { phase: "done" };
              requestWaiters.delete(waiter.requestId);
              prev.controller.abort();
              return true;
            case "active":
              waiter.state = { phase: "done" };
              resetTimer(prev.timer);
              requestWaiters.delete(waiter.requestId);
              prev.controller.abort();
              return true;
            default:
              return unreachable(prev);
          }
        };
        const isWaiterSettled = (waiter) => waiter.state.phase === "done";
        const activateWaiter = (waiter, timeoutMs) => {
          if (waiter.state.phase !== "preparing") return false;
          let timer2 = null;
          if (timeoutMs !== void 0) {
            timer2 = setTimeout(() => {
              if (waiter.state.phase === "active") waiter.reject(makeActionError("timeout", "request timed out"));
            }, timeoutMs);
            unrefTimer(timer2);
          }
          waiter.state = {
            phase: "active",
            controller: waiter.state.controller,
            timer: timer2
          };
          return true;
        };
        const clearPeer = (id, error) => {
          clearWirePeer(id);
          const controllers = activeRequestControllers.get(id);
          if (controllers) {
            activeRequestControllers.delete(id);
            controllers.forEach((controller) => controller.abort());
          }
          const disconnectedErr = makeActionError("disconnected", toErrorMessage(error, peerDisconnectedMsg));
          for (const waiter of Array.from(requestWaiters.values())) {
            if (waiter.peerId !== id) continue;
            switch (waiter.state.phase) {
              case "preparing":
              case "active":
                waiter.reject(disconnectedErr);
                break;
              case "done":
                break;
              default:
                unreachable(waiter.state);
            }
          }
        };
        const matchResponseWaiter = (peerId, metadata) => {
          const parsed = getResponseMetadata(metadata);
          const waiter = parsed ? requestWaiters.get(parsed[0]) : void 0;
          return parsed && waiter && waiter.state.phase === "active" && waiter.peerId === peerId ? [parsed, waiter] : null;
        };
        const responseAction = makeWireAction(`${"@_"}response`, { receiveScope: (peerId, metadata) => {
          const matched = matchResponseWaiter(peerId, metadata);
          if (!matched) return null;
          const [parsed, waiter] = matched;
          if (waiter.state.phase !== "active") return null;
          const receive = parsed[1] === void 0 ? waiter.getReceive() : null;
          return [
            parsed[0],
            waiter.state.controller.signal,
            receive ? (context) => receive({
              byteLength: context.byteLength,
              peerId: context.peerId,
              userId: userIdOf(context.peerId),
              kind: "response",
              signal: context.signal,
              roles: rolesOf(context.peerId)
            }) : null,
            (reason) => {
              waiter.reject(makeActionError("rejected", reason));
            }
          ];
        } });
        responseAction.onProgress((progress, id, metadata) => {
          const matched = matchResponseWaiter(id, metadata);
          if (matched && matched[0][1] === void 0) matched[1].emitReceiveProgress(progress, {
            peerId: id,
            userId: userIdOf(id)
          });
        });
        responseAction.onMessage((payload, id, metadata) => {
          const matched = matchResponseWaiter(id, metadata);
          if (!matched) return;
          const [parsed, waiter] = matched;
          if (parsed[1] !== void 0) waiter.reject(makeActionError("rejected", parsed[1]));
          else waiter.resolve(payload);
        });
        const makeActionCore = (type, config, internal) => {
          if (!internal && type.startsWith("@_")) throw mkErr(`action namespace "${type}" is reserved for internal protocol use`);
          if (config && ("onMessage" in config || "onRequest" in config || "onReceive" in config || "onReceiveProgress" in config)) throw mkErr("makeAction config does not accept event handlers; subscribe via action.on*(fn)");
          const kind = config?.kind ?? "message";
          const requiredRoles = normalizeRequiredRoles(config?.roles);
          const hasRoleGuard = requiredRoles.length > 0;
          const existing = publicActions[type];
          if (existing) {
            if (existing.kind !== kind || existing.internal !== internal || !sameSortedRoles(existing.requiredRoles, requiredRoles)) throw actionRedefinedErr(type);
            return existing.action;
          }
          if (hasRoleGuard) deps.registerActionAuthority?.(type, requiredRoles);
          const rawAction = makeWireAction(type);
          const [subProgress, emitProgress, clearProgress, hasProgressListeners] = createEventEmitter("progress handler");
          const extractWireMeta = (metadata) => extractAuthMetadata(kind === "request" ? getRequestMetadata(metadata)?.[1] : metadata);
          const resolveReqPeer = (target) => (deps.resolveRequestTarget ? deps.resolveRequestTarget(target, false) : target) ?? target;
          const buildPeerContext = (peerId, userMeta) => withMetadata({
            peerId,
            userId: userIdOf(peerId),
            roles: rolesOf(peerId)
          }, userMeta);
          const buildGateContext = (context, userMeta) => ({
            ...buildPeerContext(context.peerId, userMeta),
            byteLength: context.byteLength,
            signal: context.signal,
            kind
          });
          const syncReceiveGate = () => {
            if (!Boolean(getReceiveGate()) && !hasRoleGuard) {
              rawAction.onReceive(null);
              return;
            }
            rawAction.onReceive((context) => {
              const [inlineCert, userMeta] = extractWireMeta(context.metadata);
              if (!hasRoleGuard) {
                const gate = getReceiveGate();
                return gate ? gate(buildGateContext(context, userMeta)) : true;
              }
              if (!deps.authorizePeerAction) return false;
              const authRes = deps.authorizePeerAction(context.peerId, requiredRoles, inlineCert);
              const afterAuth = (allowed) => {
                if (!allowed) return false;
                const gate = getReceiveGate();
                return gate ? gate(buildGateContext(context, userMeta)) : true;
              };
              return typeof authRes === "boolean" ? afterAuth(authRes) : authRes.then(afterAuth, () => false);
            });
          };
          const [setReceiveGate, getReceiveGate, clearReceiveGate] = initSingleHandler("onReceive", () => syncReceiveGate());
          syncReceiveGate();
          rawAction.onProgress((progress, peerId, metadata) => {
            if (hasProgressListeners()) {
              const [, userMeta] = extractWireMeta(metadata);
              emitProgress(progress, withMetadata({
                peerId,
                userId: userIdOf(peerId)
              }, userMeta));
            }
          });
          const prepareSendMeta = async (userMeta) => {
            if (!hasRoleGuard) return userMeta;
            if (!deps.getLocalActionCert) throw mkErr(`${insufficientAuthPrefix} for action "${type}": requires [${requiredRoles.join(", ")}]`);
            const cert = await deps.getLocalActionCert(requiredRoles, type);
            return wrapAuthMetadata(cert, userMeta);
          };
          if (kind === "message") {
            const receiveMessage = (payload, peerId, metadata) => {
              if (hasRoleGuard && (!deps.authorizePeerAction || deps.authorizePeerAction(peerId, requiredRoles) !== true)) return;
              const [, userMeta] = extractAuthMetadata(metadata);
              emitMessage(payload, buildPeerContext(peerId, userMeta));
            };
            const [subMessage, emitMessage, clearMessage] = createEventEmitter("action handler", (active) => rawAction.onMessage(active ? receiveMessage : null));
            const action = lockMethods({
              send: async (data, options = {}) => {
                throwIfAborted(options.signal);
                const wireMetadata = hasRoleGuard ? await prepareSendMeta(options.metadata) : options.metadata;
                await rawAction.send(data, deps.resolveSendTarget ? deps.resolveSendTarget(options.target, false) : options.target, wireMetadata, toProgressBridge(options.onProgress, options.metadata), options.signal);
              },
              onMessage: (handler, options) => subMessage(handler, options),
              onReceive: (handler, options) => setReceiveGate(handler, options),
              onReceiveProgress: (handler, options) => subProgress(handler, options)
            }, [
              "onMessage",
              "onReceive",
              "onReceiveProgress"
            ]);
            publicActions[type] = {
              kind,
              requiredRoles,
              action,
              internal,
              clear: () => {
                clearMessage();
                clearReceiveGate();
                clearProgress();
              }
            };
            return action;
          }
          rawAction.onReject((peerId, metadata, reason) => {
            const parsed = getRequestMetadata(metadata);
            if (parsed) responseAction.send(null, peerId, {
              r: parsed[0],
              e: reason
            }).catch(noOp2);
          });
          const receiveRequest = (payload, peerId, metadata) => {
            const parsed = getRequestMetadata(metadata);
            if (!parsed) return;
            const requestId = parsed[0];
            let peerControllers = activeRequestControllers.get(peerId);
            if ((peerControllers?.size ?? 0) >= maxConcurrentRequestsPerPeer) {
              responseAction.send(null, peerId, {
                r: requestId,
                e: "too many concurrent requests"
              }).catch(noOp2);
              return;
            }
            const controller = new AbortController();
            if (!peerControllers) {
              peerControllers = /* @__PURE__ */ new Set();
              activeRequestControllers.set(peerId, peerControllers);
            }
            peerControllers.add(controller);
            const runHandler = async () => {
              if (hasRoleGuard && (!deps.authorizePeerAction || await deps.authorizePeerAction(peerId, requiredRoles) !== true)) throw mkErr(`${insufficientAuthPrefix} for request`);
              const handler = getRequestGate();
              if (!handler) throw mkErr("no active request handler");
              const [, userMeta] = extractAuthMetadata(parsed[1]);
              const response = await handler(payload, {
                ...buildPeerContext(peerId, userMeta),
                signal: controller.signal
              });
              if (response === void 0) throw mkErr("request handler returned undefined");
              return response;
            };
            runHandler().then((response) => controller.signal.aborted ? void 0 : responseAction.send(response, peerId, { r: requestId }, void 0, controller.signal), (error) => controller.signal.aborted ? void 0 : responseAction.send(null, peerId, {
              r: requestId,
              e: toErrorMessage(error, requestFailedMsg).slice(0, 512)
            }, void 0, controller.signal)).catch(noOp2).finally(() => {
              const set = activeRequestControllers.get(peerId);
              set?.delete(controller);
              if (set && !set.size) activeRequestControllers.delete(peerId);
              controller.abort();
            });
          };
          const [setRequestGate, getRequestGate, clearRequestGate] = initSingleHandler("onRequest", (handler) => rawAction.onMessage(handler ? receiveRequest : null));
          const requestToResolvedPeer = async (data, resolvedTarget, displayTarget, options) => {
            const { metadata, onProgress, signal, timeoutMs } = options;
            throwIfAborted(signal);
            if (!hasActivePeer(resolvedTarget)) throw makeActionError("disconnected", noActivePeerMsg(displayTarget));
            const requestId = crypto.randomUUID();
            const controller = new AbortController();
            const { promise: responsePromise, resolve, reject } = Promise.withResolvers();
            responsePromise.catch(noOp2);
            const waiter = {
              requestId,
              peerId: resolvedTarget,
              state: {
                phase: "preparing",
                controller
              },
              getReceive: getReceiveGate,
              emitReceiveProgress: emitProgress,
              resolve: (payload) => {
                if (closeWaiter(waiter)) resolve(payload);
              },
              reject: (err) => {
                if (closeWaiter(waiter)) reject(err);
              }
            };
            requestWaiters.set(requestId, waiter);
            if (signal) {
              const rejectAsAborted = () => {
                waiter.reject(makeActionError("aborted", operationAbortedMsg));
              };
              if (signal.aborted) rejectAsAborted();
              else signal.addEventListener("abort", rejectAsAborted, {
                once: true,
                signal: controller.signal
              });
            }
            if (isWaiterSettled(waiter)) return await responsePromise;
            let innerMeta = metadata;
            if (hasRoleGuard) {
              try {
                innerMeta = await prepareSendMeta(metadata);
              } catch (err) {
                waiter.reject(toError(err, requestFailedMsg));
                return await responsePromise;
              }
              if (isWaiterSettled(waiter)) return await responsePromise;
              if (!hasActivePeer(resolvedTarget)) {
                waiter.reject(makeActionError("disconnected", noActivePeerMsg(displayTarget)));
                return await responsePromise;
              }
            }
            if (!activateWaiter(waiter, timeoutMs)) return await responsePromise;
            try {
              const sendSignal = signal ? AbortSignal.any([controller.signal, signal]) : controller.signal;
              rawAction.send(data, resolvedTarget, innerMeta === void 0 ? { r: requestId } : {
                r: requestId,
                m: innerMeta
              }, toProgressBridge(onProgress, metadata), sendSignal).catch((err) => {
                waiter.reject(toError(err, requestFailedMsg));
              });
              return await responsePromise;
            } finally {
              waiter.reject(makeActionError("aborted", operationAbortedMsg));
            }
          };
          const requestOne = (data, options) => {
            const { target, ...rest } = options;
            return requestToResolvedPeer(data, resolveReqPeer(target), target, rest);
          };
          const lockedAction = lockMethods({
            request: requestOne,
            requestMany: async (data, options) => {
              const { targets, onResult, ...requestOptions } = options;
              throwIfAborted(requestOptions.signal);
              return all(targets.map(async (target) => {
                const resolvedTarget = resolveReqPeer(target);
                const base = {
                  peerId: resolvedTarget,
                  userId: userIdOf(resolvedTarget) || target
                };
                let result;
                try {
                  result = {
                    ...base,
                    status: "fulfilled",
                    value: await requestToResolvedPeer(data, resolvedTarget, target, requestOptions)
                  };
                } catch (err) {
                  const error = toError(err, requestFailedMsg);
                  if (error.kind === "aborted" || !error.kind) throw error;
                  result = error.kind === "timeout" || error.kind === "disconnected" ? {
                    ...base,
                    status: error.kind
                  } : {
                    ...base,
                    status: "rejected",
                    error
                  };
                }
                onResult?.(result);
                return result;
              }));
            },
            onRequest: (handler, options) => setRequestGate(handler, options),
            onReceive: (handler, options) => setReceiveGate(handler, options),
            onReceiveProgress: (handler, options) => subProgress(handler, options)
          }, [
            "onRequest",
            "onReceive",
            "onReceiveProgress"
          ]);
          publicActions[type] = {
            kind,
            requiredRoles,
            action: lockedAction,
            internal,
            clear: () => {
              clearRequestGate();
              clearReceiveGate();
              clearProgress();
            }
          };
          return lockedAction;
        };
        return {
          makeAction: ((type, config) => makeActionCore(type, config, false)),
          makeInternalAction,
          makeInternalRequestAction: (type) => {
            const wireType = type.startsWith("@_") ? type : `${"@_"}${type}`;
            return makeActionCore(wireType, { kind: "request" }, true);
          },
          handleData,
          clearPeer,
          clearListeners: () => {
            values(publicActions).forEach((entry) => {
              if (!entry.internal) entry.clear();
            });
          }
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/handshake.mjs
  var peerIdentityErr, handshakeDisconnectErr, defaultHandshakeTimeoutMs, maxBufferedHandshakeMessages, hsStepKey, hsDomain, extractDtlsFingerprints, parseAndVerifyPeerIdentityClaims, verifyTranscriptDualSignatures, createIdentityHandshake, clearQueue, clearEntryTimer, createHandshakeManager;
  var init_handshake = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/handshake.mjs"() {
      init_identity();
      init_primitives();
      init_utils();
      peerIdentityErr = /* @__PURE__ */ mkErr("peer identity verification failed");
      handshakeDisconnectErr = /* @__PURE__ */ mkErr("peer disconnected during handshake");
      defaultHandshakeTimeoutMs = 1e4;
      maxBufferedHandshakeMessages = 16;
      hsStepKey = `__${libId}_id`;
      hsDomain = /* @__PURE__ */ domainTag("id-hs", 2);
      extractDtlsFingerprints = (sdp) => {
        if (!sdp || typeof sdp !== "string") return [];
        const matches = sdp.matchAll(/^a=fingerprint:([^\r\n]+)$/gm);
        const set = /* @__PURE__ */ new Set();
        for (const m of matches) {
          const val = m[1]?.trim().toLowerCase();
          if (val) set.add(val);
        }
        return [...set].sort();
      };
      parseAndVerifyPeerIdentityClaims = async (raw, expectedStep, remotePeerId, expectedRemoteDtls, localDtls = []) => {
        if (!raw || typeof raw !== "object") throw peerIdentityErr;
        const msg = raw;
        if (msg[hsStepKey] !== expectedStep || typeof msg.n !== "string" || msg.n.length < 16 || !Array.isArray(msg.dtls) || !isStr(msg.uid) || typeof msg.pk !== "string" || typeof msg.uk !== "string" || expectedStep === 2 && (typeof msg.ps !== "string" || typeof msg.us !== "string")) throw peerIdentityErr;
        const dtls = msg.dtls.filter((x) => typeof x === "string");
        if (expectedRemoteDtls.length > 0 && expectedRemoteDtls.join(",") !== dtls.join(",") || localDtls.length > 0 && dtls.length === 0) throw mkErr("DTLS fingerprint mismatch");
        const peerPubJwk = compactPubToJwk(msg.pk);
        const userPubJwk = compactPubToJwk(msg.uk);
        if (!peerPubJwk || !userPubJwk) throw peerIdentityErr;
        const [peerOk, userOk] = await all([verifyPeerIdKey(remotePeerId, peerPubJwk), verifyUserIdKey(msg.uid, userPubJwk)]);
        if (!peerOk || !userOk) throw peerIdentityErr;
        return [
          msg.n,
          dtls,
          msg.uid,
          peerPubJwk,
          userPubJwk,
          typeof msg.ps === "string" ? msg.ps : void 0,
          typeof msg.us === "string" ? msg.us : void 0
        ];
      };
      verifyTranscriptDualSignatures = async (transcriptBytes, peerSigB64, userSigB64, peerPubJwk, userPubJwk) => {
        const [peerOk, userOk] = await all([verifyWithP256(fromBase64Url(peerSigB64), transcriptBytes, peerPubJwk), verifyWithP256(fromBase64Url(userSigB64), transcriptBytes, userPubJwk)]);
        if (!peerOk || !userOk) throw peerIdentityErr;
      };
      createIdentityHandshake = (deps) => {
        const { endpointIdentityP, appId, roomId, getUserIdentity, onVerified } = deps;
        const signTranscript = async (transcriptBytes, localUser) => {
          const localEndpoint = await endpointIdentityP;
          const [psBytes, usBytes] = await all([localEndpoint.sign(transcriptBytes), localUser.sign(transcriptBytes)]);
          return {
            ps: toBase64Url(psBytes),
            us: toBase64Url(new Uint8Array(usBytes))
          };
        };
        const encodeTranscript = (resolvedRoomId, initPeerId, respPeerId, initNonce, respNonce, initDtls, respDtls, initUid, respUid) => encodeBytes(toJson([
          hsDomain,
          appId,
          resolvedRoomId,
          initPeerId,
          respPeerId,
          initNonce,
          respNonce,
          initDtls,
          respDtls,
          initUid,
          respUid
        ]));
        const run = async (remotePeerId, send, receive, isInitiator, peerHandle) => {
          const [resolvedRoomId, localUser, localEndpoint] = await all([
            roomId,
            getUserIdentity(),
            endpointIdentityP
          ]);
          const effectiveSelfId = localEndpoint.peerId;
          const peer = peerHandle ?? deps.getPeerHandle?.(remotePeerId);
          const localDtls = extractDtlsFingerprints(peer?.connection?.localDescription?.sdp);
          const remoteDtls = extractDtlsFingerprints(peer?.connection?.remoteDescription?.sdp);
          if (peer?.connection && (!localDtls.length || !remoteDtls.length)) throw mkErr("DTLS fingerprint missing");
          const sendClaims = (step2, n, extra) => send({
            [hsStepKey]: step2,
            n,
            dtls: localDtls,
            uid: localUser.userId,
            pk: jwkToCompactPub(localEndpoint.signPubJwk),
            uk: jwkToCompactPub(localUser.signPubJwk),
            ...extra
          });
          const verifyStep = (raw, step2) => parseAndVerifyPeerIdentityClaims(raw, step2, remotePeerId, remoteDtls, localDtls);
          const resolveRemoteDtls = (claimed) => remoteDtls.length > 0 ? remoteDtls : claimed;
          const toVerified = (userId, peerPubKey, userPubKey) => ({
            userId,
            peerPubKey,
            userPubKey
          });
          if (isInitiator) {
            const initNonce = crypto.randomUUID();
            await sendClaims(1, initNonce);
            const { data: step2 } = await receive();
            const [rNonce, rDtls, rUid, rPeerPub, rUserPub, rPs, rUs] = await verifyStep(step2, 2);
            const transcriptBytes2 = encodeTranscript(resolvedRoomId, effectiveSelfId, remotePeerId, initNonce, rNonce, localDtls, resolveRemoteDtls(rDtls), localUser.userId, rUid);
            await verifyTranscriptDualSignatures(transcriptBytes2, rPs, rUs, rPeerPub, rUserPub);
            const sigs = await signTranscript(transcriptBytes2, localUser);
            const sendStep3 = () => send({
              [hsStepKey]: 3,
              ...sigs
            });
            const verified2 = toVerified(rUid, rPeerPub, rUserPub);
            try {
              onVerified?.(remotePeerId, verified2, peer);
            } catch (err) {
              if (err === peerBannedErr) await sendStep3();
              throw err;
            }
            await sendStep3();
            return verified2;
          }
          const { data: step1 } = await receive();
          const [iNonce, iDtls, iUid, iPeerPub, iUserPub] = await verifyStep(step1, 1);
          const respNonce = crypto.randomUUID();
          const transcriptBytes = encodeTranscript(resolvedRoomId, remotePeerId, effectiveSelfId, iNonce, respNonce, resolveRemoteDtls(iDtls), localDtls, iUid, localUser.userId);
          await sendClaims(2, respNonce, await signTranscript(transcriptBytes, localUser));
          const { data: step3 } = await receive();
          if (!step3 || typeof step3 !== "object") throw peerIdentityErr;
          const msg3 = step3;
          if (msg3[hsStepKey] !== 3 || typeof msg3.ps !== "string" || typeof msg3.us !== "string") throw peerIdentityErr;
          await verifyTranscriptDualSignatures(transcriptBytes, msg3.ps, msg3.us, iPeerPub, iUserPub);
          const verified = toVerified(iUid, iPeerPub, iUserPub);
          onVerified?.(remotePeerId, verified, peer);
          return verified;
        };
        return { run };
      };
      clearQueue = (queue, error) => {
        queue.messages.length = 0;
        for (const [, reject] of queue.waiters.splice(0)) reject(error);
      };
      clearEntryTimer = (entry) => {
        if ("timer" in entry) resetTimer(entry.timer);
      };
      createHandshakeManager = (deps) => {
        const { selfIdP, onPeerHandshake, onHandshakeError, deferResponderReady, sendHandshakeData, sendHandshakeReady, onLocalHandshakePassed, acquireAdmissionSlot, beforeSendHandshakeReady, onActivate, onFailure } = deps;
        const peerStates = /* @__PURE__ */ new Map();
        const getCurrentPending = (id, peer) => {
          const entry = peerStates.get(id);
          if (!entry || entry.phase === "active" || peer && entry.peer !== peer) return;
          return entry;
        };
        const activatePeer = (id, entry) => {
          clearEntryTimer(entry);
          peerStates.set(id, {
            phase: "active",
            peer: entry.peer
          });
          onActivate(id, entry.peer);
        };
        const failPeerHandshake = (id, peer, reason) => {
          const entry = peerStates.get(id);
          if (!entry || entry.peer !== peer) return;
          clearEntryTimer(entry);
          onHandshakeError?.(id, reason);
          onFailure(id, peer, reason);
        };
        const beginPreparingReady = (id, peer, timer2, remoteReady) => {
          if (!acquireAdmissionSlot(id, peer)) return;
          const current = getCurrentPending(id, peer);
          if (!current) return;
          const nextRemoteReady = remoteReady || current.phase === "awaiting-remote-ready" || "remoteReady" in current && current.remoteReady;
          peerStates.set(id, {
            phase: "preparing-ready",
            peer,
            timer: timer2,
            remoteReady: nextRemoteReady
          });
          const finishReady = (payload) => {
            const preparing = peerStates.get(id);
            if (!preparing || preparing.phase !== "preparing-ready" || preparing.peer !== peer) return;
            const isRemoteReady = preparing.remoteReady;
            if (isRemoteReady) {
              clearEntryTimer(preparing);
              peerStates.set(id, {
                phase: "active",
                peer
              });
            } else peerStates.set(id, {
              phase: "awaiting-peer-ready",
              peer,
              timer: preparing.timer
            });
            sendHandshakeReady(payload || "", id).catch((err) => failPeerHandshake(id, peer, mkErr(`handshake ready send failed: ${toErrorMessage(err, "send failed")}`)));
            if (isRemoteReady) onActivate(id, peer);
          };
          let prep;
          try {
            prep = beforeSendHandshakeReady(id, peer);
          } catch {
            prep = void 0;
          }
          if (prep) {
            prep.then(finishReady, () => finishReady());
            return;
          }
          finishReady();
        };
        const clearPeerInternal = (id, error) => {
          const entry = peerStates.get(id);
          if (!entry) return;
          clearEntryTimer(entry);
          if ("queue" in entry) clearQueue(entry.queue, error);
          peerStates.delete(id);
        };
        return {
          addPeer: (id, peer) => {
            if (peerStates.has(id)) clearPeerInternal(id, handshakeDisconnectErr);
            peerStates.set(id, {
              phase: "added",
              peer,
              queue: {
                messages: [],
                waiters: []
              },
              remoteReady: false
            });
          },
          clearPeer: clearPeerInternal,
          canReceiveFromPeer: (id, receiveWhilePending) => {
            const entry = peerStates.get(id);
            return Boolean(entry && (entry.phase === "active" || receiveWhilePending));
          },
          start: (id, peer) => {
            const existing = peerStates.get(id);
            if (!existing || existing.phase !== "added" || existing.peer !== peer) return;
            const timer2 = setTimeout(() => failPeerHandshake(id, peer, mkErr(`handshake timed out after ${defaultHandshakeTimeoutMs}ms`)), defaultHandshakeTimeoutMs);
            unrefTimer(timer2);
            peerStates.set(id, {
              phase: "running-steps",
              peer,
              timer: timer2,
              role: "resolving",
              queue: existing.queue,
              remoteReady: existing.remoteReady
            });
            const sendHandshake = async (data, metadata) => {
              if (peerStates.get(id)?.peer !== peer) throw handshakeDisconnectErr;
              await sendHandshakeData(data, id, metadata);
            };
            const receiveHandshake = () => new Promise((resolve, reject) => {
              const current = peerStates.get(id);
              if (!current || current.peer !== peer || current.phase !== "running-steps") {
                reject(handshakeDisconnectErr);
                return;
              }
              const buffered = current.queue.messages.shift();
              if (buffered) {
                resolve(buffered);
                return;
              }
              current.queue.waiters.push([resolve, reject]);
            });
            selfIdP.then((effectiveSelfId) => {
              const isInitiator = effectiveSelfId < id;
              const current = peerStates.get(id);
              if (current?.phase === "running-steps" && current.peer === peer) peerStates.set(id, {
                ...current,
                role: isInitiator ? "initiator" : "responder"
              });
              return onPeerHandshake(id, sendHandshake, receiveHandshake, isInitiator, peer);
            }).then(() => {
              const current = peerStates.get(id);
              if (!current || current.phase !== "running-steps" || current.peer !== peer) return;
              clearQueue(current.queue, handshakeDisconnectErr);
              if (!onLocalHandshakePassed(id, peer)) return;
              const latest = peerStates.get(id);
              if (!latest || latest.phase !== "running-steps" || latest.peer !== peer) return;
              if (deferResponderReady && latest.role === "responder" && !latest.remoteReady) {
                peerStates.set(id, {
                  phase: "awaiting-remote-ready",
                  peer,
                  timer: latest.timer
                });
                return;
              }
              beginPreparingReady(id, peer, latest.timer, latest.remoteReady);
            }).catch((err) => failPeerHandshake(id, peer, toError(err, "handshake failed")));
          },
          receiveData: (data, id, metadata) => {
            const entry = peerStates.get(id);
            if (!entry || !("queue" in entry)) return;
            const payload = metadata === void 0 ? { data } : {
              data,
              metadata
            };
            const waiter = entry.queue.waiters.shift();
            if (waiter) {
              waiter[0](payload);
              return;
            }
            if (entry.queue.messages.length >= maxBufferedHandshakeMessages) {
              failPeerHandshake(id, entry.peer, mkErr("too many pending handshake messages"));
              return;
            }
            entry.queue.messages.push(payload);
          },
          receiveReady: (id) => {
            const entry = peerStates.get(id);
            if (!entry || entry.phase === "active") return;
            switch (entry.phase) {
              case "added":
              case "running-steps":
              case "preparing-ready":
                peerStates.set(id, {
                  ...entry,
                  remoteReady: true
                });
                return;
              case "awaiting-remote-ready":
                beginPreparingReady(id, entry.peer, entry.timer, true);
                return;
              case "awaiting-peer-ready":
                activatePeer(id, entry);
                return;
              default:
                unreachable(entry);
            }
          },
          getPeer: (id) => peerStates.get(id)?.peer
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/media.mjs
  var isStreamTracked, toParsedMediaMeta, tracksOf, streamIdOf, waitingForTracks, bindTargetEvent, makeStreamKeyGetter, createMediaIdentityCache, findWaitingStream, countWaitingStreams, createMediaManager;
  var init_media = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/media.mjs"() {
      init_primitives();
      init_emitter();
      init_utils();
      isStreamTracked = (entry) => entry?.phase === "waiting" || entry?.phase === "active";
      toParsedMediaMeta = (value) => {
        if (!isObj(value) || typeof value["k"] !== "string") return null;
        const rawTrackCount = value["t"];
        const hasMetadata = Object.hasOwn(value, "m");
        return {
          key: value["k"],
          streamId: typeof value["s"] === "string" ? value["s"] : void 0,
          expectedTrackCount: typeof rawTrackCount === "number" && Number.isInteger(rawTrackCount) && rawTrackCount >= 0 ? rawTrackCount : void 0,
          hasMetadata,
          metadata: hasMetadata ? value["m"] : void 0
        };
      };
      tracksOf = (stream) => stream?.getTracks?.() ?? [];
      streamIdOf = (stream) => typeof stream.id === "string" ? stream.id : void 0;
      waitingForTracks = (expectedCount, currentTracks) => expectedCount !== void 0 && expectedCount > 0 && currentTracks.length < expectedCount;
      bindTargetEvent = (target, event, listener, cleanups) => {
        if (typeof target.addEventListener === "function" && typeof target.removeEventListener === "function") {
          target.addEventListener(event, listener);
          cleanups.push(() => {
            target.removeEventListener?.(event, listener);
          });
        }
      };
      makeStreamKeyGetter = () => {
        const localStreamKeys = /* @__PURE__ */ new WeakMap();
        return (stream) => {
          let key = localStreamKeys.get(stream);
          if (!key) {
            key = crypto.randomUUID();
            localStreamKeys.set(stream, key);
          }
          return key;
        };
      };
      createMediaIdentityCache = () => {
        const remoteStreamsByKey = /* @__PURE__ */ new Map();
        const remoteStreamsById = /* @__PURE__ */ new Map();
        const remoteStreamKeys = /* @__PURE__ */ new WeakMap();
        return {
          getStreamKey: makeStreamKeyGetter(),
          rememberRemoteStream: (key, stream, streamId) => {
            const previous = remoteStreamKeys.get(stream);
            if (previous !== void 0 && remoteStreamsByKey.get(previous) === stream) remoteStreamsByKey.delete(previous);
            remoteStreamKeys.set(stream, key);
            remoteStreamsByKey.set(key, stream);
            if (streamId) remoteStreamsById.set(streamId, stream);
          },
          getRemoteStream: (key, streamId) => remoteStreamsByKey.get(key) ?? (streamId ? remoteStreamsById.get(streamId) : void 0),
          hasRemoteMedia: () => remoteStreamsByKey.size > 0,
          clearRemote: () => {
            remoteStreamsByKey.clear();
            remoteStreamsById.clear();
          }
        };
      };
      findWaitingStream = (peerState, streamId) => {
        for (const [stream, record] of peerState.streams) if (record.phase === "waiting" && (!streamId || stream.id === streamId)) return stream;
      };
      countWaitingStreams = (peerState) => {
        let count = 0;
        for (const record of peerState.streams.values()) if (record.phase === "waiting") count++;
        return count;
      };
      createMediaManager = ({ iterate, isActive, preparePeer, getPeerUserId, onPeerError, onPeerMediaPinChange }) => {
        const peerRemoteMedia = /* @__PURE__ */ new Map();
        const peerLocalMedia = /* @__PURE__ */ new Map();
        const [subStream, emitStreamEvt, clearStreamEvt] = createEventEmitter("peer stream handler");
        const getLocalStreamKey = makeStreamKeyGetter();
        const localStreamMetas = /* @__PURE__ */ new WeakMap();
        const localStreamRawTracks = /* @__PURE__ */ new WeakMap();
        const globalReplacedTracks = /* @__PURE__ */ new WeakMap();
        let nextLocalSyncGen = 0;
        const ensurePeerRemoteMedia = (id) => {
          let state = peerRemoteMedia.get(id);
          if (!state) {
            state = {
              identityCache: createMediaIdentityCache(),
              metaQueue: [],
              streams: /* @__PURE__ */ new Map()
            };
            peerRemoteMedia.set(id, state);
          }
          return state;
        };
        const ensurePeerLocalMedia = (id) => {
          let state = peerLocalMedia.get(id);
          if (!state) {
            state = { streams: /* @__PURE__ */ new Map() };
            peerLocalMedia.set(id, state);
          }
          return state;
        };
        const hasActiveRemoteMediaForPeer = (id) => {
          const remote = peerRemoteMedia.get(id);
          if (!remote) return false;
          for (const record of remote.streams.values()) if (record.phase === "active") return true;
          return false;
        };
        const hasSyncedLocalMediaForPeer = (id) => Boolean(peerLocalMedia.get(id)?.streams.size);
        const updatePeerPin = (id) => {
          onPeerMediaPinChange?.(id, hasActiveRemoteMediaForPeer(id) || hasSyncedLocalMediaForPeer(id));
        };
        const getMediaPeer = async (id, directPeer) => {
          const mediaPeer = directPeer ?? (preparePeer ? await preparePeer(id) : void 0);
          if (!mediaPeer) throw peerDisconnectedErr;
          return mediaPeer;
        };
        const resolveTrack = (track) => {
          let current = track;
          const seen = /* @__PURE__ */ new Set();
          while (!seen.has(current)) {
            const next = globalReplacedTracks.get(current);
            if (!next) break;
            seen.add(current);
            current = next;
          }
          return current;
        };
        const resolveStreamTracks = (stream) => {
          const rawTracks = tracksOf(stream);
          const prevRaw = localStreamRawTracks.get(stream);
          if (prevRaw) {
            for (const track of rawTracks) if (!prevRaw.has(track)) globalReplacedTracks.delete(track);
          }
          localStreamRawTracks.set(stream, new Set(rawTracks));
          return rawTracks.map(resolveTrack);
        };
        const isRemoteStreamActive = (stream, hadTracks) => {
          if ("active" in stream && stream.active === false) return false;
          const tracks = stream.getTracks?.();
          if (!tracks) return true;
          if (hadTracks && tracks.length === 0) return false;
          return tracks.length === 0 || !tracks.every((t) => t?.readyState === "ended");
        };
        const deactivateRemoteStream = (id, peerState, stream, entry) => {
          if (peerState.streams.get(stream) !== entry) return;
          entry.cleanup();
          peerState.streams.set(stream, {
            phase: "inactive",
            key: entry.key
          });
          updatePeerPin(id);
        };
        const deactivateAllPeerRemoteStreams = (peerState) => {
          for (const [stream, record] of Array.from(peerState.streams.entries())) switch (record.phase) {
            case "waiting":
              record.cleanup();
              peerState.streams.delete(stream);
              break;
            case "active":
              record.cleanup();
              peerState.streams.set(stream, {
                phase: "inactive",
                key: record.key
              });
              break;
            case "inactive":
              break;
            default:
              unreachable(record);
          }
        };
        const toMediaCtx = (id, hasMetadata, metadata) => {
          const userId = getPeerUserId ? getPeerUserId(id) : id;
          return hasMetadata && metadata !== void 0 ? {
            peerId: id,
            userId,
            metadata
          } : {
            peerId: id,
            userId
          };
        };
        const matchQueuedMetaForStream = (peerState, stream) => {
          if (!peerState.metaQueue.length) return null;
          const streamId = streamIdOf(stream);
          const index = streamId ? peerState.metaQueue.findIndex((meta) => !meta.streamId || meta.streamId === streamId) : 0;
          if (index < 0) return null;
          const candidate = peerState.metaQueue[index];
          if (waitingForTracks(candidate.expectedTrackCount, tracksOf(stream))) return null;
          peerState.metaQueue.splice(index, 1);
          return candidate;
        };
        const tryPromoteStreamFromQueuedMeta = (id, stream) => {
          if (!isActive(id)) return false;
          const peerState = peerRemoteMedia.get(id);
          if (!peerState) return false;
          const matched = matchQueuedMetaForStream(peerState, stream);
          if (!matched) return false;
          activateRemoteStream(id, peerState, matched.key, stream, matched.hasMetadata, matched.metadata);
          return true;
        };
        const ensureWaitingStream = (id, peerState, stream) => {
          const existing = peerState.streams.get(stream);
          if (isStreamTracked(existing)) return;
          if (countWaitingStreams(peerState) >= 64) return;
          const cleanups = [];
          bindTargetEvent(stream, "addtrack", () => {
            tryPromoteStreamFromQueuedMeta(id, stream);
          }, cleanups);
          peerState.streams.set(stream, {
            phase: "waiting",
            cleanup: () => {
              while (cleanups.length > 0) cleanups.pop()();
            }
          });
        };
        const activateRemoteStream = (id, peerState, key, stream, hasMetadata, metadata) => {
          if (!isActive(id)) return;
          peerState.identityCache.rememberRemoteStream(key, stream, streamIdOf(stream));
          const prev = peerState.streams.get(stream);
          if (isStreamTracked(prev)) prev.cleanup();
          const curTracks = tracksOf(stream);
          let hadTracks = Boolean(prev?.phase === "active" && prev.hadTracks || curTracks.length > 0);
          if (!isRemoteStreamActive(stream, hadTracks)) {
            peerState.streams.set(stream, {
              phase: "inactive",
              key
            });
            if (prev?.phase === "active") updatePeerPin(id);
            return;
          }
          const metaSig = hasMetadata && metadata !== void 0 ? `m:${toJson(metadata)}` : "";
          const prevEmittedSig = prev?.phase === "active" ? prev.emittedSig : void 0;
          const cleanups = [];
          const observedTracks = /* @__PURE__ */ new Set();
          const cleanup = () => {
            while (cleanups.length > 0) cleanups.pop()();
          };
          let currentEntry = {
            phase: "active",
            key,
            hasMetadata,
            metadata,
            emittedSig: metaSig,
            hadTracks,
            cleanup
          };
          const pruneIfInactive = () => {
            if (!isRemoteStreamActive(stream, hadTracks)) deactivateRemoteStream(id, peerState, stream, currentEntry);
          };
          const observeTrack = (track) => {
            if (!track || observedTracks.has(track)) return;
            observedTracks.add(track);
            if (!hadTracks) {
              hadTracks = true;
              if (peerState.streams.get(stream) === currentEntry) {
                currentEntry = {
                  ...currentEntry,
                  hadTracks: true
                };
                peerState.streams.set(stream, currentEntry);
              }
            }
            bindTargetEvent(track, "ended", pruneIfInactive, cleanups);
          };
          const onDynamicTrackAdded = () => {
            if (peerState.streams.get(stream) !== currentEntry) return;
            for (const track of tracksOf(stream)) observeTrack(track);
            if (!tryPromoteStreamFromQueuedMeta(id, stream)) pruneIfInactive();
          };
          bindTargetEvent(stream, "removetrack", pruneIfInactive, cleanups);
          bindTargetEvent(stream, "inactive", pruneIfInactive, cleanups);
          bindTargetEvent(stream, "addtrack", onDynamicTrackAdded, cleanups);
          for (const track of curTracks) observeTrack(track);
          currentEntry = {
            ...currentEntry,
            hadTracks
          };
          peerState.streams.set(stream, currentEntry);
          updatePeerPin(id);
          if (prevEmittedSig !== metaSig) emitStreamEvt(stream, toMediaCtx(id, hasMetadata, metadata));
        };
        return {
          addStream: async (stream, options, sendMeta) => {
            const key = getLocalStreamKey(stream);
            const metadata = Object.hasOwn(options, "metadata") ? (localStreamMetas.set(stream, options.metadata), options.metadata) : localStreamMetas.get(stream);
            const initialEffectiveTracks = resolveStreamTracks(stream);
            await all(iterate(options.target, async (id, directPeer) => {
              const opGen = ++nextLocalSyncGen;
              const peerLocal = ensurePeerLocalMedia(id);
              const prevEntry = peerLocal.streams.get(stream);
              peerLocal.streams.set(stream, prevEntry?.phase === "synced" ? {
                phase: "synced",
                syncGen: opGen,
                appliedTracks: prevEntry.appliedTracks
              } : {
                phase: "syncing-initial",
                syncGen: opGen
              });
              updatePeerPin(id);
              const rollbackInitialIfCurrent = () => {
                const curLocal = peerLocalMedia.get(id);
                const cur = curLocal?.streams.get(stream);
                if (cur?.syncGen === opGen && cur.phase === "syncing-initial") {
                  curLocal.streams.delete(stream);
                  if (!curLocal.streams.size) peerLocalMedia.delete(id);
                  updatePeerPin(id);
                }
              };
              let mediaPeer;
              try {
                mediaPeer = await getMediaPeer(id, directPeer);
              } catch (err) {
                rollbackInitialIfCurrent();
                throw err;
              }
              if (peerLocalMedia.get(id)?.streams.get(stream)?.syncGen !== opGen) return;
              try {
                await sendMeta({
                  k: key,
                  s: stream.id,
                  ...initialEffectiveTracks.length > 0 ? { t: initialEffectiveTracks.length } : {},
                  ...metadata === void 0 ? {} : { m: metadata }
                }, { target: id });
              } catch (err) {
                rollbackInitialIfCurrent();
                throw err;
              }
              const current = peerLocalMedia.get(id)?.streams.get(stream);
              if (!current || current.syncGen !== opGen) return;
              const latestRawTracks = tracksOf(stream);
              const latestEffectiveTracks = latestRawTracks.map(resolveTrack);
              switch (current.phase) {
                case "syncing-initial":
                  peerLocalMedia.get(id)?.streams.set(stream, {
                    phase: "synced",
                    syncGen: opGen,
                    appliedTracks: new Set(latestEffectiveTracks)
                  });
                  if (latestEffectiveTracks.length !== latestRawTracks.length || latestEffectiveTracks.some((track, index) => track !== latestRawTracks[index])) latestEffectiveTracks.forEach((track) => mediaPeer.addTrack(track, stream));
                  else mediaPeer.addStream(stream);
                  return;
                case "synced": {
                  const nextSet = new Set(latestEffectiveTracks);
                  for (const prevTrack of current.appliedTracks.difference(nextSet)) {
                    mediaPeer.removeTrack(prevTrack, stream);
                    current.appliedTracks.delete(prevTrack);
                  }
                  for (const nextTrack of nextSet.difference(current.appliedTracks)) {
                    mediaPeer.addTrack(nextTrack, stream);
                    current.appliedTracks.add(nextTrack);
                  }
                  return;
                }
                default:
                  unreachable(current);
              }
            }));
          },
          removeStream: (stream, target) => {
            if (!target) {
              localStreamMetas.delete(stream);
              localStreamRawTracks.delete(stream);
            }
            iterate(target, (id, directPeer) => {
              const peerLocal = peerLocalMedia.get(id);
              const prevEntry = peerLocal?.streams.get(stream);
              if (peerLocal) {
                peerLocal.streams.delete(stream);
                if (!peerLocal.streams.size) peerLocalMedia.delete(id);
              }
              updatePeerPin(id);
              if (!directPeer || prevEntry?.phase === "syncing-initial") return;
              directPeer.removeStream(stream);
              if (prevEntry?.phase === "synced") for (const track of prevEntry.appliedTracks.difference(new Set(tracksOf(stream)))) directPeer.removeTrack(track, stream);
            });
          },
          replaceTrack: async (oldTrack, newTrack, target) => {
            globalReplacedTracks.set(oldTrack, newTrack);
            globalReplacedTracks.delete(newTrack);
            await all(iterate(target, async (id, directPeer) => {
              const peerLocal = peerLocalMedia.get(id);
              let hasMatchingStream = false;
              if (peerLocal) {
                for (const [stream, streamEntry] of peerLocal.streams.entries()) if (streamEntry.phase === "synced" && streamEntry.appliedTracks.has(oldTrack)) {
                  streamEntry.appliedTracks.delete(oldTrack);
                  streamEntry.appliedTracks.add(newTrack);
                  hasMatchingStream = true;
                } else if (streamEntry.phase === "syncing-initial" && tracksOf(stream).some((raw) => raw === oldTrack || resolveTrack(raw) === newTrack)) hasMatchingStream = true;
              }
              if (!hasMatchingStream && !directPeer) return;
              await (await getMediaPeer(id, directPeer)).replaceTrack(oldTrack, newTrack);
            }));
          },
          receiveStreamMeta: (meta, id) => {
            if (!isActive(id)) return;
            const parsed = toParsedMediaMeta(meta);
            if (!parsed) return;
            const peerState = ensurePeerRemoteMedia(id);
            const waitingStream = findWaitingStream(peerState, parsed.streamId);
            const candidateStream = waitingStream ?? peerState.identityCache.getRemoteStream(parsed.key, parsed.streamId);
            const candidateTracks = tracksOf(candidateStream);
            if (candidateStream && (waitingStream !== void 0 || candidateTracks.length > 0) && !waitingForTracks(parsed.expectedTrackCount, candidateTracks)) {
              const staleMetaIdx = peerState.metaQueue.findIndex((item) => item.key === parsed.key);
              if (staleMetaIdx >= 0) peerState.metaQueue.splice(staleMetaIdx, 1);
              activateRemoteStream(id, peerState, parsed.key, candidateStream, parsed.hasMetadata, parsed.metadata);
              return;
            }
            if (candidateStream && waitingForTracks(parsed.expectedTrackCount, candidateTracks)) ensureWaitingStream(id, peerState, candidateStream);
            const existingIdx = peerState.metaQueue.findIndex((item) => item.key === parsed.key);
            if (existingIdx >= 0) {
              peerState.metaQueue[existingIdx] = parsed;
              return;
            }
            if (peerState.metaQueue.length >= 64) {
              warn("too many pending stream metadata messages");
              onPeerError(id, mkErr("too many pending media metadata messages"));
              return;
            }
            peerState.metaQueue.push(parsed);
          },
          receiveRemoteStream: (id, stream) => {
            if (!isActive(id)) return;
            const peerState = ensurePeerRemoteMedia(id);
            const matched = matchQueuedMetaForStream(peerState, stream);
            if (matched) {
              activateRemoteStream(id, peerState, matched.key, stream, matched.hasMetadata, matched.metadata);
              return;
            }
            ensureWaitingStream(id, peerState, stream);
          },
          clearPeer: (id) => {
            const remote = peerRemoteMedia.get(id);
            if (remote) {
              deactivateAllPeerRemoteStreams(remote);
              peerRemoteMedia.delete(id);
            }
            peerLocalMedia.delete(id);
            onPeerMediaPinChange?.(id, false);
          },
          clearListeners: () => {
            clearStreamEvt();
            for (const [id, peerState] of peerRemoteMedia) {
              deactivateAllPeerRemoteStreams(peerState);
              updatePeerPin(id);
            }
          },
          onPeerStream: (handler, options) => subStream(handler, options, () => {
            const items = [];
            for (const [id, peerState] of peerRemoteMedia) {
              if (!isActive(id)) {
                deactivateAllPeerRemoteStreams(peerState);
                updatePeerPin(id);
                continue;
              }
              for (const [stream, record] of Array.from(peerState.streams.entries())) {
                if (record.phase !== "active") continue;
                if (!isRemoteStreamActive(stream, record.hadTracks)) {
                  deactivateRemoteStream(id, peerState, stream, record);
                  continue;
                }
                items.push([stream, toMediaCtx(id, record.hasMetadata, record.metadata)]);
              }
            }
            return items;
          })
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/state.mjs
  var defaultMaxStateBytes, maxAllowedStateBytes, maxUserStateBytesPerUser, minSlotBroadcastIntervalMs, maxLiveRecordsPerSec, maxLiveRecordBurst, maxSyncRecordsPerBatch, maxPullPages, maxSyncChunkBytes, maxHandshakeStateBytes, handshakeStateDeadlineMs, offlineStagingTtlMs, maxFlushRetries, tombstoneBytes, allowedRecordKeys, stateRecordPayload, validateAndMeasureRecord, signStateRecord, compareStateRecords, maxHlc, toWireRecord, fromWireRecord, validateSlotArgs, getLiveEntry, estimateWireRecordBytes, sig82, quotaErr, createStateManager;
  var init_state = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/state.mjs"() {
      init_primitives();
      init_emitter();
      init_anti_entropy();
      init_identity();
      init_signal_handler();
      init_signed_record();
      init_utils();
      defaultMaxStateBytes = 16384;
      maxAllowedStateBytes = 65536;
      maxUserStateBytesPerUser = 65536;
      minSlotBroadcastIntervalMs = 40;
      maxLiveRecordsPerSec = 60;
      maxLiveRecordBurst = 120;
      maxSyncRecordsPerBatch = 1024;
      maxPullPages = 16;
      maxSyncChunkBytes = 184320;
      maxHandshakeStateBytes = 61440;
      handshakeStateDeadlineMs = 400;
      offlineStagingTtlMs = 5e3;
      maxFlushRetries = 8;
      tombstoneBytes = 32;
      allowedRecordKeys = /* @__PURE__ */ new Set([
        "v",
        "k",
        "appId",
        "roomId",
        "ns",
        "hlc",
        "peerId",
        "userId",
        "pub",
        "val",
        "del",
        "cert",
        "sig"
      ]);
      stateRecordPayload = (record, canonVal) => canonTag("state", [
        record.v,
        record.k,
        record.appId,
        record.roomId,
        record.ns,
        record.hlc,
        record.peerId,
        record.userId,
        record.pub,
        record.del === true ? null : canonVal ?? canonicalizeJson(record.val),
        record.del === true ? 1 : 0,
        record.cert?.sig ?? ""
      ]);
      validateAndMeasureRecord = (raw, maxBytes = Number.POSITIVE_INFINITY) => {
        if (!isObj(raw) || keys(raw).some((k) => !allowedRecordKeys.has(k))) return null;
        if (raw["v"] !== 1 || raw["k"] !== "s" && raw["k"] !== "u" || !isStr(raw["appId"]) || !isStr(raw["roomId"]) || !isStr(raw["ns"]) || raw["ns"].length > 256 || !isValidHlc(raw["hlc"]) || !isValidSignalPeerId(raw["peerId"]) || !isValidUserId(raw["userId"]) || typeof raw["pub"] !== "string" || !compactPubToJwk(raw["pub"]) || !isValidSig(raw["sig"]) || raw["cert"] !== void 0 && !validateRoleCertificateShape(raw["cert"])) return null;
        if (raw["del"] !== void 0) return raw["del"] === true && raw["k"] === "u" && raw["val"] === void 0 ? {
          rec: raw,
          bytes: tombstoneBytes,
          canonVal: void 0
        } : null;
        if (!("val" in raw) || raw["val"] === void 0) return null;
        const measured = canonicalizeAndMeasureJson(raw["val"], maxBytes);
        return Array.isArray(measured) ? {
          rec: raw,
          bytes: measured[1],
          canonVal: measured[0]
        } : null;
      };
      signStateRecord = async (signer, pubJwk, params, canonVal) => {
        const hlc = typeof params.hlc === "number" ? [params.hlc, 0] : params.hlc ?? [Date.now(), 0];
        const base = {
          v: 1,
          appId: params.appId,
          roomId: params.roomId,
          ns: params.ns,
          hlc,
          peerId: params.peerId,
          userId: params.userId,
          pub: jwkToCompactPub(pubJwk),
          ...params.cert ? { cert: params.cert } : {}
        };
        const unsigned = params.del === true ? {
          ...base,
          k: "u",
          del: true
        } : {
          ...base,
          k: params.kind ?? "s",
          val: params.val
        };
        const sig = await signWith(signer, stateRecordPayload(unsigned, canonVal));
        return {
          ...unsigned,
          sig
        };
      };
      compareStateRecords = (a, b) => compareHlc(a.hlc, b.hlc) || cmpStr(a.userId, b.userId) || cmpStr(a.peerId, b.peerId) || cmpStr(a.sig, b.sig);
      maxHlc = (a, b) => compareHlc(a, b) >= 0 ? a : b;
      toWireRecord = (rec, includePub) => ({
        v: rec.v,
        k: rec.k,
        ns: rec.ns,
        hlc: rec.hlc,
        peerId: rec.peerId,
        userId: rec.userId,
        ...includePub ? { pub: rec.pub } : {},
        ...rec.del === true ? { del: true } : { val: rec.val },
        ...rec.cert !== void 0 ? { cert: rec.cert } : {},
        sig: rec.sig
      });
      fromWireRecord = (raw, appId, roomId, pubMap) => {
        if (!isObj(raw) || "appId" in raw || "roomId" in raw) return null;
        const uid = raw["userId"];
        const pub = raw["pub"] === void 0 && isStr(uid) ? pubMap?.[uid] : raw["pub"];
        return {
          ...raw,
          appId,
          roomId,
          pub
        };
      };
      validateSlotArgs = (ns, initialValue, maxBytes, rolesOpt, rolesLoaded, defaultClosed, fnName, roleLabel) => {
        if (!isStr(ns) || ns.length > 256) throw mkErr(`${fnName} requires a non-empty namespace string`);
        const measuredInit = canonicalizeAndMeasureJson(initialValue === void 0 ? null : initialValue);
        if (!Array.isArray(measuredInit)) throw mkErr(`state "${ns}" initialValue must be valid JSON`);
        const initVal = fromJson(measuredInit[0]);
        if (maxBytes !== void 0 && (!isPosSafeInt(maxBytes) || maxBytes > maxAllowedStateBytes)) throw mkErr(`state "${ns}" maxBytes must be a positive integer <= ${maxAllowedStateBytes}`);
        if (rolesOpt !== void 0 && !rolesLoaded) throw requiresRolesErr(roleLabel);
        let reqRoles = null;
        if (rolesLoaded) {
          if (rolesOpt === void 0) reqRoles = defaultClosed ? ["admin"] : null;
          else {
            const raw = [rolesOpt].flat();
            if (!raw.includes("*")) {
              const list = raw.filter(Boolean);
              if (!list.length) throw mkErr(`${roleLabel} roles must not be empty; use "*" for open`);
              reqRoles = list;
            }
          }
        }
        return [
          initVal,
          maxBytes ?? defaultMaxStateBytes,
          reqRoles
        ];
      };
      getLiveEntry = (slot, key) => {
        const entry = slot.entries.get(key);
        return entry && !entry.rec.del ? entry : void 0;
      };
      estimateWireRecordBytes = (wire) => encodeBytes(toJson(wire)).byteLength + 120;
      sig82 = (rec) => rec.sig.slice(0, 8);
      quotaErr = (ns) => mkErr(`state "${ns}" exceeds user quota`);
      createStateManager = ({ appId, getRoomId, getSelfId, getLocalUserId, ensureReady, hasRolesPlugin, getRolesProvider, getScaleProvider, isPeerActive, isPeerPendingHandshake, isDirectPeer, getDirectPeerIds, isUserOnline, getKnownPeerUserId, isPeerBanned, getPeerRoles, makeInternalAction, onInvalidRecord }) => {
        const slots = /* @__PURE__ */ new Map();
        const liveRateLimiter = createTokenBucketLimiter(maxLiveRecordsPerSec, maxLiveRecordBurst, 512);
        const [hitSyncQuota] = createWindowCounter(512, 96);
        const [hitFwdSyncQuota] = createWindowCounter(512, 96);
        const stagedHandshake = /* @__PURE__ */ new Map();
        const sentHandshakeSigs = /* @__PURE__ */ new Map();
        const pendingOfflineUserRecs = createBoundedCache(128);
        const onlineEpoch = /* @__PURE__ */ new Map();
        const activeOnlineUsers = /* @__PURE__ */ new Set();
        const pendingJoinWaiters = /* @__PURE__ */ new Map();
        const clock = createMonotonicClock();
        let destroyed = false;
        const isDestroyed = () => destroyed;
        const isPeerLiveOrPending = (peerId) => isPeerActive(peerId) || Boolean(isPeerPendingHandshake?.(peerId));
        const getOnlineEpoch = (uid) => onlineEpoch.get(uid) ?? 0;
        const bumpOnlineEpoch = (uid) => {
          if (!uid) return;
          const next = getOnlineEpoch(uid) + 1;
          if (!onlineEpoch.has(uid) && onlineEpoch.size >= 4096) {
            for (const k of onlineEpoch.keys()) if (!activeOnlineUsers.has(k) && !isUserOnline(k)) {
              onlineEpoch.delete(k);
              break;
            }
          }
          onlineEpoch.set(uid, next);
        };
        const setUserPresence = (userId, online) => {
          if (isDestroyed() || !userId) return;
          if (online) {
            if (!activeOnlineUsers.has(userId)) {
              activeOnlineUsers.add(userId);
              bumpOnlineEpoch(userId);
            }
          } else if (activeOnlineUsers.delete(userId)) bumpOnlineEpoch(userId);
        };
        const setSlotOptimistic = (slot, next) => {
          slot.optimistic = next;
          slot.snapshot = null;
        };
        const clearSlotOptimistic = (slot) => {
          if (slot.optimistic !== null) {
            slot.optimistic = null;
            slot.snapshot = null;
          }
        };
        const enqueuePendingOp = (slot, fields) => {
          const { promise, resolve, reject } = Promise.withResolvers();
          slot.ops.push({
            ...fields,
            promise,
            resolve,
            reject
          });
          flushSlot(slot);
          return promise;
        };
        const isScaleActive = () => Boolean(getScaleProvider?.());
        const resolvePendingJoin = (peerId, ok) => {
          const waiter = pendingJoinWaiters.get(peerId);
          if (waiter) {
            pendingJoinWaiters.delete(peerId);
            waiter.resolve(ok);
          }
        };
        const waitPeerReady = (peerId) => {
          if (!isPeerPendingHandshake?.(peerId)) return isPeerActive(peerId) ? null : false;
          let waiter = pendingJoinWaiters.get(peerId);
          if (!waiter) {
            const { promise, resolve } = Promise.withResolvers();
            waiter = {
              promise,
              resolve,
              count: 0
            };
            pendingJoinWaiters.set(peerId, waiter);
          }
          if (waiter.count >= 8) return false;
          waiter.count++;
          return waiter.promise;
        };
        const readyRoomForPeer = async (peerId, waitP) => {
          if (waitP && !await waitP) return null;
          let roomId;
          try {
            ({ roomId } = await ensureReady());
          } catch {
            return null;
          }
          return isDestroyed() || !isPeerActive(peerId) || isPeerBanned(peerId) ? null : roomId;
        };
        const withinUserQuota = (uid, target, nextBytes) => {
          let count = 0;
          let bytes = nextBytes;
          for (const slot of slots.values()) {
            if (slot.kind !== "u" || slot === target) continue;
            if (slot.optimistic && uid === getLocalUserId()) {
              count++;
              bytes += slot.optimistic.bytes;
              continue;
            }
            const entry = uid ? slot.entries.get(uid) : void 0;
            if (entry) {
              count++;
              bytes += entry.bytes;
            }
          }
          return count < 32 && bytes <= maxUserStateBytesPerUser;
        };
        const mkCtxBase = (prev, peerId, userId, roles3, timestamp) => ({
          prev,
          peerId,
          userId,
          roles: [...roles3],
          timestamp
        });
        const toSharedCtx = (rec, prev, roles3) => mkCtxBase(prev, rec.peerId, rec.userId, roles3, rec.hlc[0]);
        const toUserCtx = (rec, prev, roles3, removed, ts = rec.hlc[0], online = isUserOnline(rec.userId)) => {
          const localUid = getLocalUserId();
          return {
            ...mkCtxBase(prev, rec.peerId, rec.userId, roles3, ts),
            self: Boolean(localUid && rec.userId === localUid),
            online,
            removed
          };
        };
        const isRecordAuthorizedNow = (rec, reqRoles) => {
          if (isPeerBanned(rec.userId)) return false;
          if (!reqRoles) return true;
          const rp = getRolesProvider();
          if (!rp) return false;
          const active = rp.getPeerRoles(rec.userId);
          if (rec.cert) return reqRoles.some((r) => rec.cert.roles.includes(r) && active.includes(r));
          return reqRoles.some((r) => active.includes(r));
        };
        const evictEntry = (slot, key, entry, now2, roles3) => {
          slot.entries.delete(key);
          slot.snapshot = null;
          if (slot.kind === "s") slot.emit(slot.initialValue, mkCtxBase(entry.value, getSelfId(), entry.rec.userId, roles3, now2));
          else if (!entry.rec.del) slot.emit(void 0, toUserCtx(entry.rec, entry.value, roles3, true, now2, false));
        };
        const stateAction = makeInternalAction ? makeInternalAction("state", {
          receiveWhilePending: true,
          maxPayloadBytes: 262144
        }) : null;
        const sendState = (msg, targets) => {
          if (stateAction) stateAction.send(msg, targets === void 0 ? void 0 : { target: targets }).catch(noOp2);
        };
        const broadcastLiveRecord = (rec) => {
          sendState({
            t: "rec",
            r: toWireRecord(rec, true)
          });
        };
        const verifyParsedRecord = async ({ rec, bytes, canonVal }, reqRoles, fromPeerId) => {
          const roomId = getRoomId();
          if (rec.appId !== appId || rec.roomId !== roomId || rec.cert && rec.cert.subUserId !== rec.userId) return "invalid";
          const signer = await getVerifiedPubKeyRecord(rec.pub);
          if (!signer || signer.userId !== rec.userId) return "invalid";
          if (!await verifySig(rec.pub, stateRecordPayload(rec, canonVal), rec.sig)) return "invalid";
          const now2 = Date.now();
          const existingWall = slots.get(`${rec.k}:${rec.ns}`)?.entries.get(rec.k === "s" ? "" : rec.userId)?.rec.hlc[0] ?? 0;
          const maxFutureWall = Math.min(now2 + defaultMaxClockSkewMs, Math.max(now2 + stateMaxFutureSkewMs, rec.cert ? rec.cert.iat + stateMaxFutureSkewMs : 0, existingWall));
          if (rec.hlc[0] > maxFutureWall || rec.cert && rec.hlc[0] < rec.cert.iat) return "drop";
          if (isPeerBanned(rec.userId)) return "drop";
          const rp = getRolesProvider();
          if (rp) {
            const roleRes = await rp.verifyStateRecordRoles(rec, reqRoles, fromPeerId);
            if (!roleRes.valid) return "drop";
            clock.observe(rec.hlc[0]);
            return {
              rec,
              roles: roleRes.roles,
              bytes
            };
          }
          if (reqRoles && reqRoles.length > 0) return "drop";
          clock.observe(rec.hlc[0]);
          return {
            rec,
            roles: [],
            bytes
          };
        };
        const stageOfflineUserRecord = (slot, rec, roles3, bytes) => {
          if (bytes > slot.maxBytes) return;
          const now2 = Date.now();
          let byNs = pendingOfflineUserRecs.get(rec.userId);
          if (!byNs) {
            byNs = /* @__PURE__ */ new Map();
            pendingOfflineUserRecs.set(rec.userId, byNs);
          } else if (!byNs.has(slot.namespace) && byNs.size >= 32) return;
          const prev = byNs.get(slot.namespace);
          if (prev && now2 - prev.seenAt < offlineStagingTtlMs && compareStateRecords(rec, prev.rec) <= 0) return;
          let totalBytes = bytes;
          for (const [ns, entry] of byNs) if (ns !== slot.namespace) totalBytes += entry.bytes;
          if (totalBytes > maxUserStateBytesPerUser) return;
          byNs.set(slot.namespace, {
            slot,
            rec,
            roles: [...roles3],
            bytes,
            seenAt: now2
          });
        };
        const commitEntry = (slot, rec, roles3, bytes, skipValidate = false, allowStageOffline = false, silentCommit = false) => {
          if (isDestroyed()) return null;
          const key = slot.kind === "s" ? "" : rec.userId;
          if (slot.kind === "u" && !isUserOnline(key)) {
            if (allowStageOffline) stageOfflineUserRecord(slot, rec, roles3, bytes);
            return null;
          }
          const curRaw = slot.entries.get(key);
          if (curRaw && compareStateRecords(rec, curRaw.rec) <= 0) return null;
          const curLive = curRaw && !curRaw.rec.del ? curRaw : void 0;
          const prevVal = curLive ? curLive.value : slot.initialValue;
          const isLocalTarget = slot.kind === "s" || getLocalUserId() !== "" && rec.userId === getLocalUserId();
          const suppressForPendingOptimistic = !skipValidate && isLocalTarget && slot.optimistic !== null && (slot.ops.length > 0 || slot.flushState.phase === "stepping" && compareHlc(rec.hlc, slot.flushState.signingHlc ?? [slot.optimistic.timestamp, 0]) <= 0) && rec.hlc[0] <= Date.now() + 1e4;
          if (rec.del) {
            if (slot.kind !== "u" || !withinUserQuota(key, slot, bytes)) return null;
            const next2 = {
              rec,
              value: slot.initialValue,
              prev: prevVal,
              roles: [...roles3],
              bytes
            };
            slot.entries.set(key, next2);
            if (suppressForPendingOptimistic) {
              slot.optimistic.prev = slot.initialValue;
              return next2;
            }
            if (!skipValidate && isLocalTarget) clearSlotOptimistic(slot);
            slot.snapshot = null;
            if (!silentCommit && curLive) slot.emit(void 0, toUserCtx(rec, prevVal, roles3, true));
            return next2;
          }
          if (bytes > slot.maxBytes || slot.kind === "u" && !withinUserQuota(key, slot, bytes)) return null;
          const nextVal = rec.val;
          const next = {
            rec,
            value: nextVal,
            prev: prevVal,
            roles: [...roles3],
            bytes
          };
          if (slot.kind === "s") {
            const emitPrev2 = !skipValidate && slot.optimistic !== null && !suppressForPendingOptimistic ? slot.optimistic.value : prevVal;
            const ctx2 = toSharedCtx(rec, prevVal, roles3);
            if (!skipValidate && slot.validate) {
              let valid = false;
              try {
                valid = slot.validate(nextVal, ctx2);
              } catch {
                valid = false;
              }
              if (!valid) return null;
            }
            slot.entries.set(key, next);
            if (suppressForPendingOptimistic) {
              slot.optimistic.prev = nextVal;
              return next;
            }
            if (!skipValidate) clearSlotOptimistic(slot);
            slot.snapshot = null;
            if (!silentCommit) slot.emit(nextVal, emitPrev2 === prevVal ? ctx2 : toSharedCtx(rec, emitPrev2, roles3));
            return next;
          }
          const emitPrev = !skipValidate && isLocalTarget && slot.optimistic !== null && !suppressForPendingOptimistic ? slot.optimistic.value : prevVal;
          const ctx = toUserCtx(rec, prevVal, roles3, false);
          if (!skipValidate && slot.validate) {
            let valid = false;
            try {
              valid = slot.validate(nextVal, ctx);
            } catch {
              valid = false;
            }
            if (!valid) return null;
          }
          slot.entries.set(key, next);
          if (suppressForPendingOptimistic) {
            slot.optimistic.prev = nextVal;
            return next;
          }
          if (!skipValidate && isLocalTarget) clearSlotOptimistic(slot);
          slot.snapshot = null;
          if (!silentCommit) slot.emit(nextVal, emitPrev === prevVal ? ctx : toUserCtx(rec, emitPrev, roles3, false));
          return next;
        };
        const captureUserIngress = (uid) => ({
          startedOnline: isUserOnline(uid),
          startEpoch: getOnlineEpoch(uid)
        });
        const applyIncoming = async (rawRec, fromPeerId, allowStageOffline = false, ingressSnapshot) => {
          if (isDestroyed()) return null;
          const parsed = validateAndMeasureRecord(rawRec, maxAllowedStateBytes);
          if (!parsed) {
            onInvalidRecord?.(fromPeerId);
            return null;
          }
          if (isPeerBanned(parsed.rec.userId)) return null;
          const slot = slots.get(`${parsed.rec.k}:${parsed.rec.ns}`);
          if (!slot) return null;
          if (!parsed.rec.del && parsed.bytes > slot.maxBytes) return null;
          const entryKey = slot.kind === "s" ? "" : parsed.rec.userId;
          const { startedOnline, startEpoch } = slot.kind === "u" ? ingressSnapshot ?? captureUserIngress(entryKey) : {
            startedOnline: true,
            startEpoch: 0
          };
          if (slot.kind === "s" || startedOnline) {
            const curRaw = slot.entries.get(entryKey);
            if (curRaw && compareStateRecords(parsed.rec, curRaw.rec) <= 0) return null;
            if (!withinUserQuota(entryKey, slot, parsed.bytes) && slot.kind === "u") return null;
          }
          const verified = await verifyParsedRecord(parsed, slot.requiredRoles, fromPeerId);
          if (isDestroyed()) return null;
          if (verified === "invalid") {
            onInvalidRecord?.(fromPeerId);
            return null;
          }
          if (verified === "drop" || isPeerBanned(verified.rec.userId)) return null;
          if (slot.kind === "u") {
            const curEpoch = getOnlineEpoch(entryKey);
            if (startedOnline) {
              if (curEpoch !== startEpoch) return null;
            } else {
              const joinedOnceWithoutLeaving = isUserOnline(entryKey) && curEpoch === startEpoch + 1;
              if (curEpoch !== startEpoch && !joinedOnceWithoutLeaving) return null;
            }
          }
          return commitEntry(slot, verified.rec, verified.roles, verified.bytes, false, allowStageOffline && !startedOnline && getOnlineEpoch(entryKey) === startEpoch);
        };
        const getAuthorizedEntriesSorted = () => {
          const list = [];
          for (const slot of slots.values()) for (const [entryKey, entry] of slot.entries) {
            if (slot.kind === "u" && !isUserOnline(entryKey)) continue;
            if (isRecordAuthorizedNow(entry.rec, slot.requiredRoles)) list.push([slot.kind === "s" ? `s:${slot.namespace}` : `u:${slot.namespace}\0${entryKey}`, entry]);
          }
          list.sort((a, b) => cmpStr(a[0], b[0]));
          return list;
        };
        const buildDigestMap = (cursor) => {
          const digest = {};
          let count = 0;
          for (const [dKey, entry] of getAuthorizedEntriesSorted()) {
            if (cursor !== void 0 && cmpStr(dKey, cursor) <= 0) continue;
            if (count >= maxSyncRecordsPerBatch) break;
            digest[dKey] = [entry.rec.hlc, sig82(entry.rec)];
            count++;
          }
          return digest;
        };
        const sendSyncBatches = (peerId, records, nextCursor, forwarded = false) => {
          if (!stateAction || isDestroyed() || !isPeerActive(peerId)) return;
          const sendSyncMsg = (p, r, includeCursor) => sendState({
            t: "sync",
            p,
            r,
            ...includeCursor && nextCursor ? { n: nextCursor } : {},
            ...forwarded ? { f: 1 } : {}
          }, peerId);
          if (!records.length) {
            if (!forwarded) sendSyncMsg({}, [], true);
            return;
          }
          const chunks = [];
          let curP = {};
          let curR = [];
          let curBytes = 0;
          for (const rec of records) {
            const wire = toWireRecord(rec, false);
            const est = estimateWireRecordBytes(wire);
            if (curR.length > 0 && curBytes + est > maxSyncChunkBytes) {
              chunks.push([curP, curR]);
              curP = {};
              curR = [];
              curBytes = 0;
            }
            curP[rec.userId] = rec.pub;
            curR.push(wire);
            curBytes += est;
          }
          if (curR.length > 0) chunks.push([curP, curR]);
          chunks.forEach(([p, r], i) => {
            sendSyncMsg(p, r, i === chunks.length - 1);
          });
        };
        const forwardAppliedToDirectOthers = (records, excludePeerId) => {
          if (!stateAction || !records.length || !isScaleActive()) return;
          for (const pid of getDirectPeerIds()) if (pid !== excludePeerId && !isPeerBanned(pid)) sendSyncBatches(pid, records, void 0, true);
        };
        const isDirectSendable = (peerId) => isDirectPeer(peerId) && !isPeerBanned(peerId);
        const antiEntropy = createAntiEntropySync({
          maxPages: maxPullPages,
          canSync: () => Boolean(stateAction) && slots.size > 0,
          getDirectPeers: getDirectPeerIds,
          isPeerSendable: isDirectSendable,
          sendPull: async (peerId, cursor) => {
            if (!stateAction || isDestroyed() || !isDirectSendable(peerId)) return;
            const msg = {
              t: "pull",
              d: buildDigestMap(cursor),
              ...cursor !== void 0 ? { c: cursor } : {}
            };
            await stateAction.send(msg, { target: peerId });
          }
        });
        if (stateAction) {
          const runWhenReady = (peerId, fn) => {
            const waitP = waitPeerReady(peerId);
            if (waitP === false) return;
            readyRoomForPeer(peerId, waitP).then((rid) => rid !== null ? fn(rid) : void 0).catch(noOp2);
          };
          stateAction.onMessage((raw, { peerId: fromPeerId }) => {
            if (isDestroyed() || isPeerBanned(fromPeerId) || !isObj(raw)) return;
            const msg = raw;
            if (msg.t === "rec") {
              if (!liveRateLimiter.consume(fromPeerId)) return;
              const rawUid = isObj(msg.r) && isStr(msg.r["userId"]) ? msg.r["userId"] : void 0;
              const ingress = rawUid ? captureUserIngress(rawUid) : void 0;
              runWhenReady(fromPeerId, async (roomId) => {
                const rec = fromWireRecord(msg.r, appId, roomId);
                if (!rec) {
                  onInvalidRecord?.(fromPeerId);
                  return;
                }
                if (isDirectPeer(fromPeerId) && rec.peerId === fromPeerId) {
                  const knownUid = getKnownPeerUserId(fromPeerId);
                  if (knownUid && knownUid !== rec.userId) {
                    onInvalidRecord?.(fromPeerId);
                    return;
                  }
                }
                await applyIncoming(rec, fromPeerId, true, ingress);
              });
              return;
            }
            if (msg.t === "pull") {
              if (hitSyncQuota(fromPeerId) || !isObj(msg.d)) return;
              if (!isValidSyncCursor(msg.c)) {
                onInvalidRecord?.(fromPeerId);
                return;
              }
              const dEntries = entries(msg.d);
              if (dEntries.length > maxSyncRecordsPerBatch) {
                onInvalidRecord?.(fromPeerId);
                return;
              }
              const remoteDigest = /* @__PURE__ */ new Map();
              for (const [k, v] of dEntries) {
                if (!Array.isArray(v) || v.length !== 2 || !isValidHlc(v[0]) || typeof v[1] !== "string" || v[1].length > 16) {
                  onInvalidRecord?.(fromPeerId);
                  return;
                }
                remoteDigest.set(k, [v[0], v[1]]);
              }
              const cursor = msg.c;
              runWhenReady(fromPeerId, () => {
                const afterCursor = getAuthorizedEntriesSorted().filter(([k]) => cursor === void 0 || cmpStr(k, cursor) > 0);
                const page = afterCursor.slice(0, maxSyncRecordsPerBatch);
                const nextCursor = afterCursor.length > maxSyncRecordsPerBatch ? page[page.length - 1][0] : void 0;
                const isNewerDigest = (hA, sA, hB, sB) => {
                  const cmp = compareHlc(hA, hB);
                  return cmp > 0 || cmp === 0 && sA !== sB;
                };
                const toSend = [];
                for (const [k, entry] of page) {
                  const localRec = entry.rec;
                  const rem = remoteDigest.get(k);
                  if (!rem || isNewerDigest(localRec.hlc, sig82(localRec), rem[0], rem[1])) toSend.push(localRec);
                }
                sendSyncBatches(fromPeerId, toSend, nextCursor);
                if (cursor === void 0 && !antiEntropy.isPullInFlight(fromPeerId)) for (const [k, rem] of remoteDigest) {
                  let slot;
                  let entryKey = "";
                  if (k.startsWith("s:")) {
                    const candidate = slots.get(k);
                    if (candidate?.kind === "s") slot = candidate;
                  } else if (k.startsWith("u:")) {
                    const sep = k.indexOf("\0");
                    if (sep > 2) {
                      const uid = k.slice(sep + 1);
                      const candidate = slots.get(k.slice(0, sep));
                      if (candidate?.kind === "u" && isUserOnline(uid)) {
                        slot = candidate;
                        entryKey = uid;
                      }
                    }
                  }
                  if (!slot) continue;
                  const localEntry = slot.entries.get(entryKey);
                  const validLocal = localEntry && isRecordAuthorizedNow(localEntry.rec, slot.requiredRoles) ? localEntry.rec : void 0;
                  if (!validLocal || isNewerDigest(rem[0], rem[1], validLocal.hlc, sig82(validLocal))) {
                    antiEntropy.pullPeer(fromPeerId, true);
                    break;
                  }
                }
              });
              return;
            }
            if (msg.t === "sync") {
              if (msg.f && !isScaleActive() || (msg.f ? hitFwdSyncQuota : hitSyncQuota)(fromPeerId) || !isObj(msg.p) || !Array.isArray(msg.r)) return;
              if (msg.r.length > maxSyncRecordsPerBatch || !isValidSyncCursor(msg.n)) {
                onInvalidRecord?.(fromPeerId);
                return;
              }
              if (!msg.f) antiEntropy.onSyncPage(fromPeerId, msg.n);
              const pubMap = msg.p;
              const ingressByUid = /* @__PURE__ */ new Map();
              for (const wireRec of msg.r) if (isObj(wireRec) && wireRec["k"] === "u" && isStr(wireRec["userId"])) {
                const uid = wireRec["userId"];
                if (!ingressByUid.has(uid)) ingressByUid.set(uid, captureUserIngress(uid));
              }
              runWhenReady(fromPeerId, async (roomId) => {
                const newlyApplied = [];
                for (const wireRec of msg.r) {
                  if (isDestroyed() || isPeerBanned(fromPeerId)) return;
                  const fullRec = fromWireRecord(wireRec, appId, roomId, pubMap);
                  if (!fullRec) {
                    onInvalidRecord?.(fromPeerId);
                    return;
                  }
                  const applied = await applyIncoming(fullRec, fromPeerId, true, fullRec.k === "u" ? ingressByUid.get(fullRec.userId) : void 0);
                  if (applied) newlyApplied.push(applied.rec);
                }
                forwardAppliedToDirectOthers(newlyApplied, fromPeerId);
              });
            }
          });
        }
        const obtainWriteAuth = async (reqRoles, ns, uid) => {
          const rp = getRolesProvider();
          if (rp) {
            const res = await rp.getStateWriteCert(reqRoles, ns);
            return [res.cert, res.roles];
          }
          if (reqRoles && reqRoles.length > 0) throw mkErr(`${insufficientAuthPrefix} to update state "${ns}": requires [${reqRoles.join(", ")}]`);
          return [null, [...getPeerRoles(uid)]];
        };
        const resolveOps = (ops) => {
          for (const op of ops) op.resolve();
        };
        const rejectOps = (ops, err) => {
          for (const op of ops) op.reject(err);
        };
        const rollbackOptimisticIfIdle = (slot, uid) => {
          if (!slot.optimistic || slot.ops.length > 0) return;
          const prevOpt = slot.optimistic;
          clearSlotOptimistic(slot);
          const now2 = Date.now();
          const selfId = getSelfId();
          const roles3 = uid ? [...getPeerRoles(uid)] : [];
          if (slot.kind === "s") {
            const curVal = slot.entries.get("")?.value ?? slot.initialValue;
            if (curVal !== prevOpt.value) slot.emit(curVal, mkCtxBase(prevOpt.value, selfId, uid, roles3, now2));
          } else {
            const curLive = uid ? getLiveEntry(slot, uid) : void 0;
            if (curLive) {
              if (prevOpt.del || curLive.value !== prevOpt.value) slot.emit(curLive.value, {
                ...mkCtxBase(prevOpt.del ? slot.initialValue : prevOpt.value, selfId, uid, roles3, now2),
                self: true,
                online: true,
                removed: false
              });
            } else if (!prevOpt.del) slot.emit(void 0, {
              ...mkCtxBase(prevOpt.value, selfId, uid, roles3, now2),
              self: true,
              online: true,
              removed: true
            });
          }
        };
        const settleAbortedOrFailedBatch = (slot, ops, err, uid) => {
          if (isDestroyed()) {
            resolveOps(ops);
            return;
          }
          rollbackOptimisticIfIdle(slot, uid);
          rejectOps(ops, err);
        };
        const measureErr = (slot, cand, code) => code === 1 && Array.isArray(canonicalizeAndMeasureJson(cand)) ? mkErr(`state "${slot.namespace}" exceeds maxBytes (${slot.maxBytes})`) : mkErr(`state "${slot.namespace}" value must contain only finite JSON numbers`);
        const flushSlot = (slot) => {
          switch (slot.flushState.phase) {
            case "pacing":
            case "stepping":
              return slot.flushState.flushPromise;
            case "idle":
              break;
            default:
              return unreachable(slot.flushState);
          }
          const { promise: flushPromise, resolve: doneFlush } = Promise.withResolvers();
          (async () => {
            try {
              while (!isDestroyed() && slot.ops.length > 0) {
                if (!(slot.ops.some((op) => Boolean(op.urgent)) || !Number.isFinite(slot.lastBroadcastAt) || isDestroyed())) {
                  const waitMs = Math.min(minSlotBroadcastIntervalMs, minSlotBroadcastIntervalMs - (performance.now() - slot.lastBroadcastAt));
                  if (waitMs > 0) await new Promise((resolve) => {
                    let finished = false;
                    const finish = () => {
                      if (finished) return;
                      finished = true;
                      clearTimeout(timer2);
                      resolve();
                    };
                    const timer2 = setTimeout(finish, waitMs);
                    unrefTimer(timer2);
                    slot.flushState = {
                      phase: "pacing",
                      flushPromise,
                      wake: finish
                    };
                  });
                }
                if (isDestroyed() || slot.ops.length === 0) break;
                const { promise: stepPromise, resolve: doneStep } = Promise.withResolvers();
                const stepState = {
                  phase: "stepping",
                  flushPromise,
                  stepPromise,
                  signingHlc: null,
                  activeOps: []
                };
                slot.flushState = stepState;
                try {
                  let readySelfId;
                  let readyUser;
                  let readyRoomId;
                  let authCert;
                  let authRoles;
                  try {
                    ({ selfId: readySelfId, user: readyUser, roomId: readyRoomId } = await ensureReady());
                    if (isDestroyed()) {
                      resolveOps(slot.ops.splice(0));
                      break;
                    }
                    [authCert, authRoles] = await obtainWriteAuth(slot.requiredRoles, slot.namespace, readyUser.userId);
                  } catch (err) {
                    settleAbortedOrFailedBatch(slot, slot.ops.splice(0), err, getLocalUserId());
                    continue;
                  }
                  if (isDestroyed()) {
                    resolveOps(slot.ops.splice(0));
                    break;
                  }
                  if (authCert) clock.observe(authCert.iat);
                  let remainingOps = slot.ops.splice(0);
                  if (!remainingOps.length) continue;
                  stepState.activeOps.push(...remainingOps);
                  const uid = readyUser.userId;
                  const entryKey = slot.kind === "s" ? "" : uid;
                  for (let attempt = 0; attempt < maxFlushRetries && remainingOps.length > 0; attempt++) {
                    if (isDestroyed()) {
                      resolveOps(remainingOps);
                      remainingOps = [];
                      break;
                    }
                    const curRaw = slot.entries.get(entryKey);
                    const curLive = curRaw && !curRaw.rec.del ? curRaw : void 0;
                    let simVal = curLive ? curLive.value : slot.initialValue;
                    let finalMode = null;
                    let finalBytes = 0;
                    let finalCanonJson;
                    const accepted = [];
                    const minHlcVal = maxHlc(curRaw?.rec.hlc ?? zeroHlc, [authCert?.iat ?? 0, 0]);
                    const tentativeTs = Math.max(Date.now(), clock.peek(), minHlcVal[0]);
                    for (const op of remainingOps) {
                      const baseUnchanged = curRaw?.rec.sig === op.baseSig;
                      if (op.optimisticGen !== void 0 && (baseUnchanged || !op.updater)) {
                        if (op.del) {
                          simVal = slot.initialValue;
                          finalMode = "del";
                          finalBytes = op.prevalidatedBytes ?? tombstoneBytes;
                          finalCanonJson = void 0;
                        } else {
                          simVal = op.next;
                          finalMode = "set";
                          finalBytes = op.prevalidatedBytes ?? 0;
                          finalCanonJson = op.prevalidatedJson;
                        }
                        accepted.push(op);
                        continue;
                      }
                      if (op.del) {
                        if (!withinUserQuota(uid, slot, tombstoneBytes)) {
                          op.reject(quotaErr(slot.namespace));
                          continue;
                        }
                        simVal = slot.initialValue;
                        finalMode = "del";
                        finalBytes = tombstoneBytes;
                        finalCanonJson = void 0;
                        accepted.push(op);
                        continue;
                      }
                      const fnOrVal = op.updater ?? op.next;
                      let cand;
                      try {
                        cand = typeof fnOrVal === "function" ? fnOrVal(simVal) : fnOrVal;
                      } catch (err) {
                        op.reject(err);
                        continue;
                      }
                      const measured = canonicalizeAndMeasureJson(cand, slot.maxBytes);
                      if (typeof measured === "number") {
                        op.reject(measureErr(slot, cand, measured));
                        continue;
                      }
                      const [json, bytes] = measured;
                      cand = fromJson(json);
                      if (slot.kind === "u" && !withinUserQuota(uid, slot, bytes)) {
                        op.reject(quotaErr(slot.namespace));
                        continue;
                      }
                      if (slot.validate) {
                        const baseCtx = mkCtxBase(simVal, readySelfId, uid, authRoles, tentativeTs);
                        let isValid = false;
                        try {
                          isValid = slot.kind === "s" ? slot.validate(cand, baseCtx) : slot.validate(cand, {
                            ...baseCtx,
                            self: true,
                            online: true,
                            removed: false
                          });
                        } catch (err) {
                          op.reject(err);
                          continue;
                        }
                        if (!isValid) {
                          op.reject(mkErr(`state validation failed for "${slot.namespace}"`));
                          continue;
                        }
                      }
                      simVal = cand;
                      finalMode = "set";
                      finalBytes = bytes;
                      finalCanonJson = json;
                      accepted.push(op);
                    }
                    if (!accepted.length || !finalMode) {
                      remainingOps = [];
                      break;
                    }
                    const allowedSkewMs = Math.min(defaultMaxClockSkewMs, Math.max(stateMaxFutureSkewMs, authCert ? authCert.iat - Date.now() + 1e3 : 0, curRaw ? curRaw.rec.hlc[0] - Date.now() + 1e3 : 0));
                    let rec;
                    try {
                      const nextHlcVal = clock.nextHlc(slot.namespace, minHlcVal, allowedSkewMs);
                      stepState.signingHlc = nextHlcVal;
                      rec = await signStateRecord(readyUser.sign, readyUser.signPubJwk, {
                        kind: slot.kind,
                        appId,
                        roomId: readyRoomId,
                        ns: slot.namespace,
                        hlc: nextHlcVal,
                        peerId: readySelfId,
                        userId: uid,
                        ...finalMode === "del" ? { del: true } : { val: simVal },
                        cert: authCert
                      }, finalCanonJson);
                    } catch (err) {
                      settleAbortedOrFailedBatch(slot, accepted, err, uid);
                      remainingOps = [];
                      break;
                    } finally {
                      stepState.signingHlc = null;
                    }
                    if (isDestroyed()) {
                      clearSlotOptimistic(slot);
                      resolveOps(accepted);
                      remainingOps = [];
                      break;
                    }
                    if (!isRecordAuthorizedNow(rec, slot.requiredRoles)) {
                      rollbackOptimisticIfIdle(slot, uid);
                      rejectOps(accepted, mkErr(`${insufficientAuthPrefix} to update state "${slot.namespace}"`));
                      remainingOps = [];
                      break;
                    }
                    const latestRaw = slot.entries.get(entryKey);
                    if (latestRaw && compareStateRecords(rec, latestRaw.rec) <= 0) {
                      clock.observe(latestRaw.rec.hlc[0]);
                      if (accepted.some((op) => Boolean(op.updater))) {
                        remainingOps = accepted;
                        continue;
                      }
                      rollbackOptimisticIfIdle(slot, uid);
                      resolveOps(accepted);
                      remainingOps = [];
                      break;
                    }
                    const lastGen = accepted[accepted.length - 1]?.optimisticGen;
                    const wasCurrentOptimistic = lastGen !== void 0 && slot.optimistic?.gen === lastGen;
                    const wasStaleOptimistic = lastGen !== void 0 && slot.optimistic !== null && slot.optimistic.gen > lastGen;
                    if (wasCurrentOptimistic) clearSlotOptimistic(slot);
                    if (commitEntry(slot, rec, authRoles, finalBytes, true, false, wasCurrentOptimistic || wasStaleOptimistic)) {
                      slot.lastBroadcastAt = performance.now();
                      broadcastLiveRecord(rec);
                    }
                    resolveOps(accepted);
                    remainingOps = [];
                    break;
                  }
                  if (remainingOps.length > 0) settleAbortedOrFailedBatch(slot, remainingOps, mkErr(`concurrent state contention exceeded for "${slot.namespace}"`), uid);
                } finally {
                  stepState.activeOps.length = 0;
                  doneStep();
                }
              }
            } finally {
              slot.flushState = { phase: "idle" };
              doneFlush();
            }
          })();
          return flushPromise;
        };
        const getEffectiveLocalValue = (slot) => {
          if (slot.optimistic) return slot.optimistic.del ? slot.initialValue : slot.optimistic.value;
          if (slot.kind === "s") return slot.entries.get("")?.value ?? slot.initialValue;
          const uid = getLocalUserId();
          return uid ? getLiveEntry(slot, uid)?.value ?? slot.initialValue : slot.initialValue;
        };
        const resolveOptimisticMode = (slot) => {
          if (isDestroyed()) return "noop";
          const localUid = getLocalUserId();
          if (!localUid) return "defer";
          if (isPeerBanned(localUid)) return mkErr(`${insufficientAuthPrefix} to update state "${slot.namespace}"`);
          if (slot.requiredRoles === null || slot.requiredRoles.length === 0) return "sync";
          const rp = getRolesProvider();
          if (!rp) return hasRolesPlugin() ? "defer" : mkErr(`${insufficientAuthPrefix} to update state "${slot.namespace}": requires [${slot.requiredRoles.join(", ")}]`);
          if (!rp.isAuthorityResolved()) return "defer";
          const held = rp.getPeerRoles(localUid);
          if (!slot.requiredRoles.some((r) => held.includes(r))) return mkErr(`${insufficientAuthPrefix} to update state "${slot.namespace}": requires [${slot.requiredRoles.join(", ")}]`);
          return "sync";
        };
        const enqueueSlotOp = (slot, del, next) => {
          const mode = resolveOptimisticMode(slot);
          if (mode === "noop") return Promise.resolve();
          if (mode instanceof Error) return Promise.reject(mode);
          if (mode === "defer") return enqueuePendingOp(slot, {
            del,
            next
          });
          const localUid = getLocalUserId();
          const selfId = getSelfId();
          const roles3 = localUid ? [...getPeerRoles(localUid)] : [];
          const prevVal = getEffectiveLocalValue(slot);
          const now2 = Math.max(Date.now(), clock.peek());
          if (del) {
            if (!withinUserQuota(localUid, slot, tombstoneBytes)) return Promise.reject(quotaErr(slot.namespace));
            const wasLive = slot.optimistic ? !slot.optimistic.del : Boolean(localUid && getLiveEntry(slot, localUid));
            const gen2 = ++slot.optGen;
            setSlotOptimistic(slot, {
              gen: gen2,
              del: true,
              value: slot.initialValue,
              prev: prevVal,
              bytes: tombstoneBytes,
              timestamp: now2
            });
            if (wasLive && slot.kind === "u") slot.emit(void 0, {
              ...mkCtxBase(prevVal, selfId, localUid, roles3, now2),
              self: true,
              online: true,
              removed: true
            });
            return enqueuePendingOp(slot, {
              del: true,
              next: void 0,
              optimisticGen: gen2,
              prevalidatedBytes: tombstoneBytes
            });
          }
          let cand;
          try {
            cand = typeof next === "function" ? next(prevVal) : next;
          } catch (err) {
            return Promise.reject(err);
          }
          const measured = canonicalizeAndMeasureJson(cand, slot.maxBytes);
          if (typeof measured === "number") return Promise.reject(measureErr(slot, cand, measured));
          const [json, bytes] = measured;
          cand = fromJson(json);
          if (slot.kind === "u" && !withinUserQuota(localUid, slot, bytes)) return Promise.reject(quotaErr(slot.namespace));
          const baseCtx = mkCtxBase(prevVal, selfId, localUid, roles3, now2);
          if (slot.validate) {
            let isValid = false;
            try {
              isValid = slot.kind === "s" ? slot.validate(cand, baseCtx) : slot.validate(cand, {
                ...baseCtx,
                self: true,
                online: true,
                removed: false
              });
            } catch (err) {
              return Promise.reject(err);
            }
            if (!isValid) return Promise.reject(mkErr(`state validation failed for "${slot.namespace}"`));
          }
          const gen = ++slot.optGen;
          setSlotOptimistic(slot, {
            gen,
            del: false,
            value: cand,
            prev: prevVal,
            bytes,
            timestamp: now2
          });
          if (slot.kind === "s") slot.emit(cand, baseCtx);
          else slot.emit(cand, {
            ...baseCtx,
            self: true,
            online: true,
            removed: false
          });
          const curEntryKey = slot.kind === "s" ? "" : localUid;
          const baseSig = slot.entries.get(curEntryKey)?.rec.sig;
          return enqueuePendingOp(slot, {
            del: false,
            next: cand,
            ...typeof next === "function" ? { updater: next } : {},
            ...baseSig !== void 0 ? { baseSig } : {},
            optimisticGen: gen,
            prevalidatedJson: json,
            prevalidatedBytes: bytes
          });
        };
        const createSlotBase = (namespace, initialValue, requiredRoles, maxBytes, clearListeners) => ({
          namespace,
          initialValue,
          requiredRoles,
          maxBytes,
          entries: /* @__PURE__ */ new Map(),
          optimistic: null,
          optGen: 0,
          snapshot: null,
          clearListeners,
          api: null,
          ops: [],
          flushState: { phase: "idle" },
          lastBroadcastAt: -Infinity
        });
        const registerSlot = (mapKey, slot, api) => {
          slot.api = api;
          if (!isDestroyed()) {
            slots.set(mapKey, slot);
            antiEntropy.scheduleRepull();
          }
          return api;
        };
        const makeState = ((namespace, initialValue, config) => {
          const mapKey = `s:${namespace}`;
          const existing = slots.get(mapKey);
          if (existing) return existing.api;
          const [initVal, maxBytes, reqRoles] = validateSlotArgs(namespace, initialValue, config?.maxBytes, config?.roles, hasRolesPlugin() || Boolean(getRolesProvider()), true, "makeState", "state role gating");
          const [subEmitter, emitEmitter, clearEmitter] = createEventEmitter("state handler");
          const validate = config?.validate;
          const slot = {
            ...createSlotBase(namespace, initVal, reqRoles, maxBytes, clearEmitter),
            kind: "s",
            ...validate ? { validate } : {},
            emit: emitEmitter
          };
          const currentMeta = () => {
            if (slot.optimistic) {
              const uid = getLocalUserId();
              return mkCtxBase(slot.optimistic.prev, getSelfId(), uid, uid ? [...getPeerRoles(uid)] : [], slot.optimistic.timestamp);
            }
            const entry = slot.entries.get("");
            return entry ? toSharedCtx(entry.rec, entry.prev, entry.roles) : null;
          };
          return registerSlot(mapKey, slot, lockMethods({
            get: () => getEffectiveLocalValue(slot),
            set: (next) => enqueueSlotOp(slot, false, next),
            getMeta: currentMeta,
            onChange: (handler, options) => subEmitter(handler, options, () => {
              const meta = currentMeta();
              return meta ? [[getEffectiveLocalValue(slot), meta]] : [];
            })
          }, ["onChange"]));
        });
        const makeUserState = ((namespace, initialValue, config) => {
          const mapKey = `u:${namespace}`;
          const existing = slots.get(mapKey);
          if (existing) return existing.api;
          const [initVal, maxBytes, reqRoles] = validateSlotArgs(namespace, initialValue, config?.maxBytes, config?.roles, hasRolesPlugin() || Boolean(getRolesProvider()), false, "makeUserState", "user state role gating");
          const [subEmitter, emitEmitter, clearEmitter] = createEventEmitter("user state handler");
          const validate = config?.validate;
          const slot = {
            ...createSlotBase(namespace, initVal, reqRoles, maxBytes, clearEmitter),
            kind: "u",
            ...validate ? { validate } : {},
            emit: emitEmitter
          };
          const resolveTarget = (args) => {
            const localUid = getLocalUserId();
            if (args.length === 0) return [true, localUid || void 0];
            const id = args[0];
            if (!id) return [false, void 0];
            const selfId = getSelfId();
            if (selfId !== "" && id === selfId || localUid !== "" && id === localUid) return [true, localUid || void 0];
            const mapped = getLiveEntry(slot, id) ? id : getKnownPeerUserId(id) ?? id;
            return [localUid !== "" && mapped === localUid, mapped];
          };
          const localOptMeta = () => {
            if (!slot.optimistic || slot.optimistic.del) return null;
            const uid = getLocalUserId();
            return {
              ...mkCtxBase(slot.optimistic.prev, getSelfId(), uid, uid ? [...getPeerRoles(uid)] : [], slot.optimistic.timestamp),
              self: true,
              online: true,
              removed: false
            };
          };
          return registerSlot(mapKey, slot, lockMethods({
            get: (...args) => {
              const [isSelf, uid] = resolveTarget(args);
              if (isSelf && slot.optimistic) return slot.optimistic.del ? slot.initialValue : slot.optimistic.value;
              return uid !== void 0 ? getLiveEntry(slot, uid)?.value ?? slot.initialValue : slot.initialValue;
            },
            getAll: () => {
              if (!slot.snapshot) {
                const out = {};
                for (const [uid, entry] of slot.entries) if (!entry.rec.del) out[uid] = entry.value;
                const localUid = getLocalUserId();
                if (slot.optimistic && localUid) {
                  if (slot.optimistic.del) delete out[localUid];
                  else out[localUid] = slot.optimistic.value;
                }
                slot.snapshot = Object.freeze(out);
              }
              return slot.snapshot;
            },
            has: (...args) => {
              const [isSelf, uid] = resolveTarget(args);
              if (isSelf && slot.optimistic) return !slot.optimistic.del;
              return Boolean(uid !== void 0 && getLiveEntry(slot, uid));
            },
            set: (next) => enqueueSlotOp(slot, false, next),
            clear: () => enqueueSlotOp(slot, true),
            getMeta: (...args) => {
              const [isSelf, uid] = resolveTarget(args);
              if (isSelf && slot.optimistic) return localOptMeta();
              const entry = uid ? getLiveEntry(slot, uid) : void 0;
              return entry ? toUserCtx(entry.rec, entry.prev, entry.roles, false) : null;
            },
            onChange: (handler, options) => subEmitter(handler, options, () => {
              const items = [];
              const localUid = getLocalUserId();
              let includedLocalOpt = false;
              for (const [uid, entry] of slot.entries) {
                if (slot.optimistic && localUid && uid === localUid) {
                  includedLocalOpt = true;
                  const optMeta = localOptMeta();
                  if (optMeta) items.push([slot.optimistic.value, optMeta]);
                  continue;
                }
                if (!entry.rec.del) items.push([entry.value, toUserCtx(entry.rec, entry.prev, entry.roles, false)]);
              }
              if (slot.optimistic && !includedLocalOpt) {
                const optMeta = localOptMeta();
                if (optMeta) items.push([slot.optimistic.value, optMeta]);
              }
              return items;
            })
          }, ["onChange"]));
        });
        const prepareHandshakeReady = (peerId) => {
          if (isDestroyed() || !isPeerLiveOrPending(peerId) || isPeerBanned(peerId)) return;
          const localUid = getLocalUserId();
          let hasUserWork = false;
          for (const slot of slots.values()) if (slot.kind === "u" && (slot.flushState.phase !== "idle" || slot.ops.length > 0 || Boolean(localUid && getLiveEntry(slot, localUid)))) {
            hasUserWork = true;
            break;
          }
          if (!hasUserWork) return;
          return (async () => {
            try {
              const steps = [];
              for (const slot of slots.values()) {
                if (slot.kind !== "u") continue;
                const hasQueuedOps = slot.ops.length > 0;
                if (hasQueuedOps) for (const op of slot.ops) {
                  op.urgent = true;
                  steps.push(op.promise.then(noOp2, noOp2));
                }
                switch (slot.flushState.phase) {
                  case "pacing":
                    if (hasQueuedOps) slot.flushState.wake();
                    break;
                  case "idle":
                    if (hasQueuedOps) flushSlot(slot);
                    break;
                  case "stepping":
                    if (!hasQueuedOps) steps.push(slot.flushState.stepPromise);
                    break;
                  default:
                    unreachable(slot.flushState);
                }
              }
              if (steps.length > 0) {
                let timer2;
                await Promise.race([Promise.allSettled(steps), new Promise((r2) => {
                  timer2 = setTimeout(r2, handshakeStateDeadlineMs);
                  unrefTimer(timer2);
                })]);
                if (timer2 !== void 0) clearTimeout(timer2);
              }
              const uid = getLocalUserId();
              if (!uid || isDestroyed() || !isPeerLiveOrPending(peerId) || isPeerBanned(peerId)) return;
              const p = {};
              const r = [];
              const sentSigs = /* @__PURE__ */ new Set();
              let usedBytes = 0;
              for (const slot of slots.values()) {
                if (slot.kind !== "u") continue;
                const entry = getLiveEntry(slot, uid);
                if (!entry) continue;
                const wire = toWireRecord(entry.rec, false);
                const est = estimateWireRecordBytes(wire);
                if (usedBytes + est > maxHandshakeStateBytes) continue;
                p[entry.rec.userId] = entry.rec.pub;
                r.push(wire);
                sentSigs.add(entry.rec.sig);
                usedBytes += est;
              }
              if (sentSigs.size > 0) sentHandshakeSigs.set(peerId, sentSigs);
              return r.length > 0 ? {
                ok: true,
                p,
                r
              } : void 0;
            } catch {
              return;
            }
          })();
        };
        const shouldAbortStaging = (peerId) => isDestroyed() || !isPeerLiveOrPending(peerId) || isPeerBanned(peerId);
        const stageHandshakeUserState = async (fromPeerId, payload, onReady) => {
          try {
            const badShape = !isObj(payload.p) || !Array.isArray(payload.r) || payload.r.length > 32;
            if (shouldAbortStaging(fromPeerId) || badShape) {
              if (!isDestroyed() && badShape) onInvalidRecord?.(fromPeerId);
              return;
            }
            let roomId;
            try {
              ({ roomId } = await ensureReady());
            } catch {
              return;
            }
            if (shouldAbortStaging(fromPeerId)) return;
            const pubMap = payload.p;
            const knownUid = getKnownPeerUserId(fromPeerId);
            const staged = [];
            let totalBytes = 0;
            const now2 = Date.now();
            for (const wireRec of payload.r) {
              if (shouldAbortStaging(fromPeerId)) return;
              const rec = fromWireRecord(wireRec, appId, roomId, pubMap);
              const parsed = rec && rec.k === "u" ? validateAndMeasureRecord(rec, maxAllowedStateBytes) : null;
              if (!parsed || knownUid && parsed.rec.userId !== knownUid) {
                onInvalidRecord?.(fromPeerId);
                return;
              }
              const slot = slots.get(`u:${parsed.rec.ns}`);
              if (!slot || slot.kind !== "u") continue;
              if (parsed.bytes > slot.maxBytes) continue;
              const res = await verifyParsedRecord(parsed, slot.requiredRoles, fromPeerId);
              if (shouldAbortStaging(fromPeerId)) return;
              if (res === "invalid") {
                onInvalidRecord?.(fromPeerId);
                return;
              }
              if (res === "drop") continue;
              totalBytes += res.bytes;
              if (totalBytes > maxUserStateBytesPerUser) return;
              staged.push({
                slot,
                rec: res.rec,
                roles: res.roles,
                bytes: res.bytes,
                seenAt: now2
              });
            }
            if (!shouldAbortStaging(fromPeerId) && staged.length > 0) stagedHandshake.set(fromPeerId, staged);
          } finally {
            onReady?.();
          }
        };
        const sendLocalRecordsToPeer = (peerId, alreadySent) => {
          const localUid = getLocalUserId();
          if (!localUid || !stateAction || isDestroyed()) return;
          const localRecords = [];
          for (const slot of slots.values()) {
            const entry = slot.entries.get(slot.kind === "s" ? "" : localUid);
            if (entry && entry.rec.userId === localUid && !alreadySent?.has(entry.rec.sig) && isRecordAuthorizedNow(entry.rec, slot.requiredRoles)) localRecords.push(entry.rec);
          }
          if (localRecords.length === 0) return;
          if (isScaleActive()) sendSyncBatches(peerId, localRecords, void 0, true);
          else for (const rec of localRecords) sendState({
            t: "rec",
            r: toWireRecord(rec, true)
          }, peerId);
        };
        const onPeerJoined = (peerId, userId, isDirect) => {
          if (isDestroyed()) return;
          const alreadySent = sentHandshakeSigs.get(peerId);
          sentHandshakeSigs.delete(peerId);
          const staged = stagedHandshake.get(peerId);
          if (staged) {
            stagedHandshake.delete(peerId);
            const appliedHandshake = [];
            for (const item of staged) if (item.rec.userId === userId) {
              const entry = commitEntry(item.slot, item.rec, item.roles, item.bytes);
              if (entry) appliedHandshake.push(entry.rec);
            } else onInvalidRecord?.(peerId);
            forwardAppliedToDirectOthers(appliedHandshake, peerId);
          }
          const stagedOffline = pendingOfflineUserRecs.get(userId);
          if (stagedOffline) {
            pendingOfflineUserRecs.delete(userId);
            const now2 = Date.now();
            const appliedOffline = [];
            for (const item of stagedOffline.values()) if (now2 - item.seenAt < offlineStagingTtlMs && slots.get(`u:${item.slot.namespace}`) === item.slot && isRecordAuthorizedNow(item.rec, item.slot.requiredRoles)) {
              const entry = commitEntry(item.slot, item.rec, item.roles, item.bytes);
              if (entry) appliedOffline.push(entry.rec);
            }
            forwardAppliedToDirectOthers(appliedOffline, peerId);
          }
          resolvePendingJoin(peerId, true);
          if (isDirect && stateAction && slots.size > 0) {
            sendLocalRecordsToPeer(peerId, alreadySent);
            antiEntropy.onPeerJoined(peerId, isScaleActive());
          }
        };
        const clearPeer = (peerId) => {
          stagedHandshake.delete(peerId);
          sentHandshakeSigs.delete(peerId);
          liveRateLimiter.delete(peerId);
          resolvePendingJoin(peerId, false);
          antiEntropy.onPeerDisconnected(peerId);
        };
        const onPeerDisconnected = (peerId) => {
          clearPeer(peerId);
        };
        const onUserLeft = (userId) => {
          if (isDestroyed() || isUserOnline(userId)) return;
          pendingOfflineUserRecs.delete(userId);
          const now2 = Date.now();
          for (const slot of slots.values()) if (slot.kind === "u") {
            const entry = slot.entries.get(userId);
            if (entry) evictEntry(slot, userId, entry, now2, [...entry.roles]);
          }
        };
        const purgeBannedUser = (bannedUid) => {
          if (isDestroyed()) return;
          setUserPresence(bannedUid, false);
          pendingOfflineUserRecs.delete(bannedUid);
          const localUid = getLocalUserId();
          const now2 = Date.now();
          let evictedShared = false;
          for (const slot of slots.values()) {
            if (localUid && bannedUid === localUid) clearSlotOptimistic(slot);
            const key = slot.kind === "s" ? "" : bannedUid;
            const entry = slot.entries.get(key);
            if (entry && (slot.kind === "u" || entry.rec.userId === bannedUid)) {
              evictEntry(slot, key, entry, now2, []);
              if (slot.kind === "s") evictedShared = true;
            }
          }
          if (evictedShared) antiEntropy.scheduleRepull();
        };
        const destroy = () => {
          if (destroyed) return;
          destroyed = true;
          antiEntropy.destroy();
          stagedHandshake.clear();
          sentHandshakeSigs.clear();
          pendingOfflineUserRecs.clear();
          activeOnlineUsers.clear();
          onlineEpoch.clear();
          liveRateLimiter.clear();
          pendingJoinWaiters.forEach((waiter) => waiter.resolve(false));
          pendingJoinWaiters.clear();
          slots.forEach((slot) => {
            clearSlotOptimistic(slot);
            const queuedOps = slot.ops.splice(0);
            let inFlightOps = [];
            switch (slot.flushState.phase) {
              case "pacing":
                slot.flushState.wake();
                slot.flushState = { phase: "idle" };
                break;
              case "stepping":
                inFlightOps = slot.flushState.activeOps.splice(0);
                break;
              case "idle":
                break;
              default:
                unreachable(slot.flushState);
            }
            resolveOps(inFlightOps);
            resolveOps(queuedOps);
            slot.clearListeners();
          });
        };
        return {
          makeState,
          makeUserState,
          verifyAndApplyStateRecord: async (rec, fromPeerId) => Boolean(await applyIncoming(rec, fromPeerId)),
          prepareHandshakeReady,
          stageHandshakeUserState,
          setUserPresence,
          onPeerJoined,
          onPeerDisconnected,
          onUserLeft,
          purgeBannedUser,
          clearPeer,
          destroy
        };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/room.mjs
  var leaveFlushGraceMs, unloadEvent, beforeUnloadRoomCleanups, frozenEmptyRoles2, cleanupActiveRoomsOnBeforeUnload, registerBeforeUnloadCleanup, isPromiseLike, extractPluginSlots, isRoomLeavingOrLeft, isPendingDirectSession, hasVirtualSession, createRoomWithBridge;
  var init_room = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/room.mjs"() {
      init_actions();
      init_emitter();
      init_handshake();
      init_identity();
      init_media();
      init_peer_transport();
      init_primitives();
      init_state();
      init_utils();
      leaveFlushGraceMs = 50;
      unloadEvent = "beforeunload";
      beforeUnloadRoomCleanups = /* @__PURE__ */ new Set();
      frozenEmptyRoles2 = Object.freeze([]);
      cleanupActiveRoomsOnBeforeUnload = () => beforeUnloadRoomCleanups.forEach((cleanup) => cleanup());
      registerBeforeUnloadCleanup = (cleanup) => {
        beforeUnloadRoomCleanups.add(cleanup);
        if (beforeUnloadRoomCleanups.size === 1) addEventListener(unloadEvent, cleanupActiveRoomsOnBeforeUnload);
        return () => {
          beforeUnloadRoomCleanups.delete(cleanup);
          if (!beforeUnloadRoomCleanups.size) removeEventListener(unloadEvent, cleanupActiveRoomsOnBeforeUnload);
        };
      };
      isPromiseLike = (val) => Boolean(val && typeof val === "object" && typeof val.then === "function");
      extractPluginSlots = (use, initialRoomId, identity) => {
        if (use !== void 0 && !Array.isArray(use)) throw mkErr("use must be an array of room plugins");
        let rolesSlot = null;
        let scaleSlot = null;
        for (const item of use ?? []) {
          const slot = item && typeof item === "object" ? item[pluginSlotSymbol] : void 0;
          if (!slot) throw mkErr("invalid plugin in use[]; expected roles() or scale()");
          if (slot.kind === "roles") {
            if (rolesSlot) throw mkErr('duplicate plugin "roles" in use[]');
            rolesSlot = slot;
          } else {
            if (scaleSlot) throw mkErr('duplicate plugin "scale" in use[]');
            scaleSlot = slot;
          }
        }
        if (!rolesSlot && selfCertifyingRoomRegex.test(initialRoomId)) throw selfCertRoomRolesErr;
        if (rolesSlot?.selfAsAdmin && isEphemeralIdentityConfig(identity)) warnEphemeralAdmin();
        return [rolesSlot, scaleSlot];
      };
      isRoomLeavingOrLeft = (state) => state.phase === "leaving" || state.phase === "left";
      isPendingDirectSession = (session) => session.phase === "direct-pending" || session.phase === "virtual-upgrading";
      hasVirtualSession = (session) => session.phase === "virtual-only" || session.phase === "virtual-upgrading";
      createRoomWithBridge = (onPeer, onPeerLeave, onSelfLeave, roomOptions = {}) => {
        const { endpointIdentity, clientId, appId = "", roomId: initialRoomId = "", password = "", maxUsers, identity, maxReceiveBytes, onBeforeLeave } = roomOptions;
        if (maxUsers !== void 0 && !isPosSafeInt(maxUsers)) throw posSafeIntErr("maxUsers");
        if (identity !== void 0) validateIdentityConfig({ identity });
        const [rolesSlot, scaleSlot] = extractPluginSlots(roomOptions.use, initialRoomId, identity);
        const hasRolesPlugin = Boolean(rolesSlot);
        const syncEndpoint = endpointIdentity && !isPromiseLike(endpointIdentity) ? endpointIdentity : void 0;
        const effectiveClientId = clientId ?? (syncEndpoint ? syncEndpoint.peerId : createIdentityClientId());
        let localSelfId = syncEndpoint ? syncEndpoint.peerId : "";
        let localUserId = "";
        let roomLifecycle = { phase: "active" };
        let didReportSetupError = false;
        let effectiveRoomId = initialRoomId;
        let rolesProvider = null;
        let scaleProvider = null;
        let cachedUsersSnapshot = null;
        const getLocalSelfId = () => localSelfId;
        const getLocalUserId = () => localUserId;
        const isLeavingOrLeft = () => isRoomLeavingOrLeft(roomLifecycle);
        const canAcceptPeers = () => roomLifecycle.phase === "active";
        const invalidateUsersSnapshot = () => {
          cachedUsersSnapshot = null;
        };
        const pendingFlushDestroys = /* @__PURE__ */ new Set();
        const cleanups = [];
        const mkEv = (name) => {
          const [sub, emit, clear2] = createEventEmitter(name);
          cleanups.push(clear2);
          return [sub, emit];
        };
        const [subPeerActivated, emitPeerActivated] = mkEv("onPeerActivated");
        const [subPeerDeactivated, emitPeerDeactivated] = mkEv("onPeerDeactivated");
        const [subRoomIdChanged, emitRoomIdChanged] = mkEv("onRoomIdChanged");
        const [subLeave, emitLeave] = mkEv("onLeave");
        const [subPeerJoin, emitPeerJoin] = mkEv("onPeerJoin");
        const [subPeerLeave, emitPeerLeave] = mkEv("onPeerLeave");
        const [subUserJoin, emitUserJoin] = mkEv("onUserJoin");
        const [subUserLeave, emitUserLeave] = mkEv("onUserLeave");
        const [subError, emitError] = mkEv("onError");
        const emitRoomError = (error) => {
          if (!isLeavingOrLeft()) emitError({
            ...error,
            appId,
            roomId: effectiveRoomId
          });
        };
        const failSetup = (error) => {
          if (didReportSetupError || roomLifecycle.phase !== "active") return;
          didReportSetupError = true;
          roomLifecycle = { phase: "setup-failed" };
          queueMicrotask(() => {
            emitRoomError(error);
            leave();
          });
        };
        const localEndpointP = (endpointIdentity ? Promise.resolve(endpointIdentity) : getDefaultEndpointIdentity(appId, effectiveClientId)).then((ep) => {
          localSelfId = ep.peerId;
          return ep;
        }, (err) => {
          failSetup({
            code: "identity-failed",
            message: toErrorMessage(err, "endpoint identity resolution failed"),
            cause: err
          });
          throw err;
        });
        localEndpointP.catch(noOp2);
        const localSelfIdP = localSelfId ? Promise.resolve(localSelfId) : localEndpointP.then((ep) => ep.peerId);
        localSelfIdP.catch(noOp2);
        const setEffectiveRoomId = (rid) => {
          if (rid && rid !== effectiveRoomId) {
            effectiveRoomId = rid;
            emitRoomIdChanged(rid);
          }
        };
        const peerEntries = /* @__PURE__ */ new Map();
        const resolvedUserIdentityP = resolveUserIdentity(appId, initialRoomId, identity === void 0 ? void 0 : { identity }, effectiveClientId).then((resolvedId) => {
          localUserId = resolvedId.userId;
          if (!isLeavingOrLeft()) stateMgr?.setUserPresence(localUserId, true);
          invalidateUsersSnapshot();
          return resolvedId;
        }, (err) => {
          failSetup({
            code: "identity-failed",
            message: toErrorMessage(err, "identity resolution failed"),
            cause: err
          });
          throw err;
        });
        resolvedUserIdentityP.catch(noOp2);
        const effectiveRoomIdP = rolesSlot?.selfAsAdmin && !selfCertifyingRoomRegex.test(initialRoomId) ? resolvedUserIdentityP.then((u) => {
          const rid = formatSelfCertifyingRoomId(initialRoomId, u.userId);
          if (!isLeavingOrLeft()) setEffectiveRoomId(rid);
          return rid;
        }) : void 0;
        effectiveRoomIdP?.catch(noOp2);
        const isActiveEntry = (entry) => Boolean(entry && entry.session.phase !== "direct-pending");
        const hasSessionEntry = (entry, includePending) => includePending ? Boolean(entry) : isActiveEntry(entry);
        const isEntryVerified = (entry) => entry.session.phase === "direct-active" || isPendingDirectSession(entry.session) && entry.session.verified;
        const getPeerUserId = (id) => {
          const selfId = getLocalSelfId();
          return selfId && id === selfId ? getLocalUserId() : peerEntries.get(id)?.userId ?? scaleProvider?.getPeerUserId(id) ?? id;
        };
        const getKnownPeerUserId = (id) => {
          const selfId = getLocalSelfId();
          return selfId && id === selfId ? getLocalUserId() || void 0 : peerEntries.get(id)?.userId ?? scaleProvider?.getPeerUserId(id);
        };
        const countActivePeersForUser = (uid, excludePeerId) => {
          let count = 0;
          for (const [pid, entry] of peerEntries) if (pid !== excludePeerId && isActiveEntry(entry) && getPeerUserId(pid) === uid) count++;
          return count;
        };
        const reconcileUserChangeOnActiveEntry = (peerId, entry, nextUid) => {
          const prevEmitted = entry.emittedUserId;
          if (!prevEmitted || prevEmitted === nextUid) {
            entry.emittedUserId = nextUid;
            if (!prevEmitted && !isLeavingOrLeft()) stateMgr?.setUserPresence(nextUid, true);
            return;
          }
          const localUid = getLocalUserId();
          const wasLastForPrev = countActivePeersForUser(prevEmitted, peerId) === 0;
          const isFirstForNext = countActivePeersForUser(nextUid, peerId) === 0;
          entry.emittedUserId = nextUid;
          if (!isLeavingOrLeft()) {
            if (wasLastForPrev && (!localUid || prevEmitted !== localUid)) {
              emitUserLeave({
                userId: prevEmitted,
                peerId
              });
              stateMgr?.setUserPresence(prevEmitted, false);
              stateMgr?.onUserLeft(prevEmitted);
            }
            if (isFirstForNext && (!localUid || nextUid !== localUid)) {
              stateMgr?.setUserPresence(nextUid, true);
              stateMgr?.onPeerJoined(peerId, nextUid, isDirectPeer(peerId));
              emitUserJoin({
                userId: nextUid,
                peerId,
                roles: getPeerRoles(peerId)
              });
            }
          }
        };
        const setPeerUserId = (id, uid) => {
          if (!uid) return;
          const entry = peerEntries.get(id);
          if (!entry || isEntryVerified(entry)) return;
          if (entry.userId !== uid) {
            entry.userId = uid;
            invalidateUsersSnapshot();
            if (isActiveEntry(entry)) reconcileUserChangeOnActiveEntry(id, entry, uid);
          }
        };
        const isDirectPeer = (id) => peerEntries.get(id)?.session.phase === "direct-active";
        const isPeerActive = (id) => isActiveEntry(peerEntries.get(id));
        const hasAnyPeer = (id) => peerEntries.has(id);
        const getDirectPeer = (id, includePending = false) => {
          const session = peerEntries.get(id)?.session;
          if (!session || session.phase === "virtual-only") return;
          if (session.phase === "direct-active") return session.peer;
          return includePending ? session.peer : void 0;
        };
        const getPeerIds = (includePending = false) => {
          const ids = [];
          for (const [id, entry] of peerEntries) if (hasSessionEntry(entry, includePending)) ids.push(id);
          return ids;
        };
        const getDirectPeerEntries = (activeOnly = true) => {
          const list = [];
          for (const id of peerEntries.keys()) {
            const peer = getDirectPeer(id, !activeOnly);
            if (peer) list.push([id, peer]);
          }
          return list;
        };
        const getDirectPeerIds = (activeOnly = true) => getDirectPeerEntries(activeOnly).map((pair) => pair[0]);
        const resetDirectSessionOnEntry = (id, entry) => {
          delete entry.deferredReady;
          switch (entry.session.phase) {
            case "virtual-upgrading":
              entry.session = {
                phase: "virtual-only",
                virtual: entry.session.virtual
              };
              invalidateUsersSnapshot();
              return;
            case "direct-pending":
            case "direct-active":
              peerEntries.delete(id);
              invalidateUsersSnapshot();
              return;
            case "virtual-only":
              return;
            default:
              unreachable(entry.session);
          }
        };
        const findPeersForUser = (uid, includePending) => {
          const matching = [];
          for (const [pid, entry] of peerEntries) if (hasSessionEntry(entry, includePending) && getPeerUserId(pid) === uid) matching.push(pid);
          return matching;
        };
        const getUserPeerIds = (uid) => {
          const active = findPeersForUser(uid, false);
          return active.length ? active : findPeersForUser(uid, true);
        };
        const resolveSendTarget = (targets, includePending = false) => {
          if (!targets) return;
          const resolved = [];
          const seen = /* @__PURE__ */ new Set();
          const addPeer = (pid) => {
            if (!seen.has(pid)) {
              seen.add(pid);
              resolved.push(pid);
            }
          };
          for (const id of Array.isArray(targets) ? targets : [targets]) if (hasSessionEntry(peerEntries.get(id), includePending)) addPeer(id);
          else {
            const matched = findPeersForUser(id, includePending);
            if (matched.length) matched.forEach(addPeer);
            else addPeer(id);
          }
          return resolved;
        };
        const resolveRequestTarget = (target, includePending = false) => hasSessionEntry(peerEntries.get(target), includePending) ? target : findPeersForUser(target, includePending).sort((a, b) => {
          const aDirect = isDirectPeer(a);
          return aDirect !== isDirectPeer(b) ? aDirect ? -1 : 1 : cmpStr(a, b);
        })[0];
        const isPeerBanned = (id) => Boolean(id && rolesProvider?.isPeerBanned(id));
        const getPeerRoles = (id = getLocalSelfId()) => rolesProvider?.getPeerRoles(id) ?? frozenEmptyRoles2;
        let stateMgr = null;
        const emitActivatedEvents = (peerId, uid, isFirstForUser) => {
          if (isLeavingOrLeft()) return;
          const localUid = getLocalUserId();
          if (isFirstForUser && (!localUid || uid !== localUid)) stateMgr?.setUserPresence(uid, true);
          stateMgr?.onPeerJoined(peerId, uid, isDirectPeer(peerId));
          const roles3 = getPeerRoles(peerId);
          emitPeerJoin({
            peerId,
            userId: uid,
            roles: roles3
          });
          if (isFirstForUser && (!localUid || uid !== localUid)) emitUserJoin({
            userId: uid,
            peerId,
            roles: roles3
          });
        };
        const emitDeactivatedEvents = (peerId, wasActive, isLastForUser, uid) => {
          if (!wasActive) return;
          const localUid = getLocalUserId();
          stateMgr?.onPeerDisconnected(peerId);
          emitPeerDeactivated(peerId);
          if (!isLeavingOrLeft()) {
            emitPeerLeave({
              peerId,
              userId: uid
            });
            if (isLastForUser && (!localUid || uid !== localUid)) {
              emitUserLeave({
                userId: uid,
                peerId
              });
              stateMgr?.setUserPresence(uid, false);
              stateMgr?.onUserLeft(uid);
            }
          }
        };
        let unregisterBeforeUnloadCleanup = noOp2;
        const iterate = (targets, f) => {
          const resolvedTargets = resolveSendTarget(targets);
          return (resolvedTargets ? Array.isArray(resolvedTargets) ? resolvedTargets : [resolvedTargets] : getPeerIds(false)).flatMap((id) => {
            if (!isPeerActive(id)) {
              warnNoPeer(id);
              return [];
            }
            return [Promise.resolve(f(id, getDirectPeer(id, false)))];
          });
        };
        const scheduleFlushDestroy = (peer) => {
          let completed = false;
          const finishNow = () => {
            cancel3();
          };
          const cancel3 = destroyAfterFlush(peer, 40, 150, () => {
            completed = true;
            pendingFlushDestroys.delete(finishNow);
          });
          if (!completed) pendingFlushDestroys.add(finishNow);
        };
        const kickPeer = (id, peer, reason) => {
          const cur = getDirectPeer(id, true);
          if (cur && (!peer || cur === peer || reason === peerBannedErr)) leaveAction.send("", { target: id }).catch(noOp2);
          exitPeer(id, peer, reason);
        };
        const reportPeerError = (id, error) => {
          if (error !== peerBannedErr) emitRoomError({
            code: "peer-error",
            peerId: id,
            message: toErrorMessage(error, "peer error"),
            cause: error
          });
        };
        const onPeerError = (id, error) => {
          if (hasAnyPeer(id)) reportPeerError(id, error);
          kickPeer(id, void 0, error);
        };
        const mediaManager = createMediaManager({
          iterate,
          isActive: isPeerActive,
          onPeerError,
          preparePeer: (id) => {
            const direct = getDirectPeer(id, false);
            return direct ? Promise.resolve(direct) : scaleProvider ? scaleProvider.prepareMediaPeer(id) : Promise.reject(peerDisconnectedErr);
          },
          getPeerUserId,
          onPeerMediaPinChange: (id, pinned) => {
            scaleProvider?.setPeerMediaPinned(id, pinned);
          }
        });
        const getEntryTransport = (id, includePending) => {
          const session = peerEntries.get(id)?.session;
          if (!session) return;
          switch (session.phase) {
            case "direct-active":
              return session.transport;
            case "direct-pending":
              return includePending ? session.transport : void 0;
            case "virtual-upgrading":
              return includePending ? session.transport : session.virtual;
            case "virtual-only":
              return session.virtual;
            default:
              return unreachable(session);
          }
        };
        const { makeAction, makeInternalAction, makeInternalRequestAction, handleData, clearPeer: clearActionPeer, clearListeners: clearActionListeners } = createActionManager({
          getPeerIds,
          canReceiveFromPeer: (id, receiveWhilePending) => !isPeerBanned(id) && (isPeerActive(id) || hs.canReceiveFromPeer(id, receiveWhilePending)),
          onPeerError,
          getTransport: getEntryTransport,
          broadcastInline: (frame, onProgress, signal) => scaleProvider ? scaleProvider.broadcastInline(frame, onProgress, signal) : false,
          registerActionAuthority: (namespace, roles3) => {
            if (!rolesProvider) throw requiresRolesErr("action role gating");
            scaleProvider?.registerActionAuthority(namespace, roles3);
          },
          getLocalActionCert: (requiredRoles, namespace) => rolesProvider ? rolesProvider.getLocalActionCert(requiredRoles, namespace) : Promise.resolve(null),
          authorizePeerAction: (peerId, requiredRoles, inlineCert) => rolesProvider ? rolesProvider.authorizePeerAction(peerId, requiredRoles, inlineCert) : false,
          getPeerRoles: (peerId) => getPeerRoles(peerId),
          getPeerUserId,
          resolveSendTarget,
          resolveRequestTarget,
          onUnknownType: (type) => {
            if (type === "@_state" && !isLeavingOrLeft()) ensureStateManager();
          },
          ...maxReceiveBytes === void 0 ? {} : { maxReceiveBytes }
        });
        const awaitSelfState = async () => {
          await roomReadyP;
          return [await resolvedUserIdentityP, await rolesProvider?.getAuthorityInfo()];
        };
        const [hitStatePenalty, resetStatePenalty] = createWindowCounter(512, 8);
        const ensureStateManager = () => {
          if (!stateMgr) {
            const created = createStateManager({
              appId,
              getRoomId: () => effectiveRoomId,
              getSelfId: getLocalSelfId,
              getLocalUserId,
              ensureReady: async () => {
                const [user, info] = await awaitSelfState();
                return {
                  selfId: getLocalSelfId(),
                  user,
                  roomId: info?.roomId ?? effectiveRoomId
                };
              },
              hasRolesPlugin: () => hasRolesPlugin,
              getRolesProvider: () => rolesProvider,
              getScaleProvider: () => scaleProvider,
              isPeerActive,
              isPeerPendingHandshake: (peerId) => Boolean(hs.getPeer(peerId) && !isDirectPeer(peerId)),
              isDirectPeer,
              getDirectPeerIds: () => getDirectPeerIds(true),
              isUserOnline: (uid) => {
                const localUid = getLocalUserId();
                return Boolean(localUid && uid === localUid || countActivePeersForUser(uid) > 0);
              },
              getKnownPeerUserId,
              isPeerBanned: (peerOrUserId) => Boolean(peerOrUserId && isPeerBanned(peerOrUserId)),
              getPeerRoles: (peerOrUserId) => getPeerRoles(peerOrUserId),
              makeInternalAction,
              onInvalidRecord: (fromPeerId) => {
                const selfId = getLocalSelfId();
                if (!fromPeerId || fromPeerId === selfId) return;
                if (hitStatePenalty(fromPeerId)) {
                  resetStatePenalty(fromPeerId);
                  onPeerError(fromPeerId, mkViolationErr("excessive invalid state records"));
                }
              }
            });
            if (isLeavingOrLeft()) created.destroy();
            else {
              if (localUserId) created.setUserPresence(localUserId, true);
              for (const [pid, entry] of peerEntries) if (isActiveEntry(entry)) created.setUserPresence(getPeerUserId(pid), true);
            }
            stateMgr = created;
          }
          return stateMgr;
        };
        const removePeerEntry = (id) => {
          const entry = peerEntries.get(id);
          if (!entry) return [
            false,
            false,
            getPeerUserId(id),
            void 0
          ];
          const wasActive = isActiveEntry(entry);
          const uid = entry.emittedUserId ?? entry.userId ?? scaleProvider?.getPeerUserId(id) ?? id;
          const directPeer = entry.session.phase === "virtual-only" ? void 0 : entry.session.peer;
          const virtualTransport = hasVirtualSession(entry.session) ? entry.session.virtual : null;
          peerEntries.delete(id);
          virtualTransport?.close?.();
          const isLast = wasActive && countActivePeersForUser(uid, id) === 0;
          if (wasActive) invalidateUsersSnapshot();
          return [
            wasActive,
            isLast,
            uid,
            directPeer
          ];
        };
        const clearSubsystems = (id, err) => {
          stateMgr?.clearPeer(id);
          clearActionPeer(id, err);
          mediaManager.clearPeer(id);
        };
        const exitPeer = (id, peer, reason) => {
          const err = reason === void 0 ? peerDisconnectedErr : toError(reason, peerDisconnectedMsg);
          const banned = err === peerBannedErr;
          const currentDirect = getDirectPeer(id, true);
          if (peer) {
            if (currentDirect !== peer) {
              if (banned) {
                scaleProvider?.markPeerBanned(id);
                if (!hasAnyPeer(id)) return;
              } else return;
            }
          } else if (!hasAnyPeer(id)) {
            if (banned) scaleProvider?.markPeerBanned(id);
            return;
          }
          const existingEntry = peerEntries.get(id);
          if (!banned && currentDirect && existingEntry?.session.phase === "virtual-upgrading") {
            clearPendingPeer(id, err);
            stateMgr?.clearPeer(id);
            resetDirectSessionOnEntry(id, existingEntry);
            currentDirect.destroy();
            scaleProvider?.removeDirectPeer(id, currentDirect, err);
            onPeerLeave(id, false);
            return;
          }
          if (banned) scaleProvider?.markPeerBanned(id);
          clearPendingPeer(id, err);
          clearSubsystems(id, err);
          const [wasActive, isLast, uid, directPeer] = removePeerEntry(id);
          emitDeactivatedEvents(id, wasActive, isLast, uid);
          if (directPeer) {
            if ((banned || reason === roomFullErr) && !isLeavingOrLeft()) scheduleFlushDestroy(directPeer);
            else directPeer.destroy();
            scaleProvider?.removeDirectPeer(id, directPeer, err);
            onPeerLeave(id, !banned && reason !== roomFullErr);
          } else if (wasActive) scaleProvider?.removeDirectPeer(id, void 0, err);
        };
        const leave = () => {
          if (isRoomLeavingOrLeft(roomLifecycle)) return roomLifecycle.promise;
          const { promise, resolve, reject } = Promise.withResolvers();
          roomLifecycle = {
            phase: "leaving",
            promise
          };
          (async () => {
            onBeforeLeave?.();
            reservedAdmissionUsers.clear();
            for (const id of getPeerIds(true)) hs.clearPeer(id, roomLeftErr);
            emitLeave();
            const leaveTargets = scaleProvider ? getDirectPeerIds(false).filter((id) => {
              const session = peerEntries.get(id)?.session;
              return session && session.phase !== "virtual-only" && session.transport.isOpen;
            }) : void 0;
            const hasOpenPeers = peerEntries.size > 0 && (!leaveTargets || leaveTargets.length > 0);
            const controller = new AbortController();
            if (hasOpenPeers) leaveAction.send("", {
              ...leaveTargets ? { target: leaveTargets } : {},
              signal: controller.signal
            }).catch(noOp2);
            if (scaleProvider) await scaleProvider.announceLeave();
            if (hasOpenPeers) await new Promise((res) => {
              setTimeout(res, leaveFlushGraceMs);
            });
            controller.abort();
            try {
              scaleProvider?.destroy();
              for (const flushNow of pendingFlushDestroys) flushNow();
              pendingFlushDestroys.clear();
              const allPeerIds = getPeerIds(true);
              for (const id of allPeerIds) {
                const cur = peerEntries.get(id);
                if (!cur) continue;
                const direct = cur.session.phase === "virtual-only" ? null : cur.session.peer;
                const virtual = hasVirtualSession(cur.session) ? cur.session.virtual : null;
                peerEntries.delete(id);
                direct?.destroy();
                virtual?.close?.();
              }
              peerEntries.clear();
              invalidateUsersSnapshot();
              for (const id of allPeerIds) clearSubsystems(id, roomLeftErr);
            } finally {
              roomLifecycle = {
                phase: "left",
                promise
              };
              for (const fn of [
                ...cleanups,
                mediaManager.clearListeners,
                clearActionListeners,
                () => stateMgr?.destroy()
              ]) fn();
              try {
                unregisterBeforeUnloadCleanup();
              } finally {
                onSelfLeave();
              }
            }
          })().then(resolve, reject);
          return promise;
        };
        const pingAction = makeInternalRequestAction("ping");
        pingAction.onRequest(() => "");
        const signalAction = makeInternalAction("signal");
        const streamMetaAction = makeInternalAction("stream", { maxPayloadBytes: 65536 });
        const leaveAction = makeInternalAction("leave", {
          sendToPending: true,
          receiveWhilePending: true
        });
        const handshakeDataAction = makeInternalAction("hsdata", {
          sendToPending: true,
          receiveWhilePending: true,
          maxPayloadBytes: 65536
        });
        const handshakeReadyAction = makeInternalAction("hsready", {
          sendToPending: true,
          receiveWhilePending: true,
          maxPayloadBytes: 131072
        });
        const reservedAdmissionUsers = /* @__PURE__ */ new Map();
        const rejectedFullPeerUsers = createBoundedCache(256);
        const getUsersSet = (includeReserved = false, excludePeerId) => {
          const users = /* @__PURE__ */ new Set([getLocalUserId()]);
          for (const [pid, entry] of peerEntries) if (isActiveEntry(entry)) users.add(getPeerUserId(pid));
          if (includeReserved) {
            for (const [pid, uid] of reservedAdmissionUsers) if (pid !== excludePeerId) users.add(uid);
          }
          return users;
        };
        const isFullForPeer = (id, includeReserved = false) => {
          if (maxUsers === void 0 || isPeerActive(id)) return false;
          const users = getUsersSet(includeReserved, id);
          const candidateUid = peerEntries.get(id)?.userId ?? scaleProvider?.getPeerUserId(id) ?? rejectedFullPeerUsers.get(id) ?? id;
          return !users.has(candidateUid) && users.size >= maxUsers;
        };
        const canConnectPeer = (peerId) => {
          const knownUid = peerEntries.get(peerId)?.userId ?? scaleProvider?.getPeerUserId(peerId) ?? rejectedFullPeerUsers.get(peerId);
          return !isPeerBanned(getLocalSelfId()) && !isPeerBanned(peerId) && !(knownUid !== void 0 && isFullForPeer(peerId, true));
        };
        const rejectPeer = (id, peer, err) => {
          if (getDirectPeer(id, true) !== peer) return;
          const isBan = err === peerBannedMsg;
          const errObj = isBan ? peerBannedErr : roomFullErr;
          if (isBan) scaleProvider?.markPeerBanned(id);
          else {
            const knownUid = peerEntries.get(id)?.userId ?? scaleProvider?.getPeerUserId(id);
            if (knownUid) rejectedFullPeerUsers.set(id, knownUid);
          }
          const banReason = isBan ? rolesProvider?.getBanReason(getPeerUserId(id)) ?? rolesProvider?.getBanReason(id) : void 0;
          hs.clearPeer(id, errObj);
          stateMgr?.clearPeer(id);
          reservedAdmissionUsers.delete(id);
          handshakeReadyAction.send({
            ok: false,
            err,
            ...banReason !== void 0 ? { reason: banReason } : {}
          }, { target: id }).catch(noOp2).finally(() => {
            if (getDirectPeer(id, true) !== peer) return;
            exitPeer(id, peer, errObj);
          });
        };
        const tryAdmitPeer = (id, peer) => {
          if (isPeerBanned(id)) {
            rejectPeer(id, peer, peerBannedMsg);
            return false;
          }
          if (maxUsers === void 0 || isPeerActive(id)) return true;
          if (isFullForPeer(id, true)) {
            rejectPeer(id, peer, roomFullMsg);
            return false;
          }
          reservedAdmissionUsers.set(id, getPeerUserId(id));
          return true;
        };
        const clearPendingPeer = (id, reason) => {
          hs.clearPeer(id, reason);
          reservedAdmissionUsers.delete(id);
        };
        const deliverHandshakeReady = (data, id) => {
          if (data && typeof data === "object" && data.ok === true) {
            if (hs.getPeer(id) && !isDirectPeer(id) && !isPeerBanned(id) && !isFullForPeer(id)) {
              ensureStateManager().stageHandshakeUserState(id, data, () => {
                if (!isLeavingOrLeft() && hs.getPeer(id)) processHandshakeReady("", id);
              });
              return;
            }
            processHandshakeReady("", id);
            return;
          }
          processHandshakeReady(data, id);
        };
        const onPeerIdentityVerified = (peerId, verified, peer) => {
          if (peer && getDirectPeer(peerId, true) !== peer) return;
          const entry = peerEntries.get(peerId);
          if (!entry || !isPendingDirectSession(entry.session)) return;
          entry.userId = verified.userId;
          invalidateUsersSnapshot();
          if (isPeerBanned(peerId) || isPeerBanned(verified.userId)) {
            scaleProvider?.markPeerBanned(peerId);
            throw peerBannedErr;
          }
          const deferredReady = entry.deferredReady;
          delete entry.deferredReady;
          entry.session = {
            ...entry.session,
            verified: true
          };
          scaleProvider?.setPeerSignPublicKey(peerId, verified.peerPubKey);
          if (deferredReady !== void 0) queueMicrotask(() => {
            const cur = peerEntries.get(peerId);
            if (cur && isEntryVerified(cur) && (!peer || getDirectPeer(peerId, true) === peer)) deliverHandshakeReady(deferredReady, peerId);
          });
        };
        const internalKernel = {
          get selfId() {
            return getLocalSelfId();
          },
          appId,
          initialRoomId,
          password,
          ...maxUsers === void 0 ? {} : { maxUsers },
          getRoomId: () => effectiveRoomId,
          setEffectiveRoomId,
          getLocalEndpointIdentity: () => localEndpointP,
          getLocalUserIdentity: () => resolvedUserIdentityP,
          getPeerUserId,
          getKnownPeerUserId,
          getUserPeerIds,
          setPeerUserId,
          getActivePeerIds: () => getPeerIds(false),
          getDirectActivePeerIds: () => getDirectPeerIds(true),
          getAllPeerIds: () => getPeerIds(true),
          isPeerActive,
          getPeerHandle: getDirectPeer,
          kickPeer: (peerId, reason) => kickPeer(peerId, void 0, reason),
          emitError: emitRoomError,
          makeInternalAction,
          deliverRawData: (originPeerId, data) => {
            if (isPeerBanned(originPeerId)) return;
            handleData(originPeerId, data);
          },
          getRolesProvider: () => rolesProvider,
          getScaleProvider: () => scaleProvider,
          activateVirtualPeer: (peerId, transport) => {
            if (!canAcceptPeers() || isPeerBanned(peerId) || isFullForPeer(peerId, true)) {
              transport.close?.();
              return false;
            }
            if (isDirectPeer(peerId)) {
              transport.close?.();
              return true;
            }
            const existing = peerEntries.get(peerId);
            const wasActive = isActiveEntry(existing);
            const uid = existing?.userId ?? scaleProvider?.getPeerUserId(peerId) ?? peerId;
            const isFirst = !wasActive && countActivePeersForUser(uid, peerId) === 0;
            if (!existing) peerEntries.set(peerId, {
              session: {
                phase: "virtual-only",
                virtual: transport
              },
              userId: uid,
              emittedUserId: uid
            });
            else {
              existing.userId = uid;
              switch (existing.session.phase) {
                case "virtual-only":
                  if (existing.session.virtual !== transport) existing.session.virtual.close?.();
                  existing.session = {
                    phase: "virtual-only",
                    virtual: transport
                  };
                  break;
                case "virtual-upgrading":
                  if (existing.session.virtual !== transport) existing.session.virtual.close?.();
                  existing.session = {
                    ...existing.session,
                    virtual: transport
                  };
                  break;
                case "direct-pending":
                  existing.session = {
                    phase: "virtual-upgrading",
                    virtual: transport,
                    peer: existing.session.peer,
                    transport: existing.session.transport,
                    verified: existing.session.verified
                  };
                  existing.emittedUserId = uid;
                  break;
                case "direct-active":
                  break;
                default:
                  unreachable(existing.session);
              }
            }
            invalidateUsersSnapshot();
            if (!wasActive) emitActivatedEvents(peerId, uid, isFirst);
            return true;
          },
          deactivateVirtualPeer: (peerId, reason) => {
            if (isDirectPeer(peerId)) return;
            const entry = peerEntries.get(peerId);
            if (!entry || !hasVirtualSession(entry.session)) return;
            const err = toError(reason, peerDisconnectedMsg);
            const uid = entry.emittedUserId ?? entry.userId ?? scaleProvider?.getPeerUserId(peerId) ?? peerId;
            const vt = entry.session.virtual;
            if (entry.session.phase === "virtual-upgrading") {
              entry.session = {
                phase: "direct-pending",
                peer: entry.session.peer,
                transport: entry.session.transport,
                verified: entry.session.verified
              };
              delete entry.emittedUserId;
            } else peerEntries.delete(peerId);
            vt.close?.();
            const isLast = countActivePeersForUser(uid, peerId) === 0;
            invalidateUsersSnapshot();
            if (!hasAnyPeer(peerId)) clearSubsystems(peerId, err);
            emitDeactivatedEvents(peerId, true, isLast, uid);
          },
          purgeBannedUserState: (userId) => {
            stateMgr?.purgeBannedUser(userId);
          },
          onRolesChanged: invalidateUsersSnapshot,
          onPeerActivated: (cb, options) => subPeerActivated(cb, options, () => getDirectPeerEntries(true)),
          onPeerDeactivated: subPeerDeactivated,
          onRoomIdChanged: subRoomIdChanged,
          onLeave: subLeave
        };
        const identityHandshake = createIdentityHandshake({
          endpointIdentityP: localEndpointP,
          appId,
          roomId: effectiveRoomIdP ?? initialRoomId,
          getUserIdentity: () => resolvedUserIdentityP,
          onVerified: onPeerIdentityVerified
        });
        const hs = createHandshakeManager({
          selfIdP: localSelfIdP,
          onPeerHandshake: identityHandshake.run,
          onHandshakeError: (peerId, reason) => {
            if (reason === peerBannedErr || isPeerBanned(peerId)) return;
            emitRoomError({
              code: "handshake-failed",
              peerId,
              message: toErrorMessage(reason, "handshake failed"),
              cause: reason
            });
          },
          deferResponderReady: maxUsers !== void 0,
          sendHandshakeData: (data, peerId, metadata) => handshakeDataAction.send(data, {
            target: peerId,
            ...metadata === void 0 ? {} : { metadata }
          }),
          sendHandshakeReady: (data, peerId) => handshakeReadyAction.send(data, { target: peerId }),
          onLocalHandshakePassed: (id, peer) => {
            if (isPeerBanned(id)) {
              rejectPeer(id, peer, peerBannedMsg);
              return false;
            }
            if (isFullForPeer(id)) {
              rejectPeer(id, peer, roomFullMsg);
              return false;
            }
            return true;
          },
          acquireAdmissionSlot: (id, peer) => {
            if (getDirectPeer(id, true) !== peer || isLeavingOrLeft()) return false;
            return tryAdmitPeer(id, peer);
          },
          beforeSendHandshakeReady: (id, peer) => getDirectPeer(id, true) === peer && !isPeerBanned(id) && stateMgr ? stateMgr.prepareHandshakeReady(id) : void 0,
          onActivate: (id, peer) => {
            if (isPeerBanned(id)) {
              reservedAdmissionUsers.delete(id);
              kickPeer(id, peer, peerBannedErr);
              return;
            }
            if (isFullForPeer(id)) {
              rejectPeer(id, peer, roomFullMsg);
              return;
            }
            const entry = peerEntries.get(id);
            reservedAdmissionUsers.delete(id);
            if (!entry || !isPendingDirectSession(entry.session) || entry.session.peer !== peer) return;
            const wasActive = entry.session.phase === "virtual-upgrading";
            const prevVirtual = entry.session.phase === "virtual-upgrading" ? entry.session.virtual : null;
            const uid = entry.userId ?? id;
            entry.userId = uid;
            delete entry.deferredReady;
            const isFirst = !wasActive && countActivePeersForUser(uid, id) === 0;
            entry.session = {
              phase: "direct-active",
              peer,
              transport: entry.session.transport
            };
            prevVirtual?.close?.();
            invalidateUsersSnapshot();
            scaleProvider?.addDirectPeer(id, peer);
            emitPeerActivated(id, peer);
            peer.setHandlers({ signal: (sdp) => {
              if (getDirectPeer(id, false) === peer) signalAction.send(sdp, { target: id }).catch(noOp2);
            } });
            if (!wasActive) {
              entry.emittedUserId = uid;
              emitActivatedEvents(id, uid, isFirst);
            } else {
              reconcileUserChangeOnActiveEntry(id, entry, uid);
              stateMgr?.onPeerJoined(id, uid, true);
            }
          },
          onFailure: (id, peer, reason) => {
            reservedAdmissionUsers.delete(id);
            if (reason === peerBannedErr) {
              rejectPeer(id, peer, peerBannedMsg);
              return;
            }
            kickPeer(id, peer, reason);
          }
        });
        let rolesApi;
        let scaleApi;
        let pluginSetupFailure = null;
        if (rolesSlot) try {
          const res = rolesSlot.setup(internalKernel, effectiveRoomIdP);
          rolesProvider = res.provider;
          rolesApi = res.api;
        } catch (err) {
          pluginSetupFailure = { error: err };
          failSetup({
            code: "plugin-failed",
            plugin: "roles",
            message: toErrorMessage(err, "roles setup failed"),
            cause: err
          });
        }
        if (scaleSlot && !pluginSetupFailure) try {
          const res = scaleSlot.setup(internalKernel);
          scaleProvider = res.provider;
          scaleApi = res.api;
        } catch (err) {
          pluginSetupFailure = { error: err };
          failSetup({
            code: "plugin-failed",
            plugin: "scale",
            message: toErrorMessage(err, "scale setup failed"),
            cause: err
          });
        }
        const roomReadyP = pluginSetupFailure ? Promise.reject(pluginSetupFailure.error) : all([
          localEndpointP,
          resolvedUserIdentityP,
          ...effectiveRoomIdP ? [effectiveRoomIdP] : []
        ]).then(noOp2);
        roomReadyP.catch(noOp2);
        if (scaleProvider && !pluginSetupFailure) ensureStateManager();
        const processHandshakeReady = (data, id) => {
          if (isLeavingOrLeft()) return;
          if (data && typeof data === "object" && data.ok === false) {
            if (!hs.getPeer(id) || isDirectPeer(id)) return;
            if (data.err === "room full") {
              hs.clearPeer(id, roomFullErr);
              emitRoomError({
                code: "room-full",
                peerId: id,
                message: roomFullMsg
              });
              exitPeer(id, getDirectPeer(id, true), roomFullErr);
              return;
            }
            if (data.err === "peer banned") {
              const reason = typeof data.reason === "string" && data.reason.length <= 512 ? data.reason : void 0;
              hs.clearPeer(id, peerBannedErr);
              emitRoomError(mkBannedErr(reason, id));
              kickPeer(id, getDirectPeer(id, true), peerBannedErr);
              return;
            }
          }
          hs.receiveReady(id);
        };
        signalAction.onMessage((sdp, { peerId: id }) => {
          getDirectPeer(id, false)?.signal(sdp);
        });
        streamMetaAction.onMessage((meta, { peerId: id }) => {
          mediaManager.receiveStreamMeta(meta, id);
        });
        leaveAction.onMessage((_, { peerId: id }) => exitPeer(id, void 0, peerLeftRoomErr));
        handshakeDataAction.onMessage((data, { peerId: id, metadata }) => {
          if (!isLeavingOrLeft()) hs.receiveData(data, id, metadata);
        });
        handshakeReadyAction.onMessage((data, { peerId: id }) => {
          if (isLeavingOrLeft()) return;
          const entry = peerEntries.get(id);
          if (!entry || !isEntryVerified(entry)) {
            if (entry && isPendingDirectSession(entry.session) && !entry.session.verified && hs.getPeer(id)) entry.deferredReady = data;
            return;
          }
          deliverHandshakeReady(data, id);
        });
        onPeer((peer, id) => {
          if (!canAcceptPeers()) {
            peer.destroy();
            return;
          }
          if (!canConnectPeer(id)) {
            peer.destroy();
            return;
          }
          const existing = peerEntries.get(id);
          if (existing) switch (existing.session.phase) {
            case "virtual-only":
              stateMgr?.clearPeer(id);
              break;
            case "direct-pending":
            case "virtual-upgrading": {
              const existingDirect = existing.session.peer;
              if (existingDirect === peer) return;
              const replacedErr = mkErr("peer replaced");
              existingDirect.destroy();
              clearPendingPeer(id, replacedErr);
              stateMgr?.clearPeer(id);
              const ex = peerEntries.get(id);
              if (ex && getDirectPeer(id, true) === existingDirect) resetDirectSessionOnEntry(id, ex);
              break;
            }
            case "direct-active": {
              const existingDirect = existing.session.peer;
              if (existingDirect === peer) return;
              const replacedErr = mkErr("peer replaced");
              existingDirect.destroy();
              clearPendingPeer(id, replacedErr);
              const [wasActive, isLast, uid] = removePeerEntry(id);
              clearSubsystems(id, replacedErr);
              emitDeactivatedEvents(id, wasActive, isLast, uid);
              scaleProvider?.removeDirectPeer(id, existingDirect, replacedErr);
              break;
            }
            default:
              unreachable(existing.session);
          }
          const transport = createDirectPeerTransport(peer, () => {
            const curSession = peerEntries.get(id)?.session;
            return Boolean(curSession && curSession.phase !== "virtual-only" && curSession.transport === transport);
          });
          const existingEntry = peerEntries.get(id);
          if (existingEntry?.session.phase === "virtual-only") {
            delete existingEntry.deferredReady;
            existingEntry.session = {
              phase: "virtual-upgrading",
              virtual: existingEntry.session.virtual,
              peer,
              transport,
              verified: false
            };
          } else peerEntries.set(id, { session: {
            phase: "direct-pending",
            peer,
            transport,
            verified: false
          } });
          hs.addPeer(id, peer);
          peer.setHandlers({
            data: (d) => {
              if (getDirectPeer(id, true) === peer && !isPeerBanned(id)) {
                if (!scaleProvider?.handleFrame(id, d)) handleData(id, d);
              }
            },
            stream: (stream) => {
              if (!isPeerBanned(id)) mediaManager.receiveRemoteStream(id, stream);
            },
            close: () => exitPeer(id, peer, peerDisconnectedErr),
            error: (err) => {
              logErr("peer", err);
              if (getDirectPeer(id, true) === peer) reportPeerError(id, err);
              exitPeer(id, peer, err);
            }
          });
          hs.start(id, peer);
        });
        if (isBrowser) unregisterBeforeUnloadCleanup = registerBeforeUnloadCleanup(() => {
          leave().catch(noOp2);
        });
        const roomInstance = {
          ready: roomReadyP,
          makeAction,
          makeState: ((namespace, initialValue, config) => ensureStateManager().makeState(namespace, initialValue, config)),
          makeUserState: ((namespace, initialValue, config) => ensureStateManager().makeUserState(namespace, initialValue, config)),
          leave,
          ping: async (target) => {
            const start4 = Date.now();
            await pingAction.request("", { target });
            return Date.now() - start4;
          },
          getSelf: async () => {
            const [user, info] = await awaitSelfState();
            return {
              peerId: getLocalSelfId(),
              userId: user.userId,
              identityPersistence: user.persistence ?? "none",
              roomId: info?.roomId ?? effectiveRoomId,
              baseRoomId: info?.baseRoomId ?? initialRoomId,
              isAdmin: info?.isAdmin ?? false,
              roles: info?.roles ?? []
            };
          },
          getPeers: () => fromEntries(getPeerIds(false).map((id) => {
            const directPeer = getDirectPeer(id, false);
            const direct = Boolean(directPeer);
            return [id, {
              userId: getPeerUserId(id),
              connection: directPeer ? directPeer.connection : null,
              direct,
              hops: direct ? 1 : scaleProvider?.getRoute(id)?.hops ?? 2,
              roles: [...getPeerRoles(id)]
            }];
          })),
          getUsers: () => {
            if (cachedUsersSnapshot) return cachedUsersSnapshot;
            const localUid = getLocalUserId();
            const raw = {};
            for (const peerId of getPeerIds(false)) {
              const userId = getPeerUserId(peerId);
              if (localUid && userId === localUid) continue;
              (raw[userId] ??= {
                peerIds: [],
                roles: getPeerRoles(userId)
              }).peerIds.push(peerId);
            }
            const frozen = {};
            for (const [uid, info] of entries(raw)) frozen[uid] = Object.freeze({
              peerIds: Object.freeze(info.peerIds),
              roles: Object.isFrozen(info.roles) ? info.roles : Object.freeze([...info.roles])
            });
            cachedUsersSnapshot = Object.freeze(frozen);
            return cachedUsersSnapshot;
          },
          addStream: (stream, options = {}) => mediaManager.addStream(stream, options, streamMetaAction.send),
          removeStream: (stream, options = {}) => {
            mediaManager.removeStream(stream, options.target);
          },
          replaceTrack: (oldTrack, newTrack, options = {}) => mediaManager.replaceTrack(oldTrack, newTrack, options.target),
          ...rolesApi,
          ...scaleApi,
          onPeerJoin: (handler, options) => subPeerJoin(handler, options, () => getPeerIds(false).map((peerId) => [{
            peerId,
            userId: getPeerUserId(peerId),
            roles: [...getPeerRoles(peerId)]
          }])),
          onPeerLeave: subPeerLeave,
          onUserJoin: (handler, options) => subUserJoin(handler, options, () => {
            const localUid = getLocalUserId();
            const items = [];
            const seenUsers = /* @__PURE__ */ new Set();
            for (const peerId of getPeerIds(false)) {
              const userId = getPeerUserId(peerId);
              if ((!localUid || userId !== localUid) && !seenUsers.has(userId)) {
                seenUsers.add(userId);
                items.push([{
                  userId,
                  peerId,
                  roles: [...getPeerRoles(peerId)]
                }]);
              }
            }
            return items;
          }),
          onUserLeave: subUserLeave,
          onPeerStream: mediaManager.onPeerStream,
          onError: subError
        };
        lockMethods(roomInstance, [
          "onPeerJoin",
          "onPeerLeave",
          "onUserJoin",
          "onUserLeave",
          "onPeerStream",
          "onError",
          ...rolesApi ? ["onRoleChange"] : []
        ]);
        return [roomInstance, {
          localEndpointP,
          effectiveRoomIdP,
          hasSetupFailed: () => didReportSetupError,
          getScaleProvider: () => scaleProvider,
          setOnScaleTargetsChanged: (cb) => {
            scaleProvider?.setOnTargetsChanged(cb);
          },
          canConnectPeer,
          emitError: (err) => {
            if (!isLeavingOrLeft()) emitError(err);
          }
        }];
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/strategy.mjs
  var announceIntervalMs, announceWarmupIntervalsMs, mergeDefaultConfig, getOrCreateAppMap, strategy_default;
  var init_strategy = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/strategy.mjs"() {
      init_crypto();
      init_identity();
      init_offer_manager();
      init_peer();
      init_primitives();
      init_relay_manager();
      init_room();
      init_signal_handler();
      init_utils();
      announceIntervalMs = 5333;
      announceWarmupIntervalsMs = [
        233,
        533,
        1333
      ];
      mergeDefaultConfig = (defaults2, overrides) => {
        const merged = { ...defaults2 };
        for (const [k, v] of entries(overrides)) if (v !== void 0) merged[k] = v;
        return merged;
      };
      getOrCreateAppMap = (map, appId) => {
        let appMap = map.get(appId);
        if (!appMap) {
          appMap = /* @__PURE__ */ new Map();
          map.set(appId, appMap);
        }
        return appMap;
      };
      strategy_default = ({ defaultConfig, init, subscribe, announce }) => {
        const clientId = createIdentityClientId();
        const roomRegistry = /* @__PURE__ */ new Map();
        return ((config, roomId, ...extra) => {
          if (!config) throw mkErr("config map required");
          if (extra.length > 0 && extra[0] !== void 0) throw mkErr("joinRoom takes 2 arguments; register error listeners via room.onError(fn)");
          const effectiveConfig = defaultConfig ? mergeDefaultConfig(defaultConfig, config) : config;
          const { appId } = effectiveConfig;
          if (!appId) throw requiredErr("appId");
          if (!roomId) throw requiredErr("roomId");
          if (effectiveConfig.maxReceiveBytes !== void 0 && !isPosSafeInt(effectiveConfig.maxReceiveBytes)) throw posSafeIntErr("maxReceiveBytes");
          if (effectiveConfig.maxUsers !== void 0 && !isPosSafeInt(effectiveConfig.maxUsers)) throw posSafeIntErr("maxUsers");
          validateIdentityConfig(effectiveConfig);
          const existingSlot = roomRegistry.get(appId)?.get(roomId);
          if (existingSlot?.phase === "occupied") throw mkErr(`already joined room "${roomId}" for appId "${appId}"`);
          if (existingSlot?.phase === "leaving") existingSlot.finalizeCleanup();
          let roomState = { phase: "active" };
          let relayHealthState = "unconfirmed";
          let effectiveRoomId = roomId;
          let resolvedSelfId;
          let onPeerConnect = noOp2;
          let reannounceAfterDisconnect = noOp2;
          let stopRelays = noOp2;
          const isRoomInactive = () => roomState.phase !== "active";
          const peerStates = /* @__PURE__ */ new Map();
          const announceIntervals = [];
          const topicFor = (rid) => topicPath(libName, appId, rid);
          const deleteRegistrySlotMatching = (predicate) => {
            const appMap = roomRegistry.get(appId);
            if (!appMap) return;
            const initialSlot = appMap.get(roomId);
            if (initialSlot && predicate(initialSlot)) appMap.delete(roomId);
            if (effectiveRoomId !== roomId) {
              const effectiveSlot = appMap.get(effectiveRoomId);
              if (effectiveSlot && predicate(effectiveSlot)) appMap.delete(effectiveRoomId);
            }
            if (appMap.size === 0) roomRegistry.delete(appId);
          };
          const cleanupRoom = () => {
            if (roomState.phase === "left") return;
            roomState = {
              phase: "left",
              relaysStopped: false
            };
            onPeerConnect = noOp2;
            deleteRegistrySlotMatching((slot) => slot.phase === "occupied" && slot.room === joinedRoom || slot.phase === "leaving" && slot.finalizeCleanup === cleanupRoom);
            for (const state of peerStates.values()) {
              if (state.connectedPeer && !state.connectedPeer.isDead) state.connectedPeer.destroy();
              if (state.answeringPeer && !state.answeringPeer.isDead) state.answeringPeer.destroy();
              resetOfferState(state);
              resetAnsweringState(state);
              state.connection = { phase: "disconnected" };
            }
            peerStates.clear();
            stopRelays();
          };
          const cancelAllAnnounceTimers = (slots) => {
            for (const slot of slots) if (slot.announce.phase === "active") slot.announce.timer = resetTimer(slot.announce.timer);
          };
          let relaySlots = [];
          const [joinedRoom, bridge] = createRoomWithBridge((f) => {
            onPeerConnect = f;
          }, (id, shouldReannounce = true) => {
            if (roomState.phase === "left") return;
            const state = peerStates.get(id);
            if (state?.connectedPeer) detachConnectedPeer(state, state.connectedPeer);
            prunePeerStates(peerStates);
            if (shouldReannounce) reannounceAfterDisconnect();
          }, cleanupRoom, {
            clientId,
            appId,
            roomId,
            ...effectiveConfig.password === void 0 ? {} : { password: effectiveConfig.password },
            ...effectiveConfig.maxUsers === void 0 ? {} : { maxUsers: effectiveConfig.maxUsers },
            ...effectiveConfig.use === void 0 ? {} : { use: effectiveConfig.use },
            ...effectiveConfig.identity === void 0 ? {} : { identity: effectiveConfig.identity },
            ...effectiveConfig.maxReceiveBytes === void 0 ? {} : { maxReceiveBytes: effectiveConfig.maxReceiveBytes },
            onBeforeLeave: () => {
              if (roomState.phase === "active") roomState = { phase: "leaving-flush" };
              cancelAllAnnounceTimers(relaySlots);
              const appSlots = getOrCreateAppMap(roomRegistry, appId);
              const leavingSlot = {
                phase: "leaving",
                finalizeCleanup: cleanupRoom
              };
              const curInitial = appSlots.get(roomId);
              if (!curInitial || curInitial.phase !== "occupied" || curInitial.room === joinedRoom) appSlots.set(roomId, leavingSlot);
              if (effectiveRoomId !== roomId) {
                const curEffective = appSlots.get(effectiveRoomId);
                if (!curEffective || curEffective.phase !== "occupied" || curEffective.room === joinedRoom) appSlots.set(effectiveRoomId, leavingSlot);
              }
            }
          });
          try {
            const selfIdP = bridge.localEndpointP.then((ep) => ep.peerId);
            selfIdP.catch(noOp2);
            const emitError = (error) => {
              if (roomState.phase !== "left") bridge.emitError(error);
            };
            const strategyContext = {
              config: effectiveConfig,
              appId,
              roomId,
              peerId: ""
            };
            const effectiveRoomIdP = bridge.effectiveRoomIdP?.then((rid) => {
              effectiveRoomId = rid;
              strategyContext.roomId = rid;
              if (rid !== roomId && roomState.phase === "active") {
                const appSlots = getOrCreateAppMap(roomRegistry, appId);
                const existingEffective = appSlots.get(rid);
                if (existingEffective?.phase === "leaving") existingEffective.finalizeCleanup();
                if (!appSlots.has(rid)) appSlots.set(rid, {
                  phase: "occupied",
                  room: joinedRoom
                });
              }
              return rid;
            });
            effectiveRoomIdP?.catch(noOp2);
            const whenRoomId = (fn) => {
              const p = effectiveRoomIdP ? effectiveRoomIdP.then(fn) : fn(roomId);
              p.catch(noOp2);
              return p;
            };
            const rootTopicP = whenRoomId((rid) => hashTopic(topicFor(rid)));
            const selfTopicP = all([effectiveRoomIdP ?? Promise.resolve(roomId), selfIdP]).then(([rid, peerId]) => {
              resolvedSelfId = peerId;
              strategyContext.peerId = peerId;
              return hashTopic(topicPath(topicFor(rid), peerId));
            });
            selfTopicP.catch(noOp2);
            const key = whenRoomId((rid) => genKey(effectiveConfig.password ?? "", appId, rid));
            const withKey = (f) => async (signal, peerId, offerId) => ({
              type: signal.type,
              sdp: await f(key, signal.sdp, buildSignalAad(signal.type, peerId, offerId))
            });
            const toPlain = withKey(decrypt);
            const toCipher = withKey(encrypt);
            let disconnectReannounceEnabled = false;
            let disconnectReannounceQueued = false;
            const { checkout: checkoutOffers, getOffers, claimLeased: claimLeasedOffer, reclaimLeased: reclaimLeasedOffer, destroy: destroyOffers } = createOfferManager(() => peer_default(true, effectiveConfig));
            const encryptOffer = async (peer, peerId, offerId) => {
              const plainOffer = await peer.getOffer();
              if (!plainOffer || plainOffer.type !== "offer") throw mkErr("failed to get offer for peer");
              return (await toCipher(plainOffer, peerId, offerId)).sdp;
            };
            const connectPeer = (peer, peerId) => {
              if (isRoomInactive()) {
                peer.destroy();
                return;
              }
              const state = getState(peerStates, peerId);
              if (state.connectedPeer && state.connectedPeer !== peer) {
                if (getConnectedPeerHealth(state.connectedPeer) !== "stale") {
                  peer.destroy();
                  return;
                }
                clearConnectedPeer(state);
              }
              markPeerConnected(state, peer);
              onPeerConnect(peer, peerId);
              resetOfferState(state);
              if (peer.isDead && state.connectedPeer === peer) {
                detachConnectedPeer(state, peer);
                prunePeerStates(peerStates);
              }
            };
            const isPassive = Boolean(effectiveConfig.passive);
            let syncOverlayNeighbors = noOp2;
            let requeueAnnounce = noOp2;
            reannounceAfterDisconnect = () => {
              syncOverlayNeighbors();
              if (isPassive || !disconnectReannounceEnabled || disconnectReannounceQueued) return;
              disconnectReannounceQueued = true;
              queueMicrotask(() => {
                disconnectReannounceQueued = false;
                if (roomState.phase === "active") requeueAnnounce();
              });
            };
            const disconnectPeer = (peer, peerId) => {
              if (roomState.phase === "left") return;
              const state = peerStates.get(peerId);
              if (state?.connectedPeer === peer) {
                clearConnectedPeer(state);
                prunePeerStates(peerStates);
                reannounceAfterDisconnect();
              }
            };
            const { handleMessage, dialPeer } = createSignalHandler({
              appId,
              getRoomId: () => effectiveRoomId,
              config: effectiveConfig,
              peerStates,
              getRootTopicPlaintext: () => topicFor(effectiveRoomId),
              rootTopicP,
              selfTopicP,
              toPlain,
              toCipher,
              isLeaving: isRoomInactive,
              onError: emitError,
              checkoutOffers,
              claimLeasedOffer,
              reclaimLeasedOffer,
              encryptOffer,
              initPeer: peer_default,
              connectPeer,
              disconnectPeer,
              announceIntervals,
              announceIntervalMs,
              getSelfIdNow: () => resolvedSelfId,
              selfIdP,
              onPeerDiscovered: (peerId) => {
                if (bridge.canConnectPeer(peerId) && bridge.getScaleProvider()?.notePeerDiscovered(peerId)) syncOverlayNeighbors();
              },
              shouldConnectPeer: (peerId, direction) => bridge.canConnectPeer(peerId) && (bridge.getScaleProvider()?.shouldConnectPeer(peerId, direction) ?? true)
            });
            syncOverlayNeighbors = () => {
              const scaleProvider = bridge.getScaleProvider();
              if (isRoomInactive() || isPassive || !scaleProvider) return;
              for (const targetId of scaleProvider.getTargetNeighbors()) dialPeer(targetId);
            };
            const initRes = init(effectiveConfig);
            relaySlots = (Array.isArray(initRes) ? initRes : [initRes]).map((rawItem) => {
              const relayP = Promise.resolve(rawItem);
              relayP.catch(noOp2);
              return {
                rawItem,
                relayP,
                leaseReleased: false,
                subscription: { phase: "booting" },
                announce: { phase: "waiting" },
                gen: 0,
                intervalMs: announceIntervalMs,
                attempts: 0,
                errors: 0,
                initial: "pending"
              };
            });
            const releaseSlotLease = (slot) => {
              if (!slot.leaseReleased) {
                slot.leaseReleased = true;
                releaseRelayLease(slot.rawItem);
              }
            };
            stopRelays = () => {
              if (roomState.phase === "left" && roomState.relaysStopped) return;
              roomState = {
                phase: "left",
                relaysStopped: true
              };
              cancelAllAnnounceTimers(relaySlots);
              for (const slot of relaySlots) {
                const prevSub = slot.subscription;
                slot.subscription = { phase: "closed" };
                slot.gen += 1;
                slot.announce = { phase: "closed" };
                if (prevSub.phase === "subscribed") prevSub.unsub();
                if (prevSub.phase !== "subscribing") releaseSlotLease(slot);
              }
              destroyOffers();
            };
            const totalRelays = relaySlots.length;
            const reportAllRelaysFailed = (cause) => {
              if (relayHealthState === "error-reported" || bridge.hasSetupFailed() || isRoomInactive()) return;
              relayHealthState = "error-reported";
              queueMicrotask(() => {
                if (!isRoomInactive() && !bridge.hasSetupFailed()) emitError({
                  code: "relay-failed",
                  message: toErrorMessage(cause, "all signaling relays failed"),
                  appId,
                  roomId: effectiveRoomId,
                  ...cause !== void 0 ? { cause } : {}
                });
              });
            };
            const maybeReportAllBootFailed = (err) => {
              if (relayHealthState === "unconfirmed" && totalRelays > 0 && relaySlots.every((s) => s.subscription.phase === "boot-failed")) reportAllRelaysFailed(err);
            };
            const markRelayBootFailed = (slot, err) => {
              switch (slot.subscription.phase) {
                case "booting":
                case "subscribing":
                  slot.subscription = { phase: "boot-failed" };
                  maybeReportAllBootFailed(err);
                  return;
                case "subscribed":
                case "closed":
                case "boot-failed":
                  return;
                default:
                  unreachable(slot.subscription);
              }
            };
            relaySlots.forEach((slot) => {
              const getInitialFailure = slot.relayP[socketInitialFailureSymbol];
              if (typeof getInitialFailure === "function") getInitialFailure().then((err) => {
                if (err) markRelayBootFailed(slot, err);
              });
            });
            const unsubFns = relaySlots.map(async (slot, i) => {
              let rootTopic;
              let selfTopic;
              try {
                [rootTopic, selfTopic] = await all([rootTopicP, selfTopicP]);
              } catch {
                slot.subscription = { phase: "closed" };
                releaseSlotLease(slot);
                return noOp2;
              }
              if (isRoomInactive()) {
                slot.subscription = { phase: "closed" };
                releaseSlotLease(slot);
                return noOp2;
              }
              let relay;
              try {
                relay = await slot.relayP;
              } catch (err) {
                markRelayBootFailed(slot, err);
                releaseSlotLease(slot);
                return noOp2;
              }
              if (isRoomInactive()) {
                slot.subscription = { phase: "closed" };
                releaseSlotLease(slot);
                return noOp2;
              }
              slot.subscription = { phase: "subscribing" };
              try {
                const unsub = await subscribe(relay, rootTopic, selfTopic, handleMessage(i), (n) => selfIdP.then((sid) => getOffers(n, (peer, offerId) => encryptOffer(peer, sid, offerId))), strategyContext);
                const isClosedAfterAwait = (s) => s.subscription.phase === "closed";
                if (isRoomInactive() || isClosedAfterAwait(slot)) {
                  unsub();
                  slot.subscription = { phase: "closed" };
                  releaseSlotLease(slot);
                  return noOp2;
                }
                slot.subscription = {
                  phase: "subscribed",
                  unsub
                };
                if (relayHealthState === "unconfirmed") relayHealthState = "healthy";
                return unsub;
              } catch (err) {
                slot.subscription = { phase: "boot-failed" };
                releaseSlotLease(slot);
                maybeReportAllBootFailed(err);
                return noOp2;
              }
            });
            if (!isPassive) all([rootTopicP, selfTopicP]).then(([rootTopic, selfTopic]) => {
              if (isRoomInactive()) return;
              const isSlotActive = (slot, gen) => !isRoomInactive() && slot.announce.phase === "active" && slot.gen === gen;
              const queueAnnounce = async (relay, slot, i, gen) => {
                if (!isSlotActive(slot, gen)) return;
                let announceResult = void 0;
                const isInitial = slot.initial === "pending";
                try {
                  announceResult = await announce(relay, rootTopic, selfTopic, strategyContext);
                  slot.errors = 0;
                  if (isInitial) slot.initial = "succeeded";
                } catch (error) {
                  if (isRoomInactive() || slot.announce.phase === "closed") return;
                  if (slot.errors === 0 && effectiveConfig.relayConfig?.warnOnRelayFailure !== false) warn(`announce failed - ${toErrorMessage(error, "")}`);
                  slot.errors += 1;
                  if (isInitial) {
                    slot.initial = "failed";
                    const anyInitialSucceeded = relaySlots.some((s) => s.initial === "succeeded");
                    const allSettledOrBootFailed = totalRelays > 0 && relaySlots.every((s) => s.subscription.phase === "boot-failed" || s.announce.phase !== "waiting" && s.initial !== "pending");
                    if (!anyInitialSucceeded && allSettledOrBootFailed) reportAllRelaysFailed(error);
                  }
                }
                if (!isSlotActive(slot, gen)) return;
                if (typeof announceResult === "number") {
                  announceIntervals[i] = announceResult;
                  slot.intervalMs = announceResult;
                } else if (typeof announceResult === "object" && announceResult !== null) {
                  if ("stopAnnouncing" in announceResult) {
                    slot.announce = { phase: "closed" };
                    return;
                  }
                  slot.intervalMs = announceResult.nextAnnounceMs;
                  disconnectReannounceEnabled ||= announceResult.reannounceOnDisconnect === true;
                }
                const attempt = slot.attempts++;
                const warmupDelay = announceWarmupIntervalsMs[attempt] ?? (attempt === 3 && typeof announceResult === "object" ? announceIntervalMs : void 0);
                const delayMs = typeof warmupDelay === "number" ? Math.min(slot.intervalMs, warmupDelay) : slot.intervalMs;
                const timer2 = setTimeout(() => {
                  if (slot.announce.phase === "active" && slot.announce.timer === timer2) slot.announce.timer = null;
                  queueAnnounce(relay, slot, i, gen);
                }, delayMs);
                unrefTimer(timer2);
                if (slot.announce.phase === "active") slot.announce.timer = timer2;
                else clearTimeout(timer2);
              };
              requeueAnnounce = () => {
                cancelAllAnnounceTimers(relaySlots);
                relaySlots.forEach((slot, i) => {
                  if (slot.subscription.phase !== "subscribed" || slot.announce.phase === "closed") return;
                  const nextGen = ++slot.gen;
                  slot.attempts = 0;
                  slot.announce = {
                    phase: "active",
                    timer: null
                  };
                  slot.relayP.then((relay) => {
                    if (relay && isSlotActive(slot, nextGen)) queueAnnounce(relay, slot, i, nextGen);
                  }, noOp2);
                });
              };
              unsubFns.forEach((didSub, i) => {
                const slot = relaySlots[i];
                if (!slot) return;
                didSub.then((cleanup) => {
                  if (isRoomInactive() || cleanup === noOp2 || slot.announce.phase !== "waiting") return;
                  const { gen } = slot;
                  slot.announce = {
                    phase: "active",
                    timer: null
                  };
                  slot.relayP.then((relay) => {
                    if (relay && isSlotActive(slot, gen)) queueAnnounce(relay, slot, i, gen);
                  }, noOp2);
                }, noOp2);
              });
            }, noOp2);
            bridge.setOnScaleTargetsChanged((targetIds) => {
              if (!isRoomInactive() && !isPassive) for (const targetId of targetIds) dialPeer(targetId);
            });
            getOrCreateAppMap(roomRegistry, appId).set(roomId, {
              phase: "occupied",
              room: joinedRoom
            });
            return joinedRoom;
          } catch (err) {
            roomState = {
              phase: "left",
              relaysStopped: false
            };
            stopRelays();
            joinedRoom.leave().catch(noOp2);
            throw err;
          }
        });
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/topic-strategy.mjs
  var defaultSteadyAnnounceIntervalMs, makeTopicContext, topic_strategy_default;
  var init_topic_strategy = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/topic-strategy.mjs"() {
      init_strategy();
      init_utils();
      defaultSteadyAnnounceIntervalMs = 6e4;
      makeTopicContext = (context, kind, rootTopic, selfTopic) => ({
        kind,
        appId: context.appId,
        roomId: context.roomId,
        rootTopic,
        selfTopic,
        peerId: context.peerId
      });
      topic_strategy_default = ({ defaultConfig, steadyAnnounceIntervalMs: steadyAnnounceIntervalMs2 = defaultSteadyAnnounceIntervalMs, reannounceOnDisconnect = true, init, subscribeTopic, publishTopic }) => strategy_default({
        ...defaultConfig === void 0 ? {} : { defaultConfig },
        init,
        subscribe: async (relay, rootTopic, selfTopic, onMessage, _getOffers, context) => {
          let closed = false;
          const signalPeer = (peerTopic, signal) => {
            if (closed) return;
            try {
              Promise.resolve(publishTopic(relay, peerTopic, signal, makeTopicContext(context, "signal", rootTopic, selfTopic))).catch(noOp2);
            } catch {
            }
          };
          const forwardMessage = (topic, msg) => {
            if (!closed) return onMessage(topic, msg, signalPeer);
          };
          const selfCleanup = await subscribeTopic(relay, selfTopic, forwardMessage, makeTopicContext(context, "self", rootTopic, selfTopic));
          let rootCleanup;
          try {
            rootCleanup = await subscribeTopic(relay, rootTopic, forwardMessage, makeTopicContext(context, "root", rootTopic, selfTopic));
          } catch (err) {
            closed = true;
            selfCleanup();
            throw err;
          }
          return () => {
            if (closed) return;
            closed = true;
            selfCleanup();
            rootCleanup();
          };
        },
        announce: async (relay, rootTopic, selfTopic, context) => {
          const result = await publishTopic(relay, rootTopic, { peerId: context.peerId }, makeTopicContext(context, "announce", rootTopic, selfTopic));
          if (typeof result === "number") return result;
          if (typeof result === "object" && result !== null) {
            if ("stopAnnouncing" in result) return result;
            return {
              nextAnnounceMs: result.nextAnnounceMs ?? steadyAnnounceIntervalMs2,
              reannounceOnDisconnect: result.reannounceOnDisconnect ?? reannounceOnDisconnect
            };
          }
          return {
            nextAnnounceMs: steadyAnnounceIntervalMs2,
            reannounceOnDisconnect
          };
        }
      });
    }
  });

  // work/build/node_modules/@trystero-p2p/core/dist/index.mjs
  var init_dist = __esm({
    "work/build/node_modules/@trystero-p2p/core/dist/index.mjs"() {
      init_authority();
      init_identity();
      init_primitives();
      init_relay_manager();
      init_scale();
      init_topic_strategy();
      init_utils();
    }
  });

  // work/build/node_modules/@noble/secp256k1/index.js
  var freeze, P, N, Gx, Gy, secp256k1_CURVE, L, isBytes, abytes, abool, cloneBytes, snapshotBytes, padh, hexes, bytesToHex, hexToBytes, subtle, concatBytes, randomBytes, big, arange, M, modN, invert, _hash, callHash, callHashAsync, apoint, E_BADPOINT, koblitz, FpIsValid, FpIsValidNot0, FnIsValidNot0, isEven, getPrefix, lift_x, Point, G, I, doubleScalarMulUns, bytesToNumBE, sliceBytesNumBE, numTo32b, secretKeyToScalar, _sha, hashes, randomSecretKey, createKeygen, getTag, taggedHash, taggedHashAsync, extpubSchnorr, bytesModN, challenge, challengeAsync, pubSchnorr, keygenSchnorr, prepSigSchnorr, extractK, createSigSchnorr, E_INVSIG, signSchnorr, signSchnorrAsync, callSyncAsyncFn, _verifSchnorr, verifySchnorr, verifySchnorrAsync, schnorr, precompute, Gpows, ctneg, wNAF;
  var init_secp256k1 = __esm({
    "work/build/node_modules/@noble/secp256k1/index.js"() {
      freeze = Object.freeze;
      P = 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn;
      N = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n;
      Gx = 0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n;
      Gy = 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n;
      secp256k1_CURVE = freeze({
        p: P,
        n: N,
        h: 1n,
        a: 0n,
        b: 7n,
        Gx,
        Gy
      });
      L = 32;
      isBytes = (a) => {
        return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && a.BYTES_PER_ELEMENT === 1;
      };
      abytes = (value, length, title = "") => {
        if (isBytes(value) && (length === void 0 || value.length === length))
          return value;
        const bytes = isBytes(value);
        const ofLen = length !== void 0 ? ` of length ${length}` : "";
        const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
        const message = (title ? `"${title}" ` : "") + "expected Uint8Array" + ofLen + ", got " + got;
        if (!bytes)
          throw new TypeError(message);
        throw new RangeError(message);
      };
      abool = (value, title) => {
        if (typeof value !== "boolean")
          throw new TypeError(`"${title}" expected boolean, got type=${typeof value}`);
        return value;
      };
      cloneBytes = (value) => Uint8Array.from(value);
      snapshotBytes = (value, title, length) => cloneBytes(abytes(value, length, title));
      padh = (n, pad) => n.toString(16).padStart(pad, "0");
      hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => padh(i, 2));
      bytesToHex = (bytes) => {
        const batch = [];
        let hex = "";
        for (const byte of abytes(bytes)) {
          batch.push(hexes[byte]);
          if (batch.length === 4096) {
            hex += batch.join("");
            batch.length = 0;
          }
        }
        return hex + batch.join("");
      };
      hexToBytes = (hex) => {
        const e = "hex invalid";
        if (typeof hex !== "string")
          throw new TypeError(e);
        if (hex.length % 2 || !/^[\da-f]*$/i.test(hex))
          throw new RangeError(e);
        const array = new Uint8Array(hex.length / 2);
        for (let ai = 0, hi = 0; ai < array.length; ai++, hi += 2) {
          const n1 = hex.charCodeAt(hi);
          const n2 = hex.charCodeAt(hi + 1);
          array[ai] = ((n1 & 15) + (n1 >> 6) * 9) * 16 + (n2 & 15) + (n2 >> 6) * 9;
        }
        return array;
      };
      subtle = () => {
        const s = globalThis?.crypto?.subtle;
        if (s)
          return s;
        throw new Error("crypto.subtle must be defined, consider polyfill");
      };
      concatBytes = (...arrays) => {
        let sum = 0;
        for (const a of arrays)
          sum += abytes(a).length;
        const res = new Uint8Array(sum);
        let pad = 0;
        for (const a of arrays) {
          res.set(a, pad);
          pad += a.length;
        }
        return res;
      };
      randomBytes = (len = L) => {
        if (typeof len !== "number")
          throw new TypeError('"len" expected number, got ' + typeof len);
        if (!Number.isSafeInteger(len) || len < 0)
          throw new RangeError('"len" expected non-negative safe integer, got ' + len);
        const c = globalThis?.crypto;
        if (typeof c?.getRandomValues !== "function")
          throw new Error("crypto.getRandomValues must be defined, consider polyfill");
        return c.getRandomValues(new Uint8Array(len));
      };
      big = BigInt;
      arange = (n, min2, max, msg = "bad number: out of range") => {
        if (typeof n !== "bigint")
          throw new TypeError("bad number: expected bigint, got " + typeof n);
        if (min2 <= n && n < max)
          return n;
        throw new RangeError(msg);
      };
      M = (a, b = P) => (a %= b) >= 0n ? a : b + a;
      modN = (a) => M(a, N);
      invert = (number, modulo) => {
        if (number === 0n)
          throw new Error("invert: expected non-zero number");
        if (modulo <= 1n)
          throw new Error("invert: expected modulus > 1, got " + modulo);
        let a = M(number, modulo);
        let b = modulo;
        let x = 0n, u = 1n;
        while (a !== 0n) {
          const q = b / a;
          const r = b - a * q;
          const m = x - u * q;
          b = a, a = r, x = u, u = m;
        }
        const gcd = b;
        if (gcd !== 1n)
          throw new Error("invert: does not exist");
        return M(x, modulo);
      };
      _hash = (name) => {
        const fn = hashes[name];
        if (typeof fn !== "function")
          throw new Error("hashes." + name + " not set");
        return fn;
      };
      callHash = (name, a, b) => abytes(_hash(name)(a, b), L, "digest");
      callHashAsync = async (name, a, b) => abytes(await _hash(name)(a, b), L, "digest");
      apoint = (p) => {
        if (p instanceof Point)
          return p;
        throw new TypeError("Point expected");
      };
      E_BADPOINT = "bad point: not on curve";
      koblitz = (x) => M(M(x * x) * x + 7n);
      FpIsValid = (n) => arange(n, 0n, P);
      FpIsValidNot0 = (n) => arange(n, 1n, P);
      FnIsValidNot0 = (n) => arange(n, 1n, N);
      isEven = (y) => !(y & 1n);
      getPrefix = (y) => Uint8Array.of(isEven(y) ? 2 : 3);
      lift_x = (x) => {
        const c = koblitz(FpIsValidNot0(x));
        let r = 1n;
        for (let num = c, e = (P + 1n) / 4n; e > 0n; e >>= 1n) {
          if (e & 1n)
            r = r * num % P;
          num = num * num % P;
        }
        if (M(r * r) !== c)
          throw new Error("sqrt invalid");
        return new Point(x, isEven(r) ? r : M(-r), 1n);
      };
      Point = class _Point {
        static BASE;
        static ZERO;
        X;
        Y;
        Z;
        constructor(X, Y, Z) {
          this.X = FpIsValid(X);
          this.Y = FpIsValidNot0(Y);
          this.Z = FpIsValid(Z);
          freeze(this);
        }
        /** Returns the shared curve metadata object by reference.
         * It is readonly only at type level, and mutating it won't retarget arithmetic,
         * which already uses module-load snapshots. */
        static CURVE() {
          return secp256k1_CURVE;
        }
        /** Create 3d xyz point from 2d xy. (0, 0) => (0, 1, 0), not (0, 0, 1) */
        static fromAffine(ap) {
          const { x, y } = ap;
          return x === 0n && y === 0n ? I : new _Point(x, y, 1n);
        }
        /** Convert Uint8Array or hex string to Point. */
        static fromBytes(bytes) {
          abytes(bytes);
          const length = bytes.length;
          const head = bytes[0];
          const x = sliceBytesNumBE(bytes, 1, 33);
          try {
            if (length === 33 && (head === 2 || head === 3)) {
              const p = lift_x(x);
              return head === 3 ? p.negate() : p;
            }
            if (length === 65 && head === 4)
              return new _Point(x, sliceBytesNumBE(bytes, 33, 65), 1n).assertValidity();
          } catch (error) {
            throw new Error(E_BADPOINT);
          }
          throw new Error(E_BADPOINT);
        }
        static fromHex(hex) {
          return _Point.fromBytes(hexToBytes(hex));
        }
        get x() {
          return this.toAffine().x;
        }
        get y() {
          return this.toAffine().y;
        }
        /** Equality check: compare points P&Q. */
        equals(other) {
          const { X: X1, Y: Y1, Z: Z1 } = this;
          const { X: X2, Y: Y2, Z: Z2 } = apoint(other);
          return M(X1 * Z2) === M(X2 * Z1) && M(Y1 * Z2) === M(Y2 * Z1);
        }
        is0() {
          return this.Z === 0n;
        }
        /** Flip point over y coordinate. */
        negate() {
          return new _Point(this.X, M(-this.Y), this.Z);
        }
        /** Point doubling: P+P, complete formula. */
        double() {
          return this.add(this);
        }
        /**
         * Point addition: P+Q, complete, exception-free formula
         * (Renes-Costello-Batina, algo 1 of [2015/1060](https://eprint.iacr.org/2015/1060)).
         * Cost: `12M + 0S + 3*a + 3*b3 + 23add`.
         */
        // prettier-ignore
        add(other) {
          const { X: X1, Y: Y1, Z: Z1 } = this;
          const { X: X2, Y: Y2, Z: Z2 } = apoint(other);
          const a = 0n;
          const b = 7n;
          let X3 = 0n, Y3 = 0n, Z3 = 0n;
          const b3 = M(b * 3n);
          let t0 = M(X1 * X2), t1 = M(Y1 * Y2), t2 = M(Z1 * Z2), t3 = M(X1 + Y1);
          let t4 = M(X2 + Y2);
          t3 = M(t3 * t4);
          t4 = M(t0 + t1);
          t3 = M(t3 - t4);
          t4 = M(X1 + Z1);
          let t5 = M(X2 + Z2);
          t4 = M(t4 * t5);
          t5 = M(t0 + t2);
          t4 = M(t4 - t5);
          t5 = M(Y1 + Z1);
          X3 = M(Y2 + Z2);
          t5 = M(t5 * X3);
          X3 = M(t1 + t2);
          t5 = M(t5 - X3);
          Z3 = M(a * t4);
          X3 = M(b3 * t2);
          Z3 = M(X3 + Z3);
          X3 = M(t1 - Z3);
          Z3 = M(t1 + Z3);
          Y3 = M(X3 * Z3);
          t1 = M(t0 + t0);
          t1 = M(t1 + t0);
          t2 = M(a * t2);
          t4 = M(b3 * t4);
          t1 = M(t1 + t2);
          t2 = M(t0 - t2);
          t2 = M(a * t2);
          t4 = M(t4 + t2);
          t0 = M(t1 * t4);
          Y3 = M(Y3 + t0);
          t0 = M(t5 * t4);
          X3 = M(t3 * X3);
          X3 = M(X3 - t0);
          t0 = M(t3 * t1);
          Z3 = M(t5 * Z3);
          Z3 = M(Z3 + t0);
          return new _Point(X3, Y3, Z3);
        }
        subtract(other) {
          return this.add(apoint(other).negate());
        }
        /**
         * Point-by-scalar multiplication. Scalar must be in range 1 <= n < CURVE.n.
         * Uses {@link wNAF} for base point.
         * Uses fake point to mitigate leakage shape in JS, not as a hard constant-time guarantee.
         * @param n scalar by which point is multiplied
         * @param safe safe mode guards against timing attacks; unsafe mode is faster
         */
        multiply(n, safe = true) {
          abool(safe, "safe");
          if (!safe && n === 0n)
            return I;
          FnIsValidNot0(n);
          if (n === 1n)
            return this;
          if (this.equals(G))
            return wNAF(n).p;
          let p = I;
          let f = I;
          let d = this;
          for (let i = 0; safe ? i < 256 : n > 0n; i++) {
            if (n & 1n)
              p = p.add(d);
            else if (safe)
              f = f.add(d);
            d = d.double();
            n >>= 1n;
          }
          return p;
        }
        multiplyUnsafe(scalar) {
          return this.multiply(scalar, false);
        }
        /** Convert point to 2d xy affine point. (X, Y, Z) ∋ (x=X/Z, y=Y/Z) */
        toAffine() {
          const { X: x, Y: y, Z: z } = this;
          if (z === 0n)
            return { x: 0n, y: 0n };
          if (z === 1n)
            return { x, y };
          const iz = invert(z, P);
          if (M(z * iz) !== 1n)
            throw new Error("inverse invalid");
          return { x: M(x * iz), y: M(y * iz) };
        }
        /** Checks if the point is valid and on-curve. */
        assertValidity() {
          if (this.is0())
            throw new RangeError("bad point: ZERO");
          const { x, y } = this.toAffine();
          FpIsValidNot0(x);
          FpIsValidNot0(y);
          if (M(y * y) !== koblitz(x))
            throw new RangeError(E_BADPOINT);
          return this;
        }
        /** Converts point to 33/65-byte Uint8Array. */
        toBytes(isCompressed = true) {
          abool(isCompressed, "isCompressed");
          const { x, y } = this.assertValidity().toAffine();
          const x32b = numTo32b(x);
          if (isCompressed)
            return concatBytes(getPrefix(y), x32b);
          return concatBytes(Uint8Array.of(4), x32b, numTo32b(y));
        }
        toHex(isCompressed) {
          return bytesToHex(this.toBytes(isCompressed));
        }
      };
      G = new Point(Gx, Gy, 1n);
      I = new Point(0n, 1n, 0n);
      Point.BASE = G;
      Point.ZERO = I;
      doubleScalarMulUns = (R, u1, u2) => {
        return G.multiply(u1, false).add(R.multiply(u2, false)).assertValidity();
      };
      bytesToNumBE = (b) => big("0x" + (bytesToHex(b) || "0"));
      sliceBytesNumBE = (b, from, to) => bytesToNumBE(b.subarray(from, to));
      numTo32b = (num) => hexToBytes(padh(arange(num, 0n, 2n ** 256n), L * 2));
      secretKeyToScalar = (secretKey) => {
        const num = bytesToNumBE(abytes(secretKey, L, "secret key"));
        return arange(num, 1n, N, "invalid secret key: outside of range");
      };
      _sha = "SHA-256";
      hashes = {
        hmacSha256Async: async (key, message) => {
          abytes(key, void 0, "key");
          const s = subtle();
          const m = snapshotBytes(message, "message");
          try {
            const algo2 = { name: "HMAC", hash: _sha, length: key.length * 8 };
            const k = await s.importKey("raw", key, algo2, false, ["sign"]);
            return new Uint8Array(await s.sign("HMAC", k, m));
          } finally {
            m.fill(0);
          }
        },
        hmacSha256: void 0,
        sha256Async: async (msg) => new Uint8Array(await subtle().digest(_sha, abytes(msg, void 0, "message"))),
        sha256: void 0
      };
      randomSecretKey = (seed) => {
        seed = seed === void 0 ? randomBytes(48) : seed;
        abytes(seed);
        if (seed.length < 48 || seed.length > 1024)
          throw new RangeError("expected 48-1024b");
        const num = M(bytesToNumBE(seed), N - 1n);
        return numTo32b(num + 1n);
      };
      createKeygen = (getPublicKey) => (seed) => {
        const secretKey = randomSecretKey(seed);
        return { secretKey, publicKey: getPublicKey(secretKey) };
      };
      getTag = (tag) => Uint8Array.from("BIP0340/" + tag, (c) => c.charCodeAt(0));
      taggedHash = (tag, ...messages) => {
        const tagH = callHash("sha256", getTag(tag));
        return callHash("sha256", concatBytes(tagH, tagH, ...messages));
      };
      taggedHashAsync = (tag, ...messages) => callHashAsync("sha256Async", getTag(tag)).then((tagH) => callHashAsync("sha256Async", concatBytes(tagH, tagH, ...messages)));
      extpubSchnorr = (priv) => {
        const d_ = secretKeyToScalar(priv);
        const p = G.multiply(d_);
        const { x, y } = p.assertValidity().toAffine();
        const d = isEven(y) ? d_ : modN(-d_);
        const px = numTo32b(x);
        return { d, px };
      };
      bytesModN = (bytes) => modN(bytesToNumBE(bytes));
      challenge = (...args) => bytesModN(taggedHash("challenge", ...args));
      challengeAsync = async (...args) => bytesModN(await taggedHashAsync("challenge", ...args));
      pubSchnorr = (secretKey) => {
        return extpubSchnorr(secretKey).px;
      };
      keygenSchnorr = /* @__PURE__ */ createKeygen(pubSchnorr);
      prepSigSchnorr = (message, secretKey, auxRand) => {
        const m = snapshotBytes(message, "message");
        const { px, d } = extpubSchnorr(secretKey);
        return { m, px, d, a: snapshotBytes(auxRand, "auxRand", L) };
      };
      extractK = (rand2) => {
        const k_ = bytesModN(rand2);
        if (k_ === 0n)
          throw new Error("sign failed: k is zero");
        const { px, d } = extpubSchnorr(numTo32b(k_));
        return { rx: px, k: d };
      };
      createSigSchnorr = (k, px, e, d) => {
        return concatBytes(px, numTo32b(modN(k + e * d)));
      };
      E_INVSIG = "invalid signature produced";
      signSchnorr = (message, secretKey, auxRand = randomBytes(L)) => {
        const { m, px, d, a } = prepSigSchnorr(message, secretKey, auxRand);
        const t = numTo32b(d ^ bytesToNumBE(taggedHash("aux", a)));
        const { rx, k } = extractK(taggedHash("nonce", t, px, m));
        const sig = createSigSchnorr(k, rx, challenge(rx, px, m), d);
        if (!verifySchnorr(sig, m, px))
          throw new Error(E_INVSIG);
        return sig;
      };
      signSchnorrAsync = async (message, secretKey, auxRand = randomBytes(L)) => {
        const { m, px, d, a } = prepSigSchnorr(message, secretKey, auxRand);
        const t = numTo32b(d ^ bytesToNumBE(await taggedHashAsync("aux", a)));
        const { rx, k } = extractK(await taggedHashAsync("nonce", t, px, m));
        const sig = createSigSchnorr(k, rx, await challengeAsync(rx, px, m), d);
        if (!await verifySchnorrAsync(sig, m, px))
          throw new Error(E_INVSIG);
        return sig;
      };
      callSyncAsyncFn = (res, later) => {
        return res instanceof Promise ? res.then(later) : later(res);
      };
      _verifSchnorr = (signature, message, publicKey, challengeFn) => {
        const sig = abytes(signature, 64, "signature");
        const msg = abytes(message, void 0, "message");
        const pub = abytes(publicKey, L, "publicKey");
        let P_;
        let r;
        let s;
        let chalInput;
        try {
          const x = bytesToNumBE(pub);
          P_ = lift_x(x);
          r = FpIsValidNot0(sliceBytesNumBE(sig, 0, L));
          s = FnIsValidNot0(sliceBytesNumBE(sig, L, 64));
          chalInput = concatBytes(numTo32b(r), pub, msg);
        } catch (error) {
          return false;
        }
        return callSyncAsyncFn(challengeFn(chalInput), (e) => {
          try {
            const { x, y } = doubleScalarMulUns(P_, s, modN(-e)).toAffine();
            if (!isEven(y) || x !== r)
              return false;
            return true;
          } catch (error) {
            return false;
          }
        });
      };
      verifySchnorr = (s, m, p) => _verifSchnorr(s, m, p, challenge);
      verifySchnorrAsync = async (s, m, p) => _verifSchnorr(s, m, p, challengeAsync);
      schnorr = /* @__PURE__ */ freeze({
        keygen: keygenSchnorr,
        getPublicKey: pubSchnorr,
        sign: signSchnorr,
        verify: verifySchnorr,
        signAsync: signSchnorrAsync,
        verifyAsync: verifySchnorrAsync
      });
      precompute = () => {
        const points = [];
        let p = G;
        let b = p;
        for (let w = 0; w < 33; w++) {
          b = p;
          points.push(b);
          for (let i = 1; i < 128; i++) {
            b = b.add(p);
            points.push(b);
          }
          p = b.double();
        }
        return points;
      };
      Gpows = void 0;
      ctneg = (cnd, p) => {
        const n = p.negate();
        return cnd ? n : p;
      };
      wNAF = (n) => {
        const comp = Gpows || (Gpows = precompute());
        let p = I;
        let f = G;
        for (let w = 0; w < 33; w++) {
          let wbits = Number(n & 255n);
          n >>= 8n;
          if (wbits > 128) {
            wbits -= 256;
            n += 1n;
          }
          const off = w * 128;
          const offP = off + Math.abs(wbits) - 1;
          const isOddW = w % 2 !== 0;
          const isNeg = wbits < 0;
          if (wbits === 0) {
            f = f.add(ctneg(isOddW, comp[off]));
          } else {
            p = p.add(ctneg(isNeg, comp[offP]));
          }
        }
        if (n !== 0n)
          throw new Error("invalid wnaf");
        return { p, f };
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/nostr/dist/protocol.mjs
  var eventMsgType, subscribeClockSkewSeconds, nativeToHex, toHex, now, subscribeSince, createSigner, topicToKind, createEvent;
  var init_protocol = __esm({
    "work/build/node_modules/@trystero-p2p/nostr/dist/protocol.mjs"() {
      init_dist();
      init_secp256k1();
      eventMsgType = "EVENT";
      subscribeClockSkewSeconds = 60;
      nativeToHex = Uint8Array.prototype.toHex;
      toHex = typeof nativeToHex === "function" ? (bytes) => nativeToHex.call(bytes) : (bytes) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
      now = () => Math.floor(Date.now() / 1e3);
      subscribeSince = () => Math.max(0, now() - subscribeClockSkewSeconds);
      createSigner = () => {
        const { secretKey, publicKey } = schnorr.keygen();
        return {
          secretKey,
          pubkey: toHex(publicKey)
        };
      };
      topicToKind = (topic) => {
        let h = 2166136261;
        for (let i = 0; i < topic.length; i++) h = Math.imul(h ^ topic.charCodeAt(i), 16777619);
        return (h >>> 0) % 1e4 + 2e4;
      };
      createEvent = async (topic, content, signer) => {
        const payload = {
          kind: topicToKind(topic),
          tags: [["x", topic]],
          created_at: now(),
          content,
          pubkey: signer.pubkey
        };
        const id = new Uint8Array(await crypto.subtle.digest("SHA-256", encodeBytes(toJson([
          0,
          payload.pubkey,
          payload.created_at,
          payload.kind,
          payload.tags,
          payload.content
        ]))));
        return toJson([eventMsgType, {
          ...payload,
          id: toHex(id),
          sig: toHex(await schnorr.signAsync(id, signer.secretKey))
        }]);
      };
    }
  });

  // work/build/node_modules/@trystero-p2p/nostr/dist/index.mjs
  var unreachable2, cancelTimer, relayManager, defaultRedundancy, maxTopicsPerSubscription, steadyAnnounceIntervalMs, maxRelayBackoffMs, subscriptionRetryMs, roomSigners, relayHealth, announcementMessages, batchers, getRoomKey, getRoomSigner, getRelayHealth, backoffRelay, acknowledgeRelaySuccess, getRelayCooldownMs, nextAnnounce, stopAnnouncing, retireRelay, resolveBatchFlush, cleanupClientBatcher, batchAdd, batchRemove, scheduleBatchFlush, waitForBatchFlush, flushBatch, resubscribeOnReconnect, replayAnnouncements, getPublishBlockedResult, publishMessage, retrySubscription, joinRoom, getRelaySockets, defaultRelayUrls;
  var init_dist2 = __esm({
    "work/build/node_modules/@trystero-p2p/nostr/dist/index.mjs"() {
      init_protocol();
      init_dist();
      unreachable2 = (x) => {
        throw mkErr(`unreachable: ${String(x)}`);
      };
      cancelTimer = (timer2) => {
        if (timer2 !== null) clearTimeout(timer2);
        return null;
      };
      relayManager = /* @__PURE__ */ createRelayManager((client) => client.socket, (client) => {
        cleanupClientBatcher(client);
        client.close?.();
      });
      defaultRedundancy = 5;
      maxTopicsPerSubscription = 250;
      steadyAnnounceIntervalMs = 6e4;
      maxRelayBackoffMs = 9e5;
      subscriptionRetryMs = 5333;
      roomSigners = /* @__PURE__ */ new Map();
      relayHealth = /* @__PURE__ */ new WeakMap();
      announcementMessages = /* @__PURE__ */ createRelayScopedStore();
      batchers = /* @__PURE__ */ new WeakMap();
      getRoomKey = (rootTopic, selfTopic) => `${rootTopic}\0${selfTopic}`;
      getRoomSigner = (key) => {
        const entry = roomSigners.get(key);
        if (!entry) return createSigner();
        return entry.signer ??= createSigner();
      };
      getRelayHealth = (client) => {
        const state = relayHealth.get(client);
        if (!state) return { phase: "healthy" };
        if (state.phase === "cooldown" && Date.now() >= state.untilMs) {
          const next = {
            phase: "probation",
            lastDelayMs: state.delayMs
          };
          relayHealth.set(client, next);
          return next;
        }
        return state;
      };
      backoffRelay = (client) => {
        const current = getRelayHealth(client);
        switch (current.phase) {
          case "retired":
            return maxRelayBackoffMs;
          case "healthy": {
            const delayMs = steadyAnnounceIntervalMs;
            relayHealth.set(client, {
              phase: "cooldown",
              delayMs,
              untilMs: Date.now() + delayMs
            });
            return delayMs;
          }
          case "cooldown":
          case "probation": {
            const prevDelay = current.phase === "cooldown" ? current.delayMs : current.lastDelayMs;
            const delayMs = Math.min(Math.max(steadyAnnounceIntervalMs, prevDelay * 2), maxRelayBackoffMs);
            relayHealth.set(client, {
              phase: "cooldown",
              delayMs,
              untilMs: Date.now() + delayMs
            });
            return delayMs;
          }
          default:
            return unreachable2(current);
        }
      };
      acknowledgeRelaySuccess = (client) => {
        if (getRelayHealth(client).phase === "probation") relayHealth.set(client, { phase: "healthy" });
      };
      getRelayCooldownMs = (client) => {
        const current = getRelayHealth(client);
        return current.phase === "cooldown" ? Math.max(0, current.untilMs - Date.now()) : 0;
      };
      nextAnnounce = (nextAnnounceMs) => ({ nextAnnounceMs });
      stopAnnouncing = { stopAnnouncing: true };
      retireRelay = (client) => {
        if (getRelayHealth(client).phase === "retired") return false;
        relayHealth.set(client, { phase: "retired" });
        relayManager.evict(client);
        cleanupClientBatcher(client);
        client.close?.();
        return true;
      };
      resolveBatchFlush = (batcher) => {
        batcher.flushWaiters.forEach((resolve) => resolve());
        batcher.flushWaiters.clear();
      };
      cleanupClientBatcher = (client) => {
        const batcher = batchers.get(client);
        if (!batcher) return;
        batcher.flushTimer = cancelTimer(batcher.flushTimer);
        batcher.retryTimer = cancelTimer(batcher.retryTimer);
        batcher.sync = { phase: "unsynced" };
        resolveBatchFlush(batcher);
        batchers.delete(client);
      };
      batchAdd = (client, topic, handler) => {
        let batcher = batchers.get(client);
        if (!batcher) {
          batcher = {
            subIds: [],
            topics: /* @__PURE__ */ new Map(),
            flushTimer: null,
            flushWaiters: /* @__PURE__ */ new Set(),
            sync: { phase: "unsynced" },
            retryTimer: null,
            retryMs: subscriptionRetryMs
          };
          batchers.set(client, batcher);
        }
        let handlers = batcher.topics.get(topic);
        const isNewTopic = !handlers;
        if (!handlers) {
          handlers = /* @__PURE__ */ new Set();
          batcher.topics.set(topic, handlers);
        }
        handlers.add(handler);
        if (isNewTopic || batcher.sync.phase === "unsynced") scheduleBatchFlush(client, batcher);
      };
      batchRemove = (client, topic, handler) => {
        const batcher = batchers.get(client);
        if (!batcher) return false;
        const handlers = batcher.topics.get(topic);
        if (!handlers || !handlers.delete(handler)) return false;
        if (handlers.size > 0) return true;
        batcher.topics.delete(topic);
        delete announcementMessages.forRelay(client)[topic];
        if (batcher.topics.size === 0) {
          batcher.subIds.forEach((subId) => client.send(toJson(["CLOSE", subId])));
          cleanupClientBatcher(client);
          return true;
        }
        scheduleBatchFlush(client, batcher);
        return true;
      };
      scheduleBatchFlush = (client, batcher) => {
        if (batcher.flushTimer !== null) return;
        batcher.flushTimer = setTimeout(() => {
          batcher.flushTimer = null;
          try {
            flushBatch(client);
          } finally {
            resolveBatchFlush(batcher);
          }
        }, 0);
      };
      waitForBatchFlush = (client) => {
        const batcher = batchers.get(client);
        if (!batcher || batcher.flushTimer === null) return Promise.resolve();
        return new Promise((resolve) => {
          batcher.flushWaiters.add(resolve);
        });
      };
      flushBatch = (client) => {
        const batcher = batchers.get(client);
        if (!batcher || batcher.topics.size === 0) return;
        batcher.flushTimer = cancelTimer(batcher.flushTimer);
        batcher.retryTimer = cancelTimer(batcher.retryTimer);
        const topics = [...batcher.topics.keys()];
        const chunks = [];
        const since = subscribeSince();
        for (let i = 0; i < topics.length; i += maxTopicsPerSubscription) chunks.push(topics.slice(i, i + maxTopicsPerSubscription));
        while (batcher.subIds.length > chunks.length) {
          const subId = batcher.subIds.pop();
          if (subId) client.send(toJson(["CLOSE", subId]));
        }
        const pendingSubIds = /* @__PURE__ */ new Set();
        const requestedAt = Date.now();
        chunks.forEach((chunk, i) => {
          const subId = batcher.subIds[i] ??= genId(64);
          pendingSubIds.add(subId);
          client.send(toJson([
            "REQ",
            subId,
            {
              kinds: [...new Set(chunk.map(topicToKind))],
              since,
              ["#x"]: chunk
            }
          ]));
        });
        batcher.sync = {
          phase: "awaiting-eose",
          pendingSubIds,
          requestedAt
        };
        resolveBatchFlush(batcher);
      };
      resubscribeOnReconnect = (client) => {
        const batcher = batchers.get(client);
        if (batcher && batcher.topics.size > 0 && !client.isClosed) {
          if (getRelayCooldownMs(client) > 0) {
            retrySubscription(client, true);
            return;
          }
          flushBatch(client);
          replayAnnouncements(client);
        }
      };
      replayAnnouncements = (client) => {
        Object.entries(announcementMessages.forRelay(client)).forEach(([topic, { payload, getSigner }]) => {
          publishMessage(client, topic, payload, true, getSigner);
        });
      };
      getPublishBlockedResult = (client, isAnnouncement) => {
        const health = getRelayHealth(client);
        if (health.phase === "retired" || client.isClosed) return isAnnouncement ? stopAnnouncing : void 0;
        const remaining = health.phase === "cooldown" ? Math.max(0, health.untilMs - Date.now()) : 0;
        if (remaining > 0 || client.socket?.readyState !== 1) return isAnnouncement ? nextAnnounce(Math.max(steadyAnnounceIntervalMs, remaining)) : void 0;
        return null;
      };
      publishMessage = async (client, topic, payload, isAnnouncement, getSigner) => {
        const preBlocked = getPublishBlockedResult(client, isAnnouncement);
        if (preBlocked !== null) return preBlocked;
        const event = await createEvent(topic, isAnnouncement ? toJson({
          ...fromJson(payload),
          nonce: genId(8)
        }) : payload, getSigner());
        const postBlocked = getPublishBlockedResult(client, isAnnouncement);
        if (postBlocked !== null) return postBlocked;
        if (isAnnouncement && !batchers.get(client)?.topics.has(topic)) return nextAnnounce(steadyAnnounceIntervalMs);
        client.send(event);
        return isAnnouncement ? nextAnnounce(steadyAnnounceIntervalMs) : void 0;
      };
      retrySubscription = (client, rateLimited) => {
        const batcher = batchers.get(client);
        if (!batcher || batcher.topics.size === 0 || client.isClosed) return;
        if (batcher.retryTimer !== null && !rateLimited) return;
        const delay = rateLimited ? getRelayCooldownMs(client) : batcher.retryMs;
        batcher.retryMs = Math.min(batcher.retryMs * 2, steadyAnnounceIntervalMs);
        if (batcher.sync.phase === "synced") batcher.sync = { phase: "unsynced" };
        batcher.retryTimer = cancelTimer(batcher.retryTimer);
        batcher.retryTimer = setTimeout(() => {
          batcher.retryTimer = null;
          resubscribeOnReconnect(client);
        }, Math.max(delay, subscriptionRetryMs));
        unrefTimer(batcher.retryTimer);
      };
      joinRoom = /* @__PURE__ */ topic_strategy_default({
        init: (config) => getRelays(config, defaultRelayUrls, defaultRedundancy, true).map((url) => {
          const client = relayManager.register(url, () => {
            const created = makeSocket(url, (data) => {
              const parsed = fromJson(data);
              if (!Array.isArray(parsed)) return;
              const [msgType, subId, payload, relayMsg] = parsed;
              if (msgType !== "EVENT") {
                if (msgType === "CLOSED" && !batchers.get(created)?.subIds.includes(subId)) return;
                const prefix = `${libName}: relay failure from ${created.url} - `;
                const rejectionReason = msgType === "CLOSED" && typeof payload === "string" ? payload : relayMsg;
                const didRejectEvent = msgType === "OK" && payload === false;
                const isRateLimited = (didRejectEvent || msgType === "CLOSED") && rejectionReason?.startsWith("rate-limited:");
                const isDuplicate = didRejectEvent && rejectionReason?.startsWith("duplicate:");
                const isTerminalRejection = rejectionReason && /^(blocked|restricted|auth-required|pow):/.test(rejectionReason);
                if (msgType === "OK" && payload === true) acknowledgeRelaySuccess(created);
                if ((didRejectEvent || msgType === "CLOSED") && isTerminalRejection && !retireRelay(created)) return;
                if (isRateLimited) backoffRelay(created);
                else if (msgType === "EOSE") {
                  const batcher = batchers.get(created);
                  if (batcher && batcher.sync.phase === "awaiting-eose" && batcher.sync.pendingSubIds.delete(subId) && batcher.sync.pendingSubIds.size === 0) {
                    const { requestedAt } = batcher.sync;
                    batcher.retryTimer = cancelTimer(batcher.retryTimer);
                    batcher.retryMs = subscriptionRetryMs;
                    batcher.sync = { phase: "synced" };
                    if (Date.now() - requestedAt >= 1e3) replayAnnouncements(created);
                  }
                }
                if (msgType === "CLOSED" && !isTerminalRejection) retrySubscription(created, Boolean(isRateLimited));
                if (!isDuplicate && config.relayConfig?.warnOnRelayFailure !== false) {
                  if (msgType === "NOTICE") console.warn(prefix + subId);
                  else if (didRejectEvent || msgType === "CLOSED") console.warn(prefix + rejectionReason);
                }
                return;
              }
              if (payload && typeof payload === "object" && "content" in payload) {
                const batcher = batchers.get(created);
                if (batcher?.subIds.includes(subId) && payload.tags) {
                  const topicTag = payload.tags.find((t) => Array.isArray(t) && t[0] === "x");
                  if (topicTag?.[1]) {
                    const matchedTopic = topicTag[1];
                    batcher.topics.get(matchedTopic)?.forEach((handler) => {
                      handler(matchedTopic, payload.content);
                    });
                  }
                }
              }
            }, () => resubscribeOnReconnect(created));
            return created;
          });
          return relayManager.lease(client, client.ready);
        }),
        subscribeTopic: (client, topic, onMessage, context) => {
          const key = getRoomKey(context.rootTopic, context.selfTopic);
          const existingSigner = roomSigners.get(key);
          if (existingSigner) existingSigner.refs += 1;
          else roomSigners.set(key, {
            refs: 1,
            signer: null
          });
          let released = false;
          const handler = (receivedTopic, data) => void onMessage(receivedTopic, data);
          batchAdd(client, topic, handler);
          const cleanup = () => {
            if (released) return;
            released = true;
            const entry = roomSigners.get(key);
            if (entry) {
              if (entry.refs <= 1) roomSigners.delete(key);
              else entry.refs -= 1;
            }
            batchRemove(client, topic, handler);
          };
          return context.kind === "root" ? waitForBatchFlush(client).then(() => cleanup) : cleanup;
        },
        publishTopic: (client, topic, msg, { kind, rootTopic, selfTopic }) => {
          const payload = typeof msg === "string" ? msg : toJson(msg);
          const key = getRoomKey(rootTopic, selfTopic);
          const getSigner = () => getRoomSigner(key);
          if (kind === "announce" && batchers.get(client)?.topics.has(topic)) announcementMessages.forRelay(client)[topic] = {
            payload,
            getSigner
          };
          return publishMessage(client, topic, payload, kind === "announce", getSigner);
        }
      });
      getRelaySockets = () => relayManager.getSockets();
      defaultRelayUrls = [
        "wss://bucket.coracle.social",
        "wss://fanfares.nostr1.com",
        "wss://no.str.cr",
        "wss://nostr-01.yakihonne.com",
        "wss://nostr-pub.wellorder.net",
        "wss://nostr.azzamo.net",
        "wss://nostr.chaima.info",
        "wss://nostr.data.haus",
        "wss://nostr.hifish.org",
        "wss://nostr.liberty.fans",
        "wss://nostr.overmind.lol",
        "wss://nostr.sathoarder.com",
        "wss://nostrelay.circum.space",
        "wss://relay.angor.io",
        "wss://relay.ditto.pub",
        "wss://relay.dwadziesciajeden.pl",
        "wss://relay.fundstr.me",
        "wss://relay.guggero.org",
        "wss://relay.masize.com",
        "wss://relay.minibolt.info",
        "wss://relay.mostro.network",
        "wss://relay.nostr.com",
        "wss://relay.nostr.net",
        "wss://relay.nostrhub.fr",
        "wss://relay.notoshi.win",
        "wss://relay.primal.net",
        "wss://relay.snort.social",
        "wss://relay.wavlake.com",
        "wss://soloco.nl",
        "wss://yabu.me"
      ];
    }
  });

  // work/build/node_modules/trystero/dist/index.mjs
  var dist_exports = {};
  __export(dist_exports, {
    clearUserIdentity: () => clearUserIdentity,
    createUserIdentity: () => createUserIdentity,
    defaultRelayUrls: () => defaultRelayUrls,
    exportUserIdentity: () => exportUserIdentity,
    getRelaySockets: () => getRelaySockets,
    importUserIdentity: () => importUserIdentity,
    joinRoom: () => joinRoom,
    roles: () => roles2,
    scale: () => scale,
    setRelayConnectivity: () => setRelayConnectivity
  });
  var init_dist3 = __esm({
    "work/build/node_modules/trystero/dist/index.mjs"() {
      init_dist2();
    }
  });

  // work/build/node_modules/chess.js/dist/esm/chess.js
  function rootNode(comment) {
    return comment !== null ? { comment, variations: [] } : { variations: [] };
  }
  function node(move3, suffix, nag, comment, variations) {
    const node2 = { move: move3, variations };
    if (suffix) {
      node2.suffix = suffix;
    }
    if (nag) {
      node2.nag = nag;
    }
    if (comment !== null) {
      node2.comment = comment;
    }
    return node2;
  }
  function lineToTree(...nodes) {
    const [root, ...rest] = nodes;
    let parent = root;
    for (const child of rest) {
      if (child !== null) {
        parent.variations = [child, ...child.variations];
        child.variations = [];
        parent = child;
      }
    }
    return root;
  }
  function pgn(headers, game) {
    if (game.marker && game.marker.comment) {
      let node2 = game.root;
      while (true) {
        const next = node2.variations[0];
        if (!next) {
          node2.comment = game.marker.comment;
          break;
        }
        node2 = next;
      }
    }
    return {
      headers,
      root: game.root,
      result: (game.marker && game.marker.result) ?? void 0
    };
  }
  function peg$subclass(child, parent) {
    function C() {
      this.constructor = child;
    }
    C.prototype = parent.prototype;
    child.prototype = new C();
  }
  function peg$SyntaxError(message, expected, found, location2) {
    var self = Error.call(this, message);
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(self, peg$SyntaxError.prototype);
    }
    self.expected = expected;
    self.found = found;
    self.location = location2;
    self.name = "SyntaxError";
    return self;
  }
  peg$subclass(peg$SyntaxError, Error);
  function peg$padEnd(str, targetLength, padString) {
    padString = padString || " ";
    if (str.length > targetLength) {
      return str;
    }
    targetLength -= str.length;
    padString += padString.repeat(targetLength);
    return str + padString.slice(0, targetLength);
  }
  peg$SyntaxError.prototype.format = function(sources) {
    var str = "Error: " + this.message;
    if (this.location) {
      var src = null;
      var k;
      for (k = 0; k < sources.length; k++) {
        if (sources[k].source === this.location.source) {
          src = sources[k].text.split(/\r\n|\n|\r/g);
          break;
        }
      }
      var s = this.location.start;
      var offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s) : s;
      var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
      if (src) {
        var e = this.location.end;
        var filler = peg$padEnd("", offset_s.line.toString().length, " ");
        var line = src[s.line - 1];
        var last = s.line === e.line ? e.column : line.length + 1;
        var hatLen = last - s.column || 1;
        str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + peg$padEnd("", s.column - 1, " ") + peg$padEnd("", hatLen, "^");
      } else {
        str += "\n at " + loc;
      }
    }
    return str;
  };
  peg$SyntaxError.buildMessage = function(expected, found) {
    var DESCRIBE_EXPECTATION_FNS = {
      literal: function(expectation) {
        return '"' + literalEscape(expectation.text) + '"';
      },
      class: function(expectation) {
        var escapedParts = expectation.parts.map(function(part) {
          return Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part);
        });
        return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";
      },
      any: function() {
        return "any character";
      },
      end: function() {
        return "end of input";
      },
      other: function(expectation) {
        return expectation.description;
      }
    };
    function hex(ch) {
      return ch.charCodeAt(0).toString(16).toUpperCase();
    }
    function literalEscape(s) {
      return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
        return "\\x0" + hex(ch);
      }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
        return "\\x" + hex(ch);
      });
    }
    function classEscape(s) {
      return s.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
        return "\\x0" + hex(ch);
      }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
        return "\\x" + hex(ch);
      });
    }
    function describeExpectation(expectation) {
      return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
    }
    function describeExpected(expected2) {
      var descriptions = expected2.map(describeExpectation);
      var i, j;
      descriptions.sort();
      if (descriptions.length > 0) {
        for (i = 1, j = 1; i < descriptions.length; i++) {
          if (descriptions[i - 1] !== descriptions[i]) {
            descriptions[j] = descriptions[i];
            j++;
          }
        }
        descriptions.length = j;
      }
      switch (descriptions.length) {
        case 1:
          return descriptions[0];
        case 2:
          return descriptions[0] + " or " + descriptions[1];
        default:
          return descriptions.slice(0, -1).join(", ") + ", or " + descriptions[descriptions.length - 1];
      }
    }
    function describeFound(found2) {
      return found2 ? '"' + literalEscape(found2) + '"' : "end of input";
    }
    return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
  };
  function peg$parse(input, options) {
    options = options !== void 0 ? options : {};
    var peg$FAILED = {};
    var peg$source = options.grammarSource;
    var peg$startRuleFunctions = { pgn: peg$parsepgn };
    var peg$startRuleFunction = peg$parsepgn;
    var peg$c0 = "[";
    var peg$c1 = '"';
    var peg$c2 = "]";
    var peg$c3 = ".";
    var peg$c4 = "O-O-O";
    var peg$c5 = "O-O";
    var peg$c6 = "0-0-0";
    var peg$c7 = "0-0";
    var peg$c8 = "$";
    var peg$c9 = "{";
    var peg$c10 = "}";
    var peg$c11 = ";";
    var peg$c12 = "(";
    var peg$c13 = ")";
    var peg$c14 = "1-0";
    var peg$c15 = "0-1";
    var peg$c16 = "1/2-1/2";
    var peg$c17 = "*";
    var peg$r0 = /^[a-zA-Z]/;
    var peg$r1 = /^[^"]/;
    var peg$r2 = /^[0-9]/;
    var peg$r3 = /^[.]/;
    var peg$r4 = /^[a-zA-Z1-8\-=]/;
    var peg$r5 = /^[+#]/;
    var peg$r6 = /^[!?]/;
    var peg$r7 = /^[^}]/;
    var peg$r8 = /^[^\r\n]/;
    var peg$r9 = /^[ \t\r\n]/;
    var peg$e0 = peg$otherExpectation("tag pair");
    var peg$e1 = peg$literalExpectation("[", false);
    var peg$e2 = peg$literalExpectation('"', false);
    var peg$e3 = peg$literalExpectation("]", false);
    var peg$e4 = peg$otherExpectation("tag name");
    var peg$e5 = peg$classExpectation([["a", "z"], ["A", "Z"]], false, false);
    var peg$e6 = peg$otherExpectation("tag value");
    var peg$e7 = peg$classExpectation(['"'], true, false);
    var peg$e8 = peg$otherExpectation("move number");
    var peg$e9 = peg$classExpectation([["0", "9"]], false, false);
    var peg$e10 = peg$literalExpectation(".", false);
    var peg$e11 = peg$classExpectation(["."], false, false);
    var peg$e12 = peg$otherExpectation("standard algebraic notation");
    var peg$e13 = peg$literalExpectation("O-O-O", false);
    var peg$e14 = peg$literalExpectation("O-O", false);
    var peg$e15 = peg$literalExpectation("0-0-0", false);
    var peg$e16 = peg$literalExpectation("0-0", false);
    var peg$e17 = peg$classExpectation([["a", "z"], ["A", "Z"], ["1", "8"], "-", "="], false, false);
    var peg$e18 = peg$classExpectation(["+", "#"], false, false);
    var peg$e19 = peg$otherExpectation("suffix annotation");
    var peg$e20 = peg$classExpectation(["!", "?"], false, false);
    var peg$e21 = peg$otherExpectation("NAG");
    var peg$e22 = peg$literalExpectation("$", false);
    var peg$e23 = peg$otherExpectation("brace comment");
    var peg$e24 = peg$literalExpectation("{", false);
    var peg$e25 = peg$classExpectation(["}"], true, false);
    var peg$e26 = peg$literalExpectation("}", false);
    var peg$e27 = peg$otherExpectation("rest of line comment");
    var peg$e28 = peg$literalExpectation(";", false);
    var peg$e29 = peg$classExpectation(["\r", "\n"], true, false);
    var peg$e30 = peg$otherExpectation("variation");
    var peg$e31 = peg$literalExpectation("(", false);
    var peg$e32 = peg$literalExpectation(")", false);
    var peg$e33 = peg$otherExpectation("game termination marker");
    var peg$e34 = peg$literalExpectation("1-0", false);
    var peg$e35 = peg$literalExpectation("0-1", false);
    var peg$e36 = peg$literalExpectation("1/2-1/2", false);
    var peg$e37 = peg$literalExpectation("*", false);
    var peg$e38 = peg$otherExpectation("whitespace");
    var peg$e39 = peg$classExpectation([" ", "	", "\r", "\n"], false, false);
    var peg$f0 = function(headers, game) {
      return pgn(headers, game);
    };
    var peg$f1 = function(tagPairs) {
      return Object.fromEntries(tagPairs);
    };
    var peg$f2 = function(tagName, tagValue) {
      return [tagName, tagValue];
    };
    var peg$f3 = function(root, marker) {
      return { root, marker };
    };
    var peg$f4 = function(comment, moves) {
      return lineToTree(rootNode(comment), ...moves.flat());
    };
    var peg$f5 = function(san, suffix, nag, comment, variations) {
      return node(san, suffix, nag, comment, variations);
    };
    var peg$f6 = function(nag) {
      return nag;
    };
    var peg$f7 = function(comment) {
      return comment.replace(/[\r\n]+/g, " ");
    };
    var peg$f8 = function(comment) {
      return comment.trim();
    };
    var peg$f9 = function(line) {
      return line;
    };
    var peg$f10 = function(result, comment) {
      return { result, comment };
    };
    var peg$currPos = options.peg$currPos | 0;
    var peg$posDetailsCache = [{ line: 1, column: 1 }];
    var peg$maxFailPos = peg$currPos;
    var peg$maxFailExpected = options.peg$maxFailExpected || [];
    var peg$silentFails = options.peg$silentFails | 0;
    var peg$result;
    if (options.startRule) {
      if (!(options.startRule in peg$startRuleFunctions)) {
        throw new Error(`Can't start parsing from rule "` + options.startRule + '".');
      }
      peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
    }
    function peg$literalExpectation(text, ignoreCase) {
      return { type: "literal", text, ignoreCase };
    }
    function peg$classExpectation(parts, inverted, ignoreCase) {
      return { type: "class", parts, inverted, ignoreCase };
    }
    function peg$endExpectation() {
      return { type: "end" };
    }
    function peg$otherExpectation(description) {
      return { type: "other", description };
    }
    function peg$computePosDetails(pos) {
      var details = peg$posDetailsCache[pos];
      var p;
      if (details) {
        return details;
      } else {
        if (pos >= peg$posDetailsCache.length) {
          p = peg$posDetailsCache.length - 1;
        } else {
          p = pos;
          while (!peg$posDetailsCache[--p]) {
          }
        }
        details = peg$posDetailsCache[p];
        details = {
          line: details.line,
          column: details.column
        };
        while (p < pos) {
          if (input.charCodeAt(p) === 10) {
            details.line++;
            details.column = 1;
          } else {
            details.column++;
          }
          p++;
        }
        peg$posDetailsCache[pos] = details;
        return details;
      }
    }
    function peg$computeLocation(startPos, endPos, offset) {
      var startPosDetails = peg$computePosDetails(startPos);
      var endPosDetails = peg$computePosDetails(endPos);
      var res = {
        source: peg$source,
        start: {
          offset: startPos,
          line: startPosDetails.line,
          column: startPosDetails.column
        },
        end: {
          offset: endPos,
          line: endPosDetails.line,
          column: endPosDetails.column
        }
      };
      return res;
    }
    function peg$fail(expected) {
      if (peg$currPos < peg$maxFailPos) {
        return;
      }
      if (peg$currPos > peg$maxFailPos) {
        peg$maxFailPos = peg$currPos;
        peg$maxFailExpected = [];
      }
      peg$maxFailExpected.push(expected);
    }
    function peg$buildStructuredError(expected, found, location2) {
      return new peg$SyntaxError(
        peg$SyntaxError.buildMessage(expected, found),
        expected,
        found,
        location2
      );
    }
    function peg$parsepgn() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = peg$parsetagPairSection();
      s2 = peg$parsemoveTextSection();
      s0 = peg$f0(s1, s2);
      return s0;
    }
    function peg$parsetagPairSection() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = [];
      s2 = peg$parsetagPair();
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = peg$parsetagPair();
      }
      s2 = peg$parse_();
      s0 = peg$f1(s1);
      return s0;
    }
    function peg$parsetagPair() {
      var s0, s2, s4, s6, s7, s8, s10;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 91) {
        s2 = peg$c0;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e1);
        }
      }
      if (s2 !== peg$FAILED) {
        peg$parse_();
        s4 = peg$parsetagName();
        if (s4 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 34) {
            s6 = peg$c1;
            peg$currPos++;
          } else {
            s6 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s6 !== peg$FAILED) {
            s7 = peg$parsetagValue();
            if (input.charCodeAt(peg$currPos) === 34) {
              s8 = peg$c1;
              peg$currPos++;
            } else {
              s8 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e2);
              }
            }
            if (s8 !== peg$FAILED) {
              peg$parse_();
              if (input.charCodeAt(peg$currPos) === 93) {
                s10 = peg$c2;
                peg$currPos++;
              } else {
                s10 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e3);
                }
              }
              if (s10 !== peg$FAILED) {
                s0 = peg$f2(s4, s7);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e0);
        }
      }
      return s0;
    }
    function peg$parsetagName() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r0.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e5);
        }
      }
      if (s2 !== peg$FAILED) {
        while (s2 !== peg$FAILED) {
          s1.push(s2);
          s2 = input.charAt(peg$currPos);
          if (peg$r0.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e5);
            }
          }
        }
      } else {
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e4);
        }
      }
      return s0;
    }
    function peg$parsetagValue() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r1.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e7);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r1.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e7);
          }
        }
      }
      s0 = input.substring(s0, peg$currPos);
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e6);
      }
      return s0;
    }
    function peg$parsemoveTextSection() {
      var s0, s1, s3;
      s0 = peg$currPos;
      s1 = peg$parseline();
      peg$parse_();
      s3 = peg$parsegameTerminationMarker();
      if (s3 === peg$FAILED) {
        s3 = null;
      }
      peg$parse_();
      s0 = peg$f3(s1, s3);
      return s0;
    }
    function peg$parseline() {
      var s0, s1, s2, s3;
      s0 = peg$currPos;
      s1 = peg$parsecomment();
      if (s1 === peg$FAILED) {
        s1 = null;
      }
      s2 = [];
      s3 = peg$parsemove();
      while (s3 !== peg$FAILED) {
        s2.push(s3);
        s3 = peg$parsemove();
      }
      s0 = peg$f4(s1, s2);
      return s0;
    }
    function peg$parsemove() {
      var s0, s4, s5, s6, s7, s8, s9, s10;
      s0 = peg$currPos;
      peg$parse_();
      peg$parsemoveNumber();
      peg$parse_();
      s4 = peg$parsesan();
      if (s4 !== peg$FAILED) {
        s5 = peg$parsesuffixAnnotation();
        if (s5 === peg$FAILED) {
          s5 = null;
        }
        s6 = [];
        s7 = peg$parsenag();
        while (s7 !== peg$FAILED) {
          s6.push(s7);
          s7 = peg$parsenag();
        }
        s7 = peg$parse_();
        s8 = peg$parsecomment();
        if (s8 === peg$FAILED) {
          s8 = null;
        }
        s9 = [];
        s10 = peg$parsevariation();
        while (s10 !== peg$FAILED) {
          s9.push(s10);
          s10 = peg$parsevariation();
        }
        s0 = peg$f5(s4, s5, s6, s8, s9);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      return s0;
    }
    function peg$parsemoveNumber() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r2.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e9);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r2.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
      }
      if (input.charCodeAt(peg$currPos) === 46) {
        s2 = peg$c3;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e10);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parse_();
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r3.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e11);
          }
        }
        while (s5 !== peg$FAILED) {
          s4.push(s5);
          s5 = input.charAt(peg$currPos);
          if (peg$r3.test(s5)) {
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e11);
            }
          }
        }
        s1 = [s1, s2, s3, s4];
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e8);
        }
      }
      return s0;
    }
    function peg$parsesan() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = peg$currPos;
      if (input.substr(peg$currPos, 5) === peg$c4) {
        s2 = peg$c4;
        peg$currPos += 5;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e13);
        }
      }
      if (s2 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c5) {
          s2 = peg$c5;
          peg$currPos += 3;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e14);
          }
        }
        if (s2 === peg$FAILED) {
          if (input.substr(peg$currPos, 5) === peg$c6) {
            s2 = peg$c6;
            peg$currPos += 5;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e15);
            }
          }
          if (s2 === peg$FAILED) {
            if (input.substr(peg$currPos, 3) === peg$c7) {
              s2 = peg$c7;
              peg$currPos += 3;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e16);
              }
            }
            if (s2 === peg$FAILED) {
              s2 = peg$currPos;
              s3 = input.charAt(peg$currPos);
              if (peg$r0.test(s3)) {
                peg$currPos++;
              } else {
                s3 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e5);
                }
              }
              if (s3 !== peg$FAILED) {
                s4 = [];
                s5 = input.charAt(peg$currPos);
                if (peg$r4.test(s5)) {
                  peg$currPos++;
                } else {
                  s5 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e17);
                  }
                }
                if (s5 !== peg$FAILED) {
                  while (s5 !== peg$FAILED) {
                    s4.push(s5);
                    s5 = input.charAt(peg$currPos);
                    if (peg$r4.test(s5)) {
                      peg$currPos++;
                    } else {
                      s5 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e17);
                      }
                    }
                  }
                } else {
                  s4 = peg$FAILED;
                }
                if (s4 !== peg$FAILED) {
                  s3 = [s3, s4];
                  s2 = s3;
                } else {
                  peg$currPos = s2;
                  s2 = peg$FAILED;
                }
              } else {
                peg$currPos = s2;
                s2 = peg$FAILED;
              }
            }
          }
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = input.charAt(peg$currPos);
        if (peg$r5.test(s3)) {
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e18);
          }
        }
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s2 = [s2, s3];
        s1 = s2;
      } else {
        peg$currPos = s1;
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e12);
        }
      }
      return s0;
    }
    function peg$parsesuffixAnnotation() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r6.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e20);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        if (s1.length >= 2) {
          s2 = peg$FAILED;
        } else {
          s2 = input.charAt(peg$currPos);
          if (peg$r6.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e20);
            }
          }
        }
      }
      if (s1.length < 1) {
        peg$currPos = s0;
        s0 = peg$FAILED;
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e19);
        }
      }
      return s0;
    }
    function peg$parsenag() {
      var s0, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 36) {
        s2 = peg$c8;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e22);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$currPos;
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r2.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
        if (s5 !== peg$FAILED) {
          while (s5 !== peg$FAILED) {
            s4.push(s5);
            s5 = input.charAt(peg$currPos);
            if (peg$r2.test(s5)) {
              peg$currPos++;
            } else {
              s5 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e9);
              }
            }
          }
        } else {
          s4 = peg$FAILED;
        }
        if (s4 !== peg$FAILED) {
          s3 = input.substring(s3, peg$currPos);
        } else {
          s3 = s4;
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f6(s3);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e21);
        }
      }
      return s0;
    }
    function peg$parsecomment() {
      var s0;
      s0 = peg$parsebraceComment();
      if (s0 === peg$FAILED) {
        s0 = peg$parserestOfLineComment();
      }
      return s0;
    }
    function peg$parsebraceComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 123) {
        s1 = peg$c9;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e24);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r7.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e25);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r7.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e25);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        if (input.charCodeAt(peg$currPos) === 125) {
          s3 = peg$c10;
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e26);
          }
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f7(s2);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e23);
        }
      }
      return s0;
    }
    function peg$parserestOfLineComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 59) {
        s1 = peg$c11;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e28);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r8.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e29);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r8.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e29);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        s0 = peg$f8(s2);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e27);
        }
      }
      return s0;
    }
    function peg$parsevariation() {
      var s0, s2, s3, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 40) {
        s2 = peg$c12;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e31);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parseline();
        if (s3 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 41) {
            s5 = peg$c13;
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e32);
            }
          }
          if (s5 !== peg$FAILED) {
            s0 = peg$f9(s3);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e30);
        }
      }
      return s0;
    }
    function peg$parsegameTerminationMarker() {
      var s0, s1, s3;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.substr(peg$currPos, 3) === peg$c14) {
        s1 = peg$c14;
        peg$currPos += 3;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e34);
        }
      }
      if (s1 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c15) {
          s1 = peg$c15;
          peg$currPos += 3;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e35);
          }
        }
        if (s1 === peg$FAILED) {
          if (input.substr(peg$currPos, 7) === peg$c16) {
            s1 = peg$c16;
            peg$currPos += 7;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e36);
            }
          }
          if (s1 === peg$FAILED) {
            if (input.charCodeAt(peg$currPos) === 42) {
              s1 = peg$c17;
              peg$currPos++;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e37);
              }
            }
          }
        }
      }
      if (s1 !== peg$FAILED) {
        peg$parse_();
        s3 = peg$parsecomment();
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s0 = peg$f10(s1, s3);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e33);
        }
      }
      return s0;
    }
    function peg$parse_() {
      var s0, s1;
      peg$silentFails++;
      s0 = [];
      s1 = input.charAt(peg$currPos);
      if (peg$r9.test(s1)) {
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e39);
        }
      }
      while (s1 !== peg$FAILED) {
        s0.push(s1);
        s1 = input.charAt(peg$currPos);
        if (peg$r9.test(s1)) {
          peg$currPos++;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e39);
          }
        }
      }
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e38);
      }
      return s0;
    }
    peg$result = peg$startRuleFunction();
    if (options.peg$library) {
      return (
        /** @type {any} */
        {
          peg$result,
          peg$currPos,
          peg$FAILED,
          peg$maxFailExpected,
          peg$maxFailPos
        }
      );
    }
    if (peg$result !== peg$FAILED && peg$currPos === input.length) {
      return peg$result;
    } else {
      if (peg$result !== peg$FAILED && peg$currPos < input.length) {
        peg$fail(peg$endExpectation());
      }
      throw peg$buildStructuredError(
        peg$maxFailExpected,
        peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null,
        peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
      );
    }
  }
  var MASK64 = 0xffffffffffffffffn;
  function rotl(x, k) {
    return (x << k | x >> 64n - k) & 0xffffffffffffffffn;
  }
  function wrappingMul(x, y) {
    return x * y & MASK64;
  }
  function xoroshiro128(state) {
    return function() {
      let s0 = BigInt(state & MASK64);
      let s1 = BigInt(state >> 64n & MASK64);
      const result = wrappingMul(rotl(wrappingMul(s0, 5n), 7n), 9n);
      s1 ^= s0;
      s0 = (rotl(s0, 24n) ^ s1 ^ s1 << 16n) & MASK64;
      s1 = rotl(s1, 37n);
      state = s1 << 64n | s0;
      return result;
    };
  }
  var rand = xoroshiro128(0xa187eb39cdcaed8f31c4b365b102e01en);
  var PIECE_KEYS = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => rand())));
  var EP_KEYS = Array.from({ length: 8 }, () => rand());
  var CASTLING_KEYS = Array.from({ length: 16 }, () => rand());
  var SIDE_KEY = rand();
  var WHITE = "w";
  var BLACK = "b";
  var PAWN = "p";
  var KNIGHT = "n";
  var BISHOP = "b";
  var ROOK = "r";
  var QUEEN = "q";
  var KING = "k";
  var DEFAULT_POSITION = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  var Move = class {
    color;
    from;
    to;
    piece;
    captured;
    promotion;
    /**
     * @deprecated This field is deprecated and will be removed in version 2.0.0.
     * Please use move descriptor functions instead: `isCapture`, `isPromotion`,
     * `isEnPassant`, `isKingsideCastle`, `isQueensideCastle`, `isCastle`, and
     * `isBigPawn`
     */
    flags;
    san;
    lan;
    before;
    after;
    constructor(chess, internal) {
      const { color, piece, from, to, flags, captured, promotion } = internal;
      const fromAlgebraic = algebraic(from);
      const toAlgebraic = algebraic(to);
      this.color = color;
      this.piece = piece;
      this.from = fromAlgebraic;
      this.to = toAlgebraic;
      this.san = chess["_moveToSan"](internal, chess["_moves"]({ legal: true }));
      this.lan = fromAlgebraic + toAlgebraic;
      this.before = chess.fen();
      chess["_makeMove"](internal);
      this.after = chess.fen();
      chess["_undoMove"]();
      this.flags = "";
      for (const flag in BITS) {
        if (BITS[flag] & flags) {
          this.flags += FLAGS[flag];
        }
      }
      if (captured) {
        this.captured = captured;
      }
      if (promotion) {
        this.promotion = promotion;
        this.lan += promotion;
      }
    }
    isCapture() {
      return this.flags.indexOf(FLAGS["CAPTURE"]) > -1;
    }
    isPromotion() {
      return this.flags.indexOf(FLAGS["PROMOTION"]) > -1;
    }
    isEnPassant() {
      return this.flags.indexOf(FLAGS["EP_CAPTURE"]) > -1;
    }
    isKingsideCastle() {
      return this.flags.indexOf(FLAGS["KSIDE_CASTLE"]) > -1;
    }
    isQueensideCastle() {
      return this.flags.indexOf(FLAGS["QSIDE_CASTLE"]) > -1;
    }
    isBigPawn() {
      return this.flags.indexOf(FLAGS["BIG_PAWN"]) > -1;
    }
  };
  var EMPTY = -1;
  var FLAGS = {
    NORMAL: "n",
    CAPTURE: "c",
    BIG_PAWN: "b",
    EP_CAPTURE: "e",
    PROMOTION: "p",
    KSIDE_CASTLE: "k",
    QSIDE_CASTLE: "q",
    NULL_MOVE: "-"
  };
  var BITS = {
    NORMAL: 1,
    CAPTURE: 2,
    BIG_PAWN: 4,
    EP_CAPTURE: 8,
    PROMOTION: 16,
    KSIDE_CASTLE: 32,
    QSIDE_CASTLE: 64,
    NULL_MOVE: 128
  };
  var SEVEN_TAG_ROSTER = {
    Event: "?",
    Site: "?",
    Date: "????.??.??",
    Round: "?",
    White: "?",
    Black: "?",
    Result: "*"
  };
  var SUPLEMENTAL_TAGS = {
    WhiteTitle: null,
    BlackTitle: null,
    WhiteElo: null,
    BlackElo: null,
    WhiteUSCF: null,
    BlackUSCF: null,
    WhiteNA: null,
    BlackNA: null,
    WhiteType: null,
    BlackType: null,
    EventDate: null,
    EventSponsor: null,
    Section: null,
    Stage: null,
    Board: null,
    Opening: null,
    Variation: null,
    SubVariation: null,
    ECO: null,
    NIC: null,
    Time: null,
    UTCTime: null,
    UTCDate: null,
    TimeControl: null,
    SetUp: null,
    FEN: null,
    Termination: null,
    Annotator: null,
    Mode: null,
    PlyCount: null
  };
  var HEADER_TEMPLATE = {
    ...SEVEN_TAG_ROSTER,
    ...SUPLEMENTAL_TAGS
  };
  var Ox88 = {
    a8: 0,
    b8: 1,
    c8: 2,
    d8: 3,
    e8: 4,
    f8: 5,
    g8: 6,
    h8: 7,
    a7: 16,
    b7: 17,
    c7: 18,
    d7: 19,
    e7: 20,
    f7: 21,
    g7: 22,
    h7: 23,
    a6: 32,
    b6: 33,
    c6: 34,
    d6: 35,
    e6: 36,
    f6: 37,
    g6: 38,
    h6: 39,
    a5: 48,
    b5: 49,
    c5: 50,
    d5: 51,
    e5: 52,
    f5: 53,
    g5: 54,
    h5: 55,
    a4: 64,
    b4: 65,
    c4: 66,
    d4: 67,
    e4: 68,
    f4: 69,
    g4: 70,
    h4: 71,
    a3: 80,
    b3: 81,
    c3: 82,
    d3: 83,
    e3: 84,
    f3: 85,
    g3: 86,
    h3: 87,
    a2: 96,
    b2: 97,
    c2: 98,
    d2: 99,
    e2: 100,
    f2: 101,
    g2: 102,
    h2: 103,
    a1: 112,
    b1: 113,
    c1: 114,
    d1: 115,
    e1: 116,
    f1: 117,
    g1: 118,
    h1: 119
  };
  var PAWN_OFFSETS = {
    b: [16, 32, 17, 15],
    w: [-16, -32, -17, -15]
  };
  var PIECE_OFFSETS = {
    n: [-18, -33, -31, -14, 18, 33, 31, 14],
    b: [-17, -15, 17, 15],
    r: [-16, 1, 16, -1],
    q: [-17, -16, -15, 1, 17, 16, 15, -1],
    k: [-17, -16, -15, 1, 17, 16, 15, -1]
  };
  var ATTACKS = [
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    24,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    2,
    24,
    2,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    53,
    56,
    53,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    24,
    24,
    24,
    24,
    24,
    56,
    0,
    56,
    24,
    24,
    24,
    24,
    24,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    53,
    56,
    53,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    2,
    24,
    2,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    24,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    20
  ];
  var RAYS = [
    17,
    0,
    0,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    17,
    0,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    16,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    16,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    16,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    -16,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    -16,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    -16,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    0,
    -17,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    0,
    0,
    -17
  ];
  var PIECE_MASKS = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 };
  var SYMBOLS = "pnbrqkPNBRQK";
  var PROMOTIONS = [KNIGHT, BISHOP, ROOK, QUEEN];
  var RANK_1 = 7;
  var RANK_2 = 6;
  var RANK_7 = 1;
  var RANK_8 = 0;
  var SIDES = {
    [KING]: BITS.KSIDE_CASTLE,
    [QUEEN]: BITS.QSIDE_CASTLE
  };
  var ROOKS = {
    w: [
      { square: Ox88.a1, flag: BITS.QSIDE_CASTLE },
      { square: Ox88.h1, flag: BITS.KSIDE_CASTLE }
    ],
    b: [
      { square: Ox88.a8, flag: BITS.QSIDE_CASTLE },
      { square: Ox88.h8, flag: BITS.KSIDE_CASTLE }
    ]
  };
  var SECOND_RANK = { b: RANK_7, w: RANK_2 };
  var SAN_NULLMOVE = "--";
  function rank(square) {
    return square >> 4;
  }
  function file(square) {
    return square & 15;
  }
  function isDigit(c) {
    return "0123456789".indexOf(c) !== -1;
  }
  function algebraic(square) {
    const f = file(square);
    const r = rank(square);
    return "abcdefgh".substring(f, f + 1) + "87654321".substring(r, r + 1);
  }
  function swapColor(color) {
    return color === WHITE ? BLACK : WHITE;
  }
  function validateFen(fen) {
    const tokens = fen.split(/\s+/);
    if (tokens.length !== 6) {
      return {
        ok: false,
        error: "Invalid FEN: must contain six space-delimited fields"
      };
    }
    const moveNumber = parseInt(tokens[5], 10);
    if (isNaN(moveNumber) || moveNumber <= 0) {
      return {
        ok: false,
        error: "Invalid FEN: move number must be a positive integer"
      };
    }
    const halfMoves = parseInt(tokens[4], 10);
    if (isNaN(halfMoves) || halfMoves < 0) {
      return {
        ok: false,
        error: "Invalid FEN: half move counter number must be a non-negative integer"
      };
    }
    if (!/^(-|[abcdefgh][36])$/.test(tokens[3])) {
      return { ok: false, error: "Invalid FEN: en-passant square is invalid" };
    }
    if (/[^kKqQ-]/.test(tokens[2])) {
      return { ok: false, error: "Invalid FEN: castling availability is invalid" };
    }
    if (!/^(w|b)$/.test(tokens[1])) {
      return { ok: false, error: "Invalid FEN: side-to-move is invalid" };
    }
    const rows = tokens[0].split("/");
    if (rows.length !== 8) {
      return {
        ok: false,
        error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
      };
    }
    for (let i = 0; i < rows.length; i++) {
      let sumFields = 0;
      let previousWasNumber = false;
      for (let k = 0; k < rows[i].length; k++) {
        if (isDigit(rows[i][k])) {
          if (previousWasNumber) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (consecutive number)"
            };
          }
          sumFields += parseInt(rows[i][k], 10);
          previousWasNumber = true;
        } else {
          if (!/^[prnbqkPRNBQK]$/.test(rows[i][k])) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (invalid piece)"
            };
          }
          sumFields += 1;
          previousWasNumber = false;
        }
      }
      if (sumFields !== 8) {
        return {
          ok: false,
          error: "Invalid FEN: piece data is invalid (too many squares in rank)"
        };
      }
    }
    if (tokens[3][1] == "3" && tokens[1] == "w" || tokens[3][1] == "6" && tokens[1] == "b") {
      return { ok: false, error: "Invalid FEN: illegal en-passant square" };
    }
    const kings = [
      { color: "white", regex: /K/g },
      { color: "black", regex: /k/g }
    ];
    for (const { color, regex } of kings) {
      if (!regex.test(tokens[0])) {
        return { ok: false, error: `Invalid FEN: missing ${color} king` };
      }
      if ((tokens[0].match(regex) || []).length > 1) {
        return { ok: false, error: `Invalid FEN: too many ${color} kings` };
      }
    }
    if (Array.from(rows[0] + rows[7]).some((char) => char.toUpperCase() === "P")) {
      return {
        ok: false,
        error: "Invalid FEN: some pawns are on the edge rows"
      };
    }
    return { ok: true };
  }
  function getDisambiguator(move3, moves) {
    const from = move3.from;
    const to = move3.to;
    const piece = move3.piece;
    let ambiguities = 0;
    let sameRank = 0;
    let sameFile = 0;
    for (let i = 0, len = moves.length; i < len; i++) {
      const ambigFrom = moves[i].from;
      const ambigTo = moves[i].to;
      const ambigPiece = moves[i].piece;
      if (piece === ambigPiece && from !== ambigFrom && to === ambigTo) {
        ambiguities++;
        if (rank(from) === rank(ambigFrom)) {
          sameRank++;
        }
        if (file(from) === file(ambigFrom)) {
          sameFile++;
        }
      }
    }
    if (ambiguities > 0) {
      if (sameRank > 0 && sameFile > 0) {
        return algebraic(from);
      } else if (sameFile > 0) {
        return algebraic(from).charAt(1);
      } else {
        return algebraic(from).charAt(0);
      }
    }
    return "";
  }
  function addMove(moves, color, from, to, piece, captured = void 0, flags = BITS.NORMAL) {
    const r = rank(to);
    if (piece === PAWN && (r === RANK_1 || r === RANK_8)) {
      for (let i = 0; i < PROMOTIONS.length; i++) {
        const promotion = PROMOTIONS[i];
        moves.push({
          color,
          from,
          to,
          piece,
          captured,
          promotion,
          flags: flags | BITS.PROMOTION
        });
      }
    } else {
      moves.push({
        color,
        from,
        to,
        piece,
        captured,
        flags
      });
    }
  }
  function inferPieceType(san) {
    let pieceType = san.charAt(0);
    if (pieceType >= "a" && pieceType <= "h") {
      const matches = san.match(/[a-h]\d.*[a-h]\d/);
      if (matches) {
        return void 0;
      }
      return PAWN;
    }
    pieceType = pieceType.toLowerCase();
    if (pieceType === "o") {
      return KING;
    }
    return pieceType;
  }
  function strippedSan(move3) {
    return move3.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
  }
  var Chess = class {
    _board = new Array(128);
    _turn = WHITE;
    _header = {};
    _kings = { w: EMPTY, b: EMPTY };
    _epSquare = -1;
    _halfMoves = 0;
    _moveNumber = 0;
    _history = [];
    _comments = {};
    _castling = { w: 0, b: 0 };
    _hash = 0n;
    // tracks number of times a position has been seen for repetition checking
    _positionCount = /* @__PURE__ */ new Map();
    constructor(fen = DEFAULT_POSITION, { skipValidation = false } = {}) {
      this.load(fen, { skipValidation });
    }
    clear({ preserveHeaders = false } = {}) {
      this._board = new Array(128);
      this._kings = { w: EMPTY, b: EMPTY };
      this._turn = WHITE;
      this._castling = { w: 0, b: 0 };
      this._epSquare = EMPTY;
      this._halfMoves = 0;
      this._moveNumber = 1;
      this._history = [];
      this._comments = {};
      this._header = preserveHeaders ? this._header : { ...HEADER_TEMPLATE };
      this._hash = this._computeHash();
      this._positionCount = /* @__PURE__ */ new Map();
      this._header["SetUp"] = null;
      this._header["FEN"] = null;
    }
    load(fen, { skipValidation = false, preserveHeaders = false } = {}) {
      let tokens = fen.split(/\s+/);
      if (tokens.length >= 2 && tokens.length < 6) {
        const adjustments = ["-", "-", "0", "1"];
        fen = tokens.concat(adjustments.slice(-(6 - tokens.length))).join(" ");
      }
      tokens = fen.split(/\s+/);
      if (!skipValidation) {
        const { ok, error } = validateFen(fen);
        if (!ok) {
          throw new Error(error);
        }
      }
      const position = tokens[0];
      let square = 0;
      this.clear({ preserveHeaders });
      for (let i = 0; i < position.length; i++) {
        const piece = position.charAt(i);
        if (piece === "/") {
          square += 8;
        } else if (isDigit(piece)) {
          square += parseInt(piece, 10);
        } else {
          const color = piece < "a" ? WHITE : BLACK;
          this._put({ type: piece.toLowerCase(), color }, algebraic(square));
          square++;
        }
      }
      this._turn = tokens[1];
      if (tokens[2].indexOf("K") > -1) {
        this._castling.w |= BITS.KSIDE_CASTLE;
      }
      if (tokens[2].indexOf("Q") > -1) {
        this._castling.w |= BITS.QSIDE_CASTLE;
      }
      if (tokens[2].indexOf("k") > -1) {
        this._castling.b |= BITS.KSIDE_CASTLE;
      }
      if (tokens[2].indexOf("q") > -1) {
        this._castling.b |= BITS.QSIDE_CASTLE;
      }
      this._epSquare = tokens[3] === "-" ? EMPTY : Ox88[tokens[3]];
      this._halfMoves = parseInt(tokens[4], 10);
      this._moveNumber = parseInt(tokens[5], 10);
      this._hash = this._computeHash();
      this._updateSetup(fen);
      this._incPositionCount();
    }
    fen({ forceEnpassantSquare = false } = {}) {
      let empty = 0;
      let fen = "";
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (this._board[i]) {
          if (empty > 0) {
            fen += empty;
            empty = 0;
          }
          const { color, type: piece } = this._board[i];
          fen += color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
        } else {
          empty++;
        }
        if (i + 1 & 136) {
          if (empty > 0) {
            fen += empty;
          }
          if (i !== Ox88.h1) {
            fen += "/";
          }
          empty = 0;
          i += 8;
        }
      }
      let castling = "";
      if (this._castling[WHITE] & BITS.KSIDE_CASTLE) {
        castling += "K";
      }
      if (this._castling[WHITE] & BITS.QSIDE_CASTLE) {
        castling += "Q";
      }
      if (this._castling[BLACK] & BITS.KSIDE_CASTLE) {
        castling += "k";
      }
      if (this._castling[BLACK] & BITS.QSIDE_CASTLE) {
        castling += "q";
      }
      castling = castling || "-";
      let epSquare = "-";
      if (this._epSquare !== EMPTY) {
        if (forceEnpassantSquare) {
          epSquare = algebraic(this._epSquare);
        } else {
          const bigPawnSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
          const squares = [bigPawnSquare + 1, bigPawnSquare - 1];
          for (const square of squares) {
            if (square & 136) {
              continue;
            }
            const color = this._turn;
            if (this._board[square]?.color === color && this._board[square]?.type === PAWN) {
              this._makeMove({
                color,
                from: square,
                to: this._epSquare,
                piece: PAWN,
                captured: PAWN,
                flags: BITS.EP_CAPTURE
              });
              const isLegal = !this._isKingAttacked(color);
              this._undoMove();
              if (isLegal) {
                epSquare = algebraic(this._epSquare);
                break;
              }
            }
          }
        }
      }
      return [
        fen,
        this._turn,
        castling,
        epSquare,
        this._halfMoves,
        this._moveNumber
      ].join(" ");
    }
    _pieceKey(i) {
      if (!this._board[i]) {
        return 0n;
      }
      const { color, type } = this._board[i];
      const colorIndex = {
        w: 0,
        b: 1
      }[color];
      const typeIndex = {
        p: 0,
        n: 1,
        b: 2,
        r: 3,
        q: 4,
        k: 5
      }[type];
      return PIECE_KEYS[colorIndex][typeIndex][i];
    }
    _epKey() {
      return this._epSquare === EMPTY ? 0n : EP_KEYS[this._epSquare & 7];
    }
    _castlingKey() {
      const index = this._castling.w >> 5 | this._castling.b >> 3;
      return CASTLING_KEYS[index];
    }
    _computeHash() {
      let hash2 = 0n;
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i]) {
          hash2 ^= this._pieceKey(i);
        }
      }
      hash2 ^= this._epKey();
      hash2 ^= this._castlingKey();
      if (this._turn === "b") {
        hash2 ^= SIDE_KEY;
      }
      return hash2;
    }
    /*
     * Called when the initial board setup is changed with put() or remove().
     * modifies the SetUp and FEN properties of the header object. If the FEN
     * is equal to the default position, the SetUp and FEN are deleted the setup
     * is only updated if history.length is zero, ie moves haven't been made.
     */
    _updateSetup(fen) {
      if (this._history.length > 0)
        return;
      if (fen !== DEFAULT_POSITION) {
        this._header["SetUp"] = "1";
        this._header["FEN"] = fen;
      } else {
        this._header["SetUp"] = null;
        this._header["FEN"] = null;
      }
    }
    reset() {
      this.load(DEFAULT_POSITION);
    }
    get(square) {
      return this._board[Ox88[square]];
    }
    findPiece(piece) {
      const squares = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (!this._board[i] || this._board[i]?.color !== piece.color) {
          continue;
        }
        if (this._board[i].color === piece.color && this._board[i].type === piece.type) {
          squares.push(algebraic(i));
        }
      }
      return squares;
    }
    put({ type, color }, square) {
      if (this._put({ type, color }, square)) {
        this._updateCastlingRights();
        this._updateEnPassantSquare();
        this._updateSetup(this.fen());
        return true;
      }
      return false;
    }
    _set(sq, piece) {
      this._hash ^= this._pieceKey(sq);
      this._board[sq] = piece;
      this._hash ^= this._pieceKey(sq);
    }
    _put({ type, color }, square) {
      if (SYMBOLS.indexOf(type.toLowerCase()) === -1) {
        return false;
      }
      if (!(square in Ox88)) {
        return false;
      }
      const sq = Ox88[square];
      if (type == KING && !(this._kings[color] == EMPTY || this._kings[color] == sq)) {
        return false;
      }
      const currentPieceOnSquare = this._board[sq];
      if (currentPieceOnSquare && currentPieceOnSquare.type === KING) {
        this._kings[currentPieceOnSquare.color] = EMPTY;
      }
      this._set(sq, { type, color });
      if (type === KING) {
        this._kings[color] = sq;
      }
      return true;
    }
    _clear(sq) {
      this._hash ^= this._pieceKey(sq);
      delete this._board[sq];
    }
    remove(square) {
      const piece = this.get(square);
      this._clear(Ox88[square]);
      if (piece && piece.type === KING) {
        this._kings[piece.color] = EMPTY;
      }
      this._updateCastlingRights();
      this._updateEnPassantSquare();
      this._updateSetup(this.fen());
      return piece;
    }
    _updateCastlingRights() {
      this._hash ^= this._castlingKey();
      const whiteKingInPlace = this._board[Ox88.e1]?.type === KING && this._board[Ox88.e1]?.color === WHITE;
      const blackKingInPlace = this._board[Ox88.e8]?.type === KING && this._board[Ox88.e8]?.color === BLACK;
      if (!whiteKingInPlace || this._board[Ox88.a1]?.type !== ROOK || this._board[Ox88.a1]?.color !== WHITE) {
        this._castling.w &= -65;
      }
      if (!whiteKingInPlace || this._board[Ox88.h1]?.type !== ROOK || this._board[Ox88.h1]?.color !== WHITE) {
        this._castling.w &= -33;
      }
      if (!blackKingInPlace || this._board[Ox88.a8]?.type !== ROOK || this._board[Ox88.a8]?.color !== BLACK) {
        this._castling.b &= -65;
      }
      if (!blackKingInPlace || this._board[Ox88.h8]?.type !== ROOK || this._board[Ox88.h8]?.color !== BLACK) {
        this._castling.b &= -33;
      }
      this._hash ^= this._castlingKey();
    }
    _updateEnPassantSquare() {
      if (this._epSquare === EMPTY) {
        return;
      }
      const startSquare = this._epSquare + (this._turn === WHITE ? -16 : 16);
      const currentSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
      const attackers = [currentSquare + 1, currentSquare - 1];
      if (this._board[startSquare] !== null || this._board[this._epSquare] !== null || this._board[currentSquare]?.color !== swapColor(this._turn) || this._board[currentSquare]?.type !== PAWN) {
        this._hash ^= this._epKey();
        this._epSquare = EMPTY;
        return;
      }
      const canCapture = (square) => !(square & 136) && this._board[square]?.color === this._turn && this._board[square]?.type === PAWN;
      if (!attackers.some(canCapture)) {
        this._hash ^= this._epKey();
        this._epSquare = EMPTY;
      }
    }
    _attacked(color, square, verbose) {
      const attackers = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i] === void 0 || this._board[i].color !== color) {
          continue;
        }
        const piece = this._board[i];
        const difference = i - square;
        if (difference === 0) {
          continue;
        }
        const index = difference + 119;
        if (ATTACKS[index] & PIECE_MASKS[piece.type]) {
          if (piece.type === PAWN) {
            if (difference > 0 && piece.color === WHITE || difference <= 0 && piece.color === BLACK) {
              if (!verbose) {
                return true;
              } else {
                attackers.push(algebraic(i));
              }
            }
            continue;
          }
          if (piece.type === "n" || piece.type === "k") {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i));
              continue;
            }
          }
          const offset = RAYS[index];
          let j = i + offset;
          let blocked = false;
          while (j !== square) {
            if (this._board[j] != null) {
              blocked = true;
              break;
            }
            j += offset;
          }
          if (!blocked) {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i));
              continue;
            }
          }
        }
      }
      if (verbose) {
        return attackers;
      } else {
        return false;
      }
    }
    attackers(square, attackedBy) {
      if (!attackedBy) {
        return this._attacked(this._turn, Ox88[square], true);
      } else {
        return this._attacked(attackedBy, Ox88[square], true);
      }
    }
    _isKingAttacked(color) {
      const square = this._kings[color];
      return square === -1 ? false : this._attacked(swapColor(color), square);
    }
    hash() {
      return this._hash.toString(16);
    }
    isAttacked(square, attackedBy) {
      return this._attacked(attackedBy, Ox88[square]);
    }
    isCheck() {
      return this._isKingAttacked(this._turn);
    }
    inCheck() {
      return this.isCheck();
    }
    isCheckmate() {
      return this.isCheck() && this._moves().length === 0;
    }
    isStalemate() {
      return !this.isCheck() && this._moves().length === 0;
    }
    isInsufficientMaterial() {
      const pieces = {
        b: 0,
        n: 0,
        r: 0,
        q: 0,
        k: 0,
        p: 0
      };
      const bishops = [];
      let numPieces = 0;
      let squareColor = 0;
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        squareColor = (squareColor + 1) % 2;
        if (i & 136) {
          i += 7;
          continue;
        }
        const piece = this._board[i];
        if (piece) {
          pieces[piece.type] = piece.type in pieces ? pieces[piece.type] + 1 : 1;
          if (piece.type === BISHOP) {
            bishops.push(squareColor);
          }
          numPieces++;
        }
      }
      if (numPieces === 2) {
        return true;
      } else if (
        // k vs. kn .... or .... k vs. kb
        numPieces === 3 && (pieces[BISHOP] === 1 || pieces[KNIGHT] === 1)
      ) {
        return true;
      } else if (numPieces === pieces[BISHOP] + 2) {
        let sum = 0;
        const len = bishops.length;
        for (let i = 0; i < len; i++) {
          sum += bishops[i];
        }
        if (sum === 0 || sum === len) {
          return true;
        }
      }
      return false;
    }
    isThreefoldRepetition() {
      return this._getPositionCount(this._hash) >= 3;
    }
    isDrawByFiftyMoves() {
      return this._halfMoves >= 100;
    }
    isDraw() {
      return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
    }
    isGameOver() {
      return this.isCheckmate() || this.isDraw();
    }
    moves({ verbose = false, square = void 0, piece = void 0 } = {}) {
      const moves = this._moves({ square, piece });
      if (verbose) {
        return moves.map((move3) => new Move(this, move3));
      } else {
        return moves.map((move3) => this._moveToSan(move3, moves));
      }
    }
    _moves({ legal = true, piece = void 0, square = void 0 } = {}) {
      const forSquare = square ? square.toLowerCase() : void 0;
      const forPiece = piece?.toLowerCase();
      const moves = [];
      const us = this._turn;
      const them = swapColor(us);
      let firstSquare = Ox88.a8;
      let lastSquare = Ox88.h1;
      let singleSquare = false;
      if (forSquare) {
        if (!(forSquare in Ox88)) {
          return [];
        } else {
          firstSquare = lastSquare = Ox88[forSquare];
          singleSquare = true;
        }
      }
      for (let from = firstSquare; from <= lastSquare; from++) {
        if (from & 136) {
          from += 7;
          continue;
        }
        if (!this._board[from] || this._board[from].color === them) {
          continue;
        }
        const { type } = this._board[from];
        let to;
        if (type === PAWN) {
          if (forPiece && forPiece !== type)
            continue;
          to = from + PAWN_OFFSETS[us][0];
          if (!this._board[to]) {
            addMove(moves, us, from, to, PAWN);
            to = from + PAWN_OFFSETS[us][1];
            if (SECOND_RANK[us] === rank(from) && !this._board[to]) {
              addMove(moves, us, from, to, PAWN, void 0, BITS.BIG_PAWN);
            }
          }
          for (let j = 2; j < 4; j++) {
            to = from + PAWN_OFFSETS[us][j];
            if (to & 136)
              continue;
            if (this._board[to]?.color === them) {
              addMove(moves, us, from, to, PAWN, this._board[to].type, BITS.CAPTURE);
            } else if (to === this._epSquare) {
              addMove(moves, us, from, to, PAWN, PAWN, BITS.EP_CAPTURE);
            }
          }
        } else {
          if (forPiece && forPiece !== type)
            continue;
          for (let j = 0, len = PIECE_OFFSETS[type].length; j < len; j++) {
            const offset = PIECE_OFFSETS[type][j];
            to = from;
            while (true) {
              to += offset;
              if (to & 136)
                break;
              if (!this._board[to]) {
                addMove(moves, us, from, to, type);
              } else {
                if (this._board[to].color === us)
                  break;
                addMove(moves, us, from, to, type, this._board[to].type, BITS.CAPTURE);
                break;
              }
              if (type === KNIGHT || type === KING)
                break;
            }
          }
        }
      }
      if (forPiece === void 0 || forPiece === KING) {
        if (!singleSquare || lastSquare === this._kings[us]) {
          if (this._castling[us] & BITS.KSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom + 2;
            if (!this._board[castlingFrom + 1] && !this._board[castlingTo] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom + 1) && !this._attacked(them, castlingTo)) {
              addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.KSIDE_CASTLE);
            }
          }
          if (this._castling[us] & BITS.QSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom - 2;
            if (!this._board[castlingFrom - 1] && !this._board[castlingFrom - 2] && !this._board[castlingFrom - 3] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom - 1) && !this._attacked(them, castlingTo)) {
              addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.QSIDE_CASTLE);
            }
          }
        }
      }
      if (!legal || this._kings[us] === -1) {
        return moves;
      }
      const legalMoves = [];
      for (let i = 0, len = moves.length; i < len; i++) {
        this._makeMove(moves[i]);
        if (!this._isKingAttacked(us)) {
          legalMoves.push(moves[i]);
        }
        this._undoMove();
      }
      return legalMoves;
    }
    move(move3, { strict = false } = {}) {
      let moveObj = null;
      if (typeof move3 === "string") {
        moveObj = this._moveFromSan(move3, strict);
      } else if (move3 === null) {
        moveObj = this._moveFromSan(SAN_NULLMOVE, strict);
      } else if (typeof move3 === "object") {
        const moves = this._moves();
        for (let i = 0, len = moves.length; i < len; i++) {
          if (move3.from === algebraic(moves[i].from) && move3.to === algebraic(moves[i].to) && (!("promotion" in moves[i]) || move3.promotion === moves[i].promotion)) {
            moveObj = moves[i];
            break;
          }
        }
      }
      if (!moveObj) {
        if (typeof move3 === "string") {
          throw new Error(`Invalid move: ${move3}`);
        } else {
          throw new Error(`Invalid move: ${JSON.stringify(move3)}`);
        }
      }
      if (this.isCheck() && moveObj.flags & BITS.NULL_MOVE) {
        throw new Error("Null move not allowed when in check");
      }
      const prettyMove = new Move(this, moveObj);
      this._makeMove(moveObj);
      this._incPositionCount();
      return prettyMove;
    }
    _push(move3) {
      this._history.push({
        move: move3,
        kings: { b: this._kings.b, w: this._kings.w },
        turn: this._turn,
        castling: { b: this._castling.b, w: this._castling.w },
        epSquare: this._epSquare,
        halfMoves: this._halfMoves,
        moveNumber: this._moveNumber
      });
    }
    _movePiece(from, to) {
      this._hash ^= this._pieceKey(from);
      this._board[to] = this._board[from];
      delete this._board[from];
      this._hash ^= this._pieceKey(to);
    }
    _makeMove(move3) {
      const us = this._turn;
      const them = swapColor(us);
      this._push(move3);
      if (move3.flags & BITS.NULL_MOVE) {
        if (us === BLACK) {
          this._moveNumber++;
        }
        this._halfMoves++;
        this._turn = them;
        this._epSquare = EMPTY;
        return;
      }
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      if (move3.captured) {
        this._hash ^= this._pieceKey(move3.to);
      }
      this._movePiece(move3.from, move3.to);
      if (move3.flags & BITS.EP_CAPTURE) {
        if (this._turn === BLACK) {
          this._clear(move3.to - 16);
        } else {
          this._clear(move3.to + 16);
        }
      }
      if (move3.promotion) {
        this._clear(move3.to);
        this._set(move3.to, { type: move3.promotion, color: us });
      }
      if (this._board[move3.to].type === KING) {
        this._kings[us] = move3.to;
        if (move3.flags & BITS.KSIDE_CASTLE) {
          const castlingTo = move3.to - 1;
          const castlingFrom = move3.to + 1;
          this._movePiece(castlingFrom, castlingTo);
        } else if (move3.flags & BITS.QSIDE_CASTLE) {
          const castlingTo = move3.to + 1;
          const castlingFrom = move3.to - 2;
          this._movePiece(castlingFrom, castlingTo);
        }
        this._castling[us] = 0;
      }
      if (this._castling[us]) {
        for (let i = 0, len = ROOKS[us].length; i < len; i++) {
          if (move3.from === ROOKS[us][i].square && this._castling[us] & ROOKS[us][i].flag) {
            this._castling[us] ^= ROOKS[us][i].flag;
            break;
          }
        }
      }
      if (this._castling[them]) {
        for (let i = 0, len = ROOKS[them].length; i < len; i++) {
          if (move3.to === ROOKS[them][i].square && this._castling[them] & ROOKS[them][i].flag) {
            this._castling[them] ^= ROOKS[them][i].flag;
            break;
          }
        }
      }
      this._hash ^= this._castlingKey();
      if (move3.flags & BITS.BIG_PAWN) {
        let epSquare;
        if (us === BLACK) {
          epSquare = move3.to - 16;
        } else {
          epSquare = move3.to + 16;
        }
        if (!(move3.to - 1 & 136) && this._board[move3.to - 1]?.type === PAWN && this._board[move3.to - 1]?.color === them || !(move3.to + 1 & 136) && this._board[move3.to + 1]?.type === PAWN && this._board[move3.to + 1]?.color === them) {
          this._epSquare = epSquare;
          this._hash ^= this._epKey();
        } else {
          this._epSquare = EMPTY;
        }
      } else {
        this._epSquare = EMPTY;
      }
      if (move3.piece === PAWN) {
        this._halfMoves = 0;
      } else if (move3.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
        this._halfMoves = 0;
      } else {
        this._halfMoves++;
      }
      if (us === BLACK) {
        this._moveNumber++;
      }
      this._turn = them;
      this._hash ^= SIDE_KEY;
    }
    undo() {
      const hash2 = this._hash;
      const move3 = this._undoMove();
      if (move3) {
        const prettyMove = new Move(this, move3);
        this._decPositionCount(hash2);
        return prettyMove;
      }
      return null;
    }
    _undoMove() {
      const old = this._history.pop();
      if (old === void 0) {
        return null;
      }
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      const move3 = old.move;
      this._kings = old.kings;
      this._turn = old.turn;
      this._castling = old.castling;
      this._epSquare = old.epSquare;
      this._halfMoves = old.halfMoves;
      this._moveNumber = old.moveNumber;
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      this._hash ^= SIDE_KEY;
      const us = this._turn;
      const them = swapColor(us);
      if (move3.flags & BITS.NULL_MOVE) {
        return move3;
      }
      this._movePiece(move3.to, move3.from);
      if (move3.piece) {
        this._clear(move3.from);
        this._set(move3.from, { type: move3.piece, color: us });
      }
      if (move3.captured) {
        if (move3.flags & BITS.EP_CAPTURE) {
          let index;
          if (us === BLACK) {
            index = move3.to - 16;
          } else {
            index = move3.to + 16;
          }
          this._set(index, { type: PAWN, color: them });
        } else {
          this._set(move3.to, { type: move3.captured, color: them });
        }
      }
      if (move3.flags & (BITS.KSIDE_CASTLE | BITS.QSIDE_CASTLE)) {
        let castlingTo, castlingFrom;
        if (move3.flags & BITS.KSIDE_CASTLE) {
          castlingTo = move3.to + 1;
          castlingFrom = move3.to - 1;
        } else {
          castlingTo = move3.to - 2;
          castlingFrom = move3.to + 1;
        }
        this._movePiece(castlingFrom, castlingTo);
      }
      return move3;
    }
    pgn({ newline = "\n", maxWidth = 0 } = {}) {
      const result = [];
      let headerExists = false;
      for (const i in this._header) {
        const headerTag = this._header[i];
        if (headerTag)
          result.push(`[${i} "${this._header[i]}"]` + newline);
        headerExists = true;
      }
      if (headerExists && this._history.length) {
        result.push(newline);
      }
      const appendComment = (moveString2) => {
        const comment = this._comments[this.fen()];
        if (typeof comment !== "undefined") {
          const delimiter = moveString2.length > 0 ? " " : "";
          moveString2 = `${moveString2}${delimiter}{${comment}}`;
        }
        return moveString2;
      };
      const reversedHistory = [];
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      const moves = [];
      let moveString = "";
      if (reversedHistory.length === 0) {
        moves.push(appendComment(""));
      }
      while (reversedHistory.length > 0) {
        moveString = appendComment(moveString);
        const move3 = reversedHistory.pop();
        if (!move3) {
          break;
        }
        if (!this._history.length && move3.color === "b") {
          const prefix = `${this._moveNumber}. ...`;
          moveString = moveString ? `${moveString} ${prefix}` : prefix;
        } else if (move3.color === "w") {
          if (moveString.length) {
            moves.push(moveString);
          }
          moveString = this._moveNumber + ".";
        }
        moveString = moveString + " " + this._moveToSan(move3, this._moves({ legal: true }));
        this._makeMove(move3);
      }
      if (moveString.length) {
        moves.push(appendComment(moveString));
      }
      moves.push(this._header.Result || "*");
      if (maxWidth === 0) {
        return result.join("") + moves.join(" ");
      }
      const strip = function() {
        if (result.length > 0 && result[result.length - 1] === " ") {
          result.pop();
          return true;
        }
        return false;
      };
      const wrapComment = function(width, move3) {
        for (const token of move3.split(" ")) {
          if (!token) {
            continue;
          }
          if (width + token.length > maxWidth) {
            while (strip()) {
              width--;
            }
            result.push(newline);
            width = 0;
          }
          result.push(token);
          width += token.length;
          result.push(" ");
          width++;
        }
        if (strip()) {
          width--;
        }
        return width;
      };
      let currentWidth = 0;
      for (let i = 0; i < moves.length; i++) {
        if (currentWidth + moves[i].length > maxWidth) {
          if (moves[i].includes("{")) {
            currentWidth = wrapComment(currentWidth, moves[i]);
            continue;
          }
        }
        if (currentWidth + moves[i].length > maxWidth && i !== 0) {
          if (result[result.length - 1] === " ") {
            result.pop();
          }
          result.push(newline);
          currentWidth = 0;
        } else if (i !== 0) {
          result.push(" ");
          currentWidth++;
        }
        result.push(moves[i]);
        currentWidth += moves[i].length;
      }
      return result.join("");
    }
    /**
     * @deprecated Use `setHeader` and `getHeaders` instead. This method will return null header tags (which is not what you want)
     */
    header(...args) {
      for (let i = 0; i < args.length; i += 2) {
        if (typeof args[i] === "string" && typeof args[i + 1] === "string") {
          this._header[args[i]] = args[i + 1];
        }
      }
      return this._header;
    }
    // TODO: value validation per spec
    setHeader(key, value) {
      this._header[key] = value ?? SEVEN_TAG_ROSTER[key] ?? null;
      return this.getHeaders();
    }
    removeHeader(key) {
      if (key in this._header) {
        this._header[key] = SEVEN_TAG_ROSTER[key] || null;
        return true;
      }
      return false;
    }
    // return only non-null headers (omit placemarker nulls)
    getHeaders() {
      const nonNullHeaders = {};
      for (const [key, value] of Object.entries(this._header)) {
        if (value !== null) {
          nonNullHeaders[key] = value;
        }
      }
      return nonNullHeaders;
    }
    loadPgn(pgn2, { strict = false, newlineChar = "\r?\n" } = {}) {
      if (newlineChar !== "\r?\n") {
        pgn2 = pgn2.replace(new RegExp(newlineChar, "g"), "\n");
      }
      const parsedPgn = peg$parse(pgn2);
      this.reset();
      const headers = parsedPgn.headers;
      let fen = "";
      for (const key in headers) {
        if (key.toLowerCase() === "fen") {
          fen = headers[key];
        }
        this.header(key, headers[key]);
      }
      if (!strict) {
        if (fen) {
          this.load(fen, { preserveHeaders: true });
        }
      } else {
        if (headers["SetUp"] === "1") {
          if (!("FEN" in headers)) {
            throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
          }
          this.load(headers["FEN"], { preserveHeaders: true });
        }
      }
      let node2 = parsedPgn.root;
      while (node2) {
        if (node2.move) {
          const move3 = this._moveFromSan(node2.move, strict);
          if (move3 == null) {
            throw new Error(`Invalid move in PGN: ${node2.move}`);
          } else {
            this._makeMove(move3);
            this._incPositionCount();
          }
        }
        if (node2.comment !== void 0) {
          this._comments[this.fen()] = node2.comment;
        }
        node2 = node2.variations[0];
      }
      const result = parsedPgn.result;
      if (result && Object.keys(this._header).length && this._header["Result"] !== result) {
        this.setHeader("Result", result);
      }
    }
    /*
     * Convert a move from 0x88 coordinates to Standard Algebraic Notation
     * (SAN)
     *
     * @param {boolean} strict Use the strict SAN parser. It will throw errors
     * on overly disambiguated moves (see below):
     *
     * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
     * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
     * 4. ... Ne7 is technically the valid SAN
     */
    _moveToSan(move3, moves) {
      let output = "";
      if (move3.flags & BITS.KSIDE_CASTLE) {
        output = "O-O";
      } else if (move3.flags & BITS.QSIDE_CASTLE) {
        output = "O-O-O";
      } else if (move3.flags & BITS.NULL_MOVE) {
        return SAN_NULLMOVE;
      } else {
        if (move3.piece !== PAWN) {
          const disambiguator = getDisambiguator(move3, moves);
          output += move3.piece.toUpperCase() + disambiguator;
        }
        if (move3.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
          if (move3.piece === PAWN) {
            output += algebraic(move3.from)[0];
          }
          output += "x";
        }
        output += algebraic(move3.to);
        if (move3.promotion) {
          output += "=" + move3.promotion.toUpperCase();
        }
      }
      this._makeMove(move3);
      if (this.isCheck()) {
        if (this.isCheckmate()) {
          output += "#";
        } else {
          output += "+";
        }
      }
      this._undoMove();
      return output;
    }
    // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
    _moveFromSan(move3, strict = false) {
      let cleanMove = strippedSan(move3);
      if (!strict) {
        if (cleanMove === "0-0") {
          cleanMove = "O-O";
        } else if (cleanMove === "0-0-0") {
          cleanMove = "O-O-O";
        }
      }
      if (cleanMove == SAN_NULLMOVE) {
        const res = {
          color: this._turn,
          from: 0,
          to: 0,
          piece: "k",
          flags: BITS.NULL_MOVE
        };
        return res;
      }
      let pieceType = inferPieceType(cleanMove);
      let moves = this._moves({ legal: true, piece: pieceType });
      for (let i = 0, len = moves.length; i < len; i++) {
        if (cleanMove === strippedSan(this._moveToSan(moves[i], moves))) {
          return moves[i];
        }
      }
      if (strict) {
        return null;
      }
      let piece = void 0;
      let matches = void 0;
      let from = void 0;
      let to = void 0;
      let promotion = void 0;
      let overlyDisambiguated = false;
      matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/);
      if (matches) {
        piece = matches[1];
        from = matches[2];
        to = matches[3];
        promotion = matches[4];
        if (from.length == 1) {
          overlyDisambiguated = true;
        }
      } else {
        matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/);
        if (matches) {
          piece = matches[1];
          from = matches[2];
          to = matches[3];
          promotion = matches[4];
          if (from.length == 1) {
            overlyDisambiguated = true;
          }
        }
      }
      pieceType = inferPieceType(cleanMove);
      moves = this._moves({
        legal: true,
        piece: piece ? piece : pieceType
      });
      if (!to) {
        return null;
      }
      for (let i = 0, len = moves.length; i < len; i++) {
        if (!from) {
          if (cleanMove === strippedSan(this._moveToSan(moves[i], moves)).replace("x", "")) {
            return moves[i];
          }
        } else if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[from] == moves[i].from && Ox88[to] == moves[i].to && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
          return moves[i];
        } else if (overlyDisambiguated) {
          const square = algebraic(moves[i].from);
          if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[to] == moves[i].to && (from == square[0] || from == square[1]) && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
            return moves[i];
          }
        }
      }
      return null;
    }
    ascii() {
      let s = "   +------------------------+\n";
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (file(i) === 0) {
          s += " " + "87654321"[rank(i)] + " |";
        }
        if (this._board[i]) {
          const piece = this._board[i].type;
          const color = this._board[i].color;
          const symbol = color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
          s += " " + symbol + " ";
        } else {
          s += " . ";
        }
        if (i + 1 & 136) {
          s += "|\n";
          i += 8;
        }
      }
      s += "   +------------------------+\n";
      s += "     a  b  c  d  e  f  g  h";
      return s;
    }
    perft(depth) {
      const moves = this._moves({ legal: false });
      let nodes = 0;
      const color = this._turn;
      for (let i = 0, len = moves.length; i < len; i++) {
        this._makeMove(moves[i]);
        if (!this._isKingAttacked(color)) {
          if (depth - 1 > 0) {
            nodes += this.perft(depth - 1);
          } else {
            nodes++;
          }
        }
        this._undoMove();
      }
      return nodes;
    }
    setTurn(color) {
      if (this._turn == color) {
        return false;
      }
      this.move("--");
      return true;
    }
    turn() {
      return this._turn;
    }
    board() {
      const output = [];
      let row = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (this._board[i] == null) {
          row.push(null);
        } else {
          row.push({
            square: algebraic(i),
            type: this._board[i].type,
            color: this._board[i].color
          });
        }
        if (i + 1 & 136) {
          output.push(row);
          row = [];
          i += 8;
        }
      }
      return output;
    }
    squareColor(square) {
      if (square in Ox88) {
        const sq = Ox88[square];
        return (rank(sq) + file(sq)) % 2 === 0 ? "light" : "dark";
      }
      return null;
    }
    history({ verbose = false } = {}) {
      const reversedHistory = [];
      const moveHistory = [];
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      while (true) {
        const move3 = reversedHistory.pop();
        if (!move3) {
          break;
        }
        if (verbose) {
          moveHistory.push(new Move(this, move3));
        } else {
          moveHistory.push(this._moveToSan(move3, this._moves()));
        }
        this._makeMove(move3);
      }
      return moveHistory;
    }
    /*
     * Keeps track of position occurrence counts for the purpose of repetition
     * checking. Old positions are removed from the map if their counts are reduced to 0.
     */
    _getPositionCount(hash2) {
      return this._positionCount.get(hash2) ?? 0;
    }
    _incPositionCount() {
      this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
    }
    _decPositionCount(hash2) {
      const currentCount = this._positionCount.get(hash2) ?? 0;
      if (currentCount === 1) {
        this._positionCount.delete(hash2);
      } else {
        this._positionCount.set(hash2, currentCount - 1);
      }
    }
    _pruneComments() {
      const reversedHistory = [];
      const currentComments = {};
      const copyComment = (fen) => {
        if (fen in this._comments) {
          currentComments[fen] = this._comments[fen];
        }
      };
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      copyComment(this.fen());
      while (true) {
        const move3 = reversedHistory.pop();
        if (!move3) {
          break;
        }
        this._makeMove(move3);
        copyComment(this.fen());
      }
      this._comments = currentComments;
    }
    getComment() {
      return this._comments[this.fen()];
    }
    setComment(comment) {
      this._comments[this.fen()] = comment.replace("{", "[").replace("}", "]");
    }
    /**
     * @deprecated Renamed to `removeComment` for consistency
     */
    deleteComment() {
      return this.removeComment();
    }
    removeComment() {
      const comment = this._comments[this.fen()];
      delete this._comments[this.fen()];
      return comment;
    }
    getComments() {
      this._pruneComments();
      return Object.keys(this._comments).map((fen) => {
        return { fen, comment: this._comments[fen] };
      });
    }
    /**
     * @deprecated Renamed to `removeComments` for consistency
     */
    deleteComments() {
      return this.removeComments();
    }
    removeComments() {
      this._pruneComments();
      return Object.keys(this._comments).map((fen) => {
        const comment = this._comments[fen];
        delete this._comments[fen];
        return { fen, comment };
      });
    }
    setCastlingRights(color, rights) {
      for (const side of [KING, QUEEN]) {
        if (rights[side] !== void 0) {
          if (rights[side]) {
            this._castling[color] |= SIDES[side];
          } else {
            this._castling[color] &= ~SIDES[side];
          }
        }
      }
      this._updateCastlingRights();
      const result = this.getCastlingRights(color);
      return (rights[KING] === void 0 || rights[KING] === result[KING]) && (rights[QUEEN] === void 0 || rights[QUEEN] === result[QUEEN]);
    }
    getCastlingRights(color) {
      return {
        [KING]: (this._castling[color] & SIDES[KING]) !== 0,
        [QUEEN]: (this._castling[color] & SIDES[QUEEN]) !== 0
      };
    }
    moveNumber() {
      return this._moveNumber;
    }
  };

  // work/build/node_modules/@lichess-org/chessground/dist/types.js
  var colors = ["white", "black"];
  var files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  var ranks = ["1", "2", "3", "4", "5", "6", "7", "8"];

  // work/build/node_modules/@lichess-org/chessground/dist/util.js
  var invRanks = [...ranks].reverse();
  var allKeys = files.flatMap((f) => ranks.map((r) => f + r));
  var pos2key = (pos) => pos.every((x) => x >= 0 && x <= 7) ? allKeys[8 * pos[0] + pos[1]] : void 0;
  var pos2keyUnsafe = (pos) => pos2key(pos);
  var key2pos = (k) => [k.charCodeAt(0) - 97, k.charCodeAt(1) - 49];
  var allPos = allKeys.map(key2pos);
  var allPosAndKey = allKeys.map((key, i) => ({ key, pos: allPos[i] }));
  function memo(f) {
    let v;
    const ret = () => {
      if (v === void 0)
        v = f();
      return v;
    };
    ret.clear = () => {
      v = void 0;
    };
    return ret;
  }
  var timer = () => {
    let startAt;
    return {
      start() {
        startAt = performance.now();
      },
      cancel() {
        startAt = void 0;
      },
      stop() {
        if (!startAt)
          return 0;
        const time = performance.now() - startAt;
        startAt = void 0;
        return time;
      }
    };
  };
  var opposite = (c) => c === "white" ? "black" : "white";
  var distanceSq = (pos1, pos2) => (pos1[0] - pos2[0]) ** 2 + (pos1[1] - pos2[1]) ** 2;
  var samePiece = (p1, p2) => p1.role === p2.role && p1.color === p2.color;
  var samePos = (p1, p2) => p1[0] === p2[0] && p1[1] === p2[1];
  var posToTranslate = (bounds) => (pos, asWhite) => [
    (asWhite ? pos[0] : 7 - pos[0]) * bounds.width / 8,
    (asWhite ? 7 - pos[1] : pos[1]) * bounds.height / 8
  ];
  var translate = (el, pos) => {
    el.style.transform = `translate(${pos[0]}px,${pos[1]}px)`;
  };
  var translateAndScale = (el, pos, scale2 = 1) => {
    el.style.transform = `translate(${pos[0]}px,${pos[1]}px) scale(${scale2})`;
  };
  var setVisible = (el, v) => {
    el.style.display = v ? "" : "none";
  };
  var eventPosition = (e) => {
    if (e.clientX || e.clientX === 0)
      return [e.clientX, e.clientY];
    if (e.targetTouches?.[0])
      return [e.targetTouches[0].clientX, e.targetTouches[0].clientY];
    return void 0;
  };
  var isFireMac = memo(() => !("ontouchstart" in window) && ["macintosh", "firefox"].every((x) => navigator.userAgent.toLowerCase().includes(x)));
  var isRightButton = (e) => e.button === 2 && !(e.ctrlKey && isFireMac());
  var createEl = (tagName, className) => {
    const el = document.createElement(tagName);
    if (className)
      el.className = className;
    return el;
  };
  function computeSquareCenter(key, asWhite, bounds) {
    const pos = key2pos(key);
    if (!asWhite) {
      pos[0] = 7 - pos[0];
      pos[1] = 7 - pos[1];
    }
    return [
      bounds.left + bounds.width * pos[0] / 8 + bounds.width / 16,
      bounds.top + bounds.height * (7 - pos[1]) / 8 + bounds.height / 16
    ];
  }
  var diff = (a, b) => Math.abs(a - b);
  var knightDir = (x1, y1, x2, y2) => diff(x1, x2) * diff(y1, y2) === 2;
  var rookDir = (x1, y1, x2, y2) => x1 === x2 !== (y1 === y2);
  var bishopDir = (x1, y1, x2, y2) => diff(x1, x2) === diff(y1, y2) && x1 !== x2;
  var queenDir = (x1, y1, x2, y2) => rookDir(x1, y1, x2, y2) || bishopDir(x1, y1, x2, y2);
  var kingDirNonCastling = (x1, y1, x2, y2) => Math.max(diff(x1, x2), diff(y1, y2)) === 1;
  var pawnDirAdvance = (x1, y1, x2, y2, isDirectionUp) => {
    const step2 = isDirectionUp ? 1 : -1;
    return x1 === x2 && (y2 === y1 + step2 || // allow 2 squares from first two ranks, for horde
    y2 === y1 + 2 * step2 && (isDirectionUp ? y1 <= 1 : y1 >= 6));
  };
  var squaresBetween = (x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    if (dx && dy && Math.abs(dx) !== Math.abs(dy))
      return [];
    const stepX = Math.sign(dx), stepY = Math.sign(dy);
    const squares = [];
    let x = x1 + stepX, y = y1 + stepY;
    while (x !== x2 || y !== y2) {
      squares.push([x, y]);
      x += stepX;
      y += stepY;
    }
    return squares.map(pos2key).filter((k) => k !== void 0);
  };

  // work/build/node_modules/@lichess-org/chessground/dist/anim.js
  var anim = (mutation, state) => state.animation.enabled ? animate(mutation, state) : render(mutation, state);
  function render(mutation, state) {
    const result = mutation(state);
    state.dom.redraw();
    return result;
  }
  var makePiece = (key, piece) => ({
    key,
    pos: key2pos(key),
    piece
  });
  var closer = (piece, pieces) => pieces.sort((p1, p2) => distanceSq(piece.pos, p1.pos) - distanceSq(piece.pos, p2.pos))[0];
  function computePlan(prevPieces, current) {
    const anims = /* @__PURE__ */ new Map(), animedOrigs = [], fadings = /* @__PURE__ */ new Map(), missings = [], news = [], prePieces = /* @__PURE__ */ new Map();
    let curP, preP, vector;
    for (const [k, p] of prevPieces) {
      prePieces.set(k, makePiece(k, p));
    }
    for (const key of allKeys) {
      curP = current.pieces.get(key);
      preP = prePieces.get(key);
      if (curP) {
        if (preP) {
          if (!samePiece(curP, preP.piece)) {
            missings.push(preP);
            news.push(makePiece(key, curP));
          }
        } else
          news.push(makePiece(key, curP));
      } else if (preP)
        missings.push(preP);
    }
    for (const newP of news) {
      preP = closer(newP, missings.filter((p) => samePiece(newP.piece, p.piece)));
      if (preP) {
        vector = [preP.pos[0] - newP.pos[0], preP.pos[1] - newP.pos[1]];
        anims.set(newP.key, vector.concat(vector));
        animedOrigs.push(preP.key);
      }
    }
    for (const p of missings) {
      if (!animedOrigs.includes(p.key))
        fadings.set(p.key, p.piece);
    }
    return {
      anims,
      fadings
    };
  }
  function step(state, now2) {
    const cur = state.animation.current;
    if (cur === void 0) {
      if (!state.dom.destroyed)
        state.dom.redrawNow();
      return;
    }
    const rest = 1 - (now2 - cur.start) * cur.frequency;
    if (rest <= 0) {
      state.animation.current = void 0;
      state.dom.redrawNow();
    } else {
      const ease = easing(rest);
      for (const cfg of cur.plan.anims.values()) {
        cfg[2] = cfg[0] * ease;
        cfg[3] = cfg[1] * ease;
      }
      state.dom.redrawNow(true);
      requestAnimationFrame((now3 = performance.now()) => step(state, now3));
    }
  }
  function animate(mutation, state) {
    const prevPieces = new Map(state.pieces);
    const result = mutation(state);
    const plan = computePlan(prevPieces, state);
    if (plan.anims.size || plan.fadings.size) {
      const alreadyRunning = state.animation.current && state.animation.current.start;
      state.animation.current = {
        start: performance.now(),
        frequency: 1 / state.animation.duration,
        plan
      };
      if (!alreadyRunning)
        step(state, performance.now());
    } else {
      state.dom.redraw();
    }
    return result;
  }
  var easing = (t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

  // work/build/node_modules/@lichess-org/chessground/dist/premove.js
  var pawn = (ctx) => diff(ctx.orig.pos[0], ctx.dest.pos[0]) <= 1 && (diff(ctx.orig.pos[0], ctx.dest.pos[0]) === 1 ? ctx.dest.pos[1] === ctx.orig.pos[1] + (ctx.color === "white" ? 1 : -1) : pawnDirAdvance(...ctx.orig.pos, ...ctx.dest.pos, ctx.color === "white"));
  var knight = (ctx) => knightDir(...ctx.orig.pos, ...ctx.dest.pos);
  var bishop = (ctx) => bishopDir(...ctx.orig.pos, ...ctx.dest.pos);
  var rook = (ctx) => rookDir(...ctx.orig.pos, ...ctx.dest.pos);
  var queen = (ctx) => bishop(ctx) || rook(ctx);
  var king = (ctx) => kingDirNonCastling(...ctx.orig.pos, ...ctx.dest.pos) || ctx.orig.pos[1] === ctx.dest.pos[1] && ctx.orig.pos[1] === (ctx.color === "white" ? 0 : 7) && (ctx.orig.pos[0] === 4 && (ctx.dest.pos[0] === 2 && ctx.rookFilesFriendlies.includes(0) || ctx.dest.pos[0] === 6 && ctx.rookFilesFriendlies.includes(7)) || ctx.rookFilesFriendlies.includes(ctx.dest.pos[0]));
  var mobilityByRole = { pawn, knight, bishop, rook, queen, king };
  function premove(state, key) {
    const pieces = state.pieces;
    const piece = pieces.get(key);
    if (!piece || piece.color === state.turnColor)
      return [];
    const color = piece.color, friendlies = new Map([...pieces].filter(([_, p]) => p.color === color)), enemies = new Map([...pieces].filter(([_, p]) => p.color === opposite(color))), orig = { key, pos: key2pos(key) }, mobility = (ctx) => mobilityByRole[piece.role](ctx) && state.premovable.additionalPremoveRequirements(ctx), partialCtx = {
      orig,
      role: piece.role,
      allPieces: pieces,
      friendlies,
      enemies,
      color,
      rookFilesFriendlies: Array.from(pieces).filter(([k, p]) => k[1] === (color === "white" ? "1" : "8") && p.color === color && p.role === "rook").map(([k]) => key2pos(k)[0]),
      lastMove: state.lastMove
    };
    return allPosAndKey.filter((dest) => mobility({ ...partialCtx, dest })).map((pk) => pk.key);
  }

  // work/build/node_modules/@lichess-org/chessground/dist/board.js
  function callUserFunction(f, ...args) {
    if (f)
      setTimeout(() => f(...args), 1);
  }
  function toggleOrientation(state) {
    state.orientation = opposite(state.orientation);
    state.animation.current = state.draggable.current = state.selected = void 0;
  }
  function setPieces(state, pieces) {
    for (const [key, piece] of pieces) {
      if (piece)
        state.pieces.set(key, piece);
      else
        state.pieces.delete(key);
    }
  }
  function setCheck(state, color) {
    state.check = void 0;
    if (color === true)
      color = state.turnColor;
    if (color)
      for (const [k, p] of state.pieces) {
        if (p.role === "king" && p.color === color) {
          state.check = k;
        }
      }
  }
  function setPremove(state, orig, dest, meta) {
    unsetPredrop(state);
    state.premovable.current = [orig, dest];
    callUserFunction(state.premovable.events.set, orig, dest, meta);
  }
  function unsetPremove(state) {
    if (state.premovable.current) {
      state.premovable.current = void 0;
      callUserFunction(state.premovable.events.unset);
    }
  }
  function setPredrop(state, role, key) {
    unsetPremove(state);
    state.predroppable.current = { role, key };
    callUserFunction(state.predroppable.events.set, role, key);
  }
  function unsetPredrop(state) {
    const pd = state.predroppable;
    if (pd.current) {
      pd.current = void 0;
      callUserFunction(pd.events.unset);
    }
  }
  function tryAutoCastle(state, orig, dest) {
    if (!state.autoCastle)
      return false;
    const king2 = state.pieces.get(orig);
    if (!king2 || king2.role !== "king")
      return false;
    const origPos = key2pos(orig);
    const destPos = key2pos(dest);
    if (origPos[1] !== 0 && origPos[1] !== 7 || origPos[1] !== destPos[1])
      return false;
    if (origPos[0] === 4 && !state.pieces.has(dest)) {
      if (destPos[0] === 6)
        dest = pos2keyUnsafe([7, destPos[1]]);
      else if (destPos[0] === 2)
        dest = pos2keyUnsafe([0, destPos[1]]);
    }
    const rook2 = state.pieces.get(dest);
    if (!rook2 || rook2.color !== king2.color || rook2.role !== "rook")
      return false;
    state.pieces.delete(orig);
    state.pieces.delete(dest);
    if (origPos[0] < destPos[0]) {
      state.pieces.set(pos2keyUnsafe([6, destPos[1]]), king2);
      state.pieces.set(pos2keyUnsafe([5, destPos[1]]), rook2);
    } else {
      state.pieces.set(pos2keyUnsafe([2, destPos[1]]), king2);
      state.pieces.set(pos2keyUnsafe([3, destPos[1]]), rook2);
    }
    return true;
  }
  function tryEnPassant(state, orig, dest) {
    const origPiece = state.pieces.get(orig);
    if (!origPiece || origPiece.role !== "pawn")
      return void 0;
    const origPos = key2pos(orig);
    const destPos = key2pos(dest);
    if (origPos[0] === destPos[0])
      return void 0;
    if (state.pieces.has(dest))
      return void 0;
    const captureKey = pos2key([destPos[0], origPos[1]]);
    if (!captureKey)
      return void 0;
    const captured = state.pieces.get(captureKey);
    if (!captured || captured.color === origPiece.color || captured.role !== "pawn")
      return void 0;
    state.pieces.delete(captureKey);
    return captured;
  }
  function baseMove(state, orig, dest) {
    const origPiece = state.pieces.get(orig), destPiece = state.pieces.get(dest);
    if (orig === dest || !origPiece)
      return false;
    const captured = destPiece && destPiece.color !== origPiece.color ? destPiece : tryEnPassant(state, orig, dest);
    if (dest === state.selected)
      unselect(state);
    callUserFunction(state.events.move, orig, dest, captured);
    if (!tryAutoCastle(state, orig, dest)) {
      state.pieces.set(dest, origPiece);
      state.pieces.delete(orig);
    }
    state.lastMove = [orig, dest];
    state.check = void 0;
    callUserFunction(state.events.change);
    return captured || true;
  }
  function baseNewPiece(state, piece, key, force) {
    if (state.pieces.has(key)) {
      if (force)
        state.pieces.delete(key);
      else
        return false;
    }
    callUserFunction(state.events.dropNewPiece, piece, key);
    state.pieces.set(key, piece);
    state.lastMove = [key];
    state.check = void 0;
    callUserFunction(state.events.change);
    state.movable.dests = void 0;
    state.turnColor = opposite(state.turnColor);
    return true;
  }
  function baseUserMove(state, orig, dest) {
    const result = baseMove(state, orig, dest);
    if (result) {
      state.movable.dests = void 0;
      state.turnColor = opposite(state.turnColor);
      state.animation.current = void 0;
    }
    return result;
  }
  function userMove(state, orig, dest) {
    if (canMove(state, orig, dest)) {
      const result = baseUserMove(state, orig, dest);
      if (result) {
        const holdTime = state.hold.stop();
        unselect(state);
        const metadata = {
          premove: false,
          ctrlKey: state.stats.ctrlKey,
          holdTime
        };
        if (result !== true)
          metadata.captured = result;
        callUserFunction(state.movable.events.after, orig, dest, metadata);
        return true;
      }
    } else if (canPremove(state, orig, dest)) {
      setPremove(state, orig, dest, {
        ctrlKey: state.stats.ctrlKey
      });
      unselect(state);
      return true;
    }
    unselect(state);
    return false;
  }
  function dropNewPiece(state, orig, dest, force) {
    const piece = state.pieces.get(orig);
    if (piece && (canDrop(state, orig, dest) || force)) {
      state.pieces.delete(orig);
      baseNewPiece(state, piece, dest, force);
      callUserFunction(state.movable.events.afterNewPiece, piece.role, dest, {
        premove: false,
        predrop: false
      });
    } else if (piece && canPredrop(state, orig, dest)) {
      setPredrop(state, piece.role, dest);
    } else {
      unsetPremove(state);
      unsetPredrop(state);
    }
    state.pieces.delete(orig);
    unselect(state);
  }
  function selectSquare(state, key, force) {
    callUserFunction(state.events.select, key);
    if (state.selected) {
      if (state.selected === key && !state.draggable.enabled) {
        unselect(state);
        state.hold.cancel();
        return;
      } else if ((state.selectable.enabled || force) && state.selected !== key) {
        if (userMove(state, state.selected, key)) {
          state.stats.dragged = false;
          return;
        }
      }
    }
    if ((state.selectable.enabled || state.draggable.enabled) && (isMovable(state, key) || isPremovable(state, key))) {
      setSelected(state, key);
      state.hold.start();
    }
  }
  function setSelected(state, key) {
    state.selected = key;
    if (!isPremovable(state, key))
      state.premovable.dests = void 0;
    else if (!state.premovable.customDests)
      state.premovable.dests = premove(state, key);
  }
  function unselect(state) {
    state.selected = void 0;
    state.premovable.dests = void 0;
    state.hold.cancel();
  }
  function isMovable(state, orig) {
    const piece = state.pieces.get(orig);
    return !!piece && (state.movable.color === "both" || state.movable.color === piece.color && state.turnColor === piece.color);
  }
  var canMove = (state, orig, dest) => orig !== dest && isMovable(state, orig) && (state.movable.free || !!state.movable.dests?.get(orig)?.includes(dest));
  function canDrop(state, orig, dest) {
    const piece = state.pieces.get(orig);
    return !!piece && (orig === dest || !state.pieces.has(dest)) && (state.movable.color === "both" || state.movable.color === piece.color && state.turnColor === piece.color);
  }
  function isPremovable(state, orig) {
    const piece = state.pieces.get(orig);
    return !!piece && state.premovable.enabled && state.movable.color === piece.color && state.turnColor !== piece.color;
  }
  var canPremove = (state, orig, dest) => orig !== dest && isPremovable(state, orig) && (state.premovable.customDests?.get(orig) ?? premove(state, orig)).includes(dest);
  function canPredrop(state, orig, dest) {
    const piece = state.pieces.get(orig);
    const destPiece = state.pieces.get(dest);
    return !!piece && (!destPiece || destPiece.color !== state.movable.color) && state.predroppable.enabled && (piece.role !== "pawn" || dest[1] !== "1" && dest[1] !== "8") && state.movable.color === piece.color && state.turnColor !== piece.color;
  }
  function isDraggable(state, orig) {
    const piece = state.pieces.get(orig);
    return !!piece && state.draggable.enabled && (state.movable.color === "both" || state.movable.color === piece.color && (state.turnColor === piece.color || state.premovable.enabled));
  }
  function playPremove(state) {
    const move3 = state.premovable.current;
    if (!move3)
      return false;
    const orig = move3[0], dest = move3[1];
    let success = false;
    if (canMove(state, orig, dest)) {
      const result = baseUserMove(state, orig, dest);
      if (result) {
        const metadata = { premove: true };
        if (result !== true)
          metadata.captured = result;
        callUserFunction(state.movable.events.after, orig, dest, metadata);
        success = true;
      }
    }
    unsetPremove(state);
    return success;
  }
  function playPredrop(state, validate) {
    const drop2 = state.predroppable.current;
    let success = false;
    if (!drop2)
      return false;
    if (validate(drop2)) {
      const piece = {
        role: drop2.role,
        color: state.movable.color
      };
      if (baseNewPiece(state, piece, drop2.key)) {
        callUserFunction(state.movable.events.afterNewPiece, drop2.role, drop2.key, {
          premove: false,
          predrop: true
        });
        success = true;
      }
    }
    unsetPredrop(state);
    return success;
  }
  function cancelMove(state) {
    unsetPremove(state);
    unsetPredrop(state);
    unselect(state);
  }
  function stop(state) {
    state.movable.color = state.movable.dests = state.animation.current = void 0;
    cancelMove(state);
  }
  function getKeyAtDomPos(pos, asWhite, bounds) {
    let file2 = Math.floor(8 * (pos[0] - bounds.left) / bounds.width);
    if (!asWhite)
      file2 = 7 - file2;
    let rank2 = 7 - Math.floor(8 * (pos[1] - bounds.top) / bounds.height);
    if (!asWhite)
      rank2 = 7 - rank2;
    return file2 >= 0 && file2 < 8 && rank2 >= 0 && rank2 < 8 ? pos2key([file2, rank2]) : void 0;
  }
  function getSnappedKeyAtDomPos(orig, pos, asWhite, bounds) {
    const origPos = key2pos(orig);
    const validSnapPos = allPos.filter((pos2) => samePos(origPos, pos2) || queenDir(origPos[0], origPos[1], pos2[0], pos2[1]) || knightDir(origPos[0], origPos[1], pos2[0], pos2[1]));
    const validSnapCenters = validSnapPos.map((pos2) => computeSquareCenter(pos2keyUnsafe(pos2), asWhite, bounds));
    const validSnapDistances = validSnapCenters.map((pos2) => distanceSq(pos, pos2));
    const [, closestSnapIndex] = validSnapDistances.reduce((a, b, index) => a[0] < b ? a : [b, index], [validSnapDistances[0], 0]);
    return pos2key(validSnapPos[closestSnapIndex]);
  }
  var whitePov = (s) => s.orientation === "white";

  // work/build/node_modules/@lichess-org/chessground/dist/fen.js
  var initial = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
  var roles = {
    p: "pawn",
    r: "rook",
    n: "knight",
    b: "bishop",
    q: "queen",
    k: "king"
  };
  var letters = {
    pawn: "p",
    rook: "r",
    knight: "n",
    bishop: "b",
    queen: "q",
    king: "k"
  };
  function read(fen) {
    if (fen === "start")
      fen = initial;
    const pieces = /* @__PURE__ */ new Map();
    let row = 7, col = 0;
    for (const c of fen) {
      switch (c) {
        case " ":
        case "[":
          return pieces;
        case "/":
          --row;
          if (row < 0)
            return pieces;
          col = 0;
          break;
        case "~": {
          const k = pos2key([col - 1, row]);
          const piece = k && pieces.get(k);
          if (piece)
            piece.promoted = true;
          break;
        }
        default: {
          const nb = c.charCodeAt(0);
          if (nb < 57)
            col += nb - 48;
          else {
            const role = c.toLowerCase();
            const key = pos2key([col, row]);
            if (key)
              pieces.set(key, {
                role: roles[role],
                color: c === role ? "black" : "white"
              });
            ++col;
          }
        }
      }
    }
    return pieces;
  }
  function write(pieces) {
    return invRanks.map((y) => files.map((x) => {
      const piece = pieces.get(x + y);
      if (piece) {
        let p = letters[piece.role];
        if (piece.color === "white")
          p = p.toUpperCase();
        if (piece.promoted)
          p += "~";
        return p;
      } else
        return "1";
    }).join("")).join("/").replace(/1{2,}/g, (s) => s.length.toString());
  }

  // work/build/node_modules/@lichess-org/chessground/dist/config.js
  function applyAnimation(state, config) {
    if (config.animation) {
      deepMerge(state.animation, config.animation);
      if ((state.animation.duration || 0) < 70)
        state.animation.enabled = false;
    }
  }
  function configure(state, config) {
    if (config.movable?.dests)
      state.movable.dests = void 0;
    if (config.drawable?.autoShapes)
      state.drawable.autoShapes = [];
    deepMerge(state, config);
    if (config.fen) {
      state.pieces = read(config.fen);
      state.drawable.shapes = config.drawable?.shapes || [];
    }
    if ("check" in config)
      setCheck(state, config.check || false);
    if ("lastMove" in config && !config.lastMove)
      state.lastMove = void 0;
    else if (config.lastMove)
      state.lastMove = config.lastMove;
    if (state.selected)
      setSelected(state, state.selected);
    applyAnimation(state, config);
    if (!state.movable.rookCastle && state.movable.dests) {
      const rank2 = state.movable.color === "white" ? "1" : "8", kingStartPos = "e" + rank2, dests = state.movable.dests.get(kingStartPos), king2 = state.pieces.get(kingStartPos);
      if (!dests || !king2 || king2.role !== "king")
        return;
      state.movable.dests.set(kingStartPos, dests.filter((d) => !(d === "a" + rank2 && dests.includes("c" + rank2)) && !(d === "h" + rank2 && dests.includes("g" + rank2))));
    }
  }
  function deepMerge(base, extend) {
    for (const key in extend) {
      if (key === "__proto__" || key === "constructor" || !Object.prototype.hasOwnProperty.call(extend, key))
        continue;
      if (Object.prototype.hasOwnProperty.call(base, key) && isPlainObject(base[key]) && isPlainObject(extend[key]))
        deepMerge(base[key], extend[key]);
      else
        base[key] = extend[key];
    }
  }
  function isPlainObject(o) {
    if (typeof o !== "object" || o === null)
      return false;
    const proto = Object.getPrototypeOf(o);
    return proto === Object.prototype || proto === null;
  }

  // work/build/node_modules/@lichess-org/chessground/dist/draw.js
  var brushes = ["green", "red", "blue", "yellow"];
  function start(state, e) {
    if (e.touches && e.touches.length > 1)
      return;
    e.stopPropagation();
    e.preventDefault();
    if (e.ctrlKey) {
      unselect(state);
    } else {
      cancelMove(state);
    }
    const pos = eventPosition(e), orig = getKeyAtDomPos(pos, whitePov(state), state.dom.bounds());
    if (!orig)
      return;
    state.drawable.current = {
      orig,
      pos,
      brush: eventBrush(e),
      snapToValidMove: state.drawable.defaultSnapToValidMove
    };
    processDraw(state);
  }
  function processDraw(state) {
    requestAnimationFrame(() => {
      const cur = state.drawable.current;
      if (cur) {
        const keyAtDomPos = getKeyAtDomPos(cur.pos, whitePov(state), state.dom.bounds());
        if (!keyAtDomPos) {
          cur.snapToValidMove = false;
        }
        const mouseSq = cur.snapToValidMove ? getSnappedKeyAtDomPos(cur.orig, cur.pos, whitePov(state), state.dom.bounds()) : keyAtDomPos;
        if (mouseSq !== cur.mouseSq) {
          cur.mouseSq = mouseSq;
          cur.dest = mouseSq !== cur.orig ? mouseSq : void 0;
          state.dom.redrawNow();
        }
        processDraw(state);
      }
    });
  }
  function move(state, e) {
    if (state.drawable.current)
      state.drawable.current.pos = eventPosition(e);
  }
  function end(state) {
    const cur = state.drawable.current;
    if (cur) {
      if (cur.mouseSq)
        addShape(state.drawable, cur);
      cancel(state);
    }
  }
  function cancel(state) {
    if (state.drawable.current) {
      state.drawable.current = void 0;
      state.dom.redraw();
    }
  }
  function clear(state) {
    if (state.drawable.shapes.length) {
      state.drawable.shapes = [];
      state.dom.redraw();
      onChange(state.drawable);
    }
  }
  var sameEndpoints = (s1, s2) => s1.orig === s2.orig && s1.dest === s2.dest;
  var sameColor = (s1, s2) => s1.brush === s2.brush;
  function eventBrush(e) {
    const modA = (e.shiftKey || e.ctrlKey) && isRightButton(e);
    const modB = e.altKey || e.metaKey || e.getModifierState?.("AltGraph");
    return brushes[(modA ? 1 : 0) + (modB ? 2 : 0)];
  }
  function addShape(drawable, cur) {
    const similar = drawable.shapes.find((s) => sameEndpoints(s, cur));
    if (similar)
      drawable.shapes = drawable.shapes.filter((s) => !sameEndpoints(s, cur));
    if (!similar || !sameColor(similar, cur))
      drawable.shapes.push({
        orig: cur.orig,
        dest: cur.dest,
        brush: cur.brush
      });
    onChange(drawable);
  }
  function onChange(drawable) {
    if (drawable.onChange)
      drawable.onChange(drawable.shapes);
  }

  // work/build/node_modules/@lichess-org/chessground/dist/drag.js
  function start2(s, e) {
    if (!(s.trustAllEvents || e.isTrusted))
      return;
    if (e.buttons !== void 0 && e.buttons > 1)
      return;
    if (e.touches && e.touches.length > 1)
      return;
    const bounds = s.dom.bounds(), position = eventPosition(e), orig = getKeyAtDomPos(position, whitePov(s), bounds);
    if (!orig)
      return;
    const piece = s.pieces.get(orig);
    const previouslySelected = s.selected;
    if (!previouslySelected && s.drawable.enabled && (s.drawable.eraseOnMovablePieceClick || !piece || piece.color !== s.turnColor))
      clear(s);
    if (e.cancelable !== false && (!e.touches || s.blockTouchScroll || piece || previouslySelected || pieceCloseTo(s, position)))
      e.preventDefault();
    else if (e.touches)
      return;
    const hadPremove = !!s.premovable.current;
    const hadPredrop = !!s.predroppable.current;
    s.stats.ctrlKey = e.ctrlKey;
    if (s.selected && canMove(s, s.selected, orig)) {
      anim((state) => selectSquare(state, orig), s);
    } else {
      selectSquare(s, orig);
    }
    const stillSelected = s.selected === orig;
    const element = pieceElementByKey(s, orig);
    if (piece && element && stillSelected && isDraggable(s, orig)) {
      s.draggable.current = {
        orig,
        piece,
        origPos: position,
        pos: position,
        started: s.draggable.autoDistance && s.stats.dragged,
        element,
        previouslySelected,
        originTarget: e.target,
        keyHasChanged: false
      };
      element.cgDragging = true;
      element.classList.add("dragging");
      const ghost = s.dom.elements.ghost;
      if (ghost) {
        ghost.className = `ghost ${piece.color} ${piece.role}`;
        translate(ghost, posToTranslate(bounds)(key2pos(orig), whitePov(s)));
        setVisible(ghost, true);
      }
      processDrag(s);
    } else {
      if (hadPremove)
        unsetPremove(s);
      if (hadPredrop)
        unsetPredrop(s);
    }
    s.dom.redraw();
  }
  function pieceCloseTo(s, pos) {
    const asWhite = whitePov(s), bounds = s.dom.bounds(), radiusSq = Math.pow(s.touchIgnoreRadius * bounds.width / 16, 2) * 2;
    for (const key of s.pieces.keys()) {
      const center = computeSquareCenter(key, asWhite, bounds);
      if (distanceSq(center, pos) <= radiusSq)
        return true;
    }
    return false;
  }
  function dragNewPiece(s, piece, e, force) {
    const key = "a0";
    s.pieces.set(key, piece);
    s.dom.redraw();
    const position = eventPosition(e);
    s.draggable.current = {
      orig: key,
      piece,
      origPos: position,
      pos: position,
      started: true,
      element: () => pieceElementByKey(s, key),
      originTarget: e.target,
      newPiece: true,
      force: !!force,
      keyHasChanged: false
    };
    processDrag(s);
  }
  function processDrag(s) {
    requestAnimationFrame(() => {
      const cur = s.draggable.current;
      if (!cur)
        return;
      if (s.animation.current?.plan.anims.has(cur.orig))
        s.animation.current = void 0;
      const origPiece = s.pieces.get(cur.orig);
      if (!origPiece || !samePiece(origPiece, cur.piece))
        cancel2(s);
      else {
        if (!cur.started && distanceSq(cur.pos, cur.origPos) >= Math.pow(s.draggable.distance, 2))
          cur.started = true;
        if (cur.started) {
          if (typeof cur.element === "function") {
            const found = cur.element();
            if (!found)
              return;
            found.cgDragging = true;
            found.classList.add("dragging");
            cur.element = found;
          }
          const bounds = s.dom.bounds();
          translate(cur.element, [
            cur.pos[0] - bounds.left - bounds.width / 16,
            cur.pos[1] - bounds.top - bounds.height / 16
          ]);
          if (s.jsHover)
            handleJsHover(s, cur);
          else
            cur.keyHasChanged || (cur.keyHasChanged = cur.orig !== getKeyAtDomPos(cur.pos, whitePov(s), bounds));
        }
      }
      processDrag(s);
    });
  }
  function handleJsHover(s, cur) {
    const hoveredKey = getKeyAtDomPos(cur.pos, whitePov(s), s.dom.bounds());
    if (cur.orig !== hoveredKey) {
      cur.keyHasChanged = true;
      if (hoveredKey) {
        const isValidMove = s.movable.dests?.get(cur.orig)?.includes(hoveredKey) ?? s.premovable.dests?.includes(hoveredKey);
        if (isValidMove) {
          const hoveredValidDestSquare = s.dom.elements.board.querySelector(`.move-dest[data-key="${hoveredKey}"], .premove-dest[data-key="${hoveredKey}"]`);
          if (hoveredValidDestSquare && !hoveredValidDestSquare.classList.contains("hover")) {
            resetHoverState(s);
            hoveredValidDestSquare.classList.add("hover");
          }
        } else {
          resetHoverState(s);
        }
      }
    } else {
      resetHoverState(s);
    }
  }
  function resetHoverState(s) {
    const squares = s.dom.elements.board.querySelectorAll(`.move-dest, .premove-dest`);
    if (squares.length > 0) {
      squares.forEach((sq) => sq.classList.remove("hover"));
    }
  }
  function move2(s, e) {
    if (s.draggable.current && (!e.touches || e.touches.length < 2)) {
      s.draggable.current.pos = eventPosition(e);
    }
  }
  function end2(s, e) {
    const cur = s.draggable.current;
    if (!cur)
      return;
    if (e.type === "touchend" && e.cancelable !== false)
      e.preventDefault();
    if (e.type === "touchend" && cur.originTarget !== e.target && !cur.newPiece) {
      s.draggable.current = void 0;
      return;
    }
    unsetPremove(s);
    unsetPredrop(s);
    const eventPos = eventPosition(e) || cur.pos;
    const dest = getKeyAtDomPos(eventPos, whitePov(s), s.dom.bounds());
    if (dest && cur.started && cur.orig !== dest) {
      if (cur.newPiece)
        dropNewPiece(s, cur.orig, dest, cur.force);
      else {
        s.stats.ctrlKey = e.ctrlKey;
        if (userMove(s, cur.orig, dest))
          s.stats.dragged = true;
      }
    } else if (cur.newPiece) {
      s.pieces.delete(cur.orig);
    } else if (s.draggable.deleteOnDropOff && !dest) {
      s.pieces.delete(cur.orig);
      callUserFunction(s.events.change);
    }
    if ((cur.orig === cur.previouslySelected || cur.keyHasChanged) && (cur.orig === dest || !dest))
      unselect(s);
    else if (!s.selectable.enabled)
      unselect(s);
    removeDragElements(s);
    s.draggable.current = void 0;
    s.dom.redraw();
  }
  function cancel2(s) {
    const cur = s.draggable.current;
    if (cur) {
      if (cur.newPiece)
        s.pieces.delete(cur.orig);
      s.draggable.current = void 0;
      unselect(s);
      removeDragElements(s);
      s.dom.redraw();
    }
  }
  function removeDragElements(s) {
    const e = s.dom.elements;
    if (e.ghost)
      setVisible(e.ghost, false);
  }
  function pieceElementByKey(s, key) {
    let el = s.dom.elements.board.firstChild;
    while (el) {
      if (el.cgKey === key && el.tagName === "PIECE")
        return el;
      el = el.nextSibling;
    }
    return void 0;
  }

  // work/build/node_modules/@lichess-org/chessground/dist/explosion.js
  function explosion(state, keys2) {
    state.exploding = { stage: 1, keys: keys2 };
    state.dom.redraw();
    setTimeout(() => {
      setStage(state, 2);
      setTimeout(() => setStage(state, void 0), 120);
    }, 120);
  }
  function setStage(state, stage) {
    if (state.exploding) {
      if (stage)
        state.exploding.stage = stage;
      else
        state.exploding = void 0;
      state.dom.redraw();
    }
  }

  // work/build/node_modules/@lichess-org/chessground/dist/api.js
  function start3(state, redrawAll) {
    function toggleOrientation2() {
      toggleOrientation(state);
      redrawAll();
    }
    return {
      set(config) {
        if (config.orientation && config.orientation !== state.orientation)
          toggleOrientation2();
        applyAnimation(state, config);
        (config.fen ? anim : render)((state2) => configure(state2, config), state);
      },
      state,
      getFen: () => write(state.pieces),
      toggleOrientation: toggleOrientation2,
      setPieces(pieces) {
        anim((state2) => setPieces(state2, pieces), state);
      },
      selectSquare(key, force) {
        if (key)
          anim((state2) => selectSquare(state2, key, force), state);
        else if (state.selected) {
          unselect(state);
          state.dom.redraw();
        }
      },
      move(orig, dest) {
        anim((state2) => baseMove(state2, orig, dest), state);
      },
      newPiece(piece, key) {
        anim((state2) => baseNewPiece(state2, piece, key), state);
      },
      playPremove() {
        if (state.premovable.current) {
          if (anim(playPremove, state))
            return true;
          state.dom.redraw();
        }
        return false;
      },
      playPredrop(validate) {
        if (state.predroppable.current) {
          const result = playPredrop(state, validate);
          state.dom.redraw();
          return result;
        }
        return false;
      },
      cancelPremove() {
        render(unsetPremove, state);
      },
      cancelPredrop() {
        render(unsetPredrop, state);
      },
      cancelMove() {
        render((state2) => {
          cancelMove(state2);
          cancel2(state2);
        }, state);
      },
      stop() {
        render((state2) => {
          stop(state2);
          cancel2(state2);
        }, state);
      },
      explode(keys2) {
        explosion(state, keys2);
      },
      setAutoShapes(shapes) {
        render((state2) => state2.drawable.autoShapes = shapes, state);
      },
      setShapes(shapes) {
        render((state2) => state2.drawable.shapes = shapes.slice(), state);
      },
      getKeyAtDomPos(pos) {
        return getKeyAtDomPos(pos, whitePov(state), state.dom.bounds());
      },
      redrawAll,
      dragNewPiece(piece, event, force) {
        dragNewPiece(state, piece, event, force);
      },
      destroy() {
        stop(state);
        state.dom.unbind?.();
        state.dom.destroyed = true;
      }
    };
  }

  // work/build/node_modules/@lichess-org/chessground/dist/sync.js
  function syncShapes(shapes, root, renderShape3) {
    const hashesInDom = /* @__PURE__ */ new Map(), toRemove = [];
    for (const sc of shapes)
      hashesInDom.set(sc.hash, false);
    let el = root.firstElementChild, elHash;
    while (el) {
      elHash = el.getAttribute("cgHash");
      if (hashesInDom.has(elHash))
        hashesInDom.set(elHash, true);
      else
        toRemove.push(el);
      el = el.nextElementSibling;
    }
    for (const el2 of toRemove)
      root.removeChild(el2);
    for (const sc of shapes) {
      if (!hashesInDom.get(sc.hash))
        root.appendChild(renderShape3(sc));
    }
  }

  // work/build/node_modules/@lichess-org/chessground/dist/autoPieces.js
  function render2(state, autoPieceEl) {
    const autoPieces = state.drawable.autoShapes.filter((autoShape) => autoShape.piece);
    const autoPieceShapes = autoPieces.map((s) => {
      return {
        shape: s,
        hash: hash(s),
        current: false,
        pendingErase: false
      };
    });
    syncShapes(autoPieceShapes, autoPieceEl, (shape) => renderShape(state, shape, state.dom.bounds()));
  }
  function renderResized(state) {
    const asWhite = whitePov(state), posToTranslate2 = posToTranslate(state.dom.bounds());
    let el = state.dom.elements.autoPieces?.firstChild;
    while (el) {
      translateAndScale(el, posToTranslate2(key2pos(el.cgKey), asWhite), el.cgScale);
      el = el.nextSibling;
    }
  }
  function renderShape(state, { shape, hash: hash2 }, bounds) {
    const orig = shape.orig;
    const role = shape.piece?.role;
    const color = shape.piece?.color;
    const scale2 = shape.piece?.scale;
    const pieceEl = createEl("piece", `${role} ${color}`);
    pieceEl.setAttribute("cgHash", hash2);
    pieceEl.cgKey = orig;
    pieceEl.cgScale = scale2;
    translateAndScale(pieceEl, posToTranslate(bounds)(key2pos(orig), whitePov(state)), scale2);
    return pieceEl;
  }
  var hash = (autoPiece) => [autoPiece.orig, autoPiece.piece?.role, autoPiece.piece?.color, autoPiece.piece?.scale].join(",");

  // work/build/node_modules/@lichess-org/chessground/dist/drop.js
  function drop(s, e) {
    if (!s.dropmode.active)
      return;
    unsetPremove(s);
    unsetPredrop(s);
    const piece = s.dropmode.piece;
    if (piece) {
      s.pieces.set("a0", piece);
      const position = eventPosition(e);
      const dest = position && getKeyAtDomPos(position, whitePov(s), s.dom.bounds());
      if (dest)
        dropNewPiece(s, "a0", dest);
    }
    s.dom.redraw();
  }

  // work/build/node_modules/@lichess-org/chessground/dist/events.js
  function bindBoard(s) {
    const boardEl = s.dom.elements.board;
    if (s.disableContextMenu || s.drawable.enabled) {
      boardEl.addEventListener("contextmenu", (e) => e.preventDefault());
    }
    if (s.viewOnly)
      return;
    const onStart = startDragOrDraw(s);
    boardEl.addEventListener("touchstart", onStart, {
      passive: false
    });
    boardEl.addEventListener("mousedown", onStart, {
      passive: false
    });
  }
  function bindDocument(s, onResize) {
    const unbinds = [];
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(onResize);
      ro.observe(s.dom.elements.wrap);
      unbinds.push(() => ro.disconnect());
    } else
      unbinds.push(unbindable(document.body, "chessground.resize", onResize));
    if (!s.viewOnly) {
      const onmove = dragOrDraw(s, move2, move);
      const onend = dragOrDraw(s, end2, end);
      for (const ev of ["touchmove", "mousemove"])
        unbinds.push(unbindable(document, ev, onmove));
      for (const ev of ["touchend", "mouseup"])
        unbinds.push(unbindable(document, ev, onend));
      const onScroll = () => s.dom.bounds.clear();
      unbinds.push(unbindable(document, "scroll", onScroll, { capture: true, passive: true }));
      unbinds.push(unbindable(window, "resize", onScroll, { passive: true }));
    }
    return () => unbinds.forEach((f) => f());
  }
  function unbindable(el, eventName, callback, options) {
    el.addEventListener(eventName, callback, options);
    return () => el.removeEventListener(eventName, callback, options);
  }
  var startDragOrDraw = (s) => (e) => {
    if (s.draggable.current)
      cancel2(s);
    else if (s.drawable.current)
      cancel(s);
    else if (e.shiftKey || isRightButton(e)) {
      if (s.drawable.enabled)
        start(s, e);
    } else if (!s.viewOnly) {
      if (s.dropmode.active)
        drop(s, e);
      else
        start2(s, e);
    }
  };
  var dragOrDraw = (s, withDrag, withDraw) => (e) => {
    if (s.drawable.current) {
      if (s.drawable.enabled)
        withDraw(s, e);
    } else if (!s.viewOnly)
      withDrag(s, e);
  };

  // work/build/node_modules/@lichess-org/chessground/dist/render.js
  function render3(s) {
    const asWhite = whitePov(s), posToTranslate2 = posToTranslate(s.dom.bounds()), boardEl = s.dom.elements.board, pieces = s.pieces, curAnim = s.animation.current, anims = curAnim ? curAnim.plan.anims : /* @__PURE__ */ new Map(), fadings = curAnim ? curAnim.plan.fadings : /* @__PURE__ */ new Map(), curDrag = s.draggable.current, samePieces = /* @__PURE__ */ new Set(), movedPieces = /* @__PURE__ */ new Map(), desiredSquares = computeSquareClasses(s), availableSquares = /* @__PURE__ */ new Map();
    let k, el, pieceAtKey, elPieceName, anim2, fading, pMvdset, pMvd, sAvail;
    el = boardEl.firstChild;
    while (el) {
      k = el.cgKey;
      if (isPieceNode(el)) {
        pieceAtKey = pieces.get(k);
        anim2 = anims.get(k);
        fading = fadings.get(k);
        elPieceName = el.cgPiece;
        if (el.cgDragging && (!curDrag || curDrag.orig !== k)) {
          el.classList.remove("dragging");
          translate(el, posToTranslate2(key2pos(k), asWhite));
          el.cgDragging = false;
        }
        if (!fading && el.cgFading) {
          el.cgFading = false;
          el.classList.remove("fading");
        }
        if (pieceAtKey) {
          if (anim2 && el.cgAnimating && elPieceName === pieceNameOf(pieceAtKey)) {
            const pos = key2pos(k);
            pos[0] += anim2[2];
            pos[1] += anim2[3];
            el.classList.add("anim");
            translate(el, posToTranslate2(pos, asWhite));
          } else if (el.cgAnimating) {
            el.cgAnimating = false;
            el.classList.remove("anim");
            translate(el, posToTranslate2(key2pos(k), asWhite));
            if (s.addPieceZIndex)
              el.style.zIndex = posZIndex(key2pos(k), asWhite);
          }
          if (elPieceName === pieceNameOf(pieceAtKey) && (!fading || !el.cgFading))
            samePieces.add(k);
          else if (fading && elPieceName === pieceNameOf(fading)) {
            el.classList.add("fading");
            el.cgFading = true;
          } else
            appendValue(movedPieces, elPieceName, el);
        } else
          appendValue(movedPieces, elPieceName, el);
      } else if (isSquareNode(el)) {
        const cls = el.className;
        if (desiredSquares.get(k) === cls) {
          setVisible(el, true);
          desiredSquares.delete(k);
        } else
          appendValue(availableSquares, cls, el);
      }
      el = el.nextSibling;
    }
    for (const [sk, className] of desiredSquares) {
      sAvail = availableSquares.get(className)?.pop();
      const translation = posToTranslate2(key2pos(sk), asWhite);
      if (sAvail) {
        sAvail.cgKey = sk;
        if (s.jsHover)
          sAvail.dataset["key"] = sk;
        translate(sAvail, translation);
        setVisible(sAvail, true);
      } else {
        const squareNode = createEl("square", className);
        squareNode.cgKey = sk;
        if (s.jsHover)
          squareNode.dataset["key"] = sk;
        translate(squareNode, translation);
        boardEl.insertBefore(squareNode, boardEl.firstChild);
      }
    }
    for (const [, nodes] of availableSquares.entries()) {
      for (const node2 of nodes)
        setVisible(node2, false);
    }
    for (const [k2, p] of pieces) {
      anim2 = anims.get(k2);
      if (!samePieces.has(k2)) {
        pMvdset = movedPieces.get(pieceNameOf(p));
        pMvd = pMvdset && pMvdset.pop();
        if (pMvd) {
          pMvd.cgKey = k2;
          if (pMvd.cgFading) {
            pMvd.classList.remove("fading");
            pMvd.cgFading = false;
          }
          const pos = key2pos(k2);
          if (s.addPieceZIndex)
            pMvd.style.zIndex = posZIndex(pos, asWhite);
          if (anim2) {
            pMvd.cgAnimating = true;
            pMvd.classList.add("anim");
            pos[0] += anim2[2];
            pos[1] += anim2[3];
          }
          translate(pMvd, posToTranslate2(pos, asWhite));
        } else {
          const pieceName = pieceNameOf(p), pieceNode = createEl("piece", pieceName), pos = key2pos(k2);
          pieceNode.cgPiece = pieceName;
          pieceNode.cgKey = k2;
          if (anim2) {
            pieceNode.cgAnimating = true;
            pos[0] += anim2[2];
            pos[1] += anim2[3];
          }
          translate(pieceNode, posToTranslate2(pos, asWhite));
          if (s.addPieceZIndex)
            pieceNode.style.zIndex = posZIndex(pos, asWhite);
          boardEl.appendChild(pieceNode);
        }
      }
    }
    for (const nodes of movedPieces.values())
      removeNodes(s, nodes);
  }
  function renderResized2(s) {
    const asWhite = whitePov(s), posToTranslate2 = posToTranslate(s.dom.bounds());
    let el = s.dom.elements.board.firstChild;
    while (el) {
      if (isPieceNode(el) && !el.cgAnimating || isSquareNode(el)) {
        translate(el, posToTranslate2(key2pos(el.cgKey), asWhite));
      }
      el = el.nextSibling;
    }
  }
  function updateBounds(s) {
    const bounds = s.dom.elements.wrap.getBoundingClientRect();
    const container = s.dom.elements.container;
    const ratio = bounds.height / bounds.width;
    const width = Math.floor(bounds.width * window.devicePixelRatio / 8) * 8 / window.devicePixelRatio;
    const height = width * ratio;
    container.style.width = width + "px";
    container.style.height = height + "px";
    s.dom.bounds.clear();
    s.addDimensionsCssVarsTo?.style.setProperty("---cg-width", width + "px");
    s.addDimensionsCssVarsTo?.style.setProperty("---cg-height", height + "px");
  }
  var isPieceNode = (el) => el.tagName === "PIECE";
  var isSquareNode = (el) => el.tagName === "SQUARE";
  function removeNodes(s, nodes) {
    for (const node2 of nodes)
      s.dom.elements.board.removeChild(node2);
  }
  function posZIndex(pos, asWhite) {
    const minZ = 3;
    const rank2 = pos[1];
    const z = asWhite ? minZ + 7 - rank2 : minZ + rank2;
    return `${z}`;
  }
  var pieceNameOf = (piece) => `${piece.color} ${piece.role}`;
  var normalizeLastMoveStandardRookCastle = (s, k) => !!s.lastMove?.[1] && !s.pieces.has(s.lastMove[1]) && s.lastMove[0][0] === "e" && ["h", "a"].includes(s.lastMove[1][0]) && s.lastMove[0][1] === s.lastMove[1][1] && squaresBetween(...key2pos(s.lastMove[0]), ...key2pos(s.lastMove[1])).some((sq) => s.pieces.has(sq)) ? (k > s.lastMove[0] ? "g" : "c") + k[1] : k;
  function computeSquareClasses(s) {
    const squares = /* @__PURE__ */ new Map();
    if (s.lastMove && s.highlight.lastMove)
      for (const [i, k] of s.lastMove.entries())
        addSquare(squares, i === 1 ? normalizeLastMoveStandardRookCastle(s, k) : k, "last-move");
    if (s.check && s.highlight.check)
      addSquare(squares, s.check, "check");
    if (s.selected) {
      addSquare(squares, s.selected, "selected");
      if (s.movable.showDests) {
        for (const k of s.movable.dests?.get(s.selected) ?? [])
          addSquare(squares, k, "move-dest" + (s.pieces.has(k) ? " oc" : ""));
        for (const k of s.premovable.customDests?.get(s.selected) ?? s.premovable.dests ?? [])
          addSquare(squares, k, "premove-dest" + (s.pieces.has(k) ? " oc" : ""));
      }
    }
    const premove2 = s.premovable.current;
    if (premove2)
      for (const k of premove2)
        addSquare(squares, k, "current-premove");
    else if (s.predroppable.current)
      addSquare(squares, s.predroppable.current.key, "current-premove");
    const o = s.exploding;
    if (o)
      for (const k of o.keys)
        addSquare(squares, k, "exploding" + o.stage);
    if (s.highlight.custom) {
      s.highlight.custom.forEach((v, k) => {
        addSquare(squares, k, v);
      });
    }
    return squares;
  }
  function addSquare(squares, key, klass) {
    const classes = squares.get(key);
    if (classes)
      squares.set(key, `${classes} ${klass}`);
    else
      squares.set(key, klass);
  }
  function appendValue(map, key, value) {
    const arr = map.get(key);
    if (arr)
      arr.push(value);
    else
      map.set(key, [value]);
  }

  // work/build/node_modules/@lichess-org/chessground/dist/state.js
  function defaults() {
    return {
      pieces: read(initial),
      orientation: "white",
      turnColor: "white",
      coordinates: true,
      coordinatesOnSquares: false,
      ranksPosition: "right",
      autoCastle: true,
      viewOnly: false,
      disableContextMenu: false,
      addPieceZIndex: false,
      blockTouchScroll: false,
      touchIgnoreRadius: 1,
      pieceKey: false,
      trustAllEvents: false,
      jsHover: false,
      highlight: {
        lastMove: true,
        check: true
      },
      animation: {
        enabled: true,
        duration: 200
      },
      movable: {
        free: true,
        color: "both",
        showDests: true,
        events: {},
        rookCastle: true
      },
      premovable: {
        enabled: true,
        showDests: true,
        castle: true,
        additionalPremoveRequirements: (_) => true,
        events: {}
      },
      predroppable: {
        enabled: false,
        events: {}
      },
      draggable: {
        enabled: true,
        distance: 3,
        autoDistance: true,
        showGhost: true,
        deleteOnDropOff: false
      },
      dropmode: {
        active: false
      },
      selectable: {
        enabled: true
      },
      stats: {
        // on touchscreen, default to "tap-tap" moves
        // instead of drag
        dragged: !("ontouchstart" in window)
      },
      events: {},
      drawable: {
        enabled: true,
        // can draw
        visible: true,
        // can view
        defaultSnapToValidMove: true,
        eraseOnMovablePieceClick: true,
        shapes: [],
        autoShapes: [],
        brushes: {
          green: { key: "g", color: "#15781B", opacity: 1, lineWidth: 10 },
          red: { key: "r", color: "#882020", opacity: 1, lineWidth: 10 },
          blue: { key: "b", color: "#003088", opacity: 1, lineWidth: 10 },
          yellow: { key: "y", color: "#e68f00", opacity: 1, lineWidth: 10 },
          paleBlue: { key: "pb", color: "#003088", opacity: 0.4, lineWidth: 15 },
          paleGreen: { key: "pg", color: "#15781B", opacity: 0.4, lineWidth: 15 },
          paleRed: { key: "pr", color: "#882020", opacity: 0.4, lineWidth: 15 },
          paleGrey: {
            key: "pgr",
            color: "#4a4a4a",
            opacity: 0.35,
            lineWidth: 15
          },
          purple: { key: "purple", color: "#68217a", opacity: 0.65, lineWidth: 10 },
          pink: { key: "pink", color: "#ee2080", opacity: 0.5, lineWidth: 10 },
          white: { key: "white", color: "white", opacity: 1, lineWidth: 10 },
          paleWhite: { key: "pwhite", color: "white", opacity: 0.6, lineWidth: 10 },
          variation: { key: "variation", color: "white", opacity: 0.5, lineWidth: 12 }
        },
        prevSvgHash: ""
      },
      hold: timer()
    };
  }

  // work/build/node_modules/@lichess-org/chessground/dist/svg.js
  function createDefs() {
    const defs = createElement("defs");
    const filter = setAttributes(createElement("filter"), { id: "cg-filter-blur" });
    filter.appendChild(setAttributes(createElement("feGaussianBlur"), { stdDeviation: "0.013" }));
    defs.appendChild(filter);
    return defs;
  }
  function renderSvg(state, els) {
    const d = state.drawable, curD = d.current, cur = curD && curD.mouseSq ? curD : void 0, dests = /* @__PURE__ */ new Map(), bounds = state.dom.bounds(), nonPieceAutoShapes = d.autoShapes.filter((autoShape) => !autoShape.piece);
    for (const s of d.shapes.concat(nonPieceAutoShapes).concat(cur ? [cur] : [])) {
      if (!s.dest)
        continue;
      const sources = dests.get(s.dest) ?? /* @__PURE__ */ new Set(), from = pos2user(orient(key2pos(s.orig), state.orientation), bounds), to = pos2user(orient(key2pos(s.dest), state.orientation), bounds);
      sources.add(angleToSlot(moveAngle(from, to)));
      dests.set(s.dest, sources);
    }
    const shapes = [];
    const pendingEraseIdx = cur ? d.shapes.findIndex((s) => sameEndpoints(s, cur) && sameColor(s, cur)) : -1;
    for (const [idx, s] of d.shapes.concat(nonPieceAutoShapes).entries()) {
      const isPendingErase = pendingEraseIdx !== -1 && pendingEraseIdx === idx;
      shapes.push({
        shape: s,
        current: false,
        pendingErase: isPendingErase,
        hash: shapeHash(s, isShort(s.dest, dests), false, bounds, isPendingErase, angleCount(s.dest, dests))
      });
    }
    if (cur && pendingEraseIdx === -1)
      shapes.push({
        shape: cur,
        current: true,
        hash: shapeHash(cur, isShort(cur.dest, dests), true, bounds, false, angleCount(cur.dest, dests)),
        pendingErase: false
      });
    const fullHash = shapes.map((sc) => sc.hash).join(";");
    if (fullHash === state.drawable.prevSvgHash)
      return;
    state.drawable.prevSvgHash = fullHash;
    syncDefs(d, shapes, els);
    syncShapes2(shapes, els, (s) => renderShape2(state, s, d.brushes, dests, bounds));
  }
  function syncDefs(d, shapes, els) {
    for (const shapesEl of [els.shapes, els.shapesBelow]) {
      const defsEl = shapesEl.querySelector("defs");
      const thisPlane = shapes.filter((s) => shapesEl === els.shapesBelow === !!s.shape.below);
      const brushes2 = /* @__PURE__ */ new Map();
      for (const s of thisPlane.filter((s2) => s2.shape.dest && s2.shape.brush)) {
        const brush = makeCustomBrush(d.brushes[s.shape.brush], s.shape.modifiers);
        const { key, color } = hiliteOf(s.shape);
        if (key && color)
          brushes2.set(key, { key, color, opacity: 1, lineWidth: 1 });
        brushes2.set(brush.key, brush);
      }
      const keysInDom = /* @__PURE__ */ new Set();
      let el = defsEl.firstElementChild;
      while (el) {
        keysInDom.add(el.getAttribute("cgKey"));
        el = el.nextElementSibling;
      }
      for (const [key, brush] of brushes2.entries()) {
        if (!keysInDom.has(key))
          defsEl.appendChild(renderMarker(brush));
      }
    }
  }
  function syncShapes2(shapes, els, renderShape3) {
    for (const [shapesEl, customEl] of [
      [els.shapes, els.custom],
      [els.shapesBelow, els.customBelow]
    ]) {
      const [shapesG, customG] = [shapesEl, customEl].map((el) => el.querySelector("g"));
      const thisPlane = shapes.filter((s) => shapesEl === els.shapesBelow === !!s.shape.below);
      const hashesInDom = /* @__PURE__ */ new Map();
      for (const sc of thisPlane)
        hashesInDom.set(sc.hash, false);
      for (const root of [shapesG, customG]) {
        const toRemove = [];
        let el = root.firstElementChild, elHash;
        while (el) {
          elHash = el.getAttribute("cgHash");
          if (hashesInDom.has(elHash))
            hashesInDom.set(elHash, true);
          else
            toRemove.push(el);
          el = el.nextElementSibling;
        }
        for (const el2 of toRemove)
          root.removeChild(el2);
      }
      for (const sc of thisPlane.filter((s) => !hashesInDom.get(s.hash))) {
        for (const svg of renderShape3(sc)) {
          if (svg.isCustom)
            customG.appendChild(svg.el);
          else
            shapesG.appendChild(svg.el);
        }
      }
    }
  }
  function shapeHash({ orig, dest, brush, piece, modifiers, customSvg, label, below }, shorten, current, bounds, pendingErase, angleCountOfDest) {
    return [
      bounds.width,
      bounds.height,
      current,
      pendingErase && "pendingErase",
      angleCountOfDest,
      orig,
      dest,
      brush,
      shorten && "-",
      piece && pieceHash(piece),
      modifiers && modifiersHash(modifiers),
      customSvg && `custom-${textHash(customSvg.html)},${customSvg.center?.[0] ?? "o"}`,
      label && `label-${textHash(label.text)}`,
      below && "below"
    ].filter(Boolean).join(",");
  }
  var pieceHash = (piece) => [piece.color, piece.role, piece.scale].filter(Boolean).join(",");
  var modifiersHash = (m) => [m.lineWidth, m.hilite].filter(Boolean).join(",");
  function textHash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h << 5) - h + s.charCodeAt(i) >>> 0;
    }
    return h.toString();
  }
  function renderShape2(state, { shape, current, pendingErase, hash: hash2 }, brushes2, dests, bounds) {
    const from = pos2user(orient(key2pos(shape.orig), state.orientation), bounds), to = shape.dest ? pos2user(orient(key2pos(shape.dest), state.orientation), bounds) : from, brush = shape.brush && makeCustomBrush(brushes2[shape.brush], shape.modifiers), slots = dests.get(shape.dest), svgs = [];
    if (brush) {
      const el = setAttributes(createElement("g"), { cgHash: hash2 });
      svgs.push({ el });
      if (from[0] !== to[0] || from[1] !== to[1])
        el.appendChild(renderArrow(shape, brush, from, to, current, isShort(shape.dest, dests), pendingErase));
      else
        el.appendChild(renderCircle(brushes2[shape.brush], from, current, bounds, pendingErase, shape.modifiers?.hilite));
    }
    if (shape.label) {
      const label = shape.label;
      label.fill ?? (label.fill = shape.brush && brushes2[shape.brush].color);
      const corner = shape.brush ? void 0 : "tr";
      svgs.push({ el: renderLabel(label, hash2, from, to, slots, corner), isCustom: true });
    }
    if (shape.customSvg) {
      const on = shape.customSvg.center ?? "orig";
      const [x, y] = on === "label" ? labelCoords(from, to, slots).map((c) => c - 0.5) : on === "dest" ? to : from;
      const el = setAttributes(createElement("g"), { transform: `translate(${x},${y})`, cgHash: hash2 });
      el.innerHTML = `<svg width="1" height="1" viewBox="0 0 100 100">${shape.customSvg.html}</svg>`;
      svgs.push({ el, isCustom: true });
    }
    return svgs;
  }
  function renderCircle(brush, at, current, bounds, pendingErase, hiliteColor) {
    const widths = circleWidth(), radius = (bounds.width + bounds.height) / (4 * Math.max(bounds.width, bounds.height));
    function renderOneCircle(isHilite) {
      return setAttributes(createElement("circle"), {
        stroke: isHilite ? hiliteColor : brush.color,
        "stroke-width": widths[current ? 0 : 1] * (isHilite ? 2 : 1),
        fill: "none",
        opacity: hiliteColor && !pendingErase ? 1 : opacity(brush, current, pendingErase),
        cx: at[0],
        cy: at[1],
        r: radius - widths[1] / 2
      });
    }
    if (!hiliteColor)
      return renderOneCircle(false);
    const g = setAttributes(createElement("g"), { opacity: brush.opacity });
    const blurred = setAttributes(createElement("g"), { filter: "url(#cg-filter-blur)" });
    blurred.appendChild(renderOneCircle(true));
    g.appendChild(blurred);
    g.appendChild(renderOneCircle(false));
    return g;
  }
  function renderArrow(s, brush, from, to, current, shorten, pendingErase) {
    function renderLine(isHilite) {
      const m = arrowMargin(shorten && !current), dx = to[0] - from[0], dy = to[1] - from[1], angle = Math.atan2(dy, dx), xo = Math.cos(angle) * m, yo = Math.sin(angle) * m;
      const hilite = hiliteOf(s);
      return setAttributes(createElement("line"), {
        stroke: isHilite ? hilite.color : brush.color,
        "stroke-width": lineWidth(brush, current) * (isHilite ? 1.14 : 1),
        "stroke-linecap": "round",
        "marker-end": `url(#arrowhead-${isHilite ? hilite.key : brush.key})`,
        opacity: s.modifiers?.hilite && !pendingErase ? 1 : opacity(brush, current, pendingErase),
        x1: from[0],
        y1: from[1],
        x2: to[0] - xo,
        y2: to[1] - yo
      });
    }
    if (!s.modifiers?.hilite)
      return renderLine(false);
    const g = setAttributes(createElement("g"), { opacity: brush.opacity });
    const blurred = setAttributes(createElement("g"), { filter: "url(#cg-filter-blur)" });
    blurred.appendChild(filterBox(from, to));
    blurred.appendChild(renderLine(true));
    g.appendChild(blurred);
    g.appendChild(renderLine(false));
    return g;
  }
  function renderMarker(brush) {
    const marker = setAttributes(createElement("marker"), {
      id: "arrowhead-" + brush.key,
      orient: "auto",
      overflow: "visible",
      markerWidth: 4,
      markerHeight: 4,
      refX: brush.key.startsWith("hilite") ? 1.86 : 2.05,
      refY: 2
    });
    marker.appendChild(setAttributes(createElement("path"), {
      d: "M0,0 V4 L3,2 Z",
      fill: brush.color
    }));
    marker.setAttribute("cgKey", brush.key);
    return marker;
  }
  function renderLabel(label, hash2, from, to, slots, corner) {
    const labelSize = 0.4, fontSize = labelSize * 0.75 ** label.text.length, at = labelCoords(from, to, slots), cornerOff = corner === "tr" ? 0.4 : 0, g = setAttributes(createElement("g"), {
      transform: `translate(${at[0] + cornerOff},${at[1] - cornerOff})`,
      cgHash: hash2
    });
    g.appendChild(setAttributes(createElement("circle"), {
      r: labelSize / 2,
      "fill-opacity": corner ? 1 : 0.8,
      "stroke-opacity": corner ? 1 : 0.7,
      "stroke-width": 0.03,
      fill: label.fill ?? "#666",
      stroke: "white"
    }));
    const labelEl = setAttributes(createElement("text"), {
      "font-size": fontSize,
      "font-family": "Noto Sans",
      "text-anchor": "middle",
      fill: "white",
      y: 0.13 * 0.75 ** label.text.length
    });
    labelEl.innerHTML = label.text;
    g.appendChild(labelEl);
    return g;
  }
  var orient = (pos, color) => color === "white" ? pos : [7 - pos[0], 7 - pos[1]];
  var mod = (n, m) => (n % m + m) % m;
  var rotateAngleSlot = (slot, steps) => mod(slot + steps, 16);
  var anyTwoCloserThan90Degrees = (slots) => [...slots].some((slot) => [-3, -2, -1, 1, 2, 3].some((i) => slots.has(rotateAngleSlot(slot, i))));
  var isShort = (dest, dests) => !!dest && dests.has(dest) && anyTwoCloserThan90Degrees(dests.get(dest));
  var createElement = (tagName) => document.createElementNS("http://www.w3.org/2000/svg", tagName);
  var angleCount = (dest, dests) => dest && dests.has(dest) ? dests.get(dest).size : 0;
  function setAttributes(el, attrs) {
    for (const key in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, key))
        el.setAttribute(key, attrs[key]);
    }
    return el;
  }
  var makeCustomBrush = (base, modifiers) => !modifiers ? base : {
    color: base.color,
    opacity: Math.round(base.opacity * 10) / 10,
    lineWidth: Math.round(modifiers.lineWidth || base.lineWidth),
    key: [base.key, modifiers.lineWidth].filter(Boolean).join("")
  };
  var circleWidth = () => [3 / 64, 4 / 64];
  var lineWidth = (brush, current) => (brush.lineWidth || 10) * (current ? 0.85 : 1) / 64;
  function hiliteOf(shape) {
    const hilite = shape.modifiers?.hilite;
    return { key: hilite && `hilite-${hilite.replace("#", "")}`, color: hilite };
  }
  var opacity = (brush, current, pendingErase) => (brush.opacity || 1) * (pendingErase ? 0.6 : current ? 0.9 : 1);
  var arrowMargin = (shorten) => (shorten ? 20 : 10) / 64;
  function pos2user(pos, bounds) {
    const xScale = Math.min(1, bounds.width / bounds.height);
    const yScale = Math.min(1, bounds.height / bounds.width);
    return [(pos[0] - 3.5) * xScale, (3.5 - pos[1]) * yScale];
  }
  function filterBox(from, to) {
    const box = {
      from: [Math.floor(Math.min(from[0], to[0])), Math.floor(Math.min(from[1], to[1]))],
      to: [Math.ceil(Math.max(from[0], to[0])), Math.ceil(Math.max(from[1], to[1]))]
    };
    return setAttributes(createElement("rect"), {
      x: box.from[0],
      y: box.from[1],
      width: box.to[0] - box.from[0],
      height: box.to[1] - box.from[1],
      fill: "none",
      stroke: "none"
    });
  }
  var angleToSlot = (angle) => mod(Math.round(angle * 8 / Math.PI), 16);
  var moveAngle = (from, to) => Math.atan2(to[1] - from[1], to[0] - from[0]) + Math.PI;
  var dist = (from, to) => Math.sqrt([from[0] - to[0], from[1] - to[1]].reduce((acc, x) => acc + x * x, 0));
  function labelCoords(from, to, slots) {
    let mag = dist(from, to);
    const angle = moveAngle(from, to);
    if (slots) {
      mag -= 33 / 64;
      if (anyTwoCloserThan90Degrees(slots)) {
        mag -= 10 / 64;
        const slot = angleToSlot(angle);
        if (slot & 1 && [-1, 1].some((s) => slots.has(rotateAngleSlot(slot, s))))
          mag -= 0.4;
      }
    }
    return [from[0] - Math.cos(angle) * mag, from[1] - Math.sin(angle) * mag].map((c) => c + 0.5);
  }

  // work/build/node_modules/@lichess-org/chessground/dist/wrap.js
  function renderWrap(element, s) {
    element.innerHTML = "";
    element.classList.add("cg-wrap");
    for (const c of colors)
      element.classList.toggle("orientation-" + c, s.orientation === c);
    element.classList.toggle("manipulable", !s.viewOnly);
    const container = createEl("cg-container");
    element.appendChild(container);
    const board = createEl("cg-board");
    container.appendChild(board);
    let shapesBelow;
    let shapes;
    let customBelow;
    let custom;
    let autoPieces;
    if (s.drawable.visible) {
      [shapesBelow, shapes] = ["cg-shapes-below", "cg-shapes"].map((cls) => svgContainer(cls, true));
      [customBelow, custom] = ["cg-custom-below", "cg-custom-svgs"].map((cls) => svgContainer(cls, false));
      autoPieces = createEl("cg-auto-pieces");
      container.appendChild(shapesBelow);
      container.appendChild(customBelow);
      container.appendChild(shapes);
      container.appendChild(custom);
      container.appendChild(autoPieces);
    }
    if (s.coordinates) {
      const orientClass = s.orientation === "black" ? " black" : "";
      const ranksPositionClass = s.ranksPosition === "left" ? " left" : "";
      if (s.coordinatesOnSquares) {
        const rankN = s.orientation === "white" ? (i) => i + 1 : (i) => 8 - i;
        files.forEach((f, i) => container.appendChild(renderCoords(ranks.map((r) => f + r), "squares rank" + rankN(i) + orientClass + ranksPositionClass, i % 2 === 0 ? "black" : "white")));
      } else {
        container.appendChild(renderCoords(ranks, "ranks" + orientClass + ranksPositionClass, s.ranksPosition === "right" === (s.orientation === "white") ? "white" : "black"));
        container.appendChild(renderCoords(files, "files" + orientClass, opposite(s.orientation)));
      }
    }
    let ghost;
    if (!s.viewOnly && s.draggable.enabled && s.draggable.showGhost) {
      ghost = createEl("piece", "ghost");
      setVisible(ghost, false);
      container.appendChild(ghost);
    }
    return { board, container, wrap: element, ghost, shapes, shapesBelow, custom, customBelow, autoPieces };
  }
  function svgContainer(cls, isShapes) {
    const svg = setAttributes(createElement("svg"), {
      class: cls,
      viewBox: isShapes ? "-4 -4 8 8" : "-3.5 -3.5 8 8",
      preserveAspectRatio: "xMidYMid slice",
      style: "color-scheme:light only"
    });
    if (isShapes)
      svg.appendChild(createDefs());
    svg.appendChild(createElement("g"));
    return svg;
  }
  function renderCoords(elems, className, firstColor) {
    const el = createEl("coords", className);
    let f;
    elems.forEach((elem, i) => {
      const light = i % 2 === (firstColor === "white" ? 0 : 1);
      f = createEl("coord", `coord-${light ? "light" : "dark"}`);
      f.textContent = elem;
      el.appendChild(f);
    });
    return el;
  }

  // work/build/node_modules/@lichess-org/chessground/dist/chessground.js
  function Chessground(element, config) {
    const maybeState = defaults();
    configure(maybeState, config || {});
    function redrawAll() {
      const prevUnbind = "dom" in maybeState ? maybeState.dom.unbind : void 0;
      const elements = renderWrap(element, maybeState), bounds = memo(() => elements.board.getBoundingClientRect()), redrawNow = (skipSvg) => {
        render3(state);
        if (elements.autoPieces)
          render2(state, elements.autoPieces);
        if (!skipSvg && elements.shapes)
          renderSvg(state, elements);
      }, onResize = () => {
        updateBounds(state);
        renderResized2(state);
        if (elements.autoPieces)
          renderResized(state);
      };
      const state = maybeState;
      state.dom = {
        elements,
        bounds,
        redraw: debounceRedraw(redrawNow),
        redrawNow,
        unbind: prevUnbind
      };
      state.drawable.prevSvgHash = "";
      updateBounds(state);
      redrawNow(false);
      bindBoard(state);
      if (!prevUnbind)
        state.dom.unbind = bindDocument(state, onResize);
      state.events.insert?.(elements);
      return state;
    }
    return start3(redrawAll(), redrawAll);
  }
  function debounceRedraw(redrawNow) {
    let redrawing = false;
    return () => {
      if (redrawing)
        return;
      redrawing = true;
      requestAnimationFrame(() => {
        redrawNow();
        redrawing = false;
      });
    };
  }

  // outputs/ChilliChess/src/board.js
  var Board = class {
    constructor(element, onMove) {
      element.replaceChildren();
      this.element = element;
      this.chess = new Chess();
      this.onMove = onMove;
      this.side = "w";
      this.allowed = true;
      this.arrows = [];
      this.ground = Chessground(element, {
        coordinates: true,
        movable: { free: false, events: { after: (from, to) => this.onMove(from, to) } },
        premovable: { enabled: true, events: { set: (from, to) => {
          this.premove = [from, to];
        }, unset: () => {
          this.premove = null;
        } } },
        drawable: { enabled: true, eraseOnClick: false, defaultSnapToValidMove: false, brushes: { green: { key: "g", color: "#3d3d3d", opacity: 0.8, lineWidth: 10 } } }
      });
      let last = 0, lastSquare, arrowStart = null;
      element.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        const square = this.ground.getKeyAtDomPos([e.clientX, e.clientY]);
        if (!square) return;
        const now2 = performance.now();
        if (arrowStart) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (square !== arrowStart) {
            const idx = this.arrows.findIndex((a) => a.orig === arrowStart && a.dest === square);
            if (idx >= 0) this.arrows.splice(idx, 1);
            else this.arrows.push({ orig: arrowStart, dest: square, brush: "green" });
          }
          arrowStart = null;
          this.ground.setShapes(this.arrows);
          return;
        }
        if (now2 - last < 300 && square === lastSquare) {
          arrowStart = square;
          last = 0;
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
        if (!this.chess.get(square) && this.arrows.length) {
          this.arrows = [];
          this.ground.setShapes([]);
        }
        last = now2;
        lastSquare = square;
      }, true);
      this.sync();
    }
    sync() {
      const turn = this.chess.turn();
      const dests = /* @__PURE__ */ new Map();
      if (this.allowed && (this.side === "both" || this.side === turn)) {
        for (const m of this.chess.moves({ verbose: true })) {
          if (!dests.has(m.from)) dests.set(m.from, []);
          dests.get(m.from).push(m.to);
        }
      }
      this.ground.set({
        fen: this.chess.fen(),
        turnColor: turn === "w" ? "white" : "black",
        orientation: this.side === "b" !== !!this.flipped ? "black" : "white",
        movable: { color: !this.allowed ? void 0 : this.side === "both" ? turn === "w" ? "white" : "black" : this.side === "w" ? "white" : "black", dests },
        check: this.chess.isCheck() ? turn === "w" ? "white" : "black" : false
      });
      this.ground.setShapes(this.arrows);
    }
    move(from, to, promotion = "q") {
      try {
        return this.chess.move({ from, to, promotion });
      } catch {
        return null;
      }
    }
    load(moves, fen) {
      if (fen) this.chess.load(fen);
      else this.chess.reset();
      for (const move3 of moves) this.chess.move(move3);
      this.sync();
    }
    flip() {
      this.flipped = !this.flipped;
      this.sync();
    }
  };

  // outputs/ChilliChess/src/online.js
  var Online = class {
    async join(code, handlers) {
      await this.leave();
      const { joinRoom: joinRoom2 } = await Promise.resolve().then(() => (init_dist3(), dist_exports));
      const config = globalThis.chilliConfig;
      const settings = { appId: config.appId };
      if (config.turnServers.length) settings.turnConfig = config.turnServers;
      this.room = joinRoom2(settings, code);
      this.action = this.room.makeAction("game");
      this.action.onMessage((data, ctx) => handlers.message(data, ctx.userId));
      this.room.onUserJoin(({ userId }) => handlers.join(userId));
      this.room.onUserLeave(({ userId }) => handlers.leave(userId));
      this.room.onError((err) => handlers.error(err.message || "Verbindung fehlgeschlagen."));
      this.self = await this.room.getSelf();
      return this.self.userId;
    }
    send(data, target) {
      return this.action?.send(data, target ? { target } : void 0).catch(() => {
      });
    }
    async leave() {
      if (this.room) await this.room.leave();
      this.room = this.action = this.self = null;
    }
  };
  function newCode() {
    const n = new Uint32Array(1);
    crypto.getRandomValues(n);
    return String(n[0] % 1e4).padStart(4, "0");
  }

  // outputs/ChilliChess/src/storage.js
  var memory = /* @__PURE__ */ new Map();
  var db = new Promise((resolve) => {
    let request;
    try {
      request = indexedDB.open("ChilliChess", 1);
    } catch {
      resolve(null);
      return;
    }
    request.onupgradeneeded = () => request.result.createObjectStore("data");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => resolve(null);
    request.onblocked = () => resolve(null);
  });
  async function read2(key) {
    const conn = await db;
    if (!conn) {
      try {
        return JSON.parse(localStorage.getItem("chillichess:" + key)) ?? memory.get(key);
      } catch {
        return memory.get(key);
      }
    }
    return new Promise((resolve, reject) => {
      const req = conn.transaction("data").objectStore("data").get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function write2(key, value) {
    const conn = await db;
    if (!conn) {
      memory.set(key, value);
      try {
        localStorage.setItem("chillichess:" + key, JSON.stringify(value));
      } catch {
      }
      return;
    }
    return new Promise((resolve, reject) => {
      const tx = conn.transaction("data", "readwrite");
      tx.objectStore("data").put(value, key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  }
  async function profile() {
    let p = await read2("profile");
    if (!p) {
      const id = globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
      p = { id, name: "Spieler", ratings: {}, history: [], tactics: 1200 };
      await write2("profile", p);
    }
    return p;
  }
  function updateRating(a, b, score, games) {
    return Math.round(a + (games < 30 ? 40 : 20) * (score - 1 / (1 + 10 ** ((b - a) / 400))));
  }

  // outputs/ChilliChess/src/tools.js
  function loadScript(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = new URL(path, document.baseURI).href;
      script.onload = resolve;
      script.onerror = () => reject(new Error("Datei fehlt: " + path));
      document.head.append(script);
    });
  }
  var Engine = class {
    async start() {
      if (this.worker) return;
      if (location.protocol === "file:") {
        if (!globalThis.chilliEngineData) await loadScript("./assets/stockfish-inline.js");
        const { source, wasm } = globalThis.chilliEngineData;
        const prelude = "const bytes=Uint8Array.from(atob(" + JSON.stringify(wasm) + '),c=>c.charCodeAt(0));self.fetch=()=>Promise.resolve(new Response(bytes,{headers:{"Content-Type":"application/wasm"}}));\n';
        this.objectUrl = URL.createObjectURL(new Blob([prelude, source], { type: "text/javascript" }));
        this.worker = new Worker(this.objectUrl);
      } else {
        this.worker = new Worker(new URL("./assets/stockfish-19-lite-single.js", document.baseURI));
      }
      this.worker.onmessage = (e) => this.receive?.(String(e.data));
      this.worker.postMessage("uci");
    }
    async evaluate(fen, ms = 600, level = 10) {
      await this.start();
      if (this.pending) {
        this.worker.postMessage("stop");
        await this.pending.catch(() => {
        });
      }
      let info = {};
      this.pending = new Promise((resolve, reject) => {
        this.worker.onerror = () => {
          this.pending = null;
          this.stop();
          reject(new Error("Engine konnte nicht geladen werden (Ordner assets/ prüfen)."));
        };
        this.receive = (line) => {
          const score = line.match(/score (cp|mate) (-?\d+)/);
          const pv = line.match(/\bpv (.+)/);
          if (score) info.score = score[1] === "mate" ? (+score[2] > 0 ? 1 : -1) * 1e4 : +score[2];
          if (pv) info.pv = pv[1].split(" ");
          const best = line.match(/bestmove (\S+)/);
          if (best) {
            this.pending = null;
            resolve({ ...info, best: best[1] });
          }
        };
        this.worker.postMessage("setoption name Skill Level value " + level);
        this.worker.postMessage("position fen " + fen);
        this.worker.postMessage("go movetime " + ms);
      });
      return this.pending;
    }
    stop() {
      this.worker?.terminate();
      this.worker = null;
      if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
    }
  };
  function classify(before, after, sacrifice = false) {
    const probability = (cp) => 1 / (1 + Math.exp(-3682e-6 * cp));
    const loss = Math.max(0, probability(before) - probability(after));
    if (sacrifice && loss < 0.015 && probability(before) < 0.85) return "Brillant";
    if (loss < 0.01) return "Bester";
    if (loss < 0.025) return "Gro\xDFartig";
    if (loss < 0.05) return "Gut";
    if (loss < 0.1) return "Ungenauigkeit";
    if (loss < 0.2) return "Fehler";
    return "Patzer";
  }
  function isSacrifice(Chess2, move3) {
    const values2 = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
    if (values2[move3.piece] < 3) return false;
    const side = move3.color, c = new Chess2(move3.after);
    const material = (position) => position.board().flat().reduce((sum, p) => sum + (p ? values2[p.type] * (p.color === side ? 1 : -1) : 0), 0);
    const before = material(new Chess2(move3.before));
    function exchange(position, depth) {
      let best = material(position);
      if (!depth) return best;
      const maximize = position.turn() === side;
      for (const reply of position.moves({ verbose: true }).filter((m) => m.to === move3.to && m.captured)) {
        position.move(reply);
        const score = exchange(position, depth - 1);
        position.undo();
        best = maximize ? Math.max(best, score) : Math.min(best, score);
      }
      return best;
    }
    for (const reply of c.moves({ verbose: true }).filter((m) => m.to === move3.to && m.captured)) {
      c.move(reply);
      const score = exchange(c, 4);
      c.undo();
      if (score <= before - 2) return true;
    }
    return false;
  }
  async function loadPuzzles() {
    if (location.protocol === "file:") {
      if (!globalThis.chilliPuzzles) await loadScript("./assets/puzzles-inline.js");
      return globalThis.chilliPuzzles;
    }
    const r = await fetch("./puzzles.json");
    if (!r.ok) throw new Error("Aufgaben konnten nicht geladen werden.");
    return r.json();
  }

  // outputs/ChilliChess/src/main.js
  async function boot() {
    const $ = (id) => document.getElementById(id);
    const online = new Online(), engine = new Engine();
    let user = await profile(), game = null, mode = "home", started = 0, viewing = null;
    let puzzle = null, puzzleIndex = 0, puzzles = [], solveIndex = 0, analysisRun = 0;
    const controls = ["1+0", "2+1", "3+0", "3+2", "5+0", "5+3", "10+0", "10+5", "15+10", "30+0"];
    $("time").replaceChildren();
    for (const t of controls) $("time").add(new Option(t, t));
    $("time").add(new Option("Eigene Zeitkontrolle", "custom"));
    $("time").value = "10+0";
    $("time").onchange = () => $("custom").hidden = $("time").value !== "custom";
    const board = new Board($("board"), (from, to) => handleMove(from, to));
    status("Bereit");
    $("copy").textContent = location.protocol === "file:" ? "Code kopieren" : "Link kopieren";
    $("display-name").value = user.name;
    $("display-name").onchange = async () => {
      user.name = $("display-name").value.trim().slice(0, 30) || "Spieler";
      $("display-name").value = user.name;
      await write2("profile", user);
    };
    function status(s) {
      $("status").textContent = s;
    }
    function panel(active) {
      $("home").hidden = active;
      $("game-panel").hidden = !active;
      $("tools-panel").hidden = true;
      $("invite").hidden = !game?.code;
      $("draw").hidden = $("resign").hidden = $("rematch").hidden = mode === "spectator" || mode === "analysis" || mode === "puzzle";
      document.querySelectorAll("[data-nav]").forEach((el) => el.classList.toggle("selected", el.dataset.nav === (mode === "puzzle" ? "puzzle" : mode === "analysis" ? "analysis" : "play")));
    }
    function fmt(ms) {
      const n = Math.max(0, Math.ceil(ms / 1e3));
      return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
    }
    function playerLabel(color) {
      const name = color === "w" ? "Weiß" : "Schwarz";
      if (mode === "computer") return { text: color === game.side ? user.name + " (" + rating(category(game.base)).elo + ")" : "Computer · " + $("level").selectedOptions[0].text };
      if (mode !== "online" && mode !== "spectator") return { text: name };
      const hostColor = game.host ? game.side : game.hostColor;
      const isHost = color === hostColor;
      const mine = mode === "online" && color === game.side;
      const who = mine ? user.name : mode === "online" ? game.opponentName : isHost ? game.hostName : game.opponentName;
      const ratings = mine ? user.ratings : mode === "online" ? game.opponentRatings : isHost ? game.hostRatings : game.opponentRatings;
      if (!who) return { text: name };
      return { text: String(who).slice(0, 30) + " (" + (Number(ratings?.[category(game.base)]?.elo) || 1200) + ")", who, ratings };
    }
    function showPlayer(id, color) {
      const el = $(id), p = playerLabel(color);
      el.textContent = p.text;
      el.style.cursor = p.who ? "pointer" : "";
      el.style.textDecoration = p.who ? "underline dotted" : "";
      el.onclick = p.who ? () => {
        const box = $("dialog-content");
        box.replaceChildren();
        const h = document.createElement("h2");
        h.textContent = "Profil · " + String(p.who).slice(0, 30);
        box.append(h);
        for (const c of ["Bullet", "Blitz", "Rapid", "Klassisch"]) {
          const line = document.createElement("p"), r = p.ratings?.[c];
          line.textContent = c + ": " + (Number(r?.elo) || 1200) + " · " + (Number(r?.games) || 0) + " Partien";
          box.append(line);
        }
        $("dialog").showModal();
      } : null;
    }
    function showResult() {
      const d = game && !game.live && game.ratingChange;
      $("elo-result").hidden = !d && !(mode === "computer" && game && !game.live);
      if (d) $("elo-result").textContent = "Elo " + d.cat + ": " + d.before + " → " + d.after + " (" + (d.after >= d.before ? "+" : "−") + Math.abs(d.after - d.before) + ")";
      else $("elo-result").textContent = "Computerpartie – ohne Elo-Wertung";
    }
    function clocks() {
      if (!game) {
        for (const [id, text] of [["top-name", "Schwarz"], ["bottom-name", "Weiß"]]) {
          $(id).textContent = text;
          $(id).onclick = null;
          $(id).style.cssText = "";
        }
        return;
      }
      const c = { ...game.clocks }, turn = game.moves.length % 2 ? "b" : "w";
      const timed = !["puzzle", "analysis"].includes(mode) && !game.waiting;
      if (game.live && timed) c[turn] -= performance.now() - started;
      const bottom = board.ground.state.orientation === "black" ? "b" : "w", top = bottom === "w" ? "b" : "w";
      showPlayer("top-name", top);
      showPlayer("bottom-name", bottom);
      document.querySelectorAll(".player-bar").forEach((el, i) => {
        const mark = el.querySelector(".side-mark"), side = i ? bottom : top;
        mark.className = "side-mark " + (side === "w" ? "white" : "black");
      });
      for (const [id, side] of [["top-clock", top], ["bottom-clock", bottom]]) {
        $(id).textContent = fmt(c[side]);
        $(id).classList.toggle("active", game.live && turn === side && viewing === null);
      }
      if (game.live && timed && c[turn] <= 0 && mode !== "spectator") finish(turn === "w" ? "b" : "w", "Zeit");
    }
    setInterval(clocks, 100);
    function render4() {
      board.side = game?.side || "both";
      board.allowed = !!game && (viewing === null || mode === "analysis") && mode !== "spectator" && !game.waiting && (game.live || mode === "analysis");
      if (mode === "home") {
        board.allowed = false;
        board.side = "w";
      }
      board.sync();
      $("review").hidden = !game || game.live || mode === "spectator" || mode === "puzzle" || mode === "analysis";
      $("rematch").hidden = !game || game.live || mode === "spectator" || mode === "puzzle" || mode === "analysis";
      $("draw").hidden = $("resign").hidden = !game?.live || mode === "spectator" || mode === "puzzle" || mode === "analysis";
      $("moves").replaceChildren();
      const full = new Chess(game?.initialFen);
      for (const m of game?.moves || []) full.move(m);
      showResult();
      const history2 = full.history();
      history2.forEach((san, i) => {
        if (i % 2 === 0) {
          const n = document.createElement("span");
          n.textContent = Math.floor(i / 2) + 1 + ".";
          $("moves").append(n);
        }
        const b = document.createElement("button");
        b.textContent = san;
        b.onclick = () => view(i + 1);
        $("moves").append(b);
      });
      clocks();
    }
    function view(n) {
      if (!game) return;
      const all2 = game.moves;
      viewing = n >= all2.length ? null : n;
      board.load(all2.slice(0, viewing ?? all2.length), game.initialFen);
      render4();
    }
    $("back").onclick = () => {
      if (game) view(Math.max(0, (viewing ?? game.moves.length) - 1));
    };
    $("forward").onclick = () => {
      if (game) view((viewing ?? game.moves.length) + 1);
    };
    $("flip").onclick = () => {
      board.flip();
      clocks();
    };
    function timeSetting() {
      const [m, i] = $("time").value === "custom" ? [+$("minutes").value, +$("increment").value] : $("time").value.split("+").map(Number);
      return { base: Math.max(1, Math.min(180, m)) * 6e4, inc: Math.max(0, Math.min(180, i)) * 1e3 };
    }
    function category(base) {
      return base < 18e4 ? "Bullet" : base < 6e5 ? "Blitz" : base < 18e5 ? "Rapid" : "Klassisch";
    }
    function rating(cat) {
      return user.ratings[cat] || { elo: 1200, games: 0 };
    }
    function save() {
      if (game?.code) write2("active", structuredClone(game));
    }
    function fresh(side, time, kind) {
      board.flipped = false;
      board.arrows = [];
      game = { side, ...time, clocks: { w: time.base, b: time.base }, moves: [], live: true, kind, players: {}, result: null };
      mode = kind;
      viewing = null;
      started = performance.now();
      board.chess.reset();
      panel(true);
      render4();
    }
    const sounds = { move: "data:audio/mpeg;base64,SUQzBAAAAAABH1RFTkMAAAALAAADUHJvIFRvb2xzAFRYWFgAAAAjAAADb3JpZ2luYXRvcl9yZWZlcmVuY2UAYWFPNEt0IUJLdlNrAFREUkMAAAAMAAADMjAxOS0wNC0yMQBUWFhYAAAAGgAAA3RpbWVfcmVmZXJlbmNlADE3MjgwMDAwMABUU1NFAAAADwAAA0xhdmY1OC4yOS4xMDAAAAAAAAAAAAAAAP/7VAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEluZm8AAAAPAAAACAAADMAALS0tLS0tLS0tLS0tS0tLS0tLS0tLS0tLaWlpaWlpaWlpaWlpaYeHh4eHh4eHh4eHh6WlpaWlpaWlpaWlpaXDw8PDw8PDw8PDw8Ph4eHh4eHh4eHh4eHh////////////////AAAAAExhdmM1OC41NAAAAAAAAAAAAAAAACQE5gAAAAAAAAzAei0vIf/7lGQAAAMuHciFc0ACKuFWcqGYABC8uU9ZrIAQvopiQzUgADDQIHQuY1I5kkbmEQMZCOBo5LGfhoY3Q5wCCG7FcZeABikmmUyCEDYxYSDJgwFBCeTceaYaoQlKYUGq8uYBgjTQICBQBgl7O5DEOXqSxunjcvp8+///nXp6enpKSkpMGQ8AAAAAVASoEJwMWaIIFnEIOBiwgDC0xA4+sH1AgUBA4XeD/KHP/KOBB2Iz/8oc4PgAAAV9uRSW0SBsALDmsjFUiIVimojFGpsmc0mEHFEgmImJJGdXBQmCU7d1xiRADooPLkDg3Tlo1aDtFMBZFBHFy8KHqaa4WEtu/DhbYDWszG5ukhTXYo8butg1ayrU0pl/f/3Wgvdbk5SZ3O1cr+W98/79S93//LKmEAY9bwE5c274qni5H6i+zFmyQGVb9iwZ0OLDTNIQtIz9JN/B44YsS8DsQxmDdxty3QJkkDLoPRNX/t/KqgA/AQBAxudAcqzBpfMoGwyjGTUw1P/7lGQKjNP7PEoXciAAMKIIwuy8AA40mRItpHRAvgnjjPSKCMvrY0aVAMPiIWG3ouayUpjwZmEhIIwqYgDJigBC2gLABTENAWoLgckQqLhHCQIMjBYcIJGJAiDJF01GVNT02U5w6Ymqkkq1o2RZToLqSUtSSWu3mJrRpLqW1J/3WrutaKKLTM9mwMnW54TBIAGFVQwoBg8EHKXCBUOHL9KRM69DVlqA5E1S5NUpxHiEnmW4ucVtnVdo/gj6n/RrCIeMjIUgxXINrUzbAEyO4OajQEgBVIMREDMUw3IcNDWTru83qTNagzJCciABx9FmgqgQNEgUFMWrKzNaZW77AQ0wAJsgbBUUAkiSRY4CjAJEG/tUL0goDpAuD7n0KNdIodOvt29UXOgUNVm1Xu+z+ixQcg53hkEpCFI8eoMUHKeQUgQEE6BpMpOCCDHKVHHAfXCFxiNQbqBdFFRRHGsgUjbVBCADEgMKGps3iDRM0aBOSPgcfGbNBjqeY45m9Uxgif/7lGQPjNNfIsMTeCtANMJ4kWMpOguUTwwtZYzA/InhQawhmKXTNCmRp5MVDOU1/A3D4dVADBS8Vgh54GUt0FgsCkLuOpTUciUDuFmhr2R5aCScrDJHGOjw66jPSLou5cks/9C9hKt65fbxCGR12hUqwEw5IgHIQUIpsF3EyB3sSWMNwxgDIjKkoDEJCkU5YqdqzP3kiKhkneX0NGrTjtZSzCLdP2oAvMgcm5DmDHnTqnTWgKIZwydHMZpYcXMG3Bt2YmmGDjFGj4raZzajqdEAqPzLvQY5a44rs5OAqNDz21SsJBpx2pinhsBHHrW6/1ertWxdFC6kMRXqeq2l96eK5CnRDHlY0HNg1NPRF9R0w4mMNcRMn+KTIFYmDImSMBQgecB/CuAHYZKokKsCz36tsNXiyaeNwksVdC/8AWiwSWpCUIAsSwTGQoGE5hscCkptEJssKg5g0Z4VZyyhxHhwBZka4OGGSIGtSk0ZRZGMcFkRqGWmOqxCsj40bgcsg//7lGQfDtL/IEKDellwSQKIMGd4Ggx4TwYtc0aQ9YjhxbxoiEeWJ246o3+K9t3wx/VytFNdclWyUV6+1Ewr6jWhvrdlvy7wBZExnztBL8DMEbOFGyERtxgBEo3SGNxVTKjcRm5goKBAZYM1YvPWgqY0vRfEJQYKCmjsZVFld0+7h4ZWtQ7INGw/RkkC4uXSEQASUYVRANQMqMZhOkDBSQBXoyqRgwynKh+YKFAOjRgYHGFinQIGNAGJiCxhMkeBpgsjas4THpuGIRFo9NXbv3KaRCRxwqNLAit5UBKeWi307S2//I2KJEsq76Nt/4yVZ5uowi25CHEwEGMPDjNogxGOkjbc0CMEoJ5YcfMmRAyV/VhDJiCyQVAQQlsvFb87ZgZrzKqCpZj33R4SVdrRuYprI0BmkhpQXnap5yP+ZKqm3zZoTMZ/CmI8x4x0UOBzKYbeIobmZZnPGnjEiqIxKMmVoPGMFvHCFY0ZCIG9y4BQc8VVaYkmvvbDXrbOXaenpf/7lGQoD/LbH7+DemMwTSPIEG8naExogvgObYlBTY8fwb0lmG8tWwfjGz//yvZ9DkAYHAycYyUNTOTEjXGAw93MsfQSemCox1SgYKamTuhACElghTDoSIA01gsyEMAQVAGwRiDsIeuwhTFYKi8s1AzCwOaim284yvHVLQpWNhUnmREkJOALFU5M6DY6jOKQg5wPTn6uNFagMsH4gRybSBkMxAAK2U6onMOOzPyQxolMHAAQPD0WAQhHNO0OS1Fl9LggA2EY4m68tDf4XfhirsVuZi09Z1pL3R5AzknH//5ZsRAhmPAprSYnqbRmmHpgBwDVDA4kfNdWThk0ws5PiQTJFsylw4pAQHjwZTABS3LZwqgGRzdV9MuZ6mgtQRAECyM45NEvStZXzx+ZDLxXpzYYF/TVjAIHzBxIwIbM7FDG1QARhqB+dPJg6bOtfTyVY5NBOCcDBjsxsOMtNjGFk+4TM3NCI2BTHbFVlWoy3gIyABx4io7bFXutzXJA8+c1Z//7lGQmD/LYID6DeTPAVgQH0G8GhAuUgPYOaStBNI5fgbyVoQtTT/eYX/qrSCTKRW1TaF9Eo2ckRFDeLgZlGodSREXAO5JprwOmJjBgdOpmDFpgRAZHHArOMiGTUhswQCDB4vsYTDB0+4Id8yjW4509JXslUzGzSylk0HbW/di7Kmi9cC2LF6nrVOIAYZ5NRnwWjKgNKL4xsDjRsrM1EQBU8xIyQRJCNGexCePiaCuCQZuUpkFZi05gnIhQJfGfTrmeZ2RIc4Sb87CHCkDGZC2OhaKsZ3tXO6yFwpH46V1YhPrzT2d8SVVVgQFGNFxltsaWxHmtAEXCagNShSFHCRo1IVMXMwRicYxvGnBCBBTfVdAVGGS1gplphc5orBJt93mg+/NOKgdzXJ21IPMQRVAHJ211RoSJjscXTKEAS9TSRI3dZPKOTVyQzsxBcYmEb8SGJqZk4OaeDmHXp7+i4giUIFAEe/zhP+glTdbmyd35Q1vCW7BxY8gc7PsyvK9Jqf/7lGQmj/KeID2DeTOwVEPH0HNoPgoQUPYMbyGJVA8egc0Nce6rSTHaP6X/GAYJDUWIBggPmP4cZ2HoVCgQ2GgDppP+bPLmsmh1LMZoWGFBRNGFwS9AyRCgYFwUDAosBtEwaECgJNK9bmWWapqtCGGGVVnvt9yzd4hzBHBtDuoCGEETSxADNAKJThz4zIDMPPDTUoyI5OINzb0gy8sNQgTOCYyNTNOGzSjUyZgsSJHGIKZCKACRqbNacVmzgSOJtN+rqZjk/pNV7tqigVI2yiT5MEggw0NRYTmPkYaBdpuogGWwWYPA5FKzcg6OTpI8uQ2yEyI8w+g2uc9VApSEo4HVyyCcZqmaQCtrpMPZIw3sSZDIL2dZ62a73yt3lIubUMfRLMwVMCeNOSMA/Hxp18xg7J6iJxZAoVNJFMVgDUUE/zU1cQeZCgs1Bsx8IywQ1ZwVDgoq8S7nGglUrxqavVA0t1vVXdmta2bz/+YYVVJJdGFVFF83z0w841aMFgTShP/7lEQtj/JfFLiDW9ICSeJ3AGssWEAAAaQAAAAgAAA0gAAABDSGTXyjF3DZrwOZO9wyHRWAyzQOCZKSCAoKLog0RDMMJROf90k9mHq9BI7ULmz05WPEhs0x27/3fUSJTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",castle: "data:audio/mpeg;base64,SUQzBAAAAAABH1RFTkMAAAALAAADUHJvIFRvb2xzAFRYWFgAAAAjAAADb3JpZ2luYXRvcl9yZWZlcmVuY2UAYWFPNEtKSUZFdVNrAFREUkMAAAAMAAADMjAxOS0wNC0yMQBUWFhYAAAAGgAAA3RpbWVfcmVmZXJlbmNlADE3MjgwMDAwMABUU1NFAAAADwAAA0xhdmY1OC4yOS4xMDAAAAAAAAAAAAAAAP/7VAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEluZm8AAAAPAAAADQAAFEAAHBwcHBwcHC8vLy8vLy8vQkJCQkJCQkJVVVVVVVVVaGhoaGhoaGh7e3t7e3t7e46Ojo6Ojo6hoaGhoaGhobS0tLS0tLS0x8fHx8fHx9ra2tra2tra7e3t7e3t7e3/////////AAAAAExhdmM1OC41NAAAAAAAAAAAAAAAACQGIgAAAAAAABRAKdcMW//7lGQAAALSRVHlBGACLEAWgKAMABKtQ3n5uQAYsQflcwQgAL20yQA4AAASOMbjZEAGNELrucDucT/c//93/ROohbu5oBiz0L//3f/y9z3dziITgAATuf6InXc0AwM4iJuiV30KgAhHR/6HvERADoeeH//5vEf4eP4ZgAMh4/+oEwfeIDkTvqBAEHRACGIw/OT5QEDhfqB8//BDg4GOGIPvL/5cHz/w///hibiJeHZ2dlaHbbyWQNhsNhgBhQcFxgzUsXwlwW8MpATK2k4MsR9k6p1KwUbMNWimiKMBCQyMQ0lA5IFjE7CbxAEiqQqRccS4oF4XAJvSLCaY5jEGICUzY4OSzGBYIEZpF0vFJaBcR2Se7rQlo3JI1MGKSij/+dKJgnRMDKv6v9NjpcIubnnRSS6//+Zuanz9BIzMGK36AAAKQACA2SAAAAB9e5h8jKnIh+1Rz1N3nJdfR2+ozizEfDGPCGf/Qfokv/SqpRABEgAWQAFXloA7C4GwetTREv/7lGQJgAOKRlJ3PQACKEG5SeGMAA8hNUUMJHHAlwBmNACIAGEeP2MmVCpVBdKA0oWsaaDoNChPjSxtxyM3KGVQ5SmVZIa/mPqteoDso5Lse/UrDzyQ9v1FlNc1/Kw/vxtdSte33wv/LxUvUuYdnWdIUDDeBv/8K7Im8FwrlfyeZ/7MAAAVAC/sShAAUlaz25PKsI0evWz70v9l7H/tSVOM/Y/eaCa//r/41gE0GAzfRKhNVVBUhAAIgvx4GmPq7b2MJgB9IajOeMZUuqec7WEEWMTYUy4/cnG7XRp/3kW/tw/rFoUw6mHsIFKsujG0GkAoEmWwmzlOyV6/cg45GYgjp2OSSCAiQniFUABBaoT5g47F/vh8Iv3BA4XDgPAjvGkmJujAAAKCZLADpAdBJCnXKhwlvZRs0+mqyUdbb/pq//U0l/7v2Z+GKkBCcECnHUGqomUCoYMvgmO+7+wMsMuZ+mVBcy9ZpsjQrLhHC0KTIWNyqtfXqP5Wa05Ea613lP/7lGQbAYPkWtDDCUNCI0CZYgQmAA49azjNGHOAvAak2BSYACihCK1t9TXEEVDYKbDomw+FB5hYnNKHiQTjYLpl4lFrKOOdZrqfVcdM9UrWLC2HpNaxa8y/3zrVSvr9f1/3d3wMo3dvHTFiZAaRyppAUeCwqZJ2Bc5V2/b6SS0ejT/0JR7FK9AGu/r2f6yUFpER0wI7YCoSpfsPNyVnZNANLTXYBg6/YwyiT/W7GZRIsalBppHJrxsaijh1ctE2ar+crDqeY1+1NrzhpqjQlCZODowSpKfWvqM0l04GZUYCDCm2nI9VmVSkDHmsZf1VhTf28/Kqun5/w/htsGWugS0aAAIxUJKhkRDpySCIzxlZrtqgFNS9NGStuH1pV2UseGd1IoMKx6vLGn9JZDP/ZQACXkBQgALCM+EYAEI7wLxR1FUCI/iLCAnEhLOCQp+F5qVr8LPaJFDUTx81EoDKfBQo1Itu/ALVSIKSFe6iTGBaglLtWqUNVZslGUiyxJOJIv/7lGQogBOOScrjDBniL8IpXTAmggwwqy+1gwABJp6ltphwBGCZuSzbztuSW3wpMzYUYp//btf4qyzXS5Yook4Ua2K8FAAIroFaZABEoaQ0xzNX5kg8cJIpLcN2CWX2YEWDpZ8p2daUGNLDehv/Z//KSP/ckAWTeuWupotKPAlSKyPy9oq38FRRnWUYt2Gsx2BY4E2WiZ7JjmvGTeMrpP3psbO1bXrd1C8w7X7T/MzHyc3GTi9So04OQNUkqYlhCRWlol250suexRQiKICRUYortqH6jxIAXO7JyZiYT1FNRMB0Xh+i1DNAlUYMThsKnMY0QkGWaezOVmX0LIqGxUKVP0PuiDq1OndkdEtc5P9U0nZ8sSHmdtu2rypY74JLWqRgKRmPV7PZarbbRIAyhOHAjBCBETCiown1W11wMbMqXAHg1yl8HUHpYCMHVdGRXvw/YAQAWhOOKEzEVjZ1xo+l3xAUagAcBahzaa4GTpCYodSQI09eJz8dcttHQZIX8f/7lGQwAAU+RtNuayAEVCfpn8YgAA8sqT59rAAAwwYlz5gwANanUUaWnRruPN+lZE3/+vt3Y1a/+46338O55xumw1v61Sxu5nhUr/r73dW6fu87/547xp8/5///////OYfzf//2FhQ7//4tqMAYAcQUAgAhE7VbskkaQAuwnbQ4CeDOF5qxDJ3z02fP4Jjga171lkNF+2fYwhY6/7+Y7q644/ifZ1RItF6mHRktOUvXxsbi7LkQpG/O/yUbW6b8PAJzW8DIQxsYtGYZeY4ecx0bloikZEKVQBq+hzwRpw5oCpqGZqhhiyJpDppY1IQBNy3ULTI/LGZUsKgJYpMO9uU3JdSxGzr//msday7+u7uXecy7njS5Vd2cdZ5drd7r/xxzu3uJHkFO4MgHCZI9gIWgqLVhC2+2NvqacSJolk7sYgyTj6sJgQAHPmDxhaUmCIiixZEXYNf8l9Ii9Q621v+z/+zt6c6DwaItEFCBCHGVtRsY2aKamcxR9owVIQ6eaP/7lGQLDIPPM8iTeTNAMEeZ1xgifw1gqRxMmHSA54ylXPSJkM7GjTDMA8B+eAIF0RKRjRmPdg2485hopWEwQnhRBXJF3JUxVuUNWK7TlLuga9TWJ1izKOoiglW52JImxVc3J3ZJffm97zE3k1KX2nea9/f2bPiciCzIzYptxQ5fTUmRSKBUY5IAQJlRIO8LZHERiGnrb3igFUs////L9SmMtf/xQQxCU9P///1BEjl8XaHQIGW/hPSHCCih4hjCkxtLgU8L6EAIeoaSBjCjFAAfAUIBjEKBiBpPGAIbCr1QWrE5biyltX/g2kvJgVFJETjny4nMolTARpzGZnFBmssMlIu8B/0QBGFQI1rYkYoLPctGVWImefBNwuTopwxIJ/0I9Ii7E0mOvoYW4+DLeK1QlYh6q44TLGwsJzbbOJZjqj6P7ejKXULcPFC4Hs8qgeTRcjqob/f+Kta7++5vZYboMDgCkHGGAODQEOSABYZMcs2Bl0GRJFQpI2s1MyCAVP/7lEQRjMLVKMeTLBugXgapA2HlSgqUoxxMIHMBTY+jSYeN0kdMU4W09yS7AyigeCZSI/q77Hk/HLHjMl6f+S3ZnEDhUKhNL7HoNEh9nlDyNxgiDwTG57qDVTDZkaSKDdEdTJkDADwzDQkWi2axkUI6b4ko3TDmFLTpO4K2dT5qfyuT3RRIdWIBNmupdZkHEFLuyOlBIjFM9n8ykRgoysVELb5EujsLkcXSttImAIm8qKmldFgqKipc0fqoPS7JR9TEQtVXKSpeM1kLHT2YuWLEKFMAiKX6MjJU6oiwBr3QoNB0xrOjbPLql1mI9hq9XUPrIi3Vtyr802vGDisa27PvHLYdNVlofRsiK5//c0ZAAbKsgmvRhEwfCLE5WNu6X+IFKcoTkJYiEp0YEieKU8rEFRNFTVHM0agXG3C+VMu9hqrzuiUwhA0vY8OIFR7KJESpODKtFCQ6Z6BMTEgL/2OsbRlVBiSw5JBeo0kTkt1+weJHAR2C6xKZjmIxDpF0LP/7lGQPBMK6KUaTCRyQV6iIsWcCWAospSNMGHChZRkjDYSOUDCxER2jPysGx2uuNFjxHM5l/BK7meRHwmZzvn6FcoR38rFf+kKNqY4pNkxGWSPTQlocICfxVTSv+1yL7oluSyBaACQjIYUMMkEKoGNehYVLt4CprMkpuOoOpYpdFY3ANyKS2JxfgcIHuoMBRt2rLRuyJVHK9yTfVEcsOUkb7NMtTWVyoZmv9fOgC39KwYWd/9LADliQAVWw1BujMGfR12VISV9QyTM6jeVmlOkzOUdGGhqIkbXprECt+EZ7kpKSqINlsDXJcE6GdnlPVz8WocgZhlCyDRCCtn3p/c8DO0f3/1uUhKJAxjxUCpayg+ZJjG4hIhAIWChwVD1oTix2vF0m8aQ6jMYBis0mKRUStvEST2HssM35YxpXiwhGW5cYMlmSf58yJ1IYxaIf/6U/Bwfcj0sN9gmD0n///pVlAAXdo0U+3h7IIJGGkX0UsW0pdCBCuwVa4SnUCAQoM//7lGQQAMJoIknR5hu4UcUYw2BimArcpRJMsLCBURUiSYCO2IfplqryRUVtuAsf/ynhJSQ5GSDmUzBGbrD4kNgsZfab3PMFQR02RX+3/Rr/6VJCiQNL7YkNBawCeIpF7UGgxKPAapRwBpdZctxVFZqvm7Q2sLcqAYJxhSjK6MHSz0jWTAhJ4Z1oxY4clb/LU2EUOVQ5U+8XY7rYgxRjjbWt/6ahQC4k6igTBMtPCEyAQIobrqpC6RCcygADQoRil4QhhGpNmbJoiD0hFw5CoNtZJ6/qfB3d3Ou+pH9d6pOhyPjGo6VURFz5hrRFepZEYjlY02vUuo2r/3tAgGhQLkFrwgANavUwMBNQeEz+AoBxSo2Eiu4MUpR6W+/8w1yG8ORGkitvcXzz7sYhRUqcgkzLaBSxQ/TKhIT9ED2AoPEgq0JFgkh/QXNv9Q6M/9osCQdtbItIC5nMdxB1WSQ6DxFmEwKonqAMCIqY11hIFN65NbT4fL57g8PG3oGIOsIBBv/7lGQZANI/EsjQLzBwT4UogmQjtgnwlQwssFJBEYkiBGwwOLgvcXeKjwzclWLB4TBJH/93/JOp/91KABWaKGQochkUQSmEEHemiUpsYiCMgkcHELuSoUNLOrjaFLuTDbV5THYf7+Pc69FdYzNuUshErwsLMHAtbjvyiGMuPNi4Gnze/eNd5GGiOAXkGgEURVmWoBvRGYyE+FS/rEldAwQvoFgUl01QSQVpp1tCjq9W6T0QrPlLFLudDADG3fb2+6LSRpWv8MTHCjHkb20TYFNWXVCoC2VRqjTjxKizBUVjTsIEBtNugOECE+DiEo8vFzxQ6KqunZUuQwHBUZKoS0Rv5E/sUks97B6nE0odkVQgIRunrO3pX0GyaOqPaiqgoEi1KljGFKiyOZZdC4EQQFF5GFpHppCJLlgpUibiD4RhBCP5US5yBzzihxb/TWhhpF9UKmi23YoOhss7QmlPkAOxX9OFAnQxsuCcGGcwVUr8ugaqh6JGSaZAKehAGgDLlv/7lGQxDPInE0MDDBwQR4HoYGMvNghUTRBsJFBBHJmhgaCKqBoE+IyycpE3ROoVB2QFXBR1Op9xNYOzYC88EXILoanaPMPZ6S9zn5JowcUiAA7t4wqBbZcARKWtAEvVTMqyhCsSOSayhzA2kogtbf42RAF/YQrzQRB6hsk2VR49L/6e71FX//97fbpUU3cblRas6KsDuiEcZdsLAA6Okwj6ZoWcgEXKCAalCHrUwURUBTkUauuk61rKXv3byNI5R//P96gLES+MzSIZESl13945T+C134v/9VVAAPXhwiK1ZeAcdmiK5YGuR+RaqEgvcClplrRDpN/AkAhgPuXkSrKVbYBDQz6vWWjH1eF3L+hSPd7eq4lo9LTRpv35IAgABSYUdcpLh014jRSb4PODAxYoY9QMtKuZib5kyF6T+dQqUuny48z8Z4mh/zSPM1dT4TfYSV4ceh/w0j5J+3++ln7mhIoEpJxMCRclVd61GkW4lIR0Q04VMzkpFtDUhJkNLP/7lERTjMIcEEMRmEhwRcIYY2cMRgbEKQ5mPSGRFYhfyZwM4BXenW7/kv1uSJg7UHfPSx7+e/z37ZZ//WEADQ0KAmYWjgZrx00HG4a4AMmECMeD/Y1kLpSKXM+MsgMlFVkoaghSyHhgI5Z5HDvU+Cq6g7nYlBV//ErhL/5V3/r/1akIAAKAo9IgpPJbqCKjT5BwjGgLFGTDpS8iEtMBdbOHgguDBGKBcMhYKgKCwHjA2MDYwD4yHi5AjUXUBgwQdHSy2WWWAwYKwyNNVX1V02/6qqqq4apKr+2///6aplitvqqG4AAHhafhxmKS4SUWYSERUexMxbCTlaZSGqYRDI0dKF1F1IH+DVU0000VX+qn/+hMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7lGR/D/MCISIrCRwyL8HE9S3pDEAAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",end: "data:audio/mpeg;base64,SUQzBAAAAAABH1RFTkMAAAALAAADUHJvIFRvb2xzAFRYWFgAAAAjAAADb3JpZ2luYXRvcl9yZWZlcmVuY2UAYWFPNEtGR1U3dVNrAFREUkMAAAAMAAADMjAxOS0wNC0yMQBUWFhYAAAAGgAAA3RpbWVfcmVmZXJlbmNlADE3MjgwMDAwMABUU1NFAAAADwAAA0xhdmY1OC4yOS4xMDAAAAAAAAAAAAAAAP/7VAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEluZm8AAAAPAAAADQAAFEAAHBwcHBwcHC8vLy8vLy8vQkJCQkJCQkJVVVVVVVVVaGhoaGhoaGh7e3t7e3t7e46Ojo6Ojo6hoaGhoaGhobS0tLS0tLS0x8fHx8fHx9ra2tra2tra7e3t7e3t7e3/////////AAAAAExhdmM1OC41NAAAAAAAAAAAAAAAACQC3wAAAAAAABRAUlE+Mf/7lGQAAALLHM4NZeAEI+FG+aGIABGtSUtZyIAAvw3hwzSgAABR/Y0YAxkDJMA0k01wh8wFj9/Pu83SV1AQQxhgEQmo8YDoCoJY4eArGRjJwXBky/j793kTWfimrvImb33jWXkTQnB/5RywfP8Plz/D/BMP8P//OFDn///D4IABaJ7HEQvdwAAAERC3AAAEHSjpOJ/8EP/y/+BHf/yn9YPnwAAAFOCQkEQkEBAAICBYzJ5AQCSB3jij6NPhgxWXTCIYayuUWJYKDMzKpNfA5Q5Ymi/hwwviJsJ34emISieEkfHWK6M4LPKdFlr+OAiZWKhEySZa60fx2kmM0QUvEWO1r/+YFIpkMJQi5FDTqU6lf580NTY0J0vF0mTn//+ZmJgX0zQnzY1Pl4umX/9Qt/xhyH2EQ7+7eY7LQGg+bpbin2l4IYtkoqdEMHpGnbLmp+YzsxhMK/hd3lHbav+tShAAM0mU2Q0HEQQDBQkwwUzAEagmROLsEgQGFBAZlUPSaf/7lGQQiOLQH0SXaQAASMNIU+0wAAjUaRTspGxhBQyhAY0YqAzRQqG2FLGMeeHpImZjmKJFR3tE7NMxbM0Sbw5uHA1DRGHdQdZaSLcNAquV6Cru5R78qd2h33/9aQAAClPYA+qB0UeM0RswtwBOCZATI24IRM+gZekneQ/Goun3X4pwG+1dq/85/Xpvz3/Ta1f8cOeLEVUX1UqV/0roJbEfp3J2f6aFIAAuF5om7U+3VO4LSnzM+qpWGOm0eah5YaMicWpVpoJfJRjzqwyOyl0rgx2b+K70zV/9XvdTLV8tThUgfRRJEdW67Wb9NCoM+71JOmBAWQmFlGdQERlJtpSDxcuD3kVJBsCvtIHNmwVHAGi6LE9fX9NLztYUepJkPhUt1yItLxr3f3Wi3/9lAMyw2GICR1LmAlcbn6Y1CQrGXwZbLpKKMrTSZE053weXmDQ/xUTJx6bjRrBYHkg04oDgPIC4OBQTvQ98xmgmREpYAnLf8ypn/RvjRZPulrl27P/7lGQpDsKeEEGLWWG0Q+LIU2kjZAlMaQhNMG6BOA3gzaSOCF+gEAAF6zGX2haqoYMIT4VCBawDkqWDS14MzY0Jl1EapsKmFJCgbVAtvGZlPqBhYePAJVovX6HIdo/+9ur/6mru/713bkiUPEnqYYucuQ/hhqJFnNdTAQeDQCAXbDSQ6s9alHMXk/Y9TFI/Qbr6ICOJhcaTNXEqQKgM8oke35pYyQlPR60tfFpX/std//2/7AAAAjLTWleLpMCgMtEMlbPgZOqCCKRkhbQ32U3ZE1h01N48yZ/wgfIckGQTPXDGSxtD3+EGMBXMWJolSAtb9WpQKSP/DQ3FFbv+N/+h6yCCEnF2RFqkMBU5XYBRL9gnKRPTDK32kSQHyikEsySQenQSRVg9csVV29w2u1NOL2ksjkzWu57P+npsYr9cU1F1Wf63k3Wn7iSEIAAAKdsQWxpDRKYLtBZOPwzrkxCbMyHRoRcia70pyEBYjEce09OO4S2fnBhC/PUMStPTvf/7lGQ/DOJWGUMbLDMQTQMIQ2mDaAmkYwhNMGzBN45gQaYNoBInGhtB6nbQpN0kKf+i5CUq3fSi1X/s1VesABqdnF74W7owNBRcaTEd0ywdCeChTMk1WaQgIWEAdS6009SAtPo/ohOc/p9BuDIMBQee8mx35bpeZ+2/aUpHLLs8wh+t3up2c269XEMuYmwJhJhiIC9HQmnDpmGUD0Ma7lA1hykXMJAFA3A8CSwKTc2gMSckJpvdzrNwOSGrwegrI4Eos9AYHeMRVGgJgAAxFCYhV5pubO//Z6kklAtwTEAYMq8UIXwAGBUYMIF4fgIodoz8/RtL0BsmDwCe0YLqFCyiwMnX/mvZ/9H7nabnbaM3/7XqRTQzS9KMytAWEoymKfmWxnw2GpxCqpwQy0+GTiz/PzGJxn0NurGLdQZ3GpJUlpYxs7x6ovGMI1J+KkwA1BTcKTAQOBdmn63nxiUhxSAFex3UOqFwNCjJywwIuPBNTYRI2gtLUImIDWuqnWU0eP/7lGRTjPHtCsQZOGCgSSN4EGsGSAwgcwI1tgAA4wigwrTAABBNB4cUSE/xGqEws+6z6b1/3vnc9+JmF20d11ehMsiRAJIeF0LJAAEUPYJdnqfmDy7uZuIdPITSqNy2psYypNJirCYojnNqCAyOFGpQTBTwwwplDJXeXio1KI4AlAZbgo0mPpdXPsY0IjsOQXMgqD6gRV/SLXLt//jVAAAAUgFAULCxawwcmLXiMtNkkjiiE1mAHBEzW4JTZYiE0HCpaF4lrDhGqOQhwXyebTgL6ulqCZ6PZVK8am3G2CrqDBlnVEaMpYkKG5PXtoGNxsvI1seke8H71e2G/HeWjTZ1TOMxM0mzJe0eni0vTF61v9x4mcRcQN6rnOt+F/b6zXfxrO87rjwPimryy/N/Pa2Jq6vTe80+KZ3Nn7/9JIefbcmv/+BP/+gPAAAmAQAZSJAgHJgBvNbMaJA+ZsDgiJM+NQBGc0WzjQ5OBRgCwLMHBQwsChwCq1htIBaO7JfB1f/7lGRxAAVZYD+WbeAAsulHoc5gABI9F1e5t4AQ6A3hQzSwAHZV2tFh6Mao4SpN7oeh2+zyPvTL5v5W9rAJE0mZlsPvpB/0TDKV+ovu5hWlcpk1qnsV4eiOrt+xfg/lW9nnPRKT18OYyiVRLuPMf1y9++Umv5+f0FTmHd7r5Xd63zPCpYz7z+fqxjj/8y1r87NUMMxzqm09i2gBKVP//5CgICQaKsZnM1gMhkNBKBC+6PBggcvo06Jn23Aw4LB5ZVpLkRsw8dIgaBXJOOUFuGrRRpR3PTcJ4CofVqzs8AYhe1f8wYmt0oo1k50LOhhhPo3+7/9OKAy4URX+2a1////V7OdDJ6PP8Wtmv///8RRq+PEzd5X+vtb/////qyIz33mHHeHAqCpH/kAfNRAWKnYiPeDSE6KClgwMjOdFRrOCWEIAzSdNOXUrS38gB+xi95GEdtGzzRZmXtXqq87TN9TLHs3TR9r/3rGv19QARTcgKBpGK+McY4ZCRlGnaGrqvv/7lGQKCNODJMg3eWAAMCIIce0MAAl0YQxN5MTBRhEgQaSZ0MaUpmxknjMGHiCsYCgKIGBWMBoDkwNAJTAaATBwAKAVtWlJDAGmSRsTuHOhyTpa1rf7ZctbtNW7ab/ulsw5reTrWtNXHhZUFWDqhVGdplSTiWsFRKdWCpL57//yyAZP6poZw0cYULlhEMLsjwJeyOjMoMkuFeikSqwo+cTFKONccMRAXWYYRopeZL+y0UBHOHgB6HAJcYCbn0KZhKsHZCZhZ9rz6S1YsMyoFSBNIoHJqf5lpan/mFz5iDq/04CiUXSW2hMn2KJqfQ4Z7+eT/U//BXnvi31pEsYCiQxbY36g3Wg2gEyBg3hYAkiYwIA6KKkWWRlPhpqpBIQAUkj9kY6GyM1pMAFQpDMftpBV7kGGwfbN9vYfbV0lln1NQAhxIqm5ClMzfsd0q20AAEqMP8LkrJBp544mcQDsBJFXSX5WFqbjexQT/QjCFbe6yzQdD5MzMqFKRIGvqax19P/7lGQZCIIYDkKbL0IgPWM4t2EjNoiQQw7tYSSBI41gQbyYoZRjiYY8K/7Z3/9nfto/TZpqASUiSnLclbOiwIY4ulI5DIaQA0uwzwYDZHGeFctS75oZGbzzrJRlFnEdNTf2/7K/6yn+AHTqKtHqYtuxPUEkklOwBB3CgQxSM6A0LjyFgGCagtmYCy8NiNsaM/YzvM+I0DWq2sCL32i4PhuA27iKqO/P/vpxT85R9CelaW2jv/6qWUxdwBDJkqeebYm1oRzPH+mf8wgFB1dK7z5SCai0sgDPB4ACjEAAGSO8Hppxf31zZRR0PnopQWIs1SWMPGT9c4uEeL1/v919rEUAIoAul9D0PggqY+uUU2ponJGUwcU1lHqw5OL9YsFVDzzH7hANd76qP6v6//1/0q+vp96fG1ANHF5AkpACyYA2HthxowWiOOBJggsmqsRWyOwC1yJMXKWLMANszjQPQgR5agg8mk+CbvH8rJDfDVIJr8mdQ/0uvqX2XuV/pFQegf/7lGRACOGtD0SzRho4RyRIEWzDdAfkYwxNMGqBCIjgyawkmIFflO0DFDQThrkW3TyQpac7K5yKUuORYkcPm6gtVFEzr5TJisPU7kJA3epsZ6a931/9qmHKszc3/93/0i5HVhSVKZDkcbUac6P1J4J6l6wElksNvbIR84HHh/H43q87QFDabu2JXC4mHh4qjuQGTJsuSPJvMpZa/v1f21fzyQAAAlZqHUbDKo9HIEjgguFQJb9Qdnb1Tazc4y/8Ul8t8c5b1HHGeLIR+eYmLEFgQ2VzKJMy/6Wfbp+UVVdd/t/6mMoWABw4YwSmWoJqjWeFSlgqLzGkgBGsCm+0BcMgWAdALHQTYEi01WSI4T7FFztOzf5Y+1Yx2tk3CveXnaMBNak72jDyy+2OQbuG9ZJJScnuM/oEMNLsBZGCRzwYhpIHVp/WAzcwJTCVkuOEZo0lVly3kG+kz+jnvoWip6aPOppI//USpmfFrowcy6JaTJEARoM0cBuk7TXoMp6WL//7lGRvDOIaGUEbGhjgSePoAG8JNAbgJRJsvMRQ+4wgzawMqBb5nWaR3VpA7v3U78/rmDRj+u7qiqe7a6MSjoyXZ/U1T/+/oUsAJBRScmNxOwmcOIWaj60kUCVpnVbSKdKd4YOCxMp0XvoIJf1fZFmf1/3W/9CGfU7f6AQAW5o81xX5s9nlVbHhC/pbyCA1oqFTYHAWntDpEdQzBsNg/U5JFYY+Ou+n3+pC/9//vTd/7q+6CwsKmIGRniEcYbm3EbKhgkfncUImZqpc0J625txe0ByAwYyDAmcwBW7GaG1B4OvOdDvfImz8v/4yRRwCMFklmXA8BxmVWqNMXF/9T0IvIrGRBhn1OMG4ZamThoNE1xuJNo/P/EVQfBOeISecGVDpO8hYdARzdISbHVOKKCx9evG1ZqhQ2Kf5/4UIvU79X9ZkBMHAE6NnOj6V48YTKCwBCRjZUGADZ0Bxm9YZk4SheqRM/ZjGV2wnt/rD2XOtVgOEGQH9IsETwlKCiD158//7lGSbiMGQDkS7CRGkN8H4Q2UjRAl0gPoN5MUBDhRfgbSNoMG5pev0J/QAACnvtc7ImUHfgGvZhHVGIGKMnC5VackxBaQPHzWwsPBww2uoKPLkSHvtT+539v+Xe3/oZQ7Y7xbqb6I0XyM8mNJYNuXPddHQZpARkiK9SqCXxA7H451XjjirEQpptZVF3CWklVWoK0MoS1g6kLQl6v+dgkoEL9QKE2ISlP3oX8zEBkAMDADBzk6gPBAqE3B5hQKXaA4HRUzpcI4zdl8HUNH3FHqInUsRA83sl6lnvPjhqTOHCGHQ6JwdPgMUsDQwUcfHdbCVe/99MEDwwaMJjjFc8zq8NJKzRUIxoZRxSZKAMvios1ugCUmHIAqZ1PEeiVWxVHgXIUNzU2Uus02eahc5nMXR5Ciw1Q+DmqsFIRQ7BqWLhNy5oVcdWInh387/6AAAADFhE1zA4DMwBg4nMDXaAOKxNYOLhgQGnKBgLWH6WSuxPqEv67uctpceYwDI5ZFsfP/7lGTND+IpGT6DbBrQO6G4I2nmJgisgPgNJG7BIgzfAbwYqCJwLWnbjzJZMbeTTzDX284S0RHjzWgqAg4HCMkqu4jG87G4C1/2//5XKmMtCjlLsxfsOlkT/jk9PEM0wzVl4ayx4qBIgMg6IiVzISI8DYCwXiAO42CoQSEnLonEsfB2EkrF0Ti4fqXtz6hggoKhrP/WGrBaGQELCzOxQkNCvijZoGRI+gKPSEm8CinFkmVcGNWh4Q6rI3WMQXDhoTpEzn0CyQLCMIN3Hem6Kq6QgBoKsEyZkVCE6gbdsHoSJR7PqbiYhOoHsy8kBTLU0elpRbqWCaEtKkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7lGTzjvLAIruDbBtgXOP3g3NGLgxggMwtsG1BHgyaQayk2aqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==" };
    function sound(name) {
      const audio = new Audio(sounds[name]);
      audio.play().catch(() => {
      });
    }
    function commit(move3, remote = false, remoteClock = null) {
      const side = move3.color;
      if (remoteClock) game.clocks = remoteClock;
      else {
        game.clocks[side] = Math.max(0, game.clocks[side] - (performance.now() - started)) + game.inc;
      }
      game.moves.push({ from: move3.from, to: move3.to, promotion: move3.promotion || "q" });
      started = performance.now();
      viewing = null;
      sound(move3.san.startsWith("O-O") ? "castle" : "move");
      if (!remote && game.code) online.send({ type: "move", move: game.moves.at(-1), ply: game.moves.length, clocks: game.clocks });
      save();
      render4();
      if (remote && game.live && viewing === null) board.ground.playPremove();
      if (board.chess.isGameOver()) {
        finish(board.chess.isCheckmate() ? board.chess.turn() === "w" ? "b" : "w" : "draw", "Spielende", remote);
      }
    }
    async function handleMove(from, to) {
      if (!game || viewing !== null && mode !== "analysis" || !board.allowed) {
        board.sync();
        return;
      }
      if (mode === "puzzle") {
        puzzleMove(from, to);
        return;
      }
      let promotion = "q";
      if (board.chess.get(from)?.type === "p" && (to[1] === "8" || to[1] === "1"))
        promotion = await choosePromotion();
      const m = board.move(from, to, promotion);
      if (!m) {
        board.sync();
        return;
      }
      if (mode === "analysis") {
        analysisRun++;
        if (viewing !== null) game.moves.length = viewing;
        viewing = null;
        game.moves.push({ from, to, promotion: m.promotion || "q" });
        render4();
        return;
      }
      commit(m);
      if (mode === "computer" && game.live && board.chess.turn() !== game.side) computerMove();
    }
    function choosePromotion() {
      return new Promise((resolve) => {
        const box = $("dialog-content"), dialog = $("dialog");
        box.replaceChildren();
        const title = document.createElement("h2");
        title.textContent = "Bauernumwandlung";
        box.append(title);
        let choice = "q";
        for (const [piece, name] of [["q", "Dame"], ["r", "Turm"], ["b", "L\xE4ufer"], ["n", "Springer"]]) {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = name;
          b.onclick = () => {
            choice = piece;
            dialog.close();
          };
          box.append(b);
        }
        dialog.addEventListener("close", () => resolve(choice), { once: true });
        dialog.showModal();
      });
    }
    async function computerMove() {
      const current = game;
      status("Computer denkt \u2026");
      try {
        const r = await engine.evaluate(board.chess.fen(), 700, +$("level").value);
        if (game !== current || !game.live || mode !== "computer") return;
        const s = r.best, m = board.move(s.slice(0, 2), s.slice(2, 4), s[4] || "q");
        if (m) commit(m, true);
        status("Computerpartie");
      } catch (e) {
        status(e.message);
      }
    }
    function finish(winner, reason, remote = false) {
      if (!game?.live) return;
      game.live = false;
      game.result = winner;
      sound("end");
      if (!remote && game.code) online.send({ type: "finish", winner, reason });
      status(reason + " \xB7 " + (winner === "draw" ? "Remis" : winner === "w" ? "Wei\xDF gewinnt" : "Schwarz gewinnt"));
      if (mode === "online" && game.opponent && !game.rated) {
        const cat = category(game.base), r = rating(cat), opp = game.opponentRating || 1200;
        const score = winner === "draw" ? 0.5 : winner === game.side ? 1 : 0;
        const next = updateRating(r.elo, opp, score, r.games);
        user.ratings[cat] = { elo: next, games: r.games + 1 };
        user.history.push({ delta: next - r.elo, date: (/* @__PURE__ */ new Date()).toISOString(), code: game.code, result: winner, side: game.side, category: cat, elo: next, moves: game.moves });
        game.rated = true;
        game.ratingChange = { cat, before: r.elo, after: next };
        write2("profile", user);
        online.send({ type: "rating", ratings: user.ratings });
      }
      save();
      render4();
    }
    async function reset() {
      stopSearch();
      if (game?.code) await write2("active", null);
      await online.leave();
      game = null;
      mode = "home";
      viewing = null;
      board.chess.reset();
      panel(false);
      render4();
      status("Bereit");
      history.replaceState(null, "", location.pathname);
    }
    $("leave").onclick = reset;
    $("play-nav").onclick = reset;
    document.querySelector(".brand").onclick = (e) => {
      e.preventDefault();
      reset();
    };
    function setupTab(computer) {
      $("online-options").hidden = computer;
      $("computer-options").hidden = !computer;
      $("online-tab").classList.toggle("selected", !computer);
      $("computer-tab").classList.toggle("selected", computer);
      $("online-tab").setAttribute("aria-selected", String(!computer));
      $("computer-tab").setAttribute("aria-selected", String(computer));
    }
    $("online-tab").onclick = () => setupTab(false);
    $("computer-tab").onclick = () => setupTab(true);
    $("computer").onclick = async () => {
      await reset();
      const side = $("color").value === "random" ? Math.random() < 0.5 ? "w" : "b" : $("color").value;
      fresh(side, timeSetting(), "computer");
      status("Computerpartie");
      if (side === "b") computerMove();
    };
    function hello(target) {
      online.send({
        type: "hello",
        profile: user.id,
        name: user.name,
        host: !!game?.host,
        ratings: user.ratings
      }, target);
    }
    function snapshot(target) {
      if (!game?.host) return;
      const clocks2 = { ...game.clocks };
      if (game.live) clocks2[board.chess.turn()] = Math.max(0, clocks2[board.chess.turn()] - (performance.now() - started));
      online.send({ type: "state", state: { ...game, clocks: clocks2 }, receiver: target }, target);
    }
    function receive(data, peer) {
      if (!game?.code || !data || typeof data.type !== "string") return;
      if (data.type === "hello") {
        if (game.host && data.host && peer !== online.self?.userId) {
          game.collision = true;
          status("Dieser Code ist bereits belegt. Bitte eine neue Partie erstellen.");
          return;
        }
        if (game.host && !data.host) {
          if (!game.opponent || game.opponent === data.profile) {
            game.opponent = data.profile;
            game.peer = peer;
            game.opponentName = data.name || "Spieler";
            game.opponentRatings = data.ratings;
            game.waiting = false;
            started = performance.now();
            render4();
            game.opponentRating = data.ratings?.[category(game.base)]?.elo || 1200;
            status("Gegner verbunden \xB7 " + (data.name || "Spieler"));
          }
          snapshot(peer);
          save();
        } else if (data.host) {
          game.hostPeer = peer;
          hello(peer);
        }
        return;
      }
      if (data.type === "rating" && !game.live && peer === (game.host ? game.peer : game.hostPeer)) {
        game.opponentRatings = data.ratings;
        game.opponentRating = data.ratings?.[category(game.base)]?.elo || 1200;
        save();
        return;
      }
      if (data.type === "state" && !game.host && peer === game.hostPeer) {
        const s = data.state;
        if (!Array.isArray(s?.moves) || !s.clocks) return;
        const isPlayer = !s.opponent || s.opponent === user.id;
        const side = isPlayer ? s.side === "w" ? "b" : "w" : "both";
        const code = game.code;
        const done = !s.live && game.rated ? game.ratingChange : null;
        game = {
          ...s,
          code,
          side,
          host: false,
          hostPeer: peer,
          guestPeer: s.peer,
          peer,
          opponent: s.hostId,
          opponentRating: s.hostRating,
          opponentName: isPlayer ? s.hostName : s.opponentName,
          opponentRatings: isPlayer ? s.hostRatings : s.opponentRatings,
          hostColor: s.side,
          ratingChange: done,
          rated: !!done
        };
        mode = isPlayer ? "online" : "spectator";
        viewing = null;
        try {
          board.load(game.moves);
        } catch {
          status("Ung\xFCltiger Partiestand.");
          return;
        }
        started = performance.now();
        panel(true);
        render4();
        status(isPlayer ? "Partie verbunden" : "Zuschauermodus");
        save();
        return;
      }
      if (data.type === "move") {
        const expected = game.host ? game.peer : game.hostPeer;
        if (peer !== expected && !(mode === "spectator" && peer === game.guestPeer) || !game.live || data.ply !== game.moves.length + 1) return;
        const previousView = viewing;
        const side = game.moves.length % 2 ? "b" : "w";
        if (mode !== "spectator" && side === game.side) return;
        if (viewing !== null) board.load(game.moves);
        const m = board.move(data.move?.from, data.move?.to, data.move?.promotion);
        if (!m || !Number.isFinite(data.clocks?.w) || !Number.isFinite(data.clocks?.b)) {
          board.load(game.moves);
          return;
        }
        const c = { w: Math.max(0, data.clocks.w), b: Math.max(0, data.clocks.b) };
        const rtt = online.rtt || 0;
        c[board.chess.turn()] = Math.max(0, c[board.chess.turn()] - rtt / 2);
        commit(m, true, c);
        if (previousView !== null) view(previousView);
        if (game.host) snapshotSpectators();
        return;
      }
      if (data.type === "draw" && peer === (game.host ? game.peer : game.hostPeer) && mode === "online") {
        if (confirm("Remisangebot annehmen?")) {
          online.send({ type: "accept-draw" });
          finish("draw", "Remis", true);
        } else status("Remisangebot abgelehnt");
      }
      if (data.type === "accept-draw" && peer === (game.host ? game.peer : game.hostPeer)) finish("draw", "Remis", true);
      if (data.type === "finish" && peer === (game.host ? game.peer : game.hostPeer)) finish(data.winner, data.reason, true);
      if (data.type === "rematch" && !game.live && mode === "online" && peer === (game.host ? game.peer : game.hostPeer)) {
        if (confirm("Revanche mit vertauschten Farben spielen?")) {
          if (game.host) startRematch();
          else online.send({ type: "accept-rematch" });
        }
      }
      if (data.type === "accept-rematch" && game.host && !game.live && peer === game.peer) startRematch();
    }
    function startRematch() {
      game.side = game.side === "w" ? "b" : "w";
      game.moves = [];
      game.clocks = { w: game.base, b: game.base };
      game.live = true;
      game.result = null;
      game.rated = false;
      game.ratingChange = null;
      game.hostRatings = user.ratings;
      game.waiting = false;
      game.hostRating = rating(category(game.base)).elo;
      viewing = null;
      started = performance.now();
      board.chess.reset();
      render4();
      save();
      snapshot();
      status("Revanche gestartet");
    }
    function snapshotSpectators() {
    }
    const handlers = {
      message: receive,
      join: async (peer) => {
        hello(peer);
        try {
          if (online.room) online.rtt = await online.room.ping(peer);
        } catch {
        }
      },
      leave: (peer) => {
        if (peer === game?.peer || peer === game?.hostPeer) status("Verbindung unterbrochen. Die Partie bleibt lokal gespeichert.");
      },
      error: (msg) => status("Verbindung: " + msg)
    };
    async function connect(code) {
      await online.join(code, handlers);
      hello();
      $("room-code").textContent = "Code " + code;
    }
    let search = null;
    const findButton = document.createElement("button");
    findButton.id = "find";
    findButton.className = "primary";
    findButton.textContent = "Gegner suchen";
    $("online-options").prepend(findButton);
    function stopSearch() {
      if (!search) return;
      const s = search;
      search = null;
      clearInterval(s.timer);
      s.lobby.leave();
      findButton.textContent = "Gegner suchen";
    }
    findButton.onclick = async () => {
      if (search) {
        stopSearch();
        status("Suche abgebrochen.");
        return;
      }
      await reset();
      const time = timeSetting();
      const s = search = { lobby: new Online(), peers: /* @__PURE__ */ new Set(), partner: null, since: 0, self: null };
      const lock = (peer) => {
        s.partner = peer;
        s.since = performance.now();
      };
      findButton.textContent = "Suche abbrechen";
      status("Suche Gegner … (" + time.base / 6e4 + "+" + time.inc / 1e3 + ")");
      try {
        s.self = await s.lobby.join("suche-" + time.base + "-" + time.inc, {
          join: (peer) => s.peers.add(peer),
          leave: (peer) => {
            s.peers.delete(peer);
            if (s.partner === peer) s.partner = null;
          },
          error: (msg) => status("Verbindung: " + msg),
          message: async (data, peer) => {
            if (search !== s) return;
            if (data?.type === "offer") {
              const free = !s.partner && peer < s.self;
              if (free) lock(peer);
              s.lobby.send({ type: free ? "accept" : "busy" }, peer);
              return;
            }
            if (peer !== s.partner) return;
            if (data?.type === "busy") s.partner = null;
            if (data?.type === "accept" && s.self < peer) {
              search = null;
              clearInterval(s.timer);
              findButton.textContent = "Gegner suchen";
              await hostGame(Math.random() < 0.5 ? "w" : "b", time);
              if (game?.host && game.code) await s.lobby.send({ type: "start", code: game.code }, peer);
              setTimeout(() => s.lobby.leave(), 3e3);
            }
            if (data?.type === "start" && peer < s.self) {
              stopSearch();
              await joinCode(String(data.code));
            }
          }
        });
        if (search !== s) {
          s.lobby.leave();
          return;
        }
        s.timer = setInterval(() => {
          if (s.partner && performance.now() - s.since > 12e3) s.partner = null;
          if (s.partner) return;
          const higher = [...s.peers].filter((p) => p > s.self);
          if (!higher.length) return;
          const peer = higher[Math.floor(Math.random() * higher.length)];
          lock(peer);
          s.lobby.send({ type: "offer" }, peer);
        }, 1500);
      } catch (e) {
        stopSearch();
        status("Suche fehlgeschlagen: " + e.message);
      }
    };
    $("create").onclick = () => hostGame($("color").value === "random" ? Math.random() < 0.5 ? "w" : "b" : $("color").value, timeSetting());
    async function hostGame(side, time) {
      await reset();
      fresh(side, time, "online");
      game.host = true;
      game.hostId = user.id;
      game.hostName = user.name;
      game.hostRatings = user.ratings;
      game.waiting = true;
      render4();
      game.hostRating = rating(category(game.base)).elo;
      try {
        for (let attempt = 0; attempt < 5; attempt++) {
          game.code = newCode();
          game.collision = false;
          await connect(game.code);
          panel(true);
          status("Warte auf Gegner \u2026");
          await new Promise((resolve) => setTimeout(resolve, 3500));
          if (!game.collision) break;
          if (attempt === 4) throw new Error("Kein freier Code gefunden.");
        }
        save();
      } catch (e) {
        status("Verbindung fehlgeschlagen: " + e.message);
      }
    }
    async function joinCode(code) {
      if (!/^\d{4}$/.test(code)) {
        status("Bitte vier Ziffern eingeben.");
        return;
      }
      await reset();
      fresh("w", { base: 6e5, inc: 0 }, "online");
      game.code = code;
      game.live = false;
      status("Suche Partie \u2026");
      try {
        await connect(code);
        panel(true);
        const current = game;
        setTimeout(() => {
          if (game === current && !game.live && !game.result) status("Keine Partie gefunden. Code pr\xFCfen oder sp\xE4ter erneut versuchen.");
        }, 12e3);
      } catch (e) {
        status("Verbindung fehlgeschlagen: " + e.message);
      }
    }
    $("join-form").onsubmit = (e) => {
      e.preventDefault();
      joinCode($("code").value);
    };
    $("copy").onclick = async () => {
      if (!game?.code) return;
      if (location.protocol === "file:") {
        try {
          await navigator.clipboard.writeText(game.code);
          status("Code kopiert. F\xFCr einen Einladungslink die Website online stellen.");
        } catch {
          prompt("Partiecode", game.code);
        }
        return;
      }
      const url = new URL(location.href);
      url.search = "";
      url.hash = "room=" + game.code;
      try {
        await navigator.clipboard.writeText(url.href);
        status("Einladungslink kopiert.");
      } catch {
        prompt("Einladungslink", url.href);
      }
    };
    $("draw").onclick = () => {
      if (mode === "online") {
        online.send({ type: "draw" });
        status("Remis angeboten.");
      } else if (game?.live && confirm("Remis vereinbaren?")) finish("draw", "Remis");
    };
    $("resign").onclick = () => {
      if (game?.live && confirm("Partie aufgeben?")) finish(game.side === "w" ? "b" : "w", "Aufgabe");
    };
    $("rematch").onclick = () => {
      if (mode === "online" && game?.peer) {
        online.send({ type: "rematch" });
        status("Revanche angeboten.");
      } else if (mode === "computer") $("computer").click();
      else status("Keine Verbindung zum Gegner.");
    };
    function toolsPanel(html) {
      $("tools-panel").hidden = false;
      $("tools-panel").innerHTML = html;
    }
    async function nextPuzzle() {
      if (!puzzles.length) puzzles = await loadPuzzles();
      const theme2 = $("p-theme")?.value || "all";
      const difficulty = +($("p-rating")?.value || 0);
      const pool = puzzles.filter((p) => (theme2 === "all" || p.themes.includes(theme2)) && (!difficulty || Math.abs(p.rating - user.tactics) <= difficulty));
      if (!pool.length) {
        status("Keine Aufgaben f\xFCr diesen Filter.");
        return;
      }
      puzzle = pool[puzzleIndex++ % pool.length];
      solveIndex = 1;
      board.chess.load(puzzle.fen);
      const first = puzzle.moves[0];
      board.chess.move({ from: first.slice(0, 2), to: first.slice(2, 4), promotion: first[4] || "q" });
      const fen = board.chess.fen(), side = board.chess.turn();
      game = { side, initialFen: fen, moves: [], clocks: { w: 0, b: 0 }, live: true };
      mode = "puzzle";
      viewing = null;
      started = performance.now();
      panel(true);
      render4();
      status("Finde die L\xF6sung \xB7 Wertung " + user.tactics + " \xB7 Aufgabe " + puzzle.id);
      $("tools-panel").hidden = false;
    }
    function puzzleMove(from, to) {
      const expected = puzzle.moves[solveIndex], actual = from + to + "q";
      const m = board.move(from, to, expected?.[4] || "q");
      if (!m) {
        board.sync();
        return;
      }
      if (actual.slice(0, 4) !== expected?.slice(0, 4) && !board.chess.isCheckmate()) {
        board.chess.undo();
        board.sync();
        status("Dieser Zug l\xF6st die Aufgabe noch nicht.");
        if (!game.failed) {
          game.failed = true;
          ratePuzzle(0);
        }
        return;
      }
      game.moves.push({ from, to, promotion: m.promotion || "q" });
      solveIndex++;
      if (solveIndex < puzzle.moves.length) {
        const reply = puzzle.moves[solveIndex++];
        const r = board.move(reply.slice(0, 2), reply.slice(2, 4), reply[4] || "q");
        if (r) game.moves.push({ from: r.from, to: r.to, promotion: r.promotion || "q" });
      }
      sound(m.san.startsWith("O-O") ? "castle" : "move");
      render4();
      if (solveIndex >= puzzle.moves.length) {
        game.live = false;
        if (!game.failed) ratePuzzle(1);
        status("Aufgabe gel\xF6st \xB7 Wertung " + user.tactics);
        board.allowed = false;
        board.sync();
      }
    }
    function ratePuzzle(score) {
      user.tactics = updateRating(user.tactics, puzzle.rating, score, 0);
      write2("profile", user);
    }
    $("puzzle").onclick = async () => {
      await reset();
      try {
        toolsPanel('<h2>Taktik</h2><label>Thema<select id="p-theme"></select></label><label>Schwierigkeit<select id="p-rating"><option value="0">Alle</option><option value="200">Nahe meiner Wertung</option><option value="500">Breit</option></select></label><div class="row"><button id="hint">Hinweis</button><button id="solution">L\xF6sung</button><button id="next-p">N\xE4chste Aufgabe</button></div>');
        puzzles = await loadPuzzles();
        const themes = [...new Set(puzzles.flatMap((p) => p.themes))].sort();
        for (const t of ["all", ...themes]) $("p-theme").add(new Option(t === "all" ? "Alle" : t, t));
        $("hint").onclick = () => {
          const m = puzzle?.moves[solveIndex];
          if (m) {
            board.ground.setShapes([{ orig: m.slice(0, 2), dest: m.slice(2, 4), brush: "green" }]);
            status("Hinweis auf dem Brett.");
          }
        };
        $("solution").onclick = () => {
          if (!puzzle) return;
          if (game?.live && !game.failed) {
            game.failed = true;
            ratePuzzle(0);
          }
          while (solveIndex < puzzle.moves.length) {
            const u = puzzle.moves[solveIndex++], m = board.move(u.slice(0, 2), u.slice(2, 4), u[4] || "q");
            if (!m) break;
            game.moves.push({ from: m.from, to: m.to, promotion: m.promotion || "q" });
          }
          game.live = false;
          render4();
          status("L\xF6sung angezeigt.");
        };
        $("next-p").onclick = nextPuzzle;
        await nextPuzzle();
      } catch (e) {
        status(e.message);
      }
    };
    function pgnText() {
      const c = new Chess(game?.initialFen);
      for (const m of game?.moves || []) c.move(m);
      return c.pgn();
    }
    function analysisStart(c = new Chess()) {
      const verbose = c.history({ verbose: true });
      const initialFen = verbose[0]?.before || c.fen();
      game = {
        side: "both",
        initialFen,
        moves: verbose.map((m) => ({ from: m.from, to: m.to, promotion: m.promotion || "q" })),
        clocks: { w: 0, b: 0 },
        live: false
      };
      mode = "analysis";
      viewing = null;
      board.load(game.moves, initialFen);
      panel(true);
      render4();
      status("Analyse");
      $("tools-panel").hidden = false;
    }
    function scoreWhite(result, turn) {
      return (result.score || 0) * (turn === "w" ? 1 : -1);
    }
    function drawGraph(scores) {
      const canvas = $("graph"), ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#888";
      ctx.beginPath();
      ctx.moveTo(0, 50);
      ctx.lineTo(400, 50);
      ctx.stroke();
      ctx.strokeStyle = "#777777";
      ctx.lineWidth = 2;
      ctx.beginPath();
      scores.forEach((s, i) => {
        const x = 400 * i / Math.max(1, scores.length - 1), y = 50 - 42 * Math.tanh(s / 400);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      ctx.stroke();
    }
    async function analyze() {
      const run = ++analysisRun, current = game;
      const c = new Chess(current.initialFen), scores = [], results = [], moves = current.moves.slice();
      $("eval-list").replaceChildren();
      status("Analyse l\xE4uft \u2026");
      try {
        for (let i = 0; i <= moves.length; i++) {
          if (run !== analysisRun || game !== current) return;
          const turn = c.turn(), r = await engine.evaluate(c.fen(), 350, 20);
          scores.push(scoreWhite(r, turn));
          results.push(r);
          if (i < moves.length) c.move(moves[i]);
        }
        drawGraph(scores);
        const white = scores.at(-1), pct = 100 / (1 + Math.exp(-3682e-6 * white));
        $("eval-bar").style.background = "linear-gradient(to right,#eee " + pct + "%,#333 " + pct + "%)";
        $("eval-score").textContent = (white / 100).toFixed(2) + " \xB7 " + pct.toFixed(0) + " % f\xFCr Wei\xDF";
        $("best-line").textContent = "Beste Linie (UCI) \xB7 " + (results.at(-1).pv || []).join(" ");
        const history2 = c.history({ verbose: true });
        const openings = [
          "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7",
          "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5",
          "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6",
          "e4 e6 d4 d5 Nc3 Nf6",
          "e4 c6 d4 d5 Nc3 dxe4 Nxe4",
          "d4 d5 c4 e6 Nc3 Nf6",
          "d4 Nf6 c4 e6 Nc3 Bb4",
          "d4 d5 c4 c6 Nf3 Nf6",
          "Nf3 d5 d4 Nf6 c4",
          "c4 e5 Nc3 Nf6"
        ].map((s) => s.split(" "));
        let prefix = [];
        let accuracy = 0;
        history2.forEach((m, i) => {
          const sign = m.color === "w" ? 1 : -1;
          const before = scores[i] * sign, after = scores[i + 1] * sign;
          const sacrifice = isSacrifice(Chess, m);
          prefix.push(m.san);
          const book = openings.some((line2) => prefix.every((san, j) => line2[j] === san));
          const label = book ? "Buchzug" : classify(before, after, sacrifice);
          accuracy += Math.max(0, 100 - 100 * Math.max(0, 1 / (1 + Math.exp(-3682e-6 * before)) - 1 / (1 + Math.exp(-3682e-6 * after))));
          const line = document.createElement("div");
          line.textContent = i + 1 + ". " + m.san + " \xB7 " + label + " (" + (Math.abs(scores[i + 1]) >= 1e4 ? "Matt" : (scores[i + 1] / 100).toFixed(2)) + ")";
          line.style.cursor = "pointer";
          line.onclick = () => view(i + 1);
          $("eval-list").append(line);
        });
        $("accuracy").textContent = "Genauigkeit \xB7 " + (accuracy / Math.max(1, history2.length)).toFixed(1) + " %";
        status("Analyse abgeschlossen");
      } catch (e) {
        status("Analyse fehlgeschlagen: " + e.message);
      }
    }
    $("analysis").onclick = async () => {
      await reset();
      analysisStart();
      toolsPanel('<h2>Analyse</h2><label>PGN<textarea id="pgn"></textarea></label><div class="row"><button id="pgn-in">Importieren</button><button id="pgn-out">Exportieren</button></div><button id="run-analysis">Stellung und Partie analysieren</button><div id="eval-bar" class="bar"></div><p id="eval-score"></p><canvas id="graph" width="400" height="100" style="width:100%"></canvas><p id="best-line"></p><p id="accuracy"></p><div id="eval-list"></div>');
      $("pgn-in").onclick = () => {
        try {
          const c = new Chess();
          c.loadPgn($("pgn").value);
          analysisStart(c);
          status("PGN importiert.");
        } catch {
          status("PGN konnte nicht gelesen werden.");
        }
      };
      $("pgn-out").onclick = () => {
        $("pgn").value = pgnText();
        $("pgn").select();
      };
      $("run-analysis").onclick = analyze;
    };
    $("review").onclick = async () => {
      if (!game || mode === "spectator" || mode === "puzzle") {
        status("F\xFCr diese Ansicht ist keine Analyse verf\xFCgbar.");
        return;
      }
      const c = new Chess(game.initialFen);
      for (const m of game.moves) c.move(m);
      await $("analysis").onclick();
      analysisStart(c);
    };
    function theme(value) {
      document.documentElement.dataset.theme = value;
    }
    theme(await read2("theme") || "dark");
    $("theme").onclick = () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      theme(next);
      write2("theme", next);
    };
    const FIELDS = [["bg", "Hintergrund"], ["header", "Kopfzeile"], ["panel", "Seitenfeld"], ["field", "Eingabefelder"], ["text", "Text"], ["muted", "Nebentext"], ["line", "Rahmen"], ["accent", "Akzent"], ["accent-ink", "Text auf Akzent"], ["light", "Helle Felder"], ["dark", "Dunkle Felder"], ["dot", "Zugpunkte"], ["last", "Letzter Zug"], ["check", "Schach"], ["arrow", "Pfeile"]];
    const make = (list) => Object.fromEntries(FIELDS.map(([key], i) => [key, "#" + list.split(" ")[i]]));
    const PRESETS = {
      "Grau dunkel": make("1d1d1d 252525 2b2b2b 222222 efefef acacac 414141 bdbdbd 212121 dfdfdf 898989 222222 ffffff e60000 3d3d3d"),
      "Grau hell": make("eeeeee fafafa fafafa ffffff 2d2d2d 636363 d7d7d7 5e5e5e ffffff e8e8e8 9a9a9a 222222 ffffff e60000 3d3d3d"),
      "Holz": make("2b211b 34281f 3d2f24 2f241c f3e9dc bfae9b 5a4636 d9a566 2b1d0e f0d9b5 b58863 3b2a1a f6e05e e60000 7a3e12"),
      "Ozean": make("0f1b26 152534 1b2e40 13222f e8f1f8 9db3c6 2e485f 6cb6ff 08131d dee3e6 6a8fab 10283d ffe066 ff3b30 ff9f1c")
    };
    const saved = await read2("settings");
    const settings = { colors: { ...PRESETS[await read2("theme") === "light" ? "Grau hell" : "Grau dunkel"], ...saved?.colors }, themes: saved?.themes || {} };
    const style = document.createElement("style");
    style.textContent = `cg-board square.move-dest, cg-board square.premove-dest { background: radial-gradient(circle, var(--dot) 17%, transparent 19%) }
cg-board square.last-move { background: color-mix(in srgb, var(--last) 40%, transparent) }
cg-board square.check { background: radial-gradient(circle, var(--check) 40%, transparent 75%) }
#board svg line, #board svg circle { stroke: var(--arrow) }
#board svg marker path { fill: var(--arrow) }
.color-row { display: flex; justify-content: space-between; align-items: center; margin: 6px 0 }
.color-row input { width: 64px; height: 34px; padding: 2px; margin: 0 }`;
    document.head.append(style);
    function applyColors() {
      const root = document.documentElement;
      for (const [key] of FIELDS) {
        const value = settings.colors[key];
        if (/^#[0-9a-f]{6}$/i.test(value)) root.style.setProperty("--" + key, value);
      }
      const n = parseInt(String(settings.colors.bg).slice(1), 16);
      theme((n >> 16) + (n >> 8 & 255) + (n & 255) > 382 ? "light" : "dark");
    }
    const saveSettings = () => write2("settings", settings);
    function openSettings(selected = "") {
      const box = $("dialog-content");
      box.replaceChildren();
      const add = (tag, props = {}, parent = box) => parent.appendChild(Object.assign(document.createElement(tag), props));
      add("h2", { textContent: "Einstellungen" });
      const pick = add("select", {}, add("label", { textContent: "Theme" }));
      pick.add(new Option("Eigene Farben", ""));
      for (const name of Object.keys(PRESETS)) pick.add(new Option(name, "p:" + name));
      for (const name of Object.keys(settings.themes)) pick.add(new Option("★ " + name, "t:" + name));
      pick.value = selected;
      pick.onchange = () => {
        const name = pick.value.slice(2), colors = pick.value.startsWith("p:") ? PRESETS[name] : settings.themes[name];
        if (!colors) return;
        settings.colors = { ...settings.colors, ...colors };
        applyColors();
        saveSettings();
        openSettings(pick.value);
      };
      for (const [key, label] of FIELDS) {
        const row = add("label", { className: "color-row", textContent: label });
        const input = add("input", { type: "color", value: settings.colors[key] }, row);
        input.oninput = () => {
          settings.colors[key] = input.value;
          pick.value = "";
          applyColors();
          saveSettings();
        };
      }
      const name = add("input", { placeholder: "Name für dein Theme", maxLength: 30 });
      add("button", { type: "button", textContent: "Theme speichern", onclick: () => {
        const n = name.value.trim();
        if (!n) return name.focus();
        settings.themes[n] = { ...settings.colors };
        saveSettings();
        openSettings("t:" + n);
      } });
      if (selected.startsWith("t:")) add("button", { type: "button", textContent: "Theme löschen", onclick: () => {
        delete settings.themes[selected.slice(2)];
        saveSettings();
        openSettings();
      } });
      if (!$("dialog").open) $("dialog").showModal();
    }
    applyColors();
    $("theme").textContent = "Einstellungen";
    $("theme").title = "Einstellungen";
    $("theme").onclick = () => openSettings();
    $("profile").onclick = () => {
      const box = $("dialog-content");
      box.replaceChildren();
      const heading = document.createElement("h2");
      heading.textContent = "Profil \xB7 " + user.name;
      box.append(heading);
      const ratings = document.createElement("p");
      ratings.textContent = ["Bullet", "Blitz", "Rapid", "Klassisch"].map((c) => c + " " + rating(c).elo).join(" \xB7 ");
      box.append(ratings);
      const historyList = document.createElement("p");
      historyList.textContent = user.history.length + " gespeicherte Partien";
      box.append(historyList);
      const historyDetails = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "Partiehistorie";
      historyDetails.append(summary);
      for (const h of [...user.history].reverse()) {
        const item = document.createElement("p");
        item.textContent = new Date(h.date).toLocaleDateString("de-DE") + " \xB7 " + h.category + " \xB7 " + (h.result === "draw" ? "Remis" : h.result === h.side ? "Sieg" : "Niederlage") + " \xB7 " + h.elo + (Number.isFinite(h.delta) ? " (" + (h.delta >= 0 ? "+" : "") + h.delta + ")" : "");
        historyDetails.append(item);
      }
      box.append(historyDetails);
      const name = document.createElement("input");
      name.value = user.name;
      name.maxLength = 30;
      box.append(name);
      const rename = document.createElement("button");
      rename.type = "button";
      rename.textContent = "Name speichern";
      rename.onclick = () => {
        if (name.value.trim()) {
          user.name = name.value.trim();
          write2("profile", user);
          heading.textContent = "Profil \xB7 " + user.name;
        }
      };
      box.append(rename);
      const exp = document.createElement("button");
      exp.type = "button";
      exp.textContent = "Profil exportieren";
      exp.onclick = () => {
        const url = URL.createObjectURL(new Blob([JSON.stringify(user, null, 2)], { type: "application/json" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = "chill ichess-profil.json".replace(" ", "");
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1e3);
      };
      const imp = document.createElement("input");
      imp.type = "file";
      imp.accept = ".json,application/json";
      imp.onchange = async () => {
        try {
          const p = JSON.parse(await imp.files[0].text());
          if (typeof p.id !== "string" || typeof p.name !== "string" || !p.ratings || !Array.isArray(p.history)) throw Error();
          if (!confirm("Aktuelles Profil ersetzen?")) return;
          user = p;
          user.tactics ||= 1200;
          await write2("profile", user);
          $("dialog").close();
          status("Profil importiert.");
        } catch {
          status("Profil konnte nicht importiert werden.");
        }
      };
      box.append(exp, imp);
      $("dialog").showModal();
    };
    async function restore() {
      const hash2 = new URLSearchParams(location.hash.slice(1)), code = hash2.get("room");
      if (code && /^\d{4}$/.test(code)) {
        await joinCode(code);
        return;
      }
      const saved = await read2("active");
      if (!saved?.code || !saved.live) {
        panel(false);
        render4();
        return;
      }
      game = saved;
      mode = saved.side === "both" ? "spectator" : "online";
      try {
        board.load(game.moves, game.initialFen);
        started = performance.now();
        panel(true);
        render4();
        status("Gespeicherte Partie \xB7 Verbindung wird wiederhergestellt \u2026");
        await connect(game.code);
        save();
      } catch (e) {
        status("Wiederverbindung fehlgeschlagen: " + e.message);
      }
    }
    window.addEventListener("pagehide", () => {
      if (game?.code && game.live && viewing === null && !game.waiting) {
        game.clocks[board.chess.turn()] = Math.max(0, game.clocks[board.chess.turn()] - (performance.now() - started));
        save();
      }
    });
    await restore();
  }
  boot().catch((error) => {
    console.error(error);
    const status = document.getElementById("status");
    status.textContent = "Start fehlgeschlagen. Bitte die gesamte ZIP-Datei entpacken und die Seite erneut \xF6ffnen.";
    status.classList.add("error");
  });
})();
/*! Bundled license information:

@noble/secp256k1/index.js:
  (*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) *)

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
