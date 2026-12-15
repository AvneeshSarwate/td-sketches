"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/alea.js
  var require_alea = __commonJS({
    "../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/alea.js"(exports, module) {
      (function(global, module2, define2) {
        function Alea(seed) {
          var me = this, mash = Mash();
          me.next = function() {
            var t = 2091639 * me.s0 + me.c * 23283064365386963e-26;
            me.s0 = me.s1;
            me.s1 = me.s2;
            return me.s2 = t - (me.c = t | 0);
          };
          me.c = 1;
          me.s0 = mash(" ");
          me.s1 = mash(" ");
          me.s2 = mash(" ");
          me.s0 -= mash(seed);
          if (me.s0 < 0) {
            me.s0 += 1;
          }
          me.s1 -= mash(seed);
          if (me.s1 < 0) {
            me.s1 += 1;
          }
          me.s2 -= mash(seed);
          if (me.s2 < 0) {
            me.s2 += 1;
          }
          mash = null;
        }
        function copy(f, t) {
          t.c = f.c;
          t.s0 = f.s0;
          t.s1 = f.s1;
          t.s2 = f.s2;
          return t;
        }
        function impl(seed, opts) {
          var xg = new Alea(seed), state = opts && opts.state, prng = xg.next;
          prng.int32 = function() {
            return xg.next() * 4294967296 | 0;
          };
          prng.double = function() {
            return prng() + (prng() * 2097152 | 0) * 11102230246251565e-32;
          };
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        function Mash() {
          var n = 4022871197;
          var mash = function(data) {
            data = String(data);
            for (var i = 0; i < data.length; i++) {
              n += data.charCodeAt(i);
              var h = 0.02519603282416938 * n;
              n = h >>> 0;
              h -= n;
              h *= n;
              n = h >>> 0;
              h -= n;
              n += h * 4294967296;
            }
            return (n >>> 0) * 23283064365386963e-26;
          };
          return mash;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.alea = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // ../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/xor128.js
  var require_xor128 = __commonJS({
    "../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/xor128.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this, strseed = "";
          me.x = 0;
          me.y = 0;
          me.z = 0;
          me.w = 0;
          me.next = function() {
            var t = me.x ^ me.x << 11;
            me.x = me.y;
            me.y = me.z;
            me.z = me.w;
            return me.w ^= me.w >>> 19 ^ t ^ t >>> 8;
          };
          if (seed === (seed | 0)) {
            me.x = seed;
          } else {
            strseed += seed;
          }
          for (var k = 0; k < strseed.length + 64; k++) {
            me.x ^= strseed.charCodeAt(k) | 0;
            me.next();
          }
        }
        function copy(f, t) {
          t.x = f.x;
          t.y = f.y;
          t.z = f.z;
          t.w = f.w;
          return t;
        }
        function impl(seed, opts) {
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xor128 = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // ../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/xorwow.js
  var require_xorwow = __commonJS({
    "../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/xorwow.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this, strseed = "";
          me.next = function() {
            var t = me.x ^ me.x >>> 2;
            me.x = me.y;
            me.y = me.z;
            me.z = me.w;
            me.w = me.v;
            return (me.d = me.d + 362437 | 0) + (me.v = me.v ^ me.v << 4 ^ (t ^ t << 1)) | 0;
          };
          me.x = 0;
          me.y = 0;
          me.z = 0;
          me.w = 0;
          me.v = 0;
          if (seed === (seed | 0)) {
            me.x = seed;
          } else {
            strseed += seed;
          }
          for (var k = 0; k < strseed.length + 64; k++) {
            me.x ^= strseed.charCodeAt(k) | 0;
            if (k == strseed.length) {
              me.d = me.x << 10 ^ me.x >>> 4;
            }
            me.next();
          }
        }
        function copy(f, t) {
          t.x = f.x;
          t.y = f.y;
          t.z = f.z;
          t.w = f.w;
          t.v = f.v;
          t.d = f.d;
          return t;
        }
        function impl(seed, opts) {
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xorwow = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // ../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/xorshift7.js
  var require_xorshift7 = __commonJS({
    "../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/xorshift7.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this;
          me.next = function() {
            var X = me.x, i = me.i, t, v, w;
            t = X[i];
            t ^= t >>> 7;
            v = t ^ t << 24;
            t = X[i + 1 & 7];
            v ^= t ^ t >>> 10;
            t = X[i + 3 & 7];
            v ^= t ^ t >>> 3;
            t = X[i + 4 & 7];
            v ^= t ^ t << 7;
            t = X[i + 7 & 7];
            t = t ^ t << 13;
            v ^= t ^ t << 9;
            X[i] = v;
            me.i = i + 1 & 7;
            return v;
          };
          function init(me2, seed2) {
            var j, w, X = [];
            if (seed2 === (seed2 | 0)) {
              w = X[0] = seed2;
            } else {
              seed2 = "" + seed2;
              for (j = 0; j < seed2.length; ++j) {
                X[j & 7] = X[j & 7] << 15 ^ seed2.charCodeAt(j) + X[j + 1 & 7] << 13;
              }
            }
            while (X.length < 8) X.push(0);
            for (j = 0; j < 8 && X[j] === 0; ++j) ;
            if (j == 8) w = X[7] = -1;
            else w = X[j];
            me2.x = X;
            me2.i = 0;
            for (j = 256; j > 0; --j) {
              me2.next();
            }
          }
          init(me, seed);
        }
        function copy(f, t) {
          t.x = f.x.slice();
          t.i = f.i;
          return t;
        }
        function impl(seed, opts) {
          if (seed == null) seed = +/* @__PURE__ */ new Date();
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (state.x) copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xorshift7 = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // ../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/xor4096.js
  var require_xor4096 = __commonJS({
    "../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/xor4096.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this;
          me.next = function() {
            var w = me.w, X = me.X, i = me.i, t, v;
            me.w = w = w + 1640531527 | 0;
            v = X[i + 34 & 127];
            t = X[i = i + 1 & 127];
            v ^= v << 13;
            t ^= t << 17;
            v ^= v >>> 15;
            t ^= t >>> 12;
            v = X[i] = v ^ t;
            me.i = i;
            return v + (w ^ w >>> 16) | 0;
          };
          function init(me2, seed2) {
            var t, v, i, j, w, X = [], limit2 = 128;
            if (seed2 === (seed2 | 0)) {
              v = seed2;
              seed2 = null;
            } else {
              seed2 = seed2 + "\0";
              v = 0;
              limit2 = Math.max(limit2, seed2.length);
            }
            for (i = 0, j = -32; j < limit2; ++j) {
              if (seed2) v ^= seed2.charCodeAt((j + 32) % seed2.length);
              if (j === 0) w = v;
              v ^= v << 10;
              v ^= v >>> 15;
              v ^= v << 4;
              v ^= v >>> 13;
              if (j >= 0) {
                w = w + 1640531527 | 0;
                t = X[j & 127] ^= v + w;
                i = 0 == t ? i + 1 : 0;
              }
            }
            if (i >= 128) {
              X[(seed2 && seed2.length || 0) & 127] = -1;
            }
            i = 127;
            for (j = 4 * 128; j > 0; --j) {
              v = X[i + 34 & 127];
              t = X[i = i + 1 & 127];
              v ^= v << 13;
              t ^= t << 17;
              v ^= v >>> 15;
              t ^= t >>> 12;
              X[i] = v ^ t;
            }
            me2.w = w;
            me2.X = X;
            me2.i = i;
          }
          init(me, seed);
        }
        function copy(f, t) {
          t.i = f.i;
          t.w = f.w;
          t.X = f.X.slice();
          return t;
        }
        ;
        function impl(seed, opts) {
          if (seed == null) seed = +/* @__PURE__ */ new Date();
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (state.X) copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xor4096 = impl;
        }
      })(
        exports,
        // window object or global
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // ../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/tychei.js
  var require_tychei = __commonJS({
    "../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/lib/tychei.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this, strseed = "";
          me.next = function() {
            var b = me.b, c = me.c, d = me.d, a = me.a;
            b = b << 25 ^ b >>> 7 ^ c;
            c = c - d | 0;
            d = d << 24 ^ d >>> 8 ^ a;
            a = a - b | 0;
            me.b = b = b << 20 ^ b >>> 12 ^ c;
            me.c = c = c - d | 0;
            me.d = d << 16 ^ c >>> 16 ^ a;
            return me.a = a - b | 0;
          };
          me.a = 0;
          me.b = 0;
          me.c = 2654435769 | 0;
          me.d = 1367130551;
          if (seed === Math.floor(seed)) {
            me.a = seed / 4294967296 | 0;
            me.b = seed | 0;
          } else {
            strseed += seed;
          }
          for (var k = 0; k < strseed.length + 20; k++) {
            me.b ^= strseed.charCodeAt(k) | 0;
            me.next();
          }
        }
        function copy(f, t) {
          t.a = f.a;
          t.b = f.b;
          t.c = f.c;
          t.d = f.d;
          return t;
        }
        ;
        function impl(seed, opts) {
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.tychei = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // ../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/seedrandom.js
  var require_seedrandom = __commonJS({
    "../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/seedrandom.js"(exports, module) {
      (function(global, pool, math2) {
        var width2 = 256, chunks = 6, digits = 52, rngname = "random", startdenom = math2.pow(width2, chunks), significance = math2.pow(2, digits), overflow = significance * 2, mask = width2 - 1, nodecrypto;
        function seedrandom2(seed, options, callback) {
          var key = [];
          options = options == true ? { entropy: true } : options || {};
          var shortseed = mixkey(flatten(
            options.entropy ? [seed, tostring(pool)] : seed == null ? autoseed() : seed,
            3
          ), key);
          var arc4 = new ARC4(key);
          var prng = function() {
            var n = arc4.g(chunks), d = startdenom, x = 0;
            while (n < significance) {
              n = (n + x) * width2;
              d *= width2;
              x = arc4.g(1);
            }
            while (n >= overflow) {
              n /= 2;
              d /= 2;
              x >>>= 1;
            }
            return (n + x) / d;
          };
          prng.int32 = function() {
            return arc4.g(4) | 0;
          };
          prng.quick = function() {
            return arc4.g(4) / 4294967296;
          };
          prng.double = prng;
          mixkey(tostring(arc4.S), pool);
          return (options.pass || callback || function(prng2, seed2, is_math_call, state) {
            if (state) {
              if (state.S) {
                copy(state, arc4);
              }
              prng2.state = function() {
                return copy(arc4, {});
              };
            }
            if (is_math_call) {
              math2[rngname] = prng2;
              return seed2;
            } else return prng2;
          })(
            prng,
            shortseed,
            "global" in options ? options.global : this == math2,
            options.state
          );
        }
        function ARC4(key) {
          var t, keylen = key.length, me = this, i = 0, j = me.i = me.j = 0, s = me.S = [];
          if (!keylen) {
            key = [keylen++];
          }
          while (i < width2) {
            s[i] = i++;
          }
          for (i = 0; i < width2; i++) {
            s[i] = s[j = mask & j + key[i % keylen] + (t = s[i])];
            s[j] = t;
          }
          (me.g = function(count) {
            var t2, r = 0, i2 = me.i, j2 = me.j, s2 = me.S;
            while (count--) {
              t2 = s2[i2 = mask & i2 + 1];
              r = r * width2 + s2[mask & (s2[i2] = s2[j2 = mask & j2 + t2]) + (s2[j2] = t2)];
            }
            me.i = i2;
            me.j = j2;
            return r;
          })(width2);
        }
        function copy(f, t) {
          t.i = f.i;
          t.j = f.j;
          t.S = f.S.slice();
          return t;
        }
        ;
        function flatten(obj, depth) {
          var result = [], typ = typeof obj, prop;
          if (depth && typ == "object") {
            for (prop in obj) {
              try {
                result.push(flatten(obj[prop], depth - 1));
              } catch (e) {
              }
            }
          }
          return result.length ? result : typ == "string" ? obj : obj + "\0";
        }
        function mixkey(seed, key) {
          var stringseed = seed + "", smear, j = 0;
          while (j < stringseed.length) {
            key[mask & j] = mask & (smear ^= key[mask & j] * 19) + stringseed.charCodeAt(j++);
          }
          return tostring(key);
        }
        function autoseed() {
          try {
            var out;
            if (nodecrypto && (out = nodecrypto.randomBytes)) {
              out = out(width2);
            } else {
              out = new Uint8Array(width2);
              (global.crypto || global.msCrypto).getRandomValues(out);
            }
            return tostring(out);
          } catch (e) {
            var browser = global.navigator, plugins = browser && browser.plugins;
            return [+/* @__PURE__ */ new Date(), global, plugins, global.screen, tostring(pool)];
          }
        }
        function tostring(a) {
          return String.fromCharCode.apply(0, a);
        }
        mixkey(math2.random(), pool);
        if (typeof module == "object" && module.exports) {
          module.exports = seedrandom2;
          try {
            nodecrypto = __require("crypto");
          } catch (ex) {
          }
        } else if (typeof define == "function" && define.amd) {
          define(function() {
            return seedrandom2;
          });
        } else {
          math2["seed" + rngname] = seedrandom2;
        }
      })(
        // global: `self` in browsers (including strict mode and web workers),
        // otherwise `this` in Node and other environments
        typeof self !== "undefined" ? self : exports,
        [],
        // pool: entropy pool starts empty
        Math
        // math: package containing random, pow, and seedrandom
      );
    }
  });

  // ../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/index.js
  var require_seedrandom2 = __commonJS({
    "../../node_modules/.deno/seedrandom@3.0.5/node_modules/seedrandom/index.js"(exports, module) {
      var alea = require_alea();
      var xor128 = require_xor128();
      var xorwow = require_xorwow();
      var xorshift7 = require_xorshift7();
      var xor4096 = require_xor4096();
      var tychei = require_tychei();
      var sr = require_seedrandom();
      sr.alea = alea;
      sr.xor128 = xor128;
      sr.xorwow = xorwow;
      sr.xorshift7 = xorshift7;
      sr.xor4096 = xor4096;
      sr.tychei = tychei;
      module.exports = sr;
    }
  });

  // ../midi/api.ts
  var MidiOutput = class {
    constructor(port, transport) {
      this.port = port;
      this.transport = transport;
      this.name = port.name;
    }
    name;
    #closed = false;
    get closed() {
      return this.#closed;
    }
    send(bytes) {
      this.#assertOpen();
      const message2 = bytes instanceof Uint8Array ? new Uint8Array(bytes) : Uint8Array.from(bytes);
      if (message2.length === 0) {
        throw new RangeError("A MIDI message must contain at least one byte");
      }
      this.transport.send(message2);
    }
    noteOn(channel, note, velocity = 100) {
      this.send([
        144 | midiChannel(channel),
        midi7Bit(note),
        midi7Bit(velocity)
      ]);
    }
    noteOff(channel, note, velocity = 0) {
      this.send([
        128 | midiChannel(channel),
        midi7Bit(note),
        midi7Bit(velocity)
      ]);
    }
    polyPressure(channel, note, pressure) {
      this.send([
        160 | midiChannel(channel),
        midi7Bit(note),
        midi7Bit(pressure)
      ]);
    }
    cc(channel, controller, value) {
      this.send([
        176 | midiChannel(channel),
        midi7Bit(controller),
        midi7Bit(value)
      ]);
    }
    programChange(channel, program) {
      this.send([192 | midiChannel(channel), midi7Bit(program)]);
    }
    channelPressure(channel, pressure) {
      this.send([208 | midiChannel(channel), midi7Bit(pressure)]);
    }
    pitchBend(channel, bend) {
      const value = clampInteger(bend, -8192, 8191) + 8192;
      this.send([
        224 | midiChannel(channel),
        value & 127,
        value >> 7 & 127
      ]);
    }
    allSoundOff(channel) {
      this.cc(channel, 120, 0);
    }
    allNotesOff(channel) {
      this.cc(channel, 123, 0);
    }
    close() {
      if (this.#closed) return;
      this.#closed = true;
      this.transport.close?.();
    }
    #assertOpen() {
      if (this.#closed) {
        throw new Error(`MIDI output "${this.name}" is closed`);
      }
    }
  };
  function midiChannel(value) {
    return clampInteger(value, 0, 15);
  }
  function midi7Bit(value) {
    return clampInteger(value, 0, 127);
  }
  function clampInteger(value, min, max) {
    const finite2 = Number.isFinite(value) ? value : 0;
    return Math.max(min, Math.min(max, Math.round(finite2)));
  }

  // ../../apps/deno-notebooks/midi/decode.ts
  var MAGIC = 1296647250;
  var VERSION = 1;
  function decodePacket(bytes) {
    if (bytes.length < 32) {
      throw new Error("Packet too small");
    }
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const magic = view.getUint32(0, true);
    if (magic !== MAGIC) {
      throw new Error("Bad magic");
    }
    const version = view.getUint16(4, true);
    if (version !== VERSION) {
      throw new Error(`Unsupported version ${version}`);
    }
    const flags = view.getUint16(6, true);
    const dispatchTsUs = Number(view.getBigUint64(8, true));
    const droppedRaw = view.getUint32(16, true);
    const droppedNote = view.getUint32(20, true);
    const recordCount = view.getUint32(24, true);
    const header = {
      flags,
      dispatchTsUs,
      droppedRaw,
      droppedNote,
      recordCount
    };
    const available = Math.floor((bytes.length - 32) / 16);
    const count = Math.min(recordCount, available);
    const records2 = new Array(count);
    let offset = 32;
    for (let i = 0; i < count; i++) {
      const tsUs = Number(view.getBigUint64(offset, true));
      const kind = view.getUint8(offset + 8);
      const channel = view.getUint8(offset + 9);
      const a = view.getUint8(offset + 10);
      const b = view.getUint8(offset + 11);
      const v16 = view.getInt16(offset + 12, true);
      const extra = view.getUint16(offset + 14, true);
      records2[i] = { tsUs, kind, channel, a, b, v16, extra };
      offset += 16;
    }
    return { header, records: records2 };
  }

  // src/td-midi.ts
  var g = globalThis;
  var sequence = 0;
  var selections = {};
  var receivers = /* @__PURE__ */ new Map();
  var bindings = /* @__PURE__ */ new Set();
  var native = (op, id = 0, port = "", rate = 250, raw = true, bytes) => g.__avMIDI(op, id, port, rate, raw, bytes);
  g.__avMIDIEvent = (id, bytes) => receivers.get(id)?.(bytes);
  g.__avMIDISelections = () => {
    selections = Object.freeze(JSON.parse(g.__avMIDISelectionsJSON || "{}"));
    for (const update of [...bindings]) update();
  };
  function events(bytes) {
    return decodePacket(bytes).records.map((r) => {
      const common = { channel: r.channel, timeMs: r.tsUs / 1e3 };
      switch (r.kind) {
        case 1:
          return { ...common, type: "cc", controller: r.a, value: r.b };
        case 2:
          return { ...common, type: "pitchBend", bend: r.v16 };
        case 3:
          return { ...common, type: "channelPressure", pressure: r.b };
        case 4:
          return { ...common, type: "polyPressure", note: r.a, pressure: r.b };
        case 5:
          return { ...common, type: "programChange", program: r.b };
        case 6:
          return { ...common, type: r.extra ? "noteOn" : "noteOff", note: r.a, velocity: r.b };
        default:
          throw Error("Unsupported native MIDI record");
      }
    });
  }
  function createMIDI(life) {
    const resources = /* @__PURE__ */ new Set();
    life.onDispose(() => {
      for (const resource of [...resources]) resource.close();
    });
    const list = (output) => life.run(() => JSON.parse(native(output ? "outputs" : "inputs")).map((p2) => Object.freeze({ ...p2, manufacturer: null })));
    function input(initial, options = {}, parameter) {
      const rate = options.rateHz ?? 250, raw = options.rawCC ?? true;
      if (!Number.isInteger(rate) || rate < 1 || rate > 1e3 || typeof raw !== "boolean") throw Error("MIDI options require rateHz 1\u20131000 and boolean rawCC");
      let id = 0, selected = "", port = null, error = "", closed = false;
      const messages = /* @__PURE__ */ new Set(), statuses = /* @__PURE__ */ new Set();
      function disconnect() {
        if (id) {
          receivers.delete(id);
          try {
            native("close", id);
          } catch {
          }
        }
        id = 0;
        port = null;
      }
      function connect(next, strict) {
        disconnect();
        selected = next;
        error = "";
        if (next) {
          try {
            const found = list(false).find((p2) => p2.id === next);
            if (!found) throw Error(`MIDI input unavailable: ${next}`);
            const key = ++sequence;
            native("input", key, next, rate, raw);
            id = key;
            port = found;
            receivers.set(key, (bytes) => {
              for (const event of events(bytes)) {
                if (closed || id !== key) break;
                for (const callback of [...messages]) {
                  if (closed || id !== key) break;
                  life.run(() => callback(event));
                }
              }
            });
          } catch (cause) {
            error = String(cause.message ?? cause);
            if (strict) throw cause;
            console.warn(error);
          }
        }
        for (const callback of [...statuses]) life.run(callback);
      }
      const update = () => {
        if (closed) return;
        const next = selections[parameter] ?? "";
        if (next !== selected) life.run(() => connect(next, false));
      };
      const handle = Object.freeze({
        get port() {
          return port;
        },
        get connected() {
          return !!id;
        },
        get error() {
          return error;
        },
        get closed() {
          return closed;
        },
        onMessage(callback) {
          return life.run(() => {
            if (closed) throw Error("MIDI input is closed");
            if (typeof callback !== "function") throw TypeError("Expected MIDI callback");
            messages.add(callback);
            return () => messages.delete(callback);
          });
        },
        on(type, callback) {
          if (typeof callback !== "function") throw TypeError("Expected MIDI callback");
          return handle.onMessage((event) => {
            if (event.type === type) callback(event);
          });
        },
        onStatus(callback) {
          return life.run(() => {
            if (closed) throw Error("MIDI input is closed");
            if (typeof callback !== "function") throw TypeError("Expected MIDI callback");
            statuses.add(callback);
            return () => statuses.delete(callback);
          });
        },
        reconnect() {
          life.run(() => {
            if (closed) throw Error("MIDI input is closed");
            connect(parameter === void 0 ? selected : selections[parameter] ?? "", false);
          });
        },
        close() {
          if (closed) return;
          closed = true;
          bindings.delete(update);
          disconnect();
          messages.clear();
          statuses.clear();
          resources.delete(handle);
        }
      });
      connect(initial, parameter === void 0);
      resources.add(handle);
      if (parameter !== void 0) bindings.add(update);
      return handle;
    }
    return Object.freeze({
      listInputs: () => list(false),
      listOutputs: () => list(true),
      bindInput(parameter, options) {
        return life.run(() => {
          if (!Object.hasOwn(selections, parameter)) throw Error(`'${parameter}' is not a declared midiInput parameter`);
          return input(selections[parameter], options, parameter);
        });
      },
      async openInput(port, options) {
        if (typeof port !== "string" || !port) throw Error("MIDI input requires a device id");
        return life.run(() => input(port, options));
      },
      async openOutput(portId) {
        return life.run(() => {
          const port = list(true).find((p2) => p2.id === portId);
          if (!port) throw Error(`MIDI output unavailable: ${portId}`);
          const id = ++sequence;
          native("output", id, portId);
          const output = new MidiOutput(port, {
            send(bytes) {
              life.run(() => native("send", id, "", 250, true, Uint8Array.from(bytes)));
            },
            close() {
              try {
                native("close", id);
              } catch {
              }
              resources.delete(output);
            }
          });
          resources.add(output);
          return output;
        });
      },
      get stats() {
        return life.run(() => Object.freeze(JSON.parse(native("stats"))));
      }
    });
  }

  // src/osc.ts
  var limit = 65507;
  var pad = (n) => n + 3 & ~3;
  function utf8Encode(text) {
    const bytes = [];
    for (const char of text) {
      let n = char.codePointAt(0);
      if (n >= 55296 && n <= 57343) n = 65533;
      if (n < 128) bytes.push(n);
      else if (n < 2048) bytes.push(192 | n >> 6, 128 | n & 63);
      else if (n < 65536) bytes.push(224 | n >> 12, 128 | n >> 6 & 63, 128 | n & 63);
      else bytes.push(240 | n >> 18, 128 | n >> 12 & 63, 128 | n >> 6 & 63, 128 | n & 63);
    }
    return new Uint8Array(bytes);
  }
  function utf8Decode(bytes) {
    let out = "";
    for (let i = 0; i < bytes.length; ) {
      const first = bytes[i++];
      let count = first < 128 ? 0 : first >= 194 && first <= 223 ? 1 : first >= 224 && first <= 239 ? 2 : first >= 240 && first <= 244 ? 3 : -1;
      if (count < 0 || i + count > bytes.length) throw Error("Invalid UTF-8");
      let code = first & (count === 0 ? 127 : (1 << 6 - count) - 1);
      const width2 = count;
      while (count--) {
        const b = bytes[i++];
        if ((b & 192) !== 128) throw Error("Invalid UTF-8");
        code = code << 6 | b & 63;
      }
      if (width2 && code < [0, 128, 2048, 65536][width2] || code > 1114111 || code >= 55296 && code <= 57343) throw Error("Invalid UTF-8");
      out += String.fromCodePoint(code);
    }
    return out;
  }
  function argument(value) {
    if (value === null) return { type: "N" };
    if (typeof value === "number") return { type: "f", value };
    if (typeof value === "string") return { type: "s", value };
    if (typeof value === "boolean") return { type: value ? "T" : "F" };
    if (typeof value === "bigint") return { type: "h", value };
    if (value instanceof Uint8Array) return { type: "b", value };
    return value;
  }
  function encodeOsc(packet, depth = 0) {
    if (depth > 16) throw Error("OSC nesting exceeds 16");
    const bytes = new Uint8Array(65508), view = new DataView(bytes.buffer);
    let cursor = 0;
    const reserve = (n) => {
      if (cursor + n > limit) throw Error("OSC packet exceeds UDP payload limit");
      const at = cursor;
      cursor += n;
      return at;
    };
    const string = (s) => {
      if (typeof s !== "string" || s.includes("\0")) throw Error("Invalid OSC string");
      const encoded = utf8Encode(s);
      bytes.set(encoded, reserve(pad(encoded.length + 1)));
    };
    const int = (n) => view.setInt32(reserve(4), n);
    if ("packets" in packet) {
      string("#bundle");
      if (packet.timetag < 0n || packet.timetag > 0xffffffffffffffffn) throw Error("Invalid OSC timetag");
      view.setBigUint64(reserve(8), packet.timetag);
      for (const child of packet.packets) {
        const b = encodeOsc(child, depth + 1);
        int(b.length);
        bytes.set(b, reserve(b.length));
      }
    } else {
      if (!packet.address.startsWith("/")) throw Error("OSC address must start with /");
      string(packet.address);
      const args = (packet.args ?? []).map(argument);
      const tags = (values, level) => {
        if (level > 16) throw Error("OSC array nesting exceeds 16");
        return values.map((a) => a.type === "array" ? "[" + tags(a.value, level + 1) + "]" : a.type).join("");
      };
      string("," + tags(args, 0));
      const write = (a) => {
        switch (a.type) {
          case "array":
            for (const child of a.value) write(child);
            break;
          case "i":
            if (!Number.isInteger(a.value) || a.value < -2147483648 || a.value > 2147483647) throw Error("Invalid OSC int32");
            int(a.value);
            break;
          case "f":
            view.setFloat32(reserve(4), a.value);
            break;
          case "d":
            view.setFloat64(reserve(8), a.value);
            break;
          case "c":
          case "r":
            if (!Number.isInteger(a.value) || a.value < 0 || a.value > 4294967295) throw Error("Invalid OSC uint32");
            view.setUint32(reserve(4), a.value);
            break;
          case "h":
            if (a.value < -0x8000000000000000n || a.value > 0x7fffffffffffffffn) throw Error("Invalid OSC int64");
            view.setBigInt64(reserve(8), a.value);
            break;
          case "t":
            if (a.value < 0n || a.value > 0xffffffffffffffffn) throw Error("Invalid OSC timetag");
            view.setBigUint64(reserve(8), a.value);
            break;
          case "s":
          case "S":
            string(a.value);
            break;
          case "b":
            if (!(a.value instanceof Uint8Array)) throw Error("Invalid OSC blob");
            int(a.value.length);
            bytes.set(a.value, reserve(pad(a.value.length)));
            break;
          case "m":
            if (!(a.value instanceof Uint8Array) || a.value.length !== 4) throw Error("OSC MIDI requires 4 bytes");
            bytes.set(a.value, reserve(4));
            break;
          case "T":
          case "F":
          case "N":
          case "I":
            break;
          default:
            throw Error("Unsupported OSC type");
        }
      };
      for (const a of args) write(a);
    }
    return bytes.slice(0, cursor);
  }
  function decodeOsc(bytes) {
    if (bytes.length > limit || !bytes.length || bytes.length % 4) throw Error("Invalid OSC packet length");
    const messages = [];
    const parse = (data, timetag, depth) => {
      if (depth > 16 || messages.length >= 4096) throw Error("OSC nesting/message limit exceeded");
      const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
      let cursor = 0;
      const take = (n) => {
        if (n < 0 || cursor + n > data.length) throw Error("Truncated OSC packet");
        const at = cursor;
        cursor += n;
        return at;
      };
      const string = () => {
        const start = cursor;
        while (cursor < data.length && data[cursor]) cursor++;
        if (cursor === data.length) throw Error("Unterminated OSC string");
        const end = cursor;
        cursor = start;
        const length = pad(end - start + 1);
        take(length);
        for (let i = end; i < cursor; i++) if (data[i]) throw Error("Invalid OSC string padding");
        return utf8Decode(data.subarray(start, end));
      };
      const head = string();
      if (head === "#bundle") {
        const time = view.getBigUint64(take(8));
        while (cursor < data.length) {
          const size = view.getInt32(take(4));
          if (size <= 0 || size % 4) throw Error("Invalid OSC bundle element");
          const offset = take(size);
          parse(data.subarray(offset, offset + size), time, depth + 1);
        }
        return;
      }
      if (!head.startsWith("/")) throw Error("Invalid OSC address");
      const tags = string();
      if (!tags.startsWith(",")) throw Error("Missing OSC type tags");
      let tag = 1;
      const readArgs = (level, nested = false) => {
        if (level > 16) throw Error("OSC array nesting exceeds 16");
        const args2 = [];
        while (tag < tags.length) {
          const type = tags[tag++];
          if (type === "]") {
            if (!nested) throw Error("Unexpected OSC array close");
            return args2;
          }
          switch (type) {
            case "[":
              args2.push({ type: "array", value: readArgs(level + 1, true) });
              break;
            case "i":
              args2.push({ type, value: view.getInt32(take(4)) });
              break;
            case "f":
              args2.push({ type, value: view.getFloat32(take(4)) });
              break;
            case "d":
              args2.push({ type, value: view.getFloat64(take(8)) });
              break;
            case "c":
            case "r":
              args2.push({ type, value: view.getUint32(take(4)) });
              break;
            case "h":
              args2.push({ type, value: view.getBigInt64(take(8)) });
              break;
            case "t":
              args2.push({ type, value: view.getBigUint64(take(8)) });
              break;
            case "s":
            case "S":
              args2.push({ type, value: string() });
              break;
            case "b": {
              const size = view.getInt32(take(4));
              if (size < 0 || size > limit) throw Error("Invalid OSC blob size");
              const at = take(pad(size));
              for (let i = at + size; i < cursor; i++) if (data[i]) throw Error("Invalid OSC blob padding");
              args2.push({ type, value: data.slice(at, at + size) });
              break;
            }
            case "m": {
              const at = take(4);
              args2.push({ type, value: data.slice(at, at + 4) });
              break;
            }
            case "T":
            case "F":
            case "N":
            case "I":
              args2.push({ type });
              break;
            default:
              throw Error(`Unsupported OSC type: ${type}`);
          }
        }
        if (nested) throw Error("Unterminated OSC array");
        return args2;
      };
      const args = readArgs(0);
      if (cursor !== data.length) throw Error("Trailing OSC bytes");
      messages.push({ address: head, args, timetag });
    };
    parse(bytes, 1n, 0);
    return messages;
  }

  // src/td-websocket.ts
  var g2 = globalThis;
  var sequence2 = 0;
  var events2 = /* @__PURE__ */ new Map();
  g2.__avWebSocketEvent = (id, kind, text, bytes, code) => {
    events2.get(id)?.(kind, text, bytes, code);
  };
  var native2 = (op, id = 0, socket = 0, text = "", code = 0, bytes) => g2.__avWebSocket(op, id, socket, text, code, bytes);
  function createWebSocketHost(life) {
    const disposers = /* @__PURE__ */ new Set();
    life.onDispose(() => {
      for (const dispose of [...disposers]) dispose();
      disposers.clear();
    });
    return Object.freeze({
      connect(url) {
        return life.run(() => {
          if (typeof url !== "string" || !/^wss?:\/\/[^\s]+$/.test(url) || url.includes("\0")) {
            throw new TypeError("Expected a ws:// or wss:// URL");
          }
          if (disposers.size >= 16) throw new Error("WebSocket connection limit (16)");
          const id = ++sequence2;
          let readyState = "connecting";
          const opens = /* @__PURE__ */ new Set();
          const messages = /* @__PURE__ */ new Set();
          const errors = /* @__PURE__ */ new Set();
          const closes = /* @__PURE__ */ new Set();
          const sends = /* @__PURE__ */ new Map();
          let bufferedAmount = 0;
          function listen(set, callback) {
            return life.run(() => {
              if (typeof callback !== "function") throw new TypeError("Expected a callback");
              if (readyState === "closed") throw new Error("WebSocket is closed");
              set.add(callback);
              return () => {
                set.delete(callback);
              };
            });
          }
          function cleanup() {
            readyState = "closed";
            events2.delete(id);
            disposers.delete(dispose);
            for (const [request, finish] of sends) {
              events2.delete(request);
              finish(new Error("WebSocket closed before send completed"));
            }
            sends.clear();
            opens.clear();
            messages.clear();
            errors.clear();
            closes.clear();
          }
          function dispose() {
            try {
              native2("close", 0, id, "", 1e3);
            } catch {
            }
            cleanup();
          }
          events2.set(id, (kind, text, bytes, code) => {
            if (readyState === "closed") return;
            if (kind === "open") {
              if (readyState !== "connecting") return;
              readyState = "open";
              for (const callback of [...opens]) life.run(callback);
            } else if (kind === "text" || kind === "binary") {
              if (readyState !== "open") return;
              const data = kind === "text" ? utf8Decode(bytes) : bytes;
              for (const callback of [...messages]) life.run(() => callback(data));
            } else if (kind === "error") {
              if (!errors.size) console.warn("WebSocket:", text);
              for (const callback of [...errors]) life.run(() => callback(new Error(text)));
            } else if (kind === "close") {
              const callbacks = [...closes];
              cleanup();
              for (const callback of callbacks) life.run(() => callback(Object.freeze({ code, reason: text })));
            }
          });
          disposers.add(dispose);
          try {
            native2("open", id, 0, url);
          } catch (error) {
            cleanup();
            throw error;
          }
          return Object.freeze({
            url,
            get readyState() {
              return readyState;
            },
            get bufferedAmount() {
              return bufferedAmount;
            },
            onOpen: (callback) => listen(opens, callback),
            onMessage: (callback) => listen(messages, callback),
            onError: (callback) => listen(errors, callback),
            onClose: (callback) => listen(closes, callback),
            send(data) {
              return life.run(() => new Promise((resolve, reject) => {
                if (readyState !== "open") {
                  reject(new Error("WebSocket is not open"));
                  return;
                }
                const text = typeof data === "string";
                if (!text && !(data instanceof Uint8Array)) {
                  reject(new TypeError("Expected string or Uint8Array"));
                  return;
                }
                if (data.length > 8 * 1024 * 1024) {
                  reject(new Error("WebSocket message exceeds 8 MiB"));
                  return;
                }
                const bytes = text ? utf8Encode(data) : data;
                if (bytes.length > 8 * 1024 * 1024 || sends.size >= 64 || bufferedAmount + bytes.length > 16 * 1024 * 1024) {
                  reject(new Error("WebSocket send limit (8 MiB/message, 64 pending / 16 MiB)"));
                  return;
                }
                const request = ++sequence2;
                bufferedAmount += bytes.length;
                const finish = (error) => {
                  bufferedAmount -= bytes.length;
                  sends.delete(request);
                  events2.delete(request);
                  if (error) reject(error);
                  else resolve();
                };
                sends.set(request, finish);
                events2.set(request, (_kind, error) => finish(error ? new Error(error) : void 0));
                try {
                  native2("send", request, id, "", text ? 1 : 0, bytes);
                } catch (error) {
                  finish(error);
                }
              }));
            },
            close(code = 1e3, reason = "") {
              life.run(() => {
                if (readyState === "closing" || readyState === "closed") return;
                if (!Number.isInteger(code) || code !== 1e3 && (code < 3e3 || code > 4999) || typeof reason !== "string" || utf8Encode(reason).length > 123) throw new Error("Invalid WebSocket close code/reason");
                native2("close", 0, id, reason, code);
                readyState = "closing";
              });
            }
          });
        });
      }
    });
  }

  // src/td-io.ts
  var g3 = globalThis;
  var sequence3 = 0;
  var pending = /* @__PURE__ */ new Map();
  var receivers2 = /* @__PURE__ */ new Map();
  g3.__avIOEvent = (id, kind, error, bytes, address2, port) => {
    const remote = Object.freeze({ address: address2, port });
    if (kind === "data" || kind === "socketError") receivers2.get(id)?.(kind, error, bytes, remote);
    else {
      const callback = pending.get(id);
      pending.delete(id);
      callback?.(kind, error, bytes, remote);
    }
  };
  var native3 = (op, id = 0, socket = 0, path = "", port = 0, bytes) => g3.__avIO(op, id, socket, path, port, bytes);
  function address(options = {}) {
    const address2 = options.address ?? "127.0.0.1", port = options.port ?? 0;
    if (typeof address2 !== "string" || address2.includes("\0") || !Number.isInteger(port) || port < 0 || port > 65535) throw Error("Invalid UDP address/port");
    return { address: address2, port };
  }
  function createIO(life) {
    const baseDirectory = String(g3.__avBaseDirectory ?? "");
    const ids = /* @__PURE__ */ new Set();
    const sockets = /* @__PURE__ */ new Set();
    life.onDispose(() => {
      for (const socket of sockets) socket.close();
      for (const id of ids) pending.delete(id);
      ids.clear();
    });
    function request(op, socket, path, port, bytes, done) {
      return life.run(() => new Promise((resolve, reject) => {
        if (pending.size >= 128) {
          reject(Error("Too many pending I/O requests (128)"));
          return;
        }
        const id = ++sequence3;
        ids.add(id);
        pending.set(id, (kind, error, data, remote) => {
          ids.delete(id);
          if (kind === "error") {
            reject(Error(error));
            return;
          }
          try {
            resolve(done(kind, data, remote, id));
          } catch (error2) {
            reject(error2);
          }
        });
        try {
          native3(op, id, socket, path, port, bytes);
        } catch (error) {
          pending.delete(id);
          ids.delete(id);
          reject(error);
        }
      }));
    }
    const readBytes = (path) => {
      if (typeof path !== "string" || !path || path.includes("\0")) return Promise.reject(Error("File path must be a nonempty string"));
      const resolved = path.startsWith("/") || !baseDirectory ? path : baseDirectory + "/" + path;
      return request("read", 0, resolved, 0, void 0, (_kind, bytes) => bytes);
    };
    function open(options) {
      const local = address(options);
      return request("open", 0, local.address, local.port, void 0, (_kind, _bytes, localAddress, id) => {
        let closed = false;
        const listeners = /* @__PURE__ */ new Set();
        const errors = /* @__PURE__ */ new Set();
        const active = () => {
          if (closed) throw Error("UDP socket is closed");
        };
        const socket = Object.freeze({
          localAddress,
          send(bytes, destination) {
            active();
            if (!(bytes instanceof Uint8Array) || bytes.byteLength > 65507) return Promise.reject(Error("UDP payload must be Uint8Array, at most 65507 bytes"));
            const remote = address(destination);
            if (!remote.port) return Promise.reject(Error("UDP destination port must be 1\u201365535"));
            return request("send", id, remote.address, remote.port, bytes, () => {
            });
          },
          onMessage(callback) {
            return life.run(() => {
              active();
              if (typeof callback !== "function") throw TypeError("Expected a callback");
              listeners.add(callback);
              return () => listeners.delete(callback);
            });
          },
          onError(callback) {
            return life.run(() => {
              active();
              if (typeof callback !== "function") throw TypeError("Expected a callback");
              errors.add(callback);
              return () => errors.delete(callback);
            });
          },
          close() {
            if (closed) return;
            closed = true;
            receivers2.delete(id);
            listeners.clear();
            errors.clear();
            sockets.delete(socket);
            try {
              native3("close", 0, id);
            } catch {
            }
          }
        });
        receivers2.set(id, (kind, error, bytes, remote) => {
          if (closed) return;
          if (kind === "data") {
            for (const callback of [...listeners]) life.run(() => callback(bytes, remote));
          } else if (errors.size) {
            for (const callback of [...errors]) life.run(() => callback(Error(error)));
          } else console.warn("UDP receive error:", error);
        });
        sockets.add(socket);
        return socket;
      });
    }
    async function openOsc(options) {
      const socket = await open(options);
      const messages = /* @__PURE__ */ new Set();
      const errors = /* @__PURE__ */ new Set();
      let closed = false;
      const report = (error) => {
        for (const callback of [...errors]) life.run(() => callback(error));
      };
      socket.onError(report);
      socket.onMessage((bytes, remote) => {
        let decoded;
        try {
          decoded = decodeOsc(bytes);
        } catch (error) {
          report(error);
          return;
        }
        for (const message2 of decoded) for (const callback of [...messages]) life.run(() => callback(message2, remote));
      });
      return Object.freeze({
        localAddress: socket.localAddress,
        send: (packet, remote) => socket.send(encodeOsc(packet), remote),
        onMessage(callback) {
          return life.run(() => {
            if (closed) throw Error("OSC socket is closed");
            if (typeof callback !== "function") throw TypeError("Expected a callback");
            messages.add(callback);
            return () => messages.delete(callback);
          });
        },
        onError(callback) {
          return life.run(() => {
            if (closed) throw Error("OSC socket is closed");
            if (typeof callback !== "function") throw TypeError("Expected a callback");
            errors.add(callback);
            return () => errors.delete(callback);
          });
        },
        close() {
          if (closed) return;
          closed = true;
          messages.clear();
          errors.clear();
          socket.close();
        }
      });
    }
    return Object.freeze({
      webSocket: createWebSocketHost(life),
      files: Object.freeze({ baseDirectory, readBytes, readText: async (path) => utf8Decode(await readBytes(path)) }),
      udp: Object.freeze({ open, get droppedDatagrams() {
        return life.run(() => native3("stats"));
      } }),
      osc: Object.freeze({ open: openOsc })
    });
  }

  // node_modules/p5/dist/constants-DA50zLWL.js
  var _PI = Math.PI;
  var HALF_PI = _PI / 2;
  var QUARTER_PI = _PI / 4;
  var TAU = _PI * 2;
  var TWO_PI = _PI * 2;
  var DEG_TO_RAD = _PI / 180;
  var RAD_TO_DEG = 180 / _PI;
  var INCLUDE = Symbol("include");
  var EXCLUDE = Symbol("exclude");
  var JOIN = Symbol("join");

  // node_modules/p5/dist/math/p5.Vector.js
  var prioritizeSmallerDimension = function(currentVectorDimension, args) {
    const resultDimension = Math.min(currentVectorDimension, args.length);
    if (Array.isArray(args) && currentVectorDimension !== args.length) console.warn("When working with two vectors of different sizes, the smaller dimension is used. In this operation, both vectors will be treated as " + resultDimension + "D vectors, and any additional values of the longer vector will be ignored.");
    return resultDimension;
  };
  var shrinkToDimension = function(arr, dim) {
    while (arr.length > dim) arr.pop();
  };
  var Vector = class Vector2 {
    /**
    * The values of an N-dimensional vector.
    *
    * This array of numbers that represents the vector.
    * Each number in the array corresponds to a different component of the vector,
    * like its position in different directions (e.g., x, y, z).
    *
    * You can update the values of the entire vector to a new set of values.
    * You need to provide an array of numbers, where each number represents a component
    * of the vector (e.g., x, y, z). The length of the array will become the number of
    * dimensions of the vector.
    *
    * You can add (`add()`), multiply (`mult()`), divide (`div()`), and subtract (`sub()`)
    * vectors from each other, and calculate remainder (`rem()`). Only use these functions
    * on vectors when they are the same size: both 2-dimensional, or both 3-dimensional.
    * When an operation uses two vectors of different sizes, the smaller dimension will be
    * used, any additional values of the longer vector will be ignored.
    *
    * You can multiply, divide, or calculate remainder of a vector with a single number. Then,
    * the same operation will be done on each element of the vector.
    *
    * @type {Array<number>} The array of values representing the vector.
    * @throws Will throw an error if provided no arguments, or if the arguments
    *         are not all finity numbers
    */
    values = [];
    /**
    * @private
    * Check for disabled friendly errors.
    * This is overridden in the addon function to check the p5 instance.
    */
    static friendlyErrorsDisabled() {
      return true;
    }
    constructor(...args) {
      if (args.length === 0) this._friendlyError("Requires valid arguments.", "p5.Vector");
      if (typeof args[0] === "function") {
        this.isPInst = true;
        this._fromRadians = args.shift();
        this._toRadians = args.shift();
      }
      this.values = args;
      if (Array.isArray(args)) for (let i = 0; i < args.length; i++) {
        const v = args[i];
        if (typeof v !== "number" || !Number.isFinite(v)) {
          if (!Vector2.friendlyErrorsDisabled()) this._friendlyError("Arguments contain non-finite numbers", "p5.Vector");
          this.values = [];
          break;
        }
      }
      else this.values = [];
      this.isVector = true;
    }
    _friendlyError(_e) {
    }
    /**
    * Gets how many dimensions the vector has.
    *
    * @returns {Number} The number of dimensions. Can be 1, 2, or 3.
    */
    get dimensions() {
      return this.values.length;
    }
    /**
    * Gets the x component of the vector.
    *
    * This method returns the value of the x component of the vector.
    * Think of the x component as the horizontal position or the first number in the vector.
    * If the x component is not defined, it will return 0.
    *
    * @returns {Number} The x component of the vector. Returns 0 if the value is not defined.
    */
    get x() {
      return this.values[0] || 0;
    }
    /**
    * Retrieves the value at the specified index from the vector.
    *
    * This method allows you to get the value of a specific component of the vector
    * by providing its index. Think of the vector as a list of numbers, where each
    * number represents a different direction (like x, y, or z). The index is just
    * the position of the number in that list.
    *
    * For example, if you have a vector with values 10, 20, 30 the index 0 would
    * give you the first value 10, index 1 would give you the second value 20,
    * and so on.
    *
    * @param {Number} index - The position of the value you want to get from the vector.
    * @returns {Number} The value at the specified position in the vector.
    * @throws Will throw an error if the index is out of bounds, meaning if you try to
    *          get a value from a position that doesn't exist in the vector.
    */
    getValue(index) {
      if (index < this.values.length) return this.values[index];
      else this._friendlyError("The index parameter is trying to set a value outside the bounds of the vector", "p5.Vector.setValue");
    }
    /**
    * Sets the value at the specified index of the vector.
    *
    * This method allows you to change a specific component of the vector by providing its index and the new value you want to set.
    * Think of the vector as a list of numbers, where each number represents a different direction (like x, y, or z).
    * The index is just the position of the number in that list.
    *
    * For example, if you have a vector with values [0, 20, 30], and you want to change the second value (20) to 50,
    * you would use this method with index 1 (since indexes start at 0) and value 50.
    *
    * @param {Number} index - The position in the vector where you want to set the new value.
    * @param {Number} value - The new value you want to set at the specified position.
    * @throws Will throw an error if the index is outside the bounds of the vector, meaning if you try to set a value at a position that doesn't exist in the vector.
    */
    setValue(index, value) {
      if (index < this.values.length) this.values[index] = value;
      else this._friendlyError("The index parameter is trying to set a value outside the bounds of the vector", "p5.Vector.setValue");
    }
    /**
    * Gets the y component of the vector.
    *
    * This method returns the value of the y component of the vector.
    * Think of the y component as the vertical position or the second number in the vector.
    * If the y component is not defined, it will return 0.
    *
    * @returns {Number} The y component of the vector. Returns 0 if the value is not defined.
    */
    get y() {
      return this.values[1] || 0;
    }
    /**
    * Gets the z component of the vector.
    *
    * This method returns the value of the z component of the vector.
    * Think of the z component as the depth or the third number in the vector.
    * If the z component is not defined, it will return 0.
    *
    * @returns {Number} The z component of the vector. Returns 0 if the value is not defined.
    */
    get z() {
      return this.values[2] || 0;
    }
    /**
    * Gets the w component of the vector.
    *
    * This method returns the value of the w component of the vector.
    * Think of the w component as the fourth number in the vector.
    * If the w component is not defined, it will return 0.
    *
    * @returns {Number} The w component of the vector. Returns 0 if the value is not defined.
    */
    get w() {
      return this.values[3] || 0;
    }
    /**
    * Sets the x component of the vector.
    *
    * This method allows you to change the x value of the vector.
    * The x value is the first number in the vector, representing the horizontal position.
    * By calling this method, you can update the x value to a new number.
    *
    * @param {Number} xVal - The new value for the x component.
    */
    set x(xVal) {
      if (this.values.length > 0) this.values[0] = xVal;
    }
    /**
    * Sets the y component of the vector.
    *
    * This method allows you to change the y value of the vector.
    * The y value is the second number in the vector, representing the vertical position.
    * By calling this method, you can update the y value to a new number.
    *
    * @param {Number} yVal - The new value for the y component.
    */
    set y(yVal) {
      if (this.values.length > 1) this.values[1] = yVal;
    }
    /**
    * Sets the z component of the vector.
    *
    * This method allows you to change the z value of the vector.
    * The z value is the third number in the vector, representing the depth or the third dimension.
    * By calling this method, you can update the z value to a new number.
    *
    * @param {Number} zVal - The new value for the z component.
    */
    set z(zVal) {
      if (this.values.length > 2) this.values[2] = zVal;
    }
    /**
    * Sets the w component of the vector.
    *
    * This method allows you to change the w value of the vector.
    * The w value is the fourth number in the vector, representing the fourth dimension.
    * By calling this method, you can update the w value to a new number.
    *
    * @param {Number} wVal - The new value for the w component.
    */
    set w(wVal) {
      if (this.values.length > 3) this.values[3] = wVal;
    }
    /**
    * Returns a string representation of a vector.
    *
    * Calling `toString()` is useful for printing vectors to the console while
    * debugging.
    *
    * @return {String} string representation of the vector.
    *
    * @example
    * // META:norender
    * function setup() {
    *   let v = createVector(20, 30);
    *
    *   // Prints 'vector[20, 30, 0]'.
    *   print(v.toString());
    * }
    */
    toString() {
      return `vector[${this.values.join(", ")}]`;
    }
    /**
    * Sets the the vector to a new value.
    *
    * `set()` can use separate numbers, as in `v.set(1, 2, 3)`, a
    * <a href="#/p5.Vector">p5.Vector</a> object, as in `v.set(v2)`, or an
    * array of numbers, as in `v.set([1, 2, 3])`.
    *
    * @param {Number} [x] x component of the vector.
    * @param {Number} [y] y component of the vector.
    * @param {Number} [z] z component of the vector.
    * @chainable
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Top left.
    *   let pos = createVector(25, 25);
    *   point(pos);
    *
    *   // Top right.
    *   // set() with numbers.
    *   pos.set(75, 25);
    *   point(pos);
    *
    *   // Bottom right.
    *   // set() with a p5.Vector.
    *   let p2 = createVector(75, 75);
    *   pos.set(p2);
    *   point(pos);
    *
    *   // Bottom left.
    *   // set() with an array.
    *   let arr = [25, 75];
    *   pos.set(arr);
    *   point(pos);
    *
    *   describe('Four black dots arranged in a square on a gray background.');
    * }
    */
    /**
    * @param {p5.Vector|Number[]} value vector to set.
    * @chainable
    */
    set(...args) {
      if (args[0] instanceof Vector2) this.values = args[0].values.slice();
      else if (Array.isArray(args[0])) this.values = args[0].map((arg) => arg || 0);
      else this.values = args.map((arg) => arg || 0);
      return this;
    }
    /**
    * Returns a copy of the <a href="#/p5.Vector">p5.Vector</a> object.
    *
    * @return {p5.Vector} copy of the <a href="#/p5.Vector">p5.Vector</a> object.
    *
    * @example
    * function setup() {
    *   createCanvas(100 ,100);
    *
    *   background(200);
    *
    *   // Create a p5.Vector object.
    *   let pos = createVector(50, 50);
    *
    *   // Make a copy.
    *   let pc = pos.copy();
    *
    *   // Draw the point.
    *   strokeWeight(5);
    *   point(pc);
    *
    *   describe('A black point drawn in the middle of a gray square.');
    * }
    */
    copy() {
      if (this.isPInst) return new Vector2(this._fromRadians, this._toRadians, ...this.values);
      else return new Vector2(...this.values);
    }
    /**
    * Adds to a vector's components.
    *
    * `add()` can use separate numbers, as in `v.add(1, 2, 3)`,
    * another <a href="#/p5.Vector">p5.Vector</a> object, as in `v.add(v2)`, or
    * an array of numbers, as in `v.add([1, 2, 3])`.
    *
    * You should add vectors only when they are the same size. When two vectors
    * of different sizes are added, the smaller dimension will be used, any
    * additional values of the longer vector will be ignored. For example,
    * adding `[1, 2, 3]` and `[4, 5]` will result in `[5, 7]`.
    *
    * Calling `add()` with no arguments, as in `v.add()`, has no effect.
    *
    * This method supports N-dimensional vectors.
    *
    * The static version of `add()`, as in `p5.Vector.add(v2, v1)`, returns a new
    * <a href="#/p5.Vector">p5.Vector</a> object and doesn't change the
    * originals.
    *
    * @param  {Number|Array} x   x component of the vector to be added or an array of components.
    * @param  {Number} [y] y component of the vector to be added.
    * @param  {Number} [z] z component of the vector to be added.
    * @chainable
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Top left.
    *   let pos = createVector(25, 25);
    *   point(pos);
    *
    *   // Top right.
    *   // Add numbers.
    *   pos.add(50, 0);
    *   point(pos);
    *
    *   // Bottom right.
    *   // Add a p5.Vector.
    *   let p2 = createVector(0, 50);
    *   pos.add(p2);
    *   point(pos);
    *
    *   // Bottom left.
    *   // Add an array.
    *   let arr = [-50, 0];
    *   pos.add(arr);
    *   point(pos);
    *
    *   describe('Four black dots arranged in a square on a gray background.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Top left.
    *   let p1 = createVector(25, 25);
    *
    *   // Center.
    *   let p2 = createVector(50, 50);
    *
    *   // Bottom right.
    *   // Add p1 and p2.
    *   let p3 = p5.Vector.add(p1, p2);
    *
    *   // Draw the points.
    *   strokeWeight(5);
    *   point(p1);
    *   point(p2);
    *   point(p3);
    *
    *   describe('Three black dots in a diagonal line from top left to bottom right.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Three arrows drawn on a gray square. A red arrow extends from the top left corner to the center. A blue arrow extends from the tip of the red arrow. A purple arrow extends from the origin to the tip of the blue arrow.');
    * }
    *
    * function draw() {
    *   background(200);
    *
    *   let origin = createVector(0, 0);
    *
    *   // Draw the red arrow.
    *   let v1 = createVector(50, 50);
    *   drawArrow(origin, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   let v2 = createVector(-30, 20);
    *   drawArrow(v1, v2, 'blue');
    *
    *   // Purple arrow.
    *   let v3 = p5.Vector.add(v1, v2);
    *   drawArrow(origin, v3, 'purple');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    /**
    * @param  {p5.Vector|Number[]} value The vector to add
    * @chainable
    */
    add(args) {
      const minDimension = prioritizeSmallerDimension(this.dimensions, args);
      shrinkToDimension(this.values, minDimension);
      for (let i = 0; i < this.values.length; i++) this.values[i] += args[i];
      return this;
    }
    /**
    * Performs modulo (remainder) division with a vector's components.
    *
    * `rem()` can use separate numbers, as in `v.rem(1, 2, 3)`,
    * another <a href="#/p5.Vector">p5.Vector</a> object, as in `v.rem(v2)`, or
    * an array of numbers, as in `v.rem([1, 2, 3])`.
    *
    * If only one value is provided, as in `v.rem(2)`, then all the components
    * will be set to their values modulo 2. Calling `rem()` with no
    * arguments, as in `v.rem()`, has no effect.
    *
    * You should modulo vectors only when they are the same size. When two
    * vectors of different sizes are used, the smaller dimension will be
    * used, any additional values of the longer vector will be ignored.
    * For example, taking `[3, 6, 9]` modulo `[2, 4]` will result in `[1, 2]`.
    *
    * The static version of `rem()`, as in `p5.Vector.rem(v2, v1)`, returns a
    * new <a href="#/p5.Vector">p5.Vector</a> object and doesn't change the
    * originals.
    *
    * @param {Number} x x component of divisor vector.
    * @param {Number} y y component of divisor vector.
    * @param {Number} z z component of divisor vector.
    * @chainable
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(3, 4, 5);
    *
    *   // Divide numbers.
    *   v.rem(2);
    *
    *   // Prints 'p5.Vector Object : [1, 0, 1]'.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(3, 4, 5);
    *
    *   // Divide numbers.
    *   v.rem(2, 3);
    *
    *   // Prints 'p5.Vector Object : [1, 1, 5]'.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(3, 4, 5);
    *
    *   // Divide numbers.
    *   v.rem(2, 3, 4);
    *
    *   // Prints 'p5.Vector Object : [1, 1, 1]'.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v1 = createVector(3, 4, 5);
    *   let v2 = createVector(2, 3, 4);
    *
    *   // Divide a p5.Vector.
    *   v1.rem(v2);
    *
    *   // Prints 'p5.Vector Object : [1, 1, 1]'.
    *   print(v1.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(3, 4, 5);
    *
    *   // Divide an array.
    *   let arr = [2, 3, 4];
    *   v.rem(arr);
    *
    *   // Prints 'p5.Vector Object : [1, 1, 1]'.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v1 = createVector(3, 4, 5);
    *   let v2 = createVector(2, 3, 4);
    *
    *   // Divide without modifying the original vectors.
    *  let v3 = p5.Vector.rem(v1, v2);
    *
    *   // Prints 'p5.Vector Object : [1, 1, 1]'.
    *   print(v3.toString());
    * }
    */
    /**
    * @param {p5.Vector | Number[]}  value  divisor vector.
    * @chainable
    */
    rem(args) {
      const minDimension = prioritizeSmallerDimension(this.dimensions, args);
      shrinkToDimension(this.values, minDimension);
      if (Array.isArray(args)) {
        for (let i = 0; i < this.values.length; i++) if (Math.abs(args[i]) > 0) this.values[i] = this.values[i] % args[i];
      } else if (Math.abs(args) > 0) for (let i = 0; i < this.values.length; i++) this.values[i] = this.values[i] % args;
      return this;
    }
    /**
    * Subtracts from a vector's components.
    *
    * `sub()` can use separate numbers, as in `v.sub(1, 2, 3)`, another
    * <a href="#/p5.Vector">p5.Vector</a> object, as in `v.sub(v2)`, or an array
    * of numbers, as in `v.sub([1, 2, 3])`.
    *
    * Calling `sub()` with no arguments, as in `v.sub()`, has no effect.
    *
    * You should subtract vectors only when they are the same size. When two
    * vectors of different sizes are used, the smaller dimension will be
    * used, any additional values of the longer vector will be ignored.
    * For example, subtracting `[1, 2]` from `[3, 5, 7]` will result in `[2, 3]`.
    *
    * The static version of `sub()`, as in `p5.Vector.sub(v2, v1)`, returns a new
    * <a href="#/p5.Vector">p5.Vector</a> object and doesn't change the
    * originals.
    *
    * @param  {Number} x   x component of the vector to subtract.
    * @param  {Number} [y] y component of the vector to subtract.
    * @param  {Number} [z] z component of the vector to subtract.
    * @chainable
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Bottom right.
    *   let pos = createVector(75, 75);
    *   point(pos);
    *
    *   // Top right.
    *   // Subtract numbers.
    *   pos.sub(0, 50);
    *   point(pos);
    *
    *   // Top left.
    *   // Subtract a p5.Vector.
    *   let p2 = createVector(50, 0);
    *   pos.sub(p2);
    *   point(pos);
    *
    *   // Bottom left.
    *   // Subtract an array.
    *   let arr = [0, -50];
    *   pos.sub(arr);
    *   point(pos);
    *
    *   describe('Four black dots arranged in a square on a gray background.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create p5.Vector objects.
    *   let p1 = createVector(75, 75);
    *   let p2 = createVector(50, 50);
    *
    *   // Subtract with modifying the original vectors.
    *   let p3 = p5.Vector.sub(p1, p2);
    *
    *   // Draw the points.
    *   strokeWeight(5);
    *   point(p1);
    *   point(p2);
    *   point(p3);
    *
    *   describe('Three black dots in a diagonal line from top left to bottom right.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Three arrows drawn on a gray square. A red and a blue arrow extend from the top left. A purple arrow extends from the tip of the red arrow to the tip of the blue arrow.');
    * }
    *
    * function draw() {
    *   background(200);
    *
    *   let origin = createVector(0, 0);
    *
    *   // Draw the red arrow.
    *   let v1 = createVector(50, 50);
    *   drawArrow(origin, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   let v2 = createVector(20, 70);
    *   drawArrow(origin, v2, 'blue');
    *
    *   // Purple arrow.
    *   let v3 = p5.Vector.sub(v2, v1);
    *   drawArrow(v1, v3, 'purple');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    /**
    * @param  {p5.Vector|Number[]} value the vector to subtract
    * @chainable
    */
    sub(args) {
      const minDimension = prioritizeSmallerDimension(this.dimensions, args);
      shrinkToDimension(this.values, minDimension);
      for (let i = 0; i < this.values.length; i++) this.values[i] -= args[i];
      return this;
    }
    /**
    * Multiplies a vector's components.
    *
    * `mult()` can use separate numbers, as in `v.mult(1, 2, 3)`, another
    * <a href="#/p5.Vector">p5.Vector</a> object, as in `v.mult(v2)`, or an array
    * of numbers, as in `v.mult([1, 2, 3])`.
    *
    * If only one value is provided, as in `v.mult(2)`, then all the components
    * will be multiplied by 2. Calling `mult()` with no arguments, as in `v.mult()`, has
    * no effect.
    *
    * You should multiply vectors only when they are the same size. When two
    * vectors of different sizes are multiplied, the smaller dimension will be
    * used, any additional values of the longer vector will be ignored.
    * For example, multiplying `[1, 2, 3]` by `[4, 5]` will result in `[4, 10]`.
    *
    * The static version of `mult()`, as in `p5.Vector.mult(v, 2)`, returns a new
    * <a href="#/p5.Vector">p5.Vector</a> object and doesn't change the
    * originals.
    *
    * @param  {Number} n The number to multiply with the vector
    * @chainable
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Top-left.
    *   let p = createVector(25, 25);
    *   point(p);
    *
    *   // Center.
    *   // Multiply all components by 2.
    *   p.mult(2);
    *   point(p);
    *
    *   describe('Two black dots drawn on a gray square. One dot is in the top left corner and the other is in the center.');
    * }
    *
    * @example
    * function setup() {
    *   strokeWeight(5);
    *
    *   // Top-left.
    *   let p = createVector(25, 25);
    *   point(p);
    *
    *   // Bottom-right.
    *   // Multiply p.x * 2 and p.y * 3
    *   p.mult(2, 3);
    *   point(p);
    *
    *   describe('Two black dots drawn on a gray square. One dot is in the top left corner and the other is in the bottom center.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Top-left.
    *   let p = createVector(25, 25);
    *   point(p);
    *
    *   // Bottom-right.
    *   // Multiply p.x * 2 and p.y * 3
    *   let arr = [2, 3];
    *   p.mult(arr);
    *   point(p);
    *
    *   describe('Two black dots drawn on a gray square. One dot is in the top left corner and the other is in the bottom center.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Top-left.
    *   let p = createVector(25, 25);
    *   point(p);
    *
    *   // Bottom-right.
    *   // Multiply p.x * p2.x and p.y * p2.y
    *   let p2 = createVector(2, 3);
    *   p.mult(p2);
    *   point(p);
    *
    *   describe('Two black dots drawn on a gray square. One dot is in the top left corner and the other is in the bottom center.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Top-left.
    *   let p = createVector(25, 25);
    *   point(p);
    *
    *   // Bottom-right.
    *   // Create a new p5.Vector with
    *   // p3.x = p.x * p2.x
    *   // p3.y = p.y * p2.y
    *   let p2 = createVector(2, 3);
    *   let p3 = p5.Vector.mult(p, p2);
    *   point(p3);
    *
    *   describe('Two black dots drawn on a gray square. One dot is in the top left corner and the other is in the bottom center.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Two arrows extending from the top left corner. The blue arrow is twice the length of the red arrow.');
    * }
    *
    * function draw() {
    *   background(200);
    *
    *   let origin = createVector(0, 0);
    *
    *   // Draw the red arrow.
    *   let v1 = createVector(25, 25);
    *   drawArrow(origin, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   let v2 = p5.Vector.mult(v1, 2);
    *   drawArrow(origin, v2, 'blue');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    /**
    * @param  {Number} x number to multiply with the x component of the vector.
    * @param  {Number} y number to multiply with the y component of the vector.
    * @param  {Number} [z] number to multiply with the z component of the vector.
    * @chainable
    */
    /**
    * @param  {Number[]} arr array to multiply with the components of the vector.
    * @chainable
    */
    /**
    * @param  {p5.Vector} v vector to multiply with the components of the original vector.
    * @chainable
    */
    mult(args) {
      const minDimension = prioritizeSmallerDimension(this.dimensions, args);
      shrinkToDimension(this.values, minDimension);
      if (Array.isArray(args)) for (let i = 0; i < this.values.length; i++) this.values[i] *= args[i];
      else for (let i = 0; i < this.values.length; i++) this.values[i] *= args;
      return this;
    }
    /**
    * Divides a vector's components.
    *
    * `div()` can use separate numbers, as in `v.div(1, 2, 3)`, another
    * <a href="#/p5.Vector">p5.Vector</a> object, as in `v.div(v2)`, or an array
    * of numbers, as in `v.div([1, 2, 3])`.
    *
    * If only one value is provided, as in `v.div(2)`, then all the components
    * will be divided by 2. Calling `div()` with no arguments, as in `v.div()`, has
    * no effect.
    *
    * You should divide vectors only when they are the same size. When two
    * vectors of different sizes are divided, the smaller dimension will be
    * used, any additional values of the longer vector will be ignored.
    * For example, dividing `[8, 12, 21]` by `[2, 3]` will result in `[4, 4]`.
    *
    * The static version of `div()`, as in `p5.Vector.div(v, 2)`, returns a new
    * <a href="#/p5.Vector">p5.Vector</a> object and doesn't change the
    * originals.
    *
    * @param  {Number}    n The number to divide the vector by
    * @chainable
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Center.
    *   let p = createVector(50, 50);
    *   point(p);
    *
    *   // Top-left.
    *   // Divide p.x / 2 and p.y / 2
    *   p.div(2);
    *   point(p);
    *
    *   describe('Two black dots drawn on a gray square. One dot is in the top left corner and the other is in the center.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Bottom-right.
    *   let p = createVector(50, 75);
    *   point(p);
    *
    *   // Top-left.
    *   // Divide p.x / 2 and p.y / 3
    *   p.div(2, 3);
    *   point(p);
    *
    *   describe('Two black dots drawn on a gray square. One dot is in the top left corner and the other is in the bottom center.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Bottom-right.
    *   let p = createVector(50, 75);
    *   point(p);
    *
    *   // Top-left.
    *   // Divide p.x / 2 and p.y / 3
    *   let arr = [2, 3];
    *   p.div(arr);
    *   point(p);
    *
    *   describe('Two black dots drawn on a gray square. One dot is in the top left corner and the other is in the bottom center.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Bottom-right.
    *   let p = createVector(50, 75);
    *   point(p);
    *
    *   // Top-left.
    *   // Divide p.x / 2 and p.y / 3
    *   let p2 = createVector(2, 3);
    *   p.div(p2);
    *   point(p);
    *
    *   describe('Two black dots drawn on a gray square. One dot is in the top left corner and the other is in the bottom center.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Style the points.
    *   strokeWeight(5);
    *
    *   // Bottom-right.
    *   let p = createVector(50, 75);
    *   point(p);
    *
    *   // Top-left.
    *   // Create a new p5.Vector with
    *   // p3.x = p.x / p2.x
    *   // p3.y = p.y / p2.y
    *   let p2 = createVector(2, 3);
    *   let p3 = p5.Vector.div(p, p2);
    *   point(p3);
    *
    *   describe('Two black dots drawn on a gray square. One dot is in the top left corner and the other is in the bottom center.');
    * }
    *
    * @example
    * function draw() {
    *   background(200);
    *
    *   let origin = createVector(0, 0);
    *
    *   // Draw the red arrow.
    *   let v1 = createVector(50, 50);
    *   drawArrow(origin, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   let v2 = p5.Vector.div(v1, 2);
    *   drawArrow(origin, v2, 'blue');
    *
    *   describe('Two arrows extending from the top left corner. The blue arrow is half the length of the red arrow.');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    /**
    * @param  {Number} x number to divide with the x component of the vector.
    * @param  {Number} y number to divide with the y component of the vector.
    * @param  {Number} [z] number to divide with the z component of the vector.
    * @chainable
    */
    /**
    * @param  {Number[]} arr array to divide the components of the vector by.
    * @chainable
    */
    /**
    * @param  {p5.Vector} v vector to divide the components of the original vector by.
    * @chainable
    */
    div(args) {
      const minDimension = prioritizeSmallerDimension(this.dimensions, args);
      if (Array.isArray(args)) {
        for (let i = 0; i < minDimension; i++) if (typeof args[i] !== "number" || args[i] === 0) {
          if (!this.friendlyErrorsDisabled()) console.warn("p5.Vector.prototype.div", "Arguments contain components that are 0");
          return this;
        }
      } else if (typeof args !== "number" || args === 0) {
        if (!this.friendlyErrorsDisabled()) console.warn("p5.Vector.prototype.div", "Arguments contain components that are 0");
        return this;
      }
      shrinkToDimension(this.values, minDimension);
      if (Array.isArray(args)) for (let i = 0; i < this.values.length; i++) this.values[i] /= args[i];
      else for (let i = 0; i < this.values.length; i++) this.values[i] /= args;
      return this;
    }
    /**
    * Calculates the magnitude (length) of the vector.
    *
    * Use <a href="#/p5/mag">mag()</a> to calculate the magnitude of a 2D vector
    * using components as in `mag(x, y)`.
    *
    * @return {Number} magnitude of the vector.
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create a p5.Vector object.
    *   let p = createVector(30, 40);
    *
    *   // Draw a line from the origin.
    *   line(0, 0, p.x, p.y);
    *
    *   // Style the text.
    *   textAlign(CENTER);
    *   textSize(16);
    *
    *   // Display the vector's magnitude.
    *   let m = p.mag();
    *   text(m, p.x, p.y);
    *
    *   describe('A diagonal black line extends from the top left corner of a gray square. The number 50 is written at the end of the line.');
    * }
    */
    mag() {
      let sum = 0;
      for (let i = 0; i < this.values.length; i++) {
        const component = this.values[i];
        sum += component * component;
      }
      return Math.sqrt(sum);
    }
    /**
    * Calculates the magnitude (length) of the vector squared.
    *
    * @return {Number} squared magnitude of the vector.
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create a p5.Vector object.
    *   let p = createVector(30, 40);
    *
    *   // Draw a line from th
    * e origin.
    *   line(0, 0, p.x, p.y);
    *
    *   // Style the text.
    *   textAlign(CENTER);
    *   textSize(16);
    *
    *   // Display the vector's magnitude squared.
    *   let m = p.magSq();
    *   text(m, p.x, p.y);
    *
    *   describe('A diagonal black line extends from the top left corner of a gray square. The number 2500 is written at the end of the line.');
    * }
    */
    magSq() {
      let sum = 0;
      for (let i = 0; i < this.values.length; i++) {
        const component = this.values[i];
        sum += component * component;
      }
      return sum;
    }
    /**
    * Calculates the dot product of two vectors.
    *
    * The dot product is a number that describes the overlap between two vectors.
    * Visually, the dot product can be thought of as the "shadow" one vector
    * casts on another. The dot product's magnitude is largest when two vectors
    * point in the same or opposite directions. Its magnitude is 0 when two
    * vectors form a right angle.
    *
    * The version of `dot()` with one parameter interprets it as another
    * <a href="#/p5.Vector">p5.Vector</a> object.
    *
    * The version of `dot()` with multiple parameters interprets them as the
    * `x`, `y`, and `z` components of another vector.
    *
    * The static version of `dot()`, as in `p5.Vector.dot(v1, v2)`, is the same
    * as calling `v1.dot(v2)`.
    *
    * @param  {Number} x   x component of the vector.
    * @param  {Number} [y] y component of the vector.
    * @param  {Number} [z] z component of the vector.
    * @return {Number}     dot product.
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v1 = createVector(3, 4);
    *   let v2 = createVector(3, 0);
    *
    *   // Calculate the dot product.
    *   let dp = v1.dot(v2);
    *
    *   // Prints "9" to the console.
    *   print(dp);
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v1 = createVector(1, 0);
    *   let v2 = createVector(0, 1);
    *
    *   // Calculate the dot product.
    *   let dp = p5.Vector.dot(v1, v2);
    *
    *   // Prints "0" to the console.
    *   print(dp);
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Two arrows drawn on a gray square. A black arrow points to the right and a red arrow follows the mouse. The text "v1 • v2 = something" changes as the mouse moves.');
    * }
    *
    * function draw() {
    *   background(200);
    *
    *   // Center.
    *   let v0 = createVector(50, 50);
    *
    *   // Draw the black arrow.
    *   let v1 = createVector(30, 0);
    *   drawArrow(v0, v1, 'black');
    *
    *   // Draw the red arrow.
    *   let v2 = createVector(mouseX - 50, mouseY - 50);
    *   drawArrow(v0, v2, 'red');
    *
    *   // Display the dot product.
    *   let dp = v2.dot(v1);
    *   text(`v2 • v1 = ${dp}`, 10, 20);
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    /**
    * @param  {p5.Vector} v <a href="#/p5.Vector">p5.Vector</a> to be dotted.
    * @return {Number}
    */
    dot(...args) {
      let vals = args;
      if (args[0] instanceof Vector2) vals = args[0].values;
      const minDimension = prioritizeSmallerDimension(this.dimensions, vals);
      let sum = 0;
      for (let i = 0; i < minDimension; i++) sum += this.values[i] * vals[i];
      return sum;
    }
    /**
    * Calculates the cross product of two vectors.
    *
    * The cross product is a vector that points straight out of the plane created
    * by two vectors. The cross product's magnitude is the area of the parallelogram
    * formed by the original two vectors.
    *
    * The cross product is defined on 3-dimensional vectors, and will use the `x`, `y`,
    * and `z` components. This method should only be used with 3D vectors.
    *
    * The static version of `cross()`, as in `p5.Vector.cross(v1, v2)`, is the same
    * as calling `v1.cross(v2)`.
    *
    * @param  {p5.Vector} v <a href="#/p5.Vector">p5.Vector</a> to be crossed.
    * @return {p5.Vector}   cross product as a <a href="#/p5.Vector">p5.Vector</a>.
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v1 = createVector(1, 0);
    *   let v2 = createVector(3, 4);
    *
    *   // Calculate the cross product.
    *   let cp = v1.cross(v2);
    *
    *   // Prints "p5.Vector Object : [0, 0, 4]" to the console.
    *   print(cp.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v1 = createVector(1, 0);
    *   let v2 = createVector(3, 4);
    *
    *   // Calculate the cross product.
    *   let cp = p5.Vector.cross(v1, v2);
    *
    *   // Prints "p5.Vector Object : [0, 0, 4]" to the console.
    *   print(cp.toString());
    * }
    */
    cross(v) {
      const x = this.y * v.z - this.z * v.y;
      const y = this.z * v.x - this.x * v.z;
      const z = this.x * v.y - this.y * v.x;
      if (this.isPInst) return new Vector2(this._fromRadians, this._toRadians, x, y, z);
      else return new Vector2(x, y, z);
    }
    /**
    * Calculates the distance between two points represented by vectors.
    *
    * A point's coordinates can be represented by the components of a vector
    * that extends from the origin to the point.
    *
    * The static version of `dist()`, as in `p5.Vector.dist(v1, v2)`, is the same
    * as calling `v1.dist(v2)`.
    *
    * Use <a href="#/p5/dist">dist()</a> to calculate the distance between points
    * using coordinates as in `dist(x1, y1, x2, y2)`.
    *
    * @submodule p5.Vector
    * @param  {p5.Vector} v x, y, and z coordinates of a <a href="#/p5.Vector">p5.Vector</a>.
    * @return {Number}      distance.
    *
    * @example
    * // META:norender
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create p5.Vector objects.
    *   let v1 = createVector(1, 0);
    *   let v2 = createVector(0, 1);
    *
    *   // Calculate the distance between them.
    *   let d = v1.dist(v2);
    *
    *   // Prints "1.414..." to the console.
    *   print(d);
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create p5.Vector objects.
    *   let v1 = createVector(1, 0);
    *   let v2 = createVector(0, 1);
    *
    *   // Calculate the distance between them.
    *   let d = p5.Vector.dist(v1, v2);
    *
    *   // Prints "1.414..." to the console.
    *   print(d);
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Three arrows drawn on a gray square. A red and a blue arrow extend from the top left. A purple arrow extends from the tip of the red arrow to the tip of the blue arrow. The number 36 is written in black near the purple arrow.');
    * }
    *
    * function draw() {
    *   background(200);
    *
    *   let origin = createVector(0, 0);
    *
    *   // Draw the red arrow.
    *   let v1 = createVector(50, 50);
    *   drawArrow(origin, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   let v2 = createVector(20, 70);
    *   drawArrow(origin, v2, 'blue');
    *
    *   // Purple arrow.
    *   let v3 = p5.Vector.sub(v2, v1);
    *   drawArrow(v1, v3, 'purple');
    *
    *   // Style the text.
    *   textAlign(CENTER);
    *
    *   // Display the magnitude. The same as floor(v3.mag());
    *   let m = floor(p5.Vector.dist(v1, v2));
    *   text(m, 50, 75);
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    dist(v) {
      const minDimension = prioritizeSmallerDimension(this.dimensions, v.values);
      let sum = 0;
      for (let i = 0; i < minDimension; i++) {
        const component = this.values[i] - v.values[i];
        sum += component * component;
      }
      return Math.sqrt(sum);
    }
    /**
    * Scales the components of a <a href="#/p5.Vector">p5.Vector</a> object so
    * that its magnitude is 1.
    *
    * The static version of `normalize()`,  as in `p5.Vector.normalize(v)`,
    * returns a new <a href="#/p5.Vector">p5.Vector</a> object and doesn't change
    * the original.
    *
    * @return {p5.Vector} normalized <a href="#/p5.Vector">p5.Vector</a>.
    *
    * @example
    * // META:norender
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create a p5.Vector.
    *   let v = createVector(10, 20, 2);
    *
    *   // Normalize.
    *   v.normalize();
    *
    *   // Prints "p5.Vector Object : [0.445..., 0.890..., 0.089...]" to the console.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create a p5.Vector.
    *   let v0 = createVector(10, 20, 2);
    *
    *   // Create a normalized copy.
    *   let v1 = p5.Vector.normalize(v0);
    *
    *   // Prints "p5.Vector Object : [10, 20, 2]" to the console.
    *   print(v0.toString());
    *   // Prints "p5.Vector Object : [0.445..., 0.890..., 0.089...]" to the console.
    *   print(v1.toString());
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe("A red and blue arrow extend from the center of a circle. Both arrows follow the mouse, but the blue arrow's length is fixed to the circle's radius.");
    * }
    *
    * function draw() {
    *   background(240);
    *
    *   // Vector to the center.
    *   let v0 = createVector(50, 50);
    *
    *   // Vector from the center to the mouse.
    *   let v1 = createVector(mouseX - 50, mouseY - 50);
    *
    *   // Circle's radius.
    *   let r = 25;
    *
    *   // Draw the red arrow.
    *   drawArrow(v0, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   v1.normalize();
    *   drawArrow(v0, v1.mult(r), 'blue');
    *
    *   // Draw the circle.
    *   noFill();
    *   circle(50, 50, r * 2);
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    normalize() {
      const len = this.mag();
      if (len !== 0) this.mult(1 / len);
      return this;
    }
    /**
    * Limits a vector's magnitude to a maximum value.
    *
    * The static version of `limit()`, as in `p5.Vector.limit(v, 5)`, returns a
    * new <a href="#/p5.Vector">p5.Vector</a> object and doesn't change the
    * original.
    *
    * @param  {Number}    max maximum magnitude for the vector.
    * @chainable
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(10, 20, 2);
    *
    *   // Limit its magnitude.
    *   v.limit(5);
    *
    *   // Prints "p5.Vector Object : [2.227..., 4.454..., 0.445...]" to the console.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v0 = createVector(10, 20, 2);
    *
    *   // Create a copy an limit its magintude.
    *   let v1 = p5.Vector.limit(v0, 5);
    *
    *   // Prints "p5.Vector Object : [2.227..., 4.454..., 0.445...]" to the console.
    *   print(v1.toString());
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe("A red and blue arrow extend from the center of a circle. Both arrows follow the mouse, but the blue arrow never crosses the circle's edge.");
    * }
    * function draw() {
    *   background(240);
    *
    *   // Vector to the center.
    *   let v0 = createVector(50, 50);
    *
    *   // Vector from the center to the mouse.
    *   let v1 = createVector(mouseX - 50, mouseY - 50);
    *
    *   // Circle's radius.
    *   let r = 25;
    *
    *   // Draw the red arrow.
    *   drawArrow(v0, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   drawArrow(v0, v1.limit(r), 'blue');
    *
    *   // Draw the circle.
    *   noFill();
    *   circle(50, 50, r * 2);
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    limit(max) {
      const mSq = this.magSq();
      if (mSq > max * max) this.div(Math.sqrt(mSq)).mult(max);
      return this;
    }
    /**
    * Sets a vector's magnitude to a given value.
    *
    * The static version of `setMag()`, as in `p5.Vector.setMag(v, 10)`, returns
    * a new <a href="#/p5.Vector">p5.Vector</a> object and doesn't change the
    * original.
    *
    * @param  {Number}    len new length for this vector.
    * @chainable
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(3, 4, 0);
    *
    *   // Prints "5" to the console.
    *   print(v.mag());
    *
    *   // Set its magnitude to 10.
    *   v.setMag(10);
    *
    *   // Prints "p5.Vector Object : [6, 8, 0]" to the console.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v0 = createVector(3, 4, 0);
    *
    *   // Create a copy with a magnitude of 10.
    *   let v1 = p5.Vector.setMag(v0, 10);
    *
    *   // Prints "5" to the console.
    *   print(v0.mag());
    *
    *   // Prints "p5.Vector Object : [6, 8, 0]" to the console.
    *   print(v1.toString());
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Two arrows extend from the top left corner of a square toward its center. The red arrow reaches the center and the blue arrow only extends part of the way.');
    * }
    *
    * function draw() {
    *   background(240);
    *
    *   let origin = createVector(0, 0);
    *   let v = createVector(50, 50);
    *
    *   // Draw the red arrow.
    *   drawArrow(origin, v, 'red');
    *
    *   // Set v's magnitude to 30.
    *   v.setMag(30);
    *
    *   // Draw the blue arrow.
    *   drawArrow(origin, v, 'blue');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    setMag(n) {
      return this.normalize().mult(n);
    }
    /**
    * Calculates the angle a 2D vector makes with the positive x-axis.
    *
    * By convention, the positive x-axis has an angle of 0. Angles increase in
    * the clockwise direction.
    *
    * If the vector was created with
    * <a href="#/p5/createVector">createVector()</a>, `heading()` returns angles
    * in the units of the current <a href="#/p5/angleMode">angleMode()</a>.
    *
    * The static version of `heading()`, as in `p5.Vector.heading(v)`, works the
    * same way.
    *
    * @return {Number} angle of rotation.
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(1, 1);
    *
    *   // Prints "0.785..." to the console.
    *   print(v.heading());
    *
    *   // Use degrees.
    *   angleMode(DEGREES);
    *
    *   // Prints "45" to the console.
    *   print(v.heading());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(1, 1);
    *
    *   // Prints "0.785..." to the console.
    *   print(p5.Vector.heading(v));
    *
    *   // Use degrees.
    *   angleMode(DEGREES);
    *
    *   // Prints "45" to the console.
    *   print(p5.Vector.heading(v));
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('A black arrow extends from the top left of a square to its center. The text "Radians: 0.79" and "Degrees: 45" is written near the tip of the arrow.');
    * }
    *
    * function draw() {
    *   background(200);
    *
    *   let origin = createVector(0, 0);
    *   let v = createVector(50, 50);
    *
    *   // Draw the black arrow.
    *   drawArrow(origin, v, 'black');
    *
    *   // Use radians.
    *   angleMode(RADIANS);
    *
    *   // Display the heading in radians.
    *   let h = round(v.heading(), 2);
    *   text(`Radians: ${h}`, 20, 70);
    *
    *   // Use degrees.
    *   angleMode(DEGREES);
    *
    *   // Display the heading in degrees.
    *   h = v.heading();
    *   text(`Degrees: ${h}`, 20, 85);
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    heading() {
      const h = Math.atan2(this.y, this.x);
      if (this.isPInst) return this._fromRadians(h);
      return h;
    }
    /**
    * Rotates a 2D vector to a specific angle without changing its magnitude.
    *
    * By convention, the positive x-axis has an angle of 0. Angles increase in
    * the clockwise direction.
    *
    * If the vector was created with
    * <a href="#/p5/createVector">createVector()</a>, `setHeading()` uses
    * the units of the current <a href="#/p5/angleMode">angleMode()</a>.
    *
    * @param  {Number}    angle angle of rotation.
    * @chainable
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(0, 1);
    *
    *   // Prints "1.570..." to the console.
    *   print(v.heading());
    *
    *   // Point to the left.
    *   v.setHeading(PI);
    *
    *   // Prints "3.141..." to the console.
    *   print(v.heading());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Use degrees.
    *   angleMode(DEGREES);
    *
    *   // Create a p5.Vector object.
    *   let v = createVector(0, 1);
    *
    *   // Prints "90" to the console.
    *   print(v.heading());
    *
    *   // Point to the left.
    *   v.setHeading(180);
    *
    *   // Prints "180" to the console.
    *   print(v.heading());
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Two arrows extend from the center of a gray square. The red arrow points to the right and the blue arrow points down.');
    * }
    *
    * function draw() {
    *   background(200);
    *
    *   // Create p5.Vector objects.
    *   let v0 = createVector(50, 50);
    *   let v1 = createVector(30, 0);
    *
    *   // Draw the red arrow.
    *   drawArrow(v0, v1, 'red');
    *
    *   // Point down.
    *   v1.setHeading(HALF_PI);
    *
    *   // Draw the blue arrow.
    *   drawArrow(v0, v1, 'blue');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    setHeading(a) {
      if (this.dimensions < 2 || this.values instanceof Array && this.values.slice(2).some((v) => v !== 0)) {
        this._friendlyError("p5.Vector.setHeading() only supports 2D vectors (z === 0). For 3D or higher-dimensional vectors, use rotate() or another appropriate method instead.", "p5.Vector.setHeading");
        return this;
      }
      const m = this.mag();
      this.x = m * Math.cos(a);
      this.y = m * Math.sin(a);
      return this;
    }
    /**
    * Rotates a 2D vector by an angle without changing its magnitude.
    *
    * By convention, the positive x-axis has an angle of 0. Angles increase in
    * the clockwise direction.
    *
    * If the vector was created with
    * <a href="#/p5/createVector">createVector()</a>, `rotate()` uses
    * the units of the current <a href="#/p5/angleMode">angleMode()</a>.
    *
    * The static version of `rotate()`, as in `p5.Vector.rotate(v, PI)`,
    * returns a new <a href="#/p5.Vector">p5.Vector</a> object and doesn't change
    * the original.
    *
    * @param  {Number}    angle angle of rotation.
    * @chainable
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(1, 0);
    *
    *   // Prints "p5.Vector Object : [1, 0, 0]" to the console.
    *   print(v.toString());
    *
    *   // Rotate a quarter turn.
    *   v.rotate(HALF_PI);
    *
    *   // Prints "p5.Vector Object : [0, 1, 0]" to the console.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Use degrees.
    *   angleMode(DEGREES);
    *
    *   // Create a p5.Vector object.
    *   let v = createVector(1, 0);
    *
    *   // Prints "p5.Vector Object : [1, 0, 0]" to the console.
    *   print(v.toString());
    *
    *   // Rotate a quarter turn.
    *   v.rotate(90);
    *
    *   // Prints "p5.Vector Object : [0, 1, 0]" to the console.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v0 = createVector(1, 0);
    *
    *   // Create a rotated copy.
    *   let v1 = p5.Vector.rotate(v0, HALF_PI);
    *
    *   // Prints "p5.Vector Object : [1, 0, 0]" to the console.
    *   print(v0.toString());
    *   // Prints "p5.Vector Object : [0, 1, 0]" to the console.
    *   print(v1.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Use degrees.
    *   angleMode(DEGREES);
    *
    *   // Create a p5.Vector object.
    *   let v0 = createVector(1, 0);
    *
    *   // Create a rotated copy.
    *   let v1 = p5.Vector.rotate(v0, 90);
    *
    *   // Prints "p5.Vector Object : [1, 0, 0]" to the console.
    *   print(v0.toString());
    *
    *   // Prints "p5.Vector Object : [0, 1, 0]" to the console.
    *   print(v1.toString());
    * }
    *
    * @example
    * let v0;
    * let v1;
    *
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   // Create p5.Vector objects.
    *   v0 = createVector(50, 50);
    *   v1 = createVector(30, 0);
    *
    *   describe('A black arrow extends from the center of a gray square. The arrow rotates clockwise.');
    * }
    *
    * function draw() {
    *   background(240);
    *
    *   // Rotate v1.
    *   v1.rotate(0.01);
    *
    *   // Draw the black arrow.
    *   drawArrow(v0, v1, 'black');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    rotate(a) {
      let newHeading = this.heading() + a;
      if (this.isPInst) newHeading = this._toRadians(newHeading);
      const mag = this.mag();
      this.x = Math.cos(newHeading) * mag;
      this.y = Math.sin(newHeading) * mag;
      return this;
    }
    /**
    * Calculates the angle between two vectors.
    *
    * The angles returned are signed, which means that
    * `v1.angleBetween(v2) === -v2.angleBetween(v1)`.
    *
    * If the vector was created with
    * <a href="#/p5/createVector">createVector()</a>, `angleBetween()` returns
    * angles in the units of the current
    * <a href="#/p5/angleMode">angleMode()</a>.
    *
    * @param  {p5.Vector}    value x, y, and z components of a <a href="#/p5.Vector">p5.Vector</a>.
    * @return {Number}       angle between the vectors.
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v0 = createVector(1, 0);
    *   let v1 = createVector(0, 1);
    *
    *   // Prints "1.570..." to the console.
    *   print(v0.angleBetween(v1));
    *
    *   // Prints "-1.570..." to the console.
    *   print(v1.angleBetween(v0));
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Use degrees.
    *   angleMode(DEGREES);
    *   // Create p5.Vector objects.
    *   let v0 = createVector(1, 0);
    *   let v1 = createVector(0, 1);
    *
    *   // Prints "90" to the console.
    *   print(v0.angleBetween(v1));
    *
    *   // Prints "-90" to the console.
    *   print(v1.angleBetween(v0));
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v0 = createVector(1, 0);
    *   let v1 = createVector(0, 1);
    *
    *   // Prints "1.570..." to the console.
    *   print(p5.Vector.angleBetween(v0, v1));
    *
    *   // Prints "-1.570..." to the console.
    *   print(p5.Vector.angleBetween(v1, v0));
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Use degrees.
    *   angleMode(DEGREES);
    *
    *   // Create p5.Vector objects.
    *   let v0 = createVector(1, 0);
    *   let v1 = createVector(0, 1);
    *
    *   // Prints "90" to the console.
    *   print(p5.Vector.angleBetween(v0, v1));
    *
    *   // Prints "-90" to the console.
    *   print(p5.Vector.angleBetween(v1, v0));
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Two arrows extend from the center of a gray square. A red arrow points to the right and a blue arrow points down. The text "Radians: 1.57" and "Degrees: 90" is written above the arrows.');
    * }
    * function draw() {
    *   background(200);
    *
    *   // Create p5.Vector objects.
    *   let v0 = createVector(50, 50);
    *   let v1 = createVector(30, 0);
    *   let v2 = createVector(0, 30);
    *
    *   // Draw the red arrow.
    *   drawArrow(v0, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   drawArrow(v0, v2, 'blue');
    *
    *   // Use radians.
    *   angleMode(RADIANS);
    *
    *   // Display the angle in radians.
    *   let angle = round(v1.angleBetween(v2), 2);
    *   text(`Radians: ${angle}`, 20, 20);
    *
    *   // Use degrees.
    *   angleMode(DEGREES);
    *
    *   // Display the angle in degrees.
    *   angle = round(v1.angleBetween(v2), 2);
    *   text(`Degrees: ${angle}`, 20, 35);
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    angleBetween(v) {
      if (this.magSq() * v.magSq() === 0) return NaN;
      const u = this.cross(v);
      let angle = Math.atan2(u.mag(), this.dot(v)) * Math.sign(u.z || 1);
      if (this.isPInst) angle = this._fromRadians(angle);
      return angle;
    }
    /**
    * Calculates new vector components that are proportionally the
    * same distance between two vectors.
    *
    * `lerp()` can use separate numbers, as in `v.lerp(3, 3, 0.5)`, another
    * <a href="#/p5.Vector">p5.Vector</a> object, as in `v.lerp(v2, 0.5)`, or an
    * array of numbers, as in `v.lerp([3, 3], 0.5)`. When using numbers, the last
    * argument is always the interpolation amount.
    *
    * The `amt` parameter is the amount to interpolate between the old vector and
    * the new vector. 0.0 keeps all components equal to the old vector's, 0.5 is
    * halfway between, and 1.0 sets all components equal to the new vector's.
    * Values of `amt` outside the range 0 to 1 are allowed and extrapolate beyond
    * the target.
    *
    * This method supports N-dimensional vectors. You should interpolate vectors
    * only when they are the same size. When two vectors of different sizes are
    * used, the smaller dimension will be used, and any additional values of the
    * longer vector will be ignored.
    *
    * The static version of `lerp()`, as in `p5.Vector.lerp(v0, v1, 0.5)`,
    * returns a new <a href="#/p5.Vector">p5.Vector</a> object and doesn't change
    * the originals.
    *
    * @param {...Number} args target vector components followed by the
    *                         interpolation amount. The last argument is always
    *                         `amt` (0.0 keeps the old vector, 1.0 the new
    *                         vector, 0.5 is halfway between).
    * @chainable
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create a p5.Vector object.
    *   let v0 = createVector(1, 1, 1);
    *   let v1 = createVector(3, 3, 3);
    *
    *   // Interpolate.
    *   v0.lerp(v1, 0.5);
    *
    *   // Display the result.
    *   textAlign(CENTER, CENTER);
    *   text(v0.toString(), 0, 0, width, height);
    *
    *   describe('The text "p5.Vector Object : [2, 2, 2]" written on a gray square.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create a p5.Vector object.
    *   let v = createVector(1, 1);
    *
    *   // Interpolate with numbers. The last argument is the amount.
    *   v.lerp(3, 3, 0.5);
    *
    *   // Display the result.
    *   textAlign(CENTER, CENTER);
    *   text(v.toString(), 0, 0, width, height);
    *
    *   describe('The text "p5.Vector Object : [2, 2]" written on a gray square.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create a p5.Vector object.
    *   let v = createVector(1, 1, 1);
    *
    *   // Interpolate with an array.
    *   v.lerp([3, 3, 3], 0.5);
    *
    *   // Display the result.
    *   textAlign(CENTER, CENTER);
    *   text(v.toString(), 0, 0, width, height);
    *
    *   describe('The text "p5.Vector Object : [2, 2, 2]" written on a gray square.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create a p5.Vector object.
    *   let v = createVector(1, 1, 1);
    *
    *   // Interpolate.
    *   v.lerp(3, 3, 3, 0.5);
    *
    *   // Display the result.
    *   textAlign(CENTER, CENTER);
    *   text(v.toString(), 0, 0, width, height);
    *
    *   describe('The text "p5.Vector Object : [2, 2, 2]" written on a gray square.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create p5.Vector objects.
    *   let v0 = createVector(1, 1, 1);
    *   let v1 = createVector(3, 3, 3);
    *
    *   // Interpolate.
    *   let v2 = p5.Vector.lerp(v0, v1, 0.5);
    *
    *   // Display the result.
    *   textAlign(CENTER, CENTER);
    *   text(v2.toString(), 0, 0, width, height);
    *
    *   describe('The text "p5.Vector Object : [2, 2, 2]" written on a gray square.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   background(200);
    *
    *   // Create p5.Vector objects.
    *   let v0 = createVector(0, 1, 0, 1);
    *   let v1 = createVector(1, 0, 1, 0);
    *
    *   // Interpolate.
    *   v0.lerp(v1, 0.5);
    *
    *   // Display the result.
    *   textAlign(CENTER, CENTER);
    *   text(v0.toString(), 0, 0, width, height);
    *
    *   describe('The text "p5.Vector Object : [0.5, 0.5, 0.5, 0.5]" written on a gray square.');
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Three arrows extend from the center of a gray square. A red arrow points to the right, a blue arrow points down, and a purple arrow points to the bottom right.');
    * }
    * function draw() {
    *   background(200);
    *
    *   // Create p5.Vector objects.
    *   let v0 = createVector(50, 50);
    *   let v1 = createVector(30, 0);
    *   let v2 = createVector(0, 30);
    *
    *   // Interpolate.
    *   let v3 = p5.Vector.lerp(v1, v2, 0.5);
    *
    *   // Draw the red arrow.
    *   drawArrow(v0, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   drawArrow(v0, v2, 'blue');
    *
    *   // Draw the purple arrow.
    *   drawArrow(v0, v3, 'purple');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    /**
    * @param  {Number[]} arr array to lerp towards.
    * @param  {Number}    amt
    * @chainable
    */
    /**
    * @param  {p5.Vector} v  <a href="#/p5.Vector">p5.Vector</a> to lerp toward.
    * @param  {Number}    amt
    * @chainable
    */
    lerp(values, amt) {
      const minDimension = prioritizeSmallerDimension(this.dimensions, values);
      shrinkToDimension(this.values, minDimension);
      for (let i = 0; i < this.values.length; i++) this.values[i] += (values[i] - this.values[i]) * amt;
      return this;
    }
    /**
    * Calculates a new heading and magnitude that are between two vectors.
    *
    * The `amt` parameter is the amount to interpolate between the old vector and
    * the new vector. 0.0 keeps the heading and magnitude equal to the old
    * vector's, 0.5 sets them halfway between, and 1.0 sets the heading and
    * magnitude equal to the new vector's.
    *
    * `slerp()` differs from <a href="#/p5.Vector/lerp">lerp()</a> because
    * it interpolates magnitude. Calling `v0.slerp(v1, 0.5)` sets `v0`'s
    * magnitude to a value halfway between its original magnitude and `v1`'s.
    * Calling `v0.lerp(v1, 0.5)` makes no such guarantee.
    *
    * The static version of `slerp()`, as in `p5.Vector.slerp(v0, v1, 0.5)`,
    * returns a new <a href="#/p5.Vector">p5.Vector</a> object and doesn't change
    * the original.
    *
    * @param {p5.Vector} v <a href="#/p5.Vector">p5.Vector</a> to slerp toward.
    * @param {Number} amt  amount of interpolation between 0.0 (old vector)
    *                      and 1.0 (new vector). 0.5 is halfway between.
    * @return {p5.Vector}
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v0 = createVector(3, 0);
    *
    *   // Prints "3" to the console.
    *   print(v0.mag());
    *
    *   // Prints "0" to the console.
    *   print(v0.heading());
    *
    *   // Create a p5.Vector object.
    *   let v1 = createVector(0, 1);
    *
    *   // Prints "1" to the console.
    *   print(v1.mag());
    *
    *   // Prints "1.570..." to the console.
    *   print(v1.heading());
    *
    *   // Interpolate halfway between v0 and v1.
    *   v0.slerp(v1, 0.5);
    *
    *   // Prints "2" to the console.
    *   print(v0.mag());
    *
    *   // Prints "0.785..." to the console.
    *   print(v0.heading());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v0 = createVector(3, 0);
    *
    *   // Prints "3" to the console.
    *   print(v0.mag());
    *
    *   // Prints "0" to the console.
    *   print(v0.heading());
    *
    *   // Create a p5.Vector object.
    *   let v1 = createVector(0, 1);
    *
    *   // Prints "1" to the console.
    *   print(v1.mag());
    *
    *   // Prints "1.570..." to the console.
    *   print(v1.heading());
    *
    *   // Create a p5.Vector that's halfway between v0 and v1.
    *   let v3 = p5.Vector.slerp(v0, v1, 0.5);
    *
    *   // Prints "2" to the console.
    *   print(v3.mag());
    *
    *   // Prints "0.785..." to the console.
    *   print(v3.heading());
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Three arrows extend from the center of a gray square. A red arrow points to the right, a blue arrow points to the left, and a purple arrow points down.');
    * }
    *
    * function draw() {
    *   background(200);
    *
    *   // Create p5.Vector objects.
    *   let v0 = createVector(50, 50);
    *   let v1 = createVector(20, 0);
    *   let v2 = createVector(-40, 0);
    *
    *   // Create a p5.Vector that's halfway between v1 and v2.
    *   let v3 = p5.Vector.slerp(v1, v2, 0.5);
    *
    *   // Draw the red arrow.
    *   drawArrow(v0, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   drawArrow(v0, v2, 'blue');
    *
    *   // Draw the purple arrow.
    *   drawArrow(v0, v3, 'purple');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    slerp(v, amt) {
      if (amt === 0) return this;
      if (amt === 1) return this.set(v);
      const selfMag = this.mag();
      const vMag = v.mag();
      if (selfMag * vMag === 0) {
        this.mult(1 - amt).add(v.x * amt, v.y * amt, v.z * amt);
        return this;
      }
      const axis = this.cross(v);
      const axisMag = axis.mag();
      const theta = Math.atan2(axisMag, this.dot(v));
      if (axisMag > 0) {
        axis.x /= axisMag;
        axis.y /= axisMag;
        axis.z /= axisMag;
      } else if (theta < Math.PI * 0.5) {
        this.mult(1 - amt).add(v.x * amt, v.y * amt, v.z * amt);
        return this;
      } else if (this.z === 0 && v.z === 0) axis.set(0, 0, 1);
      else if (this.x !== 0) axis.set(this.y, -this.x, 0).normalize();
      else axis.set(1, 0, 0);
      const ey = axis.cross(this);
      const lerpedMagFactor = 1 - amt + amt * vMag / selfMag;
      const cosMultiplier = lerpedMagFactor * Math.cos(amt * theta);
      const sinMultiplier = lerpedMagFactor * Math.sin(amt * theta);
      this.x = this.x * cosMultiplier + ey.x * sinMultiplier;
      this.y = this.y * cosMultiplier + ey.y * sinMultiplier;
      this.z = this.z * cosMultiplier + ey.z * sinMultiplier;
      return this;
    }
    /**
    * Reflects a vector about a line in 2D or a plane in 3D.
    *
    * The orientation of the line or plane is described by a normal vector that
    * points away from the shape.
    *
    * The static version of `reflect()`, as in `p5.Vector.reflect(v, n)`,
    * returns a new <a href="#/p5.Vector">p5.Vector</a> object and doesn't change
    * the original.
    *
    * @param  {p5.Vector} surfaceNormal  <a href="#/p5.Vector">p5.Vector</a>
    *                                    to reflect about.
    * @chainable
    * @example
    * // META:norender
    * function setup() {
    *   // Create a normal vector.
    *   let n = createVector(0, 1);
    *   // Create a vector to reflect.
    *   let v = createVector(4, 6);
    *
    *   // Reflect v about n.
    *   v.reflect(n);
    *
    *   // Prints "p5.Vector Object : [4, -6, 0]" to the console.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a normal vector.
    *   let n = createVector(0, 1);
    *
    *   // Create a vector to reflect.
    *   let v0 = createVector(4, 6);
    *
    *   // Create a reflected vector.
    *   let v1 = p5.Vector.reflect(v0, n);
    *
    *   // Prints "p5.Vector Object : [4, -6, 0]" to the console.
    *   print(v1.toString());
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('Three arrows extend from the center of a gray square with a vertical line down its middle. A black arrow points to the right, a blue arrow points to the bottom left, and a red arrow points to the bottom right.');
    * }
    * function draw() {
    *   background(200);
    *
    *   // Draw a vertical line.
    *   line(50, 0, 50, 100);
    *
    *   // Create a normal vector.
    *   let n = createVector(1, 0);
    *
    *   // Center.
    *   let v0 = createVector(50, 50);
    *
    *   // Create a vector to reflect.
    *   let v1 = createVector(30, 40);
    *
    *   // Create a reflected vector.
    *   let v2 = p5.Vector.reflect(v1, n);
    *
    *   // Scale the normal vector for drawing.
    *   n.setMag(30);
    *
    *   // Draw the black arrow.
    *   drawArrow(v0, n, 'black');
    *
    *   // Draw the red arrow.
    *   drawArrow(v0, v1, 'red');
    *
    *   // Draw the blue arrow.
    *   drawArrow(v0, v2, 'blue');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    reflect(surfaceNormal) {
      const surfaceNormalCopy = Vector2.normalize(surfaceNormal);
      return this.sub(surfaceNormalCopy.mult(2 * this.dot(surfaceNormalCopy)));
    }
    /**
    * Returns the vector's components as an array of numbers.
    *
    * @return {Number[]} array with the vector's components.
    * @deprecated To retrieve vector components, use `v.values`
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = createVector(20, 30);
    *
    *   // Prints "[20, 30, 0]" to the console.
    *   print(v.array());
    * }
    */
    array() {
      return [
        this.x || 0,
        this.y || 0,
        this.z || 0
      ];
    }
    /**
    * Checks whether all the vector's components are equal to another vector's.
    *
    * `equals()` returns `true` if the vector's components are all the same as another
    * vector's and `false` if not.
    *
    * The version of `equals()` with one parameter interprets it as another
    * <a href="#/p5.Vector">p5.Vector</a> object.
    *
    * The version of `equals()` with multiple parameters interprets them as the
    * components of another vector.
    *
    * If the two vectors have different lengths, a warning is logged and only
    * the components up to the shorter length are compared.
    *
    * The static version of `equals()`, as in `p5.Vector.equals(v0, v1)`,
    * interprets both parameters as <a href="#/p5.Vector">p5.Vector</a> objects.
    *
    * @param {Number} [x] x component of the vector.
    * @param {Number} [y] y component of the vector.
    * @param {Number} [z] z component of the vector.
    * @return {Boolean} whether the vectors are equal.
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v0 = createVector(10, 20, 30);
    *   let v1 = createVector(10, 20, 30);
    *   let v2 = createVector(0, 0, 0);
    *
    *   // Prints "true" to the console.
    *   print(v0.equals(v1));
    *
    *   // Prints "false" to the console.
    *   print(v0.equals(v2));
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v0 = createVector(5, 10, 20);
    *   let v1 = createVector(5, 10, 20);
    *   let v2 = createVector(13, 10, 19);
    *
    *   // Prints "true" to the console.
    *   print(v0.equals(v1.x, v1.y, v1.z));
    *
    *   // Prints "false" to the console.
    *   print(v0.equals(v2.x, v2.y, v2.z));
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create p5.Vector objects.
    *   let v0 = createVector(10, 20, 30);
    *   let v1 = createVector(10, 20, 30);
    *   let v2 = createVector(0, 0, 0);
    *
    *   // Prints "true" to the console.
    *   print(p5.Vector.equals(v0, v1));
    *
    *   // Prints "false" to the console.
    *   print(p5.Vector.equals(v0, v2));
    * }
    */
    /**
    * @param {p5.Vector|Array} value vector to compare.
    * @return {Boolean}
    */
    equals(...args) {
      let values;
      if (args[0] instanceof Vector2) values = args[0].values;
      else if (Array.isArray(args[0])) values = args[0];
      else values = args;
      const minDimension = prioritizeSmallerDimension(this.values.length, values);
      for (let i = 0; i < minDimension; i++) if (this.values[i] !== values[i]) return false;
      return true;
    }
    /**
    * Replaces the components of a <a href="#/p5.Vector">p5.Vector</a> that are very close to zero with zero.
    *
    * In computers, handling numbers with decimals can give slightly imprecise answers due to the way those numbers are represented.
    * This can make it hard to check if a number is zero, as it may be close but not exactly zero.
    * This method rounds very close numbers to zero to make those checks easier
    *
    * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON
    *
    * @return {p5.Vector} with components very close to zero replaced with zero.
    * @chainable
    */
    clampToZero() {
      for (let i = 0; i < this.values.length; i++) this.values[i] = this._clampToZero(this.values[i]);
      return this;
    }
    /**
    * Helper function for clampToZero
    * @private
    */
    _clampToZero(val) {
      return Math.abs((val || 0) - 0) <= Number.EPSILON ? 0 : val;
    }
    /**
    * Creates a new 2D vector from an angle.
    *
    * @static
    * @param {Number}     angle desired angle, in radians. Unaffected by <a href="#/p5/angleMode">angleMode()</a>.
    * @param {Number}     [length] length of the new vector (defaults to 1).
    * @return {p5.Vector}       new <a href="#/p5.Vector">p5.Vector</a> object.
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = p5.Vector.fromAngle(0);
    *
    *   // Prints "p5.Vector Object : [1, 0, 0]" to the console.
    *   print(v.toString());
    * }
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = p5.Vector.fromAngle(0, 30);
    *
    *   // Prints "p5.Vector Object : [30, 0, 0]" to the console.
    *   print(v.toString());
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   describe('A black arrow extends from the center of a gray square. It points to the right.');
    * }
    * function draw() {
    *   background(200);
    *
    *   // Create a p5.Vector to the center.
    *   let v0 = createVector(50, 50);
    *
    *   // Create a p5.Vector with an angle 0 and magnitude 30.
    *   let v1 = p5.Vector.fromAngle(0, 30);
    *
    *   // Draw the black arrow.
    *   drawArrow(v0, v1, 'black');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    static fromAngle(angle, length) {
      if (typeof length === "undefined") length = 1;
      return new Vector2(length * Math.cos(angle), length * Math.sin(angle));
    }
    /**
    * Creates a new 3D vector from a pair of ISO spherical angles.
    *
    * @static
    * @param {Number}     theta    polar angle in radians (zero is up).
    * @param {Number}     phi      azimuthal angle in radians
    *                               (zero is out of the screen).
    * @param {Number}     [length] length of the new vector (defaults to 1).
    * @return {p5.Vector}          new <a href="#/p5.Vector">p5.Vector</a> object.
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = p5.Vector.fromAngles(0, 0);
    *
    *   // Prints "p5.Vector Object : [0, -1, 0]" to the console.
    *   print(v.toString());
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100, WEBGL);
    *
    *   describe('A light shines on a pink sphere as it orbits.');
    * }
    *
    * function draw() {
    *   background(0);
    *
    *   // Calculate the ISO angles.
    *   let theta = frameCount *  0.05;
    *   let phi = 0;
    *
    *   // Create a p5.Vector object.
    *   let v = p5.Vector.fromAngles(theta, phi, 100);
    *
    *   // Create a point light using the p5.Vector.
    *   let c = color('deeppink');
    *   pointLight(c, v);
    *
    *   // Style the sphere.
    *   fill(255);
    *   noStroke();
    *
    *   // Draw the sphere.
    *   sphere(35);
    * }
    */
    static fromAngles(theta, phi, length) {
      if (typeof length === "undefined") length = 1;
      const cosPhi = Math.cos(phi);
      const sinPhi = Math.sin(phi);
      const cosTheta = Math.cos(theta);
      const sinTheta = Math.sin(theta);
      return new Vector2(length * sinTheta * sinPhi, -length * cosTheta, length * sinTheta * cosPhi);
    }
    /**
    * Creates a new 2D unit vector with a random heading.
    *
    * @static
    * @return {p5.Vector} new <a href="#/p5.Vector">p5.Vector</a> object.
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = p5.Vector.random2D();
    *
    *   // Prints "p5.Vector Object : [x, y]" to the console
    *   // where x and y are small random numbers.
    *   print(v.toString());
    * }
    *
    * @example
    * function setup() {
    *   createCanvas(100, 100);
    *
    *   // Slow the frame rate.
    *   frameRate(1);
    *
    *   describe('A black arrow in extends from the center of a gray square. It changes direction once per second.');
    * }
    *
    * function draw() {
    *   background(200);
    *
    *   // Create a p5.Vector to the center.
    *   let v0 = createVector(50, 50);
    *
    *   // Create a random p5.Vector.
    *   let v1 = p5.Vector.random2D();
    *
    *   // Scale v1 for drawing.
    *   v1.mult(30);
    *
    *   // Draw the black arrow.
    *   drawArrow(v0, v1, 'black');
    * }
    *
    * // Draws an arrow between two vectors.
    * function drawArrow(base, vec, myColor) {
    *   push();
    *   stroke(myColor);
    *   strokeWeight(3);
    *   fill(myColor);
    *   translate(base.x, base.y);
    *   line(0, 0, vec.x, vec.y);
    *   rotate(vec.heading());
    *   let arrowSize = 7;
    *   translate(vec.mag() - arrowSize, 0);
    *   triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    *   pop();
    * }
    */
    static random2D() {
      return this.fromAngle(Math.random() * TWO_PI);
    }
    /**
    * Creates a new 3D unit vector with a random heading.
    *
    * @static
    * @return {p5.Vector} new <a href="#/p5.Vector">p5.Vector</a> object.
    * @example
    * // META:norender
    * function setup() {
    *   // Create a p5.Vector object.
    *   let v = p5.Vector.random3D();
    *
    *   // Prints "p5.Vector Object : [x, y, z]" to the console
    *   // where x, y, and z are small random numbers.
    *   print(v.toString());
    * }
    */
    static random3D() {
      const angle = Math.random() * TWO_PI;
      const vz = Math.random() * 2 - 1;
      const vzBase = Math.sqrt(1 - vz * vz);
      const vx = vzBase * Math.cos(angle);
      const vy = vzBase * Math.sin(angle);
      return new Vector2(vx, vy, vz);
    }
    /**
    * @static
    * @param  {p5.Vector} v the <a href="#/p5.Vector">p5.Vector</a> to create a copy of
    * @return {p5.Vector} the copy of the <a href="#/p5.Vector">p5.Vector</a> object
    */
    static copy(v) {
      return v.copy(v);
    }
    /**
    * @static
    * @param  {p5.Vector} v1 A <a href="#/p5.Vector">p5.Vector</a> to add
    * @param  {p5.Vector} v2 A <a href="#/p5.Vector">p5.Vector</a> to add
    * @param  {p5.Vector} [target] vector to receive the result.
    * @return {p5.Vector} resulting <a href="#/p5.Vector">p5.Vector</a>.
    */
    static add(v1, v2, target) {
      if (!target) {
        target = v1.copy();
        if (arguments.length === 3) this._friendlyError("The target parameter is undefined, it should be of type p5.Vector", "p5.Vector.add");
      } else target.set(v1);
      target.add(v2);
      return target;
    }
    /**
    * @static
    * @param  {p5.Vector} v1 The dividend <a href="#/p5.Vector">p5.Vector</a>
    * @param  {p5.Vector} v2 The divisor <a href="#/p5.Vector">p5.Vector</a>
    */
    /**
    * @static
    * @param  {p5.Vector} v1
    * @param  {p5.Vector} v2
    * @return {p5.Vector} The resulting <a href="#/p5.Vector">p5.Vector</a>
    */
    static rem(v1, v2) {
      if (v1 instanceof Vector2 && v2 instanceof Vector2) {
        let target = v1.copy();
        target.rem(v2);
        return target;
      }
    }
    /**
    * @static
    * @param  {p5.Vector} v1 A <a href="#/p5.Vector">p5.Vector</a> to subtract from
    * @param  {p5.Vector} v2 A <a href="#/p5.Vector">p5.Vector</a> to subtract
    * @param  {p5.Vector} [target] vector to receive the result.
    * @return {p5.Vector} The resulting <a href="#/p5.Vector">p5.Vector</a>
    */
    static sub(v1, v2, target) {
      if (!target) {
        target = v1.copy();
        if (arguments.length === 3) this._friendlyError("The target parameter is undefined, it should be of type p5.Vector", "p5.Vector.sub");
      } else target.set(v1);
      target.sub(v2);
      return target;
    }
    /**
    * Multiplies a vector by a scalar and returns a new vector.
    */
    /**
    * @static
    * @param  {Number} x
    * @param  {Number} y
    * @param  {Number} [z]
    * @return {p5.Vector} resulting new <a href="#/p5.Vector">p5.Vector</a>.
    */
    /**
    * @static
    * @param  {p5.Vector} v
    * @param  {Number}  n
    * @param  {p5.Vector} [target] vector to receive the result.
    */
    /**
    * @static
    * @param  {p5.Vector} v0
    * @param  {p5.Vector} v1
    * @param  {p5.Vector} [target]
    */
    /**
    * @static
    * @param  {p5.Vector} v0
    * @param  {Number[]} arr
    * @param  {p5.Vector} [target]
    */
    static mult(v, n, target) {
      if (!target) {
        target = v.copy();
        if (arguments.length === 3) this._friendlyError("The target parameter is undefined, it should be of type p5.Vector", "p5.Vector.mult");
      } else target.set(v);
      target.mult(n);
      return target;
    }
    /**
    * Rotates the vector (only 2D vectors) by the given angle; magnitude remains the same. Returns a new vector.
    */
    /**
    * @static
    * @param  {p5.Vector} v
    * @param  {Number} angle
    * @param  {p5.Vector} [target] The vector to receive the result
    */
    static rotate(v, a, target) {
      if (arguments.length === 2) target = v.copy();
      else {
        if (!(target instanceof Vector2)) this._friendlyError("The target parameter should be of type p5.Vector", "p5.Vector.rotate");
        target.set(v);
      }
      target.rotate(a);
      return target;
    }
    /**
    * Divides a vector by a scalar and returns a new vector.
    */
    /**
    * @static
    * @param  {Number} x
    * @param  {Number} y
    * @param  {Number} [z]
    * @return {p5.Vector} The resulting new <a href="#/p5.Vector">p5.Vector</a>
    */
    /**
    * @static
    * @param  {p5.Vector} v
    * @param  {Number}  n
    * @param  {p5.Vector} [target] The vector to receive the result
    */
    /**
    * @static
    * @param  {p5.Vector} v0
    * @param  {p5.Vector} v1
    * @param  {p5.Vector} [target]
    */
    /**
    * @static
    * @param  {p5.Vector} v0
    * @param  {Number[]} arr
    * @param  {p5.Vector} [target]
    */
    static div(v, n, target) {
      if (!target) {
        target = v.copy();
        if (arguments.length === 3) this._friendlyError("The target parameter is undefined, it should be of type p5.Vector", "p5.Vector.div");
      } else target.set(v);
      target.div(n);
      return target;
    }
    /**
    * Calculates the dot product of two vectors.
    */
    /**
    * @static
    * @param  {p5.Vector} v1 first <a href="#/p5.Vector">p5.Vector</a>.
    * @param  {p5.Vector} v2 second <a href="#/p5.Vector">p5.Vector</a>.
    * @return {Number}     dot product.
    */
    static dot(v1, v2) {
      return v1.dot(v2);
    }
    /**
    * Calculates the cross product of two vectors.
    */
    /**
    * @static
    * @param  {p5.Vector} v1 first <a href="#/p5.Vector">p5.Vector</a>.
    * @param  {p5.Vector} v2 second <a href="#/p5.Vector">p5.Vector</a>.
    * @return {p5.Vector}     cross product.
    */
    static cross(v1, v2) {
      return v1.cross(v2);
    }
    /**
    * Calculates the Euclidean distance between two points (considering a
    * point as a vector object).
    */
    /**
    * @static
    * @param  {p5.Vector} v1 The first <a href="#/p5.Vector">p5.Vector</a>
    * @param  {p5.Vector} v2 The second <a href="#/p5.Vector">p5.Vector</a>
    * @return {Number}     The distance
    */
    static dist(v1, v2) {
      return v1.dist(v2);
    }
    /**
    * Linear interpolate a vector to another vector and return the result as a
    * new vector.
    */
    /**
    * @static
    * @param {p5.Vector} v1
    * @param {p5.Vector} v2
    * @param {Number} amt
    * @param {p5.Vector} [target] The vector to receive the result
    * @return {p5.Vector}      The lerped value
    */
    static lerp(v1, v2, amt, target) {
      if (!target) {
        target = v1.copy();
        if (arguments.length === 4) this._friendlyError("The target parameter is undefined, it should be of type p5.Vector", "p5.Vector.lerp");
      } else target.set(v1);
      target.lerp(v2, amt);
      return target;
    }
    /**
    * Performs spherical linear interpolation with the other vector
    * and returns the resulting vector.
    * This works in both 3D and 2D. As for 2D, the result of slerping
    * between 2D vectors is always a 2D vector.
    */
    /**
    * @static
    * @param {p5.Vector} v1 old vector.
    * @param {p5.Vector} v2 new vector.
    * @param {Number} amt
    * @param {p5.Vector} [target] vector to receive the result.
    * @return {p5.Vector} slerped vector between v1 and v2
    */
    static slerp(v1, v2, amt, target) {
      if (!target) {
        target = v1.copy();
        if (arguments.length === 4) this._friendlyError("The target parameter is undefined, it should be of type p5.Vector", "p5.Vector.slerp");
      } else target.set(v1);
      target.slerp(v2, amt);
      return target;
    }
    /**
    * Calculates the magnitude (length) of the vector and returns the result as
    * a float (this is simply the equation `sqrt(x*x + y*y + z*z)`.)
    */
    /**
    * @static
    * @param {p5.Vector} vecT The vector to return the magnitude of
    * @return {Number}        The magnitude of vecT
    */
    static mag(vecT) {
      return vecT.mag();
    }
    /**
    * Calculates the squared magnitude of the vector and returns the result
    * as a float (this is simply the equation <em>(x\*x + y\*y + z\*z)</em>.)
    * Faster if the real length is not required in the
    * case of comparing vectors, etc.
    */
    /**
    * @static
    * @param {p5.Vector} vecT the vector to return the squared magnitude of
    * @return {Number}        the squared magnitude of vecT
    */
    static magSq(vecT) {
      return vecT.magSq();
    }
    /**
    * Normalize the vector to length 1 (make it a unit vector).
    */
    /**
    * @static
    * @param {p5.Vector} v  The vector to normalize
    * @param {p5.Vector} [target] The vector to receive the result
    * @return {p5.Vector}   The vector v, normalized to a length of 1
    */
    static normalize(v, target) {
      if (arguments.length < 2) target = v.copy();
      else {
        if (!(target instanceof Vector2)) this._friendlyError("The target parameter should be of type p5.Vector", "p5.Vector.normalize");
        target.set(v);
      }
      return target.normalize();
    }
    /**
    * Limit the magnitude of the vector to the value used for the <b>max</b>
    * parameter.
    */
    /**
    * @static
    * @param {p5.Vector} v  the vector to limit
    * @param {Number}    max
    * @param {p5.Vector} [target] the vector to receive the result (Optional)
    * @return {p5.Vector} v with a magnitude limited to max
    */
    static limit(v, max, target) {
      if (arguments.length < 3) target = v.copy();
      else {
        if (!(target instanceof Vector2)) this._friendlyError("The target parameter should be of type p5.Vector", "p5.Vector.limit");
        target.set(v);
      }
      return target.limit(max);
    }
    /**
    * Set the magnitude of the vector to the value used for the <b>len</b>
    * parameter.
    */
    /**
    * @static
    * @param {p5.Vector} v  the vector to set the magnitude of
    * @param {Number}    len
    * @param {p5.Vector} [target] the vector to receive the result (Optional)
    * @return {p5.Vector} v with a magnitude set to len
    */
    static setMag(v, len, target) {
      if (arguments.length < 3) target = v.copy();
      else {
        if (!(target instanceof Vector2)) this._friendlyError("The target parameter should be of type p5.Vector", "p5.Vector.setMag");
        target.set(v);
      }
      return target.setMag(len);
    }
    /**
    * Calculate the angle of rotation for this vector (only 2D vectors).
    * p5.Vectors created using <a href="#/p5/createVector">createVector()</a>
    * will take the current <a href="#/p5/angleMode">angleMode</a> into
    * consideration, and give the angle in radians or degrees accordingly.
    */
    /**
    * @static
    * @param {p5.Vector} v the vector to find the angle of
    * @return {Number} the angle of rotation
    */
    static heading(v) {
      return v.heading();
    }
    /**
    * Calculates and returns the angle between two vectors. This function will take
    * the <a href="#/p5/angleMode">angleMode</a> on v1 into consideration, and
    * give the angle in radians or degrees accordingly.
    */
    /**
    * @static
    * @param  {p5.Vector}    v1 the first vector.
    * @param  {p5.Vector}    v2 the second vector.
    * @return {Number}       angle between the two vectors.
    */
    static angleBetween(v1, v2) {
      return v1.angleBetween(v2);
    }
    /**
    * Reflect a vector about a normal to a line in 2D, or about a normal to a
    * plane in 3D.
    */
    /**
    * @static
    * @param  {p5.Vector} incidentVector vector to be reflected.
    * @param  {p5.Vector} surfaceNormal
    * @param  {p5.Vector} [target] vector to receive the result.
    * @return {p5.Vector} the reflected vector
    */
    static reflect(incidentVector, surfaceNormal, target) {
      if (arguments.length < 3) target = incidentVector.copy();
      else {
        if (!(target instanceof Vector2)) this._friendlyError("The target parameter should be of type p5.Vector", "p5.Vector.reflect");
        target.set(incidentVector);
      }
      return target.reflect(surfaceNormal);
    }
    /**
    * Return a representation of this vector as a float array. This is only
    * for temporary use. If used in any other fashion, the contents should be
    * copied by using the <b>p5.Vector.<a href="#/p5.Vector/copy">copy()</a></b>
    * method to copy into your own vector.
    */
    /**
    * @static
    * @param  {p5.Vector} v the vector to convert to an array
    * @return {Number[]} an Array with the 3 values
    */
    static array(v) {
      return v.array();
    }
    /**
    * Equality check against a <a href="#/p5.Vector">p5.Vector</a>
    */
    /**
    * @static
    * @param {p5.Vector|Array} v1 the first vector to compare
    * @param {p5.Vector|Array} v2 the second vector to compare
    * @return {Boolean}
    */
    static equals(v1, v2) {
      let v;
      if (v1 instanceof Vector2) v = v1;
      else if (v1 instanceof Array) v = new Vector2().set(v1);
      else {
        this._friendlyError("The v1 parameter should be of type Array or p5.Vector", "p5.Vector.equals");
        return false;
      }
      return v.equals(v2);
    }
  };
  function vector(p52, fn) {
    p52.Vector = Vector;
    Vector.prototype._friendlyError = p52._friendlyError;
    Vector.prototype.friendlyErrorsDisabled = function() {
      return p52.disableFriendlyErrors;
    };
    Vector._friendlyError = p52._friendlyError;
    Vector.friendlyErrorsDisabled = function() {
      return p52.disableFriendlyErrors;
    };
  }
  if (typeof p5 !== "undefined") vector(p5, p5.prototype);

  // node_modules/p5/dist/math/trigonometry.js
  function trigonometry(p52, fn) {
    const DEGREES = fn.DEGREES = "degrees";
    const RADIANS = fn.RADIANS = "radians";
    fn._angleMode = RADIANS;
    fn.acos = function(ratio) {
      return this._fromRadians(Math.acos(ratio));
    };
    fn.asin = function(ratio) {
      return this._fromRadians(Math.asin(ratio));
    };
    fn.atan = function(ratio) {
      return this._fromRadians(Math.atan(ratio));
    };
    fn.atan2 = function(y, x) {
      return this._fromRadians(Math.atan2(y, x));
    };
    fn.cos = function(angle) {
      return Math.cos(this._toRadians(angle));
    };
    fn.sin = function(angle) {
      return Math.sin(this._toRadians(angle));
    };
    fn.tan = function(angle) {
      return Math.tan(this._toRadians(angle));
    };
    fn.degrees = (angle) => angle * RAD_TO_DEG;
    fn.radians = (angle) => angle * DEG_TO_RAD;
    fn.angleMode = function(mode) {
      if (typeof mode === "undefined") return this._angleMode;
      else if (mode === DEGREES || mode === RADIANS) {
        if (mode === this._angleMode) return;
        if (mode === RADIANS) {
          this.pRotationX = this.pRotationX * DEG_TO_RAD;
          this.pRotationY = this.pRotationY * DEG_TO_RAD;
          this.pRotationZ = this.pRotationZ * DEG_TO_RAD;
        } else {
          this.pRotationX = this.pRotationX * RAD_TO_DEG;
          this.pRotationY = this.pRotationY * RAD_TO_DEG;
          this.pRotationZ = this.pRotationZ * RAD_TO_DEG;
        }
        this._angleMode = mode;
      }
    };
    fn._toRadians = function(angle) {
      if (typeof angle !== "undefined" && this._angleMode === DEGREES) return angle * DEG_TO_RAD;
      return angle;
    };
    fn._toDegrees = function(angle) {
      if (this._angleMode === RADIANS) return angle * RAD_TO_DEG;
      return angle;
    };
    fn._fromRadians = function(angle) {
      if (this._angleMode === DEGREES) return angle * RAD_TO_DEG;
      return angle;
    };
    fn._fromDegrees = function(angle) {
      if (this._angleMode === RADIANS) return angle * DEG_TO_RAD;
      return angle;
    };
  }
  if (typeof p5 !== "undefined") trigonometry(p5, p5.prototype);

  // node_modules/p5/dist/math/calculation.js
  function calculation(p52, fn) {
    fn.abs = Math.abs;
    fn.ceil = Math.ceil;
    fn.constrain = function(n, low, high) {
      return Math.max(Math.min(n, high), low);
    };
    fn.dist = function(...args) {
      if (args.length === 4) return Math.hypot(args[2] - args[0], args[3] - args[1]);
      else if (args.length === 6) return Math.hypot(args[3] - args[0], args[4] - args[1], args[5] - args[2]);
    };
    fn.exp = Math.exp;
    fn.floor = Math.floor;
    fn.lerp = function(start, stop, amt) {
      return amt * (stop - start) + start;
    };
    fn.log = Math.log;
    fn.mag = function(x, y) {
      return Math.hypot(x, y);
    };
    fn.map = function(n, start1, stop1, start2, stop2, withinBounds) {
      const newval = (n - start1) / (stop1 - start1) * (stop2 - start2) + start2;
      if (!withinBounds) return newval;
      if (start2 < stop2) return this.constrain(newval, start2, stop2);
      else return this.constrain(newval, stop2, start2);
    };
    fn.max = function(...args) {
      const findMax = (arr) => {
        let max = -Infinity;
        for (let x of arr) max = Math.max(max, x);
        return max;
      };
      if (args[0] instanceof Array) return findMax(args[0]);
      else return findMax(args);
    };
    fn.min = function(...args) {
      const findMin = (arr) => {
        let min = Infinity;
        for (let x of arr) min = Math.min(min, x);
        return min;
      };
      if (args[0] instanceof Array) return findMin(args[0]);
      else return findMin(args);
    };
    fn.norm = function(n, start, stop) {
      return this.map(n, start, stop, 0, 1);
    };
    fn.pow = Math.pow;
    fn.round = function(n, decimals) {
      if (!decimals) return Math.round(n);
      const multiplier = Math.pow(10, decimals);
      return Math.round(n * multiplier) / multiplier;
    };
    fn.sq = (n) => n * n;
    fn.sqrt = Math.sqrt;
    fn.fract = function(toConvert) {
      let sign2 = 0;
      let num = Number(toConvert);
      if (isNaN(num) || Math.abs(num) === Infinity) return num;
      else if (num < 0) {
        num = -num;
        sign2 = 1;
      }
      if (String(num).includes(".") && !String(num).includes("e")) {
        let toFract = String(num);
        toFract = Number("0" + toFract.slice(toFract.indexOf(".")));
        return Math.abs(sign2 - toFract);
      } else if (num < 1) return Math.abs(sign2 - num);
      else return 0;
    };
  }
  if (typeof p5 !== "undefined") calculation(p5, p5.prototype);

  // node_modules/p5/dist/math/noise.js
  function noise(p52, fn) {
    const PERLIN_YWRAPB = 4;
    const PERLIN_YWRAP = 16;
    const PERLIN_ZWRAPB = 8;
    const PERLIN_ZWRAP = 256;
    const PERLIN_SIZE = 4095;
    let perlin_octaves = 4;
    let perlin_amp_falloff = 0.5;
    const scaled_cosine = (i) => 0.5 * (1 - Math.cos(i * Math.PI));
    let perlin;
    fn.noise = function(x, y = 0, z = 0) {
      if (perlin == null) {
        perlin = new Array(4096);
        for (let i = 0; i < 4096; i++) perlin[i] = Math.random();
      }
      if (x < 0) x = -x;
      if (y < 0) y = -y;
      if (z < 0) z = -z;
      let xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
      let xf = x - xi;
      let yf = y - yi;
      let zf = z - zi;
      let rxf, ryf;
      let r = 0;
      let ampl = 0.5;
      let n1, n2, n3;
      for (let o = 0; o < perlin_octaves; o++) {
        let of = xi + (yi << PERLIN_YWRAPB) + (zi << PERLIN_ZWRAPB);
        rxf = scaled_cosine(xf);
        ryf = scaled_cosine(yf);
        n1 = perlin[of & PERLIN_SIZE];
        n1 += rxf * (perlin[of + 1 & PERLIN_SIZE] - n1);
        n2 = perlin[of + PERLIN_YWRAP & PERLIN_SIZE];
        n2 += rxf * (perlin[of + PERLIN_YWRAP + 1 & PERLIN_SIZE] - n2);
        n1 += ryf * (n2 - n1);
        of += PERLIN_ZWRAP;
        n2 = perlin[of & PERLIN_SIZE];
        n2 += rxf * (perlin[of + 1 & PERLIN_SIZE] - n2);
        n3 = perlin[of + PERLIN_YWRAP & PERLIN_SIZE];
        n3 += rxf * (perlin[of + PERLIN_YWRAP + 1 & PERLIN_SIZE] - n3);
        n2 += ryf * (n3 - n2);
        n1 += scaled_cosine(zf) * (n2 - n1);
        r += n1 * ampl;
        ampl *= perlin_amp_falloff;
        xi <<= 1;
        xf *= 2;
        yi <<= 1;
        yf *= 2;
        zi <<= 1;
        zf *= 2;
        if (xf >= 1) {
          xi++;
          xf--;
        }
        if (yf >= 1) {
          yi++;
          yf--;
        }
        if (zf >= 1) {
          zi++;
          zf--;
        }
      }
      return r;
    };
    fn.noiseDetail = function(lod, falloff = 0.5) {
      if (lod > 0) perlin_octaves = lod;
      if (falloff > 0) perlin_amp_falloff = falloff;
    };
    fn._getNoiseOctaves = function() {
      return perlin_octaves;
    };
    fn._getNoiseAmpFalloff = function() {
      return perlin_amp_falloff;
    };
    fn.noiseSeed = function(seed) {
      const lcg = /* @__PURE__ */ (() => {
        const m = 4294967296;
        const a = 1664525;
        const c = 1013904223;
        let seed2, z;
        return {
          setSeed(val) {
            z = seed2 = (val == null ? Math.random() * m : val) >>> 0;
          },
          getSeed() {
            return seed2;
          },
          rand() {
            z = (a * z + c) % m;
            return z / m;
          }
        };
      })();
      lcg.setSeed(seed);
      perlin = new Array(4096);
      for (let i = 0; i < 4096; i++) perlin[i] = lcg.rand();
    };
  }
  if (typeof p5 !== "undefined") noise(p5, p5.prototype);

  // node_modules/p5/dist/math/random.js
  function random(p52, fn) {
    const randomStateProp = "_lcg_random_state";
    const m = 4294967296;
    const a = 1664525;
    const c = 1013904223;
    let y2 = 0;
    fn._lcg = function(stateProperty) {
      this[stateProperty] = (a * this[stateProperty] + c) % m;
      return this[stateProperty] / m;
    };
    fn._lcgSetSeed = function(stateProperty, val) {
      this[stateProperty] = (val == null ? Math.random() * m : val) >>> 0;
    };
    fn.randomSeed = function(seed) {
      this._lcgSetSeed(randomStateProp, seed);
      this._gaussian_previous = false;
    };
    fn.random = function(min, max) {
      let rand;
      if (this[randomStateProp] != null) rand = this._lcg(randomStateProp);
      else rand = Math.random();
      if (typeof min === "undefined") return rand;
      else if (typeof max === "undefined") {
        if (min instanceof Array) return min[Math.floor(rand * min.length)];
        else return rand * min;
      } else {
        if (min > max) {
          const tmp = min;
          min = max;
          max = tmp;
        }
        return rand * (max - min) + min;
      }
    };
    fn.randomGaussian = function(mean, sd = 1) {
      let y1, x1, x2, w;
      if (this._gaussian_previous) {
        y1 = y2;
        this._gaussian_previous = false;
      } else {
        do {
          x1 = this.random(2) - 1;
          x2 = this.random(2) - 1;
          w = x1 * x1 + x2 * x2;
        } while (w >= 1);
        w = Math.sqrt(-2 * Math.log(w) / w);
        y1 = x1 * w;
        y2 = x2 * w;
        this._gaussian_previous = true;
      }
      const m2 = mean || 0;
      return y1 * sd + m2;
    };
  }
  if (typeof p5 !== "undefined") random(p5, p5.prototype);

  // node_modules/p5/dist/math/math.js
  function math(p52, fn) {
    fn.createVector = function(...args) {
      if (this instanceof p52) {
        if (!this._boundFromRadians) {
          this._boundFromRadians = this._fromRadians.bind(this);
          this._boundToRadians = this._toRadians.bind(this);
        }
        return new p52.Vector(this._boundFromRadians, this._boundToRadians, ...args);
      } else return new p52.Vector(...args);
    };
    fn.createMatrix = function(...args) {
      return new p52.Matrix(...args);
    };
  }
  if (typeof p5 !== "undefined") math(p5, p5.prototype);

  // node_modules/p5/dist/math/patch-vector.js
  function _vectorError(instance, message2 = "Requires valid arguments") {
    if (!instance.friendlyErrorsDisabled()) instance._friendlyError(message2, "p5.Vector");
    return instance;
  }
  function _defaultEmptyVector(target) {
    return function(...args) {
      if (args.length === 0) {
        this.constructor._friendlyError("In 1.x, createVector() was a shortcut for createVector(0, 0, 0). In 2.x, p5.js has vectors of any dimension, so you must provide your desired number of zeros. Use createVector(0, 0) for a 2D vector and createVector(0, 0, 0) for a 3D vector.", "p5.createVector");
        return target.call(this, 0, 0, 0);
      } else {
        if (Array.isArray(args[0])) args = args[0];
        return target.call(this, ...args);
      }
    };
  }
  function _validatedVectorOperation(expectsSoloNumberArgument, trailingArgCount = 0, trailingDefaults) {
    return function(target) {
      return function(...args) {
        const trailing = [];
        if (trailingArgCount > 0) {
          if (args.length === 1 && (args[0] instanceof Vector || Array.isArray(args[0])) && trailingDefaults) for (let i = 0; i < trailingDefaults.length; i++) trailing.push(trailingDefaults[i]);
          else if (args.length < trailingArgCount) {
            if (trailingDefaults && args.length === 0) return this;
            return _vectorError(this);
          } else {
            for (let i = 0; i < trailingArgCount; i++) trailing.unshift(args.pop());
            for (let i = 0; i < trailing.length; i++) {
              const t = trailing[i];
              if (typeof t !== "number" || !Number.isFinite(t)) return _vectorError(this, "Arguments contain non-finite numbers");
            }
            if (args.length === 0) return _vectorError(this);
          }
        } else if (args.length === 0) return this;
        if (args[0] instanceof Vector) {
          if (trailingArgCount > 0 && args.length > 1) return _vectorError(this);
          args = args[0].values;
        } else if (Array.isArray(args[0])) {
          if (trailingArgCount > 0 && args.length > 1) return _vectorError(this);
          args = args[0];
        } else if (args.length === 1) {
          if (expectsSoloNumberArgument) args = args[0];
        }
        if (Array.isArray(args)) for (let i = 0; i < args.length; i++) {
          const v = args[i];
          if (typeof v !== "number" || !Number.isFinite(v)) return _vectorError(this, "Arguments contain non-finite numbers");
        }
        else if (typeof args !== "number" || !Number.isFinite(args)) return _vectorError(this, "Arguments contain non-finite numbers");
        return target.call(this, args, ...trailing);
      };
    };
  }
  function vectorValidation(p52, fn, lifecycles) {
    p52.registerDecorator("p5.prototype.createVector", _defaultEmptyVector);
    p52.registerDecorator("p5.Vector.prototype.mult", _validatedVectorOperation(true));
    p52.registerDecorator("p5.Vector.prototype.rem", _validatedVectorOperation(true));
    p52.registerDecorator("p5.Vector.prototype.div", _validatedVectorOperation(true));
    p52.registerDecorator("p5.Vector.prototype.add", _validatedVectorOperation(false));
    p52.registerDecorator("p5.Vector.prototype.sub", _validatedVectorOperation(false));
    p52.registerDecorator("p5.Vector.prototype.lerp", _validatedVectorOperation(false, 1, [0]));
  }

  // node_modules/p5/dist/math/index.js
  function math_default(p52) {
    p52.registerAddon(calculation);
    p52.registerAddon(noise);
    p52.registerAddon(random);
    p52.registerAddon(trigonometry);
    p52.registerAddon(math);
    p52.registerAddon(vector);
    p52.registerAddon(vectorValidation);
  }

  // node_modules/p5/dist/utilities/conversion.js
  function conversion(p52, fn) {
    fn.float = function(str) {
      if (str instanceof Array) return str.map(parseFloat);
      return parseFloat(str);
    };
    fn.int = function(n, radix = 10) {
      if (n === Infinity || n === "Infinity") return Infinity;
      else if (n === -Infinity || n === "-Infinity") return -Infinity;
      else if (typeof n === "string") return parseInt(n, radix);
      else if (typeof n === "number") return n | 0;
      else if (typeof n === "boolean") return n ? 1 : 0;
      else if (n instanceof Array) return n.map((n2) => fn.int(n2, radix));
    };
    fn.str = function(n) {
      if (n instanceof Array) return n.map(fn.str, this);
      else return String(n);
    };
    fn.boolean = function(n) {
      if (typeof n === "number") return n !== 0;
      else if (typeof n === "string") return n.toLowerCase() === "true";
      else if (typeof n === "boolean") return n;
      else if (n instanceof Array) return n.map(fn.boolean, this);
    };
    fn.byte = function(n) {
      const nn = fn.int(n, 10);
      if (typeof nn === "number") return (nn + 128) % 256 - 128;
      else if (nn instanceof Array) return nn.map(fn.byte, this);
    };
    fn.char = function(n) {
      if (typeof n === "number" && !isNaN(n)) return String.fromCharCode(n);
      else if (n instanceof Array) return n.map(fn.char, this);
      else if (typeof n === "string") return fn.char(parseInt(n, 10));
    };
    fn.unchar = function(n) {
      if (typeof n === "string" && n.length === 1) return n.charCodeAt(0);
      else if (n instanceof Array) return n.map(fn.unchar, this);
    };
    fn.hex = function(n, digits) {
      digits = digits === void 0 || digits === null ? digits = 8 : digits;
      if (n instanceof Array) return n.map((n2) => fn.hex(n2, digits));
      else if (n === Infinity || n === -Infinity) return (n === Infinity ? "F" : "0").repeat(digits);
      else if (typeof n === "number") {
        if (n < 0) n = 4294967295 + n + 1;
        let hex = Number(n).toString(16).toUpperCase();
        while (hex.length < digits) hex = `0${hex}`;
        if (hex.length >= digits) hex = hex.substring(hex.length - digits, hex.length);
        return hex;
      }
    };
    fn.unhex = function(n) {
      if (n instanceof Array) return n.map(fn.unhex, this);
      else return parseInt(`0x${n}`, 16);
    };
  }
  if (typeof p5 !== "undefined") conversion(p5, p5.prototype);

  // node_modules/p5/dist/utilities/utility_functions.js
  function utilityFunctions(p52, fn) {
    fn.nf = function(nums, left, right) {
      if (nums instanceof Array) return nums.map((x) => doNf(x, left, right));
      else if (Object.prototype.toString.call(nums) === "[object Arguments]") {
        if (nums.length === 3) return this.nf(nums[0], nums[1], nums[2]);
        else if (nums.length === 2) return this.nf(nums[0], nums[1]);
        else return this.nf(nums[0]);
      } else return doNf(nums, left, right);
    };
    function doNf(num, left, right) {
      let isNegative = num < 0;
      num = Math.abs(num);
      let [leftPart, rightPart] = num.toString().split(".");
      if (typeof right === "undefined") {
        leftPart = leftPart.padStart(left, "0");
        let result = rightPart ? leftPart + "." + rightPart : leftPart;
        return isNegative ? "-" + result : result;
      } else {
        let roundedOff = num.toFixed(right);
        [leftPart, rightPart] = roundedOff.toString().split(".");
        leftPart = leftPart.padStart(left, "0");
        let result = typeof rightPart === "undefined" ? leftPart : leftPart + "." + rightPart;
        return isNegative ? "-" + result : result;
      }
    }
    fn.nfc = function(num, right) {
      if (num instanceof Array) return num.map((x) => doNfc(x, right));
      else return doNfc(num, right);
    };
    function doNfc(num, right) {
      num = num.toString();
      const dec = num.indexOf(".");
      let rem = dec !== -1 ? num.substring(dec) : "";
      let n = dec !== -1 ? num.substring(0, dec) : num;
      n = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      if (right === 0) rem = "";
      else if (typeof right !== "undefined") {
        if (right > rem.length) {
          rem += dec === -1 ? "." : "";
          const len = right - rem.length + 1;
          for (let i = 0; i < len; i++) rem += "0";
        } else rem = rem.substring(0, right + 1);
      }
      return n + rem;
    }
    fn.nfp = function(...args) {
      const nfRes = fn.nf.apply(this, args);
      if (nfRes instanceof Array) return nfRes.map(addNfp);
      else return addNfp(nfRes);
    };
    function addNfp(num) {
      return parseFloat(num) > 0 ? `+${num.toString()}` : num.toString();
    }
    fn.nfs = function(...args) {
      const nfRes = fn.nf.apply(this, args);
      if (nfRes instanceof Array) return nfRes.map(addNfs);
      else return addNfs(nfRes);
    };
    function addNfs(num) {
      return parseFloat(num) >= 0 ? ` ${num.toString()}` : num.toString();
    }
    fn.splitTokens = function(value, delims) {
      let d;
      if (typeof delims !== "undefined") {
        let str = delims;
        const sqc = /\]/g.exec(str);
        let sqo = /\[/g.exec(str);
        if (sqo && sqc) {
          str = str.slice(0, sqc.index) + str.slice(sqc.index + 1);
          sqo = /\[/g.exec(str);
          str = str.slice(0, sqo.index) + str.slice(sqo.index + 1);
          d = new RegExp(`[\\[${str}\\]]`, "g");
        } else if (sqc) {
          str = str.slice(0, sqc.index) + str.slice(sqc.index + 1);
          d = new RegExp(`[${str}\\]]`, "g");
        } else if (sqo) {
          str = str.slice(0, sqo.index) + str.slice(sqo.index + 1);
          d = new RegExp(`[${str}\\[]`, "g");
        } else d = new RegExp(`[${str}]`, "g");
      } else d = /\s/g;
      return value.split(d).filter((n) => n);
    };
    fn.shuffle = function(arr, modify) {
      arr = modify ? arr : arr.slice();
      let rnd, tmp, idx = arr.length;
      while (idx > 1) {
        rnd = this.random(0, 1) * idx | 0;
        tmp = arr[--idx];
        arr[idx] = arr[rnd];
        arr[rnd] = tmp;
      }
      return arr;
    };
  }
  if (typeof p5 !== "undefined") utilityFunctions(p5, p5.prototype);

  // node_modules/p5/dist/utilities/time_date.js
  function timeDate(p52, fn) {
    fn.day = function() {
      return (/* @__PURE__ */ new Date()).getDate();
    };
    fn.hour = function() {
      return (/* @__PURE__ */ new Date()).getHours();
    };
    fn.minute = function() {
      return (/* @__PURE__ */ new Date()).getMinutes();
    };
    fn.millis = function() {
      if (this._millisStart === -1) return 0;
      else return window.performance.now() - this._millisStart;
    };
    fn.month = function() {
      return (/* @__PURE__ */ new Date()).getMonth() + 1;
    };
    fn.second = function() {
      return (/* @__PURE__ */ new Date()).getSeconds();
    };
    fn.year = function() {
      return (/* @__PURE__ */ new Date()).getFullYear();
    };
  }
  if (typeof p5 !== "undefined") timeDate(p5, p5.prototype);

  // node_modules/p5/dist/utilities/index.js
  function utilities_default(p52) {
    p52.registerAddon(conversion);
    p52.registerAddon(utilityFunctions);
    p52.registerAddon(timeDate);
  }

  // node_modules/p5/dist/math/Matrices/MatrixInterface.js
  var GLMAT_ARRAY_TYPE = Array;
  var isMatrixArray = (x) => Array.isArray(x);
  if (typeof Float32Array !== "undefined") {
    GLMAT_ARRAY_TYPE = Float32Array;
    isMatrixArray = (x) => Array.isArray(x) || x instanceof Float32Array;
  }
  var MatrixInterface = class MatrixInterface2 {
    #matrix = null;
    constructor(...args) {
      if (this.constructor === MatrixInterface2) throw new Error("Class is of abstract type and can't be instantiated");
    }
  };

  // node_modules/p5/dist/math/Matrices/Matrix.js
  var isPerfectSquare = (arr) => {
    if (Math.sqrt(arr.length) % 1 !== 0) throw new Error("Array length must be a perfect square.");
    return true;
  };
  var GLMAT_ARRAY_TYPE2 = Array;
  var isMatrixArray2 = (x) => Array.isArray(x);
  if (typeof Float32Array !== "undefined") {
    GLMAT_ARRAY_TYPE2 = Float32Array;
    isMatrixArray2 = (x) => Array.isArray(x) || x instanceof Float32Array;
  }
  var Matrix = class Matrix2 extends MatrixInterface {
    matrix;
    #sqDimention;
    isMatrix = true;
    constructor(...args) {
      super(...args);
      if (isMatrixArray2(args[0]) && isPerfectSquare(args[0])) {
        const sqDimention = Math.sqrt(args[0].length);
        this.#sqDimention = sqDimention;
        this.matrix = GLMAT_ARRAY_TYPE2.from(args[0]);
      } else if (typeof args[0] === "number") {
        this.#sqDimention = Number(args[0]);
        this.matrix = this.#createIdentityMatrix(args[0]);
      }
      return this;
    }
    /**
    * Returns the 3x3 matrix if the dimensions are 3x3, otherwise returns `undefined`.
    *
    * This method returns the matrix if its dimensions are 3x3.
    * If the matrix is not 3x3, it returns `undefined`.
    *
    * @returns {Array|undefined} The 3x3 matrix or `undefined` if the matrix is not 3x3.
    */
    get mat3() {
      if (this.#sqDimention === 3) return this.matrix;
      else return;
    }
    /**
    * Returns the 4x4 matrix if the dimensions are 4x4, otherwise returns `undefined`.
    *
    * This method returns the matrix if its dimensions are 4x4.
    * If the matrix is not 4x4, it returns `undefined`.
    *
    * @returns {Array|undefined} The 4x4 matrix or `undefined` if the matrix is not 4x4.
    */
    get mat4() {
      if (this.#sqDimention === 4) return this.matrix;
      else return;
    }
    /**
    * Adds the corresponding elements of the given matrix to this matrix, if the dimentions are the same.
    *
    * @param {Matrix} matrix - The matrix to add to this matrix. It must have the same dimensions as this matrix.
    * @returns {Matrix} The resulting matrix after addition.
    * @throws {Error} If the matrices do not have the same dimensions.
    *
    * @example
    * // META:norender
    * const matrix1 = new p5.Matrix([1, 2, 3]);
    * const matrix2 = new p5.Matrix([4, 5, 6]);
    * matrix1.add(matrix2); // matrix1 is now [5, 7, 9]
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix1 = new p5.Matrix([1, 2, 3, 4]);
    *   const matrix2 = new p5.Matrix([5, 6, 7, 8]);
    *   matrix1.add(matrix2);
    *   console.log(matrix1.matrix); // Output: [6, 8, 10, 12]
    * }
    */
    add(matrix2) {
      if (this.matrix.length !== matrix2.matrix.length) throw new Error("Matrices must be of the same dimension to add.");
      for (let i = 0; i < this.matrix.length; i++) this.matrix[i] += matrix2.matrix[i];
      return this;
    }
    /**
    * Sets the value of a specific element in the matrix in column-major order.
    *
    * A matrix is stored in column-major order, meaning elements are arranged column by column.
    * This function allows you to update or change the value of a specific element
    * in the matrix by specifying its index in the column-major order and the new value.
    *
    * Parameters:
    * - `index` (number): The position in the matrix where the value should be set.
    *   Indices start from 0 and follow column-major order.
    * - `value` (any): The new value you want to assign to the specified element.
    *
    * Example:
    * If you have the following 3x3 matrix stored in column-major order:
    * ```
    * [
    *   1, 4, 7,  // Column 1
    *   2, 5, 8,  // Column 2
    *   3, 6, 9   // Column 3
    * ]
    * ```
    * Calling `setElement(4, 10)` will update the element at index 4
    * (which corresponds to row 2, column 2 in row-major order) to `10`.
    * The updated matrix will look like this:
    * ```
    * [
    *   1, 4, 7,
    *   2, 10, 8,
    *   3, 6, 9
    * ]
    * ```
    *
    * This function is useful for modifying specific parts of the matrix without
    * having to recreate the entire structure.
    *
    * @param {Number} index - The position in the matrix where the value should be set.
    *                         Must be a non-negative integer less than the length of the matrix.
    * @param {Number} value - The new value to be assigned to the specified position in the matrix.
    * @returns {Matrix} The current instance of the Matrix, allowing for method chaining.
    *
    * @example
    * // META:norender
    * // Assuming matrix is an instance of Matrix with initial values [1, 2, 3, 4] matrix.setElement(2, 99);
    * // Now the matrix values are [1, 2, 99, 4]
    * function setup() {
    *   const matrix = new p5.Matrix([1, 2, 3, 4]);
    *   matrix.setElement(2, 99);
    *   console.log(matrix.matrix); // Output: [1, 2, 99, 4]
    * }
    */
    setElement(index, value) {
      if (index >= 0 && index < this.matrix.length) this.matrix[index] = value;
      return this;
    }
    /**
    * Resets the current matrix to an identity matrix.
    *
    * This method replaces the current matrix with an identity matrix of the same dimensions.
    * An identity matrix is a square matrix with ones on the main diagonal and zeros elsewhere.
    * This is useful for resetting transformations or starting fresh with a clean matrix.
    *
    * @returns {Matrix} The current instance of the Matrix class, allowing for method chaining.
    *
    * @example
    * // META:norender
    * // Resetting a 4x4 matrix to an identity matrix
    * const matrix = new p5.Matrix(4);
    * matrix.scale(2, 2, 2); // Apply some transformations
    * console.log(matrix.matrix); // Output: Transformed matrix
    * matrix.reset(); // Reset to identity matrix
    * console.log(matrix.matrix); // Output: Identity matrix
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4);
    *   matrix.scale(2, 2, 2); // Apply scaling transformation
    *   console.log("Before reset:", matrix.matrix);
    *   matrix.reset(); // Reset to identity matrix
    *   console.log("After reset:", matrix.matrix);
    * }
    */
    reset() {
      this.matrix = this.#createIdentityMatrix(this.#sqDimention);
      return this;
    }
    /**
    * Replace the entire contents of a NxN matrix.
    *
    * This method allows you to replace the values of the current matrix with
    * those from another matrix, an array, or individual arguments. The input
    * can be a `Matrix` instance, an array of numbers, or individual numbers
    * that match the dimensions of the current matrix. The values are copied
    * without referencing the source object, ensuring that the original input
    * remains unchanged.
    *
    * If the input dimensions do not match the current matrix, an error will
    * be thrown to ensure consistency.
    *
    * @param {Matrix|Float32Array|Number[]} [inMatrix] - The input matrix, array,
    * or individual numbers to replace the current matrix values.
    * @returns {Matrix} The current instance of the Matrix class, allowing for
    * method chaining.
    *
    * @example
    * // META:norender
    * // Replacing the contents of a matrix with another matrix
    * const matrix1 = new p5.Matrix([1, 2, 3, 4]);
    * const matrix2 = new p5.Matrix([5, 6, 7, 8]);
    * matrix1.set(matrix2);
    * console.log(matrix1.matrix); // Output: [5, 6, 7, 8]
    *
    * // Replacing the contents of a matrix with an array
    * const matrix = new p5.Matrix([1, 2, 3, 4]);
    * matrix.set([9, 10, 11, 12]);
    * console.log(matrix.matrix); // Output: [9, 10, 11, 12]
    *
    * // Replacing the contents of a matrix with individual numbers
    * const matrix = new p5.Matrix(4); // Creates a 4x4 identity matrix
    * matrix.set(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16);
    * console.log(matrix.matrix); // Output: [1, 2, 3, ..., 16]
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix([1, 2, 3, 4]);
    *   console.log("Before set:", matrix.matrix);
    *   matrix.set([5, 6, 7, 8]);
    *   console.log("After set:", matrix.matrix); // Output: [5, 6, 7, 8]
    * }
    */
    set(inMatrix) {
      let refArray = GLMAT_ARRAY_TYPE2.from([...arguments]);
      if (inMatrix instanceof Matrix2) refArray = GLMAT_ARRAY_TYPE2.from(inMatrix.matrix);
      else if (isMatrixArray2(inMatrix)) refArray = GLMAT_ARRAY_TYPE2.from(inMatrix);
      if (refArray.length !== this.matrix.length) {
        this._friendlyError(`Expected same dimensions values but received different ${refArray.length}.`, "p5.Matrix.set");
        return this;
      }
      this.matrix = refArray;
      return this;
    }
    /**
    * Gets a copy of the matrix, returns a p5.Matrix object.
    *
    * This method creates a new instance of the `Matrix` class and copies the
    * current matrix values into it. The returned matrix is independent of the
    * original, meaning changes to the copy will not affect the original matrix.
    *
    * This is useful when you need to preserve the current state of a matrix
    * while performing operations on a duplicate.
    *
    * @return {p5.Matrix} A new instance of the `Matrix` class containing the
    *                     same values as the original matrix.
    *
    * @example
    * // META:norender
    * function setup() {
    *   const originalMatrix = new p5.Matrix([1, 2, 3, 4]);
    *   const copiedMatrix = originalMatrix.get();
    *   console.log("Original Matrix:", originalMatrix.matrix); // Output: [1, 2, 3, 4]
    *   console.log("Copied Matrix:", copiedMatrix.matrix); // Output: [1, 2, 3, 4]
    *
    *   // Modify the copied matrix
    *   copiedMatrix.setElement(2, 99);
    *   console.log("Modified Copied Matrix:", copiedMatrix.matrix); // Output: [1, 2, 99, 4]
    *   console.log("Original Matrix remains unchanged:", originalMatrix.matrix); // Output: [1, 2, 3, 4]
    * }
    */
    get() {
      return new Matrix2(this.matrix);
    }
    /**
    * Return a copy of this matrix.
    * If this matrix is 4x4, a 4x4 matrix with exactly the same entries will be
    * generated. The same is true if this matrix is 3x3 or any NxN matrix.
    *
    * This method is useful when you need to preserve the current state of a matrix
    * while performing operations on a duplicate. The returned matrix is independent
    * of the original, meaning changes to the copy will not affect the original matrix.
    *
    * @return {p5.Matrix}   The result matrix.
    *
    * @example
    * // META:norender
    * function setup() {
    *   const originalMatrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    *   const copiedMatrix = originalMatrix.copy();
    *   console.log("Original Matrix:", originalMatrix.matrix);
    *   console.log("Copied Matrix:", copiedMatrix.matrix);
    *
    *   // Modify the copied matrix
    *   copiedMatrix.setElement(4, 99);
    *   console.log("Modified Copied Matrix:", copiedMatrix.matrix);
    *   console.log("Original Matrix remains unchanged:", originalMatrix.matrix);
    * }
    */
    copy() {
      return new Matrix2(this.matrix);
    }
    /**
    * Creates a copy of the current matrix instance.
    * This method is useful when you need a duplicate of the matrix
    * without modifying the original one.
    *
    * @returns {Matrix} A new matrix instance that is a copy of the current matrix.
    *
    * @example
    * // META:norender
    * function setup() {
    *   const originalMatrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    *   const clonedMatrix = originalMatrix.clone();
    *   console.log("Original Matrix:", originalMatrix.matrix);
    *   console.log("Cloned Matrix:", clonedMatrix.matrix);
    *
    *   // Modify the cloned matrix
    *   clonedMatrix.setElement(4, 99);
    *   console.log("Modified Cloned Matrix:", clonedMatrix.matrix);
    *   console.log("Original Matrix remains unchanged:", originalMatrix.matrix);
    * }
    */
    clone() {
      return this.copy();
    }
    /**
    * Returns the diagonal elements of the matrix in the form of an array.
    * A NxN matrix will return an array of length N.
    *
    * This method extracts the diagonal elements of the matrix, which are the
    * elements where the row index equals the column index. For example, in a
    * 3x3 matrix:
    * ```
    * [
    *   1, 2, 3,
    *   4, 5, 6,
    *   7, 8, 9
    * ]
    * ```
    * The diagonal elements are [1, 5, 9].
    *
    * This is useful for operations that require the main diagonal of a matrix,
    * such as calculating the trace of a matrix or verifying if a matrix is diagonal.
    *
    * @return {Number[]} An array obtained by arranging the diagonal elements
    *                    of the matrix in ascending order of index.
    *
    * @example
    * // META:norender
    * // Extracting the diagonal elements of a matrix
    * const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    * const diagonal = matrix.diagonal(); // [1, 5, 9]
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    *   const diagonal = matrix.diagonal();
    *   console.log("Diagonal elements:", diagonal); // Output: [1, 5, 9]
    * }
    */
    diagonal() {
      const diagonal = [];
      for (let i = 0; i < this.#sqDimention; i++) diagonal.push(this.matrix[i * (this.#sqDimention + 1)]);
      return diagonal;
    }
    /**
    * This function is only for 3x3 matrices A function that returns a row vector of a NxN matrix.
    *
    * This method extracts a specific row from the matrix and returns it as a `p5.Vector`.
    * The row is determined by the `columnIndex` parameter, which specifies the column
    * index of the matrix. This is useful for operations that require working with
    * individual rows of a matrix, such as row transformations or dot products.
    *
    * @param {Number} columnIndex - The index of the column to extract as a row vector.
    *                               Must be a non-negative integer less than the matrix dimension.
    * @return {p5.Vector} A `p5.Vector` representing the extracted row of the matrix.
    *
    * @example
    * // META:norender
    * // Extracting a row vector from a 3x3 matrix
    * const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    * const rowVector = matrix.row(1); // Returns a vector [2, 5, 8]
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    *   const rowVector = matrix.row(1); // Extract the second row (index 1)
    *   console.log("Row Vector:", rowVector.toString()); // Output: Row Vector: [2, 5, 8]
    * }
    */
    row(columnIndex) {
      const columnVector = [];
      for (let i = 0; i < this.#sqDimention; i++) columnVector.push(this.matrix[i * this.#sqDimention + columnIndex]);
      return new Vector(...columnVector);
    }
    /**
    * A function that returns a column vector of a NxN matrix.
    *
    * This method extracts a specific column from the matrix and returns it as a `p5.Vector`.
    * The column is determined by the `rowIndex` parameter, which specifies the row index
    * of the matrix. This is useful for operations that require working with individual
    * columns of a matrix, such as column transformations or dot products.
    *
    * @param {Number} rowIndex - The index of the row to extract as a column vector.
    *                             Must be a non-negative integer less than the matrix dimension.
    * @return {p5.Vector} A `p5.Vector` representing the extracted column of the matrix.
    *
    * @example
    * // META:norender
    * // Extracting a column vector from a 3x3 matrix
    * const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    * const columnVector = matrix.column(1); // Returns a vector [4, 5, 6]
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    *   const columnVector = matrix.column(1); // Extract the second column (index 1)
    *   console.log("Column Vector:", columnVector.toString()); // Output: Column Vector: [4, 5, 6]
    * }
    */
    column(rowIndex) {
      const rowVector = [];
      for (let i = 0; i < this.#sqDimention; i++) rowVector.push(this.matrix[rowIndex * this.#sqDimention + i]);
      return new Vector(...rowVector);
    }
    /**
    * Transposes the given matrix `a` based on the square dimension of the matrix.
    *
    * This method rearranges the elements of the matrix such that the rows become columns
    * and the columns become rows. It handles matrices of different dimensions (4x4, 3x3, NxN)
    * by delegating to specific transpose methods for each case.
    *
    * If no argument is provided, the method transposes the current matrix instance.
    * If an argument is provided, it transposes the given matrix `a` and updates the current matrix.
    *
    * @param {Array} [a] - The matrix to be transposed. It should be a 2D array where each sub-array represents a row.
    *                      If omitted, the current matrix instance is transposed.
    * @returns {Matrix} - The current instance of the Matrix class, allowing for method chaining.
    *
    * @example
    * // META:norender
    * // Transposing a 3x3 matrix
    * const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    * matrix.transpose();
    * console.log(matrix.matrix); // Output: [1, 4, 7, 2, 5, 8, 3, 6, 9]
    *
    * // Transposing a 4x4 matrix
    * const matrix4x4 = new p5.Matrix(4);
    * matrix4x4.transpose();
    * console.log(matrix4x4.matrix); // Output: Transposed 4x4 identity matrix
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    *   console.log("Before transpose:", matrix.matrix);
    *   matrix.transpose();
    *   console.log("After transpose:", matrix.matrix); // Output: [1, 4, 7, 2, 5, 8, 3, 6, 9]
    * }
    */
    transpose(a) {
      if (this.#sqDimention === 4) return this.#transpose4x4(a);
      else if (this.#sqDimention === 3) return this.#transpose3x3(a);
      else return this.#transposeNxN(a);
    }
    /**
    * Multiplies the current matrix with another matrix or matrix-like array.
    *
    * This method supports several types of input:
    * - Another Matrix instance
    * - A matrix-like array (must be a perfect square, e.g., 4x4 or 3x3)
    * - Multiple arguments that form a perfect square matrix
    *
    * If the input is the same as the current matrix, a copy is made to avoid modifying the original matrix.
    *
    * The method determines the appropriate multiplication strategy based on the dimensions of the current matrix
    * and the input matrix. It supports 3x3, 4x4, and NxN matrices.
    *
    * @param {Matrix|Array|...number} multMatrix - The matrix or matrix-like array to multiply with.
    * @returns {Matrix|undefined} The resulting matrix after multiplication, or undefined if the input is invalid.
    * @chainable
    *
    * @example
    * // META:norender
    * // Multiplying two 3x3 matrices
    * const matrix1 = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    * const matrix2 = new p5.Matrix([9, 8, 7, 6, 5, 4, 3, 2, 1]);
    * matrix1.mult(matrix2);
    * console.log(matrix1.matrix); // Output: [30, 24, 18, 84, 69, 54, 138, 114, 90]
    *
    * // Multiplying a 4x4 matrix with another 4x4 matrix
    * const matrix4x4_1 = new p5.Matrix(4); // Identity matrix
    * const matrix4x4_2 = new p5.Matrix([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 2, 3, 1]);
    * matrix4x4_1.mult(matrix4x4_2);
    * console.log(matrix4x4_1.matrix); // Output: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 2, 3, 1]
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix1 = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    *   const matrix2 = new p5.Matrix([9, 8, 7, 6, 5, 4, 3, 2, 1]);
    *   console.log("Before multiplication:", matrix1.matrix);
    *   matrix1.mult(matrix2);
    *   console.log("After multiplication:", matrix1.matrix); // Output: [30, 24, 18, 84, 69, 54, 138, 114, 90]
    * }
    */
    mult(multMatrix) {
      let _src;
      if (multMatrix === this || multMatrix === this.matrix) _src = this.copy().matrix;
      else if (multMatrix instanceof Matrix2) _src = multMatrix.matrix;
      else if (isMatrixArray2(multMatrix) && isPerfectSquare(multMatrix)) _src = multMatrix;
      else if (isPerfectSquare(Array.from(arguments))) _src = Array.from(arguments);
      else return;
      if (this.#sqDimention === 4 && _src.length === 16) return this.#mult4x4(_src);
      else if (this.#sqDimention === 3 && _src.length === 9) return this.#mult3x3(_src);
      else return this.#multNxN(_src);
    }
    /**
    * Takes a vector and returns the vector resulting from multiplying to that vector by this matrix from left. This function is only for 3x3 matrices.
    *
    * This method applies the current 3x3 matrix to a given vector, effectively
    * transforming the vector using the matrix. The resulting vector is returned
    * as a new vector or stored in the provided target vector.
    *
    * @param {p5.Vector} multVector - The vector to which this matrix applies.
    * @param {p5.Vector} [target] - The vector to receive the result. If not provided,
    *                               a copy of the input vector will be created and returned.
    * @return {p5.Vector} - The transformed vector after applying the matrix.
    *
    * @example
    * // META:norender
    * // Multiplying a 3x3 matrix with a vector
    * const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    * const vector = new p5.Vector(1, 2, 3);
    * const result = matrix.multiplyVec(vector);
    * console.log(result.toString()); // Output: Transformed vector
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    *   const vector = new p5.Vector(1, 2, 3);
    *   const result = matrix.multiplyVec(vector);
    *   console.log("Original Vector:", vector.toString()); // Output : Original Vector: [1, 2, 3]
    *   console.log("Transformed Vector:", result.toString()); // Output : Transformed Vector: [30, 36, 42]
    * }
    */
    multiplyVec(multVector, target) {
      if (target === void 0) target = multVector.copy();
      for (let i = 0; i < this.#sqDimention; i++) target.values[i] = this.row(i).dot(multVector);
      return target;
    }
    /**
    * Inverts a given matrix.
    *
    * This method inverts a matrix based on its dimensions. Currently, it supports
    * 3x3 and 4x4 matrices. If the matrix dimension is greater than 4, an error is thrown.
    *
    * For 4x4 matrices, it uses a specialized algorithm to compute the inverse.
    * For 3x3 matrices, it uses a different algorithm optimized for smaller matrices.
    *
    * If the matrix is singular (non-invertible), the method will return `null`.
    *
    * @param {Array} a - The matrix to be inverted. It should be a 2D array representing the matrix.
    * @returns {Array|null} - The inverted matrix, or `null` if the matrix is singular.
    * @throws {Error} - Throws an error if the matrix dimension is greater than 4.
    *
    * @example
    * // META:norender
    * // Inverting a 3x3 matrix
    * const matrix = new p5.Matrix([1, 2, 3, 0, 1, 4, 5, 6, 0]);
    * const invertedMatrix = matrix.invert();
    * console.log(invertedMatrix.matrix); // Output: Inverted 3x3 matrix
    *
    * // Inverting a 4x4 matrix
    * const matrix4x4 = new p5.Matrix(4); // Identity matrix
    * matrix4x4.scale(2, 2, 2);
    * const invertedMatrix4x4 = matrix4x4.invert();
    * console.log(invertedMatrix4x4.matrix); // Output: Inverted 4x4 matrix
    *
    * @example
    * // META:norender
    * function setup() {
    *
    *   const matrix = new p5.Matrix([1, 2, 3, 0, 1, 4, 5, 6, 0]);
    *   console.log("Original Matrix:", matrix.matrix);
    *   const invertedMatrix = matrix.invert();
    *   if (invertedMatrix) {
    *     console.log("Inverted Matrix:", invertedMatrix.matrix);
    *   } else {
    *     console.log("Matrix is singular and cannot be inverted.");
    *   }
    * }
    */
    invert(a) {
      if (this.#sqDimention === 4) return this.#invert4x4(a);
      else if (this.#sqDimention === 3) return this.#invert3x3(a);
      else throw new Error("Invert is not implemented for N>4 at the moment, we are working on it");
    }
    /**
    * Creates a 3x3 matrix whose entries are the top left 3x3 part and returns it. This function is only for 4x4 matrices.
    *
    * This method extracts the top-left 3x3 portion of a 4x4 matrix and creates a new
    * 3x3 matrix from it. This is particularly useful in 3D graphics for operations
    * that require only the rotational or scaling components of a transformation matrix.
    *
    * If the current matrix is not 4x4, an error is thrown to ensure the method is used
    * correctly. The resulting 3x3 matrix is independent of the original matrix, meaning
    * changes to the new matrix will not affect the original.
    *
    * @return {p5.Matrix} A new 3x3 matrix containing the top-left portion of the original 4x4 matrix.
    * @throws {Error} If the current matrix is not 4x4.
    *
    * @example
    * // META:norender
    * // Extracting a 3x3 submatrix from a 4x4 matrix
    * const matrix4x4 = new p5.Matrix(4); // Creates a 4x4 identity matrix
    * matrix4x4.scale(2, 2, 2); // Apply scaling transformation
    * const subMatrix3x3 = matrix4x4.createSubMatrix3x3();
    * console.log("Original 4x4 Matrix:", matrix4x4.matrix);
    * console.log("Extracted 3x3 Submatrix:", subMatrix3x3.matrix);
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix4x4 = new p5.Matrix(4); // Creates a 4x4 identity matrix
    *   matrix4x4.scale(2, 2, 2); // Apply scaling transformation
    *   console.log("Original 4x4 Matrix:", matrix4x4.matrix);
    *
    *   const subMatrix3x3 = matrix4x4.createSubMatrix3x3();
    *   console.log("Extracted 3x3 Submatrix:", subMatrix3x3.matrix);
    * }
    */
    createSubMatrix3x3() {
      if (this.#sqDimention === 4) {
        const result = new Matrix2(3);
        result.mat3[0] = this.matrix[0];
        result.mat3[1] = this.matrix[1];
        result.mat3[2] = this.matrix[2];
        result.mat3[3] = this.matrix[4];
        result.mat3[4] = this.matrix[5];
        result.mat3[5] = this.matrix[6];
        result.mat3[6] = this.matrix[8];
        result.mat3[7] = this.matrix[9];
        result.mat3[8] = this.matrix[10];
        return result;
      } else throw new Error("Matrix dimension must be 4 to create a 3x3 submatrix.");
    }
    /**
    * Converts a 4×4 matrix to its 3×3 inverse transpose transform.
    * This is commonly used in MVMatrix to NMatrix conversions, particularly
    * in 3D graphics for transforming normal vectors.
    *
    * This method extracts the top-left 3×3 portion of a 4×4 matrix, inverts it,
    * and then transposes the result. If the matrix is singular (non-invertible),
    * the resulting matrix will be zeroed out.
    *
    * @param  {p5.Matrix} mat4 - The 4×4 matrix to be converted.
    * @returns {Matrix} The current instance of the Matrix class, allowing for method chaining.
    * @throws {Error} If the current matrix is not 3×3.
    *
    * @example
    * // META:norender
    * // Converting a 4×4 matrix to its 3×3 inverse transpose
    * const mat4 = new p5.Matrix(4); // Create a 4×4 identity matrix
    * mat4.scale(2, 2, 2); // Apply scaling transformation
    * const mat3 = new p5.Matrix(3); // Create a 3×3 matrix
    * mat3.inverseTranspose4x4(mat4);
    * console.log("Converted 3×3 Matrix:", mat3.matrix);
    *
    * @example
    * // META:norender
    * function setup() {
    *   const mat4 = new p5.Matrix(4); // Create a 4×4 identity matrix
    *   mat4.scale(2, 2, 2); // Apply scaling transformation
    *   console.log("Original 4×4 Matrix:", mat4.matrix);
    *
    *   const mat3 = new p5.Matrix(3); // Create a 3×3 matrix
    *   mat3.inverseTranspose4x4(mat4);
    *   console.log("Converted 3×3 Matrix:", mat3.matrix);
    * }
    */
    inverseTranspose4x4({ mat4 }) {
      if (this.#sqDimention !== 3) throw new Error("This function only works with 3\xD73 matrices.");
      else {
        this.matrix[0] = mat4[0];
        this.matrix[1] = mat4[1];
        this.matrix[2] = mat4[2];
        this.matrix[3] = mat4[4];
        this.matrix[4] = mat4[5];
        this.matrix[5] = mat4[6];
        this.matrix[6] = mat4[8];
        this.matrix[7] = mat4[9];
        this.matrix[8] = mat4[10];
      }
      const inverse = this.invert();
      if (inverse) inverse.transpose(this.matrix);
      else for (let i = 0; i < 9; i++) this.matrix[i] = 0;
      return this;
    }
    /**
    * Applies a transformation matrix to the current matrix.
    *
    * This method multiplies the current matrix by another matrix, which can be provided
    * in several forms: another Matrix instance, an array representing a matrix, or as
    * individual arguments representing the elements of a 4x4 matrix.
    *
    * This operation is useful for combining transformations such as translation, rotation,
    * scaling, and perspective projection into a single matrix. By applying a transformation
    * matrix, you can modify the current matrix to represent a new transformation.
    *
    * @param {Matrix|Array|number} multMatrix - The matrix to multiply with. This can be:
    *   - An instance of the Matrix class.
    *   - An array of 16 numbers representing a 4x4 matrix.
    *   - 16 individual numbers representing the elements of a 4x4 matrix.
    * @returns {Matrix} The current matrix after applying the transformation.
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Assuming `matrix` is an instance of Matrix
    *   const anotherMatrix = new p5.Matrix(4);
    *   const anotherMatrix = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    *   matrix.apply(anotherMatrix);
    *
    *   // Applying a transformation using an array
    *   const matrixArray = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    *   matrix.apply(matrixArray);
    *
    *   // Applying a transformation using individual arguments
    *   matrix.apply(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
    *
    *
    *   // Create a 4x4 identity matrix
    *   const matrix = new p5.Matrix(4);
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Create a scaling transformation matrix
    *   const scalingMatrix = new p5.Matrix([2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1]);
    *
    *   // Apply the scaling transformation
    *   matrix.apply(scalingMatrix);
    *   console.log("After Scaling Transformation:", matrix.matrix);
    *
    *   // Apply a translation transformation using an array
    *   const translationMatrix = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 5, 5, 5, 1];
    *   matrix.apply(translationMatrix);
    *   console.log("After Translation Transformation:", matrix.matrix);
    * }
    */
    apply(multMatrix) {
      let _src;
      if (multMatrix === this || multMatrix === this.matrix) _src = this.copy().matrix;
      else if (multMatrix instanceof Matrix2) _src = multMatrix.matrix;
      else if (isMatrixArray2(multMatrix)) _src = multMatrix;
      else if (arguments.length === 16) _src = arguments;
      else return;
      const mat4 = this.matrix;
      const m0 = mat4[0];
      const m4 = mat4[4];
      const m8 = mat4[8];
      const m12 = mat4[12];
      mat4[0] = _src[0] * m0 + _src[1] * m4 + _src[2] * m8 + _src[3] * m12;
      mat4[4] = _src[4] * m0 + _src[5] * m4 + _src[6] * m8 + _src[7] * m12;
      mat4[8] = _src[8] * m0 + _src[9] * m4 + _src[10] * m8 + _src[11] * m12;
      mat4[12] = _src[12] * m0 + _src[13] * m4 + _src[14] * m8 + _src[15] * m12;
      const m1 = mat4[1];
      const m5 = mat4[5];
      const m9 = mat4[9];
      const m13 = mat4[13];
      mat4[1] = _src[0] * m1 + _src[1] * m5 + _src[2] * m9 + _src[3] * m13;
      mat4[5] = _src[4] * m1 + _src[5] * m5 + _src[6] * m9 + _src[7] * m13;
      mat4[9] = _src[8] * m1 + _src[9] * m5 + _src[10] * m9 + _src[11] * m13;
      mat4[13] = _src[12] * m1 + _src[13] * m5 + _src[14] * m9 + _src[15] * m13;
      const m2 = mat4[2];
      const m6 = mat4[6];
      const m10 = mat4[10];
      const m14 = mat4[14];
      mat4[2] = _src[0] * m2 + _src[1] * m6 + _src[2] * m10 + _src[3] * m14;
      mat4[6] = _src[4] * m2 + _src[5] * m6 + _src[6] * m10 + _src[7] * m14;
      mat4[10] = _src[8] * m2 + _src[9] * m6 + _src[10] * m10 + _src[11] * m14;
      mat4[14] = _src[12] * m2 + _src[13] * m6 + _src[14] * m10 + _src[15] * m14;
      const m3 = mat4[3];
      const m7 = mat4[7];
      const m11 = mat4[11];
      const m15 = mat4[15];
      mat4[3] = _src[0] * m3 + _src[1] * m7 + _src[2] * m11 + _src[3] * m15;
      mat4[7] = _src[4] * m3 + _src[5] * m7 + _src[6] * m11 + _src[7] * m15;
      mat4[11] = _src[8] * m3 + _src[9] * m7 + _src[10] * m11 + _src[11] * m15;
      mat4[15] = _src[12] * m3 + _src[13] * m7 + _src[14] * m11 + _src[15] * m15;
      return this;
    }
    /**
    * Scales a p5.Matrix by scalars or a vector.
    *
    * This method applies a scaling transformation to the current matrix.
    * Scaling is a transformation that enlarges or shrinks objects by a scale factor
    * along the x, y, and z axes. The scale factors can be provided as individual
    * numbers, an array, or a `p5.Vector`.
    *
    * If a `p5.Vector` or an array is provided, the x, y, and z components are extracted
    * from it. If the z component is not provided, it defaults to 1 (no scaling along the z-axis).
    *
    * @param {p5.Vector|Float32Array|Number[]} s - The vector or scalars to scale by.
    *                                              Can be a `p5.Vector`, an array, or individual numbers.
    * @returns {Matrix} The current instance of the Matrix class, allowing for method chaining.
    *
    * @example
    * // META:norender
    * // Scaling a matrix by individual scalars
    * const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    * matrix.scale(2, 3, 4); // Scale by 2 along x, 3 along y, and 4 along z
    * console.log(matrix.matrix);
    *
    * // Scaling a matrix by a p5.Vector
    * const scaleVector = new p5.Vector(2, 3, 4);
    * matrix.scale(scaleVector);
    * console.log(matrix.matrix);
    *
    * // Scaling a matrix by an array
    * const scaleArray = [2, 3, 4];
    * matrix.scale(scaleArray);
    * console.log(matrix.matrix);
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Scale the matrix by individual scalars
    *   matrix.scale(2, 3, 4);
    *   console.log("Scaled Matrix (2, 3, 4):", matrix.matrix);
    *
    *   // Scale the matrix by a p5.Vector
    *   const scaleVector = new p5.Vector(1.5, 2.5, 3.5);
    *   matrix.scale(scaleVector);
    *   console.log("Scaled Matrix (Vector):", matrix.matrix);
    *
    *   // Scale the matrix by an array
    *   const scaleArray = [0.5, 0.5, 0.5];
    *   matrix.scale(scaleArray);
    *   console.log("Scaled Matrix (Array):", matrix.matrix);
    * }
    */
    scale(x, y, z) {
      if (x instanceof Vector) {
        y = x.y;
        z = x.z;
        x = x.x;
      } else if (x instanceof Array) {
        y = x[1];
        z = x[2];
        x = x[0];
      }
      this.matrix[0] *= x;
      this.matrix[1] *= x;
      this.matrix[2] *= x;
      this.matrix[3] *= x;
      this.matrix[4] *= y;
      this.matrix[5] *= y;
      this.matrix[6] *= y;
      this.matrix[7] *= y;
      this.matrix[8] *= z;
      this.matrix[9] *= z;
      this.matrix[10] *= z;
      this.matrix[11] *= z;
      return this;
    }
    /**
    * Rotate the Matrix around a specified axis by a given angle.
    *
    * This method applies a rotation transformation to the matrix, modifying its orientation
    * in 3D space. The rotation is performed around the provided axis, which can be defined
    * as a `p5.Vector` or an array of numbers representing the x, y, and z components of the axis.
    * Rotate our Matrix around an axis by the given angle.
    * @param  {Number} a The angle of rotation in radians.
    *                    Angles in radians are a measure of rotation, where 2π radians
    *                    represent a full circle (360 degrees). For example:
    *                    - π/2 radians = 90 degrees (quarter turn)
    *                    - π radians = 180 degrees (half turn)
    *                    - 2π radians = 360 degrees (full turn)
    *                    Use `Math.PI` for π or `p5`'s `PI` constant if using p5.js.
    * @param  {p5.Vector|Number[]} axis The axis or axes to rotate around.
    *                                   This defines the direction of the rotation.
    *                                   - If using a `p5.Vector`, it should represent
    *                                     the x, y, and z components of the axis.
    *                                   - If using an array, it should be in the form
    *                                     [x, y, z], where x, y, and z are numbers.
    *                                   For example:
    *                                   - [1, 0, 0] rotates around the x-axis.
    *                                   - [0, 1, 0] rotates around the y-axis.
    *                                   - [0, 0, 1] rotates around the z-axis.   *
    * @chainable
    * inspired by Toji's gl-matrix lib, mat4 rotation
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix.slice().toString()); // [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]
    *
    *   // Translate the matrix by a 3D vector
    *   matrix.rotate4x4(Math.PI, [1,0,0]);
    *   console.log("After rotation of PI degrees on vector [1,0,0]:", matrix.matrix.slice().toString()); // [1,0,0,0,0,-1,1.2246468525851679e-16,0,0,-1.2246468525851679e-16,-1,0,0,0,0,1]
    * }
    */
    rotate4x4(a, x, y, z) {
      if (x instanceof Vector) {
        y = x.y;
        z = x.z;
        x = x.x;
      } else if (x instanceof Array) {
        y = x[1];
        z = x[2];
        x = x[0];
      }
      const len = Math.sqrt(x * x + y * y + z * z);
      x *= 1 / len;
      y *= 1 / len;
      z *= 1 / len;
      const a00 = this.matrix[0];
      const a01 = this.matrix[1];
      const a02 = this.matrix[2];
      const a03 = this.matrix[3];
      const a10 = this.matrix[4];
      const a11 = this.matrix[5];
      const a12 = this.matrix[6];
      const a13 = this.matrix[7];
      const a20 = this.matrix[8];
      const a21 = this.matrix[9];
      const a22 = this.matrix[10];
      const a23 = this.matrix[11];
      const sA = Math.sin(a);
      const cA = Math.cos(a);
      const tA = 1 - cA;
      const b00 = x * x * tA + cA;
      const b01 = y * x * tA + z * sA;
      const b02 = z * x * tA - y * sA;
      const b10 = x * y * tA - z * sA;
      const b11 = y * y * tA + cA;
      const b12 = z * y * tA + x * sA;
      const b20 = x * z * tA + y * sA;
      const b21 = y * z * tA - x * sA;
      const b22 = z * z * tA + cA;
      this.matrix[0] = a00 * b00 + a10 * b01 + a20 * b02;
      this.matrix[1] = a01 * b00 + a11 * b01 + a21 * b02;
      this.matrix[2] = a02 * b00 + a12 * b01 + a22 * b02;
      this.matrix[3] = a03 * b00 + a13 * b01 + a23 * b02;
      this.matrix[4] = a00 * b10 + a10 * b11 + a20 * b12;
      this.matrix[5] = a01 * b10 + a11 * b11 + a21 * b12;
      this.matrix[6] = a02 * b10 + a12 * b11 + a22 * b12;
      this.matrix[7] = a03 * b10 + a13 * b11 + a23 * b12;
      this.matrix[8] = a00 * b20 + a10 * b21 + a20 * b22;
      this.matrix[9] = a01 * b20 + a11 * b21 + a21 * b22;
      this.matrix[10] = a02 * b20 + a12 * b21 + a22 * b22;
      this.matrix[11] = a03 * b20 + a13 * b21 + a23 * b22;
      return this;
    }
    /**
    * Translates the current matrix by a given vector.
    *
    * This method applies a translation transformation to the current matrix.
    * Translation moves the matrix by a specified amount along the x, y, and z axes.
    * The input vector can be a 2D or 3D vector. If the z-component is not provided,
    * it defaults to 0, meaning no translation along the z-axis.
    *
    * @param {Number[]} v - A vector representing the translation. It should be an array
    *                       with two or three elements: [x, y, z]. The z-component is optional.
    * @returns {Matrix} The current instance of the Matrix class, allowing for method chaining.
    *
    * @example
    * // META:norender
    * // Translating a matrix by a 3D vector
    * const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    * matrix.translate([10, 20, 30]); // Translate by 10 units along x, 20 along y, and 30 along z
    * console.log(matrix.matrix);
    *
    * // Translating a matrix by a 2D vector
    * matrix.translate([5, 15]); // Translate by 5 units along x and 15 along y
    * console.log(matrix.matrix);
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix.slice().toString()); // [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]
    *
    *   // Translate the matrix by a 3D vector
    *   matrix.translate([10, 20, 30]);
    *   console.log("After 3D Translation (10, 20, 30):", matrix.matrix.slice().toString()); // [1,0,0,0,0,1,0,0,0,0,1,0,10,20,30,1]
    *
    *   // Translate the matrix by a 2D vector
    *   matrix.translate([5, 15]);
    *   console.log("After 2D Translation (5, 15):", matrix.matrix.slice().toString()); // [1,0,0,0,0,1,0,0,0,0,1,0,15,35,30,1]
    * }
    */
    translate(v) {
      const x = v[0], y = v[1], z = v[2] || 0;
      this.matrix[12] += this.matrix[0] * x + this.matrix[4] * y + this.matrix[8] * z;
      this.matrix[13] += this.matrix[1] * x + this.matrix[5] * y + this.matrix[9] * z;
      this.matrix[14] += this.matrix[2] * x + this.matrix[6] * y + this.matrix[10] * z;
      this.matrix[15] += this.matrix[3] * x + this.matrix[7] * y + this.matrix[11] * z;
      return this;
    }
    /**
    * Rotates the matrix around the X-axis by a given angle.
    *
    * This method modifies the current matrix to apply a rotation transformation
    * around the X-axis. The rotation angle is specified in radians.
    *
    * Rotating around the X-axis means that the Y and Z coordinates of the matrix
    * are transformed while the X coordinates remain unchanged. This is commonly
    * used in 3D graphics to create animations or transformations along the X-axis.
    *
    * @param {Number} a - The angle in radians to rotate the matrix by.
    *
    * @example
    * // META:norender
    * // Rotating a matrix around the X-axis
    * const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    * matrix.rotateX(Math.PI / 4); // Rotate 45 degrees around the X-axis
    * console.log(matrix.matrix);
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Rotate the matrix 45 degrees (PI/4 radians) around the X-axis
    *   matrix.rotateX(Math.PI / 4);
    *   console.log("After Rotation (X-axis, 45 degrees):", matrix.matrix);
    * }
    */
    rotateX(a) {
      this.rotate4x4(a, 1, 0, 0);
    }
    /**
    * Rotates the matrix around the Y-axis by a given angle.
    *
    * This method modifies the current matrix to apply a rotation transformation
    * around the Y-axis. The rotation is performed in 3D space, and the angle
    * is specified in radians. Rotating around the Y-axis means that the X and Z
    * coordinates of the matrix are transformed while the Y coordinates remain
    * unchanged. This is commonly used in 3D graphics to create animations or
    * transformations along the Y-axis.
    *
    * @param {Number} a - The angle in radians to rotate the matrix by. Positive
    * values rotate the matrix counterclockwise, and negative values rotate it
    * clockwise.
    *
    * @example
    * // META:norender
    * // Rotating a matrix around the Y-axis
    * const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    * matrix.rotateY(Math.PI / 4); // Rotate 45 degrees around the Y-axis
    * console.log(matrix.matrix);
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Rotate the matrix 45 degrees (PI/4 radians) around the Y-axis
    *   matrix.rotateY(Math.PI / 4);
    *   console.log("After Rotation (Y-axis, 45 degrees):", matrix.matrix);
    * }
    */
    rotateY(a) {
      this.rotate4x4(a, 0, 1, 0);
    }
    /**
    * Rotates the matrix around the Z-axis by a given angle.
    *
    * This method modifies the current matrix to apply a rotation transformation
    * around the Z-axis. The rotation is performed in a 4x4 matrix context, which
    * is commonly used in 3D graphics to handle transformations. Rotating around
    * the Z-axis means that the X and Y coordinates of the matrix are transformed
    * while the Z coordinates remain unchanged.
    *
    * @param {Number} a - The angle in radians to rotate the matrix by. Positive
    * values rotate the matrix counterclockwise, and negative values rotate it
    * clockwise.
    *
    * @returns {Matrix} The current instance of the Matrix class, allowing for
    * method chaining.
    *
    * @example
    * // META:norender
    * // Rotating a matrix around the Z-axis
    * const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    * matrix.rotateZ(Math.PI / 4); // Rotate 45 degrees around the Z-axis
    * console.log(matrix.matrix);
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Rotate the matrix 45 degrees (PI/4 radians) around the Z-axis
    *   matrix.rotateZ(Math.PI / 4);
    *   console.log("After Rotation (Z-axis, 45 degrees):", matrix.matrix);
    * }
    */
    rotateZ(a) {
      this.rotate4x4(a, 0, 0, 1);
    }
    /**
    * Sets the perspective projection matrix.
    *
    * This method modifies the current matrix to represent a perspective projection.
    * Perspective projection is commonly used in 3D graphics to simulate the effect
    * of objects appearing smaller as they move further away from the camera.
    *
    * The perspective matrix is defined by the field of view (fovy), aspect ratio,
    * and the near and far clipping planes. The near and far clipping planes define
    * the range of depth that will be rendered, with anything outside this range
    * being clipped.
    *
    * @param {Number} fovy - The field of view in the y direction, in radians.
    * @param {Number} aspect - The aspect ratio of the viewport (width / height).
    * @param {Number} near - The distance to the near clipping plane. Must be greater than 0.
    * @param {Number} far - The distance to the far clipping plane. Must be greater than the near value.
    * @returns {Matrix} The current instance of the Matrix class, allowing for method chaining.
    *
    * @example
    * // META:norender
    * // Setting a perspective projection matrix
    * const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    * matrix.perspective(Math.PI / 4, 1.5, 0.1, 100); // Set perspective projection
    * console.log(matrix.matrix);
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Set a perspective projection with a 45-degree field of view,
    *   // an aspect ratio of 1.5, and near/far clipping planes at 0.1 and 100.
    *   matrix.perspective(Math.PI / 4, 1.5, 0.1, 100);
    *   console.log("Perspective Matrix:", matrix.matrix);
    * }
    */
    perspective(fovy, aspect, near, far) {
      const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
      this.matrix[0] = f / aspect;
      this.matrix[1] = 0;
      this.matrix[2] = 0;
      this.matrix[3] = 0;
      this.matrix[4] = 0;
      this.matrix[5] = f;
      this.matrix[6] = 0;
      this.matrix[7] = 0;
      this.matrix[8] = 0;
      this.matrix[9] = 0;
      this.matrix[10] = (far + near) * nf;
      this.matrix[11] = -1;
      this.matrix[12] = 0;
      this.matrix[13] = 0;
      this.matrix[14] = 2 * far * near * nf;
      this.matrix[15] = 0;
      return this;
    }
    /**
    * Sets this matrix to an orthographic projection matrix.
    *
    * An orthographic projection matrix is used to create a 2D rendering
    * of a 3D scene by projecting points onto a plane without perspective
    * distortion. This method modifies the current matrix to represent
    * the orthographic projection defined by the given parameters.
    *
    * @param {number} left - The coordinate for the left vertical clipping plane.
    * @param {number} right - The coordinate for the right vertical clipping plane.
    * @param {number} bottom - The coordinate for the bottom horizontal clipping plane.
    * @param {number} top - The coordinate for the top horizontal clipping plane.
    * @param {number} near - The distance to the near depth clipping plane. Must be positive.
    * @param {number} far - The distance to the far depth clipping plane. Must be positive.
    * @chainable
    * @returns {Matrix} The current matrix instance, updated with the orthographic projection.
    *
    * @example
    * // META:norender
    * // Example using p5.js to demonstrate orthographic projection
    * function setup() {
    *  let orthoMatrix = new p5.Matrix(4);
    *  console.log(orthoMatrix.matrix.toString()) // Output: 1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1
    *  orthoMatrix.ortho(-200, 200, -200, 200, 0.1, 1000);
    *  console.log(orthoMatrix.matrix.toString()) // Output: [24 0.004999999888241291,0,0,0,0,0.004999999888241291,0,0,0,0,-0.0020002000965178013,0,0,0,-1.0002000331878662,1]
    *  applyMatrix(
    *     orthoMatrix.mat4[0], orthoMatrix.mat4[1], orthoMatrix.mat4[2], orthoMatrix.mat4[3],
    *     orthoMatrix.mat4[4], orthoMatrix.mat4[5], orthoMatrix.mat4[6], orthoMatrix.mat4[7],
    *     orthoMatrix.mat4[8], orthoMatrix.mat4[9], orthoMatrix.mat4[10], orthoMatrix.mat4[11],
    *     orthoMatrix.mat4[12], orthoMatrix.mat4[13], orthoMatrix.mat4[14], orthoMatrix.mat4[15]
    *  );
    *  console.log(orthoMatrix.matrix.toString()) // Output: [31 0.004999999888241291,0,0,0,0,0.004999999888241291,0,0,0,0,-0.0020002000965178013,0,0,0,-1.0002000331878662,1]
    *   }
    */
    ortho(left, right, bottom, top, near, far) {
      const lr = 1 / (left - right), bt = 1 / (bottom - top), nf = 1 / (near - far);
      this.matrix[0] = -2 * lr;
      this.matrix[1] = 0;
      this.matrix[2] = 0;
      this.matrix[3] = 0;
      this.matrix[4] = 0;
      this.matrix[5] = -2 * bt;
      this.matrix[6] = 0;
      this.matrix[7] = 0;
      this.matrix[8] = 0;
      this.matrix[9] = 0;
      this.matrix[10] = 2 * nf;
      this.matrix[11] = 0;
      this.matrix[12] = (left + right) * lr;
      this.matrix[13] = (top + bottom) * bt;
      this.matrix[14] = (far + near) * nf;
      this.matrix[15] = 1;
      return this;
    }
    /**
    * Applies a matrix to a vector with x, y, z, w components and returns the result as an array.
    *
    * This method multiplies the current matrix by a 4D vector (x, y, z, w) and computes the resulting vector.
    * It is commonly used in 3D graphics for transformations such as translation, rotation, scaling, and perspective projection.
    *
    * The resulting vector is returned as an array of four numbers, representing the transformed x, y, z, and w components.
    *
    * @param {Number} x - The x component of the vector.
    * @param {Number} y - The y component of the vector.
    * @param {Number} z - The z component of the vector.
    * @param {Number} w - The w component of the vector.
    * @returns {Number[]} An array containing the transformed [x, y, z, w] components.
    *
    * @example
    * // META:norender
    * // Applying a matrix to a 4D vector
    * const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    * const result = matrix.multiplyVec4(1, 2, 3, 1); // Transform the vector [1, 2, 3, 1]
    * console.log(result); // Output: [1, 2, 3, 1] (unchanged for identity matrix)
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Apply the matrix to a 4D vector
    *   const result = matrix.multiplyVec4(1, 2, 3, 1);
    *   console.log("Transformed Vector:", result); // Output: [1, 2, 3, 1]
    *
    *   // Modify the matrix (e.g., apply a translation)
    *   matrix.translate([5, 5, 5]);
    *   console.log("Modified Matrix:", matrix.matrix);
    *
    *   // Apply the modified matrix to the same vector
    *   const transformedResult = matrix.multiplyVec4(1, 2, 3, 1);
    *   console.log("Transformed Vector after Translation:", transformedResult); // Output: [6, 7, 8, 1]
    * }
    */
    multiplyVec4(x, y, z, w) {
      const result = new Array(4);
      const m = this.matrix;
      result[0] = m[0] * x + m[4] * y + m[8] * z + m[12] * w;
      result[1] = m[1] * x + m[5] * y + m[9] * z + m[13] * w;
      result[2] = m[2] * x + m[6] * y + m[10] * z + m[14] * w;
      result[3] = m[3] * x + m[7] * y + m[11] * z + m[15] * w;
      return result;
    }
    /**
    * Applies a matrix to a vector. The fourth component is set to 1.
    * Returns a vector consisting of the first
    * through third components of the result.
    *
    * This method multiplies the current matrix by a 4D vector (x, y, z, 1),
    * effectively transforming the vector using the matrix. The resulting
    * vector is returned as a new `p5.Vector` instance.
    *
    * This is useful for applying transformations such as translation,
    * rotation, scaling, or perspective projection to a point in 3D space.
    *
    * @param {p5.Vector} vector - The input vector to transform. It should
    *                              have x, y, and z components.
    * @return {p5.Vector} A new `p5.Vector` instance representing the transformed point.
    *
    * @example
    * // META:norender
    * // Applying a matrix to a 3D point
    * const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    * const point = new p5.Vector(1, 2, 3); // Define a 3D point
    * const transformedPoint = matrix.multiplyPoint(point);
    * console.log(transformedPoint.toString()); // Output: [1, 2, 3] (unchanged for identity matrix)
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Define a 3D point
    *   const point = new p5.Vector(1, 2, 3);
    *   console.log("Original Point:", point.toString());
    *
    *   // Apply the matrix to the point
    *   const transformedPoint = matrix.multiplyPoint(point);
    *   console.log("Transformed Point:", transformedPoint.toString());
    *
    *   // Modify the matrix (e.g., apply a translation)
    *   matrix.translate([5, 5, 5]);
    *   console.log("Modified Matrix:", matrix.matrix);
    *
    *   // Apply the modified matrix to the same point
    *   const translatedPoint = matrix.multiplyPoint(point);
    *   console.log("Translated Point:", translatedPoint.toString()); // Output: [6, 7, 8]
    * }
    */
    multiplyPoint({ x, y, z }) {
      const array = this.multiplyVec4(x, y, z, 1);
      return new Vector(array[0], array[1], array[2]);
    }
    /**
    * Applies a matrix to a vector.
    * The fourth component is set to 1.
    * Returns the result of dividing the 1st to 3rd components
    * of the result by the 4th component as a vector.
    *
    * This method multiplies the current matrix by a 4D vector (x, y, z, 1),
    * effectively transforming the vector using the matrix. The resulting
    * vector is normalized by dividing its x, y, and z components by the w component.
    * This is useful for applying transformations such as perspective projection
    * to a point in 3D space.
    *
    * @param {p5.Vector} vector - The input vector to transform. It should
    *                              have x, y, and z components.
    * @return {p5.Vector} A new `p5.Vector` instance representing the transformed and normalized point.
    *
    * @example
    * // META:norender
    * // Applying a matrix to a 3D point and normalizing it
    * const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    * const point = new p5.Vector(1, 2, 3); // Define a 3D point
    * const transformedPoint = matrix.multiplyAndNormalizePoint(point);
    * console.log(transformedPoint.toString()); // Output: [1, 2, 3] (unchanged for identity matrix)
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Define a 3D point
    *   const point = new p5.Vector(1, 2, 3);
    *   console.log("Original Point:", point.toString());
    *
    *   // Apply the matrix to the point and normalize it
    *   const transformedPoint = matrix.multiplyAndNormalizePoint(point);
    *   console.log("Transformed and Normalized Point:", transformedPoint.toString());
    *
    *   // Modify the matrix (e.g., apply a perspective transformation)
    *   matrix.perspective(Math.PI / 4, 1.5, 0.1, 100);
    *   console.log("Modified Matrix (Perspective):", matrix.matrix);
    *
    *   // Apply the modified matrix to the same point
    *   const perspectivePoint = matrix.multiplyAndNormalizePoint(point);
    *   console.log("Point after Perspective Transformation:", perspectivePoint.toString());
    * }
    */
    multiplyAndNormalizePoint({ x, y, z }) {
      const array = this.multiplyVec4(x, y, z, 1);
      array[0] /= array[3];
      array[1] /= array[3];
      array[2] /= array[3];
      return new Vector(array[0], array[1], array[2]);
    }
    /**
    * Applies a matrix to a vector.
    * The fourth component is set to 0.
    * Returns a vector consisting of the first
    * through third components of the result.
    *
    * This method multiplies the current matrix by a 4D vector (x, y, z, 0),
    * effectively transforming the direction vector using the matrix. The resulting
    * vector is returned as a new `p5.Vector` instance. This is particularly useful
    * for transforming direction vectors (e.g., normals) without applying translation.
    *
    * @param {p5.Vector} vector - The input vector to transform. It should
    *                              have x, y, and z components.
    * @return {p5.Vector} A new `p5.Vector` instance representing the transformed direction.
    *
    * @example
    * // META:norender
    * // Applying a matrix to a direction vector
    * const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    * const direction = new p5.Vector(1, 0, 0); // Define a direction vector
    * const transformedDirection = matrix.multiplyDirection(direction);
    * console.log(transformedDirection.toString()); // Output: [1, 0, 0] (unchanged for identity matrix)
    *
    * @example
    * // META:norender
    * function setup() {
    *   const matrix = new p5.Matrix(4); // Create a 4x4 identity matrix
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Define a direction vector
    *   const direction = new p5.Vector(1, 0, 0);
    *   console.log("Original Direction:", direction.toString());
    *
    *   // Apply the matrix to the direction vector
    *   const transformedDirection = matrix.multiplyDirection(direction);
    *   console.log("Transformed Direction:", transformedDirection.toString());
    *
    *   // Modify the matrix (e.g., apply a rotation)
    *   matrix.rotateY(Math.PI / 4); // Rotate 45 degrees around the Y-axis
    *   console.log("Modified Matrix (Rotation):", matrix.matrix);
    *
    *   // Apply the modified matrix to the same direction vector
    *   const rotatedDirection = matrix.multiplyDirection(direction);
    *   console.log("Rotated Direction:", rotatedDirection.toString()); // Output: Rotated vector
    * }
    */
    multiplyDirection({ x, y, z }) {
      const array = this.multiplyVec4(x, y, z, 0);
      return new Vector(array[0], array[1], array[2]);
    }
    /**
    * Takes a vector and returns the vector resulting from multiplying. This function is only for 3x3 matrices.
    * that vector by this matrix from the left.
    *
    * This method applies the current 3x3 matrix to a given vector, effectively
    * transforming the vector using the matrix. The resulting vector is returned
    * as a new vector or stored in the provided target vector.
    *
    * This is useful for operations such as transforming points or directions
    * in 2D or 3D space using a 3x3 transformation matrix.
    *
    * @param {p5.Vector} multVector - The vector to which this matrix applies.
    * @param {p5.Vector} [target] - The vector to receive the result. If not provided,
    *                               a copy of the input vector will be created and returned.
    * @return {p5.Vector} - The transformed vector after applying the matrix.
    *
    * @example
    * // META:norender
    * // Multiplying a 3x3 matrix with a vector
    * const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    * const vector = new p5.Vector(1, 2, 3);
    * const result = matrix.multiplyVec3(vector);
    * console.log(result.toString()); // Output: Transformed vector
    *
    * @example
    * // META:norender
    * function setup() {
    *   // Create a 3x3 matrix
    *   const matrix = new p5.Matrix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    *   console.log("Original Matrix:", matrix.matrix);
    *
    *   // Define a vector
    *   const vector = new p5.Vector(1, 2, 3);
    *   console.log("Original Vector:", vector.toString()); // Output: [1, 2, 3]
    *
    *   // Apply the matrix to the vector
    *   const transformedVector = matrix.multiplyVec3(vector);
    *   console.log("Transformed Vector:", transformedVector.toString()); // Output: [30, 36, 42]
    *
    *   // Modify the matrix (e.g., apply a scaling transformation)
    *   matrix.scale(2, 2, 2);
    *   console.log("Modified Matrix (Scaling):", matrix.matrix); // Output: [2, 4, 6, 8, 10, 12, 14, 16, 18]
    *
    *   // Apply the modified matrix to the same vector
    *   const scaledVector = matrix.multiplyVec3(vector);
    *   console.log("Scaled Vector:", scaledVector.toString()); // Output: [60, 72, 84]
    * }
    */
    multiplyVec3(multVector, target) {
      if (target === void 0) target = multVector.copy();
      target.x = this.row(0).dot(multVector);
      target.y = this.row(1).dot(multVector);
      target.z = this.row(2).dot(multVector);
      return target;
    }
    /**
    * Creates identity matrix
    * This method updates the current matrix with the result of the multiplication.
    *
    * @private
    */
    #createIdentityMatrix(dimension) {
      if (dimension === 3) return new GLMAT_ARRAY_TYPE2([
        1,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1
      ]);
      if (dimension === 4) return new GLMAT_ARRAY_TYPE2([
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1
      ]);
      const identityMatrix2 = new GLMAT_ARRAY_TYPE2(dimension * dimension).fill(0);
      for (let i = 0; i < dimension; i++) identityMatrix2[i * dimension + i] = 1;
      return identityMatrix2;
    }
    /**
    * Multiplies the current 4x4 matrix with another 4x4 matrix.
    * This method updates the current matrix with the result of the multiplication.
    *
    * @private
    * @param {number[]} _src - A 16-element array representing the 4x4 matrix to multiply with.
    *
    * @returns {this} The current instance with the updated matrix.
    *
    * @example
    * // META:norender
    * // Assuming `matrix` is an instance of the Matrix class
    * const srcMatrix = [
    *   1, 0, 0, 0,
    *   0, 1, 0, 0,
    *   0, 0, 1, 0,
    *   0, 0, 0, 1
    * ];
    * matrix.#mult4x4(srcMatrix);
    */
    #mult4x4(_src) {
      let b0 = this.matrix[0], b1 = this.matrix[1], b2 = this.matrix[2], b3 = this.matrix[3];
      this.matrix[0] = b0 * _src[0] + b1 * _src[4] + b2 * _src[8] + b3 * _src[12];
      this.matrix[1] = b0 * _src[1] + b1 * _src[5] + b2 * _src[9] + b3 * _src[13];
      this.matrix[2] = b0 * _src[2] + b1 * _src[6] + b2 * _src[10] + b3 * _src[14];
      this.matrix[3] = b0 * _src[3] + b1 * _src[7] + b2 * _src[11] + b3 * _src[15];
      b0 = this.matrix[4];
      b1 = this.matrix[5];
      b2 = this.matrix[6];
      b3 = this.matrix[7];
      this.matrix[4] = b0 * _src[0] + b1 * _src[4] + b2 * _src[8] + b3 * _src[12];
      this.matrix[5] = b0 * _src[1] + b1 * _src[5] + b2 * _src[9] + b3 * _src[13];
      this.matrix[6] = b0 * _src[2] + b1 * _src[6] + b2 * _src[10] + b3 * _src[14];
      this.matrix[7] = b0 * _src[3] + b1 * _src[7] + b2 * _src[11] + b3 * _src[15];
      b0 = this.matrix[8];
      b1 = this.matrix[9];
      b2 = this.matrix[10];
      b3 = this.matrix[11];
      this.matrix[8] = b0 * _src[0] + b1 * _src[4] + b2 * _src[8] + b3 * _src[12];
      this.matrix[9] = b0 * _src[1] + b1 * _src[5] + b2 * _src[9] + b3 * _src[13];
      this.matrix[10] = b0 * _src[2] + b1 * _src[6] + b2 * _src[10] + b3 * _src[14];
      this.matrix[11] = b0 * _src[3] + b1 * _src[7] + b2 * _src[11] + b3 * _src[15];
      b0 = this.matrix[12];
      b1 = this.matrix[13];
      b2 = this.matrix[14];
      b3 = this.matrix[15];
      this.matrix[12] = b0 * _src[0] + b1 * _src[4] + b2 * _src[8] + b3 * _src[12];
      this.matrix[13] = b0 * _src[1] + b1 * _src[5] + b2 * _src[9] + b3 * _src[13];
      this.matrix[14] = b0 * _src[2] + b1 * _src[6] + b2 * _src[10] + b3 * _src[14];
      this.matrix[15] = b0 * _src[3] + b1 * _src[7] + b2 * _src[11] + b3 * _src[15];
      return this;
    }
    /**
    * @param {p5.Matrix|Float32Array|Number[]} multMatrix The matrix
    *                                                we want to multiply by
    * @private
    * @chainable
    */
    #multNxN(multMatrix) {
      if (multMatrix.length !== this.matrix.length) throw new Error("Matrices must be of the same dimension to multiply.");
      const result = new GLMAT_ARRAY_TYPE2(this.matrix.length).fill(0);
      for (let i = 0; i < this.#sqDimention; i++) for (let j = 0; j < this.#sqDimention; j++) for (let k = 0; k < this.#sqDimention; k++) result[i * this.#sqDimention + j] += this.matrix[i * this.#sqDimention + k] * multMatrix[k * this.#sqDimention + j];
      this.matrix = result;
      return this;
    }
    /**
    * This function is only for 3x3 matrices.
    * multiply two mat3s. It is an operation to multiply the 3x3 matrix of
    * the argument from the right. Arguments can be a 3x3 p5.Matrix,
    * a Float32Array of length 9, or a javascript array of length 9.
    * In addition, it can also be done by enumerating 9 numbers.
    *
    * @param {p5.Matrix|Float32Array|Number[]} multMatrix The matrix
    *                                                we want to multiply by
    * @private
    * @chainable
    */
    #mult3x3(_src) {
      let b0 = this.mat3[0];
      let b1 = this.mat3[1];
      let b2 = this.mat3[2];
      this.mat3[0] = b0 * _src[0] + b1 * _src[3] + b2 * _src[6];
      this.mat3[1] = b0 * _src[1] + b1 * _src[4] + b2 * _src[7];
      this.mat3[2] = b0 * _src[2] + b1 * _src[5] + b2 * _src[8];
      b0 = this.mat3[3];
      b1 = this.mat3[4];
      b2 = this.mat3[5];
      this.mat3[3] = b0 * _src[0] + b1 * _src[3] + b2 * _src[6];
      this.mat3[4] = b0 * _src[1] + b1 * _src[4] + b2 * _src[7];
      this.mat3[5] = b0 * _src[2] + b1 * _src[5] + b2 * _src[8];
      b0 = this.mat3[6];
      b1 = this.mat3[7];
      b2 = this.mat3[8];
      this.mat3[6] = b0 * _src[0] + b1 * _src[3] + b2 * _src[6];
      this.mat3[7] = b0 * _src[1] + b1 * _src[4] + b2 * _src[7];
      this.mat3[8] = b0 * _src[2] + b1 * _src[5] + b2 * _src[8];
      return this;
    }
    /**
    * Transposes a square matrix in place.
    * This method swaps the rows and columns of the matrix, effectively flipping it over its diagonal.
    *
    * @private
    * @returns {Matrix} The current instance of the Matrix, with the transposed values.
    */
    #transposeNxN() {
      const n = this.#sqDimention;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) this.matrix[i * n + j] = this.matrix[j * n + i];
      return this;
    }
    /**
    * transpose according to a given matrix
    * @param  {p5.Matrix|Float32Array|Number[]} a  the matrix to be
    *                                               based on to transpose
    * @private
    * @chainable
    */
    #transpose4x4(a) {
      console.log("====> 4x4");
      let a01, a02, a03, a12, a13, a23;
      if (a instanceof Matrix2) {
        a01 = a.matrix[1];
        a02 = a.matrix[2];
        a03 = a.matrix[3];
        a12 = a.matrix[6];
        a13 = a.matrix[7];
        a23 = a.matrix[11];
        this.matrix[0] = a.matrix[0];
        this.matrix[1] = a.matrix[4];
        this.matrix[2] = a.matrix[8];
        this.matrix[3] = a.matrix[12];
        this.matrix[4] = a01;
        this.matrix[5] = a.matrix[5];
        this.matrix[6] = a.matrix[9];
        this.matrix[7] = a.matrix[13];
        this.matrix[8] = a02;
        this.matrix[9] = a12;
        this.matrix[10] = a.matrix[10];
        this.matrix[11] = a.matrix[14];
        this.matrix[12] = a03;
        this.matrix[13] = a13;
        this.matrix[14] = a23;
        this.matrix[15] = a.matrix[15];
      } else if (isMatrixArray2(a)) {
        a01 = a[1];
        a02 = a[2];
        a03 = a[3];
        a12 = a[6];
        a13 = a[7];
        a23 = a[11];
        this.matrix[0] = a[0];
        this.matrix[1] = a[4];
        this.matrix[2] = a[8];
        this.matrix[3] = a[12];
        this.matrix[4] = a01;
        this.matrix[5] = a[5];
        this.matrix[6] = a[9];
        this.matrix[7] = a[13];
        this.matrix[8] = a02;
        this.matrix[9] = a12;
        this.matrix[10] = a[10];
        this.matrix[11] = a[14];
        this.matrix[12] = a03;
        this.matrix[13] = a13;
        this.matrix[14] = a23;
        this.matrix[15] = a[15];
      }
      return this;
    }
    /**
    * This function is only for 3x3 matrices.
    * transposes a 3×3 p5.Matrix by a mat3
    * If there is an array of arguments, the matrix obtained by transposing
    * the 3x3 matrix generated based on that array is set.
    * If no arguments, it transposes itself and returns it.
    *
    * @param  {Number[]} mat3 1-dimensional array
    * @private
    * @chainable
    */
    #transpose3x3(mat3) {
      if (mat3 instanceof Matrix2) mat3 = mat3.mat3;
      else if (mat3 === void 0) mat3 = this.mat3;
      const a01 = mat3[1];
      const a02 = mat3[2];
      const a12 = mat3[5];
      this.mat3[0] = mat3[0];
      this.mat3[1] = mat3[3];
      this.mat3[2] = mat3[6];
      this.mat3[3] = a01;
      this.mat3[4] = mat3[4];
      this.mat3[5] = mat3[7];
      this.mat3[6] = a02;
      this.mat3[7] = a12;
      this.mat3[8] = mat3[8];
      return this;
    }
    /**
    * Only 4x4 becasuse determinant is only 4x4 currently
    * invert  matrix according to a give matrix
    * @param  {p5.Matrix|Float32Array|Number[]} a   the matrix to be
    *                                                based on to invert
    * @private
    * @chainable
    */
    #invert4x4(a) {
      let a00, a01, a02, a03, a10, a11, a12, a13;
      let a20, a21, a22, a23, a30, a31, a32, a33;
      if (a instanceof Matrix2) {
        a00 = a.matrix[0];
        a01 = a.matrix[1];
        a02 = a.matrix[2];
        a03 = a.matrix[3];
        a10 = a.matrix[4];
        a11 = a.matrix[5];
        a12 = a.matrix[6];
        a13 = a.matrix[7];
        a20 = a.matrix[8];
        a21 = a.matrix[9];
        a22 = a.matrix[10];
        a23 = a.matrix[11];
        a30 = a.matrix[12];
        a31 = a.matrix[13];
        a32 = a.matrix[14];
        a33 = a.matrix[15];
      } else if (isMatrixArray2(a)) {
        a00 = a[0];
        a01 = a[1];
        a02 = a[2];
        a03 = a[3];
        a10 = a[4];
        a11 = a[5];
        a12 = a[6];
        a13 = a[7];
        a20 = a[8];
        a21 = a[9];
        a22 = a[10];
        a23 = a[11];
        a30 = a[12];
        a31 = a[13];
        a32 = a[14];
        a33 = a[15];
      }
      const b00 = a00 * a11 - a01 * a10;
      const b01 = a00 * a12 - a02 * a10;
      const b02 = a00 * a13 - a03 * a10;
      const b03 = a01 * a12 - a02 * a11;
      const b04 = a01 * a13 - a03 * a11;
      const b05 = a02 * a13 - a03 * a12;
      const b06 = a20 * a31 - a21 * a30;
      const b07 = a20 * a32 - a22 * a30;
      const b08 = a20 * a33 - a23 * a30;
      const b09 = a21 * a32 - a22 * a31;
      const b10 = a21 * a33 - a23 * a31;
      const b11 = a22 * a33 - a23 * a32;
      let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
      if (!det) return null;
      det = 1 / det;
      this.matrix[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
      this.matrix[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
      this.matrix[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
      this.matrix[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
      this.matrix[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
      this.matrix[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
      this.matrix[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
      this.matrix[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
      this.matrix[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
      this.matrix[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
      this.matrix[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
      this.matrix[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
      this.matrix[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
      this.matrix[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
      this.matrix[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
      this.matrix[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
      return this;
    }
    /**
    * Inverts a 3×3 matrix
    * @chainable
    * @private
    */
    #invert3x3() {
      const a00 = this.mat3[0];
      const a01 = this.mat3[1];
      const a02 = this.mat3[2];
      const a10 = this.mat3[3];
      const a11 = this.mat3[4];
      const a12 = this.mat3[5];
      const a20 = this.mat3[6];
      const a21 = this.mat3[7];
      const a22 = this.mat3[8];
      const b01 = a22 * a11 - a12 * a21;
      const b11 = -a22 * a10 + a12 * a20;
      const b21 = a21 * a10 - a11 * a20;
      let det = a00 * b01 + a01 * b11 + a02 * b21;
      if (!det) return null;
      det = 1 / det;
      this.mat3[0] = b01 * det;
      this.mat3[1] = (-a22 * a01 + a02 * a21) * det;
      this.mat3[2] = (a12 * a01 - a02 * a11) * det;
      this.mat3[3] = b11 * det;
      this.mat3[4] = (a22 * a00 - a02 * a20) * det;
      this.mat3[5] = (-a12 * a00 + a02 * a10) * det;
      this.mat3[6] = b21 * det;
      this.mat3[7] = (-a21 * a00 + a01 * a20) * det;
      this.mat3[8] = (a11 * a00 - a01 * a10) * det;
      return this;
    }
    /**
    * inspired by Toji's mat4 determinant
    * @return {Number} Determinant of our 4×4 matrix
    * @private
    */
    #determinant4x4() {
      if (this.#sqDimention !== 4) throw new Error("Determinant is only implemented for 4x4 matrices. We are working on it.");
      const d00 = this.matrix[0] * this.matrix[5] - this.matrix[1] * this.matrix[4], d01 = this.matrix[0] * this.matrix[6] - this.matrix[2] * this.matrix[4], d02 = this.matrix[0] * this.matrix[7] - this.matrix[3] * this.matrix[4], d03 = this.matrix[1] * this.matrix[6] - this.matrix[2] * this.matrix[5], d04 = this.matrix[1] * this.matrix[7] - this.matrix[3] * this.matrix[5], d05 = this.matrix[2] * this.matrix[7] - this.matrix[3] * this.matrix[6], d06 = this.matrix[8] * this.matrix[13] - this.matrix[9] * this.matrix[12], d07 = this.matrix[8] * this.matrix[14] - this.matrix[10] * this.matrix[12], d08 = this.matrix[8] * this.matrix[15] - this.matrix[11] * this.matrix[12], d09 = this.matrix[9] * this.matrix[14] - this.matrix[10] * this.matrix[13], d10 = this.matrix[9] * this.matrix[15] - this.matrix[11] * this.matrix[13];
      return d00 * (this.matrix[10] * this.matrix[15] - this.matrix[11] * this.matrix[14]) - d01 * d10 + d02 * d09 + d03 * d08 - d04 * d07 + d05 * d06;
    }
  };

  // node_modules/p5/dist/math/p5.Matrix.js
  function matrix(p52, fn) {
    Matrix.prototype._friendlyError = p52._friendlyError;
    p52.Matrix = Matrix;
  }
  if (typeof p5 !== "undefined") matrix(p5, p5.prototype);

  // ../../node_modules/.deno/earcut@3.0.2/node_modules/earcut/src/earcut.js
  function earcut(data, holeIndices, dim = 2) {
    const hasHoles = holeIndices && holeIndices.length;
    const outerLen = hasHoles ? holeIndices[0] * dim : data.length;
    let outerNode = linkedList(data, 0, outerLen, dim, true);
    const triangles = [];
    if (!outerNode || outerNode.next === outerNode.prev) return triangles;
    let minX, minY, invSize;
    if (hasHoles) outerNode = eliminateHoles(data, holeIndices, outerNode, dim);
    if (data.length > 80 * dim) {
      minX = data[0];
      minY = data[1];
      let maxX = minX;
      let maxY = minY;
      for (let i = dim; i < outerLen; i += dim) {
        const x = data[i];
        const y = data[i + 1];
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
      invSize = Math.max(maxX - minX, maxY - minY);
      invSize = invSize !== 0 ? 32767 / invSize : 0;
    }
    earcutLinked(outerNode, triangles, dim, minX, minY, invSize, 0);
    return triangles;
  }
  function linkedList(data, start, end, dim, clockwise) {
    let last;
    if (clockwise === signedArea(data, start, end, dim) > 0) {
      for (let i = start; i < end; i += dim) last = insertNode(i / dim | 0, data[i], data[i + 1], last);
    } else {
      for (let i = end - dim; i >= start; i -= dim) last = insertNode(i / dim | 0, data[i], data[i + 1], last);
    }
    if (last && equals(last, last.next)) {
      removeNode(last);
      last = last.next;
    }
    return last;
  }
  function filterPoints(start, end) {
    if (!start) return start;
    if (!end) end = start;
    let p2 = start, again;
    do {
      again = false;
      if (!p2.steiner && (equals(p2, p2.next) || area(p2.prev, p2, p2.next) === 0)) {
        removeNode(p2);
        p2 = end = p2.prev;
        if (p2 === p2.next) break;
        again = true;
      } else {
        p2 = p2.next;
      }
    } while (again || p2 !== end);
    return end;
  }
  function earcutLinked(ear, triangles, dim, minX, minY, invSize, pass) {
    if (!ear) return;
    if (!pass && invSize) indexCurve(ear, minX, minY, invSize);
    let stop = ear;
    while (ear.prev !== ear.next) {
      const prev = ear.prev;
      const next = ear.next;
      if (invSize ? isEarHashed(ear, minX, minY, invSize) : isEar(ear)) {
        triangles.push(prev.i, ear.i, next.i);
        removeNode(ear);
        ear = next.next;
        stop = next.next;
        continue;
      }
      ear = next;
      if (ear === stop) {
        if (!pass) {
          earcutLinked(filterPoints(ear), triangles, dim, minX, minY, invSize, 1);
        } else if (pass === 1) {
          ear = cureLocalIntersections(filterPoints(ear), triangles);
          earcutLinked(ear, triangles, dim, minX, minY, invSize, 2);
        } else if (pass === 2) {
          splitEarcut(ear, triangles, dim, minX, minY, invSize);
        }
        break;
      }
    }
  }
  function isEar(ear) {
    const a = ear.prev, b = ear, c = ear.next;
    if (area(a, b, c) >= 0) return false;
    const ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y;
    const x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy);
    let p2 = c.next;
    while (p2 !== a) {
      if (p2.x >= x0 && p2.x <= x1 && p2.y >= y0 && p2.y <= y1 && pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, p2.x, p2.y) && area(p2.prev, p2, p2.next) >= 0) return false;
      p2 = p2.next;
    }
    return true;
  }
  function isEarHashed(ear, minX, minY, invSize) {
    const a = ear.prev, b = ear, c = ear.next;
    if (area(a, b, c) >= 0) return false;
    const ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y;
    const x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy);
    const minZ = zOrder(x0, y0, minX, minY, invSize), maxZ = zOrder(x1, y1, minX, minY, invSize);
    let p2 = ear.prevZ, n = ear.nextZ;
    while (p2 && p2.z >= minZ && n && n.z <= maxZ) {
      if (p2.x >= x0 && p2.x <= x1 && p2.y >= y0 && p2.y <= y1 && p2 !== a && p2 !== c && pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, p2.x, p2.y) && area(p2.prev, p2, p2.next) >= 0) return false;
      p2 = p2.prevZ;
      if (n.x >= x0 && n.x <= x1 && n.y >= y0 && n.y <= y1 && n !== a && n !== c && pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, n.x, n.y) && area(n.prev, n, n.next) >= 0) return false;
      n = n.nextZ;
    }
    while (p2 && p2.z >= minZ) {
      if (p2.x >= x0 && p2.x <= x1 && p2.y >= y0 && p2.y <= y1 && p2 !== a && p2 !== c && pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, p2.x, p2.y) && area(p2.prev, p2, p2.next) >= 0) return false;
      p2 = p2.prevZ;
    }
    while (n && n.z <= maxZ) {
      if (n.x >= x0 && n.x <= x1 && n.y >= y0 && n.y <= y1 && n !== a && n !== c && pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, n.x, n.y) && area(n.prev, n, n.next) >= 0) return false;
      n = n.nextZ;
    }
    return true;
  }
  function cureLocalIntersections(start, triangles) {
    let p2 = start;
    do {
      const a = p2.prev, b = p2.next.next;
      if (!equals(a, b) && intersects(a, p2, p2.next, b) && locallyInside(a, b) && locallyInside(b, a)) {
        triangles.push(a.i, p2.i, b.i);
        removeNode(p2);
        removeNode(p2.next);
        p2 = start = b;
      }
      p2 = p2.next;
    } while (p2 !== start);
    return filterPoints(p2);
  }
  function splitEarcut(start, triangles, dim, minX, minY, invSize) {
    let a = start;
    do {
      let b = a.next.next;
      while (b !== a.prev) {
        if (a.i !== b.i && isValidDiagonal(a, b)) {
          let c = splitPolygon(a, b);
          a = filterPoints(a, a.next);
          c = filterPoints(c, c.next);
          earcutLinked(a, triangles, dim, minX, minY, invSize, 0);
          earcutLinked(c, triangles, dim, minX, minY, invSize, 0);
          return;
        }
        b = b.next;
      }
      a = a.next;
    } while (a !== start);
  }
  function eliminateHoles(data, holeIndices, outerNode, dim) {
    const queue = [];
    for (let i = 0, len = holeIndices.length; i < len; i++) {
      const start = holeIndices[i] * dim;
      const end = i < len - 1 ? holeIndices[i + 1] * dim : data.length;
      const list = linkedList(data, start, end, dim, false);
      if (list === list.next) list.steiner = true;
      queue.push(getLeftmost(list));
    }
    queue.sort(compareXYSlope);
    for (let i = 0; i < queue.length; i++) {
      outerNode = eliminateHole(queue[i], outerNode);
    }
    return outerNode;
  }
  function compareXYSlope(a, b) {
    let result = a.x - b.x;
    if (result === 0) {
      result = a.y - b.y;
      if (result === 0) {
        const aSlope = (a.next.y - a.y) / (a.next.x - a.x);
        const bSlope = (b.next.y - b.y) / (b.next.x - b.x);
        result = aSlope - bSlope;
      }
    }
    return result;
  }
  function eliminateHole(hole, outerNode) {
    const bridge = findHoleBridge(hole, outerNode);
    if (!bridge) {
      return outerNode;
    }
    const bridgeReverse = splitPolygon(bridge, hole);
    filterPoints(bridgeReverse, bridgeReverse.next);
    return filterPoints(bridge, bridge.next);
  }
  function findHoleBridge(hole, outerNode) {
    let p2 = outerNode;
    const hx = hole.x;
    const hy = hole.y;
    let qx = -Infinity;
    let m;
    if (equals(hole, p2)) return p2;
    do {
      if (equals(hole, p2.next)) return p2.next;
      else if (hy <= p2.y && hy >= p2.next.y && p2.next.y !== p2.y) {
        const x = p2.x + (hy - p2.y) * (p2.next.x - p2.x) / (p2.next.y - p2.y);
        if (x <= hx && x > qx) {
          qx = x;
          m = p2.x < p2.next.x ? p2 : p2.next;
          if (x === hx) return m;
        }
      }
      p2 = p2.next;
    } while (p2 !== outerNode);
    if (!m) return null;
    const stop = m;
    const mx = m.x;
    const my = m.y;
    let tanMin = Infinity;
    p2 = m;
    do {
      if (hx >= p2.x && p2.x >= mx && hx !== p2.x && pointInTriangle(hy < my ? hx : qx, hy, mx, my, hy < my ? qx : hx, hy, p2.x, p2.y)) {
        const tan = Math.abs(hy - p2.y) / (hx - p2.x);
        if (locallyInside(p2, hole) && (tan < tanMin || tan === tanMin && (p2.x > m.x || p2.x === m.x && sectorContainsSector(m, p2)))) {
          m = p2;
          tanMin = tan;
        }
      }
      p2 = p2.next;
    } while (p2 !== stop);
    return m;
  }
  function sectorContainsSector(m, p2) {
    return area(m.prev, m, p2.prev) < 0 && area(p2.next, m, m.next) < 0;
  }
  function indexCurve(start, minX, minY, invSize) {
    let p2 = start;
    do {
      if (p2.z === 0) p2.z = zOrder(p2.x, p2.y, minX, minY, invSize);
      p2.prevZ = p2.prev;
      p2.nextZ = p2.next;
      p2 = p2.next;
    } while (p2 !== start);
    p2.prevZ.nextZ = null;
    p2.prevZ = null;
    sortLinked(p2);
  }
  function sortLinked(list) {
    let numMerges;
    let inSize = 1;
    do {
      let p2 = list;
      let e;
      list = null;
      let tail = null;
      numMerges = 0;
      while (p2) {
        numMerges++;
        let q = p2;
        let pSize = 0;
        for (let i = 0; i < inSize; i++) {
          pSize++;
          q = q.nextZ;
          if (!q) break;
        }
        let qSize = inSize;
        while (pSize > 0 || qSize > 0 && q) {
          if (pSize !== 0 && (qSize === 0 || !q || p2.z <= q.z)) {
            e = p2;
            p2 = p2.nextZ;
            pSize--;
          } else {
            e = q;
            q = q.nextZ;
            qSize--;
          }
          if (tail) tail.nextZ = e;
          else list = e;
          e.prevZ = tail;
          tail = e;
        }
        p2 = q;
      }
      tail.nextZ = null;
      inSize *= 2;
    } while (numMerges > 1);
    return list;
  }
  function zOrder(x, y, minX, minY, invSize) {
    x = (x - minX) * invSize | 0;
    y = (y - minY) * invSize | 0;
    x = (x | x << 8) & 16711935;
    x = (x | x << 4) & 252645135;
    x = (x | x << 2) & 858993459;
    x = (x | x << 1) & 1431655765;
    y = (y | y << 8) & 16711935;
    y = (y | y << 4) & 252645135;
    y = (y | y << 2) & 858993459;
    y = (y | y << 1) & 1431655765;
    return x | y << 1;
  }
  function getLeftmost(start) {
    let p2 = start, leftmost = start;
    do {
      if (p2.x < leftmost.x || p2.x === leftmost.x && p2.y < leftmost.y) leftmost = p2;
      p2 = p2.next;
    } while (p2 !== start);
    return leftmost;
  }
  function pointInTriangle(ax, ay, bx, by, cx, cy, px, py) {
    return (cx - px) * (ay - py) >= (ax - px) * (cy - py) && (ax - px) * (by - py) >= (bx - px) * (ay - py) && (bx - px) * (cy - py) >= (cx - px) * (by - py);
  }
  function pointInTriangleExceptFirst(ax, ay, bx, by, cx, cy, px, py) {
    return !(ax === px && ay === py) && pointInTriangle(ax, ay, bx, by, cx, cy, px, py);
  }
  function isValidDiagonal(a, b) {
    return a.next.i !== b.i && a.prev.i !== b.i && !intersectsPolygon(a, b) && // doesn't intersect other edges
    (locallyInside(a, b) && locallyInside(b, a) && middleInside(a, b) && // locally visible
    (area(a.prev, a, b.prev) || area(a, b.prev, b)) || // does not create opposite-facing sectors
    equals(a, b) && area(a.prev, a, a.next) > 0 && area(b.prev, b, b.next) > 0);
  }
  function area(p2, q, r) {
    return (q.y - p2.y) * (r.x - q.x) - (q.x - p2.x) * (r.y - q.y);
  }
  function equals(p1, p2) {
    return p1.x === p2.x && p1.y === p2.y;
  }
  function intersects(p1, q1, p2, q2) {
    const o1 = sign(area(p1, q1, p2));
    const o2 = sign(area(p1, q1, q2));
    const o3 = sign(area(p2, q2, p1));
    const o4 = sign(area(p2, q2, q1));
    if (o1 !== o2 && o3 !== o4) return true;
    if (o1 === 0 && onSegment(p1, p2, q1)) return true;
    if (o2 === 0 && onSegment(p1, q2, q1)) return true;
    if (o3 === 0 && onSegment(p2, p1, q2)) return true;
    if (o4 === 0 && onSegment(p2, q1, q2)) return true;
    return false;
  }
  function onSegment(p2, q, r) {
    return q.x <= Math.max(p2.x, r.x) && q.x >= Math.min(p2.x, r.x) && q.y <= Math.max(p2.y, r.y) && q.y >= Math.min(p2.y, r.y);
  }
  function sign(num) {
    return num > 0 ? 1 : num < 0 ? -1 : 0;
  }
  function intersectsPolygon(a, b) {
    let p2 = a;
    do {
      if (p2.i !== a.i && p2.next.i !== a.i && p2.i !== b.i && p2.next.i !== b.i && intersects(p2, p2.next, a, b)) return true;
      p2 = p2.next;
    } while (p2 !== a);
    return false;
  }
  function locallyInside(a, b) {
    return area(a.prev, a, a.next) < 0 ? area(a, b, a.next) >= 0 && area(a, a.prev, b) >= 0 : area(a, b, a.prev) < 0 || area(a, a.next, b) < 0;
  }
  function middleInside(a, b) {
    let p2 = a;
    let inside = false;
    const px = (a.x + b.x) / 2;
    const py = (a.y + b.y) / 2;
    do {
      if (p2.y > py !== p2.next.y > py && p2.next.y !== p2.y && px < (p2.next.x - p2.x) * (py - p2.y) / (p2.next.y - p2.y) + p2.x)
        inside = !inside;
      p2 = p2.next;
    } while (p2 !== a);
    return inside;
  }
  function splitPolygon(a, b) {
    const a2 = createNode(a.i, a.x, a.y), b2 = createNode(b.i, b.x, b.y), an = a.next, bp = b.prev;
    a.next = b;
    b.prev = a;
    a2.next = an;
    an.prev = a2;
    b2.next = a2;
    a2.prev = b2;
    bp.next = b2;
    b2.prev = bp;
    return b2;
  }
  function insertNode(i, x, y, last) {
    const p2 = createNode(i, x, y);
    if (!last) {
      p2.prev = p2;
      p2.next = p2;
    } else {
      p2.next = last.next;
      p2.prev = last;
      last.next.prev = p2;
      last.next = p2;
    }
    return p2;
  }
  function removeNode(p2) {
    p2.next.prev = p2.prev;
    p2.prev.next = p2.next;
    if (p2.prevZ) p2.prevZ.nextZ = p2.nextZ;
    if (p2.nextZ) p2.nextZ.prevZ = p2.prevZ;
  }
  function createNode(i, x, y) {
    return {
      i,
      // vertex index in coordinates array
      x,
      y,
      // vertex coordinates
      prev: null,
      // previous and next vertex nodes in a polygon ring
      next: null,
      z: 0,
      // z-order curve value
      prevZ: null,
      // previous and next nodes in z-order
      nextZ: null,
      steiner: false
      // indicates whether this is a steiner point
    };
  }
  function signedArea(data, start, end, dim) {
    let sum = 0;
    for (let i = start, j = end - dim; i < end; i += dim) {
      sum += (data[j] - data[i]) * (data[i + 1] + data[j + 1]);
      j = i;
    }
    return sum;
  }

  // ../../apps/deno-notebooks/tools/p5gpu_text/atlas.ts
  var GlyphAtlas = class {
    device;
    queue;
    format = "r8unorm";
    sampler;
    texture;
    version = 1;
    size;
    maxSize;
    maxEntries;
    /**
     * @deprecated No longer used. LRU eviction is always active.
     * Kept for API compatibility; reads/writes are ignored internally.
     */
    dynamicScratchMode;
    _padding;
    _inkAlphaThreshold = 128;
    _cursorX = 0;
    _cursorY = 0;
    _rowHeight = 0;
    _frameId = 0;
    _clearNextFrame = false;
    _needsGrowNextFrame = false;
    _evictionThreshold;
    _entries = /* @__PURE__ */ new Map();
    _pendingTextureDestroys = [];
    _stats = {
      hits: 0,
      misses: 0,
      uploads: 0,
      bytesUploaded: 0,
      grows: 0,
      clears: 0,
      evictions: 0
    };
    constructor(device2, queue, options = {}) {
      this.device = device2;
      this.queue = queue;
      this.size = Math.max(64, options.initialSize ?? 512);
      this.maxSize = Math.max(this.size, options.maxSize ?? 4096);
      this.maxEntries = Math.max(64, options.maxEntries ?? 8192);
      this.dynamicScratchMode = options.dynamicScratchMode ?? false;
      this._padding = Math.max(0, options.padding ?? 1);
      this._evictionThreshold = Math.max(1, options.evictionThreshold ?? 3);
      this.texture = this._createTexture(this.size);
      this.sampler = this.device.createSampler({
        addressModeU: "clamp-to-edge",
        addressModeV: "clamp-to-edge",
        magFilter: "linear",
        minFilter: "linear",
        mipmapFilter: "linear"
      });
    }
    beginFrame() {
      this._frameId += 1;
      this._stats = {
        hits: 0,
        misses: 0,
        uploads: 0,
        bytesUploaded: 0,
        grows: 0,
        clears: 0,
        evictions: 0
      };
      if (this._needsGrowNextFrame) {
        if (this._growTexture()) {
        }
        this._needsGrowNextFrame = false;
      }
      if (this._clearNextFrame) {
        this._clearAtlas();
        this._clearNextFrame = false;
        this._stats.clears += 1;
        return;
      }
      const staleThreshold = this._frameId - this._evictionThreshold;
      let evicted = 0;
      for (const [key, entry] of this._entries) {
        if (entry.lastUsedFrame < staleThreshold) {
          this._entries.delete(key);
          evicted++;
        }
      }
      this._stats.evictions = evicted;
      if (evicted > 0) {
        this._clearAtlas();
        this._stats.clears += 1;
      }
    }
    get entries() {
      return this._entries;
    }
    takeFrameStats() {
      return { ...this._stats };
    }
    textureView() {
      return this.texture.createView();
    }
    ensureGlyph(key, engine) {
      const existing = this._entries.get(key);
      if (existing) {
        existing.lastUsedFrame = this._frameId;
        this._stats.hits += 1;
        return existing;
      }
      this._stats.misses += 1;
      if (this._entries.size >= this.maxEntries) {
        this._clearNextFrame = true;
        return null;
      }
      const raster = engine.rasterizeGlyph(key);
      if (!raster || raster.width === 0 || raster.height === 0) {
        return null;
      }
      if (!this._glyphFitsInCurrentSize(raster)) {
        this._needsGrowNextFrame = true;
        return null;
      }
      const slot = this._allocate(raster.width, raster.height);
      if (!slot) {
        this._needsGrowNextFrame = true;
        return null;
      }
      this._upload(slot.x, slot.y, raster);
      const ink = this._computeInkXRange(raster);
      const inv = 1 / this.size;
      const entry = {
        key,
        x: slot.x,
        y: slot.y,
        width: raster.width,
        height: raster.height,
        inkX0: ink.x0,
        inkX1: ink.x1,
        left: raster.left,
        top: raster.top,
        u0: slot.x * inv,
        v0: slot.y * inv,
        u1: (slot.x + raster.width) * inv,
        v1: (slot.y + raster.height) * inv,
        lastUsedFrame: this._frameId
      };
      this._entries.set(key, entry);
      return entry;
    }
    clear() {
      this._clearAtlas();
    }
    dispose() {
      try {
        this.texture.destroy();
      } catch {
      }
      for (const pending2 of this._pendingTextureDestroys) {
        void pending2.catch(() => {
        });
      }
      this._pendingTextureDestroys.length = 0;
      this._entries.clear();
    }
    _createTexture(size) {
      const texture = this.device.createTexture({
        size: { width: size, height: size, depthOrArrayLayers: 1 },
        format: this.format,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC
      });
      this._zeroTexture(texture, size);
      return texture;
    }
    /**
     * Check whether the raster fits within the current texture dimensions.
     * Does NOT attempt to grow -- caller must handle the failure.
     */
    _glyphFitsInCurrentSize(raster) {
      return raster.width + this._padding <= this.size && raster.height + this._padding <= this.size;
    }
    _growTexture() {
      if (this.size >= this.maxSize) {
        return false;
      }
      const prevTexture = this.texture;
      const prevSize = this.size;
      const nextSize = Math.min(this.maxSize, this.size * 2);
      const nextTexture = this._createTexture(nextSize);
      const encoder = this.device.createCommandEncoder();
      encoder.copyTextureToTexture(
        { texture: prevTexture },
        { texture: nextTexture },
        { width: prevSize, height: prevSize, depthOrArrayLayers: 1 }
      );
      this.queue.submit([encoder.finish()]);
      this._deferTextureDestroy(prevTexture);
      this.size = nextSize;
      this.texture = nextTexture;
      const inv = 1 / this.size;
      for (const entry of this._entries.values()) {
        entry.u0 = entry.x * inv;
        entry.v0 = entry.y * inv;
        entry.u1 = (entry.x + entry.width) * inv;
        entry.v1 = (entry.y + entry.height) * inv;
      }
      this.version += 1;
      this._stats.grows += 1;
      return true;
    }
    _clearAtlas() {
      this._entries.clear();
      this._cursorX = 0;
      this._cursorY = 0;
      this._rowHeight = 0;
      this._zeroTexture(this.texture, this.size);
      this.version += 1;
    }
    _zeroTexture(texture, size) {
      const zeros = new Uint8Array(size * size);
      this.queue.writeTexture(
        { texture, origin: { x: 0, y: 0, z: 0 } },
        zeros,
        {
          offset: 0,
          bytesPerRow: size,
          rowsPerImage: size
        },
        {
          width: size,
          height: size,
          depthOrArrayLayers: 1
        }
      );
    }
    _allocate(width2, height2) {
      const paddedW = width2 + this._padding;
      const paddedH = height2 + this._padding;
      if (paddedW > this.size || paddedH > this.size) {
        return null;
      }
      if (this._cursorX + paddedW > this.size) {
        this._cursorX = 0;
        this._cursorY += this._rowHeight;
        this._rowHeight = 0;
      }
      if (this._cursorY + paddedH > this.size) {
        return null;
      }
      const out = { x: this._cursorX, y: this._cursorY };
      this._cursorX += paddedW;
      this._rowHeight = Math.max(this._rowHeight, paddedH);
      return out;
    }
    _upload(x, y, raster) {
      const upload = new Uint8Array(raster.pixels);
      this.queue.writeTexture(
        {
          texture: this.texture,
          origin: { x, y, z: 0 }
        },
        upload,
        {
          offset: 0,
          bytesPerRow: raster.width,
          rowsPerImage: raster.height
        },
        {
          width: raster.width,
          height: raster.height,
          depthOrArrayLayers: 1
        }
      );
      this._stats.uploads += 1;
      this._stats.bytesUploaded += upload.length;
    }
    _computeInkXRange(raster) {
      const { width: width2, height: height2, pixels } = raster;
      if (width2 <= 0 || height2 <= 0 || pixels.length === 0) {
        return { x0: 0, x1: width2 };
      }
      let minX = width2;
      let maxX = -1;
      const threshold = this._inkAlphaThreshold;
      for (let y = 0; y < height2; y++) {
        const row = y * width2;
        for (let x = 0; x < width2; x++) {
          if ((pixels[row + x] ?? 0) >= threshold) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
          }
        }
      }
      if (maxX < minX) {
        return { x0: 0, x1: width2 };
      }
      return { x0: minX, x1: maxX + 1 };
    }
    _deferTextureDestroy(texture) {
      const queue = this.queue;
      if (typeof queue.onSubmittedWorkDone === "function") {
        const pending2 = queue.onSubmittedWorkDone().catch(() => {
        }).then(() => {
          try {
            texture.destroy();
          } catch {
          }
        });
        this._pendingTextureDestroys.push(pending2);
        if (this._pendingTextureDestroys.length > 24) {
          this._pendingTextureDestroys = this._pendingTextureDestroys.slice(-12);
        }
        return;
      }
      this._pendingTextureDestroys.push(Promise.resolve());
    }
  };

  // ../../apps/deno-notebooks/tools/p5gpu_renderer.ts
  var EPS = 1e-6;
  var CURVE_TOLERANCE = 0.5;
  var CURVE_MIN_SEGMENTS = 2;
  var CURVE_MAX_SEGMENTS = 64;
  var ENABLE_STENCIL_STROKES = true;
  var ENABLE_STENCIL_FILLS = true;
  var STENCIL_STROKE_SEGMENT_THRESHOLD = 64;
  var STENCIL_FILL_SEGMENT_THRESHOLD = 64;
  var STENCIL_TEXTURE_FORMAT = "depth24plus-stencil8";
  var GEOM_FLOATS_PER_VERTEX = 6;
  var GEOM_BYTES_PER_VERTEX = GEOM_FLOATS_PER_VERTEX * 4;
  var TEXT_FLOATS_PER_VERTEX = 8;
  var TEXT_BYTES_PER_VERTEX = TEXT_FLOATS_PER_VERTEX * 4;
  var P5_CONST = {
    CORNER: 0,
    CORNERS: 1,
    CENTER: 2,
    RADIUS: 3,
    LEFT: "left",
    RIGHT: "right",
    TOP: "top",
    BOTTOM: "bottom",
    BASELINE: "alphabetic",
    NORMAL: "normal",
    ITALIC: "italic",
    BOLD: "bold",
    BOLDITALIC: "bold italic",
    WORD: "WORD",
    CHAR: "CHAR",
    ROUND: 10,
    SQUARE: 11,
    PROJECT: 12,
    MITER: 13,
    BEVEL: 14,
    CLOSE: 20,
    POINTS: 30,
    LINES: 31,
    TRIANGLES: 32,
    TRIANGLE_FAN: 33,
    TRIANGLE_STRIP: 34,
    QUADS: 35,
    QUAD_STRIP: 36,
    OPEN: 40,
    CHORD: 41,
    PIE: 42,
    RGB: 50,
    HSB: 51,
    HSL: 52,
    BLEND: 60,
    ADD: 61,
    DARKEST: 62,
    LIGHTEST: 63,
    DIFFERENCE: 64,
    EXCLUSION: 65,
    MULTIPLY: 66,
    SCREEN: 67,
    REPLACE: 68,
    REMOVE: 69,
    OVERLAY: 70,
    HARD_LIGHT: 71,
    SOFT_LIGHT: 72,
    DODGE: 73,
    BURN: 74
  };
  function clamp(value, min = 0, max = 1) {
    return Math.max(min, Math.min(max, value));
  }
  function toNumber(value, fallback = 0) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string") {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) return parsed;
    }
    return fallback;
  }
  function identityMatrix() {
    return new Float32Array([1, 0, 0, 1, 0, 0]);
  }
  function cloneState(state) {
    return {
      matrix: new Float32Array(state.matrix),
      fillEnabled: state.fillEnabled,
      fillSet: state.fillSet,
      fillColor: [...state.fillColor],
      strokeEnabled: state.strokeEnabled,
      strokeSet: state.strokeSet,
      strokeColor: [...state.strokeColor],
      strokeWeight: state.strokeWeight,
      strokeCap: state.strokeCap,
      strokeJoin: state.strokeJoin,
      strokeMiterLimit: state.strokeMiterLimit,
      imageMode: state.imageMode,
      tint: [...state.tint],
      rectMode: state.rectMode,
      ellipseMode: state.ellipseMode,
      colorMode: state.colorMode,
      colorMaxes: [...state.colorMaxes],
      blendMode: state.blendMode,
      curveTightness: state.curveTightness,
      curveDetail: state.curveDetail,
      bezierDetail: state.bezierDetail,
      eraseMode: state.eraseMode,
      eraseFillStrength: state.eraseFillStrength,
      eraseStrokeStrength: state.eraseStrokeStrength,
      textFontFamily: state.textFontFamily,
      textSize: state.textSize,
      textLeading: state.textLeading,
      textLeadingSet: state.textLeadingSet,
      textAlignH: state.textAlignH,
      textAlignV: state.textAlignV,
      textStyle: state.textStyle,
      textWeight: state.textWeight,
      textWeightSet: state.textWeightSet,
      textWrap: state.textWrap,
      textDirection: state.textDirection,
      textAxes: { ...state.textAxes },
      textAxisQuantization: state.textAxisQuantization,
      textDynamicScratch: state.textDynamicScratch
    };
  }
  function multiplyAffineInPlace(m, n0, n1, n2, n3, n4, n5) {
    const a = m[0];
    const b = m[1];
    const c = m[2];
    const d = m[3];
    const tx = m[4];
    const ty = m[5];
    m[0] = a * n0 + c * n1;
    m[1] = b * n0 + d * n1;
    m[2] = a * n2 + c * n3;
    m[3] = b * n2 + d * n3;
    m[4] = a * n4 + c * n5 + tx;
    m[5] = b * n4 + d * n5 + ty;
  }
  function transformPoint(m, x, y) {
    return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  }
  function normalize(vx, vy) {
    const len = Math.hypot(vx, vy);
    if (len <= EPS) return [0, 0];
    return [vx / len, vy / len];
  }
  function orient(a, b, c) {
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  }
  function pointOnSegment(p2, a, b) {
    return Math.abs(orient(a, b, p2)) <= 1e-5 && p2[0] >= Math.min(a[0], b[0]) - 1e-5 && p2[0] <= Math.max(a[0], b[0]) + 1e-5 && p2[1] >= Math.min(a[1], b[1]) - 1e-5 && p2[1] <= Math.max(a[1], b[1]) + 1e-5;
  }
  function segmentsIntersect(a0, a1, b0, b1) {
    const o1 = orient(a0, a1, b0);
    const o2 = orient(a0, a1, b1);
    const o3 = orient(b0, b1, a0);
    const o4 = orient(b0, b1, a1);
    if ((o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0)) {
      return true;
    }
    return pointOnSegment(b0, a0, a1) || pointOnSegment(b1, a0, a1) || pointOnSegment(a0, b0, b1) || pointOnSegment(a1, b0, b1);
  }
  function hsbToRgb(h, s, v) {
    const hh = (h % 1 + 1) % 1;
    const i = Math.floor(hh * 6);
    const f = hh * 6 - i;
    const p2 = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);
    switch (i % 6) {
      case 0:
        return [v, t, p2];
      case 1:
        return [q, v, p2];
      case 2:
        return [p2, v, t];
      case 3:
        return [p2, q, v];
      case 4:
        return [t, p2, v];
      default:
        return [v, p2, q];
    }
  }
  function hslToRgb(h, s, l) {
    const hh = (h % 1 + 1) % 1;
    if (s <= EPS) return [l, l, l];
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p2 = 2 * l - q;
    const hueToRgb = (t) => {
      let tt = t;
      if (tt < 0) tt += 1;
      if (tt > 1) tt -= 1;
      if (tt < 1 / 6) return p2 + (q - p2) * 6 * tt;
      if (tt < 1 / 2) return q;
      if (tt < 2 / 3) return p2 + (q - p2) * (2 / 3 - tt) * 6;
      return p2;
    };
    return [hueToRgb(hh + 1 / 3), hueToRgb(hh), hueToRgb(hh - 1 / 3)];
  }
  function parseRgbLikeComponent(raw) {
    const trimmed = raw.trim();
    if (trimmed.endsWith("%")) {
      const value2 = Number(trimmed.slice(0, -1));
      if (!Number.isFinite(value2)) return 0;
      return clamp(value2 / 100) * 255;
    }
    const value = Number(trimmed);
    if (!Number.isFinite(value)) return 0;
    return value;
  }
  function alignTo(value, alignment) {
    return Math.ceil(value / alignment) * alignment;
  }
  function createDefaultState() {
    return {
      matrix: identityMatrix(),
      fillEnabled: true,
      fillSet: false,
      fillColor: [1, 1, 1, 1],
      strokeEnabled: true,
      strokeSet: false,
      strokeColor: [0, 0, 0, 1],
      strokeWeight: 1,
      strokeCap: P5_CONST.ROUND,
      strokeJoin: P5_CONST.MITER,
      strokeMiterLimit: 4,
      imageMode: P5_CONST.CORNER,
      tint: [1, 1, 1, 1],
      rectMode: P5_CONST.CORNER,
      ellipseMode: P5_CONST.CENTER,
      colorMode: P5_CONST.RGB,
      colorMaxes: [255, 255, 255, 255],
      blendMode: P5_CONST.BLEND,
      curveTightness: 0,
      curveDetail: 1,
      bezierDetail: 1,
      eraseMode: false,
      eraseFillStrength: 255,
      eraseStrokeStrength: 255,
      textFontFamily: "Noto Sans",
      textSize: 12,
      textLeading: 12 * 1.275,
      textLeadingSet: false,
      textAlignH: "left",
      textAlignV: "alphabetic",
      textStyle: "normal",
      textWeight: 400,
      textWeightSet: false,
      textWrap: "WORD",
      textDirection: "inherit",
      textAxes: {},
      textAxisQuantization: 1,
      textDynamicScratch: false
    };
  }
  function resolveBlendState(mode) {
    switch (mode) {
      case P5_CONST.ADD:
        return {
          color: { operation: "add", srcFactor: "src-alpha", dstFactor: "one" },
          alpha: { operation: "add", srcFactor: "one", dstFactor: "one" }
        };
      case P5_CONST.MULTIPLY:
        return {
          color: { operation: "add", srcFactor: "dst", dstFactor: "one-minus-src-alpha" },
          alpha: { operation: "add", srcFactor: "one", dstFactor: "one-minus-src-alpha" }
        };
      case P5_CONST.SCREEN:
        return {
          color: { operation: "add", srcFactor: "one", dstFactor: "one-minus-src" },
          alpha: { operation: "add", srcFactor: "one", dstFactor: "one-minus-src-alpha" }
        };
      case P5_CONST.REPLACE:
        return {
          color: { operation: "add", srcFactor: "one", dstFactor: "zero" },
          alpha: { operation: "add", srcFactor: "one", dstFactor: "zero" }
        };
      case P5_CONST.BLEND:
      default:
        return {
          color: { operation: "add", srcFactor: "src-alpha", dstFactor: "one-minus-src-alpha" },
          alpha: { operation: "add", srcFactor: "one", dstFactor: "one-minus-src-alpha" }
        };
    }
  }
  var GEOM_SHADER_SOURCE = (
    /* wgsl */
    `
struct CanvasUniform {
  size: vec2f,
}

@group(0) @binding(0) var<uniform> uCanvas: CanvasUniform;

struct VertexIn {
  @location(0) position: vec2f,
  @location(1) color: vec4f,
}

struct VertexOut {
  @builtin(position) clipPos: vec4f,
  @location(0) color: vec4f,
}

@vertex
fn vsMain(v: VertexIn) -> VertexOut {
  let ndc = vec2f(
    (v.position.x / uCanvas.size.x) * 2.0 - 1.0,
    -((v.position.y / uCanvas.size.y) * 2.0 - 1.0)
  );

  var out: VertexOut;
  out.clipPos = vec4f(ndc, 0.0, 1.0);
  out.color = v.color;
  return out;
}

@fragment
fn fsMain(v: VertexOut) -> @location(0) vec4f {
  return v.color;
}
`
  );
  var TEXT_SHADER_SOURCE = (
    /* wgsl */
    `
struct CanvasUniform {
  size: vec2f,
}

@group(0) @binding(0) var<uniform> uCanvas: CanvasUniform;
@group(1) @binding(0) var uAtlas: texture_2d<f32>;
@group(1) @binding(1) var uSampler: sampler;

struct VertexIn {
  @location(0) position: vec2f,
  @location(1) uv: vec2f,
  @location(2) color: vec4f,
}

struct VertexOut {
  @builtin(position) clipPos: vec4f,
  @location(0) uv: vec2f,
  @location(1) color: vec4f,
}

@vertex
fn vsText(v: VertexIn) -> VertexOut {
  let ndc = vec2f(
    (v.position.x / uCanvas.size.x) * 2.0 - 1.0,
    -((v.position.y / uCanvas.size.y) * 2.0 - 1.0)
  );

  var out: VertexOut;
  out.clipPos = vec4f(ndc, 0.0, 1.0);
  out.uv = v.uv;
  out.color = v.color;
  return out;
}

@fragment
fn fsText(v: VertexOut) -> @location(0) vec4f {
  let alpha = textureSample(uAtlas, uSampler, v.uv).r;
  return vec4f(v.color.rgb, v.color.a * alpha);
}
`
  );
  var IMAGE_SHADER_SOURCE = TEXT_SHADER_SOURCE.replace(
    "let alpha = textureSample(uAtlas, uSampler, v.uv).r;\n  return vec4f(v.color.rgb, v.color.a * alpha);",
    "return textureSample(uAtlas, uSampler, v.uv) * v.color;"
  );
  var P5GPU = class {
    constructor(device2, opts, host) {
      this.host = host;
      this.device = device2;
      this._width = Math.max(1, Math.floor(opts.width));
      this._height = Math.max(1, Math.floor(opts.height));
      this.format = opts.format ?? "rgba8unorm";
      this.optimizedMode = opts.optimizedMode ?? false;
      this._deferText = opts.lazyLayer ?? false;
      this._outputTexture = this.device.createTexture({
        size: { width: this.width, height: this.height },
        format: this.format,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC | GPUTextureUsage.COPY_DST | GPUTextureUsage.TEXTURE_BINDING
      });
      this._sampleCount = Math.max(1, Math.floor(opts.sampleCount ?? 4));
      if (this._sampleCount > 1) {
        try {
          this._msaaColorTexture = this.device.createTexture({
            size: { width: this.width, height: this.height },
            sampleCount: this._sampleCount,
            format: this.format,
            usage: GPUTextureUsage.RENDER_ATTACHMENT
          });
        } catch (_) {
          this._sampleCount = 1;
          this._msaaColorTexture = null;
        }
      }
      this._state = createDefaultState();
      this._state.strokeColor = [0, 0, 0, 1];
      this._state.fillColor = [1, 1, 1, 1];
      this._geomShaderModule = this.device.createShaderModule({ code: GEOM_SHADER_SOURCE });
      this._textShaderModule = this.device.createShaderModule({ code: TEXT_SHADER_SOURCE });
      this._imageShaderModule = this.device.createShaderModule({ code: IMAGE_SHADER_SOURCE });
      this._canvasBindGroupLayout = this.device.createBindGroupLayout({
        entries: [
          {
            binding: 0,
            visibility: GPUShaderStage.VERTEX,
            buffer: { type: "uniform" }
          }
        ]
      });
      this._textBindGroupLayout = this.device.createBindGroupLayout({
        entries: [
          {
            binding: 0,
            visibility: GPUShaderStage.FRAGMENT,
            texture: { sampleType: "float", viewDimension: "2d", multisampled: false }
          },
          {
            binding: 1,
            visibility: GPUShaderStage.FRAGMENT,
            sampler: { type: "filtering" }
          }
        ]
      });
      this._geomPipelineLayout = this.device.createPipelineLayout({ bindGroupLayouts: [this._canvasBindGroupLayout] });
      this._textPipelineLayout = this.device.createPipelineLayout({
        bindGroupLayouts: [this._canvasBindGroupLayout, this._textBindGroupLayout]
      });
      this._uniformBuffer = this.device.createBuffer({
        size: 16,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      });
      this.device.queue.writeBuffer(this._uniformBuffer, 0, new Float32Array([this.width, this.height]));
      this._canvasBindGroup = this.device.createBindGroup({
        layout: this._canvasBindGroupLayout,
        entries: [{ binding: 0, resource: { buffer: this._uniformBuffer } }]
      });
      if (!this._deferText) this._initText();
      this._textMetricsDebug = host.env?.("P5_TEXT_METRICS_DEBUG") === "1";
      this._textMetricsDebugVerbose = host.env?.("P5_TEXT_METRICS_DEBUG_VERBOSE") === "1";
      this._textAtlasGrowthDebug = host.env?.("P5_TEXT_ATLAS_GROW_DEBUG") === "1";
      this.pixels = new Uint8ClampedArray(opts.lazyLayer ? 0 : this.width * this.height * 4);
      this._geomStagingBuffer = new Float32Array(4096);
    }
    CORNER = P5_CONST.CORNER;
    CORNERS = P5_CONST.CORNERS;
    CENTER = P5_CONST.CENTER;
    RADIUS = P5_CONST.RADIUS;
    LEFT = P5_CONST.LEFT;
    RIGHT = P5_CONST.RIGHT;
    TOP = P5_CONST.TOP;
    BOTTOM = P5_CONST.BOTTOM;
    BASELINE = P5_CONST.BASELINE;
    NORMAL = P5_CONST.NORMAL;
    ITALIC = P5_CONST.ITALIC;
    BOLD = P5_CONST.BOLD;
    BOLDITALIC = P5_CONST.BOLDITALIC;
    WORD = P5_CONST.WORD;
    CHAR = P5_CONST.CHAR;
    ROUND = P5_CONST.ROUND;
    SQUARE = P5_CONST.SQUARE;
    PROJECT = P5_CONST.PROJECT;
    MITER = P5_CONST.MITER;
    BEVEL = P5_CONST.BEVEL;
    CLOSE = P5_CONST.CLOSE;
    POINTS = P5_CONST.POINTS;
    LINES = P5_CONST.LINES;
    TRIANGLES = P5_CONST.TRIANGLES;
    TRIANGLE_FAN = P5_CONST.TRIANGLE_FAN;
    TRIANGLE_STRIP = P5_CONST.TRIANGLE_STRIP;
    QUADS = P5_CONST.QUADS;
    QUAD_STRIP = P5_CONST.QUAD_STRIP;
    OPEN = P5_CONST.OPEN;
    CHORD = P5_CONST.CHORD;
    PIE = P5_CONST.PIE;
    RGB = P5_CONST.RGB;
    HSB = P5_CONST.HSB;
    HSL = P5_CONST.HSL;
    BLEND = P5_CONST.BLEND;
    ADD = P5_CONST.ADD;
    DARKEST = P5_CONST.DARKEST;
    LIGHTEST = P5_CONST.LIGHTEST;
    DIFFERENCE = P5_CONST.DIFFERENCE;
    EXCLUSION = P5_CONST.EXCLUSION;
    MULTIPLY = P5_CONST.MULTIPLY;
    SCREEN = P5_CONST.SCREEN;
    REPLACE = P5_CONST.REPLACE;
    REMOVE = P5_CONST.REMOVE;
    OVERLAY = P5_CONST.OVERLAY;
    HARD_LIGHT = P5_CONST.HARD_LIGHT;
    SOFT_LIGHT = P5_CONST.SOFT_LIGHT;
    DODGE = P5_CONST.DODGE;
    BURN = P5_CONST.BURN;
    PI = Math.PI;
    TWO_PI = Math.PI * 2;
    HALF_PI = Math.PI * 0.5;
    QUARTER_PI = Math.PI * 0.25;
    TAU = Math.PI * 2;
    device;
    _width;
    get width() {
      return this._width;
    }
    _height;
    get height() {
      return this._height;
    }
    format;
    _outputTexture;
    get outputTexture() {
      return this._outputTexture;
    }
    optimizedMode;
    pixels;
    _state;
    _stack = [];
    _shape = null;
    _geomShaderModule;
    _textShaderModule;
    _imageShaderModule;
    _imageSamplers = /* @__PURE__ */ new Map();
    _uniformBuffer;
    _canvasBindGroupLayout;
    _textBindGroupLayout;
    _canvasBindGroup;
    _geomPipelineLayout;
    _textPipelineLayout;
    _geomPipelineCache = /* @__PURE__ */ new Map();
    _textPipelineCache = /* @__PURE__ */ new Map();
    _strokeStencilPipelineCache = /* @__PURE__ */ new Map();
    _stencilCoverPipelineCache = /* @__PURE__ */ new Map();
    _fillStencilPipelineCache = /* @__PURE__ */ new Map();
    _fillCoverPipelineCache = /* @__PURE__ */ new Map();
    _geomStagingBuffer;
    _geomStagingCursor = 0;
    _geomVertexCount = 0;
    _textVertices = [];
    _textVertexCount = 0;
    _batches = [];
    _geomVertexBuffer = null;
    _geomVertexBufferCapacityBytes = 0;
    _textVertexBuffer = null;
    _textVertexBufferCapacityBytes = 0;
    _sampleCount = 1;
    _msaaColorTexture = null;
    _stencilTexture = null;
    _stencilTextureSampleCount = 0;
    _stencilUnavailable = false;
    _deferText = false;
    _textEngine = null;
    _textAtlas = null;
    _textBindGroup = null;
    _textBindGroupAtlasVersion = -1;
    _textLastLayout = {
      tightWidth: 0,
      fontWidth: 0,
      ascent: 0,
      descent: 0,
      fontAscent: 0,
      fontDescent: 0,
      fontCapHeight: 0,
      totalHeight: 0
    };
    _textMetricsDebug = false;
    _textMetricsDebugVerbose = false;
    _textMetricsDebugBudget = 48;
    _textAtlasGrowthDebug = false;
    _textAtlasGrowthDebugBudget = 32;
    _clearRequested = false;
    _clearColor = [0, 0, 0, 0];
    _hasRenderedFrame = false;
    /** Replace a single-sampled offscreen target after its previous draws have submitted. */
    _replaceTarget(texture) {
      if (this._sampleCount !== 1) throw new Error("Expected single-sample target");
      this._stencilTexture?.destroy();
      this._stencilTexture = null;
      this._outputTexture.destroy();
      this._outputTexture = texture;
      this._width = texture.width;
      this._height = texture.height;
      this.device.queue.writeBuffer(this._uniformBuffer, 0, new Float32Array([this.width, this.height]));
      this.pixels = new Uint8ClampedArray(0);
      this._hasRenderedFrame = true;
    }
    beginFrame() {
      this._geomStagingCursor = 0;
      this._geomVertexCount = 0;
      this._textVertices.length = 0;
      this._textVertexCount = 0;
      this._batches.length = 0;
      this._shape = null;
      this._clearRequested = false;
      this._clearColor = [0, 0, 0, 0];
      this._textAtlas?.beginFrame();
      this._textAtlasGrowthDebugBudget = 32;
    }
    endFrame() {
      const encoder = this.device.createCommandEncoder();
      const useLoadOp = !this._clearRequested && this._hasRenderedFrame;
      const loadOp = useLoadOp ? "load" : "clear";
      const isStencilBatch = (batch) => batch.kind === "stencilStrokeMask" || batch.kind === "stencilStrokeCover" || batch.kind === "stencilFillMask" || batch.kind === "stencilFillCover";
      const hasStencilCommands = this._batches.some(isStencilBatch);
      const frameSampleCount = hasStencilCommands ? 1 : !useLoadOp && this._msaaColorTexture && this._sampleCount > 1 ? this._sampleCount : 1;
      const clearColor = {
        r: this._clearColor[0],
        g: this._clearColor[1],
        b: this._clearColor[2],
        a: this._clearColor[3]
      };
      const outputView = this.outputTexture.createView();
      const msaaView = frameSampleCount > 1 ? this._msaaColorTexture.createView() : null;
      const stencilView = hasStencilCommands ? this._ensureStencilTexture(frameSampleCount)?.createView() ?? null : null;
      let hasGeom = false;
      let hasText = false;
      if (this._geomVertexCount > 0) {
        const byteLength = this._geomStagingCursor * 4;
        this._ensureGeomVertexBuffer(byteLength);
        this.device.queue.writeBuffer(this._geomVertexBuffer, 0, new Uint8Array(this._geomStagingBuffer.buffer, 0, byteLength));
        hasGeom = true;
      }
      if (this._textVertexCount > 0) {
        const textData = new Float32Array(this._textVertices);
        this._ensureTextVertexBuffer(textData.byteLength);
        this.device.queue.writeBuffer(this._textVertexBuffer, 0, textData);
        hasText = this._syncTextBindGroup() || this._batches.some((batch) => batch.kind === "image");
      }
      let nextColorLoadOp = loadOp;
      const beginRenderPass = (withStencil) => {
        const descriptor = {
          colorAttachments: [
            {
              view: msaaView ?? outputView,
              resolveTarget: msaaView ? outputView : void 0,
              loadOp: nextColorLoadOp,
              storeOp: "store",
              clearValue: clearColor
            }
          ]
        };
        if (withStencil && stencilView) {
          descriptor.depthStencilAttachment = this._stencilRenderPassAttachment(stencilView);
        }
        const pass = encoder.beginRenderPass(descriptor);
        pass.setBindGroup(0, this._canvasBindGroup);
        nextColorLoadOp = "load";
        return pass;
      };
      const drawBatch = (pass, batch, stencilPass, state) => {
        if (batch.vertexCount <= 0) return;
        if (stencilPass) {
          if (!hasGeom || !this._geomVertexBuffer || !stencilView) return;
          const pipeline2 = batch.kind === "stencilStrokeMask" ? this._getStrokeStencilPipeline(frameSampleCount) : batch.kind === "stencilFillMask" ? this._getFillStencilPipeline(frameSampleCount) : batch.kind === "stencilFillCover" ? this._getFillCoverPipeline(batch.blendMode, frameSampleCount) : this._getStencilCoverPipeline(batch.blendMode, frameSampleCount);
          if (pipeline2 !== state.lastPipeline) {
            pass.setPipeline(pipeline2);
            state.lastPipeline = pipeline2;
          }
          if (this._geomVertexBuffer !== state.lastVB) {
            pass.setVertexBuffer(0, this._geomVertexBuffer);
            state.lastVB = this._geomVertexBuffer;
          }
          pass.setStencilReference(batch.kind === "stencilFillCover" ? 0 : 1);
          pass.draw(batch.vertexCount, 1, batch.startVertex, 0);
          state.lastTextBG = false;
          return;
        }
        if (batch.kind === "stencilStrokeCover" || batch.kind === "stencilFillCover") return;
        if (batch.isText) {
          const isImage = batch.kind === "image";
          const bindGroup = isImage ? batch.imageBindGroup : this._textBindGroup;
          if (!hasText || !this._textVertexBuffer || !bindGroup) return;
          const pipeline2 = this._getTextPipeline(batch.blendMode, frameSampleCount, isImage);
          if (pipeline2 !== state.lastPipeline) {
            pass.setPipeline(pipeline2);
            state.lastPipeline = pipeline2;
          }
          if (isImage || !state.lastTextBG) pass.setBindGroup(1, bindGroup);
          state.lastTextBG = !isImage;
          if (this._textVertexBuffer !== state.lastVB) {
            pass.setVertexBuffer(0, this._textVertexBuffer);
            state.lastVB = this._textVertexBuffer;
          }
          pass.draw(batch.vertexCount, 1, batch.startVertex, 0);
          return;
        }
        if (!hasGeom || !this._geomVertexBuffer) return;
        const pipeline = this._getGeomPipeline(batch.blendMode, frameSampleCount);
        if (pipeline !== state.lastPipeline) {
          pass.setPipeline(pipeline);
          state.lastPipeline = pipeline;
        }
        if (this._geomVertexBuffer !== state.lastVB) {
          pass.setVertexBuffer(0, this._geomVertexBuffer);
          state.lastVB = this._geomVertexBuffer;
        }
        state.lastTextBG = false;
        pass.draw(batch.vertexCount, 1, batch.startVertex, 0);
      };
      if (!hasGeom && !hasText) {
        const pass = beginRenderPass(false);
        pass.end();
      } else {
        let i = 0;
        while (i < this._batches.length) {
          while (i < this._batches.length && this._batches[i].vertexCount <= 0) i++;
          if (i >= this._batches.length) break;
          const firstBatch = this._batches[i];
          const stencilPass = !!stencilView && isStencilBatch(firstBatch);
          const pass = beginRenderPass(stencilPass);
          const state = {
            lastPipeline: null,
            lastVB: null,
            lastTextBG: false
          };
          while (i < this._batches.length) {
            const batch = this._batches[i];
            const batchStencilPass = !!stencilView && isStencilBatch(batch);
            if (batch.vertexCount > 0 && batchStencilPass !== stencilPass) break;
            drawBatch(pass, batch, stencilPass, state);
            i++;
          }
          pass.end();
        }
      }
      this.device.queue.submit([encoder.finish()]);
      this._hasRenderedFrame = true;
      return this.outputTexture;
    }
    dispose() {
      this._deferText = false;
      this._batches.length = 0;
      try {
        this._geomVertexBuffer?.destroy();
      } catch (_) {
      }
      try {
        this._textVertexBuffer?.destroy();
      } catch (_) {
      }
      try {
        this._uniformBuffer.destroy();
      } catch (_) {
      }
      try {
        this._msaaColorTexture?.destroy();
      } catch (_) {
      }
      try {
        this._stencilTexture?.destroy();
      } catch (_) {
      }
      try {
        this.outputTexture.destroy();
      } catch (_) {
      }
      try {
        this._textAtlas?.dispose();
      } catch (_) {
      }
      try {
        this._textEngine?.dispose();
      } catch (_) {
      }
    }
    push() {
      this._stack.push(cloneState(this._state));
    }
    pop() {
      const prev = this._stack.pop();
      if (prev) this._state = prev;
    }
    resetMatrix() {
      this._state.matrix.set(identityMatrix());
    }
    translate(x, y) {
      multiplyAffineInPlace(this._state.matrix, 1, 0, 0, 1, toNumber(x), toNumber(y));
    }
    rotate(angle) {
      const theta = toNumber(angle);
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      multiplyAffineInPlace(this._state.matrix, c, s, -s, c, 0, 0);
    }
    scale(s, sy) {
      const sx = toNumber(s, 1);
      const y = sy === void 0 ? sx : toNumber(sy, sx);
      multiplyAffineInPlace(this._state.matrix, sx, 0, 0, y, 0, 0);
    }
    shearX(angle) {
      multiplyAffineInPlace(this._state.matrix, 1, 0, Math.tan(toNumber(angle)), 1, 0, 0);
    }
    shearY(angle) {
      multiplyAffineInPlace(this._state.matrix, 1, Math.tan(toNumber(angle)), 0, 1, 0, 0);
    }
    applyMatrix(a, b, c, d, e, f) {
      multiplyAffineInPlace(this._state.matrix, toNumber(a), toNumber(b), toNumber(c), toNumber(d), toNumber(e), toNumber(f));
    }
    rectMode(mode) {
      this._state.rectMode = toNumber(mode, this.CORNER);
    }
    ellipseMode(mode) {
      this._state.ellipseMode = toNumber(mode, this.CENTER);
    }
    colorMode(mode, max1 = 255, max2 = max1, max3 = max1, maxA = 255) {
      this._state.colorMode = toNumber(mode, this.RGB);
      this._state.colorMaxes = [
        Math.max(EPS, toNumber(max1, 255)),
        Math.max(EPS, toNumber(max2, 255)),
        Math.max(EPS, toNumber(max3, 255)),
        Math.max(EPS, toNumber(maxA, 255))
      ];
    }
    blendMode(mode) {
      this._state.blendMode = toNumber(mode, this.BLEND);
    }
    erase(strengthFill = 255, strengthStroke = 255) {
      this._state.eraseMode = true;
      this._state.eraseFillStrength = clamp(toNumber(strengthFill, 255), 0, 255);
      this._state.eraseStrokeStrength = clamp(toNumber(strengthStroke, 255), 0, 255);
    }
    noErase() {
      this._state.eraseMode = false;
    }
    fill(v1, v2, v3, a) {
      this._state.fillEnabled = true;
      this._state.fillSet = true;
      this._state.fillColor = this._parseColor(v1, v2, v3, a);
    }
    noFill() {
      this._state.fillEnabled = false;
      this._state.fillSet = true;
    }
    stroke(v1, v2, v3, a) {
      this._state.strokeEnabled = true;
      this._state.strokeSet = true;
      this._state.strokeColor = this._parseColor(v1, v2, v3, a);
    }
    noStroke() {
      this._state.strokeEnabled = false;
      this._state.strokeSet = true;
    }
    strokeWeight(weight) {
      this._state.strokeWeight = Math.max(0, toNumber(weight, 1));
    }
    strokeCap(cap) {
      this._state.strokeCap = toNumber(cap, this.ROUND);
    }
    strokeJoin(join) {
      this._state.strokeJoin = toNumber(join, this.MITER);
    }
    strokeMiterLimit(limit2) {
      this._state.strokeMiterLimit = Math.max(1, toNumber(limit2, 4));
    }
    curveTightness(amount) {
      this._state.curveTightness = toNumber(amount);
    }
    curveDetail(d) {
      if (d === void 0) return this._state.curveDetail;
      this._state.curveDetail = Math.max(0, toNumber(d));
    }
    bezierDetail(d) {
      if (d === void 0) return this._state.bezierDetail;
      this._state.bezierDetail = Math.max(0, toNumber(d));
    }
    textAlign(horiz, vert) {
      if (horiz === void 0) {
        return { horizontal: this._state.textAlignH, vertical: this._state.textAlignV };
      }
      this._state.textAlignH = this._parseTextAlignH(horiz);
      if (vert !== void 0) {
        this._state.textAlignV = this._parseTextAlignV(vert);
      }
    }
    textFont(font, size) {
      if (font === void 0) return this._state.textFontFamily;
      if (typeof font === "string" && font.trim().length > 0) {
        this._state.textFontFamily = font.trim();
      }
      if (size !== void 0) {
        this.textSize(size);
      }
    }
    textSize(size) {
      if (size === void 0) return this._state.textSize;
      const nextSize = Math.max(1, toNumber(size, this._state.textSize));
      this._state.textSize = nextSize;
      if (!this._state.textLeadingSet) {
        this._state.textLeading = nextSize * 1.275;
      }
    }
    textLeading(leading) {
      if (leading === void 0) return this._state.textLeading;
      this._state.textLeading = Math.max(1, toNumber(leading, this._state.textLeading));
      this._state.textLeadingSet = true;
    }
    textStyle(style) {
      if (style === void 0) return this._state.textStyle;
      this._state.textStyle = this._parseTextStyle(style);
    }
    textWeight(weight) {
      if (weight === void 0) return this._state.textWeight;
      this._state.textWeight = toNumber(weight, this._state.textWeight);
      this._state.textWeightSet = true;
      this._state.textAxes = {
        ...this._state.textAxes,
        wght: this._state.textWeight
      };
    }
    textWrap(style) {
      if (style === void 0) return this._state.textWrap;
      this._state.textWrap = String(style).toUpperCase() === "CHAR" ? "CHAR" : "WORD";
    }
    textDirection(direction) {
      if (direction === void 0) return this._state.textDirection;
      const normalized = String(direction).toLowerCase();
      if (normalized === "ltr" || normalized === "rtl") {
        this._state.textDirection = normalized;
        return;
      }
      this._state.textDirection = "inherit";
    }
    textAxisQuantization(step) {
      if (step === void 0) return this._state.textAxisQuantization;
      const next = toNumber(step, this._state.textAxisQuantization);
      this._state.textAxisQuantization = Number.isFinite(next) ? Math.max(0, next) : this._state.textAxisQuantization;
    }
    textDynamicMode(enabled) {
      if (enabled === void 0) return this._state.textDynamicScratch;
      this._state.textDynamicScratch = Boolean(enabled);
    }
    textVariationAxes(axes) {
      if (axes === void 0) return { ...this._state.textAxes };
      const next = {};
      for (const [tag, value] of Object.entries(axes)) {
        if (tag.length !== 4) continue;
        const num = toNumber(value);
        if (!Number.isFinite(num)) continue;
        next[tag] = num;
      }
      this._state.textAxes = next;
    }
    textProperty(prop, value) {
      const key = prop.trim();
      if (value === void 0) {
        if (key === "fontVariationSettings") return this._formatVariationSettings(this._state.textAxes);
        if (key === "direction") return this._state.textDirection;
        if (key === "textAlign") return this._state.textAlignH;
        if (key === "textBaseline") return this._state.textAlignV;
        return void 0;
      }
      if (key === "fontVariationSettings" && typeof value === "string") {
        const parsed = this._parseVariationSettings(value);
        this._state.textAxes = parsed;
        if (Number.isFinite(parsed.wght)) {
          this._state.textWeight = toNumber(parsed.wght, this._state.textWeight);
          this._state.textWeightSet = true;
        }
        return this;
      }
      if (key === "direction") {
        this.textDirection(value);
        return this;
      }
      if (key === "textAlign") {
        this.textAlign(value);
        return this;
      }
      if (key === "textBaseline") {
        this.textAlign(this._state.textAlignH, value);
        return this;
      }
      return this;
    }
    textProperties(values) {
      if (values === void 0) {
        return {
          textAlign: this._state.textAlignH,
          textBaseline: this._state.textAlignV,
          direction: this._state.textDirection,
          fontVariationSettings: this._formatVariationSettings(this._state.textAxes)
        };
      }
      for (const [key, value] of Object.entries(values)) {
        this.textProperty(key, value);
      }
    }
    async loadFont(path, name) {
      const text = this._requireTextSubsystem();
      if (!text) {
        throw new Error("P5GPU text subsystem is unavailable. Build native text engine first.");
      }
      const bytes = await this.host.readFile(path);
      const ok = text.engine.loadFontBytes(bytes);
      if (!ok) throw new Error(`Failed to load font bytes from ${String(path)}`);
      if (name && name.trim().length > 0) {
        this._state.textFontFamily = name.trim();
        return name.trim();
      }
      return String(path);
    }
    text(str, x, y, maxWidth, maxHeight) {
      const text = this._requireTextSubsystem();
      if (!text) return;
      const source = String(str ?? "");
      let tx = toNumber(x);
      let ty = toNumber(y);
      let width2 = null;
      let height2 = null;
      if (maxWidth !== void 0) {
        const rect = this._resolveTextRect(tx, ty, toNumber(maxWidth), maxHeight === void 0 ? void 0 : toNumber(maxHeight));
        tx = rect.x;
        ty = rect.y;
        width2 = Math.max(0, rect.width);
        height2 = rect.height === void 0 ? null : Math.max(0, rect.height);
      }
      const layout = this._layoutText(source, width2, height2);
      const tightWidth = layout.tightWidth;
      this._textLastLayout = {
        tightWidth,
        fontWidth: layout.fontWidth,
        ascent: layout.ascent,
        descent: layout.descent,
        fontAscent: layout.fontAscent,
        fontDescent: layout.fontDescent,
        fontCapHeight: layout.fontCapHeight,
        totalHeight: layout.totalHeight
      };
      if (layout.glyphs.length === 0) return;
      if (width2 === null) {
        if (this._state.textAlignH === "center") tx -= tightWidth * 0.5;
        else if (this._state.textAlignH === "right") tx -= tightWidth;
      }
      const layoutTopY = this._resolveTextTopY(ty, height2, layout);
      const blend = this._currentBlendMode();
      const fillColor = this._state.fillSet ? this._effectiveFillColor() : [0, 0, 0, 1];
      const strokeColor = this._effectiveStrokeColor();
      const drawFill = this._state.fillSet ? this._state.fillEnabled : true;
      const drawStroke = this._state.strokeSet && this._state.strokeEnabled && this._state.strokeWeight > 0;
      const strokeOffset = Math.max(1, this._state.strokeWeight * 0.5);
      for (const glyph of layout.glyphs) {
        const atlasGlyph = text.atlas.ensureGlyph(glyph.key, text.engine);
        if (!atlasGlyph) continue;
        const gx = tx + glyph.x + atlasGlyph.left;
        const gy = Math.round(layoutTopY + glyph.y - atlasGlyph.top);
        if (drawStroke) {
          this._emitTextStroke(gx, gy, atlasGlyph, strokeColor, strokeOffset, blend);
        }
        if (drawFill) {
          this._emitTextQuad(gx, gy, atlasGlyph, fillColor, blend);
        }
      }
    }
    textWidth(text) {
      if (!this._requireTextSubsystem()) return 0;
      const source = String(text ?? "");
      const layout = this._layoutText(source, null, null);
      const tightWidth = layout.tightWidth;
      this._textLastLayout = {
        tightWidth,
        fontWidth: layout.fontWidth,
        ascent: layout.ascent,
        descent: layout.descent,
        fontAscent: layout.fontAscent,
        fontDescent: layout.fontDescent,
        fontCapHeight: layout.fontCapHeight,
        totalHeight: layout.totalHeight
      };
      if (this._textMetricsDebug && !Number.isFinite(tightWidth)) {
        this._debugTextMetrics("textWidth-non-finite", {
          text: source,
          tightWidth,
          layout: {
            tightWidth: layout.tightWidth,
            fontWidth: layout.fontWidth,
            ascent: layout.ascent,
            descent: layout.descent,
            firstBaseline: layout.firstBaseline,
            totalHeight: layout.totalHeight,
            lineCount: layout.lineCount
          }
        });
      }
      return tightWidth;
    }
    fontWidth(text) {
      if (!this._requireTextSubsystem()) return 0;
      const layout = this._layoutText(String(text ?? ""), null, null);
      this._textLastLayout = {
        tightWidth: layout.tightWidth,
        fontWidth: layout.fontWidth,
        ascent: layout.ascent,
        descent: layout.descent,
        fontAscent: layout.fontAscent,
        fontDescent: layout.fontDescent,
        fontCapHeight: layout.fontCapHeight,
        totalHeight: layout.totalHeight
      };
      if (this._textMetricsDebug && !Number.isFinite(layout.fontWidth)) {
        this._debugTextMetrics("fontWidth-non-finite", {
          text: String(text ?? ""),
          fontWidth: layout.fontWidth,
          layout: {
            tightWidth: layout.tightWidth,
            fontWidth: layout.fontWidth,
            ascent: layout.ascent,
            descent: layout.descent,
            firstBaseline: layout.firstBaseline,
            totalHeight: layout.totalHeight,
            lineCount: layout.lineCount
          }
        });
      }
      return layout.fontWidth;
    }
    textAscent(text) {
      if (!this._requireTextSubsystem()) return 0;
      if (text === void 0) {
        return this.fontAscent();
      }
      const source = String(text);
      const measured = this._measureTextGlyphInkExtents(source);
      if (measured) {
        const alphaAscent = measured.baseline - measured.top;
        const alphaDescent = measured.bottom - measured.baseline;
        const fontMetrics2 = this._resolvedFontBoxMetrics(measured.layout);
        const baselineShift2 = this._textBaselineShift(fontMetrics2);
        const ascent2 = alphaAscent + baselineShift2;
        const descent2 = alphaDescent - baselineShift2;
        this._textLastLayout = {
          tightWidth: Math.max(0, measured.maxX - measured.minX),
          fontWidth: measured.layout.fontWidth,
          ascent: ascent2,
          descent: descent2,
          fontAscent: fontMetrics2.ascent,
          fontDescent: fontMetrics2.descent,
          fontCapHeight: fontMetrics2.capHeight,
          totalHeight: measured.layout.totalHeight
        };
        if (this._textMetricsDebug && !Number.isFinite(ascent2)) {
          this._debugTextMetrics("textAscent-non-finite", {
            text: source,
            measured: {
              minX: measured.minX,
              maxX: measured.maxX,
              top: measured.top,
              bottom: measured.bottom,
              baseline: measured.baseline
            },
            layout: {
              tightWidth: measured.layout.tightWidth,
              fontWidth: measured.layout.fontWidth,
              ascent: measured.layout.ascent,
              descent: measured.layout.descent,
              fontAscent: measured.layout.fontAscent,
              fontDescent: measured.layout.fontDescent,
              firstBaseline: measured.layout.firstBaseline,
              totalHeight: measured.layout.totalHeight,
              lineCount: measured.layout.lineCount
            }
          });
        }
        return ascent2;
      }
      const layout = this._layoutText(source, null, null);
      const fontMetrics = this._resolvedFontBoxMetrics(layout);
      const baselineShift = this._textBaselineShift(fontMetrics);
      const ascent = layout.ascent + baselineShift;
      const descent = layout.descent - baselineShift;
      this._textLastLayout = {
        tightWidth: layout.tightWidth,
        fontWidth: layout.fontWidth,
        ascent,
        descent,
        fontAscent: fontMetrics.ascent,
        fontDescent: fontMetrics.descent,
        fontCapHeight: fontMetrics.capHeight,
        totalHeight: layout.totalHeight
      };
      return ascent;
    }
    textDescent(text) {
      if (!this._requireTextSubsystem()) return 0;
      if (text === void 0) {
        return this.fontDescent();
      }
      const source = String(text);
      const measured = this._measureTextGlyphInkExtents(source);
      if (measured) {
        const alphaAscent = measured.baseline - measured.top;
        const alphaDescent = measured.bottom - measured.baseline;
        const fontMetrics2 = this._resolvedFontBoxMetrics(measured.layout);
        const baselineShift2 = this._textBaselineShift(fontMetrics2);
        const ascent2 = alphaAscent + baselineShift2;
        const descent2 = alphaDescent - baselineShift2;
        this._textLastLayout = {
          tightWidth: Math.max(0, measured.maxX - measured.minX),
          fontWidth: measured.layout.fontWidth,
          ascent: ascent2,
          descent: descent2,
          fontAscent: fontMetrics2.ascent,
          fontDescent: fontMetrics2.descent,
          fontCapHeight: fontMetrics2.capHeight,
          totalHeight: measured.layout.totalHeight
        };
        if (this._textMetricsDebug && !Number.isFinite(descent2)) {
          this._debugTextMetrics("textDescent-non-finite", {
            text: source,
            measured: {
              minX: measured.minX,
              maxX: measured.maxX,
              top: measured.top,
              bottom: measured.bottom,
              baseline: measured.baseline
            },
            layout: {
              tightWidth: measured.layout.tightWidth,
              fontWidth: measured.layout.fontWidth,
              ascent: measured.layout.ascent,
              descent: measured.layout.descent,
              fontAscent: measured.layout.fontAscent,
              fontDescent: measured.layout.fontDescent,
              firstBaseline: measured.layout.firstBaseline,
              totalHeight: measured.layout.totalHeight,
              lineCount: measured.layout.lineCount
            }
          });
        }
        return descent2;
      }
      const layout = this._layoutText(source, null, null);
      const fontMetrics = this._resolvedFontBoxMetrics(layout);
      const baselineShift = this._textBaselineShift(fontMetrics);
      const ascent = layout.ascent + baselineShift;
      const descent = layout.descent - baselineShift;
      this._textLastLayout = {
        tightWidth: layout.tightWidth,
        fontWidth: layout.fontWidth,
        ascent,
        descent,
        fontAscent: fontMetrics.ascent,
        fontDescent: fontMetrics.descent,
        fontCapHeight: fontMetrics.capHeight,
        totalHeight: layout.totalHeight
      };
      return descent;
    }
    fontAscent() {
      if (!this._requireTextSubsystem()) return 0;
      const layout = this._layoutText("_", null, null);
      const fontMetrics = this._resolvedFontBoxMetrics(layout);
      const baselineShift = this._textBaselineShift(fontMetrics);
      const ascent = fontMetrics.ascent + baselineShift;
      const descent = fontMetrics.descent - baselineShift;
      this._textLastLayout = {
        tightWidth: layout.tightWidth,
        fontWidth: layout.fontWidth,
        ascent,
        descent,
        fontAscent: fontMetrics.ascent,
        fontDescent: fontMetrics.descent,
        fontCapHeight: fontMetrics.capHeight,
        totalHeight: layout.totalHeight
      };
      return ascent;
    }
    fontDescent() {
      if (!this._requireTextSubsystem()) return 0;
      const layout = this._layoutText("_", null, null);
      const fontMetrics = this._resolvedFontBoxMetrics(layout);
      const baselineShift = this._textBaselineShift(fontMetrics);
      const ascent = fontMetrics.ascent + baselineShift;
      const descent = fontMetrics.descent - baselineShift;
      this._textLastLayout = {
        tightWidth: layout.tightWidth,
        fontWidth: layout.fontWidth,
        ascent,
        descent,
        fontAscent: fontMetrics.ascent,
        fontDescent: fontMetrics.descent,
        fontCapHeight: fontMetrics.capHeight,
        totalHeight: layout.totalHeight
      };
      return descent;
    }
    textBounds(str, x, y, maxWidth, maxHeight) {
      return this._computeTextBounds(String(str ?? ""), x, y, maxWidth, maxHeight, true);
    }
    fontBounds(str, x, y, maxWidth, maxHeight) {
      return this._computeTextBounds(String(str ?? ""), x, y, maxWidth, maxHeight, false);
    }
    textStats() {
      return this._textAtlas?.takeFrameStats() ?? {
        hits: 0,
        misses: 0,
        uploads: 0,
        bytesUploaded: 0,
        grows: 0,
        clears: 0,
        evictions: 0
      };
    }
    background(v1, v2, v3, a) {
      this._clearRequested = true;
      this._clearColor = this._parseColor(v1, v2, v3, a);
    }
    clear() {
      this._clearRequested = true;
      this._clearColor = [0, 0, 0, 0];
    }
    rect(x, y, w, h, tl, tr, br, bl) {
      const rect = this._resolveRect(x, y, w, h);
      const hasRounding = tl !== void 0 || tr !== void 0 || br !== void 0 || bl !== void 0;
      if (!hasRounding) {
        const p0 = [rect.x, rect.y];
        const p1 = [rect.x + rect.w, rect.y];
        const p2 = [rect.x + rect.w, rect.y + rect.h];
        const p3 = [rect.x, rect.y + rect.h];
        if (this._state.fillEnabled) {
          const fillColor = this._effectiveFillColor();
          this._emitLocalTriangle(p0, p1, p2, fillColor);
          this._emitLocalTriangle(p0, p2, p3, fillColor);
        }
        if (this._state.strokeEnabled && this._state.strokeWeight > 0) {
          const strokeColor = this._effectiveStrokeColor();
          this._emitStrokePathLocal([p0, p1, p2, p3], true, strokeColor);
        }
        return;
      }
      const points = this._buildRoundedRectPoints(
        rect.x,
        rect.y,
        rect.w,
        rect.h,
        [toNumber(tl, 0), toNumber(tr, tl ?? 0), toNumber(br, tl ?? 0), toNumber(bl, tr ?? tl ?? 0)]
      );
      if (this._state.fillEnabled && points.length >= 3) {
        this._emitPolygonFillLocal([points], this._effectiveFillColor());
      }
      if (this._state.strokeEnabled && this._state.strokeWeight > 0 && points.length >= 2) {
        this._emitStrokePathLocal(points, true, this._effectiveStrokeColor());
      }
    }
    square(x, y, size, tl, tr, br, bl) {
      this.rect(x, y, size, size, tl, tr, br, bl);
    }
    triangle(x1, y1, x2, y2, x3, y3) {
      const a = [toNumber(x1), toNumber(y1)];
      const b = [toNumber(x2), toNumber(y2)];
      const c = [toNumber(x3), toNumber(y3)];
      if (this._state.fillEnabled) {
        this._emitLocalTriangle(a, b, c, this._effectiveFillColor());
      }
      if (this._state.strokeEnabled && this._state.strokeWeight > 0) {
        this._emitStrokePathLocal([a, b, c], true, this._effectiveStrokeColor());
      }
    }
    quad(x1, y1, x2, y2, x3, y3, x4, y4) {
      const a = [toNumber(x1), toNumber(y1)];
      const b = [toNumber(x2), toNumber(y2)];
      const c = [toNumber(x3), toNumber(y3)];
      const d = [toNumber(x4), toNumber(y4)];
      if (this._state.fillEnabled) {
        const fillColor = this._effectiveFillColor();
        this._emitLocalTriangle(a, b, c, fillColor);
        this._emitLocalTriangle(a, c, d, fillColor);
      }
      if (this._state.strokeEnabled && this._state.strokeWeight > 0) {
        this._emitStrokePathLocal([a, b, c, d], true, this._effectiveStrokeColor());
      }
    }
    // Reuse unit rings across different radii. Bound the cache for large animated ellipses.
    _rings = /* @__PURE__ */ new Map();
    ellipse(x, y, w, h) {
      const e = this._resolveEllipse(x, y, w, h);
      if (e.rx <= EPS || e.ry <= EPS) return;
      if (this._state.fillEnabled) {
        const segments = this._ellipseSegments(e.rx, e.ry, Math.PI * 2);
        if (!Number.isFinite(segments)) return;
        let ring = this._rings.get(segments);
        if (!ring) {
          ring = new Float64Array(segments * 2);
          const step = Math.PI * 2 / segments;
          for (let i = 0; i < segments; ++i) {
            ring[2 * i] = Math.cos(step * i);
            ring[2 * i + 1] = Math.sin(step * i);
          }
          if (segments <= 128) this._rings.set(segments, ring);
        }
        const color = this._effectiveFillColor();
        this._ensureBatch(this._currentBlendMode(), false);
        const m = this._state.matrix;
        const cx = m[0] * e.cx + m[2] * e.cy + m[4];
        const cy = m[1] * e.cx + m[3] * e.cy + m[5];
        const ax = m[0] * e.rx, ay = m[1] * e.rx;
        const bx = m[2] * e.ry, by = m[3] * e.ry;
        let px = cx + ax, py = cy + ay;
        for (let i = 2; i < ring.length; i += 2) {
          const nx = cx + ax * ring[i] + bx * ring[i + 1];
          const ny = cy + ay * ring[i] + by * ring[i + 1];
          this._pushTriangleVertices(cx, cy, px, py, nx, ny, color);
          px = nx;
          py = ny;
        }
        this._pushTriangleVertices(cx, cy, px, py, cx + ax, cy + ay, color);
      }
      if (this._state.strokeEnabled && this._state.strokeWeight > 0) {
        const points = this._buildEllipsePoints(e.cx, e.cy, e.rx, e.ry, 0, Math.PI * 2);
        this._emitStrokePathLocal(points, true, this._effectiveStrokeColor());
      }
    }
    circle(x, y, d) {
      this.ellipse(x, y, d, d);
    }
    arc(x, y, w, h, start, stop, mode = this.OPEN) {
      const e = this._resolveEllipse(x, y, w, h);
      if (e.rx <= EPS || e.ry <= EPS) return;
      let s = toNumber(start);
      let t = toNumber(stop);
      if (!Number.isFinite(s) || !Number.isFinite(t)) return;
      while (t < s) t += Math.PI * 2;
      const span = Math.max(EPS, t - s);
      const points = this._buildEllipsePoints(e.cx, e.cy, e.rx, e.ry, s, s + span);
      if (this._state.fillEnabled && mode !== this.OPEN) {
        const fillColor = this._effectiveFillColor();
        if (mode === this.CHORD) {
          this._emitPolygonFillLocal([points], fillColor);
        } else {
          const center = transformPoint(this._state.matrix, e.cx, e.cy);
          for (let i = 0; i < points.length - 1; i++) {
            const p0 = transformPoint(this._state.matrix, points[i][0], points[i][1]);
            const p1 = transformPoint(this._state.matrix, points[i + 1][0], points[i + 1][1]);
            this._emitTriangle(center, p0, p1, fillColor);
          }
        }
      }
      if (this._state.strokeEnabled && this._state.strokeWeight > 0) {
        const strokeColor = this._effectiveStrokeColor();
        if (mode === this.PIE) {
          this._emitStrokePathLocal([[e.cx, e.cy], ...points], true, strokeColor);
        } else if (mode === this.CHORD) {
          this._emitStrokePathLocal(points, true, strokeColor);
        } else {
          this._emitStrokePathLocal(points, false, strokeColor);
        }
      }
    }
    line(x1, y1, x2, y2) {
      if (!this._state.strokeEnabled || this._state.strokeWeight <= 0) return;
      this._emitStrokePathLocal(
        [
          [toNumber(x1), toNumber(y1)],
          [toNumber(x2), toNumber(y2)]
        ],
        false,
        this._effectiveStrokeColor()
      );
    }
    point(x, y) {
      if (!this._state.strokeEnabled || this._state.strokeWeight <= 0) return;
      const scale = this._estimatedStrokeScale();
      const diameter = Math.max(1, this._state.strokeWeight * scale);
      const radius = diameter * 0.5;
      const center = transformPoint(this._state.matrix, toNumber(x), toNumber(y));
      const segments = Math.max(8, Math.ceil(Math.PI * 2 * radius / 3));
      const color = this._effectiveStrokeColor();
      for (let i = 0; i < segments; i++) {
        const a0 = i / segments * Math.PI * 2;
        const a1 = (i + 1) / segments * Math.PI * 2;
        const p0 = [center[0] + Math.cos(a0) * radius, center[1] + Math.sin(a0) * radius];
        const p1 = [center[0] + Math.cos(a1) * radius, center[1] + Math.sin(a1) * radius];
        this._emitTriangle(center, p0, p1, color);
      }
    }
    beginShape(kind) {
      this._shape = {
        kind: kind === void 0 ? null : toNumber(kind),
        rings: [[]],
        activeRing: 0,
        curvePoints: []
      };
    }
    endShape(mode) {
      const shape = this._shape;
      if (!shape) return;
      this._shape = null;
      const closeRequested = mode === this.CLOSE;
      const outer = shape.rings[0] ?? [];
      if (outer.length === 0) return;
      if (shape.kind === null) {
        if (this._state.fillEnabled) {
          this._emitPolygonFillLocal(shape.rings.filter((ring) => ring.length >= 3), this._effectiveFillColor());
        }
        if (this._state.strokeEnabled && this._state.strokeWeight > 0) {
          const strokeColor = this._effectiveStrokeColor();
          for (let i = 0; i < shape.rings.length; i++) {
            const ring = shape.rings[i];
            if (ring.length < 2) continue;
            this._emitStrokePathLocal(ring, i > 0 || closeRequested, strokeColor);
          }
        }
        return;
      }
      switch (shape.kind) {
        case P5_CONST.POINTS:
          for (const [x, y] of outer) this.point(x, y);
          return;
        case P5_CONST.LINES:
          for (let i = 0; i + 1 < outer.length; i += 2) {
            const a = outer[i];
            const b = outer[i + 1];
            this.line(a[0], a[1], b[0], b[1]);
          }
          return;
        case P5_CONST.TRIANGLES:
          for (let i = 0; i + 2 < outer.length; i += 3) {
            const a = outer[i];
            const b = outer[i + 1];
            const c = outer[i + 2];
            this.triangle(a[0], a[1], b[0], b[1], c[0], c[1]);
          }
          return;
        case P5_CONST.TRIANGLE_FAN:
          for (let i = 1; i + 1 < outer.length; i++) {
            const a = outer[0];
            const b = outer[i];
            const c = outer[i + 1];
            this.triangle(a[0], a[1], b[0], b[1], c[0], c[1]);
          }
          return;
        case P5_CONST.TRIANGLE_STRIP:
          for (let i = 0; i + 2 < outer.length; i++) {
            const a = outer[i];
            const b = outer[i + 1];
            const c = outer[i + 2];
            this.triangle(a[0], a[1], b[0], b[1], c[0], c[1]);
          }
          return;
        case P5_CONST.QUADS:
          for (let i = 0; i + 3 < outer.length; i += 4) {
            const a = outer[i];
            const b = outer[i + 1];
            const c = outer[i + 2];
            const d = outer[i + 3];
            this.quad(a[0], a[1], b[0], b[1], c[0], c[1], d[0], d[1]);
          }
          return;
        case P5_CONST.QUAD_STRIP:
          for (let i = 0; i + 3 < outer.length; i += 2) {
            const a = outer[i];
            const b = outer[i + 1];
            const c = outer[i + 3];
            const d = outer[i + 2];
            this.quad(a[0], a[1], b[0], b[1], c[0], c[1], d[0], d[1]);
          }
          return;
        default:
          return;
      }
    }
    vertex(x, y) {
      if (!this._shape) return;
      const ring = this._shape.rings[this._shape.activeRing];
      ring.push([toNumber(x), toNumber(y)]);
    }
    beginContour() {
      if (!this._shape || this._shape.kind !== null) return;
      this._shape.rings.push([]);
      this._shape.activeRing = this._shape.rings.length - 1;
    }
    endContour() {
      if (!this._shape || this._shape.kind !== null) return;
      this._shape.activeRing = 0;
    }
    curveVertex(x, y) {
      if (!this._shape) return;
      this._shape.curvePoints.push([toNumber(x), toNumber(y)]);
      if (this._shape.curvePoints.length < 4) return;
      const points = this._shape.curvePoints;
      const p0 = points[points.length - 4];
      const p1 = points[points.length - 3];
      const p2 = points[points.length - 2];
      const p3 = points[points.length - 1];
      const [b0, b1, b2, b3] = this._catmullRomToBezier(p0, p1, p2, p3, this._state.curveTightness);
      const wangN = this._wangCubicSegments(b0, b1, b2, b3);
      const n = Math.max(CURVE_MIN_SEGMENTS, Math.ceil(wangN * this._state.curveDetail));
      const sampled = this._sampleCubicBezier(b0, b1, b2, b3, n);
      const ring = this._shape.rings[this._shape.activeRing];
      if (ring.length === 0) ring.push(sampled[0]);
      for (let i = 1; i < sampled.length; i++) ring.push(sampled[i]);
    }
    bezierVertex(x2, y2, x3, y3, x4, y4) {
      if (!this._shape) return;
      const ring = this._shape.rings[this._shape.activeRing];
      const last = ring[ring.length - 1];
      if (!last) return;
      const cp1 = [toNumber(x2), toNumber(y2)];
      const cp2 = [toNumber(x3), toNumber(y3)];
      const end = [toNumber(x4), toNumber(y4)];
      const wangN = this._wangCubicSegments(last, cp1, cp2, end);
      const n = Math.max(CURVE_MIN_SEGMENTS, Math.ceil(wangN * this._state.bezierDetail));
      const sampled = this._sampleCubicBezier(last, cp1, cp2, end, n);
      for (let i = 1; i < sampled.length; i++) ring.push(sampled[i]);
    }
    quadraticVertex(cx, cy, x3, y3) {
      if (!this._shape) return;
      const ring = this._shape.rings[this._shape.activeRing];
      const last = ring[ring.length - 1];
      if (!last) return;
      const cp = [toNumber(cx), toNumber(cy)];
      const end = [toNumber(x3), toNumber(y3)];
      const wangN = this._wangQuadraticSegments(last, cp, end);
      const n = Math.max(CURVE_MIN_SEGMENTS, Math.ceil(wangN * this._state.bezierDetail));
      const sampled = this._sampleQuadraticBezier(last, cp, end, n);
      for (let i = 1; i < sampled.length; i++) ring.push(sampled[i]);
    }
    bezier(x1, y1, x2, y2, x3, y3, x4, y4) {
      if (!this._state.strokeEnabled || this._state.strokeWeight <= 0) return;
      const b0 = [toNumber(x1), toNumber(y1)];
      const b1 = [toNumber(x2), toNumber(y2)];
      const b2 = [toNumber(x3), toNumber(y3)];
      const b3 = [toNumber(x4), toNumber(y4)];
      const wangN = this._wangCubicSegments(b0, b1, b2, b3);
      const n = Math.max(CURVE_MIN_SEGMENTS, Math.ceil(wangN * this._state.bezierDetail));
      const sampled = this._sampleCubicBezier(b0, b1, b2, b3, n);
      this._emitStrokePathLocal(sampled, false, this._effectiveStrokeColor());
    }
    curve(x1, y1, x2, y2, x3, y3, x4, y4) {
      if (!this._state.strokeEnabled || this._state.strokeWeight <= 0) return;
      const cr0 = [toNumber(x1), toNumber(y1)];
      const cr1 = [toNumber(x2), toNumber(y2)];
      const cr2 = [toNumber(x3), toNumber(y3)];
      const cr3 = [toNumber(x4), toNumber(y4)];
      const [b0, b1, b2, b3] = this._catmullRomToBezier(cr0, cr1, cr2, cr3, this._state.curveTightness);
      const wangN = this._wangCubicSegments(b0, b1, b2, b3);
      const n = Math.max(CURVE_MIN_SEGMENTS, Math.ceil(wangN * this._state.curveDetail));
      const sampled = this._sampleCubicBezier(b0, b1, b2, b3, n);
      this._emitStrokePathLocal(sampled, false, this._effectiveStrokeColor());
    }
    lerpColor(c1, c2, amt) {
      const a = this._parseColor(c1);
      const b = this._parseColor(c2);
      const t = clamp(toNumber(amt), 0, 1);
      return [
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
        a[3] + (b[3] - a[3]) * t
      ];
    }
    async loadPixels() {
      const bytesPerRow = alignTo(this.width * 4, 256);
      const readBuffer = this.device.createBuffer({
        size: bytesPerRow * this.height,
        usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
      });
      const encoder = this.device.createCommandEncoder();
      encoder.copyTextureToBuffer(
        { texture: this.outputTexture },
        { buffer: readBuffer, bytesPerRow, rowsPerImage: this.height },
        { width: this.width, height: this.height, depthOrArrayLayers: 1 }
      );
      this.device.queue.submit([encoder.finish()]);
      await readBuffer.mapAsync(GPUMapMode.READ);
      const mapped = new Uint8Array(readBuffer.getMappedRange());
      const out = new Uint8ClampedArray(this.width * this.height * 4);
      for (let y = 0; y < this.height; y++) {
        const srcStart = y * bytesPerRow;
        const dstStart = y * this.width * 4;
        out.set(mapped.subarray(srcStart, srcStart + this.width * 4), dstStart);
      }
      this.pixels = out;
      readBuffer.unmap();
      readBuffer.destroy();
    }
    updatePixels() {
      if (this.pixels.length !== this.width * this.height * 4) {
        throw new Error("pixels length mismatch; call loadPixels() first or provide full canvas data");
      }
      const upload = Uint8Array.from(this.pixels);
      this.device.queue.writeTexture(
        { texture: this.outputTexture },
        upload,
        { bytesPerRow: this.width * 4, rowsPerImage: this.height },
        { width: this.width, height: this.height, depthOrArrayLayers: 1 }
      );
    }
    get(x, y, w, h) {
      const xi = Math.floor(toNumber(x));
      const yi = Math.floor(toNumber(y));
      if (w === void 0 || h === void 0) {
        if (this.pixels.length !== this.width * this.height * 4) {
          throw new Error("pixels not loaded; call await loadPixels() first");
        }
        if (xi < 0 || yi < 0 || xi >= this.width || yi >= this.height) return [0, 0, 0, 0];
        const idx = (yi * this.width + xi) * 4;
        return [this.pixels[idx], this.pixels[idx + 1], this.pixels[idx + 2], this.pixels[idx + 3]];
      }
      const ww = Math.max(0, Math.floor(toNumber(w)));
      const hh = Math.max(0, Math.floor(toNumber(h)));
      const out = new Uint8ClampedArray(ww * hh * 4);
      if (this.pixels.length !== this.width * this.height * 4) {
        throw new Error("pixels not loaded; call await loadPixels() first");
      }
      for (let yy = 0; yy < hh; yy++) {
        for (let xx = 0; xx < ww; xx++) {
          const srcX = xi + xx;
          const srcY = yi + yy;
          const dstIdx = (yy * ww + xx) * 4;
          if (srcX < 0 || srcY < 0 || srcX >= this.width || srcY >= this.height) continue;
          const srcIdx = (srcY * this.width + srcX) * 4;
          out[dstIdx] = this.pixels[srcIdx];
          out[dstIdx + 1] = this.pixels[srcIdx + 1];
          out[dstIdx + 2] = this.pixels[srcIdx + 2];
          out[dstIdx + 3] = this.pixels[srcIdx + 3];
        }
      }
      return out;
    }
    set(x, y, c) {
      const xi = Math.floor(toNumber(x));
      const yi = Math.floor(toNumber(y));
      if (xi < 0 || yi < 0 || xi >= this.width || yi >= this.height) return;
      if (this.pixels.length !== this.width * this.height * 4) {
        this.pixels = new Uint8ClampedArray(this.width * this.height * 4);
      }
      const color = this._parseColor(c);
      const idx = (yi * this.width + xi) * 4;
      this.pixels[idx] = Math.round(clamp(color[0]) * 255);
      this.pixels[idx + 1] = Math.round(clamp(color[1]) * 255);
      this.pixels[idx + 2] = Math.round(clamp(color[2]) * 255);
      this.pixels[idx + 3] = Math.round(clamp(color[3]) * 255);
    }
    // Image drawing is deferred for now; this keeps parity with plan phases.
    imageMode(mode) {
      if (mode !== this.CORNER && mode !== this.CORNERS && mode !== this.CENTER) throw new Error("Invalid image mode");
      this._state.imageMode = mode;
    }
    tint(v1, v2, v3, alpha) {
      this._state.tint = this._parseColor(v1, v2, v3, alpha);
    }
    noTint() {
      this._state.tint = [1, 1, 1, 1];
    }
    image(img, x, y, w = img.texture.width, h = img.texture.height) {
      const texture = img.texture;
      if (texture === this.outputTexture) throw new Error("image cannot sample its current render target");
      if (texture.dimension !== "2d" || texture.depthOrArrayLayers !== 1 || texture.sampleCount !== 1 || !(texture.usage & GPUTextureUsage.TEXTURE_BINDING) || !["rgba8unorm", "bgra8unorm"].includes(texture.format))
        throw new Error("image requires a single-sample RGBA8/BGRA8 2D texture with TEXTURE_BINDING usage");
      if (![x, y, w, h].every(Number.isFinite)) throw new Error("image coordinates must be finite");
      if (this._state.imageMode === this.CORNERS) {
        w -= x;
        h -= y;
      }
      if (this._state.imageMode === this.CENTER) {
        x -= w / 2;
        y -= h / 2;
      }
      if (!w || !h) return;
      const filter = img.filter ?? "linear";
      if (filter !== "linear" && filter !== "nearest") throw new Error("Invalid image filter");
      let sampler = this._imageSamplers.get(filter);
      if (!sampler) {
        sampler = this.device.createSampler({ minFilter: filter, magFilter: filter, addressModeU: "clamp-to-edge", addressModeV: "clamp-to-edge" });
        this._imageSamplers.set(filter, sampler);
      }
      const bindGroup = this.device.createBindGroup({
        layout: this._textBindGroupLayout,
        entries: [{ binding: 0, resource: texture.createView() }, { binding: 1, resource: sampler }]
      });
      this._batches.push({
        kind: "image",
        startVertex: this._textVertexCount,
        vertexCount: 0,
        blendMode: this._currentBlendMode(),
        isText: true,
        imageBindGroup: bindGroup
      });
      const v0 = img.flipY ? 1 : 0, v1 = img.flipY ? 0 : 1;
      const vertices = [[x, y, 0, v0], [x + w, y, 1, v0], [x + w, y + h, 1, v1], [x, y, 0, v0], [x + w, y + h, 1, v1], [x, y + h, 0, v1]];
      for (const [px, py, u, v] of vertices) {
        const pos = transformPoint(this._state.matrix, px, py);
        this._pushTextVertex(pos[0], pos[1], u, v, this._state.tint);
      }
    }
    _initText() {
      this._textEngine = this.host.createTextEngine();
      if (this._textEngine) {
        this._textAtlas = new GlyphAtlas(this.device, this.device.queue, {
          initialSize: 512,
          maxSize: 4096,
          maxEntries: 65536
        });
      }
      this._deferText = false;
    }
    _requireTextSubsystem() {
      if (this._deferText) this._initText();
      if (!this._textEngine || !this._textAtlas) return null;
      return { engine: this._textEngine, atlas: this._textAtlas };
    }
    _resolveTextRect(x, y, width2, height2) {
      let tx = x;
      let ty = y;
      let tw = width2;
      let th = height2;
      switch (this._state.rectMode) {
        case P5_CONST.RADIUS:
          tw *= 2;
          tx -= tw * 0.5;
          if (th !== void 0) {
            th *= 2;
            ty -= th * 0.5;
          }
          break;
        case P5_CONST.CENTER:
          tx -= tw * 0.5;
          if (th !== void 0) {
            ty -= th * 0.5;
          }
          break;
        case P5_CONST.CORNERS:
          tw -= tx;
          if (th !== void 0) {
            th -= ty;
          }
          break;
        case P5_CONST.CORNER:
        default:
          break;
      }
      if (tw < 0) {
        tx += tw;
        tw = -tw;
      }
      if (th !== void 0 && th < 0) {
        ty += th;
        th = -th;
      }
      return { x: tx, y: ty, width: tw, height: th };
    }
    _layoutText(text, width2, height2) {
      const subsystem = this._requireTextSubsystem();
      if (!subsystem) {
        return {
          glyphs: [],
          tightWidth: 0,
          fontWidth: 0,
          ascent: 0,
          descent: 0,
          fontAscent: 0,
          fontDescent: 0,
          fontCapHeight: 0,
          firstBaseline: 0,
          totalHeight: 0,
          lineCount: 0
        };
      }
      const wrapMode = width2 === null ? 2 : this._state.textWrap === "CHAR" ? 1 : 0;
      const alignH = this._state.textAlignH === "center" ? 1 : this._state.textAlignH === "right" ? 2 : 0;
      const styleCode = this._resolvedStyleCode();
      const resolvedWeight = this._resolvedTextWeight();
      const layout = subsystem.engine.layoutText({
        text,
        family: this._state.textFontFamily,
        fontSize: this._state.textSize,
        lineHeight: this._state.textLeading,
        width: width2,
        height: height2,
        alignH,
        wrapMode,
        weight: resolvedWeight,
        style: styleCode,
        axisQuantization: this._state.textAxisQuantization,
        axes: this._resolvedTextAxes(resolvedWeight)
      });
      if (this._textMetricsDebug) {
        if (this._textMetricsDebugVerbose) {
          this._debugTextMetrics("layout-call", {
            req: {
              family: this._state.textFontFamily,
              fontSize: this._state.textSize,
              lineHeight: this._state.textLeading,
              width: width2,
              height: height2,
              textLen: text.length,
              textSample: text.slice(0, 32),
              alignH,
              wrapMode,
              styleCode,
              resolvedWeight
            },
            layout: {
              glyphCount: layout.glyphs.length,
              tightWidth: layout.tightWidth,
              fontWidth: layout.fontWidth,
              ascent: layout.ascent,
              descent: layout.descent,
              firstBaseline: layout.firstBaseline,
              totalHeight: layout.totalHeight,
              lineCount: layout.lineCount,
              glyphSample: layout.glyphs.slice(0, 3).map((glyph) => ({ x: glyph.x, y: glyph.y }))
            }
          });
        }
        const finiteCore = Number.isFinite(layout.tightWidth) && Number.isFinite(layout.fontWidth) && Number.isFinite(layout.ascent) && Number.isFinite(layout.descent) && Number.isFinite(layout.firstBaseline) && Number.isFinite(layout.totalHeight) && Number.isFinite(layout.lineCount);
        let finiteGlyphs = true;
        for (let i = 0; i < layout.glyphs.length; i++) {
          const glyph = layout.glyphs[i];
          if (!Number.isFinite(glyph.x) || !Number.isFinite(glyph.y)) {
            finiteGlyphs = false;
            break;
          }
        }
        if (!finiteCore || !finiteGlyphs) {
          this._debugTextMetrics("layout-non-finite", {
            req: {
              family: this._state.textFontFamily,
              fontSize: this._state.textSize,
              lineHeight: this._state.textLeading,
              width: width2,
              height: height2,
              textLen: text.length,
              alignH,
              wrapMode,
              styleCode,
              resolvedWeight
            },
            layout: {
              glyphCount: layout.glyphs.length,
              tightWidth: layout.tightWidth,
              fontWidth: layout.fontWidth,
              ascent: layout.ascent,
              descent: layout.descent,
              firstBaseline: layout.firstBaseline,
              totalHeight: layout.totalHeight,
              lineCount: layout.lineCount,
              glyphSample: layout.glyphs.slice(0, 6).map((glyph) => ({ x: glyph.x, y: glyph.y }))
            }
          });
        }
      }
      return layout;
    }
    _computeTextBounds(source, x, y, maxWidth, maxHeight, tight = true) {
      let tx = toNumber(x);
      let ty = toNumber(y);
      let width2 = null;
      let height2 = null;
      if (maxWidth !== void 0) {
        const rect = this._resolveTextRect(tx, ty, toNumber(maxWidth), maxHeight === void 0 ? void 0 : toNumber(maxHeight));
        tx = rect.x;
        ty = rect.y;
        width2 = Math.max(0, rect.width);
        height2 = rect.height === void 0 ? null : Math.max(0, rect.height);
      }
      const layout = this._layoutText(source, width2, height2);
      const measuredTight = layout.tightWidth;
      const measureW = tight ? measuredTight : layout.fontWidth;
      if (width2 === null) {
        if (this._state.textAlignH === "center") tx -= measureW * 0.5;
        else if (this._state.textAlignH === "right") tx -= measureW;
      } else {
        if (this._state.textAlignH === "center") tx += (width2 - measureW) * 0.5;
        else if (this._state.textAlignH === "right") tx += width2 - measureW;
      }
      const layoutTopY = this._resolveTextTopY(ty, height2, layout);
      return {
        x: tx,
        y: layoutTopY,
        w: measureW,
        h: layout.totalHeight
      };
    }
    _resolveTextTopY(y, boxHeight, layout) {
      const fontMetrics = this._resolvedFontBoxMetrics(layout);
      const baselineShift = this._textBaselineShift(fontMetrics);
      if (boxHeight !== null) {
        const h = Math.max(0, boxHeight);
        switch (this._state.textAlignV) {
          case "center":
            return y + (h - layout.totalHeight) * 0.5;
          case "bottom":
            return y + (h - layout.totalHeight);
          case "top":
            return y + fontMetrics.ascent - layout.ascent;
          case "alphabetic":
            return y - layout.ascent;
          default:
            return y;
        }
      }
      return y - baselineShift - layout.ascent;
    }
    _emitTextStroke(x, y, glyph, color, radius, blendMode) {
      const offsets = [
        [-radius, 0],
        [radius, 0],
        [0, -radius],
        [0, radius],
        [-radius, -radius],
        [radius, -radius],
        [-radius, radius],
        [radius, radius]
      ];
      for (const [ox, oy] of offsets) {
        this._emitTextQuad(
          x + ox,
          y + oy,
          glyph,
          color,
          blendMode
        );
      }
    }
    _emitTextQuad(x, y, glyph, color, blendMode) {
      const x0 = x;
      const y0 = y;
      const x1 = x + glyph.width;
      const y1 = y + glyph.height;
      const p0 = transformPoint(this._state.matrix, x0, y0);
      const p1 = transformPoint(this._state.matrix, x1, y0);
      const p2 = transformPoint(this._state.matrix, x1, y1);
      const p3 = transformPoint(this._state.matrix, x0, y1);
      this._ensureBatch(blendMode, true);
      this._pushTextVertex(p0[0], p0[1], glyph.u0, glyph.v0, color);
      this._pushTextVertex(p1[0], p1[1], glyph.u1, glyph.v0, color);
      this._pushTextVertex(p2[0], p2[1], glyph.u1, glyph.v1, color);
      this._pushTextVertex(p0[0], p0[1], glyph.u0, glyph.v0, color);
      this._pushTextVertex(p2[0], p2[1], glyph.u1, glyph.v1, color);
      this._pushTextVertex(p3[0], p3[1], glyph.u0, glyph.v1, color);
    }
    _parseTextAlignH(value) {
      const v = String(value).toLowerCase();
      if (value === this.CENTER || v === "center" || v === "middle") return "center";
      if (value === this.RIGHT || v === "right" || v === "end") return "right";
      return "left";
    }
    _parseTextAlignV(value) {
      const v = String(value).toLowerCase();
      if (value === this.CENTER || v === "center" || v === "middle") return "center";
      if (value === this.TOP || v === "top" || v === "hanging") return "top";
      if (value === this.BOTTOM || v === "bottom" || v === "ideographic") return "bottom";
      return "alphabetic";
    }
    _parseTextStyle(value) {
      const v = String(value).toLowerCase().trim();
      if (v === "bold italic" || v === "italic bold" || value === this.BOLDITALIC) return "bold italic";
      if (v === "bold" || value === this.BOLD) return "bold";
      if (v === "italic" || value === this.ITALIC || v === "oblique") return "italic";
      return "normal";
    }
    _resolvedTextWeight() {
      if (this._state.textWeightSet) return this._state.textWeight;
      if (this._state.textStyle === "bold" || this._state.textStyle === "bold italic") return 700;
      return 400;
    }
    _resolvedStyleCode() {
      return this._state.textStyle === "italic" || this._state.textStyle === "bold italic" ? 1 : 0;
    }
    _resolvedTextAxes(resolvedWeight) {
      const axes = { ...this._state.textAxes };
      if (this._state.textWeightSet && !Number.isFinite(axes.wght)) {
        axes.wght = resolvedWeight;
      }
      return axes;
    }
    _resolvedFontBoxMetrics(layout) {
      const ascent = Number.isFinite(layout.fontAscent) && layout.fontAscent > 0 ? layout.fontAscent : Math.max(0, layout.ascent);
      const descent = Number.isFinite(layout.fontDescent) && layout.fontDescent >= 0 ? layout.fontDescent : Math.max(0, layout.descent);
      const capHeight = Number.isFinite(layout.fontCapHeight) && layout.fontCapHeight > 0 ? layout.fontCapHeight : ascent;
      const metricTotal = ascent + descent;
      const emTarget = Number.isFinite(this._state.textSize) && this._state.textSize > 0 ? this._state.textSize : metricTotal;
      const emScale = metricTotal > 0 ? clamp(emTarget / metricTotal, 0.25, 4) : 1;
      const emAscent = ascent * emScale;
      const emDescent = descent * emScale;
      return { ascent, descent, capHeight, emAscent, emDescent };
    }
    _textBaselineShift(fontMetrics) {
      switch (this._state.textAlignV) {
        case "top":
          return -fontMetrics.emAscent;
        case "bottom":
          return fontMetrics.emDescent;
        case "center":
          return (fontMetrics.emDescent - fontMetrics.emAscent) * 0.5;
        case "alphabetic":
        default:
          return 0;
      }
    }
    _measureTextGlyphInkExtents(text, alphaThreshold = 0) {
      const subsystem = this._requireTextSubsystem();
      if (!subsystem) return null;
      const layout = this._layoutText(text, null, null);
      if (layout.glyphs.length === 0) return null;
      let minLeft = Number.POSITIVE_INFINITY;
      let maxRight = Number.NEGATIVE_INFINITY;
      let minTop = Number.POSITIVE_INFINITY;
      let maxBottom = Number.NEGATIVE_INFINITY;
      for (const glyph of layout.glyphs) {
        const atlasGlyph = subsystem.atlas.ensureGlyph(glyph.key, subsystem.engine);
        if (!atlasGlyph) continue;
        const inkX0 = alphaThreshold > 0 ? atlasGlyph.inkX0 : 0;
        const inkX1 = alphaThreshold > 0 ? atlasGlyph.inkX1 : atlasGlyph.width;
        const left = glyph.x + atlasGlyph.left + inkX0;
        const right = glyph.x + atlasGlyph.left + inkX1;
        const top = glyph.y - atlasGlyph.top;
        const bottom = top + atlasGlyph.height;
        if (left < minLeft) minLeft = left;
        if (right > maxRight) maxRight = right;
        if (top < minTop) minTop = top;
        if (bottom > maxBottom) maxBottom = bottom;
      }
      if (!Number.isFinite(minLeft) || !Number.isFinite(maxRight) || !Number.isFinite(minTop) || !Number.isFinite(maxBottom)) return null;
      const baseline = Number.isFinite(layout.firstBaseline) && layout.firstBaseline > 0 ? layout.firstBaseline : layout.ascent;
      if (this._textMetricsDebug && !Number.isFinite(baseline)) {
        this._debugTextMetrics("baseline-non-finite", {
          text,
          layout: {
            firstBaseline: layout.firstBaseline,
            ascent: layout.ascent,
            descent: layout.descent,
            totalHeight: layout.totalHeight,
            lineCount: layout.lineCount,
            glyphCount: layout.glyphs.length
          }
        });
      }
      return {
        minX: minLeft,
        maxX: maxRight,
        top: minTop,
        bottom: maxBottom,
        baseline,
        layout
      };
    }
    _measureTextBlockTightWidth(source, alphaThreshold = 0) {
      const lines = source.split(/\r?\n/g);
      let maxWidth = 0;
      for (const line of lines) {
        const measured = this._measureTextGlyphInkExtents(line, alphaThreshold);
        if (!measured) continue;
        maxWidth = Math.max(maxWidth, Math.max(0, measured.maxX - measured.minX));
      }
      return maxWidth;
    }
    _debugTextMetrics(label, payload) {
      if (!this._textMetricsDebug || this._textMetricsDebugBudget <= 0) return;
      this._textMetricsDebugBudget -= 1;
      try {
        console.log(`[p5gpu][text-metrics][${label}] ${JSON.stringify(payload)}`);
      } catch {
        console.log(`[p5gpu][text-metrics][${label}] (unserializable payload)`);
      }
    }
    _parseVariationSettings(settings) {
      const out = {};
      const regex = /[\"']?([A-Za-z0-9]{4})[\"']?\\s*([+-]?\\d*\\.?\\d+)/g;
      let match = regex.exec(settings);
      while (match) {
        const tag = match[1];
        const value = Number(match[2]);
        if (Number.isFinite(value)) out[tag] = value;
        match = regex.exec(settings);
      }
      return out;
    }
    _formatVariationSettings(axes) {
      return Object.entries(axes).map(([tag, value]) => `"${tag}" ${value}`).join(", ");
    }
    _syncTextBindGroup() {
      if (!this._textAtlas) return false;
      if (this._textBindGroup && this._textBindGroupAtlasVersion === this._textAtlas.version) {
        return true;
      }
      this._textBindGroup = this.device.createBindGroup({
        layout: this._textBindGroupLayout,
        entries: [
          { binding: 0, resource: this._textAtlas.textureView() },
          { binding: 1, resource: this._textAtlas.sampler }
        ]
      });
      this._textBindGroupAtlasVersion = this._textAtlas.version;
      return true;
    }
    _parseColor(v1, v2, v3, v4) {
      if (typeof v1 === "string") {
        const parsed = this._parseColorString(v1);
        if (parsed) return parsed;
      }
      if (Array.isArray(v1) || ArrayBuffer.isView(v1)) {
        const arr = Array.from(v1).slice(0, 4).map((v) => toNumber(v));
        if (arr.length === 0) return [0, 0, 0, 1];
        if (arr.length === 1) arr.push(arr[0], arr[0], this._state.colorMaxes[3]);
        if (arr.length === 2) {
          const gray = arr[0];
          const alpha = arr[1];
          arr[1] = gray;
          arr.push(gray, alpha);
        }
        if (arr.length === 3) arr.push(this._state.colorMaxes[3]);
        const maxes2 = this._state.colorMaxes;
        const looksNormalized = arr.every((value) => value >= 0 && value <= 1);
        if (looksNormalized) {
          return [clamp(arr[0]), clamp(arr[1]), clamp(arr[2]), clamp(arr[3])];
        }
        return this._numericColorToRgba(arr[0], arr[1], arr[2], arr[3], maxes2);
      }
      if (typeof v1 === "object" && v1) {
        const maybeLevels = v1;
        if (maybeLevels.levels && maybeLevels.levels.length >= 3) {
          const lv = maybeLevels.levels;
          return [clamp((lv[0] ?? 0) / 255), clamp((lv[1] ?? 0) / 255), clamp((lv[2] ?? 0) / 255), clamp((lv[3] ?? 255) / 255)];
        }
      }
      const n1 = toNumber(v1, 0);
      const hasV2 = v2 !== void 0;
      const hasV3 = v3 !== void 0;
      const hasV4 = v4 !== void 0;
      const maxes = this._state.colorMaxes;
      if (!hasV2 && !hasV3 && !hasV4) {
        return this._numericColorToRgba(n1, n1, n1, maxes[3], maxes);
      }
      if (hasV2 && !hasV3 && !hasV4) {
        const n22 = toNumber(v2, maxes[3]);
        return this._numericColorToRgba(n1, n1, n1, n22, maxes);
      }
      const n2 = toNumber(v2, 0);
      const n3 = toNumber(v3, 0);
      const n4 = hasV4 ? toNumber(v4, maxes[3]) : maxes[3];
      return this._numericColorToRgba(n1, n2, n3, n4, maxes);
    }
    _numericColorToRgba(c1, c2, c3, a, maxes) {
      const alpha = clamp(a / maxes[3]);
      if (this._state.colorMode === this.HSB) {
        const h = clamp(c1 / maxes[0]);
        const s = clamp(c2 / maxes[1]);
        const b = clamp(c3 / maxes[2]);
        const [r, g6, bb] = hsbToRgb(h, s, b);
        return [r, g6, bb, alpha];
      }
      if (this._state.colorMode === this.HSL) {
        const h = clamp(c1 / maxes[0]);
        const s = clamp(c2 / maxes[1]);
        const l = clamp(c3 / maxes[2]);
        const [r, g6, bb] = hslToRgb(h, s, l);
        return [r, g6, bb, alpha];
      }
      return [
        clamp(c1 / maxes[0]),
        clamp(c2 / maxes[1]),
        clamp(c3 / maxes[2]),
        alpha
      ];
    }
    _parseColorString(value) {
      const input = value.trim().toLowerCase();
      const named = /* @__PURE__ */ new Map([
        ["black", [0, 0, 0, 1]],
        ["white", [1, 1, 1, 1]],
        ["red", [1, 0, 0, 1]],
        ["green", [0, 0.5, 0, 1]],
        ["blue", [0, 0, 1, 1]],
        ["transparent", [0, 0, 0, 0]]
      ]);
      if (named.has(input)) return named.get(input);
      if (/^#[0-9a-f]{3}$/.test(input)) {
        const r = parseInt(input[1] + input[1], 16);
        const g6 = parseInt(input[2] + input[2], 16);
        const b = parseInt(input[3] + input[3], 16);
        return [r / 255, g6 / 255, b / 255, 1];
      }
      if (/^#[0-9a-f]{4}$/.test(input)) {
        const r = parseInt(input[1] + input[1], 16);
        const g6 = parseInt(input[2] + input[2], 16);
        const b = parseInt(input[3] + input[3], 16);
        const a = parseInt(input[4] + input[4], 16);
        return [r / 255, g6 / 255, b / 255, a / 255];
      }
      if (/^#[0-9a-f]{6}$/.test(input)) {
        const r = parseInt(input.slice(1, 3), 16);
        const g6 = parseInt(input.slice(3, 5), 16);
        const b = parseInt(input.slice(5, 7), 16);
        return [r / 255, g6 / 255, b / 255, 1];
      }
      if (/^#[0-9a-f]{8}$/.test(input)) {
        const r = parseInt(input.slice(1, 3), 16);
        const g6 = parseInt(input.slice(3, 5), 16);
        const b = parseInt(input.slice(5, 7), 16);
        const a = parseInt(input.slice(7, 9), 16);
        return [r / 255, g6 / 255, b / 255, a / 255];
      }
      const rgbMatch = input.match(/^rgba?\((.+)\)$/);
      if (rgbMatch) {
        const parts = rgbMatch[1].split(",").map((p2) => p2.trim());
        if (parts.length === 3 || parts.length === 4) {
          const r = parseRgbLikeComponent(parts[0]);
          const g6 = parseRgbLikeComponent(parts[1]);
          const b = parseRgbLikeComponent(parts[2]);
          let a = 255;
          if (parts.length === 4) {
            const alphaRaw = parts[3];
            if (alphaRaw.endsWith("%")) {
              a = clamp(Number(alphaRaw.slice(0, -1)) / 100) * 255;
            } else {
              const alpha = Number(alphaRaw);
              a = alpha <= 1 ? clamp(alpha) * 255 : clamp(alpha, 0, 255);
            }
          }
          return [clamp(r / 255), clamp(g6 / 255), clamp(b / 255), clamp(a / 255)];
        }
      }
      return null;
    }
    _resolveRect(x, y, w, h) {
      let rx = toNumber(x);
      let ry = toNumber(y);
      let rw = toNumber(w);
      let rh = h === void 0 ? rw : toNumber(h);
      switch (this._state.rectMode) {
        case P5_CONST.CORNERS: {
          const x0 = rx;
          const y0 = ry;
          const x2 = rw;
          const y2 = rh;
          const left = Math.min(x0, x2);
          const top = Math.min(y0, y2);
          rx = left;
          ry = top;
          rw = Math.abs(x2 - x0);
          rh = Math.abs(y2 - y0);
          break;
        }
        case P5_CONST.CENTER:
          rx -= rw * 0.5;
          ry -= rh * 0.5;
          break;
        case P5_CONST.RADIUS:
          rx -= rw;
          ry -= rh;
          rw *= 2;
          rh *= 2;
          break;
        case P5_CONST.CORNER:
        default:
          break;
      }
      if (rw < 0) {
        rx += rw;
        rw = -rw;
      }
      if (rh < 0) {
        ry += rh;
        rh = -rh;
      }
      return { x: rx, y: ry, w: rw, h: rh };
    }
    _resolveEllipse(x, y, w, h) {
      let xx = toNumber(x);
      let yy = toNumber(y);
      let ww = toNumber(w);
      let hh = h === void 0 ? ww : toNumber(h);
      switch (this._state.ellipseMode) {
        case P5_CONST.CORNER:
          return {
            cx: xx + ww * 0.5,
            cy: yy + hh * 0.5,
            rx: Math.abs(ww) * 0.5,
            ry: Math.abs(hh) * 0.5
          };
        case P5_CONST.CORNERS: {
          const x2 = ww;
          const y2 = hh;
          return {
            cx: (xx + x2) * 0.5,
            cy: (yy + y2) * 0.5,
            rx: Math.abs(x2 - xx) * 0.5,
            ry: Math.abs(y2 - yy) * 0.5
          };
        }
        case P5_CONST.RADIUS:
          return {
            cx: xx,
            cy: yy,
            rx: Math.abs(ww),
            ry: Math.abs(hh)
          };
        case P5_CONST.CENTER:
        default:
          return {
            cx: xx,
            cy: yy,
            rx: Math.abs(ww) * 0.5,
            ry: Math.abs(hh) * 0.5
          };
      }
    }
    _ellipseSegments(rx, ry, span) {
      const arcLength = Math.max(EPS, Math.abs(span));
      const circumference = Math.PI * 2 * Math.sqrt((rx * rx + ry * ry) * 0.5);
      const scaledLength = circumference * (arcLength / (Math.PI * 2));
      return this.optimizedMode ? Math.max(8, Math.ceil(scaledLength / 8)) : Math.max(12, Math.ceil(scaledLength / 4));
    }
    _buildEllipsePoints(cx, cy, rx, ry, start, stop) {
      const segments = this._ellipseSegments(rx, ry, stop - start);
      const points = [];
      const step = (stop - start) / segments;
      for (let i = 0; i <= segments; i++) {
        const t = start + step * i;
        points.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]);
      }
      if (points.length > 1) {
        const first = points[0];
        const last = points[points.length - 1];
        if (Math.hypot(first[0] - last[0], first[1] - last[1]) < 1e-3) {
          points.pop();
        }
      }
      return points;
    }
    _buildRoundedRectPoints(x, y, w, h, radii) {
      const maxR = Math.min(w, h) * 0.5;
      let tl = clamp(radii[0], 0, maxR);
      let tr = clamp(radii[1], 0, maxR);
      let br = clamp(radii[2], 0, maxR);
      let bl = clamp(radii[3], 0, maxR);
      if (tl + tr > w && w > EPS) {
        const scale = w / (tl + tr);
        tl *= scale;
        tr *= scale;
      }
      if (bl + br > w && w > EPS) {
        const scale = w / (bl + br);
        bl *= scale;
        br *= scale;
      }
      const segFor = (r) => this.optimizedMode ? Math.max(2, Math.ceil(Math.PI * 0.5 * r / 8)) : Math.max(3, Math.ceil(Math.PI * 0.5 * r / 4));
      const points = [];
      const addArc = (cx, cy, r, start, end) => {
        if (r <= EPS) {
          points.push([cx, cy]);
          return;
        }
        const segs = segFor(r);
        for (let i = 0; i <= segs; i++) {
          const t = start + (end - start) * (i / segs);
          points.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]);
        }
      };
      addArc(x + w - tr, y + tr, tr, -Math.PI * 0.5, 0);
      addArc(x + w - br, y + h - br, br, 0, Math.PI * 0.5);
      addArc(x + bl, y + h - bl, bl, Math.PI * 0.5, Math.PI);
      addArc(x + tl, y + tl, tl, Math.PI, Math.PI * 1.5);
      const deduped = [];
      for (const p2 of points) {
        const prev = deduped[deduped.length - 1];
        if (!prev || Math.hypot(prev[0] - p2[0], prev[1] - p2[1]) > 1e-3) {
          deduped.push(p2);
        }
      }
      if (deduped.length > 1) {
        const first = deduped[0];
        const last = deduped[deduped.length - 1];
        if (Math.hypot(first[0] - last[0], first[1] - last[1]) < 1e-3) {
          deduped.pop();
        }
      }
      return deduped;
    }
    _emitLocalTriangle(a, b, c, color) {
      const ta = transformPoint(this._state.matrix, a[0], a[1]);
      const tb = transformPoint(this._state.matrix, b[0], b[1]);
      const tc = transformPoint(this._state.matrix, c[0], c[1]);
      this._emitTriangle(ta, tb, tc, color);
    }
    _emitTriangle(a, b, c, color) {
      const blend = this._currentBlendMode();
      this._ensureBatch(blend, false);
      this._pushVertex(a[0], a[1], color);
      this._pushVertex(b[0], b[1], color);
      this._pushVertex(c[0], c[1], color);
    }
    _emitPolygonFillLocal(rings, color) {
      const validRings = rings.filter((ring) => ring.length >= 3);
      if (validRings.length === 0) return;
      if (validRings.length === 1 && this._shouldUseStencilFill(validRings[0], color)) {
        this._emitStencilFillLocal(validRings[0], color);
        return;
      }
      const flat = [];
      const holes = [];
      let cursor = 0;
      for (let i = 0; i < validRings.length; i++) {
        const ring = validRings[i];
        if (i > 0) holes.push(cursor);
        for (const p2 of ring) {
          flat.push(p2[0], p2[1]);
          cursor += 1;
        }
      }
      const indices = earcut(flat, holes.length > 0 ? holes : void 0, 2);
      for (let i = 0; i + 2 < indices.length; i += 3) {
        const ia = indices[i] * 2;
        const ib = indices[i + 1] * 2;
        const ic = indices[i + 2] * 2;
        const a = [flat[ia], flat[ia + 1]];
        const b = [flat[ib], flat[ib + 1]];
        const c = [flat[ic], flat[ic + 1]];
        this._emitLocalTriangle(a, b, c, color);
      }
    }
    _emitStencilFillLocal(ring, color) {
      const path = [];
      for (const p2 of ring) {
        const tp = transformPoint(this._state.matrix, p2[0], p2[1]);
        const prev = path[path.length - 1];
        if (!prev || Math.hypot(tp[0] - prev[0], tp[1] - prev[1]) > EPS) {
          path.push(tp);
        }
      }
      if (path.length > 1) {
        const first = path[0];
        const last = path[path.length - 1];
        if (Math.hypot(first[0] - last[0], first[1] - last[1]) <= EPS) {
          path.pop();
        }
      }
      if (path.length < 3) return;
      let minX = Number.POSITIVE_INFINITY;
      let minY = Number.POSITIVE_INFINITY;
      let maxX = Number.NEGATIVE_INFINITY;
      let maxY = Number.NEGATIVE_INFINITY;
      for (const p2 of path) {
        minX = Math.min(minX, p2[0]);
        minY = Math.min(minY, p2[1]);
        maxX = Math.max(maxX, p2[0]);
        maxY = Math.max(maxY, p2[1]);
      }
      const blend = this._currentBlendMode();
      const anchor = path[0];
      this._ensureBatch(blend, false, "stencilFillMask");
      for (let i = 1; i + 1 < path.length; i++) {
        const b = path[i];
        const c = path[i + 1];
        this._pushTriangleVertices(anchor[0], anchor[1], b[0], b[1], c[0], c[1], color);
      }
      this._ensureBatch(blend, false, "stencilFillCover");
      this._pushCoverQuad(minX - 1, minY - 1, maxX + 1, maxY + 1, color);
    }
    _shouldUseStencilFill(ring, color) {
      if (!ENABLE_STENCIL_FILLS) return false;
      if (this._state.eraseMode || this._stencilUnavailable) return false;
      if (color[3] < 0.999) return true;
      if (ring.length >= STENCIL_FILL_SEGMENT_THRESHOLD) return true;
      return this._pathHasSelfIntersection(ring);
    }
    _pathHasSelfIntersection(path) {
      const n = path.length;
      if (n < 4) return false;
      for (let i = 0; i < n; i++) {
        const a0 = path[i];
        const a1 = path[(i + 1) % n];
        for (let j = i + 1; j < n; j++) {
          if (Math.abs(i - j) <= 1) continue;
          if (i === 0 && j === n - 1) continue;
          const b0 = path[j];
          const b1 = path[(j + 1) % n];
          if (segmentsIntersect(a0, a1, b0, b1)) return true;
        }
      }
      return false;
    }
    _emitStrokePathLocal(points, closed, color) {
      if (points.length === 0) return;
      const transformed = points.map((p2) => transformPoint(this._state.matrix, p2[0], p2[1]));
      this._emitStrokePathScreen(transformed, closed, color);
    }
    _emitStrokePathScreen(points, closed, color) {
      if (points.length === 0) return;
      const scale = this._estimatedStrokeScale();
      const weight = Math.max(1e-4, this._state.strokeWeight * scale);
      const half = weight * 0.5;
      const path = [];
      for (const p2 of points) {
        const prev = path[path.length - 1];
        if (!prev || Math.hypot(p2[0] - prev[0], p2[1] - prev[1]) > EPS) {
          path.push([p2[0], p2[1]]);
        }
      }
      if (closed && path.length > 1) {
        const first = path[0];
        const last = path[path.length - 1];
        if (Math.hypot(first[0] - last[0], first[1] - last[1]) <= EPS) {
          path.pop();
        }
      }
      if (path.length === 0) return;
      const blend = this._currentBlendMode();
      const emitDot = (p2) => {
        this._ensureBatch(blend, false, "geom");
        if (this._state.strokeCap === this.ROUND) {
          this._emitRoundCap(p2, [1, 0], half, color);
          this._emitRoundCap(p2, [-1, 0], half, color);
        } else {
          this._pushTriangleVertices(p2[0] - half, p2[1] - half, p2[0] + half, p2[1] - half, p2[0] + half, p2[1] + half, color);
          this._pushTriangleVertices(p2[0] - half, p2[1] - half, p2[0] + half, p2[1] + half, p2[0] - half, p2[1] + half, color);
        }
      };
      if (path.length === 1) {
        emitDot(path[0]);
        return;
      }
      const isClosed = closed && path.length > 2;
      if (!isClosed && (this._state.strokeCap === this.SQUARE || this._state.strokeCap === this.PROJECT)) {
        const first = path[0];
        const second = path[1];
        const last = path[path.length - 1];
        const prev = path[path.length - 2];
        const d0 = normalize(second[0] - first[0], second[1] - first[1]);
        const d1 = normalize(last[0] - prev[0], last[1] - prev[1]);
        first[0] -= d0[0] * half;
        first[1] -= d0[1] * half;
        last[0] += d1[0] * half;
        last[1] += d1[1] * half;
      }
      const n = path.length;
      const segCount = isClosed ? n : n - 1;
      if (segCount <= 0) {
        emitDot(path[0]);
        return;
      }
      const joinMode = this._state.strokeJoin === this.ROUND || this._state.strokeJoin === this.BEVEL || this._state.strokeJoin === this.MITER ? this._state.strokeJoin : this.MITER;
      const miterLimitRatio = this._state.strokeMiterLimit;
      const dirX = new Float64Array(segCount);
      const dirY = new Float64Array(segCount);
      const normalX = new Float64Array(segCount);
      const normalY = new Float64Array(segCount);
      const useStencilStroke = this._shouldUseStencilStroke(isClosed, segCount, color);
      const coverPad = half * Math.max(1, miterLimitRatio) + 2;
      let coverMinX = Number.POSITIVE_INFINITY;
      let coverMinY = Number.POSITIVE_INFINITY;
      let coverMaxX = Number.NEGATIVE_INFINITY;
      let coverMaxY = Number.NEGATIVE_INFINITY;
      for (const p2 of path) {
        coverMinX = Math.min(coverMinX, p2[0] - coverPad);
        coverMinY = Math.min(coverMinY, p2[1] - coverPad);
        coverMaxX = Math.max(coverMaxX, p2[0] + coverPad);
        coverMaxY = Math.max(coverMaxY, p2[1] + coverPad);
      }
      for (let i = 0; i < segCount; i++) {
        const a = path[i];
        const b = path[(i + 1) % n];
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const len = Math.hypot(dx, dy);
        if (len <= EPS) {
          emitDot(path[0]);
          return;
        }
        const ux = dx / len;
        const uy = dy / len;
        dirX[i] = ux;
        dirY[i] = uy;
        normalX[i] = -uy;
        normalY[i] = ux;
      }
      this._ensureBatch(blend, false, useStencilStroke ? "stencilStrokeMask" : "geom");
      const miterOffsetsAt = (vertexIndex, prevSeg, nextSeg) => {
        if (joinMode !== this.MITER) return null;
        let mx = normalX[prevSeg] + normalX[nextSeg];
        let my = normalY[prevSeg] + normalY[nextSeg];
        const mLen = Math.hypot(mx, my);
        if (mLen <= 1e-5) return null;
        mx /= mLen;
        my /= mLen;
        const dot = mx * normalX[prevSeg] + my * normalY[prevSeg];
        if (Math.abs(dot) <= 1e-5) return null;
        const miterLen = half / dot;
        if (!Number.isFinite(miterLen) || Math.abs(miterLen) > half * miterLimitRatio) {
          return null;
        }
        const p2 = path[vertexIndex];
        return [p2[0] + mx * miterLen, p2[1] + my * miterLen, p2[0] - mx * miterLen, p2[1] - my * miterLen];
      };
      const endpointOffsets = (vertexIndex, segmentIndex, prevSeg, nextSeg, canJoin) => {
        if (canJoin) {
          const miter = miterOffsetsAt(vertexIndex, prevSeg, nextSeg);
          if (miter) return miter;
        }
        const p2 = path[vertexIndex];
        const nx = normalX[segmentIndex] * half;
        const ny = normalY[segmentIndex] * half;
        return [p2[0] + nx, p2[1] + ny, p2[0] - nx, p2[1] - ny];
      };
      for (let seg = 0; seg < segCount; seg++) {
        const startIndex = seg;
        const endIndex = (seg + 1) % n;
        const startCanJoin = isClosed || startIndex > 0;
        const startPrevSeg = (seg - 1 + segCount) % segCount;
        const start = endpointOffsets(startIndex, seg, startPrevSeg, seg, startCanJoin);
        const endCanJoin = isClosed || endIndex < n - 1;
        const endNextSeg = (seg + 1) % segCount;
        const end = endpointOffsets(endIndex, seg, seg, endNextSeg, endCanJoin);
        this._pushTriangleVertices(start[0], start[1], start[2], start[3], end[2], end[3], color);
        this._pushTriangleVertices(start[0], start[1], end[2], end[3], end[0], end[1], color);
      }
      const emitJoin = (vertexIndex, prevSeg, nextSeg) => {
        if (miterOffsetsAt(vertexIndex, prevSeg, nextSeg)) return;
        const cross = dirX[prevSeg] * dirY[nextSeg] - dirY[prevSeg] * dirX[nextSeg];
        const dot = dirX[prevSeg] * dirX[nextSeg] + dirY[prevSeg] * dirY[nextSeg];
        if (Math.abs(cross) < 1e-4 && dot > 0) return;
        const turnSign = cross >= 0 ? 1 : -1;
        const outerSide = cross >= 0 ? -1 : 1;
        const fromX = normalX[prevSeg] * half * outerSide;
        const fromY = normalY[prevSeg] * half * outerSide;
        const toX = normalX[nextSeg] * half * outerSide;
        const toY = normalY[nextSeg] * half * outerSide;
        const p2 = path[vertexIndex];
        if (joinMode === this.ROUND) {
          this._emitRoundJoin(p2, fromX, fromY, toX, toY, half, turnSign, color);
          return;
        }
        this._pushTriangleVertices(p2[0], p2[1], p2[0] + fromX, p2[1] + fromY, p2[0] + toX, p2[1] + toY, color);
      };
      const joinCount = isClosed ? n : Math.max(0, n - 2);
      for (let i = 0; i < joinCount; i++) {
        const vertexIndex = isClosed ? i : i + 1;
        const prevSeg = (vertexIndex - 1 + segCount) % segCount;
        const nextSeg = vertexIndex % segCount;
        emitJoin(vertexIndex, prevSeg, nextSeg);
      }
      if (!isClosed) {
        if (this._state.strokeCap === this.ROUND) {
          const d0 = normalize(path[1][0] - path[0][0], path[1][1] - path[0][1]);
          const d1 = normalize(path[n - 1][0] - path[n - 2][0], path[n - 1][1] - path[n - 2][1]);
          this._emitRoundCap(path[0], [-d0[0], -d0[1]], half, color);
          this._emitRoundCap(path[n - 1], [d1[0], d1[1]], half, color);
        }
      }
      if (useStencilStroke) {
        this._ensureBatch(blend, false, "stencilStrokeCover");
        this._pushCoverQuad(coverMinX, coverMinY, coverMaxX, coverMaxY, color);
      }
    }
    _shouldUseStencilStroke(closed, segmentCount, color) {
      if (!ENABLE_STENCIL_STROKES) return false;
      if (this._state.eraseMode || this._stencilUnavailable) return false;
      if (color[3] < 0.999) return true;
      return closed && segmentCount >= STENCIL_STROKE_SEGMENT_THRESHOLD;
    }
    _pushCoverQuad(minX, minY, maxX, maxY, color) {
      if (!Number.isFinite(minX) || !Number.isFinite(minY) || !Number.isFinite(maxX) || !Number.isFinite(maxY) || maxX <= minX || maxY <= minY) {
        return;
      }
      this._pushTriangleVertices(minX, minY, maxX, minY, maxX, maxY, color);
      this._pushTriangleVertices(minX, minY, maxX, maxY, minX, maxY, color);
    }
    _emitRoundJoin(center, fromX, fromY, toX, toY, radius, sign2, color) {
      let a0 = Math.atan2(fromY, fromX);
      let a1 = Math.atan2(toY, toX);
      if (sign2 > 0) {
        while (a1 < a0) a1 += Math.PI * 2;
      } else {
        while (a1 > a0) a1 -= Math.PI * 2;
      }
      const delta = a1 - a0;
      const arcLen = Math.abs(delta) * radius;
      const steps = Math.min(64, Math.max(2, Math.ceil(arcLen / 3)));
      const cx = center[0], cy = center[1];
      let prevX = cx + Math.cos(a0) * radius;
      let prevY = cy + Math.sin(a0) * radius;
      for (let i = 1; i <= steps; i++) {
        const angle = a0 + delta * i / steps;
        const nextX = cx + Math.cos(angle) * radius;
        const nextY = cy + Math.sin(angle) * radius;
        this._pushTriangleVertices(cx, cy, prevX, prevY, nextX, nextY, color);
        prevX = nextX;
        prevY = nextY;
      }
    }
    _emitRoundCap(center, dir, radius, color) {
      const base = Math.atan2(dir[1], dir[0]);
      const start = base - Math.PI * 0.5;
      const end = base + Math.PI * 0.5;
      const steps = this.optimizedMode ? Math.min(64, Math.max(4, Math.ceil(Math.PI * radius / 6))) : Math.min(128, Math.max(8, Math.ceil(Math.PI * radius / 3)));
      const cx = center[0], cy = center[1];
      let prevX = cx + Math.cos(start) * radius;
      let prevY = cy + Math.sin(start) * radius;
      for (let i = 1; i <= steps; i++) {
        const angle = start + (end - start) * i / steps;
        const nextX = cx + Math.cos(angle) * radius;
        const nextY = cy + Math.sin(angle) * radius;
        this._pushTriangleVertices(cx, cy, prevX, prevY, nextX, nextY, color);
        prevX = nextX;
        prevY = nextY;
      }
    }
    /**
     * Wang's formula for cubic bezier subdivision count.
     * Returns the number of line segments needed to approximate the cubic bezier
     * within CURVE_TOLERANCE pixels of the true curve.
     */
    _wangCubicSegments(b0, b1, b2, b3) {
      const dx1 = b2[0] - 2 * b1[0] + b0[0];
      const dy1 = b2[1] - 2 * b1[1] + b0[1];
      const dx2 = b3[0] - 2 * b2[0] + b1[0];
      const dy2 = b3[1] - 2 * b2[1] + b1[1];
      const maxDeviation = Math.max(Math.hypot(dx1, dy1), Math.hypot(dx2, dy2));
      if (maxDeviation <= EPS) return CURVE_MIN_SEGMENTS;
      const strokeHalf = this._state.strokeWeight * this._estimatedStrokeScale() * 0.5;
      const tol = Math.min(CURVE_TOLERANCE, Math.max(0.05, strokeHalf * 0.1));
      const n = Math.ceil(Math.sqrt(Math.sqrt(3 / 8) * maxDeviation / tol));
      return Math.max(CURVE_MIN_SEGMENTS, Math.min(n, CURVE_MAX_SEGMENTS));
    }
    /**
     * Wang's formula for quadratic bezier subdivision count.
     */
    _wangQuadraticSegments(p0, p1, p2) {
      const dx = p2[0] - 2 * p1[0] + p0[0];
      const dy = p2[1] - 2 * p1[1] + p0[1];
      const maxDeviation = Math.hypot(dx, dy);
      if (maxDeviation <= EPS) return CURVE_MIN_SEGMENTS;
      const strokeHalf = this._state.strokeWeight * this._estimatedStrokeScale() * 0.5;
      const tol = Math.min(CURVE_TOLERANCE, Math.max(0.05, strokeHalf * 0.1));
      const n = Math.ceil(Math.sqrt(Math.sqrt(1 / 8) * maxDeviation / tol));
      return Math.max(CURVE_MIN_SEGMENTS, Math.min(n, CURVE_MAX_SEGMENTS));
    }
    /**
     * Converts 4 Catmull-Rom control points to 4 cubic bezier control points.
     * Uses the standard p5.js v2 catmullRomToBezier conversion.
     */
    _catmullRomToBezier(p0, p1, p2, p3, tightness) {
      const s = (1 - tightness) / 6;
      const b0 = [p1[0], p1[1]];
      const b1 = [p1[0] + (p2[0] - p0[0]) * s, p1[1] + (p2[1] - p0[1]) * s];
      const b2 = [p2[0] + (p1[0] - p3[0]) * s, p2[1] + (p1[1] - p3[1]) * s];
      const b3 = [p2[0], p2[1]];
      return [b0, b1, b2, b3];
    }
    _sampleCubicBezier(p0, p1, p2, p3, segments) {
      const steps = Math.max(2, Math.floor(segments));
      const out = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const mt = 1 - t;
        const x = mt * mt * mt * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t * t * t * p3[0];
        const y = mt * mt * mt * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t * t * t * p3[1];
        out.push([x, y]);
      }
      return out;
    }
    _sampleQuadraticBezier(p0, p1, p2, segments) {
      const steps = Math.max(2, Math.floor(segments));
      const out = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const mt = 1 - t;
        const x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0];
        const y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1];
        out.push([x, y]);
      }
      return out;
    }
    _sampleCatmullRom(p0, p1, p2, p3, segments, tightness) {
      const steps = Math.max(2, Math.floor(segments));
      const t = (1 - tightness) * 0.5;
      const out = [];
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const u2 = u * u;
        const u3 = u2 * u;
        const a0 = -t * u3 + 2 * t * u2 - t * u;
        const a1 = (2 - t) * u3 + (t - 3) * u2 + 1;
        const a2 = (t - 2) * u3 + (3 - 2 * t) * u2 + t * u;
        const a3 = t * u3 - t * u2;
        const x = a0 * p0[0] + a1 * p1[0] + a2 * p2[0] + a3 * p3[0];
        const y = a0 * p0[1] + a1 * p1[1] + a2 * p2[1] + a3 * p3[1];
        out.push([x, y]);
      }
      return out;
    }
    _effectiveFillColor() {
      if (!this._state.eraseMode) return this._state.fillColor;
      const alpha = 1 - this._state.eraseFillStrength / 255;
      return [0, 0, 0, clamp(alpha)];
    }
    _effectiveStrokeColor() {
      if (!this._state.eraseMode) return this._state.strokeColor;
      const alpha = 1 - this._state.eraseStrokeStrength / 255;
      return [0, 0, 0, clamp(alpha)];
    }
    _currentBlendMode() {
      if (this._state.eraseMode) return this.REPLACE;
      return this._state.blendMode;
    }
    _estimatedStrokeScale() {
      const m = this._state.matrix;
      const sx = Math.hypot(m[0], m[1]);
      const sy = Math.hypot(m[2], m[3]);
      return Math.max(1e-4, (sx + sy) * 0.5);
    }
    _ensureBatch(blendMode, isText, kind) {
      const batchKind = kind ?? (isText ? "text" : "geom");
      const batch = this._batches[this._batches.length - 1];
      if (!batch || batch.blendMode !== blendMode || batch.isText !== isText || batch.kind !== batchKind) {
        const startVertex = isText ? this._textVertexCount : this._geomVertexCount;
        this._batches.push({ kind: batchKind, startVertex, vertexCount: 0, blendMode, isText });
      }
    }
    _ensureGeomStagingCapacity(floatsNeeded) {
      const required = this._geomStagingCursor + floatsNeeded;
      if (required <= this._geomStagingBuffer.length) return;
      let newSize = this._geomStagingBuffer.length;
      while (newSize < required) newSize *= 2;
      const newBuf = new Float32Array(newSize);
      newBuf.set(this._geomStagingBuffer);
      this._geomStagingBuffer = newBuf;
    }
    _pushVertex(x, y, color) {
      this._ensureGeomStagingCapacity(GEOM_FLOATS_PER_VERTEX);
      const c = this._geomStagingCursor;
      this._geomStagingBuffer[c] = x;
      this._geomStagingBuffer[c + 1] = y;
      this._geomStagingBuffer[c + 2] = color[0];
      this._geomStagingBuffer[c + 3] = color[1];
      this._geomStagingBuffer[c + 4] = color[2];
      this._geomStagingBuffer[c + 5] = color[3];
      this._geomStagingCursor = c + GEOM_FLOATS_PER_VERTEX;
      this._geomVertexCount += 1;
      const batch = this._batches[this._batches.length - 1];
      if (batch) batch.vertexCount += 1;
    }
    /** Push a full triangle (3 vertices) in one call — avoids per-vertex overhead. */
    _pushTriangleVertices(ax, ay, bx, by, cx, cy, color) {
      this._ensureGeomStagingCapacity(GEOM_FLOATS_PER_VERTEX * 3);
      const buf = this._geomStagingBuffer;
      const r = color[0], g6 = color[1], b = color[2], a = color[3];
      let c = this._geomStagingCursor;
      buf[c] = ax;
      buf[c + 1] = ay;
      buf[c + 2] = r;
      buf[c + 3] = g6;
      buf[c + 4] = b;
      buf[c + 5] = a;
      c += 6;
      buf[c] = bx;
      buf[c + 1] = by;
      buf[c + 2] = r;
      buf[c + 3] = g6;
      buf[c + 4] = b;
      buf[c + 5] = a;
      c += 6;
      buf[c] = cx;
      buf[c + 1] = cy;
      buf[c + 2] = r;
      buf[c + 3] = g6;
      buf[c + 4] = b;
      buf[c + 5] = a;
      this._geomStagingCursor = c + 6;
      this._geomVertexCount += 3;
      this._batches[this._batches.length - 1].vertexCount += 3;
    }
    _pushTextVertex(x, y, u, v, color) {
      this._textVertices.push(x, y, u, v, color[0], color[1], color[2], color[3]);
      this._textVertexCount += 1;
      const batch = this._batches[this._batches.length - 1];
      if (batch) batch.vertexCount += 1;
    }
    _rescaleBufferedTextUVs(scale) {
      if (!Number.isFinite(scale) || scale <= 0 || scale === 1) return;
      for (let i = 2; i < this._textVertices.length; i += 8) {
        this._textVertices[i] *= scale;
        this._textVertices[i + 1] *= scale;
      }
    }
    _ensureGeomVertexBuffer(requiredBytes) {
      if (this._geomVertexBuffer && requiredBytes <= this._geomVertexBufferCapacityBytes) return;
      const newSize = Math.max(requiredBytes, Math.ceil(this._geomVertexBufferCapacityBytes * 1.5), 64 * 1024);
      try {
        this._geomVertexBuffer?.destroy();
      } catch (_) {
      }
      this._geomVertexBuffer = this.device.createBuffer({
        size: newSize,
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      });
      this._geomVertexBufferCapacityBytes = newSize;
    }
    _ensureTextVertexBuffer(requiredBytes) {
      if (this._textVertexBuffer && requiredBytes <= this._textVertexBufferCapacityBytes) return;
      const newSize = Math.max(requiredBytes, Math.ceil(this._textVertexBufferCapacityBytes * 1.5), 64 * 1024);
      try {
        this._textVertexBuffer?.destroy();
      } catch (_) {
      }
      this._textVertexBuffer = this.device.createBuffer({
        size: newSize,
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      });
      this._textVertexBufferCapacityBytes = newSize;
    }
    _ensureStencilTexture(sampleCount) {
      if (this._stencilUnavailable) return null;
      if (this._stencilTexture && this._stencilTextureSampleCount === sampleCount) {
        return this._stencilTexture;
      }
      try {
        this._stencilTexture?.destroy();
      } catch (_) {
      }
      this._stencilTexture = null;
      this._stencilTextureSampleCount = 0;
      try {
        const texture = this.device.createTexture({
          size: { width: this.width, height: this.height },
          sampleCount,
          format: STENCIL_TEXTURE_FORMAT,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        });
        this._stencilTexture = texture;
        this._stencilTextureSampleCount = sampleCount;
        return texture;
      } catch (_) {
        this._stencilUnavailable = true;
        return null;
      }
    }
    _stencilRenderPassAttachment(view) {
      return {
        view,
        depthLoadOp: "clear",
        depthStoreOp: "discard",
        depthClearValue: 1,
        stencilLoadOp: "clear",
        stencilStoreOp: "store",
        stencilClearValue: 0
      };
    }
    _getStrokeStencilPipeline(sampleCount) {
      const cacheKey = `${sampleCount}`;
      const existing = this._strokeStencilPipelineCache.get(cacheKey);
      if (existing) return existing;
      const pipeline = this.device.createRenderPipeline({
        layout: this._geomPipelineLayout,
        vertex: {
          module: this._geomShaderModule,
          entryPoint: "vsMain",
          buffers: [
            {
              arrayStride: GEOM_BYTES_PER_VERTEX,
              stepMode: "vertex",
              attributes: [
                { shaderLocation: 0, offset: 0, format: "float32x2" },
                { shaderLocation: 1, offset: 8, format: "float32x4" }
              ]
            }
          ]
        },
        fragment: {
          module: this._geomShaderModule,
          entryPoint: "fsMain",
          targets: [
            {
              format: this.format,
              writeMask: 0
            }
          ]
        },
        primitive: {
          topology: "triangle-list"
        },
        depthStencil: {
          format: STENCIL_TEXTURE_FORMAT,
          depthCompare: "always",
          depthWriteEnabled: false,
          stencilFront: { compare: "always", passOp: "replace" },
          stencilBack: { compare: "always", passOp: "replace" },
          stencilReadMask: 255,
          stencilWriteMask: 255
        },
        multisample: {
          count: sampleCount
        }
      });
      this._strokeStencilPipelineCache.set(cacheKey, pipeline);
      return pipeline;
    }
    _getStencilCoverPipeline(mode, sampleCount) {
      const cacheKey = `${mode}:${sampleCount}`;
      const existing = this._stencilCoverPipelineCache.get(cacheKey);
      if (existing) return existing;
      const pipeline = this.device.createRenderPipeline({
        layout: this._geomPipelineLayout,
        vertex: {
          module: this._geomShaderModule,
          entryPoint: "vsMain",
          buffers: [
            {
              arrayStride: GEOM_BYTES_PER_VERTEX,
              stepMode: "vertex",
              attributes: [
                { shaderLocation: 0, offset: 0, format: "float32x2" },
                { shaderLocation: 1, offset: 8, format: "float32x4" }
              ]
            }
          ]
        },
        fragment: {
          module: this._geomShaderModule,
          entryPoint: "fsMain",
          targets: [
            {
              format: this.format,
              blend: resolveBlendState(mode),
              writeMask: GPUColorWrite.ALL
            }
          ]
        },
        primitive: {
          topology: "triangle-list"
        },
        depthStencil: {
          format: STENCIL_TEXTURE_FORMAT,
          depthCompare: "always",
          depthWriteEnabled: false,
          stencilFront: { compare: "equal", passOp: "zero" },
          stencilBack: { compare: "equal", passOp: "zero" },
          stencilReadMask: 255,
          stencilWriteMask: 255
        },
        multisample: {
          count: sampleCount
        }
      });
      this._stencilCoverPipelineCache.set(cacheKey, pipeline);
      return pipeline;
    }
    _getFillStencilPipeline(sampleCount) {
      const cacheKey = `${sampleCount}`;
      const existing = this._fillStencilPipelineCache.get(cacheKey);
      if (existing) return existing;
      const pipeline = this.device.createRenderPipeline({
        layout: this._geomPipelineLayout,
        vertex: {
          module: this._geomShaderModule,
          entryPoint: "vsMain",
          buffers: [
            {
              arrayStride: GEOM_BYTES_PER_VERTEX,
              stepMode: "vertex",
              attributes: [
                { shaderLocation: 0, offset: 0, format: "float32x2" },
                { shaderLocation: 1, offset: 8, format: "float32x4" }
              ]
            }
          ]
        },
        fragment: {
          module: this._geomShaderModule,
          entryPoint: "fsMain",
          targets: [
            {
              format: this.format,
              writeMask: 0
            }
          ]
        },
        primitive: {
          topology: "triangle-list"
        },
        depthStencil: {
          format: STENCIL_TEXTURE_FORMAT,
          depthCompare: "always",
          depthWriteEnabled: false,
          stencilFront: { compare: "always", passOp: "increment-wrap" },
          stencilBack: { compare: "always", passOp: "decrement-wrap" },
          stencilReadMask: 255,
          stencilWriteMask: 255
        },
        multisample: {
          count: sampleCount
        }
      });
      this._fillStencilPipelineCache.set(cacheKey, pipeline);
      return pipeline;
    }
    _getFillCoverPipeline(mode, sampleCount) {
      const cacheKey = `${mode}:${sampleCount}`;
      const existing = this._fillCoverPipelineCache.get(cacheKey);
      if (existing) return existing;
      const pipeline = this.device.createRenderPipeline({
        layout: this._geomPipelineLayout,
        vertex: {
          module: this._geomShaderModule,
          entryPoint: "vsMain",
          buffers: [
            {
              arrayStride: GEOM_BYTES_PER_VERTEX,
              stepMode: "vertex",
              attributes: [
                { shaderLocation: 0, offset: 0, format: "float32x2" },
                { shaderLocation: 1, offset: 8, format: "float32x4" }
              ]
            }
          ]
        },
        fragment: {
          module: this._geomShaderModule,
          entryPoint: "fsMain",
          targets: [
            {
              format: this.format,
              blend: resolveBlendState(mode),
              writeMask: GPUColorWrite.ALL
            }
          ]
        },
        primitive: {
          topology: "triangle-list"
        },
        depthStencil: {
          format: STENCIL_TEXTURE_FORMAT,
          depthCompare: "always",
          depthWriteEnabled: false,
          stencilFront: { compare: "not-equal", passOp: "zero" },
          stencilBack: { compare: "not-equal", passOp: "zero" },
          stencilReadMask: 255,
          stencilWriteMask: 255
        },
        multisample: {
          count: sampleCount
        }
      });
      this._fillCoverPipelineCache.set(cacheKey, pipeline);
      return pipeline;
    }
    _getGeomPipeline(mode, sampleCount) {
      const cacheKey = `${mode}:${sampleCount}`;
      const existing = this._geomPipelineCache.get(cacheKey);
      if (existing) return existing;
      const pipeline = this.device.createRenderPipeline({
        layout: this._geomPipelineLayout,
        vertex: {
          module: this._geomShaderModule,
          entryPoint: "vsMain",
          buffers: [
            {
              arrayStride: GEOM_BYTES_PER_VERTEX,
              stepMode: "vertex",
              attributes: [
                { shaderLocation: 0, offset: 0, format: "float32x2" },
                { shaderLocation: 1, offset: 8, format: "float32x4" }
              ]
            }
          ]
        },
        fragment: {
          module: this._geomShaderModule,
          entryPoint: "fsMain",
          targets: [
            {
              format: this.format,
              blend: resolveBlendState(mode),
              writeMask: GPUColorWrite.ALL
            }
          ]
        },
        primitive: {
          topology: "triangle-list"
        },
        multisample: {
          count: sampleCount
        }
      });
      this._geomPipelineCache.set(cacheKey, pipeline);
      return pipeline;
    }
    _getTextPipeline(mode, sampleCount, image = false) {
      const cacheKey = `${mode}:${sampleCount}:${image}`;
      const existing = this._textPipelineCache.get(cacheKey);
      if (existing) return existing;
      const pipeline = this.device.createRenderPipeline({
        layout: this._textPipelineLayout,
        vertex: {
          module: image ? this._imageShaderModule : this._textShaderModule,
          entryPoint: "vsText",
          buffers: [
            {
              arrayStride: TEXT_BYTES_PER_VERTEX,
              stepMode: "vertex",
              attributes: [
                { shaderLocation: 0, offset: 0, format: "float32x2" },
                { shaderLocation: 1, offset: 8, format: "float32x2" },
                { shaderLocation: 2, offset: 16, format: "float32x4" }
              ]
            }
          ]
        },
        fragment: {
          module: image ? this._imageShaderModule : this._textShaderModule,
          entryPoint: "fsText",
          targets: [
            {
              format: this.format,
              blend: resolveBlendState(mode),
              writeMask: GPUColorWrite.ALL
            }
          ]
        },
        primitive: {
          topology: "triangle-list"
        },
        multisample: {
          count: sampleCount
        }
      });
      this._textPipelineCache.set(cacheKey, pipeline);
      return pipeline;
    }
  };

  // ../../apps/deno-notebooks/tools/p5gpu_text/layout.ts
  function parseBinaryLayout(buffer, byteLength) {
    const emptyResult = {
      glyphs: [],
      tightWidth: 0,
      fontWidth: 0,
      ascent: 0,
      descent: 0,
      fontAscent: 0,
      fontDescent: 0,
      fontCapHeight: 0,
      firstBaseline: 0,
      totalHeight: 0,
      lineCount: 0
    };
    if (byteLength < 44) return emptyResult;
    const dv = new DataView(buffer.buffer, buffer.byteOffset, byteLength);
    const tightWidth = dv.getFloat32(0, true);
    const fontWidth = dv.getFloat32(4, true);
    const ascent = dv.getFloat32(8, true);
    const descent = dv.getFloat32(12, true);
    const fontAscent = dv.getFloat32(16, true);
    const fontDescent = dv.getFloat32(20, true);
    const fontCapHeight = dv.getFloat32(24, true);
    const firstBaseline = dv.getFloat32(28, true);
    const totalHeight = dv.getFloat32(32, true);
    const lineCount = dv.getFloat32(36, true);
    const glyphCount = dv.getUint32(40, true);
    const expectedSize = 44 + glyphCount * 20;
    if (byteLength < expectedSize) return emptyResult;
    const glyphs = new Array(glyphCount);
    let offset = 44;
    for (let i = 0; i < glyphCount; i++) {
      const key = dv.getBigUint64(offset, true);
      const x = dv.getInt32(offset + 8, true);
      const y = dv.getInt32(offset + 12, true);
      const cluster = dv.getUint32(offset + 16, true);
      glyphs[i] = { key, x, y, cluster };
      offset += 20;
    }
    return {
      glyphs,
      tightWidth,
      fontWidth,
      ascent,
      descent,
      fontAscent,
      fontDescent,
      fontCapHeight,
      firstBaseline,
      totalHeight,
      lineCount
    };
  }

  // src/text-core.ts
  var HostTextEngine = class {
    constructor(native4) {
      this.native = native4;
    }
    cache = /* @__PURE__ */ new Map();
    dispose() {
      this.native?.dispose();
      this.native = null;
      this.cache.clear();
    }
    loadFontBytes(bytes) {
      const loaded = this.engine().loadFontBytes(bytes);
      if (loaded) this.cache.clear();
      return loaded;
    }
    layoutText(req) {
      const engine = this.engine();
      const request = {
        ...req,
        width: req.width ?? -1,
        height: req.height ?? -1,
        weight: Math.max(1, Math.min(1e3, Math.round(req.weight))),
        axesJson: JSON.stringify(req.axes),
        disableLigatures: req.disableLigatures ? 1 : 0
      };
      const key = JSON.stringify(request);
      const cached = this.cache.get(key);
      if (cached) return cached;
      const bytes = engine.layout(request);
      const result = parseBinaryLayout(bytes, bytes.length);
      if (result.glyphs.length || result.lineCount) {
        if (this.cache.size >= 16384) this.cache.clear();
        this.cache.set(key, result);
      }
      return result;
    }
    rasterizeGlyph(key) {
      return this.engine().rasterizeGlyph(key);
    }
    engine() {
      if (!this.native) throw new Error("Text engine is disposed");
      return this.native;
    }
  };

  // src/embedded.ts
  var EmbeddedP5GPU = class extends P5GPU {
    constructor(device2, options, fonts2) {
      super(device2, options, {
        createTextEngine: () => {
          const engine = new HostTextEngine(new nativeText.TextEngine());
          try {
            for (const font of fonts2) if (!engine.loadFontBytes(readFile(font))) throw new Error(`Could not load font ${font}`);
          } catch (error) {
            engine.dispose();
            throw error;
          }
          return engine;
        },
        readFile: async (path) => readFile(String(path))
      });
    }
  };

  // src/td-p5-math.ts
  var MathRenderer = class extends EmbeddedP5GPU {
    static disableFriendlyErrors = true;
    static _friendlyError(message2) {
      console.warn(message2);
    }
    static Vector;
    static registerAddon(addon) {
      addon(this, this.prototype, {});
    }
    static registerDecorator(path, decorate) {
      const [, name] = path.split(".prototype.");
      const prototype = path.startsWith("p5.Vector.") ? this.Vector.prototype : this.prototype;
      if (!prototype[name]) throw new Error("Unknown p5 decorator " + path);
      prototype[name] = decorate(prototype[name]);
    }
    frameCount = 0;
    targetRate = 60;
    frameRate(rate) {
      if (rate !== void 0) throw new Error("Set the frame rate in TouchDesigner");
      return this.deltaTime > 0 ? 1e3 / this.deltaTime : this.targetRate;
    }
    getFrameRate() {
      return this.frameRate();
    }
    getTargetFrameRate() {
      return this.targetRate;
    }
    displayDensity() {
      return 1;
    }
    print(...args) {
      console.log(...args);
    }
    join(values, separator) {
      return values.join(separator);
    }
    split(text, separator) {
      return text.split(separator);
    }
    trim(text) {
      return Array.isArray(text) ? text.map((s) => s.trim()) : text.trim();
    }
    match(text, pattern) {
      return text.match(pattern);
    }
    matchAll(text, pattern) {
      const re = typeof pattern === "string" ? new RegExp(pattern, "g") : new RegExp(pattern.source, pattern.flags.replace("g", "") + "g");
      return Array.from(text.matchAll(re));
    }
    append(list, value) {
      list.push(value);
      return list;
    }
    concat(a, b) {
      return a.concat(b);
    }
    reverse(list) {
      return list.reverse();
    }
    shorten(list) {
      list.pop();
      return list;
    }
    subset(list, start, count) {
      return list.slice(start, count === void 0 ? void 0 : start + count);
    }
    splice(list, value, index) {
      list.splice(index, 0, ...Array.isArray(value) ? value : [value]);
      return list;
    }
    sort(list, count = list.length) {
      const part = list.slice(0, count);
      if (typeof part[0] === "string") part.sort();
      else part.sort((a, b) => Number(a) - Number(b));
      return part.concat(list.slice(count));
    }
    arrayCopy(src, ...args) {
      const [i, dest, j, count] = args.length === 4 ? args : [0, args[0], 0, args[1] ?? src.length];
      dest.splice(j, count, ...src.slice(i, i + count));
    }
    deltaTime = 0;
    start = performance.now();
    millis() {
      return performance.now() - this.start;
    }
    get windowWidth() {
      return this.width;
    }
    get windowHeight() {
      return this.height;
    }
    pixelDensity(value = 1) {
      if (value !== 1) throw new RangeError("TOPs use one pixel per output texel");
      return 1;
    }
    bezierPoint(a, b, c, d, t) {
      const u = 1 - t;
      return a * u ** 3 + 3 * b * u * u * t + 3 * c * u * t * t + d * t ** 3;
    }
    bezierTangent(a, b, c, d, t) {
      const u = 1 - t;
      return 3 * ((b - a) * u * u + 2 * (c - b) * u * t + (d - c) * t * t);
    }
    splinePoint(a, b, c, d, t) {
      const s = (1 - this._state.curveTightness) / 6;
      return this.bezierPoint(b, b + (c - a) * s, c - (d - b) * s, c, t);
    }
    splineTangent(a, b, c, d, t) {
      const s = (1 - this._state.curveTightness) / 6;
      return this.bezierTangent(b, b + (c - a) * s, c - (d - b) * s, c, t);
    }
    curvePoint = this.splinePoint;
    curveTangent = this.splineTangent;
  };
  var millis = MathRenderer.prototype.millis;
  math_default(MathRenderer);
  matrix(MathRenderer);
  utilities_default(MathRenderer);
  MathRenderer.prototype.millis = millis;

  // src/td-canvas-color.ts
  var numeric = /^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(%|deg|rad|grad|turn)?$/;
  var clamp2 = (x) => Math.min(1, Math.max(0, x));
  var byte = (x) => Math.round(clamp2(x) * 255);
  var argb = ([r, g6, b], a) => (byte(a) << 24 | byte(r) << 16 | byte(g6) << 8 | byte(b)) >>> 0;
  function components(body, legacy) {
    const parts = body.split("/");
    if (parts.length > 2) return;
    if (body.includes(",")) {
      if (!legacy || parts.length > 1) return;
      const values = body.split(",").map((value) => value.trim());
      if (values.length !== 3 && values.length !== 4) return;
      return { color: values.slice(0, 3), alpha: values[3] ?? "1" };
    }
    const color = parts[0].trim().split(/\s+/);
    if (color.length !== 3) return;
    return { color, alpha: parts[1]?.trim() ?? "1" };
  }
  function hueChannels(hue) {
    const at = (offset) => {
      const phase = (offset + hue * 12) % 12;
      return 1 - clamp2((Math.min(phase - 3, 9 - phase) + 1) / 2);
    };
    return [at(0), at(8), at(4)];
  }
  function parseCanvasColor(value, named) {
    if (typeof value !== "string") return;
    let text = value.trim().toLowerCase();
    if (text === "transparent") return 0;
    if (/^#[0-9a-f]{3,4}$/.test(text)) text = "#" + text.slice(1).split("").map((x) => x + x).join("");
    if (/^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(text)) {
      const rgb = parseInt(text.slice(1, 7), 16);
      const alpha2 = text.length === 9 ? parseInt(text.slice(7), 16) : 255;
      return (alpha2 << 24 | rgb) >>> 0;
    }
    const fn = text.match(/^(rgb|rgba|hsl|hsla|hwb|color)\(([^()]+)\)$/);
    if (!fn) return /^[a-z]+$/.test(text) ? named(text) : void 0;
    let [, kind, body] = fn;
    let space = "srgb";
    if (kind === "color") {
      const qualified = body.trim().match(/^(srgb|srgb-linear)\s+(.+)$/);
      if (!qualified) return;
      [, space, body] = qualified;
    }
    const parts = components(body, /^(rgb|hsl)/.test(kind));
    if (!parts) return;
    const opacity = parts.alpha.match(numeric);
    if (!opacity || opacity[2] && opacity[2] !== "%") return;
    const alpha = Number(opacity[1]) / (opacity[2] ? 100 : 1);
    const parsed = parts.color.map((value2) => value2.match(numeric));
    if (!parsed[0] || !parsed[1] || !parsed[2]) return;
    const values = parsed.map((value2) => Number(value2[1]));
    const units = parsed.map((value2) => value2[2]);
    if (!values.every(Number.isFinite) || !Number.isFinite(alpha)) return;
    if (kind === "rgb" || kind === "rgba" || kind === "color") {
      if (units.some((unit2) => unit2 && unit2 !== "%")) return;
      let rgb = values.map((value2, index) => value2 / (units[index] ? 100 : kind === "color" ? 1 : 255));
      if (space === "srgb-linear") rgb = rgb.map((value2) => value2 <= 31308e-7 ? 12.92 * value2 : 1.055 * Math.pow(value2, 1 / 2.4) - 0.055);
      return argb(rgb, alpha);
    }
    if (units[0] === "%" || units[1] !== "%" || units[2] !== "%") return;
    const angle = values[0] / (units[0] === "turn" ? 1 : units[0] === "rad" ? Math.PI * 2 : units[0] === "grad" ? 400 : 360);
    const hue = (angle % 1 + 1) % 1;
    const base = hueChannels(hue);
    const s = clamp2(values[1] / 100), l = clamp2(values[2] / 100);
    if (kind === "hwb") {
      if (s + l >= 1) return argb([s / (s + l), s / (s + l), s / (s + l)], alpha);
      return argb(base.map((channel) => channel * (1 - s - l) + s), alpha);
    }
    const chroma = (1 - Math.abs(2 * l - 1)) * s;
    return argb(base.map((channel) => (channel - 0.5) * chroma + l), alpha);
  }
  function serializeCanvasColor(packed) {
    const rgb = (packed & 16777215).toString(16).padStart(6, "0");
    if (packed >>> 24 === 255) return "#" + rgb;
    const channels2 = [packed >>> 16 & 255, packed >>> 8 & 255, packed & 255];
    const alpha = Number(((packed >>> 24) / 255).toFixed(3));
    return `rgba(${channels2.join(", ")}, ${alpha})`;
  }

  // src/td-p5-color.ts
  var unit = (v) => Math.min(1, Math.max(0, v));
  function css([r, g6, b, a]) {
    return "rgba(" + r * 255 + "," + g6 * 255 + "," + b * 255 + "," + a + ")";
  }
  function asColor(values, rgb, alpha) {
    return Object.defineProperties(values, {
      levels: { get: () => Array.from(values, (n) => Math.round(n * 255)) },
      setRed: {
        configurable: true,
        value: (n) => {
          values[0] = unit(n / rgb[0]);
        }
      },
      setGreen: {
        configurable: true,
        value: (n) => {
          values[1] = unit(n / rgb[1]);
        }
      },
      setBlue: {
        configurable: true,
        value: (n) => {
          values[2] = unit(n / rgb[2]);
        }
      },
      setAlpha: {
        configurable: true,
        value: (n) => {
          values[3] = unit(n / alpha);
        }
      },
      toString: { configurable: true, value: () => css(values) }
    });
  }
  function polar([r, g6, b, a], hsl) {
    const hi = Math.max(r, g6, b), lo = Math.min(r, g6, b), delta = hi - lo, l = (hi + lo) / 2;
    const h = delta === 0 ? 0 : hi === r ? (g6 - b) / delta : hi === g6 ? 2 + (b - r) / delta : 4 + (r - g6) / delta;
    return [(h + 6) % 6 / 6, delta === 0 ? 0 : delta / (hsl ? 1 - Math.abs(2 * l - 1) : hi), hsl ? l : hi, a];
  }
  var ColorRenderer = class extends MathRenderer {
    namedColor;
    ranges = {
      [this.RGB]: [255, 255, 255, 255],
      [this.HSB]: [360, 100, 100, 1],
      [this.HSL]: [360, 100, 100, 1]
    };
    modes = [];
    push() {
      super.push();
      this.modes.push({ ranges: { ...this.ranges }, angle: this._angleMode });
    }
    pop() {
      super.pop();
      const previous = this.modes.pop();
      if (previous) {
        this.ranges = previous.ranges;
        this._angleMode = previous.angle;
      }
    }
    colorMode(mode, x, y, z, a) {
      const old = this.ranges[mode];
      if (!old) throw new RangeError("Expected RGB, HSB or HSL");
      const next = x === void 0 ? old : [x, y ?? x, z ?? x, a ?? (y === void 0 ? x : old[3])];
      if (!next.every((v) => Number.isFinite(v) && v > 0))
        throw new RangeError("Color maxima must be positive");
      this.ranges[mode] = next;
      super.colorMode(mode, ...next);
    }
    _parseColor(v, y, z, a) {
      if (typeof v === "string") {
        const c = parseCanvasColor(v, (s) => this.namedColor?.(s));
        if (c !== void 0)
          return [(c >>> 16 & 255) / 255, (c >>> 8 & 255) / 255, (c & 255) / 255, (c >>> 24) / 255];
      }
      if (Array.isArray(v) && Object.hasOwn(v, "levels")) return [v[0], v[1], v[2], v[3]];
      if (Array.isArray(v) || ArrayBuffer.isView(v)) {
        const arr = v;
        return this._parseColor(arr[0], arr[1], arr[2], arr[3]);
      }
      if (typeof v === "number" && z === void 0) {
        const max = this._state.colorMaxes;
        const gray = unit(v / max[2]);
        return [gray, gray, gray, y === void 0 ? 1 : unit(Number(y) / max[3])];
      }
      return super._parseColor(v, y, z, a);
    }
    color(...args) {
      return asColor(this._parseColor(...args), this.ranges[this.RGB], this._state.colorMaxes[3]);
    }
    red(c) {
      return this._parseColor(c)[0] * this.ranges[this.RGB][0];
    }
    green(c) {
      return this._parseColor(c)[1] * this.ranges[this.RGB][1];
    }
    blue(c) {
      return this._parseColor(c)[2] * this.ranges[this.RGB][2];
    }
    alpha(c) {
      return this._parseColor(c)[3] * this._state.colorMaxes[3];
    }
    component(c, i, mode) {
      return polar(this._parseColor(c), mode === this.HSL)[i] * this.ranges[mode][i];
    }
    hue(c) {
      return this.component(c, 0, this._state.colorMode === this.HSL ? this.HSL : this.HSB);
    }
    saturation(c) {
      return this.component(c, 1, this._state.colorMode === this.HSL ? this.HSL : this.HSB);
    }
    lightness(c) {
      return this.component(c, 2, this.HSL);
    }
    brightness(c) {
      return this.component(c, 2, this.HSB);
    }
    lerpColor(a, b, t) {
      if (this._state.colorMode === this.RGB)
        return asColor(super.lerpColor(a, b, t), this.ranges[this.RGB], this._state.colorMaxes[3]);
      const hsl = this._state.colorMode === this.HSL;
      const x = polar(this._parseColor(a), hsl), y = polar(this._parseColor(b), hsl);
      if (!x[1]) x[0] = y[0];
      if (!y[1]) y[0] = x[0];
      if (Math.abs(y[0] - x[0]) > 0.5) y[0] += x[0] > y[0] ? 1 : -1;
      const v = x.map((n, i) => n + (y[i] - n) * unit(t));
      v[0] = (v[0] + 1) % 1;
      return this.color(...v.map((n, i) => n * this._state.colorMaxes[i]));
    }
    paletteLerp(stops, amount) {
      if (!stops.length) throw new RangeError("Empty palette");
      for (let i = 0; i < stops.length; i++) {
        const [color, t] = stops[i];
        if (amount <= t) {
          if (i === 0) return this.color(color);
          const [prev, start] = stops[i - 1];
          return this.lerpColor(prev, color, (amount - start) / (t - start));
        }
      }
      return this.color(stops[stops.length - 1][0]);
    }
  };

  // src/td-canvas-path.ts
  var records = /* @__PURE__ */ new WeakMap();
  var allFinite = (...values) => values.every(Number.isFinite);
  function roundedRect(x, y, width2, height2, input = 0) {
    if (!allFinite(x, y, width2, height2)) return;
    const list = typeof input === "object" && Symbol.iterator in input ? Array.from(input) : [input];
    if (!list.length || list.length > 4) throw new RangeError("Expected one to four corner radii");
    const corners = list.map((radius) => typeof radius === "number" ? [radius, radius] : [radius.x ?? 0, radius.y ?? 0]);
    if (corners.some(([rx, ry]) => rx < 0 || ry < 0)) throw new RangeError("Negative corner radius");
    if (corners.some((radius) => !allFinite(...radius))) return;
    let [a, b = a, c = a, d = b] = corners;
    if (corners.length === 3) d = b;
    const flipX = width2 < 0;
    if (flipX) {
      x += width2;
      width2 = -width2;
      [a, b, c, d] = [b, a, d, c];
    }
    const flipY = height2 < 0;
    if (flipY) {
      y += height2;
      height2 = -height2;
      [a, b, c, d] = [d, c, b, a];
    }
    return { values: [x, y, width2, height2, ...a, ...b, ...c, ...d], counterclockwise: flipX !== flipY };
  }
  function canvasMatrix(input = {}) {
    const read = (primary, alias, fallback) => {
      if (primary !== void 0 && alias !== void 0 && primary !== alias) {
        throw new TypeError("Conflicting matrix aliases");
      }
      return primary ?? alias ?? fallback;
    };
    return [
      read(input.a, input.m11, 1),
      read(input.b, input.m12, 0),
      read(input.c, input.m21, 0),
      read(input.d, input.m22, 1),
      read(input.e, input.m41, 0),
      read(input.f, input.m42, 0)
    ];
  }
  var CanvasPath2D = class _CanvasPath2D {
    constructor(path) {
      records.set(this, path instanceof _CanvasPath2D ? records.get(path).slice() : []);
      if (typeof path === "string") this.record((sink) => sink.svg(path));
    }
    record(command) {
      records.get(this).push(command);
    }
    addPath(path, transform) {
      const matrix2 = canvasMatrix(transform);
      if (!allFinite(...matrix2)) return;
      const commands = records.get(path);
      if (!commands) throw new TypeError("Expected Path2D");
      const snapshot = commands.slice();
      this.record((sink) => {
        sink.save();
        try {
          sink.transform(...matrix2);
          for (const command of snapshot) command(sink);
        } finally {
          sink.restore();
        }
      });
    }
    moveTo(x, y) {
      this.record((sink) => sink.moveTo(x, y));
    }
    lineTo(x, y) {
      this.record((sink) => sink.lineTo(x, y));
    }
    quadraticCurveTo(x1, y1, x, y) {
      this.record((sink) => sink.quadraticCurveTo(x1, y1, x, y));
    }
    bezierCurveTo(x1, y1, x2, y2, x, y) {
      this.record((sink) => sink.bezierCurveTo(x1, y1, x2, y2, x, y));
    }
    rect(x, y, width2, height2) {
      this.record((sink) => sink.rect(x, y, width2, height2));
    }
    roundRect(x, y, width2, height2, radii = 0) {
      const values = typeof radii === "object" && Symbol.iterator in radii ? Array.from(radii) : [radii];
      const snapshot = values.map((radius) => typeof radius === "number" ? radius : { x: radius.x, y: radius.y });
      if (!roundedRect(x, y, width2, height2, snapshot)) return;
      this.record((sink) => sink.roundRect(x, y, width2, height2, snapshot));
    }
    closePath() {
      this.record((sink) => sink.closePath());
    }
    arcTo(x1, y1, x2, y2, radius) {
      if (!allFinite(x1, y1, x2, y2, radius)) return;
      if (radius < 0) throw new RangeError("Negative arcTo radius");
      this.record((sink) => sink.arcTo(x1, y1, x2, y2, radius));
    }
    ellipse(x, y, rx, ry, rotation, start, end, counterclockwise = false) {
      if (!allFinite(x, y, rx, ry, rotation, start, end)) return;
      if (rx < 0 || ry < 0) throw new RangeError("Negative ellipse radius");
      this.record((sink) => sink.ellipse(x, y, rx, ry, rotation, start, end, counterclockwise));
    }
    arc(x, y, radius, start, end, counterclockwise = false) {
      this.ellipse(x, y, radius, radius, 0, start, end, counterclockwise);
    }
  };
  function replayCanvasPath(path, sink) {
    for (const command of records.get(path)) command(sink);
  }

  // src/td-canvas-pixels.ts
  var maxPixelBytes = 256 * 1024 * 1024;
  function pixelLength(width2, height2) {
    const length = width2 * height2 * 4;
    if (width2 <= 0 || height2 <= 0 || !Number.isSafeInteger(length) || length > maxPixelBytes) {
      throw new RangeError("Invalid ImageData dimensions or pixel storage size");
    }
    return length;
  }
  function pixelRect(x, y, width2, height2) {
    if (![x, y, width2, height2].every(Number.isFinite)) throw new TypeError("Expected finite pixel coordinates");
    x = Math.trunc(x);
    y = Math.trunc(y);
    width2 = Math.trunc(width2);
    height2 = Math.trunc(height2);
    if (width2 < 0) {
      x += width2;
      width2 = -width2;
    }
    if (height2 < 0) {
      y += height2;
      height2 = -height2;
    }
    return { x, y, width: width2, height: height2 };
  }
  var CanvasImageData = class {
    data;
    width;
    height;
    colorSpace = "srgb";
    pixelFormat = "rgba-unorm8";
    constructor(data, w, h, settings) {
      const options = typeof h === "object" ? h : settings;
      if (options?.colorSpace && options.colorSpace !== "srgb") {
        throw new RangeError("Only sRGB ImageData is available");
      }
      if (options && "pixelFormat" in options && options.pixelFormat !== void 0 && options.pixelFormat !== "rgba-unorm8") {
        throw new RangeError("Only rgba-unorm8 ImageData is available");
      }
      if (typeof data === "number") {
        this.width = Math.trunc(data);
        this.height = Math.trunc(w);
        this.data = new Uint8ClampedArray(pixelLength(this.width, this.height));
      } else {
        if (!(data instanceof Uint8ClampedArray)) throw new TypeError("Expected Uint8ClampedArray");
        this.width = Math.trunc(w);
        this.height = typeof h === "number" ? Math.trunc(h) : data.length / (4 * this.width);
        if (!Number.isInteger(this.height) || pixelLength(this.width, this.height) !== data.length) {
          throw new RangeError("ImageData dimensions do not match the supplied pixels");
        }
        this.data = data;
      }
    }
  };

  // src/td-canvas-filter.ts
  function parseCanvasFilter(value) {
    if (value.trim().toLowerCase() === "none") return [];
    const parts = [...value.matchAll(/([a-z-]+)\(\s*([^()]*)\s*\)/gi)];
    if (!parts.length || value.replace(/([a-z-]+)\(\s*([^()]*)\s*\)/gi, "").trim()) return;
    const filters = [];
    const diagonal = (r, g6, b, a, offset = 0) => [r, 0, 0, 0, offset, 0, g6, 0, 0, offset, 0, 0, b, 0, offset, 0, 0, 0, a, 0];
    for (const [, name, argument2] of parts) {
      const match = argument2.trim().match(/^([-+]?(?:\d+\.?\d*|\.\d+))(%|px|deg|rad|turn|grad)?$/i);
      if (!match) return;
      const amount = Number(match[1]);
      const unit2 = match[2]?.toLowerCase();
      const ratio = amount / (unit2 === "%" ? 100 : 1);
      const clamped = Math.min(1, ratio);
      const kind = name.toLowerCase();
      if (!Number.isFinite(Math.fround(amount))) return;
      if (kind === "blur") {
        if (amount < 0 || unit2 !== "px" && amount !== 0 || unit2 && unit2 !== "px") return;
        filters.push([0, amount]);
        continue;
      }
      if (kind === "hue-rotate") {
        if (!["deg", "rad", "turn", "grad"].includes(unit2 ?? "") && (unit2 || amount !== 0)) return;
        const angle = amount * (unit2 === "rad" ? 1 : unit2 === "turn" ? 2 * Math.PI : unit2 === "grad" ? Math.PI / 200 : Math.PI / 180);
        const c = Math.cos(angle), s = Math.sin(angle);
        filters.push([1, [
          0.213 + 0.787 * c - 0.213 * s,
          0.715 - 0.715 * c - 0.715 * s,
          0.072 - 0.072 * c + 0.928 * s,
          0,
          0,
          0.213 - 0.213 * c + 0.143 * s,
          0.715 + 0.285 * c + 0.14 * s,
          0.072 - 0.072 * c - 0.283 * s,
          0,
          0,
          0.213 - 0.213 * c - 0.787 * s,
          0.715 - 0.715 * c + 0.715 * s,
          0.072 + 0.928 * c + 0.072 * s,
          0,
          0,
          0,
          0,
          0,
          1,
          0
        ]]);
        continue;
      }
      if (unit2 && unit2 !== "%" || ratio < 0) return;
      let matrix2;
      switch (kind) {
        case "brightness":
          matrix2 = diagonal(ratio, ratio, ratio, 1);
          break;
        case "contrast":
          matrix2 = diagonal(ratio, ratio, ratio, 1, (1 - ratio) / 2);
          break;
        case "opacity":
          matrix2 = diagonal(1, 1, 1, clamped);
          break;
        case "invert":
          matrix2 = diagonal(1 - 2 * clamped, 1 - 2 * clamped, 1 - 2 * clamped, 1, clamped);
          break;
        case "grayscale":
        case "saturate": {
          const s = kind === "saturate" ? ratio : 1 - clamped;
          const r = 0.213 * (1 - s), g6 = 0.715 * (1 - s), b = 0.072 * (1 - s);
          matrix2 = [r + s, g6, b, 0, 0, r, g6 + s, b, 0, 0, r, g6, b + s, 0, 0, 0, 0, 0, 1, 0];
          break;
        }
        case "sepia": {
          const p2 = clamped, q = 1 - p2;
          matrix2 = [
            q + 0.393 * p2,
            0.769 * p2,
            0.189 * p2,
            0,
            0,
            0.349 * p2,
            q + 0.686 * p2,
            0.168 * p2,
            0,
            0,
            0.272 * p2,
            0.534 * p2,
            q + 0.131 * p2,
            0,
            0,
            0,
            0,
            0,
            1,
            0
          ];
          break;
        }
        default:
          return;
      }
      filters.push([1, matrix2]);
    }
    return filters;
  }

  // src/td-canvas2d.ts
  var identity = [1, 0, 0, 1, 0, 0];
  var finite = (...values) => values.every(Number.isFinite);
  var caps = ["butt", "round", "square"];
  var joins = ["miter", "round", "bevel"];
  var textAlignments = ["start", "end", "left", "right", "center"];
  var textBaselines = ["alphabetic", "top", "hanging", "middle", "ideographic", "bottom"];
  var directions = ["inherit", "ltr", "rtl"];
  var smoothingQualities = ["low", "medium", "high"];
  var fullTurn = 2 * Math.PI;
  var positive = (value) => Number.isFinite(Math.fround(value)) && value > 0;
  var composites = Object.freeze({
    "source-over": 3,
    "destination-over": 4,
    "source-in": 5,
    "destination-in": 6,
    "source-out": 7,
    "destination-out": 8,
    "source-atop": 9,
    "destination-atop": 10,
    xor: 11,
    lighter: 12,
    copy: 1,
    screen: 14,
    overlay: 15,
    darken: 16,
    lighten: 17,
    "color-dodge": 18,
    "color-burn": 19,
    "hard-light": 20,
    "soft-light": 21,
    difference: 22,
    exclusion: 23,
    multiply: 24,
    hue: 25,
    saturation: 26,
    color: 27,
    luminosity: 28
  });
  var gradients = /* @__PURE__ */ new WeakMap();
  var CanvasGradient = class {
    constructor(kind, geometry, matrix2, parse) {
      this.parse = parse;
      gradients.set(this, [kind, geometry, matrix2, []]);
    }
    addColorStop(offset, value) {
      if (!Number.isFinite(offset) || offset < 0 || offset > 1) throw new RangeError("Invalid gradient offset");
      const argb2 = this.parse(value);
      if (argb2 === void 0) throw new SyntaxError("Invalid gradient color");
      const stops = gradients.get(this)[3];
      let index = 0;
      while (index < stops.length && stops[index] <= offset) index += 2;
      stops.splice(index, 0, offset, argb2);
    }
  };
  var patterns = /* @__PURE__ */ new WeakMap();
  var CanvasPattern = class {
    constructor(texture, premultiplied, x, y) {
      patterns.set(this, [3, texture, identity, [Number(premultiplied), Number(x), Number(y), 1]]);
    }
    setTransform(matrix2) {
      const values = canvasMatrix(matrix2);
      if (finite(...values)) patterns.get(this)[2] = values;
    }
  };
  function multiply([i, j, k, l, m, n], [a, b, c, d, e, f]) {
    return [i * a + k * b, j * a + l * b, i * c + k * d, j * c + l * d, i * e + k * f + m, j * e + l * f + n];
  }
  function fontSettings(font) {
    const match = font.trim().match(/^(.*?)\b(\d*\.?\d+)(px|pt)\s+(.+)$/i);
    if (!match) return;
    const size = Number(match[2]) * (match[3] === "pt" ? 4 / 3 : 1);
    if (!positive(size) || size > 16384) return;
    const traits = match[1].trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (traits.some((value) => !["normal", "italic", "oblique", "bold", "bolder", "lighter"].includes(value) && !/^\d{3}$/.test(value))) return;
    let family = match[4].split(",")[0].trim().replace(/^['"]|['"]$/g, "");
    if (!family) return;
    const generic = {
      serif: "Times",
      "sans-serif": "Helvetica",
      monospace: "Menlo",
      "system-ui": "Helvetica",
      cursive: "Apple Chancery",
      fantasy: "Papyrus"
    };
    if (Object.hasOwn(generic, family.toLowerCase())) family = generic[family.toLowerCase()];
    return {
      font,
      family,
      fontSize: size,
      bold: traits.some((value) => value === "bold" || value === "bolder" || Number(value) >= 600),
      italic: traits.includes("italic") || traits.includes("oblique")
    };
  }
  function useEvenOdd(rule) {
    if (rule !== "nonzero" && rule !== "evenodd") throw new TypeError("Invalid Canvas fill rule");
    return rule === "evenodd";
  }
  var lossStates = /* @__PURE__ */ new WeakMap();
  function deviceState(device2) {
    const current = lossStates.get(device2);
    if (current) return current;
    const state = { lost: false };
    lossStates.set(device2, state);
    device2.lost.then(() => {
      state.lost = true;
    });
    return state;
  }
  function disposeCanvas(canvas) {
    canvas.dispose();
  }
  function destroyTexture(texture) {
    texture.destroy();
  }
  var readers = /* @__PURE__ */ new WeakMap();
  function beforeTextureWrite(texture) {
    const pending2 = readers.get(texture);
    if (!pending2) return;
    readers.delete(texture);
    for (const ref of pending2) ref.deref()?.();
  }
  function canvas2DBinding(device2, life, Surface, defaultWidth, defaultHeight, borrowed, owner) {
    const status = deviceState(device2);
    return (width2 = defaultWidth, height2 = defaultHeight) => life.run(() => {
      const limit2 = device2.limits.maxTextureDimension2D;
      if (!Number.isInteger(width2) || !Number.isInteger(height2) || width2 < 1 || height2 < 1 || width2 > limit2 || height2 > limit2) {
        throw new RangeError("Canvas dimensions must be positive integers within the device limit");
      }
      const texture = borrowed ?? device2.createTexture({
        label: "Canvas 2D",
        size: [width2, height2],
        format: "rgba8unorm",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_SRC | GPUTextureUsage.COPY_DST
      });
      let surface;
      try {
        surface = new Surface(device2, texture, !!borrowed);
      } catch (error) {
        if (!borrowed) texture.destroy();
        throw error;
      }
      let closed = false;
      const sources = /* @__PURE__ */ new Set();
      const detach = () => {
        for (const input of sources) readers.get(input)?.delete(reader);
        sources.clear();
      };
      let dirty = true;
      const flush = () => {
        if (closed) throw Error("Disposed canvas");
        if (!dirty) return;
        detach();
        surface.flush();
        dirty = false;
      };
      const reader = new WeakRef(flush);
      const dispose = () => {
        if (closed) return;
        detach();
        beforeTextureWrite(texture);
        closed = true;
        life.forget(canvas);
        surface.dispose();
        if (!borrowed) texture.destroy();
      };
      const parseColor = (text) => parseCanvasColor(text, (value) => Surface.namedColor(value));
      const initialState = () => ({
        fillStyle: "#000000",
        argb: 4278190080,
        strokeStyle: "#000000",
        strokeArgb: 4278190080,
        alpha: 1,
        matrix: identity,
        lineWidth: 1,
        lineCap: 0,
        lineJoin: 0,
        miterLimit: 10,
        dash: new Float32Array(0),
        dashOffset: 0,
        smoothing: true,
        composite: "source-over",
        ...fontSettings("10px sans-serif"),
        textAlign: 0,
        textBaseline: 0,
        direction: 0,
        shadowColor: "rgba(0, 0, 0, 0)",
        shadowArgb: 0,
        shadowBlur: 0,
        shadowX: 0,
        shadowY: 0,
        filter: "none",
        filters: [],
        smoothingQuality: 0
      });
      let state = initialState();
      const stack = [];
      const point = (x, y) => {
        const [a, b, c, d, e, f] = state.matrix;
        return [a * x + c * y + e, b * x + d * y + f];
      };
      const setTransform = (...matrix2) => {
        if (!matrix2.every((value) => Number.isFinite(Math.fround(value)))) return;
        surface.setTransform(...matrix2);
        state.matrix = matrix2;
      };
      const transform = (...matrix2) => setTransform(...multiply(state.matrix, matrix2));
      const effects = () => [state.filters, [state.shadowX, state.shadowY, state.shadowBlur, 0], state.shadowArgb];
      const sampling = () => state.smoothing ? state.smoothingQuality === 2 ? 2 : 1 : 0;
      const paint = (style = state.fillStyle, argb2 = state.argb) => {
        let source = argb2;
        if (style instanceof CanvasGradient) source = gradients.get(style);
        else if (style instanceof CanvasPattern) {
          const [, image, matrix2, flags] = patterns.get(style);
          source = [3, image, multiply(state.matrix, matrix2), [...flags.slice(0, 3), sampling()]];
        }
        return [source, state.alpha, composites[state.composite], effects()];
      };
      const strokePaint = () => [
        paint(state.strokeStyle, state.strokeArgb),
        state.lineWidth,
        state.lineCap,
        state.lineJoin,
        state.miterLimit,
        state.dash,
        state.dashOffset
      ];
      const textStyle = () => {
        const rtl = state.direction === 2;
        const alignment = [rtl ? 1 : 0, rtl ? 0 : 1, 0, 1, 0.5][state.textAlign];
        return [state.family, state.fontSize, state.bold, state.italic, alignment, state.textBaseline, rtl ? 1 : 0];
      };
      const textValue = (value) => String(value).replace(/[\t\n\f\r]/g, " ");
      const imageSource = (source) => {
        if (!source || typeof source !== "object") throw new TypeError("Expected a Canvas or GPU texture");
        const texture2 = "flush" in source ? source.flush() : "texture" in source ? source.texture : source;
        if (typeof texture2?.createView !== "function") throw new TypeError("Expected a Canvas or GPU texture");
        const premultiplied = "flush" in source || "premultiplied" in source && source.premultiplied === true;
        return { texture: life.unwrap(texture2), premultiplied };
      };
      const withPath = (path, run) => {
        if (!path) return run();
        surface.pushPath();
        try {
          replayCanvasPath(path, { ...context, svg: (value) => surface.svgPath(value) });
          return run();
        } finally {
          surface.popPath();
        }
      };
      const context = {
        get canvas() {
          return owner ?? canvas;
        },
        getContextAttributes() {
          return {
            alpha: true,
            colorSpace: "srgb",
            colorType: "unorm8",
            desynchronized: false,
            willReadFrequently: false
          };
        },
        isContextLost() {
          return status.lost;
        },
        get fillStyle() {
          return state.fillStyle;
        },
        set fillStyle(value) {
          if (value instanceof CanvasGradient || value instanceof CanvasPattern) {
            state.fillStyle = value;
            return;
          }
          const argb2 = parseColor(value);
          if (argb2 === void 0) return;
          state.fillStyle = serializeCanvasColor(argb2);
          state.argb = argb2;
        },
        get strokeStyle() {
          return state.strokeStyle;
        },
        set strokeStyle(value) {
          if (value instanceof CanvasGradient || value instanceof CanvasPattern) {
            state.strokeStyle = value;
            return;
          }
          const argb2 = parseColor(value);
          if (argb2 !== void 0) {
            state.strokeStyle = serializeCanvasColor(argb2);
            state.strokeArgb = argb2;
          }
        },
        get lineWidth() {
          return state.lineWidth;
        },
        set lineWidth(value) {
          if (positive(value)) state.lineWidth = value;
        },
        get lineCap() {
          return caps[state.lineCap];
        },
        set lineCap(value) {
          const i = caps.indexOf(value);
          if (i >= 0) state.lineCap = i;
        },
        get lineJoin() {
          return joins[state.lineJoin];
        },
        set lineJoin(value) {
          const i = joins.indexOf(value);
          if (i >= 0) state.lineJoin = i;
        },
        get miterLimit() {
          return state.miterLimit;
        },
        set miterLimit(value) {
          if (positive(value)) state.miterLimit = value;
        },
        get lineDashOffset() {
          return state.dashOffset;
        },
        set lineDashOffset(value) {
          if (Number.isFinite(Math.fround(value))) state.dashOffset = value;
        },
        setLineDash(segments) {
          const dash = Array.from(segments);
          if (dash.some((value) => !Number.isFinite(Math.fround(value)) || value < 0)) return;
          state.dash = new Float32Array(dash.length % 2 ? dash.concat(dash) : dash);
        },
        getLineDash() {
          return Array.from(state.dash);
        },
        get imageSmoothingEnabled() {
          return state.smoothing;
        },
        set imageSmoothingEnabled(value) {
          state.smoothing = Boolean(value);
        },
        get imageSmoothingQuality() {
          return smoothingQualities[state.smoothingQuality];
        },
        set imageSmoothingQuality(value) {
          const i = smoothingQualities.indexOf(value);
          if (i >= 0) state.smoothingQuality = i;
        },
        get font() {
          return state.font;
        },
        set font(value) {
          const style = typeof value === "string" && fontSettings(value);
          if (style) Object.assign(state, style);
        },
        get textAlign() {
          return textAlignments[state.textAlign];
        },
        set textAlign(value) {
          const i = textAlignments.indexOf(value);
          if (i >= 0) state.textAlign = i;
        },
        get textBaseline() {
          return textBaselines[state.textBaseline];
        },
        set textBaseline(value) {
          const i = textBaselines.indexOf(value);
          if (i >= 0) state.textBaseline = i;
        },
        get direction() {
          return directions[state.direction];
        },
        set direction(value) {
          const i = directions.indexOf(value);
          if (i >= 0) state.direction = i;
        },
        measureText(text) {
          const result = surface.measureText(textValue(text), textStyle());
          if (!result) throw new Error("Could not shape Canvas text");
          return result;
        },
        fillText(text, x, y, maxWidth) {
          if (!finite(x, y) || maxWidth !== void 0 && !positive(maxWidth)) return;
          surface.drawText(textValue(text), textStyle(), [x, y, maxWidth ?? 0], paint(), false);
        },
        strokeText(text, x, y, maxWidth) {
          if (!finite(x, y) || maxWidth !== void 0 && !positive(maxWidth)) return;
          surface.drawText(textValue(text), textStyle(), [x, y, maxWidth ?? 0], strokePaint(), true);
        },
        get globalAlpha() {
          return state.alpha;
        },
        set globalAlpha(value) {
          if (Number.isFinite(value) && value >= 0 && value <= 1) state.alpha = value;
        },
        get globalCompositeOperation() {
          return state.composite;
        },
        set globalCompositeOperation(value) {
          if (Object.hasOwn(composites, value)) state.composite = value;
        },
        get shadowBlur() {
          return state.shadowBlur;
        },
        set shadowBlur(value) {
          if (value >= 0 && Number.isFinite(Math.fround(value))) state.shadowBlur = value;
        },
        get shadowOffsetX() {
          return state.shadowX;
        },
        set shadowOffsetX(value) {
          if (Number.isFinite(Math.fround(value))) state.shadowX = value;
        },
        get shadowOffsetY() {
          return state.shadowY;
        },
        set shadowOffsetY(value) {
          if (Number.isFinite(Math.fround(value))) state.shadowY = value;
        },
        get shadowColor() {
          return state.shadowColor;
        },
        set shadowColor(value) {
          const argb2 = parseColor(value);
          if (argb2 !== void 0) {
            state.shadowColor = serializeCanvasColor(argb2);
            state.shadowArgb = argb2;
          }
        },
        get filter() {
          return state.filter;
        },
        set filter(value) {
          if (typeof value !== "string") return;
          const parsed = parseCanvasFilter(value);
          if (parsed) {
            state.filter = value;
            state.filters = parsed;
          }
        },
        createLinearGradient(x0, y0, x1, y1) {
          if (!finite(x0, y0, x1, y1)) throw new TypeError("Expected finite gradient coordinates");
          return new CanvasGradient(0, [x0, y0, x1, y1, 0, 0], state.matrix, parseColor);
        },
        createRadialGradient(x0, y0, r0, x1, y1, r1) {
          if (!finite(x0, y0, r0, x1, y1, r1)) throw new TypeError("Expected finite gradient coordinates");
          if (r0 < 0 || r1 < 0) throw new RangeError("Negative gradient radius");
          return new CanvasGradient(1, [x0, y0, r0, x1, y1, r1], state.matrix, parseColor);
        },
        createConicGradient(start, x, y) {
          if (!finite(start, x, y)) throw new TypeError("Expected finite gradient coordinates");
          return new CanvasGradient(2, [x, y, start % fullTurn, 0, 0, 0], state.matrix, parseColor);
        },
        createPattern(source, repetition = "repeat") {
          repetition = repetition || "repeat";
          if (!["repeat", "repeat-x", "repeat-y", "no-repeat"].includes(repetition)) throw new SyntaxError("Invalid pattern repetition");
          const { texture: texture2, premultiplied } = imageSource(source);
          if (!(texture2.usage & GPUTextureUsage.COPY_SRC)) throw new TypeError("Pattern source requires COPY_SRC usage");
          const size = [texture2.width, texture2.height];
          const snapshot = device2.createTexture({
            size,
            format: texture2.format,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
          });
          try {
            const encoder = device2.createCommandEncoder();
            encoder.copyTextureToTexture({ texture: texture2 }, { texture: snapshot }, size);
            device2.queue.submit([encoder.finish()]);
          } catch (error) {
            snapshot.destroy();
            throw error;
          }
          life.trackResource(snapshot, destroyTexture);
          return new CanvasPattern(
            snapshot,
            premultiplied,
            repetition === "repeat" || repetition === "repeat-x",
            repetition === "repeat" || repetition === "repeat-y"
          );
        },
        save() {
          surface.save();
          stack.push({ ...state });
        },
        restore() {
          const saved = stack.pop();
          if (saved) {
            surface.restore();
            state = saved;
          }
        },
        reset() {
          surface.reset();
          stack.length = 0;
          state = initialState();
        },
        getTransform() {
          const [a, b, c, d, e, f] = state.matrix;
          return {
            a,
            b,
            c,
            d,
            e,
            f,
            m11: a,
            m12: b,
            m21: c,
            m22: d,
            m41: e,
            m42: f,
            is2D: true,
            isIdentity: a === 1 && b === 0 && c === 0 && d === 1 && e === 0 && f === 0
          };
        },
        setTransform(...args) {
          if (args.length === 6) setTransform(...args);
          else setTransform(...canvasMatrix(args[0]));
        },
        resetTransform() {
          setTransform(...identity);
        },
        transform,
        translate(x, y) {
          transform(1, 0, 0, 1, x, y);
        },
        scale(x, y) {
          transform(x, 0, 0, y, 0, 0);
        },
        rotate(radians) {
          const c = Math.cos(radians), s = Math.sin(radians);
          transform(c, s, -s, c, 0, 0);
        },
        beginPath() {
          surface.beginPath();
        },
        moveTo(x, y) {
          surface.moveTo(...point(x, y));
        },
        lineTo(x, y) {
          surface.lineTo(...point(x, y));
        },
        quadraticCurveTo(x1, y1, x, y) {
          surface.quadraticCurveTo(...point(x1, y1), ...point(x, y));
        },
        bezierCurveTo(x1, y1, x2, y2, x, y) {
          surface.bezierCurveTo(...point(x1, y1), ...point(x2, y2), ...point(x, y));
        },
        closePath() {
          surface.closePath();
        },
        ellipse(x, y, rx, ry, rotation, start, end, ccw = false) {
          if (!finite(x, y, rx, ry, rotation, start, end)) return;
          if (rx < 0 || ry < 0) throw new RangeError("Negative ellipse radius");
          let sweep = end - start;
          if (!ccw && sweep >= fullTurn) sweep = fullTurn;
          else if (ccw && sweep <= -fullTurn) sweep = -fullTurn;
          else if (ccw && sweep > 0) sweep = sweep % fullTurn === 0 ? -fullTurn : sweep % fullTurn - fullTurn;
          else if (!ccw && sweep < 0) sweep = sweep % fullTurn === 0 ? fullTurn : sweep % fullTurn + fullTurn;
          surface.ellipse(x, y, rx, ry, rotation % fullTurn, start % fullTurn, sweep);
        },
        arc(x, y, radius, start, end, ccw = false) {
          context.ellipse(x, y, radius, radius, 0, start, end, ccw);
        },
        arcTo(x1, y1, x2, y2, radius) {
          if (!finite(x1, y1, x2, y2, radius)) return;
          if (radius < 0) throw new RangeError("Negative arcTo radius");
          surface.arcTo(x1, y1, x2, y2, radius);
        },
        rect(x, y, w, h) {
          if (!finite(x, y, w, h)) return;
          surface.moveTo(...point(x, y));
          surface.lineTo(...point(x + w, y));
          surface.lineTo(...point(x + w, y + h));
          surface.lineTo(...point(x, y + h));
          surface.closePath();
        },
        roundRect(x, y, w, h, radii) {
          const rounded = roundedRect(x, y, w, h, radii);
          if (rounded) surface.roundRect(rounded.values, rounded.counterclockwise);
        },
        fill(pathOrRule = "nonzero", rule = "nonzero") {
          const path = pathOrRule instanceof CanvasPath2D ? pathOrRule : void 0;
          const evenOdd = useEvenOdd(typeof pathOrRule === "string" ? pathOrRule : rule);
          withPath(path, () => surface.fill(paint(), evenOdd));
        },
        stroke(path) {
          withPath(path, () => surface.stroke(strokePaint()));
        },
        clip(pathOrRule = "nonzero", rule = "nonzero") {
          const path = pathOrRule instanceof CanvasPath2D ? pathOrRule : void 0;
          const evenOdd = useEvenOdd(typeof pathOrRule === "string" ? pathOrRule : rule);
          withPath(path, () => surface.clip(evenOdd));
        },
        isPointInPath(...args) {
          if (typeof args[0] === "number") return surface.isPointInPath(args[0], args[1], useEvenOdd(args[2] ?? "nonzero"));
          const [path, x, y, rule = "nonzero"] = args;
          return withPath(path, () => surface.isPointInPath(x, y, useEvenOdd(rule)));
        },
        isPointInStroke(...args) {
          if (typeof args[0] === "number") return surface.isPointInStroke(args[0], args[1], strokePaint());
          const [path, x, y] = args;
          return withPath(path, () => surface.isPointInStroke(x, y, strokePaint()));
        },
        strokeRect(x, y, w, h) {
          surface.strokeRect(x, y, w, h, strokePaint());
        },
        fillRect(x, y, w, h) {
          surface.fillRect(x, y, w, h, paint());
        },
        clearRect(x, y, w, h) {
          surface.clearRect(x, y, w, h);
        },
        createImageData(a, b, settings) {
          if (a instanceof CanvasImageData) return new CanvasImageData(a.width, a.height);
          return new CanvasImageData(Math.abs(Math.trunc(a)), Math.abs(Math.trunc(b)), settings);
        },
        getImageData(x, y, w, h, settings) {
          const rect = pixelRect(x, y, w, h);
          const image = new CanvasImageData(rect.width, rect.height, settings);
          const left = Math.max(0, rect.x), top = Math.max(0, rect.y);
          const right = Math.min(width2, rect.x + rect.width), bottom = Math.min(height2, rect.y + rect.height);
          if (right <= left || bottom <= top) return image;
          const rowBytes = (right - left) * 4;
          const data = surface.readPixels(left, top, right - left, bottom - top);
          for (let row = top; row < bottom; row++) {
            const src = (row - top) * rowBytes;
            const offset = ((row - rect.y) * rect.width + left - rect.x) * 4;
            image.data.set(data.subarray(src, src + rowBytes), offset);
          }
          return image;
        },
        putImageData(image, x, y, dirtyX = 0, dirtyY = 0, dirtyW = image.width, dirtyH = image.height) {
          if (!(image instanceof CanvasImageData)) throw new TypeError("Expected ImageData");
          if (!finite(x, y)) return;
          x = Math.trunc(x);
          y = Math.trunc(y);
          const dirty2 = pixelRect(dirtyX, dirtyY, dirtyW, dirtyH);
          const left = Math.max(0, dirty2.x, -x), top = Math.max(0, dirty2.y, -y);
          const right = Math.min(image.width, dirty2.x + dirty2.width, width2 - x);
          const bottom = Math.min(image.height, dirty2.y + dirty2.height, height2 - y);
          if (right <= left || bottom <= top) return;
          const rowBytes = (right - left) * 4;
          const bytes = new Uint8Array(rowBytes * (bottom - top));
          for (let row = top; row < bottom; row++) {
            const offset = (row * image.width + left) * 4;
            bytes.set(image.data.subarray(offset, offset + rowBytes), (row - top) * rowBytes);
          }
          surface.writePixels(x + left, y + top, right - left, bottom - top, bytes);
        },
        _tint: void 0,
        drawImage(source, ...args) {
          const { texture: sourceTexture, premultiplied } = imageSource(source);
          if (!finite(...args)) return;
          const iw = sourceTexture.width, ih = sourceTexture.height;
          let [sx, sy, sw, sh, dx, dy, dw, dh] = args.length === 8 ? args : [0, 0, iw, ih, args[0], args[1], args[2] ?? iw, args[3] ?? ih];
          if (sw < 0) {
            sx += sw;
            sw = -sw;
          }
          if (sh < 0) {
            sy += sh;
            sh = -sh;
          }
          if (dw < 0) {
            dx += dw;
            dw = -dw;
          }
          if (dh < 0) {
            dy += dh;
            dh = -dh;
          }
          if (!sw || !sh || !dw || !dh) return;
          const left = Math.max(0, sx), top = Math.max(0, sy);
          const right = Math.min(iw, sx + sw), bottom = Math.min(ih, sy + sh);
          if (right <= left || bottom <= top) return;
          surface.drawImage(
            sourceTexture,
            [
              left,
              top,
              right - left,
              bottom - top,
              dx + (left - sx) * dw / sw,
              dy + (top - sy) * dh / sh,
              (right - left) * dw / sw,
              (bottom - top) * dh / sh,
              state.alpha,
              composites[state.composite]
            ],
            premultiplied,
            sampling(),
            effects(),
            context._tint
          );
          if ("flush" in source && sourceTexture !== texture) {
            let pending2 = readers.get(sourceTexture);
            if (!pending2) readers.set(sourceTexture, pending2 = /* @__PURE__ */ new Set());
            pending2.add(reader);
            sources.add(sourceTexture);
          }
        }
      };
      for (const key of ["reset", "clearRect", "fillRect", "strokeRect", "fill", "stroke", "drawImage", "fillText", "strokeText", "putImageData"]) {
        const paint2 = context[key];
        Object.defineProperty(context, key, { configurable: true, writable: true, value: (...args) => {
          beforeTextureWrite(texture);
          dirty = true;
          try {
            return Reflect.apply(paint2, context, args);
          } finally {
            dirty = true;
          }
        } });
      }
      const canvas = {
        dispose,
        addFont(name, bytes) {
          surface.addFont(name, bytes);
        },
        width: width2,
        height: height2,
        getContext(kind) {
          return kind === "2d" ? context : null;
        },
        flush() {
          flush();
          return texture;
        }
      };
      life.trackResource(canvas, disposeCanvas);
      return borrowed ? canvas : life.guard(canvas);
    });
  }
  function canvasImageDecoder(device2, life, Surface, temporary = false) {
    return (encoded) => life.run(() => {
      const { width: width2, height: height2, bytes } = Surface.decodeImage(encoded);
      if (width2 > device2.limits.maxTextureDimension2D || height2 > device2.limits.maxTextureDimension2D) {
        throw new RangeError("Decoded image exceeds the device texture limit");
      }
      const texture = device2.createTexture({
        size: [width2, height2],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC
      });
      try {
        device2.queue.writeTexture({ texture }, bytes, { bytesPerRow: width2 * 4 }, [width2, height2]);
      } catch (error) {
        texture.destroy();
        throw error;
      }
      if (!temporary) life.trackResource(texture, destroyTexture);
      return life.guard({ texture, width: width2, height: height2, premultiplied: true });
    });
  }

  // src/td-p5-shapes.ts
  var composites2 = [
    "source-over",
    "lighter",
    "darken",
    "lighten",
    "difference",
    "exclusion",
    "multiply",
    "screen",
    "copy",
    "destination-out",
    "overlay",
    "hard-light",
    "soft-light",
    "color-dodge",
    "color-burn"
  ];
  var P5Canvas = class {
    constructor(owner) {
      this.owner = owner;
    }
    get width() {
      return this.owner.width;
    }
    get height() {
      return this.owner.height;
    }
    flush() {
      return this.owner.flush();
    }
    getContext(kind) {
      return this.owner.getContext(kind);
    }
  };
  var ShapeRenderer = class extends ColorRenderer {
    constructor(device2, width2, height2, services, lazyLayer = false) {
      super(device2, { width: width2, height: height2, sampleCount: 1, lazyLayer }, services.fonts);
      this.services = services;
      this.namedColor = services.Surface?.namedColor;
    }
    surface;
    ctx;
    faces = /* @__PURE__ */ new Map();
    closed = false;
    clipping = false;
    inverted = false;
    order = 3;
    controls = [];
    knots = [];
    ends = "include";
    INCLUDE = "include";
    EXCLUDE = "exclude";
    JOIN = "join";
    P2D = "p2d";
    savedEnds = [];
    beginFrame() {
      if (this.closed) throw new Error("Removed graphics surface");
      super.beginFrame();
      this.resetMatrix();
    }
    // The two renderers share a single texture. Submit only when the next
    // operation actually needs to observe work from the other renderer.
    canvasPending = false;
    overrides = /* @__PURE__ */ new Set();
    overrideStack = [];
    publicContext;
    submitBatch() {
      if (this._batches.length || this._clearRequested || !this._hasRenderedFrame) {
        const shape = this._shape;
        beforeTextureWrite(this.outputTexture);
        super.endFrame();
        super.beginFrame();
        this._shape = shape;
      }
    }
    batch() {
      if (!this.ctx) return true;
      if (this.clipping || this.overrides.size || this._state.eraseMode || this._state.blendMode !== this.BLEND && this._state.blendMode !== this.ADD)
        return false;
      if (this.canvasPending) {
        this.surface.flush();
        this.canvasPending = false;
      }
      return true;
    }
    endFrame() {
      return this.flush();
    }
    flush() {
      if (this.closed) throw new Error("Removed graphics surface");
      this.submitBatch();
      if (this.canvasPending) {
        this.surface.flush();
        this.canvasPending = false;
      }
      return this.outputTexture;
    }
    // Track Canvas-only state across both p.push/pop and context.save/restore.
    // The public view also notices direct assignments that bypass p5 styles.
    observe(context, external) {
      const owner = this.surface;
      const methods = /* @__PURE__ */ new Map();
      const paint = /* @__PURE__ */ new Set([
        "fill",
        "stroke",
        "drawImage",
        "fillRect",
        "strokeRect",
        "clearRect",
        "fillText",
        "strokeText",
        "putImageData",
        "reset"
      ]);
      const transform = /* @__PURE__ */ new Set([
        "scale",
        "rotate",
        "translate",
        "transform",
        "setTransform",
        "resetTransform"
      ]);
      return new Proxy(context, {
        get: (target, key) => {
          if (methods.has(key)) return methods.get(key);
          const value = Reflect.get(target, key, target);
          if (typeof value !== "function") return value;
          const method = (...args) => {
            if (this.closed || owner !== this.surface) throw new Error("Removed graphics surface");
            const name = String(key);
            if (external) {
              if (transform.has(name)) this.overrides.add("transform");
              if (name === "setLineDash") this.overrides.add("dash");
            } else {
              if (name === "save") this.overrideStack.push(new Set(this.overrides));
              if (name === "restore" && this.overrideStack.length) this.overrides = this.overrideStack.pop();
              if (name === "clip") this.overrides.add("clip");
              if (name === "reset") {
                this.overrideStack = [];
                this.overrides = /* @__PURE__ */ new Set(["reset"]);
              }
              if (paint.has(name) || name === "getImageData" || name === "createPattern") {
                this.submitBatch();
                if (paint.has(name)) this.canvasPending = true;
              }
            }
            return Reflect.apply(value, target, args);
          };
          methods.set(key, method);
          return method;
        },
        set: (target, key, value) => {
          if (this.closed || owner !== this.surface) throw new Error("Removed graphics surface");
          const ok = Reflect.set(target, key, value, target);
          if (external) this.overrides.add(key);
          else this.overrides.delete(key);
          return ok;
        }
      });
    }
    canvas = new P5Canvas(this);
    getContext(kind) {
      return kind === "2d" ? this.drawingContext : null;
    }
    get drawingContext() {
      if (this.closed) throw new Error("Removed graphics surface");
      if (this.publicContext) return this.publicContext;
      const { Surface, life } = this.services;
      if (!Surface) throw new Error("drawingContext requires the Graphite runtime");
      this.flush();
      const surface = canvas2DBinding(
        this.device,
        life,
        Surface,
        this.width,
        this.height,
        this.outputTexture,
        this.canvas
      )();
      this.surface = surface;
      const c = surface.getContext("2d");
      this.ctx = this.observe(c, false);
      this.publicContext = this.observe(this.ctx, true);
      for (const [name, bytes] of this.faces) surface.addFont(name, bytes);
      for (const state of this._stack) {
        this.sync(c, state);
        this.ctx.save();
      }
      this.sync(c, this._state);
      return this.publicContext;
    }
    replaceTarget(texture) {
      beforeTextureWrite(this.outputTexture);
      this.surface?.dispose();
      this.surface = void 0;
      this.ctx = void 0;
      this.publicContext = void 0;
      this.overrides.clear();
      this.overrideStack = [];
      this.canvasPending = false;
      this._replaceTarget(texture);
    }
    worldToScreen(x, y = 0) {
      if (typeof x === "object") {
        y = x.y;
        x = x.x;
      }
      const [a, b, c, d, e, f] = this.currentMatrix();
      return this.createVector(a * x + c * y + e, b * x + d * y + f);
    }
    screenToWorld(x, y = 0) {
      if (typeof x === "object") {
        y = x.y;
        x = x.x;
      }
      const [a, b, c, d, e, f] = this.currentMatrix();
      const det = a * d - b * c;
      if (!det) throw new RangeError("Cannot invert singular transform");
      return this.createVector((d * (x - e) - c * (y - f)) / det, (a * (y - f) - b * (x - e)) / det);
    }
    currentMatrix() {
      if (!this.ctx) return this._state.matrix;
      const { a, b, c, d, e, f } = this.ctx.getTransform();
      return [a, b, c, d, e, f];
    }
    sync(c, s) {
      const [a, b, d, e, x, y] = s.matrix;
      c.setTransform(a, b, d, e, x, y);
      c.fillStyle = css(s.fillColor);
      c.strokeStyle = css(s.strokeColor);
      c.lineWidth = s.strokeWeight;
      c.miterLimit = s.strokeMiterLimit;
      c.lineCap = s.strokeCap === this.ROUND ? "round" : s.strokeCap === this.SQUARE ? "butt" : "square";
      c.lineJoin = s.strokeJoin === this.ROUND ? "round" : s.strokeJoin === this.BEVEL ? "bevel" : "miter";
      c.globalCompositeOperation = s.eraseMode ? "destination-out" : composites2[s.blendMode - this.BLEND];
    }
    dispose() {
      if (this.closed) return;
      this.closed = true;
      beforeTextureWrite(this.outputTexture);
      this.surface?.dispose();
      this.faces.clear();
      super.dispose();
    }
    push() {
      super.push();
      this.ctx?.save();
      this.savedEnds.push(this.ends);
    }
    pop() {
      if (!this._stack.length) return;
      super.pop();
      this.ctx?.restore();
      this.ends = this.savedEnds.pop();
    }
    resetMatrix() {
      super.resetMatrix();
      this.ctx?.resetTransform();
      this.overrides.delete("transform");
    }
    translate(x, y = 0) {
      if (typeof x === "object") {
        y = x.y;
        x = x.x;
      }
      super.translate(x, y);
      this.ctx?.translate(x, y);
    }
    scale(x, y) {
      if (Array.isArray(x)) {
        y = x[1];
        x = x[0];
      }
      if (typeof x === "object") {
        y = x.y;
        x = x.x;
      }
      super.scale(x, y);
      this.ctx?.scale(x, y ?? x);
    }
    rotate(angle) {
      const a = this._toRadians(angle);
      super.rotate(a);
      this.ctx?.rotate(a);
    }
    shearX(angle) {
      this.applyMatrix(1, 0, Math.tan(this._toRadians(angle)), 1, 0, 0);
    }
    shearY(angle) {
      this.applyMatrix(1, Math.tan(this._toRadians(angle)), 0, 1, 0, 0);
    }
    applyMatrix(...args) {
      const [a, b, c, d, e, f] = args.length === 1 ? args[0] : args;
      super.applyMatrix(a, b, c, d, e, f);
      this.ctx?.transform(a, b, c, d, e, f);
    }
    fill(v, b, c, a) {
      super.fill(v, b, c, a);
      if (this.ctx) this.ctx.fillStyle = css(this._state.fillColor);
    }
    stroke(v, b, c, a) {
      super.stroke(v, b, c, a);
      if (this.ctx) this.ctx.strokeStyle = css(this._state.strokeColor);
    }
    strokeWeight(n) {
      super.strokeWeight(n);
      if (this.ctx) this.ctx.lineWidth = n;
    }
    strokeCap(n) {
      super.strokeCap(n);
      if (this.ctx) this.ctx.lineCap = n === this.ROUND ? "round" : n === this.SQUARE ? "butt" : "square";
    }
    strokeJoin(n) {
      super.strokeJoin(n);
      if (this.ctx) this.ctx.lineJoin = n === this.ROUND ? "round" : n === this.BEVEL ? "bevel" : "miter";
    }
    strokeMiterLimit(n) {
      super.strokeMiterLimit(n);
      if (this.ctx) this.ctx.miterLimit = n;
    }
    blendMode(mode) {
      super.blendMode(mode);
      if (this.services.Surface && mode !== this.BLEND && mode !== this.ADD) void this.drawingContext;
      if (this.ctx) this.ctx.globalCompositeOperation = composites2[mode - this.BLEND];
    }
    erase(fill = 255, stroke = 255) {
      super.erase(fill, stroke);
      if (this.ctx) this.ctx.globalCompositeOperation = "destination-out";
    }
    noErase() {
      super.noErase();
      this.blendMode(this._state.blendMode);
    }
    smooth() {
      void this.drawingContext;
      this.ctx.imageSmoothingEnabled = true;
    }
    noSmooth() {
      void this.drawingContext;
      this.ctx.imageSmoothingEnabled = false;
    }
    clear() {
      if (!this.batch()) {
        const c = this.ctx;
        c.save();
        c.resetTransform();
        c.clearRect(0, 0, this.width, this.height);
        c.restore();
      } else {
        this._batches.length = 0;
        super.clear();
      }
    }
    background(...values) {
      const color = this._parseColor(...values);
      if (!this.batch()) {
        const c = this.ctx;
        c.save();
        c.resetTransform();
        c.globalCompositeOperation = "source-over";
        c.fillStyle = css(color);
        c.fillRect(0, 0, this.width, this.height);
        c.restore();
      } else if (color[3] === 1) {
        this._batches.length = 0;
        this._clearRequested = true;
        this._clearColor = color;
      } else if (color[3] > 0) {
        super.push();
        super.resetMatrix();
        super.noStroke();
        super.noErase();
        super.blendMode(this.BLEND);
        this._state.fillColor = color;
        this._state.fillEnabled = true;
        super.rectMode(this.CORNER);
        super.rect(0, 0, this.width, this.height);
        super.pop();
      }
    }
    beginClip(options = {}) {
      if (this.clipping) throw new Error("Nested beginClip");
      const c = this.drawingContext;
      c.beginPath();
      this.clipping = true;
      this.inverted = !!options.invert;
      if (this.inverted) {
        c.save();
        c.resetTransform();
        c.rect(0, 0, this.width, this.height);
        c.restore();
      }
    }
    endClip() {
      if (!this.clipping) throw new Error("Expected beginClip");
      this.clipping = false;
      this.drawingContext.clip(this.inverted ? "evenodd" : "nonzero");
    }
    clip(fn, options) {
      this.beginClip(options);
      try {
        fn();
      } finally {
        this.endClip();
      }
    }
    path() {
      const c = this.ctx;
      if (!this.clipping) c.beginPath();
      return c;
    }
    paint(fill = true, holes = false) {
      if (this.clipping) return;
      const c = this.ctx, s = this._state;
      if (s.eraseMode) {
        c.save();
        c.fillStyle = css([1, 1, 1, s.eraseFillStrength / 255]);
        c.strokeStyle = css([1, 1, 1, s.eraseStrokeStrength / 255]);
      }
      if (fill && s.fillEnabled) c.fill(holes ? "evenodd" : "nonzero");
      if (s.strokeEnabled && s.strokeWeight > 0) c.stroke();
      if (s.eraseMode) c.restore();
    }
    rect(...args) {
      if (this.batch()) return super.rect(...args);
      const [x, y, w, h, tl, tr = tl, br = tr, bl = br] = args;
      const r = this._resolveRect(x, y, w, h), c = this.path();
      if (tl === void 0) c.rect(r.x, r.y, r.w, r.h);
      else c.roundRect(r.x, r.y, r.w, r.h, [tl, tr, br, bl]);
      this.paint();
    }
    ellipse(x, y, w, h) {
      if (this.batch()) return super.ellipse(x, y, w, h);
      const { cx, cy, rx, ry } = this._resolveEllipse(x, y, w, h), c = this.path();
      c.moveTo(cx + rx, cy);
      c.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI);
      c.closePath();
      this.paint();
    }
    arc(x, y, w, h, start, end, mode) {
      const a = this._toRadians(start), b = this._toRadians(end);
      if (!this.ctx && !this.services.Surface) return super.arc(x, y, w, h, a, b, mode);
      void this.drawingContext;
      const { cx, cy, rx, ry } = this._resolveEllipse(x, y, w, h), c = this.path();
      const arc = () => {
        c.moveTo(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
        c.ellipse(cx, cy, rx, ry, 0, a, b);
      };
      arc();
      if (mode === this.PIE || mode === void 0) {
        c.lineTo(cx, cy);
        c.closePath();
      }
      if (mode === this.CHORD) c.closePath();
      if (mode === void 0 && !this.clipping) {
        if (this._state.fillEnabled) c.fill();
        c.beginPath();
        arc();
        this.paint(false);
      } else this.paint();
    }
    point(x, y) {
      if (this.batch()) return super.point(x, y);
      if (!this._state.strokeEnabled) return;
      const c = this.path();
      c.moveTo(x + c.lineWidth / 2, y);
      c.arc(x, y, c.lineWidth / 2, 0, 2 * Math.PI);
      if (!this.clipping) {
        c.save();
        c.fillStyle = c.strokeStyle;
        c.fill();
        c.restore();
      }
    }
    line(x, y, x2, y2) {
      if (this.batch()) return super.line(x, y, x2, y2);
      const c = this.path();
      c.moveTo(x, y);
      c.lineTo(x2, y2);
      this.paint(false);
    }
    polygon(v) {
      const c = this.path();
      c.moveTo(v[0], v[1]);
      for (let i = 2; i < v.length; i += 2) c.lineTo(v[i], v[i + 1]);
      c.closePath();
      this.paint();
    }
    triangle(...v) {
      if (!this.batch()) this.polygon(v);
      else super.triangle(...v);
    }
    quad(...v) {
      if (!this.batch()) this.polygon(v);
      else super.quad(...v);
    }
    bezier(...v) {
      if (this.batch()) return super.bezier(...v);
      const [x, y, ...args] = v, c = this.path();
      c.moveTo(x, y);
      c.bezierCurveTo(...args);
      this.paint(false);
    }
    curve(...v) {
      if (this.batch()) return super.curve(...v);
      const [a, b, c, d] = this._catmullRomToBezier(
        [v[0], v[1]],
        [v[2], v[3]],
        [v[4], v[5]],
        [v[6], v[7]],
        this._state.curveTightness
      );
      this.bezier(...a, ...b, ...c, ...d);
    }
    spline(...v) {
      this.beginShape();
      for (let i = 0; i < v.length; i += 2) this.splineVertex(v[i], v[i + 1]);
      this.endShape();
    }
    bezierOrder(n) {
      if (n === void 0) return this.order;
      if (n !== 2 && n !== 3) throw new RangeError("Expected order 2 or 3");
      this.order = n;
    }
    bezierVertex(...v) {
      if (v.length === 6) return super.bezierVertex(...v);
      this.controls.push(v);
      if (this.controls.length === this.order) {
        const [a, b, c] = this.controls;
        this.controls = [];
        if (c) super.bezierVertex(...a, ...b, ...c);
        else super.quadraticVertex(...a, ...b);
      }
    }
    splineProperties(props) {
      if (!props) return { ends: this.ends, tightness: this._state.curveTightness };
      if (props.ends !== void 0) this.ends = props.ends;
      if (props.tightness !== void 0) this.curveTightness(props.tightness);
    }
    splineProperty(key, value) {
      if (value === void 0) return this.splineProperties()[key];
      this.splineProperties({ [key]: value });
    }
    splineVertex(x, y) {
      this.knots.push([x, y]);
    }
    beginShape(kind) {
      this.controls = [];
      this.knots = [];
      this.order = 3;
      super.beginShape(kind);
    }
    finishKnots(close = false) {
      const v = this.knots;
      if (!v.length) return;
      this.knots = [];
      close ||= this.ends === this.JOIN;
      if (close && v.length > 2) v.push(v[0]);
      if ((close || this.ends !== this.EXCLUDE) && v.length > 1) {
        v.unshift(close ? v[v.length - 2] : v[0]);
        v.push(close ? v[2] : v[v.length - 1]);
      }
      for (const point of v) super.curveVertex(...point);
    }
    vertex(x, y) {
      this.finishKnots();
      super.vertex(x, y);
    }
    beginContour() {
      this.finishKnots();
      super.beginContour();
      if (this._shape) this._shape.curvePoints = [];
    }
    endContour() {
      this.finishKnots();
      super.endContour();
      if (this._shape) this._shape.curvePoints = [];
    }
    endShape(mode) {
      this.finishKnots(mode === this.CLOSE);
      if (this.batch() || !this._shape) return super.endShape(mode);
      if (this._shape.kind !== null) {
        this.flush();
        return super.endShape(mode);
      }
      const c = this.path(), { rings } = this._shape;
      this._shape = null;
      for (const ring of rings) {
        if (!ring.length) continue;
        c.moveTo(...ring[0]);
        for (let i = 1; i < ring.length; i++) c.lineTo(...ring[i]);
        if (mode === this.CLOSE || ring !== rings[0]) c.closePath();
      }
      this.paint(true, rings.length > 1);
    }
  };

  // src/td-p5.ts
  var LocalFont = class {
    constructor(owner, family, bytes) {
      this.owner = owner;
      this.family = family;
      this.bytes = bytes;
    }
    toString() {
      return this.family;
    }
    textBounds(text, x, y, size) {
      this.owner.push();
      try {
        this.owner.textFont(this, size);
        return this.owner.textBounds(text, x, y);
      } finally {
        this.owner.pop();
      }
    }
  };
  function disposeLayer(layer) {
    layer.dispose();
  }
  var TOPRenderer = class _TOPRenderer extends ShapeRenderer {
    unregister;
    validateSize(w, h) {
      const max = this.device.limits.maxTextureDimension2D;
      if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || h < 1 || w > max || h > max || w * h > 67108864)
        throw new RangeError("Invalid graphics dimensions");
    }
    layer(w, h) {
      this.validateSize(w, h);
      const layer = new _TOPRenderer(this.device, w, h, this.services, true);
      this.services.life.trackResource(layer, disposeLayer);
      layer.unregister = () => this.services.life.forget(layer);
      return layer;
    }
    createGraphics(w, h, mode = this.P2D) {
      if (mode !== this.P2D) throw new Error("Only P2D graphics are supported");
      return this.layer(w, h);
    }
    createImage(w, h) {
      return this.layer(w, h);
    }
    resize(w, h) {
      if (!this.unregister) throw new Error("Set the main TOP dimensions in TouchDesigner");
      if (w === 0) w = Math.max(1, Math.floor(this.width * h / this.height));
      if (h === 0) h = Math.max(1, Math.floor(this.height * w / this.width));
      this.validateSize(w, h);
      if (w === this.width && h === this.height) return;
      const { Surface, life } = this.services;
      if (!Surface) throw new Error("Image resizing requires Graphite");
      this.flush();
      const next = this.device.createTexture({
        size: [w, h],
        format: this.format,
        usage: this.outputTexture.usage
      });
      try {
        const canvas = canvas2DBinding(this.device, life, Surface, w, h, next)();
        try {
          const c = canvas.getContext("2d");
          c.clearRect(0, 0, w, h);
          c.drawImage(this, 0, 0, w, h);
          canvas.flush();
        } finally {
          canvas.dispose();
        }
      } catch (e) {
        next.destroy();
        throw e;
      }
      this.replaceTarget(next);
    }
    resizeCanvas(w, h) {
      this.resize(w, h);
      this.clear();
    }
    mask(source = this) {
      const c = this.drawingContext;
      c.save();
      try {
        c.resetTransform();
        c.globalCompositeOperation = "destination-in";
        c.drawImage(source, 0, 0, this.width, this.height);
      } finally {
        c.restore();
      }
    }
    remove() {
      if (this.unregister) {
        this.unregister();
        this.unregister = void 0;
        this.dispose();
      }
    }
    async loadBytes(path) {
      return this.services.read(path);
    }
    async loadStrings(path) {
      return utf8Decode(await this.services.read(path)).split(/\r\n?|\n/);
    }
    async loadJSON(path) {
      return JSON.parse(utf8Decode(await this.services.read(path)));
    }
    async loadImage(path) {
      const { Surface, life, read } = this.services;
      if (!Surface) throw new Error("Image decoding requires the Graphite runtime");
      const bytes = await read(path);
      const image = canvasImageDecoder(this.device, life, Surface, true)(bytes);
      let layer;
      try {
        layer = this.createImage(image.width, image.height);
        layer.drawingContext.drawImage(life.unwrap(image), 0, 0);
        layer.flush();
        return layer;
      } catch (e) {
        layer?.remove();
        throw e;
      } finally {
        image.texture.destroy();
      }
    }
    async loadFont(path, name) {
      const bytes = await this.services.read(String(path));
      if (this.closed || !this._requireTextSubsystem()?.engine.loadFontBytes(bytes))
        throw new Error("Could not load font " + path);
      const family = name || String(path).split("/").pop().replace(/\.[^.]+$/, "");
      this.faces.set(family, bytes);
      this.surface?.addFont(family, bytes);
      return name ? family : new LocalFont(this, family, bytes);
    }
    textFont(font, size) {
      if (font instanceof LocalFont) {
        if (this.faces.get(font.family) !== font.bytes) {
          if (!this._requireTextSubsystem()?.engine.loadFontBytes(font.bytes)) throw new Error("Invalid font");
          this.faces.set(font.family, font.bytes);
          this.surface?.addFont(font.family, font.bytes);
        }
        return super.textFont(font.family, size);
      }
      return super.textFont(font, size);
    }
    textContext() {
      const c = this.ctx, s = this._state;
      const style = s.textStyle.includes("italic") ? "italic" : "normal";
      const weight = s.textStyle.includes("bold") ? 700 : s.textWeight;
      c.font = style + " " + weight + " " + s.textSize + 'px "' + s.textFontFamily + '"';
      c.textAlign = s.textAlignH;
      c.textBaseline = s.textAlignV === "center" ? "middle" : s.textAlignV;
      c.direction = s.textDirection;
      return c;
    }
    canvasText() {
      if (!this.ctx && this.services.Surface && this.faces.has(this._state.textFontFamily))
        void this.drawingContext;
      return this.ctx;
    }
    layout(value, x, y, w, h) {
      const s = this._state, c = this.ctx;
      const lines = [];
      for (const paragraph of String(value).split("\n")) {
        if (w === void 0) {
          lines.push(paragraph);
          continue;
        }
        const words = s.textWrap === "WORD";
        let line = "";
        for (const token of words ? paragraph.split(/(\s+)/) : Array.from(paragraph)) {
          if (line && c.measureText(line + token).width > w) {
            lines.push(words ? line.trimEnd() : line);
            line = words ? token.trimStart() : token;
          } else line += token;
        }
        if (line || !paragraph) lines.push(line);
      }
      if (w !== void 0) {
        if (s.textAlignH === "center") x += w / 2;
        if (s.textAlignH === "right") x += w;
      }
      const rows = h === void 0 ? lines.length : Math.min(lines.length, Math.max(0, Math.floor((h - s.textSize) / s.textLeading) + 1));
      const span = Math.max(0, rows - 1) * s.textLeading;
      if (s.textAlignV === "center") y += ((h ?? 0) - span) / 2;
      if (s.textAlignV === "bottom") y += (h ?? 0) - span;
      if (s.textAlignV === "alphabetic" && w !== void 0) c.textBaseline = "top";
      return { lines, x, y, rows };
    }
    bounds(value, x, y, w, h, full = false) {
      const c = this.ctx;
      c.save();
      try {
        this.textContext();
        const layout = this.layout(value, x, y, w, h);
        if (!layout.rows) return { x, y, w: 0, h: 0 };
        let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
        for (let i = 0; i < layout.rows; i++) {
          const metrics = c.measureText(layout.lines[i]);
          const base = layout.y + i * this._state.textLeading;
          left = Math.min(left, layout.x - metrics.actualBoundingBoxLeft);
          right = Math.max(right, layout.x + metrics.actualBoundingBoxRight);
          top = Math.min(top, base - (full ? metrics.fontBoundingBoxAscent : metrics.actualBoundingBoxAscent));
          bottom = Math.max(
            bottom,
            base + (full ? metrics.fontBoundingBoxDescent : metrics.actualBoundingBoxDescent)
          );
        }
        return { x: left, y: top, w: right - left, h: bottom - top };
      } finally {
        c.restore();
      }
    }
    textBounds(value, x, y, w, h) {
      return this.canvasText() ? this.bounds(value, x, y, w, h) : super.textBounds(value, x, y, w, h);
    }
    fontBounds(value, x, y, w, h) {
      return this.canvasText() ? this.bounds(value, x, y, w, h, true) : super.fontBounds(value, x, y, w, h);
    }
    fontWidth(value) {
      return this.canvasText() ? this.textWidth(value) : super.fontWidth(value);
    }
    textAscent(value) {
      if (!this.canvasText()) return super.textAscent(value);
      return -this.bounds(String(value ?? "Mg"), 0, 0, void 0, void 0, value === void 0).y;
    }
    textDescent(value) {
      if (!this.canvasText()) return super.textDescent(value);
      const box = this.bounds(String(value ?? "Mg"), 0, 0, void 0, void 0, value === void 0);
      return box.h + box.y;
    }
    fontAscent() {
      return this.canvasText() ? this.textAscent() : super.fontAscent();
    }
    fontDescent() {
      return this.canvasText() ? this.textDescent() : super.fontDescent();
    }
    textWidth(text) {
      if (!this.canvasText() || !this.ctx) return super.textWidth(text);
      this.ctx.save();
      try {
        const c = this.textContext();
        return String(text).split("\n").reduce((w, line) => Math.max(w, c.measureText(line).width), 0);
      } finally {
        this.ctx.restore();
      }
    }
    text(value, x, y, w, h) {
      if (!this.ctx && !this.faces.has(this._state.textFontFamily)) return super.text(value, x, y, w, h);
      if (!this.ctx && !this.services.Surface) return super.text(value, x, y, w, h);
      void this.drawingContext;
      const s = this._state, c = this.ctx;
      c.save();
      try {
        this.textContext();
        if (!s.fillSet) c.fillStyle = "black";
        const layout = this.layout(String(value), x, y, w, h);
        const { lines, rows } = layout;
        x = layout.x;
        y = layout.y;
        for (let i = 0; i < rows; i++) {
          if (s.fillEnabled) c.fillText(lines[i], x, y + i * s.textLeading);
          if (s.strokeEnabled && s.strokeSet) c.strokeText(lines[i], x, y + i * s.textLeading);
        }
      } finally {
        c.restore();
      }
    }
    image(img, x, y, w, h, sx = 0, sy = 0, sw, sh) {
      if (!this.ctx && !(img instanceof _TOPRenderer) && !sx && !sy && sw === void 0 && sh === void 0)
        return super.image(img, x, y, w, h);
      if (!this.services.Surface) {
        super.image(img instanceof _TOPRenderer ? { texture: img.flush() } : img, x, y, w, h);
        return;
      }
      const src = img instanceof _TOPRenderer ? img : img.texture;
      w ??= src.width;
      h ??= src.height;
      sw ??= src.width;
      sh ??= src.height;
      if (this._state.imageMode === this.CENTER) {
        x -= w / 2;
        y -= h / 2;
      }
      if (this._state.imageMode === this.CORNERS) {
        w -= x;
        h -= y;
      }
      void this.drawingContext;
      const c = this.ctx;
      const [r, g6, b, a] = this._state.tint;
      c.save();
      try {
        c.globalAlpha *= a;
        if (!(img instanceof _TOPRenderer) && img.flipY) {
          c.translate(0, 2 * y + h);
          c.scale(1, -1);
        }
        if (r !== 1 || g6 !== 1 || b !== 1) c._tint = [r, g6, b];
        try {
          c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
        } finally {
          c._tint = void 0;
        }
      } finally {
        c.restore();
      }
    }
    copy(...args) {
      if (args.length === 8) this.drawingContext.drawImage(this, ...args);
      else {
        const [source, ...region] = args;
        this.drawingContext.drawImage(source, ...region);
      }
    }
    blend(...args) {
      this.push();
      try {
        this.blendMode(args.pop());
        this.copy(...args);
      } finally {
        this.pop();
      }
    }
    loadPixels() {
      if (!this.services.Surface) return super.loadPixels();
      this.pixels = this.drawingContext.getImageData(0, 0, this.width, this.height).data;
      return Promise.resolve();
    }
    updatePixels(...args) {
      if (!this.services.Surface) return super.updatePixels();
      this.drawingContext.putImageData(
        new CanvasImageData(this.pixels, this.width, this.height),
        0,
        0,
        ...args
      );
    }
    get(...args) {
      if (!this.services.Surface) {
        if (args.length === 2) return super.get(...args);
        if (args.length === 4) return super.get(...args);
        throw new Error("Image snapshots require Graphite");
      }
      if (args.length === 2) return Array.from(this.drawingContext.getImageData(...args, 1, 1).data);
      const [x, y, w, h] = args.length ? args : [0, 0, this.width, this.height];
      const image = this.createImage(w, h);
      image.copy(this, x, y, w, h, 0, 0, w, h);
      image.flush();
      return image;
    }
    set(x, y, color) {
      if (color instanceof _TOPRenderer) this.drawingContext.drawImage(color, x, y);
      else super.set(x, y, color);
    }
  };

  // src/td-external-image.ts
  function externalCopies(device2, life) {
    const pipelines = /* @__PURE__ */ new Map();
    let scratch;
    let uniform;
    life.onDispose(() => {
      scratch?.destroy();
      uniform?.destroy();
    });
    return (src, dst, size) => {
      const image = src.source;
      const source = image?.flush?.() ?? image?.texture;
      if (!source) throw new TypeError("Expected a 2D canvas, p5 image or texture image");
      const input = life.unwrap(source), output = life.unwrap(dst.texture);
      const [x, y] = coordinates(src.origin);
      const [w, h = 1, layers = 1] = Symbol.iterator in size ? Array.from(size) : [size.width, size.height, size.depthOrArrayLayers];
      if (![x, y, w, h].every((n) => Number.isSafeInteger(n) && n >= 0) || x + w > input.width || y + h > input.height || layers !== 1)
        throw new RangeError("Invalid external image region");
      if (!w || !h) return;
      const dest = { texture: output, mipLevel: dst.mipLevel, origin: dst.origin, aspect: dst.aspect };
      const premul = image.premultiplied ?? !!image.flush;
      const convert = premul === !!dst.premultipliedAlpha ? 0 : premul ? 1 : 2;
      const encoder = device2.createCommandEncoder();
      if (!convert && !src.flipY && input.format === output.format && input !== output && input.usage & GPUTextureUsage.COPY_SRC) {
        encoder.copyTextureToTexture({ texture: input, origin: [x, y] }, dest, [w, h]);
      } else {
        const format = output.format;
        if (!["rgba8unorm", "bgra8unorm", "rgba8unorm-srgb", "bgra8unorm-srgb", "rgba16float"].includes(format))
          throw new TypeError("Unsupported external image format");
        if (!scratch || scratch.width < w || scratch.height < h || scratch.format !== format) {
          scratch?.destroy();
          scratch = device2.createTexture({
            size: [w, h],
            format,
            usage: GPUTextureUsage.COPY_SRC | GPUTextureUsage.RENDER_ATTACHMENT
          });
        }
        uniform ??= device2.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
        device2.queue.writeBuffer(uniform, 0, new Uint32Array([x, y, src.flipY ? h : 0, convert]));
        let pipeline = pipelines.get(format);
        if (!pipeline) {
          const module = device2.createShaderModule({
            code: `
          @group(0) @binding(0) var image:texture_2d<f32>;
          @group(0) @binding(1) var<uniform> region:vec4u;
          @vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
            return vec4f(array(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i],0,1);
          }
          @fragment fn fs(@builtin(position) pos:vec4f)->@location(0) vec4f{
            var xy=vec2u(pos.xy);
            if(region.z!=0u){xy.y=region.z-1u-xy.y;}
            var c=textureLoad(image,xy+region.xy,0);
            if(region.w==1u && c.a>0){c=vec4f(c.rgb/c.a,c.a);}
            if(region.w==2u){c=vec4f(c.rgb*c.a,c.a);}
            return c;
          }`
          });
          pipeline = device2.createRenderPipeline({
            layout: "auto",
            vertex: { module, entryPoint: "vs" },
            fragment: { module, entryPoint: "fs", targets: [{ format }] }
          });
          pipelines.set(format, pipeline);
        }
        const bind = device2.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: input.createView() },
            { binding: 1, resource: { buffer: uniform } }
          ]
        });
        const pass = encoder.beginRenderPass({
          colorAttachments: [{ view: scratch.createView(), loadOp: "clear", storeOp: "store" }]
        });
        pass.setScissorRect(0, 0, w, h);
        pass.setPipeline(pipeline);
        pass.setBindGroup(0, bind);
        pass.draw(3);
        pass.end();
        encoder.copyTextureToTexture({ texture: scratch }, dest, [w, h]);
      }
      device2.queue.submit([encoder.finish()]);
    };
  }
  function coordinates(origin = {}) {
    const [x = 0, y = 0] = Symbol.iterator in origin ? Array.from(origin) : [origin.x, origin.y];
    return [x, y];
  }

  // src/td-parameters.ts
  function parameterSnapshot(value = {}) {
    const result = /* @__PURE__ */ Object.create(null);
    for (const [name, item] of Object.entries(value)) result[name] = Array.isArray(item) ? Object.freeze(item) : item;
    return Object.freeze(result);
  }

  // ../core-timing/mod.ts
  var mod_exports = {};
  __export(mod_exports, {
    BrowserTimeContext: () => BrowserTimeContext,
    CancelablePromiseProxy: () => CancelablePromiseProxy,
    DateTimeContext: () => DateTimeContext,
    MAX_ZERO_ADVANCE_SLICES: () => MAX_ZERO_ADVANCE_SLICES,
    OfflineRunner: () => OfflineRunner,
    OfflineTimeContext: () => OfflineTimeContext,
    PriorityQueue: () => PriorityQueue,
    TempoMap: () => TempoMap,
    TimeContext: () => TimeContext,
    TimeScheduler: () => TimeScheduler,
    awaitBarrier: () => awaitBarrier,
    cancelAllContexts: () => cancelAllContexts,
    createAndLaunchContext: () => createAndLaunchContext,
    launch: () => launch,
    launchBrowser: () => launchBrowser,
    resolveBarrier: () => resolveBarrier,
    startBarrier: () => startBarrier,
    wallNow: () => wallNow
  });

  // ../core-timing/priority_queue.ts
  var PriorityQueue = class {
    heap = [];
    idToIndex = /* @__PURE__ */ new Map();
    logWarnings = false;
    add(id, deadline, metadata) {
      if (this.idToIndex.has(id)) {
        if (this.logWarnings) {
          console.warn(`Item with id "${id}" already exists in queue`);
        }
        return;
      }
      const item = { id, deadline, metadata };
      this.heap.push(item);
      const index = this.heap.length - 1;
      this.idToIndex.set(id, index);
      this.heapifyUp(index);
    }
    peek() {
      return this.heap.length > 0 ? this.heap[0] : null;
    }
    pop() {
      if (this.heap.length === 0) return null;
      const result = this.heap[0];
      this.idToIndex.delete(result.id);
      if (this.heap.length === 1) {
        this.heap.pop();
        return result;
      }
      const lastItem = this.heap.pop();
      this.heap[0] = lastItem;
      this.idToIndex.set(lastItem.id, 0);
      this.heapifyDown(0);
      return result;
    }
    remove(id) {
      const index = this.idToIndex.get(id);
      if (index === void 0) {
        if (this.logWarnings) {
          console.warn(`Item with id "${id}" not found in queue`);
        }
        return false;
      }
      this.idToIndex.delete(id);
      if (index === this.heap.length - 1) {
        this.heap.pop();
        return true;
      }
      const lastItem = this.heap.pop();
      this.heap[index] = lastItem;
      this.idToIndex.set(lastItem.id, index);
      const parentIndex = Math.floor((index - 1) / 2);
      if (index > 0 && this.heap[index].deadline < this.heap[parentIndex].deadline) {
        this.heapifyUp(index);
      } else {
        this.heapifyDown(index);
      }
      return true;
    }
    adjustDeadline(id, newDeadline) {
      const index = this.idToIndex.get(id);
      if (index === void 0) {
        if (this.logWarnings) {
          console.warn(`Item with id "${id}" not found in queue`);
        }
        return false;
      }
      const oldDeadline = this.heap[index].deadline;
      this.heap[index].deadline = newDeadline;
      if (newDeadline < oldDeadline) {
        this.heapifyUp(index);
      } else if (newDeadline > oldDeadline) {
        this.heapifyDown(index);
      }
      return true;
    }
    getData(id) {
      const index = this.idToIndex.get(id);
      if (index === void 0) {
        if (this.logWarnings) {
          console.warn(`Item with id "${id}" not found in queue`);
        }
        return null;
      }
      return this.heap[index].metadata;
    }
    size() {
      return this.heap.length;
    }
    isEmpty() {
      return this.heap.length === 0;
    }
    heapifyUp(index) {
      while (index > 0) {
        const parentIndex = Math.floor((index - 1) / 2);
        if (this.heap[index].deadline >= this.heap[parentIndex].deadline) break;
        this.swap(index, parentIndex);
        index = parentIndex;
      }
    }
    heapifyDown(index) {
      while (true) {
        let smallest = index;
        const leftChild = 2 * index + 1;
        const rightChild = 2 * index + 2;
        if (leftChild < this.heap.length && this.heap[leftChild].deadline < this.heap[smallest].deadline) {
          smallest = leftChild;
        }
        if (rightChild < this.heap.length && this.heap[rightChild].deadline < this.heap[smallest].deadline) {
          smallest = rightChild;
        }
        if (smallest === index) break;
        this.swap(index, smallest);
        index = smallest;
      }
    }
    swap(i, j) {
      [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
      this.idToIndex.set(this.heap[i].id, i);
      this.idToIndex.set(this.heap[j].id, j);
    }
  };

  // ../core-timing/seedrandom_shim.ts
  var import_seedrandom = __toESM(require_seedrandom2());
  var seedrandom_shim_default = import_seedrandom.default;

  // ../core-timing/offline_time_context.ts
  var MAX_ZERO_ADVANCE_SLICES = 1e4;
  function zeroAdvanceStallError(t) {
    return new Error(
      `Logical time stalled at t=${t}: more than ${MAX_ZERO_ADVANCE_SLICES} consecutive zero-advance timeslices (wait(0) hot loop?); rejecting stalled waits`
    );
  }
  var DEFAULT_SET_TIMEOUT = (callback, ms) => globalThis.setTimeout(callback, ms);
  var DEFAULT_CLEAR_TIMEOUT = (id) => {
    globalThis.clearTimeout(id);
  };
  function normalizeSeed(seed) {
    if (seed === void 0 || seed === null) return crypto.randomUUID();
    return typeof seed === "string" ? seed : String(seed);
  }
  function deriveSeed(parentSeed, forkIndex) {
    return `${parentSeed}::fork:${forkIndex}`;
  }
  var createYieldToMacrotask = (setTimeoutFn) => {
    const g6 = globalThis;
    if (typeof g6.setImmediate === "function") {
      const setImmediateFn = g6.setImmediate;
      return () => new Promise((res) => setImmediateFn(res));
    }
    if (typeof g6.MessageChannel === "function") {
      const mc = new g6.MessageChannel();
      const q = [];
      mc.port1.onmessage = () => {
        const fn = q.shift();
        if (fn) fn();
      };
      mc.port1.start?.();
      return () => new Promise((res) => {
        q.push(res);
        mc.port2.postMessage(0);
      });
    }
    return () => new Promise((res) => setTimeoutFn(res, 0));
  };
  var createScheduleMacrotask = (setTimeoutFn) => {
    const g6 = globalThis;
    if (typeof g6.setImmediate === "function") {
      const setImmediateFn = g6.setImmediate;
      return (cb) => setImmediateFn(cb);
    }
    if (typeof g6.MessageChannel === "function") {
      const mc = new g6.MessageChannel();
      const q = [];
      mc.port1.onmessage = () => {
        const fn = q.shift();
        if (fn) fn();
      };
      mc.port1.start?.();
      return (cb) => {
        q.push(cb);
        mc.port2.postMessage(0);
      };
    }
    return (cb) => setTimeoutFn(cb, 0);
  };
  var wallStart = performance.now() / 1e3;
  var wallNow = () => performance.now() / 1e3 - wallStart;
  var CancelablePromiseProxy = class {
    abortController;
    timeContext;
    // Consumers (then/catch/finally) await this deferred rather than the raw
    // block promise, so cancelSafe(value) can settle the join with a value
    // even though the underlying block will later reject on cancellation.
    // First settle wins. The pre-attached no-op catch marks the deferred as
    // handled so an unawaited proxy whose block rejects on cancel does not
    // emit a process-fatal unhandled rejection in Deno.
    // Typed as unknown internally so CancelablePromiseProxy stays covariant in
    // T (a typed resolve parameter would make instantiations non-assignable to
    // CancelablePromiseProxy<unknown>, which TimeContext.cancelPromise uses).
    settledResolve;
    settledReject;
    settled;
    blockPromise;
    constructor(ab) {
      this.abortController = ab;
      this.settled = new Promise((resolve, reject) => {
        this.settledResolve = resolve;
        this.settledReject = reject;
      });
      this.settled.catch(() => {
      });
    }
    /** The raw block promise. Assigning it wires the deferred consumers await. */
    get promise() {
      return this.blockPromise;
    }
    set promise(blockPromise) {
      this.blockPromise = blockPromise;
      blockPromise?.then(
        (value) => this.settledResolve(value),
        (reason) => this.settledReject(reason)
      );
    }
    cancel() {
      this.abortController.abort();
      this.timeContext?.cancel();
    }
    /**
     * Graceful cancel: settle the awaited join with `value`, then cancel the
     * context subtree. A parent awaiting a branchWait proxy receives `value`
     * instead of a cancellation rejection ("yield with an arg"). For
     * CancelablePromiseProxy<void>, call with no argument. Plain cancel()
     * remains the hard path that rejects the awaiting parent.
     */
    cancelSafe(value) {
      this.settledResolve(value);
      this.cancel();
    }
    /**
     * Register a handler that runs when this task is canceled (AbortController aborts).
     * Returns an unsubscribe function. If already canceled, the handler fires immediately.
     */
    handleCancel(onCancel) {
      if (!onCancel) return () => {
      };
      const signal = this.abortController.signal;
      let called = false;
      const wrapped = () => {
        if (called) return;
        called = true;
        signal.removeEventListener("abort", wrapped);
        onCancel();
      };
      if (signal.aborted) {
        wrapped();
        return () => {
        };
      }
      signal.addEventListener("abort", wrapped);
      return () => signal.removeEventListener("abort", wrapped);
    }
    [Symbol.toStringTag] = "[object CancelablePromiseProxy]";
    then(onfulfilled, onrejected) {
      return this.settled.then(onfulfilled, onrejected);
    }
    catch(onrejected) {
      return this.settled.catch(onrejected);
    }
    finally(onfinally) {
      return this.settled.finally(onfinally);
    }
  };
  function clampPos(x) {
    return Number.isFinite(x) && x > 0 ? x : 1;
  }
  var TempoMap = class _TempoMap {
    static MAX_HISTORICAL_SEGMENTS = 16;
    id;
    version = 0;
    segs;
    constructor(initialBpm = 60) {
      const bpm = clampPos(initialBpm);
      this.id = crypto.randomUUID();
      this.segs = [{
        t0: 0,
        t1: Infinity,
        bpm0: bpm,
        bpm1: bpm,
        beats0: 0,
        beats1: Infinity
      }];
    }
    clone() {
      const t = new _TempoMap(60);
      t.id = crypto.randomUUID();
      t.segs = this.segs.map((s) => ({ ...s }));
      t.version = this.version;
      return t;
    }
    bpmAtTime(t) {
      const s = this.segmentAtTime(t);
      if (!s) return this.segs[this.segs.length - 1].bpm1;
      if (!Number.isFinite(s.t1) || s.t1 === s.t0) return s.bpm0;
      const a = (t - s.t0) / (s.t1 - s.t0);
      return s.bpm0 + (s.bpm1 - s.bpm0) * a;
    }
    beatsAtTime(t) {
      const s = this.segmentAtTime(t);
      if (!s) {
        return 0;
      }
      const dt = Math.max(0, t - s.t0);
      const L = s.t1 - s.t0;
      const k = Number.isFinite(L) && L > 0 ? (s.bpm1 - s.bpm0) / L : 0;
      return s.beats0 + (s.bpm0 * dt + 0.5 * k * dt * dt) / 60;
    }
    timeAtBeats(targetBeats) {
      if (!Number.isFinite(targetBeats)) return Infinity;
      if (targetBeats <= 0) return 0;
      let lo = 0;
      let hi = this.segs.length - 1;
      while (lo < hi) {
        const mid = lo + hi >> 1;
        const b1 = this.segs[mid].beats1;
        if (b1 >= targetBeats) hi = mid;
        else lo = mid + 1;
      }
      const s = this.segs[lo];
      const beatsDelta = targetBeats - s.beats0;
      if (beatsDelta <= 0) return s.t0;
      const L = s.t1 - s.t0;
      const k = Number.isFinite(L) && L > 0 ? (s.bpm1 - s.bpm0) / L : 0;
      if (Math.abs(k) < 1e-12) {
        const bpm = clampPos(s.bpm0);
        return s.t0 + beatsDelta * 60 / bpm;
      }
      const bpm0 = s.bpm0;
      const C = beatsDelta * 60;
      const disc = bpm0 * bpm0 + 2 * k * C;
      const sqrtDisc = Math.sqrt(Math.max(0, disc));
      const dt = (-bpm0 + sqrtDisc) / k;
      return s.t0 + Math.max(0, dt);
    }
    /** Public API: set BPM "now" (time argument intentionally not exposed). */
    _setBpmAtTime(bpm, t) {
      const newBpm = clampPos(bpm);
      const time = Math.max(0, t);
      const { bpmAtT, beatsAtT, segIndex } = this.splitAt(time);
      this.segs = this.segs.slice(0, segIndex + 1);
      const s = this.segs[this.segs.length - 1];
      s.t1 = time;
      s.bpm1 = bpmAtT;
      s.beats1 = beatsAtT;
      this.segs.push({
        t0: time,
        t1: Infinity,
        bpm0: newBpm,
        bpm1: newBpm,
        beats0: beatsAtT,
        beats1: Infinity
      });
      this.compactHistoryBefore(time);
      this.version++;
    }
    /** Optional: smooth-ish ramp. (Not required by your current constraints, but useful.) */
    _rampToBpmAtTime(targetBpm, durSec, t) {
      const endBpm = clampPos(targetBpm);
      const time = Math.max(0, t);
      const dur = Math.max(0, durSec);
      if (dur <= 0) {
        this._setBpmAtTime(endBpm, time);
        return;
      }
      const { bpmAtT, beatsAtT, segIndex } = this.splitAt(time);
      this.segs = this.segs.slice(0, segIndex + 1);
      const s = this.segs[this.segs.length - 1];
      s.t1 = time;
      s.bpm1 = bpmAtT;
      s.beats1 = beatsAtT;
      const t1 = time + dur;
      const k = (endBpm - bpmAtT) / dur;
      const beats1 = beatsAtT + (bpmAtT * dur + 0.5 * k * dur * dur) / 60;
      this.segs.push({
        t0: time,
        t1,
        bpm0: bpmAtT,
        bpm1: endBpm,
        beats0: beatsAtT,
        beats1
      });
      this.segs.push({
        t0: t1,
        t1: Infinity,
        bpm0: endBpm,
        bpm1: endBpm,
        beats0: beats1,
        beats1: Infinity
      });
      this.compactHistoryBefore(time);
      this.version++;
    }
    segmentAtTime(t) {
      if (t <= 0) return this.segs[0];
      let lo = 0;
      let hi = this.segs.length - 1;
      while (lo < hi) {
        const mid = lo + hi + 1 >> 1;
        if (this.segs[mid].t0 <= t) lo = mid;
        else hi = mid - 1;
      }
      return this.segs[lo] ?? null;
    }
    /** Split the active segment at time t (conceptually), returning bpm/beats at t and segment index. */
    splitAt(t) {
      const time = Math.max(0, t);
      const s = this.segmentAtTime(time);
      const segIndex = this.segs.indexOf(s);
      const beatsAtT = this.beatsAtTime(time);
      const bpmAtT = this.bpmAtTime(time);
      return { bpmAtT, beatsAtT, segIndex };
    }
    /**
     * Bounds unbounded tempo-segment growth by merging all segments before a boundary
     * into a single averaged constant-bpm segment. This preserves beatsAtTime exactly
     * at t=0 and at t>=boundaryTime, but for times STRICTLY INSIDE the merged region
     * beatsAtTime returns a linear approximation of the true (piecewise) beat count.
     *
     * Engine-internal queries never observe this approximation: contexts cache their
     * startBeats at creation (see TimeContext.startBeats / createAndLaunchContext) and
     * scheduler paths only ever query current/future times. Only direct user calls to
     * tempo.beatsAtTime(historicT) may see approximated values, and only after more
     * than MAX_HISTORICAL_SEGMENTS (16) tempo edits have accumulated.
     */
    compactHistoryBefore(time) {
      const boundaryIndex = this.segmentIndexAtTime(time);
      if (boundaryIndex <= _TempoMap.MAX_HISTORICAL_SEGMENTS) return;
      const keepStart = boundaryIndex - _TempoMap.MAX_HISTORICAL_SEGMENTS;
      const boundary = this.segs[keepStart];
      if (!boundary || boundary.t0 <= 0) return;
      const boundaryTime = boundary.t0;
      const boundaryBeats = this.beatsAtTime(boundaryTime);
      const averageBpm = clampPos(boundaryBeats * 60 / boundaryTime);
      const merged = {
        t0: 0,
        t1: boundaryTime,
        bpm0: averageBpm,
        bpm1: averageBpm,
        beats0: 0,
        beats1: boundaryBeats
      };
      this.segs = [merged, ...this.segs.slice(keepStart)];
    }
    segmentIndexAtTime(t) {
      if (t <= 0) return 0;
      let lo = 0;
      let hi = this.segs.length - 1;
      while (lo < hi) {
        const mid = lo + hi + 1 >> 1;
        if (this.segs[mid].t0 <= t) lo = mid;
        else hi = mid - 1;
      }
      return lo;
    }
  };
  var TimeScheduler = class {
    id = crypto.randomUUID();
    mode;
    // Most recent logical time-slice processed by the scheduler.
    // Used by the zero-advance stall guard to detect consecutive slices at an
    // unchanged logical time. (Tempo writes do NOT read this — setBpm/rampBpmTo
    // stamp at root.mostRecentDescendentTime; see TimeContext.setBpm.)
    lastProcessedTime = 0;
    // Zero-advance stall guard state (see MAX_ZERO_ADVANCE_SLICES). Counts
    // consecutive slices processed at an unchanged logical time; once tripped,
    // waiters at that instant are rejected until logical time advances.
    zeroAdvanceSliceCount = 0;
    zeroAdvanceGuardTripped = false;
    // Deterministic tie-break sequence for events scheduled in this root.
    seqCounter = 0;
    timePQ = new PriorityQueue();
    beatPQs = /* @__PURE__ */ new Map();
    tempoHeadPQ = new PriorityQueue();
    frameWaiters = /* @__PURE__ */ new Map();
    // realtime wake
    timeoutId = null;
    pumpQueued = false;
    // time dilation (realtime only)
    rate = 1;
    wallAnchor = wallNow();
    logicalAnchor = 0;
    // offline clock
    offlineNow = 0;
    // raf loop (browser only; used only if waitFrame is used)
    rafRunning = false;
    rafHandle = null;
    pumpMacroQueued = false;
    setTimeoutFn;
    clearTimeoutFn;
    yieldToMacrotask;
    scheduleMacrotask;
    constructor(mode, opts) {
      this.mode = mode;
      this.setTimeoutFn = opts?.setTimeout ?? DEFAULT_SET_TIMEOUT;
      this.clearTimeoutFn = opts?.clearTimeout ?? DEFAULT_CLEAR_TIMEOUT;
      this.yieldToMacrotask = createYieldToMacrotask(this.setTimeoutFn);
      this.scheduleMacrotask = createScheduleMacrotask(this.setTimeoutFn);
      if (mode === "realtime") {
        this.setRate(opts?.rate ?? 1);
        this.logicalAnchor = 0;
        this.wallAnchor = wallNow();
      } else {
        this.offlineNow = 0;
        this.rate = 1;
      }
    }
    /** Allocates a deterministic increasing sequence number. */
    allocSeq() {
      return this.seqCounter++;
    }
    now() {
      if (this.mode === "offline") return this.offlineNow;
      return this.logicalAnchor + (wallNow() - this.wallAnchor) * this.rate;
    }
    setRate(rate) {
      if (this.mode === "offline") return;
      const r = clampPos(rate);
      const w = wallNow();
      const l = this.now();
      this.wallAnchor = w;
      this.logicalAnchor = l;
      this.rate = r;
      this.scheduleNext();
    }
    /* ------------------------------- wait primitives ------------------------------- */
    sleepUntilTime(ctx, targetTime) {
      const root = ctx.rootContext;
      const t = Math.max(targetTime, 0);
      if (ctx.isCanceled) return Promise.reject(new Error("context canceled"));
      return new Promise((resolve, reject) => {
        const seq = this.allocSeq();
        const id = `time:${seq}`;
        const abortListener = () => {
          this.timePQ.remove(id);
          ctx.abortController.signal.removeEventListener("abort", abortListener);
          reject(new Error("aborted"));
          this.scheduleNext();
        };
        ctx.abortController.signal.addEventListener("abort", abortListener);
        this.timePQ.add(id, t, {
          kind: "time",
          seq,
          ctx,
          targetTime: t,
          resolve,
          reject,
          abortListener
        });
        this.requestPumpOrWake();
      });
    }
    sleepUntilBeats(ctx, tempo, targetBeat) {
      const b = Math.max(targetBeat, 0);
      if (ctx.isCanceled) return Promise.reject(new Error("context canceled"));
      return new Promise((resolve, reject) => {
        const tempoId = tempo.id;
        const seq = this.allocSeq();
        const id = `beat:${tempoId}:${seq}`;
        const abortListener = () => {
          const pq2 = this.beatPQs.get(tempoId);
          pq2?.remove(id);
          ctx.abortController.signal.removeEventListener("abort", abortListener);
          reject(new Error("aborted"));
          this.refreshTempoHead(tempoId);
          this.deleteBeatQueueIfEmpty(tempoId);
          this.requestPumpOrWake();
        };
        ctx.abortController.signal.addEventListener("abort", abortListener);
        let pq = this.beatPQs.get(tempoId);
        if (!pq) {
          pq = new PriorityQueue();
          this.beatPQs.set(tempoId, pq);
        }
        pq.add(id, b, {
          kind: "beat",
          seq,
          ctx,
          tempo,
          targetBeat: b,
          resolve,
          reject,
          abortListener
        });
        this.refreshTempoHead(tempoId);
        this.requestPumpOrWake();
      });
    }
    awaitNextFrame(ctx) {
      if (ctx.isCanceled) return Promise.reject(new Error("context canceled"));
      if (this.mode === "offline") {
        return new Promise((resolve, reject) => {
          const seq = this.allocSeq();
          const id = `frame:${seq}`;
          const abortListener = () => {
            this.frameWaiters.delete(id);
            ctx.abortController.signal.removeEventListener(
              "abort",
              abortListener
            );
            reject(new Error("aborted"));
          };
          ctx.abortController.signal.addEventListener("abort", abortListener);
          this.frameWaiters.set(id, { seq, ctx, resolve, reject, abortListener });
        });
      }
      const rafGlobal = globalThis;
      if (typeof rafGlobal.requestAnimationFrame !== "function") {
        return Promise.reject(
          new Error(
            "waitFrame requires requestAnimationFrame (use DateTimeContext outside browsers)"
          )
        );
      }
      return new Promise((resolve, reject) => {
        const seq = this.allocSeq();
        const id = `frame:${seq}`;
        const abortListener = () => {
          this.frameWaiters.delete(id);
          this.stopRafIfIdle();
          ctx.abortController.signal.removeEventListener("abort", abortListener);
          reject(new Error("aborted"));
        };
        ctx.abortController.signal.addEventListener("abort", abortListener);
        this.frameWaiters.set(id, { seq, ctx, resolve, reject, abortListener });
        this.ensureRafLoop();
      });
    }
    /* ------------------------------- offline driving ------------------------------- */
    /** Offline: advance "now" and process all due waits (time + beat). */
    async advanceTo(t) {
      if (this.mode !== "offline") throw new Error("advanceTo() is offline-only");
      const target = Math.max(0, t);
      const MAX_TIMESLICES = 2e5;
      let processed = 0;
      while (true) {
        const next = this.peekNextEventTime();
        if (next == null || next > target) break;
        this.offlineNow = next;
        this.processOneTimeslice(next);
        processed++;
        if (processed > MAX_TIMESLICES) {
          throw new Error(
            `advanceTo(${target}) exceeded MAX_TIMESLICES. Possible infinite scheduling at/before target.`
          );
        }
        await this.yieldToMacrotask();
      }
      this.offlineNow = target;
      await this.yieldToMacrotask();
    }
    /** Offline: resolve all waitFrame() calls once per frame tick at the current offline time. */
    async resolveFrameTick() {
      if (this.mode !== "offline") {
        throw new Error("resolveFrameTick() is offline-only");
      }
      const t = this.offlineNow;
      this.resolveAllFrameWaitersAt(t);
      await this.yieldToMacrotask();
      await this.advanceTo(this.offlineNow);
    }
    /* ------------------------------- internal scheduling ------------------------------- */
    requestPumpOrWake() {
      if (this.mode === "offline") return;
      const next = this.peekNextEventTime();
      if (next == null) {
        this.clearTimeoutWake();
        return;
      }
      const now = this.now();
      if (next <= now) {
        this.queuePump();
      } else {
        this.scheduleNext();
      }
    }
    queuePump() {
      if (this.mode === "offline") return;
      if (this.pumpQueued) return;
      this.pumpQueued = true;
      queueMicrotask(() => {
        this.pumpQueued = false;
        this.pumpDue();
      });
    }
    pumpDue() {
      if (this.mode === "offline") return;
      const now = this.now();
      const next = this.peekNextEventTime();
      if (next == null) {
        this.clearTimeoutWake();
        return;
      }
      if (next > now) {
        this.scheduleNext();
        return;
      }
      this.processOneTimeslice(next);
      const stillDue = () => {
        const n = this.peekNextEventTime();
        return n != null && n <= this.now();
      };
      if (stillDue()) {
        this.queuePumpMacrotask();
      } else {
        this.scheduleNext();
      }
    }
    queuePumpMacrotask() {
      if (this.mode === "offline") return;
      if (this.pumpMacroQueued) return;
      this.pumpMacroQueued = true;
      this.scheduleMacrotask(() => {
        this.pumpMacroQueued = false;
        this.pumpDue();
      });
    }
    scheduleNext() {
      if (this.mode === "offline") return;
      const next = this.peekNextEventTime();
      if (next == null) {
        this.clearTimeoutWake();
        return;
      }
      const now = this.now();
      const dtLogical = next - now;
      if (dtLogical <= 0) {
        this.queuePump();
        return;
      }
      const dtWallMs = Math.max(0, dtLogical / this.rate * 1e3);
      this.clearTimeoutWake();
      this.timeoutId = this.setTimeoutFn(() => {
        this.timeoutId = null;
        this.pumpDue();
      }, dtWallMs);
    }
    clearTimeoutWake() {
      if (this.timeoutId != null) {
        this.clearTimeoutFn(this.timeoutId);
        this.timeoutId = null;
      }
    }
    peekNextEventTime() {
      const timeHead = this.timePQ.peek();
      const beatHead = this.tempoHeadPQ.peek();
      const t1 = timeHead?.deadline ?? Infinity;
      const t2 = beatHead?.deadline ?? Infinity;
      const next = Math.min(t1, t2);
      return Number.isFinite(next) ? next : null;
    }
    refreshTempoHead(tempoId) {
      const pq = this.beatPQs.get(tempoId);
      const head = pq?.peek();
      const tempoHeadId = `tempohead:${tempoId}`;
      if (!head) {
        this.tempoHeadPQ.remove(tempoHeadId);
        this.deleteBeatQueueIfEmpty(tempoId);
        return;
      }
      const meta = head.metadata;
      const t = meta.tempo.timeAtBeats(meta.targetBeat);
      if (!Number.isFinite(t)) return;
      if (!this.tempoHeadPQ.adjustDeadline(tempoHeadId, t)) {
        this.tempoHeadPQ.add(tempoHeadId, t, { tempoId });
      }
    }
    /** Call after tempo changes to retime beat waits efficiently. */
    onTempoChanged(tempo) {
      this.refreshTempoHead(tempo.id);
      this.requestPumpOrWake();
    }
    processOneTimeslice(tSlice) {
      const sliceTime = tSlice;
      if (sliceTime === this.lastProcessedTime) {
        this.zeroAdvanceSliceCount += 1;
        if (this.zeroAdvanceSliceCount > MAX_ZERO_ADVANCE_SLICES) {
          this.zeroAdvanceGuardTripped = true;
        }
      } else {
        this.zeroAdvanceSliceCount = 0;
        this.zeroAdvanceGuardTripped = false;
      }
      this.lastProcessedTime = sliceTime;
      const timeHead = this.timePQ.peek();
      const beatHead = this.tempoHeadPQ.peek();
      const tTime = timeHead?.deadline ?? Infinity;
      const tBeat = beatHead?.deadline ?? Infinity;
      if (tTime <= tBeat) {
        this.processTimeWaitersAt(tTime);
      } else {
        this.processBeatWaitersForTempoHead();
      }
    }
    processTimeWaitersAt(t) {
      const batch = [];
      while (true) {
        const head = this.timePQ.peek();
        if (!head || head.deadline !== t) break;
        const item = this.timePQ.pop();
        batch.push(item.metadata);
      }
      batch.sort((a, b) => a.seq - b.seq);
      for (const w of batch) {
        const ctx = w.ctx;
        ctx.abortController.signal.removeEventListener("abort", w.abortListener);
        if (ctx.isCanceled) {
          w.reject(new Error("aborted"));
          continue;
        }
        if (this.zeroAdvanceGuardTripped) {
          w.reject(zeroAdvanceStallError(t));
          continue;
        }
        ctx.time = Math.max(ctx.time, w.targetTime);
        ctx.rootContext.mostRecentDescendentTime = Math.max(
          ctx.rootContext.mostRecentDescendentTime,
          ctx.time
        );
        w.resolve();
      }
    }
    processBeatWaitersForTempoHead() {
      const head = this.tempoHeadPQ.peek();
      if (!head) return;
      const tempoId = head.metadata.tempoId;
      const beatPQ = this.beatPQs.get(tempoId);
      const beatHead = beatPQ?.peek();
      if (!beatHead) {
        this.tempoHeadPQ.pop();
        return;
      }
      const meta0 = beatHead.metadata;
      const dueTime = meta0.tempo.timeAtBeats(meta0.targetBeat);
      if (!Number.isFinite(dueTime)) {
        beatPQ?.pop();
        this.refreshTempoHead(tempoId);
        return;
      }
      const targetBeat = meta0.targetBeat;
      const batch = [];
      while (true) {
        const h = beatPQ.peek();
        if (!h || h.deadline !== targetBeat) break;
        batch.push(beatPQ.pop().metadata);
      }
      batch.sort((a, b) => a.seq - b.seq);
      this.tempoHeadPQ.pop();
      for (const w of batch) {
        const ctx = w.ctx;
        ctx.abortController.signal.removeEventListener("abort", w.abortListener);
        if (ctx.isCanceled) {
          w.reject(new Error("aborted"));
          continue;
        }
        if (this.zeroAdvanceGuardTripped) {
          w.reject(zeroAdvanceStallError(dueTime));
          continue;
        }
        ctx.time = Math.max(ctx.time, dueTime);
        ctx.rootContext.mostRecentDescendentTime = Math.max(
          ctx.rootContext.mostRecentDescendentTime,
          ctx.time
        );
        w.resolve();
      }
      this.refreshTempoHead(tempoId);
      this.deleteBeatQueueIfEmpty(tempoId);
    }
    deleteBeatQueueIfEmpty(tempoId) {
      const pq = this.beatPQs.get(tempoId);
      if (pq?.isEmpty()) {
        this.beatPQs.delete(tempoId);
        this.tempoHeadPQ.remove(`tempohead:${tempoId}`);
      }
    }
    /* ------------------------------- frames ------------------------------- */
    stopRafIfIdle() {
      if (this.frameWaiters.size || !this.rafRunning) return;
      this.rafRunning = false;
      if (this.rafHandle !== null) {
        globalThis.cancelAnimationFrame?.(this.rafHandle);
      }
      this.rafHandle = null;
    }
    ensureRafLoop() {
      if (this.rafRunning) return;
      this.rafRunning = true;
      const rafGlobal = globalThis;
      const raf = rafGlobal.requestAnimationFrame;
      if (!raf) {
        throw new Error("requestAnimationFrame is required for waitFrame()");
      }
      const rafFn = raf.bind(globalThis);
      const tick = () => {
        if (!this.rafRunning) return;
        this.rafRunning = false;
        this.rafHandle = null;
        const t = this.now();
        this.resolveAllFrameWaitersAt(t);
        this.queuePump();
      };
      this.rafHandle = rafFn(() => tick());
    }
    resolveAllFrameWaitersAt(t) {
      if (this.frameWaiters.size === 0) return;
      const entries = Array.from(this.frameWaiters.entries());
      this.frameWaiters.clear();
      entries.sort((a, b) => a[1].seq - b[1].seq);
      for (const [id, w] of entries) {
        const ctx = w.ctx;
        ctx.abortController.signal.removeEventListener("abort", w.abortListener);
        if (ctx.isCanceled) {
          w.reject(new Error("aborted"));
          continue;
        }
        ctx.time = Math.max(
          ctx.time,
          t,
          ctx.rootContext.mostRecentDescendentTime
        );
        ctx.rootContext.mostRecentDescendentTime = Math.max(
          ctx.rootContext.mostRecentDescendentTime,
          ctx.time
        );
        w.resolve();
      }
    }
  };
  var barrierMap = /* @__PURE__ */ new Map();
  function barrierStoreKey(rootId, key) {
    return `${rootId}\0${key}`;
  }
  function purgeBarriersForRoot(rootId) {
    const prefix = `${rootId}\0`;
    for (const storeKey of barrierMap.keys()) {
      if (storeKey.startsWith(prefix)) barrierMap.delete(storeKey);
    }
  }
  function getBarrier(key, rootId) {
    const storeKey = barrierStoreKey(rootId, key);
    const existing = barrierMap.get(storeKey);
    if (existing) return existing;
    const b = {
      key,
      rootId,
      lastResolvedTime: -Infinity,
      inProgress: false,
      startTime: -Infinity,
      waiters: /* @__PURE__ */ new Set()
    };
    barrierMap.set(storeKey, b);
    return b;
  }
  function startBarrier(key, ctx) {
    const rootId = ctx.rootContext.id;
    const b = getBarrier(key, rootId);
    if (!b.inProgress) {
      b.inProgress = true;
      b.startTime = ctx.time;
    }
  }
  function resolveBarrier(key, ctx) {
    const rootId = ctx.rootContext.id;
    const storeKey = barrierStoreKey(rootId, key);
    const b = barrierMap.get(storeKey);
    if (!b) {
      console.warn(`No barrier found for key: ${key}`);
      return;
    }
    b.inProgress = false;
    b.lastResolvedTime = ctx.time;
    const t = b.lastResolvedTime;
    for (const w of b.waiters) {
      w.ctx.abortController.signal.removeEventListener("abort", w.abortListener);
      if (w.ctx.isCanceled) {
        w.reject(new Error("aborted"));
        continue;
      }
      w.ctx.time = Math.max(w.ctx.time, t);
      w.ctx.rootContext.mostRecentDescendentTime = Math.max(
        w.ctx.rootContext.mostRecentDescendentTime,
        w.ctx.time
      );
      w.resolve();
    }
    b.waiters.clear();
  }
  function awaitBarrier(key, ctx) {
    const rootId = ctx.rootContext.id;
    const storeKey = barrierStoreKey(rootId, key);
    const b = barrierMap.get(storeKey);
    if (!b) {
      console.warn(`No barrier found for key: ${key}`);
      return Promise.resolve();
    }
    if (b.lastResolvedTime >= ctx.time) {
      ctx.time = Math.max(ctx.time, b.lastResolvedTime);
      ctx.rootContext.mostRecentDescendentTime = Math.max(
        ctx.rootContext.mostRecentDescendentTime,
        ctx.time
      );
      return Promise.resolve();
    }
    return new Promise((resolve, reject) => {
      const w = {
        ctx,
        resolve,
        reject,
        abortListener: () => {
          b.waiters.delete(w);
          reject(new Error("aborted"));
        }
      };
      ctx.abortController.signal.addEventListener("abort", w.abortListener);
      b.waiters.add(w);
    });
  }
  var contextId = 0;
  var rootContexts = /* @__PURE__ */ new Set();
  function cancelAllContexts() {
    const roots = Array.from(rootContexts);
    for (const ctx of roots) {
      try {
        ctx.cancel();
      } catch {
      }
    }
    rootContexts.clear();
  }
  var TimeContext = class {
    rootContext;
    mostRecentDescendentTime = 0;
    debugName = "";
    abortController;
    time;
    startTime;
    // Beat position captured at context creation (after tempo is wired). Cached here
    // instead of recomputed via tempo.beatsAtTime(startTime) so that history compaction
    // (which merges old segments into a single averaged segment) cannot retroactively
    // shift a long-lived context's beat origin. See compactHistoryBefore.
    startBeats = 0;
    isCanceled = false;
    id;
    cancelPromise;
    childContexts = /* @__PURE__ */ new Set();
    // Scheduler + tempo are wired during launch/branch creation
    scheduler;
    tempo;
    rng;
    rngSeed;
    rngForkCounter = 0;
    constructor(time, ab, id, cancelPromise) {
      this.time = time;
      this.startTime = time;
      this.abortController = ab;
      this.id = id;
      this.cancelPromise = cancelPromise;
      this.abortController.signal.addEventListener("abort", () => {
        this.isCanceled = true;
      });
    }
    get progTime() {
      return this.time - this.startTime;
    }
    /** Beat position under variable tempo. */
    get beats() {
      return this.tempo.beatsAtTime(this.time);
    }
    get progBeats() {
      return this.tempo.beatsAtTime(this.time) - this.startBeats;
    }
    /** Deterministic random in [0,1). Use this instead of Math.random(). */
    random() {
      return this.rng();
    }
    /** Read-only BPM at the context's current logical time. */
    get bpm() {
      return this.tempo.bpmAtTime(this.time);
    }
    /** Tempo write: always stamped at the latest processed logical time of this root tree. */
    setBpm(bpm) {
      const t = this.rootContext.mostRecentDescendentTime;
      this.tempo._setBpmAtTime(bpm, t);
      this.rootContext.scheduler.onTempoChanged(this.tempo);
    }
    /** Optional: small ramp helper (also stamped at latest processed logical time). */
    rampBpmTo(bpm, durSec) {
      const t = this.rootContext.mostRecentDescendentTime;
      this.tempo._rampToBpmAtTime(bpm, durSec, t);
      this.rootContext.scheduler.onTempoChanged(this.tempo);
    }
    connectChildContext(childContext, opts) {
      childContext.rootContext = this.rootContext;
      childContext.scheduler = this.rootContext.scheduler;
      const tempoMode = opts?.tempo ?? "shared";
      childContext.tempo = tempoMode === "shared" ? this.tempo : this.tempo.clone();
      const rngMode = opts?.rng ?? "forked";
      if (rngMode === "shared") {
        childContext.rngSeed = this.rngSeed;
        childContext.rng = this.rng;
      } else {
        const childSeed = deriveSeed(this.rngSeed, this.rngForkCounter++);
        childContext.rngSeed = childSeed;
        childContext.rng = seedrandom_shim_default(childSeed);
        childContext.rngForkCounter = 0;
      }
      this.childContexts.add(childContext);
    }
    cancel() {
      this.abortController.abort();
      this.childContexts.forEach((ctx) => ctx.cancel());
    }
    branch(block, debugName = "", opts) {
      const promise = createAndLaunchContext(
        block,
        this.rootContext.mostRecentDescendentTime,
        Object.getPrototypeOf(this).constructor,
        false,
        this,
        debugName,
        opts
      );
      return {
        finally: (finalFunc) => {
          const chained = promise.finally(finalFunc);
          chained.catch(() => {
          });
          return chained;
        },
        cancel: () => promise.cancel(),
        handleCancel: (cancelFunc) => promise.handleCancel(cancelFunc)
      };
    }
    branchWait(block, debugName = "", opts) {
      return createAndLaunchContext(
        block,
        this.time,
        Object.getPrototypeOf(this).constructor,
        true,
        this,
        debugName,
        opts
      );
    }
    wait(beats) {
      if (this.isCanceled) return Promise.reject(new Error("context canceled"));
      const delta = Number.isFinite(beats) ? beats : 0;
      if (delta <= 0) {
        const baseTime2 = Math.max(
          this.rootContext.mostRecentDescendentTime,
          this.time
        );
        return this.rootContext.scheduler.sleepUntilTime(this, baseTime2);
      }
      const baseTime = Math.max(
        this.rootContext.mostRecentDescendentTime,
        this.time
      );
      const baseBeats = this.tempo.beatsAtTime(baseTime);
      const targetBeat = baseBeats + delta;
      return this.rootContext.scheduler.sleepUntilBeats(
        this,
        this.tempo,
        targetBeat
      );
    }
  };
  var DateTimeContext = class extends TimeContext {
    waitSec(sec) {
      if (this.isCanceled) return Promise.reject(new Error("context canceled"));
      let s = Number.isFinite(sec) ? sec : 0;
      if (s < 0) s = 0;
      const baseTime = Math.max(
        this.rootContext.mostRecentDescendentTime,
        this.time
      );
      const targetTime = baseTime + s;
      return this.rootContext.scheduler.sleepUntilTime(this, targetTime);
    }
  };
  var BrowserTimeContext = class extends DateTimeContext {
    waitFrame() {
      return this.rootContext.scheduler.awaitNextFrame(this);
    }
  };
  var OfflineTimeContext = class extends DateTimeContext {
    waitFrame() {
      return this.rootContext.scheduler.awaitNextFrame(this);
    }
  };
  function createAndLaunchContext(block, rootTime, ctor, updateParent, parentContext, debugName = "", opts, rootScheduler, rootTempo, rootSeed) {
    const abortController = new AbortController();
    const promiseProxy = new CancelablePromiseProxy(abortController);
    const newContext = new ctor(
      rootTime,
      abortController,
      contextId++,
      promiseProxy
    );
    newContext.debugName = debugName;
    promiseProxy.timeContext = newContext;
    if (parentContext) {
      parentContext.connectChildContext(newContext, opts);
    } else {
      newContext.rootContext = newContext;
      newContext.mostRecentDescendentTime = rootTime;
      if (!rootScheduler) throw new Error("Root context requires a scheduler");
      if (!rootTempo) throw new Error("Root context requires a tempo map");
      newContext.scheduler = rootScheduler;
      newContext.tempo = rootTempo;
      const seedStr = normalizeSeed(rootSeed);
      newContext.rngSeed = seedStr;
      newContext.rng = seedrandom_shim_default(seedStr);
    }
    newContext.startBeats = newContext.tempo.beatsAtTime(newContext.time);
    const blockPromise = block(newContext);
    promiseProxy.promise = blockPromise;
    const bp = blockPromise.catch((e) => {
      const err = e;
      console.log("promise catch error", err, err?.message, err?.stack);
    });
    if (!parentContext) {
      rootContexts.add(newContext);
      const cleanupRoot = () => {
        rootContexts.delete(newContext);
        purgeBarriersForRoot(newContext.id);
      };
      promiseProxy.handleCancel(cleanupRoot);
      bp.finally(cleanupRoot);
    }
    if (parentContext) {
      bp.finally(() => {
        if (updateParent) {
          parentContext.time = Math.max(newContext.time, parentContext.time);
        }
        parentContext.childContexts.delete(newContext);
      });
    }
    return promiseProxy;
  }
  function launch(block, opts) {
    const scheduler = new TimeScheduler("realtime", {
      rate: opts?.rate ?? 1,
      setTimeout: opts?.setTimeout,
      clearTimeout: opts?.clearTimeout
    });
    const tempo = new TempoMap(opts?.bpm ?? 60);
    const t0 = 0;
    return createAndLaunchContext(
      block,
      t0,
      DateTimeContext,
      false,
      void 0,
      opts?.debugName ?? "",
      void 0,
      scheduler,
      tempo,
      opts?.seed
    );
  }
  function launchBrowser(block, opts) {
    const scheduler = new TimeScheduler("realtime", {
      rate: opts?.rate ?? 1,
      setTimeout: opts?.setTimeout,
      clearTimeout: opts?.clearTimeout
    });
    const tempo = new TempoMap(opts?.bpm ?? 60);
    const t0 = 0;
    return createAndLaunchContext(
      block,
      t0,
      BrowserTimeContext,
      false,
      void 0,
      opts?.debugName ?? "",
      void 0,
      scheduler,
      tempo,
      opts?.seed
    );
  }
  var OfflineRunner = class {
    scheduler;
    ctx;
    promise;
    fps;
    constructor(block, opts) {
      this.scheduler = new TimeScheduler("offline", {
        setTimeout: opts?.setTimeout,
        clearTimeout: opts?.clearTimeout
      });
      const tempo = new TempoMap(opts?.bpm ?? 60);
      this.fps = opts?.fps ?? 60;
      const t0 = 0;
      this.promise = createAndLaunchContext(
        block,
        t0,
        OfflineTimeContext,
        false,
        void 0,
        opts?.debugName ?? "",
        void 0,
        this.scheduler,
        tempo,
        opts?.seed
      );
      this.ctx = this.promise.timeContext;
    }
    /** Advance simulation by dt seconds (processes all time+beat waits due). */
    async stepSec(dt) {
      const s = Math.max(0, Number.isFinite(dt) ? dt : 0);
      await this.scheduler.advanceTo(this.scheduler.now() + s);
    }
    /** Advance simulation by 1 frame (default 60fps): pumps due waits, resolves waitFrame(), pumps again. */
    async stepFrame() {
      const dt = 1 / this.fps;
      await this.stepSec(dt);
      await this.scheduler.resolveFrameTick();
    }
    /** Convenience: render N frames. */
    async stepFrames(n) {
      const N = Math.max(0, Math.floor(n));
      for (let i = 0; i < N; i++) {
        await this.stepFrame();
      }
    }
  };

  // src/td-timing.ts
  var g4 = globalThis;
  var guardGPU = g4.__avGuardGPU;
  delete g4.__avGuardGPU;
  var mutatesArray = /* @__PURE__ */ new Set(["append", "reverse", "shorten", "splice", "arrayCopy", "shuffle"]);
  var destroyResource = (object) => object.destroy();
  var scopes = /* @__PURE__ */ new Map();
  var SketchLifetime = class {
    id = g4.__hostRegister();
    active = true;
    error = "";
    roots = /* @__PURE__ */ new Set();
    cleanups = [];
    // Keep user callbacks strong, but never make the lifetime registry the
    // owner of a GPU object. Dawn releases unreachable JS wrappers itself.
    owners = /* @__PURE__ */ new Map();
    finalizers = new FinalizationRegistry((ref) => this.owners.delete(ref));
    releases = /* @__PURE__ */ new WeakMap();
    trackResource(owner, release) {
      const ref = new WeakRef(owner);
      this.owners.set(ref, release);
      this.releases.set(owner, ref);
      this.finalizers.register(owner, ref, ref);
    }
    forget(owner) {
      const ref = this.releases.get(owner);
      if (ref) {
        this.finalizers.unregister(ref);
        this.owners.delete(ref);
        this.releases.delete(owner);
      }
    }
    alias(proxy, target) {
      this.raw.set(proxy, target);
    }
    shared;
    copyExternal;
    shareDevice(device2, copy) {
      this.shared = device2;
      this.copyExternal = copy;
      this.guard(device2, "webgpu");
      this.guard(device2.queue, "webgpu");
    }
    async borrowDevice(descriptor = {}) {
      const device2 = this.shared;
      for (const feature of descriptor.requiredFeatures ?? []) {
        if (!device2.features.has(feature)) throw new TypeError("Unavailable shared device feature: " + feature);
      }
      for (const [key, value] of Object.entries(descriptor.requiredLimits ?? {})) {
        if (value === void 0) continue;
        const limit2 = device2.limits[key];
        if (typeof limit2 !== "number" || (key.startsWith("min") ? value < limit2 : value > limit2))
          throw new RangeError("Unavailable shared device limit: " + key);
      }
      return this.guard(device2, "webgpu");
    }
    disposing = false;
    /** Synchronous, reverse registration order; called before GPU resources expire. */
    onDispose(callback) {
      this.run(() => {
        if (this.disposing) throw new Error("Sketch cleanup has already started");
        if (typeof callback !== "function") throw new TypeError("onDispose requires a function");
        this.cleanups.push(callback);
      });
    }
    constructor() {
      scopes.set(this.id, this);
    }
    run(fn) {
      if (!this.active) throw new Error("Sketch generation has been disposed");
      const previous = g4.__hostGeneration(this.id);
      try {
        return fn();
      } finally {
        g4.__hostGeneration(previous);
      }
    }
    track(fn) {
      return this.run(() => {
        const handle = fn();
        this.roots.add(handle);
        handle.then(() => this.roots.delete(handle), (error) => {
          this.roots.delete(handle);
          if (!handle.abortController.signal.aborted) this.fail(error);
        });
        return handle;
      });
    }
    timing = Object.freeze({
      ...mod_exports,
      launch: ((...args) => this.track(() => launch(...args))),
      launchBrowser: ((...args) => this.track(() => launchBrowser(...args))),
      createAndLaunchContext: ((...args) => this.track(() => createAndLaunchContext(...args))),
      cancelAllContexts: () => this.cancelRoots()
    });
    cancelRoots() {
      for (const root of [...this.roots]) root.cancel();
      this.roots.clear();
    }
    fail(error) {
      if (!this.active || this.error) return;
      this.error = String(error?.stack ?? error);
      this.run(() => this.cancelRoots());
      g4.__hostInvalidate(this.id);
      g4.__hostCancelFrames(this.id);
    }
    dispose() {
      if (!this.active) return;
      this.disposing = true;
      this.run(() => this.cancelRoots());
      for (const cleanup of this.cleanups.splice(0).reverse()) {
        try {
          const result = this.run(cleanup);
          if (result && typeof result.then === "function") {
            result.catch(() => {
            });
            throw new Error("onDispose callbacks must be synchronous");
          }
        } catch (error) {
          console.error("Sketch cleanup failed:", String(error));
        }
      }
      for (const [ref, release] of Array.from(this.owners).reverse()) {
        this.finalizers.unregister(ref);
        const owner = ref.deref();
        if (owner) try {
          release(owner);
        } catch (error) {
          console.error("GPU cleanup failed:", String(error));
        }
      }
      this.owners.clear();
      g4.__hostInvalidate(this.id);
      g4.__hostCancelFrames(this.id);
      this.active = false;
      scopes.delete(this.id);
    }
    wrapped = /* @__PURE__ */ new WeakMap();
    raw = /* @__PURE__ */ new WeakMap();
    unwrap(value) {
      return this.raw.get(value) ?? value;
    }
    /** Retained renderer/host functions fail before entering disposed native resources. */
    guard(value, api = "default") {
      const { wrapped, raw } = this;
      const unwrap = (value2) => {
        if (!value2 || typeof value2 !== "object") return value2;
        if (raw.has(value2)) return raw.get(value2);
        if (api === "webgpu") return value2;
        if (Array.isArray(value2)) return value2.map(unwrap);
        if (Object.getPrototypeOf(value2) === Object.prototype) return Object.fromEntries(Object.entries(value2).map(([key, v]) => [key, unwrap(v)]));
        return value2;
      };
      const wrap = (target) => {
        if (!target || typeof target !== "object" || ArrayBuffer.isView(target) || target instanceof ArrayBuffer) return target;
        if (target instanceof Promise) return target.then(wrap);
        if (raw.has(target)) return target;
        if (wrapped.has(target)) return wrapped.get(target);
        if (api !== "webgpu" && this.shared && target instanceof GPUTexture) return this.guard(target, "webgpu");
        const methods = /* @__PURE__ */ new Map();
        const handler = { get: (object, key) => {
          if (methods.has(key)) return methods.get(key);
          if (this.shared && api === "webgpu") {
            if (key === "requestDevice") return (desc) => this.run(() => this.borrowDevice(desc));
            if (object === this.shared && key === "destroy") return () => this.run(() => {
            });
            if (key === "copyExternalImageToTexture" && object === this.shared.queue)
              return (...args) => this.run(() => this.copyExternal(...args));
          }
          const result = this.run(() => Reflect.get(object, key, object));
          if (typeof result !== "function") return wrap(result);
          if (!methods.has(key)) methods.set(key, (...args) => this.run(() => {
            if (api === "default" && mutatesArray.has(key) && !Array.isArray(object)) return Reflect.apply(result, object, args);
            const value2 = Reflect.apply(result, object, args.length && args.every((v) => typeof v !== "object") ? args : args.map(unwrap));
            if ((key === "createBuffer" || key === "createTexture") && value2 && typeof value2.destroy === "function") this.trackResource(value2, destroyResource);
            if (key === "destroy") {
              this.forget(object);
            }
            return wrap(value2);
          }));
          return methods.get(key);
        }, set: (object, key, value2) => this.run(() => Reflect.set(object, key, unwrap(value2), object)) };
        const proxy = api === "webgpu" ? guardGPU(target, handler) : new Proxy(target, handler);
        wrapped.set(target, proxy);
        raw.set(proxy, target);
        return proxy;
      };
      return wrap(value);
    }
  };
  g4.__hostError = (error, generation) => {
    const scope = scopes.get(generation);
    if (scope) scope.fail(error);
    else if (generation === 0) {
      g4.__avError = String(error?.stack ?? error);
      g4.__avBackgroundError = g4.__avError;
    }
  };

  // src/td-webgpu-canvas.ts
  var blitShader = `
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var bilinear: sampler;

struct Vertex {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex fn vertex(@builtin(vertex_index) index: u32) -> Vertex {
  let uv = array(vec2f(0, 0), vec2f(2, 0), vec2f(0, 2))[index];
  return Vertex(vec4f(uv * vec2f(2, -2) + vec2f(-1, 1), 0, 1), uv);
}

@fragment fn rgba(input: Vertex) -> @location(0) vec4f {
  return textureSample(source, bilinear, input.uv);
}

@fragment fn opaque(input: Vertex) -> @location(0) vec4f {
  return vec4f(textureSample(source, bilinear, input.uv).rgb, 1);
}
`;
  function installWebGPUCanvas(gpu, life, width2, height2) {
    const guardedGPU = life.guard(gpu, "webgpu");
    const navigator = Object.freeze({
      gpu: new Proxy(guardedGPU, {
        get(target, key) {
          if (key === "getPreferredCanvasFormat") return () => "rgba8unorm";
          return Reflect.get(target, key);
        }
      })
    });
    const contexts = /* @__PURE__ */ new WeakMap();
    let firstUsed;
    let attached;
    class CanvasContext {
      #configuration;
      #texture;
      canvas;
      constructor(canvas) {
        this.canvas = canvas;
      }
      configure(configuration) {
        const {
          device: device2,
          format,
          usage = GPUTextureUsage.RENDER_ATTACHMENT,
          alphaMode = "opaque",
          colorSpace = "srgb",
          viewFormats = [],
          toneMapping
        } = configuration;
        if (format !== "rgba8unorm" && format !== "bgra8unorm" && format !== "rgba16float") {
          throw new TypeError(`Unsupported WebGPU canvas format: ${format}`);
        }
        if (colorSpace !== "srgb" || toneMapping?.mode === "extended") {
          throw new TypeError("The TOP WebGPU canvas supports standard sRGB output");
        }
        const views = Array.from(viewFormats);
        this.unconfigure();
        this.#configuration = { device: device2, format, usage, alphaMode, colorSpace, viewFormats: views };
        contexts.set(this.canvas, this);
      }
      unconfigure() {
        this.#texture?.destroy();
        this.#texture = void 0;
        this.#configuration = void 0;
        contexts.delete(this.canvas);
        if (firstUsed === this.canvas) firstUsed = void 0;
      }
      getConfiguration() {
        const config = this.#configuration;
        return config ? { ...config, viewFormats: [...config.viewFormats] } : null;
      }
      getCurrentTexture() {
        const config = this.#configuration;
        if (!config) throw new DOMException("Configure the WebGPU canvas before requesting a texture", "InvalidStateError");
        const { width: width3, height: height3 } = this.canvas;
        if (this.#texture?.width !== width3 || this.#texture?.height !== height3) {
          const texture = config.device.createTexture({
            label: "TOP WebGPU canvas",
            size: [width3, height3],
            format: config.format,
            viewFormats: config.viewFormats,
            usage: config.usage | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING
          });
          this.#texture?.destroy();
          this.#texture = texture;
        }
        firstUsed ??= this.canvas;
        return this.#texture;
      }
      output() {
        const config = this.#configuration;
        if (!config || !this.#texture || this.#texture.width !== this.canvas.width || this.#texture.height !== this.canvas.height) return;
        return {
          device: life.unwrap(config.device),
          texture: life.unwrap(this.#texture),
          opaque: config.alphaMode === "opaque"
        };
      }
    }
    class Canvas extends EventTarget {
      width = width2;
      height = height2;
      style = {};
      #context = new CanvasContext(this);
      #attributes = /* @__PURE__ */ new Map();
      get clientWidth() {
        return this.width;
      }
      get clientHeight() {
        return this.height;
      }
      getContext(type) {
        return type === "webgpu" ? this.#context : null;
      }
      getAttribute(name) {
        return this.#attributes.get(name) ?? null;
      }
      setAttribute(name, value) {
        this.#attributes.set(name, String(value));
      }
    }
    const createElement = (tag) => {
      if (tag.toLowerCase() === "canvas") return new Canvas();
      throw new TypeError(`The TOP document can create canvas elements, received "${tag}"`);
    };
    const document = Object.freeze({
      createElement,
      createElementNS: (_namespace, tag) => createElement(tag),
      body: Object.freeze({
        appendChild(canvas) {
          if (!(canvas instanceof Canvas)) throw new TypeError("The TOP document body accepts canvas elements");
          attached = canvas;
          return canvas;
        },
        removeChild(canvas) {
          if (attached !== canvas) throw new DOMException("Canvas is not attached to the TOP document body", "NotFoundError");
          attached = void 0;
          if (firstUsed === canvas) firstUsed = void 0;
          return canvas;
        }
      })
    });
    Object.assign(globalThis, {
      document,
      navigator,
      self: globalThis,
      window: globalThis,
      innerWidth: width2,
      innerHeight: height2,
      devicePixelRatio: 1,
      HTMLCanvasElement: Canvas,
      GPUCanvasContext: CanvasContext
    });
    let blit;
    life.onDispose(() => {
      attached = firstUsed = void 0;
      blit?.texture.destroy();
    });
    return () => {
      const canvas = attached ?? firstUsed;
      const output = canvas && contexts.get(canvas)?.output();
      if (!output) return;
      const { device: device2, texture, opaque } = output;
      if (!opaque && texture.format === "rgba8unorm" && texture.width === width2 && texture.height === height2) return output;
      if (blit?.device !== device2 || blit.opaque !== opaque) {
        const shader = device2.createShaderModule({ code: blitShader });
        const pipeline = device2.createRenderPipeline({
          layout: "auto",
          vertex: { module: shader, entryPoint: "vertex" },
          fragment: { module: shader, entryPoint: opaque ? "opaque" : "rgba", targets: [{ format: "rgba8unorm" }] }
        });
        const sampler = device2.createSampler({ magFilter: "linear", minFilter: "linear" });
        blit?.texture.destroy();
        blit = {
          device: device2,
          opaque,
          sampler,
          pipeline,
          texture: device2.createTexture({
            label: "TOP canvas output",
            size: [width2, height2],
            format: "rgba8unorm",
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING
          })
        };
      }
      const bindGroup = device2.createBindGroup({
        layout: blit.pipeline.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: texture.createView() }, { binding: 1, resource: blit.sampler }]
      });
      const encoder = device2.createCommandEncoder();
      const pass = encoder.beginRenderPass({
        colorAttachments: [{ view: blit.texture.createView(), loadOp: "clear", storeOp: "store" }]
      });
      pass.setPipeline(blit.pipeline);
      pass.setBindGroup(0, bindGroup);
      pass.draw(3);
      pass.end();
      device2.queue.submit([encoder.finish()]);
      return { device: device2, texture: blit.texture };
    };
  }

  // src/td-runtime.ts
  var g5 = globalThis;
  Object.assign(g5, nativeGPU.globals);
  var graphiteCanvas = typeof g5.GraphiteCanvas === "function" ? g5.GraphiteCanvas : void 0;
  if (graphiteCanvas) {
    delete g5.GraphiteCanvas;
    Object.assign(g5, { Path2D: CanvasPath2D, ImageData: CanvasImageData });
  }
  var fonts = JSON.parse(__avFontsJSON);
  var device;
  var browserGPU;
  var p;
  var sketch;
  var staging;
  var canvasOutput;
  var stagingDevice;
  var width = 0;
  var height = 0;
  var stride = 0;
  var blocked = false;
  var images = [];
  var channels = [];
  var params = parameterSnapshot({});
  var controlsMeta = { sampleRate: 0, startIndex: 0 };
  var message = (error) => String(error?.stack ?? error);
  g5.__avDone = false;
  g5.__avError = "";
  g5.__avBytes = null;
  g5.__avPulseNames = "[]";
  g5.__avSyphonClients = 0;
  g5.__avSyphonPublished = 0;
  g5.__avSyphonDropped = 0;
  var syphon;
  var syphonName = "";
  var syphonDevice;
  var lifetime;
  var sketchP;
  var latestControls = () => Object.freeze({ ...controlsMeta, channels: Object.freeze(channels.map((c) => Object.freeze({ name: c.name, samples: c.samples.slice() }))) });
  var chop = (name, index = 0) => byName.get(name)?.[index] ?? 0;
  (async () => {
    const backends = (typeof g5.__avGPUBackend === "string" && g5.__avGPUBackend ? g5.__avGPUBackend : "metal").split(",").map((b) => b.trim()).filter(Boolean);
    let adapter = null;
    for (const backend of backends) {
      const gpu = nativeGPU.create([`backend=${backend}`, "avtools-event-driven=1"]);
      adapter = await gpu.requestAdapter({ powerPreference: "high-performance" });
      if (adapter) {
        browserGPU = gpu;
        g5.__avGPUBackendUsed = backend;
        break;
      }
    }
    if (!adapter) throw new Error(`No GPU adapter (tried ${backends.join(", ")})`);
    const requiredFeatures = Array.from(adapter.features);
    device = await adapter.requestDevice({ requiredFeatures });
    device.addEventListener("uncapturederror", (event) => {
      g5.__avError = event.error.message;
      blocked = true;
    });
    device.lost.then((info) => {
      blocked = true;
      g5.__avError = `Device lost: ${info.message}; reset the operator`;
    });
  })().catch((error) => {
    g5.__avError = message(error);
  }).finally(() => {
    g5.__avDone = true;
  });
  var accepted;
  var lastParameters = "";
  var pulses = [];
  var byName = /* @__PURE__ */ new Map();
  g5.__avAccept = () => {
    const f = g5.__avFrame;
    g5.__avFrame = null;
    g5.__avSubmitted = false;
    const { images: incoming, channels: controls, parameters, pulses: events3, ...frame } = f;
    accepted = frame;
    pulses = events3;
    channels = controls;
    byName.clear();
    for (const ch of channels) if (!byName.has(ch.name)) byName.set(ch.name, ch.samples);
    if (parameters !== lastParameters) {
      params = parameterSnapshot(JSON.parse(parameters));
      lastParameters = parameters;
    }
    controlsMeta = { sampleRate: f.sampleRate, startIndex: f.startIndex };
    for (let i = 0; i < incoming.length; i++) {
      if (incoming[i] === null) {
        if (!images[i]) throw Error("TOP input reuse requires a previous upload");
        continue;
      }
      const { width: w, height: h, pixels } = incoming[i];
      let image = images[i];
      if (!image || image.texture.width !== w || image.texture.height !== h) {
        image?.texture.destroy();
        image = { texture: device.createTexture({ size: [w, h], format: "rgba8unorm", usage: GPUTextureUsage.COPY_DST | GPUTextureUsage.TEXTURE_BINDING }) };
        images[i] = image;
      }
      device.queue.writeTexture({ texture: image.texture }, pixels, { bytesPerRow: w * 4 }, [w, h]);
    }
    while (images.length > incoming.length) images.pop().texture.destroy();
  };
  var frameCount = 0;
  var drawing = false;
  var renderer;
  g5.__avRender = async () => {
    g5.__avDone = false;
    g5.__avError = "";
    g5.__avHasFrame = false;
    g5.__avRendered = false;
    g5.__avDrawMs = 0;
    g5.__avReadbackMs = 0;
    const frame = accepted;
    frame.params = params;
    try {
      if (!device) throw new Error("GPU initialization failed");
      if (!lifetime) {
        lifetime = new SketchLifetime();
        lifetime.shareDevice(device, externalCopies(device, lifetime));
        canvasOutput = installWebGPUCanvas(browserGPU, lifetime, frame.width, frame.height);
        sketch = lifetime.run(() => new Function(`${__avSource}
;return {setup:typeof setup==='function'?setup:undefined,draw:typeof draw==='function'?draw:undefined,onPulse:typeof onPulse!=='undefined'?onPulse:undefined};`)());
        const io = createIO(lifetime);
        const life = lifetime;
        const w = frame.width, h = frame.height;
        renderer = () => {
          if (!p) {
            p = new TOPRenderer(device, w, h, { fonts, life, Surface: graphiteCanvas, read: io.files.readBytes }, true);
            life.alias(sketchP, p);
            if (drawing) p.beginFrame();
            p.targetRate = accepted.rate;
            p.frameCount = frameCount;
            p.deltaTime = accepted.deltaSeconds * 1e3;
          }
          return p;
        };
        const guarded = () => life.guard(renderer());
        sketchP = new Proxy(Object.create(TOPRenderer.prototype), {
          get: (_, key) => {
            if (key === "width") return w;
            if (key === "height") return h;
            if (key === "device") return life.guard(device, "webgpu");
            return Reflect.get(guarded(), key);
          },
          set: (_, key, value) => Reflect.set(guarded(), key, value),
          has: (_, key) => Reflect.has(guarded(), key)
        });
        const canvas2D = graphiteCanvas ? {
          createCanvas2D: canvas2DBinding(device, life, graphiteCanvas, frame.width, frame.height),
          decodeCanvasImage: canvasImageDecoder(device, life, graphiteCanvas)
        } : {};
        const host = Object.freeze({ ...io, ...canvas2D, midi: createMIDI(life), get params() {
          return params;
        }, device: life.guard(device, "webgpu"), readFile: (path) => life.run(() => g5.readFile(path)), timing: life.timing, onDispose: (callback) => life.onDispose(callback), chop, latestControls });
        await life.run(() => sketch.setup?.(sketchP, host));
        if (sketch.setup && sketch.draw) p?.flush();
        if (life.error) throw new Error(life.error);
        width = frame.width;
        height = frame.height;
        stride = Math.ceil(width * 4 / 256) * 256;
        g5.__avPulseNames = JSON.stringify(sketch.onPulse && typeof sketch.onPulse === "object" ? Object.keys(sketch.onPulse).filter((name) => typeof sketch.onPulse[name] === "function") : []);
      }
      if (!sketch) throw new Error("No valid sketch");
      if (lifetime?.error) throw new Error(lifetime.error);
      if (g5.__avBackgroundError) throw new Error(g5.__avBackgroundError);
      if (blocked) throw new Error("Draw stopped after an error; edit the source or reset");
      drawing = true;
      p?.beginFrame();
      await g5.__hostFrame();
      if (lifetime?.error) throw new Error(lifetime.error);
      frame.time = (frame.frame - 1) / frame.rate;
      frame.controls = Object.freeze({ sampleRate: frame.sampleRate, startIndex: frame.startIndex, channels });
      frame.chop = chop;
      frame.top = (index) => images[index];
      if (frame.syphonOnly && !__avSyphonName) throw new Error("Syphon-only output requires an enabled, named Syphon channel");
      const drawStart = g5.hostNow();
      frameCount++;
      if (p) {
        p.targetRate = frame.rate;
        p.frameCount = frameCount;
        p.deltaTime = frame.deltaSeconds * 1e3;
      }
      let result;
      try {
        for (const name of pulses) {
          const handler = typeof sketch.onPulse === "function" ? () => sketch.onPulse(name, sketchP, frame) : () => sketch.onPulse?.[name]?.(sketchP, frame);
          if (handler) await lifetime.run(handler);
        }
        result = await lifetime.run(() => sketch.draw?.(sketchP, frame));
        if (lifetime.error) throw new Error(lifetime.error);
      } catch (error) {
        blocked = true;
        throw error;
      }
      let texture;
      let outputDevice = device;
      if (result !== void 0) {
        if (!result || typeof result !== "object") throw new TypeError("draw() must return an RGBA8 GPUTexture or undefined");
        texture = lifetime.unwrap(result);
        if (typeof texture.createView !== "function" || texture.width !== width || texture.height !== height || texture.format !== "rgba8unorm" || texture.sampleCount !== 1 || texture.dimension !== "2d" || texture.depthOrArrayLayers !== 1 || !(texture.usage & GPUTextureUsage.COPY_SRC)) {
          throw new Error("Final texture must be a same-size, single-sample RGBA8 texture with COPY_SRC usage");
        }
      } else {
        const canvas = canvasOutput();
        if (canvas) {
          texture = canvas.texture;
          outputDevice = canvas.device;
        } else if (sketch.draw) texture = renderer().flush();
        else throw new Error("Sketch must draw to a WebGPU canvas or define draw(p, frame)");
      }
      if (syphonName !== __avSyphonName || syphonDevice !== outputDevice) {
        syphon?.dispose();
        syphon = void 0;
        syphonName = __avSyphonName;
        syphonDevice = outputDevice;
        if (syphonName) {
          const Syphon = nativeGPU.NativeSyphon;
          if (!Syphon) throw new Error("Syphon output is only available on macOS");
          syphon = new Syphon(outputDevice, syphonName, false);
        }
      }
      syphon?.publish(texture, true, { x: 0, y: 0, width, height });
      const syphonStats = syphon?.stats();
      g5.__avSyphonClients = Number(syphonStats?.hasClients ?? false);
      g5.__avSyphonPublished = syphonStats?.published ?? 0;
      g5.__avSyphonDropped = syphonStats?.dropped ?? 0;
      g5.__avRendered = true;
      if (frame.syphonOnly) {
        g5.__avDrawMs = g5.hostNow() - drawStart;
        g5.__avError = "";
        return;
      }
      if (stagingDevice !== outputDevice) {
        staging?.destroy();
        staging = outputDevice.createBuffer({ size: stride * height, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
        stagingDevice = outputDevice;
      }
      const encoder = outputDevice.createCommandEncoder();
      encoder.copyTextureToBuffer({ texture }, { buffer: staging, bytesPerRow: stride }, [width, height]);
      outputDevice.queue.submit([encoder.finish()]);
      g5.__avSubmitted = true;
      g5.__avDrawMs = g5.hostNow() - drawStart;
      const readbackStart = g5.hostNow();
      await staging.mapAsync(GPUMapMode.READ);
      g5.__avReadbackMs = g5.hostNow() - readbackStart;
      g5.__avBytes = new Uint8Array(staging.getMappedRange());
      g5.__avHasFrame = true;
      g5.__avError = "";
    } catch (error) {
      lifetime?.fail(error);
      g5.__avError = message(error);
    } finally {
      drawing = false;
      g5.__avDone = true;
    }
  };
  g5.__avUnmap = () => {
    g5.__avBytes = null;
    if (staging?.mapState === "mapped") staging.unmap();
  };
  g5.__avDispose = () => {
    g5.__avDone = false;
    g5.__avUnmap();
    syphon?.dispose();
    staging?.destroy();
    lifetime?.dispose();
    for (const image of images) image.texture.destroy();
    images = [];
    p?.dispose();
    device?.destroy();
    g5.__avDone = true;
  };
})();
