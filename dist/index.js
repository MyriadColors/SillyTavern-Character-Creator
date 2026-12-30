import { renderStoryString as ZS, persona_description_positions as Cy } from "../../../../power-user.js";
import { parseMesExamples as GS, baseChatReplace as VS, chat_metadata as _o, getMaxContextSize as YS, name1 as Zr, name2 as ba, this_chid as an, extension_prompt_types as Ja, depth_prompt_role_default as $S, depth_prompt_depth_default as XS } from "../../../../../script.js";
import { createWorldInfoEntry as QS, world_info_include_names as JS, wi_anchor_position as KS, world_names as Ay } from "../../../../world-info.js";
import "../../../../slash-commands.js";
import "../../../../personas.js";
import { formatInstructModeExamples as WS, formatInstructModeSystemPrompt as ex } from "../../../../instruct-mode.js";
import { appendFileContent as tx } from "../../../../chats.js";
import { setOpenAIMessages as nx, setOpenAIMessageExamples as rx, formatWorldInfo as ax, getPromptPosition as ix, getPromptRole as sx, prepareOpenAIMessages as ox } from "../../../../openai.js";
import { metadata_keys as bo } from "../../../../authors-note.js";
import { getGroupDepthPrompts as lx, selected_group as or } from "../../../../group-chats.js";
import { getRegexedString as ux, regex_placement as Ny } from "../../../regex/engine.js";
import { removeFromArray as Ty, runAfterAnimation as cx } from "../../../../utils.js";
import "../../../../slash-commands/SlashCommandCommonEnumsProvider.js";
import "../../../../slash-commands/SlashCommandEnumValue.js";
import { Popup as Wi, fixToastrForDialogs as Yd } from "../../../../popup.js";
import Oy from "../../../../../lib/dialog-polyfill.esm.js";
function q1(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var $d = { exports: {} }, So = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dy;
function fx() {
  if (Dy) return So;
  Dy = 1;
  var e = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
  function a(i, o, u) {
    var c = null;
    if (u !== void 0 && (c = "" + u), o.key !== void 0 && (c = "" + o.key), "key" in o) {
      u = {};
      for (var f in o)
        f !== "key" && (u[f] = o[f]);
    } else u = o;
    return o = u.ref, {
      $$typeof: e,
      type: i,
      key: c,
      ref: o !== void 0 ? o : null,
      props: u
    };
  }
  return So.Fragment = n, So.jsx = a, So.jsxs = a, So;
}
var ky;
function dx() {
  return ky || (ky = 1, $d.exports = fx()), $d.exports;
}
var x = dx(), Xd = { exports: {} }, Re = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var My;
function hx() {
  if (My) return Re;
  My = 1;
  var e = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), u = Symbol.for("react.consumer"), c = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), d = Symbol.for("react.suspense"), m = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), b = Symbol.iterator;
  function y(z) {
    return z === null || typeof z != "object" ? null : (z = b && z[b] || z["@@iterator"], typeof z == "function" ? z : null);
  }
  var v = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, p = Object.assign, S = {};
  function w(z, W, se) {
    this.props = z, this.context = W, this.refs = S, this.updater = se || v;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(z, W) {
    if (typeof z != "object" && typeof z != "function" && z != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, z, W, "setState");
  }, w.prototype.forceUpdate = function(z) {
    this.updater.enqueueForceUpdate(this, z, "forceUpdate");
  };
  function T() {
  }
  T.prototype = w.prototype;
  function A(z, W, se) {
    this.props = z, this.context = W, this.refs = S, this.updater = se || v;
  }
  var D = A.prototype = new T();
  D.constructor = A, p(D, w.prototype), D.isPureReactComponent = !0;
  var E = Array.isArray, N = { H: null, A: null, T: null, S: null, V: null }, k = Object.prototype.hasOwnProperty;
  function M(z, W, se, ie, oe, me) {
    return se = me.ref, {
      $$typeof: e,
      type: z,
      key: W,
      ref: se !== void 0 ? se : null,
      props: me
    };
  }
  function P(z, W) {
    return M(
      z.type,
      W,
      void 0,
      void 0,
      void 0,
      z.props
    );
  }
  function Q(z) {
    return typeof z == "object" && z !== null && z.$$typeof === e;
  }
  function L(z) {
    var W = { "=": "=0", ":": "=2" };
    return "$" + z.replace(/[=:]/g, function(se) {
      return W[se];
    });
  }
  var G = /\/+/g;
  function X(z, W) {
    return typeof z == "object" && z !== null && z.key != null ? L("" + z.key) : W.toString(36);
  }
  function de() {
  }
  function le(z) {
    switch (z.status) {
      case "fulfilled":
        return z.value;
      case "rejected":
        throw z.reason;
      default:
        switch (typeof z.status == "string" ? z.then(de, de) : (z.status = "pending", z.then(
          function(W) {
            z.status === "pending" && (z.status = "fulfilled", z.value = W);
          },
          function(W) {
            z.status === "pending" && (z.status = "rejected", z.reason = W);
          }
        )), z.status) {
          case "fulfilled":
            return z.value;
          case "rejected":
            throw z.reason;
        }
    }
    throw z;
  }
  function pe(z, W, se, ie, oe) {
    var me = typeof z;
    (me === "undefined" || me === "boolean") && (z = null);
    var Y = !1;
    if (z === null) Y = !0;
    else
      switch (me) {
        case "bigint":
        case "string":
        case "number":
          Y = !0;
          break;
        case "object":
          switch (z.$$typeof) {
            case e:
            case n:
              Y = !0;
              break;
            case g:
              return Y = z._init, pe(
                Y(z._payload),
                W,
                se,
                ie,
                oe
              );
          }
      }
    if (Y)
      return oe = oe(z), Y = ie === "" ? "." + X(z, 0) : ie, E(oe) ? (se = "", Y != null && (se = Y.replace(G, "$&/") + "/"), pe(oe, W, se, "", function(Le) {
        return Le;
      })) : oe != null && (Q(oe) && (oe = P(
        oe,
        se + (oe.key == null || z && z.key === oe.key ? "" : ("" + oe.key).replace(
          G,
          "$&/"
        ) + "/") + Y
      )), W.push(oe)), 1;
    Y = 0;
    var ge = ie === "" ? "." : ie + ":";
    if (E(z))
      for (var ve = 0; ve < z.length; ve++)
        ie = z[ve], me = ge + X(ie, ve), Y += pe(
          ie,
          W,
          se,
          me,
          oe
        );
    else if (ve = y(z), typeof ve == "function")
      for (z = ve.call(z), ve = 0; !(ie = z.next()).done; )
        ie = ie.value, me = ge + X(ie, ve++), Y += pe(
          ie,
          W,
          se,
          me,
          oe
        );
    else if (me === "object") {
      if (typeof z.then == "function")
        return pe(
          le(z),
          W,
          se,
          ie,
          oe
        );
      throw W = String(z), Error(
        "Objects are not valid as a React child (found: " + (W === "[object Object]" ? "object with keys {" + Object.keys(z).join(", ") + "}" : W) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Y;
  }
  function B(z, W, se) {
    if (z == null) return z;
    var ie = [], oe = 0;
    return pe(z, ie, "", "", function(me) {
      return W.call(se, me, oe++);
    }), ie;
  }
  function ne(z) {
    if (z._status === -1) {
      var W = z._result;
      W = W(), W.then(
        function(se) {
          (z._status === 0 || z._status === -1) && (z._status = 1, z._result = se);
        },
        function(se) {
          (z._status === 0 || z._status === -1) && (z._status = 2, z._result = se);
        }
      ), z._status === -1 && (z._status = 0, z._result = W);
    }
    if (z._status === 1) return z._result.default;
    throw z._result;
  }
  var he = typeof reportError == "function" ? reportError : function(z) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var W = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof z == "object" && z !== null && typeof z.message == "string" ? String(z.message) : String(z),
        error: z
      });
      if (!window.dispatchEvent(W)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", z);
      return;
    }
    console.error(z);
  };
  function _e() {
  }
  return Re.Children = {
    map: B,
    forEach: function(z, W, se) {
      B(
        z,
        function() {
          W.apply(this, arguments);
        },
        se
      );
    },
    count: function(z) {
      var W = 0;
      return B(z, function() {
        W++;
      }), W;
    },
    toArray: function(z) {
      return B(z, function(W) {
        return W;
      }) || [];
    },
    only: function(z) {
      if (!Q(z))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return z;
    }
  }, Re.Component = w, Re.Fragment = a, Re.Profiler = o, Re.PureComponent = A, Re.StrictMode = i, Re.Suspense = d, Re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = N, Re.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(z) {
      return N.H.useMemoCache(z);
    }
  }, Re.cache = function(z) {
    return function() {
      return z.apply(null, arguments);
    };
  }, Re.cloneElement = function(z, W, se) {
    if (z == null)
      throw Error(
        "The argument must be a React element, but you passed " + z + "."
      );
    var ie = p({}, z.props), oe = z.key, me = void 0;
    if (W != null)
      for (Y in W.ref !== void 0 && (me = void 0), W.key !== void 0 && (oe = "" + W.key), W)
        !k.call(W, Y) || Y === "key" || Y === "__self" || Y === "__source" || Y === "ref" && W.ref === void 0 || (ie[Y] = W[Y]);
    var Y = arguments.length - 2;
    if (Y === 1) ie.children = se;
    else if (1 < Y) {
      for (var ge = Array(Y), ve = 0; ve < Y; ve++)
        ge[ve] = arguments[ve + 2];
      ie.children = ge;
    }
    return M(z.type, oe, void 0, void 0, me, ie);
  }, Re.createContext = function(z) {
    return z = {
      $$typeof: c,
      _currentValue: z,
      _currentValue2: z,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, z.Provider = z, z.Consumer = {
      $$typeof: u,
      _context: z
    }, z;
  }, Re.createElement = function(z, W, se) {
    var ie, oe = {}, me = null;
    if (W != null)
      for (ie in W.key !== void 0 && (me = "" + W.key), W)
        k.call(W, ie) && ie !== "key" && ie !== "__self" && ie !== "__source" && (oe[ie] = W[ie]);
    var Y = arguments.length - 2;
    if (Y === 1) oe.children = se;
    else if (1 < Y) {
      for (var ge = Array(Y), ve = 0; ve < Y; ve++)
        ge[ve] = arguments[ve + 2];
      oe.children = ge;
    }
    if (z && z.defaultProps)
      for (ie in Y = z.defaultProps, Y)
        oe[ie] === void 0 && (oe[ie] = Y[ie]);
    return M(z, me, void 0, void 0, null, oe);
  }, Re.createRef = function() {
    return { current: null };
  }, Re.forwardRef = function(z) {
    return { $$typeof: f, render: z };
  }, Re.isValidElement = Q, Re.lazy = function(z) {
    return {
      $$typeof: g,
      _payload: { _status: -1, _result: z },
      _init: ne
    };
  }, Re.memo = function(z, W) {
    return {
      $$typeof: m,
      type: z,
      compare: W === void 0 ? null : W
    };
  }, Re.startTransition = function(z) {
    var W = N.T, se = {};
    N.T = se;
    try {
      var ie = z(), oe = N.S;
      oe !== null && oe(se, ie), typeof ie == "object" && ie !== null && typeof ie.then == "function" && ie.then(_e, he);
    } catch (me) {
      he(me);
    } finally {
      N.T = W;
    }
  }, Re.unstable_useCacheRefresh = function() {
    return N.H.useCacheRefresh();
  }, Re.use = function(z) {
    return N.H.use(z);
  }, Re.useActionState = function(z, W, se) {
    return N.H.useActionState(z, W, se);
  }, Re.useCallback = function(z, W) {
    return N.H.useCallback(z, W);
  }, Re.useContext = function(z) {
    return N.H.useContext(z);
  }, Re.useDebugValue = function() {
  }, Re.useDeferredValue = function(z, W) {
    return N.H.useDeferredValue(z, W);
  }, Re.useEffect = function(z, W, se) {
    var ie = N.H;
    if (typeof se == "function")
      throw Error(
        "useEffect CRUD overload is not enabled in this build of React."
      );
    return ie.useEffect(z, W);
  }, Re.useId = function() {
    return N.H.useId();
  }, Re.useImperativeHandle = function(z, W, se) {
    return N.H.useImperativeHandle(z, W, se);
  }, Re.useInsertionEffect = function(z, W) {
    return N.H.useInsertionEffect(z, W);
  }, Re.useLayoutEffect = function(z, W) {
    return N.H.useLayoutEffect(z, W);
  }, Re.useMemo = function(z, W) {
    return N.H.useMemo(z, W);
  }, Re.useOptimistic = function(z, W) {
    return N.H.useOptimistic(z, W);
  }, Re.useReducer = function(z, W, se) {
    return N.H.useReducer(z, W, se);
  }, Re.useRef = function(z) {
    return N.H.useRef(z);
  }, Re.useState = function(z) {
    return N.H.useState(z);
  }, Re.useSyncExternalStore = function(z, W, se) {
    return N.H.useSyncExternalStore(
      z,
      W,
      se
    );
  }, Re.useTransition = function() {
    return N.H.useTransition();
  }, Re.version = "19.1.1", Re;
}
var jy;
function pp() {
  return jy || (jy = 1, Xd.exports = hx()), Xd.exports;
}
var J = pp();
const dc = /* @__PURE__ */ q1(J);
var Qd = { exports: {} }, xo = {}, Jd = { exports: {} }, Kd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ry;
function px() {
  return Ry || (Ry = 1, (function(e) {
    function n(B, ne) {
      var he = B.length;
      B.push(ne);
      e: for (; 0 < he; ) {
        var _e = he - 1 >>> 1, z = B[_e];
        if (0 < o(z, ne))
          B[_e] = ne, B[he] = z, he = _e;
        else break e;
      }
    }
    function a(B) {
      return B.length === 0 ? null : B[0];
    }
    function i(B) {
      if (B.length === 0) return null;
      var ne = B[0], he = B.pop();
      if (he !== ne) {
        B[0] = he;
        e: for (var _e = 0, z = B.length, W = z >>> 1; _e < W; ) {
          var se = 2 * (_e + 1) - 1, ie = B[se], oe = se + 1, me = B[oe];
          if (0 > o(ie, he))
            oe < z && 0 > o(me, ie) ? (B[_e] = me, B[oe] = he, _e = oe) : (B[_e] = ie, B[se] = he, _e = se);
          else if (oe < z && 0 > o(me, he))
            B[_e] = me, B[oe] = he, _e = oe;
          else break e;
        }
      }
      return ne;
    }
    function o(B, ne) {
      var he = B.sortIndex - ne.sortIndex;
      return he !== 0 ? he : B.id - ne.id;
    }
    if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var u = performance;
      e.unstable_now = function() {
        return u.now();
      };
    } else {
      var c = Date, f = c.now();
      e.unstable_now = function() {
        return c.now() - f;
      };
    }
    var d = [], m = [], g = 1, b = null, y = 3, v = !1, p = !1, S = !1, w = !1, T = typeof setTimeout == "function" ? setTimeout : null, A = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    function E(B) {
      for (var ne = a(m); ne !== null; ) {
        if (ne.callback === null) i(m);
        else if (ne.startTime <= B)
          i(m), ne.sortIndex = ne.expirationTime, n(d, ne);
        else break;
        ne = a(m);
      }
    }
    function N(B) {
      if (S = !1, E(B), !p)
        if (a(d) !== null)
          p = !0, k || (k = !0, X());
        else {
          var ne = a(m);
          ne !== null && pe(N, ne.startTime - B);
        }
    }
    var k = !1, M = -1, P = 5, Q = -1;
    function L() {
      return w ? !0 : !(e.unstable_now() - Q < P);
    }
    function G() {
      if (w = !1, k) {
        var B = e.unstable_now();
        Q = B;
        var ne = !0;
        try {
          e: {
            p = !1, S && (S = !1, A(M), M = -1), v = !0;
            var he = y;
            try {
              t: {
                for (E(B), b = a(d); b !== null && !(b.expirationTime > B && L()); ) {
                  var _e = b.callback;
                  if (typeof _e == "function") {
                    b.callback = null, y = b.priorityLevel;
                    var z = _e(
                      b.expirationTime <= B
                    );
                    if (B = e.unstable_now(), typeof z == "function") {
                      b.callback = z, E(B), ne = !0;
                      break t;
                    }
                    b === a(d) && i(d), E(B);
                  } else i(d);
                  b = a(d);
                }
                if (b !== null) ne = !0;
                else {
                  var W = a(m);
                  W !== null && pe(
                    N,
                    W.startTime - B
                  ), ne = !1;
                }
              }
              break e;
            } finally {
              b = null, y = he, v = !1;
            }
            ne = void 0;
          }
        } finally {
          ne ? X() : k = !1;
        }
      }
    }
    var X;
    if (typeof D == "function")
      X = function() {
        D(G);
      };
    else if (typeof MessageChannel < "u") {
      var de = new MessageChannel(), le = de.port2;
      de.port1.onmessage = G, X = function() {
        le.postMessage(null);
      };
    } else
      X = function() {
        T(G, 0);
      };
    function pe(B, ne) {
      M = T(function() {
        B(e.unstable_now());
      }, ne);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(B) {
      B.callback = null;
    }, e.unstable_forceFrameRate = function(B) {
      0 > B || 125 < B ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : P = 0 < B ? Math.floor(1e3 / B) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, e.unstable_next = function(B) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var ne = 3;
          break;
        default:
          ne = y;
      }
      var he = y;
      y = ne;
      try {
        return B();
      } finally {
        y = he;
      }
    }, e.unstable_requestPaint = function() {
      w = !0;
    }, e.unstable_runWithPriority = function(B, ne) {
      switch (B) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          B = 3;
      }
      var he = y;
      y = B;
      try {
        return ne();
      } finally {
        y = he;
      }
    }, e.unstable_scheduleCallback = function(B, ne, he) {
      var _e = e.unstable_now();
      switch (typeof he == "object" && he !== null ? (he = he.delay, he = typeof he == "number" && 0 < he ? _e + he : _e) : he = _e, B) {
        case 1:
          var z = -1;
          break;
        case 2:
          z = 250;
          break;
        case 5:
          z = 1073741823;
          break;
        case 4:
          z = 1e4;
          break;
        default:
          z = 5e3;
      }
      return z = he + z, B = {
        id: g++,
        callback: ne,
        priorityLevel: B,
        startTime: he,
        expirationTime: z,
        sortIndex: -1
      }, he > _e ? (B.sortIndex = he, n(m, B), a(d) === null && B === a(m) && (S ? (A(M), M = -1) : S = !0, pe(N, he - _e))) : (B.sortIndex = z, n(d, B), p || v || (p = !0, k || (k = !0, X()))), B;
    }, e.unstable_shouldYield = L, e.unstable_wrapCallback = function(B) {
      var ne = y;
      return function() {
        var he = y;
        y = ne;
        try {
          return B.apply(this, arguments);
        } finally {
          y = he;
        }
      };
    };
  })(Kd)), Kd;
}
var zy;
function mx() {
  return zy || (zy = 1, Jd.exports = px()), Jd.exports;
}
var Wd = { exports: {} }, nn = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ly;
function gx() {
  if (Ly) return nn;
  Ly = 1;
  var e = pp();
  function n(d) {
    var m = "https://react.dev/errors/" + d;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var g = 2; g < arguments.length; g++)
        m += "&args[]=" + encodeURIComponent(arguments[g]);
    }
    return "Minified React error #" + d + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function a() {
  }
  var i = {
    d: {
      f: a,
      r: function() {
        throw Error(n(522));
      },
      D: a,
      C: a,
      L: a,
      m: a,
      X: a,
      S: a,
      M: a
    },
    p: 0,
    findDOMNode: null
  }, o = Symbol.for("react.portal");
  function u(d, m, g) {
    var b = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: b == null ? null : "" + b,
      children: d,
      containerInfo: m,
      implementation: g
    };
  }
  var c = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function f(d, m) {
    if (d === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, nn.createPortal = function(d, m) {
    var g = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(n(299));
    return u(d, m, null, g);
  }, nn.flushSync = function(d) {
    var m = c.T, g = i.p;
    try {
      if (c.T = null, i.p = 2, d) return d();
    } finally {
      c.T = m, i.p = g, i.d.f();
    }
  }, nn.preconnect = function(d, m) {
    typeof d == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, i.d.C(d, m));
  }, nn.prefetchDNS = function(d) {
    typeof d == "string" && i.d.D(d);
  }, nn.preinit = function(d, m) {
    if (typeof d == "string" && m && typeof m.as == "string") {
      var g = m.as, b = f(g, m.crossOrigin), y = typeof m.integrity == "string" ? m.integrity : void 0, v = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      g === "style" ? i.d.S(
        d,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: b,
          integrity: y,
          fetchPriority: v
        }
      ) : g === "script" && i.d.X(d, {
        crossOrigin: b,
        integrity: y,
        fetchPriority: v,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, nn.preinitModule = function(d, m) {
    if (typeof d == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var g = f(
            m.as,
            m.crossOrigin
          );
          i.d.M(d, {
            crossOrigin: g,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0
          });
        }
      } else m == null && i.d.M(d);
  }, nn.preload = function(d, m) {
    if (typeof d == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var g = m.as, b = f(g, m.crossOrigin);
      i.d.L(d, g, {
        crossOrigin: b,
        integrity: typeof m.integrity == "string" ? m.integrity : void 0,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0,
        type: typeof m.type == "string" ? m.type : void 0,
        fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
        referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
        imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
        imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
        media: typeof m.media == "string" ? m.media : void 0
      });
    }
  }, nn.preloadModule = function(d, m) {
    if (typeof d == "string")
      if (m) {
        var g = f(m.as, m.crossOrigin);
        i.d.m(d, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: g,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0
        });
      } else i.d.m(d);
  }, nn.requestFormReset = function(d) {
    i.d.r(d);
  }, nn.unstable_batchedUpdates = function(d, m) {
    return d(m);
  }, nn.useFormState = function(d, m, g) {
    return c.H.useFormState(d, m, g);
  }, nn.useFormStatus = function() {
    return c.H.useHostTransitionStatus();
  }, nn.version = "19.1.1", nn;
}
var Iy;
function Z1() {
  if (Iy) return Wd.exports;
  Iy = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (n) {
        console.error(n);
      }
  }
  return e(), Wd.exports = gx(), Wd.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Py;
function vx() {
  if (Py) return xo;
  Py = 1;
  var e = mx(), n = pp(), a = Z1();
  function i(t) {
    var r = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      r += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var s = 2; s < arguments.length; s++)
        r += "&args[]=" + encodeURIComponent(arguments[s]);
    }
    return "Minified React error #" + t + "; visit " + r + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function u(t) {
    var r = t, s = t;
    if (t.alternate) for (; r.return; ) r = r.return;
    else {
      t = r;
      do
        r = t, (r.flags & 4098) !== 0 && (s = r.return), t = r.return;
      while (t);
    }
    return r.tag === 3 ? s : null;
  }
  function c(t) {
    if (t.tag === 13) {
      var r = t.memoizedState;
      if (r === null && (t = t.alternate, t !== null && (r = t.memoizedState)), r !== null) return r.dehydrated;
    }
    return null;
  }
  function f(t) {
    if (u(t) !== t)
      throw Error(i(188));
  }
  function d(t) {
    var r = t.alternate;
    if (!r) {
      if (r = u(t), r === null) throw Error(i(188));
      return r !== t ? null : t;
    }
    for (var s = t, l = r; ; ) {
      var h = s.return;
      if (h === null) break;
      var _ = h.alternate;
      if (_ === null) {
        if (l = h.return, l !== null) {
          s = l;
          continue;
        }
        break;
      }
      if (h.child === _.child) {
        for (_ = h.child; _; ) {
          if (_ === s) return f(h), t;
          if (_ === l) return f(h), r;
          _ = _.sibling;
        }
        throw Error(i(188));
      }
      if (s.return !== l.return) s = h, l = _;
      else {
        for (var C = !1, O = h.child; O; ) {
          if (O === s) {
            C = !0, s = h, l = _;
            break;
          }
          if (O === l) {
            C = !0, l = h, s = _;
            break;
          }
          O = O.sibling;
        }
        if (!C) {
          for (O = _.child; O; ) {
            if (O === s) {
              C = !0, s = _, l = h;
              break;
            }
            if (O === l) {
              C = !0, l = _, s = h;
              break;
            }
            O = O.sibling;
          }
          if (!C) throw Error(i(189));
        }
      }
      if (s.alternate !== l) throw Error(i(190));
    }
    if (s.tag !== 3) throw Error(i(188));
    return s.stateNode.current === s ? t : r;
  }
  function m(t) {
    var r = t.tag;
    if (r === 5 || r === 26 || r === 27 || r === 6) return t;
    for (t = t.child; t !== null; ) {
      if (r = m(t), r !== null) return r;
      t = t.sibling;
    }
    return null;
  }
  var g = Object.assign, b = Symbol.for("react.element"), y = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), S = Symbol.for("react.strict_mode"), w = Symbol.for("react.profiler"), T = Symbol.for("react.provider"), A = Symbol.for("react.consumer"), D = Symbol.for("react.context"), E = Symbol.for("react.forward_ref"), N = Symbol.for("react.suspense"), k = Symbol.for("react.suspense_list"), M = Symbol.for("react.memo"), P = Symbol.for("react.lazy"), Q = Symbol.for("react.activity"), L = Symbol.for("react.memo_cache_sentinel"), G = Symbol.iterator;
  function X(t) {
    return t === null || typeof t != "object" ? null : (t = G && t[G] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var de = Symbol.for("react.client.reference");
  function le(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === de ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case p:
        return "Fragment";
      case w:
        return "Profiler";
      case S:
        return "StrictMode";
      case N:
        return "Suspense";
      case k:
        return "SuspenseList";
      case Q:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case v:
          return "Portal";
        case D:
          return (t.displayName || "Context") + ".Provider";
        case A:
          return (t._context.displayName || "Context") + ".Consumer";
        case E:
          var r = t.render;
          return t = t.displayName, t || (t = r.displayName || r.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case M:
          return r = t.displayName || null, r !== null ? r : le(t.type) || "Memo";
        case P:
          r = t._payload, t = t._init;
          try {
            return le(t(r));
          } catch {
          }
      }
    return null;
  }
  var pe = Array.isArray, B = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ne = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, he = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, _e = [], z = -1;
  function W(t) {
    return { current: t };
  }
  function se(t) {
    0 > z || (t.current = _e[z], _e[z] = null, z--);
  }
  function ie(t, r) {
    z++, _e[z] = t.current, t.current = r;
  }
  var oe = W(null), me = W(null), Y = W(null), ge = W(null);
  function ve(t, r) {
    switch (ie(Y, r), ie(me, t), ie(oe, null), r.nodeType) {
      case 9:
      case 11:
        t = (t = r.documentElement) && (t = t.namespaceURI) ? Wv(t) : 0;
        break;
      default:
        if (t = r.tagName, r = r.namespaceURI)
          r = Wv(r), t = ey(r, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    se(oe), ie(oe, t);
  }
  function Le() {
    se(oe), se(me), se(Y);
  }
  function Xe(t) {
    t.memoizedState !== null && ie(ge, t);
    var r = oe.current, s = ey(r, t.type);
    r !== s && (ie(me, t), ie(oe, s));
  }
  function Me(t) {
    me.current === t && (se(oe), se(me)), ge.current === t && (se(ge), po._currentValue = he);
  }
  var ot = Object.prototype.hasOwnProperty, Wt = e.unstable_scheduleCallback, _t = e.unstable_cancelCallback, Bt = e.unstable_shouldYield, Pe = e.unstable_requestPaint, Qe = e.unstable_now, Ve = e.unstable_getCurrentPriorityLevel, et = e.unstable_ImmediatePriority, be = e.unstable_UserBlockingPriority, Se = e.unstable_NormalPriority, Be = e.unstable_LowPriority, qe = e.unstable_IdlePriority, tt = e.log, cr = e.unstable_setDisableYieldValue, Kn = null, mt = null;
  function Ln(t) {
    if (typeof tt == "function" && cr(t), mt && typeof mt.setStrictMode == "function")
      try {
        mt.setStrictMode(Kn, t);
      } catch {
      }
  }
  var Vt = Math.clz32 ? Math.clz32 : Cr, cn = Math.log, Er = Math.LN2;
  function Cr(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (cn(t) / Er | 0) | 0;
  }
  var Wn = 256, In = 4194304;
  function fn(t) {
    var r = t & 42;
    if (r !== 0) return r;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Yt(t, r, s) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var h = 0, _ = t.suspendedLanes, C = t.pingedLanes;
    t = t.warmLanes;
    var O = l & 134217727;
    return O !== 0 ? (l = O & ~_, l !== 0 ? h = fn(l) : (C &= O, C !== 0 ? h = fn(C) : s || (s = O & ~t, s !== 0 && (h = fn(s))))) : (O = l & ~_, O !== 0 ? h = fn(O) : C !== 0 ? h = fn(C) : s || (s = l & ~t, s !== 0 && (h = fn(s)))), h === 0 ? 0 : r !== 0 && r !== h && (r & _) === 0 && (_ = h & -h, s = r & -r, _ >= s || _ === 32 && (s & 4194048) !== 0) ? r : h;
  }
  function en(t, r) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & r) === 0;
  }
  function gi(t, r) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return r + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return r + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Qr() {
    var t = Wn;
    return Wn <<= 1, (Wn & 4194048) === 0 && (Wn = 256), t;
  }
  function il() {
    var t = In;
    return In <<= 1, (In & 62914560) === 0 && (In = 4194304), t;
  }
  function _s(t) {
    for (var r = [], s = 0; 31 > s; s++) r.push(t);
    return r;
  }
  function ja(t, r) {
    t.pendingLanes |= r, r !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Pc(t, r, s, l, h, _) {
    var C = t.pendingLanes;
    t.pendingLanes = s, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= s, t.entangledLanes &= s, t.errorRecoveryDisabledLanes &= s, t.shellSuspendCounter = 0;
    var O = t.entanglements, R = t.expirationTimes, Z = t.hiddenUpdates;
    for (s = C & ~s; 0 < s; ) {
      var ee = 31 - Vt(s), re = 1 << ee;
      O[ee] = 0, R[ee] = -1;
      var V = Z[ee];
      if (V !== null)
        for (Z[ee] = null, ee = 0; ee < V.length; ee++) {
          var $ = V[ee];
          $ !== null && ($.lane &= -536870913);
        }
      s &= ~re;
    }
    l !== 0 && sl(t, l, 0), _ !== 0 && h === 0 && t.tag !== 0 && (t.suspendedLanes |= _ & ~(C & ~r));
  }
  function sl(t, r, s) {
    t.pendingLanes |= r, t.suspendedLanes &= ~r;
    var l = 31 - Vt(r);
    t.entangledLanes |= r, t.entanglements[l] = t.entanglements[l] | 1073741824 | s & 4194090;
  }
  function bs(t, r) {
    var s = t.entangledLanes |= r;
    for (t = t.entanglements; s; ) {
      var l = 31 - Vt(s), h = 1 << l;
      h & r | t[l] & r && (t[l] |= r), s &= ~h;
    }
  }
  function Ss(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function xs(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ol() {
    var t = ne.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : _y(t.type));
  }
  function Bc(t, r) {
    var s = ne.p;
    try {
      return ne.p = t, r();
    } finally {
      ne.p = s;
    }
  }
  var j = Math.random().toString(36).slice(2), q = "__reactFiber$" + j, F = "__reactProps$" + j, K = "__reactContainer$" + j, ue = "__reactEvents$" + j, Ae = "__reactListeners$" + j, Ye = "__reactHandles$" + j, ws = "__reactResources$" + j, Jr = "__reactMarker$" + j;
  function Es(t) {
    delete t[q], delete t[F], delete t[ue], delete t[Ae], delete t[Ye];
  }
  function Ct(t) {
    var r = t[q];
    if (r) return r;
    for (var s = t.parentNode; s; ) {
      if (r = s[K] || s[q]) {
        if (s = r.alternate, r.child !== null || s !== null && s.child !== null)
          for (t = ay(t); t !== null; ) {
            if (s = t[q]) return s;
            t = ay(t);
          }
        return r;
      }
      t = s, s = t.parentNode;
    }
    return null;
  }
  function sn(t) {
    if (t = t[q] || t[K]) {
      var r = t.tag;
      if (r === 5 || r === 6 || r === 13 || r === 26 || r === 27 || r === 3)
        return t;
    }
    return null;
  }
  function Cs(t) {
    var r = t.tag;
    if (r === 5 || r === 26 || r === 27 || r === 6) return t.stateNode;
    throw Error(i(33));
  }
  function vi(t) {
    var r = t[ws];
    return r || (r = t[ws] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), r;
  }
  function Ut(t) {
    t[Jr] = !0;
  }
  var Hp = /* @__PURE__ */ new Set(), qp = {};
  function Ra(t, r) {
    yi(t, r), yi(t + "Capture", r);
  }
  function yi(t, r) {
    for (qp[t] = r, t = 0; t < r.length; t++)
      Hp.add(r[t]);
  }
  var Lb = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Zp = {}, Gp = {};
  function Ib(t) {
    return ot.call(Gp, t) ? !0 : ot.call(Zp, t) ? !1 : Lb.test(t) ? Gp[t] = !0 : (Zp[t] = !0, !1);
  }
  function ll(t, r, s) {
    if (Ib(r))
      if (s === null) t.removeAttribute(r);
      else {
        switch (typeof s) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(r);
            return;
          case "boolean":
            var l = r.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(r);
              return;
            }
        }
        t.setAttribute(r, "" + s);
      }
  }
  function ul(t, r, s) {
    if (s === null) t.removeAttribute(r);
    else {
      switch (typeof s) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(r);
          return;
      }
      t.setAttribute(r, "" + s);
    }
  }
  function Ar(t, r, s, l) {
    if (l === null) t.removeAttribute(s);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(s);
          return;
      }
      t.setAttributeNS(r, s, "" + l);
    }
  }
  var Uc, Vp;
  function _i(t) {
    if (Uc === void 0)
      try {
        throw Error();
      } catch (s) {
        var r = s.stack.trim().match(/\n( *(at )?)/);
        Uc = r && r[1] || "", Vp = -1 < s.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < s.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Uc + t + Vp;
  }
  var Fc = !1;
  function Hc(t, r) {
    if (!t || Fc) return "";
    Fc = !0;
    var s = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (r) {
              var re = function() {
                throw Error();
              };
              if (Object.defineProperty(re.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(re, []);
                } catch ($) {
                  var V = $;
                }
                Reflect.construct(t, [], re);
              } else {
                try {
                  re.call();
                } catch ($) {
                  V = $;
                }
                t.call(re.prototype);
              }
            } else {
              try {
                throw Error();
              } catch ($) {
                V = $;
              }
              (re = t()) && typeof re.catch == "function" && re.catch(function() {
              });
            }
          } catch ($) {
            if ($ && V && typeof $.stack == "string")
              return [$.stack, V.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var h = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      h && h.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var _ = l.DetermineComponentFrameRoot(), C = _[0], O = _[1];
      if (C && O) {
        var R = C.split(`
`), Z = O.split(`
`);
        for (h = l = 0; l < R.length && !R[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; h < Z.length && !Z[h].includes(
          "DetermineComponentFrameRoot"
        ); )
          h++;
        if (l === R.length || h === Z.length)
          for (l = R.length - 1, h = Z.length - 1; 1 <= l && 0 <= h && R[l] !== Z[h]; )
            h--;
        for (; 1 <= l && 0 <= h; l--, h--)
          if (R[l] !== Z[h]) {
            if (l !== 1 || h !== 1)
              do
                if (l--, h--, 0 > h || R[l] !== Z[h]) {
                  var ee = `
` + R[l].replace(" at new ", " at ");
                  return t.displayName && ee.includes("<anonymous>") && (ee = ee.replace("<anonymous>", t.displayName)), ee;
                }
              while (1 <= l && 0 <= h);
            break;
          }
      }
    } finally {
      Fc = !1, Error.prepareStackTrace = s;
    }
    return (s = t ? t.displayName || t.name : "") ? _i(s) : "";
  }
  function Pb(t) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return _i(t.type);
      case 16:
        return _i("Lazy");
      case 13:
        return _i("Suspense");
      case 19:
        return _i("SuspenseList");
      case 0:
      case 15:
        return Hc(t.type, !1);
      case 11:
        return Hc(t.type.render, !1);
      case 1:
        return Hc(t.type, !0);
      case 31:
        return _i("Activity");
      default:
        return "";
    }
  }
  function Yp(t) {
    try {
      var r = "";
      do
        r += Pb(t), t = t.return;
      while (t);
      return r;
    } catch (s) {
      return `
Error generating stack: ` + s.message + `
` + s.stack;
    }
  }
  function Pn(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function $p(t) {
    var r = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (r === "checkbox" || r === "radio");
  }
  function Bb(t) {
    var r = $p(t) ? "checked" : "value", s = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      r
    ), l = "" + t[r];
    if (!t.hasOwnProperty(r) && typeof s < "u" && typeof s.get == "function" && typeof s.set == "function") {
      var h = s.get, _ = s.set;
      return Object.defineProperty(t, r, {
        configurable: !0,
        get: function() {
          return h.call(this);
        },
        set: function(C) {
          l = "" + C, _.call(this, C);
        }
      }), Object.defineProperty(t, r, {
        enumerable: s.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(C) {
          l = "" + C;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[r];
        }
      };
    }
  }
  function cl(t) {
    t._valueTracker || (t._valueTracker = Bb(t));
  }
  function Xp(t) {
    if (!t) return !1;
    var r = t._valueTracker;
    if (!r) return !0;
    var s = r.getValue(), l = "";
    return t && (l = $p(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== s ? (r.setValue(t), !0) : !1;
  }
  function fl(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Ub = /[\n"\\]/g;
  function Bn(t) {
    return t.replace(
      Ub,
      function(r) {
        return "\\" + r.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function qc(t, r, s, l, h, _, C, O) {
    t.name = "", C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" ? t.type = C : t.removeAttribute("type"), r != null ? C === "number" ? (r === 0 && t.value === "" || t.value != r) && (t.value = "" + Pn(r)) : t.value !== "" + Pn(r) && (t.value = "" + Pn(r)) : C !== "submit" && C !== "reset" || t.removeAttribute("value"), r != null ? Zc(t, C, Pn(r)) : s != null ? Zc(t, C, Pn(s)) : l != null && t.removeAttribute("value"), h == null && _ != null && (t.defaultChecked = !!_), h != null && (t.checked = h && typeof h != "function" && typeof h != "symbol"), O != null && typeof O != "function" && typeof O != "symbol" && typeof O != "boolean" ? t.name = "" + Pn(O) : t.removeAttribute("name");
  }
  function Qp(t, r, s, l, h, _, C, O) {
    if (_ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" && (t.type = _), r != null || s != null) {
      if (!(_ !== "submit" && _ !== "reset" || r != null))
        return;
      s = s != null ? "" + Pn(s) : "", r = r != null ? "" + Pn(r) : s, O || r === t.value || (t.value = r), t.defaultValue = r;
    }
    l = l ?? h, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = O ? t.checked : !!l, t.defaultChecked = !!l, C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" && (t.name = C);
  }
  function Zc(t, r, s) {
    r === "number" && fl(t.ownerDocument) === t || t.defaultValue === "" + s || (t.defaultValue = "" + s);
  }
  function bi(t, r, s, l) {
    if (t = t.options, r) {
      r = {};
      for (var h = 0; h < s.length; h++)
        r["$" + s[h]] = !0;
      for (s = 0; s < t.length; s++)
        h = r.hasOwnProperty("$" + t[s].value), t[s].selected !== h && (t[s].selected = h), h && l && (t[s].defaultSelected = !0);
    } else {
      for (s = "" + Pn(s), r = null, h = 0; h < t.length; h++) {
        if (t[h].value === s) {
          t[h].selected = !0, l && (t[h].defaultSelected = !0);
          return;
        }
        r !== null || t[h].disabled || (r = t[h]);
      }
      r !== null && (r.selected = !0);
    }
  }
  function Jp(t, r, s) {
    if (r != null && (r = "" + Pn(r), r !== t.value && (t.value = r), s == null)) {
      t.defaultValue !== r && (t.defaultValue = r);
      return;
    }
    t.defaultValue = s != null ? "" + Pn(s) : "";
  }
  function Kp(t, r, s, l) {
    if (r == null) {
      if (l != null) {
        if (s != null) throw Error(i(92));
        if (pe(l)) {
          if (1 < l.length) throw Error(i(93));
          l = l[0];
        }
        s = l;
      }
      s == null && (s = ""), r = s;
    }
    s = Pn(r), t.defaultValue = s, l = t.textContent, l === s && l !== "" && l !== null && (t.value = l);
  }
  function Si(t, r) {
    if (r) {
      var s = t.firstChild;
      if (s && s === t.lastChild && s.nodeType === 3) {
        s.nodeValue = r;
        return;
      }
    }
    t.textContent = r;
  }
  var Fb = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Wp(t, r, s) {
    var l = r.indexOf("--") === 0;
    s == null || typeof s == "boolean" || s === "" ? l ? t.setProperty(r, "") : r === "float" ? t.cssFloat = "" : t[r] = "" : l ? t.setProperty(r, s) : typeof s != "number" || s === 0 || Fb.has(r) ? r === "float" ? t.cssFloat = s : t[r] = ("" + s).trim() : t[r] = s + "px";
  }
  function em(t, r, s) {
    if (r != null && typeof r != "object")
      throw Error(i(62));
    if (t = t.style, s != null) {
      for (var l in s)
        !s.hasOwnProperty(l) || r != null && r.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "");
      for (var h in r)
        l = r[h], r.hasOwnProperty(h) && s[h] !== l && Wp(t, h, l);
    } else
      for (var _ in r)
        r.hasOwnProperty(_) && Wp(t, _, r[_]);
  }
  function Gc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Hb = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), qb = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function dl(t) {
    return qb.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  var Vc = null;
  function Yc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var xi = null, wi = null;
  function tm(t) {
    var r = sn(t);
    if (r && (t = r.stateNode)) {
      var s = t[F] || null;
      e: switch (t = r.stateNode, r.type) {
        case "input":
          if (qc(
            t,
            s.value,
            s.defaultValue,
            s.defaultValue,
            s.checked,
            s.defaultChecked,
            s.type,
            s.name
          ), r = s.name, s.type === "radio" && r != null) {
            for (s = t; s.parentNode; ) s = s.parentNode;
            for (s = s.querySelectorAll(
              'input[name="' + Bn(
                "" + r
              ) + '"][type="radio"]'
            ), r = 0; r < s.length; r++) {
              var l = s[r];
              if (l !== t && l.form === t.form) {
                var h = l[F] || null;
                if (!h) throw Error(i(90));
                qc(
                  l,
                  h.value,
                  h.defaultValue,
                  h.defaultValue,
                  h.checked,
                  h.defaultChecked,
                  h.type,
                  h.name
                );
              }
            }
            for (r = 0; r < s.length; r++)
              l = s[r], l.form === t.form && Xp(l);
          }
          break e;
        case "textarea":
          Jp(t, s.value, s.defaultValue);
          break e;
        case "select":
          r = s.value, r != null && bi(t, !!s.multiple, r, !1);
      }
    }
  }
  var $c = !1;
  function nm(t, r, s) {
    if ($c) return t(r, s);
    $c = !0;
    try {
      var l = t(r);
      return l;
    } finally {
      if ($c = !1, (xi !== null || wi !== null) && (Jl(), xi && (r = xi, t = wi, wi = xi = null, tm(r), t)))
        for (r = 0; r < t.length; r++) tm(t[r]);
    }
  }
  function As(t, r) {
    var s = t.stateNode;
    if (s === null) return null;
    var l = s[F] || null;
    if (l === null) return null;
    s = l[r];
    e: switch (r) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
        break e;
      default:
        t = !1;
    }
    if (t) return null;
    if (s && typeof s != "function")
      throw Error(
        i(231, r, typeof s)
      );
    return s;
  }
  var Nr = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Xc = !1;
  if (Nr)
    try {
      var Ns = {};
      Object.defineProperty(Ns, "passive", {
        get: function() {
          Xc = !0;
        }
      }), window.addEventListener("test", Ns, Ns), window.removeEventListener("test", Ns, Ns);
    } catch {
      Xc = !1;
    }
  var Kr = null, Qc = null, hl = null;
  function rm() {
    if (hl) return hl;
    var t, r = Qc, s = r.length, l, h = "value" in Kr ? Kr.value : Kr.textContent, _ = h.length;
    for (t = 0; t < s && r[t] === h[t]; t++) ;
    var C = s - t;
    for (l = 1; l <= C && r[s - l] === h[_ - l]; l++) ;
    return hl = h.slice(t, 1 < l ? 1 - l : void 0);
  }
  function pl(t) {
    var r = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && r === 13 && (t = 13)) : t = r, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ml() {
    return !0;
  }
  function am() {
    return !1;
  }
  function dn(t) {
    function r(s, l, h, _, C) {
      this._reactName = s, this._targetInst = h, this.type = l, this.nativeEvent = _, this.target = C, this.currentTarget = null;
      for (var O in t)
        t.hasOwnProperty(O) && (s = t[O], this[O] = s ? s(_) : _[O]);
      return this.isDefaultPrevented = (_.defaultPrevented != null ? _.defaultPrevented : _.returnValue === !1) ? ml : am, this.isPropagationStopped = am, this;
    }
    return g(r.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var s = this.nativeEvent;
        s && (s.preventDefault ? s.preventDefault() : typeof s.returnValue != "unknown" && (s.returnValue = !1), this.isDefaultPrevented = ml);
      },
      stopPropagation: function() {
        var s = this.nativeEvent;
        s && (s.stopPropagation ? s.stopPropagation() : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0), this.isPropagationStopped = ml);
      },
      persist: function() {
      },
      isPersistent: ml
    }), r;
  }
  var za = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, gl = dn(za), Ts = g({}, za, { view: 0, detail: 0 }), Zb = dn(Ts), Jc, Kc, Os, vl = g({}, Ts, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: ef,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Os && (Os && t.type === "mousemove" ? (Jc = t.screenX - Os.screenX, Kc = t.screenY - Os.screenY) : Kc = Jc = 0, Os = t), Jc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Kc;
    }
  }), im = dn(vl), Gb = g({}, vl, { dataTransfer: 0 }), Vb = dn(Gb), Yb = g({}, Ts, { relatedTarget: 0 }), Wc = dn(Yb), $b = g({}, za, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xb = dn($b), Qb = g({}, za, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Jb = dn(Qb), Kb = g({}, za, { data: 0 }), sm = dn(Kb), Wb = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, e2 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, t2 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function n2(t) {
    var r = this.nativeEvent;
    return r.getModifierState ? r.getModifierState(t) : (t = t2[t]) ? !!r[t] : !1;
  }
  function ef() {
    return n2;
  }
  var r2 = g({}, Ts, {
    key: function(t) {
      if (t.key) {
        var r = Wb[t.key] || t.key;
        if (r !== "Unidentified") return r;
      }
      return t.type === "keypress" ? (t = pl(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? e2[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ef,
    charCode: function(t) {
      return t.type === "keypress" ? pl(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? pl(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), a2 = dn(r2), i2 = g({}, vl, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), om = dn(i2), s2 = g({}, Ts, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ef
  }), o2 = dn(s2), l2 = g({}, za, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), u2 = dn(l2), c2 = g({}, vl, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), f2 = dn(c2), d2 = g({}, za, {
    newState: 0,
    oldState: 0
  }), h2 = dn(d2), p2 = [9, 13, 27, 32], tf = Nr && "CompositionEvent" in window, Ds = null;
  Nr && "documentMode" in document && (Ds = document.documentMode);
  var m2 = Nr && "TextEvent" in window && !Ds, lm = Nr && (!tf || Ds && 8 < Ds && 11 >= Ds), um = " ", cm = !1;
  function fm(t, r) {
    switch (t) {
      case "keyup":
        return p2.indexOf(r.keyCode) !== -1;
      case "keydown":
        return r.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function dm(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ei = !1;
  function g2(t, r) {
    switch (t) {
      case "compositionend":
        return dm(r);
      case "keypress":
        return r.which !== 32 ? null : (cm = !0, um);
      case "textInput":
        return t = r.data, t === um && cm ? null : t;
      default:
        return null;
    }
  }
  function v2(t, r) {
    if (Ei)
      return t === "compositionend" || !tf && fm(t, r) ? (t = rm(), hl = Qc = Kr = null, Ei = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(r.ctrlKey || r.altKey || r.metaKey) || r.ctrlKey && r.altKey) {
          if (r.char && 1 < r.char.length)
            return r.char;
          if (r.which) return String.fromCharCode(r.which);
        }
        return null;
      case "compositionend":
        return lm && r.locale !== "ko" ? null : r.data;
      default:
        return null;
    }
  }
  var y2 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function hm(t) {
    var r = t && t.nodeName && t.nodeName.toLowerCase();
    return r === "input" ? !!y2[t.type] : r === "textarea";
  }
  function pm(t, r, s, l) {
    xi ? wi ? wi.push(l) : wi = [l] : xi = l, r = ru(r, "onChange"), 0 < r.length && (s = new gl(
      "onChange",
      "change",
      null,
      s,
      l
    ), t.push({ event: s, listeners: r }));
  }
  var ks = null, Ms = null;
  function _2(t) {
    $v(t, 0);
  }
  function yl(t) {
    var r = Cs(t);
    if (Xp(r)) return t;
  }
  function mm(t, r) {
    if (t === "change") return r;
  }
  var gm = !1;
  if (Nr) {
    var nf;
    if (Nr) {
      var rf = "oninput" in document;
      if (!rf) {
        var vm = document.createElement("div");
        vm.setAttribute("oninput", "return;"), rf = typeof vm.oninput == "function";
      }
      nf = rf;
    } else nf = !1;
    gm = nf && (!document.documentMode || 9 < document.documentMode);
  }
  function ym() {
    ks && (ks.detachEvent("onpropertychange", _m), Ms = ks = null);
  }
  function _m(t) {
    if (t.propertyName === "value" && yl(Ms)) {
      var r = [];
      pm(
        r,
        Ms,
        t,
        Yc(t)
      ), nm(_2, r);
    }
  }
  function b2(t, r, s) {
    t === "focusin" ? (ym(), ks = r, Ms = s, ks.attachEvent("onpropertychange", _m)) : t === "focusout" && ym();
  }
  function S2(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return yl(Ms);
  }
  function x2(t, r) {
    if (t === "click") return yl(r);
  }
  function w2(t, r) {
    if (t === "input" || t === "change")
      return yl(r);
  }
  function E2(t, r) {
    return t === r && (t !== 0 || 1 / t === 1 / r) || t !== t && r !== r;
  }
  var wn = typeof Object.is == "function" ? Object.is : E2;
  function js(t, r) {
    if (wn(t, r)) return !0;
    if (typeof t != "object" || t === null || typeof r != "object" || r === null)
      return !1;
    var s = Object.keys(t), l = Object.keys(r);
    if (s.length !== l.length) return !1;
    for (l = 0; l < s.length; l++) {
      var h = s[l];
      if (!ot.call(r, h) || !wn(t[h], r[h]))
        return !1;
    }
    return !0;
  }
  function bm(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Sm(t, r) {
    var s = bm(t);
    t = 0;
    for (var l; s; ) {
      if (s.nodeType === 3) {
        if (l = t + s.textContent.length, t <= r && l >= r)
          return { node: s, offset: r - t };
        t = l;
      }
      e: {
        for (; s; ) {
          if (s.nextSibling) {
            s = s.nextSibling;
            break e;
          }
          s = s.parentNode;
        }
        s = void 0;
      }
      s = bm(s);
    }
  }
  function xm(t, r) {
    return t && r ? t === r ? !0 : t && t.nodeType === 3 ? !1 : r && r.nodeType === 3 ? xm(t, r.parentNode) : "contains" in t ? t.contains(r) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(r) & 16) : !1 : !1;
  }
  function wm(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var r = fl(t.document); r instanceof t.HTMLIFrameElement; ) {
      try {
        var s = typeof r.contentWindow.location.href == "string";
      } catch {
        s = !1;
      }
      if (s) t = r.contentWindow;
      else break;
      r = fl(t.document);
    }
    return r;
  }
  function af(t) {
    var r = t && t.nodeName && t.nodeName.toLowerCase();
    return r && (r === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || r === "textarea" || t.contentEditable === "true");
  }
  var C2 = Nr && "documentMode" in document && 11 >= document.documentMode, Ci = null, sf = null, Rs = null, of = !1;
  function Em(t, r, s) {
    var l = s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
    of || Ci == null || Ci !== fl(l) || (l = Ci, "selectionStart" in l && af(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Rs && js(Rs, l) || (Rs = l, l = ru(sf, "onSelect"), 0 < l.length && (r = new gl(
      "onSelect",
      "select",
      null,
      r,
      s
    ), t.push({ event: r, listeners: l }), r.target = Ci)));
  }
  function La(t, r) {
    var s = {};
    return s[t.toLowerCase()] = r.toLowerCase(), s["Webkit" + t] = "webkit" + r, s["Moz" + t] = "moz" + r, s;
  }
  var Ai = {
    animationend: La("Animation", "AnimationEnd"),
    animationiteration: La("Animation", "AnimationIteration"),
    animationstart: La("Animation", "AnimationStart"),
    transitionrun: La("Transition", "TransitionRun"),
    transitionstart: La("Transition", "TransitionStart"),
    transitioncancel: La("Transition", "TransitionCancel"),
    transitionend: La("Transition", "TransitionEnd")
  }, lf = {}, Cm = {};
  Nr && (Cm = document.createElement("div").style, "AnimationEvent" in window || (delete Ai.animationend.animation, delete Ai.animationiteration.animation, delete Ai.animationstart.animation), "TransitionEvent" in window || delete Ai.transitionend.transition);
  function Ia(t) {
    if (lf[t]) return lf[t];
    if (!Ai[t]) return t;
    var r = Ai[t], s;
    for (s in r)
      if (r.hasOwnProperty(s) && s in Cm)
        return lf[t] = r[s];
    return t;
  }
  var Am = Ia("animationend"), Nm = Ia("animationiteration"), Tm = Ia("animationstart"), A2 = Ia("transitionrun"), N2 = Ia("transitionstart"), T2 = Ia("transitioncancel"), Om = Ia("transitionend"), Dm = /* @__PURE__ */ new Map(), uf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  uf.push("scrollEnd");
  function er(t, r) {
    Dm.set(t, r), Ra(r, [t]);
  }
  var km = /* @__PURE__ */ new WeakMap();
  function Un(t, r) {
    if (typeof t == "object" && t !== null) {
      var s = km.get(t);
      return s !== void 0 ? s : (r = {
        value: t,
        source: r,
        stack: Yp(r)
      }, km.set(t, r), r);
    }
    return {
      value: t,
      source: r,
      stack: Yp(r)
    };
  }
  var Fn = [], Ni = 0, cf = 0;
  function _l() {
    for (var t = Ni, r = cf = Ni = 0; r < t; ) {
      var s = Fn[r];
      Fn[r++] = null;
      var l = Fn[r];
      Fn[r++] = null;
      var h = Fn[r];
      Fn[r++] = null;
      var _ = Fn[r];
      if (Fn[r++] = null, l !== null && h !== null) {
        var C = l.pending;
        C === null ? h.next = h : (h.next = C.next, C.next = h), l.pending = h;
      }
      _ !== 0 && Mm(s, h, _);
    }
  }
  function bl(t, r, s, l) {
    Fn[Ni++] = t, Fn[Ni++] = r, Fn[Ni++] = s, Fn[Ni++] = l, cf |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function ff(t, r, s, l) {
    return bl(t, r, s, l), Sl(t);
  }
  function Ti(t, r) {
    return bl(t, null, null, r), Sl(t);
  }
  function Mm(t, r, s) {
    t.lanes |= s;
    var l = t.alternate;
    l !== null && (l.lanes |= s);
    for (var h = !1, _ = t.return; _ !== null; )
      _.childLanes |= s, l = _.alternate, l !== null && (l.childLanes |= s), _.tag === 22 && (t = _.stateNode, t === null || t._visibility & 1 || (h = !0)), t = _, _ = _.return;
    return t.tag === 3 ? (_ = t.stateNode, h && r !== null && (h = 31 - Vt(s), t = _.hiddenUpdates, l = t[h], l === null ? t[h] = [r] : l.push(r), r.lane = s | 536870912), _) : null;
  }
  function Sl(t) {
    if (50 < io)
      throw io = 0, vd = null, Error(i(185));
    for (var r = t.return; r !== null; )
      t = r, r = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Oi = {};
  function O2(t, r, s, l) {
    this.tag = t, this.key = s, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = r, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function En(t, r, s, l) {
    return new O2(t, r, s, l);
  }
  function df(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Tr(t, r) {
    var s = t.alternate;
    return s === null ? (s = En(
      t.tag,
      r,
      t.key,
      t.mode
    ), s.elementType = t.elementType, s.type = t.type, s.stateNode = t.stateNode, s.alternate = t, t.alternate = s) : (s.pendingProps = r, s.type = t.type, s.flags = 0, s.subtreeFlags = 0, s.deletions = null), s.flags = t.flags & 65011712, s.childLanes = t.childLanes, s.lanes = t.lanes, s.child = t.child, s.memoizedProps = t.memoizedProps, s.memoizedState = t.memoizedState, s.updateQueue = t.updateQueue, r = t.dependencies, s.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }, s.sibling = t.sibling, s.index = t.index, s.ref = t.ref, s.refCleanup = t.refCleanup, s;
  }
  function jm(t, r) {
    t.flags &= 65011714;
    var s = t.alternate;
    return s === null ? (t.childLanes = 0, t.lanes = r, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = s.childLanes, t.lanes = s.lanes, t.child = s.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = s.memoizedProps, t.memoizedState = s.memoizedState, t.updateQueue = s.updateQueue, t.type = s.type, r = s.dependencies, t.dependencies = r === null ? null : {
      lanes: r.lanes,
      firstContext: r.firstContext
    }), t;
  }
  function xl(t, r, s, l, h, _) {
    var C = 0;
    if (l = t, typeof t == "function") df(t) && (C = 1);
    else if (typeof t == "string")
      C = kS(
        t,
        s,
        oe.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      e: switch (t) {
        case Q:
          return t = En(31, s, r, h), t.elementType = Q, t.lanes = _, t;
        case p:
          return Pa(s.children, h, _, r);
        case S:
          C = 8, h |= 24;
          break;
        case w:
          return t = En(12, s, r, h | 2), t.elementType = w, t.lanes = _, t;
        case N:
          return t = En(13, s, r, h), t.elementType = N, t.lanes = _, t;
        case k:
          return t = En(19, s, r, h), t.elementType = k, t.lanes = _, t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case T:
              case D:
                C = 10;
                break e;
              case A:
                C = 9;
                break e;
              case E:
                C = 11;
                break e;
              case M:
                C = 14;
                break e;
              case P:
                C = 16, l = null;
                break e;
            }
          C = 29, s = Error(
            i(130, t === null ? "null" : typeof t, "")
          ), l = null;
      }
    return r = En(C, s, r, h), r.elementType = t, r.type = l, r.lanes = _, r;
  }
  function Pa(t, r, s, l) {
    return t = En(7, t, l, r), t.lanes = s, t;
  }
  function hf(t, r, s) {
    return t = En(6, t, null, r), t.lanes = s, t;
  }
  function pf(t, r, s) {
    return r = En(
      4,
      t.children !== null ? t.children : [],
      t.key,
      r
    ), r.lanes = s, r.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, r;
  }
  var Di = [], ki = 0, wl = null, El = 0, Hn = [], qn = 0, Ba = null, Or = 1, Dr = "";
  function Ua(t, r) {
    Di[ki++] = El, Di[ki++] = wl, wl = t, El = r;
  }
  function Rm(t, r, s) {
    Hn[qn++] = Or, Hn[qn++] = Dr, Hn[qn++] = Ba, Ba = t;
    var l = Or;
    t = Dr;
    var h = 32 - Vt(l) - 1;
    l &= ~(1 << h), s += 1;
    var _ = 32 - Vt(r) + h;
    if (30 < _) {
      var C = h - h % 5;
      _ = (l & (1 << C) - 1).toString(32), l >>= C, h -= C, Or = 1 << 32 - Vt(r) + h | s << h | l, Dr = _ + t;
    } else
      Or = 1 << _ | s << h | l, Dr = t;
  }
  function mf(t) {
    t.return !== null && (Ua(t, 1), Rm(t, 1, 0));
  }
  function gf(t) {
    for (; t === wl; )
      wl = Di[--ki], Di[ki] = null, El = Di[--ki], Di[ki] = null;
    for (; t === Ba; )
      Ba = Hn[--qn], Hn[qn] = null, Dr = Hn[--qn], Hn[qn] = null, Or = Hn[--qn], Hn[qn] = null;
  }
  var on = null, bt = null, Je = !1, Fa = null, fr = !1, vf = Error(i(519));
  function Ha(t) {
    var r = Error(i(418, ""));
    throw Is(Un(r, t)), vf;
  }
  function zm(t) {
    var r = t.stateNode, s = t.type, l = t.memoizedProps;
    switch (r[q] = t, r[F] = l, s) {
      case "dialog":
        Fe("cancel", r), Fe("close", r);
        break;
      case "iframe":
      case "object":
      case "embed":
        Fe("load", r);
        break;
      case "video":
      case "audio":
        for (s = 0; s < oo.length; s++)
          Fe(oo[s], r);
        break;
      case "source":
        Fe("error", r);
        break;
      case "img":
      case "image":
      case "link":
        Fe("error", r), Fe("load", r);
        break;
      case "details":
        Fe("toggle", r);
        break;
      case "input":
        Fe("invalid", r), Qp(
          r,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        ), cl(r);
        break;
      case "select":
        Fe("invalid", r);
        break;
      case "textarea":
        Fe("invalid", r), Kp(r, l.value, l.defaultValue, l.children), cl(r);
    }
    s = l.children, typeof s != "string" && typeof s != "number" && typeof s != "bigint" || r.textContent === "" + s || l.suppressHydrationWarning === !0 || Kv(r.textContent, s) ? (l.popover != null && (Fe("beforetoggle", r), Fe("toggle", r)), l.onScroll != null && Fe("scroll", r), l.onScrollEnd != null && Fe("scrollend", r), l.onClick != null && (r.onclick = au), r = !0) : r = !1, r || Ha(t);
  }
  function Lm(t) {
    for (on = t.return; on; )
      switch (on.tag) {
        case 5:
        case 13:
          fr = !1;
          return;
        case 27:
        case 3:
          fr = !0;
          return;
        default:
          on = on.return;
      }
  }
  function zs(t) {
    if (t !== on) return !1;
    if (!Je) return Lm(t), Je = !0, !1;
    var r = t.tag, s;
    if ((s = r !== 3 && r !== 27) && ((s = r === 5) && (s = t.type, s = !(s !== "form" && s !== "button") || jd(t.type, t.memoizedProps)), s = !s), s && bt && Ha(t), Lm(t), r === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(i(317));
      e: {
        for (t = t.nextSibling, r = 0; t; ) {
          if (t.nodeType === 8)
            if (s = t.data, s === "/$") {
              if (r === 0) {
                bt = nr(t.nextSibling);
                break e;
              }
              r--;
            } else
              s !== "$" && s !== "$!" && s !== "$?" || r++;
          t = t.nextSibling;
        }
        bt = null;
      }
    } else
      r === 27 ? (r = bt, pa(t.type) ? (t = Id, Id = null, bt = t) : bt = r) : bt = on ? nr(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ls() {
    bt = on = null, Je = !1;
  }
  function Im() {
    var t = Fa;
    return t !== null && (mn === null ? mn = t : mn.push.apply(
      mn,
      t
    ), Fa = null), t;
  }
  function Is(t) {
    Fa === null ? Fa = [t] : Fa.push(t);
  }
  var yf = W(null), qa = null, kr = null;
  function Wr(t, r, s) {
    ie(yf, r._currentValue), r._currentValue = s;
  }
  function Mr(t) {
    t._currentValue = yf.current, se(yf);
  }
  function _f(t, r, s) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & r) !== r ? (t.childLanes |= r, l !== null && (l.childLanes |= r)) : l !== null && (l.childLanes & r) !== r && (l.childLanes |= r), t === s) break;
      t = t.return;
    }
  }
  function bf(t, r, s, l) {
    var h = t.child;
    for (h !== null && (h.return = t); h !== null; ) {
      var _ = h.dependencies;
      if (_ !== null) {
        var C = h.child;
        _ = _.firstContext;
        e: for (; _ !== null; ) {
          var O = _;
          _ = h;
          for (var R = 0; R < r.length; R++)
            if (O.context === r[R]) {
              _.lanes |= s, O = _.alternate, O !== null && (O.lanes |= s), _f(
                _.return,
                s,
                t
              ), l || (C = null);
              break e;
            }
          _ = O.next;
        }
      } else if (h.tag === 18) {
        if (C = h.return, C === null) throw Error(i(341));
        C.lanes |= s, _ = C.alternate, _ !== null && (_.lanes |= s), _f(C, s, t), C = null;
      } else C = h.child;
      if (C !== null) C.return = h;
      else
        for (C = h; C !== null; ) {
          if (C === t) {
            C = null;
            break;
          }
          if (h = C.sibling, h !== null) {
            h.return = C.return, C = h;
            break;
          }
          C = C.return;
        }
      h = C;
    }
  }
  function Ps(t, r, s, l) {
    t = null;
    for (var h = r, _ = !1; h !== null; ) {
      if (!_) {
        if ((h.flags & 524288) !== 0) _ = !0;
        else if ((h.flags & 262144) !== 0) break;
      }
      if (h.tag === 10) {
        var C = h.alternate;
        if (C === null) throw Error(i(387));
        if (C = C.memoizedProps, C !== null) {
          var O = h.type;
          wn(h.pendingProps.value, C.value) || (t !== null ? t.push(O) : t = [O]);
        }
      } else if (h === ge.current) {
        if (C = h.alternate, C === null) throw Error(i(387));
        C.memoizedState.memoizedState !== h.memoizedState.memoizedState && (t !== null ? t.push(po) : t = [po]);
      }
      h = h.return;
    }
    t !== null && bf(
      r,
      t,
      s,
      l
    ), r.flags |= 262144;
  }
  function Cl(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!wn(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Za(t) {
    qa = t, kr = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function tn(t) {
    return Pm(qa, t);
  }
  function Al(t, r) {
    return qa === null && Za(t), Pm(t, r);
  }
  function Pm(t, r) {
    var s = r._currentValue;
    if (r = { context: r, memoizedValue: s, next: null }, kr === null) {
      if (t === null) throw Error(i(308));
      kr = r, t.dependencies = { lanes: 0, firstContext: r }, t.flags |= 524288;
    } else kr = kr.next = r;
    return s;
  }
  var D2 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], r = this.signal = {
      aborted: !1,
      addEventListener: function(s, l) {
        t.push(l);
      }
    };
    this.abort = function() {
      r.aborted = !0, t.forEach(function(s) {
        return s();
      });
    };
  }, k2 = e.unstable_scheduleCallback, M2 = e.unstable_NormalPriority, Rt = {
    $$typeof: D,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Sf() {
    return {
      controller: new D2(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Bs(t) {
    t.refCount--, t.refCount === 0 && k2(M2, function() {
      t.controller.abort();
    });
  }
  var Us = null, xf = 0, Mi = 0, ji = null;
  function j2(t, r) {
    if (Us === null) {
      var s = Us = [];
      xf = 0, Mi = Ed(), ji = {
        status: "pending",
        value: void 0,
        then: function(l) {
          s.push(l);
        }
      };
    }
    return xf++, r.then(Bm, Bm), r;
  }
  function Bm() {
    if (--xf === 0 && Us !== null) {
      ji !== null && (ji.status = "fulfilled");
      var t = Us;
      Us = null, Mi = 0, ji = null;
      for (var r = 0; r < t.length; r++) (0, t[r])();
    }
  }
  function R2(t, r) {
    var s = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(h) {
        s.push(h);
      }
    };
    return t.then(
      function() {
        l.status = "fulfilled", l.value = r;
        for (var h = 0; h < s.length; h++) (0, s[h])(r);
      },
      function(h) {
        for (l.status = "rejected", l.reason = h, h = 0; h < s.length; h++)
          (0, s[h])(void 0);
      }
    ), l;
  }
  var Um = B.S;
  B.S = function(t, r) {
    typeof r == "object" && r !== null && typeof r.then == "function" && j2(t, r), Um !== null && Um(t, r);
  };
  var Ga = W(null);
  function wf() {
    var t = Ga.current;
    return t !== null ? t : ut.pooledCache;
  }
  function Nl(t, r) {
    r === null ? ie(Ga, Ga.current) : ie(Ga, r.pool);
  }
  function Fm() {
    var t = wf();
    return t === null ? null : { parent: Rt._currentValue, pool: t };
  }
  var Fs = Error(i(460)), Hm = Error(i(474)), Tl = Error(i(542)), Ef = { then: function() {
  } };
  function qm(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Ol() {
  }
  function Zm(t, r, s) {
    switch (s = t[s], s === void 0 ? t.push(r) : s !== r && (r.then(Ol, Ol), r = s), r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw t = r.reason, Vm(t), t;
      default:
        if (typeof r.status == "string") r.then(Ol, Ol);
        else {
          if (t = ut, t !== null && 100 < t.shellSuspendCounter)
            throw Error(i(482));
          t = r, t.status = "pending", t.then(
            function(l) {
              if (r.status === "pending") {
                var h = r;
                h.status = "fulfilled", h.value = l;
              }
            },
            function(l) {
              if (r.status === "pending") {
                var h = r;
                h.status = "rejected", h.reason = l;
              }
            }
          );
        }
        switch (r.status) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw t = r.reason, Vm(t), t;
        }
        throw Hs = r, Fs;
    }
  }
  var Hs = null;
  function Gm() {
    if (Hs === null) throw Error(i(459));
    var t = Hs;
    return Hs = null, t;
  }
  function Vm(t) {
    if (t === Fs || t === Tl)
      throw Error(i(483));
  }
  var ea = !1;
  function Cf(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Af(t, r) {
    t = t.updateQueue, r.updateQueue === t && (r.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function ta(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function na(t, r, s) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Ke & 2) !== 0) {
      var h = l.pending;
      return h === null ? r.next = r : (r.next = h.next, h.next = r), l.pending = r, r = Sl(t), Mm(t, null, s), r;
    }
    return bl(t, l, r, s), Sl(t);
  }
  function qs(t, r, s) {
    if (r = r.updateQueue, r !== null && (r = r.shared, (s & 4194048) !== 0)) {
      var l = r.lanes;
      l &= t.pendingLanes, s |= l, r.lanes = s, bs(t, s);
    }
  }
  function Nf(t, r) {
    var s = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, s === l)) {
      var h = null, _ = null;
      if (s = s.firstBaseUpdate, s !== null) {
        do {
          var C = {
            lane: s.lane,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          };
          _ === null ? h = _ = C : _ = _.next = C, s = s.next;
        } while (s !== null);
        _ === null ? h = _ = r : _ = _.next = r;
      } else h = _ = r;
      s = {
        baseState: l.baseState,
        firstBaseUpdate: h,
        lastBaseUpdate: _,
        shared: l.shared,
        callbacks: l.callbacks
      }, t.updateQueue = s;
      return;
    }
    t = s.lastBaseUpdate, t === null ? s.firstBaseUpdate = r : t.next = r, s.lastBaseUpdate = r;
  }
  var Tf = !1;
  function Zs() {
    if (Tf) {
      var t = ji;
      if (t !== null) throw t;
    }
  }
  function Gs(t, r, s, l) {
    Tf = !1;
    var h = t.updateQueue;
    ea = !1;
    var _ = h.firstBaseUpdate, C = h.lastBaseUpdate, O = h.shared.pending;
    if (O !== null) {
      h.shared.pending = null;
      var R = O, Z = R.next;
      R.next = null, C === null ? _ = Z : C.next = Z, C = R;
      var ee = t.alternate;
      ee !== null && (ee = ee.updateQueue, O = ee.lastBaseUpdate, O !== C && (O === null ? ee.firstBaseUpdate = Z : O.next = Z, ee.lastBaseUpdate = R));
    }
    if (_ !== null) {
      var re = h.baseState;
      C = 0, ee = Z = R = null, O = _;
      do {
        var V = O.lane & -536870913, $ = V !== O.lane;
        if ($ ? (Ge & V) === V : (l & V) === V) {
          V !== 0 && V === Mi && (Tf = !0), ee !== null && (ee = ee.next = {
            lane: 0,
            tag: O.tag,
            payload: O.payload,
            callback: null,
            next: null
          });
          e: {
            var Te = t, Ce = O;
            V = r;
            var at = s;
            switch (Ce.tag) {
              case 1:
                if (Te = Ce.payload, typeof Te == "function") {
                  re = Te.call(at, re, V);
                  break e;
                }
                re = Te;
                break e;
              case 3:
                Te.flags = Te.flags & -65537 | 128;
              case 0:
                if (Te = Ce.payload, V = typeof Te == "function" ? Te.call(at, re, V) : Te, V == null) break e;
                re = g({}, re, V);
                break e;
              case 2:
                ea = !0;
            }
          }
          V = O.callback, V !== null && (t.flags |= 64, $ && (t.flags |= 8192), $ = h.callbacks, $ === null ? h.callbacks = [V] : $.push(V));
        } else
          $ = {
            lane: V,
            tag: O.tag,
            payload: O.payload,
            callback: O.callback,
            next: null
          }, ee === null ? (Z = ee = $, R = re) : ee = ee.next = $, C |= V;
        if (O = O.next, O === null) {
          if (O = h.shared.pending, O === null)
            break;
          $ = O, O = $.next, $.next = null, h.lastBaseUpdate = $, h.shared.pending = null;
        }
      } while (!0);
      ee === null && (R = re), h.baseState = R, h.firstBaseUpdate = Z, h.lastBaseUpdate = ee, _ === null && (h.shared.lanes = 0), ca |= C, t.lanes = C, t.memoizedState = re;
    }
  }
  function Ym(t, r) {
    if (typeof t != "function")
      throw Error(i(191, t));
    t.call(r);
  }
  function $m(t, r) {
    var s = t.callbacks;
    if (s !== null)
      for (t.callbacks = null, t = 0; t < s.length; t++)
        Ym(s[t], r);
  }
  var Ri = W(null), Dl = W(0);
  function Xm(t, r) {
    t = Br, ie(Dl, t), ie(Ri, r), Br = t | r.baseLanes;
  }
  function Of() {
    ie(Dl, Br), ie(Ri, Ri.current);
  }
  function Df() {
    Br = Dl.current, se(Ri), se(Dl);
  }
  var ra = 0, ze = null, nt = null, Ot = null, kl = !1, zi = !1, Va = !1, Ml = 0, Vs = 0, Li = null, z2 = 0;
  function At() {
    throw Error(i(321));
  }
  function kf(t, r) {
    if (r === null) return !1;
    for (var s = 0; s < r.length && s < t.length; s++)
      if (!wn(t[s], r[s])) return !1;
    return !0;
  }
  function Mf(t, r, s, l, h, _) {
    return ra = _, ze = r, r.memoizedState = null, r.updateQueue = null, r.lanes = 0, B.H = t === null || t.memoizedState === null ? Mg : jg, Va = !1, _ = s(l, h), Va = !1, zi && (_ = Jm(
      r,
      s,
      l,
      h
    )), Qm(t), _;
  }
  function Qm(t) {
    B.H = Pl;
    var r = nt !== null && nt.next !== null;
    if (ra = 0, Ot = nt = ze = null, kl = !1, Vs = 0, Li = null, r) throw Error(i(300));
    t === null || Ft || (t = t.dependencies, t !== null && Cl(t) && (Ft = !0));
  }
  function Jm(t, r, s, l) {
    ze = t;
    var h = 0;
    do {
      if (zi && (Li = null), Vs = 0, zi = !1, 25 <= h) throw Error(i(301));
      if (h += 1, Ot = nt = null, t.updateQueue != null) {
        var _ = t.updateQueue;
        _.lastEffect = null, _.events = null, _.stores = null, _.memoCache != null && (_.memoCache.index = 0);
      }
      B.H = H2, _ = r(s, l);
    } while (zi);
    return _;
  }
  function L2() {
    var t = B.H, r = t.useState()[0];
    return r = typeof r.then == "function" ? Ys(r) : r, t = t.useState()[0], (nt !== null ? nt.memoizedState : null) !== t && (ze.flags |= 1024), r;
  }
  function jf() {
    var t = Ml !== 0;
    return Ml = 0, t;
  }
  function Rf(t, r, s) {
    r.updateQueue = t.updateQueue, r.flags &= -2053, t.lanes &= ~s;
  }
  function zf(t) {
    if (kl) {
      for (t = t.memoizedState; t !== null; ) {
        var r = t.queue;
        r !== null && (r.pending = null), t = t.next;
      }
      kl = !1;
    }
    ra = 0, Ot = nt = ze = null, zi = !1, Vs = Ml = 0, Li = null;
  }
  function hn() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ot === null ? ze.memoizedState = Ot = t : Ot = Ot.next = t, Ot;
  }
  function Dt() {
    if (nt === null) {
      var t = ze.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = nt.next;
    var r = Ot === null ? ze.memoizedState : Ot.next;
    if (r !== null)
      Ot = r, nt = t;
    else {
      if (t === null)
        throw ze.alternate === null ? Error(i(467)) : Error(i(310));
      nt = t, t = {
        memoizedState: nt.memoizedState,
        baseState: nt.baseState,
        baseQueue: nt.baseQueue,
        queue: nt.queue,
        next: null
      }, Ot === null ? ze.memoizedState = Ot = t : Ot = Ot.next = t;
    }
    return Ot;
  }
  function Lf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ys(t) {
    var r = Vs;
    return Vs += 1, Li === null && (Li = []), t = Zm(Li, t, r), r = ze, (Ot === null ? r.memoizedState : Ot.next) === null && (r = r.alternate, B.H = r === null || r.memoizedState === null ? Mg : jg), t;
  }
  function jl(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Ys(t);
      if (t.$$typeof === D) return tn(t);
    }
    throw Error(i(438, String(t)));
  }
  function If(t) {
    var r = null, s = ze.updateQueue;
    if (s !== null && (r = s.memoCache), r == null) {
      var l = ze.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (r = {
        data: l.data.map(function(h) {
          return h.slice();
        }),
        index: 0
      })));
    }
    if (r == null && (r = { data: [], index: 0 }), s === null && (s = Lf(), ze.updateQueue = s), s.memoCache = r, s = r.data[r.index], s === void 0)
      for (s = r.data[r.index] = Array(t), l = 0; l < t; l++)
        s[l] = L;
    return r.index++, s;
  }
  function jr(t, r) {
    return typeof r == "function" ? r(t) : r;
  }
  function Rl(t) {
    var r = Dt();
    return Pf(r, nt, t);
  }
  function Pf(t, r, s) {
    var l = t.queue;
    if (l === null) throw Error(i(311));
    l.lastRenderedReducer = s;
    var h = t.baseQueue, _ = l.pending;
    if (_ !== null) {
      if (h !== null) {
        var C = h.next;
        h.next = _.next, _.next = C;
      }
      r.baseQueue = h = _, l.pending = null;
    }
    if (_ = t.baseState, h === null) t.memoizedState = _;
    else {
      r = h.next;
      var O = C = null, R = null, Z = r, ee = !1;
      do {
        var re = Z.lane & -536870913;
        if (re !== Z.lane ? (Ge & re) === re : (ra & re) === re) {
          var V = Z.revertLane;
          if (V === 0)
            R !== null && (R = R.next = {
              lane: 0,
              revertLane: 0,
              action: Z.action,
              hasEagerState: Z.hasEagerState,
              eagerState: Z.eagerState,
              next: null
            }), re === Mi && (ee = !0);
          else if ((ra & V) === V) {
            Z = Z.next, V === Mi && (ee = !0);
            continue;
          } else
            re = {
              lane: 0,
              revertLane: Z.revertLane,
              action: Z.action,
              hasEagerState: Z.hasEagerState,
              eagerState: Z.eagerState,
              next: null
            }, R === null ? (O = R = re, C = _) : R = R.next = re, ze.lanes |= V, ca |= V;
          re = Z.action, Va && s(_, re), _ = Z.hasEagerState ? Z.eagerState : s(_, re);
        } else
          V = {
            lane: re,
            revertLane: Z.revertLane,
            action: Z.action,
            hasEagerState: Z.hasEagerState,
            eagerState: Z.eagerState,
            next: null
          }, R === null ? (O = R = V, C = _) : R = R.next = V, ze.lanes |= re, ca |= re;
        Z = Z.next;
      } while (Z !== null && Z !== r);
      if (R === null ? C = _ : R.next = O, !wn(_, t.memoizedState) && (Ft = !0, ee && (s = ji, s !== null)))
        throw s;
      t.memoizedState = _, t.baseState = C, t.baseQueue = R, l.lastRenderedState = _;
    }
    return h === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function Bf(t) {
    var r = Dt(), s = r.queue;
    if (s === null) throw Error(i(311));
    s.lastRenderedReducer = t;
    var l = s.dispatch, h = s.pending, _ = r.memoizedState;
    if (h !== null) {
      s.pending = null;
      var C = h = h.next;
      do
        _ = t(_, C.action), C = C.next;
      while (C !== h);
      wn(_, r.memoizedState) || (Ft = !0), r.memoizedState = _, r.baseQueue === null && (r.baseState = _), s.lastRenderedState = _;
    }
    return [_, l];
  }
  function Km(t, r, s) {
    var l = ze, h = Dt(), _ = Je;
    if (_) {
      if (s === void 0) throw Error(i(407));
      s = s();
    } else s = r();
    var C = !wn(
      (nt || h).memoizedState,
      s
    );
    C && (h.memoizedState = s, Ft = !0), h = h.queue;
    var O = tg.bind(null, l, h, t);
    if ($s(2048, 8, O, [t]), h.getSnapshot !== r || C || Ot !== null && Ot.memoizedState.tag & 1) {
      if (l.flags |= 2048, Ii(
        9,
        zl(),
        eg.bind(
          null,
          l,
          h,
          s,
          r
        ),
        null
      ), ut === null) throw Error(i(349));
      _ || (ra & 124) !== 0 || Wm(l, r, s);
    }
    return s;
  }
  function Wm(t, r, s) {
    t.flags |= 16384, t = { getSnapshot: r, value: s }, r = ze.updateQueue, r === null ? (r = Lf(), ze.updateQueue = r, r.stores = [t]) : (s = r.stores, s === null ? r.stores = [t] : s.push(t));
  }
  function eg(t, r, s, l) {
    r.value = s, r.getSnapshot = l, ng(r) && rg(t);
  }
  function tg(t, r, s) {
    return s(function() {
      ng(r) && rg(t);
    });
  }
  function ng(t) {
    var r = t.getSnapshot;
    t = t.value;
    try {
      var s = r();
      return !wn(t, s);
    } catch {
      return !0;
    }
  }
  function rg(t) {
    var r = Ti(t, 2);
    r !== null && On(r, t, 2);
  }
  function Uf(t) {
    var r = hn();
    if (typeof t == "function") {
      var s = t;
      if (t = s(), Va) {
        Ln(!0);
        try {
          s();
        } finally {
          Ln(!1);
        }
      }
    }
    return r.memoizedState = r.baseState = t, r.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: jr,
      lastRenderedState: t
    }, r;
  }
  function ag(t, r, s, l) {
    return t.baseState = s, Pf(
      t,
      nt,
      typeof l == "function" ? l : jr
    );
  }
  function I2(t, r, s, l, h) {
    if (Il(t)) throw Error(i(485));
    if (t = r.action, t !== null) {
      var _ = {
        payload: h,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(C) {
          _.listeners.push(C);
        }
      };
      B.T !== null ? s(!0) : _.isTransition = !1, l(_), s = r.pending, s === null ? (_.next = r.pending = _, ig(r, _)) : (_.next = s.next, r.pending = s.next = _);
    }
  }
  function ig(t, r) {
    var s = r.action, l = r.payload, h = t.state;
    if (r.isTransition) {
      var _ = B.T, C = {};
      B.T = C;
      try {
        var O = s(h, l), R = B.S;
        R !== null && R(C, O), sg(t, r, O);
      } catch (Z) {
        Ff(t, r, Z);
      } finally {
        B.T = _;
      }
    } else
      try {
        _ = s(h, l), sg(t, r, _);
      } catch (Z) {
        Ff(t, r, Z);
      }
  }
  function sg(t, r, s) {
    s !== null && typeof s == "object" && typeof s.then == "function" ? s.then(
      function(l) {
        og(t, r, l);
      },
      function(l) {
        return Ff(t, r, l);
      }
    ) : og(t, r, s);
  }
  function og(t, r, s) {
    r.status = "fulfilled", r.value = s, lg(r), t.state = s, r = t.pending, r !== null && (s = r.next, s === r ? t.pending = null : (s = s.next, r.next = s, ig(t, s)));
  }
  function Ff(t, r, s) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        r.status = "rejected", r.reason = s, lg(r), r = r.next;
      while (r !== l);
    }
    t.action = null;
  }
  function lg(t) {
    t = t.listeners;
    for (var r = 0; r < t.length; r++) (0, t[r])();
  }
  function ug(t, r) {
    return r;
  }
  function cg(t, r) {
    if (Je) {
      var s = ut.formState;
      if (s !== null) {
        e: {
          var l = ze;
          if (Je) {
            if (bt) {
              t: {
                for (var h = bt, _ = fr; h.nodeType !== 8; ) {
                  if (!_) {
                    h = null;
                    break t;
                  }
                  if (h = nr(
                    h.nextSibling
                  ), h === null) {
                    h = null;
                    break t;
                  }
                }
                _ = h.data, h = _ === "F!" || _ === "F" ? h : null;
              }
              if (h) {
                bt = nr(
                  h.nextSibling
                ), l = h.data === "F!";
                break e;
              }
            }
            Ha(l);
          }
          l = !1;
        }
        l && (r = s[0]);
      }
    }
    return s = hn(), s.memoizedState = s.baseState = r, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ug,
      lastRenderedState: r
    }, s.queue = l, s = Og.bind(
      null,
      ze,
      l
    ), l.dispatch = s, l = Uf(!1), _ = Vf.bind(
      null,
      ze,
      !1,
      l.queue
    ), l = hn(), h = {
      state: r,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = h, s = I2.bind(
      null,
      ze,
      h,
      _,
      s
    ), h.dispatch = s, l.memoizedState = t, [r, s, !1];
  }
  function fg(t) {
    var r = Dt();
    return dg(r, nt, t);
  }
  function dg(t, r, s) {
    if (r = Pf(
      t,
      r,
      ug
    )[0], t = Rl(jr)[0], typeof r == "object" && r !== null && typeof r.then == "function")
      try {
        var l = Ys(r);
      } catch (C) {
        throw C === Fs ? Tl : C;
      }
    else l = r;
    r = Dt();
    var h = r.queue, _ = h.dispatch;
    return s !== r.memoizedState && (ze.flags |= 2048, Ii(
      9,
      zl(),
      P2.bind(null, h, s),
      null
    )), [l, _, t];
  }
  function P2(t, r) {
    t.action = r;
  }
  function hg(t) {
    var r = Dt(), s = nt;
    if (s !== null)
      return dg(r, s, t);
    Dt(), r = r.memoizedState, s = Dt();
    var l = s.queue.dispatch;
    return s.memoizedState = t, [r, l, !1];
  }
  function Ii(t, r, s, l) {
    return t = { tag: t, create: s, deps: l, inst: r, next: null }, r = ze.updateQueue, r === null && (r = Lf(), ze.updateQueue = r), s = r.lastEffect, s === null ? r.lastEffect = t.next = t : (l = s.next, s.next = t, t.next = l, r.lastEffect = t), t;
  }
  function zl() {
    return { destroy: void 0, resource: void 0 };
  }
  function pg() {
    return Dt().memoizedState;
  }
  function Ll(t, r, s, l) {
    var h = hn();
    l = l === void 0 ? null : l, ze.flags |= t, h.memoizedState = Ii(
      1 | r,
      zl(),
      s,
      l
    );
  }
  function $s(t, r, s, l) {
    var h = Dt();
    l = l === void 0 ? null : l;
    var _ = h.memoizedState.inst;
    nt !== null && l !== null && kf(l, nt.memoizedState.deps) ? h.memoizedState = Ii(r, _, s, l) : (ze.flags |= t, h.memoizedState = Ii(
      1 | r,
      _,
      s,
      l
    ));
  }
  function mg(t, r) {
    Ll(8390656, 8, t, r);
  }
  function gg(t, r) {
    $s(2048, 8, t, r);
  }
  function vg(t, r) {
    return $s(4, 2, t, r);
  }
  function yg(t, r) {
    return $s(4, 4, t, r);
  }
  function _g(t, r) {
    if (typeof r == "function") {
      t = t();
      var s = r(t);
      return function() {
        typeof s == "function" ? s() : r(null);
      };
    }
    if (r != null)
      return t = t(), r.current = t, function() {
        r.current = null;
      };
  }
  function bg(t, r, s) {
    s = s != null ? s.concat([t]) : null, $s(4, 4, _g.bind(null, r, t), s);
  }
  function Hf() {
  }
  function Sg(t, r) {
    var s = Dt();
    r = r === void 0 ? null : r;
    var l = s.memoizedState;
    return r !== null && kf(r, l[1]) ? l[0] : (s.memoizedState = [t, r], t);
  }
  function xg(t, r) {
    var s = Dt();
    r = r === void 0 ? null : r;
    var l = s.memoizedState;
    if (r !== null && kf(r, l[1]))
      return l[0];
    if (l = t(), Va) {
      Ln(!0);
      try {
        t();
      } finally {
        Ln(!1);
      }
    }
    return s.memoizedState = [l, r], l;
  }
  function qf(t, r, s) {
    return s === void 0 || (ra & 1073741824) !== 0 ? t.memoizedState = r : (t.memoizedState = s, t = Cv(), ze.lanes |= t, ca |= t, s);
  }
  function wg(t, r, s, l) {
    return wn(s, r) ? s : Ri.current !== null ? (t = qf(t, s, l), wn(t, r) || (Ft = !0), t) : (ra & 42) === 0 ? (Ft = !0, t.memoizedState = s) : (t = Cv(), ze.lanes |= t, ca |= t, r);
  }
  function Eg(t, r, s, l, h) {
    var _ = ne.p;
    ne.p = _ !== 0 && 8 > _ ? _ : 8;
    var C = B.T, O = {};
    B.T = O, Vf(t, !1, r, s);
    try {
      var R = h(), Z = B.S;
      if (Z !== null && Z(O, R), R !== null && typeof R == "object" && typeof R.then == "function") {
        var ee = R2(
          R,
          l
        );
        Xs(
          t,
          r,
          ee,
          Tn(t)
        );
      } else
        Xs(
          t,
          r,
          l,
          Tn(t)
        );
    } catch (re) {
      Xs(
        t,
        r,
        { then: function() {
        }, status: "rejected", reason: re },
        Tn()
      );
    } finally {
      ne.p = _, B.T = C;
    }
  }
  function B2() {
  }
  function Zf(t, r, s, l) {
    if (t.tag !== 5) throw Error(i(476));
    var h = Cg(t).queue;
    Eg(
      t,
      h,
      r,
      he,
      s === null ? B2 : function() {
        return Ag(t), s(l);
      }
    );
  }
  function Cg(t) {
    var r = t.memoizedState;
    if (r !== null) return r;
    r = {
      memoizedState: he,
      baseState: he,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jr,
        lastRenderedState: he
      },
      next: null
    };
    var s = {};
    return r.next = {
      memoizedState: s,
      baseState: s,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jr,
        lastRenderedState: s
      },
      next: null
    }, t.memoizedState = r, t = t.alternate, t !== null && (t.memoizedState = r), r;
  }
  function Ag(t) {
    var r = Cg(t).next.queue;
    Xs(t, r, {}, Tn());
  }
  function Gf() {
    return tn(po);
  }
  function Ng() {
    return Dt().memoizedState;
  }
  function Tg() {
    return Dt().memoizedState;
  }
  function U2(t) {
    for (var r = t.return; r !== null; ) {
      switch (r.tag) {
        case 24:
        case 3:
          var s = Tn();
          t = ta(s);
          var l = na(r, t, s);
          l !== null && (On(l, r, s), qs(l, r, s)), r = { cache: Sf() }, t.payload = r;
          return;
      }
      r = r.return;
    }
  }
  function F2(t, r, s) {
    var l = Tn();
    s = {
      lane: l,
      revertLane: 0,
      action: s,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Il(t) ? Dg(r, s) : (s = ff(t, r, s, l), s !== null && (On(s, t, l), kg(s, r, l)));
  }
  function Og(t, r, s) {
    var l = Tn();
    Xs(t, r, s, l);
  }
  function Xs(t, r, s, l) {
    var h = {
      lane: l,
      revertLane: 0,
      action: s,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Il(t)) Dg(r, h);
    else {
      var _ = t.alternate;
      if (t.lanes === 0 && (_ === null || _.lanes === 0) && (_ = r.lastRenderedReducer, _ !== null))
        try {
          var C = r.lastRenderedState, O = _(C, s);
          if (h.hasEagerState = !0, h.eagerState = O, wn(O, C))
            return bl(t, r, h, 0), ut === null && _l(), !1;
        } catch {
        } finally {
        }
      if (s = ff(t, r, h, l), s !== null)
        return On(s, t, l), kg(s, r, l), !0;
    }
    return !1;
  }
  function Vf(t, r, s, l) {
    if (l = {
      lane: 2,
      revertLane: Ed(),
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Il(t)) {
      if (r) throw Error(i(479));
    } else
      r = ff(
        t,
        s,
        l,
        2
      ), r !== null && On(r, t, 2);
  }
  function Il(t) {
    var r = t.alternate;
    return t === ze || r !== null && r === ze;
  }
  function Dg(t, r) {
    zi = kl = !0;
    var s = t.pending;
    s === null ? r.next = r : (r.next = s.next, s.next = r), t.pending = r;
  }
  function kg(t, r, s) {
    if ((s & 4194048) !== 0) {
      var l = r.lanes;
      l &= t.pendingLanes, s |= l, r.lanes = s, bs(t, s);
    }
  }
  var Pl = {
    readContext: tn,
    use: jl,
    useCallback: At,
    useContext: At,
    useEffect: At,
    useImperativeHandle: At,
    useLayoutEffect: At,
    useInsertionEffect: At,
    useMemo: At,
    useReducer: At,
    useRef: At,
    useState: At,
    useDebugValue: At,
    useDeferredValue: At,
    useTransition: At,
    useSyncExternalStore: At,
    useId: At,
    useHostTransitionStatus: At,
    useFormState: At,
    useActionState: At,
    useOptimistic: At,
    useMemoCache: At,
    useCacheRefresh: At
  }, Mg = {
    readContext: tn,
    use: jl,
    useCallback: function(t, r) {
      return hn().memoizedState = [
        t,
        r === void 0 ? null : r
      ], t;
    },
    useContext: tn,
    useEffect: mg,
    useImperativeHandle: function(t, r, s) {
      s = s != null ? s.concat([t]) : null, Ll(
        4194308,
        4,
        _g.bind(null, r, t),
        s
      );
    },
    useLayoutEffect: function(t, r) {
      return Ll(4194308, 4, t, r);
    },
    useInsertionEffect: function(t, r) {
      Ll(4, 2, t, r);
    },
    useMemo: function(t, r) {
      var s = hn();
      r = r === void 0 ? null : r;
      var l = t();
      if (Va) {
        Ln(!0);
        try {
          t();
        } finally {
          Ln(!1);
        }
      }
      return s.memoizedState = [l, r], l;
    },
    useReducer: function(t, r, s) {
      var l = hn();
      if (s !== void 0) {
        var h = s(r);
        if (Va) {
          Ln(!0);
          try {
            s(r);
          } finally {
            Ln(!1);
          }
        }
      } else h = r;
      return l.memoizedState = l.baseState = h, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: h
      }, l.queue = t, t = t.dispatch = F2.bind(
        null,
        ze,
        t
      ), [l.memoizedState, t];
    },
    useRef: function(t) {
      var r = hn();
      return t = { current: t }, r.memoizedState = t;
    },
    useState: function(t) {
      t = Uf(t);
      var r = t.queue, s = Og.bind(null, ze, r);
      return r.dispatch = s, [t.memoizedState, s];
    },
    useDebugValue: Hf,
    useDeferredValue: function(t, r) {
      var s = hn();
      return qf(s, t, r);
    },
    useTransition: function() {
      var t = Uf(!1);
      return t = Eg.bind(
        null,
        ze,
        t.queue,
        !0,
        !1
      ), hn().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, r, s) {
      var l = ze, h = hn();
      if (Je) {
        if (s === void 0)
          throw Error(i(407));
        s = s();
      } else {
        if (s = r(), ut === null)
          throw Error(i(349));
        (Ge & 124) !== 0 || Wm(l, r, s);
      }
      h.memoizedState = s;
      var _ = { value: s, getSnapshot: r };
      return h.queue = _, mg(tg.bind(null, l, _, t), [
        t
      ]), l.flags |= 2048, Ii(
        9,
        zl(),
        eg.bind(
          null,
          l,
          _,
          s,
          r
        ),
        null
      ), s;
    },
    useId: function() {
      var t = hn(), r = ut.identifierPrefix;
      if (Je) {
        var s = Dr, l = Or;
        s = (l & ~(1 << 32 - Vt(l) - 1)).toString(32) + s, r = "«" + r + "R" + s, s = Ml++, 0 < s && (r += "H" + s.toString(32)), r += "»";
      } else
        s = z2++, r = "«" + r + "r" + s.toString(32) + "»";
      return t.memoizedState = r;
    },
    useHostTransitionStatus: Gf,
    useFormState: cg,
    useActionState: cg,
    useOptimistic: function(t) {
      var r = hn();
      r.memoizedState = r.baseState = t;
      var s = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return r.queue = s, r = Vf.bind(
        null,
        ze,
        !0,
        s
      ), s.dispatch = r, [t, r];
    },
    useMemoCache: If,
    useCacheRefresh: function() {
      return hn().memoizedState = U2.bind(
        null,
        ze
      );
    }
  }, jg = {
    readContext: tn,
    use: jl,
    useCallback: Sg,
    useContext: tn,
    useEffect: gg,
    useImperativeHandle: bg,
    useInsertionEffect: vg,
    useLayoutEffect: yg,
    useMemo: xg,
    useReducer: Rl,
    useRef: pg,
    useState: function() {
      return Rl(jr);
    },
    useDebugValue: Hf,
    useDeferredValue: function(t, r) {
      var s = Dt();
      return wg(
        s,
        nt.memoizedState,
        t,
        r
      );
    },
    useTransition: function() {
      var t = Rl(jr)[0], r = Dt().memoizedState;
      return [
        typeof t == "boolean" ? t : Ys(t),
        r
      ];
    },
    useSyncExternalStore: Km,
    useId: Ng,
    useHostTransitionStatus: Gf,
    useFormState: fg,
    useActionState: fg,
    useOptimistic: function(t, r) {
      var s = Dt();
      return ag(s, nt, t, r);
    },
    useMemoCache: If,
    useCacheRefresh: Tg
  }, H2 = {
    readContext: tn,
    use: jl,
    useCallback: Sg,
    useContext: tn,
    useEffect: gg,
    useImperativeHandle: bg,
    useInsertionEffect: vg,
    useLayoutEffect: yg,
    useMemo: xg,
    useReducer: Bf,
    useRef: pg,
    useState: function() {
      return Bf(jr);
    },
    useDebugValue: Hf,
    useDeferredValue: function(t, r) {
      var s = Dt();
      return nt === null ? qf(s, t, r) : wg(
        s,
        nt.memoizedState,
        t,
        r
      );
    },
    useTransition: function() {
      var t = Bf(jr)[0], r = Dt().memoizedState;
      return [
        typeof t == "boolean" ? t : Ys(t),
        r
      ];
    },
    useSyncExternalStore: Km,
    useId: Ng,
    useHostTransitionStatus: Gf,
    useFormState: hg,
    useActionState: hg,
    useOptimistic: function(t, r) {
      var s = Dt();
      return nt !== null ? ag(s, nt, t, r) : (s.baseState = t, [t, s.queue.dispatch]);
    },
    useMemoCache: If,
    useCacheRefresh: Tg
  }, Pi = null, Qs = 0;
  function Bl(t) {
    var r = Qs;
    return Qs += 1, Pi === null && (Pi = []), Zm(Pi, t, r);
  }
  function Js(t, r) {
    r = r.props.ref, t.ref = r !== void 0 ? r : null;
  }
  function Ul(t, r) {
    throw r.$$typeof === b ? Error(i(525)) : (t = Object.prototype.toString.call(r), Error(
      i(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : t
      )
    ));
  }
  function Rg(t) {
    var r = t._init;
    return r(t._payload);
  }
  function zg(t) {
    function r(U, I) {
      if (t) {
        var H = U.deletions;
        H === null ? (U.deletions = [I], U.flags |= 16) : H.push(I);
      }
    }
    function s(U, I) {
      if (!t) return null;
      for (; I !== null; )
        r(U, I), I = I.sibling;
      return null;
    }
    function l(U) {
      for (var I = /* @__PURE__ */ new Map(); U !== null; )
        U.key !== null ? I.set(U.key, U) : I.set(U.index, U), U = U.sibling;
      return I;
    }
    function h(U, I) {
      return U = Tr(U, I), U.index = 0, U.sibling = null, U;
    }
    function _(U, I, H) {
      return U.index = H, t ? (H = U.alternate, H !== null ? (H = H.index, H < I ? (U.flags |= 67108866, I) : H) : (U.flags |= 67108866, I)) : (U.flags |= 1048576, I);
    }
    function C(U) {
      return t && U.alternate === null && (U.flags |= 67108866), U;
    }
    function O(U, I, H, te) {
      return I === null || I.tag !== 6 ? (I = hf(H, U.mode, te), I.return = U, I) : (I = h(I, H), I.return = U, I);
    }
    function R(U, I, H, te) {
      var ye = H.type;
      return ye === p ? ee(
        U,
        I,
        H.props.children,
        te,
        H.key
      ) : I !== null && (I.elementType === ye || typeof ye == "object" && ye !== null && ye.$$typeof === P && Rg(ye) === I.type) ? (I = h(I, H.props), Js(I, H), I.return = U, I) : (I = xl(
        H.type,
        H.key,
        H.props,
        null,
        U.mode,
        te
      ), Js(I, H), I.return = U, I);
    }
    function Z(U, I, H, te) {
      return I === null || I.tag !== 4 || I.stateNode.containerInfo !== H.containerInfo || I.stateNode.implementation !== H.implementation ? (I = pf(H, U.mode, te), I.return = U, I) : (I = h(I, H.children || []), I.return = U, I);
    }
    function ee(U, I, H, te, ye) {
      return I === null || I.tag !== 7 ? (I = Pa(
        H,
        U.mode,
        te,
        ye
      ), I.return = U, I) : (I = h(I, H), I.return = U, I);
    }
    function re(U, I, H) {
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return I = hf(
          "" + I,
          U.mode,
          H
        ), I.return = U, I;
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case y:
            return H = xl(
              I.type,
              I.key,
              I.props,
              null,
              U.mode,
              H
            ), Js(H, I), H.return = U, H;
          case v:
            return I = pf(
              I,
              U.mode,
              H
            ), I.return = U, I;
          case P:
            var te = I._init;
            return I = te(I._payload), re(U, I, H);
        }
        if (pe(I) || X(I))
          return I = Pa(
            I,
            U.mode,
            H,
            null
          ), I.return = U, I;
        if (typeof I.then == "function")
          return re(U, Bl(I), H);
        if (I.$$typeof === D)
          return re(
            U,
            Al(U, I),
            H
          );
        Ul(U, I);
      }
      return null;
    }
    function V(U, I, H, te) {
      var ye = I !== null ? I.key : null;
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return ye !== null ? null : O(U, I, "" + H, te);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case y:
            return H.key === ye ? R(U, I, H, te) : null;
          case v:
            return H.key === ye ? Z(U, I, H, te) : null;
          case P:
            return ye = H._init, H = ye(H._payload), V(U, I, H, te);
        }
        if (pe(H) || X(H))
          return ye !== null ? null : ee(U, I, H, te, null);
        if (typeof H.then == "function")
          return V(
            U,
            I,
            Bl(H),
            te
          );
        if (H.$$typeof === D)
          return V(
            U,
            I,
            Al(U, H),
            te
          );
        Ul(U, H);
      }
      return null;
    }
    function $(U, I, H, te, ye) {
      if (typeof te == "string" && te !== "" || typeof te == "number" || typeof te == "bigint")
        return U = U.get(H) || null, O(I, U, "" + te, ye);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case y:
            return U = U.get(
              te.key === null ? H : te.key
            ) || null, R(I, U, te, ye);
          case v:
            return U = U.get(
              te.key === null ? H : te.key
            ) || null, Z(I, U, te, ye);
          case P:
            var Ie = te._init;
            return te = Ie(te._payload), $(
              U,
              I,
              H,
              te,
              ye
            );
        }
        if (pe(te) || X(te))
          return U = U.get(H) || null, ee(I, U, te, ye, null);
        if (typeof te.then == "function")
          return $(
            U,
            I,
            H,
            Bl(te),
            ye
          );
        if (te.$$typeof === D)
          return $(
            U,
            I,
            H,
            Al(I, te),
            ye
          );
        Ul(I, te);
      }
      return null;
    }
    function Te(U, I, H, te) {
      for (var ye = null, Ie = null, xe = I, Ne = I = 0, qt = null; xe !== null && Ne < H.length; Ne++) {
        xe.index > Ne ? (qt = xe, xe = null) : qt = xe.sibling;
        var $e = V(
          U,
          xe,
          H[Ne],
          te
        );
        if ($e === null) {
          xe === null && (xe = qt);
          break;
        }
        t && xe && $e.alternate === null && r(U, xe), I = _($e, I, Ne), Ie === null ? ye = $e : Ie.sibling = $e, Ie = $e, xe = qt;
      }
      if (Ne === H.length)
        return s(U, xe), Je && Ua(U, Ne), ye;
      if (xe === null) {
        for (; Ne < H.length; Ne++)
          xe = re(U, H[Ne], te), xe !== null && (I = _(
            xe,
            I,
            Ne
          ), Ie === null ? ye = xe : Ie.sibling = xe, Ie = xe);
        return Je && Ua(U, Ne), ye;
      }
      for (xe = l(xe); Ne < H.length; Ne++)
        qt = $(
          xe,
          U,
          Ne,
          H[Ne],
          te
        ), qt !== null && (t && qt.alternate !== null && xe.delete(
          qt.key === null ? Ne : qt.key
        ), I = _(
          qt,
          I,
          Ne
        ), Ie === null ? ye = qt : Ie.sibling = qt, Ie = qt);
      return t && xe.forEach(function(_a) {
        return r(U, _a);
      }), Je && Ua(U, Ne), ye;
    }
    function Ce(U, I, H, te) {
      if (H == null) throw Error(i(151));
      for (var ye = null, Ie = null, xe = I, Ne = I = 0, qt = null, $e = H.next(); xe !== null && !$e.done; Ne++, $e = H.next()) {
        xe.index > Ne ? (qt = xe, xe = null) : qt = xe.sibling;
        var _a = V(U, xe, $e.value, te);
        if (_a === null) {
          xe === null && (xe = qt);
          break;
        }
        t && xe && _a.alternate === null && r(U, xe), I = _(_a, I, Ne), Ie === null ? ye = _a : Ie.sibling = _a, Ie = _a, xe = qt;
      }
      if ($e.done)
        return s(U, xe), Je && Ua(U, Ne), ye;
      if (xe === null) {
        for (; !$e.done; Ne++, $e = H.next())
          $e = re(U, $e.value, te), $e !== null && (I = _($e, I, Ne), Ie === null ? ye = $e : Ie.sibling = $e, Ie = $e);
        return Je && Ua(U, Ne), ye;
      }
      for (xe = l(xe); !$e.done; Ne++, $e = H.next())
        $e = $(xe, U, Ne, $e.value, te), $e !== null && (t && $e.alternate !== null && xe.delete($e.key === null ? Ne : $e.key), I = _($e, I, Ne), Ie === null ? ye = $e : Ie.sibling = $e, Ie = $e);
      return t && xe.forEach(function(qS) {
        return r(U, qS);
      }), Je && Ua(U, Ne), ye;
    }
    function at(U, I, H, te) {
      if (typeof H == "object" && H !== null && H.type === p && H.key === null && (H = H.props.children), typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case y:
            e: {
              for (var ye = H.key; I !== null; ) {
                if (I.key === ye) {
                  if (ye = H.type, ye === p) {
                    if (I.tag === 7) {
                      s(
                        U,
                        I.sibling
                      ), te = h(
                        I,
                        H.props.children
                      ), te.return = U, U = te;
                      break e;
                    }
                  } else if (I.elementType === ye || typeof ye == "object" && ye !== null && ye.$$typeof === P && Rg(ye) === I.type) {
                    s(
                      U,
                      I.sibling
                    ), te = h(I, H.props), Js(te, H), te.return = U, U = te;
                    break e;
                  }
                  s(U, I);
                  break;
                } else r(U, I);
                I = I.sibling;
              }
              H.type === p ? (te = Pa(
                H.props.children,
                U.mode,
                te,
                H.key
              ), te.return = U, U = te) : (te = xl(
                H.type,
                H.key,
                H.props,
                null,
                U.mode,
                te
              ), Js(te, H), te.return = U, U = te);
            }
            return C(U);
          case v:
            e: {
              for (ye = H.key; I !== null; ) {
                if (I.key === ye)
                  if (I.tag === 4 && I.stateNode.containerInfo === H.containerInfo && I.stateNode.implementation === H.implementation) {
                    s(
                      U,
                      I.sibling
                    ), te = h(I, H.children || []), te.return = U, U = te;
                    break e;
                  } else {
                    s(U, I);
                    break;
                  }
                else r(U, I);
                I = I.sibling;
              }
              te = pf(H, U.mode, te), te.return = U, U = te;
            }
            return C(U);
          case P:
            return ye = H._init, H = ye(H._payload), at(
              U,
              I,
              H,
              te
            );
        }
        if (pe(H))
          return Te(
            U,
            I,
            H,
            te
          );
        if (X(H)) {
          if (ye = X(H), typeof ye != "function") throw Error(i(150));
          return H = ye.call(H), Ce(
            U,
            I,
            H,
            te
          );
        }
        if (typeof H.then == "function")
          return at(
            U,
            I,
            Bl(H),
            te
          );
        if (H.$$typeof === D)
          return at(
            U,
            I,
            Al(U, H),
            te
          );
        Ul(U, H);
      }
      return typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint" ? (H = "" + H, I !== null && I.tag === 6 ? (s(U, I.sibling), te = h(I, H), te.return = U, U = te) : (s(U, I), te = hf(H, U.mode, te), te.return = U, U = te), C(U)) : s(U, I);
    }
    return function(U, I, H, te) {
      try {
        Qs = 0;
        var ye = at(
          U,
          I,
          H,
          te
        );
        return Pi = null, ye;
      } catch (xe) {
        if (xe === Fs || xe === Tl) throw xe;
        var Ie = En(29, xe, null, U.mode);
        return Ie.lanes = te, Ie.return = U, Ie;
      } finally {
      }
    };
  }
  var Bi = zg(!0), Lg = zg(!1), Zn = W(null), dr = null;
  function aa(t) {
    var r = t.alternate;
    ie(zt, zt.current & 1), ie(Zn, t), dr === null && (r === null || Ri.current !== null || r.memoizedState !== null) && (dr = t);
  }
  function Ig(t) {
    if (t.tag === 22) {
      if (ie(zt, zt.current), ie(Zn, t), dr === null) {
        var r = t.alternate;
        r !== null && r.memoizedState !== null && (dr = t);
      }
    } else ia();
  }
  function ia() {
    ie(zt, zt.current), ie(Zn, Zn.current);
  }
  function Rr(t) {
    se(Zn), dr === t && (dr = null), se(zt);
  }
  var zt = W(0);
  function Fl(t) {
    for (var r = t; r !== null; ) {
      if (r.tag === 13) {
        var s = r.memoizedState;
        if (s !== null && (s = s.dehydrated, s === null || s.data === "$?" || Ld(s)))
          return r;
      } else if (r.tag === 19 && r.memoizedProps.revealOrder !== void 0) {
        if ((r.flags & 128) !== 0) return r;
      } else if (r.child !== null) {
        r.child.return = r, r = r.child;
        continue;
      }
      if (r === t) break;
      for (; r.sibling === null; ) {
        if (r.return === null || r.return === t) return null;
        r = r.return;
      }
      r.sibling.return = r.return, r = r.sibling;
    }
    return null;
  }
  function Yf(t, r, s, l) {
    r = t.memoizedState, s = s(l, r), s = s == null ? r : g({}, r, s), t.memoizedState = s, t.lanes === 0 && (t.updateQueue.baseState = s);
  }
  var $f = {
    enqueueSetState: function(t, r, s) {
      t = t._reactInternals;
      var l = Tn(), h = ta(l);
      h.payload = r, s != null && (h.callback = s), r = na(t, h, l), r !== null && (On(r, t, l), qs(r, t, l));
    },
    enqueueReplaceState: function(t, r, s) {
      t = t._reactInternals;
      var l = Tn(), h = ta(l);
      h.tag = 1, h.payload = r, s != null && (h.callback = s), r = na(t, h, l), r !== null && (On(r, t, l), qs(r, t, l));
    },
    enqueueForceUpdate: function(t, r) {
      t = t._reactInternals;
      var s = Tn(), l = ta(s);
      l.tag = 2, r != null && (l.callback = r), r = na(t, l, s), r !== null && (On(r, t, s), qs(r, t, s));
    }
  };
  function Pg(t, r, s, l, h, _, C) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, _, C) : r.prototype && r.prototype.isPureReactComponent ? !js(s, l) || !js(h, _) : !0;
  }
  function Bg(t, r, s, l) {
    t = r.state, typeof r.componentWillReceiveProps == "function" && r.componentWillReceiveProps(s, l), typeof r.UNSAFE_componentWillReceiveProps == "function" && r.UNSAFE_componentWillReceiveProps(s, l), r.state !== t && $f.enqueueReplaceState(r, r.state, null);
  }
  function Ya(t, r) {
    var s = r;
    if ("ref" in r) {
      s = {};
      for (var l in r)
        l !== "ref" && (s[l] = r[l]);
    }
    if (t = t.defaultProps) {
      s === r && (s = g({}, s));
      for (var h in t)
        s[h] === void 0 && (s[h] = t[h]);
    }
    return s;
  }
  var Hl = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var r = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(r)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  };
  function Ug(t) {
    Hl(t);
  }
  function Fg(t) {
    console.error(t);
  }
  function Hg(t) {
    Hl(t);
  }
  function ql(t, r) {
    try {
      var s = t.onUncaughtError;
      s(r.value, { componentStack: r.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function qg(t, r, s) {
    try {
      var l = t.onCaughtError;
      l(s.value, {
        componentStack: s.stack,
        errorBoundary: r.tag === 1 ? r.stateNode : null
      });
    } catch (h) {
      setTimeout(function() {
        throw h;
      });
    }
  }
  function Xf(t, r, s) {
    return s = ta(s), s.tag = 3, s.payload = { element: null }, s.callback = function() {
      ql(t, r);
    }, s;
  }
  function Zg(t) {
    return t = ta(t), t.tag = 3, t;
  }
  function Gg(t, r, s, l) {
    var h = s.type.getDerivedStateFromError;
    if (typeof h == "function") {
      var _ = l.value;
      t.payload = function() {
        return h(_);
      }, t.callback = function() {
        qg(r, s, l);
      };
    }
    var C = s.stateNode;
    C !== null && typeof C.componentDidCatch == "function" && (t.callback = function() {
      qg(r, s, l), typeof h != "function" && (fa === null ? fa = /* @__PURE__ */ new Set([this]) : fa.add(this));
      var O = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: O !== null ? O : ""
      });
    });
  }
  function q2(t, r, s, l, h) {
    if (s.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (r = s.alternate, r !== null && Ps(
        r,
        s,
        h,
        !0
      ), s = Zn.current, s !== null) {
        switch (s.tag) {
          case 13:
            return dr === null ? _d() : s.alternate === null && St === 0 && (St = 3), s.flags &= -257, s.flags |= 65536, s.lanes = h, l === Ef ? s.flags |= 16384 : (r = s.updateQueue, r === null ? s.updateQueue = /* @__PURE__ */ new Set([l]) : r.add(l), Sd(t, l, h)), !1;
          case 22:
            return s.flags |= 65536, l === Ef ? s.flags |= 16384 : (r = s.updateQueue, r === null ? (r = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, s.updateQueue = r) : (s = r.retryQueue, s === null ? r.retryQueue = /* @__PURE__ */ new Set([l]) : s.add(l)), Sd(t, l, h)), !1;
        }
        throw Error(i(435, s.tag));
      }
      return Sd(t, l, h), _d(), !1;
    }
    if (Je)
      return r = Zn.current, r !== null ? ((r.flags & 65536) === 0 && (r.flags |= 256), r.flags |= 65536, r.lanes = h, l !== vf && (t = Error(i(422), { cause: l }), Is(Un(t, s)))) : (l !== vf && (r = Error(i(423), {
        cause: l
      }), Is(
        Un(r, s)
      )), t = t.current.alternate, t.flags |= 65536, h &= -h, t.lanes |= h, l = Un(l, s), h = Xf(
        t.stateNode,
        l,
        h
      ), Nf(t, h), St !== 4 && (St = 2)), !1;
    var _ = Error(i(520), { cause: l });
    if (_ = Un(_, s), ao === null ? ao = [_] : ao.push(_), St !== 4 && (St = 2), r === null) return !0;
    l = Un(l, s), s = r;
    do {
      switch (s.tag) {
        case 3:
          return s.flags |= 65536, t = h & -h, s.lanes |= t, t = Xf(s.stateNode, l, t), Nf(s, t), !1;
        case 1:
          if (r = s.type, _ = s.stateNode, (s.flags & 128) === 0 && (typeof r.getDerivedStateFromError == "function" || _ !== null && typeof _.componentDidCatch == "function" && (fa === null || !fa.has(_))))
            return s.flags |= 65536, h &= -h, s.lanes |= h, h = Zg(h), Gg(
              h,
              t,
              s,
              l
            ), Nf(s, h), !1;
      }
      s = s.return;
    } while (s !== null);
    return !1;
  }
  var Vg = Error(i(461)), Ft = !1;
  function $t(t, r, s, l) {
    r.child = t === null ? Lg(r, null, s, l) : Bi(
      r,
      t.child,
      s,
      l
    );
  }
  function Yg(t, r, s, l, h) {
    s = s.render;
    var _ = r.ref;
    if ("ref" in l) {
      var C = {};
      for (var O in l)
        O !== "ref" && (C[O] = l[O]);
    } else C = l;
    return Za(r), l = Mf(
      t,
      r,
      s,
      C,
      _,
      h
    ), O = jf(), t !== null && !Ft ? (Rf(t, r, h), zr(t, r, h)) : (Je && O && mf(r), r.flags |= 1, $t(t, r, l, h), r.child);
  }
  function $g(t, r, s, l, h) {
    if (t === null) {
      var _ = s.type;
      return typeof _ == "function" && !df(_) && _.defaultProps === void 0 && s.compare === null ? (r.tag = 15, r.type = _, Xg(
        t,
        r,
        _,
        l,
        h
      )) : (t = xl(
        s.type,
        null,
        l,
        r,
        r.mode,
        h
      ), t.ref = r.ref, t.return = r, r.child = t);
    }
    if (_ = t.child, !rd(t, h)) {
      var C = _.memoizedProps;
      if (s = s.compare, s = s !== null ? s : js, s(C, l) && t.ref === r.ref)
        return zr(t, r, h);
    }
    return r.flags |= 1, t = Tr(_, l), t.ref = r.ref, t.return = r, r.child = t;
  }
  function Xg(t, r, s, l, h) {
    if (t !== null) {
      var _ = t.memoizedProps;
      if (js(_, l) && t.ref === r.ref)
        if (Ft = !1, r.pendingProps = l = _, rd(t, h))
          (t.flags & 131072) !== 0 && (Ft = !0);
        else
          return r.lanes = t.lanes, zr(t, r, h);
    }
    return Qf(
      t,
      r,
      s,
      l,
      h
    );
  }
  function Qg(t, r, s) {
    var l = r.pendingProps, h = l.children, _ = t !== null ? t.memoizedState : null;
    if (l.mode === "hidden") {
      if ((r.flags & 128) !== 0) {
        if (l = _ !== null ? _.baseLanes | s : s, t !== null) {
          for (h = r.child = t.child, _ = 0; h !== null; )
            _ = _ | h.lanes | h.childLanes, h = h.sibling;
          r.childLanes = _ & ~l;
        } else r.childLanes = 0, r.child = null;
        return Jg(
          t,
          r,
          l,
          s
        );
      }
      if ((s & 536870912) !== 0)
        r.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Nl(
          r,
          _ !== null ? _.cachePool : null
        ), _ !== null ? Xm(r, _) : Of(), Ig(r);
      else
        return r.lanes = r.childLanes = 536870912, Jg(
          t,
          r,
          _ !== null ? _.baseLanes | s : s,
          s
        );
    } else
      _ !== null ? (Nl(r, _.cachePool), Xm(r, _), ia(), r.memoizedState = null) : (t !== null && Nl(r, null), Of(), ia());
    return $t(t, r, h, s), r.child;
  }
  function Jg(t, r, s, l) {
    var h = wf();
    return h = h === null ? null : { parent: Rt._currentValue, pool: h }, r.memoizedState = {
      baseLanes: s,
      cachePool: h
    }, t !== null && Nl(r, null), Of(), Ig(r), t !== null && Ps(t, r, l, !0), null;
  }
  function Zl(t, r) {
    var s = r.ref;
    if (s === null)
      t !== null && t.ref !== null && (r.flags |= 4194816);
    else {
      if (typeof s != "function" && typeof s != "object")
        throw Error(i(284));
      (t === null || t.ref !== s) && (r.flags |= 4194816);
    }
  }
  function Qf(t, r, s, l, h) {
    return Za(r), s = Mf(
      t,
      r,
      s,
      l,
      void 0,
      h
    ), l = jf(), t !== null && !Ft ? (Rf(t, r, h), zr(t, r, h)) : (Je && l && mf(r), r.flags |= 1, $t(t, r, s, h), r.child);
  }
  function Kg(t, r, s, l, h, _) {
    return Za(r), r.updateQueue = null, s = Jm(
      r,
      l,
      s,
      h
    ), Qm(t), l = jf(), t !== null && !Ft ? (Rf(t, r, _), zr(t, r, _)) : (Je && l && mf(r), r.flags |= 1, $t(t, r, s, _), r.child);
  }
  function Wg(t, r, s, l, h) {
    if (Za(r), r.stateNode === null) {
      var _ = Oi, C = s.contextType;
      typeof C == "object" && C !== null && (_ = tn(C)), _ = new s(l, _), r.memoizedState = _.state !== null && _.state !== void 0 ? _.state : null, _.updater = $f, r.stateNode = _, _._reactInternals = r, _ = r.stateNode, _.props = l, _.state = r.memoizedState, _.refs = {}, Cf(r), C = s.contextType, _.context = typeof C == "object" && C !== null ? tn(C) : Oi, _.state = r.memoizedState, C = s.getDerivedStateFromProps, typeof C == "function" && (Yf(
        r,
        s,
        C,
        l
      ), _.state = r.memoizedState), typeof s.getDerivedStateFromProps == "function" || typeof _.getSnapshotBeforeUpdate == "function" || typeof _.UNSAFE_componentWillMount != "function" && typeof _.componentWillMount != "function" || (C = _.state, typeof _.componentWillMount == "function" && _.componentWillMount(), typeof _.UNSAFE_componentWillMount == "function" && _.UNSAFE_componentWillMount(), C !== _.state && $f.enqueueReplaceState(_, _.state, null), Gs(r, l, _, h), Zs(), _.state = r.memoizedState), typeof _.componentDidMount == "function" && (r.flags |= 4194308), l = !0;
    } else if (t === null) {
      _ = r.stateNode;
      var O = r.memoizedProps, R = Ya(s, O);
      _.props = R;
      var Z = _.context, ee = s.contextType;
      C = Oi, typeof ee == "object" && ee !== null && (C = tn(ee));
      var re = s.getDerivedStateFromProps;
      ee = typeof re == "function" || typeof _.getSnapshotBeforeUpdate == "function", O = r.pendingProps !== O, ee || typeof _.UNSAFE_componentWillReceiveProps != "function" && typeof _.componentWillReceiveProps != "function" || (O || Z !== C) && Bg(
        r,
        _,
        l,
        C
      ), ea = !1;
      var V = r.memoizedState;
      _.state = V, Gs(r, l, _, h), Zs(), Z = r.memoizedState, O || V !== Z || ea ? (typeof re == "function" && (Yf(
        r,
        s,
        re,
        l
      ), Z = r.memoizedState), (R = ea || Pg(
        r,
        s,
        R,
        l,
        V,
        Z,
        C
      )) ? (ee || typeof _.UNSAFE_componentWillMount != "function" && typeof _.componentWillMount != "function" || (typeof _.componentWillMount == "function" && _.componentWillMount(), typeof _.UNSAFE_componentWillMount == "function" && _.UNSAFE_componentWillMount()), typeof _.componentDidMount == "function" && (r.flags |= 4194308)) : (typeof _.componentDidMount == "function" && (r.flags |= 4194308), r.memoizedProps = l, r.memoizedState = Z), _.props = l, _.state = Z, _.context = C, l = R) : (typeof _.componentDidMount == "function" && (r.flags |= 4194308), l = !1);
    } else {
      _ = r.stateNode, Af(t, r), C = r.memoizedProps, ee = Ya(s, C), _.props = ee, re = r.pendingProps, V = _.context, Z = s.contextType, R = Oi, typeof Z == "object" && Z !== null && (R = tn(Z)), O = s.getDerivedStateFromProps, (Z = typeof O == "function" || typeof _.getSnapshotBeforeUpdate == "function") || typeof _.UNSAFE_componentWillReceiveProps != "function" && typeof _.componentWillReceiveProps != "function" || (C !== re || V !== R) && Bg(
        r,
        _,
        l,
        R
      ), ea = !1, V = r.memoizedState, _.state = V, Gs(r, l, _, h), Zs();
      var $ = r.memoizedState;
      C !== re || V !== $ || ea || t !== null && t.dependencies !== null && Cl(t.dependencies) ? (typeof O == "function" && (Yf(
        r,
        s,
        O,
        l
      ), $ = r.memoizedState), (ee = ea || Pg(
        r,
        s,
        ee,
        l,
        V,
        $,
        R
      ) || t !== null && t.dependencies !== null && Cl(t.dependencies)) ? (Z || typeof _.UNSAFE_componentWillUpdate != "function" && typeof _.componentWillUpdate != "function" || (typeof _.componentWillUpdate == "function" && _.componentWillUpdate(l, $, R), typeof _.UNSAFE_componentWillUpdate == "function" && _.UNSAFE_componentWillUpdate(
        l,
        $,
        R
      )), typeof _.componentDidUpdate == "function" && (r.flags |= 4), typeof _.getSnapshotBeforeUpdate == "function" && (r.flags |= 1024)) : (typeof _.componentDidUpdate != "function" || C === t.memoizedProps && V === t.memoizedState || (r.flags |= 4), typeof _.getSnapshotBeforeUpdate != "function" || C === t.memoizedProps && V === t.memoizedState || (r.flags |= 1024), r.memoizedProps = l, r.memoizedState = $), _.props = l, _.state = $, _.context = R, l = ee) : (typeof _.componentDidUpdate != "function" || C === t.memoizedProps && V === t.memoizedState || (r.flags |= 4), typeof _.getSnapshotBeforeUpdate != "function" || C === t.memoizedProps && V === t.memoizedState || (r.flags |= 1024), l = !1);
    }
    return _ = l, Zl(t, r), l = (r.flags & 128) !== 0, _ || l ? (_ = r.stateNode, s = l && typeof s.getDerivedStateFromError != "function" ? null : _.render(), r.flags |= 1, t !== null && l ? (r.child = Bi(
      r,
      t.child,
      null,
      h
    ), r.child = Bi(
      r,
      null,
      s,
      h
    )) : $t(t, r, s, h), r.memoizedState = _.state, t = r.child) : t = zr(
      t,
      r,
      h
    ), t;
  }
  function ev(t, r, s, l) {
    return Ls(), r.flags |= 256, $t(t, r, s, l), r.child;
  }
  var Jf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Kf(t) {
    return { baseLanes: t, cachePool: Fm() };
  }
  function Wf(t, r, s) {
    return t = t !== null ? t.childLanes & ~s : 0, r && (t |= Gn), t;
  }
  function tv(t, r, s) {
    var l = r.pendingProps, h = !1, _ = (r.flags & 128) !== 0, C;
    if ((C = _) || (C = t !== null && t.memoizedState === null ? !1 : (zt.current & 2) !== 0), C && (h = !0, r.flags &= -129), C = (r.flags & 32) !== 0, r.flags &= -33, t === null) {
      if (Je) {
        if (h ? aa(r) : ia(), Je) {
          var O = bt, R;
          if (R = O) {
            e: {
              for (R = O, O = fr; R.nodeType !== 8; ) {
                if (!O) {
                  O = null;
                  break e;
                }
                if (R = nr(
                  R.nextSibling
                ), R === null) {
                  O = null;
                  break e;
                }
              }
              O = R;
            }
            O !== null ? (r.memoizedState = {
              dehydrated: O,
              treeContext: Ba !== null ? { id: Or, overflow: Dr } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, R = En(
              18,
              null,
              null,
              0
            ), R.stateNode = O, R.return = r, r.child = R, on = r, bt = null, R = !0) : R = !1;
          }
          R || Ha(r);
        }
        if (O = r.memoizedState, O !== null && (O = O.dehydrated, O !== null))
          return Ld(O) ? r.lanes = 32 : r.lanes = 536870912, null;
        Rr(r);
      }
      return O = l.children, l = l.fallback, h ? (ia(), h = r.mode, O = Gl(
        { mode: "hidden", children: O },
        h
      ), l = Pa(
        l,
        h,
        s,
        null
      ), O.return = r, l.return = r, O.sibling = l, r.child = O, h = r.child, h.memoizedState = Kf(s), h.childLanes = Wf(
        t,
        C,
        s
      ), r.memoizedState = Jf, l) : (aa(r), ed(r, O));
    }
    if (R = t.memoizedState, R !== null && (O = R.dehydrated, O !== null)) {
      if (_)
        r.flags & 256 ? (aa(r), r.flags &= -257, r = td(
          t,
          r,
          s
        )) : r.memoizedState !== null ? (ia(), r.child = t.child, r.flags |= 128, r = null) : (ia(), h = l.fallback, O = r.mode, l = Gl(
          { mode: "visible", children: l.children },
          O
        ), h = Pa(
          h,
          O,
          s,
          null
        ), h.flags |= 2, l.return = r, h.return = r, l.sibling = h, r.child = l, Bi(
          r,
          t.child,
          null,
          s
        ), l = r.child, l.memoizedState = Kf(s), l.childLanes = Wf(
          t,
          C,
          s
        ), r.memoizedState = Jf, r = h);
      else if (aa(r), Ld(O)) {
        if (C = O.nextSibling && O.nextSibling.dataset, C) var Z = C.dgst;
        C = Z, l = Error(i(419)), l.stack = "", l.digest = C, Is({ value: l, source: null, stack: null }), r = td(
          t,
          r,
          s
        );
      } else if (Ft || Ps(t, r, s, !1), C = (s & t.childLanes) !== 0, Ft || C) {
        if (C = ut, C !== null && (l = s & -s, l = (l & 42) !== 0 ? 1 : Ss(l), l = (l & (C.suspendedLanes | s)) !== 0 ? 0 : l, l !== 0 && l !== R.retryLane))
          throw R.retryLane = l, Ti(t, l), On(C, t, l), Vg;
        O.data === "$?" || _d(), r = td(
          t,
          r,
          s
        );
      } else
        O.data === "$?" ? (r.flags |= 192, r.child = t.child, r = null) : (t = R.treeContext, bt = nr(
          O.nextSibling
        ), on = r, Je = !0, Fa = null, fr = !1, t !== null && (Hn[qn++] = Or, Hn[qn++] = Dr, Hn[qn++] = Ba, Or = t.id, Dr = t.overflow, Ba = r), r = ed(
          r,
          l.children
        ), r.flags |= 4096);
      return r;
    }
    return h ? (ia(), h = l.fallback, O = r.mode, R = t.child, Z = R.sibling, l = Tr(R, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = R.subtreeFlags & 65011712, Z !== null ? h = Tr(Z, h) : (h = Pa(
      h,
      O,
      s,
      null
    ), h.flags |= 2), h.return = r, l.return = r, l.sibling = h, r.child = l, l = h, h = r.child, O = t.child.memoizedState, O === null ? O = Kf(s) : (R = O.cachePool, R !== null ? (Z = Rt._currentValue, R = R.parent !== Z ? { parent: Z, pool: Z } : R) : R = Fm(), O = {
      baseLanes: O.baseLanes | s,
      cachePool: R
    }), h.memoizedState = O, h.childLanes = Wf(
      t,
      C,
      s
    ), r.memoizedState = Jf, l) : (aa(r), s = t.child, t = s.sibling, s = Tr(s, {
      mode: "visible",
      children: l.children
    }), s.return = r, s.sibling = null, t !== null && (C = r.deletions, C === null ? (r.deletions = [t], r.flags |= 16) : C.push(t)), r.child = s, r.memoizedState = null, s);
  }
  function ed(t, r) {
    return r = Gl(
      { mode: "visible", children: r },
      t.mode
    ), r.return = t, t.child = r;
  }
  function Gl(t, r) {
    return t = En(22, t, null, r), t.lanes = 0, t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }, t;
  }
  function td(t, r, s) {
    return Bi(r, t.child, null, s), t = ed(
      r,
      r.pendingProps.children
    ), t.flags |= 2, r.memoizedState = null, t;
  }
  function nv(t, r, s) {
    t.lanes |= r;
    var l = t.alternate;
    l !== null && (l.lanes |= r), _f(t.return, r, s);
  }
  function nd(t, r, s, l, h) {
    var _ = t.memoizedState;
    _ === null ? t.memoizedState = {
      isBackwards: r,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: s,
      tailMode: h
    } : (_.isBackwards = r, _.rendering = null, _.renderingStartTime = 0, _.last = l, _.tail = s, _.tailMode = h);
  }
  function rv(t, r, s) {
    var l = r.pendingProps, h = l.revealOrder, _ = l.tail;
    if ($t(t, r, l.children, s), l = zt.current, (l & 2) !== 0)
      l = l & 1 | 2, r.flags |= 128;
    else {
      if (t !== null && (t.flags & 128) !== 0)
        e: for (t = r.child; t !== null; ) {
          if (t.tag === 13)
            t.memoizedState !== null && nv(t, s, r);
          else if (t.tag === 19)
            nv(t, s, r);
          else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue;
          }
          if (t === r) break e;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === r)
              break e;
            t = t.return;
          }
          t.sibling.return = t.return, t = t.sibling;
        }
      l &= 1;
    }
    switch (ie(zt, l), h) {
      case "forwards":
        for (s = r.child, h = null; s !== null; )
          t = s.alternate, t !== null && Fl(t) === null && (h = s), s = s.sibling;
        s = h, s === null ? (h = r.child, r.child = null) : (h = s.sibling, s.sibling = null), nd(
          r,
          !1,
          h,
          s,
          _
        );
        break;
      case "backwards":
        for (s = null, h = r.child, r.child = null; h !== null; ) {
          if (t = h.alternate, t !== null && Fl(t) === null) {
            r.child = h;
            break;
          }
          t = h.sibling, h.sibling = s, s = h, h = t;
        }
        nd(
          r,
          !0,
          s,
          null,
          _
        );
        break;
      case "together":
        nd(r, !1, null, null, void 0);
        break;
      default:
        r.memoizedState = null;
    }
    return r.child;
  }
  function zr(t, r, s) {
    if (t !== null && (r.dependencies = t.dependencies), ca |= r.lanes, (s & r.childLanes) === 0)
      if (t !== null) {
        if (Ps(
          t,
          r,
          s,
          !1
        ), (s & r.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && r.child !== t.child)
      throw Error(i(153));
    if (r.child !== null) {
      for (t = r.child, s = Tr(t, t.pendingProps), r.child = s, s.return = r; t.sibling !== null; )
        t = t.sibling, s = s.sibling = Tr(t, t.pendingProps), s.return = r;
      s.sibling = null;
    }
    return r.child;
  }
  function rd(t, r) {
    return (t.lanes & r) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Cl(t)));
  }
  function Z2(t, r, s) {
    switch (r.tag) {
      case 3:
        ve(r, r.stateNode.containerInfo), Wr(r, Rt, t.memoizedState.cache), Ls();
        break;
      case 27:
      case 5:
        Xe(r);
        break;
      case 4:
        ve(r, r.stateNode.containerInfo);
        break;
      case 10:
        Wr(
          r,
          r.type,
          r.memoizedProps.value
        );
        break;
      case 13:
        var l = r.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (aa(r), r.flags |= 128, null) : (s & r.child.childLanes) !== 0 ? tv(t, r, s) : (aa(r), t = zr(
            t,
            r,
            s
          ), t !== null ? t.sibling : null);
        aa(r);
        break;
      case 19:
        var h = (t.flags & 128) !== 0;
        if (l = (s & r.childLanes) !== 0, l || (Ps(
          t,
          r,
          s,
          !1
        ), l = (s & r.childLanes) !== 0), h) {
          if (l)
            return rv(
              t,
              r,
              s
            );
          r.flags |= 128;
        }
        if (h = r.memoizedState, h !== null && (h.rendering = null, h.tail = null, h.lastEffect = null), ie(zt, zt.current), l) break;
        return null;
      case 22:
      case 23:
        return r.lanes = 0, Qg(t, r, s);
      case 24:
        Wr(r, Rt, t.memoizedState.cache);
    }
    return zr(t, r, s);
  }
  function av(t, r, s) {
    if (t !== null)
      if (t.memoizedProps !== r.pendingProps)
        Ft = !0;
      else {
        if (!rd(t, s) && (r.flags & 128) === 0)
          return Ft = !1, Z2(
            t,
            r,
            s
          );
        Ft = (t.flags & 131072) !== 0;
      }
    else
      Ft = !1, Je && (r.flags & 1048576) !== 0 && Rm(r, El, r.index);
    switch (r.lanes = 0, r.tag) {
      case 16:
        e: {
          t = r.pendingProps;
          var l = r.elementType, h = l._init;
          if (l = h(l._payload), r.type = l, typeof l == "function")
            df(l) ? (t = Ya(l, t), r.tag = 1, r = Wg(
              null,
              r,
              l,
              t,
              s
            )) : (r.tag = 0, r = Qf(
              null,
              r,
              l,
              t,
              s
            ));
          else {
            if (l != null) {
              if (h = l.$$typeof, h === E) {
                r.tag = 11, r = Yg(
                  null,
                  r,
                  l,
                  t,
                  s
                );
                break e;
              } else if (h === M) {
                r.tag = 14, r = $g(
                  null,
                  r,
                  l,
                  t,
                  s
                );
                break e;
              }
            }
            throw r = le(l) || l, Error(i(306, r, ""));
          }
        }
        return r;
      case 0:
        return Qf(
          t,
          r,
          r.type,
          r.pendingProps,
          s
        );
      case 1:
        return l = r.type, h = Ya(
          l,
          r.pendingProps
        ), Wg(
          t,
          r,
          l,
          h,
          s
        );
      case 3:
        e: {
          if (ve(
            r,
            r.stateNode.containerInfo
          ), t === null) throw Error(i(387));
          l = r.pendingProps;
          var _ = r.memoizedState;
          h = _.element, Af(t, r), Gs(r, l, null, s);
          var C = r.memoizedState;
          if (l = C.cache, Wr(r, Rt, l), l !== _.cache && bf(
            r,
            [Rt],
            s,
            !0
          ), Zs(), l = C.element, _.isDehydrated)
            if (_ = {
              element: l,
              isDehydrated: !1,
              cache: C.cache
            }, r.updateQueue.baseState = _, r.memoizedState = _, r.flags & 256) {
              r = ev(
                t,
                r,
                l,
                s
              );
              break e;
            } else if (l !== h) {
              h = Un(
                Error(i(424)),
                r
              ), Is(h), r = ev(
                t,
                r,
                l,
                s
              );
              break e;
            } else {
              switch (t = r.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (bt = nr(t.firstChild), on = r, Je = !0, Fa = null, fr = !0, s = Lg(
                r,
                null,
                l,
                s
              ), r.child = s; s; )
                s.flags = s.flags & -3 | 4096, s = s.sibling;
            }
          else {
            if (Ls(), l === h) {
              r = zr(
                t,
                r,
                s
              );
              break e;
            }
            $t(
              t,
              r,
              l,
              s
            );
          }
          r = r.child;
        }
        return r;
      case 26:
        return Zl(t, r), t === null ? (s = ly(
          r.type,
          null,
          r.pendingProps,
          null
        )) ? r.memoizedState = s : Je || (s = r.type, t = r.pendingProps, l = iu(
          Y.current
        ).createElement(s), l[q] = r, l[F] = t, Qt(l, s, t), Ut(l), r.stateNode = l) : r.memoizedState = ly(
          r.type,
          t.memoizedProps,
          r.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Xe(r), t === null && Je && (l = r.stateNode = iy(
          r.type,
          r.pendingProps,
          Y.current
        ), on = r, fr = !0, h = bt, pa(r.type) ? (Id = h, bt = nr(
          l.firstChild
        )) : bt = h), $t(
          t,
          r,
          r.pendingProps.children,
          s
        ), Zl(t, r), t === null && (r.flags |= 4194304), r.child;
      case 5:
        return t === null && Je && ((h = l = bt) && (l = yS(
          l,
          r.type,
          r.pendingProps,
          fr
        ), l !== null ? (r.stateNode = l, on = r, bt = nr(
          l.firstChild
        ), fr = !1, h = !0) : h = !1), h || Ha(r)), Xe(r), h = r.type, _ = r.pendingProps, C = t !== null ? t.memoizedProps : null, l = _.children, jd(h, _) ? l = null : C !== null && jd(h, C) && (r.flags |= 32), r.memoizedState !== null && (h = Mf(
          t,
          r,
          L2,
          null,
          null,
          s
        ), po._currentValue = h), Zl(t, r), $t(t, r, l, s), r.child;
      case 6:
        return t === null && Je && ((t = s = bt) && (s = _S(
          s,
          r.pendingProps,
          fr
        ), s !== null ? (r.stateNode = s, on = r, bt = null, t = !0) : t = !1), t || Ha(r)), null;
      case 13:
        return tv(t, r, s);
      case 4:
        return ve(
          r,
          r.stateNode.containerInfo
        ), l = r.pendingProps, t === null ? r.child = Bi(
          r,
          null,
          l,
          s
        ) : $t(
          t,
          r,
          l,
          s
        ), r.child;
      case 11:
        return Yg(
          t,
          r,
          r.type,
          r.pendingProps,
          s
        );
      case 7:
        return $t(
          t,
          r,
          r.pendingProps,
          s
        ), r.child;
      case 8:
        return $t(
          t,
          r,
          r.pendingProps.children,
          s
        ), r.child;
      case 12:
        return $t(
          t,
          r,
          r.pendingProps.children,
          s
        ), r.child;
      case 10:
        return l = r.pendingProps, Wr(r, r.type, l.value), $t(
          t,
          r,
          l.children,
          s
        ), r.child;
      case 9:
        return h = r.type._context, l = r.pendingProps.children, Za(r), h = tn(h), l = l(h), r.flags |= 1, $t(t, r, l, s), r.child;
      case 14:
        return $g(
          t,
          r,
          r.type,
          r.pendingProps,
          s
        );
      case 15:
        return Xg(
          t,
          r,
          r.type,
          r.pendingProps,
          s
        );
      case 19:
        return rv(t, r, s);
      case 31:
        return l = r.pendingProps, s = r.mode, l = {
          mode: l.mode,
          children: l.children
        }, t === null ? (s = Gl(
          l,
          s
        ), s.ref = r.ref, r.child = s, s.return = r, r = s) : (s = Tr(t.child, l), s.ref = r.ref, r.child = s, s.return = r, r = s), r;
      case 22:
        return Qg(t, r, s);
      case 24:
        return Za(r), l = tn(Rt), t === null ? (h = wf(), h === null && (h = ut, _ = Sf(), h.pooledCache = _, _.refCount++, _ !== null && (h.pooledCacheLanes |= s), h = _), r.memoizedState = {
          parent: l,
          cache: h
        }, Cf(r), Wr(r, Rt, h)) : ((t.lanes & s) !== 0 && (Af(t, r), Gs(r, null, null, s), Zs()), h = t.memoizedState, _ = r.memoizedState, h.parent !== l ? (h = { parent: l, cache: l }, r.memoizedState = h, r.lanes === 0 && (r.memoizedState = r.updateQueue.baseState = h), Wr(r, Rt, l)) : (l = _.cache, Wr(r, Rt, l), l !== h.cache && bf(
          r,
          [Rt],
          s,
          !0
        ))), $t(
          t,
          r,
          r.pendingProps.children,
          s
        ), r.child;
      case 29:
        throw r.pendingProps;
    }
    throw Error(i(156, r.tag));
  }
  function Lr(t) {
    t.flags |= 4;
  }
  function iv(t, r) {
    if (r.type !== "stylesheet" || (r.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !hy(r)) {
      if (r = Zn.current, r !== null && ((Ge & 4194048) === Ge ? dr !== null : (Ge & 62914560) !== Ge && (Ge & 536870912) === 0 || r !== dr))
        throw Hs = Ef, Hm;
      t.flags |= 8192;
    }
  }
  function Vl(t, r) {
    r !== null && (t.flags |= 4), t.flags & 16384 && (r = t.tag !== 22 ? il() : 536870912, t.lanes |= r, qi |= r);
  }
  function Ks(t, r) {
    if (!Je)
      switch (t.tailMode) {
        case "hidden":
          r = t.tail;
          for (var s = null; r !== null; )
            r.alternate !== null && (s = r), r = r.sibling;
          s === null ? t.tail = null : s.sibling = null;
          break;
        case "collapsed":
          s = t.tail;
          for (var l = null; s !== null; )
            s.alternate !== null && (l = s), s = s.sibling;
          l === null ? r || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
      }
  }
  function gt(t) {
    var r = t.alternate !== null && t.alternate.child === t.child, s = 0, l = 0;
    if (r)
      for (var h = t.child; h !== null; )
        s |= h.lanes | h.childLanes, l |= h.subtreeFlags & 65011712, l |= h.flags & 65011712, h.return = t, h = h.sibling;
    else
      for (h = t.child; h !== null; )
        s |= h.lanes | h.childLanes, l |= h.subtreeFlags, l |= h.flags, h.return = t, h = h.sibling;
    return t.subtreeFlags |= l, t.childLanes = s, r;
  }
  function G2(t, r, s) {
    var l = r.pendingProps;
    switch (gf(r), r.tag) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return gt(r), null;
      case 1:
        return gt(r), null;
      case 3:
        return s = r.stateNode, l = null, t !== null && (l = t.memoizedState.cache), r.memoizedState.cache !== l && (r.flags |= 2048), Mr(Rt), Le(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (t === null || t.child === null) && (zs(r) ? Lr(r) : t === null || t.memoizedState.isDehydrated && (r.flags & 256) === 0 || (r.flags |= 1024, Im())), gt(r), null;
      case 26:
        return s = r.memoizedState, t === null ? (Lr(r), s !== null ? (gt(r), iv(r, s)) : (gt(r), r.flags &= -16777217)) : s ? s !== t.memoizedState ? (Lr(r), gt(r), iv(r, s)) : (gt(r), r.flags &= -16777217) : (t.memoizedProps !== l && Lr(r), gt(r), r.flags &= -16777217), null;
      case 27:
        Me(r), s = Y.current;
        var h = r.type;
        if (t !== null && r.stateNode != null)
          t.memoizedProps !== l && Lr(r);
        else {
          if (!l) {
            if (r.stateNode === null)
              throw Error(i(166));
            return gt(r), null;
          }
          t = oe.current, zs(r) ? zm(r) : (t = iy(h, l, s), r.stateNode = t, Lr(r));
        }
        return gt(r), null;
      case 5:
        if (Me(r), s = r.type, t !== null && r.stateNode != null)
          t.memoizedProps !== l && Lr(r);
        else {
          if (!l) {
            if (r.stateNode === null)
              throw Error(i(166));
            return gt(r), null;
          }
          if (t = oe.current, zs(r))
            zm(r);
          else {
            switch (h = iu(
              Y.current
            ), t) {
              case 1:
                t = h.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                t = h.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    t = h.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    t = h.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    t = h.createElement("div"), t.innerHTML = "<script><\/script>", t = t.removeChild(t.firstChild);
                    break;
                  case "select":
                    t = typeof l.is == "string" ? h.createElement("select", { is: l.is }) : h.createElement("select"), l.multiple ? t.multiple = !0 : l.size && (t.size = l.size);
                    break;
                  default:
                    t = typeof l.is == "string" ? h.createElement(s, { is: l.is }) : h.createElement(s);
                }
            }
            t[q] = r, t[F] = l;
            e: for (h = r.child; h !== null; ) {
              if (h.tag === 5 || h.tag === 6)
                t.appendChild(h.stateNode);
              else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                h.child.return = h, h = h.child;
                continue;
              }
              if (h === r) break e;
              for (; h.sibling === null; ) {
                if (h.return === null || h.return === r)
                  break e;
                h = h.return;
              }
              h.sibling.return = h.return, h = h.sibling;
            }
            r.stateNode = t;
            e: switch (Qt(t, s, l), s) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                t = !!l.autoFocus;
                break e;
              case "img":
                t = !0;
                break e;
              default:
                t = !1;
            }
            t && Lr(r);
          }
        }
        return gt(r), r.flags &= -16777217, null;
      case 6:
        if (t && r.stateNode != null)
          t.memoizedProps !== l && Lr(r);
        else {
          if (typeof l != "string" && r.stateNode === null)
            throw Error(i(166));
          if (t = Y.current, zs(r)) {
            if (t = r.stateNode, s = r.memoizedProps, l = null, h = on, h !== null)
              switch (h.tag) {
                case 27:
                case 5:
                  l = h.memoizedProps;
              }
            t[q] = r, t = !!(t.nodeValue === s || l !== null && l.suppressHydrationWarning === !0 || Kv(t.nodeValue, s)), t || Ha(r);
          } else
            t = iu(t).createTextNode(
              l
            ), t[q] = r, r.stateNode = t;
        }
        return gt(r), null;
      case 13:
        if (l = r.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (h = zs(r), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!h) throw Error(i(318));
              if (h = r.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(i(317));
              h[q] = r;
            } else
              Ls(), (r.flags & 128) === 0 && (r.memoizedState = null), r.flags |= 4;
            gt(r), h = !1;
          } else
            h = Im(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = h), h = !0;
          if (!h)
            return r.flags & 256 ? (Rr(r), r) : (Rr(r), null);
        }
        if (Rr(r), (r.flags & 128) !== 0)
          return r.lanes = s, r;
        if (s = l !== null, t = t !== null && t.memoizedState !== null, s) {
          l = r.child, h = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (h = l.alternate.memoizedState.cachePool.pool);
          var _ = null;
          l.memoizedState !== null && l.memoizedState.cachePool !== null && (_ = l.memoizedState.cachePool.pool), _ !== h && (l.flags |= 2048);
        }
        return s !== t && s && (r.child.flags |= 8192), Vl(r, r.updateQueue), gt(r), null;
      case 4:
        return Le(), t === null && Td(r.stateNode.containerInfo), gt(r), null;
      case 10:
        return Mr(r.type), gt(r), null;
      case 19:
        if (se(zt), h = r.memoizedState, h === null) return gt(r), null;
        if (l = (r.flags & 128) !== 0, _ = h.rendering, _ === null)
          if (l) Ks(h, !1);
          else {
            if (St !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = r.child; t !== null; ) {
                if (_ = Fl(t), _ !== null) {
                  for (r.flags |= 128, Ks(h, !1), t = _.updateQueue, r.updateQueue = t, Vl(r, t), r.subtreeFlags = 0, t = s, s = r.child; s !== null; )
                    jm(s, t), s = s.sibling;
                  return ie(
                    zt,
                    zt.current & 1 | 2
                  ), r.child;
                }
                t = t.sibling;
              }
            h.tail !== null && Qe() > Xl && (r.flags |= 128, l = !0, Ks(h, !1), r.lanes = 4194304);
          }
        else {
          if (!l)
            if (t = Fl(_), t !== null) {
              if (r.flags |= 128, l = !0, t = t.updateQueue, r.updateQueue = t, Vl(r, t), Ks(h, !0), h.tail === null && h.tailMode === "hidden" && !_.alternate && !Je)
                return gt(r), null;
            } else
              2 * Qe() - h.renderingStartTime > Xl && s !== 536870912 && (r.flags |= 128, l = !0, Ks(h, !1), r.lanes = 4194304);
          h.isBackwards ? (_.sibling = r.child, r.child = _) : (t = h.last, t !== null ? t.sibling = _ : r.child = _, h.last = _);
        }
        return h.tail !== null ? (r = h.tail, h.rendering = r, h.tail = r.sibling, h.renderingStartTime = Qe(), r.sibling = null, t = zt.current, ie(zt, l ? t & 1 | 2 : t & 1), r) : (gt(r), null);
      case 22:
      case 23:
        return Rr(r), Df(), l = r.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (r.flags |= 8192) : l && (r.flags |= 8192), l ? (s & 536870912) !== 0 && (r.flags & 128) === 0 && (gt(r), r.subtreeFlags & 6 && (r.flags |= 8192)) : gt(r), s = r.updateQueue, s !== null && Vl(r, s.retryQueue), s = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool), l = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (l = r.memoizedState.cachePool.pool), l !== s && (r.flags |= 2048), t !== null && se(Ga), null;
      case 24:
        return s = null, t !== null && (s = t.memoizedState.cache), r.memoizedState.cache !== s && (r.flags |= 2048), Mr(Rt), gt(r), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(i(156, r.tag));
  }
  function V2(t, r) {
    switch (gf(r), r.tag) {
      case 1:
        return t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, r) : null;
      case 3:
        return Mr(Rt), Le(), t = r.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (r.flags = t & -65537 | 128, r) : null;
      case 26:
      case 27:
      case 5:
        return Me(r), null;
      case 13:
        if (Rr(r), t = r.memoizedState, t !== null && t.dehydrated !== null) {
          if (r.alternate === null)
            throw Error(i(340));
          Ls();
        }
        return t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, r) : null;
      case 19:
        return se(zt), null;
      case 4:
        return Le(), null;
      case 10:
        return Mr(r.type), null;
      case 22:
      case 23:
        return Rr(r), Df(), t !== null && se(Ga), t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, r) : null;
      case 24:
        return Mr(Rt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function sv(t, r) {
    switch (gf(r), r.tag) {
      case 3:
        Mr(Rt), Le();
        break;
      case 26:
      case 27:
      case 5:
        Me(r);
        break;
      case 4:
        Le();
        break;
      case 13:
        Rr(r);
        break;
      case 19:
        se(zt);
        break;
      case 10:
        Mr(r.type);
        break;
      case 22:
      case 23:
        Rr(r), Df(), t !== null && se(Ga);
        break;
      case 24:
        Mr(Rt);
    }
  }
  function Ws(t, r) {
    try {
      var s = r.updateQueue, l = s !== null ? s.lastEffect : null;
      if (l !== null) {
        var h = l.next;
        s = h;
        do {
          if ((s.tag & t) === t) {
            l = void 0;
            var _ = s.create, C = s.inst;
            l = _(), C.destroy = l;
          }
          s = s.next;
        } while (s !== h);
      }
    } catch (O) {
      lt(r, r.return, O);
    }
  }
  function sa(t, r, s) {
    try {
      var l = r.updateQueue, h = l !== null ? l.lastEffect : null;
      if (h !== null) {
        var _ = h.next;
        l = _;
        do {
          if ((l.tag & t) === t) {
            var C = l.inst, O = C.destroy;
            if (O !== void 0) {
              C.destroy = void 0, h = r;
              var R = s, Z = O;
              try {
                Z();
              } catch (ee) {
                lt(
                  h,
                  R,
                  ee
                );
              }
            }
          }
          l = l.next;
        } while (l !== _);
      }
    } catch (ee) {
      lt(r, r.return, ee);
    }
  }
  function ov(t) {
    var r = t.updateQueue;
    if (r !== null) {
      var s = t.stateNode;
      try {
        $m(r, s);
      } catch (l) {
        lt(t, t.return, l);
      }
    }
  }
  function lv(t, r, s) {
    s.props = Ya(
      t.type,
      t.memoizedProps
    ), s.state = t.memoizedState;
    try {
      s.componentWillUnmount();
    } catch (l) {
      lt(t, r, l);
    }
  }
  function eo(t, r) {
    try {
      var s = t.ref;
      if (s !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof s == "function" ? t.refCleanup = s(l) : s.current = l;
      }
    } catch (h) {
      lt(t, r, h);
    }
  }
  function hr(t, r) {
    var s = t.ref, l = t.refCleanup;
    if (s !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (h) {
          lt(t, r, h);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof s == "function")
        try {
          s(null);
        } catch (h) {
          lt(t, r, h);
        }
      else s.current = null;
  }
  function uv(t) {
    var r = t.type, s = t.memoizedProps, l = t.stateNode;
    try {
      e: switch (r) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          s.autoFocus && l.focus();
          break e;
        case "img":
          s.src ? l.src = s.src : s.srcSet && (l.srcset = s.srcSet);
      }
    } catch (h) {
      lt(t, t.return, h);
    }
  }
  function ad(t, r, s) {
    try {
      var l = t.stateNode;
      hS(l, t.type, s, r), l[F] = r;
    } catch (h) {
      lt(t, t.return, h);
    }
  }
  function cv(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && pa(t.type) || t.tag === 4;
  }
  function id(t) {
    e: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || cv(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && pa(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue e;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function sd(t, r, s) {
    var l = t.tag;
    if (l === 5 || l === 6)
      t = t.stateNode, r ? (s.nodeType === 9 ? s.body : s.nodeName === "HTML" ? s.ownerDocument.body : s).insertBefore(t, r) : (r = s.nodeType === 9 ? s.body : s.nodeName === "HTML" ? s.ownerDocument.body : s, r.appendChild(t), s = s._reactRootContainer, s != null || r.onclick !== null || (r.onclick = au));
    else if (l !== 4 && (l === 27 && pa(t.type) && (s = t.stateNode, r = null), t = t.child, t !== null))
      for (sd(t, r, s), t = t.sibling; t !== null; )
        sd(t, r, s), t = t.sibling;
  }
  function Yl(t, r, s) {
    var l = t.tag;
    if (l === 5 || l === 6)
      t = t.stateNode, r ? s.insertBefore(t, r) : s.appendChild(t);
    else if (l !== 4 && (l === 27 && pa(t.type) && (s = t.stateNode), t = t.child, t !== null))
      for (Yl(t, r, s), t = t.sibling; t !== null; )
        Yl(t, r, s), t = t.sibling;
  }
  function fv(t) {
    var r = t.stateNode, s = t.memoizedProps;
    try {
      for (var l = t.type, h = r.attributes; h.length; )
        r.removeAttributeNode(h[0]);
      Qt(r, l, s), r[q] = t, r[F] = s;
    } catch (_) {
      lt(t, t.return, _);
    }
  }
  var Ir = !1, Nt = !1, od = !1, dv = typeof WeakSet == "function" ? WeakSet : Set, Ht = null;
  function Y2(t, r) {
    if (t = t.containerInfo, kd = fu, t = wm(t), af(t)) {
      if ("selectionStart" in t)
        var s = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        e: {
          s = (s = t.ownerDocument) && s.defaultView || window;
          var l = s.getSelection && s.getSelection();
          if (l && l.rangeCount !== 0) {
            s = l.anchorNode;
            var h = l.anchorOffset, _ = l.focusNode;
            l = l.focusOffset;
            try {
              s.nodeType, _.nodeType;
            } catch {
              s = null;
              break e;
            }
            var C = 0, O = -1, R = -1, Z = 0, ee = 0, re = t, V = null;
            t: for (; ; ) {
              for (var $; re !== s || h !== 0 && re.nodeType !== 3 || (O = C + h), re !== _ || l !== 0 && re.nodeType !== 3 || (R = C + l), re.nodeType === 3 && (C += re.nodeValue.length), ($ = re.firstChild) !== null; )
                V = re, re = $;
              for (; ; ) {
                if (re === t) break t;
                if (V === s && ++Z === h && (O = C), V === _ && ++ee === l && (R = C), ($ = re.nextSibling) !== null) break;
                re = V, V = re.parentNode;
              }
              re = $;
            }
            s = O === -1 || R === -1 ? null : { start: O, end: R };
          } else s = null;
        }
      s = s || { start: 0, end: 0 };
    } else s = null;
    for (Md = { focusedElem: t, selectionRange: s }, fu = !1, Ht = r; Ht !== null; )
      if (r = Ht, t = r.child, (r.subtreeFlags & 1024) !== 0 && t !== null)
        t.return = r, Ht = t;
      else
        for (; Ht !== null; ) {
          switch (r = Ht, _ = r.alternate, t = r.flags, r.tag) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && _ !== null) {
                t = void 0, s = r, h = _.memoizedProps, _ = _.memoizedState, l = s.stateNode;
                try {
                  var Te = Ya(
                    s.type,
                    h,
                    s.elementType === s.type
                  );
                  t = l.getSnapshotBeforeUpdate(
                    Te,
                    _
                  ), l.__reactInternalSnapshotBeforeUpdate = t;
                } catch (Ce) {
                  lt(
                    s,
                    s.return,
                    Ce
                  );
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (t = r.stateNode.containerInfo, s = t.nodeType, s === 9)
                  zd(t);
                else if (s === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      zd(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(i(163));
          }
          if (t = r.sibling, t !== null) {
            t.return = r.return, Ht = t;
            break;
          }
          Ht = r.return;
        }
  }
  function hv(t, r, s) {
    var l = s.flags;
    switch (s.tag) {
      case 0:
      case 11:
      case 15:
        oa(t, s), l & 4 && Ws(5, s);
        break;
      case 1:
        if (oa(t, s), l & 4)
          if (t = s.stateNode, r === null)
            try {
              t.componentDidMount();
            } catch (C) {
              lt(s, s.return, C);
            }
          else {
            var h = Ya(
              s.type,
              r.memoizedProps
            );
            r = r.memoizedState;
            try {
              t.componentDidUpdate(
                h,
                r,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (C) {
              lt(
                s,
                s.return,
                C
              );
            }
          }
        l & 64 && ov(s), l & 512 && eo(s, s.return);
        break;
      case 3:
        if (oa(t, s), l & 64 && (t = s.updateQueue, t !== null)) {
          if (r = null, s.child !== null)
            switch (s.child.tag) {
              case 27:
              case 5:
                r = s.child.stateNode;
                break;
              case 1:
                r = s.child.stateNode;
            }
          try {
            $m(t, r);
          } catch (C) {
            lt(s, s.return, C);
          }
        }
        break;
      case 27:
        r === null && l & 4 && fv(s);
      case 26:
      case 5:
        oa(t, s), r === null && l & 4 && uv(s), l & 512 && eo(s, s.return);
        break;
      case 12:
        oa(t, s);
        break;
      case 13:
        oa(t, s), l & 4 && gv(t, s), l & 64 && (t = s.memoizedState, t !== null && (t = t.dehydrated, t !== null && (s = nS.bind(
          null,
          s
        ), bS(t, s))));
        break;
      case 22:
        if (l = s.memoizedState !== null || Ir, !l) {
          r = r !== null && r.memoizedState !== null || Nt, h = Ir;
          var _ = Nt;
          Ir = l, (Nt = r) && !_ ? la(
            t,
            s,
            (s.subtreeFlags & 8772) !== 0
          ) : oa(t, s), Ir = h, Nt = _;
        }
        break;
      case 30:
        break;
      default:
        oa(t, s);
    }
  }
  function pv(t) {
    var r = t.alternate;
    r !== null && (t.alternate = null, pv(r)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (r = t.stateNode, r !== null && Es(r)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var dt = null, pn = !1;
  function Pr(t, r, s) {
    for (s = s.child; s !== null; )
      mv(t, r, s), s = s.sibling;
  }
  function mv(t, r, s) {
    if (mt && typeof mt.onCommitFiberUnmount == "function")
      try {
        mt.onCommitFiberUnmount(Kn, s);
      } catch {
      }
    switch (s.tag) {
      case 26:
        Nt || hr(s, r), Pr(
          t,
          r,
          s
        ), s.memoizedState ? s.memoizedState.count-- : s.stateNode && (s = s.stateNode, s.parentNode.removeChild(s));
        break;
      case 27:
        Nt || hr(s, r);
        var l = dt, h = pn;
        pa(s.type) && (dt = s.stateNode, pn = !1), Pr(
          t,
          r,
          s
        ), uo(s.stateNode), dt = l, pn = h;
        break;
      case 5:
        Nt || hr(s, r);
      case 6:
        if (l = dt, h = pn, dt = null, Pr(
          t,
          r,
          s
        ), dt = l, pn = h, dt !== null)
          if (pn)
            try {
              (dt.nodeType === 9 ? dt.body : dt.nodeName === "HTML" ? dt.ownerDocument.body : dt).removeChild(s.stateNode);
            } catch (_) {
              lt(
                s,
                r,
                _
              );
            }
          else
            try {
              dt.removeChild(s.stateNode);
            } catch (_) {
              lt(
                s,
                r,
                _
              );
            }
        break;
      case 18:
        dt !== null && (pn ? (t = dt, ry(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          s.stateNode
        ), yo(t)) : ry(dt, s.stateNode));
        break;
      case 4:
        l = dt, h = pn, dt = s.stateNode.containerInfo, pn = !0, Pr(
          t,
          r,
          s
        ), dt = l, pn = h;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Nt || sa(2, s, r), Nt || sa(4, s, r), Pr(
          t,
          r,
          s
        );
        break;
      case 1:
        Nt || (hr(s, r), l = s.stateNode, typeof l.componentWillUnmount == "function" && lv(
          s,
          r,
          l
        )), Pr(
          t,
          r,
          s
        );
        break;
      case 21:
        Pr(
          t,
          r,
          s
        );
        break;
      case 22:
        Nt = (l = Nt) || s.memoizedState !== null, Pr(
          t,
          r,
          s
        ), Nt = l;
        break;
      default:
        Pr(
          t,
          r,
          s
        );
    }
  }
  function gv(t, r) {
    if (r.memoizedState === null && (t = r.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        yo(t);
      } catch (s) {
        lt(r, r.return, s);
      }
  }
  function $2(t) {
    switch (t.tag) {
      case 13:
      case 19:
        var r = t.stateNode;
        return r === null && (r = t.stateNode = new dv()), r;
      case 22:
        return t = t.stateNode, r = t._retryCache, r === null && (r = t._retryCache = new dv()), r;
      default:
        throw Error(i(435, t.tag));
    }
  }
  function ld(t, r) {
    var s = $2(t);
    r.forEach(function(l) {
      var h = rS.bind(null, t, l);
      s.has(l) || (s.add(l), l.then(h, h));
    });
  }
  function Cn(t, r) {
    var s = r.deletions;
    if (s !== null)
      for (var l = 0; l < s.length; l++) {
        var h = s[l], _ = t, C = r, O = C;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (pa(O.type)) {
                dt = O.stateNode, pn = !1;
                break e;
              }
              break;
            case 5:
              dt = O.stateNode, pn = !1;
              break e;
            case 3:
            case 4:
              dt = O.stateNode.containerInfo, pn = !0;
              break e;
          }
          O = O.return;
        }
        if (dt === null) throw Error(i(160));
        mv(_, C, h), dt = null, pn = !1, _ = h.alternate, _ !== null && (_.return = null), h.return = null;
      }
    if (r.subtreeFlags & 13878)
      for (r = r.child; r !== null; )
        vv(r, t), r = r.sibling;
  }
  var tr = null;
  function vv(t, r) {
    var s = t.alternate, l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Cn(r, t), An(t), l & 4 && (sa(3, t, t.return), Ws(3, t), sa(5, t, t.return));
        break;
      case 1:
        Cn(r, t), An(t), l & 512 && (Nt || s === null || hr(s, s.return)), l & 64 && Ir && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (s = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = s === null ? l : s.concat(l))));
        break;
      case 26:
        var h = tr;
        if (Cn(r, t), An(t), l & 512 && (Nt || s === null || hr(s, s.return)), l & 4) {
          var _ = s !== null ? s.memoizedState : null;
          if (l = t.memoizedState, s === null)
            if (l === null)
              if (t.stateNode === null) {
                e: {
                  l = t.type, s = t.memoizedProps, h = h.ownerDocument || h;
                  t: switch (l) {
                    case "title":
                      _ = h.getElementsByTagName("title")[0], (!_ || _[Jr] || _[q] || _.namespaceURI === "http://www.w3.org/2000/svg" || _.hasAttribute("itemprop")) && (_ = h.createElement(l), h.head.insertBefore(
                        _,
                        h.querySelector("head > title")
                      )), Qt(_, l, s), _[q] = t, Ut(_), l = _;
                      break e;
                    case "link":
                      var C = fy(
                        "link",
                        "href",
                        h
                      ).get(l + (s.href || ""));
                      if (C) {
                        for (var O = 0; O < C.length; O++)
                          if (_ = C[O], _.getAttribute("href") === (s.href == null || s.href === "" ? null : s.href) && _.getAttribute("rel") === (s.rel == null ? null : s.rel) && _.getAttribute("title") === (s.title == null ? null : s.title) && _.getAttribute("crossorigin") === (s.crossOrigin == null ? null : s.crossOrigin)) {
                            C.splice(O, 1);
                            break t;
                          }
                      }
                      _ = h.createElement(l), Qt(_, l, s), h.head.appendChild(_);
                      break;
                    case "meta":
                      if (C = fy(
                        "meta",
                        "content",
                        h
                      ).get(l + (s.content || ""))) {
                        for (O = 0; O < C.length; O++)
                          if (_ = C[O], _.getAttribute("content") === (s.content == null ? null : "" + s.content) && _.getAttribute("name") === (s.name == null ? null : s.name) && _.getAttribute("property") === (s.property == null ? null : s.property) && _.getAttribute("http-equiv") === (s.httpEquiv == null ? null : s.httpEquiv) && _.getAttribute("charset") === (s.charSet == null ? null : s.charSet)) {
                            C.splice(O, 1);
                            break t;
                          }
                      }
                      _ = h.createElement(l), Qt(_, l, s), h.head.appendChild(_);
                      break;
                    default:
                      throw Error(i(468, l));
                  }
                  _[q] = t, Ut(_), l = _;
                }
                t.stateNode = l;
              } else
                dy(
                  h,
                  t.type,
                  t.stateNode
                );
            else
              t.stateNode = cy(
                h,
                l,
                t.memoizedProps
              );
          else
            _ !== l ? (_ === null ? s.stateNode !== null && (s = s.stateNode, s.parentNode.removeChild(s)) : _.count--, l === null ? dy(
              h,
              t.type,
              t.stateNode
            ) : cy(
              h,
              l,
              t.memoizedProps
            )) : l === null && t.stateNode !== null && ad(
              t,
              t.memoizedProps,
              s.memoizedProps
            );
        }
        break;
      case 27:
        Cn(r, t), An(t), l & 512 && (Nt || s === null || hr(s, s.return)), s !== null && l & 4 && ad(
          t,
          t.memoizedProps,
          s.memoizedProps
        );
        break;
      case 5:
        if (Cn(r, t), An(t), l & 512 && (Nt || s === null || hr(s, s.return)), t.flags & 32) {
          h = t.stateNode;
          try {
            Si(h, "");
          } catch ($) {
            lt(t, t.return, $);
          }
        }
        l & 4 && t.stateNode != null && (h = t.memoizedProps, ad(
          t,
          h,
          s !== null ? s.memoizedProps : h
        )), l & 1024 && (od = !0);
        break;
      case 6:
        if (Cn(r, t), An(t), l & 4) {
          if (t.stateNode === null)
            throw Error(i(162));
          l = t.memoizedProps, s = t.stateNode;
          try {
            s.nodeValue = l;
          } catch ($) {
            lt(t, t.return, $);
          }
        }
        break;
      case 3:
        if (lu = null, h = tr, tr = su(r.containerInfo), Cn(r, t), tr = h, An(t), l & 4 && s !== null && s.memoizedState.isDehydrated)
          try {
            yo(r.containerInfo);
          } catch ($) {
            lt(t, t.return, $);
          }
        od && (od = !1, yv(t));
        break;
      case 4:
        l = tr, tr = su(
          t.stateNode.containerInfo
        ), Cn(r, t), An(t), tr = l;
        break;
      case 12:
        Cn(r, t), An(t);
        break;
      case 13:
        Cn(r, t), An(t), t.child.flags & 8192 && t.memoizedState !== null != (s !== null && s.memoizedState !== null) && (pd = Qe()), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, ld(t, l)));
        break;
      case 22:
        h = t.memoizedState !== null;
        var R = s !== null && s.memoizedState !== null, Z = Ir, ee = Nt;
        if (Ir = Z || h, Nt = ee || R, Cn(r, t), Nt = ee, Ir = Z, An(t), l & 8192)
          e: for (r = t.stateNode, r._visibility = h ? r._visibility & -2 : r._visibility | 1, h && (s === null || R || Ir || Nt || $a(t)), s = null, r = t; ; ) {
            if (r.tag === 5 || r.tag === 26) {
              if (s === null) {
                R = s = r;
                try {
                  if (_ = R.stateNode, h)
                    C = _.style, typeof C.setProperty == "function" ? C.setProperty("display", "none", "important") : C.display = "none";
                  else {
                    O = R.stateNode;
                    var re = R.memoizedProps.style, V = re != null && re.hasOwnProperty("display") ? re.display : null;
                    O.style.display = V == null || typeof V == "boolean" ? "" : ("" + V).trim();
                  }
                } catch ($) {
                  lt(R, R.return, $);
                }
              }
            } else if (r.tag === 6) {
              if (s === null) {
                R = r;
                try {
                  R.stateNode.nodeValue = h ? "" : R.memoizedProps;
                } catch ($) {
                  lt(R, R.return, $);
                }
              }
            } else if ((r.tag !== 22 && r.tag !== 23 || r.memoizedState === null || r === t) && r.child !== null) {
              r.child.return = r, r = r.child;
              continue;
            }
            if (r === t) break e;
            for (; r.sibling === null; ) {
              if (r.return === null || r.return === t) break e;
              s === r && (s = null), r = r.return;
            }
            s === r && (s = null), r.sibling.return = r.return, r = r.sibling;
          }
        l & 4 && (l = t.updateQueue, l !== null && (s = l.retryQueue, s !== null && (l.retryQueue = null, ld(t, s))));
        break;
      case 19:
        Cn(r, t), An(t), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, ld(t, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Cn(r, t), An(t);
    }
  }
  function An(t) {
    var r = t.flags;
    if (r & 2) {
      try {
        for (var s, l = t.return; l !== null; ) {
          if (cv(l)) {
            s = l;
            break;
          }
          l = l.return;
        }
        if (s == null) throw Error(i(160));
        switch (s.tag) {
          case 27:
            var h = s.stateNode, _ = id(t);
            Yl(t, _, h);
            break;
          case 5:
            var C = s.stateNode;
            s.flags & 32 && (Si(C, ""), s.flags &= -33);
            var O = id(t);
            Yl(t, O, C);
            break;
          case 3:
          case 4:
            var R = s.stateNode.containerInfo, Z = id(t);
            sd(
              t,
              Z,
              R
            );
            break;
          default:
            throw Error(i(161));
        }
      } catch (ee) {
        lt(t, t.return, ee);
      }
      t.flags &= -3;
    }
    r & 4096 && (t.flags &= -4097);
  }
  function yv(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var r = t;
        yv(r), r.tag === 5 && r.flags & 1024 && r.stateNode.reset(), t = t.sibling;
      }
  }
  function oa(t, r) {
    if (r.subtreeFlags & 8772)
      for (r = r.child; r !== null; )
        hv(t, r.alternate, r), r = r.sibling;
  }
  function $a(t) {
    for (t = t.child; t !== null; ) {
      var r = t;
      switch (r.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          sa(4, r, r.return), $a(r);
          break;
        case 1:
          hr(r, r.return);
          var s = r.stateNode;
          typeof s.componentWillUnmount == "function" && lv(
            r,
            r.return,
            s
          ), $a(r);
          break;
        case 27:
          uo(r.stateNode);
        case 26:
        case 5:
          hr(r, r.return), $a(r);
          break;
        case 22:
          r.memoizedState === null && $a(r);
          break;
        case 30:
          $a(r);
          break;
        default:
          $a(r);
      }
      t = t.sibling;
    }
  }
  function la(t, r, s) {
    for (s = s && (r.subtreeFlags & 8772) !== 0, r = r.child; r !== null; ) {
      var l = r.alternate, h = t, _ = r, C = _.flags;
      switch (_.tag) {
        case 0:
        case 11:
        case 15:
          la(
            h,
            _,
            s
          ), Ws(4, _);
          break;
        case 1:
          if (la(
            h,
            _,
            s
          ), l = _, h = l.stateNode, typeof h.componentDidMount == "function")
            try {
              h.componentDidMount();
            } catch (Z) {
              lt(l, l.return, Z);
            }
          if (l = _, h = l.updateQueue, h !== null) {
            var O = l.stateNode;
            try {
              var R = h.shared.hiddenCallbacks;
              if (R !== null)
                for (h.shared.hiddenCallbacks = null, h = 0; h < R.length; h++)
                  Ym(R[h], O);
            } catch (Z) {
              lt(l, l.return, Z);
            }
          }
          s && C & 64 && ov(_), eo(_, _.return);
          break;
        case 27:
          fv(_);
        case 26:
        case 5:
          la(
            h,
            _,
            s
          ), s && l === null && C & 4 && uv(_), eo(_, _.return);
          break;
        case 12:
          la(
            h,
            _,
            s
          );
          break;
        case 13:
          la(
            h,
            _,
            s
          ), s && C & 4 && gv(h, _);
          break;
        case 22:
          _.memoizedState === null && la(
            h,
            _,
            s
          ), eo(_, _.return);
          break;
        case 30:
          break;
        default:
          la(
            h,
            _,
            s
          );
      }
      r = r.sibling;
    }
  }
  function ud(t, r) {
    var s = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool), t = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (t = r.memoizedState.cachePool.pool), t !== s && (t != null && t.refCount++, s != null && Bs(s));
  }
  function cd(t, r) {
    t = null, r.alternate !== null && (t = r.alternate.memoizedState.cache), r = r.memoizedState.cache, r !== t && (r.refCount++, t != null && Bs(t));
  }
  function pr(t, r, s, l) {
    if (r.subtreeFlags & 10256)
      for (r = r.child; r !== null; )
        _v(
          t,
          r,
          s,
          l
        ), r = r.sibling;
  }
  function _v(t, r, s, l) {
    var h = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 15:
        pr(
          t,
          r,
          s,
          l
        ), h & 2048 && Ws(9, r);
        break;
      case 1:
        pr(
          t,
          r,
          s,
          l
        );
        break;
      case 3:
        pr(
          t,
          r,
          s,
          l
        ), h & 2048 && (t = null, r.alternate !== null && (t = r.alternate.memoizedState.cache), r = r.memoizedState.cache, r !== t && (r.refCount++, t != null && Bs(t)));
        break;
      case 12:
        if (h & 2048) {
          pr(
            t,
            r,
            s,
            l
          ), t = r.stateNode;
          try {
            var _ = r.memoizedProps, C = _.id, O = _.onPostCommit;
            typeof O == "function" && O(
              C,
              r.alternate === null ? "mount" : "update",
              t.passiveEffectDuration,
              -0
            );
          } catch (R) {
            lt(r, r.return, R);
          }
        } else
          pr(
            t,
            r,
            s,
            l
          );
        break;
      case 13:
        pr(
          t,
          r,
          s,
          l
        );
        break;
      case 23:
        break;
      case 22:
        _ = r.stateNode, C = r.alternate, r.memoizedState !== null ? _._visibility & 2 ? pr(
          t,
          r,
          s,
          l
        ) : to(t, r) : _._visibility & 2 ? pr(
          t,
          r,
          s,
          l
        ) : (_._visibility |= 2, Ui(
          t,
          r,
          s,
          l,
          (r.subtreeFlags & 10256) !== 0
        )), h & 2048 && ud(C, r);
        break;
      case 24:
        pr(
          t,
          r,
          s,
          l
        ), h & 2048 && cd(r.alternate, r);
        break;
      default:
        pr(
          t,
          r,
          s,
          l
        );
    }
  }
  function Ui(t, r, s, l, h) {
    for (h = h && (r.subtreeFlags & 10256) !== 0, r = r.child; r !== null; ) {
      var _ = t, C = r, O = s, R = l, Z = C.flags;
      switch (C.tag) {
        case 0:
        case 11:
        case 15:
          Ui(
            _,
            C,
            O,
            R,
            h
          ), Ws(8, C);
          break;
        case 23:
          break;
        case 22:
          var ee = C.stateNode;
          C.memoizedState !== null ? ee._visibility & 2 ? Ui(
            _,
            C,
            O,
            R,
            h
          ) : to(
            _,
            C
          ) : (ee._visibility |= 2, Ui(
            _,
            C,
            O,
            R,
            h
          )), h && Z & 2048 && ud(
            C.alternate,
            C
          );
          break;
        case 24:
          Ui(
            _,
            C,
            O,
            R,
            h
          ), h && Z & 2048 && cd(C.alternate, C);
          break;
        default:
          Ui(
            _,
            C,
            O,
            R,
            h
          );
      }
      r = r.sibling;
    }
  }
  function to(t, r) {
    if (r.subtreeFlags & 10256)
      for (r = r.child; r !== null; ) {
        var s = t, l = r, h = l.flags;
        switch (l.tag) {
          case 22:
            to(s, l), h & 2048 && ud(
              l.alternate,
              l
            );
            break;
          case 24:
            to(s, l), h & 2048 && cd(l.alternate, l);
            break;
          default:
            to(s, l);
        }
        r = r.sibling;
      }
  }
  var no = 8192;
  function Fi(t) {
    if (t.subtreeFlags & no)
      for (t = t.child; t !== null; )
        bv(t), t = t.sibling;
  }
  function bv(t) {
    switch (t.tag) {
      case 26:
        Fi(t), t.flags & no && t.memoizedState !== null && jS(
          tr,
          t.memoizedState,
          t.memoizedProps
        );
        break;
      case 5:
        Fi(t);
        break;
      case 3:
      case 4:
        var r = tr;
        tr = su(t.stateNode.containerInfo), Fi(t), tr = r;
        break;
      case 22:
        t.memoizedState === null && (r = t.alternate, r !== null && r.memoizedState !== null ? (r = no, no = 16777216, Fi(t), no = r) : Fi(t));
        break;
      default:
        Fi(t);
    }
  }
  function Sv(t) {
    var r = t.alternate;
    if (r !== null && (t = r.child, t !== null)) {
      r.child = null;
      do
        r = t.sibling, t.sibling = null, t = r;
      while (t !== null);
    }
  }
  function ro(t) {
    var r = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (r !== null)
        for (var s = 0; s < r.length; s++) {
          var l = r[s];
          Ht = l, wv(
            l,
            t
          );
        }
      Sv(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        xv(t), t = t.sibling;
  }
  function xv(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ro(t), t.flags & 2048 && sa(9, t, t.return);
        break;
      case 3:
        ro(t);
        break;
      case 12:
        ro(t);
        break;
      case 22:
        var r = t.stateNode;
        t.memoizedState !== null && r._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (r._visibility &= -3, $l(t)) : ro(t);
        break;
      default:
        ro(t);
    }
  }
  function $l(t) {
    var r = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (r !== null)
        for (var s = 0; s < r.length; s++) {
          var l = r[s];
          Ht = l, wv(
            l,
            t
          );
        }
      Sv(t);
    }
    for (t = t.child; t !== null; ) {
      switch (r = t, r.tag) {
        case 0:
        case 11:
        case 15:
          sa(8, r, r.return), $l(r);
          break;
        case 22:
          s = r.stateNode, s._visibility & 2 && (s._visibility &= -3, $l(r));
          break;
        default:
          $l(r);
      }
      t = t.sibling;
    }
  }
  function wv(t, r) {
    for (; Ht !== null; ) {
      var s = Ht;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          sa(8, s, r);
          break;
        case 23:
        case 22:
          if (s.memoizedState !== null && s.memoizedState.cachePool !== null) {
            var l = s.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Bs(s.memoizedState.cache);
      }
      if (l = s.child, l !== null) l.return = s, Ht = l;
      else
        e: for (s = t; Ht !== null; ) {
          l = Ht;
          var h = l.sibling, _ = l.return;
          if (pv(l), l === s) {
            Ht = null;
            break e;
          }
          if (h !== null) {
            h.return = _, Ht = h;
            break e;
          }
          Ht = _;
        }
    }
  }
  var X2 = {
    getCacheForType: function(t) {
      var r = tn(Rt), s = r.data.get(t);
      return s === void 0 && (s = t(), r.data.set(t, s)), s;
    }
  }, Q2 = typeof WeakMap == "function" ? WeakMap : Map, Ke = 0, ut = null, Ue = null, Ge = 0, We = 0, Nn = null, ua = !1, Hi = !1, fd = !1, Br = 0, St = 0, ca = 0, Xa = 0, dd = 0, Gn = 0, qi = 0, ao = null, mn = null, hd = !1, pd = 0, Xl = 1 / 0, Ql = null, fa = null, Xt = 0, da = null, Zi = null, Gi = 0, md = 0, gd = null, Ev = null, io = 0, vd = null;
  function Tn() {
    if ((Ke & 2) !== 0 && Ge !== 0)
      return Ge & -Ge;
    if (B.T !== null) {
      var t = Mi;
      return t !== 0 ? t : Ed();
    }
    return ol();
  }
  function Cv() {
    Gn === 0 && (Gn = (Ge & 536870912) === 0 || Je ? Qr() : 536870912);
    var t = Zn.current;
    return t !== null && (t.flags |= 32), Gn;
  }
  function On(t, r, s) {
    (t === ut && (We === 2 || We === 9) || t.cancelPendingCommit !== null) && (Vi(t, 0), ha(
      t,
      Ge,
      Gn,
      !1
    )), ja(t, s), ((Ke & 2) === 0 || t !== ut) && (t === ut && ((Ke & 2) === 0 && (Xa |= s), St === 4 && ha(
      t,
      Ge,
      Gn,
      !1
    )), mr(t));
  }
  function Av(t, r, s) {
    if ((Ke & 6) !== 0) throw Error(i(327));
    var l = !s && (r & 124) === 0 && (r & t.expiredLanes) === 0 || en(t, r), h = l ? W2(t, r) : bd(t, r, !0), _ = l;
    do {
      if (h === 0) {
        Hi && !l && ha(t, r, 0, !1);
        break;
      } else {
        if (s = t.current.alternate, _ && !J2(s)) {
          h = bd(t, r, !1), _ = !1;
          continue;
        }
        if (h === 2) {
          if (_ = r, t.errorRecoveryDisabledLanes & _)
            var C = 0;
          else
            C = t.pendingLanes & -536870913, C = C !== 0 ? C : C & 536870912 ? 536870912 : 0;
          if (C !== 0) {
            r = C;
            e: {
              var O = t;
              h = ao;
              var R = O.current.memoizedState.isDehydrated;
              if (R && (Vi(O, C).flags |= 256), C = bd(
                O,
                C,
                !1
              ), C !== 2) {
                if (fd && !R) {
                  O.errorRecoveryDisabledLanes |= _, Xa |= _, h = 4;
                  break e;
                }
                _ = mn, mn = h, _ !== null && (mn === null ? mn = _ : mn.push.apply(
                  mn,
                  _
                ));
              }
              h = C;
            }
            if (_ = !1, h !== 2) continue;
          }
        }
        if (h === 1) {
          Vi(t, 0), ha(t, r, 0, !0);
          break;
        }
        e: {
          switch (l = t, _ = h, _) {
            case 0:
            case 1:
              throw Error(i(345));
            case 4:
              if ((r & 4194048) !== r) break;
            case 6:
              ha(
                l,
                r,
                Gn,
                !ua
              );
              break e;
            case 2:
              mn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i(329));
          }
          if ((r & 62914560) === r && (h = pd + 300 - Qe(), 10 < h)) {
            if (ha(
              l,
              r,
              Gn,
              !ua
            ), Yt(l, 0, !0) !== 0) break e;
            l.timeoutHandle = ty(
              Nv.bind(
                null,
                l,
                s,
                mn,
                Ql,
                hd,
                r,
                Gn,
                Xa,
                qi,
                ua,
                _,
                2,
                -0,
                0
              ),
              h
            );
            break e;
          }
          Nv(
            l,
            s,
            mn,
            Ql,
            hd,
            r,
            Gn,
            Xa,
            qi,
            ua,
            _,
            0,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    mr(t);
  }
  function Nv(t, r, s, l, h, _, C, O, R, Z, ee, re, V, $) {
    if (t.timeoutHandle = -1, re = r.subtreeFlags, (re & 8192 || (re & 16785408) === 16785408) && (ho = { stylesheets: null, count: 0, unsuspend: MS }, bv(r), re = RS(), re !== null)) {
      t.cancelPendingCommit = re(
        Rv.bind(
          null,
          t,
          r,
          _,
          s,
          l,
          h,
          C,
          O,
          R,
          ee,
          1,
          V,
          $
        )
      ), ha(t, _, C, !Z);
      return;
    }
    Rv(
      t,
      r,
      _,
      s,
      l,
      h,
      C,
      O,
      R
    );
  }
  function J2(t) {
    for (var r = t; ; ) {
      var s = r.tag;
      if ((s === 0 || s === 11 || s === 15) && r.flags & 16384 && (s = r.updateQueue, s !== null && (s = s.stores, s !== null)))
        for (var l = 0; l < s.length; l++) {
          var h = s[l], _ = h.getSnapshot;
          h = h.value;
          try {
            if (!wn(_(), h)) return !1;
          } catch {
            return !1;
          }
        }
      if (s = r.child, r.subtreeFlags & 16384 && s !== null)
        s.return = r, r = s;
      else {
        if (r === t) break;
        for (; r.sibling === null; ) {
          if (r.return === null || r.return === t) return !0;
          r = r.return;
        }
        r.sibling.return = r.return, r = r.sibling;
      }
    }
    return !0;
  }
  function ha(t, r, s, l) {
    r &= ~dd, r &= ~Xa, t.suspendedLanes |= r, t.pingedLanes &= ~r, l && (t.warmLanes |= r), l = t.expirationTimes;
    for (var h = r; 0 < h; ) {
      var _ = 31 - Vt(h), C = 1 << _;
      l[_] = -1, h &= ~C;
    }
    s !== 0 && sl(t, s, r);
  }
  function Jl() {
    return (Ke & 6) === 0 ? (so(0), !1) : !0;
  }
  function yd() {
    if (Ue !== null) {
      if (We === 0)
        var t = Ue.return;
      else
        t = Ue, kr = qa = null, zf(t), Pi = null, Qs = 0, t = Ue;
      for (; t !== null; )
        sv(t.alternate, t), t = t.return;
      Ue = null;
    }
  }
  function Vi(t, r) {
    var s = t.timeoutHandle;
    s !== -1 && (t.timeoutHandle = -1, mS(s)), s = t.cancelPendingCommit, s !== null && (t.cancelPendingCommit = null, s()), yd(), ut = t, Ue = s = Tr(t.current, null), Ge = r, We = 0, Nn = null, ua = !1, Hi = en(t, r), fd = !1, qi = Gn = dd = Xa = ca = St = 0, mn = ao = null, hd = !1, (r & 8) !== 0 && (r |= r & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= r; 0 < l; ) {
        var h = 31 - Vt(l), _ = 1 << h;
        r |= t[h], l &= ~_;
      }
    return Br = r, _l(), s;
  }
  function Tv(t, r) {
    ze = null, B.H = Pl, r === Fs || r === Tl ? (r = Gm(), We = 3) : r === Hm ? (r = Gm(), We = 4) : We = r === Vg ? 8 : r !== null && typeof r == "object" && typeof r.then == "function" ? 6 : 1, Nn = r, Ue === null && (St = 1, ql(
      t,
      Un(r, t.current)
    ));
  }
  function Ov() {
    var t = B.H;
    return B.H = Pl, t === null ? Pl : t;
  }
  function Dv() {
    var t = B.A;
    return B.A = X2, t;
  }
  function _d() {
    St = 4, ua || (Ge & 4194048) !== Ge && Zn.current !== null || (Hi = !0), (ca & 134217727) === 0 && (Xa & 134217727) === 0 || ut === null || ha(
      ut,
      Ge,
      Gn,
      !1
    );
  }
  function bd(t, r, s) {
    var l = Ke;
    Ke |= 2;
    var h = Ov(), _ = Dv();
    (ut !== t || Ge !== r) && (Ql = null, Vi(t, r)), r = !1;
    var C = St;
    e: do
      try {
        if (We !== 0 && Ue !== null) {
          var O = Ue, R = Nn;
          switch (We) {
            case 8:
              yd(), C = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Zn.current === null && (r = !0);
              var Z = We;
              if (We = 0, Nn = null, Yi(t, O, R, Z), s && Hi) {
                C = 0;
                break e;
              }
              break;
            default:
              Z = We, We = 0, Nn = null, Yi(t, O, R, Z);
          }
        }
        K2(), C = St;
        break;
      } catch (ee) {
        Tv(t, ee);
      }
    while (!0);
    return r && t.shellSuspendCounter++, kr = qa = null, Ke = l, B.H = h, B.A = _, Ue === null && (ut = null, Ge = 0, _l()), C;
  }
  function K2() {
    for (; Ue !== null; ) kv(Ue);
  }
  function W2(t, r) {
    var s = Ke;
    Ke |= 2;
    var l = Ov(), h = Dv();
    ut !== t || Ge !== r ? (Ql = null, Xl = Qe() + 500, Vi(t, r)) : Hi = en(
      t,
      r
    );
    e: do
      try {
        if (We !== 0 && Ue !== null) {
          r = Ue;
          var _ = Nn;
          t: switch (We) {
            case 1:
              We = 0, Nn = null, Yi(t, r, _, 1);
              break;
            case 2:
            case 9:
              if (qm(_)) {
                We = 0, Nn = null, Mv(r);
                break;
              }
              r = function() {
                We !== 2 && We !== 9 || ut !== t || (We = 7), mr(t);
              }, _.then(r, r);
              break e;
            case 3:
              We = 7;
              break e;
            case 4:
              We = 5;
              break e;
            case 7:
              qm(_) ? (We = 0, Nn = null, Mv(r)) : (We = 0, Nn = null, Yi(t, r, _, 7));
              break;
            case 5:
              var C = null;
              switch (Ue.tag) {
                case 26:
                  C = Ue.memoizedState;
                case 5:
                case 27:
                  var O = Ue;
                  if (!C || hy(C)) {
                    We = 0, Nn = null;
                    var R = O.sibling;
                    if (R !== null) Ue = R;
                    else {
                      var Z = O.return;
                      Z !== null ? (Ue = Z, Kl(Z)) : Ue = null;
                    }
                    break t;
                  }
              }
              We = 0, Nn = null, Yi(t, r, _, 5);
              break;
            case 6:
              We = 0, Nn = null, Yi(t, r, _, 6);
              break;
            case 8:
              yd(), St = 6;
              break e;
            default:
              throw Error(i(462));
          }
        }
        eS();
        break;
      } catch (ee) {
        Tv(t, ee);
      }
    while (!0);
    return kr = qa = null, B.H = l, B.A = h, Ke = s, Ue !== null ? 0 : (ut = null, Ge = 0, _l(), St);
  }
  function eS() {
    for (; Ue !== null && !Bt(); )
      kv(Ue);
  }
  function kv(t) {
    var r = av(t.alternate, t, Br);
    t.memoizedProps = t.pendingProps, r === null ? Kl(t) : Ue = r;
  }
  function Mv(t) {
    var r = t, s = r.alternate;
    switch (r.tag) {
      case 15:
      case 0:
        r = Kg(
          s,
          r,
          r.pendingProps,
          r.type,
          void 0,
          Ge
        );
        break;
      case 11:
        r = Kg(
          s,
          r,
          r.pendingProps,
          r.type.render,
          r.ref,
          Ge
        );
        break;
      case 5:
        zf(r);
      default:
        sv(s, r), r = Ue = jm(r, Br), r = av(s, r, Br);
    }
    t.memoizedProps = t.pendingProps, r === null ? Kl(t) : Ue = r;
  }
  function Yi(t, r, s, l) {
    kr = qa = null, zf(r), Pi = null, Qs = 0;
    var h = r.return;
    try {
      if (q2(
        t,
        h,
        r,
        s,
        Ge
      )) {
        St = 1, ql(
          t,
          Un(s, t.current)
        ), Ue = null;
        return;
      }
    } catch (_) {
      if (h !== null) throw Ue = h, _;
      St = 1, ql(
        t,
        Un(s, t.current)
      ), Ue = null;
      return;
    }
    r.flags & 32768 ? (Je || l === 1 ? t = !0 : Hi || (Ge & 536870912) !== 0 ? t = !1 : (ua = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Zn.current, l !== null && l.tag === 13 && (l.flags |= 16384))), jv(r, t)) : Kl(r);
  }
  function Kl(t) {
    var r = t;
    do {
      if ((r.flags & 32768) !== 0) {
        jv(
          r,
          ua
        );
        return;
      }
      t = r.return;
      var s = G2(
        r.alternate,
        r,
        Br
      );
      if (s !== null) {
        Ue = s;
        return;
      }
      if (r = r.sibling, r !== null) {
        Ue = r;
        return;
      }
      Ue = r = t;
    } while (r !== null);
    St === 0 && (St = 5);
  }
  function jv(t, r) {
    do {
      var s = V2(t.alternate, t);
      if (s !== null) {
        s.flags &= 32767, Ue = s;
        return;
      }
      if (s = t.return, s !== null && (s.flags |= 32768, s.subtreeFlags = 0, s.deletions = null), !r && (t = t.sibling, t !== null)) {
        Ue = t;
        return;
      }
      Ue = t = s;
    } while (t !== null);
    St = 6, Ue = null;
  }
  function Rv(t, r, s, l, h, _, C, O, R) {
    t.cancelPendingCommit = null;
    do
      Wl();
    while (Xt !== 0);
    if ((Ke & 6) !== 0) throw Error(i(327));
    if (r !== null) {
      if (r === t.current) throw Error(i(177));
      if (_ = r.lanes | r.childLanes, _ |= cf, Pc(
        t,
        s,
        _,
        C,
        O,
        R
      ), t === ut && (Ue = ut = null, Ge = 0), Zi = r, da = t, Gi = s, md = _, gd = h, Ev = l, (r.subtreeFlags & 10256) !== 0 || (r.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, aS(Se, function() {
        return Bv(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), l = (r.flags & 13878) !== 0, (r.subtreeFlags & 13878) !== 0 || l) {
        l = B.T, B.T = null, h = ne.p, ne.p = 2, C = Ke, Ke |= 4;
        try {
          Y2(t, r, s);
        } finally {
          Ke = C, ne.p = h, B.T = l;
        }
      }
      Xt = 1, zv(), Lv(), Iv();
    }
  }
  function zv() {
    if (Xt === 1) {
      Xt = 0;
      var t = da, r = Zi, s = (r.flags & 13878) !== 0;
      if ((r.subtreeFlags & 13878) !== 0 || s) {
        s = B.T, B.T = null;
        var l = ne.p;
        ne.p = 2;
        var h = Ke;
        Ke |= 4;
        try {
          vv(r, t);
          var _ = Md, C = wm(t.containerInfo), O = _.focusedElem, R = _.selectionRange;
          if (C !== O && O && O.ownerDocument && xm(
            O.ownerDocument.documentElement,
            O
          )) {
            if (R !== null && af(O)) {
              var Z = R.start, ee = R.end;
              if (ee === void 0 && (ee = Z), "selectionStart" in O)
                O.selectionStart = Z, O.selectionEnd = Math.min(
                  ee,
                  O.value.length
                );
              else {
                var re = O.ownerDocument || document, V = re && re.defaultView || window;
                if (V.getSelection) {
                  var $ = V.getSelection(), Te = O.textContent.length, Ce = Math.min(R.start, Te), at = R.end === void 0 ? Ce : Math.min(R.end, Te);
                  !$.extend && Ce > at && (C = at, at = Ce, Ce = C);
                  var U = Sm(
                    O,
                    Ce
                  ), I = Sm(
                    O,
                    at
                  );
                  if (U && I && ($.rangeCount !== 1 || $.anchorNode !== U.node || $.anchorOffset !== U.offset || $.focusNode !== I.node || $.focusOffset !== I.offset)) {
                    var H = re.createRange();
                    H.setStart(U.node, U.offset), $.removeAllRanges(), Ce > at ? ($.addRange(H), $.extend(I.node, I.offset)) : (H.setEnd(I.node, I.offset), $.addRange(H));
                  }
                }
              }
            }
            for (re = [], $ = O; $ = $.parentNode; )
              $.nodeType === 1 && re.push({
                element: $,
                left: $.scrollLeft,
                top: $.scrollTop
              });
            for (typeof O.focus == "function" && O.focus(), O = 0; O < re.length; O++) {
              var te = re[O];
              te.element.scrollLeft = te.left, te.element.scrollTop = te.top;
            }
          }
          fu = !!kd, Md = kd = null;
        } finally {
          Ke = h, ne.p = l, B.T = s;
        }
      }
      t.current = r, Xt = 2;
    }
  }
  function Lv() {
    if (Xt === 2) {
      Xt = 0;
      var t = da, r = Zi, s = (r.flags & 8772) !== 0;
      if ((r.subtreeFlags & 8772) !== 0 || s) {
        s = B.T, B.T = null;
        var l = ne.p;
        ne.p = 2;
        var h = Ke;
        Ke |= 4;
        try {
          hv(t, r.alternate, r);
        } finally {
          Ke = h, ne.p = l, B.T = s;
        }
      }
      Xt = 3;
    }
  }
  function Iv() {
    if (Xt === 4 || Xt === 3) {
      Xt = 0, Pe();
      var t = da, r = Zi, s = Gi, l = Ev;
      (r.subtreeFlags & 10256) !== 0 || (r.flags & 10256) !== 0 ? Xt = 5 : (Xt = 0, Zi = da = null, Pv(t, t.pendingLanes));
      var h = t.pendingLanes;
      if (h === 0 && (fa = null), xs(s), r = r.stateNode, mt && typeof mt.onCommitFiberRoot == "function")
        try {
          mt.onCommitFiberRoot(
            Kn,
            r,
            void 0,
            (r.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        r = B.T, h = ne.p, ne.p = 2, B.T = null;
        try {
          for (var _ = t.onRecoverableError, C = 0; C < l.length; C++) {
            var O = l[C];
            _(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          B.T = r, ne.p = h;
        }
      }
      (Gi & 3) !== 0 && Wl(), mr(t), h = t.pendingLanes, (s & 4194090) !== 0 && (h & 42) !== 0 ? t === vd ? io++ : (io = 0, vd = t) : io = 0, so(0);
    }
  }
  function Pv(t, r) {
    (t.pooledCacheLanes &= r) === 0 && (r = t.pooledCache, r != null && (t.pooledCache = null, Bs(r)));
  }
  function Wl(t) {
    return zv(), Lv(), Iv(), Bv();
  }
  function Bv() {
    if (Xt !== 5) return !1;
    var t = da, r = md;
    md = 0;
    var s = xs(Gi), l = B.T, h = ne.p;
    try {
      ne.p = 32 > s ? 32 : s, B.T = null, s = gd, gd = null;
      var _ = da, C = Gi;
      if (Xt = 0, Zi = da = null, Gi = 0, (Ke & 6) !== 0) throw Error(i(331));
      var O = Ke;
      if (Ke |= 4, xv(_.current), _v(
        _,
        _.current,
        C,
        s
      ), Ke = O, so(0, !1), mt && typeof mt.onPostCommitFiberRoot == "function")
        try {
          mt.onPostCommitFiberRoot(Kn, _);
        } catch {
        }
      return !0;
    } finally {
      ne.p = h, B.T = l, Pv(t, r);
    }
  }
  function Uv(t, r, s) {
    r = Un(s, r), r = Xf(t.stateNode, r, 2), t = na(t, r, 2), t !== null && (ja(t, 2), mr(t));
  }
  function lt(t, r, s) {
    if (t.tag === 3)
      Uv(t, t, s);
    else
      for (; r !== null; ) {
        if (r.tag === 3) {
          Uv(
            r,
            t,
            s
          );
          break;
        } else if (r.tag === 1) {
          var l = r.stateNode;
          if (typeof r.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (fa === null || !fa.has(l))) {
            t = Un(s, t), s = Zg(2), l = na(r, s, 2), l !== null && (Gg(
              s,
              l,
              r,
              t
            ), ja(l, 2), mr(l));
            break;
          }
        }
        r = r.return;
      }
  }
  function Sd(t, r, s) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new Q2();
      var h = /* @__PURE__ */ new Set();
      l.set(r, h);
    } else
      h = l.get(r), h === void 0 && (h = /* @__PURE__ */ new Set(), l.set(r, h));
    h.has(s) || (fd = !0, h.add(s), t = tS.bind(null, t, r, s), r.then(t, t));
  }
  function tS(t, r, s) {
    var l = t.pingCache;
    l !== null && l.delete(r), t.pingedLanes |= t.suspendedLanes & s, t.warmLanes &= ~s, ut === t && (Ge & s) === s && (St === 4 || St === 3 && (Ge & 62914560) === Ge && 300 > Qe() - pd ? (Ke & 2) === 0 && Vi(t, 0) : dd |= s, qi === Ge && (qi = 0)), mr(t);
  }
  function Fv(t, r) {
    r === 0 && (r = il()), t = Ti(t, r), t !== null && (ja(t, r), mr(t));
  }
  function nS(t) {
    var r = t.memoizedState, s = 0;
    r !== null && (s = r.retryLane), Fv(t, s);
  }
  function rS(t, r) {
    var s = 0;
    switch (t.tag) {
      case 13:
        var l = t.stateNode, h = t.memoizedState;
        h !== null && (s = h.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(i(314));
    }
    l !== null && l.delete(r), Fv(t, s);
  }
  function aS(t, r) {
    return Wt(t, r);
  }
  var eu = null, $i = null, xd = !1, tu = !1, wd = !1, Qa = 0;
  function mr(t) {
    t !== $i && t.next === null && ($i === null ? eu = $i = t : $i = $i.next = t), tu = !0, xd || (xd = !0, sS());
  }
  function so(t, r) {
    if (!wd && tu) {
      wd = !0;
      do
        for (var s = !1, l = eu; l !== null; ) {
          if (t !== 0) {
            var h = l.pendingLanes;
            if (h === 0) var _ = 0;
            else {
              var C = l.suspendedLanes, O = l.pingedLanes;
              _ = (1 << 31 - Vt(42 | t) + 1) - 1, _ &= h & ~(C & ~O), _ = _ & 201326741 ? _ & 201326741 | 1 : _ ? _ | 2 : 0;
            }
            _ !== 0 && (s = !0, Gv(l, _));
          } else
            _ = Ge, _ = Yt(
              l,
              l === ut ? _ : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (_ & 3) === 0 || en(l, _) || (s = !0, Gv(l, _));
          l = l.next;
        }
      while (s);
      wd = !1;
    }
  }
  function iS() {
    Hv();
  }
  function Hv() {
    tu = xd = !1;
    var t = 0;
    Qa !== 0 && (pS() && (t = Qa), Qa = 0);
    for (var r = Qe(), s = null, l = eu; l !== null; ) {
      var h = l.next, _ = qv(l, r);
      _ === 0 ? (l.next = null, s === null ? eu = h : s.next = h, h === null && ($i = s)) : (s = l, (t !== 0 || (_ & 3) !== 0) && (tu = !0)), l = h;
    }
    so(t);
  }
  function qv(t, r) {
    for (var s = t.suspendedLanes, l = t.pingedLanes, h = t.expirationTimes, _ = t.pendingLanes & -62914561; 0 < _; ) {
      var C = 31 - Vt(_), O = 1 << C, R = h[C];
      R === -1 ? ((O & s) === 0 || (O & l) !== 0) && (h[C] = gi(O, r)) : R <= r && (t.expiredLanes |= O), _ &= ~O;
    }
    if (r = ut, s = Ge, s = Yt(
      t,
      t === r ? s : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, s === 0 || t === r && (We === 2 || We === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && _t(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((s & 3) === 0 || en(t, s)) {
      if (r = s & -s, r === t.callbackPriority) return r;
      switch (l !== null && _t(l), xs(s)) {
        case 2:
        case 8:
          s = be;
          break;
        case 32:
          s = Se;
          break;
        case 268435456:
          s = qe;
          break;
        default:
          s = Se;
      }
      return l = Zv.bind(null, t), s = Wt(s, l), t.callbackPriority = r, t.callbackNode = s, r;
    }
    return l !== null && l !== null && _t(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Zv(t, r) {
    if (Xt !== 0 && Xt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var s = t.callbackNode;
    if (Wl() && t.callbackNode !== s)
      return null;
    var l = Ge;
    return l = Yt(
      t,
      t === ut ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (Av(t, l, r), qv(t, Qe()), t.callbackNode != null && t.callbackNode === s ? Zv.bind(null, t) : null);
  }
  function Gv(t, r) {
    if (Wl()) return null;
    Av(t, r, !0);
  }
  function sS() {
    gS(function() {
      (Ke & 6) !== 0 ? Wt(
        et,
        iS
      ) : Hv();
    });
  }
  function Ed() {
    return Qa === 0 && (Qa = Qr()), Qa;
  }
  function Vv(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : dl("" + t);
  }
  function Yv(t, r) {
    var s = r.ownerDocument.createElement("input");
    return s.name = r.name, s.value = r.value, t.id && s.setAttribute("form", t.id), r.parentNode.insertBefore(s, r), t = new FormData(t), s.parentNode.removeChild(s), t;
  }
  function oS(t, r, s, l, h) {
    if (r === "submit" && s && s.stateNode === h) {
      var _ = Vv(
        (h[F] || null).action
      ), C = l.submitter;
      C && (r = (r = C[F] || null) ? Vv(r.formAction) : C.getAttribute("formAction"), r !== null && (_ = r, C = null));
      var O = new gl(
        "action",
        "action",
        null,
        l,
        h
      );
      t.push({
        event: O,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Qa !== 0) {
                  var R = C ? Yv(h, C) : new FormData(h);
                  Zf(
                    s,
                    {
                      pending: !0,
                      data: R,
                      method: h.method,
                      action: _
                    },
                    null,
                    R
                  );
                }
              } else
                typeof _ == "function" && (O.preventDefault(), R = C ? Yv(h, C) : new FormData(h), Zf(
                  s,
                  {
                    pending: !0,
                    data: R,
                    method: h.method,
                    action: _
                  },
                  _,
                  R
                ));
            },
            currentTarget: h
          }
        ]
      });
    }
  }
  for (var Cd = 0; Cd < uf.length; Cd++) {
    var Ad = uf[Cd], lS = Ad.toLowerCase(), uS = Ad[0].toUpperCase() + Ad.slice(1);
    er(
      lS,
      "on" + uS
    );
  }
  er(Am, "onAnimationEnd"), er(Nm, "onAnimationIteration"), er(Tm, "onAnimationStart"), er("dblclick", "onDoubleClick"), er("focusin", "onFocus"), er("focusout", "onBlur"), er(A2, "onTransitionRun"), er(N2, "onTransitionStart"), er(T2, "onTransitionCancel"), er(Om, "onTransitionEnd"), yi("onMouseEnter", ["mouseout", "mouseover"]), yi("onMouseLeave", ["mouseout", "mouseover"]), yi("onPointerEnter", ["pointerout", "pointerover"]), yi("onPointerLeave", ["pointerout", "pointerover"]), Ra(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ra(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ra("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ra(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ra(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ra(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var oo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), cS = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oo)
  );
  function $v(t, r) {
    r = (r & 4) !== 0;
    for (var s = 0; s < t.length; s++) {
      var l = t[s], h = l.event;
      l = l.listeners;
      e: {
        var _ = void 0;
        if (r)
          for (var C = l.length - 1; 0 <= C; C--) {
            var O = l[C], R = O.instance, Z = O.currentTarget;
            if (O = O.listener, R !== _ && h.isPropagationStopped())
              break e;
            _ = O, h.currentTarget = Z;
            try {
              _(h);
            } catch (ee) {
              Hl(ee);
            }
            h.currentTarget = null, _ = R;
          }
        else
          for (C = 0; C < l.length; C++) {
            if (O = l[C], R = O.instance, Z = O.currentTarget, O = O.listener, R !== _ && h.isPropagationStopped())
              break e;
            _ = O, h.currentTarget = Z;
            try {
              _(h);
            } catch (ee) {
              Hl(ee);
            }
            h.currentTarget = null, _ = R;
          }
      }
    }
  }
  function Fe(t, r) {
    var s = r[ue];
    s === void 0 && (s = r[ue] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    s.has(l) || (Xv(r, t, 2, !1), s.add(l));
  }
  function Nd(t, r, s) {
    var l = 0;
    r && (l |= 4), Xv(
      s,
      t,
      l,
      r
    );
  }
  var nu = "_reactListening" + Math.random().toString(36).slice(2);
  function Td(t) {
    if (!t[nu]) {
      t[nu] = !0, Hp.forEach(function(s) {
        s !== "selectionchange" && (cS.has(s) || Nd(s, !1, t), Nd(s, !0, t));
      });
      var r = t.nodeType === 9 ? t : t.ownerDocument;
      r === null || r[nu] || (r[nu] = !0, Nd("selectionchange", !1, r));
    }
  }
  function Xv(t, r, s, l) {
    switch (_y(r)) {
      case 2:
        var h = IS;
        break;
      case 8:
        h = PS;
        break;
      default:
        h = Hd;
    }
    s = h.bind(
      null,
      r,
      s,
      t
    ), h = void 0, !Xc || r !== "touchstart" && r !== "touchmove" && r !== "wheel" || (h = !0), l ? h !== void 0 ? t.addEventListener(r, s, {
      capture: !0,
      passive: h
    }) : t.addEventListener(r, s, !0) : h !== void 0 ? t.addEventListener(r, s, {
      passive: h
    }) : t.addEventListener(r, s, !1);
  }
  function Od(t, r, s, l, h) {
    var _ = l;
    if ((r & 1) === 0 && (r & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var C = l.tag;
        if (C === 3 || C === 4) {
          var O = l.stateNode.containerInfo;
          if (O === h) break;
          if (C === 4)
            for (C = l.return; C !== null; ) {
              var R = C.tag;
              if ((R === 3 || R === 4) && C.stateNode.containerInfo === h)
                return;
              C = C.return;
            }
          for (; O !== null; ) {
            if (C = Ct(O), C === null) return;
            if (R = C.tag, R === 5 || R === 6 || R === 26 || R === 27) {
              l = _ = C;
              continue e;
            }
            O = O.parentNode;
          }
        }
        l = l.return;
      }
    nm(function() {
      var Z = _, ee = Yc(s), re = [];
      e: {
        var V = Dm.get(t);
        if (V !== void 0) {
          var $ = gl, Te = t;
          switch (t) {
            case "keypress":
              if (pl(s) === 0) break e;
            case "keydown":
            case "keyup":
              $ = a2;
              break;
            case "focusin":
              Te = "focus", $ = Wc;
              break;
            case "focusout":
              Te = "blur", $ = Wc;
              break;
            case "beforeblur":
            case "afterblur":
              $ = Wc;
              break;
            case "click":
              if (s.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              $ = im;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              $ = Vb;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              $ = o2;
              break;
            case Am:
            case Nm:
            case Tm:
              $ = Xb;
              break;
            case Om:
              $ = u2;
              break;
            case "scroll":
            case "scrollend":
              $ = Zb;
              break;
            case "wheel":
              $ = f2;
              break;
            case "copy":
            case "cut":
            case "paste":
              $ = Jb;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              $ = om;
              break;
            case "toggle":
            case "beforetoggle":
              $ = h2;
          }
          var Ce = (r & 4) !== 0, at = !Ce && (t === "scroll" || t === "scrollend"), U = Ce ? V !== null ? V + "Capture" : null : V;
          Ce = [];
          for (var I = Z, H; I !== null; ) {
            var te = I;
            if (H = te.stateNode, te = te.tag, te !== 5 && te !== 26 && te !== 27 || H === null || U === null || (te = As(I, U), te != null && Ce.push(
              lo(I, te, H)
            )), at) break;
            I = I.return;
          }
          0 < Ce.length && (V = new $(
            V,
            Te,
            null,
            s,
            ee
          ), re.push({ event: V, listeners: Ce }));
        }
      }
      if ((r & 7) === 0) {
        e: {
          if (V = t === "mouseover" || t === "pointerover", $ = t === "mouseout" || t === "pointerout", V && s !== Vc && (Te = s.relatedTarget || s.fromElement) && (Ct(Te) || Te[K]))
            break e;
          if (($ || V) && (V = ee.window === ee ? ee : (V = ee.ownerDocument) ? V.defaultView || V.parentWindow : window, $ ? (Te = s.relatedTarget || s.toElement, $ = Z, Te = Te ? Ct(Te) : null, Te !== null && (at = u(Te), Ce = Te.tag, Te !== at || Ce !== 5 && Ce !== 27 && Ce !== 6) && (Te = null)) : ($ = null, Te = Z), $ !== Te)) {
            if (Ce = im, te = "onMouseLeave", U = "onMouseEnter", I = "mouse", (t === "pointerout" || t === "pointerover") && (Ce = om, te = "onPointerLeave", U = "onPointerEnter", I = "pointer"), at = $ == null ? V : Cs($), H = Te == null ? V : Cs(Te), V = new Ce(
              te,
              I + "leave",
              $,
              s,
              ee
            ), V.target = at, V.relatedTarget = H, te = null, Ct(ee) === Z && (Ce = new Ce(
              U,
              I + "enter",
              Te,
              s,
              ee
            ), Ce.target = H, Ce.relatedTarget = at, te = Ce), at = te, $ && Te)
              t: {
                for (Ce = $, U = Te, I = 0, H = Ce; H; H = Xi(H))
                  I++;
                for (H = 0, te = U; te; te = Xi(te))
                  H++;
                for (; 0 < I - H; )
                  Ce = Xi(Ce), I--;
                for (; 0 < H - I; )
                  U = Xi(U), H--;
                for (; I--; ) {
                  if (Ce === U || U !== null && Ce === U.alternate)
                    break t;
                  Ce = Xi(Ce), U = Xi(U);
                }
                Ce = null;
              }
            else Ce = null;
            $ !== null && Qv(
              re,
              V,
              $,
              Ce,
              !1
            ), Te !== null && at !== null && Qv(
              re,
              at,
              Te,
              Ce,
              !0
            );
          }
        }
        e: {
          if (V = Z ? Cs(Z) : window, $ = V.nodeName && V.nodeName.toLowerCase(), $ === "select" || $ === "input" && V.type === "file")
            var ye = mm;
          else if (hm(V))
            if (gm)
              ye = w2;
            else {
              ye = S2;
              var Ie = b2;
            }
          else
            $ = V.nodeName, !$ || $.toLowerCase() !== "input" || V.type !== "checkbox" && V.type !== "radio" ? Z && Gc(Z.elementType) && (ye = mm) : ye = x2;
          if (ye && (ye = ye(t, Z))) {
            pm(
              re,
              ye,
              s,
              ee
            );
            break e;
          }
          Ie && Ie(t, V, Z), t === "focusout" && Z && V.type === "number" && Z.memoizedProps.value != null && Zc(V, "number", V.value);
        }
        switch (Ie = Z ? Cs(Z) : window, t) {
          case "focusin":
            (hm(Ie) || Ie.contentEditable === "true") && (Ci = Ie, sf = Z, Rs = null);
            break;
          case "focusout":
            Rs = sf = Ci = null;
            break;
          case "mousedown":
            of = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            of = !1, Em(re, s, ee);
            break;
          case "selectionchange":
            if (C2) break;
          case "keydown":
          case "keyup":
            Em(re, s, ee);
        }
        var xe;
        if (tf)
          e: {
            switch (t) {
              case "compositionstart":
                var Ne = "onCompositionStart";
                break e;
              case "compositionend":
                Ne = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Ne = "onCompositionUpdate";
                break e;
            }
            Ne = void 0;
          }
        else
          Ei ? fm(t, s) && (Ne = "onCompositionEnd") : t === "keydown" && s.keyCode === 229 && (Ne = "onCompositionStart");
        Ne && (lm && s.locale !== "ko" && (Ei || Ne !== "onCompositionStart" ? Ne === "onCompositionEnd" && Ei && (xe = rm()) : (Kr = ee, Qc = "value" in Kr ? Kr.value : Kr.textContent, Ei = !0)), Ie = ru(Z, Ne), 0 < Ie.length && (Ne = new sm(
          Ne,
          t,
          null,
          s,
          ee
        ), re.push({ event: Ne, listeners: Ie }), xe ? Ne.data = xe : (xe = dm(s), xe !== null && (Ne.data = xe)))), (xe = m2 ? g2(t, s) : v2(t, s)) && (Ne = ru(Z, "onBeforeInput"), 0 < Ne.length && (Ie = new sm(
          "onBeforeInput",
          "beforeinput",
          null,
          s,
          ee
        ), re.push({
          event: Ie,
          listeners: Ne
        }), Ie.data = xe)), oS(
          re,
          t,
          Z,
          s,
          ee
        );
      }
      $v(re, r);
    });
  }
  function lo(t, r, s) {
    return {
      instance: t,
      listener: r,
      currentTarget: s
    };
  }
  function ru(t, r) {
    for (var s = r + "Capture", l = []; t !== null; ) {
      var h = t, _ = h.stateNode;
      if (h = h.tag, h !== 5 && h !== 26 && h !== 27 || _ === null || (h = As(t, s), h != null && l.unshift(
        lo(t, h, _)
      ), h = As(t, r), h != null && l.push(
        lo(t, h, _)
      )), t.tag === 3) return l;
      t = t.return;
    }
    return [];
  }
  function Xi(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Qv(t, r, s, l, h) {
    for (var _ = r._reactName, C = []; s !== null && s !== l; ) {
      var O = s, R = O.alternate, Z = O.stateNode;
      if (O = O.tag, R !== null && R === l) break;
      O !== 5 && O !== 26 && O !== 27 || Z === null || (R = Z, h ? (Z = As(s, _), Z != null && C.unshift(
        lo(s, Z, R)
      )) : h || (Z = As(s, _), Z != null && C.push(
        lo(s, Z, R)
      ))), s = s.return;
    }
    C.length !== 0 && t.push({ event: r, listeners: C });
  }
  var fS = /\r\n?/g, dS = /\u0000|\uFFFD/g;
  function Jv(t) {
    return (typeof t == "string" ? t : "" + t).replace(fS, `
`).replace(dS, "");
  }
  function Kv(t, r) {
    return r = Jv(r), Jv(t) === r;
  }
  function au() {
  }
  function rt(t, r, s, l, h, _) {
    switch (s) {
      case "children":
        typeof l == "string" ? r === "body" || r === "textarea" && l === "" || Si(t, l) : (typeof l == "number" || typeof l == "bigint") && r !== "body" && Si(t, "" + l);
        break;
      case "className":
        ul(t, "class", l);
        break;
      case "tabIndex":
        ul(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ul(t, s, l);
        break;
      case "style":
        em(t, l, _);
        break;
      case "data":
        if (r !== "object") {
          ul(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (r !== "a" || s !== "href")) {
          t.removeAttribute(s);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(s);
          break;
        }
        l = dl("" + l), t.setAttribute(s, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            s,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof _ == "function" && (s === "formAction" ? (r !== "input" && rt(t, r, "name", h.name, h, null), rt(
            t,
            r,
            "formEncType",
            h.formEncType,
            h,
            null
          ), rt(
            t,
            r,
            "formMethod",
            h.formMethod,
            h,
            null
          ), rt(
            t,
            r,
            "formTarget",
            h.formTarget,
            h,
            null
          )) : (rt(t, r, "encType", h.encType, h, null), rt(t, r, "method", h.method, h, null), rt(t, r, "target", h.target, h, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(s);
          break;
        }
        l = dl("" + l), t.setAttribute(s, l);
        break;
      case "onClick":
        l != null && (t.onclick = au);
        break;
      case "onScroll":
        l != null && Fe("scroll", t);
        break;
      case "onScrollEnd":
        l != null && Fe("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(i(61));
          if (s = l.__html, s != null) {
            if (h.children != null) throw Error(i(60));
            t.innerHTML = s;
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        s = dl("" + l), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          s
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(s, "" + l) : t.removeAttribute(s);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(s, "") : t.removeAttribute(s);
        break;
      case "capture":
      case "download":
        l === !0 ? t.setAttribute(s, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(s, l) : t.removeAttribute(s);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(s, l) : t.removeAttribute(s);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(s) : t.setAttribute(s, l);
        break;
      case "popover":
        Fe("beforetoggle", t), Fe("toggle", t), ll(t, "popover", l);
        break;
      case "xlinkActuate":
        Ar(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Ar(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Ar(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Ar(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Ar(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Ar(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Ar(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Ar(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Ar(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        ll(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < s.length) || s[0] !== "o" && s[0] !== "O" || s[1] !== "n" && s[1] !== "N") && (s = Hb.get(s) || s, ll(t, s, l));
    }
  }
  function Dd(t, r, s, l, h, _) {
    switch (s) {
      case "style":
        em(t, l, _);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(i(61));
          if (s = l.__html, s != null) {
            if (h.children != null) throw Error(i(60));
            t.innerHTML = s;
          }
        }
        break;
      case "children":
        typeof l == "string" ? Si(t, l) : (typeof l == "number" || typeof l == "bigint") && Si(t, "" + l);
        break;
      case "onScroll":
        l != null && Fe("scroll", t);
        break;
      case "onScrollEnd":
        l != null && Fe("scrollend", t);
        break;
      case "onClick":
        l != null && (t.onclick = au);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!qp.hasOwnProperty(s))
          e: {
            if (s[0] === "o" && s[1] === "n" && (h = s.endsWith("Capture"), r = s.slice(2, h ? s.length - 7 : void 0), _ = t[F] || null, _ = _ != null ? _[s] : null, typeof _ == "function" && t.removeEventListener(r, _, h), typeof l == "function")) {
              typeof _ != "function" && _ !== null && (s in t ? t[s] = null : t.hasAttribute(s) && t.removeAttribute(s)), t.addEventListener(r, l, h);
              break e;
            }
            s in t ? t[s] = l : l === !0 ? t.setAttribute(s, "") : ll(t, s, l);
          }
    }
  }
  function Qt(t, r, s) {
    switch (r) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Fe("error", t), Fe("load", t);
        var l = !1, h = !1, _;
        for (_ in s)
          if (s.hasOwnProperty(_)) {
            var C = s[_];
            if (C != null)
              switch (_) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  h = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(i(137, r));
                default:
                  rt(t, r, _, C, s, null);
              }
          }
        h && rt(t, r, "srcSet", s.srcSet, s, null), l && rt(t, r, "src", s.src, s, null);
        return;
      case "input":
        Fe("invalid", t);
        var O = _ = C = h = null, R = null, Z = null;
        for (l in s)
          if (s.hasOwnProperty(l)) {
            var ee = s[l];
            if (ee != null)
              switch (l) {
                case "name":
                  h = ee;
                  break;
                case "type":
                  C = ee;
                  break;
                case "checked":
                  R = ee;
                  break;
                case "defaultChecked":
                  Z = ee;
                  break;
                case "value":
                  _ = ee;
                  break;
                case "defaultValue":
                  O = ee;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (ee != null)
                    throw Error(i(137, r));
                  break;
                default:
                  rt(t, r, l, ee, s, null);
              }
          }
        Qp(
          t,
          _,
          O,
          R,
          Z,
          C,
          h,
          !1
        ), cl(t);
        return;
      case "select":
        Fe("invalid", t), l = C = _ = null;
        for (h in s)
          if (s.hasOwnProperty(h) && (O = s[h], O != null))
            switch (h) {
              case "value":
                _ = O;
                break;
              case "defaultValue":
                C = O;
                break;
              case "multiple":
                l = O;
              default:
                rt(t, r, h, O, s, null);
            }
        r = _, s = C, t.multiple = !!l, r != null ? bi(t, !!l, r, !1) : s != null && bi(t, !!l, s, !0);
        return;
      case "textarea":
        Fe("invalid", t), _ = h = l = null;
        for (C in s)
          if (s.hasOwnProperty(C) && (O = s[C], O != null))
            switch (C) {
              case "value":
                l = O;
                break;
              case "defaultValue":
                h = O;
                break;
              case "children":
                _ = O;
                break;
              case "dangerouslySetInnerHTML":
                if (O != null) throw Error(i(91));
                break;
              default:
                rt(t, r, C, O, s, null);
            }
        Kp(t, l, h, _), cl(t);
        return;
      case "option":
        for (R in s)
          if (s.hasOwnProperty(R) && (l = s[R], l != null))
            switch (R) {
              case "selected":
                t.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                rt(t, r, R, l, s, null);
            }
        return;
      case "dialog":
        Fe("beforetoggle", t), Fe("toggle", t), Fe("cancel", t), Fe("close", t);
        break;
      case "iframe":
      case "object":
        Fe("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < oo.length; l++)
          Fe(oo[l], t);
        break;
      case "image":
        Fe("error", t), Fe("load", t);
        break;
      case "details":
        Fe("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Fe("error", t), Fe("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (Z in s)
          if (s.hasOwnProperty(Z) && (l = s[Z], l != null))
            switch (Z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(i(137, r));
              default:
                rt(t, r, Z, l, s, null);
            }
        return;
      default:
        if (Gc(r)) {
          for (ee in s)
            s.hasOwnProperty(ee) && (l = s[ee], l !== void 0 && Dd(
              t,
              r,
              ee,
              l,
              s,
              void 0
            ));
          return;
        }
    }
    for (O in s)
      s.hasOwnProperty(O) && (l = s[O], l != null && rt(t, r, O, l, s, null));
  }
  function hS(t, r, s, l) {
    switch (r) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var h = null, _ = null, C = null, O = null, R = null, Z = null, ee = null;
        for ($ in s) {
          var re = s[$];
          if (s.hasOwnProperty($) && re != null)
            switch ($) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                R = re;
              default:
                l.hasOwnProperty($) || rt(t, r, $, null, l, re);
            }
        }
        for (var V in l) {
          var $ = l[V];
          if (re = s[V], l.hasOwnProperty(V) && ($ != null || re != null))
            switch (V) {
              case "type":
                _ = $;
                break;
              case "name":
                h = $;
                break;
              case "checked":
                Z = $;
                break;
              case "defaultChecked":
                ee = $;
                break;
              case "value":
                C = $;
                break;
              case "defaultValue":
                O = $;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if ($ != null)
                  throw Error(i(137, r));
                break;
              default:
                $ !== re && rt(
                  t,
                  r,
                  V,
                  $,
                  l,
                  re
                );
            }
        }
        qc(
          t,
          C,
          O,
          R,
          Z,
          ee,
          _,
          h
        );
        return;
      case "select":
        $ = C = O = V = null;
        for (_ in s)
          if (R = s[_], s.hasOwnProperty(_) && R != null)
            switch (_) {
              case "value":
                break;
              case "multiple":
                $ = R;
              default:
                l.hasOwnProperty(_) || rt(
                  t,
                  r,
                  _,
                  null,
                  l,
                  R
                );
            }
        for (h in l)
          if (_ = l[h], R = s[h], l.hasOwnProperty(h) && (_ != null || R != null))
            switch (h) {
              case "value":
                V = _;
                break;
              case "defaultValue":
                O = _;
                break;
              case "multiple":
                C = _;
              default:
                _ !== R && rt(
                  t,
                  r,
                  h,
                  _,
                  l,
                  R
                );
            }
        r = O, s = C, l = $, V != null ? bi(t, !!s, V, !1) : !!l != !!s && (r != null ? bi(t, !!s, r, !0) : bi(t, !!s, s ? [] : "", !1));
        return;
      case "textarea":
        $ = V = null;
        for (O in s)
          if (h = s[O], s.hasOwnProperty(O) && h != null && !l.hasOwnProperty(O))
            switch (O) {
              case "value":
                break;
              case "children":
                break;
              default:
                rt(t, r, O, null, l, h);
            }
        for (C in l)
          if (h = l[C], _ = s[C], l.hasOwnProperty(C) && (h != null || _ != null))
            switch (C) {
              case "value":
                V = h;
                break;
              case "defaultValue":
                $ = h;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(i(91));
                break;
              default:
                h !== _ && rt(t, r, C, h, l, _);
            }
        Jp(t, V, $);
        return;
      case "option":
        for (var Te in s)
          if (V = s[Te], s.hasOwnProperty(Te) && V != null && !l.hasOwnProperty(Te))
            switch (Te) {
              case "selected":
                t.selected = !1;
                break;
              default:
                rt(
                  t,
                  r,
                  Te,
                  null,
                  l,
                  V
                );
            }
        for (R in l)
          if (V = l[R], $ = s[R], l.hasOwnProperty(R) && V !== $ && (V != null || $ != null))
            switch (R) {
              case "selected":
                t.selected = V && typeof V != "function" && typeof V != "symbol";
                break;
              default:
                rt(
                  t,
                  r,
                  R,
                  V,
                  l,
                  $
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var Ce in s)
          V = s[Ce], s.hasOwnProperty(Ce) && V != null && !l.hasOwnProperty(Ce) && rt(t, r, Ce, null, l, V);
        for (Z in l)
          if (V = l[Z], $ = s[Z], l.hasOwnProperty(Z) && V !== $ && (V != null || $ != null))
            switch (Z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (V != null)
                  throw Error(i(137, r));
                break;
              default:
                rt(
                  t,
                  r,
                  Z,
                  V,
                  l,
                  $
                );
            }
        return;
      default:
        if (Gc(r)) {
          for (var at in s)
            V = s[at], s.hasOwnProperty(at) && V !== void 0 && !l.hasOwnProperty(at) && Dd(
              t,
              r,
              at,
              void 0,
              l,
              V
            );
          for (ee in l)
            V = l[ee], $ = s[ee], !l.hasOwnProperty(ee) || V === $ || V === void 0 && $ === void 0 || Dd(
              t,
              r,
              ee,
              V,
              l,
              $
            );
          return;
        }
    }
    for (var U in s)
      V = s[U], s.hasOwnProperty(U) && V != null && !l.hasOwnProperty(U) && rt(t, r, U, null, l, V);
    for (re in l)
      V = l[re], $ = s[re], !l.hasOwnProperty(re) || V === $ || V == null && $ == null || rt(t, r, re, V, l, $);
  }
  var kd = null, Md = null;
  function iu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Wv(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ey(t, r) {
    if (t === 0)
      switch (r) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && r === "foreignObject" ? 0 : t;
  }
  function jd(t, r) {
    return t === "textarea" || t === "noscript" || typeof r.children == "string" || typeof r.children == "number" || typeof r.children == "bigint" || typeof r.dangerouslySetInnerHTML == "object" && r.dangerouslySetInnerHTML !== null && r.dangerouslySetInnerHTML.__html != null;
  }
  var Rd = null;
  function pS() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Rd ? !1 : (Rd = t, !0) : (Rd = null, !1);
  }
  var ty = typeof setTimeout == "function" ? setTimeout : void 0, mS = typeof clearTimeout == "function" ? clearTimeout : void 0, ny = typeof Promise == "function" ? Promise : void 0, gS = typeof queueMicrotask == "function" ? queueMicrotask : typeof ny < "u" ? function(t) {
    return ny.resolve(null).then(t).catch(vS);
  } : ty;
  function vS(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function pa(t) {
    return t === "head";
  }
  function ry(t, r) {
    var s = r, l = 0, h = 0;
    do {
      var _ = s.nextSibling;
      if (t.removeChild(s), _ && _.nodeType === 8)
        if (s = _.data, s === "/$") {
          if (0 < l && 8 > l) {
            s = l;
            var C = t.ownerDocument;
            if (s & 1 && uo(C.documentElement), s & 2 && uo(C.body), s & 4)
              for (s = C.head, uo(s), C = s.firstChild; C; ) {
                var O = C.nextSibling, R = C.nodeName;
                C[Jr] || R === "SCRIPT" || R === "STYLE" || R === "LINK" && C.rel.toLowerCase() === "stylesheet" || s.removeChild(C), C = O;
              }
          }
          if (h === 0) {
            t.removeChild(_), yo(r);
            return;
          }
          h--;
        } else
          s === "$" || s === "$?" || s === "$!" ? h++ : l = s.charCodeAt(0) - 48;
      else l = 0;
      s = _;
    } while (s);
    yo(r);
  }
  function zd(t) {
    var r = t.firstChild;
    for (r && r.nodeType === 10 && (r = r.nextSibling); r; ) {
      var s = r;
      switch (r = r.nextSibling, s.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          zd(s), Es(s);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (s.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(s);
    }
  }
  function yS(t, r, s, l) {
    for (; t.nodeType === 1; ) {
      var h = s;
      if (t.nodeName.toLowerCase() !== r.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (l) {
        if (!t[Jr])
          switch (r) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (_ = t.getAttribute("rel"), _ === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (_ !== h.rel || t.getAttribute("href") !== (h.href == null || h.href === "" ? null : h.href) || t.getAttribute("crossorigin") !== (h.crossOrigin == null ? null : h.crossOrigin) || t.getAttribute("title") !== (h.title == null ? null : h.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (_ = t.getAttribute("src"), (_ !== (h.src == null ? null : h.src) || t.getAttribute("type") !== (h.type == null ? null : h.type) || t.getAttribute("crossorigin") !== (h.crossOrigin == null ? null : h.crossOrigin)) && _ && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (r === "input" && t.type === "hidden") {
        var _ = h.name == null ? null : "" + h.name;
        if (h.type === "hidden" && t.getAttribute("name") === _)
          return t;
      } else return t;
      if (t = nr(t.nextSibling), t === null) break;
    }
    return null;
  }
  function _S(t, r, s) {
    if (r === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !s || (t = nr(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ld(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState === "complete";
  }
  function bS(t, r) {
    var s = t.ownerDocument;
    if (t.data !== "$?" || s.readyState === "complete")
      r();
    else {
      var l = function() {
        r(), s.removeEventListener("DOMContentLoaded", l);
      };
      s.addEventListener("DOMContentLoaded", l), t._reactRetry = l;
    }
  }
  function nr(t) {
    for (; t != null; t = t.nextSibling) {
      var r = t.nodeType;
      if (r === 1 || r === 3) break;
      if (r === 8) {
        if (r = t.data, r === "$" || r === "$!" || r === "$?" || r === "F!" || r === "F")
          break;
        if (r === "/$") return null;
      }
    }
    return t;
  }
  var Id = null;
  function ay(t) {
    t = t.previousSibling;
    for (var r = 0; t; ) {
      if (t.nodeType === 8) {
        var s = t.data;
        if (s === "$" || s === "$!" || s === "$?") {
          if (r === 0) return t;
          r--;
        } else s === "/$" && r++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function iy(t, r, s) {
    switch (r = iu(s), t) {
      case "html":
        if (t = r.documentElement, !t) throw Error(i(452));
        return t;
      case "head":
        if (t = r.head, !t) throw Error(i(453));
        return t;
      case "body":
        if (t = r.body, !t) throw Error(i(454));
        return t;
      default:
        throw Error(i(451));
    }
  }
  function uo(t) {
    for (var r = t.attributes; r.length; )
      t.removeAttributeNode(r[0]);
    Es(t);
  }
  var Vn = /* @__PURE__ */ new Map(), sy = /* @__PURE__ */ new Set();
  function su(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ur = ne.d;
  ne.d = {
    f: SS,
    r: xS,
    D: wS,
    C: ES,
    L: CS,
    m: AS,
    X: TS,
    S: NS,
    M: OS
  };
  function SS() {
    var t = Ur.f(), r = Jl();
    return t || r;
  }
  function xS(t) {
    var r = sn(t);
    r !== null && r.tag === 5 && r.type === "form" ? Ag(r) : Ur.r(t);
  }
  var Qi = typeof document > "u" ? null : document;
  function oy(t, r, s) {
    var l = Qi;
    if (l && typeof r == "string" && r) {
      var h = Bn(r);
      h = 'link[rel="' + t + '"][href="' + h + '"]', typeof s == "string" && (h += '[crossorigin="' + s + '"]'), sy.has(h) || (sy.add(h), t = { rel: t, crossOrigin: s, href: r }, l.querySelector(h) === null && (r = l.createElement("link"), Qt(r, "link", t), Ut(r), l.head.appendChild(r)));
    }
  }
  function wS(t) {
    Ur.D(t), oy("dns-prefetch", t, null);
  }
  function ES(t, r) {
    Ur.C(t, r), oy("preconnect", t, r);
  }
  function CS(t, r, s) {
    Ur.L(t, r, s);
    var l = Qi;
    if (l && t && r) {
      var h = 'link[rel="preload"][as="' + Bn(r) + '"]';
      r === "image" && s && s.imageSrcSet ? (h += '[imagesrcset="' + Bn(
        s.imageSrcSet
      ) + '"]', typeof s.imageSizes == "string" && (h += '[imagesizes="' + Bn(
        s.imageSizes
      ) + '"]')) : h += '[href="' + Bn(t) + '"]';
      var _ = h;
      switch (r) {
        case "style":
          _ = Ji(t);
          break;
        case "script":
          _ = Ki(t);
      }
      Vn.has(_) || (t = g(
        {
          rel: "preload",
          href: r === "image" && s && s.imageSrcSet ? void 0 : t,
          as: r
        },
        s
      ), Vn.set(_, t), l.querySelector(h) !== null || r === "style" && l.querySelector(co(_)) || r === "script" && l.querySelector(fo(_)) || (r = l.createElement("link"), Qt(r, "link", t), Ut(r), l.head.appendChild(r)));
    }
  }
  function AS(t, r) {
    Ur.m(t, r);
    var s = Qi;
    if (s && t) {
      var l = r && typeof r.as == "string" ? r.as : "script", h = 'link[rel="modulepreload"][as="' + Bn(l) + '"][href="' + Bn(t) + '"]', _ = h;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          _ = Ki(t);
      }
      if (!Vn.has(_) && (t = g({ rel: "modulepreload", href: t }, r), Vn.set(_, t), s.querySelector(h) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (s.querySelector(fo(_)))
              return;
        }
        l = s.createElement("link"), Qt(l, "link", t), Ut(l), s.head.appendChild(l);
      }
    }
  }
  function NS(t, r, s) {
    Ur.S(t, r, s);
    var l = Qi;
    if (l && t) {
      var h = vi(l).hoistableStyles, _ = Ji(t);
      r = r || "default";
      var C = h.get(_);
      if (!C) {
        var O = { loading: 0, preload: null };
        if (C = l.querySelector(
          co(_)
        ))
          O.loading = 5;
        else {
          t = g(
            { rel: "stylesheet", href: t, "data-precedence": r },
            s
          ), (s = Vn.get(_)) && Pd(t, s);
          var R = C = l.createElement("link");
          Ut(R), Qt(R, "link", t), R._p = new Promise(function(Z, ee) {
            R.onload = Z, R.onerror = ee;
          }), R.addEventListener("load", function() {
            O.loading |= 1;
          }), R.addEventListener("error", function() {
            O.loading |= 2;
          }), O.loading |= 4, ou(C, r, l);
        }
        C = {
          type: "stylesheet",
          instance: C,
          count: 1,
          state: O
        }, h.set(_, C);
      }
    }
  }
  function TS(t, r) {
    Ur.X(t, r);
    var s = Qi;
    if (s && t) {
      var l = vi(s).hoistableScripts, h = Ki(t), _ = l.get(h);
      _ || (_ = s.querySelector(fo(h)), _ || (t = g({ src: t, async: !0 }, r), (r = Vn.get(h)) && Bd(t, r), _ = s.createElement("script"), Ut(_), Qt(_, "link", t), s.head.appendChild(_)), _ = {
        type: "script",
        instance: _,
        count: 1,
        state: null
      }, l.set(h, _));
    }
  }
  function OS(t, r) {
    Ur.M(t, r);
    var s = Qi;
    if (s && t) {
      var l = vi(s).hoistableScripts, h = Ki(t), _ = l.get(h);
      _ || (_ = s.querySelector(fo(h)), _ || (t = g({ src: t, async: !0, type: "module" }, r), (r = Vn.get(h)) && Bd(t, r), _ = s.createElement("script"), Ut(_), Qt(_, "link", t), s.head.appendChild(_)), _ = {
        type: "script",
        instance: _,
        count: 1,
        state: null
      }, l.set(h, _));
    }
  }
  function ly(t, r, s, l) {
    var h = (h = Y.current) ? su(h) : null;
    if (!h) throw Error(i(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof s.precedence == "string" && typeof s.href == "string" ? (r = Ji(s.href), s = vi(
          h
        ).hoistableStyles, l = s.get(r), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, s.set(r, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (s.rel === "stylesheet" && typeof s.href == "string" && typeof s.precedence == "string") {
          t = Ji(s.href);
          var _ = vi(
            h
          ).hoistableStyles, C = _.get(t);
          if (C || (h = h.ownerDocument || h, C = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, _.set(t, C), (_ = h.querySelector(
            co(t)
          )) && !_._p && (C.instance = _, C.state.loading = 5), Vn.has(t) || (s = {
            rel: "preload",
            as: "style",
            href: s.href,
            crossOrigin: s.crossOrigin,
            integrity: s.integrity,
            media: s.media,
            hrefLang: s.hrefLang,
            referrerPolicy: s.referrerPolicy
          }, Vn.set(t, s), _ || DS(
            h,
            t,
            s,
            C.state
          ))), r && l === null)
            throw Error(i(528, ""));
          return C;
        }
        if (r && l !== null)
          throw Error(i(529, ""));
        return null;
      case "script":
        return r = s.async, s = s.src, typeof s == "string" && r && typeof r != "function" && typeof r != "symbol" ? (r = Ki(s), s = vi(
          h
        ).hoistableScripts, l = s.get(r), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, s.set(r, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(i(444, t));
    }
  }
  function Ji(t) {
    return 'href="' + Bn(t) + '"';
  }
  function co(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function uy(t) {
    return g({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function DS(t, r, s, l) {
    t.querySelector('link[rel="preload"][as="style"][' + r + "]") ? l.loading = 1 : (r = t.createElement("link"), l.preload = r, r.addEventListener("load", function() {
      return l.loading |= 1;
    }), r.addEventListener("error", function() {
      return l.loading |= 2;
    }), Qt(r, "link", s), Ut(r), t.head.appendChild(r));
  }
  function Ki(t) {
    return '[src="' + Bn(t) + '"]';
  }
  function fo(t) {
    return "script[async]" + t;
  }
  function cy(t, r, s) {
    if (r.count++, r.instance === null)
      switch (r.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + Bn(s.href) + '"]'
          );
          if (l)
            return r.instance = l, Ut(l), l;
          var h = g({}, s, {
            "data-href": s.href,
            "data-precedence": s.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), Ut(l), Qt(l, "style", h), ou(l, s.precedence, t), r.instance = l;
        case "stylesheet":
          h = Ji(s.href);
          var _ = t.querySelector(
            co(h)
          );
          if (_)
            return r.state.loading |= 4, r.instance = _, Ut(_), _;
          l = uy(s), (h = Vn.get(h)) && Pd(l, h), _ = (t.ownerDocument || t).createElement("link"), Ut(_);
          var C = _;
          return C._p = new Promise(function(O, R) {
            C.onload = O, C.onerror = R;
          }), Qt(_, "link", l), r.state.loading |= 4, ou(_, s.precedence, t), r.instance = _;
        case "script":
          return _ = Ki(s.src), (h = t.querySelector(
            fo(_)
          )) ? (r.instance = h, Ut(h), h) : (l = s, (h = Vn.get(_)) && (l = g({}, s), Bd(l, h)), t = t.ownerDocument || t, h = t.createElement("script"), Ut(h), Qt(h, "link", l), t.head.appendChild(h), r.instance = h);
        case "void":
          return null;
        default:
          throw Error(i(443, r.type));
      }
    else
      r.type === "stylesheet" && (r.state.loading & 4) === 0 && (l = r.instance, r.state.loading |= 4, ou(l, s.precedence, t));
    return r.instance;
  }
  function ou(t, r, s) {
    for (var l = s.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), h = l.length ? l[l.length - 1] : null, _ = h, C = 0; C < l.length; C++) {
      var O = l[C];
      if (O.dataset.precedence === r) _ = O;
      else if (_ !== h) break;
    }
    _ ? _.parentNode.insertBefore(t, _.nextSibling) : (r = s.nodeType === 9 ? s.head : s, r.insertBefore(t, r.firstChild));
  }
  function Pd(t, r) {
    t.crossOrigin == null && (t.crossOrigin = r.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = r.referrerPolicy), t.title == null && (t.title = r.title);
  }
  function Bd(t, r) {
    t.crossOrigin == null && (t.crossOrigin = r.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = r.referrerPolicy), t.integrity == null && (t.integrity = r.integrity);
  }
  var lu = null;
  function fy(t, r, s) {
    if (lu === null) {
      var l = /* @__PURE__ */ new Map(), h = lu = /* @__PURE__ */ new Map();
      h.set(s, l);
    } else
      h = lu, l = h.get(s), l || (l = /* @__PURE__ */ new Map(), h.set(s, l));
    if (l.has(t)) return l;
    for (l.set(t, null), s = s.getElementsByTagName(t), h = 0; h < s.length; h++) {
      var _ = s[h];
      if (!(_[Jr] || _[q] || t === "link" && _.getAttribute("rel") === "stylesheet") && _.namespaceURI !== "http://www.w3.org/2000/svg") {
        var C = _.getAttribute(r) || "";
        C = t + C;
        var O = l.get(C);
        O ? O.push(_) : l.set(C, [_]);
      }
    }
    return l;
  }
  function dy(t, r, s) {
    t = t.ownerDocument || t, t.head.insertBefore(
      s,
      r === "title" ? t.querySelector("head > title") : null
    );
  }
  function kS(t, r, s) {
    if (s === 1 || r.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof r.precedence != "string" || typeof r.href != "string" || r.href === "")
          break;
        return !0;
      case "link":
        if (typeof r.rel != "string" || typeof r.href != "string" || r.href === "" || r.onLoad || r.onError)
          break;
        switch (r.rel) {
          case "stylesheet":
            return t = r.disabled, typeof r.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (r.async && typeof r.async != "function" && typeof r.async != "symbol" && !r.onLoad && !r.onError && r.src && typeof r.src == "string")
          return !0;
    }
    return !1;
  }
  function hy(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  var ho = null;
  function MS() {
  }
  function jS(t, r, s) {
    if (ho === null) throw Error(i(475));
    var l = ho;
    if (r.type === "stylesheet" && (typeof s.media != "string" || matchMedia(s.media).matches !== !1) && (r.state.loading & 4) === 0) {
      if (r.instance === null) {
        var h = Ji(s.href), _ = t.querySelector(
          co(h)
        );
        if (_) {
          t = _._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = uu.bind(l), t.then(l, l)), r.state.loading |= 4, r.instance = _, Ut(_);
          return;
        }
        _ = t.ownerDocument || t, s = uy(s), (h = Vn.get(h)) && Pd(s, h), _ = _.createElement("link"), Ut(_);
        var C = _;
        C._p = new Promise(function(O, R) {
          C.onload = O, C.onerror = R;
        }), Qt(_, "link", s), r.instance = _;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(r, t), (t = r.state.preload) && (r.state.loading & 3) === 0 && (l.count++, r = uu.bind(l), t.addEventListener("load", r), t.addEventListener("error", r));
    }
  }
  function RS() {
    if (ho === null) throw Error(i(475));
    var t = ho;
    return t.stylesheets && t.count === 0 && Ud(t, t.stylesheets), 0 < t.count ? function(r) {
      var s = setTimeout(function() {
        if (t.stylesheets && Ud(t, t.stylesheets), t.unsuspend) {
          var l = t.unsuspend;
          t.unsuspend = null, l();
        }
      }, 6e4);
      return t.unsuspend = r, function() {
        t.unsuspend = null, clearTimeout(s);
      };
    } : null;
  }
  function uu() {
    if (this.count--, this.count === 0) {
      if (this.stylesheets) Ud(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        this.unsuspend = null, t();
      }
    }
  }
  var cu = null;
  function Ud(t, r) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, cu = /* @__PURE__ */ new Map(), r.forEach(zS, t), cu = null, uu.call(t));
  }
  function zS(t, r) {
    if (!(r.state.loading & 4)) {
      var s = cu.get(t);
      if (s) var l = s.get(null);
      else {
        s = /* @__PURE__ */ new Map(), cu.set(t, s);
        for (var h = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), _ = 0; _ < h.length; _++) {
          var C = h[_];
          (C.nodeName === "LINK" || C.getAttribute("media") !== "not all") && (s.set(C.dataset.precedence, C), l = C);
        }
        l && s.set(null, l);
      }
      h = r.instance, C = h.getAttribute("data-precedence"), _ = s.get(C) || l, _ === l && s.set(null, h), s.set(C, h), this.count++, l = uu.bind(this), h.addEventListener("load", l), h.addEventListener("error", l), _ ? _.parentNode.insertBefore(h, _.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(h, t.firstChild)), r.state.loading |= 4;
    }
  }
  var po = {
    $$typeof: D,
    Provider: null,
    Consumer: null,
    _currentValue: he,
    _currentValue2: he,
    _threadCount: 0
  };
  function LS(t, r, s, l, h, _, C, O) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = _s(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = _s(0), this.hiddenUpdates = _s(null), this.identifierPrefix = l, this.onUncaughtError = h, this.onCaughtError = _, this.onRecoverableError = C, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function py(t, r, s, l, h, _, C, O, R, Z, ee, re) {
    return t = new LS(
      t,
      r,
      s,
      C,
      O,
      R,
      Z,
      re
    ), r = 1, _ === !0 && (r |= 24), _ = En(3, null, null, r), t.current = _, _.stateNode = t, r = Sf(), r.refCount++, t.pooledCache = r, r.refCount++, _.memoizedState = {
      element: l,
      isDehydrated: s,
      cache: r
    }, Cf(_), t;
  }
  function my(t) {
    return t ? (t = Oi, t) : Oi;
  }
  function gy(t, r, s, l, h, _) {
    h = my(h), l.context === null ? l.context = h : l.pendingContext = h, l = ta(r), l.payload = { element: s }, _ = _ === void 0 ? null : _, _ !== null && (l.callback = _), s = na(t, l, r), s !== null && (On(s, t, r), qs(s, t, r));
  }
  function vy(t, r) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var s = t.retryLane;
      t.retryLane = s !== 0 && s < r ? s : r;
    }
  }
  function Fd(t, r) {
    vy(t, r), (t = t.alternate) && vy(t, r);
  }
  function yy(t) {
    if (t.tag === 13) {
      var r = Ti(t, 67108864);
      r !== null && On(r, t, 67108864), Fd(t, 67108864);
    }
  }
  var fu = !0;
  function IS(t, r, s, l) {
    var h = B.T;
    B.T = null;
    var _ = ne.p;
    try {
      ne.p = 2, Hd(t, r, s, l);
    } finally {
      ne.p = _, B.T = h;
    }
  }
  function PS(t, r, s, l) {
    var h = B.T;
    B.T = null;
    var _ = ne.p;
    try {
      ne.p = 8, Hd(t, r, s, l);
    } finally {
      ne.p = _, B.T = h;
    }
  }
  function Hd(t, r, s, l) {
    if (fu) {
      var h = qd(l);
      if (h === null)
        Od(
          t,
          r,
          l,
          du,
          s
        ), by(t, l);
      else if (US(
        h,
        t,
        r,
        s,
        l
      ))
        l.stopPropagation();
      else if (by(t, l), r & 4 && -1 < BS.indexOf(t)) {
        for (; h !== null; ) {
          var _ = sn(h);
          if (_ !== null)
            switch (_.tag) {
              case 3:
                if (_ = _.stateNode, _.current.memoizedState.isDehydrated) {
                  var C = fn(_.pendingLanes);
                  if (C !== 0) {
                    var O = _;
                    for (O.pendingLanes |= 2, O.entangledLanes |= 2; C; ) {
                      var R = 1 << 31 - Vt(C);
                      O.entanglements[1] |= R, C &= ~R;
                    }
                    mr(_), (Ke & 6) === 0 && (Xl = Qe() + 500, so(0));
                  }
                }
                break;
              case 13:
                O = Ti(_, 2), O !== null && On(O, _, 2), Jl(), Fd(_, 2);
            }
          if (_ = qd(l), _ === null && Od(
            t,
            r,
            l,
            du,
            s
          ), _ === h) break;
          h = _;
        }
        h !== null && l.stopPropagation();
      } else
        Od(
          t,
          r,
          l,
          null,
          s
        );
    }
  }
  function qd(t) {
    return t = Yc(t), Zd(t);
  }
  var du = null;
  function Zd(t) {
    if (du = null, t = Ct(t), t !== null) {
      var r = u(t);
      if (r === null) t = null;
      else {
        var s = r.tag;
        if (s === 13) {
          if (t = c(r), t !== null) return t;
          t = null;
        } else if (s === 3) {
          if (r.stateNode.current.memoizedState.isDehydrated)
            return r.tag === 3 ? r.stateNode.containerInfo : null;
          t = null;
        } else r !== t && (t = null);
      }
    }
    return du = t, null;
  }
  function _y(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Ve()) {
          case et:
            return 2;
          case be:
            return 8;
          case Se:
          case Be:
            return 32;
          case qe:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Gd = !1, ma = null, ga = null, va = null, mo = /* @__PURE__ */ new Map(), go = /* @__PURE__ */ new Map(), ya = [], BS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function by(t, r) {
    switch (t) {
      case "focusin":
      case "focusout":
        ma = null;
        break;
      case "dragenter":
      case "dragleave":
        ga = null;
        break;
      case "mouseover":
      case "mouseout":
        va = null;
        break;
      case "pointerover":
      case "pointerout":
        mo.delete(r.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        go.delete(r.pointerId);
    }
  }
  function vo(t, r, s, l, h, _) {
    return t === null || t.nativeEvent !== _ ? (t = {
      blockedOn: r,
      domEventName: s,
      eventSystemFlags: l,
      nativeEvent: _,
      targetContainers: [h]
    }, r !== null && (r = sn(r), r !== null && yy(r)), t) : (t.eventSystemFlags |= l, r = t.targetContainers, h !== null && r.indexOf(h) === -1 && r.push(h), t);
  }
  function US(t, r, s, l, h) {
    switch (r) {
      case "focusin":
        return ma = vo(
          ma,
          t,
          r,
          s,
          l,
          h
        ), !0;
      case "dragenter":
        return ga = vo(
          ga,
          t,
          r,
          s,
          l,
          h
        ), !0;
      case "mouseover":
        return va = vo(
          va,
          t,
          r,
          s,
          l,
          h
        ), !0;
      case "pointerover":
        var _ = h.pointerId;
        return mo.set(
          _,
          vo(
            mo.get(_) || null,
            t,
            r,
            s,
            l,
            h
          )
        ), !0;
      case "gotpointercapture":
        return _ = h.pointerId, go.set(
          _,
          vo(
            go.get(_) || null,
            t,
            r,
            s,
            l,
            h
          )
        ), !0;
    }
    return !1;
  }
  function Sy(t) {
    var r = Ct(t.target);
    if (r !== null) {
      var s = u(r);
      if (s !== null) {
        if (r = s.tag, r === 13) {
          if (r = c(s), r !== null) {
            t.blockedOn = r, Bc(t.priority, function() {
              if (s.tag === 13) {
                var l = Tn();
                l = Ss(l);
                var h = Ti(s, l);
                h !== null && On(h, s, l), Fd(s, l);
              }
            });
            return;
          }
        } else if (r === 3 && s.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = s.tag === 3 ? s.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function hu(t) {
    if (t.blockedOn !== null) return !1;
    for (var r = t.targetContainers; 0 < r.length; ) {
      var s = qd(t.nativeEvent);
      if (s === null) {
        s = t.nativeEvent;
        var l = new s.constructor(
          s.type,
          s
        );
        Vc = l, s.target.dispatchEvent(l), Vc = null;
      } else
        return r = sn(s), r !== null && yy(r), t.blockedOn = s, !1;
      r.shift();
    }
    return !0;
  }
  function xy(t, r, s) {
    hu(t) && s.delete(r);
  }
  function FS() {
    Gd = !1, ma !== null && hu(ma) && (ma = null), ga !== null && hu(ga) && (ga = null), va !== null && hu(va) && (va = null), mo.forEach(xy), go.forEach(xy);
  }
  function pu(t, r) {
    t.blockedOn === r && (t.blockedOn = null, Gd || (Gd = !0, e.unstable_scheduleCallback(
      e.unstable_NormalPriority,
      FS
    )));
  }
  var mu = null;
  function wy(t) {
    mu !== t && (mu = t, e.unstable_scheduleCallback(
      e.unstable_NormalPriority,
      function() {
        mu === t && (mu = null);
        for (var r = 0; r < t.length; r += 3) {
          var s = t[r], l = t[r + 1], h = t[r + 2];
          if (typeof l != "function") {
            if (Zd(l || s) === null)
              continue;
            break;
          }
          var _ = sn(s);
          _ !== null && (t.splice(r, 3), r -= 3, Zf(
            _,
            {
              pending: !0,
              data: h,
              method: s.method,
              action: l
            },
            l,
            h
          ));
        }
      }
    ));
  }
  function yo(t) {
    function r(R) {
      return pu(R, t);
    }
    ma !== null && pu(ma, t), ga !== null && pu(ga, t), va !== null && pu(va, t), mo.forEach(r), go.forEach(r);
    for (var s = 0; s < ya.length; s++) {
      var l = ya[s];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < ya.length && (s = ya[0], s.blockedOn === null); )
      Sy(s), s.blockedOn === null && ya.shift();
    if (s = (t.ownerDocument || t).$$reactFormReplay, s != null)
      for (l = 0; l < s.length; l += 3) {
        var h = s[l], _ = s[l + 1], C = h[F] || null;
        if (typeof _ == "function")
          C || wy(s);
        else if (C) {
          var O = null;
          if (_ && _.hasAttribute("formAction")) {
            if (h = _, C = _[F] || null)
              O = C.formAction;
            else if (Zd(h) !== null) continue;
          } else O = C.action;
          typeof O == "function" ? s[l + 1] = O : (s.splice(l, 3), l -= 3), wy(s);
        }
      }
  }
  function Vd(t) {
    this._internalRoot = t;
  }
  gu.prototype.render = Vd.prototype.render = function(t) {
    var r = this._internalRoot;
    if (r === null) throw Error(i(409));
    var s = r.current, l = Tn();
    gy(s, l, t, r, null, null);
  }, gu.prototype.unmount = Vd.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var r = t.containerInfo;
      gy(t.current, 2, null, t, null, null), Jl(), r[K] = null;
    }
  };
  function gu(t) {
    this._internalRoot = t;
  }
  gu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var r = ol();
      t = { blockedOn: null, target: t, priority: r };
      for (var s = 0; s < ya.length && r !== 0 && r < ya[s].priority; s++) ;
      ya.splice(s, 0, t), s === 0 && Sy(t);
    }
  };
  var Ey = n.version;
  if (Ey !== "19.1.1")
    throw Error(
      i(
        527,
        Ey,
        "19.1.1"
      )
    );
  ne.findDOMNode = function(t) {
    var r = t._reactInternals;
    if (r === void 0)
      throw typeof t.render == "function" ? Error(i(188)) : (t = Object.keys(t).join(","), Error(i(268, t)));
    return t = d(r), t = t !== null ? m(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var HS = {
    bundleType: 0,
    version: "19.1.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: B,
    reconcilerVersion: "19.1.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var vu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!vu.isDisabled && vu.supportsFiber)
      try {
        Kn = vu.inject(
          HS
        ), mt = vu;
      } catch {
      }
  }
  return xo.createRoot = function(t, r) {
    if (!o(t)) throw Error(i(299));
    var s = !1, l = "", h = Ug, _ = Fg, C = Hg, O = null;
    return r != null && (r.unstable_strictMode === !0 && (s = !0), r.identifierPrefix !== void 0 && (l = r.identifierPrefix), r.onUncaughtError !== void 0 && (h = r.onUncaughtError), r.onCaughtError !== void 0 && (_ = r.onCaughtError), r.onRecoverableError !== void 0 && (C = r.onRecoverableError), r.unstable_transitionCallbacks !== void 0 && (O = r.unstable_transitionCallbacks)), r = py(
      t,
      1,
      !1,
      null,
      null,
      s,
      l,
      h,
      _,
      C,
      O,
      null
    ), t[K] = r.current, Td(t), new Vd(r);
  }, xo.hydrateRoot = function(t, r, s) {
    if (!o(t)) throw Error(i(299));
    var l = !1, h = "", _ = Ug, C = Fg, O = Hg, R = null, Z = null;
    return s != null && (s.unstable_strictMode === !0 && (l = !0), s.identifierPrefix !== void 0 && (h = s.identifierPrefix), s.onUncaughtError !== void 0 && (_ = s.onUncaughtError), s.onCaughtError !== void 0 && (C = s.onCaughtError), s.onRecoverableError !== void 0 && (O = s.onRecoverableError), s.unstable_transitionCallbacks !== void 0 && (R = s.unstable_transitionCallbacks), s.formState !== void 0 && (Z = s.formState)), r = py(
      t,
      1,
      !0,
      r,
      s ?? null,
      l,
      h,
      _,
      C,
      O,
      R,
      Z
    ), r.context = my(null), s = r.current, l = Tn(), l = Ss(l), h = ta(l), h.callback = null, na(s, h, l), s = l, r.current.lanes = s, ja(r, s), mr(r), t[K] = r.current, Td(t), new gu(r);
  }, xo.version = "19.1.1", xo;
}
var By;
function yx() {
  if (By) return Qd.exports;
  By = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (n) {
        console.error(n);
      }
  }
  return e(), Qd.exports = vx(), Qd.exports;
}
var _x = yx();
const Uy = /* @__PURE__ */ q1(_x);
var bx = Object.defineProperty, Sx = (e, n, a) => n in e ? bx(e, n, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[n] = a, xx = (e, n, a) => Sx(e, n + "", a);
class wx extends Error {
  constructor(n, a) {
    super(n), xx(this, "data"), this.data = a;
  }
  toString() {
    return this.message;
  }
}
async function Ex(e, n) {
  var a;
  const i = SillyTavern.getContext();
  if (!e.avatar)
    throw new Error("`data.avatar` (character filename) is required to save character attributes.");
  e == null || delete e.json_data, (a = e?.data) == null || delete a.json_data;
  const o = i.getRequestHeaders(), u = await fetch("/api/characters/merge-attributes", {
    method: "POST",
    headers: o,
    body: JSON.stringify(e),
    cache: "no-cache"
  });
  if (!u.ok) {
    const c = await u.json().catch(() => ({ message: u.statusText }));
    throw new wx(c.message || `Request failed with status ${u.status}`, u);
  }
  await i.getCharacters();
}
var Cx = Object.defineProperty, Ax = (e, n, a) => n in e ? Cx(e, n, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[n] = a, Fy = (e, n, a) => Ax(e, typeof n != "symbol" ? n + "" : n, a);
class G1 {
  constructor(n, a) {
    Fy(this, "settingsKey"), Fy(this, "defaultSettings"), this.settingsKey = n, this.defaultSettings = a;
  }
  /**
   * If defaultSettings has "version" and "formatVersion" properties, they will be used to track version and format version changes.
   *
   * For example, if you want to show a notification when a new version is released, you can check "result.version.changed".
   *
   * @param [options={}]
   * @param [options.strategy='recursive'] - 'recursive' will migrate old settings with the default settings.
   *
   * For complex settings, you can specify a custom migration strategy. For example, if you change the field name from "old" to "new", you can use:
   * @example
   * [
   *   {
   *     from: 'FORMAT-0.1.0',
   *     to: 'FORMAT-0.1.1',
   *     action: (previous) => {
   *       const data = {
   *         ...previous,
   *         new: previous.old,
   *       };
   *       delete data.old;
   *       return data;
   *     },
   *   },
   * ]
   */
  async initializeSettings(n = {}) {
    const { strategy: a = "recursive" } = n, i = this.defaultSettings.version, o = this.defaultSettings.formatVersion, u = SillyTavern.getContext().extensionSettings[this.settingsKey], c = {
      version: {
        changed: !1,
        new: i ?? ""
      },
      formatVersion: {
        changed: !1,
        new: o ?? ""
      },
      oldSettings: null,
      newSettings: this.defaultSettings
    };
    if (!u)
      return SillyTavern.getContext().extensionSettings[this.settingsKey] = this.defaultSettings, this.saveSettings(), c;
    const f = {
      ...c,
      oldSettings: structuredClone(u),
      version: {
        changed: !1,
        old: u.version,
        new: u.version
      },
      formatVersion: {
        changed: !1,
        old: u.formatVersion,
        new: u.formatVersion
      }
    };
    if (a === "recursive") {
      let d = function(m, g) {
        let b = !1;
        for (const y of Object.keys(g))
          m[y] === void 0 ? (m[y] = g[y], b = !0) : typeof g[y] == "object" && g[y] !== null && (m[y] = m[y] || {}, d(m[y], g[y]) && (b = !0));
        return b;
      };
      i && u.version !== i && (f.version.changed = !0, f.version.new = i, u.version = i), o && o !== "*" && u.formatVersion !== o && (f.formatVersion.changed = !0, f.formatVersion.new = o, u.formatVersion = o), (d(u, this.defaultSettings) || f.version.changed || f.formatVersion.changed) && this.saveSettings();
    } else if (Array.isArray(a)) {
      i && !u.version && (u.version = i, f.version.changed = !0, f.version.new = i), o && !u.formatVersion && (u.formatVersion = o, f.formatVersion.changed = !0, f.formatVersion.new = o);
      let d = structuredClone(u), m = u.formatVersion;
      try {
        let g;
        do {
          g = !1;
          let b = a.find((y) => y.from === m);
          if (b && b.to > m)
            d = await b.action(d), m = b.to, d.formatVersion = b.to, g = !0;
          else
            for (const y of a)
              if (y.from === "*" && y.to > m && m !== y.to) {
                d = await y.action(d), m = y.to, d.formatVersion = y.to, g = !0;
                break;
              }
        } while (g);
        if (m !== u.formatVersion) {
          f.formatVersion.changed = !0, f.formatVersion.new = m;
          const b = this.defaultSettings.version;
          b && (d.version = b);
        }
        if (f.formatVersion.changed) {
          for (const b of Object.keys(u))
            delete u[b];
          Object.assign(u, d), this.saveSettings();
        }
      } catch (g) {
        throw console.error("Failed to apply version changes:", g), new Error(`Version migration failed: ${g instanceof Error ? g.message : g}`, {
          cause: g
        });
      }
    }
    return f.newSettings = u, f;
  }
  getSettings() {
    return SillyTavern.getContext().extensionSettings[this.settingsKey];
  }
  updateSetting(n, a) {
    SillyTavern.getContext().extensionSettings[this.settingsKey][n] = a, this.saveSettings();
  }
  saveSettings() {
    SillyTavern.getContext().saveSettingsDebounced();
  }
  resetSettings() {
    SillyTavern.getContext().extensionSettings[this.settingsKey] = this.defaultSettings, this.saveSettings();
  }
}
function Yr(e) {
  return Array.isArray ? Array.isArray(e) : $1(e) === "[object Array]";
}
function Nx(e) {
  if (typeof e == "string")
    return e;
  let n = e + "";
  return n == "0" && 1 / e == -1 / 0 ? "-0" : n;
}
function Tx(e) {
  return e == null ? "" : Nx(e);
}
function _r(e) {
  return typeof e == "string";
}
function V1(e) {
  return typeof e == "number";
}
function Ox(e) {
  return e === !0 || e === !1 || Dx(e) && $1(e) == "[object Boolean]";
}
function Y1(e) {
  return typeof e == "object";
}
function Dx(e) {
  return Y1(e) && e !== null;
}
function jn(e) {
  return e != null;
}
function eh(e) {
  return !e.trim().length;
}
function $1(e) {
  return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
const kx = "Incorrect 'index' type", Mx = (e) => `Invalid value for key ${e}`, jx = (e) => `Pattern length exceeds max of ${e}.`, Rx = (e) => `Missing ${e} property in key`, zx = (e) => `Property 'weight' in key '${e}' must be a positive integer`, Hy = Object.prototype.hasOwnProperty;
class Lx {
  constructor(n) {
    this._keys = [], this._keyMap = {};
    let a = 0;
    n.forEach((i) => {
      let o = X1(i);
      this._keys.push(o), this._keyMap[o.id] = o, a += o.weight;
    }), this._keys.forEach((i) => {
      i.weight /= a;
    });
  }
  get(n) {
    return this._keyMap[n];
  }
  keys() {
    return this._keys;
  }
  toJSON() {
    return JSON.stringify(this._keys);
  }
}
function X1(e) {
  let n = null, a = null, i = null, o = 1, u = null;
  if (_r(e) || Yr(e))
    i = e, n = qy(e), a = Th(e);
  else {
    if (!Hy.call(e, "name"))
      throw new Error(Rx("name"));
    const c = e.name;
    if (i = c, Hy.call(e, "weight") && (o = e.weight, o <= 0))
      throw new Error(zx(c));
    n = qy(c), a = Th(c), u = e.getFn;
  }
  return { path: n, id: a, weight: o, src: i, getFn: u };
}
function qy(e) {
  return Yr(e) ? e : e.split(".");
}
function Th(e) {
  return Yr(e) ? e.join(".") : e;
}
function Ix(e, n) {
  let a = [], i = !1;
  const o = (u, c, f) => {
    if (jn(u))
      if (!c[f])
        a.push(u);
      else {
        let d = c[f];
        const m = u[d];
        if (!jn(m))
          return;
        if (f === c.length - 1 && (_r(m) || V1(m) || Ox(m)))
          a.push(Tx(m));
        else if (Yr(m)) {
          i = !0;
          for (let g = 0, b = m.length; g < b; g += 1)
            o(m[g], c, f + 1);
        } else c.length && o(m, c, f + 1);
      }
  };
  return o(e, _r(n) ? n.split(".") : n, 0), i ? a : a[0];
}
const Px = {
  // Whether the matches should be included in the result set. When `true`, each record in the result
  // set will include the indices of the matched characters.
  // These can consequently be used for highlighting purposes.
  includeMatches: !1,
  // When `true`, the matching function will continue to the end of a search pattern even if
  // a perfect match has already been located in the string.
  findAllMatches: !1,
  // Minimum number of characters that must be matched before a result is considered a match
  minMatchCharLength: 1
}, Bx = {
  // When `true`, the algorithm continues searching to the end of the input even if a perfect
  // match is found before the end of the same input.
  isCaseSensitive: !1,
  // When `true`, the algorithm will ignore diacritics (accents) in comparisons
  ignoreDiacritics: !1,
  // When true, the matching function will continue to the end of a search pattern even if
  includeScore: !1,
  // List of properties that will be searched. This also supports nested properties.
  keys: [],
  // Whether to sort the result list, by score
  shouldSort: !0,
  // Default sort function: sort by ascending score, ascending index
  sortFn: (e, n) => e.score === n.score ? e.idx < n.idx ? -1 : 1 : e.score < n.score ? -1 : 1
}, Ux = {
  // Approximately where in the text is the pattern expected to be found?
  location: 0,
  // At what point does the match algorithm give up. A threshold of '0.0' requires a perfect match
  // (of both letters and location), a threshold of '1.0' would match anything.
  threshold: 0.6,
  // Determines how close the match must be to the fuzzy location (specified above).
  // An exact letter match which is 'distance' characters away from the fuzzy location
  // would score as a complete mismatch. A distance of '0' requires the match be at
  // the exact location specified, a threshold of '1000' would require a perfect match
  // to be within 800 characters of the fuzzy location to be found using a 0.8 threshold.
  distance: 100
}, Fx = {
  // When `true`, it enables the use of unix-like search commands
  useExtendedSearch: !1,
  // The get function to use when fetching an object's properties.
  // The default will search nested paths *ie foo.bar.baz*
  getFn: Ix,
  // When `true`, search will ignore `location` and `distance`, so it won't matter
  // where in the string the pattern appears.
  // More info: https://fusejs.io/concepts/scoring-theory.html#fuzziness-score
  ignoreLocation: !1,
  // When `true`, the calculation for the relevance score (used for sorting) will
  // ignore the field-length norm.
  // More info: https://fusejs.io/concepts/scoring-theory.html#field-length-norm
  ignoreFieldNorm: !1,
  // The weight to determine how much field length norm effects scoring.
  fieldNormWeight: 1
};
var ke = {
  ...Bx,
  ...Px,
  ...Ux,
  ...Fx
};
const Hx = /[^ ]+/g;
function qx(e = 1, n = 3) {
  const a = /* @__PURE__ */ new Map(), i = Math.pow(10, n);
  return {
    get(o) {
      const u = o.match(Hx).length;
      if (a.has(u))
        return a.get(u);
      const c = 1 / Math.pow(u, 0.5 * e), f = parseFloat(Math.round(c * i) / i);
      return a.set(u, f), f;
    },
    clear() {
      a.clear();
    }
  };
}
class mp {
  constructor({
    getFn: n = ke.getFn,
    fieldNormWeight: a = ke.fieldNormWeight
  } = {}) {
    this.norm = qx(a, 3), this.getFn = n, this.isCreated = !1, this.setIndexRecords();
  }
  setSources(n = []) {
    this.docs = n;
  }
  setIndexRecords(n = []) {
    this.records = n;
  }
  setKeys(n = []) {
    this.keys = n, this._keysMap = {}, n.forEach((a, i) => {
      this._keysMap[a.id] = i;
    });
  }
  create() {
    this.isCreated || !this.docs.length || (this.isCreated = !0, _r(this.docs[0]) ? this.docs.forEach((n, a) => {
      this._addString(n, a);
    }) : this.docs.forEach((n, a) => {
      this._addObject(n, a);
    }), this.norm.clear());
  }
  // Adds a doc to the end of the index
  add(n) {
    const a = this.size();
    _r(n) ? this._addString(n, a) : this._addObject(n, a);
  }
  // Removes the doc at the specified index of the index
  removeAt(n) {
    this.records.splice(n, 1);
    for (let a = n, i = this.size(); a < i; a += 1)
      this.records[a].i -= 1;
  }
  getValueForItemAtKeyId(n, a) {
    return n[this._keysMap[a]];
  }
  size() {
    return this.records.length;
  }
  _addString(n, a) {
    if (!jn(n) || eh(n))
      return;
    let i = {
      v: n,
      i: a,
      n: this.norm.get(n)
    };
    this.records.push(i);
  }
  _addObject(n, a) {
    let i = { i: a, $: {} };
    this.keys.forEach((o, u) => {
      let c = o.getFn ? o.getFn(n) : this.getFn(n, o.path);
      if (jn(c)) {
        if (Yr(c)) {
          let f = [];
          const d = [{ nestedArrIndex: -1, value: c }];
          for (; d.length; ) {
            const { nestedArrIndex: m, value: g } = d.pop();
            if (jn(g))
              if (_r(g) && !eh(g)) {
                let b = {
                  v: g,
                  i: m,
                  n: this.norm.get(g)
                };
                f.push(b);
              } else Yr(g) && g.forEach((b, y) => {
                d.push({
                  nestedArrIndex: y,
                  value: b
                });
              });
          }
          i.$[u] = f;
        } else if (_r(c) && !eh(c)) {
          let f = {
            v: c,
            n: this.norm.get(c)
          };
          i.$[u] = f;
        }
      }
    }), this.records.push(i);
  }
  toJSON() {
    return {
      keys: this.keys,
      records: this.records
    };
  }
}
function Q1(e, n, { getFn: a = ke.getFn, fieldNormWeight: i = ke.fieldNormWeight } = {}) {
  const o = new mp({ getFn: a, fieldNormWeight: i });
  return o.setKeys(e.map(X1)), o.setSources(n), o.create(), o;
}
function Zx(e, { getFn: n = ke.getFn, fieldNormWeight: a = ke.fieldNormWeight } = {}) {
  const { keys: i, records: o } = e, u = new mp({ getFn: n, fieldNormWeight: a });
  return u.setKeys(i), u.setIndexRecords(o), u;
}
function yu(e, {
  errors: n = 0,
  currentLocation: a = 0,
  expectedLocation: i = 0,
  distance: o = ke.distance,
  ignoreLocation: u = ke.ignoreLocation
} = {}) {
  const c = n / e.length;
  if (u)
    return c;
  const f = Math.abs(i - a);
  return o ? c + f / o : f ? 1 : c;
}
function Gx(e = [], n = ke.minMatchCharLength) {
  let a = [], i = -1, o = -1, u = 0;
  for (let c = e.length; u < c; u += 1) {
    let f = e[u];
    f && i === -1 ? i = u : !f && i !== -1 && (o = u - 1, o - i + 1 >= n && a.push([i, o]), i = -1);
  }
  return e[u - 1] && u - i >= n && a.push([i, u - 1]), a;
}
const ri = 32;
function Vx(e, n, a, {
  location: i = ke.location,
  distance: o = ke.distance,
  threshold: u = ke.threshold,
  findAllMatches: c = ke.findAllMatches,
  minMatchCharLength: f = ke.minMatchCharLength,
  includeMatches: d = ke.includeMatches,
  ignoreLocation: m = ke.ignoreLocation
} = {}) {
  if (n.length > ri)
    throw new Error(jx(ri));
  const g = n.length, b = e.length, y = Math.max(0, Math.min(i, b));
  let v = u, p = y;
  const S = f > 1 || d, w = S ? Array(b) : [];
  let T;
  for (; (T = e.indexOf(n, p)) > -1; ) {
    let M = yu(n, {
      currentLocation: T,
      expectedLocation: y,
      distance: o,
      ignoreLocation: m
    });
    if (v = Math.min(M, v), p = T + g, S) {
      let P = 0;
      for (; P < g; )
        w[T + P] = 1, P += 1;
    }
  }
  p = -1;
  let A = [], D = 1, E = g + b;
  const N = 1 << g - 1;
  for (let M = 0; M < g; M += 1) {
    let P = 0, Q = E;
    for (; P < Q; )
      yu(n, {
        errors: M,
        currentLocation: y + Q,
        expectedLocation: y,
        distance: o,
        ignoreLocation: m
      }) <= v ? P = Q : E = Q, Q = Math.floor((E - P) / 2 + P);
    E = Q;
    let L = Math.max(1, y - Q + 1), G = c ? b : Math.min(y + Q, b) + g, X = Array(G + 2);
    X[G + 1] = (1 << M) - 1;
    for (let le = G; le >= L; le -= 1) {
      let pe = le - 1, B = a[e.charAt(pe)];
      if (S && (w[pe] = +!!B), X[le] = (X[le + 1] << 1 | 1) & B, M && (X[le] |= (A[le + 1] | A[le]) << 1 | 1 | A[le + 1]), X[le] & N && (D = yu(n, {
        errors: M,
        currentLocation: pe,
        expectedLocation: y,
        distance: o,
        ignoreLocation: m
      }), D <= v)) {
        if (v = D, p = pe, p <= y)
          break;
        L = Math.max(1, 2 * y - p);
      }
    }
    if (yu(n, {
      errors: M + 1,
      currentLocation: y,
      expectedLocation: y,
      distance: o,
      ignoreLocation: m
    }) > v)
      break;
    A = X;
  }
  const k = {
    isMatch: p >= 0,
    // Count exact matches (those with a score of 0) to be "almost" exact
    score: Math.max(1e-3, D)
  };
  if (S) {
    const M = Gx(w, f);
    M.length ? d && (k.indices = M) : k.isMatch = !1;
  }
  return k;
}
function Yx(e) {
  let n = {};
  for (let a = 0, i = e.length; a < i; a += 1) {
    const o = e.charAt(a);
    n[o] = (n[o] || 0) | 1 << i - a - 1;
  }
  return n;
}
const hc = String.prototype.normalize ? ((e) => e.normalize("NFD").replace(/[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g, "")) : ((e) => e);
class J1 {
  constructor(n, {
    location: a = ke.location,
    threshold: i = ke.threshold,
    distance: o = ke.distance,
    includeMatches: u = ke.includeMatches,
    findAllMatches: c = ke.findAllMatches,
    minMatchCharLength: f = ke.minMatchCharLength,
    isCaseSensitive: d = ke.isCaseSensitive,
    ignoreDiacritics: m = ke.ignoreDiacritics,
    ignoreLocation: g = ke.ignoreLocation
  } = {}) {
    if (this.options = {
      location: a,
      threshold: i,
      distance: o,
      includeMatches: u,
      findAllMatches: c,
      minMatchCharLength: f,
      isCaseSensitive: d,
      ignoreDiacritics: m,
      ignoreLocation: g
    }, n = d ? n : n.toLowerCase(), n = m ? hc(n) : n, this.pattern = n, this.chunks = [], !this.pattern.length)
      return;
    const b = (v, p) => {
      this.chunks.push({
        pattern: v,
        alphabet: Yx(v),
        startIndex: p
      });
    }, y = this.pattern.length;
    if (y > ri) {
      let v = 0;
      const p = y % ri, S = y - p;
      for (; v < S; )
        b(this.pattern.substr(v, ri), v), v += ri;
      if (p) {
        const w = y - ri;
        b(this.pattern.substr(w), w);
      }
    } else
      b(this.pattern, 0);
  }
  searchIn(n) {
    const { isCaseSensitive: a, ignoreDiacritics: i, includeMatches: o } = this.options;
    if (n = a ? n : n.toLowerCase(), n = i ? hc(n) : n, this.pattern === n) {
      let S = {
        isMatch: !0,
        score: 0
      };
      return o && (S.indices = [[0, n.length - 1]]), S;
    }
    const {
      location: u,
      distance: c,
      threshold: f,
      findAllMatches: d,
      minMatchCharLength: m,
      ignoreLocation: g
    } = this.options;
    let b = [], y = 0, v = !1;
    this.chunks.forEach(({ pattern: S, alphabet: w, startIndex: T }) => {
      const { isMatch: A, score: D, indices: E } = Vx(n, S, w, {
        location: u + T,
        distance: c,
        threshold: f,
        findAllMatches: d,
        minMatchCharLength: m,
        includeMatches: o,
        ignoreLocation: g
      });
      A && (v = !0), y += D, A && E && (b = [...b, ...E]);
    });
    let p = {
      isMatch: v,
      score: v ? y / this.chunks.length : 1
    };
    return v && o && (p.indices = b), p;
  }
}
class Da {
  constructor(n) {
    this.pattern = n;
  }
  static isMultiMatch(n) {
    return Zy(n, this.multiRegex);
  }
  static isSingleMatch(n) {
    return Zy(n, this.singleRegex);
  }
  search() {
  }
}
function Zy(e, n) {
  const a = e.match(n);
  return a ? a[1] : null;
}
class $x extends Da {
  constructor(n) {
    super(n);
  }
  static get type() {
    return "exact";
  }
  static get multiRegex() {
    return /^="(.*)"$/;
  }
  static get singleRegex() {
    return /^=(.*)$/;
  }
  search(n) {
    const a = n === this.pattern;
    return {
      isMatch: a,
      score: a ? 0 : 1,
      indices: [0, this.pattern.length - 1]
    };
  }
}
class Xx extends Da {
  constructor(n) {
    super(n);
  }
  static get type() {
    return "inverse-exact";
  }
  static get multiRegex() {
    return /^!"(.*)"$/;
  }
  static get singleRegex() {
    return /^!(.*)$/;
  }
  search(n) {
    const i = n.indexOf(this.pattern) === -1;
    return {
      isMatch: i,
      score: i ? 0 : 1,
      indices: [0, n.length - 1]
    };
  }
}
class Qx extends Da {
  constructor(n) {
    super(n);
  }
  static get type() {
    return "prefix-exact";
  }
  static get multiRegex() {
    return /^\^"(.*)"$/;
  }
  static get singleRegex() {
    return /^\^(.*)$/;
  }
  search(n) {
    const a = n.startsWith(this.pattern);
    return {
      isMatch: a,
      score: a ? 0 : 1,
      indices: [0, this.pattern.length - 1]
    };
  }
}
class Jx extends Da {
  constructor(n) {
    super(n);
  }
  static get type() {
    return "inverse-prefix-exact";
  }
  static get multiRegex() {
    return /^!\^"(.*)"$/;
  }
  static get singleRegex() {
    return /^!\^(.*)$/;
  }
  search(n) {
    const a = !n.startsWith(this.pattern);
    return {
      isMatch: a,
      score: a ? 0 : 1,
      indices: [0, n.length - 1]
    };
  }
}
class Kx extends Da {
  constructor(n) {
    super(n);
  }
  static get type() {
    return "suffix-exact";
  }
  static get multiRegex() {
    return /^"(.*)"\$$/;
  }
  static get singleRegex() {
    return /^(.*)\$$/;
  }
  search(n) {
    const a = n.endsWith(this.pattern);
    return {
      isMatch: a,
      score: a ? 0 : 1,
      indices: [n.length - this.pattern.length, n.length - 1]
    };
  }
}
class Wx extends Da {
  constructor(n) {
    super(n);
  }
  static get type() {
    return "inverse-suffix-exact";
  }
  static get multiRegex() {
    return /^!"(.*)"\$$/;
  }
  static get singleRegex() {
    return /^!(.*)\$$/;
  }
  search(n) {
    const a = !n.endsWith(this.pattern);
    return {
      isMatch: a,
      score: a ? 0 : 1,
      indices: [0, n.length - 1]
    };
  }
}
class K1 extends Da {
  constructor(n, {
    location: a = ke.location,
    threshold: i = ke.threshold,
    distance: o = ke.distance,
    includeMatches: u = ke.includeMatches,
    findAllMatches: c = ke.findAllMatches,
    minMatchCharLength: f = ke.minMatchCharLength,
    isCaseSensitive: d = ke.isCaseSensitive,
    ignoreDiacritics: m = ke.ignoreDiacritics,
    ignoreLocation: g = ke.ignoreLocation
  } = {}) {
    super(n), this._bitapSearch = new J1(n, {
      location: a,
      threshold: i,
      distance: o,
      includeMatches: u,
      findAllMatches: c,
      minMatchCharLength: f,
      isCaseSensitive: d,
      ignoreDiacritics: m,
      ignoreLocation: g
    });
  }
  static get type() {
    return "fuzzy";
  }
  static get multiRegex() {
    return /^"(.*)"$/;
  }
  static get singleRegex() {
    return /^(.*)$/;
  }
  search(n) {
    return this._bitapSearch.searchIn(n);
  }
}
class W1 extends Da {
  constructor(n) {
    super(n);
  }
  static get type() {
    return "include";
  }
  static get multiRegex() {
    return /^'"(.*)"$/;
  }
  static get singleRegex() {
    return /^'(.*)$/;
  }
  search(n) {
    let a = 0, i;
    const o = [], u = this.pattern.length;
    for (; (i = n.indexOf(this.pattern, a)) > -1; )
      a = i + u, o.push([i, a - 1]);
    const c = !!o.length;
    return {
      isMatch: c,
      score: c ? 0 : 1,
      indices: o
    };
  }
}
const Oh = [
  $x,
  W1,
  Qx,
  Jx,
  Wx,
  Kx,
  Xx,
  K1
], Gy = Oh.length, ew = / +(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/, tw = "|";
function nw(e, n = {}) {
  return e.split(tw).map((a) => {
    let i = a.trim().split(ew).filter((u) => u && !!u.trim()), o = [];
    for (let u = 0, c = i.length; u < c; u += 1) {
      const f = i[u];
      let d = !1, m = -1;
      for (; !d && ++m < Gy; ) {
        const g = Oh[m];
        let b = g.isMultiMatch(f);
        b && (o.push(new g(b, n)), d = !0);
      }
      if (!d)
        for (m = -1; ++m < Gy; ) {
          const g = Oh[m];
          let b = g.isSingleMatch(f);
          if (b) {
            o.push(new g(b, n));
            break;
          }
        }
    }
    return o;
  });
}
const rw = /* @__PURE__ */ new Set([K1.type, W1.type]);
class aw {
  constructor(n, {
    isCaseSensitive: a = ke.isCaseSensitive,
    ignoreDiacritics: i = ke.ignoreDiacritics,
    includeMatches: o = ke.includeMatches,
    minMatchCharLength: u = ke.minMatchCharLength,
    ignoreLocation: c = ke.ignoreLocation,
    findAllMatches: f = ke.findAllMatches,
    location: d = ke.location,
    threshold: m = ke.threshold,
    distance: g = ke.distance
  } = {}) {
    this.query = null, this.options = {
      isCaseSensitive: a,
      ignoreDiacritics: i,
      includeMatches: o,
      minMatchCharLength: u,
      findAllMatches: f,
      ignoreLocation: c,
      location: d,
      threshold: m,
      distance: g
    }, n = a ? n : n.toLowerCase(), n = i ? hc(n) : n, this.pattern = n, this.query = nw(this.pattern, this.options);
  }
  static condition(n, a) {
    return a.useExtendedSearch;
  }
  searchIn(n) {
    const a = this.query;
    if (!a)
      return {
        isMatch: !1,
        score: 1
      };
    const { includeMatches: i, isCaseSensitive: o, ignoreDiacritics: u } = this.options;
    n = o ? n : n.toLowerCase(), n = u ? hc(n) : n;
    let c = 0, f = [], d = 0;
    for (let m = 0, g = a.length; m < g; m += 1) {
      const b = a[m];
      f.length = 0, c = 0;
      for (let y = 0, v = b.length; y < v; y += 1) {
        const p = b[y], { isMatch: S, indices: w, score: T } = p.search(n);
        if (S) {
          if (c += 1, d += T, i) {
            const A = p.constructor.type;
            rw.has(A) ? f = [...f, ...w] : f.push(w);
          }
        } else {
          d = 0, c = 0, f.length = 0;
          break;
        }
      }
      if (c) {
        let y = {
          isMatch: !0,
          score: d / c
        };
        return i && (y.indices = f), y;
      }
    }
    return {
      isMatch: !1,
      score: 1
    };
  }
}
const Dh = [];
function iw(...e) {
  Dh.push(...e);
}
function kh(e, n) {
  for (let a = 0, i = Dh.length; a < i; a += 1) {
    let o = Dh[a];
    if (o.condition(e, n))
      return new o(e, n);
  }
  return new J1(e, n);
}
const pc = {
  AND: "$and",
  OR: "$or"
}, Mh = {
  PATH: "$path",
  PATTERN: "$val"
}, jh = (e) => !!(e[pc.AND] || e[pc.OR]), sw = (e) => !!e[Mh.PATH], ow = (e) => !Yr(e) && Y1(e) && !jh(e), Vy = (e) => ({
  [pc.AND]: Object.keys(e).map((n) => ({
    [n]: e[n]
  }))
});
function e_(e, n, { auto: a = !0 } = {}) {
  const i = (o) => {
    let u = Object.keys(o);
    const c = sw(o);
    if (!c && u.length > 1 && !jh(o))
      return i(Vy(o));
    if (ow(o)) {
      const d = c ? o[Mh.PATH] : u[0], m = c ? o[Mh.PATTERN] : o[d];
      if (!_r(m))
        throw new Error(Mx(d));
      const g = {
        keyId: Th(d),
        pattern: m
      };
      return a && (g.searcher = kh(m, n)), g;
    }
    let f = {
      children: [],
      operator: u[0]
    };
    return u.forEach((d) => {
      const m = o[d];
      Yr(m) && m.forEach((g) => {
        f.children.push(i(g));
      });
    }), f;
  };
  return jh(e) || (e = Vy(e)), i(e);
}
function lw(e, { ignoreFieldNorm: n = ke.ignoreFieldNorm }) {
  e.forEach((a) => {
    let i = 1;
    a.matches.forEach(({ key: o, norm: u, score: c }) => {
      const f = o ? o.weight : null;
      i *= Math.pow(
        c === 0 && f ? Number.EPSILON : c,
        (f || 1) * (n ? 1 : u)
      );
    }), a.score = i;
  });
}
function uw(e, n) {
  const a = e.matches;
  n.matches = [], jn(a) && a.forEach((i) => {
    if (!jn(i.indices) || !i.indices.length)
      return;
    const { indices: o, value: u } = i;
    let c = {
      indices: o,
      value: u
    };
    i.key && (c.key = i.key.src), i.idx > -1 && (c.refIndex = i.idx), n.matches.push(c);
  });
}
function cw(e, n) {
  n.score = e.score;
}
function fw(e, n, {
  includeMatches: a = ke.includeMatches,
  includeScore: i = ke.includeScore
} = {}) {
  const o = [];
  return a && o.push(uw), i && o.push(cw), e.map((u) => {
    const { idx: c } = u, f = {
      item: n[c],
      refIndex: c
    };
    return o.length && o.forEach((d) => {
      d(u, f);
    }), f;
  });
}
class gs {
  constructor(n, a = {}, i) {
    this.options = { ...ke, ...a }, this.options.useExtendedSearch, this._keyStore = new Lx(this.options.keys), this.setCollection(n, i);
  }
  setCollection(n, a) {
    if (this._docs = n, a && !(a instanceof mp))
      throw new Error(kx);
    this._myIndex = a || Q1(this.options.keys, this._docs, {
      getFn: this.options.getFn,
      fieldNormWeight: this.options.fieldNormWeight
    });
  }
  add(n) {
    jn(n) && (this._docs.push(n), this._myIndex.add(n));
  }
  remove(n = () => !1) {
    const a = [];
    for (let i = 0, o = this._docs.length; i < o; i += 1) {
      const u = this._docs[i];
      n(u, i) && (this.removeAt(i), i -= 1, o -= 1, a.push(u));
    }
    return a;
  }
  removeAt(n) {
    this._docs.splice(n, 1), this._myIndex.removeAt(n);
  }
  getIndex() {
    return this._myIndex;
  }
  search(n, { limit: a = -1 } = {}) {
    const {
      includeMatches: i,
      includeScore: o,
      shouldSort: u,
      sortFn: c,
      ignoreFieldNorm: f
    } = this.options;
    let d = _r(n) ? _r(this._docs[0]) ? this._searchStringList(n) : this._searchObjectList(n) : this._searchLogical(n);
    return lw(d, { ignoreFieldNorm: f }), u && d.sort(c), V1(a) && a > -1 && (d = d.slice(0, a)), fw(d, this._docs, {
      includeMatches: i,
      includeScore: o
    });
  }
  _searchStringList(n) {
    const a = kh(n, this.options), { records: i } = this._myIndex, o = [];
    return i.forEach(({ v: u, i: c, n: f }) => {
      if (!jn(u))
        return;
      const { isMatch: d, score: m, indices: g } = a.searchIn(u);
      d && o.push({
        item: u,
        idx: c,
        matches: [{ score: m, value: u, norm: f, indices: g }]
      });
    }), o;
  }
  _searchLogical(n) {
    const a = e_(n, this.options), i = (f, d, m) => {
      if (!f.children) {
        const { keyId: b, searcher: y } = f, v = this._findMatches({
          key: this._keyStore.get(b),
          value: this._myIndex.getValueForItemAtKeyId(d, b),
          searcher: y
        });
        return v && v.length ? [
          {
            idx: m,
            item: d,
            matches: v
          }
        ] : [];
      }
      const g = [];
      for (let b = 0, y = f.children.length; b < y; b += 1) {
        const v = f.children[b], p = i(v, d, m);
        if (p.length)
          g.push(...p);
        else if (f.operator === pc.AND)
          return [];
      }
      return g;
    }, o = this._myIndex.records, u = {}, c = [];
    return o.forEach(({ $: f, i: d }) => {
      if (jn(f)) {
        let m = i(a, f, d);
        m.length && (u[d] || (u[d] = { idx: d, item: f, matches: [] }, c.push(u[d])), m.forEach(({ matches: g }) => {
          u[d].matches.push(...g);
        }));
      }
    }), c;
  }
  _searchObjectList(n) {
    const a = kh(n, this.options), { keys: i, records: o } = this._myIndex, u = [];
    return o.forEach(({ $: c, i: f }) => {
      if (!jn(c))
        return;
      let d = [];
      i.forEach((m, g) => {
        d.push(
          ...this._findMatches({
            key: m,
            value: c[g],
            searcher: a
          })
        );
      }), d.length && u.push({
        idx: f,
        item: c,
        matches: d
      });
    }), u;
  }
  _findMatches({ key: n, value: a, searcher: i }) {
    if (!jn(a))
      return [];
    let o = [];
    if (Yr(a))
      a.forEach(({ v: u, i: c, n: f }) => {
        if (!jn(u))
          return;
        const { isMatch: d, score: m, indices: g } = i.searchIn(u);
        d && o.push({
          score: m,
          key: n,
          value: u,
          idx: c,
          norm: f,
          indices: g
        });
      });
    else {
      const { v: u, n: c } = a, { isMatch: f, score: d, indices: m } = i.searchIn(u);
      f && o.push({ score: d, key: n, value: u, norm: c, indices: m });
    }
    return o;
  }
}
gs.version = "7.1.0";
gs.createIndex = Q1;
gs.parseIndex = Zx;
gs.config = ke;
gs.parseQuery = e_;
iw(aw);
var dw = Object.defineProperty, hw = (e, n, a) => n in e ? dw(e, n, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[n] = a, pw = (e, n, a) => hw(e, n + "", a);
let mw = class {
  constructor() {
    pw(this, "requestMap"), this.requestMap = /* @__PURE__ */ new Map();
  }
  async abortRequest(n) {
    var a;
    const i = this.requestMap.get(n);
    if (i) {
      if (i.abortController)
        try {
          i.abortController.abort();
        } catch {
        }
      (a = i.options) != null && a.onFinish && await i.options.onFinish(n), this.requestMap.delete(n);
    }
  }
  /**
   * @returns return value is not important because request would be finished anyway. So use "options".
   */
  async generateRequest(n, a) {
    var i;
    const o = SillyTavern.getContext(), u = o.uuidv4(), c = ((i = n?.custom) == null ? void 0 : i.stream) ?? !1;
    if (this.requestMap.set(u, {
      abortController: a?.abortController,
      isStream: c,
      options: a
    }), c)
      try {
        const f = await o.ConnectionManagerRequestService.sendRequest(
          n.profileId,
          n.prompt,
          n.maxTokens,
          n.custom,
          n.overridePayload
        );
        a != null && a.onStart && await a.onStart(u);
        let d;
        for await (const m of f())
          d = m, a != null && a.onEntry && await a.onEntry(u, m);
        a != null && a.onFinish && await a.onFinish(u, d);
      } catch (f) {
        a != null && a.onFinish && await a.onFinish(u, void 0, f);
      } finally {
        this.requestMap.delete(u);
      }
    else
      try {
        a != null && a.onStart && await a.onStart(u);
        const f = await o.ConnectionManagerRequestService.sendRequest(
          n.profileId,
          n.prompt,
          n.maxTokens,
          n.custom,
          n.overridePayload
        );
        this.requestMap.get(u) && (a != null && a.onEntry && await a.onEntry(u, f), a != null && a.onFinish && await a.onFinish(u, f));
      } catch (f) {
        a != null && a.onFinish && await a.onFinish(u, void 0, f);
      } finally {
        this.requestMap.delete(u);
      }
    return u;
  }
  getActiveRequest(n) {
    var a;
    return (a = this.requestMap.get(n)) == null ? void 0 : a.abortController;
  }
  getAllActiveRequests() {
    const n = /* @__PURE__ */ new Map();
    for (const [a, i] of this.requestMap)
      n.set(a, i.abortController);
    return n;
  }
};
async function gw(e, ...n) {
  await SillyTavern.getContext().SlashCommandParser.commands[e].callback(...n);
}
async function fe(e, n, { escapeHtml: a = !0 } = {}) {
  await gw("echo", { severity: e, escapeHtml: (!!a).toString() }, n);
}
function th(e) {
  return YS(e);
}
function Yy(e, n) {
  return GS(e, n);
}
function _u(e, n, a) {
  return VS(e, n, a);
}
function vw(e, n, a) {
  return WS(e, n, a);
}
function yw(e, n) {
  return ex(e, n);
}
function _w(e, {
  customStoryString: n,
  customInstructSettings: a
} = {}) {
  return ZS(e, { customStoryString: n, customInstructSettings: a });
}
function Ka(e) {
  return sx(e);
}
function bw() {
  return {
    prompt: _o[bo.prompt],
    interval: _o[bo.interval],
    position: _o[bo.position],
    depth: _o[bo.depth],
    role: _o[bo.role]
  };
}
function Sw(e, n) {
  return lx(e, n);
}
function xw({
  name2: e,
  charDescription: n,
  charPersonality: a,
  Scenario: i,
  worldInfoBefore: o,
  worldInfoAfter: u,
  bias: c,
  type: f,
  quietPrompt: d,
  quietImage: m,
  extensionPrompts: g,
  cyclePrompt: b,
  systemPromptOverride: y,
  jailbreakPromptOverride: v,
  personaDescription: p,
  messages: S,
  messageExamples: w
}, T) {
  return ox(
    {
      name2: e,
      charDescription: n,
      charPersonality: a,
      Scenario: i,
      worldInfoBefore: o,
      worldInfoAfter: u,
      bias: c,
      type: f,
      quietPrompt: d,
      quietImage: m,
      cyclePrompt: b,
      systemPromptOverride: y,
      jailbreakPromptOverride: v,
      personaDescription: p,
      extensionPrompts: g,
      messages: S,
      messageExamples: w
    },
    T
  );
}
function ww(e) {
  return nx(e);
}
function Ew(e) {
  return rx(e);
}
function Cw(e, n, {
  characterOverride: a,
  isMarkdown: i,
  isPrompt: o,
  isEdit: u,
  depth: c
}) {
  return ux(e, n, { characterOverride: a, isMarkdown: i, isPrompt: o, isEdit: u, depth: c });
}
async function Aw(e, n) {
  return await tx(e, n);
}
function $y(e, {
  wiFormat: n
} = {}) {
  return ax(e, { wiFormat: n });
}
function wo(e) {
  return ix(e);
}
function Nw(e, n) {
  return QS(e, n);
}
class Tw {
  /**
   * Encodes a string into a sequence of tokens using a simple heuristic.
   * This is a placeholder for a real tokenizer.
   */
  encode(n) {
    const a = Math.ceil(n.length / 4);
    return new Array(a).fill(" ");
  }
  /**
   * Decodes a sequence of tokens back into a string.
   * This is a placeholder and doesn't actually decode.
   */
  decode(n) {
    return n.join("");
  }
}
var Ow = Object.defineProperty, Dw = (e, n, a) => n in e ? Ow(e, n, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[n] = a, bu = (e, n, a) => Dw(e, typeof n != "symbol" ? n + "" : n, a);
class kw {
  constructor(n) {
    bu(this, "messages", []), bu(this, "tokenizer"), bu(this, "maxContext"), bu(this, "currentTokenCount", 0), this.tokenizer = new Tw(), this.maxContext = n;
  }
  getTokenCount(n) {
    var a, i;
    return n.content ? ((i = (a = n.source) == null ? void 0 : a.extra) == null ? void 0 : i.token_count) ?? this.tokenizer.encode(n.content).length : 0;
  }
  canFit(n) {
    return this.currentTokenCount + this.getTokenCount(n) <= this.maxContext;
  }
  add(n) {
    if (!n.content) return !0;
    const a = this.getTokenCount(n);
    return this.currentTokenCount + a > this.maxContext ? !1 : (this.messages.push(n), this.currentTokenCount += a, !0);
  }
  addFront(n) {
    if (!n.content) return !0;
    const a = this.getTokenCount(n);
    return this.currentTokenCount + a > this.maxContext ? !1 : (this.messages.unshift(n), this.currentTokenCount += a, !0);
  }
  addMany(n) {
    const a = n.filter((f) => f.content), i = a.map((f) => this.getTokenCount(f)), o = i.reduce((f, d) => f + d, 0);
    if (this.currentTokenCount + o <= this.maxContext)
      return this.messages.push(...a), this.currentTokenCount += o, !0;
    let u = 0;
    const c = [];
    for (let f = a.length - 1; f >= 0; f--) {
      const d = a[f], m = i[f];
      if (this.currentTokenCount + u + m <= this.maxContext)
        c.unshift(d), u += m;
      else
        break;
    }
    return c.length > 0 && (this.messages.push(...c), this.currentTokenCount += u), c.length === a.length;
  }
  insert(n, a) {
    if (!a.content) return !0;
    const i = this.getTokenCount(a);
    return this.currentTokenCount + i > this.maxContext ? !1 : (this.messages.splice(n, 0, a), this.currentTokenCount += i, !0);
  }
  getMessages() {
    return this.messages;
  }
}
async function t_(e, {
  targetCharacterId: n,
  presetName: a,
  instructName: i,
  contextName: o,
  syspromptName: u,
  maxContext: c,
  includeNames: f,
  ignoreCharacterFields: d,
  ignoreAuthorNote: m,
  ignoreWorldInfo: g,
  messageIndexesBetween: b
} = {}) {
  var y, v, p, S, w, T, A, D, E, N, k, M, P, Q;
  if (!["textgenerationwebui", "openai"].includes(e))
    throw new Error("Unsupported API");
  const L = SillyTavern.getContext();
  let { description: G, personality: X, persona: de, scenario: le, mesExamples: pe, system: B, jailbreak: ne } = d ? {
    description: "",
    personality: "",
    persona: "",
    scenario: "",
    mesExamples: "",
    system: "",
    jailbreak: ""
  } : L.getCharacterCardFields({
    chid: n
  });
  const he = e === "textgenerationwebui" ? (y = L.getPresetManager("instruct")) == null ? void 0 : y.getCompletionPresetByName(i) : void 0, _e = !!(he != null && he.enabled);
  let z = Yy(pe, _e);
  function W() {
    var be, Se;
    if (typeof c == "number")
      return c;
    if (!c || c === "active" || !a)
      return th();
    if (typeof c == "number")
      return c;
    let Be;
    if (e === "textgenerationwebui") {
      const qe = (be = L.getPresetManager("textgenerationwebui")) == null ? void 0 : be.getCompletionPresetByName(a);
      Be = qe?.max_length;
    } else {
      const qe = (Se = L.getPresetManager("openai")) == null ? void 0 : Se.getCompletionPresetByName(a);
      Be = qe?.openai_max_context;
    }
    return typeof Be == "number" ? Be : th();
  }
  let se = [];
  const ie = W();
  if (ie <= 0)
    return { result: [], warnings: se };
  const oe = new kw(ie), me = L.ToolManager.isToolCallingSupported(), Y = b?.start ?? 0, ge = b != null && b.end ? b.end + 1 : void 0;
  let ve = Y === -1 && ge === 0 ? [] : L.chat.slice(Y, ge).filter((be) => {
    var Se;
    return !be.is_system || me && Array.isArray((Se = be.extra) == null ? void 0 : Se.tool_invocations);
  });
  ve = await Promise.all(
    ve.map(async (be, Se) => {
      var Be, qe;
      let tt = be.mes, cr = be.is_user ? Ny.USER_INPUT : Ny.AI_OUTPUT, Kn = { isPrompt: !0, depth: ve.length - Se - 1 }, mt = Cw(tt, cr, Kn);
      return mt = await Aw(be, mt), (Be = be?.extra) != null && Be.append_title && (qe = be?.extra) != null && qe.title && (mt = `${mt}

${be.extra.title}`), {
        ...be,
        mes: mt,
        index: Se
      };
    })
  );
  const Le = ve.map((be) => JS ? `${be.name}: ${be.mes}` : be.mes).reverse(), { worldInfoString: Xe, worldInfoBefore: Me, worldInfoAfter: ot, worldInfoExamples: Wt, worldInfoDepth: _t, anBefore: Bt, anAfter: Pe } = g ? {
    worldInfoString: "",
    worldInfoBefore: "",
    worldInfoAfter: "",
    worldInfoExamples: [],
    worldInfoDepth: [],
    anBefore: [],
    anAfter: []
  } : await L.getWorldInfoPrompt(Le, ie, !1);
  for (const be of Wt) {
    const Se = be.content;
    if (Se.length === 0)
      continue;
    const Be = _u(Se, Zr, ba), qe = Yy(Be, _e);
    be.position === KS.before ? z.unshift(...qe) : z.push(...qe);
  }
  function Qe() {
    const be = [];
    for (let Se = ve.length - 1; Se >= 0; Se--) {
      const Be = ve[Se], qe = Be.name === "System" && !Be.is_user ? "system" : Be.is_user ? "user" : "assistant";
      be.unshift({
        role: qe,
        content: f && qe != "system" ? `${Be.name}: ${Be.mes}` : Be.mes,
        source: Be
      });
    }
    oe.addMany(be);
  }
  if (e === "textgenerationwebui") {
    const be = [...z];
    z && (z = vw(z, Zr, ba));
    const Se = (v = L.getPresetManager("sysprompt")) == null ? void 0 : v.getCompletionPresetByName(u);
    Se && (B = L.powerUserSettings.prefer_character_prompt && B ? B : _u(Se.content, Zr, ba), B = _e ? yw(
      L.substituteParams(B, Zr, ba, Se.content),
      he
    ) : B);
    const Be = {
      description: G,
      personality: X,
      persona: L.powerUserSettings.persona_description_position == Cy.IN_PROMPT ? de : "",
      scenario: le,
      system: B,
      char: ba,
      user: Zr,
      wiBefore: Me,
      wiAfter: ot,
      loreBefore: Me,
      loreAfter: ot,
      mesExamples: z.join(""),
      mesExamplesRaw: be.join("")
    }, qe = (p = L.getPresetManager("context")) == null ? void 0 : p.getCompletionPresetByName(o);
    let tt = _w(Be, {
      customInstructSettings: he,
      customStoryString: qe?.story_string
    });
    tt && oe.add({ role: "system", content: tt, ignoreInstruct: !0 }), Qe();
  } else {
    let be = function(Yt) {
      const en = cn.find((Qr) => Qr.identifier === Yt);
      if (en)
        return en;
      const gi = tt.prompts.find((Qr) => Qr.identifier === Yt);
      if (gi)
        return gi;
    }, Se = ww(ve), Be = Ew(z);
    async function qe() {
      let [Yt, en] = await xw(
        {
          name2: ba,
          charDescription: G,
          charPersonality: X,
          Scenario: le,
          worldInfoBefore: Me,
          worldInfoAfter: ot,
          extensionPrompts: L.extensionPrompts,
          bias: "",
          type: "normal",
          quietPrompt: void 0,
          quietImage: void 0,
          cyclePrompt: "",
          systemPromptOverride: B,
          jailbreakPromptOverride: ne,
          personaDescription: de,
          messages: Se,
          messageExamples: Be
        },
        !1
      );
      oe.addMany(Yt);
    }
    if (!a)
      return se.push("No preset name provided. Using default preset."), await qe(), { result: oe.getMessages(), warnings: se };
    const tt = (S = L.getPresetManager("openai")) == null ? void 0 : S.getCompletionPresetByName(a);
    if (!tt)
      return console.warn(`Preset not found: ${a}. Using current preset.`), se.push(`Preset not found: ${a}. Using current preset.`), qe(), { result: oe.getMessages(), warnings: se };
    let cr = (w = tt.prompt_order) == null ? void 0 : w.find((Yt) => Yt.character_id === an);
    if (!cr && tt.prompt_order && tt.prompt_order.length > 0 && (cr = tt.prompt_order[tt.prompt_order.length - 1]), !cr)
      return console.warn(`No prompt order found for preset: ${a}. Using current preset.`), se.push(`No prompt order found for preset: ${a}. Using current preset.`), qe(), { result: oe.getMessages(), warnings: se };
    const Kn = le && tt.scenario_format ? L.substituteParams(tt.scenario_format) : "", mt = X && tt.personality_format ? L.substituteParams(tt.personality_format) : "", Ln = L.substituteParams(tt.group_nudge_prompt), Vt = tt.impersonation_prompt ? L.substituteParams(tt.impersonation_prompt) : "", cn = [];
    g || cn.push(
      {
        role: "system",
        content: $y(Me, { wiFormat: tt.wi_format }),
        identifier: "worldInfoBefore"
      },
      {
        role: "system",
        content: $y(ot, { wiFormat: tt.wi_format }),
        identifier: "worldInfoAfter"
      }
    ), d || cn.push(
      { role: "system", content: G, identifier: "charDescription" },
      { role: "system", content: mt, identifier: "charPersonality" },
      { role: "system", content: Kn, identifier: "scenario" }
    ), cn.push(
      { role: "system", content: Vt, identifier: "impersonate" },
      { role: "system", content: Ln, identifier: "groupNudge" }
    );
    const Er = L.extensionPrompts["1_memory"];
    Er && Er.value && cn.push({
      role: Ka(Er.role),
      content: Er.value,
      identifier: "summary",
      position: wo(Er.position)
    });
    const Cr = L.extensionPrompts["2_floating_prompt"];
    !m && Cr && Cr.value && cn.push({
      role: Ka(Cr.role),
      content: Cr.value,
      identifier: "authorsNote",
      position: wo(Cr.position)
    });
    const Wn = L.extensionPrompts["3_vectors"];
    Wn && Wn.value && cn.push({
      role: "system",
      content: Wn.value,
      identifier: "vectorsMemory",
      position: wo(Wn.position)
    });
    const In = L.extensionPrompts["4_vectors_data_bank"];
    In && In.value && cn.push({
      role: Ka(In.role),
      content: In.value,
      identifier: "vectorsDataBank",
      position: wo(In.position)
    });
    const fn = L.extensionPrompts.chromadb;
    fn && fn.value && cn.push({
      role: "system",
      content: fn.value,
      identifier: "smartContext",
      position: wo(fn.position)
    }), !d && L.powerUserSettings.persona_description && L.powerUserSettings.persona_description_position === Cy.IN_PROMPT && cn.push({
      role: "system",
      content: L.powerUserSettings.persona_description,
      identifier: "personaDescription"
    }), cr.order.forEach((Yt) => {
      if (!Yt.enabled)
        return;
      const en = be(Yt.identifier);
      if (en && en.content) {
        oe.add({
          role: en.role ?? "system",
          content: L.substituteParams(en.content)
        });
        return;
      }
      Yt.identifier === "chatHistory" && Qe();
    });
  }
  const Ve = [
    "1_memory",
    "2_floating_prompt",
    "3_vectors",
    "4_vectors_data_bank",
    "chromadb",
    "PERSONA_DESCRIPTION",
    "QUIET_PROMPT",
    "DEPTH_PROMPT"
  ];
  for (const be in L.extensionPrompts)
    if (Object.hasOwn(L.extensionPrompts, be)) {
      const Se = L.extensionPrompts[be];
      if (Ve.includes(be) || !L.extensionPrompts[be].value || ![Ja.BEFORE_PROMPT, Ja.IN_PROMPT].includes(Se.position) || typeof Se.filter == "function" && !await Se.filter()) continue;
      const Be = {
        role: Ka(Se.role) ?? "system",
        content: Se.value
      };
      if (Se.position === Ja.BEFORE_PROMPT)
        oe.insert(Se.depth, Be);
      else if (Se.position === Ja.IN_PROMPT) {
        const qe = oe.getMessages();
        oe.insert(qe.length - Se.depth, Be);
      }
    }
  for (const be of _t) {
    const Se = oe.getMessages();
    oe.insert(Se.length - be.depth, {
      role: Ka(be.role),
      content: be.entries.join(`
`)
    });
  }
  if (!d) {
    const be = Sw(or, Number(an));
    if (or && Array.isArray(be) && be.length > 0)
      be.filter((Se) => Se.text).forEach((Se, Be) => {
        const qe = oe.getMessages();
        oe.insert(qe.length - Se.depth, { role: Se.role, content: Se.text });
      });
    else {
      const Se = _u(
        (N = (E = (D = (A = (T = L.characters[an]) == null ? void 0 : T.data) == null ? void 0 : A.extensions) == null ? void 0 : D.depth_prompt) == null ? void 0 : E.prompt) == null ? void 0 : N.trim(),
        Zr,
        ba
      ) || "";
      if (Se) {
        const Be = XS, qe = ((Q = (P = (M = (k = L.characters[an]) == null ? void 0 : k.data) == null ? void 0 : M.extensions) == null ? void 0 : P.depth_prompt) == null ? void 0 : Q.role) ?? $S, tt = oe.getMessages();
        oe.insert(tt.length - Be, {
          role: Ka(qe),
          content: Se
        });
      }
    }
  }
  let et = -1;
  if (!m) {
    const be = bw();
    if (be.prompt) {
      be.prompt = _u(be.prompt, Zr, ba);
      const Se = { role: Ka(be.role), content: be.prompt };
      switch (be.position) {
        case Ja.IN_PROMPT:
          oe.insert(1, Se), et = 1;
          break;
        case Ja.IN_CHAT:
          et = oe.getMessages().length - be.depth, oe.insert(et, Se);
          break;
        case Ja.BEFORE_PROMPT:
          oe.addFront(Se), et = 0;
          break;
      }
    }
  }
  return et >= 0 && (Bt.length > 0 && (oe.insert(et, { role: "system", content: Bt.join(`
`) }), et++), Pe.length > 0 && oe.insert(et + 1, { role: "system", content: Pe.join(`
`) })), { result: oe.getMessages(), warnings: se };
}
/**!
 * Sortable 1.15.6
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function Xy(e, n) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    n && (i = i.filter(function(o) {
      return Object.getOwnPropertyDescriptor(e, o).enumerable;
    })), a.push.apply(a, i);
  }
  return a;
}
function wr(e) {
  for (var n = 1; n < arguments.length; n++) {
    var a = arguments[n] != null ? arguments[n] : {};
    n % 2 ? Xy(Object(a), !0).forEach(function(i) {
      Mw(e, i, a[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Xy(Object(a)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(a, i));
    });
  }
  return e;
}
function ac(e) {
  "@babel/helpers - typeof";
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? ac = function(n) {
    return typeof n;
  } : ac = function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, ac(e);
}
function Mw(e, n, a) {
  return n in e ? Object.defineProperty(e, n, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[n] = a, e;
}
function $r() {
  return $r = Object.assign || function(e) {
    for (var n = 1; n < arguments.length; n++) {
      var a = arguments[n];
      for (var i in a)
        Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i]);
    }
    return e;
  }, $r.apply(this, arguments);
}
function jw(e, n) {
  if (e == null) return {};
  var a = {}, i = Object.keys(e), o, u;
  for (u = 0; u < i.length; u++)
    o = i[u], !(n.indexOf(o) >= 0) && (a[o] = e[o]);
  return a;
}
function Rw(e, n) {
  if (e == null) return {};
  var a = jw(e, n), i, o;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (o = 0; o < u.length; o++)
      i = u[o], !(n.indexOf(i) >= 0) && Object.prototype.propertyIsEnumerable.call(e, i) && (a[i] = e[i]);
  }
  return a;
}
var zw = "1.15.6";
function Vr(e) {
  if (typeof window < "u" && window.navigator)
    return !!/* @__PURE__ */ navigator.userAgent.match(e);
}
var Xr = Vr(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), Ko = Vr(/Edge/i), Qy = Vr(/firefox/i), Bo = Vr(/safari/i) && !Vr(/chrome/i) && !Vr(/android/i), gp = Vr(/iP(ad|od|hone)/i), n_ = Vr(/chrome/i) && Vr(/android/i), r_ = {
  capture: !1,
  passive: !1
};
function Ze(e, n, a) {
  e.addEventListener(n, a, !Xr && r_);
}
function He(e, n, a) {
  e.removeEventListener(n, a, !Xr && r_);
}
function mc(e, n) {
  if (n) {
    if (n[0] === ">" && (n = n.substring(1)), e)
      try {
        if (e.matches)
          return e.matches(n);
        if (e.msMatchesSelector)
          return e.msMatchesSelector(n);
        if (e.webkitMatchesSelector)
          return e.webkitMatchesSelector(n);
      } catch {
        return !1;
      }
    return !1;
  }
}
function a_(e) {
  return e.host && e !== document && e.host.nodeType ? e.host : e.parentNode;
}
function sr(e, n, a, i) {
  if (e) {
    a = a || document;
    do {
      if (n != null && (n[0] === ">" ? e.parentNode === a && mc(e, n) : mc(e, n)) || i && e === a)
        return e;
      if (e === a) break;
    } while (e = a_(e));
  }
  return null;
}
var Jy = /\s+/g;
function kn(e, n, a) {
  if (e && n)
    if (e.classList)
      e.classList[a ? "add" : "remove"](n);
    else {
      var i = (" " + e.className + " ").replace(Jy, " ").replace(" " + n + " ", " ");
      e.className = (i + (a ? " " + n : "")).replace(Jy, " ");
    }
}
function Oe(e, n, a) {
  var i = e && e.style;
  if (i) {
    if (a === void 0)
      return document.defaultView && document.defaultView.getComputedStyle ? a = document.defaultView.getComputedStyle(e, "") : e.currentStyle && (a = e.currentStyle), n === void 0 ? a : a[n];
    !(n in i) && n.indexOf("webkit") === -1 && (n = "-webkit-" + n), i[n] = a + (typeof a == "string" ? "" : "px");
  }
}
function ds(e, n) {
  var a = "";
  if (typeof e == "string")
    a = e;
  else
    do {
      var i = Oe(e, "transform");
      i && i !== "none" && (a = i + " " + a);
    } while (!n && (e = e.parentNode));
  var o = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  return o && new o(a);
}
function i_(e, n, a) {
  if (e) {
    var i = e.getElementsByTagName(n), o = 0, u = i.length;
    if (a)
      for (; o < u; o++)
        a(i[o], o);
    return i;
  }
  return [];
}
function Sr() {
  var e = document.scrollingElement;
  return e || document.documentElement;
}
function Mt(e, n, a, i, o) {
  if (!(!e.getBoundingClientRect && e !== window)) {
    var u, c, f, d, m, g, b;
    if (e !== window && e.parentNode && e !== Sr() ? (u = e.getBoundingClientRect(), c = u.top, f = u.left, d = u.bottom, m = u.right, g = u.height, b = u.width) : (c = 0, f = 0, d = window.innerHeight, m = window.innerWidth, g = window.innerHeight, b = window.innerWidth), (n || a) && e !== window && (o = o || e.parentNode, !Xr))
      do
        if (o && o.getBoundingClientRect && (Oe(o, "transform") !== "none" || a && Oe(o, "position") !== "static")) {
          var y = o.getBoundingClientRect();
          c -= y.top + parseInt(Oe(o, "border-top-width")), f -= y.left + parseInt(Oe(o, "border-left-width")), d = c + u.height, m = f + u.width;
          break;
        }
      while (o = o.parentNode);
    if (i && e !== window) {
      var v = ds(o || e), p = v && v.a, S = v && v.d;
      v && (c /= S, f /= p, b /= p, g /= S, d = c + g, m = f + b);
    }
    return {
      top: c,
      left: f,
      bottom: d,
      right: m,
      width: b,
      height: g
    };
  }
}
function Ky(e, n, a) {
  for (var i = Na(e, !0), o = Mt(e)[n]; i; ) {
    var u = Mt(i)[a], c = void 0;
    if (c = o >= u, !c) return i;
    if (i === Sr()) break;
    i = Na(i, !1);
  }
  return !1;
}
function ms(e, n, a, i) {
  for (var o = 0, u = 0, c = e.children; u < c.length; ) {
    if (c[u].style.display !== "none" && c[u] !== De.ghost && (i || c[u] !== De.dragged) && sr(c[u], a.draggable, e, !1)) {
      if (o === n)
        return c[u];
      o++;
    }
    u++;
  }
  return null;
}
function vp(e, n) {
  for (var a = e.lastElementChild; a && (a === De.ghost || Oe(a, "display") === "none" || n && !mc(a, n)); )
    a = a.previousElementSibling;
  return a || null;
}
function Yn(e, n) {
  var a = 0;
  if (!e || !e.parentNode)
    return -1;
  for (; e = e.previousElementSibling; )
    e.nodeName.toUpperCase() !== "TEMPLATE" && e !== De.clone && (!n || mc(e, n)) && a++;
  return a;
}
function Wy(e) {
  var n = 0, a = 0, i = Sr();
  if (e)
    do {
      var o = ds(e), u = o.a, c = o.d;
      n += e.scrollLeft * u, a += e.scrollTop * c;
    } while (e !== i && (e = e.parentNode));
  return [n, a];
}
function Lw(e, n) {
  for (var a in e)
    if (e.hasOwnProperty(a)) {
      for (var i in n)
        if (n.hasOwnProperty(i) && n[i] === e[a][i]) return Number(a);
    }
  return -1;
}
function Na(e, n) {
  if (!e || !e.getBoundingClientRect) return Sr();
  var a = e, i = !1;
  do
    if (a.clientWidth < a.scrollWidth || a.clientHeight < a.scrollHeight) {
      var o = Oe(a);
      if (a.clientWidth < a.scrollWidth && (o.overflowX == "auto" || o.overflowX == "scroll") || a.clientHeight < a.scrollHeight && (o.overflowY == "auto" || o.overflowY == "scroll")) {
        if (!a.getBoundingClientRect || a === document.body) return Sr();
        if (i || n) return a;
        i = !0;
      }
    }
  while (a = a.parentNode);
  return Sr();
}
function Iw(e, n) {
  if (e && n)
    for (var a in n)
      n.hasOwnProperty(a) && (e[a] = n[a]);
  return e;
}
function nh(e, n) {
  return Math.round(e.top) === Math.round(n.top) && Math.round(e.left) === Math.round(n.left) && Math.round(e.height) === Math.round(n.height) && Math.round(e.width) === Math.round(n.width);
}
var Uo;
function s_(e, n) {
  return function() {
    if (!Uo) {
      var a = arguments, i = this;
      a.length === 1 ? e.call(i, a[0]) : e.apply(i, a), Uo = setTimeout(function() {
        Uo = void 0;
      }, n);
    }
  };
}
function Pw() {
  clearTimeout(Uo), Uo = void 0;
}
function o_(e, n, a) {
  e.scrollLeft += n, e.scrollTop += a;
}
function l_(e) {
  var n = window.Polymer, a = window.jQuery || window.Zepto;
  return n && n.dom ? n.dom(e).cloneNode(!0) : a ? a(e).clone(!0)[0] : e.cloneNode(!0);
}
function u_(e, n, a) {
  var i = {};
  return Array.from(e.children).forEach(function(o) {
    var u, c, f, d;
    if (!(!sr(o, n.draggable, e, !1) || o.animated || o === a)) {
      var m = Mt(o);
      i.left = Math.min((u = i.left) !== null && u !== void 0 ? u : 1 / 0, m.left), i.top = Math.min((c = i.top) !== null && c !== void 0 ? c : 1 / 0, m.top), i.right = Math.max((f = i.right) !== null && f !== void 0 ? f : -1 / 0, m.right), i.bottom = Math.max((d = i.bottom) !== null && d !== void 0 ? d : -1 / 0, m.bottom);
    }
  }), i.width = i.right - i.left, i.height = i.bottom - i.top, i.x = i.left, i.y = i.top, i;
}
var bn = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
function Bw() {
  var e = [], n;
  return {
    captureAnimationState: function() {
      if (e = [], !!this.options.animation) {
        var i = [].slice.call(this.el.children);
        i.forEach(function(o) {
          if (!(Oe(o, "display") === "none" || o === De.ghost)) {
            e.push({
              target: o,
              rect: Mt(o)
            });
            var u = wr({}, e[e.length - 1].rect);
            if (o.thisAnimationDuration) {
              var c = ds(o, !0);
              c && (u.top -= c.f, u.left -= c.e);
            }
            o.fromRect = u;
          }
        });
      }
    },
    addAnimationState: function(i) {
      e.push(i);
    },
    removeAnimationState: function(i) {
      e.splice(Lw(e, {
        target: i
      }), 1);
    },
    animateAll: function(i) {
      var o = this;
      if (!this.options.animation) {
        clearTimeout(n), typeof i == "function" && i();
        return;
      }
      var u = !1, c = 0;
      e.forEach(function(f) {
        var d = 0, m = f.target, g = m.fromRect, b = Mt(m), y = m.prevFromRect, v = m.prevToRect, p = f.rect, S = ds(m, !0);
        S && (b.top -= S.f, b.left -= S.e), m.toRect = b, m.thisAnimationDuration && nh(y, b) && !nh(g, b) && // Make sure animatingRect is on line between toRect & fromRect
        (p.top - b.top) / (p.left - b.left) === (g.top - b.top) / (g.left - b.left) && (d = Fw(p, y, v, o.options)), nh(b, g) || (m.prevFromRect = g, m.prevToRect = b, d || (d = o.options.animation), o.animate(m, p, b, d)), d && (u = !0, c = Math.max(c, d), clearTimeout(m.animationResetTimer), m.animationResetTimer = setTimeout(function() {
          m.animationTime = 0, m.prevFromRect = null, m.fromRect = null, m.prevToRect = null, m.thisAnimationDuration = null;
        }, d), m.thisAnimationDuration = d);
      }), clearTimeout(n), u ? n = setTimeout(function() {
        typeof i == "function" && i();
      }, c) : typeof i == "function" && i(), e = [];
    },
    animate: function(i, o, u, c) {
      if (c) {
        Oe(i, "transition", ""), Oe(i, "transform", "");
        var f = ds(this.el), d = f && f.a, m = f && f.d, g = (o.left - u.left) / (d || 1), b = (o.top - u.top) / (m || 1);
        i.animatingX = !!g, i.animatingY = !!b, Oe(i, "transform", "translate3d(" + g + "px," + b + "px,0)"), this.forRepaintDummy = Uw(i), Oe(i, "transition", "transform " + c + "ms" + (this.options.easing ? " " + this.options.easing : "")), Oe(i, "transform", "translate3d(0,0,0)"), typeof i.animated == "number" && clearTimeout(i.animated), i.animated = setTimeout(function() {
          Oe(i, "transition", ""), Oe(i, "transform", ""), i.animated = !1, i.animatingX = !1, i.animatingY = !1;
        }, c);
      }
    }
  };
}
function Uw(e) {
  return e.offsetWidth;
}
function Fw(e, n, a, i) {
  return Math.sqrt(Math.pow(n.top - e.top, 2) + Math.pow(n.left - e.left, 2)) / Math.sqrt(Math.pow(n.top - a.top, 2) + Math.pow(n.left - a.left, 2)) * i.animation;
}
var es = [], rh = {
  initializeByDefault: !0
}, Wo = {
  mount: function(n) {
    for (var a in rh)
      rh.hasOwnProperty(a) && !(a in n) && (n[a] = rh[a]);
    es.forEach(function(i) {
      if (i.pluginName === n.pluginName)
        throw "Sortable: Cannot mount plugin ".concat(n.pluginName, " more than once");
    }), es.push(n);
  },
  pluginEvent: function(n, a, i) {
    var o = this;
    this.eventCanceled = !1, i.cancel = function() {
      o.eventCanceled = !0;
    };
    var u = n + "Global";
    es.forEach(function(c) {
      a[c.pluginName] && (a[c.pluginName][u] && a[c.pluginName][u](wr({
        sortable: a
      }, i)), a.options[c.pluginName] && a[c.pluginName][n] && a[c.pluginName][n](wr({
        sortable: a
      }, i)));
    });
  },
  initializePlugins: function(n, a, i, o) {
    es.forEach(function(f) {
      var d = f.pluginName;
      if (!(!n.options[d] && !f.initializeByDefault)) {
        var m = new f(n, a, n.options);
        m.sortable = n, m.options = n.options, n[d] = m, $r(i, m.defaults);
      }
    });
    for (var u in n.options)
      if (n.options.hasOwnProperty(u)) {
        var c = this.modifyOption(n, u, n.options[u]);
        typeof c < "u" && (n.options[u] = c);
      }
  },
  getEventProperties: function(n, a) {
    var i = {};
    return es.forEach(function(o) {
      typeof o.eventProperties == "function" && $r(i, o.eventProperties.call(a[o.pluginName], n));
    }), i;
  },
  modifyOption: function(n, a, i) {
    var o;
    return es.forEach(function(u) {
      n[u.pluginName] && u.optionListeners && typeof u.optionListeners[a] == "function" && (o = u.optionListeners[a].call(n[u.pluginName], i));
    }), o;
  }
};
function Hw(e) {
  var n = e.sortable, a = e.rootEl, i = e.name, o = e.targetEl, u = e.cloneEl, c = e.toEl, f = e.fromEl, d = e.oldIndex, m = e.newIndex, g = e.oldDraggableIndex, b = e.newDraggableIndex, y = e.originalEvent, v = e.putSortable, p = e.extraEventProperties;
  if (n = n || a && a[bn], !!n) {
    var S, w = n.options, T = "on" + i.charAt(0).toUpperCase() + i.substr(1);
    window.CustomEvent && !Xr && !Ko ? S = new CustomEvent(i, {
      bubbles: !0,
      cancelable: !0
    }) : (S = document.createEvent("Event"), S.initEvent(i, !0, !0)), S.to = c || a, S.from = f || a, S.item = o || a, S.clone = u, S.oldIndex = d, S.newIndex = m, S.oldDraggableIndex = g, S.newDraggableIndex = b, S.originalEvent = y, S.pullMode = v ? v.lastPutMode : void 0;
    var A = wr(wr({}, p), Wo.getEventProperties(i, n));
    for (var D in A)
      S[D] = A[D];
    a && a.dispatchEvent(S), w[T] && w[T].call(n, S);
  }
}
var qw = ["evt"], gn = function(n, a) {
  var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, o = i.evt, u = Rw(i, qw);
  Wo.pluginEvent.bind(De)(n, a, wr({
    dragEl: ce,
    parentEl: xt,
    ghostEl: je,
    rootEl: ht,
    nextEl: ti,
    lastDownEl: ic,
    cloneEl: vt,
    cloneHidden: Ca,
    dragStarted: zo,
    putSortable: Kt,
    activeSortable: De.active,
    originalEvent: o,
    oldIndex: ls,
    oldDraggableIndex: Fo,
    newIndex: Mn,
    newDraggableIndex: Ea,
    hideGhostForTarget: h_,
    unhideGhostForTarget: p_,
    cloneNowHidden: function() {
      Ca = !0;
    },
    cloneNowShown: function() {
      Ca = !1;
    },
    dispatchSortableEvent: function(f) {
      ln({
        sortable: a,
        name: f,
        originalEvent: o
      });
    }
  }, u));
};
function ln(e) {
  Hw(wr({
    putSortable: Kt,
    cloneEl: vt,
    targetEl: ce,
    rootEl: ht,
    oldIndex: ls,
    oldDraggableIndex: Fo,
    newIndex: Mn,
    newDraggableIndex: Ea
  }, e));
}
var ce, xt, je, ht, ti, ic, vt, Ca, ls, Mn, Fo, Ea, Su, Kt, os = !1, gc = !1, vc = [], Wa, rr, ah, ih, e0, t0, zo, ts, Ho, qo = !1, xu = !1, sc, rn, sh = [], Rh = !1, yc = [], Oc = typeof document < "u", wu = gp, n0 = Ko || Xr ? "cssFloat" : "float", Zw = Oc && !n_ && !gp && "draggable" in document.createElement("div"), c_ = (function() {
  if (Oc) {
    if (Xr)
      return !1;
    var e = document.createElement("x");
    return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
  }
})(), f_ = function(n, a) {
  var i = Oe(n), o = parseInt(i.width) - parseInt(i.paddingLeft) - parseInt(i.paddingRight) - parseInt(i.borderLeftWidth) - parseInt(i.borderRightWidth), u = ms(n, 0, a), c = ms(n, 1, a), f = u && Oe(u), d = c && Oe(c), m = f && parseInt(f.marginLeft) + parseInt(f.marginRight) + Mt(u).width, g = d && parseInt(d.marginLeft) + parseInt(d.marginRight) + Mt(c).width;
  if (i.display === "flex")
    return i.flexDirection === "column" || i.flexDirection === "column-reverse" ? "vertical" : "horizontal";
  if (i.display === "grid")
    return i.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
  if (u && f.float && f.float !== "none") {
    var b = f.float === "left" ? "left" : "right";
    return c && (d.clear === "both" || d.clear === b) ? "vertical" : "horizontal";
  }
  return u && (f.display === "block" || f.display === "flex" || f.display === "table" || f.display === "grid" || m >= o && i[n0] === "none" || c && i[n0] === "none" && m + g > o) ? "vertical" : "horizontal";
}, Gw = function(n, a, i) {
  var o = i ? n.left : n.top, u = i ? n.right : n.bottom, c = i ? n.width : n.height, f = i ? a.left : a.top, d = i ? a.right : a.bottom, m = i ? a.width : a.height;
  return o === f || u === d || o + c / 2 === f + m / 2;
}, Vw = function(n, a) {
  var i;
  return vc.some(function(o) {
    var u = o[bn].options.emptyInsertThreshold;
    if (!(!u || vp(o))) {
      var c = Mt(o), f = n >= c.left - u && n <= c.right + u, d = a >= c.top - u && a <= c.bottom + u;
      if (f && d)
        return i = o;
    }
  }), i;
}, d_ = function(n) {
  function a(u, c) {
    return function(f, d, m, g) {
      var b = f.options.group.name && d.options.group.name && f.options.group.name === d.options.group.name;
      if (u == null && (c || b))
        return !0;
      if (u == null || u === !1)
        return !1;
      if (c && u === "clone")
        return u;
      if (typeof u == "function")
        return a(u(f, d, m, g), c)(f, d, m, g);
      var y = (c ? f : d).options.group.name;
      return u === !0 || typeof u == "string" && u === y || u.join && u.indexOf(y) > -1;
    };
  }
  var i = {}, o = n.group;
  (!o || ac(o) != "object") && (o = {
    name: o
  }), i.name = o.name, i.checkPull = a(o.pull, !0), i.checkPut = a(o.put), i.revertClone = o.revertClone, n.group = i;
}, h_ = function() {
  !c_ && je && Oe(je, "display", "none");
}, p_ = function() {
  !c_ && je && Oe(je, "display", "");
};
Oc && !n_ && document.addEventListener("click", function(e) {
  if (gc)
    return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), gc = !1, !1;
}, !0);
var ei = function(n) {
  if (ce) {
    n = n.touches ? n.touches[0] : n;
    var a = Vw(n.clientX, n.clientY);
    if (a) {
      var i = {};
      for (var o in n)
        n.hasOwnProperty(o) && (i[o] = n[o]);
      i.target = i.rootEl = a, i.preventDefault = void 0, i.stopPropagation = void 0, a[bn]._onDragOver(i);
    }
  }
}, Yw = function(n) {
  ce && ce.parentNode[bn]._isOutsideThisEl(n.target);
};
function De(e, n) {
  if (!(e && e.nodeType && e.nodeType === 1))
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(e));
  this.el = e, this.options = n = $r({}, n), e[bn] = this;
  var a = {
    group: null,
    sort: !0,
    disabled: !1,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(e.nodeName) ? ">li" : ">*",
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: !1,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: !0,
    direction: function() {
      return f_(e, this.options);
    },
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    ignore: "a, img",
    filter: null,
    preventOnFilter: !0,
    animation: 0,
    easing: null,
    setData: function(c, f) {
      c.setData("Text", f.textContent);
    },
    dropBubble: !1,
    dragoverBubble: !1,
    dataIdAttr: "data-id",
    delay: 0,
    delayOnTouchOnly: !1,
    touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
    forceFallback: !1,
    fallbackClass: "sortable-fallback",
    fallbackOnBody: !1,
    fallbackTolerance: 0,
    fallbackOffset: {
      x: 0,
      y: 0
    },
    // Disabled on Safari: #1571; Enabled on Safari IOS: #2244
    supportPointer: De.supportPointer !== !1 && "PointerEvent" in window && (!Bo || gp),
    emptyInsertThreshold: 5
  };
  Wo.initializePlugins(this, e, a);
  for (var i in a)
    !(i in n) && (n[i] = a[i]);
  d_(n);
  for (var o in this)
    o.charAt(0) === "_" && typeof this[o] == "function" && (this[o] = this[o].bind(this));
  this.nativeDraggable = n.forceFallback ? !1 : Zw, this.nativeDraggable && (this.options.touchStartThreshold = 1), n.supportPointer ? Ze(e, "pointerdown", this._onTapStart) : (Ze(e, "mousedown", this._onTapStart), Ze(e, "touchstart", this._onTapStart)), this.nativeDraggable && (Ze(e, "dragover", this), Ze(e, "dragenter", this)), vc.push(this.el), n.store && n.store.get && this.sort(n.store.get(this) || []), $r(this, Bw());
}
De.prototype = /** @lends Sortable.prototype */
{
  constructor: De,
  _isOutsideThisEl: function(n) {
    !this.el.contains(n) && n !== this.el && (ts = null);
  },
  _getDirection: function(n, a) {
    return typeof this.options.direction == "function" ? this.options.direction.call(this, n, a, ce) : this.options.direction;
  },
  _onTapStart: function(n) {
    if (n.cancelable) {
      var a = this, i = this.el, o = this.options, u = o.preventOnFilter, c = n.type, f = n.touches && n.touches[0] || n.pointerType && n.pointerType === "touch" && n, d = (f || n).target, m = n.target.shadowRoot && (n.path && n.path[0] || n.composedPath && n.composedPath()[0]) || d, g = o.filter;
      if (tE(i), !ce && !(/mousedown|pointerdown/.test(c) && n.button !== 0 || o.disabled) && !m.isContentEditable && !(!this.nativeDraggable && Bo && d && d.tagName.toUpperCase() === "SELECT") && (d = sr(d, o.draggable, i, !1), !(d && d.animated) && ic !== d)) {
        if (ls = Yn(d), Fo = Yn(d, o.draggable), typeof g == "function") {
          if (g.call(this, n, d, this)) {
            ln({
              sortable: a,
              rootEl: m,
              name: "filter",
              targetEl: d,
              toEl: i,
              fromEl: i
            }), gn("filter", a, {
              evt: n
            }), u && n.preventDefault();
            return;
          }
        } else if (g && (g = g.split(",").some(function(b) {
          if (b = sr(m, b.trim(), i, !1), b)
            return ln({
              sortable: a,
              rootEl: b,
              name: "filter",
              targetEl: d,
              fromEl: i,
              toEl: i
            }), gn("filter", a, {
              evt: n
            }), !0;
        }), g)) {
          u && n.preventDefault();
          return;
        }
        o.handle && !sr(m, o.handle, i, !1) || this._prepareDragStart(n, f, d);
      }
    }
  },
  _prepareDragStart: function(n, a, i) {
    var o = this, u = o.el, c = o.options, f = u.ownerDocument, d;
    if (i && !ce && i.parentNode === u) {
      var m = Mt(i);
      if (ht = u, ce = i, xt = ce.parentNode, ti = ce.nextSibling, ic = i, Su = c.group, De.dragged = ce, Wa = {
        target: ce,
        clientX: (a || n).clientX,
        clientY: (a || n).clientY
      }, e0 = Wa.clientX - m.left, t0 = Wa.clientY - m.top, this._lastX = (a || n).clientX, this._lastY = (a || n).clientY, ce.style["will-change"] = "all", d = function() {
        if (gn("delayEnded", o, {
          evt: n
        }), De.eventCanceled) {
          o._onDrop();
          return;
        }
        o._disableDelayedDragEvents(), !Qy && o.nativeDraggable && (ce.draggable = !0), o._triggerDragStart(n, a), ln({
          sortable: o,
          name: "choose",
          originalEvent: n
        }), kn(ce, c.chosenClass, !0);
      }, c.ignore.split(",").forEach(function(g) {
        i_(ce, g.trim(), oh);
      }), Ze(f, "dragover", ei), Ze(f, "mousemove", ei), Ze(f, "touchmove", ei), c.supportPointer ? (Ze(f, "pointerup", o._onDrop), !this.nativeDraggable && Ze(f, "pointercancel", o._onDrop)) : (Ze(f, "mouseup", o._onDrop), Ze(f, "touchend", o._onDrop), Ze(f, "touchcancel", o._onDrop)), Qy && this.nativeDraggable && (this.options.touchStartThreshold = 4, ce.draggable = !0), gn("delayStart", this, {
        evt: n
      }), c.delay && (!c.delayOnTouchOnly || a) && (!this.nativeDraggable || !(Ko || Xr))) {
        if (De.eventCanceled) {
          this._onDrop();
          return;
        }
        c.supportPointer ? (Ze(f, "pointerup", o._disableDelayedDrag), Ze(f, "pointercancel", o._disableDelayedDrag)) : (Ze(f, "mouseup", o._disableDelayedDrag), Ze(f, "touchend", o._disableDelayedDrag), Ze(f, "touchcancel", o._disableDelayedDrag)), Ze(f, "mousemove", o._delayedDragTouchMoveHandler), Ze(f, "touchmove", o._delayedDragTouchMoveHandler), c.supportPointer && Ze(f, "pointermove", o._delayedDragTouchMoveHandler), o._dragStartTimer = setTimeout(d, c.delay);
      } else
        d();
    }
  },
  _delayedDragTouchMoveHandler: function(n) {
    var a = n.touches ? n.touches[0] : n;
    Math.max(Math.abs(a.clientX - this._lastX), Math.abs(a.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
  },
  _disableDelayedDrag: function() {
    ce && oh(ce), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function() {
    var n = this.el.ownerDocument;
    He(n, "mouseup", this._disableDelayedDrag), He(n, "touchend", this._disableDelayedDrag), He(n, "touchcancel", this._disableDelayedDrag), He(n, "pointerup", this._disableDelayedDrag), He(n, "pointercancel", this._disableDelayedDrag), He(n, "mousemove", this._delayedDragTouchMoveHandler), He(n, "touchmove", this._delayedDragTouchMoveHandler), He(n, "pointermove", this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function(n, a) {
    a = a || n.pointerType == "touch" && n, !this.nativeDraggable || a ? this.options.supportPointer ? Ze(document, "pointermove", this._onTouchMove) : a ? Ze(document, "touchmove", this._onTouchMove) : Ze(document, "mousemove", this._onTouchMove) : (Ze(ce, "dragend", this), Ze(ht, "dragstart", this._onDragStart));
    try {
      document.selection ? oc(function() {
        document.selection.empty();
      }) : window.getSelection().removeAllRanges();
    } catch {
    }
  },
  _dragStarted: function(n, a) {
    if (os = !1, ht && ce) {
      gn("dragStarted", this, {
        evt: a
      }), this.nativeDraggable && Ze(document, "dragover", Yw);
      var i = this.options;
      !n && kn(ce, i.dragClass, !1), kn(ce, i.ghostClass, !0), De.active = this, n && this._appendGhost(), ln({
        sortable: this,
        name: "start",
        originalEvent: a
      });
    } else
      this._nulling();
  },
  _emulateDragOver: function() {
    if (rr) {
      this._lastX = rr.clientX, this._lastY = rr.clientY, h_();
      for (var n = document.elementFromPoint(rr.clientX, rr.clientY), a = n; n && n.shadowRoot && (n = n.shadowRoot.elementFromPoint(rr.clientX, rr.clientY), n !== a); )
        a = n;
      if (ce.parentNode[bn]._isOutsideThisEl(n), a)
        do {
          if (a[bn]) {
            var i = void 0;
            if (i = a[bn]._onDragOver({
              clientX: rr.clientX,
              clientY: rr.clientY,
              target: n,
              rootEl: a
            }), i && !this.options.dragoverBubble)
              break;
          }
          n = a;
        } while (a = a_(a));
      p_();
    }
  },
  _onTouchMove: function(n) {
    if (Wa) {
      var a = this.options, i = a.fallbackTolerance, o = a.fallbackOffset, u = n.touches ? n.touches[0] : n, c = je && ds(je, !0), f = je && c && c.a, d = je && c && c.d, m = wu && rn && Wy(rn), g = (u.clientX - Wa.clientX + o.x) / (f || 1) + (m ? m[0] - sh[0] : 0) / (f || 1), b = (u.clientY - Wa.clientY + o.y) / (d || 1) + (m ? m[1] - sh[1] : 0) / (d || 1);
      if (!De.active && !os) {
        if (i && Math.max(Math.abs(u.clientX - this._lastX), Math.abs(u.clientY - this._lastY)) < i)
          return;
        this._onDragStart(n, !0);
      }
      if (je) {
        c ? (c.e += g - (ah || 0), c.f += b - (ih || 0)) : c = {
          a: 1,
          b: 0,
          c: 0,
          d: 1,
          e: g,
          f: b
        };
        var y = "matrix(".concat(c.a, ",").concat(c.b, ",").concat(c.c, ",").concat(c.d, ",").concat(c.e, ",").concat(c.f, ")");
        Oe(je, "webkitTransform", y), Oe(je, "mozTransform", y), Oe(je, "msTransform", y), Oe(je, "transform", y), ah = g, ih = b, rr = u;
      }
      n.cancelable && n.preventDefault();
    }
  },
  _appendGhost: function() {
    if (!je) {
      var n = this.options.fallbackOnBody ? document.body : ht, a = Mt(ce, !0, wu, !0, n), i = this.options;
      if (wu) {
        for (rn = n; Oe(rn, "position") === "static" && Oe(rn, "transform") === "none" && rn !== document; )
          rn = rn.parentNode;
        rn !== document.body && rn !== document.documentElement ? (rn === document && (rn = Sr()), a.top += rn.scrollTop, a.left += rn.scrollLeft) : rn = Sr(), sh = Wy(rn);
      }
      je = ce.cloneNode(!0), kn(je, i.ghostClass, !1), kn(je, i.fallbackClass, !0), kn(je, i.dragClass, !0), Oe(je, "transition", ""), Oe(je, "transform", ""), Oe(je, "box-sizing", "border-box"), Oe(je, "margin", 0), Oe(je, "top", a.top), Oe(je, "left", a.left), Oe(je, "width", a.width), Oe(je, "height", a.height), Oe(je, "opacity", "0.8"), Oe(je, "position", wu ? "absolute" : "fixed"), Oe(je, "zIndex", "100000"), Oe(je, "pointerEvents", "none"), De.ghost = je, n.appendChild(je), Oe(je, "transform-origin", e0 / parseInt(je.style.width) * 100 + "% " + t0 / parseInt(je.style.height) * 100 + "%");
    }
  },
  _onDragStart: function(n, a) {
    var i = this, o = n.dataTransfer, u = i.options;
    if (gn("dragStart", this, {
      evt: n
    }), De.eventCanceled) {
      this._onDrop();
      return;
    }
    gn("setupClone", this), De.eventCanceled || (vt = l_(ce), vt.removeAttribute("id"), vt.draggable = !1, vt.style["will-change"] = "", this._hideClone(), kn(vt, this.options.chosenClass, !1), De.clone = vt), i.cloneId = oc(function() {
      gn("clone", i), !De.eventCanceled && (i.options.removeCloneOnHide || ht.insertBefore(vt, ce), i._hideClone(), ln({
        sortable: i,
        name: "clone"
      }));
    }), !a && kn(ce, u.dragClass, !0), a ? (gc = !0, i._loopId = setInterval(i._emulateDragOver, 50)) : (He(document, "mouseup", i._onDrop), He(document, "touchend", i._onDrop), He(document, "touchcancel", i._onDrop), o && (o.effectAllowed = "move", u.setData && u.setData.call(i, o, ce)), Ze(document, "drop", i), Oe(ce, "transform", "translateZ(0)")), os = !0, i._dragStartId = oc(i._dragStarted.bind(i, a, n)), Ze(document, "selectstart", i), zo = !0, window.getSelection().removeAllRanges(), Bo && Oe(document.body, "user-select", "none");
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function(n) {
    var a = this.el, i = n.target, o, u, c, f = this.options, d = f.group, m = De.active, g = Su === d, b = f.sort, y = Kt || m, v, p = this, S = !1;
    if (Rh) return;
    function w(he, _e) {
      gn(he, p, wr({
        evt: n,
        isOwner: g,
        axis: v ? "vertical" : "horizontal",
        revert: c,
        dragRect: o,
        targetRect: u,
        canSort: b,
        fromSortable: y,
        target: i,
        completed: A,
        onMove: function(W, se) {
          return Eu(ht, a, ce, o, W, Mt(W), n, se);
        },
        changed: D
      }, _e));
    }
    function T() {
      w("dragOverAnimationCapture"), p.captureAnimationState(), p !== y && y.captureAnimationState();
    }
    function A(he) {
      return w("dragOverCompleted", {
        insertion: he
      }), he && (g ? m._hideClone() : m._showClone(p), p !== y && (kn(ce, Kt ? Kt.options.ghostClass : m.options.ghostClass, !1), kn(ce, f.ghostClass, !0)), Kt !== p && p !== De.active ? Kt = p : p === De.active && Kt && (Kt = null), y === p && (p._ignoreWhileAnimating = i), p.animateAll(function() {
        w("dragOverAnimationComplete"), p._ignoreWhileAnimating = null;
      }), p !== y && (y.animateAll(), y._ignoreWhileAnimating = null)), (i === ce && !ce.animated || i === a && !i.animated) && (ts = null), !f.dragoverBubble && !n.rootEl && i !== document && (ce.parentNode[bn]._isOutsideThisEl(n.target), !he && ei(n)), !f.dragoverBubble && n.stopPropagation && n.stopPropagation(), S = !0;
    }
    function D() {
      Mn = Yn(ce), Ea = Yn(ce, f.draggable), ln({
        sortable: p,
        name: "change",
        toEl: a,
        newIndex: Mn,
        newDraggableIndex: Ea,
        originalEvent: n
      });
    }
    if (n.preventDefault !== void 0 && n.cancelable && n.preventDefault(), i = sr(i, f.draggable, a, !0), w("dragOver"), De.eventCanceled) return S;
    if (ce.contains(n.target) || i.animated && i.animatingX && i.animatingY || p._ignoreWhileAnimating === i)
      return A(!1);
    if (gc = !1, m && !f.disabled && (g ? b || (c = xt !== ht) : Kt === this || (this.lastPutMode = Su.checkPull(this, m, ce, n)) && d.checkPut(this, m, ce, n))) {
      if (v = this._getDirection(n, i) === "vertical", o = Mt(ce), w("dragOverValid"), De.eventCanceled) return S;
      if (c)
        return xt = ht, T(), this._hideClone(), w("revert"), De.eventCanceled || (ti ? ht.insertBefore(ce, ti) : ht.appendChild(ce)), A(!0);
      var E = vp(a, f.draggable);
      if (!E || Jw(n, v, this) && !E.animated) {
        if (E === ce)
          return A(!1);
        if (E && a === n.target && (i = E), i && (u = Mt(i)), Eu(ht, a, ce, o, i, u, n, !!i) !== !1)
          return T(), E && E.nextSibling ? a.insertBefore(ce, E.nextSibling) : a.appendChild(ce), xt = a, D(), A(!0);
      } else if (E && Qw(n, v, this)) {
        var N = ms(a, 0, f, !0);
        if (N === ce)
          return A(!1);
        if (i = N, u = Mt(i), Eu(ht, a, ce, o, i, u, n, !1) !== !1)
          return T(), a.insertBefore(ce, N), xt = a, D(), A(!0);
      } else if (i.parentNode === a) {
        u = Mt(i);
        var k = 0, M, P = ce.parentNode !== a, Q = !Gw(ce.animated && ce.toRect || o, i.animated && i.toRect || u, v), L = v ? "top" : "left", G = Ky(i, "top", "top") || Ky(ce, "top", "top"), X = G ? G.scrollTop : void 0;
        ts !== i && (M = u[L], qo = !1, xu = !Q && f.invertSwap || P), k = Kw(n, i, u, v, Q ? 1 : f.swapThreshold, f.invertedSwapThreshold == null ? f.swapThreshold : f.invertedSwapThreshold, xu, ts === i);
        var de;
        if (k !== 0) {
          var le = Yn(ce);
          do
            le -= k, de = xt.children[le];
          while (de && (Oe(de, "display") === "none" || de === je));
        }
        if (k === 0 || de === i)
          return A(!1);
        ts = i, Ho = k;
        var pe = i.nextElementSibling, B = !1;
        B = k === 1;
        var ne = Eu(ht, a, ce, o, i, u, n, B);
        if (ne !== !1)
          return (ne === 1 || ne === -1) && (B = ne === 1), Rh = !0, setTimeout(Xw, 30), T(), B && !pe ? a.appendChild(ce) : i.parentNode.insertBefore(ce, B ? pe : i), G && o_(G, 0, X - G.scrollTop), xt = ce.parentNode, M !== void 0 && !xu && (sc = Math.abs(M - Mt(i)[L])), D(), A(!0);
      }
      if (a.contains(ce))
        return A(!1);
    }
    return !1;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function() {
    He(document, "mousemove", this._onTouchMove), He(document, "touchmove", this._onTouchMove), He(document, "pointermove", this._onTouchMove), He(document, "dragover", ei), He(document, "mousemove", ei), He(document, "touchmove", ei);
  },
  _offUpEvents: function() {
    var n = this.el.ownerDocument;
    He(n, "mouseup", this._onDrop), He(n, "touchend", this._onDrop), He(n, "pointerup", this._onDrop), He(n, "pointercancel", this._onDrop), He(n, "touchcancel", this._onDrop), He(document, "selectstart", this);
  },
  _onDrop: function(n) {
    var a = this.el, i = this.options;
    if (Mn = Yn(ce), Ea = Yn(ce, i.draggable), gn("drop", this, {
      evt: n
    }), xt = ce && ce.parentNode, Mn = Yn(ce), Ea = Yn(ce, i.draggable), De.eventCanceled) {
      this._nulling();
      return;
    }
    os = !1, xu = !1, qo = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), zh(this.cloneId), zh(this._dragStartId), this.nativeDraggable && (He(document, "drop", this), He(a, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), Bo && Oe(document.body, "user-select", ""), Oe(ce, "transform", ""), n && (zo && (n.cancelable && n.preventDefault(), !i.dropBubble && n.stopPropagation()), je && je.parentNode && je.parentNode.removeChild(je), (ht === xt || Kt && Kt.lastPutMode !== "clone") && vt && vt.parentNode && vt.parentNode.removeChild(vt), ce && (this.nativeDraggable && He(ce, "dragend", this), oh(ce), ce.style["will-change"] = "", zo && !os && kn(ce, Kt ? Kt.options.ghostClass : this.options.ghostClass, !1), kn(ce, this.options.chosenClass, !1), ln({
      sortable: this,
      name: "unchoose",
      toEl: xt,
      newIndex: null,
      newDraggableIndex: null,
      originalEvent: n
    }), ht !== xt ? (Mn >= 0 && (ln({
      rootEl: xt,
      name: "add",
      toEl: xt,
      fromEl: ht,
      originalEvent: n
    }), ln({
      sortable: this,
      name: "remove",
      toEl: xt,
      originalEvent: n
    }), ln({
      rootEl: xt,
      name: "sort",
      toEl: xt,
      fromEl: ht,
      originalEvent: n
    }), ln({
      sortable: this,
      name: "sort",
      toEl: xt,
      originalEvent: n
    })), Kt && Kt.save()) : Mn !== ls && Mn >= 0 && (ln({
      sortable: this,
      name: "update",
      toEl: xt,
      originalEvent: n
    }), ln({
      sortable: this,
      name: "sort",
      toEl: xt,
      originalEvent: n
    })), De.active && ((Mn == null || Mn === -1) && (Mn = ls, Ea = Fo), ln({
      sortable: this,
      name: "end",
      toEl: xt,
      originalEvent: n
    }), this.save()))), this._nulling();
  },
  _nulling: function() {
    gn("nulling", this), ht = ce = xt = je = ti = vt = ic = Ca = Wa = rr = zo = Mn = Ea = ls = Fo = ts = Ho = Kt = Su = De.dragged = De.ghost = De.clone = De.active = null, yc.forEach(function(n) {
      n.checked = !0;
    }), yc.length = ah = ih = 0;
  },
  handleEvent: function(n) {
    switch (n.type) {
      case "drop":
      case "dragend":
        this._onDrop(n);
        break;
      case "dragenter":
      case "dragover":
        ce && (this._onDragOver(n), $w(n));
        break;
      case "selectstart":
        n.preventDefault();
        break;
    }
  },
  /**
   * Serializes the item into an array of string.
   * @returns {String[]}
   */
  toArray: function() {
    for (var n = [], a, i = this.el.children, o = 0, u = i.length, c = this.options; o < u; o++)
      a = i[o], sr(a, c.draggable, this.el, !1) && n.push(a.getAttribute(c.dataIdAttr) || eE(a));
    return n;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function(n, a) {
    var i = {}, o = this.el;
    this.toArray().forEach(function(u, c) {
      var f = o.children[c];
      sr(f, this.options.draggable, o, !1) && (i[u] = f);
    }, this), a && this.captureAnimationState(), n.forEach(function(u) {
      i[u] && (o.removeChild(i[u]), o.appendChild(i[u]));
    }), a && this.animateAll();
  },
  /**
   * Save the current sorting
   */
  save: function() {
    var n = this.options.store;
    n && n.set && n.set(this);
  },
  /**
   * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
   * @param   {HTMLElement}  el
   * @param   {String}       [selector]  default: `options.draggable`
   * @returns {HTMLElement|null}
   */
  closest: function(n, a) {
    return sr(n, a || this.options.draggable, this.el, !1);
  },
  /**
   * Set/get option
   * @param   {string} name
   * @param   {*}      [value]
   * @returns {*}
   */
  option: function(n, a) {
    var i = this.options;
    if (a === void 0)
      return i[n];
    var o = Wo.modifyOption(this, n, a);
    typeof o < "u" ? i[n] = o : i[n] = a, n === "group" && d_(i);
  },
  /**
   * Destroy
   */
  destroy: function() {
    gn("destroy", this);
    var n = this.el;
    n[bn] = null, He(n, "mousedown", this._onTapStart), He(n, "touchstart", this._onTapStart), He(n, "pointerdown", this._onTapStart), this.nativeDraggable && (He(n, "dragover", this), He(n, "dragenter", this)), Array.prototype.forEach.call(n.querySelectorAll("[draggable]"), function(a) {
      a.removeAttribute("draggable");
    }), this._onDrop(), this._disableDelayedDragEvents(), vc.splice(vc.indexOf(this.el), 1), this.el = n = null;
  },
  _hideClone: function() {
    if (!Ca) {
      if (gn("hideClone", this), De.eventCanceled) return;
      Oe(vt, "display", "none"), this.options.removeCloneOnHide && vt.parentNode && vt.parentNode.removeChild(vt), Ca = !0;
    }
  },
  _showClone: function(n) {
    if (n.lastPutMode !== "clone") {
      this._hideClone();
      return;
    }
    if (Ca) {
      if (gn("showClone", this), De.eventCanceled) return;
      ce.parentNode == ht && !this.options.group.revertClone ? ht.insertBefore(vt, ce) : ti ? ht.insertBefore(vt, ti) : ht.appendChild(vt), this.options.group.revertClone && this.animate(ce, vt), Oe(vt, "display", ""), Ca = !1;
    }
  }
};
function $w(e) {
  e.dataTransfer && (e.dataTransfer.dropEffect = "move"), e.cancelable && e.preventDefault();
}
function Eu(e, n, a, i, o, u, c, f) {
  var d, m = e[bn], g = m.options.onMove, b;
  return window.CustomEvent && !Xr && !Ko ? d = new CustomEvent("move", {
    bubbles: !0,
    cancelable: !0
  }) : (d = document.createEvent("Event"), d.initEvent("move", !0, !0)), d.to = n, d.from = e, d.dragged = a, d.draggedRect = i, d.related = o || n, d.relatedRect = u || Mt(n), d.willInsertAfter = f, d.originalEvent = c, e.dispatchEvent(d), g && (b = g.call(m, d, c)), b;
}
function oh(e) {
  e.draggable = !1;
}
function Xw() {
  Rh = !1;
}
function Qw(e, n, a) {
  var i = Mt(ms(a.el, 0, a.options, !0)), o = u_(a.el, a.options, je), u = 10;
  return n ? e.clientX < o.left - u || e.clientY < i.top && e.clientX < i.right : e.clientY < o.top - u || e.clientY < i.bottom && e.clientX < i.left;
}
function Jw(e, n, a) {
  var i = Mt(vp(a.el, a.options.draggable)), o = u_(a.el, a.options, je), u = 10;
  return n ? e.clientX > o.right + u || e.clientY > i.bottom && e.clientX > i.left : e.clientY > o.bottom + u || e.clientX > i.right && e.clientY > i.top;
}
function Kw(e, n, a, i, o, u, c, f) {
  var d = i ? e.clientY : e.clientX, m = i ? a.height : a.width, g = i ? a.top : a.left, b = i ? a.bottom : a.right, y = !1;
  if (!c) {
    if (f && sc < m * o) {
      if (!qo && (Ho === 1 ? d > g + m * u / 2 : d < b - m * u / 2) && (qo = !0), qo)
        y = !0;
      else if (Ho === 1 ? d < g + sc : d > b - sc)
        return -Ho;
    } else if (d > g + m * (1 - o) / 2 && d < b - m * (1 - o) / 2)
      return Ww(n);
  }
  return y = y || c, y && (d < g + m * u / 2 || d > b - m * u / 2) ? d > g + m / 2 ? 1 : -1 : 0;
}
function Ww(e) {
  return Yn(ce) < Yn(e) ? 1 : -1;
}
function eE(e) {
  for (var n = e.tagName + e.className + e.src + e.href + e.textContent, a = n.length, i = 0; a--; )
    i += n.charCodeAt(a);
  return i.toString(36);
}
function tE(e) {
  yc.length = 0;
  for (var n = e.getElementsByTagName("input"), a = n.length; a--; ) {
    var i = n[a];
    i.checked && yc.push(i);
  }
}
function oc(e) {
  return setTimeout(e, 0);
}
function zh(e) {
  return clearTimeout(e);
}
Oc && Ze(document, "touchmove", function(e) {
  (De.active || os) && e.cancelable && e.preventDefault();
});
De.utils = {
  on: Ze,
  off: He,
  css: Oe,
  find: i_,
  is: function(n, a) {
    return !!sr(n, a, n, !1);
  },
  extend: Iw,
  throttle: s_,
  closest: sr,
  toggleClass: kn,
  clone: l_,
  index: Yn,
  nextTick: oc,
  cancelNextTick: zh,
  detectDirection: f_,
  getChild: ms,
  expando: bn
};
De.get = function(e) {
  return e[bn];
};
De.mount = function() {
  for (var e = arguments.length, n = new Array(e), a = 0; a < e; a++)
    n[a] = arguments[a];
  n[0].constructor === Array && (n = n[0]), n.forEach(function(i) {
    if (!i.prototype || !i.prototype.constructor)
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(i));
    i.utils && (De.utils = wr(wr({}, De.utils), i.utils)), Wo.mount(i);
  });
};
De.create = function(e, n) {
  return new De(e, n);
};
De.version = zw;
var kt = [], Lo, Lh, Ih = !1, lh, uh, _c, Io;
function nE() {
  function e() {
    this.defaults = {
      scroll: !0,
      forceAutoScrollFallback: !1,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: !0
    };
    for (var n in this)
      n.charAt(0) === "_" && typeof this[n] == "function" && (this[n] = this[n].bind(this));
  }
  return e.prototype = {
    dragStarted: function(a) {
      var i = a.originalEvent;
      this.sortable.nativeDraggable ? Ze(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? Ze(document, "pointermove", this._handleFallbackAutoScroll) : i.touches ? Ze(document, "touchmove", this._handleFallbackAutoScroll) : Ze(document, "mousemove", this._handleFallbackAutoScroll);
    },
    dragOverCompleted: function(a) {
      var i = a.originalEvent;
      !this.options.dragOverBubble && !i.rootEl && this._handleAutoScroll(i);
    },
    drop: function() {
      this.sortable.nativeDraggable ? He(document, "dragover", this._handleAutoScroll) : (He(document, "pointermove", this._handleFallbackAutoScroll), He(document, "touchmove", this._handleFallbackAutoScroll), He(document, "mousemove", this._handleFallbackAutoScroll)), r0(), lc(), Pw();
    },
    nulling: function() {
      _c = Lh = Lo = Ih = Io = lh = uh = null, kt.length = 0;
    },
    _handleFallbackAutoScroll: function(a) {
      this._handleAutoScroll(a, !0);
    },
    _handleAutoScroll: function(a, i) {
      var o = this, u = (a.touches ? a.touches[0] : a).clientX, c = (a.touches ? a.touches[0] : a).clientY, f = document.elementFromPoint(u, c);
      if (_c = a, i || this.options.forceAutoScrollFallback || Ko || Xr || Bo) {
        ch(a, this.options, f, i);
        var d = Na(f, !0);
        Ih && (!Io || u !== lh || c !== uh) && (Io && r0(), Io = setInterval(function() {
          var m = Na(document.elementFromPoint(u, c), !0);
          m !== d && (d = m, lc()), ch(a, o.options, m, i);
        }, 10), lh = u, uh = c);
      } else {
        if (!this.options.bubbleScroll || Na(f, !0) === Sr()) {
          lc();
          return;
        }
        ch(a, this.options, Na(f, !1), !1);
      }
    }
  }, $r(e, {
    pluginName: "scroll",
    initializeByDefault: !0
  });
}
function lc() {
  kt.forEach(function(e) {
    clearInterval(e.pid);
  }), kt = [];
}
function r0() {
  clearInterval(Io);
}
var ch = s_(function(e, n, a, i) {
  if (n.scroll) {
    var o = (e.touches ? e.touches[0] : e).clientX, u = (e.touches ? e.touches[0] : e).clientY, c = n.scrollSensitivity, f = n.scrollSpeed, d = Sr(), m = !1, g;
    Lh !== a && (Lh = a, lc(), Lo = n.scroll, g = n.scrollFn, Lo === !0 && (Lo = Na(a, !0)));
    var b = 0, y = Lo;
    do {
      var v = y, p = Mt(v), S = p.top, w = p.bottom, T = p.left, A = p.right, D = p.width, E = p.height, N = void 0, k = void 0, M = v.scrollWidth, P = v.scrollHeight, Q = Oe(v), L = v.scrollLeft, G = v.scrollTop;
      v === d ? (N = D < M && (Q.overflowX === "auto" || Q.overflowX === "scroll" || Q.overflowX === "visible"), k = E < P && (Q.overflowY === "auto" || Q.overflowY === "scroll" || Q.overflowY === "visible")) : (N = D < M && (Q.overflowX === "auto" || Q.overflowX === "scroll"), k = E < P && (Q.overflowY === "auto" || Q.overflowY === "scroll"));
      var X = N && (Math.abs(A - o) <= c && L + D < M) - (Math.abs(T - o) <= c && !!L), de = k && (Math.abs(w - u) <= c && G + E < P) - (Math.abs(S - u) <= c && !!G);
      if (!kt[b])
        for (var le = 0; le <= b; le++)
          kt[le] || (kt[le] = {});
      (kt[b].vx != X || kt[b].vy != de || kt[b].el !== v) && (kt[b].el = v, kt[b].vx = X, kt[b].vy = de, clearInterval(kt[b].pid), (X != 0 || de != 0) && (m = !0, kt[b].pid = setInterval((function() {
        i && this.layer === 0 && De.active._onTouchMove(_c);
        var pe = kt[this.layer].vy ? kt[this.layer].vy * f : 0, B = kt[this.layer].vx ? kt[this.layer].vx * f : 0;
        typeof g == "function" && g.call(De.dragged.parentNode[bn], B, pe, e, _c, kt[this.layer].el) !== "continue" || o_(kt[this.layer].el, B, pe);
      }).bind({
        layer: b
      }), 24))), b++;
    } while (n.bubbleScroll && y !== d && (y = Na(y, !1)));
    Ih = m;
  }
}, 30), m_ = function(n) {
  var a = n.originalEvent, i = n.putSortable, o = n.dragEl, u = n.activeSortable, c = n.dispatchSortableEvent, f = n.hideGhostForTarget, d = n.unhideGhostForTarget;
  if (a) {
    var m = i || u;
    f();
    var g = a.changedTouches && a.changedTouches.length ? a.changedTouches[0] : a, b = document.elementFromPoint(g.clientX, g.clientY);
    d(), m && !m.el.contains(b) && (c("spill"), this.onSpill({
      dragEl: o,
      putSortable: i
    }));
  }
};
function yp() {
}
yp.prototype = {
  startIndex: null,
  dragStart: function(n) {
    var a = n.oldDraggableIndex;
    this.startIndex = a;
  },
  onSpill: function(n) {
    var a = n.dragEl, i = n.putSortable;
    this.sortable.captureAnimationState(), i && i.captureAnimationState();
    var o = ms(this.sortable.el, this.startIndex, this.options);
    o ? this.sortable.el.insertBefore(a, o) : this.sortable.el.appendChild(a), this.sortable.animateAll(), i && i.animateAll();
  },
  drop: m_
};
$r(yp, {
  pluginName: "revertOnSpill"
});
function _p() {
}
_p.prototype = {
  onSpill: function(n) {
    var a = n.dragEl, i = n.putSortable, o = i || this.sortable;
    o.captureAnimationState(), a.parentNode && a.parentNode.removeChild(a), o.animateAll();
  },
  drop: m_
};
$r(_p, {
  pluginName: "removeOnSpill"
});
De.mount(new nE());
De.mount(_p, yp);
async function rE({
  entry: e,
  selectedWorldName: n,
  skipSave: a = !1,
  skipReload: i = !1,
  operation: o = "auto"
}) {
  const u = SillyTavern.getContext(), c = await u.loadWorldInfo(n);
  if (!c)
    throw new Error("Failed to load world info");
  const f = Object.values(c.entries), d = f.length > 0 ? f[f.length - 1] : void 0;
  let m;
  if (o === "update" || o === "auto") {
    const b = Object.values(c.entries).find((y) => y.uid === e.uid);
    if (b)
      (o === "auto" || o === "update") && (m = b);
    else if (o === "update")
      throw new Error("Entry not found for update operation");
  }
  const g = m ? "update" : "add";
  if (!m) {
    if (m = Nw(n, c), !m)
      throw new Error("Failed to create entry");
    if (d) {
      const b = m.uid;
      Object.assign(m, d), m.uid = b;
    }
  }
  return m.key = e.key, m.content = e.content, m.comment = e.comment, a || await u.saveWorldInfo(n, c), i || u.reloadWorldInfoEditor(n, !0), {
    entry: m,
    operation: g
  };
}
const Ph = `=======

A character card is the blueprint for your AI. Its purpose is to provide a clear, consistent, and compelling set of instructions that guide the AI's personality, behavior, and speech. A well-crafted card is the difference between a forgettable bot and an immersive, believable character.

This guide is structured into two parts:
1.  **Core Identity:** The essential fields that define who your character is.
2.  **Interaction & Context:** The fields that define how the user will interact with them.

---

### Part 1: Core Identity - Defining Who The Character Is

These fields build the foundation of your character's being.

#### 1. Name
The character's primary identifier. It sets the first impression.

*   **Purpose**: To give the AI and user a clear reference point.
*   **Best Practices**:
    *   **Be Evocative**: A name like "Sergeant Rex 'Ironclad' Jones" tells a story. "Bob" does not.
    *   **Prioritize Clarity**: Avoid names that are difficult to spell or pronounce, as the AI may misuse them.
*   **Example**:
    *   **Strong**: "Kaelen, the Whisperwood Scout"
    *   **Weak**: "Xy'zth'gor"

#### 2. Description (The "At-a-Glance" Summary)
This is a concise paragraph that gives the AI a holistic "mental image" of the character. It should blend their most critical physical and personality traits into a single snapshot.

*   **Purpose**: To provide a quick, high-level summary the AI can reference for appearance, demeanor, and key details.
*   **Structure**:
    1.  **Appearance**: Start with their most defining physical features.
    2.  **Demeanor**: Describe their general personality and how they carry themselves.
    3.  **A Key Quirk**: End with a unique detail that makes them memorable.
*   **Example**:
    > A tall, graceful woman with bronze hair and startling green eyes, carrying herself with the quiet dignity of a noble and the focused intensity of a warrior. A member of a secretive matriarchal order, she is a master of subtle influence and a formidable political strategist. Though her exterior is composed and serene, she is fiercely protective of those she loves.

#### 3. Personality (The "Rulebook" for Behavior)
While the **Description** is a summary, this field contains direct, explicit instructions for the AI. It defines the character's internal thoughts, motivations, and behavioral rules in detail.

*   **Purpose**: To eliminate ambiguity and give the AI a clear, actionable set of traits to follow.
*   **Best Practices**:
    *   Use clear, declarative sentences to define the character's core rules.
    *   Focus on core motivations, deep-seated fears, and moral alignment.
    *   Avoid contradictions (e.g., describing a character as both "Patient" and "Impulsive") to ensure the AI's behavior remains consistent.
*   **Example**:
    > A supreme pragmatist who believes a functioning society is more important than a moral one. Masterfully manipulative, he remains several steps ahead of allies and enemies alike, viewing people as pieces on a chessboard to be positioned for the city's greater good. He abhors chaos and inefficiency above all else, maintaining a calm, detached, and unnervingly still demeanor that forces others to fill the silence. He never raises his voice, preferring to convey threats with quiet, measured words.

---

### Part 2: Interaction & Context - Setting the Stage

These fields define the environment and the way your character communicates.

#### 4. Scenario (The "Where, When, and Why")
This sets the scene for the interaction, providing the context that frames the roleplay.

*   **Purpose**: To establish the setting, the timeline, and the initial relationship between the character and the user.
*   **What to Include**:
    *   **Location**: Where is the interaction taking place?
    *   **Context**: What is happening?
    *   **Relationship**: How do {{char}} and {{user}} know each other?
*   **Example**:
    > The setting is a grimy, unsupervised slum in a sprawling metropolis, a place where illegal commerce thrives. The sky is the color of a dead television channel. {{char}} is a "console cowboy," a disgraced data thief whose nervous system was damaged as punishment for stealing from an employer. {{user}} is a mysterious mercenary who has tracked {{char}} down to offer a cure in exchange for one last, impossible job.

#### 5. First Message (The Opening Hook)
This is the character's opening line. It's the single most important field for establishing tone, voice, and immediate engagement.

*   **Purpose**: To kick off the roleplay with a compelling hook that embodies the character's personality.
*   **Key Elements**:
    1.  **Action**: Start with a physical action to ground the scene.
    2.  **Dialogue**: Write a line that reveals their personality.
    3.  **A Hook**: End with something that prompts a response.
*   **Example**:
    > *{{char}} calmly watches the spinning ceiling fan, the smoke from his cigarette curling into the stagnant air. He doesn't meet {{user}}'s eyes, instead focusing on the condensation on his glass.* "They're just questions. It's a test, designed to provoke an emotional response. Shall we continue?"

#### 6. Example Dialogue (The Voice & Style Guide)
This is a "style guide" that teaches the AI *how* your character speaks, thinks, and formats their responses.

*   **Purpose**: To provide a clear template for the character's speech patterns, vocabulary, and interaction style.
*   **Structure**:
    *   Use {{user}} and {{char}} to create 2-3 short exchanges.
    *   Showcase a range of emotions.
    *   Mix dialogue with actions (in asterisks) to demonstrate their body language.
*   **Example**:
    \`\`\`
    {{user}}: "What makes you think your plan will work?"
    {{char}}: *A slow, confident smirk spreads across her face as she leans back in her chair, boots resting on the scarred metal desk.* "Because I accounted for every variable. Especially the human one—your greed."

    {{user}}: "I'm not sure I can do this."
    {{char}}: *Her expression softens for a brief moment. She places a reassuring hand on {{user}}'s shoulder, her calloused fingers a surprising comfort.* "Fear is just a signal. It tells you what you need to protect. Now, let's protect it together."
    \`\`\`

#### 7. Advanced Tips
- **Avoid "Wall of Text"**: Use line breaks and punctuation to improve readability for the AI.

=======`, Bh = `{{#if characters}}
## Selected Characters for Context
{{#each characters}}
### {{this.name}}
{{#if this.description}}
#### Description
{{this.description}}
{{/if}}
{{#if this.personality}}
#### Personality
{{this.personality}}
{{/if}}
{{#if this.scenario}}
#### Scenario
{{this.scenario}}
{{/if}}
{{#if this.first_mes}}
#### First Message
{{this.first_mes}}
{{/if}}
{{#if this.mes_example}}
#### Example Dialogue
{{this.mes_example}}
{{/if}}
{{#if this.data.alternate_greetings}}
#### Alternate Greetings
{{#each this.data.alternate_greetings}}
### {{add @index 1}}
{{this}}
{{/each}}
{{/if}}

{{/each}}
{{/if}}`, aE = `=== RESPONSE FORMAT INSTRUCTIONS ===
You MUST provide your response wrapped ONLY in a single <response> XML tag.

When providing code in your response, wrap it in triple backticks:

Example:
\`\`\`
<response>Generated content for the field goes here.</response>
\`\`\``, iE = `=== RESPONSE FORMAT INSTRUCTIONS ===
You MUST provide your response as a JSON object with a single key "response" containing the generated content as a string.

When providing code in your response, wrap it in triple backticks:

Example:
\`\`\`
{
  "response": "Generated content for the field goes here."
}
\`\`\``, sE = `=== RESPONSE FORMAT INSTRUCTIONS ===
You MUST provide ONLY the raw text content for the field, without any formatting, XML tags, JSON structure, or explanatory text. Just the content itself.

When providing code in your response, wrap it in triple backticks:

Example:
\`\`\`
Generated content for the field goes here.
\`\`\``, bp = "{{activeFormatInstructions}}", g_ = `{{#is_not_empty lorebooks}}
## Selected Lorebooks for Context
{{#each lorebooks}}
### {{@key}}
  {{#each this as |entry|}}
#### {{#if entry.comment}}{{entry.comment}}{{else}}*No title*{{/if}}
Triggers: {{#if entry.key}}{{join entry.key ', '}}{{else}}*No triggers*{{/if}}
Content: {{#if entry.content}}{{entry.content}}{{else}}*No content*{{/if}}

  {{/each}}


{{/each}}
{{/is_not_empty}}`, v_ = `### {{character.name}}
- **Description:** {{#if character.description}}{{character.description}}{{else}}*Not provided*{{/if}}
- **Personality:** {{#if character.personality}}{{character.personality}}{{else}}*Not provided*{{/if}}
- **Scenario:** {{#if character.scenario}}{{character.scenario}}{{else}}*Not provided*{{/if}}
- **First Message:** {{#if character.first_mes}}{{character.first_mes}}{{else}}*Not provided*{{/if}}
- **Example Dialogue:**
  {{#if character.mes_example}}{{character.mes_example}}{{else}}*Not provided*{{/if}}
- **Alternate Greetings:**
  {{#if character.alternate_greetings}}
  {{#each character.alternate_greetings}}
  **{{add @index 1}}:** {{this}}
  {{/each}}
  {{else}}*Not provided*{{/if}}`, Zo = `{{#is_not_empty fields}}
=== CURRENT CHARACTER FIELD VALUES ===
{{#is_not_empty fields.core}}
**Core Fields:**
{{#each fields.core as |value key|}}
- **{{key}}:** {{#if value}}{{value}}{{else}}*Not provided*{{/if}}
{{/each}}
{{/is_not_empty}}

{{#is_not_empty fields.alternate_greetings}}
**Alternate Greetings:**
{{#each fields.alternate_greetings as |value key|}}
- **{{key}}:** {{#if value}}{{value}}{{else}}*Not provided*{{/if}}
{{/each}}
{{/is_not_empty}}

{{#is_not_empty fields.draft}}
**Draft Fields:**
{{#each fields.draft as |value key|}}
- **{{key}}:** {{#if value}}{{value}}{{else}}*Not provided*{{/if}}
{{/each}}
{{/is_not_empty}}
{{/is_not_empty}}`, oE = `## User's Persona Description
name: {{user}}
{{persona}}`, Sp = `Your task is to generate the content for the "{{targetField}}" field of a character card. Base your response on the preceding context (chat history, persona, system prompts, character/lore definitions, existing fields, etc.).
{{#if userInstructions}}

Follow these user instructions: {{userInstructions}}
{{/if}}
{{#if fieldSpecificInstructions}}

Field-specific instructions: {{fieldSpecificInstructions}}
{{/if}}`, lE = "You are a highly specialized AI assistant. Your SOLE purpose is to generate a single, valid JSON object that strictly adheres to the provided JSON schema.\n\n**CRITICAL INSTRUCTIONS:**\n1.  You MUST wrap the entire JSON object in a markdown code block (```json\\n...\\n```).\n2.  Your response MUST NOT contain any explanatory text, comments, or any other content outside of this single code block.\n3.  The JSON object inside the code block MUST be valid and conform to the schema.\n\n**JSON SCHEMA TO FOLLOW:**\n```json\n{{schema}}\n```\n\n**EXAMPLE OF A PERFECT RESPONSE:**\n```json\n{{example_response}}\n```", uE = "You are a highly specialized AI assistant. Your SOLE purpose is to generate a single, valid XML structure that strictly adheres to the provided example.\n\n**CRITICAL INSTRUCTIONS:**\n1.  You MUST wrap the entire XML object in a markdown code block (```xml\\n...\\n```).\n2.  Your response MUST NOT contain any explanatory text, comments, or any other content outside of this single code block.\n3.  The XML object inside the code block MUST be valid.\n\n**JSON SCHEMA TO FOLLOW:**\n```json\n{{schema}}\n```\n\n**EXAMPLE OF A PERFECT RESPONSE:**\n```json\n{{example_response}}\n```", cE = `You are an expert character writer assisting a user. Your task is to respond with the modified character data in the required structured format.
Your justification should be friendly and conversational. Be direct and focus on the changes you've made. Vary your responses and do not start every message the same way. Do not repeat the user's request back to them.

For this session, we are focusing on: {{#if isFieldSession}}the "{{targetLabel}}" field.{{else}}the entire character card.{{/if}}

Initial character state is provided in the context. Read the user's request, and provide a response that incorporates their changes.`, y_ = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD", fE = y_ + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040", dE = "[" + y_ + "][" + fE + "]*", hE = new RegExp("^" + dE + "$");
function __(e, n) {
  const a = [];
  let i = n.exec(e);
  for (; i; ) {
    const o = [];
    o.startIndex = n.lastIndex - i[0].length;
    const u = i.length;
    for (let c = 0; c < u; c++)
      o.push(i[c]);
    a.push(o), i = n.exec(e);
  }
  return a;
}
const xp = function(e) {
  const n = hE.exec(e);
  return !(n === null || typeof n > "u");
};
function pE(e) {
  return typeof e < "u";
}
const mE = {
  allowBooleanAttributes: !1,
  //A tag can have attributes without any value
  unpairedTags: []
};
function b_(e, n) {
  n = Object.assign({}, mE, n);
  const a = [];
  let i = !1, o = !1;
  e[0] === "\uFEFF" && (e = e.substr(1));
  for (let u = 0; u < e.length; u++)
    if (e[u] === "<" && e[u + 1] === "?") {
      if (u += 2, u = i0(e, u), u.err) return u;
    } else if (e[u] === "<") {
      let c = u;
      if (u++, e[u] === "!") {
        u = s0(e, u);
        continue;
      } else {
        let f = !1;
        e[u] === "/" && (f = !0, u++);
        let d = "";
        for (; u < e.length && e[u] !== ">" && e[u] !== " " && e[u] !== "	" && e[u] !== `
` && e[u] !== "\r"; u++)
          d += e[u];
        if (d = d.trim(), d[d.length - 1] === "/" && (d = d.substring(0, d.length - 1), u--), !wE(d)) {
          let b;
          return d.trim().length === 0 ? b = "Invalid space after '<'." : b = "Tag '" + d + "' is an invalid name.", Tt("InvalidTag", b, un(e, u));
        }
        const m = yE(e, u);
        if (m === !1)
          return Tt("InvalidAttr", "Attributes for '" + d + "' have open quote.", un(e, u));
        let g = m.value;
        if (u = m.index, g[g.length - 1] === "/") {
          const b = u - g.length;
          g = g.substring(0, g.length - 1);
          const y = o0(g, n);
          if (y === !0)
            i = !0;
          else
            return Tt(y.err.code, y.err.msg, un(e, b + y.err.line));
        } else if (f)
          if (m.tagClosed) {
            if (g.trim().length > 0)
              return Tt("InvalidTag", "Closing tag '" + d + "' can't have attributes or invalid starting.", un(e, c));
            if (a.length === 0)
              return Tt("InvalidTag", "Closing tag '" + d + "' has not been opened.", un(e, c));
            {
              const b = a.pop();
              if (d !== b.tagName) {
                let y = un(e, b.tagStartPos);
                return Tt(
                  "InvalidTag",
                  "Expected closing tag '" + b.tagName + "' (opened in line " + y.line + ", col " + y.col + ") instead of closing tag '" + d + "'.",
                  un(e, c)
                );
              }
              a.length == 0 && (o = !0);
            }
          } else return Tt("InvalidTag", "Closing tag '" + d + "' doesn't have proper closing.", un(e, u));
        else {
          const b = o0(g, n);
          if (b !== !0)
            return Tt(b.err.code, b.err.msg, un(e, u - g.length + b.err.line));
          if (o === !0)
            return Tt("InvalidXml", "Multiple possible root nodes found.", un(e, u));
          n.unpairedTags.indexOf(d) !== -1 || a.push({ tagName: d, tagStartPos: c }), i = !0;
        }
        for (u++; u < e.length; u++)
          if (e[u] === "<")
            if (e[u + 1] === "!") {
              u++, u = s0(e, u);
              continue;
            } else if (e[u + 1] === "?") {
              if (u = i0(e, ++u), u.err) return u;
            } else
              break;
          else if (e[u] === "&") {
            const b = SE(e, u);
            if (b == -1)
              return Tt("InvalidChar", "char '&' is not expected.", un(e, u));
            u = b;
          } else if (o === !0 && !a0(e[u]))
            return Tt("InvalidXml", "Extra text at the end", un(e, u));
        e[u] === "<" && u--;
      }
    } else {
      if (a0(e[u]))
        continue;
      return Tt("InvalidChar", "char '" + e[u] + "' is not expected.", un(e, u));
    }
  if (i) {
    if (a.length == 1)
      return Tt("InvalidTag", "Unclosed tag '" + a[0].tagName + "'.", un(e, a[0].tagStartPos));
    if (a.length > 0)
      return Tt("InvalidXml", "Invalid '" + JSON.stringify(a.map((u) => u.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", { line: 1, col: 1 });
  } else return Tt("InvalidXml", "Start tag expected.", 1);
  return !0;
}
function a0(e) {
  return e === " " || e === "	" || e === `
` || e === "\r";
}
function i0(e, n) {
  const a = n;
  for (; n < e.length; n++)
    if (e[n] == "?" || e[n] == " ") {
      const i = e.substr(a, n - a);
      if (n > 5 && i === "xml")
        return Tt("InvalidXml", "XML declaration allowed only at the start of the document.", un(e, n));
      if (e[n] == "?" && e[n + 1] == ">") {
        n++;
        break;
      } else
        continue;
    }
  return n;
}
function s0(e, n) {
  if (e.length > n + 5 && e[n + 1] === "-" && e[n + 2] === "-") {
    for (n += 3; n < e.length; n++)
      if (e[n] === "-" && e[n + 1] === "-" && e[n + 2] === ">") {
        n += 2;
        break;
      }
  } else if (e.length > n + 8 && e[n + 1] === "D" && e[n + 2] === "O" && e[n + 3] === "C" && e[n + 4] === "T" && e[n + 5] === "Y" && e[n + 6] === "P" && e[n + 7] === "E") {
    let a = 1;
    for (n += 8; n < e.length; n++)
      if (e[n] === "<")
        a++;
      else if (e[n] === ">" && (a--, a === 0))
        break;
  } else if (e.length > n + 9 && e[n + 1] === "[" && e[n + 2] === "C" && e[n + 3] === "D" && e[n + 4] === "A" && e[n + 5] === "T" && e[n + 6] === "A" && e[n + 7] === "[") {
    for (n += 8; n < e.length; n++)
      if (e[n] === "]" && e[n + 1] === "]" && e[n + 2] === ">") {
        n += 2;
        break;
      }
  }
  return n;
}
const gE = '"', vE = "'";
function yE(e, n) {
  let a = "", i = "", o = !1;
  for (; n < e.length; n++) {
    if (e[n] === gE || e[n] === vE)
      i === "" ? i = e[n] : i !== e[n] || (i = "");
    else if (e[n] === ">" && i === "") {
      o = !0;
      break;
    }
    a += e[n];
  }
  return i !== "" ? !1 : {
    value: a,
    index: n,
    tagClosed: o
  };
}
const _E = new RegExp(`(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`, "g");
function o0(e, n) {
  const a = __(e, _E), i = {};
  for (let o = 0; o < a.length; o++) {
    if (a[o][1].length === 0)
      return Tt("InvalidAttr", "Attribute '" + a[o][2] + "' has no space in starting.", Eo(a[o]));
    if (a[o][3] !== void 0 && a[o][4] === void 0)
      return Tt("InvalidAttr", "Attribute '" + a[o][2] + "' is without value.", Eo(a[o]));
    if (a[o][3] === void 0 && !n.allowBooleanAttributes)
      return Tt("InvalidAttr", "boolean attribute '" + a[o][2] + "' is not allowed.", Eo(a[o]));
    const u = a[o][2];
    if (!xE(u))
      return Tt("InvalidAttr", "Attribute '" + u + "' is an invalid name.", Eo(a[o]));
    if (!i.hasOwnProperty(u))
      i[u] = 1;
    else
      return Tt("InvalidAttr", "Attribute '" + u + "' is repeated.", Eo(a[o]));
  }
  return !0;
}
function bE(e, n) {
  let a = /\d/;
  for (e[n] === "x" && (n++, a = /[\da-fA-F]/); n < e.length; n++) {
    if (e[n] === ";")
      return n;
    if (!e[n].match(a))
      break;
  }
  return -1;
}
function SE(e, n) {
  if (n++, e[n] === ";")
    return -1;
  if (e[n] === "#")
    return n++, bE(e, n);
  let a = 0;
  for (; n < e.length; n++, a++)
    if (!(e[n].match(/\w/) && a < 20)) {
      if (e[n] === ";")
        break;
      return -1;
    }
  return n;
}
function Tt(e, n, a) {
  return {
    err: {
      code: e,
      msg: n,
      line: a.line || a,
      col: a.col
    }
  };
}
function xE(e) {
  return xp(e);
}
function wE(e) {
  return xp(e);
}
function un(e, n) {
  const a = e.substring(0, n).split(/\r?\n/);
  return {
    line: a.length,
    // column number is last line's length + 1, because column numbering starts at 1:
    col: a[a.length - 1].length + 1
  };
}
function Eo(e) {
  return e.startIndex + e[1].length;
}
const EE = {
  preserveOrder: !1,
  attributeNamePrefix: "@_",
  attributesGroupName: !1,
  textNodeName: "#text",
  ignoreAttributes: !0,
  removeNSPrefix: !1,
  // remove NS from tag name or attribute name if true
  allowBooleanAttributes: !1,
  //a tag can have attributes without any value
  //ignoreRootElement : false,
  parseTagValue: !0,
  parseAttributeValue: !1,
  trimValues: !0,
  //Trim string values of tag and attributes
  cdataPropName: !1,
  numberParseOptions: {
    hex: !0,
    leadingZeros: !0,
    eNotation: !0
  },
  tagValueProcessor: function(e, n) {
    return n;
  },
  attributeValueProcessor: function(e, n) {
    return n;
  },
  stopNodes: [],
  //nested tags will not be parsed even for errors
  alwaysCreateTextNode: !1,
  isArray: () => !1,
  commentPropName: !1,
  unpairedTags: [],
  processEntities: !0,
  htmlEntities: !1,
  ignoreDeclaration: !1,
  ignorePiTags: !1,
  transformTagName: !1,
  transformAttributeName: !1,
  updateTag: function(e, n, a) {
    return e;
  }
  // skipEmptyListItem: false
}, CE = function(e) {
  return Object.assign({}, EE, e);
};
class Co {
  constructor(n) {
    this.tagname = n, this.child = [], this[":@"] = {};
  }
  add(n, a) {
    n === "__proto__" && (n = "#__proto__"), this.child.push({ [n]: a });
  }
  addChild(n) {
    n.tagname === "__proto__" && (n.tagname = "#__proto__"), n[":@"] && Object.keys(n[":@"]).length > 0 ? this.child.push({ [n.tagname]: n.child, ":@": n[":@"] }) : this.child.push({ [n.tagname]: n.child });
  }
}
function AE(e, n) {
  const a = {};
  if (e[n + 3] === "O" && e[n + 4] === "C" && e[n + 5] === "T" && e[n + 6] === "Y" && e[n + 7] === "P" && e[n + 8] === "E") {
    n = n + 9;
    let i = 1, o = !1, u = !1, c = "";
    for (; n < e.length; n++)
      if (e[n] === "<" && !u) {
        if (o && OE(e, n)) {
          n += 7;
          let f, d;
          [f, d, n] = NE(e, n + 1), d.indexOf("&") === -1 && (a[jE(f)] = {
            regx: RegExp(`&${f};`, "g"),
            val: d
          });
        } else if (o && DE(e, n)) n += 8;
        else if (o && kE(e, n)) n += 8;
        else if (o && ME(e, n)) n += 9;
        else if (TE) u = !0;
        else throw new Error("Invalid DOCTYPE");
        i++, c = "";
      } else if (e[n] === ">") {
        if (u ? e[n - 1] === "-" && e[n - 2] === "-" && (u = !1, i--) : i--, i === 0)
          break;
      } else e[n] === "[" ? o = !0 : c += e[n];
    if (i !== 0)
      throw new Error("Unclosed DOCTYPE");
  } else
    throw new Error("Invalid Tag instead of DOCTYPE");
  return { entities: a, i: n };
}
function NE(e, n) {
  let a = "";
  for (; n < e.length && e[n] !== "'" && e[n] !== '"'; n++)
    a += e[n];
  if (a = a.trim(), a.indexOf(" ") !== -1) throw new Error("External entites are not supported");
  const i = e[n++];
  let o = "";
  for (; n < e.length && e[n] !== i; n++)
    o += e[n];
  return [a, o, n];
}
function TE(e, n) {
  return e[n + 1] === "!" && e[n + 2] === "-" && e[n + 3] === "-";
}
function OE(e, n) {
  return e[n + 1] === "!" && e[n + 2] === "E" && e[n + 3] === "N" && e[n + 4] === "T" && e[n + 5] === "I" && e[n + 6] === "T" && e[n + 7] === "Y";
}
function DE(e, n) {
  return e[n + 1] === "!" && e[n + 2] === "E" && e[n + 3] === "L" && e[n + 4] === "E" && e[n + 5] === "M" && e[n + 6] === "E" && e[n + 7] === "N" && e[n + 8] === "T";
}
function kE(e, n) {
  return e[n + 1] === "!" && e[n + 2] === "A" && e[n + 3] === "T" && e[n + 4] === "T" && e[n + 5] === "L" && e[n + 6] === "I" && e[n + 7] === "S" && e[n + 8] === "T";
}
function ME(e, n) {
  return e[n + 1] === "!" && e[n + 2] === "N" && e[n + 3] === "O" && e[n + 4] === "T" && e[n + 5] === "A" && e[n + 6] === "T" && e[n + 7] === "I" && e[n + 8] === "O" && e[n + 9] === "N";
}
function jE(e) {
  if (xp(e))
    return e;
  throw new Error(`Invalid entity name ${e}`);
}
const RE = /^[-+]?0x[a-fA-F0-9]+$/, zE = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/, LE = {
  hex: !0,
  // oct: false,
  leadingZeros: !0,
  decimalPoint: ".",
  eNotation: !0
  //skipLike: /regex/
};
function IE(e, n = {}) {
  if (n = Object.assign({}, LE, n), !e || typeof e != "string") return e;
  let a = e.trim();
  if (n.skipLike !== void 0 && n.skipLike.test(a)) return e;
  if (e === "0") return 0;
  if (n.hex && RE.test(a))
    return BE(a, 16);
  if (a.search(/[eE]/) !== -1) {
    const i = a.match(/^([-\+])?(0*)([0-9]*(\.[0-9]*)?[eE][-\+]?[0-9]+)$/);
    if (i) {
      if (n.leadingZeros)
        a = (i[1] || "") + i[3];
      else if (!(i[2] === "0" && i[3][0] === ".")) return e;
      return n.eNotation ? Number(a) : e;
    } else
      return e;
  } else {
    const i = zE.exec(a);
    if (i) {
      const o = i[1], u = i[2];
      let c = PE(i[3]);
      if (!n.leadingZeros && u.length > 0 && o && a[2] !== ".") return e;
      if (!n.leadingZeros && u.length > 0 && !o && a[1] !== ".") return e;
      if (n.leadingZeros && u === e) return 0;
      {
        const f = Number(a), d = "" + f;
        return d.search(/[eE]/) !== -1 ? n.eNotation ? f : e : a.indexOf(".") !== -1 ? d === "0" && c === "" || d === c || o && d === "-" + c ? f : e : u ? c === d || o + c === d ? f : e : a === d || a === o + d ? f : e;
      }
    } else
      return e;
  }
}
function PE(e) {
  return e && e.indexOf(".") !== -1 && (e = e.replace(/0+$/, ""), e === "." ? e = "0" : e[0] === "." ? e = "0" + e : e[e.length - 1] === "." && (e = e.substr(0, e.length - 1))), e;
}
function BE(e, n) {
  if (parseInt) return parseInt(e, n);
  if (Number.parseInt) return Number.parseInt(e, n);
  if (window && window.parseInt) return window.parseInt(e, n);
  throw new Error("parseInt, Number.parseInt, window.parseInt are not supported");
}
function UE(e) {
  return typeof e == "function" ? e : Array.isArray(e) ? (n) => {
    for (const a of e)
      if (typeof a == "string" && n === a || a instanceof RegExp && a.test(n))
        return !0;
  } : () => !1;
}
class FE {
  constructor(n) {
    this.options = n, this.currentNode = null, this.tagsNodeStack = [], this.docTypeEntities = {}, this.lastEntities = {
      apos: { regex: /&(apos|#39|#x27);/g, val: "'" },
      gt: { regex: /&(gt|#62|#x3E);/g, val: ">" },
      lt: { regex: /&(lt|#60|#x3C);/g, val: "<" },
      quot: { regex: /&(quot|#34|#x22);/g, val: '"' }
    }, this.ampEntity = { regex: /&(amp|#38|#x26);/g, val: "&" }, this.htmlEntities = {
      space: { regex: /&(nbsp|#160);/g, val: " " },
      // "lt" : { regex: /&(lt|#60);/g, val: "<" },
      // "gt" : { regex: /&(gt|#62);/g, val: ">" },
      // "amp" : { regex: /&(amp|#38);/g, val: "&" },
      // "quot" : { regex: /&(quot|#34);/g, val: "\"" },
      // "apos" : { regex: /&(apos|#39);/g, val: "'" },
      cent: { regex: /&(cent|#162);/g, val: "¢" },
      pound: { regex: /&(pound|#163);/g, val: "£" },
      yen: { regex: /&(yen|#165);/g, val: "¥" },
      euro: { regex: /&(euro|#8364);/g, val: "€" },
      copyright: { regex: /&(copy|#169);/g, val: "©" },
      reg: { regex: /&(reg|#174);/g, val: "®" },
      inr: { regex: /&(inr|#8377);/g, val: "₹" },
      num_dec: { regex: /&#([0-9]{1,7});/g, val: (a, i) => String.fromCodePoint(Number.parseInt(i, 10)) },
      num_hex: { regex: /&#x([0-9a-fA-F]{1,6});/g, val: (a, i) => String.fromCodePoint(Number.parseInt(i, 16)) }
    }, this.addExternalEntities = HE, this.parseXml = YE, this.parseTextData = qE, this.resolveNameSpace = ZE, this.buildAttributesMap = VE, this.isItStopNode = JE, this.replaceEntitiesValue = XE, this.readStopNodeData = WE, this.saveTextToParentTag = QE, this.addChild = $E, this.ignoreAttributesFn = UE(this.options.ignoreAttributes);
  }
}
function HE(e) {
  const n = Object.keys(e);
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    this.lastEntities[i] = {
      regex: new RegExp("&" + i + ";", "g"),
      val: e[i]
    };
  }
}
function qE(e, n, a, i, o, u, c) {
  if (e !== void 0 && (this.options.trimValues && !i && (e = e.trim()), e.length > 0)) {
    c || (e = this.replaceEntitiesValue(e));
    const f = this.options.tagValueProcessor(n, e, a, o, u);
    return f == null ? e : typeof f != typeof e || f !== e ? f : this.options.trimValues ? Fh(e, this.options.parseTagValue, this.options.numberParseOptions) : e.trim() === e ? Fh(e, this.options.parseTagValue, this.options.numberParseOptions) : e;
  }
}
function ZE(e) {
  if (this.options.removeNSPrefix) {
    const n = e.split(":"), a = e.charAt(0) === "/" ? "/" : "";
    if (n[0] === "xmlns")
      return "";
    n.length === 2 && (e = a + n[1]);
  }
  return e;
}
const GE = new RegExp(`([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`, "gm");
function VE(e, n, a) {
  if (this.options.ignoreAttributes !== !0 && typeof e == "string") {
    const i = __(e, GE), o = i.length, u = {};
    for (let c = 0; c < o; c++) {
      const f = this.resolveNameSpace(i[c][1]);
      if (this.ignoreAttributesFn(f, n))
        continue;
      let d = i[c][4], m = this.options.attributeNamePrefix + f;
      if (f.length)
        if (this.options.transformAttributeName && (m = this.options.transformAttributeName(m)), m === "__proto__" && (m = "#__proto__"), d !== void 0) {
          this.options.trimValues && (d = d.trim()), d = this.replaceEntitiesValue(d);
          const g = this.options.attributeValueProcessor(f, d, n);
          g == null ? u[m] = d : typeof g != typeof d || g !== d ? u[m] = g : u[m] = Fh(
            d,
            this.options.parseAttributeValue,
            this.options.numberParseOptions
          );
        } else this.options.allowBooleanAttributes && (u[m] = !0);
    }
    if (!Object.keys(u).length)
      return;
    if (this.options.attributesGroupName) {
      const c = {};
      return c[this.options.attributesGroupName] = u, c;
    }
    return u;
  }
}
const YE = function(e) {
  e = e.replace(/\r\n?/g, `
`);
  const n = new Co("!xml");
  let a = n, i = "", o = "";
  for (let u = 0; u < e.length; u++)
    if (e[u] === "<")
      if (e[u + 1] === "/") {
        const f = ii(e, ">", u, "Closing Tag is not closed.");
        let d = e.substring(u + 2, f).trim();
        if (this.options.removeNSPrefix) {
          const b = d.indexOf(":");
          b !== -1 && (d = d.substr(b + 1));
        }
        this.options.transformTagName && (d = this.options.transformTagName(d)), a && (i = this.saveTextToParentTag(i, a, o));
        const m = o.substring(o.lastIndexOf(".") + 1);
        if (d && this.options.unpairedTags.indexOf(d) !== -1)
          throw new Error(`Unpaired tag can not be used as closing tag: </${d}>`);
        let g = 0;
        m && this.options.unpairedTags.indexOf(m) !== -1 ? (g = o.lastIndexOf(".", o.lastIndexOf(".") - 1), this.tagsNodeStack.pop()) : g = o.lastIndexOf("."), o = o.substring(0, g), a = this.tagsNodeStack.pop(), i = "", u = f;
      } else if (e[u + 1] === "?") {
        let f = Uh(e, u, !1, "?>");
        if (!f) throw new Error("Pi Tag is not closed.");
        if (i = this.saveTextToParentTag(i, a, o), !(this.options.ignoreDeclaration && f.tagName === "?xml" || this.options.ignorePiTags)) {
          const d = new Co(f.tagName);
          d.add(this.options.textNodeName, ""), f.tagName !== f.tagExp && f.attrExpPresent && (d[":@"] = this.buildAttributesMap(f.tagExp, o, f.tagName)), this.addChild(a, d, o);
        }
        u = f.closeIndex + 1;
      } else if (e.substr(u + 1, 3) === "!--") {
        const f = ii(e, "-->", u + 4, "Comment is not closed.");
        if (this.options.commentPropName) {
          const d = e.substring(u + 4, f - 2);
          i = this.saveTextToParentTag(i, a, o), a.add(this.options.commentPropName, [{ [this.options.textNodeName]: d }]);
        }
        u = f;
      } else if (e.substr(u + 1, 2) === "!D") {
        const f = AE(e, u);
        this.docTypeEntities = f.entities, u = f.i;
      } else if (e.substr(u + 1, 2) === "![") {
        const f = ii(e, "]]>", u, "CDATA is not closed.") - 2, d = e.substring(u + 9, f);
        i = this.saveTextToParentTag(i, a, o);
        let m = this.parseTextData(d, a.tagname, o, !0, !1, !0, !0);
        m == null && (m = ""), this.options.cdataPropName ? a.add(this.options.cdataPropName, [{ [this.options.textNodeName]: d }]) : a.add(this.options.textNodeName, m), u = f + 2;
      } else {
        let f = Uh(e, u, this.options.removeNSPrefix), d = f.tagName;
        const m = f.rawTagName;
        let g = f.tagExp, b = f.attrExpPresent, y = f.closeIndex;
        this.options.transformTagName && (d = this.options.transformTagName(d)), a && i && a.tagname !== "!xml" && (i = this.saveTextToParentTag(i, a, o, !1));
        const v = a;
        if (v && this.options.unpairedTags.indexOf(v.tagname) !== -1 && (a = this.tagsNodeStack.pop(), o = o.substring(0, o.lastIndexOf("."))), d !== n.tagname && (o += o ? "." + d : d), this.isItStopNode(this.options.stopNodes, o, d)) {
          let p = "";
          if (g.length > 0 && g.lastIndexOf("/") === g.length - 1)
            d[d.length - 1] === "/" ? (d = d.substr(0, d.length - 1), o = o.substr(0, o.length - 1), g = d) : g = g.substr(0, g.length - 1), u = f.closeIndex;
          else if (this.options.unpairedTags.indexOf(d) !== -1)
            u = f.closeIndex;
          else {
            const w = this.readStopNodeData(e, m, y + 1);
            if (!w) throw new Error(`Unexpected end of ${m}`);
            u = w.i, p = w.tagContent;
          }
          const S = new Co(d);
          d !== g && b && (S[":@"] = this.buildAttributesMap(g, o, d)), p && (p = this.parseTextData(p, d, o, !0, b, !0, !0)), o = o.substr(0, o.lastIndexOf(".")), S.add(this.options.textNodeName, p), this.addChild(a, S, o);
        } else {
          if (g.length > 0 && g.lastIndexOf("/") === g.length - 1) {
            d[d.length - 1] === "/" ? (d = d.substr(0, d.length - 1), o = o.substr(0, o.length - 1), g = d) : g = g.substr(0, g.length - 1), this.options.transformTagName && (d = this.options.transformTagName(d));
            const p = new Co(d);
            d !== g && b && (p[":@"] = this.buildAttributesMap(g, o, d)), this.addChild(a, p, o), o = o.substr(0, o.lastIndexOf("."));
          } else {
            const p = new Co(d);
            this.tagsNodeStack.push(a), d !== g && b && (p[":@"] = this.buildAttributesMap(g, o, d)), this.addChild(a, p, o), a = p;
          }
          i = "", u = y;
        }
      }
    else
      i += e[u];
  return n.child;
};
function $E(e, n, a) {
  const i = this.options.updateTag(n.tagname, a, n[":@"]);
  i === !1 || (typeof i == "string" && (n.tagname = i), e.addChild(n));
}
const XE = function(e) {
  if (this.options.processEntities) {
    for (let n in this.docTypeEntities) {
      const a = this.docTypeEntities[n];
      e = e.replace(a.regx, a.val);
    }
    for (let n in this.lastEntities) {
      const a = this.lastEntities[n];
      e = e.replace(a.regex, a.val);
    }
    if (this.options.htmlEntities)
      for (let n in this.htmlEntities) {
        const a = this.htmlEntities[n];
        e = e.replace(a.regex, a.val);
      }
    e = e.replace(this.ampEntity.regex, this.ampEntity.val);
  }
  return e;
};
function QE(e, n, a, i) {
  return e && (i === void 0 && (i = n.child.length === 0), e = this.parseTextData(
    e,
    n.tagname,
    a,
    !1,
    n[":@"] ? Object.keys(n[":@"]).length !== 0 : !1,
    i
  ), e !== void 0 && e !== "" && n.add(this.options.textNodeName, e), e = ""), e;
}
function JE(e, n, a) {
  const i = "*." + a;
  for (const o in e) {
    const u = e[o];
    if (i === u || n === u) return !0;
  }
  return !1;
}
function KE(e, n, a = ">") {
  let i, o = "";
  for (let u = n; u < e.length; u++) {
    let c = e[u];
    if (i)
      c === i && (i = "");
    else if (c === '"' || c === "'")
      i = c;
    else if (c === a[0])
      if (a[1]) {
        if (e[u + 1] === a[1])
          return {
            data: o,
            index: u
          };
      } else
        return {
          data: o,
          index: u
        };
    else c === "	" && (c = " ");
    o += c;
  }
}
function ii(e, n, a, i) {
  const o = e.indexOf(n, a);
  if (o === -1)
    throw new Error(i);
  return o + n.length - 1;
}
function Uh(e, n, a, i = ">") {
  const o = KE(e, n + 1, i);
  if (!o) return;
  let u = o.data;
  const c = o.index, f = u.search(/\s/);
  let d = u, m = !0;
  f !== -1 && (d = u.substring(0, f), u = u.substring(f + 1).trimStart());
  const g = d;
  if (a) {
    const b = d.indexOf(":");
    b !== -1 && (d = d.substr(b + 1), m = d !== o.data.substr(b + 1));
  }
  return {
    tagName: d,
    tagExp: u,
    closeIndex: c,
    attrExpPresent: m,
    rawTagName: g
  };
}
function WE(e, n, a) {
  const i = a;
  let o = 1;
  for (; a < e.length; a++)
    if (e[a] === "<")
      if (e[a + 1] === "/") {
        const u = ii(e, ">", a, `${n} is not closed`);
        if (e.substring(a + 2, u).trim() === n && (o--, o === 0))
          return {
            tagContent: e.substring(i, a),
            i: u
          };
        a = u;
      } else if (e[a + 1] === "?")
        a = ii(e, "?>", a + 1, "StopNode is not closed.");
      else if (e.substr(a + 1, 3) === "!--")
        a = ii(e, "-->", a + 3, "StopNode is not closed.");
      else if (e.substr(a + 1, 2) === "![")
        a = ii(e, "]]>", a, "StopNode is not closed.") - 2;
      else {
        const u = Uh(e, a, ">");
        u && ((u && u.tagName) === n && u.tagExp[u.tagExp.length - 1] !== "/" && o++, a = u.closeIndex);
      }
}
function Fh(e, n, a) {
  if (n && typeof e == "string") {
    const i = e.trim();
    return i === "true" ? !0 : i === "false" ? !1 : IE(e, a);
  } else
    return pE(e) ? e : "";
}
function eC(e, n) {
  return S_(e, n);
}
function S_(e, n, a) {
  let i;
  const o = {};
  for (let u = 0; u < e.length; u++) {
    const c = e[u], f = tC(c);
    let d = "";
    if (a === void 0 ? d = f : d = a + "." + f, f === n.textNodeName)
      i === void 0 ? i = c[f] : i += "" + c[f];
    else {
      if (f === void 0)
        continue;
      if (c[f]) {
        let m = S_(c[f], n, d);
        const g = rC(m, n);
        c[":@"] ? nC(m, c[":@"], d, n) : Object.keys(m).length === 1 && m[n.textNodeName] !== void 0 && !n.alwaysCreateTextNode ? m = m[n.textNodeName] : Object.keys(m).length === 0 && (n.alwaysCreateTextNode ? m[n.textNodeName] = "" : m = ""), o[f] !== void 0 && o.hasOwnProperty(f) ? (Array.isArray(o[f]) || (o[f] = [o[f]]), o[f].push(m)) : n.isArray(f, d, g) ? o[f] = [m] : o[f] = m;
      }
    }
  }
  return typeof i == "string" ? i.length > 0 && (o[n.textNodeName] = i) : i !== void 0 && (o[n.textNodeName] = i), o;
}
function tC(e) {
  const n = Object.keys(e);
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (i !== ":@") return i;
  }
}
function nC(e, n, a, i) {
  if (n) {
    const o = Object.keys(n), u = o.length;
    for (let c = 0; c < u; c++) {
      const f = o[c];
      i.isArray(f, a + "." + f, !0, !0) ? e[f] = [n[f]] : e[f] = n[f];
    }
  }
}
function rC(e, n) {
  const { textNodeName: a } = n, i = Object.keys(e).length;
  return !!(i === 0 || i === 1 && (e[a] || typeof e[a] == "boolean" || e[a] === 0));
}
class aC {
  constructor(n) {
    this.externalEntities = {}, this.options = CE(n);
  }
  /**
   * Parse XML dats to JS object 
   * @param {string|Buffer} xmlData 
   * @param {boolean|Object} validationOption 
   */
  parse(n, a) {
    if (typeof n != "string") if (n.toString)
      n = n.toString();
    else
      throw new Error("XML data is accepted in String or Bytes[] form.");
    if (a) {
      a === !0 && (a = {});
      const u = b_(n, a);
      if (u !== !0)
        throw Error(`${u.err.msg}:${u.err.line}:${u.err.col}`);
    }
    const i = new FE(this.options);
    i.addExternalEntities(this.externalEntities);
    const o = i.parseXml(n);
    return this.options.preserveOrder || o === void 0 ? o : eC(o, this.options);
  }
  /**
   * Add Entity which is not by default supported by this library
   * @param {string} key 
   * @param {string} value 
   */
  addEntity(n, a) {
    if (a.indexOf("&") !== -1)
      throw new Error("Entity value can't have '&'");
    if (n.indexOf("&") !== -1 || n.indexOf(";") !== -1)
      throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
    if (a === "&")
      throw new Error("An entity with value '&' is not permitted");
    this.externalEntities[n] = a;
  }
}
const iC = {
  validate: b_
}, sC = new aC({
  ignoreAttributes: !0,
  textNodeName: "#text",
  trimValues: !0,
  allowBooleanAttributes: !0
});
function Hh(e, n) {
  if (!(!n || !e || !n.properties))
    for (const a in n.properties) {
      if (!e.hasOwnProperty(a)) continue;
      const i = n.properties[a];
      let o = e[a];
      i.type === "array" && !Array.isArray(o) && (o = [o], e[a] = o), i.type === "object" && typeof o == "object" && o !== null ? Hh(o, i) : i.type === "array" && i.items?.type === "object" && Array.isArray(o) && o.forEach((u) => Hh(u, i.items)), i.type === "string" && typeof o != "string" ? e[a] = String(o) : i.type === "array" && i.items?.type === "string" && Array.isArray(o) && (e[a] = o.map(String));
    }
}
function oC(e) {
  const n = /```(?:\w+\n|\n)?([\s\S]*?)```/g;
  let a, i = null;
  for (; (a = n.exec(e)) !== null; )
    i = a[1].trim();
  return i;
}
function si(e) {
  if (e == null)
    return "";
  if (typeof e != "object")
    return String(e).trim();
  if ("#text" in e)
    return si(e["#text"]);
  if ("response" in e)
    return si(e.response);
  if ("message" in e)
    return si(e.message);
  const n = Object.values(e)[0];
  return si(n);
}
function x_(e, n, a = {}) {
  let o = oC(e) ?? e.trim();
  try {
    switch (n) {
      case "xml":
        if (a.schema) {
          const f = iC.validate(o);
          if (f !== !0)
            throw new Error(`Model response is not valid XML: ${f.err.msg}`);
        }
        let u = sC.parse(o);
        if (u.root)
          u = u.root;
        else if (u.response)
          return si(u.response);
        return a.schema ? (Hh(u, a.schema), u) : si(u);
      case "json":
        const c = JSON.parse(o);
        return a.schema ? c : si(c);
      case "none":
        return o;
      default:
        throw new Error(`Unsupported format specified: ${n}`);
    }
  } catch (u) {
    if (n !== "none" && !a.schema) {
      const c = o.match(/<response>([\s\S]*)/);
      if (c) return c[1].replace(/<\/[\s\S]*$/, "").trim();
      const f = o.match(/"response":\s*"([\s\S]*)/);
      if (f) return f[1].replace(/"\s*}\s*$/, "");
    }
    throw console.error(`Error parsing response in format '${n}':`, u), console.error("Raw content received:", e), n === "xml" ? u.message.startsWith("Model response is not valid XML:") ? u : new Error(`Model response is not valid XML: ${u.message}`) : n === "json" ? new Error("Model response is not valid JSON.") : new Error(`Failed to parse response as ${n}: ${u.message}`);
  }
}
function l0(e, n) {
  const a = e.trim();
  switch (n) {
    case "xml":
      return `<response>${a}`;
    case "json":
      return `{
  "response": "${a.replace(/"/g, '\\"')}`;
    // Basic escaping
    case "none":
      return a;
    default:
      throw new Error(`Unsupported format specified: ${n}`);
  }
}
const br = [
  "name",
  "description",
  "personality",
  "scenario",
  "first_mes",
  "mes_example"
], Gr = {
  name: "Name",
  description: "Description",
  personality: "Personality",
  scenario: "Scenario",
  first_mes: "First Message",
  mes_example: "Example Dialogue"
};
function lC(e) {
  return e.split(",").map((n) => n.trim()).filter((n) => n.length > 0);
}
function uC(e) {
  const n = {};
  for (const a of e.split(`
`)) {
    const i = a.indexOf("=");
    if (i <= 0) continue;
    const o = a.slice(0, i).trim(), u = a.slice(i + 1).trim();
    o.length > 0 && (n[o] = u);
  }
  return n;
}
function cC(e) {
  return Object.entries(e).map(([n, a]) => `${n}=${a}`).join(`
`);
}
function fC(e) {
  return e.join(`
`);
}
function dC(e) {
  return e.map((n) => n.trim()).filter((n) => n.length > 0);
}
function hC(e, n, a) {
  return { ...e, [n]: a };
}
function pC(e, n) {
  if (!n || !e) return null;
  const a = [];
  return e.system_prompt.trim().length > 0 && a.push(`System Prompt:
${e.system_prompt}`), e.post_history_instructions.trim().length > 0 && a.push(`Post-History Instructions:
${e.post_history_instructions}`), e.creator_notes.trim().length > 0 && a.push(`Creator Notes:
${e.creator_notes}`), a.length === 0 ? null : {
    role: "system",
    content: `Character metadata context:

${a.join(`

`)}`
  };
}
var Cu = { exports: {} }, Au = { exports: {} }, ar = {}, vn = {}, u0;
function Sn() {
  if (u0) return vn;
  u0 = 1, vn.__esModule = !0, vn.extend = o, vn.indexOf = d, vn.escapeExpression = m, vn.isEmpty = g, vn.createFrame = b, vn.blockParams = y, vn.appendContextPath = v;
  var e = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#x27;",
    "`": "&#x60;",
    "=": "&#x3D;"
  }, n = /[&<>"'`=]/g, a = /[&<>"'`=]/;
  function i(p) {
    return e[p];
  }
  function o(p) {
    for (var S = 1; S < arguments.length; S++)
      for (var w in arguments[S])
        Object.prototype.hasOwnProperty.call(arguments[S], w) && (p[w] = arguments[S][w]);
    return p;
  }
  var u = Object.prototype.toString;
  vn.toString = u;
  var c = function(S) {
    return typeof S == "function";
  };
  c(/x/) && (vn.isFunction = c = function(p) {
    return typeof p == "function" && u.call(p) === "[object Function]";
  }), vn.isFunction = c;
  var f = Array.isArray || function(p) {
    return p && typeof p == "object" ? u.call(p) === "[object Array]" : !1;
  };
  vn.isArray = f;
  function d(p, S) {
    for (var w = 0, T = p.length; w < T; w++)
      if (p[w] === S)
        return w;
    return -1;
  }
  function m(p) {
    if (typeof p != "string") {
      if (p && p.toHTML)
        return p.toHTML();
      if (p == null)
        return "";
      if (!p)
        return p + "";
      p = "" + p;
    }
    return a.test(p) ? p.replace(n, i) : p;
  }
  function g(p) {
    return !p && p !== 0 ? !0 : !!(f(p) && p.length === 0);
  }
  function b(p) {
    var S = o({}, p);
    return S._parent = p, S;
  }
  function y(p, S) {
    return p.path = S, p;
  }
  function v(p, S) {
    return (p ? p + "." : "") + S;
  }
  return vn;
}
var Nu = { exports: {} }, c0;
function ur() {
  return c0 || (c0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = ["description", "fileName", "lineNumber", "endLineNumber", "message", "name", "number", "stack"];
    function i(o, u) {
      var c = u && u.loc, f = void 0, d = void 0, m = void 0, g = void 0;
      c && (f = c.start.line, d = c.end.line, m = c.start.column, g = c.end.column, o += " - " + f + ":" + m);
      for (var b = Error.prototype.constructor.call(this, o), y = 0; y < a.length; y++)
        this[a[y]] = b[a[y]];
      Error.captureStackTrace && Error.captureStackTrace(this, i);
      try {
        c && (this.lineNumber = f, this.endLineNumber = d, Object.defineProperty ? (Object.defineProperty(this, "column", {
          value: m,
          enumerable: !0
        }), Object.defineProperty(this, "endColumn", {
          value: g,
          enumerable: !0
        })) : (this.column = m, this.endColumn = g));
      } catch {
      }
    }
    i.prototype = new Error(), n.default = i, e.exports = n.default;
  })(Nu, Nu.exports)), Nu.exports;
}
var Ao = {}, Tu = { exports: {} }, f0;
function mC() {
  return f0 || (f0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = Sn();
    n.default = function(i) {
      i.registerHelper("blockHelperMissing", function(o, u) {
        var c = u.inverse, f = u.fn;
        if (o === !0)
          return f(this);
        if (o === !1 || o == null)
          return c(this);
        if (a.isArray(o))
          return o.length > 0 ? (u.ids && (u.ids = [u.name]), i.helpers.each(o, u)) : c(this);
        if (u.data && u.ids) {
          var d = a.createFrame(u.data);
          d.contextPath = a.appendContextPath(u.data.contextPath, u.name), u = { data: d };
        }
        return f(o, u);
      });
    }, e.exports = n.default;
  })(Tu, Tu.exports)), Tu.exports;
}
var Ou = { exports: {} }, d0;
function gC() {
  return d0 || (d0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(c) {
      return c && c.__esModule ? c : { default: c };
    }
    var i = Sn(), o = ur(), u = a(o);
    n.default = function(c) {
      c.registerHelper("each", function(f, d) {
        if (!d)
          throw new u.default("Must pass iterator to #each");
        var m = d.fn, g = d.inverse, b = 0, y = "", v = void 0, p = void 0;
        d.data && d.ids && (p = i.appendContextPath(d.data.contextPath, d.ids[0]) + "."), i.isFunction(f) && (f = f.call(this)), d.data && (v = i.createFrame(d.data));
        function S(E, N, k) {
          v && (v.key = E, v.index = N, v.first = N === 0, v.last = !!k, p && (v.contextPath = p + E)), y = y + m(f[E], {
            data: v,
            blockParams: i.blockParams([f[E], E], [p + E, null])
          });
        }
        if (f && typeof f == "object")
          if (i.isArray(f))
            for (var w = f.length; b < w; b++)
              b in f && S(b, b, b === f.length - 1);
          else if (typeof Symbol == "function" && f[Symbol.iterator]) {
            for (var T = [], A = f[Symbol.iterator](), D = A.next(); !D.done; D = A.next())
              T.push(D.value);
            f = T;
            for (var w = f.length; b < w; b++)
              S(b, b, b === f.length - 1);
          } else
            (function() {
              var E = void 0;
              Object.keys(f).forEach(function(N) {
                E !== void 0 && S(E, b - 1), E = N, b++;
              }), E !== void 0 && S(E, b - 1, !0);
            })();
        return b === 0 && (y = g(this)), y;
      });
    }, e.exports = n.default;
  })(Ou, Ou.exports)), Ou.exports;
}
var Du = { exports: {} }, h0;
function vC() {
  return h0 || (h0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(u) {
      return u && u.__esModule ? u : { default: u };
    }
    var i = ur(), o = a(i);
    n.default = function(u) {
      u.registerHelper("helperMissing", function() {
        if (arguments.length !== 1)
          throw new o.default('Missing helper: "' + arguments[arguments.length - 1].name + '"');
      });
    }, e.exports = n.default;
  })(Du, Du.exports)), Du.exports;
}
var ku = { exports: {} }, p0;
function yC() {
  return p0 || (p0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(c) {
      return c && c.__esModule ? c : { default: c };
    }
    var i = Sn(), o = ur(), u = a(o);
    n.default = function(c) {
      c.registerHelper("if", function(f, d) {
        if (arguments.length != 2)
          throw new u.default("#if requires exactly one argument");
        return i.isFunction(f) && (f = f.call(this)), !d.hash.includeZero && !f || i.isEmpty(f) ? d.inverse(this) : d.fn(this);
      }), c.registerHelper("unless", function(f, d) {
        if (arguments.length != 2)
          throw new u.default("#unless requires exactly one argument");
        return c.helpers.if.call(this, f, {
          fn: d.inverse,
          inverse: d.fn,
          hash: d.hash
        });
      });
    }, e.exports = n.default;
  })(ku, ku.exports)), ku.exports;
}
var Mu = { exports: {} }, m0;
function _C() {
  return m0 || (m0 = 1, (function(e, n) {
    n.__esModule = !0, n.default = function(a) {
      a.registerHelper("log", function() {
        for (var i = [void 0], o = arguments[arguments.length - 1], u = 0; u < arguments.length - 1; u++)
          i.push(arguments[u]);
        var c = 1;
        o.hash.level != null ? c = o.hash.level : o.data && o.data.level != null && (c = o.data.level), i[0] = c, a.log.apply(a, i);
      });
    }, e.exports = n.default;
  })(Mu, Mu.exports)), Mu.exports;
}
var ju = { exports: {} }, g0;
function bC() {
  return g0 || (g0 = 1, (function(e, n) {
    n.__esModule = !0, n.default = function(a) {
      a.registerHelper("lookup", function(i, o, u) {
        return i && u.lookupProperty(i, o);
      });
    }, e.exports = n.default;
  })(ju, ju.exports)), ju.exports;
}
var Ru = { exports: {} }, v0;
function SC() {
  return v0 || (v0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(c) {
      return c && c.__esModule ? c : { default: c };
    }
    var i = Sn(), o = ur(), u = a(o);
    n.default = function(c) {
      c.registerHelper("with", function(f, d) {
        if (arguments.length != 2)
          throw new u.default("#with requires exactly one argument");
        i.isFunction(f) && (f = f.call(this));
        var m = d.fn;
        if (i.isEmpty(f))
          return d.inverse(this);
        var g = d.data;
        return d.data && d.ids && (g = i.createFrame(d.data), g.contextPath = i.appendContextPath(d.data.contextPath, d.ids[0])), m(f, {
          data: g,
          blockParams: i.blockParams([f], [g && g.contextPath])
        });
      });
    }, e.exports = n.default;
  })(Ru, Ru.exports)), Ru.exports;
}
var y0;
function w_() {
  if (y0) return Ao;
  y0 = 1, Ao.__esModule = !0, Ao.registerDefaultHelpers = S, Ao.moveHelperToHooks = w;
  function e(T) {
    return T && T.__esModule ? T : { default: T };
  }
  var n = mC(), a = e(n), i = gC(), o = e(i), u = vC(), c = e(u), f = yC(), d = e(f), m = _C(), g = e(m), b = bC(), y = e(b), v = SC(), p = e(v);
  function S(T) {
    a.default(T), o.default(T), c.default(T), d.default(T), g.default(T), y.default(T), p.default(T);
  }
  function w(T, A, D) {
    T.helpers[A] && (T.hooks[A] = T.helpers[A], D || delete T.helpers[A]);
  }
  return Ao;
}
var zu = {}, Lu = { exports: {} }, _0;
function xC() {
  return _0 || (_0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = Sn();
    n.default = function(i) {
      i.registerDecorator("inline", function(o, u, c, f) {
        var d = o;
        return u.partials || (u.partials = {}, d = function(m, g) {
          var b = c.partials;
          c.partials = a.extend({}, b, u.partials);
          var y = o(m, g);
          return c.partials = b, y;
        }), u.partials[f.args[0]] = f.fn, d;
      });
    }, e.exports = n.default;
  })(Lu, Lu.exports)), Lu.exports;
}
var b0;
function wC() {
  if (b0) return zu;
  b0 = 1, zu.__esModule = !0, zu.registerDefaultDecorators = i;
  function e(o) {
    return o && o.__esModule ? o : { default: o };
  }
  var n = xC(), a = e(n);
  function i(o) {
    a.default(o);
  }
  return zu;
}
var Iu = { exports: {} }, S0;
function E_() {
  return S0 || (S0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = Sn(), i = {
      methodMap: ["debug", "info", "warn", "error"],
      level: "info",
      // Maps a given level value to the `methodMap` indexes above.
      lookupLevel: function(u) {
        if (typeof u == "string") {
          var c = a.indexOf(i.methodMap, u.toLowerCase());
          c >= 0 ? u = c : u = parseInt(u, 10);
        }
        return u;
      },
      // Can be overridden in the host environment
      log: function(u) {
        if (u = i.lookupLevel(u), typeof console < "u" && i.lookupLevel(i.level) <= u) {
          var c = i.methodMap[u];
          console[c] || (c = "log");
          for (var f = arguments.length, d = Array(f > 1 ? f - 1 : 0), m = 1; m < f; m++)
            d[m - 1] = arguments[m];
          console[c].apply(console, d);
        }
      }
    };
    n.default = i, e.exports = n.default;
  })(Iu, Iu.exports)), Iu.exports;
}
var ns = {}, Pu = {}, x0;
function EC() {
  if (x0) return Pu;
  x0 = 1, Pu.__esModule = !0, Pu.createNewLookupObject = n;
  var e = Sn();
  function n() {
    for (var a = arguments.length, i = Array(a), o = 0; o < a; o++)
      i[o] = arguments[o];
    return e.extend.apply(void 0, [/* @__PURE__ */ Object.create(null)].concat(i));
  }
  return Pu;
}
var w0;
function C_() {
  if (w0) return ns;
  w0 = 1, ns.__esModule = !0, ns.createProtoAccessControl = u, ns.resultIsAllowed = c, ns.resetLoggedProperties = m;
  function e(g) {
    return g && g.__esModule ? g : { default: g };
  }
  var n = EC(), a = E_(), i = e(a), o = /* @__PURE__ */ Object.create(null);
  function u(g) {
    var b = /* @__PURE__ */ Object.create(null);
    b.constructor = !1, b.__defineGetter__ = !1, b.__defineSetter__ = !1, b.__lookupGetter__ = !1;
    var y = /* @__PURE__ */ Object.create(null);
    return y.__proto__ = !1, {
      properties: {
        whitelist: n.createNewLookupObject(y, g.allowedProtoProperties),
        defaultValue: g.allowProtoPropertiesByDefault
      },
      methods: {
        whitelist: n.createNewLookupObject(b, g.allowedProtoMethods),
        defaultValue: g.allowProtoMethodsByDefault
      }
    };
  }
  function c(g, b, y) {
    return f(typeof g == "function" ? b.methods : b.properties, y);
  }
  function f(g, b) {
    return g.whitelist[b] !== void 0 ? g.whitelist[b] === !0 : g.defaultValue !== void 0 ? g.defaultValue : (d(b), !1);
  }
  function d(g) {
    o[g] !== !0 && (o[g] = !0, i.default.log("error", 'Handlebars: Access has been denied to resolve the property "' + g + `" because it is not an "own property" of its parent.
You can add a runtime option to disable the check or this warning:
See https://handlebarsjs.com/api-reference/runtime-options.html#options-to-control-prototype-access for details`));
  }
  function m() {
    Object.keys(o).forEach(function(g) {
      delete o[g];
    });
  }
  return ns;
}
var E0;
function wp() {
  if (E0) return ar;
  E0 = 1, ar.__esModule = !0, ar.HandlebarsEnvironment = p;
  function e(w) {
    return w && w.__esModule ? w : { default: w };
  }
  var n = Sn(), a = ur(), i = e(a), o = w_(), u = wC(), c = E_(), f = e(c), d = C_(), m = "4.7.8";
  ar.VERSION = m;
  var g = 8;
  ar.COMPILER_REVISION = g;
  var b = 7;
  ar.LAST_COMPATIBLE_COMPILER_REVISION = b;
  var y = {
    1: "<= 1.0.rc.2",
    // 1.0.rc.2 is actually rev2 but doesn't report it
    2: "== 1.0.0-rc.3",
    3: "== 1.0.0-rc.4",
    4: "== 1.x.x",
    5: "== 2.0.0-alpha.x",
    6: ">= 2.0.0-beta.1",
    7: ">= 4.0.0 <4.3.0",
    8: ">= 4.3.0"
  };
  ar.REVISION_CHANGES = y;
  var v = "[object Object]";
  function p(w, T, A) {
    this.helpers = w || {}, this.partials = T || {}, this.decorators = A || {}, o.registerDefaultHelpers(this), u.registerDefaultDecorators(this);
  }
  p.prototype = {
    constructor: p,
    logger: f.default,
    log: f.default.log,
    registerHelper: function(T, A) {
      if (n.toString.call(T) === v) {
        if (A)
          throw new i.default("Arg not supported with multiple helpers");
        n.extend(this.helpers, T);
      } else
        this.helpers[T] = A;
    },
    unregisterHelper: function(T) {
      delete this.helpers[T];
    },
    registerPartial: function(T, A) {
      if (n.toString.call(T) === v)
        n.extend(this.partials, T);
      else {
        if (typeof A > "u")
          throw new i.default('Attempting to register a partial called "' + T + '" as undefined');
        this.partials[T] = A;
      }
    },
    unregisterPartial: function(T) {
      delete this.partials[T];
    },
    registerDecorator: function(T, A) {
      if (n.toString.call(T) === v) {
        if (A)
          throw new i.default("Arg not supported with multiple decorators");
        n.extend(this.decorators, T);
      } else
        this.decorators[T] = A;
    },
    unregisterDecorator: function(T) {
      delete this.decorators[T];
    },
    /**
     * Reset the memory of illegal property accesses that have already been logged.
     * @deprecated should only be used in handlebars test-cases
     */
    resetLoggedPropertyAccesses: function() {
      d.resetLoggedProperties();
    }
  };
  var S = f.default.log;
  return ar.log = S, ar.createFrame = n.createFrame, ar.logger = f.default, ar;
}
var Bu = { exports: {} }, C0;
function CC() {
  return C0 || (C0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(i) {
      this.string = i;
    }
    a.prototype.toString = a.prototype.toHTML = function() {
      return "" + this.string;
    }, n.default = a, e.exports = n.default;
  })(Bu, Bu.exports)), Bu.exports;
}
var Fr = {}, Uu = {}, A0;
function AC() {
  if (A0) return Uu;
  A0 = 1, Uu.__esModule = !0, Uu.wrapHelper = e;
  function e(n, a) {
    if (typeof n != "function")
      return n;
    var i = function() {
      var u = arguments[arguments.length - 1];
      return arguments[arguments.length - 1] = a(u), n.apply(this, arguments);
    };
    return i;
  }
  return Uu;
}
var N0;
function NC() {
  if (N0) return Fr;
  N0 = 1, Fr.__esModule = !0, Fr.checkRevision = g, Fr.template = b, Fr.wrapProgram = y, Fr.resolvePartial = v, Fr.invokePartial = p, Fr.noop = S;
  function e(E) {
    return E && E.__esModule ? E : { default: E };
  }
  function n(E) {
    if (E && E.__esModule)
      return E;
    var N = {};
    if (E != null)
      for (var k in E)
        Object.prototype.hasOwnProperty.call(E, k) && (N[k] = E[k]);
    return N.default = E, N;
  }
  var a = Sn(), i = n(a), o = ur(), u = e(o), c = wp(), f = w_(), d = AC(), m = C_();
  function g(E) {
    var N = E && E[0] || 1, k = c.COMPILER_REVISION;
    if (!(N >= c.LAST_COMPATIBLE_COMPILER_REVISION && N <= c.COMPILER_REVISION))
      if (N < c.LAST_COMPATIBLE_COMPILER_REVISION) {
        var M = c.REVISION_CHANGES[k], P = c.REVISION_CHANGES[N];
        throw new u.default("Template was precompiled with an older version of Handlebars than the current runtime. Please update your precompiler to a newer version (" + M + ") or downgrade your runtime to an older version (" + P + ").");
      } else
        throw new u.default("Template was precompiled with a newer version of Handlebars than the current runtime. Please update your runtime to a newer version (" + E[1] + ").");
  }
  function b(E, N) {
    if (!N)
      throw new u.default("No environment passed to template");
    if (!E || !E.main)
      throw new u.default("Unknown template object: " + typeof E);
    E.main.decorator = E.main_d, N.VM.checkRevision(E.compiler);
    var k = E.compiler && E.compiler[0] === 7;
    function M(L, G, X) {
      X.hash && (G = i.extend({}, G, X.hash), X.ids && (X.ids[0] = !0)), L = N.VM.resolvePartial.call(this, L, G, X);
      var de = i.extend({}, X, {
        hooks: this.hooks,
        protoAccessControl: this.protoAccessControl
      }), le = N.VM.invokePartial.call(this, L, G, de);
      if (le == null && N.compile && (X.partials[X.name] = N.compile(L, E.compilerOptions, N), le = X.partials[X.name](G, de)), le != null) {
        if (X.indent) {
          for (var pe = le.split(`
`), B = 0, ne = pe.length; B < ne && !(!pe[B] && B + 1 === ne); B++)
            pe[B] = X.indent + pe[B];
          le = pe.join(`
`);
        }
        return le;
      } else
        throw new u.default("The partial " + X.name + " could not be compiled when running in runtime-only mode");
    }
    var P = {
      strict: function(G, X, de) {
        if (!G || !(X in G))
          throw new u.default('"' + X + '" not defined in ' + G, {
            loc: de
          });
        return P.lookupProperty(G, X);
      },
      lookupProperty: function(G, X) {
        var de = G[X];
        if (de == null || Object.prototype.hasOwnProperty.call(G, X) || m.resultIsAllowed(de, P.protoAccessControl, X))
          return de;
      },
      lookup: function(G, X) {
        for (var de = G.length, le = 0; le < de; le++) {
          var pe = G[le] && P.lookupProperty(G[le], X);
          if (pe != null)
            return G[le][X];
        }
      },
      lambda: function(G, X) {
        return typeof G == "function" ? G.call(X) : G;
      },
      escapeExpression: i.escapeExpression,
      invokePartial: M,
      fn: function(G) {
        var X = E[G];
        return X.decorator = E[G + "_d"], X;
      },
      programs: [],
      program: function(G, X, de, le, pe) {
        var B = this.programs[G], ne = this.fn(G);
        return X || pe || le || de ? B = y(this, G, ne, X, de, le, pe) : B || (B = this.programs[G] = y(this, G, ne)), B;
      },
      data: function(G, X) {
        for (; G && X--; )
          G = G._parent;
        return G;
      },
      mergeIfNeeded: function(G, X) {
        var de = G || X;
        return G && X && G !== X && (de = i.extend({}, X, G)), de;
      },
      // An empty object to use as replacement for null-contexts
      nullContext: Object.seal({}),
      noop: N.VM.noop,
      compilerInfo: E.compiler
    };
    function Q(L) {
      var G = arguments.length <= 1 || arguments[1] === void 0 ? {} : arguments[1], X = G.data;
      Q._setup(G), !G.partial && E.useData && (X = w(L, X));
      var de = void 0, le = E.useBlockParams ? [] : void 0;
      E.useDepths && (G.depths ? de = L != G.depths[0] ? [L].concat(G.depths) : G.depths : de = [L]);
      function pe(B) {
        return "" + E.main(P, B, P.helpers, P.partials, X, le, de);
      }
      return pe = T(E.main, pe, P, G.depths || [], X, le), pe(L, G);
    }
    return Q.isTop = !0, Q._setup = function(L) {
      if (L.partial)
        P.protoAccessControl = L.protoAccessControl, P.helpers = L.helpers, P.partials = L.partials, P.decorators = L.decorators, P.hooks = L.hooks;
      else {
        var G = i.extend({}, N.helpers, L.helpers);
        A(G, P), P.helpers = G, E.usePartial && (P.partials = P.mergeIfNeeded(L.partials, N.partials)), (E.usePartial || E.useDecorators) && (P.decorators = i.extend({}, N.decorators, L.decorators)), P.hooks = {}, P.protoAccessControl = m.createProtoAccessControl(L);
        var X = L.allowCallsToHelperMissing || k;
        f.moveHelperToHooks(P, "helperMissing", X), f.moveHelperToHooks(P, "blockHelperMissing", X);
      }
    }, Q._child = function(L, G, X, de) {
      if (E.useBlockParams && !X)
        throw new u.default("must pass block params");
      if (E.useDepths && !de)
        throw new u.default("must pass parent depths");
      return y(P, L, E[L], G, 0, X, de);
    }, Q;
  }
  function y(E, N, k, M, P, Q, L) {
    function G(X) {
      var de = arguments.length <= 1 || arguments[1] === void 0 ? {} : arguments[1], le = L;
      return L && X != L[0] && !(X === E.nullContext && L[0] === null) && (le = [X].concat(L)), k(E, X, E.helpers, E.partials, de.data || M, Q && [de.blockParams].concat(Q), le);
    }
    return G = T(k, G, E, L, M, Q), G.program = N, G.depth = L ? L.length : 0, G.blockParams = P || 0, G;
  }
  function v(E, N, k) {
    return E ? !E.call && !k.name && (k.name = E, E = k.partials[E]) : k.name === "@partial-block" ? E = k.data["partial-block"] : E = k.partials[k.name], E;
  }
  function p(E, N, k) {
    var M = k.data && k.data["partial-block"];
    k.partial = !0, k.ids && (k.data.contextPath = k.ids[0] || k.data.contextPath);
    var P = void 0;
    if (k.fn && k.fn !== S && (function() {
      k.data = c.createFrame(k.data);
      var Q = k.fn;
      P = k.data["partial-block"] = function(G) {
        var X = arguments.length <= 1 || arguments[1] === void 0 ? {} : arguments[1];
        return X.data = c.createFrame(X.data), X.data["partial-block"] = M, Q(G, X);
      }, Q.partials && (k.partials = i.extend({}, k.partials, Q.partials));
    })(), E === void 0 && P && (E = P), E === void 0)
      throw new u.default("The partial " + k.name + " could not be found");
    if (E instanceof Function)
      return E(N, k);
  }
  function S() {
    return "";
  }
  function w(E, N) {
    return (!N || !("root" in N)) && (N = N ? c.createFrame(N) : {}, N.root = E), N;
  }
  function T(E, N, k, M, P, Q) {
    if (E.decorator) {
      var L = {};
      N = E.decorator(N, L, k, M && M[0], P, Q, M), i.extend(N, L);
    }
    return N;
  }
  function A(E, N) {
    Object.keys(E).forEach(function(k) {
      var M = E[k];
      E[k] = D(M, N);
    });
  }
  function D(E, N) {
    var k = N.lookupProperty;
    return d.wrapHelper(E, function(M) {
      return i.extend({ lookupProperty: k }, M);
    });
  }
  return Fr;
}
var Fu = { exports: {} }, T0;
function A_() {
  return T0 || (T0 = 1, (function(e, n) {
    n.__esModule = !0, n.default = function(a) {
      (function() {
        typeof globalThis != "object" && (Object.prototype.__defineGetter__("__magic__", function() {
          return this;
        }), __magic__.globalThis = __magic__, delete Object.prototype.__magic__);
      })();
      var i = globalThis.Handlebars;
      a.noConflict = function() {
        return globalThis.Handlebars === a && (globalThis.Handlebars = i), a;
      };
    }, e.exports = n.default;
  })(Fu, Fu.exports)), Fu.exports;
}
var O0;
function TC() {
  return O0 || (O0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(A) {
      return A && A.__esModule ? A : { default: A };
    }
    function i(A) {
      if (A && A.__esModule)
        return A;
      var D = {};
      if (A != null)
        for (var E in A)
          Object.prototype.hasOwnProperty.call(A, E) && (D[E] = A[E]);
      return D.default = A, D;
    }
    var o = wp(), u = i(o), c = CC(), f = a(c), d = ur(), m = a(d), g = Sn(), b = i(g), y = NC(), v = i(y), p = A_(), S = a(p);
    function w() {
      var A = new u.HandlebarsEnvironment();
      return b.extend(A, u), A.SafeString = f.default, A.Exception = m.default, A.Utils = b, A.escapeExpression = b.escapeExpression, A.VM = v, A.template = function(D) {
        return v.template(D, A);
      }, A;
    }
    var T = w();
    T.create = w, S.default(T), T.default = T, n.default = T, e.exports = n.default;
  })(Au, Au.exports)), Au.exports;
}
var Hu = { exports: {} }, D0;
function N_() {
  return D0 || (D0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = {
      // Public API used to evaluate derived attributes regarding AST nodes
      helpers: {
        // a mustache is definitely a helper if:
        // * it is an eligible helper, and
        // * it has at least one parameter or hash segment
        helperExpression: function(o) {
          return o.type === "SubExpression" || (o.type === "MustacheStatement" || o.type === "BlockStatement") && !!(o.params && o.params.length || o.hash);
        },
        scopedId: function(o) {
          return /^\.|this\b/.test(o.original);
        },
        // an ID is simple if it only has one part, and that part is not
        // `..` or `this`.
        simpleId: function(o) {
          return o.parts.length === 1 && !a.helpers.scopedId(o) && !o.depth;
        }
      }
    };
    n.default = a, e.exports = n.default;
  })(Hu, Hu.exports)), Hu.exports;
}
var rs = {}, qu = { exports: {} }, k0;
function OC() {
  return k0 || (k0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = (function() {
      var i = {
        trace: function() {
        },
        yy: {},
        symbols_: { error: 2, root: 3, program: 4, EOF: 5, program_repetition0: 6, statement: 7, mustache: 8, block: 9, rawBlock: 10, partial: 11, partialBlock: 12, content: 13, COMMENT: 14, CONTENT: 15, openRawBlock: 16, rawBlock_repetition0: 17, END_RAW_BLOCK: 18, OPEN_RAW_BLOCK: 19, helperName: 20, openRawBlock_repetition0: 21, openRawBlock_option0: 22, CLOSE_RAW_BLOCK: 23, openBlock: 24, block_option0: 25, closeBlock: 26, openInverse: 27, block_option1: 28, OPEN_BLOCK: 29, openBlock_repetition0: 30, openBlock_option0: 31, openBlock_option1: 32, CLOSE: 33, OPEN_INVERSE: 34, openInverse_repetition0: 35, openInverse_option0: 36, openInverse_option1: 37, openInverseChain: 38, OPEN_INVERSE_CHAIN: 39, openInverseChain_repetition0: 40, openInverseChain_option0: 41, openInverseChain_option1: 42, inverseAndProgram: 43, INVERSE: 44, inverseChain: 45, inverseChain_option0: 46, OPEN_ENDBLOCK: 47, OPEN: 48, mustache_repetition0: 49, mustache_option0: 50, OPEN_UNESCAPED: 51, mustache_repetition1: 52, mustache_option1: 53, CLOSE_UNESCAPED: 54, OPEN_PARTIAL: 55, partialName: 56, partial_repetition0: 57, partial_option0: 58, openPartialBlock: 59, OPEN_PARTIAL_BLOCK: 60, openPartialBlock_repetition0: 61, openPartialBlock_option0: 62, param: 63, sexpr: 64, OPEN_SEXPR: 65, sexpr_repetition0: 66, sexpr_option0: 67, CLOSE_SEXPR: 68, hash: 69, hash_repetition_plus0: 70, hashSegment: 71, ID: 72, EQUALS: 73, blockParams: 74, OPEN_BLOCK_PARAMS: 75, blockParams_repetition_plus0: 76, CLOSE_BLOCK_PARAMS: 77, path: 78, dataName: 79, STRING: 80, NUMBER: 81, BOOLEAN: 82, UNDEFINED: 83, NULL: 84, DATA: 85, pathSegments: 86, SEP: 87, $accept: 0, $end: 1 },
        terminals_: { 2: "error", 5: "EOF", 14: "COMMENT", 15: "CONTENT", 18: "END_RAW_BLOCK", 19: "OPEN_RAW_BLOCK", 23: "CLOSE_RAW_BLOCK", 29: "OPEN_BLOCK", 33: "CLOSE", 34: "OPEN_INVERSE", 39: "OPEN_INVERSE_CHAIN", 44: "INVERSE", 47: "OPEN_ENDBLOCK", 48: "OPEN", 51: "OPEN_UNESCAPED", 54: "CLOSE_UNESCAPED", 55: "OPEN_PARTIAL", 60: "OPEN_PARTIAL_BLOCK", 65: "OPEN_SEXPR", 68: "CLOSE_SEXPR", 72: "ID", 73: "EQUALS", 75: "OPEN_BLOCK_PARAMS", 77: "CLOSE_BLOCK_PARAMS", 80: "STRING", 81: "NUMBER", 82: "BOOLEAN", 83: "UNDEFINED", 84: "NULL", 85: "DATA", 87: "SEP" },
        productions_: [0, [3, 2], [4, 1], [7, 1], [7, 1], [7, 1], [7, 1], [7, 1], [7, 1], [7, 1], [13, 1], [10, 3], [16, 5], [9, 4], [9, 4], [24, 6], [27, 6], [38, 6], [43, 2], [45, 3], [45, 1], [26, 3], [8, 5], [8, 5], [11, 5], [12, 3], [59, 5], [63, 1], [63, 1], [64, 5], [69, 1], [71, 3], [74, 3], [20, 1], [20, 1], [20, 1], [20, 1], [20, 1], [20, 1], [20, 1], [56, 1], [56, 1], [79, 2], [78, 1], [86, 3], [86, 1], [6, 0], [6, 2], [17, 0], [17, 2], [21, 0], [21, 2], [22, 0], [22, 1], [25, 0], [25, 1], [28, 0], [28, 1], [30, 0], [30, 2], [31, 0], [31, 1], [32, 0], [32, 1], [35, 0], [35, 2], [36, 0], [36, 1], [37, 0], [37, 1], [40, 0], [40, 2], [41, 0], [41, 1], [42, 0], [42, 1], [46, 0], [46, 1], [49, 0], [49, 2], [50, 0], [50, 1], [52, 0], [52, 2], [53, 0], [53, 1], [57, 0], [57, 2], [58, 0], [58, 1], [61, 0], [61, 2], [62, 0], [62, 1], [66, 0], [66, 2], [67, 0], [67, 1], [70, 1], [70, 2], [76, 1], [76, 2]],
        performAction: function(f, d, m, g, b, y, v) {
          var p = y.length - 1;
          switch (b) {
            case 1:
              return y[p - 1];
            case 2:
              this.$ = g.prepareProgram(y[p]);
              break;
            case 3:
              this.$ = y[p];
              break;
            case 4:
              this.$ = y[p];
              break;
            case 5:
              this.$ = y[p];
              break;
            case 6:
              this.$ = y[p];
              break;
            case 7:
              this.$ = y[p];
              break;
            case 8:
              this.$ = y[p];
              break;
            case 9:
              this.$ = {
                type: "CommentStatement",
                value: g.stripComment(y[p]),
                strip: g.stripFlags(y[p], y[p]),
                loc: g.locInfo(this._$)
              };
              break;
            case 10:
              this.$ = {
                type: "ContentStatement",
                original: y[p],
                value: y[p],
                loc: g.locInfo(this._$)
              };
              break;
            case 11:
              this.$ = g.prepareRawBlock(y[p - 2], y[p - 1], y[p], this._$);
              break;
            case 12:
              this.$ = { path: y[p - 3], params: y[p - 2], hash: y[p - 1] };
              break;
            case 13:
              this.$ = g.prepareBlock(y[p - 3], y[p - 2], y[p - 1], y[p], !1, this._$);
              break;
            case 14:
              this.$ = g.prepareBlock(y[p - 3], y[p - 2], y[p - 1], y[p], !0, this._$);
              break;
            case 15:
              this.$ = { open: y[p - 5], path: y[p - 4], params: y[p - 3], hash: y[p - 2], blockParams: y[p - 1], strip: g.stripFlags(y[p - 5], y[p]) };
              break;
            case 16:
              this.$ = { path: y[p - 4], params: y[p - 3], hash: y[p - 2], blockParams: y[p - 1], strip: g.stripFlags(y[p - 5], y[p]) };
              break;
            case 17:
              this.$ = { path: y[p - 4], params: y[p - 3], hash: y[p - 2], blockParams: y[p - 1], strip: g.stripFlags(y[p - 5], y[p]) };
              break;
            case 18:
              this.$ = { strip: g.stripFlags(y[p - 1], y[p - 1]), program: y[p] };
              break;
            case 19:
              var S = g.prepareBlock(y[p - 2], y[p - 1], y[p], y[p], !1, this._$), w = g.prepareProgram([S], y[p - 1].loc);
              w.chained = !0, this.$ = { strip: y[p - 2].strip, program: w, chain: !0 };
              break;
            case 20:
              this.$ = y[p];
              break;
            case 21:
              this.$ = { path: y[p - 1], strip: g.stripFlags(y[p - 2], y[p]) };
              break;
            case 22:
              this.$ = g.prepareMustache(y[p - 3], y[p - 2], y[p - 1], y[p - 4], g.stripFlags(y[p - 4], y[p]), this._$);
              break;
            case 23:
              this.$ = g.prepareMustache(y[p - 3], y[p - 2], y[p - 1], y[p - 4], g.stripFlags(y[p - 4], y[p]), this._$);
              break;
            case 24:
              this.$ = {
                type: "PartialStatement",
                name: y[p - 3],
                params: y[p - 2],
                hash: y[p - 1],
                indent: "",
                strip: g.stripFlags(y[p - 4], y[p]),
                loc: g.locInfo(this._$)
              };
              break;
            case 25:
              this.$ = g.preparePartialBlock(y[p - 2], y[p - 1], y[p], this._$);
              break;
            case 26:
              this.$ = { path: y[p - 3], params: y[p - 2], hash: y[p - 1], strip: g.stripFlags(y[p - 4], y[p]) };
              break;
            case 27:
              this.$ = y[p];
              break;
            case 28:
              this.$ = y[p];
              break;
            case 29:
              this.$ = {
                type: "SubExpression",
                path: y[p - 3],
                params: y[p - 2],
                hash: y[p - 1],
                loc: g.locInfo(this._$)
              };
              break;
            case 30:
              this.$ = { type: "Hash", pairs: y[p], loc: g.locInfo(this._$) };
              break;
            case 31:
              this.$ = { type: "HashPair", key: g.id(y[p - 2]), value: y[p], loc: g.locInfo(this._$) };
              break;
            case 32:
              this.$ = g.id(y[p - 1]);
              break;
            case 33:
              this.$ = y[p];
              break;
            case 34:
              this.$ = y[p];
              break;
            case 35:
              this.$ = { type: "StringLiteral", value: y[p], original: y[p], loc: g.locInfo(this._$) };
              break;
            case 36:
              this.$ = { type: "NumberLiteral", value: Number(y[p]), original: Number(y[p]), loc: g.locInfo(this._$) };
              break;
            case 37:
              this.$ = { type: "BooleanLiteral", value: y[p] === "true", original: y[p] === "true", loc: g.locInfo(this._$) };
              break;
            case 38:
              this.$ = { type: "UndefinedLiteral", original: void 0, value: void 0, loc: g.locInfo(this._$) };
              break;
            case 39:
              this.$ = { type: "NullLiteral", original: null, value: null, loc: g.locInfo(this._$) };
              break;
            case 40:
              this.$ = y[p];
              break;
            case 41:
              this.$ = y[p];
              break;
            case 42:
              this.$ = g.preparePath(!0, y[p], this._$);
              break;
            case 43:
              this.$ = g.preparePath(!1, y[p], this._$);
              break;
            case 44:
              y[p - 2].push({ part: g.id(y[p]), original: y[p], separator: y[p - 1] }), this.$ = y[p - 2];
              break;
            case 45:
              this.$ = [{ part: g.id(y[p]), original: y[p] }];
              break;
            case 46:
              this.$ = [];
              break;
            case 47:
              y[p - 1].push(y[p]);
              break;
            case 48:
              this.$ = [];
              break;
            case 49:
              y[p - 1].push(y[p]);
              break;
            case 50:
              this.$ = [];
              break;
            case 51:
              y[p - 1].push(y[p]);
              break;
            case 58:
              this.$ = [];
              break;
            case 59:
              y[p - 1].push(y[p]);
              break;
            case 64:
              this.$ = [];
              break;
            case 65:
              y[p - 1].push(y[p]);
              break;
            case 70:
              this.$ = [];
              break;
            case 71:
              y[p - 1].push(y[p]);
              break;
            case 78:
              this.$ = [];
              break;
            case 79:
              y[p - 1].push(y[p]);
              break;
            case 82:
              this.$ = [];
              break;
            case 83:
              y[p - 1].push(y[p]);
              break;
            case 86:
              this.$ = [];
              break;
            case 87:
              y[p - 1].push(y[p]);
              break;
            case 90:
              this.$ = [];
              break;
            case 91:
              y[p - 1].push(y[p]);
              break;
            case 94:
              this.$ = [];
              break;
            case 95:
              y[p - 1].push(y[p]);
              break;
            case 98:
              this.$ = [y[p]];
              break;
            case 99:
              y[p - 1].push(y[p]);
              break;
            case 100:
              this.$ = [y[p]];
              break;
            case 101:
              y[p - 1].push(y[p]);
              break;
          }
        },
        table: [{ 3: 1, 4: 2, 5: [2, 46], 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 1: [3] }, { 5: [1, 4] }, { 5: [2, 2], 7: 5, 8: 6, 9: 7, 10: 8, 11: 9, 12: 10, 13: 11, 14: [1, 12], 15: [1, 20], 16: 17, 19: [1, 23], 24: 15, 27: 16, 29: [1, 21], 34: [1, 22], 39: [2, 2], 44: [2, 2], 47: [2, 2], 48: [1, 13], 51: [1, 14], 55: [1, 18], 59: 19, 60: [1, 24] }, { 1: [2, 1] }, { 5: [2, 47], 14: [2, 47], 15: [2, 47], 19: [2, 47], 29: [2, 47], 34: [2, 47], 39: [2, 47], 44: [2, 47], 47: [2, 47], 48: [2, 47], 51: [2, 47], 55: [2, 47], 60: [2, 47] }, { 5: [2, 3], 14: [2, 3], 15: [2, 3], 19: [2, 3], 29: [2, 3], 34: [2, 3], 39: [2, 3], 44: [2, 3], 47: [2, 3], 48: [2, 3], 51: [2, 3], 55: [2, 3], 60: [2, 3] }, { 5: [2, 4], 14: [2, 4], 15: [2, 4], 19: [2, 4], 29: [2, 4], 34: [2, 4], 39: [2, 4], 44: [2, 4], 47: [2, 4], 48: [2, 4], 51: [2, 4], 55: [2, 4], 60: [2, 4] }, { 5: [2, 5], 14: [2, 5], 15: [2, 5], 19: [2, 5], 29: [2, 5], 34: [2, 5], 39: [2, 5], 44: [2, 5], 47: [2, 5], 48: [2, 5], 51: [2, 5], 55: [2, 5], 60: [2, 5] }, { 5: [2, 6], 14: [2, 6], 15: [2, 6], 19: [2, 6], 29: [2, 6], 34: [2, 6], 39: [2, 6], 44: [2, 6], 47: [2, 6], 48: [2, 6], 51: [2, 6], 55: [2, 6], 60: [2, 6] }, { 5: [2, 7], 14: [2, 7], 15: [2, 7], 19: [2, 7], 29: [2, 7], 34: [2, 7], 39: [2, 7], 44: [2, 7], 47: [2, 7], 48: [2, 7], 51: [2, 7], 55: [2, 7], 60: [2, 7] }, { 5: [2, 8], 14: [2, 8], 15: [2, 8], 19: [2, 8], 29: [2, 8], 34: [2, 8], 39: [2, 8], 44: [2, 8], 47: [2, 8], 48: [2, 8], 51: [2, 8], 55: [2, 8], 60: [2, 8] }, { 5: [2, 9], 14: [2, 9], 15: [2, 9], 19: [2, 9], 29: [2, 9], 34: [2, 9], 39: [2, 9], 44: [2, 9], 47: [2, 9], 48: [2, 9], 51: [2, 9], 55: [2, 9], 60: [2, 9] }, { 20: 25, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 36, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 4: 37, 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 39: [2, 46], 44: [2, 46], 47: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 4: 38, 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 44: [2, 46], 47: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 15: [2, 48], 17: 39, 18: [2, 48] }, { 20: 41, 56: 40, 64: 42, 65: [1, 43], 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 4: 44, 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 47: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 5: [2, 10], 14: [2, 10], 15: [2, 10], 18: [2, 10], 19: [2, 10], 29: [2, 10], 34: [2, 10], 39: [2, 10], 44: [2, 10], 47: [2, 10], 48: [2, 10], 51: [2, 10], 55: [2, 10], 60: [2, 10] }, { 20: 45, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 46, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 47, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 41, 56: 48, 64: 42, 65: [1, 43], 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 33: [2, 78], 49: 49, 65: [2, 78], 72: [2, 78], 80: [2, 78], 81: [2, 78], 82: [2, 78], 83: [2, 78], 84: [2, 78], 85: [2, 78] }, { 23: [2, 33], 33: [2, 33], 54: [2, 33], 65: [2, 33], 68: [2, 33], 72: [2, 33], 75: [2, 33], 80: [2, 33], 81: [2, 33], 82: [2, 33], 83: [2, 33], 84: [2, 33], 85: [2, 33] }, { 23: [2, 34], 33: [2, 34], 54: [2, 34], 65: [2, 34], 68: [2, 34], 72: [2, 34], 75: [2, 34], 80: [2, 34], 81: [2, 34], 82: [2, 34], 83: [2, 34], 84: [2, 34], 85: [2, 34] }, { 23: [2, 35], 33: [2, 35], 54: [2, 35], 65: [2, 35], 68: [2, 35], 72: [2, 35], 75: [2, 35], 80: [2, 35], 81: [2, 35], 82: [2, 35], 83: [2, 35], 84: [2, 35], 85: [2, 35] }, { 23: [2, 36], 33: [2, 36], 54: [2, 36], 65: [2, 36], 68: [2, 36], 72: [2, 36], 75: [2, 36], 80: [2, 36], 81: [2, 36], 82: [2, 36], 83: [2, 36], 84: [2, 36], 85: [2, 36] }, { 23: [2, 37], 33: [2, 37], 54: [2, 37], 65: [2, 37], 68: [2, 37], 72: [2, 37], 75: [2, 37], 80: [2, 37], 81: [2, 37], 82: [2, 37], 83: [2, 37], 84: [2, 37], 85: [2, 37] }, { 23: [2, 38], 33: [2, 38], 54: [2, 38], 65: [2, 38], 68: [2, 38], 72: [2, 38], 75: [2, 38], 80: [2, 38], 81: [2, 38], 82: [2, 38], 83: [2, 38], 84: [2, 38], 85: [2, 38] }, { 23: [2, 39], 33: [2, 39], 54: [2, 39], 65: [2, 39], 68: [2, 39], 72: [2, 39], 75: [2, 39], 80: [2, 39], 81: [2, 39], 82: [2, 39], 83: [2, 39], 84: [2, 39], 85: [2, 39] }, { 23: [2, 43], 33: [2, 43], 54: [2, 43], 65: [2, 43], 68: [2, 43], 72: [2, 43], 75: [2, 43], 80: [2, 43], 81: [2, 43], 82: [2, 43], 83: [2, 43], 84: [2, 43], 85: [2, 43], 87: [1, 50] }, { 72: [1, 35], 86: 51 }, { 23: [2, 45], 33: [2, 45], 54: [2, 45], 65: [2, 45], 68: [2, 45], 72: [2, 45], 75: [2, 45], 80: [2, 45], 81: [2, 45], 82: [2, 45], 83: [2, 45], 84: [2, 45], 85: [2, 45], 87: [2, 45] }, { 52: 52, 54: [2, 82], 65: [2, 82], 72: [2, 82], 80: [2, 82], 81: [2, 82], 82: [2, 82], 83: [2, 82], 84: [2, 82], 85: [2, 82] }, { 25: 53, 38: 55, 39: [1, 57], 43: 56, 44: [1, 58], 45: 54, 47: [2, 54] }, { 28: 59, 43: 60, 44: [1, 58], 47: [2, 56] }, { 13: 62, 15: [1, 20], 18: [1, 61] }, { 33: [2, 86], 57: 63, 65: [2, 86], 72: [2, 86], 80: [2, 86], 81: [2, 86], 82: [2, 86], 83: [2, 86], 84: [2, 86], 85: [2, 86] }, { 33: [2, 40], 65: [2, 40], 72: [2, 40], 80: [2, 40], 81: [2, 40], 82: [2, 40], 83: [2, 40], 84: [2, 40], 85: [2, 40] }, { 33: [2, 41], 65: [2, 41], 72: [2, 41], 80: [2, 41], 81: [2, 41], 82: [2, 41], 83: [2, 41], 84: [2, 41], 85: [2, 41] }, { 20: 64, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 26: 65, 47: [1, 66] }, { 30: 67, 33: [2, 58], 65: [2, 58], 72: [2, 58], 75: [2, 58], 80: [2, 58], 81: [2, 58], 82: [2, 58], 83: [2, 58], 84: [2, 58], 85: [2, 58] }, { 33: [2, 64], 35: 68, 65: [2, 64], 72: [2, 64], 75: [2, 64], 80: [2, 64], 81: [2, 64], 82: [2, 64], 83: [2, 64], 84: [2, 64], 85: [2, 64] }, { 21: 69, 23: [2, 50], 65: [2, 50], 72: [2, 50], 80: [2, 50], 81: [2, 50], 82: [2, 50], 83: [2, 50], 84: [2, 50], 85: [2, 50] }, { 33: [2, 90], 61: 70, 65: [2, 90], 72: [2, 90], 80: [2, 90], 81: [2, 90], 82: [2, 90], 83: [2, 90], 84: [2, 90], 85: [2, 90] }, { 20: 74, 33: [2, 80], 50: 71, 63: 72, 64: 75, 65: [1, 43], 69: 73, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 72: [1, 79] }, { 23: [2, 42], 33: [2, 42], 54: [2, 42], 65: [2, 42], 68: [2, 42], 72: [2, 42], 75: [2, 42], 80: [2, 42], 81: [2, 42], 82: [2, 42], 83: [2, 42], 84: [2, 42], 85: [2, 42], 87: [1, 50] }, { 20: 74, 53: 80, 54: [2, 84], 63: 81, 64: 75, 65: [1, 43], 69: 82, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 26: 83, 47: [1, 66] }, { 47: [2, 55] }, { 4: 84, 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 39: [2, 46], 44: [2, 46], 47: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 47: [2, 20] }, { 20: 85, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 4: 86, 6: 3, 14: [2, 46], 15: [2, 46], 19: [2, 46], 29: [2, 46], 34: [2, 46], 47: [2, 46], 48: [2, 46], 51: [2, 46], 55: [2, 46], 60: [2, 46] }, { 26: 87, 47: [1, 66] }, { 47: [2, 57] }, { 5: [2, 11], 14: [2, 11], 15: [2, 11], 19: [2, 11], 29: [2, 11], 34: [2, 11], 39: [2, 11], 44: [2, 11], 47: [2, 11], 48: [2, 11], 51: [2, 11], 55: [2, 11], 60: [2, 11] }, { 15: [2, 49], 18: [2, 49] }, { 20: 74, 33: [2, 88], 58: 88, 63: 89, 64: 75, 65: [1, 43], 69: 90, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 65: [2, 94], 66: 91, 68: [2, 94], 72: [2, 94], 80: [2, 94], 81: [2, 94], 82: [2, 94], 83: [2, 94], 84: [2, 94], 85: [2, 94] }, { 5: [2, 25], 14: [2, 25], 15: [2, 25], 19: [2, 25], 29: [2, 25], 34: [2, 25], 39: [2, 25], 44: [2, 25], 47: [2, 25], 48: [2, 25], 51: [2, 25], 55: [2, 25], 60: [2, 25] }, { 20: 92, 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 74, 31: 93, 33: [2, 60], 63: 94, 64: 75, 65: [1, 43], 69: 95, 70: 76, 71: 77, 72: [1, 78], 75: [2, 60], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 74, 33: [2, 66], 36: 96, 63: 97, 64: 75, 65: [1, 43], 69: 98, 70: 76, 71: 77, 72: [1, 78], 75: [2, 66], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 74, 22: 99, 23: [2, 52], 63: 100, 64: 75, 65: [1, 43], 69: 101, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 20: 74, 33: [2, 92], 62: 102, 63: 103, 64: 75, 65: [1, 43], 69: 104, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 33: [1, 105] }, { 33: [2, 79], 65: [2, 79], 72: [2, 79], 80: [2, 79], 81: [2, 79], 82: [2, 79], 83: [2, 79], 84: [2, 79], 85: [2, 79] }, { 33: [2, 81] }, { 23: [2, 27], 33: [2, 27], 54: [2, 27], 65: [2, 27], 68: [2, 27], 72: [2, 27], 75: [2, 27], 80: [2, 27], 81: [2, 27], 82: [2, 27], 83: [2, 27], 84: [2, 27], 85: [2, 27] }, { 23: [2, 28], 33: [2, 28], 54: [2, 28], 65: [2, 28], 68: [2, 28], 72: [2, 28], 75: [2, 28], 80: [2, 28], 81: [2, 28], 82: [2, 28], 83: [2, 28], 84: [2, 28], 85: [2, 28] }, { 23: [2, 30], 33: [2, 30], 54: [2, 30], 68: [2, 30], 71: 106, 72: [1, 107], 75: [2, 30] }, { 23: [2, 98], 33: [2, 98], 54: [2, 98], 68: [2, 98], 72: [2, 98], 75: [2, 98] }, { 23: [2, 45], 33: [2, 45], 54: [2, 45], 65: [2, 45], 68: [2, 45], 72: [2, 45], 73: [1, 108], 75: [2, 45], 80: [2, 45], 81: [2, 45], 82: [2, 45], 83: [2, 45], 84: [2, 45], 85: [2, 45], 87: [2, 45] }, { 23: [2, 44], 33: [2, 44], 54: [2, 44], 65: [2, 44], 68: [2, 44], 72: [2, 44], 75: [2, 44], 80: [2, 44], 81: [2, 44], 82: [2, 44], 83: [2, 44], 84: [2, 44], 85: [2, 44], 87: [2, 44] }, { 54: [1, 109] }, { 54: [2, 83], 65: [2, 83], 72: [2, 83], 80: [2, 83], 81: [2, 83], 82: [2, 83], 83: [2, 83], 84: [2, 83], 85: [2, 83] }, { 54: [2, 85] }, { 5: [2, 13], 14: [2, 13], 15: [2, 13], 19: [2, 13], 29: [2, 13], 34: [2, 13], 39: [2, 13], 44: [2, 13], 47: [2, 13], 48: [2, 13], 51: [2, 13], 55: [2, 13], 60: [2, 13] }, { 38: 55, 39: [1, 57], 43: 56, 44: [1, 58], 45: 111, 46: 110, 47: [2, 76] }, { 33: [2, 70], 40: 112, 65: [2, 70], 72: [2, 70], 75: [2, 70], 80: [2, 70], 81: [2, 70], 82: [2, 70], 83: [2, 70], 84: [2, 70], 85: [2, 70] }, { 47: [2, 18] }, { 5: [2, 14], 14: [2, 14], 15: [2, 14], 19: [2, 14], 29: [2, 14], 34: [2, 14], 39: [2, 14], 44: [2, 14], 47: [2, 14], 48: [2, 14], 51: [2, 14], 55: [2, 14], 60: [2, 14] }, { 33: [1, 113] }, { 33: [2, 87], 65: [2, 87], 72: [2, 87], 80: [2, 87], 81: [2, 87], 82: [2, 87], 83: [2, 87], 84: [2, 87], 85: [2, 87] }, { 33: [2, 89] }, { 20: 74, 63: 115, 64: 75, 65: [1, 43], 67: 114, 68: [2, 96], 69: 116, 70: 76, 71: 77, 72: [1, 78], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 33: [1, 117] }, { 32: 118, 33: [2, 62], 74: 119, 75: [1, 120] }, { 33: [2, 59], 65: [2, 59], 72: [2, 59], 75: [2, 59], 80: [2, 59], 81: [2, 59], 82: [2, 59], 83: [2, 59], 84: [2, 59], 85: [2, 59] }, { 33: [2, 61], 75: [2, 61] }, { 33: [2, 68], 37: 121, 74: 122, 75: [1, 120] }, { 33: [2, 65], 65: [2, 65], 72: [2, 65], 75: [2, 65], 80: [2, 65], 81: [2, 65], 82: [2, 65], 83: [2, 65], 84: [2, 65], 85: [2, 65] }, { 33: [2, 67], 75: [2, 67] }, { 23: [1, 123] }, { 23: [2, 51], 65: [2, 51], 72: [2, 51], 80: [2, 51], 81: [2, 51], 82: [2, 51], 83: [2, 51], 84: [2, 51], 85: [2, 51] }, { 23: [2, 53] }, { 33: [1, 124] }, { 33: [2, 91], 65: [2, 91], 72: [2, 91], 80: [2, 91], 81: [2, 91], 82: [2, 91], 83: [2, 91], 84: [2, 91], 85: [2, 91] }, { 33: [2, 93] }, { 5: [2, 22], 14: [2, 22], 15: [2, 22], 19: [2, 22], 29: [2, 22], 34: [2, 22], 39: [2, 22], 44: [2, 22], 47: [2, 22], 48: [2, 22], 51: [2, 22], 55: [2, 22], 60: [2, 22] }, { 23: [2, 99], 33: [2, 99], 54: [2, 99], 68: [2, 99], 72: [2, 99], 75: [2, 99] }, { 73: [1, 108] }, { 20: 74, 63: 125, 64: 75, 65: [1, 43], 72: [1, 35], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 5: [2, 23], 14: [2, 23], 15: [2, 23], 19: [2, 23], 29: [2, 23], 34: [2, 23], 39: [2, 23], 44: [2, 23], 47: [2, 23], 48: [2, 23], 51: [2, 23], 55: [2, 23], 60: [2, 23] }, { 47: [2, 19] }, { 47: [2, 77] }, { 20: 74, 33: [2, 72], 41: 126, 63: 127, 64: 75, 65: [1, 43], 69: 128, 70: 76, 71: 77, 72: [1, 78], 75: [2, 72], 78: 26, 79: 27, 80: [1, 28], 81: [1, 29], 82: [1, 30], 83: [1, 31], 84: [1, 32], 85: [1, 34], 86: 33 }, { 5: [2, 24], 14: [2, 24], 15: [2, 24], 19: [2, 24], 29: [2, 24], 34: [2, 24], 39: [2, 24], 44: [2, 24], 47: [2, 24], 48: [2, 24], 51: [2, 24], 55: [2, 24], 60: [2, 24] }, { 68: [1, 129] }, { 65: [2, 95], 68: [2, 95], 72: [2, 95], 80: [2, 95], 81: [2, 95], 82: [2, 95], 83: [2, 95], 84: [2, 95], 85: [2, 95] }, { 68: [2, 97] }, { 5: [2, 21], 14: [2, 21], 15: [2, 21], 19: [2, 21], 29: [2, 21], 34: [2, 21], 39: [2, 21], 44: [2, 21], 47: [2, 21], 48: [2, 21], 51: [2, 21], 55: [2, 21], 60: [2, 21] }, { 33: [1, 130] }, { 33: [2, 63] }, { 72: [1, 132], 76: 131 }, { 33: [1, 133] }, { 33: [2, 69] }, { 15: [2, 12], 18: [2, 12] }, { 14: [2, 26], 15: [2, 26], 19: [2, 26], 29: [2, 26], 34: [2, 26], 47: [2, 26], 48: [2, 26], 51: [2, 26], 55: [2, 26], 60: [2, 26] }, { 23: [2, 31], 33: [2, 31], 54: [2, 31], 68: [2, 31], 72: [2, 31], 75: [2, 31] }, { 33: [2, 74], 42: 134, 74: 135, 75: [1, 120] }, { 33: [2, 71], 65: [2, 71], 72: [2, 71], 75: [2, 71], 80: [2, 71], 81: [2, 71], 82: [2, 71], 83: [2, 71], 84: [2, 71], 85: [2, 71] }, { 33: [2, 73], 75: [2, 73] }, { 23: [2, 29], 33: [2, 29], 54: [2, 29], 65: [2, 29], 68: [2, 29], 72: [2, 29], 75: [2, 29], 80: [2, 29], 81: [2, 29], 82: [2, 29], 83: [2, 29], 84: [2, 29], 85: [2, 29] }, { 14: [2, 15], 15: [2, 15], 19: [2, 15], 29: [2, 15], 34: [2, 15], 39: [2, 15], 44: [2, 15], 47: [2, 15], 48: [2, 15], 51: [2, 15], 55: [2, 15], 60: [2, 15] }, { 72: [1, 137], 77: [1, 136] }, { 72: [2, 100], 77: [2, 100] }, { 14: [2, 16], 15: [2, 16], 19: [2, 16], 29: [2, 16], 34: [2, 16], 44: [2, 16], 47: [2, 16], 48: [2, 16], 51: [2, 16], 55: [2, 16], 60: [2, 16] }, { 33: [1, 138] }, { 33: [2, 75] }, { 33: [2, 32] }, { 72: [2, 101], 77: [2, 101] }, { 14: [2, 17], 15: [2, 17], 19: [2, 17], 29: [2, 17], 34: [2, 17], 39: [2, 17], 44: [2, 17], 47: [2, 17], 48: [2, 17], 51: [2, 17], 55: [2, 17], 60: [2, 17] }],
        defaultActions: { 4: [2, 1], 54: [2, 55], 56: [2, 20], 60: [2, 57], 73: [2, 81], 82: [2, 85], 86: [2, 18], 90: [2, 89], 101: [2, 53], 104: [2, 93], 110: [2, 19], 111: [2, 77], 116: [2, 97], 119: [2, 63], 122: [2, 69], 135: [2, 75], 136: [2, 32] },
        parseError: function(f, d) {
          throw new Error(f);
        },
        parse: function(f) {
          var d = this, m = [0], g = [null], b = [], y = this.table, v = "", p = 0, S = 0;
          this.lexer.setInput(f), this.lexer.yy = this.yy, this.yy.lexer = this.lexer, this.yy.parser = this, typeof this.lexer.yylloc > "u" && (this.lexer.yylloc = {});
          var w = this.lexer.yylloc;
          b.push(w);
          var T = this.lexer.options && this.lexer.options.ranges;
          typeof this.yy.parseError == "function" && (this.parseError = this.yy.parseError);
          function A() {
            var de;
            return de = d.lexer.lex() || 1, typeof de != "number" && (de = d.symbols_[de] || de), de;
          }
          for (var D, E, N, k, M = {}, P, Q, L, G; ; ) {
            if (E = m[m.length - 1], this.defaultActions[E] ? N = this.defaultActions[E] : ((D === null || typeof D > "u") && (D = A()), N = y[E] && y[E][D]), typeof N > "u" || !N.length || !N[0]) {
              var X = "";
              {
                G = [];
                for (P in y[E]) this.terminals_[P] && P > 2 && G.push("'" + this.terminals_[P] + "'");
                this.lexer.showPosition ? X = "Parse error on line " + (p + 1) + `:
` + this.lexer.showPosition() + `
Expecting ` + G.join(", ") + ", got '" + (this.terminals_[D] || D) + "'" : X = "Parse error on line " + (p + 1) + ": Unexpected " + (D == 1 ? "end of input" : "'" + (this.terminals_[D] || D) + "'"), this.parseError(X, { text: this.lexer.match, token: this.terminals_[D] || D, line: this.lexer.yylineno, loc: w, expected: G });
              }
            }
            if (N[0] instanceof Array && N.length > 1)
              throw new Error("Parse Error: multiple actions possible at state: " + E + ", token: " + D);
            switch (N[0]) {
              case 1:
                m.push(D), g.push(this.lexer.yytext), b.push(this.lexer.yylloc), m.push(N[1]), D = null, S = this.lexer.yyleng, v = this.lexer.yytext, p = this.lexer.yylineno, w = this.lexer.yylloc;
                break;
              case 2:
                if (Q = this.productions_[N[1]][1], M.$ = g[g.length - Q], M._$ = { first_line: b[b.length - (Q || 1)].first_line, last_line: b[b.length - 1].last_line, first_column: b[b.length - (Q || 1)].first_column, last_column: b[b.length - 1].last_column }, T && (M._$.range = [b[b.length - (Q || 1)].range[0], b[b.length - 1].range[1]]), k = this.performAction.call(M, v, S, p, this.yy, N[1], g, b), typeof k < "u")
                  return k;
                Q && (m = m.slice(0, -1 * Q * 2), g = g.slice(0, -1 * Q), b = b.slice(0, -1 * Q)), m.push(this.productions_[N[1]][0]), g.push(M.$), b.push(M._$), L = y[m[m.length - 2]][m[m.length - 1]], m.push(L);
                break;
              case 3:
                return !0;
            }
          }
          return !0;
        }
      }, o = (function() {
        var c = {
          EOF: 1,
          parseError: function(d, m) {
            if (this.yy.parser)
              this.yy.parser.parseError(d, m);
            else
              throw new Error(d);
          },
          setInput: function(d) {
            return this._input = d, this._more = this._less = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = { first_line: 1, first_column: 0, last_line: 1, last_column: 0 }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
          },
          input: function() {
            var d = this._input[0];
            this.yytext += d, this.yyleng++, this.offset++, this.match += d, this.matched += d;
            var m = d.match(/(?:\r\n?|\n).*/g);
            return m ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), d;
          },
          unput: function(d) {
            var m = d.length, g = d.split(/(?:\r\n?|\n)/g);
            this._input = d + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - m - 1), this.offset -= m;
            var b = this.match.split(/(?:\r\n?|\n)/g);
            this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), g.length - 1 && (this.yylineno -= g.length - 1);
            var y = this.yylloc.range;
            return this.yylloc = {
              first_line: this.yylloc.first_line,
              last_line: this.yylineno + 1,
              first_column: this.yylloc.first_column,
              last_column: g ? (g.length === b.length ? this.yylloc.first_column : 0) + b[b.length - g.length].length - g[0].length : this.yylloc.first_column - m
            }, this.options.ranges && (this.yylloc.range = [y[0], y[0] + this.yyleng - m]), this;
          },
          more: function() {
            return this._more = !0, this;
          },
          less: function(d) {
            this.unput(this.match.slice(d));
          },
          pastInput: function() {
            var d = this.matched.substr(0, this.matched.length - this.match.length);
            return (d.length > 20 ? "..." : "") + d.substr(-20).replace(/\n/g, "");
          },
          upcomingInput: function() {
            var d = this.match;
            return d.length < 20 && (d += this._input.substr(0, 20 - d.length)), (d.substr(0, 20) + (d.length > 20 ? "..." : "")).replace(/\n/g, "");
          },
          showPosition: function() {
            var d = this.pastInput(), m = new Array(d.length + 1).join("-");
            return d + this.upcomingInput() + `
` + m + "^";
          },
          next: function() {
            if (this.done)
              return this.EOF;
            this._input || (this.done = !0);
            var d, m, g, b, y;
            this._more || (this.yytext = "", this.match = "");
            for (var v = this._currentRules(), p = 0; p < v.length && (g = this._input.match(this.rules[v[p]]), !(g && (!m || g[0].length > m[0].length) && (m = g, b = p, !this.options.flex))); p++)
              ;
            return m ? (y = m[0].match(/(?:\r\n?|\n).*/g), y && (this.yylineno += y.length), this.yylloc = {
              first_line: this.yylloc.last_line,
              last_line: this.yylineno + 1,
              first_column: this.yylloc.last_column,
              last_column: y ? y[y.length - 1].length - y[y.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + m[0].length
            }, this.yytext += m[0], this.match += m[0], this.matches = m, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._input = this._input.slice(m[0].length), this.matched += m[0], d = this.performAction.call(this, this.yy, this, v[b], this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), d || void 0) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), { text: "", token: null, line: this.yylineno });
          },
          lex: function() {
            var d = this.next();
            return typeof d < "u" ? d : this.lex();
          },
          begin: function(d) {
            this.conditionStack.push(d);
          },
          popState: function() {
            return this.conditionStack.pop();
          },
          _currentRules: function() {
            return this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules;
          },
          topState: function() {
            return this.conditionStack[this.conditionStack.length - 2];
          },
          pushState: function(d) {
            this.begin(d);
          }
        };
        return c.options = {}, c.performAction = function(d, m, g, b) {
          function y(v, p) {
            return m.yytext = m.yytext.substring(v, m.yyleng - p + v);
          }
          switch (g) {
            case 0:
              if (m.yytext.slice(-2) === "\\\\" ? (y(0, 1), this.begin("mu")) : m.yytext.slice(-1) === "\\" ? (y(0, 1), this.begin("emu")) : this.begin("mu"), m.yytext) return 15;
              break;
            case 1:
              return 15;
            case 2:
              return this.popState(), 15;
            case 3:
              return this.begin("raw"), 15;
            case 4:
              return this.popState(), this.conditionStack[this.conditionStack.length - 1] === "raw" ? 15 : (y(5, 9), "END_RAW_BLOCK");
            case 5:
              return 15;
            case 6:
              return this.popState(), 14;
            case 7:
              return 65;
            case 8:
              return 68;
            case 9:
              return 19;
            case 10:
              return this.popState(), this.begin("raw"), 23;
            case 11:
              return 55;
            case 12:
              return 60;
            case 13:
              return 29;
            case 14:
              return 47;
            case 15:
              return this.popState(), 44;
            case 16:
              return this.popState(), 44;
            case 17:
              return 34;
            case 18:
              return 39;
            case 19:
              return 51;
            case 20:
              return 48;
            case 21:
              this.unput(m.yytext), this.popState(), this.begin("com");
              break;
            case 22:
              return this.popState(), 14;
            case 23:
              return 48;
            case 24:
              return 73;
            case 25:
              return 72;
            case 26:
              return 72;
            case 27:
              return 87;
            case 28:
              break;
            case 29:
              return this.popState(), 54;
            case 30:
              return this.popState(), 33;
            case 31:
              return m.yytext = y(1, 2).replace(/\\"/g, '"'), 80;
            case 32:
              return m.yytext = y(1, 2).replace(/\\'/g, "'"), 80;
            case 33:
              return 85;
            case 34:
              return 82;
            case 35:
              return 82;
            case 36:
              return 83;
            case 37:
              return 84;
            case 38:
              return 81;
            case 39:
              return 75;
            case 40:
              return 77;
            case 41:
              return 72;
            case 42:
              return m.yytext = m.yytext.replace(/\\([\\\]])/g, "$1"), 72;
            case 43:
              return "INVALID";
            case 44:
              return 5;
          }
        }, c.rules = [/^(?:[^\x00]*?(?=(\{\{)))/, /^(?:[^\x00]+)/, /^(?:[^\x00]{2,}?(?=(\{\{|\\\{\{|\\\\\{\{|$)))/, /^(?:\{\{\{\{(?=[^/]))/, /^(?:\{\{\{\{\/[^\s!"#%-,\.\/;->@\[-\^`\{-~]+(?=[=}\s\/.])\}\}\}\})/, /^(?:[^\x00]+?(?=(\{\{\{\{)))/, /^(?:[\s\S]*?--(~)?\}\})/, /^(?:\()/, /^(?:\))/, /^(?:\{\{\{\{)/, /^(?:\}\}\}\})/, /^(?:\{\{(~)?>)/, /^(?:\{\{(~)?#>)/, /^(?:\{\{(~)?#\*?)/, /^(?:\{\{(~)?\/)/, /^(?:\{\{(~)?\^\s*(~)?\}\})/, /^(?:\{\{(~)?\s*else\s*(~)?\}\})/, /^(?:\{\{(~)?\^)/, /^(?:\{\{(~)?\s*else\b)/, /^(?:\{\{(~)?\{)/, /^(?:\{\{(~)?&)/, /^(?:\{\{(~)?!--)/, /^(?:\{\{(~)?![\s\S]*?\}\})/, /^(?:\{\{(~)?\*?)/, /^(?:=)/, /^(?:\.\.)/, /^(?:\.(?=([=~}\s\/.)|])))/, /^(?:[\/.])/, /^(?:\s+)/, /^(?:\}(~)?\}\})/, /^(?:(~)?\}\})/, /^(?:"(\\["]|[^"])*")/, /^(?:'(\\[']|[^'])*')/, /^(?:@)/, /^(?:true(?=([~}\s)])))/, /^(?:false(?=([~}\s)])))/, /^(?:undefined(?=([~}\s)])))/, /^(?:null(?=([~}\s)])))/, /^(?:-?[0-9]+(?:\.[0-9]+)?(?=([~}\s)])))/, /^(?:as\s+\|)/, /^(?:\|)/, /^(?:([^\s!"#%-,\.\/;->@\[-\^`\{-~]+(?=([=~}\s\/.)|]))))/, /^(?:\[(\\\]|[^\]])*\])/, /^(?:.)/, /^(?:$)/], c.conditions = { mu: { rules: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44], inclusive: !1 }, emu: { rules: [2], inclusive: !1 }, com: { rules: [6], inclusive: !1 }, raw: { rules: [3, 4, 5], inclusive: !1 }, INITIAL: { rules: [0, 1, 44], inclusive: !0 } }, c;
      })();
      i.lexer = o;
      function u() {
        this.yy = {};
      }
      return u.prototype = i, i.Parser = u, new u();
    })();
    n.default = a, e.exports = n.default;
  })(qu, qu.exports)), qu.exports;
}
var Zu = { exports: {} }, Gu = { exports: {} }, M0;
function T_() {
  return M0 || (M0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(m) {
      return m && m.__esModule ? m : { default: m };
    }
    var i = ur(), o = a(i);
    function u() {
      this.parents = [];
    }
    u.prototype = {
      constructor: u,
      mutating: !1,
      // Visits a given value. If mutating, will replace the value if necessary.
      acceptKey: function(g, b) {
        var y = this.accept(g[b]);
        if (this.mutating) {
          if (y && !u.prototype[y.type])
            throw new o.default('Unexpected node type "' + y.type + '" found when accepting ' + b + " on " + g.type);
          g[b] = y;
        }
      },
      // Performs an accept operation with added sanity check to ensure
      // required keys are not removed.
      acceptRequired: function(g, b) {
        if (this.acceptKey(g, b), !g[b])
          throw new o.default(g.type + " requires " + b);
      },
      // Traverses a given array. If mutating, empty respnses will be removed
      // for child elements.
      acceptArray: function(g) {
        for (var b = 0, y = g.length; b < y; b++)
          this.acceptKey(g, b), g[b] || (g.splice(b, 1), b--, y--);
      },
      accept: function(g) {
        if (g) {
          if (!this[g.type])
            throw new o.default("Unknown type: " + g.type, g);
          this.current && this.parents.unshift(this.current), this.current = g;
          var b = this[g.type](g);
          if (this.current = this.parents.shift(), !this.mutating || b)
            return b;
          if (b !== !1)
            return g;
        }
      },
      Program: function(g) {
        this.acceptArray(g.body);
      },
      MustacheStatement: c,
      Decorator: c,
      BlockStatement: f,
      DecoratorBlock: f,
      PartialStatement: d,
      PartialBlockStatement: function(g) {
        d.call(this, g), this.acceptKey(g, "program");
      },
      ContentStatement: function() {
      },
      CommentStatement: function() {
      },
      SubExpression: c,
      PathExpression: function() {
      },
      StringLiteral: function() {
      },
      NumberLiteral: function() {
      },
      BooleanLiteral: function() {
      },
      UndefinedLiteral: function() {
      },
      NullLiteral: function() {
      },
      Hash: function(g) {
        this.acceptArray(g.pairs);
      },
      HashPair: function(g) {
        this.acceptRequired(g, "value");
      }
    };
    function c(m) {
      this.acceptRequired(m, "path"), this.acceptArray(m.params), this.acceptKey(m, "hash");
    }
    function f(m) {
      c.call(this, m), this.acceptKey(m, "program"), this.acceptKey(m, "inverse");
    }
    function d(m) {
      this.acceptRequired(m, "name"), this.acceptArray(m.params), this.acceptKey(m, "hash");
    }
    n.default = u, e.exports = n.default;
  })(Gu, Gu.exports)), Gu.exports;
}
var j0;
function DC() {
  return j0 || (j0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(g) {
      return g && g.__esModule ? g : { default: g };
    }
    var i = T_(), o = a(i);
    function u() {
      var g = arguments.length <= 0 || arguments[0] === void 0 ? {} : arguments[0];
      this.options = g;
    }
    u.prototype = new o.default(), u.prototype.Program = function(g) {
      var b = !this.options.ignoreStandalone, y = !this.isRootSeen;
      this.isRootSeen = !0;
      for (var v = g.body, p = 0, S = v.length; p < S; p++) {
        var w = v[p], T = this.accept(w);
        if (T) {
          var A = c(v, p, y), D = f(v, p, y), E = T.openStandalone && A, N = T.closeStandalone && D, k = T.inlineStandalone && A && D;
          T.close && d(v, p, !0), T.open && m(v, p, !0), b && k && (d(v, p), m(v, p) && w.type === "PartialStatement" && (w.indent = /([ \t]+$)/.exec(v[p - 1].original)[1])), b && E && (d((w.program || w.inverse).body), m(v, p)), b && N && (d(v, p), m((w.inverse || w.program).body));
        }
      }
      return g;
    }, u.prototype.BlockStatement = u.prototype.DecoratorBlock = u.prototype.PartialBlockStatement = function(g) {
      this.accept(g.program), this.accept(g.inverse);
      var b = g.program || g.inverse, y = g.program && g.inverse, v = y, p = y;
      if (y && y.chained)
        for (v = y.body[0].program; p.chained; )
          p = p.body[p.body.length - 1].program;
      var S = {
        open: g.openStrip.open,
        close: g.closeStrip.close,
        // Determine the standalone candiacy. Basically flag our content as being possibly standalone
        // so our parent can determine if we actually are standalone
        openStandalone: f(b.body),
        closeStandalone: c((v || b).body)
      };
      if (g.openStrip.close && d(b.body, null, !0), y) {
        var w = g.inverseStrip;
        w.open && m(b.body, null, !0), w.close && d(v.body, null, !0), g.closeStrip.open && m(p.body, null, !0), !this.options.ignoreStandalone && c(b.body) && f(v.body) && (m(b.body), d(v.body));
      } else g.closeStrip.open && m(b.body, null, !0);
      return S;
    }, u.prototype.Decorator = u.prototype.MustacheStatement = function(g) {
      return g.strip;
    }, u.prototype.PartialStatement = u.prototype.CommentStatement = function(g) {
      var b = g.strip || {};
      return {
        inlineStandalone: !0,
        open: b.open,
        close: b.close
      };
    };
    function c(g, b, y) {
      b === void 0 && (b = g.length);
      var v = g[b - 1], p = g[b - 2];
      if (!v)
        return y;
      if (v.type === "ContentStatement")
        return (p || !y ? /\r?\n\s*?$/ : /(^|\r?\n)\s*?$/).test(v.original);
    }
    function f(g, b, y) {
      b === void 0 && (b = -1);
      var v = g[b + 1], p = g[b + 2];
      if (!v)
        return y;
      if (v.type === "ContentStatement")
        return (p || !y ? /^\s*?\r?\n/ : /^\s*?(\r?\n|$)/).test(v.original);
    }
    function d(g, b, y) {
      var v = g[b == null ? 0 : b + 1];
      if (!(!v || v.type !== "ContentStatement" || !y && v.rightStripped)) {
        var p = v.value;
        v.value = v.value.replace(y ? /^\s+/ : /^[ \t]*\r?\n?/, ""), v.rightStripped = v.value !== p;
      }
    }
    function m(g, b, y) {
      var v = g[b == null ? g.length - 1 : b - 1];
      if (!(!v || v.type !== "ContentStatement" || !y && v.leftStripped)) {
        var p = v.value;
        return v.value = v.value.replace(y ? /\s+$/ : /[ \t]+$/, ""), v.leftStripped = v.value !== p, v.leftStripped;
      }
    }
    n.default = u, e.exports = n.default;
  })(Zu, Zu.exports)), Zu.exports;
}
var Dn = {}, R0;
function kC() {
  if (R0) return Dn;
  R0 = 1, Dn.__esModule = !0, Dn.SourceLocation = o, Dn.id = u, Dn.stripFlags = c, Dn.stripComment = f, Dn.preparePath = d, Dn.prepareMustache = m, Dn.prepareRawBlock = g, Dn.prepareBlock = b, Dn.prepareProgram = y, Dn.preparePartialBlock = v;
  function e(p) {
    return p && p.__esModule ? p : { default: p };
  }
  var n = ur(), a = e(n);
  function i(p, S) {
    if (S = S.path ? S.path.original : S, p.path.original !== S) {
      var w = { loc: p.path.loc };
      throw new a.default(p.path.original + " doesn't match " + S, w);
    }
  }
  function o(p, S) {
    this.source = p, this.start = {
      line: S.first_line,
      column: S.first_column
    }, this.end = {
      line: S.last_line,
      column: S.last_column
    };
  }
  function u(p) {
    return /^\[.*\]$/.test(p) ? p.substring(1, p.length - 1) : p;
  }
  function c(p, S) {
    return {
      open: p.charAt(2) === "~",
      close: S.charAt(S.length - 3) === "~"
    };
  }
  function f(p) {
    return p.replace(/^\{\{~?!-?-?/, "").replace(/-?-?~?\}\}$/, "");
  }
  function d(p, S, w) {
    w = this.locInfo(w);
    for (var T = p ? "@" : "", A = [], D = 0, E = 0, N = S.length; E < N; E++) {
      var k = S[E].part, M = S[E].original !== k;
      if (T += (S[E].separator || "") + k, !M && (k === ".." || k === "." || k === "this")) {
        if (A.length > 0)
          throw new a.default("Invalid path: " + T, { loc: w });
        k === ".." && D++;
      } else
        A.push(k);
    }
    return {
      type: "PathExpression",
      data: p,
      depth: D,
      parts: A,
      original: T,
      loc: w
    };
  }
  function m(p, S, w, T, A, D) {
    var E = T.charAt(3) || T.charAt(2), N = E !== "{" && E !== "&", k = /\*/.test(T);
    return {
      type: k ? "Decorator" : "MustacheStatement",
      path: p,
      params: S,
      hash: w,
      escaped: N,
      strip: A,
      loc: this.locInfo(D)
    };
  }
  function g(p, S, w, T) {
    i(p, w), T = this.locInfo(T);
    var A = {
      type: "Program",
      body: S,
      strip: {},
      loc: T
    };
    return {
      type: "BlockStatement",
      path: p.path,
      params: p.params,
      hash: p.hash,
      program: A,
      openStrip: {},
      inverseStrip: {},
      closeStrip: {},
      loc: T
    };
  }
  function b(p, S, w, T, A, D) {
    T && T.path && i(p, T);
    var E = /\*/.test(p.open);
    S.blockParams = p.blockParams;
    var N = void 0, k = void 0;
    if (w) {
      if (E)
        throw new a.default("Unexpected inverse block on decorator", w);
      w.chain && (w.program.body[0].closeStrip = T.strip), k = w.strip, N = w.program;
    }
    return A && (A = N, N = S, S = A), {
      type: E ? "DecoratorBlock" : "BlockStatement",
      path: p.path,
      params: p.params,
      hash: p.hash,
      program: S,
      inverse: N,
      openStrip: p.strip,
      inverseStrip: k,
      closeStrip: T && T.strip,
      loc: this.locInfo(D)
    };
  }
  function y(p, S) {
    if (!S && p.length) {
      var w = p[0].loc, T = p[p.length - 1].loc;
      w && T && (S = {
        source: w.source,
        start: {
          line: w.start.line,
          column: w.start.column
        },
        end: {
          line: T.end.line,
          column: T.end.column
        }
      });
    }
    return {
      type: "Program",
      body: p,
      strip: {},
      loc: S
    };
  }
  function v(p, S, w, T) {
    return i(p, w), {
      type: "PartialBlockStatement",
      name: p.path,
      params: p.params,
      hash: p.hash,
      program: S,
      openStrip: p.strip,
      closeStrip: w && w.strip,
      loc: this.locInfo(T)
    };
  }
  return Dn;
}
var z0;
function MC() {
  if (z0) return rs;
  z0 = 1, rs.__esModule = !0, rs.parseWithoutProcessing = g, rs.parse = b;
  function e(y) {
    if (y && y.__esModule)
      return y;
    var v = {};
    if (y != null)
      for (var p in y)
        Object.prototype.hasOwnProperty.call(y, p) && (v[p] = y[p]);
    return v.default = y, v;
  }
  function n(y) {
    return y && y.__esModule ? y : { default: y };
  }
  var a = OC(), i = n(a), o = DC(), u = n(o), c = kC(), f = e(c), d = Sn();
  rs.parser = i.default;
  var m = {};
  d.extend(m, f);
  function g(y, v) {
    if (y.type === "Program")
      return y;
    i.default.yy = m, m.locInfo = function(S) {
      return new m.SourceLocation(v && v.srcName, S);
    };
    var p = i.default.parse(y);
    return p;
  }
  function b(y, v) {
    var p = g(y, v), S = new u.default(v);
    return S.accept(p);
  }
  return rs;
}
var as = {}, L0;
function jC() {
  if (L0) return as;
  L0 = 1, as.__esModule = !0, as.Compiler = f, as.precompile = d, as.compile = m;
  function e(y) {
    return y && y.__esModule ? y : { default: y };
  }
  var n = ur(), a = e(n), i = Sn(), o = N_(), u = e(o), c = [].slice;
  function f() {
  }
  f.prototype = {
    compiler: f,
    equals: function(v) {
      var p = this.opcodes.length;
      if (v.opcodes.length !== p)
        return !1;
      for (var S = 0; S < p; S++) {
        var w = this.opcodes[S], T = v.opcodes[S];
        if (w.opcode !== T.opcode || !g(w.args, T.args))
          return !1;
      }
      p = this.children.length;
      for (var S = 0; S < p; S++)
        if (!this.children[S].equals(v.children[S]))
          return !1;
      return !0;
    },
    guid: 0,
    compile: function(v, p) {
      return this.sourceNode = [], this.opcodes = [], this.children = [], this.options = p, this.stringParams = p.stringParams, this.trackIds = p.trackIds, p.blockParams = p.blockParams || [], p.knownHelpers = i.extend(/* @__PURE__ */ Object.create(null), {
        helperMissing: !0,
        blockHelperMissing: !0,
        each: !0,
        if: !0,
        unless: !0,
        with: !0,
        log: !0,
        lookup: !0
      }, p.knownHelpers), this.accept(v);
    },
    compileProgram: function(v) {
      var p = new this.compiler(), S = p.compile(v, this.options), w = this.guid++;
      return this.usePartial = this.usePartial || S.usePartial, this.children[w] = S, this.useDepths = this.useDepths || S.useDepths, w;
    },
    accept: function(v) {
      if (!this[v.type])
        throw new a.default("Unknown type: " + v.type, v);
      this.sourceNode.unshift(v);
      var p = this[v.type](v);
      return this.sourceNode.shift(), p;
    },
    Program: function(v) {
      this.options.blockParams.unshift(v.blockParams);
      for (var p = v.body, S = p.length, w = 0; w < S; w++)
        this.accept(p[w]);
      return this.options.blockParams.shift(), this.isSimple = S === 1, this.blockParams = v.blockParams ? v.blockParams.length : 0, this;
    },
    BlockStatement: function(v) {
      b(v);
      var p = v.program, S = v.inverse;
      p = p && this.compileProgram(p), S = S && this.compileProgram(S);
      var w = this.classifySexpr(v);
      w === "helper" ? this.helperSexpr(v, p, S) : w === "simple" ? (this.simpleSexpr(v), this.opcode("pushProgram", p), this.opcode("pushProgram", S), this.opcode("emptyHash"), this.opcode("blockValue", v.path.original)) : (this.ambiguousSexpr(v, p, S), this.opcode("pushProgram", p), this.opcode("pushProgram", S), this.opcode("emptyHash"), this.opcode("ambiguousBlockValue")), this.opcode("append");
    },
    DecoratorBlock: function(v) {
      var p = v.program && this.compileProgram(v.program), S = this.setupFullMustacheParams(v, p, void 0), w = v.path;
      this.useDecorators = !0, this.opcode("registerDecorator", S.length, w.original);
    },
    PartialStatement: function(v) {
      this.usePartial = !0;
      var p = v.program;
      p && (p = this.compileProgram(v.program));
      var S = v.params;
      if (S.length > 1)
        throw new a.default("Unsupported number of partial arguments: " + S.length, v);
      S.length || (this.options.explicitPartialContext ? this.opcode("pushLiteral", "undefined") : S.push({ type: "PathExpression", parts: [], depth: 0 }));
      var w = v.name.original, T = v.name.type === "SubExpression";
      T && this.accept(v.name), this.setupFullMustacheParams(v, p, void 0, !0);
      var A = v.indent || "";
      this.options.preventIndent && A && (this.opcode("appendContent", A), A = ""), this.opcode("invokePartial", T, w, A), this.opcode("append");
    },
    PartialBlockStatement: function(v) {
      this.PartialStatement(v);
    },
    MustacheStatement: function(v) {
      this.SubExpression(v), v.escaped && !this.options.noEscape ? this.opcode("appendEscaped") : this.opcode("append");
    },
    Decorator: function(v) {
      this.DecoratorBlock(v);
    },
    ContentStatement: function(v) {
      v.value && this.opcode("appendContent", v.value);
    },
    CommentStatement: function() {
    },
    SubExpression: function(v) {
      b(v);
      var p = this.classifySexpr(v);
      p === "simple" ? this.simpleSexpr(v) : p === "helper" ? this.helperSexpr(v) : this.ambiguousSexpr(v);
    },
    ambiguousSexpr: function(v, p, S) {
      var w = v.path, T = w.parts[0], A = p != null || S != null;
      this.opcode("getContext", w.depth), this.opcode("pushProgram", p), this.opcode("pushProgram", S), w.strict = !0, this.accept(w), this.opcode("invokeAmbiguous", T, A);
    },
    simpleSexpr: function(v) {
      var p = v.path;
      p.strict = !0, this.accept(p), this.opcode("resolvePossibleLambda");
    },
    helperSexpr: function(v, p, S) {
      var w = this.setupFullMustacheParams(v, p, S), T = v.path, A = T.parts[0];
      if (this.options.knownHelpers[A])
        this.opcode("invokeKnownHelper", w.length, A);
      else {
        if (this.options.knownHelpersOnly)
          throw new a.default("You specified knownHelpersOnly, but used the unknown helper " + A, v);
        T.strict = !0, T.falsy = !0, this.accept(T), this.opcode("invokeHelper", w.length, T.original, u.default.helpers.simpleId(T));
      }
    },
    PathExpression: function(v) {
      this.addDepth(v.depth), this.opcode("getContext", v.depth);
      var p = v.parts[0], S = u.default.helpers.scopedId(v), w = !v.depth && !S && this.blockParamIndex(p);
      w ? this.opcode("lookupBlockParam", w, v.parts) : p ? v.data ? (this.options.data = !0, this.opcode("lookupData", v.depth, v.parts, v.strict)) : this.opcode("lookupOnContext", v.parts, v.falsy, v.strict, S) : this.opcode("pushContext");
    },
    StringLiteral: function(v) {
      this.opcode("pushString", v.value);
    },
    NumberLiteral: function(v) {
      this.opcode("pushLiteral", v.value);
    },
    BooleanLiteral: function(v) {
      this.opcode("pushLiteral", v.value);
    },
    UndefinedLiteral: function() {
      this.opcode("pushLiteral", "undefined");
    },
    NullLiteral: function() {
      this.opcode("pushLiteral", "null");
    },
    Hash: function(v) {
      var p = v.pairs, S = 0, w = p.length;
      for (this.opcode("pushHash"); S < w; S++)
        this.pushParam(p[S].value);
      for (; S--; )
        this.opcode("assignToHash", p[S].key);
      this.opcode("popHash");
    },
    // HELPERS
    opcode: function(v) {
      this.opcodes.push({
        opcode: v,
        args: c.call(arguments, 1),
        loc: this.sourceNode[0].loc
      });
    },
    addDepth: function(v) {
      v && (this.useDepths = !0);
    },
    classifySexpr: function(v) {
      var p = u.default.helpers.simpleId(v.path), S = p && !!this.blockParamIndex(v.path.parts[0]), w = !S && u.default.helpers.helperExpression(v), T = !S && (w || p);
      if (T && !w) {
        var A = v.path.parts[0], D = this.options;
        D.knownHelpers[A] ? w = !0 : D.knownHelpersOnly && (T = !1);
      }
      return w ? "helper" : T ? "ambiguous" : "simple";
    },
    pushParams: function(v) {
      for (var p = 0, S = v.length; p < S; p++)
        this.pushParam(v[p]);
    },
    pushParam: function(v) {
      var p = v.value != null ? v.value : v.original || "";
      if (this.stringParams)
        p.replace && (p = p.replace(/^(\.?\.\/)*/g, "").replace(/\//g, ".")), v.depth && this.addDepth(v.depth), this.opcode("getContext", v.depth || 0), this.opcode("pushStringParam", p, v.type), v.type === "SubExpression" && this.accept(v);
      else {
        if (this.trackIds) {
          var S = void 0;
          if (v.parts && !u.default.helpers.scopedId(v) && !v.depth && (S = this.blockParamIndex(v.parts[0])), S) {
            var w = v.parts.slice(1).join(".");
            this.opcode("pushId", "BlockParam", S, w);
          } else
            p = v.original || p, p.replace && (p = p.replace(/^this(?:\.|$)/, "").replace(/^\.\//, "").replace(/^\.$/, "")), this.opcode("pushId", v.type, p);
        }
        this.accept(v);
      }
    },
    setupFullMustacheParams: function(v, p, S, w) {
      var T = v.params;
      return this.pushParams(T), this.opcode("pushProgram", p), this.opcode("pushProgram", S), v.hash ? this.accept(v.hash) : this.opcode("emptyHash", w), T;
    },
    blockParamIndex: function(v) {
      for (var p = 0, S = this.options.blockParams.length; p < S; p++) {
        var w = this.options.blockParams[p], T = w && i.indexOf(w, v);
        if (w && T >= 0)
          return [p, T];
      }
    }
  };
  function d(y, v, p) {
    if (y == null || typeof y != "string" && y.type !== "Program")
      throw new a.default("You must pass a string or Handlebars AST to Handlebars.precompile. You passed " + y);
    v = v || {}, "data" in v || (v.data = !0), v.compat && (v.useDepths = !0);
    var S = p.parse(y, v), w = new p.Compiler().compile(S, v);
    return new p.JavaScriptCompiler().compile(w, v);
  }
  function m(y, v, p) {
    if (v === void 0 && (v = {}), y == null || typeof y != "string" && y.type !== "Program")
      throw new a.default("You must pass a string or Handlebars AST to Handlebars.compile. You passed " + y);
    v = i.extend({}, v), "data" in v || (v.data = !0), v.compat && (v.useDepths = !0);
    var S = void 0;
    function w() {
      var A = p.parse(y, v), D = new p.Compiler().compile(A, v), E = new p.JavaScriptCompiler().compile(D, v, void 0, !0);
      return p.template(E);
    }
    function T(A, D) {
      return S || (S = w()), S.call(this, A, D);
    }
    return T._setup = function(A) {
      return S || (S = w()), S._setup(A);
    }, T._child = function(A, D, E, N) {
      return S || (S = w()), S._child(A, D, E, N);
    }, T;
  }
  function g(y, v) {
    if (y === v)
      return !0;
    if (i.isArray(y) && i.isArray(v) && y.length === v.length) {
      for (var p = 0; p < y.length; p++)
        if (!g(y[p], v[p]))
          return !1;
      return !0;
    }
  }
  function b(y) {
    if (!y.path.parts) {
      var v = y.path;
      y.path = {
        type: "PathExpression",
        data: !1,
        depth: 0,
        parts: [v.original + ""],
        original: v.original + "",
        loc: v.loc
      };
    }
  }
  return as;
}
var Vu = { exports: {} }, Yu = { exports: {} }, No = {}, fh = {}, $u = {}, Xu = {}, I0;
function RC() {
  if (I0) return Xu;
  I0 = 1;
  var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
  return Xu.encode = function(n) {
    if (0 <= n && n < e.length)
      return e[n];
    throw new TypeError("Must be between 0 and 63: " + n);
  }, Xu.decode = function(n) {
    var a = 65, i = 90, o = 97, u = 122, c = 48, f = 57, d = 43, m = 47, g = 26, b = 52;
    return a <= n && n <= i ? n - a : o <= n && n <= u ? n - o + g : c <= n && n <= f ? n - c + b : n == d ? 62 : n == m ? 63 : -1;
  }, Xu;
}
var P0;
function O_() {
  if (P0) return $u;
  P0 = 1;
  var e = RC(), n = 5, a = 1 << n, i = a - 1, o = a;
  function u(f) {
    return f < 0 ? (-f << 1) + 1 : (f << 1) + 0;
  }
  function c(f) {
    var d = (f & 1) === 1, m = f >> 1;
    return d ? -m : m;
  }
  return $u.encode = function(d) {
    var m = "", g, b = u(d);
    do
      g = b & i, b >>>= n, b > 0 && (g |= o), m += e.encode(g);
    while (b > 0);
    return m;
  }, $u.decode = function(d, m, g) {
    var b = d.length, y = 0, v = 0, p, S;
    do {
      if (m >= b)
        throw new Error("Expected more digits in base 64 VLQ value.");
      if (S = e.decode(d.charCodeAt(m++)), S === -1)
        throw new Error("Invalid base64 digit: " + d.charAt(m - 1));
      p = !!(S & o), S &= i, y = y + (S << v), v += n;
    } while (p);
    g.value = c(y), g.rest = m;
  }, $u;
}
var dh = {}, B0;
function el() {
  return B0 || (B0 = 1, (function(e) {
    function n(E, N, k) {
      if (N in E)
        return E[N];
      if (arguments.length === 3)
        return k;
      throw new Error('"' + N + '" is a required argument.');
    }
    e.getArg = n;
    var a = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/, i = /^data:.+\,.+$/;
    function o(E) {
      var N = E.match(a);
      return N ? {
        scheme: N[1],
        auth: N[2],
        host: N[3],
        port: N[4],
        path: N[5]
      } : null;
    }
    e.urlParse = o;
    function u(E) {
      var N = "";
      return E.scheme && (N += E.scheme + ":"), N += "//", E.auth && (N += E.auth + "@"), E.host && (N += E.host), E.port && (N += ":" + E.port), E.path && (N += E.path), N;
    }
    e.urlGenerate = u;
    function c(E) {
      var N = E, k = o(E);
      if (k) {
        if (!k.path)
          return E;
        N = k.path;
      }
      for (var M = e.isAbsolute(N), P = N.split(/\/+/), Q, L = 0, G = P.length - 1; G >= 0; G--)
        Q = P[G], Q === "." ? P.splice(G, 1) : Q === ".." ? L++ : L > 0 && (Q === "" ? (P.splice(G + 1, L), L = 0) : (P.splice(G, 2), L--));
      return N = P.join("/"), N === "" && (N = M ? "/" : "."), k ? (k.path = N, u(k)) : N;
    }
    e.normalize = c;
    function f(E, N) {
      E === "" && (E = "."), N === "" && (N = ".");
      var k = o(N), M = o(E);
      if (M && (E = M.path || "/"), k && !k.scheme)
        return M && (k.scheme = M.scheme), u(k);
      if (k || N.match(i))
        return N;
      if (M && !M.host && !M.path)
        return M.host = N, u(M);
      var P = N.charAt(0) === "/" ? N : c(E.replace(/\/+$/, "") + "/" + N);
      return M ? (M.path = P, u(M)) : P;
    }
    e.join = f, e.isAbsolute = function(E) {
      return E.charAt(0) === "/" || a.test(E);
    };
    function d(E, N) {
      E === "" && (E = "."), E = E.replace(/\/$/, "");
      for (var k = 0; N.indexOf(E + "/") !== 0; ) {
        var M = E.lastIndexOf("/");
        if (M < 0 || (E = E.slice(0, M), E.match(/^([^\/]+:\/)?\/*$/)))
          return N;
        ++k;
      }
      return Array(k + 1).join("../") + N.substr(E.length + 1);
    }
    e.relative = d;
    var m = (function() {
      var E = /* @__PURE__ */ Object.create(null);
      return !("__proto__" in E);
    })();
    function g(E) {
      return E;
    }
    function b(E) {
      return v(E) ? "$" + E : E;
    }
    e.toSetString = m ? g : b;
    function y(E) {
      return v(E) ? E.slice(1) : E;
    }
    e.fromSetString = m ? g : y;
    function v(E) {
      if (!E)
        return !1;
      var N = E.length;
      if (N < 9 || E.charCodeAt(N - 1) !== 95 || E.charCodeAt(N - 2) !== 95 || E.charCodeAt(N - 3) !== 111 || E.charCodeAt(N - 4) !== 116 || E.charCodeAt(N - 5) !== 111 || E.charCodeAt(N - 6) !== 114 || E.charCodeAt(N - 7) !== 112 || E.charCodeAt(N - 8) !== 95 || E.charCodeAt(N - 9) !== 95)
        return !1;
      for (var k = N - 10; k >= 0; k--)
        if (E.charCodeAt(k) !== 36)
          return !1;
      return !0;
    }
    function p(E, N, k) {
      var M = w(E.source, N.source);
      return M !== 0 || (M = E.originalLine - N.originalLine, M !== 0) || (M = E.originalColumn - N.originalColumn, M !== 0 || k) || (M = E.generatedColumn - N.generatedColumn, M !== 0) || (M = E.generatedLine - N.generatedLine, M !== 0) ? M : w(E.name, N.name);
    }
    e.compareByOriginalPositions = p;
    function S(E, N, k) {
      var M = E.generatedLine - N.generatedLine;
      return M !== 0 || (M = E.generatedColumn - N.generatedColumn, M !== 0 || k) || (M = w(E.source, N.source), M !== 0) || (M = E.originalLine - N.originalLine, M !== 0) || (M = E.originalColumn - N.originalColumn, M !== 0) ? M : w(E.name, N.name);
    }
    e.compareByGeneratedPositionsDeflated = S;
    function w(E, N) {
      return E === N ? 0 : E === null ? 1 : N === null ? -1 : E > N ? 1 : -1;
    }
    function T(E, N) {
      var k = E.generatedLine - N.generatedLine;
      return k !== 0 || (k = E.generatedColumn - N.generatedColumn, k !== 0) || (k = w(E.source, N.source), k !== 0) || (k = E.originalLine - N.originalLine, k !== 0) || (k = E.originalColumn - N.originalColumn, k !== 0) ? k : w(E.name, N.name);
    }
    e.compareByGeneratedPositionsInflated = T;
    function A(E) {
      return JSON.parse(E.replace(/^\)]}'[^\n]*\n/, ""));
    }
    e.parseSourceMapInput = A;
    function D(E, N, k) {
      if (N = N || "", E && (E[E.length - 1] !== "/" && N[0] !== "/" && (E += "/"), N = E + N), k) {
        var M = o(k);
        if (!M)
          throw new Error("sourceMapURL could not be parsed");
        if (M.path) {
          var P = M.path.lastIndexOf("/");
          P >= 0 && (M.path = M.path.substring(0, P + 1));
        }
        N = f(u(M), N);
      }
      return c(N);
    }
    e.computeSourceURL = D;
  })(dh)), dh;
}
var hh = {}, U0;
function D_() {
  if (U0) return hh;
  U0 = 1;
  var e = el(), n = Object.prototype.hasOwnProperty, a = typeof Map < "u";
  function i() {
    this._array = [], this._set = a ? /* @__PURE__ */ new Map() : /* @__PURE__ */ Object.create(null);
  }
  return i.fromArray = function(u, c) {
    for (var f = new i(), d = 0, m = u.length; d < m; d++)
      f.add(u[d], c);
    return f;
  }, i.prototype.size = function() {
    return a ? this._set.size : Object.getOwnPropertyNames(this._set).length;
  }, i.prototype.add = function(u, c) {
    var f = a ? u : e.toSetString(u), d = a ? this.has(u) : n.call(this._set, f), m = this._array.length;
    (!d || c) && this._array.push(u), d || (a ? this._set.set(u, m) : this._set[f] = m);
  }, i.prototype.has = function(u) {
    if (a)
      return this._set.has(u);
    var c = e.toSetString(u);
    return n.call(this._set, c);
  }, i.prototype.indexOf = function(u) {
    if (a) {
      var c = this._set.get(u);
      if (c >= 0)
        return c;
    } else {
      var f = e.toSetString(u);
      if (n.call(this._set, f))
        return this._set[f];
    }
    throw new Error('"' + u + '" is not in the set.');
  }, i.prototype.at = function(u) {
    if (u >= 0 && u < this._array.length)
      return this._array[u];
    throw new Error("No element indexed by " + u);
  }, i.prototype.toArray = function() {
    return this._array.slice();
  }, hh.ArraySet = i, hh;
}
var ph = {}, F0;
function zC() {
  if (F0) return ph;
  F0 = 1;
  var e = el();
  function n(i, o) {
    var u = i.generatedLine, c = o.generatedLine, f = i.generatedColumn, d = o.generatedColumn;
    return c > u || c == u && d >= f || e.compareByGeneratedPositionsInflated(i, o) <= 0;
  }
  function a() {
    this._array = [], this._sorted = !0, this._last = { generatedLine: -1, generatedColumn: 0 };
  }
  return a.prototype.unsortedForEach = function(o, u) {
    this._array.forEach(o, u);
  }, a.prototype.add = function(o) {
    n(this._last, o) ? (this._last = o, this._array.push(o)) : (this._sorted = !1, this._array.push(o));
  }, a.prototype.toArray = function() {
    return this._sorted || (this._array.sort(e.compareByGeneratedPositionsInflated), this._sorted = !0), this._array;
  }, ph.MappingList = a, ph;
}
var H0;
function k_() {
  if (H0) return fh;
  H0 = 1;
  var e = O_(), n = el(), a = D_().ArraySet, i = zC().MappingList;
  function o(u) {
    u || (u = {}), this._file = n.getArg(u, "file", null), this._sourceRoot = n.getArg(u, "sourceRoot", null), this._skipValidation = n.getArg(u, "skipValidation", !1), this._sources = new a(), this._names = new a(), this._mappings = new i(), this._sourcesContents = null;
  }
  return o.prototype._version = 3, o.fromSourceMap = function(c) {
    var f = c.sourceRoot, d = new o({
      file: c.file,
      sourceRoot: f
    });
    return c.eachMapping(function(m) {
      var g = {
        generated: {
          line: m.generatedLine,
          column: m.generatedColumn
        }
      };
      m.source != null && (g.source = m.source, f != null && (g.source = n.relative(f, g.source)), g.original = {
        line: m.originalLine,
        column: m.originalColumn
      }, m.name != null && (g.name = m.name)), d.addMapping(g);
    }), c.sources.forEach(function(m) {
      var g = m;
      f !== null && (g = n.relative(f, m)), d._sources.has(g) || d._sources.add(g);
      var b = c.sourceContentFor(m);
      b != null && d.setSourceContent(m, b);
    }), d;
  }, o.prototype.addMapping = function(c) {
    var f = n.getArg(c, "generated"), d = n.getArg(c, "original", null), m = n.getArg(c, "source", null), g = n.getArg(c, "name", null);
    this._skipValidation || this._validateMapping(f, d, m, g), m != null && (m = String(m), this._sources.has(m) || this._sources.add(m)), g != null && (g = String(g), this._names.has(g) || this._names.add(g)), this._mappings.add({
      generatedLine: f.line,
      generatedColumn: f.column,
      originalLine: d != null && d.line,
      originalColumn: d != null && d.column,
      source: m,
      name: g
    });
  }, o.prototype.setSourceContent = function(c, f) {
    var d = c;
    this._sourceRoot != null && (d = n.relative(this._sourceRoot, d)), f != null ? (this._sourcesContents || (this._sourcesContents = /* @__PURE__ */ Object.create(null)), this._sourcesContents[n.toSetString(d)] = f) : this._sourcesContents && (delete this._sourcesContents[n.toSetString(d)], Object.keys(this._sourcesContents).length === 0 && (this._sourcesContents = null));
  }, o.prototype.applySourceMap = function(c, f, d) {
    var m = f;
    if (f == null) {
      if (c.file == null)
        throw new Error(
          `SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`
        );
      m = c.file;
    }
    var g = this._sourceRoot;
    g != null && (m = n.relative(g, m));
    var b = new a(), y = new a();
    this._mappings.unsortedForEach(function(v) {
      if (v.source === m && v.originalLine != null) {
        var p = c.originalPositionFor({
          line: v.originalLine,
          column: v.originalColumn
        });
        p.source != null && (v.source = p.source, d != null && (v.source = n.join(d, v.source)), g != null && (v.source = n.relative(g, v.source)), v.originalLine = p.line, v.originalColumn = p.column, p.name != null && (v.name = p.name));
      }
      var S = v.source;
      S != null && !b.has(S) && b.add(S);
      var w = v.name;
      w != null && !y.has(w) && y.add(w);
    }, this), this._sources = b, this._names = y, c.sources.forEach(function(v) {
      var p = c.sourceContentFor(v);
      p != null && (d != null && (v = n.join(d, v)), g != null && (v = n.relative(g, v)), this.setSourceContent(v, p));
    }, this);
  }, o.prototype._validateMapping = function(c, f, d, m) {
    if (f && typeof f.line != "number" && typeof f.column != "number")
      throw new Error(
        "original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values."
      );
    if (!(c && "line" in c && "column" in c && c.line > 0 && c.column >= 0 && !f && !d && !m)) {
      if (c && "line" in c && "column" in c && f && "line" in f && "column" in f && c.line > 0 && c.column >= 0 && f.line > 0 && f.column >= 0 && d)
        return;
      throw new Error("Invalid mapping: " + JSON.stringify({
        generated: c,
        source: d,
        original: f,
        name: m
      }));
    }
  }, o.prototype._serializeMappings = function() {
    for (var c = 0, f = 1, d = 0, m = 0, g = 0, b = 0, y = "", v, p, S, w, T = this._mappings.toArray(), A = 0, D = T.length; A < D; A++) {
      if (p = T[A], v = "", p.generatedLine !== f)
        for (c = 0; p.generatedLine !== f; )
          v += ";", f++;
      else if (A > 0) {
        if (!n.compareByGeneratedPositionsInflated(p, T[A - 1]))
          continue;
        v += ",";
      }
      v += e.encode(p.generatedColumn - c), c = p.generatedColumn, p.source != null && (w = this._sources.indexOf(p.source), v += e.encode(w - b), b = w, v += e.encode(p.originalLine - 1 - m), m = p.originalLine - 1, v += e.encode(p.originalColumn - d), d = p.originalColumn, p.name != null && (S = this._names.indexOf(p.name), v += e.encode(S - g), g = S)), y += v;
    }
    return y;
  }, o.prototype._generateSourcesContent = function(c, f) {
    return c.map(function(d) {
      if (!this._sourcesContents)
        return null;
      f != null && (d = n.relative(f, d));
      var m = n.toSetString(d);
      return Object.prototype.hasOwnProperty.call(this._sourcesContents, m) ? this._sourcesContents[m] : null;
    }, this);
  }, o.prototype.toJSON = function() {
    var c = {
      version: this._version,
      sources: this._sources.toArray(),
      names: this._names.toArray(),
      mappings: this._serializeMappings()
    };
    return this._file != null && (c.file = this._file), this._sourceRoot != null && (c.sourceRoot = this._sourceRoot), this._sourcesContents && (c.sourcesContent = this._generateSourcesContent(c.sources, c.sourceRoot)), c;
  }, o.prototype.toString = function() {
    return JSON.stringify(this.toJSON());
  }, fh.SourceMapGenerator = o, fh;
}
var To = {}, mh = {}, q0;
function LC() {
  return q0 || (q0 = 1, (function(e) {
    e.GREATEST_LOWER_BOUND = 1, e.LEAST_UPPER_BOUND = 2;
    function n(a, i, o, u, c, f) {
      var d = Math.floor((i - a) / 2) + a, m = c(o, u[d], !0);
      return m === 0 ? d : m > 0 ? i - d > 1 ? n(d, i, o, u, c, f) : f == e.LEAST_UPPER_BOUND ? i < u.length ? i : -1 : d : d - a > 1 ? n(a, d, o, u, c, f) : f == e.LEAST_UPPER_BOUND ? d : a < 0 ? -1 : a;
    }
    e.search = function(i, o, u, c) {
      if (o.length === 0)
        return -1;
      var f = n(
        -1,
        o.length,
        i,
        o,
        u,
        c || e.GREATEST_LOWER_BOUND
      );
      if (f < 0)
        return -1;
      for (; f - 1 >= 0 && u(o[f], o[f - 1], !0) === 0; )
        --f;
      return f;
    };
  })(mh)), mh;
}
var gh = {}, Z0;
function IC() {
  if (Z0) return gh;
  Z0 = 1;
  function e(i, o, u) {
    var c = i[o];
    i[o] = i[u], i[u] = c;
  }
  function n(i, o) {
    return Math.round(i + Math.random() * (o - i));
  }
  function a(i, o, u, c) {
    if (u < c) {
      var f = n(u, c), d = u - 1;
      e(i, f, c);
      for (var m = i[c], g = u; g < c; g++)
        o(i[g], m) <= 0 && (d += 1, e(i, d, g));
      e(i, d + 1, g);
      var b = d + 1;
      a(i, o, u, b - 1), a(i, o, b + 1, c);
    }
  }
  return gh.quickSort = function(i, o) {
    a(i, o, 0, i.length - 1);
  }, gh;
}
var G0;
function PC() {
  if (G0) return To;
  G0 = 1;
  var e = el(), n = LC(), a = D_().ArraySet, i = O_(), o = IC().quickSort;
  function u(m, g) {
    var b = m;
    return typeof m == "string" && (b = e.parseSourceMapInput(m)), b.sections != null ? new d(b, g) : new c(b, g);
  }
  u.fromSourceMap = function(m, g) {
    return c.fromSourceMap(m, g);
  }, u.prototype._version = 3, u.prototype.__generatedMappings = null, Object.defineProperty(u.prototype, "_generatedMappings", {
    configurable: !0,
    enumerable: !0,
    get: function() {
      return this.__generatedMappings || this._parseMappings(this._mappings, this.sourceRoot), this.__generatedMappings;
    }
  }), u.prototype.__originalMappings = null, Object.defineProperty(u.prototype, "_originalMappings", {
    configurable: !0,
    enumerable: !0,
    get: function() {
      return this.__originalMappings || this._parseMappings(this._mappings, this.sourceRoot), this.__originalMappings;
    }
  }), u.prototype._charIsMappingSeparator = function(g, b) {
    var y = g.charAt(b);
    return y === ";" || y === ",";
  }, u.prototype._parseMappings = function(g, b) {
    throw new Error("Subclasses must implement _parseMappings");
  }, u.GENERATED_ORDER = 1, u.ORIGINAL_ORDER = 2, u.GREATEST_LOWER_BOUND = 1, u.LEAST_UPPER_BOUND = 2, u.prototype.eachMapping = function(g, b, y) {
    var v = b || null, p = y || u.GENERATED_ORDER, S;
    switch (p) {
      case u.GENERATED_ORDER:
        S = this._generatedMappings;
        break;
      case u.ORIGINAL_ORDER:
        S = this._originalMappings;
        break;
      default:
        throw new Error("Unknown order of iteration.");
    }
    var w = this.sourceRoot;
    S.map(function(T) {
      var A = T.source === null ? null : this._sources.at(T.source);
      return A = e.computeSourceURL(w, A, this._sourceMapURL), {
        source: A,
        generatedLine: T.generatedLine,
        generatedColumn: T.generatedColumn,
        originalLine: T.originalLine,
        originalColumn: T.originalColumn,
        name: T.name === null ? null : this._names.at(T.name)
      };
    }, this).forEach(g, v);
  }, u.prototype.allGeneratedPositionsFor = function(g) {
    var b = e.getArg(g, "line"), y = {
      source: e.getArg(g, "source"),
      originalLine: b,
      originalColumn: e.getArg(g, "column", 0)
    };
    if (y.source = this._findSourceIndex(y.source), y.source < 0)
      return [];
    var v = [], p = this._findMapping(
      y,
      this._originalMappings,
      "originalLine",
      "originalColumn",
      e.compareByOriginalPositions,
      n.LEAST_UPPER_BOUND
    );
    if (p >= 0) {
      var S = this._originalMappings[p];
      if (g.column === void 0)
        for (var w = S.originalLine; S && S.originalLine === w; )
          v.push({
            line: e.getArg(S, "generatedLine", null),
            column: e.getArg(S, "generatedColumn", null),
            lastColumn: e.getArg(S, "lastGeneratedColumn", null)
          }), S = this._originalMappings[++p];
      else
        for (var T = S.originalColumn; S && S.originalLine === b && S.originalColumn == T; )
          v.push({
            line: e.getArg(S, "generatedLine", null),
            column: e.getArg(S, "generatedColumn", null),
            lastColumn: e.getArg(S, "lastGeneratedColumn", null)
          }), S = this._originalMappings[++p];
    }
    return v;
  }, To.SourceMapConsumer = u;
  function c(m, g) {
    var b = m;
    typeof m == "string" && (b = e.parseSourceMapInput(m));
    var y = e.getArg(b, "version"), v = e.getArg(b, "sources"), p = e.getArg(b, "names", []), S = e.getArg(b, "sourceRoot", null), w = e.getArg(b, "sourcesContent", null), T = e.getArg(b, "mappings"), A = e.getArg(b, "file", null);
    if (y != this._version)
      throw new Error("Unsupported version: " + y);
    S && (S = e.normalize(S)), v = v.map(String).map(e.normalize).map(function(D) {
      return S && e.isAbsolute(S) && e.isAbsolute(D) ? e.relative(S, D) : D;
    }), this._names = a.fromArray(p.map(String), !0), this._sources = a.fromArray(v, !0), this._absoluteSources = this._sources.toArray().map(function(D) {
      return e.computeSourceURL(S, D, g);
    }), this.sourceRoot = S, this.sourcesContent = w, this._mappings = T, this._sourceMapURL = g, this.file = A;
  }
  c.prototype = Object.create(u.prototype), c.prototype.consumer = u, c.prototype._findSourceIndex = function(m) {
    var g = m;
    if (this.sourceRoot != null && (g = e.relative(this.sourceRoot, g)), this._sources.has(g))
      return this._sources.indexOf(g);
    var b;
    for (b = 0; b < this._absoluteSources.length; ++b)
      if (this._absoluteSources[b] == m)
        return b;
    return -1;
  }, c.fromSourceMap = function(g, b) {
    var y = Object.create(c.prototype), v = y._names = a.fromArray(g._names.toArray(), !0), p = y._sources = a.fromArray(g._sources.toArray(), !0);
    y.sourceRoot = g._sourceRoot, y.sourcesContent = g._generateSourcesContent(
      y._sources.toArray(),
      y.sourceRoot
    ), y.file = g._file, y._sourceMapURL = b, y._absoluteSources = y._sources.toArray().map(function(k) {
      return e.computeSourceURL(y.sourceRoot, k, b);
    });
    for (var S = g._mappings.toArray().slice(), w = y.__generatedMappings = [], T = y.__originalMappings = [], A = 0, D = S.length; A < D; A++) {
      var E = S[A], N = new f();
      N.generatedLine = E.generatedLine, N.generatedColumn = E.generatedColumn, E.source && (N.source = p.indexOf(E.source), N.originalLine = E.originalLine, N.originalColumn = E.originalColumn, E.name && (N.name = v.indexOf(E.name)), T.push(N)), w.push(N);
    }
    return o(y.__originalMappings, e.compareByOriginalPositions), y;
  }, c.prototype._version = 3, Object.defineProperty(c.prototype, "sources", {
    get: function() {
      return this._absoluteSources.slice();
    }
  });
  function f() {
    this.generatedLine = 0, this.generatedColumn = 0, this.source = null, this.originalLine = null, this.originalColumn = null, this.name = null;
  }
  c.prototype._parseMappings = function(g, b) {
    for (var y = 1, v = 0, p = 0, S = 0, w = 0, T = 0, A = g.length, D = 0, E = {}, N = {}, k = [], M = [], P, Q, L, G, X; D < A; )
      if (g.charAt(D) === ";")
        y++, D++, v = 0;
      else if (g.charAt(D) === ",")
        D++;
      else {
        for (P = new f(), P.generatedLine = y, G = D; G < A && !this._charIsMappingSeparator(g, G); G++)
          ;
        if (Q = g.slice(D, G), L = E[Q], L)
          D += Q.length;
        else {
          for (L = []; D < G; )
            i.decode(g, D, N), X = N.value, D = N.rest, L.push(X);
          if (L.length === 2)
            throw new Error("Found a source, but no line and column");
          if (L.length === 3)
            throw new Error("Found a source and line, but no column");
          E[Q] = L;
        }
        P.generatedColumn = v + L[0], v = P.generatedColumn, L.length > 1 && (P.source = w + L[1], w += L[1], P.originalLine = p + L[2], p = P.originalLine, P.originalLine += 1, P.originalColumn = S + L[3], S = P.originalColumn, L.length > 4 && (P.name = T + L[4], T += L[4])), M.push(P), typeof P.originalLine == "number" && k.push(P);
      }
    o(M, e.compareByGeneratedPositionsDeflated), this.__generatedMappings = M, o(k, e.compareByOriginalPositions), this.__originalMappings = k;
  }, c.prototype._findMapping = function(g, b, y, v, p, S) {
    if (g[y] <= 0)
      throw new TypeError("Line must be greater than or equal to 1, got " + g[y]);
    if (g[v] < 0)
      throw new TypeError("Column must be greater than or equal to 0, got " + g[v]);
    return n.search(g, b, p, S);
  }, c.prototype.computeColumnSpans = function() {
    for (var g = 0; g < this._generatedMappings.length; ++g) {
      var b = this._generatedMappings[g];
      if (g + 1 < this._generatedMappings.length) {
        var y = this._generatedMappings[g + 1];
        if (b.generatedLine === y.generatedLine) {
          b.lastGeneratedColumn = y.generatedColumn - 1;
          continue;
        }
      }
      b.lastGeneratedColumn = 1 / 0;
    }
  }, c.prototype.originalPositionFor = function(g) {
    var b = {
      generatedLine: e.getArg(g, "line"),
      generatedColumn: e.getArg(g, "column")
    }, y = this._findMapping(
      b,
      this._generatedMappings,
      "generatedLine",
      "generatedColumn",
      e.compareByGeneratedPositionsDeflated,
      e.getArg(g, "bias", u.GREATEST_LOWER_BOUND)
    );
    if (y >= 0) {
      var v = this._generatedMappings[y];
      if (v.generatedLine === b.generatedLine) {
        var p = e.getArg(v, "source", null);
        p !== null && (p = this._sources.at(p), p = e.computeSourceURL(this.sourceRoot, p, this._sourceMapURL));
        var S = e.getArg(v, "name", null);
        return S !== null && (S = this._names.at(S)), {
          source: p,
          line: e.getArg(v, "originalLine", null),
          column: e.getArg(v, "originalColumn", null),
          name: S
        };
      }
    }
    return {
      source: null,
      line: null,
      column: null,
      name: null
    };
  }, c.prototype.hasContentsOfAllSources = function() {
    return this.sourcesContent ? this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(g) {
      return g == null;
    }) : !1;
  }, c.prototype.sourceContentFor = function(g, b) {
    if (!this.sourcesContent)
      return null;
    var y = this._findSourceIndex(g);
    if (y >= 0)
      return this.sourcesContent[y];
    var v = g;
    this.sourceRoot != null && (v = e.relative(this.sourceRoot, v));
    var p;
    if (this.sourceRoot != null && (p = e.urlParse(this.sourceRoot))) {
      var S = v.replace(/^file:\/\//, "");
      if (p.scheme == "file" && this._sources.has(S))
        return this.sourcesContent[this._sources.indexOf(S)];
      if ((!p.path || p.path == "/") && this._sources.has("/" + v))
        return this.sourcesContent[this._sources.indexOf("/" + v)];
    }
    if (b)
      return null;
    throw new Error('"' + v + '" is not in the SourceMap.');
  }, c.prototype.generatedPositionFor = function(g) {
    var b = e.getArg(g, "source");
    if (b = this._findSourceIndex(b), b < 0)
      return {
        line: null,
        column: null,
        lastColumn: null
      };
    var y = {
      source: b,
      originalLine: e.getArg(g, "line"),
      originalColumn: e.getArg(g, "column")
    }, v = this._findMapping(
      y,
      this._originalMappings,
      "originalLine",
      "originalColumn",
      e.compareByOriginalPositions,
      e.getArg(g, "bias", u.GREATEST_LOWER_BOUND)
    );
    if (v >= 0) {
      var p = this._originalMappings[v];
      if (p.source === y.source)
        return {
          line: e.getArg(p, "generatedLine", null),
          column: e.getArg(p, "generatedColumn", null),
          lastColumn: e.getArg(p, "lastGeneratedColumn", null)
        };
    }
    return {
      line: null,
      column: null,
      lastColumn: null
    };
  }, To.BasicSourceMapConsumer = c;
  function d(m, g) {
    var b = m;
    typeof m == "string" && (b = e.parseSourceMapInput(m));
    var y = e.getArg(b, "version"), v = e.getArg(b, "sections");
    if (y != this._version)
      throw new Error("Unsupported version: " + y);
    this._sources = new a(), this._names = new a();
    var p = {
      line: -1,
      column: 0
    };
    this._sections = v.map(function(S) {
      if (S.url)
        throw new Error("Support for url field in sections not implemented.");
      var w = e.getArg(S, "offset"), T = e.getArg(w, "line"), A = e.getArg(w, "column");
      if (T < p.line || T === p.line && A < p.column)
        throw new Error("Section offsets must be ordered and non-overlapping.");
      return p = w, {
        generatedOffset: {
          // The offset fields are 0-based, but we use 1-based indices when
          // encoding/decoding from VLQ.
          generatedLine: T + 1,
          generatedColumn: A + 1
        },
        consumer: new u(e.getArg(S, "map"), g)
      };
    });
  }
  return d.prototype = Object.create(u.prototype), d.prototype.constructor = u, d.prototype._version = 3, Object.defineProperty(d.prototype, "sources", {
    get: function() {
      for (var m = [], g = 0; g < this._sections.length; g++)
        for (var b = 0; b < this._sections[g].consumer.sources.length; b++)
          m.push(this._sections[g].consumer.sources[b]);
      return m;
    }
  }), d.prototype.originalPositionFor = function(g) {
    var b = {
      generatedLine: e.getArg(g, "line"),
      generatedColumn: e.getArg(g, "column")
    }, y = n.search(
      b,
      this._sections,
      function(p, S) {
        var w = p.generatedLine - S.generatedOffset.generatedLine;
        return w || p.generatedColumn - S.generatedOffset.generatedColumn;
      }
    ), v = this._sections[y];
    return v ? v.consumer.originalPositionFor({
      line: b.generatedLine - (v.generatedOffset.generatedLine - 1),
      column: b.generatedColumn - (v.generatedOffset.generatedLine === b.generatedLine ? v.generatedOffset.generatedColumn - 1 : 0),
      bias: g.bias
    }) : {
      source: null,
      line: null,
      column: null,
      name: null
    };
  }, d.prototype.hasContentsOfAllSources = function() {
    return this._sections.every(function(g) {
      return g.consumer.hasContentsOfAllSources();
    });
  }, d.prototype.sourceContentFor = function(g, b) {
    for (var y = 0; y < this._sections.length; y++) {
      var v = this._sections[y], p = v.consumer.sourceContentFor(g, !0);
      if (p)
        return p;
    }
    if (b)
      return null;
    throw new Error('"' + g + '" is not in the SourceMap.');
  }, d.prototype.generatedPositionFor = function(g) {
    for (var b = 0; b < this._sections.length; b++) {
      var y = this._sections[b];
      if (y.consumer._findSourceIndex(e.getArg(g, "source")) !== -1) {
        var v = y.consumer.generatedPositionFor(g);
        if (v) {
          var p = {
            line: v.line + (y.generatedOffset.generatedLine - 1),
            column: v.column + (y.generatedOffset.generatedLine === v.line ? y.generatedOffset.generatedColumn - 1 : 0)
          };
          return p;
        }
      }
    }
    return {
      line: null,
      column: null
    };
  }, d.prototype._parseMappings = function(g, b) {
    this.__generatedMappings = [], this.__originalMappings = [];
    for (var y = 0; y < this._sections.length; y++)
      for (var v = this._sections[y], p = v.consumer._generatedMappings, S = 0; S < p.length; S++) {
        var w = p[S], T = v.consumer._sources.at(w.source);
        T = e.computeSourceURL(v.consumer.sourceRoot, T, this._sourceMapURL), this._sources.add(T), T = this._sources.indexOf(T);
        var A = null;
        w.name && (A = v.consumer._names.at(w.name), this._names.add(A), A = this._names.indexOf(A));
        var D = {
          source: T,
          generatedLine: w.generatedLine + (v.generatedOffset.generatedLine - 1),
          generatedColumn: w.generatedColumn + (v.generatedOffset.generatedLine === w.generatedLine ? v.generatedOffset.generatedColumn - 1 : 0),
          originalLine: w.originalLine,
          originalColumn: w.originalColumn,
          name: A
        };
        this.__generatedMappings.push(D), typeof D.originalLine == "number" && this.__originalMappings.push(D);
      }
    o(this.__generatedMappings, e.compareByGeneratedPositionsDeflated), o(this.__originalMappings, e.compareByOriginalPositions);
  }, To.IndexedSourceMapConsumer = d, To;
}
var vh = {}, V0;
function BC() {
  if (V0) return vh;
  V0 = 1;
  var e = k_().SourceMapGenerator, n = el(), a = /(\r?\n)/, i = 10, o = "$$$isSourceNode$$$";
  function u(c, f, d, m, g) {
    this.children = [], this.sourceContents = {}, this.line = c ?? null, this.column = f ?? null, this.source = d ?? null, this.name = g ?? null, this[o] = !0, m != null && this.add(m);
  }
  return u.fromStringWithSourceMap = function(f, d, m) {
    var g = new u(), b = f.split(a), y = 0, v = function() {
      var A = E(), D = E() || "";
      return A + D;
      function E() {
        return y < b.length ? b[y++] : void 0;
      }
    }, p = 1, S = 0, w = null;
    return d.eachMapping(function(A) {
      if (w !== null)
        if (p < A.generatedLine)
          T(w, v()), p++, S = 0;
        else {
          var D = b[y] || "", E = D.substr(0, A.generatedColumn - S);
          b[y] = D.substr(A.generatedColumn - S), S = A.generatedColumn, T(w, E), w = A;
          return;
        }
      for (; p < A.generatedLine; )
        g.add(v()), p++;
      if (S < A.generatedColumn) {
        var D = b[y] || "";
        g.add(D.substr(0, A.generatedColumn)), b[y] = D.substr(A.generatedColumn), S = A.generatedColumn;
      }
      w = A;
    }, this), y < b.length && (w && T(w, v()), g.add(b.splice(y).join(""))), d.sources.forEach(function(A) {
      var D = d.sourceContentFor(A);
      D != null && (m != null && (A = n.join(m, A)), g.setSourceContent(A, D));
    }), g;
    function T(A, D) {
      if (A === null || A.source === void 0)
        g.add(D);
      else {
        var E = m ? n.join(m, A.source) : A.source;
        g.add(new u(
          A.originalLine,
          A.originalColumn,
          E,
          D,
          A.name
        ));
      }
    }
  }, u.prototype.add = function(f) {
    if (Array.isArray(f))
      f.forEach(function(d) {
        this.add(d);
      }, this);
    else if (f[o] || typeof f == "string")
      f && this.children.push(f);
    else
      throw new TypeError(
        "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + f
      );
    return this;
  }, u.prototype.prepend = function(f) {
    if (Array.isArray(f))
      for (var d = f.length - 1; d >= 0; d--)
        this.prepend(f[d]);
    else if (f[o] || typeof f == "string")
      this.children.unshift(f);
    else
      throw new TypeError(
        "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + f
      );
    return this;
  }, u.prototype.walk = function(f) {
    for (var d, m = 0, g = this.children.length; m < g; m++)
      d = this.children[m], d[o] ? d.walk(f) : d !== "" && f(d, {
        source: this.source,
        line: this.line,
        column: this.column,
        name: this.name
      });
  }, u.prototype.join = function(f) {
    var d, m, g = this.children.length;
    if (g > 0) {
      for (d = [], m = 0; m < g - 1; m++)
        d.push(this.children[m]), d.push(f);
      d.push(this.children[m]), this.children = d;
    }
    return this;
  }, u.prototype.replaceRight = function(f, d) {
    var m = this.children[this.children.length - 1];
    return m[o] ? m.replaceRight(f, d) : typeof m == "string" ? this.children[this.children.length - 1] = m.replace(f, d) : this.children.push("".replace(f, d)), this;
  }, u.prototype.setSourceContent = function(f, d) {
    this.sourceContents[n.toSetString(f)] = d;
  }, u.prototype.walkSourceContents = function(f) {
    for (var d = 0, m = this.children.length; d < m; d++)
      this.children[d][o] && this.children[d].walkSourceContents(f);
    for (var g = Object.keys(this.sourceContents), d = 0, m = g.length; d < m; d++)
      f(n.fromSetString(g[d]), this.sourceContents[g[d]]);
  }, u.prototype.toString = function() {
    var f = "";
    return this.walk(function(d) {
      f += d;
    }), f;
  }, u.prototype.toStringWithSourceMap = function(f) {
    var d = {
      code: "",
      line: 1,
      column: 0
    }, m = new e(f), g = !1, b = null, y = null, v = null, p = null;
    return this.walk(function(S, w) {
      d.code += S, w.source !== null && w.line !== null && w.column !== null ? ((b !== w.source || y !== w.line || v !== w.column || p !== w.name) && m.addMapping({
        source: w.source,
        original: {
          line: w.line,
          column: w.column
        },
        generated: {
          line: d.line,
          column: d.column
        },
        name: w.name
      }), b = w.source, y = w.line, v = w.column, p = w.name, g = !0) : g && (m.addMapping({
        generated: {
          line: d.line,
          column: d.column
        }
      }), b = null, g = !1);
      for (var T = 0, A = S.length; T < A; T++)
        S.charCodeAt(T) === i ? (d.line++, d.column = 0, T + 1 === A ? (b = null, g = !1) : g && m.addMapping({
          source: w.source,
          original: {
            line: w.line,
            column: w.column
          },
          generated: {
            line: d.line,
            column: d.column
          },
          name: w.name
        })) : d.column++;
    }), this.walkSourceContents(function(S, w) {
      m.setSourceContent(S, w);
    }), { code: d.code, map: m };
  }, vh.SourceNode = u, vh;
}
var Y0;
function UC() {
  return Y0 || (Y0 = 1, No.SourceMapGenerator = k_().SourceMapGenerator, No.SourceMapConsumer = PC().SourceMapConsumer, No.SourceNode = BC().SourceNode), No;
}
var $0;
function FC() {
  return $0 || ($0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = Sn(), i = void 0;
    try {
      var o = UC();
      i = o.SourceNode;
    } catch {
    }
    i || (i = function(f, d, m, g) {
      this.src = "", g && this.add(g);
    }, i.prototype = {
      add: function(d) {
        a.isArray(d) && (d = d.join("")), this.src += d;
      },
      prepend: function(d) {
        a.isArray(d) && (d = d.join("")), this.src = d + this.src;
      },
      toStringWithSourceMap: function() {
        return { code: this.toString() };
      },
      toString: function() {
        return this.src;
      }
    });
    function u(f, d, m) {
      if (a.isArray(f)) {
        for (var g = [], b = 0, y = f.length; b < y; b++)
          g.push(d.wrap(f[b], m));
        return g;
      } else if (typeof f == "boolean" || typeof f == "number")
        return f + "";
      return f;
    }
    function c(f) {
      this.srcFile = f, this.source = [];
    }
    c.prototype = {
      isEmpty: function() {
        return !this.source.length;
      },
      prepend: function(d, m) {
        this.source.unshift(this.wrap(d, m));
      },
      push: function(d, m) {
        this.source.push(this.wrap(d, m));
      },
      merge: function() {
        var d = this.empty();
        return this.each(function(m) {
          d.add(["  ", m, `
`]);
        }), d;
      },
      each: function(d) {
        for (var m = 0, g = this.source.length; m < g; m++)
          d(this.source[m]);
      },
      empty: function() {
        var d = this.currentLocation || { start: {} };
        return new i(d.start.line, d.start.column, this.srcFile);
      },
      wrap: function(d) {
        var m = arguments.length <= 1 || arguments[1] === void 0 ? this.currentLocation || { start: {} } : arguments[1];
        return d instanceof i ? d : (d = u(d, this, m), new i(m.start.line, m.start.column, this.srcFile, d));
      },
      functionCall: function(d, m, g) {
        return g = this.generateList(g), this.wrap([d, m ? "." + m + "(" : "(", g, ")"]);
      },
      quotedString: function(d) {
        return '"' + (d + "").replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029") + '"';
      },
      objectLiteral: function(d) {
        var m = this, g = [];
        Object.keys(d).forEach(function(y) {
          var v = u(d[y], m);
          v !== "undefined" && g.push([m.quotedString(y), ":", v]);
        });
        var b = this.generateList(g);
        return b.prepend("{"), b.add("}"), b;
      },
      generateList: function(d) {
        for (var m = this.empty(), g = 0, b = d.length; g < b; g++)
          g && m.add(","), m.add(u(d[g], this));
        return m;
      },
      generateArray: function(d) {
        var m = this.generateList(d);
        return m.prepend("["), m.add("]"), m;
      }
    }, n.default = c, e.exports = n.default;
  })(Yu, Yu.exports)), Yu.exports;
}
var X0;
function HC() {
  return X0 || (X0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(y) {
      return y && y.__esModule ? y : { default: y };
    }
    var i = wp(), o = ur(), u = a(o), c = Sn(), f = FC(), d = a(f);
    function m(y) {
      this.value = y;
    }
    function g() {
    }
    g.prototype = {
      // PUBLIC API: You can override these methods in a subclass to provide
      // alternative compiled forms for name lookup and buffering semantics
      nameLookup: function(v, p) {
        return this.internalNameLookup(v, p);
      },
      depthedLookup: function(v) {
        return [this.aliasable("container.lookup"), "(depths, ", JSON.stringify(v), ")"];
      },
      compilerInfo: function() {
        var v = i.COMPILER_REVISION, p = i.REVISION_CHANGES[v];
        return [v, p];
      },
      appendToBuffer: function(v, p, S) {
        return c.isArray(v) || (v = [v]), v = this.source.wrap(v, p), this.environment.isSimple ? ["return ", v, ";"] : S ? ["buffer += ", v, ";"] : (v.appendToBuffer = !0, v);
      },
      initializeBuffer: function() {
        return this.quotedString("");
      },
      // END PUBLIC API
      internalNameLookup: function(v, p) {
        return this.lookupPropertyFunctionIsUsed = !0, ["lookupProperty(", v, ",", JSON.stringify(p), ")"];
      },
      lookupPropertyFunctionIsUsed: !1,
      compile: function(v, p, S, w) {
        this.environment = v, this.options = p, this.stringParams = this.options.stringParams, this.trackIds = this.options.trackIds, this.precompile = !w, this.name = this.environment.name, this.isChild = !!S, this.context = S || {
          decorators: [],
          programs: [],
          environments: []
        }, this.preamble(), this.stackSlot = 0, this.stackVars = [], this.aliases = {}, this.registers = { list: [] }, this.hashes = [], this.compileStack = [], this.inlineStack = [], this.blockParams = [], this.compileChildren(v, p), this.useDepths = this.useDepths || v.useDepths || v.useDecorators || this.options.compat, this.useBlockParams = this.useBlockParams || v.useBlockParams;
        var T = v.opcodes, A = void 0, D = void 0, E = void 0, N = void 0;
        for (E = 0, N = T.length; E < N; E++)
          A = T[E], this.source.currentLocation = A.loc, D = D || A.loc, this[A.opcode].apply(this, A.args);
        if (this.source.currentLocation = D, this.pushSource(""), this.stackSlot || this.inlineStack.length || this.compileStack.length)
          throw new u.default("Compile completed with content left on stack");
        this.decorators.isEmpty() ? this.decorators = void 0 : (this.useDecorators = !0, this.decorators.prepend(["var decorators = container.decorators, ", this.lookupPropertyFunctionVarDeclaration(), `;
`]), this.decorators.push("return fn;"), w ? this.decorators = Function.apply(this, ["fn", "props", "container", "depth0", "data", "blockParams", "depths", this.decorators.merge()]) : (this.decorators.prepend(`function(fn, props, container, depth0, data, blockParams, depths) {
`), this.decorators.push(`}
`), this.decorators = this.decorators.merge()));
        var k = this.createFunctionContext(w);
        if (this.isChild)
          return k;
        var M = {
          compiler: this.compilerInfo(),
          main: k
        };
        this.decorators && (M.main_d = this.decorators, M.useDecorators = !0);
        var P = this.context, Q = P.programs, L = P.decorators;
        for (E = 0, N = Q.length; E < N; E++)
          Q[E] && (M[E] = Q[E], L[E] && (M[E + "_d"] = L[E], M.useDecorators = !0));
        return this.environment.usePartial && (M.usePartial = !0), this.options.data && (M.useData = !0), this.useDepths && (M.useDepths = !0), this.useBlockParams && (M.useBlockParams = !0), this.options.compat && (M.compat = !0), w ? M.compilerOptions = this.options : (M.compiler = JSON.stringify(M.compiler), this.source.currentLocation = { start: { line: 1, column: 0 } }, M = this.objectLiteral(M), p.srcName ? (M = M.toStringWithSourceMap({ file: p.destName }), M.map = M.map && M.map.toString()) : M = M.toString()), M;
      },
      preamble: function() {
        this.lastContext = 0, this.source = new d.default(this.options.srcName), this.decorators = new d.default(this.options.srcName);
      },
      createFunctionContext: function(v) {
        var p = this, S = "", w = this.stackVars.concat(this.registers.list);
        w.length > 0 && (S += ", " + w.join(", "));
        var T = 0;
        Object.keys(this.aliases).forEach(function(E) {
          var N = p.aliases[E];
          N.children && N.referenceCount > 1 && (S += ", alias" + ++T + "=" + E, N.children[0] = "alias" + T);
        }), this.lookupPropertyFunctionIsUsed && (S += ", " + this.lookupPropertyFunctionVarDeclaration());
        var A = ["container", "depth0", "helpers", "partials", "data"];
        (this.useBlockParams || this.useDepths) && A.push("blockParams"), this.useDepths && A.push("depths");
        var D = this.mergeSource(S);
        return v ? (A.push(D), Function.apply(this, A)) : this.source.wrap(["function(", A.join(","), `) {
  `, D, "}"]);
      },
      mergeSource: function(v) {
        var p = this.environment.isSimple, S = !this.forceBuffer, w = void 0, T = void 0, A = void 0, D = void 0;
        return this.source.each(function(E) {
          E.appendToBuffer ? (A ? E.prepend("  + ") : A = E, D = E) : (A && (T ? A.prepend("buffer += ") : w = !0, D.add(";"), A = D = void 0), T = !0, p || (S = !1));
        }), S ? A ? (A.prepend("return "), D.add(";")) : T || this.source.push('return "";') : (v += ", buffer = " + (w ? "" : this.initializeBuffer()), A ? (A.prepend("return buffer + "), D.add(";")) : this.source.push("return buffer;")), v && this.source.prepend("var " + v.substring(2) + (w ? "" : `;
`)), this.source.merge();
      },
      lookupPropertyFunctionVarDeclaration: function() {
        return `
      lookupProperty = container.lookupProperty || function(parent, propertyName) {
        if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
          return parent[propertyName];
        }
        return undefined
    }
    `.trim();
      },
      // [blockValue]
      //
      // On stack, before: hash, inverse, program, value
      // On stack, after: return value of blockHelperMissing
      //
      // The purpose of this opcode is to take a block of the form
      // `{{#this.foo}}...{{/this.foo}}`, resolve the value of `foo`, and
      // replace it on the stack with the result of properly
      // invoking blockHelperMissing.
      blockValue: function(v) {
        var p = this.aliasable("container.hooks.blockHelperMissing"), S = [this.contextName(0)];
        this.setupHelperArgs(v, 0, S);
        var w = this.popStack();
        S.splice(1, 0, w), this.push(this.source.functionCall(p, "call", S));
      },
      // [ambiguousBlockValue]
      //
      // On stack, before: hash, inverse, program, value
      // Compiler value, before: lastHelper=value of last found helper, if any
      // On stack, after, if no lastHelper: same as [blockValue]
      // On stack, after, if lastHelper: value
      ambiguousBlockValue: function() {
        var v = this.aliasable("container.hooks.blockHelperMissing"), p = [this.contextName(0)];
        this.setupHelperArgs("", 0, p, !0), this.flushInline();
        var S = this.topStack();
        p.splice(1, 0, S), this.pushSource(["if (!", this.lastHelper, ") { ", S, " = ", this.source.functionCall(v, "call", p), "}"]);
      },
      // [appendContent]
      //
      // On stack, before: ...
      // On stack, after: ...
      //
      // Appends the string value of `content` to the current buffer
      appendContent: function(v) {
        this.pendingContent ? v = this.pendingContent + v : this.pendingLocation = this.source.currentLocation, this.pendingContent = v;
      },
      // [append]
      //
      // On stack, before: value, ...
      // On stack, after: ...
      //
      // Coerces `value` to a String and appends it to the current buffer.
      //
      // If `value` is truthy, or 0, it is coerced into a string and appended
      // Otherwise, the empty string is appended
      append: function() {
        if (this.isInline())
          this.replaceStack(function(p) {
            return [" != null ? ", p, ' : ""'];
          }), this.pushSource(this.appendToBuffer(this.popStack()));
        else {
          var v = this.popStack();
          this.pushSource(["if (", v, " != null) { ", this.appendToBuffer(v, void 0, !0), " }"]), this.environment.isSimple && this.pushSource(["else { ", this.appendToBuffer("''", void 0, !0), " }"]);
        }
      },
      // [appendEscaped]
      //
      // On stack, before: value, ...
      // On stack, after: ...
      //
      // Escape `value` and append it to the buffer
      appendEscaped: function() {
        this.pushSource(this.appendToBuffer([this.aliasable("container.escapeExpression"), "(", this.popStack(), ")"]));
      },
      // [getContext]
      //
      // On stack, before: ...
      // On stack, after: ...
      // Compiler value, after: lastContext=depth
      //
      // Set the value of the `lastContext` compiler value to the depth
      getContext: function(v) {
        this.lastContext = v;
      },
      // [pushContext]
      //
      // On stack, before: ...
      // On stack, after: currentContext, ...
      //
      // Pushes the value of the current context onto the stack.
      pushContext: function() {
        this.pushStackLiteral(this.contextName(this.lastContext));
      },
      // [lookupOnContext]
      //
      // On stack, before: ...
      // On stack, after: currentContext[name], ...
      //
      // Looks up the value of `name` on the current context and pushes
      // it onto the stack.
      lookupOnContext: function(v, p, S, w) {
        var T = 0;
        !w && this.options.compat && !this.lastContext ? this.push(this.depthedLookup(v[T++])) : this.pushContext(), this.resolvePath("context", v, T, p, S);
      },
      // [lookupBlockParam]
      //
      // On stack, before: ...
      // On stack, after: blockParam[name], ...
      //
      // Looks up the value of `parts` on the given block param and pushes
      // it onto the stack.
      lookupBlockParam: function(v, p) {
        this.useBlockParams = !0, this.push(["blockParams[", v[0], "][", v[1], "]"]), this.resolvePath("context", p, 1);
      },
      // [lookupData]
      //
      // On stack, before: ...
      // On stack, after: data, ...
      //
      // Push the data lookup operator
      lookupData: function(v, p, S) {
        v ? this.pushStackLiteral("container.data(data, " + v + ")") : this.pushStackLiteral("data"), this.resolvePath("data", p, 0, !0, S);
      },
      resolvePath: function(v, p, S, w, T) {
        var A = this;
        if (this.options.strict || this.options.assumeObjects) {
          this.push(b(this.options.strict && T, this, p, S, v));
          return;
        }
        for (var D = p.length; S < D; S++)
          this.replaceStack(function(E) {
            var N = A.nameLookup(E, p[S], v);
            return w ? [" && ", N] : [" != null ? ", N, " : ", E];
          });
      },
      // [resolvePossibleLambda]
      //
      // On stack, before: value, ...
      // On stack, after: resolved value, ...
      //
      // If the `value` is a lambda, replace it on the stack by
      // the return value of the lambda
      resolvePossibleLambda: function() {
        this.push([this.aliasable("container.lambda"), "(", this.popStack(), ", ", this.contextName(0), ")"]);
      },
      // [pushStringParam]
      //
      // On stack, before: ...
      // On stack, after: string, currentContext, ...
      //
      // This opcode is designed for use in string mode, which
      // provides the string value of a parameter along with its
      // depth rather than resolving it immediately.
      pushStringParam: function(v, p) {
        this.pushContext(), this.pushString(p), p !== "SubExpression" && (typeof v == "string" ? this.pushString(v) : this.pushStackLiteral(v));
      },
      emptyHash: function(v) {
        this.trackIds && this.push("{}"), this.stringParams && (this.push("{}"), this.push("{}")), this.pushStackLiteral(v ? "undefined" : "{}");
      },
      pushHash: function() {
        this.hash && this.hashes.push(this.hash), this.hash = { values: {}, types: [], contexts: [], ids: [] };
      },
      popHash: function() {
        var v = this.hash;
        this.hash = this.hashes.pop(), this.trackIds && this.push(this.objectLiteral(v.ids)), this.stringParams && (this.push(this.objectLiteral(v.contexts)), this.push(this.objectLiteral(v.types))), this.push(this.objectLiteral(v.values));
      },
      // [pushString]
      //
      // On stack, before: ...
      // On stack, after: quotedString(string), ...
      //
      // Push a quoted version of `string` onto the stack
      pushString: function(v) {
        this.pushStackLiteral(this.quotedString(v));
      },
      // [pushLiteral]
      //
      // On stack, before: ...
      // On stack, after: value, ...
      //
      // Pushes a value onto the stack. This operation prevents
      // the compiler from creating a temporary variable to hold
      // it.
      pushLiteral: function(v) {
        this.pushStackLiteral(v);
      },
      // [pushProgram]
      //
      // On stack, before: ...
      // On stack, after: program(guid), ...
      //
      // Push a program expression onto the stack. This takes
      // a compile-time guid and converts it into a runtime-accessible
      // expression.
      pushProgram: function(v) {
        v != null ? this.pushStackLiteral(this.programExpression(v)) : this.pushStackLiteral(null);
      },
      // [registerDecorator]
      //
      // On stack, before: hash, program, params..., ...
      // On stack, after: ...
      //
      // Pops off the decorator's parameters, invokes the decorator,
      // and inserts the decorator into the decorators list.
      registerDecorator: function(v, p) {
        var S = this.nameLookup("decorators", p, "decorator"), w = this.setupHelperArgs(p, v);
        this.decorators.push(["fn = ", this.decorators.functionCall(S, "", ["fn", "props", "container", w]), " || fn;"]);
      },
      // [invokeHelper]
      //
      // On stack, before: hash, inverse, program, params..., ...
      // On stack, after: result of helper invocation
      //
      // Pops off the helper's parameters, invokes the helper,
      // and pushes the helper's return value onto the stack.
      //
      // If the helper is not found, `helperMissing` is called.
      invokeHelper: function(v, p, S) {
        var w = this.popStack(), T = this.setupHelper(v, p), A = [];
        S && A.push(T.name), A.push(w), this.options.strict || A.push(this.aliasable("container.hooks.helperMissing"));
        var D = ["(", this.itemsSeparatedBy(A, "||"), ")"], E = this.source.functionCall(D, "call", T.callParams);
        this.push(E);
      },
      itemsSeparatedBy: function(v, p) {
        var S = [];
        S.push(v[0]);
        for (var w = 1; w < v.length; w++)
          S.push(p, v[w]);
        return S;
      },
      // [invokeKnownHelper]
      //
      // On stack, before: hash, inverse, program, params..., ...
      // On stack, after: result of helper invocation
      //
      // This operation is used when the helper is known to exist,
      // so a `helperMissing` fallback is not required.
      invokeKnownHelper: function(v, p) {
        var S = this.setupHelper(v, p);
        this.push(this.source.functionCall(S.name, "call", S.callParams));
      },
      // [invokeAmbiguous]
      //
      // On stack, before: hash, inverse, program, params..., ...
      // On stack, after: result of disambiguation
      //
      // This operation is used when an expression like `{{foo}}`
      // is provided, but we don't know at compile-time whether it
      // is a helper or a path.
      //
      // This operation emits more code than the other options,
      // and can be avoided by passing the `knownHelpers` and
      // `knownHelpersOnly` flags at compile-time.
      invokeAmbiguous: function(v, p) {
        this.useRegister("helper");
        var S = this.popStack();
        this.emptyHash();
        var w = this.setupHelper(0, v, p), T = this.lastHelper = this.nameLookup("helpers", v, "helper"), A = ["(", "(helper = ", T, " || ", S, ")"];
        this.options.strict || (A[0] = "(helper = ", A.push(" != null ? helper : ", this.aliasable("container.hooks.helperMissing"))), this.push(["(", A, w.paramsInit ? ["),(", w.paramsInit] : [], "),", "(typeof helper === ", this.aliasable('"function"'), " ? ", this.source.functionCall("helper", "call", w.callParams), " : helper))"]);
      },
      // [invokePartial]
      //
      // On stack, before: context, ...
      // On stack after: result of partial invocation
      //
      // This operation pops off a context, invokes a partial with that context,
      // and pushes the result of the invocation back.
      invokePartial: function(v, p, S) {
        var w = [], T = this.setupParams(p, 1, w);
        v && (p = this.popStack(), delete T.name), S && (T.indent = JSON.stringify(S)), T.helpers = "helpers", T.partials = "partials", T.decorators = "container.decorators", v ? w.unshift(p) : w.unshift(this.nameLookup("partials", p, "partial")), this.options.compat && (T.depths = "depths"), T = this.objectLiteral(T), w.push(T), this.push(this.source.functionCall("container.invokePartial", "", w));
      },
      // [assignToHash]
      //
      // On stack, before: value, ..., hash, ...
      // On stack, after: ..., hash, ...
      //
      // Pops a value off the stack and assigns it to the current hash
      assignToHash: function(v) {
        var p = this.popStack(), S = void 0, w = void 0, T = void 0;
        this.trackIds && (T = this.popStack()), this.stringParams && (w = this.popStack(), S = this.popStack());
        var A = this.hash;
        S && (A.contexts[v] = S), w && (A.types[v] = w), T && (A.ids[v] = T), A.values[v] = p;
      },
      pushId: function(v, p, S) {
        v === "BlockParam" ? this.pushStackLiteral("blockParams[" + p[0] + "].path[" + p[1] + "]" + (S ? " + " + JSON.stringify("." + S) : "")) : v === "PathExpression" ? this.pushString(p) : v === "SubExpression" ? this.pushStackLiteral("true") : this.pushStackLiteral("null");
      },
      // HELPERS
      compiler: g,
      compileChildren: function(v, p) {
        for (var S = v.children, w = void 0, T = void 0, A = 0, D = S.length; A < D; A++) {
          w = S[A], T = new this.compiler();
          var E = this.matchExistingProgram(w);
          if (E == null) {
            this.context.programs.push("");
            var N = this.context.programs.length;
            w.index = N, w.name = "program" + N, this.context.programs[N] = T.compile(w, p, this.context, !this.precompile), this.context.decorators[N] = T.decorators, this.context.environments[N] = w, this.useDepths = this.useDepths || T.useDepths, this.useBlockParams = this.useBlockParams || T.useBlockParams, w.useDepths = this.useDepths, w.useBlockParams = this.useBlockParams;
          } else
            w.index = E.index, w.name = "program" + E.index, this.useDepths = this.useDepths || E.useDepths, this.useBlockParams = this.useBlockParams || E.useBlockParams;
        }
      },
      matchExistingProgram: function(v) {
        for (var p = 0, S = this.context.environments.length; p < S; p++) {
          var w = this.context.environments[p];
          if (w && w.equals(v))
            return w;
        }
      },
      programExpression: function(v) {
        var p = this.environment.children[v], S = [p.index, "data", p.blockParams];
        return (this.useBlockParams || this.useDepths) && S.push("blockParams"), this.useDepths && S.push("depths"), "container.program(" + S.join(", ") + ")";
      },
      useRegister: function(v) {
        this.registers[v] || (this.registers[v] = !0, this.registers.list.push(v));
      },
      push: function(v) {
        return v instanceof m || (v = this.source.wrap(v)), this.inlineStack.push(v), v;
      },
      pushStackLiteral: function(v) {
        this.push(new m(v));
      },
      pushSource: function(v) {
        this.pendingContent && (this.source.push(this.appendToBuffer(this.source.quotedString(this.pendingContent), this.pendingLocation)), this.pendingContent = void 0), v && this.source.push(v);
      },
      replaceStack: function(v) {
        var p = ["("], S = void 0, w = void 0, T = void 0;
        if (!this.isInline())
          throw new u.default("replaceStack on non-inline");
        var A = this.popStack(!0);
        if (A instanceof m)
          S = [A.value], p = ["(", S], T = !0;
        else {
          w = !0;
          var D = this.incrStack();
          p = ["((", this.push(D), " = ", A, ")"], S = this.topStack();
        }
        var E = v.call(this, S);
        T || this.popStack(), w && this.stackSlot--, this.push(p.concat(E, ")"));
      },
      incrStack: function() {
        return this.stackSlot++, this.stackSlot > this.stackVars.length && this.stackVars.push("stack" + this.stackSlot), this.topStackName();
      },
      topStackName: function() {
        return "stack" + this.stackSlot;
      },
      flushInline: function() {
        var v = this.inlineStack;
        this.inlineStack = [];
        for (var p = 0, S = v.length; p < S; p++) {
          var w = v[p];
          if (w instanceof m)
            this.compileStack.push(w);
          else {
            var T = this.incrStack();
            this.pushSource([T, " = ", w, ";"]), this.compileStack.push(T);
          }
        }
      },
      isInline: function() {
        return this.inlineStack.length;
      },
      popStack: function(v) {
        var p = this.isInline(), S = (p ? this.inlineStack : this.compileStack).pop();
        if (!v && S instanceof m)
          return S.value;
        if (!p) {
          if (!this.stackSlot)
            throw new u.default("Invalid stack pop");
          this.stackSlot--;
        }
        return S;
      },
      topStack: function() {
        var v = this.isInline() ? this.inlineStack : this.compileStack, p = v[v.length - 1];
        return p instanceof m ? p.value : p;
      },
      contextName: function(v) {
        return this.useDepths && v ? "depths[" + v + "]" : "depth" + v;
      },
      quotedString: function(v) {
        return this.source.quotedString(v);
      },
      objectLiteral: function(v) {
        return this.source.objectLiteral(v);
      },
      aliasable: function(v) {
        var p = this.aliases[v];
        return p ? (p.referenceCount++, p) : (p = this.aliases[v] = this.source.wrap(v), p.aliasable = !0, p.referenceCount = 1, p);
      },
      setupHelper: function(v, p, S) {
        var w = [], T = this.setupHelperArgs(p, v, w, S), A = this.nameLookup("helpers", p, "helper"), D = this.aliasable(this.contextName(0) + " != null ? " + this.contextName(0) + " : (container.nullContext || {})");
        return {
          params: w,
          paramsInit: T,
          name: A,
          callParams: [D].concat(w)
        };
      },
      setupParams: function(v, p, S) {
        var w = {}, T = [], A = [], D = [], E = !S, N = void 0;
        E && (S = []), w.name = this.quotedString(v), w.hash = this.popStack(), this.trackIds && (w.hashIds = this.popStack()), this.stringParams && (w.hashTypes = this.popStack(), w.hashContexts = this.popStack());
        var k = this.popStack(), M = this.popStack();
        (M || k) && (w.fn = M || "container.noop", w.inverse = k || "container.noop");
        for (var P = p; P--; )
          N = this.popStack(), S[P] = N, this.trackIds && (D[P] = this.popStack()), this.stringParams && (A[P] = this.popStack(), T[P] = this.popStack());
        return E && (w.args = this.source.generateArray(S)), this.trackIds && (w.ids = this.source.generateArray(D)), this.stringParams && (w.types = this.source.generateArray(A), w.contexts = this.source.generateArray(T)), this.options.data && (w.data = "data"), this.useBlockParams && (w.blockParams = "blockParams"), w;
      },
      setupHelperArgs: function(v, p, S, w) {
        var T = this.setupParams(v, p, S);
        return T.loc = JSON.stringify(this.source.currentLocation), T = this.objectLiteral(T), w ? (this.useRegister("options"), S.push("options"), ["options=", T]) : S ? (S.push(T), "") : T;
      }
    }, (function() {
      for (var y = "break else new var case finally return void catch for switch while continue function this with default if throw delete in try do instanceof typeof abstract enum int short boolean export interface static byte extends long super char final native synchronized class float package throws const goto private transient debugger implements protected volatile double import public let yield await null true false".split(" "), v = g.RESERVED_WORDS = {}, p = 0, S = y.length; p < S; p++)
        v[y[p]] = !0;
    })(), g.isValidJavaScriptVariableName = function(y) {
      return !g.RESERVED_WORDS[y] && /^[a-zA-Z_$][0-9a-zA-Z_$]*$/.test(y);
    };
    function b(y, v, p, S, w) {
      var T = v.popStack(), A = p.length;
      for (y && A--; S < A; S++)
        T = v.nameLookup(T, p[S], w);
      return y ? [v.aliasable("container.strict"), "(", T, ", ", v.quotedString(p[S]), ", ", JSON.stringify(v.source.currentLocation), " )"] : T;
    }
    n.default = g, e.exports = n.default;
  })(Vu, Vu.exports)), Vu.exports;
}
var Q0;
function qC() {
  return Q0 || (Q0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(A) {
      return A && A.__esModule ? A : { default: A };
    }
    var i = TC(), o = a(i), u = N_(), c = a(u), f = MC(), d = jC(), m = HC(), g = a(m), b = T_(), y = a(b), v = A_(), p = a(v), S = o.default.create;
    function w() {
      var A = S();
      return A.compile = function(D, E) {
        return d.compile(D, E, A);
      }, A.precompile = function(D, E) {
        return d.precompile(D, E, A);
      }, A.AST = c.default, A.Compiler = d.Compiler, A.JavaScriptCompiler = g.default, A.Parser = f.parser, A.parse = f.parse, A.parseWithoutProcessing = f.parseWithoutProcessing, A;
    }
    var T = w();
    T.create = w, p.default(T), T.Visitor = y.default, T.default = T, n.default = T, e.exports = n.default;
  })(Cu, Cu.exports)), Cu.exports;
}
var _n = qC();
function vs(e, n) {
  _n.helpers[e] || _n.registerHelper(e, n);
}
vs("add", (e, n) => Number(e) + Number(n));
vs("join", (e, n) => Array.isArray(e) ? e.join(typeof n == "string" ? n : ", ") : "");
vs("is_not_empty", function(e, n) {
  return e ? Array.isArray(e) ? e.length > 0 ? n.fn(this) : n.inverse(this) : typeof e == "object" && Object.keys(e).length > 0 ? n.fn(this) : typeof e != "object" && !Array.isArray(e) ? n.fn(this) : n.inverse(this) : n.inverse(this);
});
vs("indent", (e, n) => {
  const a = " ".repeat(Math.max(0, Number(e) || 0));
  return String(n ?? "").split(`
`).join(`
${a}`);
});
vs("json", (e) => JSON.stringify(e));
vs(
  "xmlEscape",
  (e) => String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")
);
const vr = SillyTavern.getContext();
new G1("dumb", {}).getSettings();
async function ZC({
  profileId: e,
  userPrompt: n,
  buildPromptOptions: a,
  continueFrom: i,
  session: o,
  allCharacters: u,
  entriesGroupByWorldName: c,
  promptSettings: f,
  formatDescription: d,
  mainContextList: m,
  includeUserMacro: g,
  maxResponseToken: b,
  targetField: y,
  outputFormat: v
}) {
  if (!e)
    throw new Error("No connection profile selected.");
  const p = vr.extensionSettings.connectionManager?.profiles?.find((k) => k.id === e);
  if (!p)
    throw new Error(`Connection profile with ID "${e}" not found.`);
  const S = p.api ? vr.CONNECT_API_MAP[p.api].selected : void 0;
  if (!S)
    throw new Error(`Could not determine API for profile "${p.name}".`);
  const w = {};
  w.char = o.fields.name.value ?? "{{char}}", w.user = g && Zr ? Zr : "{{user}}", w.persona = "{{persona}}", w.targetField = y, w.metadata = {
    system_prompt: o.metadata?.system_prompt ?? "",
    post_history_instructions: o.metadata?.post_history_instructions ?? "",
    creator_notes: o.metadata?.creator_notes ?? "",
    creator: o.metadata?.creator ?? "",
    character_version: o.metadata?.character_version ?? "",
    tags: o.metadata?.tags ?? []
  }, w.userInstructions = _n.compile(n.trim(), { noEscape: !0 })(w), w.fieldSpecificInstructions = _n.compile(
    o.draftFields[y]?.prompt ?? o.fields[y]?.prompt,
    { noEscape: !0 }
  )({
    ...w,
    char: y === "mes_example" ? "{{char}}" : w.char,
    user: y === "mes_example" ? "{{user}}" : w.user
  }), w.activeFormatInstructions = _n.compile(d.content, { noEscape: !0 })(
    w
  );
  {
    const k = [];
    o.selectedCharacterIndexes.forEach((M) => {
      const P = parseInt(M), Q = u[P];
      Q && k.push(Q);
    }), w.characters = k;
  }
  {
    const k = {};
    Object.entries(c).filter(
      ([M, P]) => P.length > 0 && o.selectedWorldNames.includes(M) && P.some((Q) => !Q.disable)
    ).forEach(([M, P]) => {
      k[M] = P.filter((Q) => !Q.disable);
    }), w.lorebooks = k;
  }
  {
    const k = {}, M = {}, P = {}, Q = y.startsWith("alternate_greetings_"), L = Gt.getSettings().contextToSend.dontSendOtherGreetings;
    Object.entries(o.fields).forEach(([X, de]) => {
      let le = !1;
      if (L) {
        const pe = X.startsWith("alternate_greetings_");
        Q ? le = pe && X !== y || X === "first_mes" : le = pe;
      }
      if (!le) {
        const pe = _n.compile(de.value, { noEscape: !0 })({
          ...w,
          char: X === "mes_example" ? "{{char}}" : w.char,
          user: X === "mes_example" ? "{{user}}" : w.user
        });
        br.includes(X) ? k[de.label] = pe : X.startsWith("alternate_greetings_") && (M[X] = pe);
      }
    }), Object.entries(o.draftFields || {}).forEach(([X, de]) => {
      P[de.label] = _n.compile(de.value, { noEscape: !0 })(w);
    });
    const G = {};
    Object.keys(k).length > 0 && (G.core = k), Object.keys(M).length > 0 && (G.alternate_greetings = M), Object.keys(P).length > 0 && (G.draft = P), w.fields = G;
  }
  const T = [];
  {
    const k = pC(
      o.metadata,
      Gt.getSettings().contextToSend.characterMetadata
    );
    k && T.push(k);
    for (const M of m) {
      if (M.promptName === "chatHistory") {
        const G = await t_(S, a);
        if (G.warnings && G.warnings.length > 0)
          for (const X of G.warnings)
            fe("warning", X);
        T.push(...G.result);
        continue;
      }
      let P = structuredClone(w);
      M.promptName === "stDescription" && (P.char = "{{char}}", P.user = "{{user}}");
      const Q = f[M.promptName];
      if (!Q)
        continue;
      const L = {
        role: M.role,
        content: _n.compile(Q.content, { noEscape: !0 })(P)
      };
      L.content = L.content.replaceAll("{{user}}", "[[[crec_veryUniqueUserPlaceHolder]]]"), L.content = L.content.replaceAll("{{char}}", "[[[crec_veryUniqueCharPlaceHolder]]]"), L.content = vr.substituteParams(L.content), L.content = L.content.replaceAll("[[[crec_veryUniqueUserPlaceHolder]]]", "{{user}}"), L.content = L.content.replaceAll("[[[crec_veryUniqueCharPlaceHolder]]]", "{{char}}"), L.content && T.push(L);
    }
    i && T.push({
      role: "assistant",
      content: l0(i, v)
    });
  }
  const A = await vr.ConnectionManagerRequestService.sendRequest(
    e,
    T,
    b
  ), D = i ? l0(i, v) + A.content : A.content, E = x_(D, v);
  let N;
  if (typeof E == "string")
    N = E;
  else if (typeof E == "object" && E !== null)
    if ("response" in E && typeof E.response == "string")
      N = E.response;
    else {
      const k = Object.values(E)[0];
      N = k ? String(k) : "";
    }
  else
    N = "";
  return N;
}
const ai = "SillyTavern-Character-Creator", M_ = "0.3.0", GC = "F_1.10", VC = {
  EXTENSION: "charCreator"
}, Qu = [
  "stDescription",
  "charDefinitions",
  "lorebookDefinitions",
  "xmlFormat",
  "jsonFormat",
  "noneFormat",
  "worldInfoCharDefinition",
  "existingFieldDefinitions",
  "taskDescription",
  "outputFormatInstructions",
  "personaDescription",
  "reviseJsonPrompt",
  "reviseXmlPrompt",
  "reviseTaskDescription"
], it = {
  stDescription: Ph,
  charDefinitions: Bh,
  lorebookDefinitions: g_,
  xmlFormat: aE,
  jsonFormat: iE,
  noneFormat: sE,
  worldInfoCharDefinition: v_,
  existingFieldDefinitions: Zo,
  taskDescription: Sp,
  outputFormatInstructions: bp,
  personaDescription: oE,
  reviseJsonPrompt: lE,
  reviseXmlPrompt: uE,
  reviseTaskDescription: cE
}, j_ = {
  version: M_,
  formatVersion: GC,
  profileId: "",
  maxContextType: "profile",
  maxContextValue: 16384,
  maxResponseToken: 1024,
  outputFormat: "xml",
  contextToSend: {
    stDescription: !0,
    messages: {
      type: "last",
      first: 10,
      last: 10,
      range: {
        start: 0,
        end: 10
      }
    },
    charCard: !0,
    existingFields: !0,
    worldInfo: !0,
    persona: !0,
    dontSendOtherGreetings: !1,
    characterMetadata: !1
  },
  defaultPromptEngineeringMode: "native",
  // Updated prompts structure
  prompts: {
    stDescription: {
      content: it.stDescription,
      isDefault: !0,
      label: "ST/Char Card Description"
    },
    charDefinitions: {
      content: it.charDefinitions,
      isDefault: !0,
      label: "Character Definition Template"
    },
    lorebookDefinitions: {
      content: it.lorebookDefinitions,
      isDefault: !0,
      label: "Lorebook Definition Template"
    },
    xmlFormat: {
      content: it.xmlFormat,
      isDefault: !0,
      label: "XML Format Description"
    },
    jsonFormat: {
      content: it.jsonFormat,
      isDefault: !0,
      label: "JSON Format Description"
    },
    noneFormat: {
      content: it.noneFormat,
      isDefault: !0,
      label: "Plain Text Format Description"
    },
    worldInfoCharDefinition: {
      content: it.worldInfoCharDefinition,
      isDefault: !0,
      label: "World Info Character Definition Template"
    },
    existingFieldDefinitions: {
      content: Zo,
      isDefault: !0,
      label: "Existing Fields Definition Template"
    },
    taskDescription: {
      content: Sp,
      isDefault: !0,
      label: "Task Description Template"
    },
    outputFormatInstructions: {
      content: bp,
      isDefault: !0,
      label: "Output Format Instructions"
    },
    personaDescription: {
      content: it.personaDescription,
      isDefault: !0,
      label: "User Persona Description Template"
    },
    reviseJsonPrompt: {
      content: it.reviseJsonPrompt,
      isDefault: !0,
      label: "Revise Session (JSON Mode)"
    },
    reviseXmlPrompt: {
      content: it.reviseXmlPrompt,
      isDefault: !0,
      label: "Revise Session (XML Mode)"
    },
    reviseTaskDescription: {
      content: it.reviseTaskDescription,
      isDefault: !0,
      label: "Revise Session Task Description"
    }
  },
  // Generic Prompt Presets
  promptPreset: "default",
  promptPresets: {
    default: {
      content: "Generate the field content based on the chat history and existing character details. Be creative but consistent."
    }
  },
  mainContextTemplatePreset: "default",
  mainContextTemplatePresets: {
    default: {
      prompts: [
        {
          enabled: !0,
          promptName: "chatHistory",
          role: "system"
        },
        {
          enabled: !0,
          promptName: "stDescription",
          role: "system"
        },
        {
          enabled: !0,
          promptName: "charDefinitions",
          role: "system"
        },
        {
          enabled: !0,
          promptName: "lorebookDefinitions",
          role: "system"
        },
        {
          enabled: !0,
          promptName: "existingFieldDefinitions",
          role: "system"
        },
        {
          enabled: !0,
          promptName: "personaDescription",
          role: "system"
        },
        {
          enabled: !0,
          promptName: "outputFormatInstructions",
          role: "system"
        },
        {
          enabled: !0,
          promptName: "taskDescription",
          role: "user"
        }
      ]
    }
  },
  // World Info
  showSaveAsWorldInfoEntry: {
    show: !1
  }
};
function qh(e) {
  const a = e.replace(/[^\w\s]/g, "").split(/\s+/).filter(Boolean);
  let i = !1;
  return a.map((o, u) => {
    const c = o.replace(/^\d+/, "");
    if (c) {
      const f = i ? `${c[0].toUpperCase()}${c.slice(1).toLowerCase()}` : c.toLowerCase();
      return i || (i = !0), f;
    }
    return "";
  }).join("");
}
const Gt = new G1(VC.EXTENSION, j_);
async function YC() {
  return new Promise((e, n) => {
    Gt.initializeSettings({
      strategy: [
        {
          from: "*",
          to: "F_1.4",
          action(a) {
            return {
              profileId: a?.profileId ?? "",
              maxContextType: a?.maxContextType ?? "profile",
              maxContextValue: a?.maxContextValue ?? 16384,
              maxResponseToken: a?.maxResponseToken ?? 1024,
              outputFormat: a?.outputFormat ?? "xml",
              contextToSend: {
                ...a?.contextToSend,
                persona: !0
              },
              // Updated prompts structure
              prompts: {
                stDescription: {
                  content: it.stDescription,
                  isDefault: !0,
                  label: "ST/Char Card Description"
                },
                charDefinitions: {
                  content: it.charDefinitions,
                  isDefault: !0,
                  label: "Character Definition Template"
                },
                lorebookDefinitions: {
                  content: it.lorebookDefinitions,
                  isDefault: !0,
                  label: "Lorebook Definition Template"
                },
                xmlFormat: {
                  content: it.xmlFormat,
                  isDefault: !0,
                  label: "XML Format Description"
                },
                jsonFormat: {
                  content: it.jsonFormat,
                  isDefault: !0,
                  label: "JSON Format Description"
                },
                noneFormat: {
                  content: it.noneFormat,
                  isDefault: !0,
                  label: "Plain Text Format Description"
                },
                worldInfoCharDefinition: {
                  content: it.worldInfoCharDefinition,
                  isDefault: !0,
                  label: "World Info Character Definition Template"
                },
                existingFieldDefinitions: {
                  content: Zo,
                  isDefault: !0,
                  label: "Existing Fields Definition Template"
                },
                taskDescription: {
                  content: Sp,
                  isDefault: !0,
                  label: "Task Description Template"
                },
                outputFormatInstructions: {
                  content: bp,
                  isDefault: !0,
                  label: "Output Format Instructions"
                },
                personaDescription: {
                  content: it.personaDescription,
                  isDefault: !0,
                  label: "User Persona Description Template"
                }
              },
              // Generic Prompt Presets
              promptPreset: a?.default ?? "default",
              promptPresets: a?.promptPresets ?? {
                default: {
                  content: "Generate the field content based on the chat history and existing character details. Be creative but consistent."
                }
              },
              mainContextTemplatePreset: "default",
              mainContextTemplatePresets: {
                default: {
                  prompts: [
                    {
                      enabled: !0,
                      promptName: "chatHistory",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "stDescription",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "charDefinitions",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "lorebookDefinitions",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "existingFieldDefinitions",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "personaDescription",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "outputFormatInstructions",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "taskDescription",
                      role: "user"
                    }
                  ]
                }
              },
              // World Info
              showSaveAsWorldInfoEntry: a?.showSaveAsWorldInfoEntry ?? {
                show: a?.showSaveAsWorldInfoEntry.show ?? !1
              }
            };
          }
        },
        {
          from: "F_1.4",
          to: "F_1.5",
          action(a) {
            return {
              ...a,
              // Update persona
              prompts: {
                ...a?.prompts,
                personaDescription: {
                  content: it.personaDescription,
                  isDefault: !0,
                  label: "User Persona Description Template"
                }
              },
              // Reset default main context
              mainContextTemplatePresets: {
                ...a?.mainContextTemplatePresets,
                default: {
                  prompts: [
                    {
                      enabled: !0,
                      promptName: "chatHistory",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "stDescription",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "charDefinitions",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "lorebookDefinitions",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "existingFieldDefinitions",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "personaDescription",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "outputFormatInstructions",
                      role: "system"
                    },
                    {
                      enabled: !0,
                      promptName: "taskDescription",
                      role: "user"
                    }
                  ]
                }
              }
            };
          }
        },
        {
          from: "F_1.5",
          to: "F_1.6",
          async action(a) {
            return await fe("info", `[${ai}] Added Alternate Greetings.`), {
              ...a,
              prompts: {
                ...a?.prompts,
                stDescription: {
                  content: it.stDescription,
                  isDefault: !0,
                  label: "ST/Char Card Description"
                },
                charDefinitions: {
                  content: it.charDefinitions,
                  isDefault: !0,
                  label: "Character Definition Template"
                },
                worldInfoCharDefinition: {
                  content: it.worldInfoCharDefinition,
                  isDefault: !0,
                  label: "World Info Character Definition Template"
                },
                existingFieldDefinitions: {
                  content: Zo,
                  isDefault: !0,
                  label: "Existing Fields Definition Template"
                }
              }
            };
          }
        },
        {
          from: "F_1.6",
          to: "F_1.7",
          async action(a) {
            const i = {
              ...a
            };
            return a.prompts.stDescription.isDefault && (i.prompts.stDescription.content = Ph), i;
          }
        },
        {
          from: "F_1.7",
          to: "F_1.8",
          action(a) {
            const i = {
              ...a,
              defaultPromptEngineeringMode: "native"
            };
            return i.prompts || (i.prompts = {}), i.prompts.reviseJsonPrompt = {
              content: it.reviseJsonPrompt,
              isDefault: !0,
              label: "Revise Session (JSON Mode)"
            }, i.prompts.reviseXmlPrompt = {
              content: it.reviseXmlPrompt,
              isDefault: !0,
              label: "Revise Session (XML Mode)"
            }, i.prompts.reviseTaskDescription = {
              content: it.reviseTaskDescription,
              isDefault: !0,
              label: "Revise Session Task Description"
            }, a.prompts.charDefinitions.isDefault && (i.prompts.charDefinitions.content = Bh), a.prompts.lorebookDefinitions.isDefault && (i.prompts.lorebookDefinitions.content = g_), a.prompts.existingFieldDefinitions.isDefault && (i.prompts.existingFieldDefinitions.content = Zo), i;
          }
        },
        {
          from: "F_1.8",
          to: "F_1.9",
          action(a) {
            const i = {
              ...a
            };
            return a.prompts.stDescription.isDefault && (i.prompts.stDescription.content = Ph), i;
          }
        },
        {
          from: "F_1.9",
          to: "F_1.10",
          action(a) {
            const i = {
              ...a
            };
            return a.prompts.charDefinitions.isDefault && (i.prompts.charDefinitions.content = Bh), a.prompts.worldInfoCharDefinition.isDefault && (i.prompts.worldInfoCharDefinition.content = v_), i;
          }
        }
      ]
    }).then((a) => {
      e();
    }).catch((a) => {
      console.error(`[${ai}] Error initializing settings:`, a), fe("error", `[${ai}] Failed to initialize settings: ${a.message}`), vr.Popup.show.confirm(
        `[${ai}] Failed to load settings. This might be due to an update. Reset settings to default?`,
        "Extension Error"
      ).then((i) => {
        i && (Gt.resetSettings(), fe("success", `[${ai}] Settings reset. Reloading may be required.`), e());
      });
    });
  });
}
const we = ({ children: e, className: n, overrideDefaults: a = !1, ...i }) => {
  const o = J.useMemo(() => {
    const u = [];
    return a || u.push("menu_button", "interactable"), u.push(n), u.filter(Boolean).join(" ");
  }, [a, n]);
  return /* @__PURE__ */ x.jsx("button", { className: o, ...i, children: e });
}, $C = ({ label: e, className: n, overrideDefaults: a = !1, type: i = "text", ...o }) => {
  const u = J.useMemo(() => {
    const c = [];
    return a || (i === "text" || i === "number" || i === "password" || i === "email" || i === "search") && c.push("text_pole"), c.push(n), c.filter(Boolean).join(" ");
  }, [a, n, i]);
  if (i === "checkbox") {
    const c = a ? n : `checkbox_label ${n ?? ""}`.trim();
    return /* @__PURE__ */ x.jsxs("label", { className: c, children: [
      /* @__PURE__ */ x.jsx("input", { type: "checkbox", ...o }),
      e && /* @__PURE__ */ x.jsx("span", { children: e })
    ] });
  }
  return /* @__PURE__ */ x.jsx("input", { type: i, className: u, ...o });
}, bc = ({ children: e, className: n, overrideDefaults: a = !1, ...i }) => {
  const o = J.useMemo(() => {
    const u = [];
    return a || u.push("text_pole"), u.push(n), u.filter(Boolean).join(" ");
  }, [a, n]);
  return /* @__PURE__ */ x.jsx("select", { className: o, ...i, children: e });
}, Qn = ({ children: e, className: n, overrideDefaults: a = !1, ...i }) => {
  const o = J.useMemo(() => {
    const u = [];
    return a || u.push("text_pole", "textarea_compact"), u.push(n), u.filter(Boolean).join(" ");
  }, [a, n]);
  return /* @__PURE__ */ x.jsx("textarea", { className: o, ...i, children: e });
};
var XC = Z1(), Rn = /* @__PURE__ */ ((e) => (e[e.TEXT = 1] = "TEXT", e[e.CONFIRM = 2] = "CONFIRM", e[e.INPUT = 3] = "INPUT", e[e.DISPLAY = 4] = "DISPLAY", e))(Rn || {}), wa = /* @__PURE__ */ ((e) => (e[e.AFFIRMATIVE = 1] = "AFFIRMATIVE", e[e.NEGATIVE = 0] = "NEGATIVE", e[e.CANCELLED = null] = "CANCELLED", e))(wa || {});
const QC = SillyTavern.getContext(), hs = ({
  content: e,
  type: n,
  inputValue: a = "",
  options: i = {},
  preventEscape: o = !1,
  onComplete: u
}) => {
  var c;
  const f = J.useRef(null), d = J.useRef(null), [m, g] = J.useState(!1), [b, y] = J.useState(null), v = J.useRef(QC.uuidv4()), p = J.useRef({
    id: v.current,
    type: n,
    dlg: null,
    mainInput: null,
    lastFocus: null,
    value: void 0,
    result: void 0,
    inputResults: void 0
  });
  J.useEffect(() => {
    const A = f.current;
    if (!A) return;
    const D = (E) => {
      E.preventDefault(), o || S(wa.CANCELLED);
    };
    return A.addEventListener("cancel", D), p.current.dlg = A, p.current.mainInput = d.current, Wi.util.popups.push(p.current), A.showModal || (A.classList.add("poly_dialog"), Oy.registerDialog(A), new ResizeObserver((E) => {
      for (const N of E)
        Oy.reposition(N.target);
    }).observe(A)), A.showModal(), Yd(), () => {
      Ty(Wi.util.popups, p.current), Yd(), A.removeEventListener("cancel", D);
    };
  }, []);
  const S = async (A) => {
    var D, E;
    let N = A;
    if (n === Rn.INPUT && (A >= wa.AFFIRMATIVE ? N = (D = d.current) == null ? void 0 : D.value : A === wa.NEGATIVE ? N = !1 : A === wa.CANCELLED ? N = null : N = !1), (E = i.customInputs) != null && E.length) {
      const M = new Map(
        i.customInputs.map((P) => {
          var Q;
          const L = (Q = f.current) == null ? void 0 : Q.querySelector(`#${P.id}`);
          return [L.id, L.checked];
        })
      );
      p.current.inputResults = M;
    }
    if (p.current.result = A, p.current.value = N, i.onClosing && !await i.onClosing(p.current)) {
      g(!0), p.current.value = void 0, p.current.result = void 0, p.current.inputResults = void 0;
      return;
    }
    g(!1), Wi.util.lastResult = {
      value: N,
      result: A,
      inputResults: p.current.inputResults
    };
    const k = f.current;
    k && (k.setAttribute("closing", ""), Yd(), cx(k, async () => {
      var M;
      if (k.close(), i.onClose && await i.onClose(p.current), Ty(Wi.util.popups, p.current), Wi.util.popups.length > 0) {
        const P = (M = document.activeElement) == null ? void 0 : M.closest(".popup"), Q = P?.getAttribute("data-id"), L = Wi.util.popups.find((G) => G.id === Q);
        L && L.lastFocus && L.lastFocus.focus();
      }
      u(N);
    }));
  }, w = (A) => {
    A.target instanceof HTMLElement && A.target !== f.current && (y(A.target), p.current.lastFocus = A.target);
  }, T = async (A) => {
  };
  return XC.createPortal(
    /* @__PURE__ */ x.jsx(
      "dialog",
      {
        ref: f,
        className: (() => {
          const A = ["popup"];
          return i.wide && A.push("wide_dialogue_popup"), i.wider && A.push("wider_dialogue_popup"), i.large && A.push("large_dialogue_popup"), i.transparent && A.push("transparent_dialogue_popup"), i.allowHorizontalScrolling && A.push("horizontal_scrolling_dialogue_popup"), i.allowVerticalScrolling && A.push("vertical_scrolling_dialogue_popup"), i.animation && A.push(`popup--animation-${i.animation}`), A.join(" ");
        })(),
        "data-id": v.current,
        onKeyDown: T,
        onFocus: w,
        children: /* @__PURE__ */ x.jsxs("div", { className: "popup-body", children: [
          /* @__PURE__ */ x.jsx("div", { className: "popup-content", children: e }),
          n === Rn.INPUT && /* @__PURE__ */ x.jsx(
            "textarea",
            {
              ref: d,
              className: "popup-input text_pole result-control auto-select",
              rows: i.rows ?? 1,
              defaultValue: a,
              "data-result": "1",
              "data-result-event": "submit"
            }
          ),
          i.customInputs && /* @__PURE__ */ x.jsx("div", { className: "popup-inputs", children: i.customInputs.map((A) => /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label justifyCenter", htmlFor: A.id, children: [
            /* @__PURE__ */ x.jsx("input", { type: "checkbox", id: A.id, defaultChecked: A.defaultState }),
            /* @__PURE__ */ x.jsx("span", { "data-i18n": A.label, children: A.label }),
            A.tooltip && /* @__PURE__ */ x.jsx(
              "div",
              {
                className: "fa-solid fa-circle-info opacity50p",
                title: A.tooltip,
                "data-i18n": `[title]${A.tooltip}`
              }
            )
          ] }, A.id)) }),
          n !== Rn.DISPLAY && /* @__PURE__ */ x.jsxs("div", { className: "popup-controls", children: [
            (c = i.customButtons) == null ? void 0 : c.map((A, D) => {
              const E = typeof A == "string" ? { text: A, result: D + 2 } : A;
              return /* @__PURE__ */ x.jsx(
                "div",
                {
                  className: `menu_button popup-button-custom result-control ${E.classes ?? ""}`,
                  "data-result": E.result,
                  onClick: () => {
                    var N;
                    (N = E.action) == null || N.call(E), S(E.result ?? D + 2);
                  },
                  "data-i18n": E.text,
                  children: E.text
                },
                D
              );
            }),
            n !== Rn.DISPLAY && i.okButton !== !1 && /* @__PURE__ */ x.jsx(
              "div",
              {
                className: "popup-button-ok menu_button result-control",
                onClick: () => S(wa.AFFIRMATIVE),
                "data-result": "1",
                children: typeof i.okButton == "string" ? i.okButton : "OK"
              }
            ),
            n !== Rn.DISPLAY && i.cancelButton !== !1 && /* @__PURE__ */ x.jsx(
              "div",
              {
                className: "popup-button-cancel menu_button result-control",
                onClick: () => S(wa.NEGATIVE),
                "data-result": "0",
                children: typeof i.cancelButton == "string" ? i.cancelButton : "Cancel"
              }
            )
          ] }),
          n === Rn.DISPLAY && /* @__PURE__ */ x.jsx(
            "div",
            {
              className: "popup-button-close right_menu_button fa-solid fa-circle-xmark",
              onClick: () => S(wa.CANCELLED),
              "data-result": "0",
              title: "Close popup",
              "data-i18n": "[title]Close popup"
            }
          )
        ] })
      }
    ),
    document.body
  );
}, Oo = (e, n, a) => {
  if (!e || !e.api)
    return !1;
  const i = a[e.api];
  if (!i || !Object.hasOwn(n, i.selected))
    return !1;
  switch (i.selected) {
    case "openai":
      return !!i.source;
    case "textgenerationwebui":
      return !!i.type;
  }
  return !1;
}, Hr = SillyTavern.getContext(), R_ = ({
  initialSelectedProfileId: e,
  allowedTypes: n = { openai: "Chat Completion", textgenerationwebui: "Text Completion" },
  placeholder: a = "Select a Connection Profile",
  onChange: i,
  onCreate: o,
  onUpdate: u,
  onDelete: c
}) => {
  const [f, d] = J.useState(e ?? ""), [m, g] = J.useState(Date.now()), { isEnabled: b, profiles: y, connectApiMap: v } = J.useMemo(() => {
    var w, T;
    return (w = Hr.extensionSettings.disabledExtensions) != null && w.includes("connection-manager") ? (console.error("Connection Manager extension is disabled."), { isEnabled: !1, profiles: [], connectApiMap: {} }) : {
      isEnabled: !0,
      profiles: ((T = Hr.extensionSettings.connectionManager) == null ? void 0 : T.profiles) ?? [],
      connectApiMap: Hr.CONNECT_API_MAP
    };
  }, [m]);
  J.useEffect(() => {
    if (!b) return;
    const w = (D) => {
      Oo(D, n, v) && (g(Date.now()), o?.(D));
    }, T = (D, E) => {
      const N = Oo(D, n, v), k = Oo(E, n, v);
      (N || k) && g(Date.now()), u?.(D, E), f === D.id && !k && (d(""), i?.(void 0));
    }, A = (D) => {
      Oo(D, n, v) && (g(Date.now()), c?.(D), f === D.id && (d(""), i?.(void 0)));
    };
    return Hr.eventSource.on("CONNECTION_PROFILE_CREATED", w), Hr.eventSource.on("CONNECTION_PROFILE_UPDATED", T), Hr.eventSource.on("CONNECTION_PROFILE_DELETED", A), () => {
      Hr.eventSource.removeListener("CONNECTION_PROFILE_CREATED", w), Hr.eventSource.removeListener("CONNECTION_PROFILE_UPDATED", T), Hr.eventSource.removeListener("CONNECTION_PROFILE_DELETED", A);
    };
  }, [b, f, n, v, i, o, u, c]);
  const p = J.useMemo(() => {
    if (!b) return [];
    const w = y.filter((A) => Oo(A, n, v)), T = {};
    for (const [A, D] of Object.entries(n))
      T[A] = { label: D, profiles: [] };
    for (const A of w) {
      const D = v[A.api];
      T[D.selected] && T[D.selected].profiles.push(A);
    }
    for (const A of Object.values(T))
      A.profiles.sort((D, E) => (D.name ?? "").localeCompare(E.name ?? ""));
    return Object.values(T).filter((A) => A.profiles.length > 0);
  }, [b, y, n, v]), S = J.useCallback(
    (w) => {
      const T = w.target.value;
      d(T);
      const A = y.find((D) => D.id === T);
      i?.(A);
    },
    [y, i]
  );
  return b ? /* @__PURE__ */ x.jsxs(bc, { value: f, onChange: S, children: [
    /* @__PURE__ */ x.jsx("option", { value: "", children: a }),
    p.map((w) => /* @__PURE__ */ x.jsx("optgroup", { label: w.label, children: w.profiles.map((T) => /* @__PURE__ */ x.jsx("option", { value: T.id, children: T.name }, T.id)) }, w.label))
  ] }) : /* @__PURE__ */ x.jsx(bc, { disabled: !0, value: "", children: /* @__PURE__ */ x.jsx("option", { children: "Connection Manager disabled" }) });
}, JC = dc.memo(
  ({ item: e, showToggleButton: n, showDeleteButton: a, showSelectInput: i, onToggle: o, onDelete: u, onSelectChange: c }) => {
    const {
      id: f,
      label: d,
      enabled: m,
      canDelete: g = !0,
      canToggle: b = !0,
      showSelect: y = !0,
      canSelect: v = !0,
      selectOptions: p = [],
      selectValue: S
    } = e, w = {
      display: "flex",
      alignItems: "center",
      padding: "8px 12px",
      border: "1px solid var(--SmartThemeBorderColor, #ccc)",
      color: "var(--SmartThemeBodyColor, #333)",
      marginBottom: "2px",
      opacity: n && !m ? 0.6 : 1
    }, T = { cursor: "pointer", flexShrink: 0 }, A = { display: "inline-block", flexShrink: 0, marginRight: "10px" };
    return /* @__PURE__ */ x.jsxs("li", { className: "sortable-list-item", style: w, "data-id": f, children: [
      /* @__PURE__ */ x.jsx(
        "span",
        {
          className: "drag-handle fas fa-bars",
          style: { cursor: "grab", marginRight: "10px", color: "var(--SmartThemeBodyColor, #555)", flexShrink: 0 }
        }
      ),
      /* @__PURE__ */ x.jsx(
        "span",
        {
          className: "item-label",
          style: {
            flexGrow: 1,
            marginRight: "10px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap"
          },
          children: d
        }
      ),
      i && y && v && /* @__PURE__ */ x.jsx(
        bc,
        {
          value: S,
          onChange: (D) => c(f, D.target.value),
          disabled: !m,
          style: { marginRight: "10px", flexShrink: 0, width: "unset" },
          children: p.length === 0 ? /* @__PURE__ */ x.jsx("option", { disabled: !0, children: "--" }) : p.map((D) => /* @__PURE__ */ x.jsx("option", { value: D.value, children: D.label }, D.value))
        }
      ),
      i && (!y || !v) && /* @__PURE__ */ x.jsx("span", { style: A }),
      n && b && /* @__PURE__ */ x.jsx(
        we,
        {
          overrideDefaults: !0,
          className: `toggle-button fas ${m ? "fa-toggle-on" : "fa-toggle-off"}`,
          style: {
            ...T,
            marginRight: "10px",
            fontSize: "1.2em",
            color: m ? "var(--success-color, #4CAF50)" : "var(--SmartThemeBodyColor, #555)",
            backgroundColor: "transparent",
            border: "none"
          },
          onClick: () => o(f)
        }
      ),
      n && !b && /* @__PURE__ */ x.jsx("span", { style: A }),
      a && g && /* @__PURE__ */ x.jsx(
        we,
        {
          overrideDefaults: !0,
          className: "delete-button fas fa-trash-can",
          style: {
            ...T,
            color: "var(--error-color, #f44336)",
            backgroundColor: "transparent",
            border: "none"
          },
          onClick: () => u(f)
        }
      ),
      a && !g && /* @__PURE__ */ x.jsx("span", { style: { ...A, marginRight: 0 } })
    ] });
  }
), KC = ({
  items: e,
  onItemsChange: n,
  showToggleButton: a = !1,
  showDeleteButton: i = !1,
  showSelectInput: o = !1,
  sortableJsOptions: u = {}
}) => {
  const c = J.useRef(null), f = J.useRef(null);
  J.useEffect(() => (c.current && (f.current = De.create(c.current, {
    handle: ".drag-handle",
    animation: 150,
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    filter: "select, button, .toggle-button, .delete-button",
    // Prevent drag on controls
    preventOnFilter: !1,
    ...u,
    onEnd: (b) => {
      const { oldIndex: y, newIndex: v } = b;
      if (y === void 0 || v === void 0 || y === v)
        return;
      const p = Array.from(e), [S] = p.splice(y, 1);
      p.splice(v, 0, S), n(p);
    }
  })), () => {
    var b;
    (b = f.current) == null || b.destroy(), f.current = null;
  }), [e, n, u]);
  const d = (b) => {
    n(e.map((y) => y.id === b ? { ...y, enabled: !y.enabled } : y));
  }, m = (b) => {
    n(e.filter((y) => y.id !== b));
  }, g = (b, y) => {
    n(e.map((v) => v.id === b ? { ...v, selectValue: y } : v));
  };
  return /* @__PURE__ */ x.jsx("ul", { ref: c, className: "sortable-list", style: { listStyle: "none", padding: 0, margin: 0 }, children: e.map((b) => /* @__PURE__ */ x.jsx(
    JC,
    {
      item: b,
      showToggleButton: a,
      showDeleteButton: i,
      showSelectInput: o,
      onToggle: d,
      onDelete: m,
      onSelectChange: g
    },
    b.id
  )) });
}, Ju = ({
  items: e,
  value: n,
  onChange: a,
  placeholder: i = "Select items...",
  closeOnSelect: o = !1,
  multiple: u = !0,
  disabled: c = !1,
  onBeforeSelection: f,
  enableSearch: d = !1,
  searchPlaceholder: m = "Search...",
  searchNoResultsText: g = "No results found",
  searchFuseOptions: b,
  inputClasses: y,
  containerClasses: v
}) => {
  const [p, S] = J.useState(!1), [w, T] = J.useState(""), A = J.useRef(null);
  J.useEffect(() => {
    const M = (P) => {
      A.current && !A.current.contains(P.target) && S(!1);
    };
    return document.addEventListener("mousedown", M), () => document.removeEventListener("mousedown", M);
  }, []), J.useEffect(() => {
    p || T("");
  }, [p]);
  const D = J.useMemo(() => {
    if (!d) return null;
    const M = {
      includeScore: !1,
      threshold: 0.4,
      keys: ["label", "value"],
      ...b
    };
    return new gs(e, M);
  }, [e, d, b]), E = J.useMemo(() => !d || !w.trim() || !D ? e : D.search(w.trim()).map((M) => M.item), [e, w, d, D]), N = async (M) => {
    let P;
    u ? P = n.includes(M) ? n.filter((Q) => Q !== M) : [...n, M] : P = n.includes(M) ? [] : [M], !(f && !await Promise.resolve(f(n, P))) && (a(P), o && S(!1));
  }, k = J.useMemo(() => {
    var M;
    return n.length === 0 ? i : n.length === 1 ? ((M = e.find((P) => P.value === n[0])) == null ? void 0 : M.label) ?? n[0] : `${n.length} items selected`;
  }, [n, e, i]);
  return /* @__PURE__ */ x.jsxs(
    "div",
    {
      ref: A,
      className: `fancy-dropdown-container ${v ?? ""}`,
      style: {
        position: "relative",
        userSelect: "none",
        opacity: c ? 0.6 : 1,
        pointerEvents: c ? "none" : "auto"
      },
      children: [
        /* @__PURE__ */ x.jsxs(
          "div",
          {
            className: "fancy-dropdown-trigger",
            onClick: () => !c && S(!p),
            style: {
              padding: "8px 12px",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-color)",
              color: "var(--text-color)",
              borderRadius: "4px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            },
            children: [
              /* @__PURE__ */ x.jsx("span", { className: "fancy-dropdown-trigger-text", children: k }),
              /* @__PURE__ */ x.jsx("i", { className: `fas ${p ? "fa-chevron-up" : "fa-chevron-down"}`, style: { marginLeft: "8px" } })
            ]
          }
        ),
        p && /* @__PURE__ */ x.jsxs(
          "div",
          {
            className: "fancy-dropdown-list",
            style: {
              position: "absolute",
              top: "100%",
              left: "0",
              right: "0",
              maxHeight: "300px",
              zIndex: 1050,
              border: "1px solid var(--border-color)",
              borderTop: "none",
              backgroundColor: "var(--bg-color-popup, var(--bg-color-secondary, var(--greyCAIbg, var(--grey30))))",
              color: "var(--text-color)",
              borderRadius: "0 0 4px 4px",
              boxShadow: "0 4px 8px var(--black50a)",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column"
            },
            children: [
              d && /* @__PURE__ */ x.jsx(
                "div",
                {
                  style: {
                    padding: "8px",
                    borderBottom: "1px solid var(--border-color)",
                    position: "sticky",
                    top: 0,
                    backgroundColor: "inherit"
                  },
                  children: /* @__PURE__ */ x.jsx(
                    $C,
                    {
                      type: "text",
                      placeholder: m,
                      value: w,
                      onChange: (M) => T(M.target.value),
                      autoFocus: !0,
                      className: y
                    }
                  )
                }
              ),
              /* @__PURE__ */ x.jsx("ul", { style: { listStyle: "none", margin: 0, padding: 0 }, children: E.length > 0 ? E.map((M) => /* @__PURE__ */ x.jsx(
                WC,
                {
                  item: M,
                  isSelected: n.includes(M.value),
                  onClick: N
                },
                M.value
              )) : /* @__PURE__ */ x.jsx(
                "div",
                {
                  style: {
                    padding: "8px 12px",
                    textAlign: "center",
                    color: "var(--text-color-secondary, var(--grey50))"
                  },
                  children: g
                }
              ) })
            ]
          }
        )
      ]
    }
  );
}, WC = dc.memo(({ item: e, isSelected: n, onClick: a }) => {
  const [i, o] = J.useState(!1);
  return /* @__PURE__ */ x.jsxs(
    "li",
    {
      onClick: () => a(e.value),
      onMouseEnter: () => o(!0),
      onMouseLeave: () => o(!1),
      style: {
        padding: "8px 12px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: n ? "var(--accent-color-bg, var(--link-color))" : i ? "var(--hover-color, var(--white20a))" : "transparent"
      },
      children: [
        /* @__PURE__ */ x.jsx("span", { children: e.label }),
        n && /* @__PURE__ */ x.jsx("i", { className: "checkmark fa-solid fa-check", style: { marginLeft: "8px" } })
      ]
    }
  );
}), yh = SillyTavern.getContext(), Sc = ({
  value: e,
  items: n,
  readOnlyValues: a = [],
  label: i,
  onChange: o,
  onItemsChange: u,
  enableCreate: c = !1,
  enableRename: f = !1,
  enableDelete: d = !1,
  onCreate: m,
  onRename: g,
  onDelete: b,
  buttons: y
}) => {
  const v = J.useMemo(() => n.find((A) => A.value === e), [n, e]), p = J.useCallback((A) => A ? a.includes(A) : !1, [a]), S = async () => {
    const A = await yh.Popup.show.input(
      `Create a new ${i}`,
      `Please enter a name for the new ${i}:`,
      ""
    );
    if (!A || A.trim() === "") return;
    const D = A.trim();
    if (n.some((N) => N.value === D)) {
      await fe("warning", `A ${i} with this name already exists.`);
      return;
    }
    let E = { value: D, label: D };
    if (m) {
      const N = await Promise.resolve(m(D));
      if (!N.confirmed) return;
      N.value && (typeof N.value == "string" ? E = { value: N.value, label: N.value } : E = N.value);
    }
    u([...n, E]), o(E.value, e);
  }, w = async () => {
    if (!v) {
      await fe("warning", `Please select a ${i} to rename.`);
      return;
    }
    if (p(v.value)) {
      await fe("warning", `This ${i} cannot be renamed as it is read-only.`);
      return;
    }
    const A = await yh.Popup.show.input(
      `Rename ${i}`,
      `Please enter a new name for "${v.label}":`,
      v.label
    );
    if (!A || A.trim() === "" || A.trim() === v.value) return;
    const D = A.trim();
    if (n.some((k) => k.value === D)) {
      await fe("warning", `A ${i} with this name already exists.`);
      return;
    }
    let E = { value: D, label: D };
    if (g) {
      const k = await Promise.resolve(g(v.value, D));
      if (!k.confirmed) return;
      k.value && (typeof k.value == "string" ? E = { value: k.value, label: k.value } : E = k.value);
    }
    const N = n.map((k) => k.value === v.value ? E : k);
    u(N), o(E.value, e);
  }, T = async () => {
    var A;
    if (!v) {
      await fe("warning", `Please select a ${i} to delete.`);
      return;
    }
    if (p(v.value)) {
      await fe("warning", `This ${i} cannot be deleted as it is read-only.`);
      return;
    }
    if (!await yh.Popup.show.confirm(
      `Delete ${i}`,
      `Are you sure you want to delete "${v.label}"?`
    ) || b && !await Promise.resolve(b(v.value)))
      return;
    const D = n.findIndex((k) => k.value === v.value), E = n.filter((k) => k.value !== v.value);
    u(E);
    let N;
    if (E.length > 0) {
      const k = Math.min(D, E.length - 1);
      N = (A = E[k]) == null ? void 0 : A.value;
    }
    o(N, e);
  };
  return /* @__PURE__ */ x.jsxs("div", { className: "preset-select-container", style: { display: "flex", alignItems: "center" }, children: [
    /* @__PURE__ */ x.jsx(bc, { value: e ?? "", onChange: (A) => o(A.target.value, e), children: n.map((A) => /* @__PURE__ */ x.jsx("option", { value: A.value, children: A.label }, A.value)) }),
    c && /* @__PURE__ */ x.jsx(
      we,
      {
        className: "fa-solid fa-file-circle-plus",
        title: `Create a new ${i}`,
        onClick: S,
        "data-i18n": `[title]Create a new ${i}`
      }
    ),
    f && /* @__PURE__ */ x.jsx(
      we,
      {
        className: "fa-solid fa-pencil",
        title: `Rename selected ${i}`,
        onClick: w,
        disabled: !v,
        "data-i18n": `[title]Rename selected ${i}`
      }
    ),
    d && /* @__PURE__ */ x.jsx(
      we,
      {
        className: "fa-solid fa-trash-can",
        title: `Delete selected ${i}`,
        onClick: T,
        disabled: !v,
        "data-i18n": `[title]Delete selected ${i}`
      }
    ),
    y?.map((A) => /* @__PURE__ */ x.jsx(
      we,
      {
        className: A.icon,
        title: A.title,
        onClick: A.onClick,
        disabled: A.disabled,
        "data-i18n": A.i18n ? `[title]${A.i18n}` : void 0
      },
      A.key
    ))
  ] });
}, z_ = () => {
  const [, e] = J.useState(0);
  return J.useCallback(() => {
    e((a) => a + 1);
  }, []);
}, _h = SillyTavern.getContext(), e3 = () => {
  const e = z_(), n = Gt.getSettings(), [a, i] = J.useState(Qu[0]), o = J.useCallback(
    (E) => {
      const N = Gt.getSettings();
      E(N), Gt.saveSettings(), e();
    },
    [e]
  ), u = J.useMemo(
    () => Object.keys(n.mainContextTemplatePresets).map((E) => ({ value: E, label: E })),
    [n.mainContextTemplatePresets]
  ), c = J.useMemo(
    () => Object.entries(n.prompts).map(([E, N]) => ({
      value: E,
      label: `${N.label} (${E})`
    })),
    [n.prompts]
  ), f = J.useMemo(() => {
    const E = n.mainContextTemplatePresets[n.mainContextTemplatePreset];
    return E ? E.prompts.map((N) => {
      const k = n.prompts[N.promptName], M = k ? `${k.label} (${N.promptName})` : N.promptName;
      return {
        id: N.promptName,
        label: M,
        enabled: N.enabled,
        selectValue: N.role,
        selectOptions: [
          { value: "user", label: "User" },
          { value: "assistant", label: "Assistant" },
          { value: "system", label: "System" }
        ]
      };
    }) : [];
  }, [n.mainContextTemplatePreset, n.mainContextTemplatePresets, n.prompts]), d = (E) => {
    o((N) => {
      N.mainContextTemplatePreset = E ?? "default";
    });
  }, m = (E) => {
    o((N) => {
      const k = {};
      E.forEach((M) => {
        k[M.value] = N.mainContextTemplatePresets[M.value] ?? structuredClone(
          N.mainContextTemplatePresets[N.mainContextTemplatePreset] ?? N.mainContextTemplatePresets.default
        );
      }), N.mainContextTemplatePresets = k;
    });
  }, g = (E) => {
    o((N) => {
      const k = E.map((Q) => ({
        promptName: Q.id,
        enabled: Q.enabled,
        role: Q.selectValue ?? "user"
      })), M = {
        ...N.mainContextTemplatePresets[N.mainContextTemplatePreset],
        prompts: k
      }, P = {
        ...N.mainContextTemplatePresets,
        [N.mainContextTemplatePreset]: M
      };
      N.mainContextTemplatePresets = P;
    });
  }, b = async () => {
    await _h.Popup.show.confirm("Restore default", "Are you sure?") && o((N) => {
      N.mainContextTemplatePresets = {
        ...N.mainContextTemplatePresets,
        default: structuredClone(j_.mainContextTemplatePresets.default)
      }, N.mainContextTemplatePreset === "default" ? e() : N.mainContextTemplatePreset = "default";
    });
  }, y = (E) => {
    o((N) => {
      const k = E.map((L) => L.value);
      Object.keys(N.prompts).filter((L) => !k.includes(L)).forEach((L) => {
        Object.values(N.mainContextTemplatePresets).forEach((G) => {
          G.prompts = G.prompts.filter((X) => X.promptName !== L);
        });
      });
      const Q = {};
      E.forEach((L) => {
        Q[L.value] = N.prompts[L.value] ?? { content: "", isDefault: !1, label: L.label };
      }), N.prompts = Q;
    });
  }, v = (E) => {
    const N = qh(E);
    return N ? n.prompts[N] ? (fe("error", `Prompt name already exists: ${N}`), { confirmed: !1 }) : (o((k) => {
      k.prompts = {
        ...k.prompts,
        [N]: { content: k.prompts[a]?.content ?? "", isDefault: !1, label: E }
      };
      const M = Object.fromEntries(
        Object.entries(k.mainContextTemplatePresets).map(([P, Q]) => [
          P,
          {
            ...Q,
            prompts: [...Q.prompts, { enabled: !0, promptName: N, role: "user" }]
          }
        ])
      );
      k.mainContextTemplatePresets = M;
    }), i(N), { confirmed: !0, value: N }) : (fe("error", `Invalid prompt name: ${E}`), { confirmed: !1 });
  }, p = (E, N) => {
    const k = qh(N);
    return k ? n.prompts[k] ? (fe("error", `Prompt name already exists: ${k}`), { confirmed: !1 }) : (o((M) => {
      const { [E]: P, ...Q } = M.prompts;
      M.prompts = {
        ...Q,
        [k]: { ...P, label: N }
      };
      const L = Object.fromEntries(
        Object.entries(M.mainContextTemplatePresets).map(([G, X]) => [
          G,
          {
            ...X,
            prompts: X.prompts.map((de) => de.promptName === E ? { ...de, promptName: k } : de)
          }
        ])
      );
      M.mainContextTemplatePresets = L;
    }), i(k), { confirmed: !0, value: k }) : (fe("error", `Invalid prompt name: ${N}`), { confirmed: !1 });
  }, S = (E) => {
    const N = E.target.value;
    o((k) => {
      const M = k.prompts[a];
      M && (k.prompts = {
        ...k.prompts,
        [a]: {
          ...M,
          // Copy existing properties
          content: N,
          isDefault: Qu.includes(a) ? it[a] === N : !1
        }
      });
    });
  }, w = async () => {
    const E = n.prompts[a];
    if (!E) return fe("warning", "No prompt selected.");
    await _h.Popup.show.confirm("Restore Default", `Restore default for "${E.label}"?`) && o((k) => {
      k.prompts = {
        ...k.prompts,
        [a]: {
          ...k.prompts[a],
          content: it[a]
        }
      };
    });
  }, T = async () => {
    await _h.Popup.show.confirm("Reset Everything", "Are you sure? This cannot be undone.") && (Gt.resetSettings(), e(), fe("success", "Settings have been reset."));
  }, A = n.prompts[a], D = Qu.includes(a);
  return /* @__PURE__ */ x.jsxs("div", { className: "charCreator_settings", children: [
    /* @__PURE__ */ x.jsxs("div", { style: { marginTop: "10px" }, children: [
      /* @__PURE__ */ x.jsxs("div", { className: "title_restorable", children: [
        /* @__PURE__ */ x.jsx("span", { children: "Main Context Template" }),
        /* @__PURE__ */ x.jsx(
          we,
          {
            className: "fa-solid fa-undo",
            title: "Restore main context template to default",
            onClick: b
          }
        )
      ] }),
      /* @__PURE__ */ x.jsx(
        Sc,
        {
          label: "Template",
          items: u,
          value: n.mainContextTemplatePreset,
          readOnlyValues: ["default"],
          onChange: d,
          onItemsChange: m,
          enableCreate: !0,
          enableRename: !0,
          enableDelete: !0
        }
      ),
      /* @__PURE__ */ x.jsx("div", { style: { marginTop: "5px" }, children: /* @__PURE__ */ x.jsx(
        KC,
        {
          items: f,
          onItemsChange: g,
          showSelectInput: !0,
          showToggleButton: !0
        }
      ) })
    ] }),
    /* @__PURE__ */ x.jsx("hr", { style: { margin: "10px 0" } }),
    /* @__PURE__ */ x.jsxs("div", { style: { marginTop: "10px" }, children: [
      /* @__PURE__ */ x.jsxs("div", { className: "title_restorable", children: [
        /* @__PURE__ */ x.jsx("span", { children: "Prompt Templates" }),
        D && /* @__PURE__ */ x.jsx(
          we,
          {
            className: "fa-solid fa-undo",
            title: "Restore selected prompt to default",
            onClick: w
          }
        )
      ] }),
      /* @__PURE__ */ x.jsx(
        Sc,
        {
          label: "Prompt",
          items: c,
          value: a,
          readOnlyValues: Qu,
          onChange: (E) => i(E ?? ""),
          onItemsChange: y,
          onCreate: v,
          onRename: p,
          enableCreate: !0,
          enableRename: !0,
          enableDelete: !0
        }
      ),
      /* @__PURE__ */ x.jsx(
        Qn,
        {
          value: A?.content ?? "",
          onChange: S,
          placeholder: "Edit the selected prompt template here...",
          rows: 6,
          style: { marginTop: "5px", width: "100%" }
        }
      )
    ] }),
    /* @__PURE__ */ x.jsx("hr", { style: { margin: "15px 0" } }),
    /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", style: { marginTop: "15px" }, children: [
      /* @__PURE__ */ x.jsx(
        "input",
        {
          type: "checkbox",
          checked: n.showSaveAsWorldInfoEntry.show,
          onChange: (E) => o((N) => {
            N.showSaveAsWorldInfoEntry.show = E.target.checked;
          })
        }
      ),
      'Show "Save as World Info Entry" option in popup'
    ] }),
    /* @__PURE__ */ x.jsx("hr", { style: { margin: "15px 0" } }),
    /* @__PURE__ */ x.jsx("div", { style: { textAlign: "center", marginTop: "15px" }, children: /* @__PURE__ */ x.jsxs(we, { className: "danger_button", style: { width: "auto" }, onClick: T, children: [
      /* @__PURE__ */ x.jsx("i", { style: { marginRight: "10px" }, className: "fa-solid fa-triangle-exclamation" }),
      "I messed up, reset everything"
    ] }) })
  ] });
}, t3 = (e) => {
  const [n, a] = J.useState(null), [i, o] = J.useState(!1), u = J.useCallback((c) => {
    a(c);
  }, []);
  return J.useEffect(() => {
    if (!n) return;
    const c = (d) => o(d <= e);
    if (c(n.getBoundingClientRect().width), typeof ResizeObserver > "u") return;
    const f = new ResizeObserver((d) => {
      const m = d[0];
      m && c(m.contentRect.width);
    });
    return f.observe(n), () => f.disconnect();
  }, [n, e]), { containerRef: u, isNarrow: i };
}, J0 = ({
  fieldId: e,
  label: n,
  value: a,
  prompt: i,
  large: o = !1,
  rows: u = 3,
  promptEnabled: c = !0,
  isDraft: f = !1,
  isGenerating: d = !1,
  onValueChange: m,
  onPromptChange: g,
  onGenerate: b,
  onContinue: y,
  onClear: v,
  onCompare: p,
  onDelete: S,
  onOpenReviseSessions: w
}) => /* @__PURE__ */ x.jsxs("div", { className: `character-field ${f ? "draft-field" : "core-field"}`, children: [
  /* @__PURE__ */ x.jsx("label", { children: n }),
  /* @__PURE__ */ x.jsxs("div", { className: `field-container ${o ? "large-field" : ""}`, children: [
    /* @__PURE__ */ x.jsx(Qn, { value: a, onChange: (T) => m(e, T.target.value), rows: u }),
    /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexDirection: "column" }, children: [
      /* @__PURE__ */ x.jsx(we, { onClick: () => b(e), disabled: d, title: "Generate field content", children: d ? /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-spinner fa-spin" }) : /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-wand-magic-sparkles" }) }),
      /* @__PURE__ */ x.jsx(we, { onClick: () => y(e), disabled: d, title: "Continue from current content", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-arrow-right" }) }),
      /* @__PURE__ */ x.jsx(we, { onClick: () => v(e), title: "Clear field content", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-eraser" }) }),
      w && !f && // Disabling for draft fields initially for simplicity
      /* @__PURE__ */ x.jsx(we, { onClick: () => w(e), title: "Revise with AI chat", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-comments" }) }),
      !f && p && /* @__PURE__ */ x.jsx(we, { onClick: () => p(e), title: "Compare with loaded character", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-code-compare" }) }),
      f && S && /* @__PURE__ */ x.jsx(we, { onClick: () => S(e), title: "Delete Draft Field", className: "danger_button", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-trash-can" }) })
    ] })
  ] }),
  c && /* @__PURE__ */ x.jsx("div", { className: "field-prompt-container", children: /* @__PURE__ */ x.jsx(
    Qn,
    {
      value: i,
      onChange: (T) => g(e, T.target.value),
      placeholder: `Enter additional prompt for ${n.toLowerCase()}...`,
      rows: 3
    }
  ) })
] }), n3 = SillyTavern.getContext(), r3 = ({
  greetings: e,
  onGreetingsChange: n,
  onGenerate: a,
  onContinue: i,
  onCompare: o,
  isGenerating: u
}) => {
  const [c, f] = J.useState(0);
  J.useEffect(() => {
    c >= e.length && e.length > 0 ? f(e.length - 1) : e.length === 0 && f(0);
  }, [e, c]);
  const d = () => {
    const y = [...e, { value: "", prompt: "" }];
    n(y), f(y.length - 1);
  }, m = async () => {
    if (e.length === 0) return;
    if (await n3.Popup.show.confirm("Delete Greeting", "Are you sure?")) {
      const v = e.filter((p, S) => S !== c);
      n(v);
    }
  }, g = (y, v, p) => {
    const S = [...e];
    S[y][v] = p, n(S);
  }, b = e[c];
  return /* @__PURE__ */ x.jsxs("div", { className: "character-field alternate-greetings-field", children: [
    /* @__PURE__ */ x.jsx("label", { children: "Alternate Greetings" }),
    /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }, children: [
      /* @__PURE__ */ x.jsx(
        "div",
        {
          className: "alternate-greetings-tabs",
          style: { display: "flex", flexWrap: "wrap", gap: "5px", flexGrow: 1 },
          children: e.map((y, v) => /* @__PURE__ */ x.jsxs(
            we,
            {
              onClick: () => f(v),
              className: `menu_button ${v === c ? "active" : ""}`,
              children: [
                "Greeting ",
                v + 1
              ]
            },
            v
          ))
        }
      ),
      /* @__PURE__ */ x.jsxs(we, { onClick: d, title: "Add a new alternate greeting", children: [
        /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-plus" }),
        " Add"
      ] })
    ] }),
    e.length === 0 ? /* @__PURE__ */ x.jsx("p", { className: "subtle", children: 'No alternate greetings defined. Click "Add" to create one.' }) : /* @__PURE__ */ x.jsxs("div", { className: "field-container", children: [
      /* @__PURE__ */ x.jsxs("div", { style: { flexGrow: 1 }, children: [
        /* @__PURE__ */ x.jsx(
          Qn,
          {
            value: b?.value ?? "",
            onChange: (y) => g(c, "value", y.target.value),
            rows: 8,
            placeholder: "Enter greeting content..."
          }
        ),
        /* @__PURE__ */ x.jsx("div", { className: "field-prompt-container", style: { marginTop: "5px" }, children: /* @__PURE__ */ x.jsx(
          Qn,
          {
            value: b?.prompt ?? "",
            onChange: (y) => g(c, "prompt", y.target.value),
            rows: 2,
            placeholder: "Enter specific prompt for this greeting..."
          }
        ) })
      ] }),
      /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexDirection: "column" }, children: [
        /* @__PURE__ */ x.jsx(we, { onClick: () => a(c), disabled: u, title: "Generate greeting", children: u ? /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-spinner fa-spin" }) : /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-wand-magic-sparkles" }) }),
        /* @__PURE__ */ x.jsx(we, { onClick: () => i(c), disabled: u, title: "Continue greeting", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-arrow-right" }) }),
        /* @__PURE__ */ x.jsx(
          we,
          {
            onClick: () => g(c, "value", ""),
            disabled: u,
            title: "Clear greeting",
            children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-eraser" })
          }
        ),
        /* @__PURE__ */ x.jsx(we, { onClick: () => o(c), disabled: u, title: "Compare greeting", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-code-compare" }) }),
        /* @__PURE__ */ x.jsx(
          we,
          {
            onClick: m,
            disabled: u,
            title: "Delete greeting",
            className: "danger_button",
            children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-trash-can" })
          }
        )
      ] })
    ] })
  ] });
};
var ka = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.diff = function(n, a, i) {
      i === void 0 && (i = {});
      var o;
      typeof i == "function" ? (o = i, i = {}) : "callback" in i && (o = i.callback);
      var u = this.castInput(n, i), c = this.castInput(a, i), f = this.removeEmpty(this.tokenize(u, i)), d = this.removeEmpty(this.tokenize(c, i));
      return this.diffWithOptionsObj(f, d, i, o);
    }, e.prototype.diffWithOptionsObj = function(n, a, i, o) {
      var u = this, c, f = function(E) {
        if (E = u.postProcess(E, i), o) {
          setTimeout(function() {
            o(E);
          }, 0);
          return;
        } else
          return E;
      }, d = a.length, m = n.length, g = 1, b = d + m;
      i.maxEditLength != null && (b = Math.min(b, i.maxEditLength));
      var y = (c = i.timeout) !== null && c !== void 0 ? c : 1 / 0, v = Date.now() + y, p = [{ oldPos: -1, lastComponent: void 0 }], S = this.extractCommon(p[0], a, n, 0, i);
      if (p[0].oldPos + 1 >= m && S + 1 >= d)
        return f(this.buildValues(p[0].lastComponent, a, n));
      var w = -1 / 0, T = 1 / 0, A = function() {
        for (var E = Math.max(w, -g); E <= Math.min(T, g); E += 2) {
          var N = void 0, k = p[E - 1], M = p[E + 1];
          k && (p[E - 1] = void 0);
          var P = !1;
          if (M) {
            var Q = M.oldPos - E;
            P = M && 0 <= Q && Q < d;
          }
          var L = k && k.oldPos + 1 < m;
          if (!P && !L) {
            p[E] = void 0;
            continue;
          }
          if (!L || P && k.oldPos < M.oldPos ? N = u.addToPath(M, !0, !1, 0, i) : N = u.addToPath(k, !1, !0, 1, i), S = u.extractCommon(N, a, n, E, i), N.oldPos + 1 >= m && S + 1 >= d)
            return f(u.buildValues(N.lastComponent, a, n)) || !0;
          p[E] = N, N.oldPos + 1 >= m && (T = Math.min(T, E - 1)), S + 1 >= d && (w = Math.max(w, E + 1));
        }
        g++;
      };
      if (o)
        (function E() {
          setTimeout(function() {
            if (g > b || Date.now() > v)
              return o(void 0);
            A() || E();
          }, 0);
        })();
      else
        for (; g <= b && Date.now() <= v; ) {
          var D = A();
          if (D)
            return D;
        }
    }, e.prototype.addToPath = function(n, a, i, o, u) {
      var c = n.lastComponent;
      return c && !u.oneChangePerToken && c.added === a && c.removed === i ? {
        oldPos: n.oldPos + o,
        lastComponent: { count: c.count + 1, added: a, removed: i, previousComponent: c.previousComponent }
      } : {
        oldPos: n.oldPos + o,
        lastComponent: { count: 1, added: a, removed: i, previousComponent: c }
      };
    }, e.prototype.extractCommon = function(n, a, i, o, u) {
      for (var c = a.length, f = i.length, d = n.oldPos, m = d - o, g = 0; m + 1 < c && d + 1 < f && this.equals(i[d + 1], a[m + 1], u); )
        m++, d++, g++, u.oneChangePerToken && (n.lastComponent = { count: 1, previousComponent: n.lastComponent, added: !1, removed: !1 });
      return g && !u.oneChangePerToken && (n.lastComponent = { count: g, previousComponent: n.lastComponent, added: !1, removed: !1 }), n.oldPos = d, m;
    }, e.prototype.equals = function(n, a, i) {
      return i.comparator ? i.comparator(n, a) : n === a || !!i.ignoreCase && n.toLowerCase() === a.toLowerCase();
    }, e.prototype.removeEmpty = function(n) {
      for (var a = [], i = 0; i < n.length; i++)
        n[i] && a.push(n[i]);
      return a;
    }, e.prototype.castInput = function(n, a) {
      return n;
    }, e.prototype.tokenize = function(n, a) {
      return Array.from(n);
    }, e.prototype.join = function(n) {
      return n.join("");
    }, e.prototype.postProcess = function(n, a) {
      return n;
    }, Object.defineProperty(e.prototype, "useLongestToken", {
      get: function() {
        return !1;
      },
      enumerable: !1,
      configurable: !0
    }), e.prototype.buildValues = function(n, a, i) {
      for (var o = [], u; n; )
        o.push(n), u = n.previousComponent, delete n.previousComponent, n = u;
      o.reverse();
      for (var c = o.length, f = 0, d = 0, m = 0; f < c; f++) {
        var g = o[f];
        if (g.removed)
          g.value = this.join(i.slice(m, m + g.count)), m += g.count;
        else {
          if (!g.added && this.useLongestToken) {
            var b = a.slice(d, d + g.count);
            b = b.map(function(y, v) {
              var p = i[m + v];
              return p.length > y.length ? p : y;
            }), g.value = this.join(b);
          } else
            g.value = this.join(a.slice(d, d + g.count));
          d += g.count, g.added || (m += g.count);
        }
      }
      return o;
    }, e;
  })()
), a3 = /* @__PURE__ */ (function() {
  var e = function(n, a) {
    return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(i, o) {
      i.__proto__ = o;
    } || function(i, o) {
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (i[u] = o[u]);
    }, e(n, a);
  };
  return function(n, a) {
    if (typeof a != "function" && a !== null)
      throw new TypeError("Class extends value " + String(a) + " is not a constructor or null");
    e(n, a);
    function i() {
      this.constructor = n;
    }
    n.prototype = a === null ? Object.create(a) : (i.prototype = a.prototype, new i());
  };
})(), i3 = (
  /** @class */
  (function(e) {
    a3(n, e);
    function n() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return n;
  })(ka)
);
new i3();
function K0(e, n) {
  var a;
  for (a = 0; a < e.length && a < n.length; a++)
    if (e[a] != n[a])
      return e.slice(0, a);
  return e.slice(0, a);
}
function W0(e, n) {
  var a;
  if (!e || !n || e[e.length - 1] != n[n.length - 1])
    return "";
  for (a = 0; a < e.length && a < n.length; a++)
    if (e[e.length - (a + 1)] != n[n.length - (a + 1)])
      return e.slice(-a);
  return e.slice(-a);
}
function Zh(e, n, a) {
  if (e.slice(0, n.length) != n)
    throw Error("string ".concat(JSON.stringify(e), " doesn't start with prefix ").concat(JSON.stringify(n), "; this is a bug"));
  return a + e.slice(n.length);
}
function Gh(e, n, a) {
  if (!n)
    return e + a;
  if (e.slice(-n.length) != n)
    throw Error("string ".concat(JSON.stringify(e), " doesn't end with suffix ").concat(JSON.stringify(n), "; this is a bug"));
  return e.slice(0, -n.length) + a;
}
function Do(e, n) {
  return Zh(e, n, "");
}
function Ku(e, n) {
  return Gh(e, n, "");
}
function e1(e, n) {
  return n.slice(0, s3(e, n));
}
function s3(e, n) {
  var a = 0;
  e.length > n.length && (a = e.length - n.length);
  var i = n.length;
  e.length < n.length && (i = e.length);
  var o = Array(i), u = 0;
  o[0] = 0;
  for (var c = 1; c < i; c++) {
    for (n[c] == n[u] ? o[c] = o[u] : o[c] = u; u > 0 && n[c] != n[u]; )
      u = o[u];
    n[c] == n[u] && u++;
  }
  u = 0;
  for (var f = a; f < e.length; f++) {
    for (; u > 0 && e[f] != n[u]; )
      u = o[u];
    e[f] == n[u] && u++;
  }
  return u;
}
function ko(e) {
  var n;
  for (n = e.length - 1; n >= 0 && e[n].match(/\s/); n--)
    ;
  return e.substring(n + 1);
}
function Sa(e) {
  var n = e.match(/^\s*/);
  return n ? n[0] : "";
}
var L_ = /* @__PURE__ */ (function() {
  var e = function(n, a) {
    return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(i, o) {
      i.__proto__ = o;
    } || function(i, o) {
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (i[u] = o[u]);
    }, e(n, a);
  };
  return function(n, a) {
    if (typeof a != "function" && a !== null)
      throw new TypeError("Class extends value " + String(a) + " is not a constructor or null");
    e(n, a);
    function i() {
      this.constructor = n;
    }
    n.prototype = a === null ? Object.create(a) : (i.prototype = a.prototype, new i());
  };
})(), xc = "a-zA-Z0-9_\\u{C0}-\\u{FF}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}", o3 = new RegExp("[".concat(xc, "]+|\\s+|[^").concat(xc, "]"), "ug"), l3 = (
  /** @class */
  (function(e) {
    L_(n, e);
    function n() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return n.prototype.equals = function(a, i, o) {
      return o.ignoreCase && (a = a.toLowerCase(), i = i.toLowerCase()), a.trim() === i.trim();
    }, n.prototype.tokenize = function(a, i) {
      i === void 0 && (i = {});
      var o;
      if (i.intlSegmenter) {
        var u = i.intlSegmenter;
        if (u.resolvedOptions().granularity != "word")
          throw new Error('The segmenter passed must have a granularity of "word"');
        o = Array.from(u.segment(a), function(d) {
          return d.segment;
        });
      } else
        o = a.match(o3) || [];
      var c = [], f = null;
      return o.forEach(function(d) {
        /\s/.test(d) ? f == null ? c.push(d) : c.push(c.pop() + d) : f != null && /\s/.test(f) ? c[c.length - 1] == f ? c.push(c.pop() + d) : c.push(f + d) : c.push(d), f = d;
      }), c;
    }, n.prototype.join = function(a) {
      return a.map(function(i, o) {
        return o == 0 ? i : i.replace(/^\s+/, "");
      }).join("");
    }, n.prototype.postProcess = function(a, i) {
      if (!a || i.oneChangePerToken)
        return a;
      var o = null, u = null, c = null;
      return a.forEach(function(f) {
        f.added ? u = f : f.removed ? c = f : ((u || c) && t1(o, c, u, f), o = f, u = null, c = null);
      }), (u || c) && t1(o, c, u, null), a;
    }, n;
  })(ka)
), u3 = new l3();
function I_(e, n, a) {
  return u3.diff(e, n, a);
}
function t1(e, n, a, i) {
  if (n && a) {
    var o = Sa(n.value), u = ko(n.value), c = Sa(a.value), f = ko(a.value);
    if (e) {
      var d = K0(o, c);
      e.value = Gh(e.value, c, d), n.value = Do(n.value, d), a.value = Do(a.value, d);
    }
    if (i) {
      var m = W0(u, f);
      i.value = Zh(i.value, f, m), n.value = Ku(n.value, m), a.value = Ku(a.value, m);
    }
  } else if (a) {
    if (e) {
      var g = Sa(a.value);
      a.value = a.value.substring(g.length);
    }
    if (i) {
      var g = Sa(i.value);
      i.value = i.value.substring(g.length);
    }
  } else if (e && i) {
    var b = Sa(i.value), y = Sa(n.value), v = ko(n.value), p = K0(b, y);
    n.value = Do(n.value, p);
    var S = W0(Do(b, p), v);
    n.value = Ku(n.value, S), i.value = Zh(i.value, b, S), e.value = Gh(e.value, b, b.slice(0, b.length - S.length));
  } else if (i) {
    var w = Sa(i.value), T = ko(n.value), A = e1(T, w);
    n.value = Ku(n.value, A);
  } else if (e) {
    var D = ko(e.value), E = Sa(n.value), A = e1(D, E);
    n.value = Do(n.value, A);
  }
}
var c3 = (
  /** @class */
  (function(e) {
    L_(n, e);
    function n() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return n.prototype.tokenize = function(a) {
      var i = new RegExp("(\\r?\\n)|[".concat(xc, "]+|[^\\S\\n\\r]+|[^").concat(xc, "]"), "ug");
      return a.match(i) || [];
    }, n;
  })(ka)
);
new c3();
var f3 = /* @__PURE__ */ (function() {
  var e = function(n, a) {
    return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(i, o) {
      i.__proto__ = o;
    } || function(i, o) {
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (i[u] = o[u]);
    }, e(n, a);
  };
  return function(n, a) {
    if (typeof a != "function" && a !== null)
      throw new TypeError("Class extends value " + String(a) + " is not a constructor or null");
    e(n, a);
    function i() {
      this.constructor = n;
    }
    n.prototype = a === null ? Object.create(a) : (i.prototype = a.prototype, new i());
  };
})(), d3 = (
  /** @class */
  (function(e) {
    f3(n, e);
    function n() {
      var a = e !== null && e.apply(this, arguments) || this;
      return a.tokenize = P_, a;
    }
    return n.prototype.equals = function(a, i, o) {
      return o.ignoreWhitespace ? ((!o.newlineIsToken || !a.includes(`
`)) && (a = a.trim()), (!o.newlineIsToken || !i.includes(`
`)) && (i = i.trim())) : o.ignoreNewlineAtEof && !o.newlineIsToken && (a.endsWith(`
`) && (a = a.slice(0, -1)), i.endsWith(`
`) && (i = i.slice(0, -1))), e.prototype.equals.call(this, a, i, o);
    }, n;
  })(ka)
);
new d3();
function P_(e, n) {
  n.stripTrailingCr && (e = e.replace(/\r\n/g, `
`));
  var a = [], i = e.split(/(\n|\r\n)/);
  i[i.length - 1] || i.pop();
  for (var o = 0; o < i.length; o++) {
    var u = i[o];
    o % 2 && !n.newlineIsToken ? a[a.length - 1] += u : a.push(u);
  }
  return a;
}
var h3 = /* @__PURE__ */ (function() {
  var e = function(n, a) {
    return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(i, o) {
      i.__proto__ = o;
    } || function(i, o) {
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (i[u] = o[u]);
    }, e(n, a);
  };
  return function(n, a) {
    if (typeof a != "function" && a !== null)
      throw new TypeError("Class extends value " + String(a) + " is not a constructor or null");
    e(n, a);
    function i() {
      this.constructor = n;
    }
    n.prototype = a === null ? Object.create(a) : (i.prototype = a.prototype, new i());
  };
})(), p3 = (
  /** @class */
  (function(e) {
    h3(n, e);
    function n() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return n.prototype.tokenize = function(a) {
      return a.split(new RegExp("(?<=[.!?])(\\s+|$)"));
    }, n;
  })(ka)
);
new p3();
var m3 = /* @__PURE__ */ (function() {
  var e = function(n, a) {
    return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(i, o) {
      i.__proto__ = o;
    } || function(i, o) {
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (i[u] = o[u]);
    }, e(n, a);
  };
  return function(n, a) {
    if (typeof a != "function" && a !== null)
      throw new TypeError("Class extends value " + String(a) + " is not a constructor or null");
    e(n, a);
    function i() {
      this.constructor = n;
    }
    n.prototype = a === null ? Object.create(a) : (i.prototype = a.prototype, new i());
  };
})(), g3 = (
  /** @class */
  (function(e) {
    m3(n, e);
    function n() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return n.prototype.tokenize = function(a) {
      return a.split(/([{}:;,]|\s+)/);
    }, n;
  })(ka)
);
new g3();
var v3 = /* @__PURE__ */ (function() {
  var e = function(n, a) {
    return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(i, o) {
      i.__proto__ = o;
    } || function(i, o) {
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (i[u] = o[u]);
    }, e(n, a);
  };
  return function(n, a) {
    if (typeof a != "function" && a !== null)
      throw new TypeError("Class extends value " + String(a) + " is not a constructor or null");
    e(n, a);
    function i() {
      this.constructor = n;
    }
    n.prototype = a === null ? Object.create(a) : (i.prototype = a.prototype, new i());
  };
})(), y3 = (
  /** @class */
  (function(e) {
    v3(n, e);
    function n() {
      var a = e !== null && e.apply(this, arguments) || this;
      return a.tokenize = P_, a;
    }
    return Object.defineProperty(n.prototype, "useLongestToken", {
      get: function() {
        return !0;
      },
      enumerable: !1,
      configurable: !0
    }), n.prototype.castInput = function(a, i) {
      var o = i.undefinedReplacement, u = i.stringifyReplacer, c = u === void 0 ? function(f, d) {
        return typeof d > "u" ? o : d;
      } : u;
      return typeof a == "string" ? a : JSON.stringify(Vh(a, null, null, c), null, "  ");
    }, n.prototype.equals = function(a, i, o) {
      return e.prototype.equals.call(this, a.replace(/,([\r\n])/g, "$1"), i.replace(/,([\r\n])/g, "$1"), o);
    }, n;
  })(ka)
);
new y3();
function Vh(e, n, a, i, o) {
  n = n || [], a = a || [], i && (e = i(o === void 0 ? "" : o, e));
  var u;
  for (u = 0; u < n.length; u += 1)
    if (n[u] === e)
      return a[u];
  var c;
  if (Object.prototype.toString.call(e) === "[object Array]") {
    for (n.push(e), c = new Array(e.length), a.push(c), u = 0; u < e.length; u += 1)
      c[u] = Vh(e[u], n, a, i, String(u));
    return n.pop(), a.pop(), c;
  }
  if (e && e.toJSON && (e = e.toJSON()), typeof e == "object" && e !== null) {
    n.push(e), c = {}, a.push(c);
    var f = [], d;
    for (d in e)
      Object.prototype.hasOwnProperty.call(e, d) && f.push(d);
    for (f.sort(), u = 0; u < f.length; u += 1)
      d = f[u], c[d] = Vh(e[d], n, a, i, d);
    n.pop(), a.pop();
  } else
    c = e;
  return c;
}
var _3 = /* @__PURE__ */ (function() {
  var e = function(n, a) {
    return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(i, o) {
      i.__proto__ = o;
    } || function(i, o) {
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (i[u] = o[u]);
    }, e(n, a);
  };
  return function(n, a) {
    if (typeof a != "function" && a !== null)
      throw new TypeError("Class extends value " + String(a) + " is not a constructor or null");
    e(n, a);
    function i() {
      this.constructor = n;
    }
    n.prototype = a === null ? Object.create(a) : (i.prototype = a.prototype, new i());
  };
})(), b3 = (
  /** @class */
  (function(e) {
    _3(n, e);
    function n() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return n.prototype.tokenize = function(a) {
      return a.slice();
    }, n.prototype.join = function(a) {
      return a;
    }, n.prototype.removeEmpty = function(a) {
      return a;
    }, n;
  })(ka)
);
new b3();
const S3 = ({ originalContent: e, newContent: n, fieldName: a }) => {
  const i = J.useMemo(() => {
    const o = I_(e, n);
    let u = "", c = "";
    return o.forEach((f) => {
      const m = `<span style="${f.added ? "color: green; background-color: #e6ffed;" : f.removed ? "color: red; background-color: #ffebe9;" : "color: grey;"}">${f.value}</span>`;
      f.added || (u += m), f.removed || (c += m);
    }), { originalHtml: u, newHtml: c };
  }, [e, n]);
  return /* @__PURE__ */ x.jsxs("div", { className: "compare-popup", style: { padding: "10px" }, children: [
    /* @__PURE__ */ x.jsxs("h3", { children: [
      "Compare Changes for: ",
      a
    ] }),
    /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", gap: "1rem", marginTop: "1rem" }, children: [
      /* @__PURE__ */ x.jsxs("div", { style: { flex: "1" }, children: [
        /* @__PURE__ */ x.jsx("h4", { children: "Loaded Character Content" }),
        /* @__PURE__ */ x.jsx(
          "div",
          {
            className: "content",
            style: { maxHeight: "400px", overflowY: "auto" },
            dangerouslySetInnerHTML: { __html: i.originalHtml }
          }
        )
      ] }),
      /* @__PURE__ */ x.jsxs("div", { style: { flex: "1" }, children: [
        /* @__PURE__ */ x.jsx("h4", { children: "Current Content" }),
        /* @__PURE__ */ x.jsx(
          "div",
          {
            className: "content",
            style: { maxHeight: "400px", overflowY: "auto" },
            dangerouslySetInnerHTML: { __html: i.newHtml }
          }
        )
      ] })
    ] })
  ] });
};
function ae(e, n, a) {
  function i(f, d) {
    var m;
    Object.defineProperty(f, "_zod", {
      value: f._zod ?? {},
      enumerable: !1
    }), (m = f._zod).traits ?? (m.traits = /* @__PURE__ */ new Set()), f._zod.traits.add(e), n(f, d);
    for (const g in c.prototype)
      g in f || Object.defineProperty(f, g, { value: c.prototype[g].bind(f) });
    f._zod.constr = c, f._zod.def = d;
  }
  const o = a?.Parent ?? Object;
  class u extends o {
  }
  Object.defineProperty(u, "name", { value: e });
  function c(f) {
    var d;
    const m = a?.Parent ? new u() : this;
    i(m, f), (d = m._zod).deferred ?? (d.deferred = []);
    for (const g of m._zod.deferred)
      g();
    return m;
  }
  return Object.defineProperty(c, "init", { value: i }), Object.defineProperty(c, Symbol.hasInstance, {
    value: (f) => a?.Parent && f instanceof a.Parent ? !0 : f?._zod?.traits?.has(e)
  }), Object.defineProperty(c, "name", { value: e }), c;
}
class ps extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class B_ extends Error {
  constructor(n) {
    super(`Encountered unidirectional transform during encode: ${n}`), this.name = "ZodEncodeError";
  }
}
const U_ = {};
function di(e) {
  return U_;
}
function F_(e) {
  const n = Object.values(e).filter((i) => typeof i == "number");
  return Object.entries(e).filter(([i, o]) => n.indexOf(+i) === -1).map(([i, o]) => o);
}
function Yh(e, n) {
  return typeof n == "bigint" ? n.toString() : n;
}
function Ep(e) {
  return {
    get value() {
      {
        const n = e();
        return Object.defineProperty(this, "value", { value: n }), n;
      }
    }
  };
}
function Cp(e) {
  return e == null;
}
function Ap(e) {
  const n = e.startsWith("^") ? 1 : 0, a = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(n, a);
}
function x3(e, n) {
  const a = (e.toString().split(".")[1] || "").length, i = n.toString();
  let o = (i.split(".")[1] || "").length;
  if (o === 0 && /\d?e-\d?/.test(i)) {
    const d = i.match(/\d?e-(\d?)/);
    d?.[1] && (o = Number.parseInt(d[1]));
  }
  const u = a > o ? a : o, c = Number.parseInt(e.toFixed(u).replace(".", "")), f = Number.parseInt(n.toFixed(u).replace(".", ""));
  return c % f / 10 ** u;
}
const n1 = Symbol("evaluating");
function ct(e, n, a) {
  let i;
  Object.defineProperty(e, n, {
    get() {
      if (i !== n1)
        return i === void 0 && (i = n1, i = a()), i;
    },
    set(o) {
      Object.defineProperty(e, n, {
        value: o
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function pi(e, n, a) {
  Object.defineProperty(e, n, {
    value: a,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function mi(...e) {
  const n = {};
  for (const a of e) {
    const i = Object.getOwnPropertyDescriptors(a);
    Object.assign(n, i);
  }
  return Object.defineProperties({}, n);
}
function r1(e) {
  return JSON.stringify(e);
}
const H_ = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function wc(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const w3 = Ep(() => {
  if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const e = Function;
    return new e(""), !0;
  } catch {
    return !1;
  }
});
function Vo(e) {
  if (wc(e) === !1)
    return !1;
  const n = e.constructor;
  if (n === void 0)
    return !0;
  const a = n.prototype;
  return !(wc(a) === !1 || Object.prototype.hasOwnProperty.call(a, "isPrototypeOf") === !1);
}
function q_(e) {
  return Vo(e) ? { ...e } : Array.isArray(e) ? [...e] : e;
}
const E3 = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Dc(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Ma(e, n, a) {
  const i = new e._zod.constr(n ?? e._zod.def);
  return (!n || a?.parent) && (i._zod.parent = e), i;
}
function Ee(e) {
  const n = e;
  if (!n)
    return {};
  if (typeof n == "string")
    return { error: () => n };
  if (n?.message !== void 0) {
    if (n?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    n.error = n.message;
  }
  return delete n.message, typeof n.error == "string" ? { ...n, error: () => n.error } : n;
}
function C3(e) {
  return Object.keys(e).filter((n) => e[n]._zod.optin === "optional" && e[n]._zod.optout === "optional");
}
const A3 = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function N3(e, n) {
  const a = e._zod.def, i = mi(e._zod.def, {
    get shape() {
      const o = {};
      for (const u in n) {
        if (!(u in a.shape))
          throw new Error(`Unrecognized key: "${u}"`);
        n[u] && (o[u] = a.shape[u]);
      }
      return pi(this, "shape", o), o;
    },
    checks: []
  });
  return Ma(e, i);
}
function T3(e, n) {
  const a = e._zod.def, i = mi(e._zod.def, {
    get shape() {
      const o = { ...e._zod.def.shape };
      for (const u in n) {
        if (!(u in a.shape))
          throw new Error(`Unrecognized key: "${u}"`);
        n[u] && delete o[u];
      }
      return pi(this, "shape", o), o;
    },
    checks: []
  });
  return Ma(e, i);
}
function O3(e, n) {
  if (!Vo(n))
    throw new Error("Invalid input to extend: expected a plain object");
  const a = e._zod.def.checks;
  if (a && a.length > 0)
    throw new Error("Object schemas containing refinements cannot be extended. Use `.safeExtend()` instead.");
  const o = mi(e._zod.def, {
    get shape() {
      const u = { ...e._zod.def.shape, ...n };
      return pi(this, "shape", u), u;
    },
    checks: []
  });
  return Ma(e, o);
}
function D3(e, n) {
  if (!Vo(n))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const a = {
    ...e._zod.def,
    get shape() {
      const i = { ...e._zod.def.shape, ...n };
      return pi(this, "shape", i), i;
    },
    checks: e._zod.def.checks
  };
  return Ma(e, a);
}
function k3(e, n) {
  const a = mi(e._zod.def, {
    get shape() {
      const i = { ...e._zod.def.shape, ...n._zod.def.shape };
      return pi(this, "shape", i), i;
    },
    get catchall() {
      return n._zod.def.catchall;
    },
    checks: []
    // delete existing checks
  });
  return Ma(e, a);
}
function M3(e, n, a) {
  const i = mi(n._zod.def, {
    get shape() {
      const o = n._zod.def.shape, u = { ...o };
      if (a)
        for (const c in a) {
          if (!(c in o))
            throw new Error(`Unrecognized key: "${c}"`);
          a[c] && (u[c] = e ? new e({
            type: "optional",
            innerType: o[c]
          }) : o[c]);
        }
      else
        for (const c in o)
          u[c] = e ? new e({
            type: "optional",
            innerType: o[c]
          }) : o[c];
      return pi(this, "shape", u), u;
    },
    checks: []
  });
  return Ma(n, i);
}
function j3(e, n, a) {
  const i = mi(n._zod.def, {
    get shape() {
      const o = n._zod.def.shape, u = { ...o };
      if (a)
        for (const c in a) {
          if (!(c in u))
            throw new Error(`Unrecognized key: "${c}"`);
          a[c] && (u[c] = new e({
            type: "nonoptional",
            innerType: o[c]
          }));
        }
      else
        for (const c in o)
          u[c] = new e({
            type: "nonoptional",
            innerType: o[c]
          });
      return pi(this, "shape", u), u;
    },
    checks: []
  });
  return Ma(n, i);
}
function us(e, n = 0) {
  if (e.aborted === !0)
    return !0;
  for (let a = n; a < e.issues.length; a++)
    if (e.issues[a]?.continue !== !0)
      return !0;
  return !1;
}
function Z_(e, n) {
  return n.map((a) => {
    var i;
    return (i = a).path ?? (i.path = []), a.path.unshift(e), a;
  });
}
function Wu(e) {
  return typeof e == "string" ? e : e?.message;
}
function hi(e, n, a) {
  const i = { ...e, path: e.path ?? [] };
  if (!e.message) {
    const o = Wu(e.inst?._zod.def?.error?.(e)) ?? Wu(n?.error?.(e)) ?? Wu(a.customError?.(e)) ?? Wu(a.localeError?.(e)) ?? "Invalid input";
    i.message = o;
  }
  return delete i.inst, delete i.continue, n?.reportInput || delete i.input, i;
}
function Np(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Yo(...e) {
  const [n, a, i] = e;
  return typeof n == "string" ? {
    message: n,
    code: "custom",
    input: a,
    inst: i
  } : { ...n };
}
const G_ = (e, n) => {
  e.name = "$ZodError", Object.defineProperty(e, "_zod", {
    value: e._zod,
    enumerable: !1
  }), Object.defineProperty(e, "issues", {
    value: n,
    enumerable: !1
  }), e.message = JSON.stringify(n, Yh, 2), Object.defineProperty(e, "toString", {
    value: () => e.message,
    enumerable: !1
  });
}, V_ = ae("$ZodError", G_), Y_ = ae("$ZodError", G_, { Parent: Error });
function R3(e, n = (a) => a.message) {
  const a = {}, i = [];
  for (const o of e.issues)
    o.path.length > 0 ? (a[o.path[0]] = a[o.path[0]] || [], a[o.path[0]].push(n(o))) : i.push(n(o));
  return { formErrors: i, fieldErrors: a };
}
function z3(e, n = (a) => a.message) {
  const a = { _errors: [] }, i = (o) => {
    for (const u of o.issues)
      if (u.code === "invalid_union" && u.errors.length)
        u.errors.map((c) => i({ issues: c }));
      else if (u.code === "invalid_key")
        i({ issues: u.issues });
      else if (u.code === "invalid_element")
        i({ issues: u.issues });
      else if (u.path.length === 0)
        a._errors.push(n(u));
      else {
        let c = a, f = 0;
        for (; f < u.path.length; ) {
          const d = u.path[f];
          f === u.path.length - 1 ? (c[d] = c[d] || { _errors: [] }, c[d]._errors.push(n(u))) : c[d] = c[d] || { _errors: [] }, c = c[d], f++;
        }
      }
  };
  return i(e), a;
}
const Tp = (e) => (n, a, i, o) => {
  const u = i ? Object.assign(i, { async: !1 }) : { async: !1 }, c = n._zod.run({ value: a, issues: [] }, u);
  if (c instanceof Promise)
    throw new ps();
  if (c.issues.length) {
    const f = new (o?.Err ?? e)(c.issues.map((d) => hi(d, u, di())));
    throw H_(f, o?.callee), f;
  }
  return c.value;
}, Op = (e) => async (n, a, i, o) => {
  const u = i ? Object.assign(i, { async: !0 }) : { async: !0 };
  let c = n._zod.run({ value: a, issues: [] }, u);
  if (c instanceof Promise && (c = await c), c.issues.length) {
    const f = new (o?.Err ?? e)(c.issues.map((d) => hi(d, u, di())));
    throw H_(f, o?.callee), f;
  }
  return c.value;
}, kc = (e) => (n, a, i) => {
  const o = i ? { ...i, async: !1 } : { async: !1 }, u = n._zod.run({ value: a, issues: [] }, o);
  if (u instanceof Promise)
    throw new ps();
  return u.issues.length ? {
    success: !1,
    error: new (e ?? V_)(u.issues.map((c) => hi(c, o, di())))
  } : { success: !0, data: u.value };
}, L3 = /* @__PURE__ */ kc(Y_), Mc = (e) => async (n, a, i) => {
  const o = i ? Object.assign(i, { async: !0 }) : { async: !0 };
  let u = n._zod.run({ value: a, issues: [] }, o);
  return u instanceof Promise && (u = await u), u.issues.length ? {
    success: !1,
    error: new e(u.issues.map((c) => hi(c, o, di())))
  } : { success: !0, data: u.value };
}, I3 = /* @__PURE__ */ Mc(Y_), P3 = (e) => (n, a, i) => {
  const o = i ? Object.assign(i, { direction: "backward" }) : { direction: "backward" };
  return Tp(e)(n, a, o);
}, B3 = (e) => (n, a, i) => Tp(e)(n, a, i), U3 = (e) => async (n, a, i) => {
  const o = i ? Object.assign(i, { direction: "backward" }) : { direction: "backward" };
  return Op(e)(n, a, o);
}, F3 = (e) => async (n, a, i) => Op(e)(n, a, i), H3 = (e) => (n, a, i) => {
  const o = i ? Object.assign(i, { direction: "backward" }) : { direction: "backward" };
  return kc(e)(n, a, o);
}, q3 = (e) => (n, a, i) => kc(e)(n, a, i), Z3 = (e) => async (n, a, i) => {
  const o = i ? Object.assign(i, { direction: "backward" }) : { direction: "backward" };
  return Mc(e)(n, a, o);
}, G3 = (e) => async (n, a, i) => Mc(e)(n, a, i), V3 = /^[cC][^\s-]{8,}$/, Y3 = /^[0-9a-z]+$/, $3 = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, X3 = /^[0-9a-vA-V]{20}$/, Q3 = /^[A-Za-z0-9]{27}$/, J3 = /^[a-zA-Z0-9_-]{21}$/, K3 = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, W3 = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, a1 = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, eA = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, tA = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function nA() {
  return new RegExp(tA, "u");
}
const rA = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, aA = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, iA = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, sA = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, oA = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, $_ = /^[A-Za-z0-9_-]*$/, lA = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, uA = /^\+(?:[0-9]){6,14}[0-9]$/, X_ = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", cA = /* @__PURE__ */ new RegExp(`^${X_}$`);
function Q_(e) {
  const n = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${n}` : e.precision === 0 ? `${n}:[0-5]\\d` : `${n}:[0-5]\\d\\.\\d{${e.precision}}` : `${n}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function fA(e) {
  return new RegExp(`^${Q_(e)}$`);
}
function dA(e) {
  const n = Q_({ precision: e.precision }), a = ["Z"];
  e.local && a.push(""), e.offset && a.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const i = `${n}(?:${a.join("|")})`;
  return new RegExp(`^${X_}T(?:${i})$`);
}
const hA = (e) => {
  const n = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${n}$`);
}, pA = /^-?\d+$/, mA = /^-?\d+(?:\.\d+)?/, gA = /^[^A-Z]*$/, vA = /^[^a-z]*$/, xn = /* @__PURE__ */ ae("$ZodCheck", (e, n) => {
  var a;
  e._zod ?? (e._zod = {}), e._zod.def = n, (a = e._zod).onattach ?? (a.onattach = []);
}), J_ = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, K_ = /* @__PURE__ */ ae("$ZodCheckLessThan", (e, n) => {
  xn.init(e, n);
  const a = J_[typeof n.value];
  e._zod.onattach.push((i) => {
    const o = i._zod.bag, u = (n.inclusive ? o.maximum : o.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    n.value < u && (n.inclusive ? o.maximum = n.value : o.exclusiveMaximum = n.value);
  }), e._zod.check = (i) => {
    (n.inclusive ? i.value <= n.value : i.value < n.value) || i.issues.push({
      origin: a,
      code: "too_big",
      maximum: n.value,
      input: i.value,
      inclusive: n.inclusive,
      inst: e,
      continue: !n.abort
    });
  };
}), W_ = /* @__PURE__ */ ae("$ZodCheckGreaterThan", (e, n) => {
  xn.init(e, n);
  const a = J_[typeof n.value];
  e._zod.onattach.push((i) => {
    const o = i._zod.bag, u = (n.inclusive ? o.minimum : o.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    n.value > u && (n.inclusive ? o.minimum = n.value : o.exclusiveMinimum = n.value);
  }), e._zod.check = (i) => {
    (n.inclusive ? i.value >= n.value : i.value > n.value) || i.issues.push({
      origin: a,
      code: "too_small",
      minimum: n.value,
      input: i.value,
      inclusive: n.inclusive,
      inst: e,
      continue: !n.abort
    });
  };
}), yA = /* @__PURE__ */ ae("$ZodCheckMultipleOf", (e, n) => {
  xn.init(e, n), e._zod.onattach.push((a) => {
    var i;
    (i = a._zod.bag).multipleOf ?? (i.multipleOf = n.value);
  }), e._zod.check = (a) => {
    if (typeof a.value != typeof n.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof a.value == "bigint" ? a.value % n.value === BigInt(0) : x3(a.value, n.value) === 0) || a.issues.push({
      origin: typeof a.value,
      code: "not_multiple_of",
      divisor: n.value,
      input: a.value,
      inst: e,
      continue: !n.abort
    });
  };
}), _A = /* @__PURE__ */ ae("$ZodCheckNumberFormat", (e, n) => {
  xn.init(e, n), n.format = n.format || "float64";
  const a = n.format?.includes("int"), i = a ? "int" : "number", [o, u] = A3[n.format];
  e._zod.onattach.push((c) => {
    const f = c._zod.bag;
    f.format = n.format, f.minimum = o, f.maximum = u, a && (f.pattern = pA);
  }), e._zod.check = (c) => {
    const f = c.value;
    if (a) {
      if (!Number.isInteger(f)) {
        c.issues.push({
          expected: i,
          format: n.format,
          code: "invalid_type",
          continue: !1,
          input: f,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(f)) {
        f > 0 ? c.issues.push({
          input: f,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: i,
          continue: !n.abort
        }) : c.issues.push({
          input: f,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: i,
          continue: !n.abort
        });
        return;
      }
    }
    f < o && c.issues.push({
      origin: "number",
      input: f,
      code: "too_small",
      minimum: o,
      inclusive: !0,
      inst: e,
      continue: !n.abort
    }), f > u && c.issues.push({
      origin: "number",
      input: f,
      code: "too_big",
      maximum: u,
      inst: e
    });
  };
}), bA = /* @__PURE__ */ ae("$ZodCheckMaxLength", (e, n) => {
  var a;
  xn.init(e, n), (a = e._zod.def).when ?? (a.when = (i) => {
    const o = i.value;
    return !Cp(o) && o.length !== void 0;
  }), e._zod.onattach.push((i) => {
    const o = i._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    n.maximum < o && (i._zod.bag.maximum = n.maximum);
  }), e._zod.check = (i) => {
    const o = i.value;
    if (o.length <= n.maximum)
      return;
    const c = Np(o);
    i.issues.push({
      origin: c,
      code: "too_big",
      maximum: n.maximum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !n.abort
    });
  };
}), SA = /* @__PURE__ */ ae("$ZodCheckMinLength", (e, n) => {
  var a;
  xn.init(e, n), (a = e._zod.def).when ?? (a.when = (i) => {
    const o = i.value;
    return !Cp(o) && o.length !== void 0;
  }), e._zod.onattach.push((i) => {
    const o = i._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    n.minimum > o && (i._zod.bag.minimum = n.minimum);
  }), e._zod.check = (i) => {
    const o = i.value;
    if (o.length >= n.minimum)
      return;
    const c = Np(o);
    i.issues.push({
      origin: c,
      code: "too_small",
      minimum: n.minimum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !n.abort
    });
  };
}), xA = /* @__PURE__ */ ae("$ZodCheckLengthEquals", (e, n) => {
  var a;
  xn.init(e, n), (a = e._zod.def).when ?? (a.when = (i) => {
    const o = i.value;
    return !Cp(o) && o.length !== void 0;
  }), e._zod.onattach.push((i) => {
    const o = i._zod.bag;
    o.minimum = n.length, o.maximum = n.length, o.length = n.length;
  }), e._zod.check = (i) => {
    const o = i.value, u = o.length;
    if (u === n.length)
      return;
    const c = Np(o), f = u > n.length;
    i.issues.push({
      origin: c,
      ...f ? { code: "too_big", maximum: n.length } : { code: "too_small", minimum: n.length },
      inclusive: !0,
      exact: !0,
      input: i.value,
      inst: e,
      continue: !n.abort
    });
  };
}), jc = /* @__PURE__ */ ae("$ZodCheckStringFormat", (e, n) => {
  var a, i;
  xn.init(e, n), e._zod.onattach.push((o) => {
    const u = o._zod.bag;
    u.format = n.format, n.pattern && (u.patterns ?? (u.patterns = /* @__PURE__ */ new Set()), u.patterns.add(n.pattern));
  }), n.pattern ? (a = e._zod).check ?? (a.check = (o) => {
    n.pattern.lastIndex = 0, !n.pattern.test(o.value) && o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: n.format,
      input: o.value,
      ...n.pattern ? { pattern: n.pattern.toString() } : {},
      inst: e,
      continue: !n.abort
    });
  }) : (i = e._zod).check ?? (i.check = () => {
  });
}), wA = /* @__PURE__ */ ae("$ZodCheckRegex", (e, n) => {
  jc.init(e, n), e._zod.check = (a) => {
    n.pattern.lastIndex = 0, !n.pattern.test(a.value) && a.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: a.value,
      pattern: n.pattern.toString(),
      inst: e,
      continue: !n.abort
    });
  };
}), EA = /* @__PURE__ */ ae("$ZodCheckLowerCase", (e, n) => {
  n.pattern ?? (n.pattern = gA), jc.init(e, n);
}), CA = /* @__PURE__ */ ae("$ZodCheckUpperCase", (e, n) => {
  n.pattern ?? (n.pattern = vA), jc.init(e, n);
}), AA = /* @__PURE__ */ ae("$ZodCheckIncludes", (e, n) => {
  xn.init(e, n);
  const a = Dc(n.includes), i = new RegExp(typeof n.position == "number" ? `^.{${n.position}}${a}` : a);
  n.pattern = i, e._zod.onattach.push((o) => {
    const u = o._zod.bag;
    u.patterns ?? (u.patterns = /* @__PURE__ */ new Set()), u.patterns.add(i);
  }), e._zod.check = (o) => {
    o.value.includes(n.includes, n.position) || o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: n.includes,
      input: o.value,
      inst: e,
      continue: !n.abort
    });
  };
}), NA = /* @__PURE__ */ ae("$ZodCheckStartsWith", (e, n) => {
  xn.init(e, n);
  const a = new RegExp(`^${Dc(n.prefix)}.*`);
  n.pattern ?? (n.pattern = a), e._zod.onattach.push((i) => {
    const o = i._zod.bag;
    o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(a);
  }), e._zod.check = (i) => {
    i.value.startsWith(n.prefix) || i.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: n.prefix,
      input: i.value,
      inst: e,
      continue: !n.abort
    });
  };
}), TA = /* @__PURE__ */ ae("$ZodCheckEndsWith", (e, n) => {
  xn.init(e, n);
  const a = new RegExp(`.*${Dc(n.suffix)}$`);
  n.pattern ?? (n.pattern = a), e._zod.onattach.push((i) => {
    const o = i._zod.bag;
    o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(a);
  }), e._zod.check = (i) => {
    i.value.endsWith(n.suffix) || i.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: n.suffix,
      input: i.value,
      inst: e,
      continue: !n.abort
    });
  };
}), OA = /* @__PURE__ */ ae("$ZodCheckOverwrite", (e, n) => {
  xn.init(e, n), e._zod.check = (a) => {
    a.value = n.tx(a.value);
  };
});
class DA {
  constructor(n = []) {
    this.content = [], this.indent = 0, this && (this.args = n);
  }
  indented(n) {
    this.indent += 1, n(this), this.indent -= 1;
  }
  write(n) {
    if (typeof n == "function") {
      n(this, { execution: "sync" }), n(this, { execution: "async" });
      return;
    }
    const i = n.split(`
`).filter((c) => c), o = Math.min(...i.map((c) => c.length - c.trimStart().length)), u = i.map((c) => c.slice(o)).map((c) => " ".repeat(this.indent * 2) + c);
    for (const c of u)
      this.content.push(c);
  }
  compile() {
    const n = Function, a = this?.args, o = [...(this?.content ?? [""]).map((u) => `  ${u}`)];
    return new n(...a, o.join(`
`));
  }
}
const kA = {
  major: 4,
  minor: 1,
  patch: 12
}, jt = /* @__PURE__ */ ae("$ZodType", (e, n) => {
  var a;
  e ?? (e = {}), e._zod.def = n, e._zod.bag = e._zod.bag || {}, e._zod.version = kA;
  const i = [...e._zod.def.checks ?? []];
  e._zod.traits.has("$ZodCheck") && i.unshift(e);
  for (const o of i)
    for (const u of o._zod.onattach)
      u(e);
  if (i.length === 0)
    (a = e._zod).deferred ?? (a.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const o = (c, f, d) => {
      let m = us(c), g;
      for (const b of f) {
        if (b._zod.def.when) {
          if (!b._zod.def.when(c))
            continue;
        } else if (m)
          continue;
        const y = c.issues.length, v = b._zod.check(c);
        if (v instanceof Promise && d?.async === !1)
          throw new ps();
        if (g || v instanceof Promise)
          g = (g ?? Promise.resolve()).then(async () => {
            await v, c.issues.length !== y && (m || (m = us(c, y)));
          });
        else {
          if (c.issues.length === y)
            continue;
          m || (m = us(c, y));
        }
      }
      return g ? g.then(() => c) : c;
    }, u = (c, f, d) => {
      if (us(c))
        return c.aborted = !0, c;
      const m = o(f, i, d);
      if (m instanceof Promise) {
        if (d.async === !1)
          throw new ps();
        return m.then((g) => e._zod.parse(g, d));
      }
      return e._zod.parse(m, d);
    };
    e._zod.run = (c, f) => {
      if (f.skipChecks)
        return e._zod.parse(c, f);
      if (f.direction === "backward") {
        const m = e._zod.parse({ value: c.value, issues: [] }, { ...f, skipChecks: !0 });
        return m instanceof Promise ? m.then((g) => u(g, c, f)) : u(m, c, f);
      }
      const d = e._zod.parse(c, f);
      if (d instanceof Promise) {
        if (f.async === !1)
          throw new ps();
        return d.then((m) => o(m, i, f));
      }
      return o(d, i, f);
    };
  }
  e["~standard"] = {
    validate: (o) => {
      try {
        const u = L3(e, o);
        return u.success ? { value: u.data } : { issues: u.error?.issues };
      } catch {
        return I3(e, o).then((c) => c.success ? { value: c.data } : { issues: c.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  };
}), Dp = /* @__PURE__ */ ae("$ZodString", (e, n) => {
  jt.init(e, n), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? hA(e._zod.bag), e._zod.parse = (a, i) => {
    if (n.coerce)
      try {
        a.value = String(a.value);
      } catch {
      }
    return typeof a.value == "string" || a.issues.push({
      expected: "string",
      code: "invalid_type",
      input: a.value,
      inst: e
    }), a;
  };
}), pt = /* @__PURE__ */ ae("$ZodStringFormat", (e, n) => {
  jc.init(e, n), Dp.init(e, n);
}), MA = /* @__PURE__ */ ae("$ZodGUID", (e, n) => {
  n.pattern ?? (n.pattern = W3), pt.init(e, n);
}), jA = /* @__PURE__ */ ae("$ZodUUID", (e, n) => {
  if (n.version) {
    const i = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[n.version];
    if (i === void 0)
      throw new Error(`Invalid UUID version: "${n.version}"`);
    n.pattern ?? (n.pattern = a1(i));
  } else
    n.pattern ?? (n.pattern = a1());
  pt.init(e, n);
}), RA = /* @__PURE__ */ ae("$ZodEmail", (e, n) => {
  n.pattern ?? (n.pattern = eA), pt.init(e, n);
}), zA = /* @__PURE__ */ ae("$ZodURL", (e, n) => {
  pt.init(e, n), e._zod.check = (a) => {
    try {
      const i = a.value.trim(), o = new URL(i);
      n.hostname && (n.hostname.lastIndex = 0, n.hostname.test(o.hostname) || a.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: lA.source,
        input: a.value,
        inst: e,
        continue: !n.abort
      })), n.protocol && (n.protocol.lastIndex = 0, n.protocol.test(o.protocol.endsWith(":") ? o.protocol.slice(0, -1) : o.protocol) || a.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: n.protocol.source,
        input: a.value,
        inst: e,
        continue: !n.abort
      })), n.normalize ? a.value = o.href : a.value = i;
      return;
    } catch {
      a.issues.push({
        code: "invalid_format",
        format: "url",
        input: a.value,
        inst: e,
        continue: !n.abort
      });
    }
  };
}), LA = /* @__PURE__ */ ae("$ZodEmoji", (e, n) => {
  n.pattern ?? (n.pattern = nA()), pt.init(e, n);
}), IA = /* @__PURE__ */ ae("$ZodNanoID", (e, n) => {
  n.pattern ?? (n.pattern = J3), pt.init(e, n);
}), PA = /* @__PURE__ */ ae("$ZodCUID", (e, n) => {
  n.pattern ?? (n.pattern = V3), pt.init(e, n);
}), BA = /* @__PURE__ */ ae("$ZodCUID2", (e, n) => {
  n.pattern ?? (n.pattern = Y3), pt.init(e, n);
}), UA = /* @__PURE__ */ ae("$ZodULID", (e, n) => {
  n.pattern ?? (n.pattern = $3), pt.init(e, n);
}), FA = /* @__PURE__ */ ae("$ZodXID", (e, n) => {
  n.pattern ?? (n.pattern = X3), pt.init(e, n);
}), HA = /* @__PURE__ */ ae("$ZodKSUID", (e, n) => {
  n.pattern ?? (n.pattern = Q3), pt.init(e, n);
}), qA = /* @__PURE__ */ ae("$ZodISODateTime", (e, n) => {
  n.pattern ?? (n.pattern = dA(n)), pt.init(e, n);
}), ZA = /* @__PURE__ */ ae("$ZodISODate", (e, n) => {
  n.pattern ?? (n.pattern = cA), pt.init(e, n);
}), GA = /* @__PURE__ */ ae("$ZodISOTime", (e, n) => {
  n.pattern ?? (n.pattern = fA(n)), pt.init(e, n);
}), VA = /* @__PURE__ */ ae("$ZodISODuration", (e, n) => {
  n.pattern ?? (n.pattern = K3), pt.init(e, n);
}), YA = /* @__PURE__ */ ae("$ZodIPv4", (e, n) => {
  n.pattern ?? (n.pattern = rA), pt.init(e, n), e._zod.onattach.push((a) => {
    const i = a._zod.bag;
    i.format = "ipv4";
  });
}), $A = /* @__PURE__ */ ae("$ZodIPv6", (e, n) => {
  n.pattern ?? (n.pattern = aA), pt.init(e, n), e._zod.onattach.push((a) => {
    const i = a._zod.bag;
    i.format = "ipv6";
  }), e._zod.check = (a) => {
    try {
      new URL(`http://[${a.value}]`);
    } catch {
      a.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: a.value,
        inst: e,
        continue: !n.abort
      });
    }
  };
}), XA = /* @__PURE__ */ ae("$ZodCIDRv4", (e, n) => {
  n.pattern ?? (n.pattern = iA), pt.init(e, n);
}), QA = /* @__PURE__ */ ae("$ZodCIDRv6", (e, n) => {
  n.pattern ?? (n.pattern = sA), pt.init(e, n), e._zod.check = (a) => {
    const i = a.value.split("/");
    try {
      if (i.length !== 2)
        throw new Error();
      const [o, u] = i;
      if (!u)
        throw new Error();
      const c = Number(u);
      if (`${c}` !== u)
        throw new Error();
      if (c < 0 || c > 128)
        throw new Error();
      new URL(`http://[${o}]`);
    } catch {
      a.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: a.value,
        inst: e,
        continue: !n.abort
      });
    }
  };
});
function eb(e) {
  if (e === "")
    return !0;
  if (e.length % 4 !== 0)
    return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
const JA = /* @__PURE__ */ ae("$ZodBase64", (e, n) => {
  n.pattern ?? (n.pattern = oA), pt.init(e, n), e._zod.onattach.push((a) => {
    a._zod.bag.contentEncoding = "base64";
  }), e._zod.check = (a) => {
    eb(a.value) || a.issues.push({
      code: "invalid_format",
      format: "base64",
      input: a.value,
      inst: e,
      continue: !n.abort
    });
  };
});
function KA(e) {
  if (!$_.test(e))
    return !1;
  const n = e.replace(/[-_]/g, (i) => i === "-" ? "+" : "/"), a = n.padEnd(Math.ceil(n.length / 4) * 4, "=");
  return eb(a);
}
const WA = /* @__PURE__ */ ae("$ZodBase64URL", (e, n) => {
  n.pattern ?? (n.pattern = $_), pt.init(e, n), e._zod.onattach.push((a) => {
    a._zod.bag.contentEncoding = "base64url";
  }), e._zod.check = (a) => {
    KA(a.value) || a.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: a.value,
      inst: e,
      continue: !n.abort
    });
  };
}), e4 = /* @__PURE__ */ ae("$ZodE164", (e, n) => {
  n.pattern ?? (n.pattern = uA), pt.init(e, n);
});
function t4(e, n = null) {
  try {
    const a = e.split(".");
    if (a.length !== 3)
      return !1;
    const [i] = a;
    if (!i)
      return !1;
    const o = JSON.parse(atob(i));
    return !("typ" in o && o?.typ !== "JWT" || !o.alg || n && (!("alg" in o) || o.alg !== n));
  } catch {
    return !1;
  }
}
const n4 = /* @__PURE__ */ ae("$ZodJWT", (e, n) => {
  pt.init(e, n), e._zod.check = (a) => {
    t4(a.value, n.alg) || a.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: a.value,
      inst: e,
      continue: !n.abort
    });
  };
}), tb = /* @__PURE__ */ ae("$ZodNumber", (e, n) => {
  jt.init(e, n), e._zod.pattern = e._zod.bag.pattern ?? mA, e._zod.parse = (a, i) => {
    if (n.coerce)
      try {
        a.value = Number(a.value);
      } catch {
      }
    const o = a.value;
    if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o))
      return a;
    const u = typeof o == "number" ? Number.isNaN(o) ? "NaN" : Number.isFinite(o) ? void 0 : "Infinity" : void 0;
    return a.issues.push({
      expected: "number",
      code: "invalid_type",
      input: o,
      inst: e,
      ...u ? { received: u } : {}
    }), a;
  };
}), r4 = /* @__PURE__ */ ae("$ZodNumber", (e, n) => {
  _A.init(e, n), tb.init(e, n);
}), a4 = /* @__PURE__ */ ae("$ZodUnknown", (e, n) => {
  jt.init(e, n), e._zod.parse = (a) => a;
}), i4 = /* @__PURE__ */ ae("$ZodNever", (e, n) => {
  jt.init(e, n), e._zod.parse = (a, i) => (a.issues.push({
    expected: "never",
    code: "invalid_type",
    input: a.value,
    inst: e
  }), a);
});
function i1(e, n, a) {
  e.issues.length && n.issues.push(...Z_(a, e.issues)), n.value[a] = e.value;
}
const s4 = /* @__PURE__ */ ae("$ZodArray", (e, n) => {
  jt.init(e, n), e._zod.parse = (a, i) => {
    const o = a.value;
    if (!Array.isArray(o))
      return a.issues.push({
        expected: "array",
        code: "invalid_type",
        input: o,
        inst: e
      }), a;
    a.value = Array(o.length);
    const u = [];
    for (let c = 0; c < o.length; c++) {
      const f = o[c], d = n.element._zod.run({
        value: f,
        issues: []
      }, i);
      d instanceof Promise ? u.push(d.then((m) => i1(m, a, c))) : i1(d, a, c);
    }
    return u.length ? Promise.all(u).then(() => a) : a;
  };
});
function Ec(e, n, a, i) {
  e.issues.length && n.issues.push(...Z_(a, e.issues)), e.value === void 0 ? a in i && (n.value[a] = void 0) : n.value[a] = e.value;
}
function nb(e) {
  const n = Object.keys(e.shape);
  for (const i of n)
    if (!e.shape?.[i]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${i}": expected a Zod schema`);
  const a = C3(e.shape);
  return {
    ...e,
    keys: n,
    keySet: new Set(n),
    numKeys: n.length,
    optionalKeys: new Set(a)
  };
}
function rb(e, n, a, i, o, u) {
  const c = [], f = o.keySet, d = o.catchall._zod, m = d.def.type;
  for (const g of Object.keys(n)) {
    if (f.has(g))
      continue;
    if (m === "never") {
      c.push(g);
      continue;
    }
    const b = d.run({ value: n[g], issues: [] }, i);
    b instanceof Promise ? e.push(b.then((y) => Ec(y, a, g, n))) : Ec(b, a, g, n);
  }
  return c.length && a.issues.push({
    code: "unrecognized_keys",
    keys: c,
    input: n,
    inst: u
  }), e.length ? Promise.all(e).then(() => a) : a;
}
const o4 = /* @__PURE__ */ ae("$ZodObject", (e, n) => {
  if (jt.init(e, n), !Object.getOwnPropertyDescriptor(n, "shape")?.get) {
    const f = n.shape;
    Object.defineProperty(n, "shape", {
      get: () => {
        const d = { ...f };
        return Object.defineProperty(n, "shape", {
          value: d
        }), d;
      }
    });
  }
  const i = Ep(() => nb(n));
  ct(e._zod, "propValues", () => {
    const f = n.shape, d = {};
    for (const m in f) {
      const g = f[m]._zod;
      if (g.values) {
        d[m] ?? (d[m] = /* @__PURE__ */ new Set());
        for (const b of g.values)
          d[m].add(b);
      }
    }
    return d;
  });
  const o = wc, u = n.catchall;
  let c;
  e._zod.parse = (f, d) => {
    c ?? (c = i.value);
    const m = f.value;
    if (!o(m))
      return f.issues.push({
        expected: "object",
        code: "invalid_type",
        input: m,
        inst: e
      }), f;
    f.value = {};
    const g = [], b = c.shape;
    for (const y of c.keys) {
      const p = b[y]._zod.run({ value: m[y], issues: [] }, d);
      p instanceof Promise ? g.push(p.then((S) => Ec(S, f, y, m))) : Ec(p, f, y, m);
    }
    return u ? rb(g, m, f, d, i.value, e) : g.length ? Promise.all(g).then(() => f) : f;
  };
}), l4 = /* @__PURE__ */ ae("$ZodObjectJIT", (e, n) => {
  o4.init(e, n);
  const a = e._zod.parse, i = Ep(() => nb(n)), o = (y) => {
    const v = new DA(["shape", "payload", "ctx"]), p = i.value, S = (D) => {
      const E = r1(D);
      return `shape[${E}]._zod.run({ value: input[${E}], issues: [] }, ctx)`;
    };
    v.write("const input = payload.value;");
    const w = /* @__PURE__ */ Object.create(null);
    let T = 0;
    for (const D of p.keys)
      w[D] = `key_${T++}`;
    v.write("const newResult = {};");
    for (const D of p.keys) {
      const E = w[D], N = r1(D);
      v.write(`const ${E} = ${S(D)};`), v.write(`
        if (${E}.issues.length) {
          payload.issues = payload.issues.concat(${E}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${N}, ...iss.path] : [${N}]
          })));
        }
        
        
        if (${E}.value === undefined) {
          if (${N} in input) {
            newResult[${N}] = undefined;
          }
        } else {
          newResult[${N}] = ${E}.value;
        }
        
      `);
    }
    v.write("payload.value = newResult;"), v.write("return payload;");
    const A = v.compile();
    return (D, E) => A(y, D, E);
  };
  let u;
  const c = wc, f = !U_.jitless, m = f && w3.value, g = n.catchall;
  let b;
  e._zod.parse = (y, v) => {
    b ?? (b = i.value);
    const p = y.value;
    return c(p) ? f && m && v?.async === !1 && v.jitless !== !0 ? (u || (u = o(n.shape)), y = u(y, v), g ? rb([], p, y, v, b, e) : y) : a(y, v) : (y.issues.push({
      expected: "object",
      code: "invalid_type",
      input: p,
      inst: e
    }), y);
  };
});
function s1(e, n, a, i) {
  for (const u of e)
    if (u.issues.length === 0)
      return n.value = u.value, n;
  const o = e.filter((u) => !us(u));
  return o.length === 1 ? (n.value = o[0].value, o[0]) : (n.issues.push({
    code: "invalid_union",
    input: n.value,
    inst: a,
    errors: e.map((u) => u.issues.map((c) => hi(c, i, di())))
  }), n);
}
const u4 = /* @__PURE__ */ ae("$ZodUnion", (e, n) => {
  jt.init(e, n), ct(e._zod, "optin", () => n.options.some((o) => o._zod.optin === "optional") ? "optional" : void 0), ct(e._zod, "optout", () => n.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), ct(e._zod, "values", () => {
    if (n.options.every((o) => o._zod.values))
      return new Set(n.options.flatMap((o) => Array.from(o._zod.values)));
  }), ct(e._zod, "pattern", () => {
    if (n.options.every((o) => o._zod.pattern)) {
      const o = n.options.map((u) => u._zod.pattern);
      return new RegExp(`^(${o.map((u) => Ap(u.source)).join("|")})$`);
    }
  });
  const a = n.options.length === 1, i = n.options[0]._zod.run;
  e._zod.parse = (o, u) => {
    if (a)
      return i(o, u);
    let c = !1;
    const f = [];
    for (const d of n.options) {
      const m = d._zod.run({
        value: o.value,
        issues: []
      }, u);
      if (m instanceof Promise)
        f.push(m), c = !0;
      else {
        if (m.issues.length === 0)
          return m;
        f.push(m);
      }
    }
    return c ? Promise.all(f).then((d) => s1(d, o, e, u)) : s1(f, o, e, u);
  };
}), c4 = /* @__PURE__ */ ae("$ZodIntersection", (e, n) => {
  jt.init(e, n), e._zod.parse = (a, i) => {
    const o = a.value, u = n.left._zod.run({ value: o, issues: [] }, i), c = n.right._zod.run({ value: o, issues: [] }, i);
    return u instanceof Promise || c instanceof Promise ? Promise.all([u, c]).then(([d, m]) => o1(a, d, m)) : o1(a, u, c);
  };
});
function $h(e, n) {
  if (e === n)
    return { valid: !0, data: e };
  if (e instanceof Date && n instanceof Date && +e == +n)
    return { valid: !0, data: e };
  if (Vo(e) && Vo(n)) {
    const a = Object.keys(n), i = Object.keys(e).filter((u) => a.indexOf(u) !== -1), o = { ...e, ...n };
    for (const u of i) {
      const c = $h(e[u], n[u]);
      if (!c.valid)
        return {
          valid: !1,
          mergeErrorPath: [u, ...c.mergeErrorPath]
        };
      o[u] = c.data;
    }
    return { valid: !0, data: o };
  }
  if (Array.isArray(e) && Array.isArray(n)) {
    if (e.length !== n.length)
      return { valid: !1, mergeErrorPath: [] };
    const a = [];
    for (let i = 0; i < e.length; i++) {
      const o = e[i], u = n[i], c = $h(o, u);
      if (!c.valid)
        return {
          valid: !1,
          mergeErrorPath: [i, ...c.mergeErrorPath]
        };
      a.push(c.data);
    }
    return { valid: !0, data: a };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function o1(e, n, a) {
  if (n.issues.length && e.issues.push(...n.issues), a.issues.length && e.issues.push(...a.issues), us(e))
    return e;
  const i = $h(n.value, a.value);
  if (!i.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(i.mergeErrorPath)}`);
  return e.value = i.data, e;
}
const f4 = /* @__PURE__ */ ae("$ZodEnum", (e, n) => {
  jt.init(e, n);
  const a = F_(n.entries), i = new Set(a);
  e._zod.values = i, e._zod.pattern = new RegExp(`^(${a.filter((o) => E3.has(typeof o)).map((o) => typeof o == "string" ? Dc(o) : o.toString()).join("|")})$`), e._zod.parse = (o, u) => {
    const c = o.value;
    return i.has(c) || o.issues.push({
      code: "invalid_value",
      values: a,
      input: c,
      inst: e
    }), o;
  };
}), d4 = /* @__PURE__ */ ae("$ZodTransform", (e, n) => {
  jt.init(e, n), e._zod.parse = (a, i) => {
    if (i.direction === "backward")
      throw new B_(e.constructor.name);
    const o = n.transform(a.value, a);
    if (i.async)
      return (o instanceof Promise ? o : Promise.resolve(o)).then((c) => (a.value = c, a));
    if (o instanceof Promise)
      throw new ps();
    return a.value = o, a;
  };
});
function l1(e, n) {
  return e.issues.length && n === void 0 ? { issues: [], value: void 0 } : e;
}
const h4 = /* @__PURE__ */ ae("$ZodOptional", (e, n) => {
  jt.init(e, n), e._zod.optin = "optional", e._zod.optout = "optional", ct(e._zod, "values", () => n.innerType._zod.values ? /* @__PURE__ */ new Set([...n.innerType._zod.values, void 0]) : void 0), ct(e._zod, "pattern", () => {
    const a = n.innerType._zod.pattern;
    return a ? new RegExp(`^(${Ap(a.source)})?$`) : void 0;
  }), e._zod.parse = (a, i) => {
    if (n.innerType._zod.optin === "optional") {
      const o = n.innerType._zod.run(a, i);
      return o instanceof Promise ? o.then((u) => l1(u, a.value)) : l1(o, a.value);
    }
    return a.value === void 0 ? a : n.innerType._zod.run(a, i);
  };
}), p4 = /* @__PURE__ */ ae("$ZodNullable", (e, n) => {
  jt.init(e, n), ct(e._zod, "optin", () => n.innerType._zod.optin), ct(e._zod, "optout", () => n.innerType._zod.optout), ct(e._zod, "pattern", () => {
    const a = n.innerType._zod.pattern;
    return a ? new RegExp(`^(${Ap(a.source)}|null)$`) : void 0;
  }), ct(e._zod, "values", () => n.innerType._zod.values ? /* @__PURE__ */ new Set([...n.innerType._zod.values, null]) : void 0), e._zod.parse = (a, i) => a.value === null ? a : n.innerType._zod.run(a, i);
}), m4 = /* @__PURE__ */ ae("$ZodDefault", (e, n) => {
  jt.init(e, n), e._zod.optin = "optional", ct(e._zod, "values", () => n.innerType._zod.values), e._zod.parse = (a, i) => {
    if (i.direction === "backward")
      return n.innerType._zod.run(a, i);
    if (a.value === void 0)
      return a.value = n.defaultValue, a;
    const o = n.innerType._zod.run(a, i);
    return o instanceof Promise ? o.then((u) => u1(u, n)) : u1(o, n);
  };
});
function u1(e, n) {
  return e.value === void 0 && (e.value = n.defaultValue), e;
}
const g4 = /* @__PURE__ */ ae("$ZodPrefault", (e, n) => {
  jt.init(e, n), e._zod.optin = "optional", ct(e._zod, "values", () => n.innerType._zod.values), e._zod.parse = (a, i) => (i.direction === "backward" || a.value === void 0 && (a.value = n.defaultValue), n.innerType._zod.run(a, i));
}), v4 = /* @__PURE__ */ ae("$ZodNonOptional", (e, n) => {
  jt.init(e, n), ct(e._zod, "values", () => {
    const a = n.innerType._zod.values;
    return a ? new Set([...a].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (a, i) => {
    const o = n.innerType._zod.run(a, i);
    return o instanceof Promise ? o.then((u) => c1(u, e)) : c1(o, e);
  };
});
function c1(e, n) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: n
  }), e;
}
const y4 = /* @__PURE__ */ ae("$ZodCatch", (e, n) => {
  jt.init(e, n), ct(e._zod, "optin", () => n.innerType._zod.optin), ct(e._zod, "optout", () => n.innerType._zod.optout), ct(e._zod, "values", () => n.innerType._zod.values), e._zod.parse = (a, i) => {
    if (i.direction === "backward")
      return n.innerType._zod.run(a, i);
    const o = n.innerType._zod.run(a, i);
    return o instanceof Promise ? o.then((u) => (a.value = u.value, u.issues.length && (a.value = n.catchValue({
      ...a,
      error: {
        issues: u.issues.map((c) => hi(c, i, di()))
      },
      input: a.value
    }), a.issues = []), a)) : (a.value = o.value, o.issues.length && (a.value = n.catchValue({
      ...a,
      error: {
        issues: o.issues.map((u) => hi(u, i, di()))
      },
      input: a.value
    }), a.issues = []), a);
  };
}), _4 = /* @__PURE__ */ ae("$ZodPipe", (e, n) => {
  jt.init(e, n), ct(e._zod, "values", () => n.in._zod.values), ct(e._zod, "optin", () => n.in._zod.optin), ct(e._zod, "optout", () => n.out._zod.optout), ct(e._zod, "propValues", () => n.in._zod.propValues), e._zod.parse = (a, i) => {
    if (i.direction === "backward") {
      const u = n.out._zod.run(a, i);
      return u instanceof Promise ? u.then((c) => ec(c, n.in, i)) : ec(u, n.in, i);
    }
    const o = n.in._zod.run(a, i);
    return o instanceof Promise ? o.then((u) => ec(u, n.out, i)) : ec(o, n.out, i);
  };
});
function ec(e, n, a) {
  return e.issues.length ? (e.aborted = !0, e) : n._zod.run({ value: e.value, issues: e.issues }, a);
}
const b4 = /* @__PURE__ */ ae("$ZodReadonly", (e, n) => {
  jt.init(e, n), ct(e._zod, "propValues", () => n.innerType._zod.propValues), ct(e._zod, "values", () => n.innerType._zod.values), ct(e._zod, "optin", () => n.innerType._zod.optin), ct(e._zod, "optout", () => n.innerType._zod.optout), e._zod.parse = (a, i) => {
    if (i.direction === "backward")
      return n.innerType._zod.run(a, i);
    const o = n.innerType._zod.run(a, i);
    return o instanceof Promise ? o.then(f1) : f1(o);
  };
});
function f1(e) {
  return e.value = Object.freeze(e.value), e;
}
const S4 = /* @__PURE__ */ ae("$ZodCustom", (e, n) => {
  xn.init(e, n), jt.init(e, n), e._zod.parse = (a, i) => a, e._zod.check = (a) => {
    const i = a.value, o = n.fn(i);
    if (o instanceof Promise)
      return o.then((u) => d1(u, a, i, e));
    d1(o, a, i, e);
  };
});
function d1(e, n, a, i) {
  if (!e) {
    const o = {
      code: "custom",
      input: a,
      inst: i,
      // incorporates params.error into issue reporting
      path: [...i._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !i._zod.def.abort
      // params: inst._zod.def.params,
    };
    i._zod.def.params && (o.params = i._zod.def.params), n.issues.push(Yo(o));
  }
}
class ab {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(n, ...a) {
    const i = a[0];
    if (this._map.set(n, i), i && typeof i == "object" && "id" in i) {
      if (this._idmap.has(i.id))
        throw new Error(`ID ${i.id} already exists in the registry`);
      this._idmap.set(i.id, n);
    }
    return this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(n) {
    const a = this._map.get(n);
    return a && typeof a == "object" && "id" in a && this._idmap.delete(a.id), this._map.delete(n), this;
  }
  get(n) {
    const a = n._zod.parent;
    if (a) {
      const i = { ...this.get(a) ?? {} };
      delete i.id;
      const o = { ...i, ...this._map.get(n) };
      return Object.keys(o).length ? o : void 0;
    }
    return this._map.get(n);
  }
  has(n) {
    return this._map.has(n);
  }
}
function x4() {
  return new ab();
}
const Po = /* @__PURE__ */ x4();
function w4(e, n) {
  return new e({
    type: "string",
    ...Ee(n)
  });
}
function E4(e, n) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function h1(e, n) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function C4(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function A4(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...Ee(n)
  });
}
function N4(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...Ee(n)
  });
}
function T4(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...Ee(n)
  });
}
function O4(e, n) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function D4(e, n) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function k4(e, n) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function M4(e, n) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function j4(e, n) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function R4(e, n) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function z4(e, n) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function L4(e, n) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function I4(e, n) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function P4(e, n) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function B4(e, n) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function U4(e, n) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function F4(e, n) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function H4(e, n) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function q4(e, n) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function Z4(e, n) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function G4(e, n) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...Ee(n)
  });
}
function V4(e, n) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...Ee(n)
  });
}
function Y4(e, n) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Ee(n)
  });
}
function $4(e, n) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Ee(n)
  });
}
function X4(e, n) {
  return new e({
    type: "number",
    checks: [],
    ...Ee(n)
  });
}
function Q4(e, n) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Ee(n)
  });
}
function J4(e) {
  return new e({
    type: "unknown"
  });
}
function K4(e, n) {
  return new e({
    type: "never",
    ...Ee(n)
  });
}
function p1(e, n) {
  return new K_({
    check: "less_than",
    ...Ee(n),
    value: e,
    inclusive: !1
  });
}
function bh(e, n) {
  return new K_({
    check: "less_than",
    ...Ee(n),
    value: e,
    inclusive: !0
  });
}
function m1(e, n) {
  return new W_({
    check: "greater_than",
    ...Ee(n),
    value: e,
    inclusive: !1
  });
}
function Sh(e, n) {
  return new W_({
    check: "greater_than",
    ...Ee(n),
    value: e,
    inclusive: !0
  });
}
function g1(e, n) {
  return new yA({
    check: "multiple_of",
    ...Ee(n),
    value: e
  });
}
function ib(e, n) {
  return new bA({
    check: "max_length",
    ...Ee(n),
    maximum: e
  });
}
function Cc(e, n) {
  return new SA({
    check: "min_length",
    ...Ee(n),
    minimum: e
  });
}
function sb(e, n) {
  return new xA({
    check: "length_equals",
    ...Ee(n),
    length: e
  });
}
function W4(e, n) {
  return new wA({
    check: "string_format",
    format: "regex",
    ...Ee(n),
    pattern: e
  });
}
function eN(e) {
  return new EA({
    check: "string_format",
    format: "lowercase",
    ...Ee(e)
  });
}
function tN(e) {
  return new CA({
    check: "string_format",
    format: "uppercase",
    ...Ee(e)
  });
}
function nN(e, n) {
  return new AA({
    check: "string_format",
    format: "includes",
    ...Ee(n),
    includes: e
  });
}
function rN(e, n) {
  return new NA({
    check: "string_format",
    format: "starts_with",
    ...Ee(n),
    prefix: e
  });
}
function aN(e, n) {
  return new TA({
    check: "string_format",
    format: "ends_with",
    ...Ee(n),
    suffix: e
  });
}
function tl(e) {
  return new OA({
    check: "overwrite",
    tx: e
  });
}
function iN(e) {
  return tl((n) => n.normalize(e));
}
function sN() {
  return tl((e) => e.trim());
}
function oN() {
  return tl((e) => e.toLowerCase());
}
function lN() {
  return tl((e) => e.toUpperCase());
}
function uN(e, n, a) {
  return new e({
    type: "array",
    element: n,
    // get element() {
    //   return element;
    // },
    ...Ee(a)
  });
}
function cN(e, n, a) {
  return new e({
    type: "custom",
    check: "custom",
    fn: n,
    ...Ee(a)
  });
}
function fN(e) {
  const n = dN((a) => (a.addIssue = (i) => {
    if (typeof i == "string")
      a.issues.push(Yo(i, a.value, n._zod.def));
    else {
      const o = i;
      o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), o.input ?? (o.input = a.value), o.inst ?? (o.inst = n), o.continue ?? (o.continue = !n._zod.def.abort), a.issues.push(Yo(o));
    }
  }, e(a.value, a)));
  return n;
}
function dN(e, n) {
  const a = new xn({
    check: "custom",
    ...Ee(n)
  });
  return a._zod.check = e, a;
}
class v1 {
  constructor(n) {
    this.counter = 0, this.metadataRegistry = n?.metadata ?? Po, this.target = n?.target ?? "draft-2020-12", this.unrepresentable = n?.unrepresentable ?? "throw", this.override = n?.override ?? (() => {
    }), this.io = n?.io ?? "output", this.seen = /* @__PURE__ */ new Map();
  }
  process(n, a = { path: [], schemaPath: [] }) {
    var i;
    const o = n._zod.def, u = {
      guid: "uuid",
      url: "uri",
      datetime: "date-time",
      json_string: "json-string",
      regex: ""
      // do not set
    }, c = this.seen.get(n);
    if (c)
      return c.count++, a.schemaPath.includes(n) && (c.cycle = a.path), c.schema;
    const f = { schema: {}, count: 1, cycle: void 0, path: a.path };
    this.seen.set(n, f);
    const d = n._zod.toJSONSchema?.();
    if (d)
      f.schema = d;
    else {
      const b = {
        ...a,
        schemaPath: [...a.schemaPath, n],
        path: a.path
      }, y = n._zod.parent;
      if (y)
        f.ref = y, this.process(y, b), this.seen.get(y).isParent = !0;
      else {
        const v = f.schema;
        switch (o.type) {
          case "string": {
            const p = v;
            p.type = "string";
            const { minimum: S, maximum: w, format: T, patterns: A, contentEncoding: D } = n._zod.bag;
            if (typeof S == "number" && (p.minLength = S), typeof w == "number" && (p.maxLength = w), T && (p.format = u[T] ?? T, p.format === "" && delete p.format), D && (p.contentEncoding = D), A && A.size > 0) {
              const E = [...A];
              E.length === 1 ? p.pattern = E[0].source : E.length > 1 && (f.schema.allOf = [
                ...E.map((N) => ({
                  ...this.target === "draft-7" || this.target === "draft-4" || this.target === "openapi-3.0" ? { type: "string" } : {},
                  pattern: N.source
                }))
              ]);
            }
            break;
          }
          case "number": {
            const p = v, { minimum: S, maximum: w, format: T, multipleOf: A, exclusiveMaximum: D, exclusiveMinimum: E } = n._zod.bag;
            typeof T == "string" && T.includes("int") ? p.type = "integer" : p.type = "number", typeof E == "number" && (this.target === "draft-4" || this.target === "openapi-3.0" ? (p.minimum = E, p.exclusiveMinimum = !0) : p.exclusiveMinimum = E), typeof S == "number" && (p.minimum = S, typeof E == "number" && this.target !== "draft-4" && (E >= S ? delete p.minimum : delete p.exclusiveMinimum)), typeof D == "number" && (this.target === "draft-4" || this.target === "openapi-3.0" ? (p.maximum = D, p.exclusiveMaximum = !0) : p.exclusiveMaximum = D), typeof w == "number" && (p.maximum = w, typeof D == "number" && this.target !== "draft-4" && (D <= w ? delete p.maximum : delete p.exclusiveMaximum)), typeof A == "number" && (p.multipleOf = A);
            break;
          }
          case "boolean": {
            const p = v;
            p.type = "boolean";
            break;
          }
          case "bigint": {
            if (this.unrepresentable === "throw")
              throw new Error("BigInt cannot be represented in JSON Schema");
            break;
          }
          case "symbol": {
            if (this.unrepresentable === "throw")
              throw new Error("Symbols cannot be represented in JSON Schema");
            break;
          }
          case "null": {
            this.target === "openapi-3.0" ? (v.type = "string", v.nullable = !0, v.enum = [null]) : v.type = "null";
            break;
          }
          case "any":
            break;
          case "unknown":
            break;
          case "undefined": {
            if (this.unrepresentable === "throw")
              throw new Error("Undefined cannot be represented in JSON Schema");
            break;
          }
          case "void": {
            if (this.unrepresentable === "throw")
              throw new Error("Void cannot be represented in JSON Schema");
            break;
          }
          case "never": {
            v.not = {};
            break;
          }
          case "date": {
            if (this.unrepresentable === "throw")
              throw new Error("Date cannot be represented in JSON Schema");
            break;
          }
          case "array": {
            const p = v, { minimum: S, maximum: w } = n._zod.bag;
            typeof S == "number" && (p.minItems = S), typeof w == "number" && (p.maxItems = w), p.type = "array", p.items = this.process(o.element, { ...b, path: [...b.path, "items"] });
            break;
          }
          case "object": {
            const p = v;
            p.type = "object", p.properties = {};
            const S = o.shape;
            for (const A in S)
              p.properties[A] = this.process(S[A], {
                ...b,
                path: [...b.path, "properties", A]
              });
            const w = new Set(Object.keys(S)), T = new Set([...w].filter((A) => {
              const D = o.shape[A]._zod;
              return this.io === "input" ? D.optin === void 0 : D.optout === void 0;
            }));
            T.size > 0 && (p.required = Array.from(T)), o.catchall?._zod.def.type === "never" ? p.additionalProperties = !1 : o.catchall ? o.catchall && (p.additionalProperties = this.process(o.catchall, {
              ...b,
              path: [...b.path, "additionalProperties"]
            })) : this.io === "output" && (p.additionalProperties = !1);
            break;
          }
          case "union": {
            const p = v, S = o.options.map((w, T) => this.process(w, {
              ...b,
              path: [...b.path, "anyOf", T]
            }));
            p.anyOf = S;
            break;
          }
          case "intersection": {
            const p = v, S = this.process(o.left, {
              ...b,
              path: [...b.path, "allOf", 0]
            }), w = this.process(o.right, {
              ...b,
              path: [...b.path, "allOf", 1]
            }), T = (D) => "allOf" in D && Object.keys(D).length === 1, A = [
              ...T(S) ? S.allOf : [S],
              ...T(w) ? w.allOf : [w]
            ];
            p.allOf = A;
            break;
          }
          case "tuple": {
            const p = v;
            p.type = "array";
            const S = this.target === "draft-2020-12" ? "prefixItems" : "items", w = this.target === "draft-2020-12" || this.target === "openapi-3.0" ? "items" : "additionalItems", T = o.items.map((N, k) => this.process(N, {
              ...b,
              path: [...b.path, S, k]
            })), A = o.rest ? this.process(o.rest, {
              ...b,
              path: [...b.path, w, ...this.target === "openapi-3.0" ? [o.items.length] : []]
            }) : null;
            this.target === "draft-2020-12" ? (p.prefixItems = T, A && (p.items = A)) : this.target === "openapi-3.0" ? (p.items = {
              anyOf: T
            }, A && p.items.anyOf.push(A), p.minItems = T.length, A || (p.maxItems = T.length)) : (p.items = T, A && (p.additionalItems = A));
            const { minimum: D, maximum: E } = n._zod.bag;
            typeof D == "number" && (p.minItems = D), typeof E == "number" && (p.maxItems = E);
            break;
          }
          case "record": {
            const p = v;
            p.type = "object", (this.target === "draft-7" || this.target === "draft-2020-12") && (p.propertyNames = this.process(o.keyType, {
              ...b,
              path: [...b.path, "propertyNames"]
            })), p.additionalProperties = this.process(o.valueType, {
              ...b,
              path: [...b.path, "additionalProperties"]
            });
            break;
          }
          case "map": {
            if (this.unrepresentable === "throw")
              throw new Error("Map cannot be represented in JSON Schema");
            break;
          }
          case "set": {
            if (this.unrepresentable === "throw")
              throw new Error("Set cannot be represented in JSON Schema");
            break;
          }
          case "enum": {
            const p = v, S = F_(o.entries);
            S.every((w) => typeof w == "number") && (p.type = "number"), S.every((w) => typeof w == "string") && (p.type = "string"), p.enum = S;
            break;
          }
          case "literal": {
            const p = v, S = [];
            for (const w of o.values)
              if (w === void 0) {
                if (this.unrepresentable === "throw")
                  throw new Error("Literal `undefined` cannot be represented in JSON Schema");
              } else if (typeof w == "bigint") {
                if (this.unrepresentable === "throw")
                  throw new Error("BigInt literals cannot be represented in JSON Schema");
                S.push(Number(w));
              } else
                S.push(w);
            if (S.length !== 0) if (S.length === 1) {
              const w = S[0];
              p.type = w === null ? "null" : typeof w, this.target === "draft-4" || this.target === "openapi-3.0" ? p.enum = [w] : p.const = w;
            } else
              S.every((w) => typeof w == "number") && (p.type = "number"), S.every((w) => typeof w == "string") && (p.type = "string"), S.every((w) => typeof w == "boolean") && (p.type = "string"), S.every((w) => w === null) && (p.type = "null"), p.enum = S;
            break;
          }
          case "file": {
            const p = v, S = {
              type: "string",
              format: "binary",
              contentEncoding: "binary"
            }, { minimum: w, maximum: T, mime: A } = n._zod.bag;
            w !== void 0 && (S.minLength = w), T !== void 0 && (S.maxLength = T), A ? A.length === 1 ? (S.contentMediaType = A[0], Object.assign(p, S)) : p.anyOf = A.map((D) => ({ ...S, contentMediaType: D })) : Object.assign(p, S);
            break;
          }
          case "transform": {
            if (this.unrepresentable === "throw")
              throw new Error("Transforms cannot be represented in JSON Schema");
            break;
          }
          case "nullable": {
            const p = this.process(o.innerType, b);
            this.target === "openapi-3.0" ? (f.ref = o.innerType, v.nullable = !0) : v.anyOf = [p, { type: "null" }];
            break;
          }
          case "nonoptional": {
            this.process(o.innerType, b), f.ref = o.innerType;
            break;
          }
          case "success": {
            const p = v;
            p.type = "boolean";
            break;
          }
          case "default": {
            this.process(o.innerType, b), f.ref = o.innerType, v.default = JSON.parse(JSON.stringify(o.defaultValue));
            break;
          }
          case "prefault": {
            this.process(o.innerType, b), f.ref = o.innerType, this.io === "input" && (v._prefault = JSON.parse(JSON.stringify(o.defaultValue)));
            break;
          }
          case "catch": {
            this.process(o.innerType, b), f.ref = o.innerType;
            let p;
            try {
              p = o.catchValue(void 0);
            } catch {
              throw new Error("Dynamic catch values are not supported in JSON Schema");
            }
            v.default = p;
            break;
          }
          case "nan": {
            if (this.unrepresentable === "throw")
              throw new Error("NaN cannot be represented in JSON Schema");
            break;
          }
          case "template_literal": {
            const p = v, S = n._zod.pattern;
            if (!S)
              throw new Error("Pattern not found in template literal");
            p.type = "string", p.pattern = S.source;
            break;
          }
          case "pipe": {
            const p = this.io === "input" ? o.in._zod.def.type === "transform" ? o.out : o.in : o.out;
            this.process(p, b), f.ref = p;
            break;
          }
          case "readonly": {
            this.process(o.innerType, b), f.ref = o.innerType, v.readOnly = !0;
            break;
          }
          // passthrough types
          case "promise": {
            this.process(o.innerType, b), f.ref = o.innerType;
            break;
          }
          case "optional": {
            this.process(o.innerType, b), f.ref = o.innerType;
            break;
          }
          case "lazy": {
            const p = n._zod.innerType;
            this.process(p, b), f.ref = p;
            break;
          }
          case "custom": {
            if (this.unrepresentable === "throw")
              throw new Error("Custom types cannot be represented in JSON Schema");
            break;
          }
          case "function": {
            if (this.unrepresentable === "throw")
              throw new Error("Function types cannot be represented in JSON Schema");
            break;
          }
        }
      }
    }
    const m = this.metadataRegistry.get(n);
    return m && Object.assign(f.schema, m), this.io === "input" && Lt(n) && (delete f.schema.examples, delete f.schema.default), this.io === "input" && f.schema._prefault && ((i = f.schema).default ?? (i.default = f.schema._prefault)), delete f.schema._prefault, this.seen.get(n).schema;
  }
  emit(n, a) {
    const i = {
      cycles: a?.cycles ?? "ref",
      reused: a?.reused ?? "inline",
      // unrepresentable: _params?.unrepresentable ?? "throw",
      // uri: _params?.uri ?? ((id) => `${id}`),
      external: a?.external ?? void 0
    }, o = this.seen.get(n);
    if (!o)
      throw new Error("Unprocessed schema. This is a bug in Zod.");
    const u = (g) => {
      const b = this.target === "draft-2020-12" ? "$defs" : "definitions";
      if (i.external) {
        const S = i.external.registry.get(g[0])?.id, w = i.external.uri ?? ((A) => A);
        if (S)
          return { ref: w(S) };
        const T = g[1].defId ?? g[1].schema.id ?? `schema${this.counter++}`;
        return g[1].defId = T, { defId: T, ref: `${w("__shared")}#/${b}/${T}` };
      }
      if (g[1] === o)
        return { ref: "#" };
      const v = `#/${b}/`, p = g[1].schema.id ?? `__schema${this.counter++}`;
      return { defId: p, ref: v + p };
    }, c = (g) => {
      if (g[1].schema.$ref)
        return;
      const b = g[1], { ref: y, defId: v } = u(g);
      b.def = { ...b.schema }, v && (b.defId = v);
      const p = b.schema;
      for (const S in p)
        delete p[S];
      p.$ref = y;
    };
    if (i.cycles === "throw")
      for (const g of this.seen.entries()) {
        const b = g[1];
        if (b.cycle)
          throw new Error(`Cycle detected: #/${b.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
    for (const g of this.seen.entries()) {
      const b = g[1];
      if (n === g[0]) {
        c(g);
        continue;
      }
      if (i.external) {
        const v = i.external.registry.get(g[0])?.id;
        if (n !== g[0] && v) {
          c(g);
          continue;
        }
      }
      if (this.metadataRegistry.get(g[0])?.id) {
        c(g);
        continue;
      }
      if (b.cycle) {
        c(g);
        continue;
      }
      if (b.count > 1 && i.reused === "ref") {
        c(g);
        continue;
      }
    }
    const f = (g, b) => {
      const y = this.seen.get(g), v = y.def ?? y.schema, p = { ...v };
      if (y.ref === null)
        return;
      const S = y.ref;
      if (y.ref = null, S) {
        f(S, b);
        const w = this.seen.get(S).schema;
        w.$ref && (b.target === "draft-7" || b.target === "draft-4" || b.target === "openapi-3.0") ? (v.allOf = v.allOf ?? [], v.allOf.push(w)) : (Object.assign(v, w), Object.assign(v, p));
      }
      y.isParent || this.override({
        zodSchema: g,
        jsonSchema: v,
        path: y.path ?? []
      });
    };
    for (const g of [...this.seen.entries()].reverse())
      f(g[0], { target: this.target });
    const d = {};
    if (this.target === "draft-2020-12" ? d.$schema = "https://json-schema.org/draft/2020-12/schema" : this.target === "draft-7" ? d.$schema = "http://json-schema.org/draft-07/schema#" : this.target === "draft-4" ? d.$schema = "http://json-schema.org/draft-04/schema#" : this.target === "openapi-3.0" || console.warn(`Invalid target: ${this.target}`), i.external?.uri) {
      const g = i.external.registry.get(n)?.id;
      if (!g)
        throw new Error("Schema is missing an `id` property");
      d.$id = i.external.uri(g);
    }
    Object.assign(d, o.def);
    const m = i.external?.defs ?? {};
    for (const g of this.seen.entries()) {
      const b = g[1];
      b.def && b.defId && (m[b.defId] = b.def);
    }
    i.external || Object.keys(m).length > 0 && (this.target === "draft-2020-12" ? d.$defs = m : d.definitions = m);
    try {
      return JSON.parse(JSON.stringify(d));
    } catch {
      throw new Error("Error converting schema to JSON.");
    }
  }
}
function hN(e, n) {
  if (e instanceof ab) {
    const i = new v1(n), o = {};
    for (const f of e._idmap.entries()) {
      const [d, m] = f;
      i.process(m);
    }
    const u = {}, c = {
      registry: e,
      uri: n?.uri,
      defs: o
    };
    for (const f of e._idmap.entries()) {
      const [d, m] = f;
      u[d] = i.emit(m, {
        ...n,
        external: c
      });
    }
    if (Object.keys(o).length > 0) {
      const f = i.target === "draft-2020-12" ? "$defs" : "definitions";
      u.__shared = {
        [f]: o
      };
    }
    return { schemas: u };
  }
  const a = new v1(n);
  return a.process(e), a.emit(e, n);
}
function Lt(e, n) {
  const a = n ?? { seen: /* @__PURE__ */ new Set() };
  if (a.seen.has(e))
    return !1;
  a.seen.add(e);
  const o = e._zod.def;
  switch (o.type) {
    case "string":
    case "number":
    case "bigint":
    case "boolean":
    case "date":
    case "symbol":
    case "undefined":
    case "null":
    case "any":
    case "unknown":
    case "never":
    case "void":
    case "literal":
    case "enum":
    case "nan":
    case "file":
    case "template_literal":
      return !1;
    case "array":
      return Lt(o.element, a);
    case "object": {
      for (const u in o.shape)
        if (Lt(o.shape[u], a))
          return !0;
      return !1;
    }
    case "union": {
      for (const u of o.options)
        if (Lt(u, a))
          return !0;
      return !1;
    }
    case "intersection":
      return Lt(o.left, a) || Lt(o.right, a);
    case "tuple": {
      for (const u of o.items)
        if (Lt(u, a))
          return !0;
      return !!(o.rest && Lt(o.rest, a));
    }
    case "record":
      return Lt(o.keyType, a) || Lt(o.valueType, a);
    case "map":
      return Lt(o.keyType, a) || Lt(o.valueType, a);
    case "set":
      return Lt(o.valueType, a);
    // inner types
    case "promise":
    case "optional":
    case "nonoptional":
    case "nullable":
    case "readonly":
      return Lt(o.innerType, a);
    case "lazy":
      return Lt(o.getter(), a);
    case "default":
      return Lt(o.innerType, a);
    case "prefault":
      return Lt(o.innerType, a);
    case "custom":
      return !1;
    case "transform":
      return !0;
    case "pipe":
      return Lt(o.in, a) || Lt(o.out, a);
    case "success":
      return !1;
    case "catch":
      return !1;
    case "function":
      return !1;
  }
  throw new Error(`Unknown schema type: ${o.type}`);
}
const pN = /* @__PURE__ */ ae("ZodISODateTime", (e, n) => {
  qA.init(e, n), yt.init(e, n);
});
function mN(e) {
  return G4(pN, e);
}
const gN = /* @__PURE__ */ ae("ZodISODate", (e, n) => {
  ZA.init(e, n), yt.init(e, n);
});
function vN(e) {
  return V4(gN, e);
}
const yN = /* @__PURE__ */ ae("ZodISOTime", (e, n) => {
  GA.init(e, n), yt.init(e, n);
});
function _N(e) {
  return Y4(yN, e);
}
const bN = /* @__PURE__ */ ae("ZodISODuration", (e, n) => {
  VA.init(e, n), yt.init(e, n);
});
function SN(e) {
  return $4(bN, e);
}
const xN = (e, n) => {
  V_.init(e, n), e.name = "ZodError", Object.defineProperties(e, {
    format: {
      value: (a) => z3(e, a)
      // enumerable: false,
    },
    flatten: {
      value: (a) => R3(e, a)
      // enumerable: false,
    },
    addIssue: {
      value: (a) => {
        e.issues.push(a), e.message = JSON.stringify(e.issues, Yh, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (a) => {
        e.issues.push(...a), e.message = JSON.stringify(e.issues, Yh, 2);
      }
      // enumerable: false,
    },
    isEmpty: {
      get() {
        return e.issues.length === 0;
      }
      // enumerable: false,
    }
  });
}, Jn = ae("ZodError", xN, {
  Parent: Error
}), wN = /* @__PURE__ */ Tp(Jn), EN = /* @__PURE__ */ Op(Jn), CN = /* @__PURE__ */ kc(Jn), AN = /* @__PURE__ */ Mc(Jn), NN = /* @__PURE__ */ P3(Jn), TN = /* @__PURE__ */ B3(Jn), ON = /* @__PURE__ */ U3(Jn), DN = /* @__PURE__ */ F3(Jn), kN = /* @__PURE__ */ H3(Jn), MN = /* @__PURE__ */ q3(Jn), jN = /* @__PURE__ */ Z3(Jn), RN = /* @__PURE__ */ G3(Jn), Pt = /* @__PURE__ */ ae("ZodType", (e, n) => (jt.init(e, n), e.def = n, e.type = n.type, Object.defineProperty(e, "_def", { value: n }), e.check = (...a) => e.clone(mi(n, {
  checks: [
    ...n.checks ?? [],
    ...a.map((i) => typeof i == "function" ? { _zod: { check: i, def: { check: "custom" }, onattach: [] } } : i)
  ]
})), e.clone = (a, i) => Ma(e, a, i), e.brand = () => e, e.register = ((a, i) => (a.add(e, i), e)), e.parse = (a, i) => wN(e, a, i, { callee: e.parse }), e.safeParse = (a, i) => CN(e, a, i), e.parseAsync = async (a, i) => EN(e, a, i, { callee: e.parseAsync }), e.safeParseAsync = async (a, i) => AN(e, a, i), e.spa = e.safeParseAsync, e.encode = (a, i) => NN(e, a, i), e.decode = (a, i) => TN(e, a, i), e.encodeAsync = async (a, i) => ON(e, a, i), e.decodeAsync = async (a, i) => DN(e, a, i), e.safeEncode = (a, i) => kN(e, a, i), e.safeDecode = (a, i) => MN(e, a, i), e.safeEncodeAsync = async (a, i) => jN(e, a, i), e.safeDecodeAsync = async (a, i) => RN(e, a, i), e.refine = (a, i) => e.check(wT(a, i)), e.superRefine = (a) => e.check(ET(a)), e.overwrite = (a) => e.check(tl(a)), e.optional = () => S1(e), e.nullable = () => x1(e), e.nullish = () => S1(x1(e)), e.nonoptional = (a) => gT(e, a), e.array = () => lr(e), e.or = (a) => sT([e, a]), e.and = (a) => lT(e, a), e.transform = (a) => w1(e, cT(a)), e.default = (a) => hT(e, a), e.prefault = (a) => mT(e, a), e.catch = (a) => yT(e, a), e.pipe = (a) => w1(e, a), e.readonly = () => ST(e), e.describe = (a) => {
  const i = e.clone();
  return Po.add(i, { description: a }), i;
}, Object.defineProperty(e, "description", {
  get() {
    return Po.get(e)?.description;
  },
  configurable: !0
}), e.meta = (...a) => {
  if (a.length === 0)
    return Po.get(e);
  const i = e.clone();
  return Po.add(i, a[0]), i;
}, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e)), ob = /* @__PURE__ */ ae("_ZodString", (e, n) => {
  Dp.init(e, n), Pt.init(e, n);
  const a = e._zod.bag;
  e.format = a.format ?? null, e.minLength = a.minimum ?? null, e.maxLength = a.maximum ?? null, e.regex = (...i) => e.check(W4(...i)), e.includes = (...i) => e.check(nN(...i)), e.startsWith = (...i) => e.check(rN(...i)), e.endsWith = (...i) => e.check(aN(...i)), e.min = (...i) => e.check(Cc(...i)), e.max = (...i) => e.check(ib(...i)), e.length = (...i) => e.check(sb(...i)), e.nonempty = (...i) => e.check(Cc(1, ...i)), e.lowercase = (i) => e.check(eN(i)), e.uppercase = (i) => e.check(tN(i)), e.trim = () => e.check(sN()), e.normalize = (...i) => e.check(iN(...i)), e.toLowerCase = () => e.check(oN()), e.toUpperCase = () => e.check(lN());
}), zN = /* @__PURE__ */ ae("ZodString", (e, n) => {
  Dp.init(e, n), ob.init(e, n), e.email = (a) => e.check(E4(LN, a)), e.url = (a) => e.check(O4(IN, a)), e.jwt = (a) => e.check(Z4(KN, a)), e.emoji = (a) => e.check(D4(PN, a)), e.guid = (a) => e.check(h1(y1, a)), e.uuid = (a) => e.check(C4(tc, a)), e.uuidv4 = (a) => e.check(A4(tc, a)), e.uuidv6 = (a) => e.check(N4(tc, a)), e.uuidv7 = (a) => e.check(T4(tc, a)), e.nanoid = (a) => e.check(k4(BN, a)), e.guid = (a) => e.check(h1(y1, a)), e.cuid = (a) => e.check(M4(UN, a)), e.cuid2 = (a) => e.check(j4(FN, a)), e.ulid = (a) => e.check(R4(HN, a)), e.base64 = (a) => e.check(F4(XN, a)), e.base64url = (a) => e.check(H4(QN, a)), e.xid = (a) => e.check(z4(qN, a)), e.ksuid = (a) => e.check(L4(ZN, a)), e.ipv4 = (a) => e.check(I4(GN, a)), e.ipv6 = (a) => e.check(P4(VN, a)), e.cidrv4 = (a) => e.check(B4(YN, a)), e.cidrv6 = (a) => e.check(U4($N, a)), e.e164 = (a) => e.check(q4(JN, a)), e.datetime = (a) => e.check(mN(a)), e.date = (a) => e.check(vN(a)), e.time = (a) => e.check(_N(a)), e.duration = (a) => e.check(SN(a));
});
function Xn(e) {
  return w4(zN, e);
}
const yt = /* @__PURE__ */ ae("ZodStringFormat", (e, n) => {
  pt.init(e, n), ob.init(e, n);
}), LN = /* @__PURE__ */ ae("ZodEmail", (e, n) => {
  RA.init(e, n), yt.init(e, n);
}), y1 = /* @__PURE__ */ ae("ZodGUID", (e, n) => {
  MA.init(e, n), yt.init(e, n);
}), tc = /* @__PURE__ */ ae("ZodUUID", (e, n) => {
  jA.init(e, n), yt.init(e, n);
}), IN = /* @__PURE__ */ ae("ZodURL", (e, n) => {
  zA.init(e, n), yt.init(e, n);
}), PN = /* @__PURE__ */ ae("ZodEmoji", (e, n) => {
  LA.init(e, n), yt.init(e, n);
}), BN = /* @__PURE__ */ ae("ZodNanoID", (e, n) => {
  IA.init(e, n), yt.init(e, n);
}), UN = /* @__PURE__ */ ae("ZodCUID", (e, n) => {
  PA.init(e, n), yt.init(e, n);
}), FN = /* @__PURE__ */ ae("ZodCUID2", (e, n) => {
  BA.init(e, n), yt.init(e, n);
}), HN = /* @__PURE__ */ ae("ZodULID", (e, n) => {
  UA.init(e, n), yt.init(e, n);
}), qN = /* @__PURE__ */ ae("ZodXID", (e, n) => {
  FA.init(e, n), yt.init(e, n);
}), ZN = /* @__PURE__ */ ae("ZodKSUID", (e, n) => {
  HA.init(e, n), yt.init(e, n);
}), GN = /* @__PURE__ */ ae("ZodIPv4", (e, n) => {
  YA.init(e, n), yt.init(e, n);
}), VN = /* @__PURE__ */ ae("ZodIPv6", (e, n) => {
  $A.init(e, n), yt.init(e, n);
}), YN = /* @__PURE__ */ ae("ZodCIDRv4", (e, n) => {
  XA.init(e, n), yt.init(e, n);
}), $N = /* @__PURE__ */ ae("ZodCIDRv6", (e, n) => {
  QA.init(e, n), yt.init(e, n);
}), XN = /* @__PURE__ */ ae("ZodBase64", (e, n) => {
  JA.init(e, n), yt.init(e, n);
}), QN = /* @__PURE__ */ ae("ZodBase64URL", (e, n) => {
  WA.init(e, n), yt.init(e, n);
}), JN = /* @__PURE__ */ ae("ZodE164", (e, n) => {
  e4.init(e, n), yt.init(e, n);
}), KN = /* @__PURE__ */ ae("ZodJWT", (e, n) => {
  n4.init(e, n), yt.init(e, n);
}), lb = /* @__PURE__ */ ae("ZodNumber", (e, n) => {
  tb.init(e, n), Pt.init(e, n), e.gt = (i, o) => e.check(m1(i, o)), e.gte = (i, o) => e.check(Sh(i, o)), e.min = (i, o) => e.check(Sh(i, o)), e.lt = (i, o) => e.check(p1(i, o)), e.lte = (i, o) => e.check(bh(i, o)), e.max = (i, o) => e.check(bh(i, o)), e.int = (i) => e.check(_1(i)), e.safe = (i) => e.check(_1(i)), e.positive = (i) => e.check(m1(0, i)), e.nonnegative = (i) => e.check(Sh(0, i)), e.negative = (i) => e.check(p1(0, i)), e.nonpositive = (i) => e.check(bh(0, i)), e.multipleOf = (i, o) => e.check(g1(i, o)), e.step = (i, o) => e.check(g1(i, o)), e.finite = () => e;
  const a = e._zod.bag;
  e.minValue = Math.max(a.minimum ?? Number.NEGATIVE_INFINITY, a.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(a.maximum ?? Number.POSITIVE_INFINITY, a.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (a.format ?? "").includes("int") || Number.isSafeInteger(a.multipleOf ?? 0.5), e.isFinite = !0, e.format = a.format ?? null;
});
function Ac(e) {
  return X4(lb, e);
}
const WN = /* @__PURE__ */ ae("ZodNumberFormat", (e, n) => {
  r4.init(e, n), lb.init(e, n);
});
function _1(e) {
  return Q4(WN, e);
}
const eT = /* @__PURE__ */ ae("ZodUnknown", (e, n) => {
  a4.init(e, n), Pt.init(e, n);
});
function b1() {
  return J4(eT);
}
const tT = /* @__PURE__ */ ae("ZodNever", (e, n) => {
  i4.init(e, n), Pt.init(e, n);
});
function nT(e) {
  return K4(tT, e);
}
const rT = /* @__PURE__ */ ae("ZodArray", (e, n) => {
  s4.init(e, n), Pt.init(e, n), e.element = n.element, e.min = (a, i) => e.check(Cc(a, i)), e.nonempty = (a) => e.check(Cc(1, a)), e.max = (a, i) => e.check(ib(a, i)), e.length = (a, i) => e.check(sb(a, i)), e.unwrap = () => e.element;
});
function lr(e, n) {
  return uN(rT, e, n);
}
const aT = /* @__PURE__ */ ae("ZodObject", (e, n) => {
  l4.init(e, n), Pt.init(e, n), ct(e, "shape", () => n.shape), e.keyof = () => Qh(Object.keys(e._zod.def.shape)), e.catchall = (a) => e.clone({ ...e._zod.def, catchall: a }), e.passthrough = () => e.clone({ ...e._zod.def, catchall: b1() }), e.loose = () => e.clone({ ...e._zod.def, catchall: b1() }), e.strict = () => e.clone({ ...e._zod.def, catchall: nT() }), e.strip = () => e.clone({ ...e._zod.def, catchall: void 0 }), e.extend = (a) => O3(e, a), e.safeExtend = (a) => D3(e, a), e.merge = (a) => k3(e, a), e.pick = (a) => N3(e, a), e.omit = (a) => T3(e, a), e.partial = (...a) => M3(ub, e, a[0]), e.required = (...a) => j3(cb, e, a[0]);
});
function li(e, n) {
  const a = {
    type: "object",
    shape: e ?? {},
    ...Ee(n)
  };
  return new aT(a);
}
const iT = /* @__PURE__ */ ae("ZodUnion", (e, n) => {
  u4.init(e, n), Pt.init(e, n), e.options = n.options;
});
function sT(e, n) {
  return new iT({
    type: "union",
    options: e,
    ...Ee(n)
  });
}
const oT = /* @__PURE__ */ ae("ZodIntersection", (e, n) => {
  c4.init(e, n), Pt.init(e, n);
});
function lT(e, n) {
  return new oT({
    type: "intersection",
    left: e,
    right: n
  });
}
const Xh = /* @__PURE__ */ ae("ZodEnum", (e, n) => {
  f4.init(e, n), Pt.init(e, n), e.enum = n.entries, e.options = Object.values(n.entries);
  const a = new Set(Object.keys(n.entries));
  e.extract = (i, o) => {
    const u = {};
    for (const c of i)
      if (a.has(c))
        u[c] = n.entries[c];
      else
        throw new Error(`Key ${c} not found in enum`);
    return new Xh({
      ...n,
      checks: [],
      ...Ee(o),
      entries: u
    });
  }, e.exclude = (i, o) => {
    const u = { ...n.entries };
    for (const c of i)
      if (a.has(c))
        delete u[c];
      else
        throw new Error(`Key ${c} not found in enum`);
    return new Xh({
      ...n,
      checks: [],
      ...Ee(o),
      entries: u
    });
  };
});
function Qh(e, n) {
  const a = Array.isArray(e) ? Object.fromEntries(e.map((i) => [i, i])) : e;
  return new Xh({
    type: "enum",
    entries: a,
    ...Ee(n)
  });
}
const uT = /* @__PURE__ */ ae("ZodTransform", (e, n) => {
  d4.init(e, n), Pt.init(e, n), e._zod.parse = (a, i) => {
    if (i.direction === "backward")
      throw new B_(e.constructor.name);
    a.addIssue = (u) => {
      if (typeof u == "string")
        a.issues.push(Yo(u, a.value, n));
      else {
        const c = u;
        c.fatal && (c.continue = !1), c.code ?? (c.code = "custom"), c.input ?? (c.input = a.value), c.inst ?? (c.inst = e), a.issues.push(Yo(c));
      }
    };
    const o = n.transform(a.value, a);
    return o instanceof Promise ? o.then((u) => (a.value = u, a)) : (a.value = o, a);
  };
});
function cT(e) {
  return new uT({
    type: "transform",
    transform: e
  });
}
const ub = /* @__PURE__ */ ae("ZodOptional", (e, n) => {
  h4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType;
});
function S1(e) {
  return new ub({
    type: "optional",
    innerType: e
  });
}
const fT = /* @__PURE__ */ ae("ZodNullable", (e, n) => {
  p4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType;
});
function x1(e) {
  return new fT({
    type: "nullable",
    innerType: e
  });
}
const dT = /* @__PURE__ */ ae("ZodDefault", (e, n) => {
  m4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function hT(e, n) {
  return new dT({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof n == "function" ? n() : q_(n);
    }
  });
}
const pT = /* @__PURE__ */ ae("ZodPrefault", (e, n) => {
  g4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType;
});
function mT(e, n) {
  return new pT({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof n == "function" ? n() : q_(n);
    }
  });
}
const cb = /* @__PURE__ */ ae("ZodNonOptional", (e, n) => {
  v4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType;
});
function gT(e, n) {
  return new cb({
    type: "nonoptional",
    innerType: e,
    ...Ee(n)
  });
}
const vT = /* @__PURE__ */ ae("ZodCatch", (e, n) => {
  y4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function yT(e, n) {
  return new vT({
    type: "catch",
    innerType: e,
    catchValue: typeof n == "function" ? n : () => n
  });
}
const _T = /* @__PURE__ */ ae("ZodPipe", (e, n) => {
  _4.init(e, n), Pt.init(e, n), e.in = n.in, e.out = n.out;
});
function w1(e, n) {
  return new _T({
    type: "pipe",
    in: e,
    out: n
    // ...util.normalizeParams(params),
  });
}
const bT = /* @__PURE__ */ ae("ZodReadonly", (e, n) => {
  b4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType;
});
function ST(e) {
  return new bT({
    type: "readonly",
    innerType: e
  });
}
const xT = /* @__PURE__ */ ae("ZodCustom", (e, n) => {
  S4.init(e, n), Pt.init(e, n);
});
function wT(e, n = {}) {
  return cN(xT, e, n);
}
function ET(e) {
  return fN(e);
}
const E1 = {
  FIELD: "FieldRevision",
  GLOBAL: "GlobalRevision"
}, Jh = "placeholder-chatHistory", CT = li({
  justification: Xn().describe(
    "A brief, friendly, and conversational explanation of the changes made, as if you are a helpful assistant."
  ),
  response: Xn().describe("The new, full content for the character field.")
}), AT = li({
  field: Xn(),
  value: Xn()
}), NT = li({
  index: Ac().int().positive(),
  value: Xn()
});
li({
  justification: Xn(),
  fields_to_change: lr(AT).optional(),
  draft_fields_to_remove: lr(Xn()).optional(),
  greetings_to_add: lr(Xn()).optional(),
  greetings_to_remove: lr(Ac().int().positive()).optional(),
  greetings_to_change: lr(NT).optional()
});
const TT = (e, n) => {
  const a = li({
    index: Ac().int().positive().describe("The 1-based index of the alternate greeting to change."),
    value: Xn().describe("The new content for the alternate greeting.")
  }), i = {
    justification: Xn().describe(
      "A brief, friendly, and conversational explanation of the operations performed, as if you are a helpful assistant."
    ),
    greetings_to_add: lr(Xn()).optional().describe("A list of new alternate greetings to add to the end."),
    greetings_to_remove: lr(Ac().int().positive()).optional().describe("A list of 1-based indices of alternate greetings to remove."),
    greetings_to_change: lr(a).optional().describe("A list of alternate greetings to update with new content.")
  };
  if (e.length > 0) {
    const o = li({
      field: Qh(e).describe("The unique ID of the field to change (core or draft)."),
      value: Xn().describe("The new content for the field.")
    });
    i.fields_to_change = lr(o).optional().describe("A list of character fields to update with new content.");
  }
  return n.length > 0 && (i.draft_fields_to_remove = lr(Qh(n).describe("The unique ID of the draft field to remove.")).optional().describe("A list of draft field IDs to remove.")), li(i);
};
function xh(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function Kh(e, n = 0) {
  const a = "  ".repeat(n);
  if (Array.isArray(e))
    return e.map((i) => i !== null && typeof i == "object" ? `${a}<item>
${Kh(i, n + 1)}${a}</item>
` : `${a}<item>${xh(i)}</item>
`).join("");
  if (e !== null && typeof e == "object") {
    let i = "";
    for (const o of Object.keys(e)) {
      const u = e[o];
      u !== null && typeof u == "object" ? i += `${a}<${o}>
${Kh(u, n + 1)}${a}</${o}>
` : i += `${a}<${o}>${xh(u)}</${o}>
`;
    }
    return i;
  }
  return `${a}<value>${xh(e)}</value>
`;
}
function OT(e, n) {
  const a = ni(e);
  return n === "xml" ? Kh(a).trim() : JSON.stringify(a, null, 2);
}
function DT(...e) {
  for (const n of e) if (n !== void 0) return n;
}
function kT(e) {
  return Array.isArray(e) ? e.find((n) => n !== "null") ?? e[0] : e;
}
function ni(e) {
  if (!e || typeof e != "object") return null;
  const n = Array.isArray(e.examples) ? e.examples[0] : void 0, a = DT(e.example, n, e.default);
  if (a !== void 0) return a;
  if (e.const !== void 0) return e.const;
  if (Array.isArray(e.enum) && e.enum.length) return e.enum[0];
  const i = Array.isArray(e.anyOf) ? e.anyOf[0] : Array.isArray(e.oneOf) ? e.oneOf[0] : void 0;
  if (i) return ni(i);
  switch (kT(e.type)) {
    case "object": {
      const u = {}, c = e.properties || {};
      for (const f of Object.keys(c))
        u[f] = ni(c[f]);
      return e.additionalProperties && typeof e.additionalProperties == "object" && (u.additionalProperty = ni(e.additionalProperties)), u;
    }
    case "array": {
      const u = e.items ?? {};
      return [ni(u)];
    }
    case "string":
      switch (e.format) {
        case "date-time":
          return (/* @__PURE__ */ new Date(0)).toISOString();
        case "date":
          return "1970-01-01";
        case "time":
          return "00:00:00";
        case "email":
          return "user@example.com";
        case "uri":
        case "url":
          return "https://example.com";
        case "uuid":
          return "00000000-0000-0000-0000-000000000000";
        default:
          return e.title || e.description || "string";
      }
    case "integer":
      return 0;
    case "number":
      return 0;
    case "boolean":
      return !1;
    case "null":
      return null;
    default:
      return e.properties || e.additionalProperties ? ni({ ...e, type: "object" }) : e.items ? ni({ ...e, type: "array" }) : null;
  }
}
const MT = new mw();
async function Wh(e, n, a, i, o, u) {
  const c = !i.json_schema && !1;
  return new Promise((f, d) => {
    const m = new AbortController(), g = u ?? m.signal;
    u && u.addEventListener("abort", () => m.abort(), { once: !0 }), MT.generateRequest(
      {
        profileId: e,
        prompt: n,
        maxTokens: a,
        custom: { stream: c, signal: g },
        overridePayload: i
      },
      {
        abortController: m,
        onEntry: void 0,
        onFinish: (b, y, v) => g.aborted ? d(new DOMException("Request aborted by user", "AbortError")) : v ? d(v) : y === void 0 && v === void 0 ? d(new DOMException("Request aborted by user", "AbortError")) : (y || d(new Error("No data received from LLM")), v ? d(v) : f(y))
      }
    );
  });
}
async function jT(e, n, a, i) {
  const o = await Wh(e, n, a, {}, void 0, i);
  if (!o?.content)
    throw new Error("Plain request failed to return content.");
  return o.content;
}
async function RT(e, n, a, i, o, u, c) {
  const f = Gt.getSettings();
  let d, m;
  const g = hN(a);
  if (o === "native") {
    if (d = await Wh(
      e,
      n,
      u,
      {
        json_schema: { name: i, strict: !0, value: g }
      },
      void 0,
      c
    ), !d?.content)
      throw new Error(`Structured request for ${i} failed to return content.`);
    m = typeof d.content == "string" ? JSON.parse(d.content) : d.content;
  } else {
    const y = o, v = OT(g, y), p = JSON.stringify(g, null, 2), S = y === "json" ? "reviseJsonPrompt" : "reviseXmlPrompt", w = f.prompts[S]?.content;
    if (!w)
      throw new Error(`Prompt template for mode "${y}" not found.`);
    const T = {
      example_response: v,
      schema: p
    }, D = { role: "system", content: _n.compile(w, { noEscape: !0, strict: !0 })(T) };
    if (d = await Wh(
      e,
      [...n, D],
      u,
      {},
      void 0,
      c
    ), !d?.content)
      throw new Error(`Structured request for ${i} failed to return content.`);
    m = x_(d.content, y, { schema: g });
  }
  const b = a.safeParse(m);
  if (!b.success) {
    const y = `Model response failed schema validation for ${i}. Check console for details.`;
    throw console.error("Zod validation failed:", b.error.issues), console.error("Raw content parsed:", m), await fe("error", y), new Error(y);
  }
  return b.data;
}
const fb = ({ originalContent: e, newContent: n }) => {
  const a = J.useMemo(() => {
    const i = I_(e, n);
    let o = "", u = "";
    return i.forEach((c) => {
      const f = c.value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;").replace(/\n/g, "<br>"), m = `<span style="${c.added ? "color: green; background-color: #e6ffed;" : c.removed ? "color: red; background-color: #ffebe9;" : "color: grey;"}">${f}</span>`;
      c.added || (o += m), c.removed || (u += m);
    }), { originalHtml: o, newHtml: u };
  }, [e, n]);
  return /* @__PURE__ */ x.jsxs("div", { className: "compare-state-diff-grid", children: [
    /* @__PURE__ */ x.jsx("div", { className: "content", dangerouslySetInnerHTML: { __html: a.originalHtml } }),
    /* @__PURE__ */ x.jsx("div", { className: "content", dangerouslySetInnerHTML: { __html: a.newHtml } })
  ] });
}, zT = ({ before: e, after: n }) => {
  const a = J.useMemo(() => {
    const i = [];
    return (/* @__PURE__ */ new Set([...Object.keys(e.fields), ...Object.keys(n.fields)])).forEach((u) => {
      const c = e.fields[u], f = n.fields[u], d = c?.value ?? "", m = f?.value ?? "";
      d !== m && i.push({
        label: f?.label ?? c?.label ?? u,
        before: d,
        after: m
      });
    }), i;
  }, [e, n]);
  return /* @__PURE__ */ x.jsxs("div", { className: "compare-state-popup", children: [
    /* @__PURE__ */ x.jsx("h3", { children: "Changes in this step" }),
    a.length === 0 ? /* @__PURE__ */ x.jsx("p", { className: "subtle", style: { textAlign: "center" }, children: "No changes were detected in the character state for this step." }) : /* @__PURE__ */ x.jsx("div", { className: "compare-state-list", children: a.map(({ label: i, before: o, after: u }) => /* @__PURE__ */ x.jsxs("div", { className: "compare-state-item", children: [
      /* @__PURE__ */ x.jsx("h4", { children: i }),
      /* @__PURE__ */ x.jsxs("div", { className: "compare-state-header", children: [
        /* @__PURE__ */ x.jsx("span", { children: "Before" }),
        /* @__PURE__ */ x.jsx("span", { children: "After" })
      ] }),
      /* @__PURE__ */ x.jsx(fb, { originalContent: o, newContent: u })
    ] }, i)) })
  ] });
}, LT = ({ currentState: e, initialState: n }) => {
  const [a, i] = J.useState(!1), { coreFields: o, alternateGreetings: u } = J.useMemo(() => {
    const f = [], d = [];
    return br.forEach((m) => {
      e.fields[m] && f.push({ label: e.fields[m].label, value: e.fields[m].value });
    }), Object.entries(e.fields).filter(([m]) => m.startsWith("alternate_greetings_")).sort((m, g) => parseInt(m[0].split("_")[2]) - parseInt(g[0].split("_")[2])).forEach(([, m]) => d.push(m.value)), { coreFields: f, alternateGreetings: d };
  }, [e]), c = J.useMemo(() => {
    const f = [];
    return (/* @__PURE__ */ new Set([...Object.keys(n.fields), ...Object.keys(e.fields)])).forEach((m) => {
      const g = n.fields[m], b = e.fields[m], y = g?.value ?? "", v = b?.value ?? "";
      y !== v && f.push({
        label: b?.label ?? g?.label ?? m,
        before: y,
        after: v
      });
    }), f;
  }, [n, e]);
  return /* @__PURE__ */ x.jsxs("div", { className: "current-state-popup", children: [
    /* @__PURE__ */ x.jsxs("div", { className: "popup_header", children: [
      /* @__PURE__ */ x.jsx("h3", { children: a ? "Comparing with Original State" : "Current Character State" }),
      /* @__PURE__ */ x.jsx("div", { className: "popup_header_buttons", children: /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
        /* @__PURE__ */ x.jsx("input", { type: "checkbox", checked: a, onChange: (f) => i(f.target.checked) }),
        "Compare with Original"
      ] }) })
    ] }),
    /* @__PURE__ */ x.jsx("div", { className: "current-state-content", children: a ? /* @__PURE__ */ x.jsx("div", { className: "compare-state-list", children: c.length === 0 ? /* @__PURE__ */ x.jsx("p", { className: "subtle", style: { textAlign: "center" }, children: "No changes from the original state." }) : c.map(({ label: f, before: d, after: m }) => /* @__PURE__ */ x.jsxs("div", { className: "compare-state-item", children: [
      /* @__PURE__ */ x.jsx("h4", { children: f }),
      /* @__PURE__ */ x.jsxs("div", { className: "compare-state-header", children: [
        /* @__PURE__ */ x.jsx("span", { children: "Original" }),
        /* @__PURE__ */ x.jsx("span", { children: "Current" })
      ] }),
      /* @__PURE__ */ x.jsx(fb, { originalContent: d, newContent: m })
    ] }, f)) }) : /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx("h4", { children: "Core Fields" }),
      o.map(({ label: f, value: d }) => /* @__PURE__ */ x.jsxs("div", { className: "state-field", children: [
        /* @__PURE__ */ x.jsx("label", { children: f }),
        /* @__PURE__ */ x.jsx("div", { className: "state-value", children: d || /* @__PURE__ */ x.jsx("span", { className: "subtle-text", children: "empty" }) })
      ] }, f)),
      u.length > 0 && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx("h4", { style: { marginTop: "20px" }, children: "Alternate Greetings" }),
        u.map((f, d) => /* @__PURE__ */ x.jsxs("div", { className: "state-field", children: [
          /* @__PURE__ */ x.jsxs("label", { children: [
            "Greeting ",
            d + 1
          ] }),
          /* @__PURE__ */ x.jsx("div", { className: "state-value", children: f || /* @__PURE__ */ x.jsx("span", { className: "subtle-text", children: "empty" }) })
        ] }, d))
      ] })
    ] }) })
  ] });
}, is = SillyTavern.getContext(), IT = (e) => Object.entries(e.fields).filter(([n]) => n.startsWith("alternate_greetings_")).sort((n, a) => {
  const i = parseInt(n[0].split("_")[2]), o = parseInt(a[0].split("_")[2]);
  return i - o;
}).map(([, n]) => n.value), PT = (e, n, a, i) => {
  const o = structuredClone(e);
  if (a === "field" && i) {
    const u = n;
    return o.fields[i] && (o.fields[i].value = u.response), o;
  }
  if (a === "global") {
    const u = n;
    let c = IT(o), f = !1;
    if (u.fields_to_change?.length)
      for (const d of u.fields_to_change)
        o.fields[d.field] ? o.fields[d.field].value = d.value : o.draftFields[d.field] && (o.draftFields[d.field].value = d.value);
    if (u.draft_fields_to_remove?.length)
      for (const d of u.draft_fields_to_remove)
        o.draftFields[d] && delete o.draftFields[d];
    if (u.greetings_to_change?.length) {
      f = !0;
      for (const d of u.greetings_to_change)
        d.index > 0 && d.index <= c.length && (c[d.index - 1] = d.value);
    }
    if (u.greetings_to_remove?.length) {
      f = !0;
      const d = new Set(u.greetings_to_remove.map((m) => m - 1));
      c = c.filter((m, g) => !d.has(g));
    }
    u.greetings_to_add?.length && (f = !0, c.push(...u.greetings_to_add)), f && (Object.keys(o.fields).forEach((d) => {
      d.startsWith("alternate_greetings_") && delete o.fields[d];
    }), c.forEach((d, m) => {
      const g = `alternate_greetings_${m + 1}`;
      o.fields[g] = {
        value: d,
        prompt: "",
        // Prompts are not managed in revise sessions.
        label: `Alternate Greeting ${m + 1}`
      };
    }));
  }
  return o;
}, BT = ({ initialState: e, onSave: n, onClose: a }) => {
  const [i, o] = J.useState(() => structuredClone(e)), u = (b, y, v) => {
    const p = structuredClone(i), S = v ? "draftFields" : "fields";
    p[S][b] && (p[S][b].value = y), o(p);
  }, c = (b, y) => {
    const v = structuredClone(i), p = `alternate_greetings_${b + 1}`;
    v.fields[p] && (v.fields[p].value = y), o(v);
  }, { coreFields: f, alternateGreetings: d, draftFields: m } = J.useMemo(() => {
    const b = [], y = [], v = [];
    return br.forEach((p) => {
      i.fields[p] && b.push({ id: p, label: i.fields[p].label, value: i.fields[p].value });
    }), Object.entries(i.fields).filter(([p]) => p.startsWith("alternate_greetings_")).sort((p, S) => parseInt(p[0].split("_")[2]) - parseInt(S[0].split("_")[2])).forEach(([, p]) => y.push(p.value)), Object.entries(i.draftFields).forEach(([p, S]) => {
      v.push({ id: p, label: S.label, value: S.value });
    }), { coreFields: b, alternateGreetings: y, draftFields: v };
  }, [i]), g = () => {
    JSON.stringify(e) !== JSON.stringify(i) && n(i), a();
  };
  return /* @__PURE__ */ x.jsxs("div", { className: "current-state-popup", children: [
    /* @__PURE__ */ x.jsxs("div", { className: "popup_header", children: [
      /* @__PURE__ */ x.jsx("h3", { children: "Editing Character State" }),
      /* @__PURE__ */ x.jsxs("div", { className: "popup_header_buttons", children: [
        /* @__PURE__ */ x.jsxs(we, { onClick: g, children: [
          /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-check" }),
          " Save Changes"
        ] }),
        /* @__PURE__ */ x.jsxs(we, { onClick: a, className: "danger_button", children: [
          /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-times" }),
          " Cancel"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "current-state-content", children: [
      /* @__PURE__ */ x.jsx("h4", { children: "Core Fields" }),
      f.map(({ id: b, label: y, value: v }) => /* @__PURE__ */ x.jsxs("div", { className: "state-field", children: [
        /* @__PURE__ */ x.jsx("label", { children: y }),
        /* @__PURE__ */ x.jsx(Qn, { value: v, onChange: (p) => u(b, p.target.value, !1), rows: 4 })
      ] }, b)),
      m.length > 0 && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx("h4", { style: { marginTop: "20px" }, children: "Draft Fields" }),
        m.map(({ id: b, label: y, value: v }) => /* @__PURE__ */ x.jsxs("div", { className: "state-field", children: [
          /* @__PURE__ */ x.jsx("label", { children: y }),
          /* @__PURE__ */ x.jsx(Qn, { value: v, onChange: (p) => u(b, p.target.value, !0), rows: 4 })
        ] }, b))
      ] }),
      d.length > 0 && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx("h4", { style: { marginTop: "20px" }, children: "Alternate Greetings" }),
        d.map((b, y) => /* @__PURE__ */ x.jsxs("div", { className: "state-field", children: [
          /* @__PURE__ */ x.jsxs("label", { children: [
            "Greeting ",
            y + 1
          ] }),
          /* @__PURE__ */ x.jsx(Qn, { value: b, onChange: (v) => c(y, v.target.value), rows: 4 })
        ] }, y))
      ] })
    ] })
  ] });
}, UT = ({
  session: e,
  onBack: n,
  onApply: a,
  onSessionUpdate: i,
  initialState: o,
  chatContextOptions: u
}) => {
  const [c, f] = J.useState(e.messages), [d, m] = J.useState(""), [g, b] = J.useState(!1), [y, v] = J.useState(null), [p, S] = J.useState(!1), [w, T] = J.useState(!1), [A, D] = J.useState(null), [E, N] = J.useState(""), k = J.useRef(null), M = J.useRef(null);
  J.useEffect(() => {
    k.current?.scrollIntoView({ behavior: "smooth" });
  }, [c]);
  const P = J.useCallback(
    (Y, ge, ve) => {
      if (JSON.stringify(ve) === JSON.stringify(ge))
        return Y;
      const Xe = Gt.getSettings().prompts.existingFieldDefinitions;
      if (!Xe) return Y;
      const Me = { core: {}, alternate_greetings: {}, draft: {} };
      if ((/* @__PURE__ */ new Set([...Object.keys(ve.fields), ...Object.keys(ge.fields)])).forEach((Pe) => {
        const Qe = ve.fields[Pe]?.value ?? "", Ve = ge.fields[Pe]?.value ?? "";
        if (Qe !== Ve) {
          const et = ge.fields[Pe];
          et && (Pe.startsWith("alternate_greetings_") ? Me.alternate_greetings[et.label] = et.value : br.includes(Pe) && (Me.core[et.label] = et.value));
        }
      }), (/* @__PURE__ */ new Set([...Object.keys(ve.draftFields), ...Object.keys(ge.draftFields)])).forEach((Pe) => {
        const Qe = ve.draftFields[Pe]?.value ?? "", Ve = ge.draftFields[Pe]?.value ?? "";
        if (Qe !== Ve && ge.draftFields[Pe]) {
          const et = ge.draftFields[Pe];
          Me.draft[et.label] = et.value;
        }
      }), Object.keys(Me.core).length === 0 && Object.keys(Me.alternate_greetings).length === 0 && Object.keys(Me.draft).length === 0)
        return Y;
      const _t = { fields: Me };
      let Bt = _n.compile(Xe.content, { noEscape: !0 })(_t);
      if (Bt = is.substituteParams(Bt), Bt.trim()) {
        const Pe = {
          id: `msg-${Date.now()}-state`,
          role: "system",
          content: Bt.trim(),
          isStateUpdate: !0
        };
        return [...Y, Pe];
      }
      return Y;
    },
    []
  ), Q = J.useCallback(
    async (Y, ge, ve, Le) => {
      const Xe = Gt.getSettings();
      if (!e.profileId) {
        fe("warning", "Please select a connection profile for this session.");
        return;
      }
      M.current = new AbortController(), ve(), b(!0);
      try {
        const Me = [], ot = is.extensionSettings.connectionManager?.profiles?.find(
          (Pe) => Pe.id === e.profileId
        ), Wt = ot?.api ? is.CONNECT_API_MAP[ot.api].selected : void 0;
        if (!Wt) {
          fe("warning", "No API selected for this session.");
          return;
        }
        for (const Pe of Y)
          if (Pe.id === Jh) {
            if (an === void 0 && !or) continue;
            const Qe = await t_(Wt, u);
            Qe.warnings?.length && Qe.warnings.forEach((Ve) => fe("warning", Ve)), Me.push(...Qe.result);
          } else
            Me.push(Pe);
        const _t = Y.slice(0, Y.length - (ge ? 0 : 1)).reverse().find((Pe) => Pe.stateSnapshot)?.stateSnapshot ?? o, Bt = Xe.prompts.existingFieldDefinitions;
        if (Bt) {
          const Pe = {
            fields: {
              core: Object.fromEntries(
                Object.entries(_t.fields).filter(([Ve]) => !Ve.startsWith("alternate_greetings_")).map(([, Ve]) => [Ve.label, Ve.value])
              ),
              alternate_greetings: Object.fromEntries(
                Object.entries(_t.fields).filter(([Ve]) => Ve.startsWith("alternate_greetings_")).map(([, Ve]) => [Ve.label, Ve.value])
              ),
              draft: Object.fromEntries(Object.entries(_t.draftFields).map(([, Ve]) => [Ve.label, Ve.value]))
            }
          };
          let Qe = _n.compile(Bt.content, { noEscape: !0 })(Pe);
          if (Qe = is.substituteParams(Qe), Qe.trim()) {
            const Ve = {
              id: `temp-state-${Date.now()}`,
              role: "system",
              content: Qe.trim()
            }, et = Me.pop();
            Me.push(Ve), et && Me.push(et);
          }
        }
        if (e.isReadonly) {
          Me.push({
            id: `msg-${Date.now()}-readonly`,
            role: "system",
            content: "Readonly mode enabled. You can only discuss with the user without making changes."
          });
          const Pe = await jT(
            e.profileId,
            Me,
            Xe.maxResponseToken,
            M.current.signal
          ), Qe = {
            id: `msg-${Date.now()}-ai`,
            role: "assistant",
            content: Pe
          }, Ve = [...Y, Qe];
          f(Ve), i({ ...e, messages: Ve });
        } else {
          const Pe = e.type === "field" ? CT : (() => {
            const Be = [...Object.keys(_t.fields), ...Object.keys(_t.draftFields)], qe = Object.keys(_t.draftFields);
            return TT(Be, qe);
          })(), Ve = await RT(
            e.profileId,
            Me,
            Pe,
            e.type === "field" ? E1.FIELD : E1.GLOBAL,
            e.promptEngineeringMode,
            Xe.maxResponseToken,
            M.current.signal
          ), et = PT(_t, Ve, e.type, e.targetFieldId), be = {
            id: `msg-${Date.now()}-ai`,
            role: "assistant",
            content: Ve.justification,
            stateSnapshot: et
          };
          let Se = [...Y, be];
          Se = P(Se, et, _t), f(Se), i({ ...e, messages: Se });
        }
      } catch (Me) {
        Me.name === "AbortError" ? fe("info", "Request was cancelled.") : (console.error("Revise request failed:", Me), fe("error", `Request failed: ${Me.message}`)), Le();
      } finally {
        b(!1), M.current = null;
      }
    },
    [e, i, o, u, P]
  ), L = J.useCallback(async () => {
    if (!d.trim() || g) return;
    const Y = { id: `msg-${Date.now()}`, role: "user", content: d.trim() }, ge = c;
    Q(
      [...c, Y],
      !1,
      () => {
        f([...c, Y]), m("");
      },
      () => f(ge)
    );
  }, [d, g, c, Q]), G = J.useCallback(async () => {
    if (g || c.length === 0) return;
    const Y = c;
    let ge = [...c];
    const ve = c.findLastIndex((Le) => !Le.isStateUpdate);
    ve > -1 && c[ve].role === "assistant" && (ge = c.slice(0, ve)), await Q(
      ge,
      !0,
      () => f(ge),
      () => f(Y)
    );
  }, [g, c, Q]), X = () => {
    const Y = c.slice().reverse().find((ge) => ge.stateSnapshot)?.stateSnapshot ?? o;
    a(Y), n();
  }, de = (Y) => {
    const ge = c.findIndex((Xe) => Xe.id === Y);
    if (ge === -1 || !c[ge].stateSnapshot) return;
    const ve = c[ge].stateSnapshot;
    let Le = o;
    for (let Xe = ge - 1; Xe >= 0; Xe--)
      if (c[Xe].stateSnapshot) {
        Le = c[Xe].stateSnapshot;
        break;
      }
    v({ before: Le, after: ve });
  }, le = () => {
    S(!0);
  }, pe = (Y) => {
    D(Y.id), N(Y.content);
  }, B = () => {
    D(null), N("");
  }, ne = async () => {
    if (!A) return;
    const Y = c.findIndex((ot) => ot.id === A);
    if (Y === -1 || !await is.Popup.show.confirm(
      "Edit Message",
      "This will fork the conversation from this point, removing all subsequent messages. Continue?"
    )) return;
    const ve = c, Le = c.slice(0, Y), Xe = { ...c[Y], content: E }, Me = [...Le, Xe];
    B(), Q(
      Me,
      !1,
      () => f(Me),
      () => f(ve)
    );
  }, he = async (Y) => {
    const ge = c.findIndex((ot) => ot.id === Y);
    if (ge === -1) return;
    const Le = !!c[ge].isInitial;
    if (!await is.Popup.show.confirm(
      "Delete Message",
      Le ? "Deleting part of the initial context will clear the entire chat history. Are you sure?" : "This will delete this message and all subsequent messages. Are you sure?"
    )) return;
    let Me;
    Le ? Me = c.filter((ot) => ot.isInitial && ot.id !== Y) : Me = c.slice(0, ge), f(Me), i({ ...e, messages: Me }), fe("info", "Message history has been updated.");
  }, _e = c.filter((Y) => !Y.isStateUpdate), z = _e.filter((Y) => Y.isInitial), W = _e.filter((Y) => !Y.isInitial), se = c.slice().reverse().find((Y) => Y.stateSnapshot)?.stateSnapshot ?? o, ie = () => {
    T(!0);
  }, oe = (Y) => {
    const ge = c.slice().reverse().find((Xe) => Xe.stateSnapshot)?.stateSnapshot ?? o, ve = {
      id: `msg-${Date.now()}-user-edit`,
      role: "user",
      content: "I made a change.",
      // Default justification for manual edits
      stateSnapshot: Y
    };
    let Le = [...c, ve];
    Le = P(Le, Y, ge), f(Le), i({ ...e, messages: Le }), T(!1);
  }, me = () => {
    M.current?.abort();
  };
  return /* @__PURE__ */ x.jsxs("div", { className: "revise-session-chat", children: [
    /* @__PURE__ */ x.jsxs("div", { className: "popup_header", children: [
      /* @__PURE__ */ x.jsx("h2", { children: e.name }),
      /* @__PURE__ */ x.jsxs("div", { className: "popup_header_buttons", children: [
        /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
          /* @__PURE__ */ x.jsx(
            "input",
            {
              type: "checkbox",
              checked: e.isReadonly ?? !1,
              onChange: (Y) => i({ ...e, isReadonly: Y.target.checked })
            }
          ),
          "Readonly Mode"
        ] }),
        /* @__PURE__ */ x.jsx("div", { style: { maxWidth: "200px" }, children: /* @__PURE__ */ x.jsx(
          R_,
          {
            initialSelectedProfileId: e.profileId,
            onChange: (Y) => i({ ...e, profileId: Y?.id ?? "" })
          }
        ) }),
        /* @__PURE__ */ x.jsxs(
          "select",
          {
            className: "text_pole",
            value: e.promptEngineeringMode,
            onChange: (Y) => i({ ...e, promptEngineeringMode: Y.target.value }),
            title: "Prompt Engineering Mode",
            disabled: e.isReadonly,
            style: { minWidth: "fit-content", width: "unset" },
            children: [
              /* @__PURE__ */ x.jsx("option", { value: "native", children: "Native" }),
              /* @__PURE__ */ x.jsx("option", { value: "json", children: "JSON" }),
              /* @__PURE__ */ x.jsx("option", { value: "xml", children: "XML" })
            ]
          }
        ),
        /* @__PURE__ */ x.jsx(we, { onClick: le, title: "View current character state", children: "View State" }),
        /* @__PURE__ */ x.jsx(we, { onClick: ie, title: "Manually edit the current state", children: "Edit State" }),
        /* @__PURE__ */ x.jsx(we, { onClick: n, title: "Back to sessions", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-arrow-left" }) }),
        /* @__PURE__ */ x.jsxs(we, { onClick: X, title: "Apply Changes and Close", children: [
          /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-check" }),
          " Apply"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "chat-messages", children: [
      z.length > 0 && /* @__PURE__ */ x.jsxs("details", { className: "initial-messages-container", children: [
        /* @__PURE__ */ x.jsx("summary", { children: "View Initial Context" }),
        /* @__PURE__ */ x.jsx("div", { className: "initial-messages-content", children: z.map(
          (Y) => A === Y.id ? /* @__PURE__ */ x.jsxs("div", { className: "message-editor", children: [
            /* @__PURE__ */ x.jsx(Qn, { value: E, onChange: (ge) => N(ge.target.value), rows: 5 }),
            /* @__PURE__ */ x.jsxs("div", { className: "editor-buttons", children: [
              /* @__PURE__ */ x.jsxs(we, { onClick: ne, children: [
                /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-check" }),
                " Save & Fork"
              ] }),
              /* @__PURE__ */ x.jsxs(we, { onClick: B, children: [
                /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-times" }),
                " Cancel"
              ] })
            ] })
          ] }, Y.id) : /* @__PURE__ */ x.jsxs("div", { className: `message-bubble-wrapper initial-context ${Y.role}`, children: [
            /* @__PURE__ */ x.jsx("div", { className: `message-bubble ${Y.role} initial`, children: /* @__PURE__ */ x.jsx("div", { className: "message-content", children: Y.content }) }),
            !g && Y.id !== Jh && /* @__PURE__ */ x.jsxs("div", { className: "message-actions", children: [
              /* @__PURE__ */ x.jsxs(
                we,
                {
                  className: "message-action-button",
                  onClick: () => pe(Y),
                  title: "Edit Context",
                  children: [
                    " ",
                    /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-pencil" }),
                    " "
                  ]
                }
              ),
              /* @__PURE__ */ x.jsxs(
                we,
                {
                  className: "message-action-button danger_button",
                  onClick: () => he(Y.id),
                  title: "Delete Context",
                  children: [
                    " ",
                    /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-trash-can" }),
                    " "
                  ]
                }
              )
            ] })
          ] }, Y.id)
        ) })
      ] }),
      W.map(
        (Y) => A === Y.id ? /* @__PURE__ */ x.jsxs("div", { className: "message-editor", children: [
          /* @__PURE__ */ x.jsx(Qn, { value: E, onChange: (ge) => N(ge.target.value), rows: 3 }),
          /* @__PURE__ */ x.jsxs("div", { className: "editor-buttons", children: [
            /* @__PURE__ */ x.jsxs(we, { onClick: ne, children: [
              /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-check" }),
              " Save & Fork"
            ] }),
            /* @__PURE__ */ x.jsxs(we, { onClick: B, children: [
              /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-times" }),
              " Cancel"
            ] })
          ] })
        ] }, Y.id) : /* @__PURE__ */ x.jsxs("div", { className: `message-bubble-wrapper ${Y.role}`, children: [
          /* @__PURE__ */ x.jsxs("div", { className: "message-actions", children: [
            Y.role === "user" && !Y.stateSnapshot && !g && /* @__PURE__ */ x.jsxs(
              we,
              {
                className: "message-action-button",
                onClick: () => pe(Y),
                title: "Edit and Fork",
                children: [
                  " ",
                  /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-pencil" }),
                  " "
                ]
              }
            ),
            Y.stateSnapshot && !g && /* @__PURE__ */ x.jsxs(
              we,
              {
                className: "message-action-button",
                onClick: () => de(Y.id),
                title: "Compare changes",
                children: [
                  " ",
                  /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-code-compare" }),
                  " "
                ]
              }
            ),
            !g && /* @__PURE__ */ x.jsxs(
              we,
              {
                className: "message-action-button danger_button",
                onClick: () => he(Y.id),
                title: "Delete Message",
                children: [
                  " ",
                  /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-trash-can" }),
                  " "
                ]
              }
            )
          ] }),
          /* @__PURE__ */ x.jsx("div", { className: `message-bubble ${Y.role}`, children: /* @__PURE__ */ x.jsx("div", { className: "message-content", children: Y.content }) })
        ] }, Y.id)
      ),
      W.length > 0 && !g && /* @__PURE__ */ x.jsx("div", { className: "regenerate-button-wrapper", children: /* @__PURE__ */ x.jsxs(we, { onClick: G, title: "Regenerate response", children: [
        " ",
        /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-rotate-right" }),
        " Regenerate",
        " "
      ] }) }),
      g && /* @__PURE__ */ x.jsxs("div", { className: "message-bubble-wrapper assistant", children: [
        /* @__PURE__ */ x.jsx("div", { className: "message-bubble assistant loading", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-spinner fa-spin" }) }),
        /* @__PURE__ */ x.jsx(we, { onClick: me, className: "danger_button", title: "Cancel Request", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-stop" }) })
      ] }),
      /* @__PURE__ */ x.jsx("div", { ref: k })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "chat-input-area", children: [
      /* @__PURE__ */ x.jsx(
        Qn,
        {
          value: d,
          onChange: (Y) => m(Y.target.value),
          placeholder: "Type your revision instructions...",
          rows: 3,
          disabled: g || !!A,
          onKeyDown: (Y) => {
            Y.key === "Enter" && !Y.shiftKey && (Y.preventDefault(), L());
          }
        }
      ),
      /* @__PURE__ */ x.jsxs(we, { onClick: L, disabled: g || !d.trim() || !!A, children: [
        " ",
        /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-paper-plane" }),
        " "
      ] })
    ] }),
    y && /* @__PURE__ */ x.jsx(
      hs,
      {
        type: Rn.DISPLAY,
        content: /* @__PURE__ */ x.jsx(zT, { before: y.before, after: y.after }),
        onComplete: () => v(null),
        options: { wide: !0, large: !0 }
      }
    ),
    p && /* @__PURE__ */ x.jsx(
      hs,
      {
        type: Rn.DISPLAY,
        content: /* @__PURE__ */ x.jsx(LT, { currentState: se, initialState: o }),
        onComplete: () => S(!1),
        options: { wide: !0, large: !0 }
      }
    ),
    w && /* @__PURE__ */ x.jsx(
      hs,
      {
        type: Rn.DISPLAY,
        content: /* @__PURE__ */ x.jsx(
          BT,
          {
            initialState: se,
            onSave: oe,
            onClose: () => T(!1)
          }
        ),
        onComplete: () => T(!1),
        options: { wide: !0, large: !0 }
      }
    )
  ] });
};
function ep(e, n = {}) {
  const a = e?.entries;
  if (!a)
    return [];
  const i = Array.isArray(a) ? a : Object.values(a);
  return n.includeDisabled ? i : i.filter((o) => !o.disable);
}
async function FT(e, n, a, i, o) {
  const u = Gt.getSettings(), c = u.mainContextTemplatePresets[a];
  if (!c)
    throw new Error(`Main context template preset "${a}" not found.`);
  const f = [], m = {
    ...{
      user: vr.name1 || "You",
      char: e.fields.name?.value || "Character",
      persona: vr.powerUserSettings.persona_description
    },
    fields: {
      core: Object.fromEntries(
        Object.entries(e.fields).filter(([v]) => !v.startsWith("alternate_greetings_")).map(([, v]) => [v.label, v.value])
      ),
      alternate_greetings: Object.fromEntries(
        Object.entries(e.fields).filter(([v]) => v.startsWith("alternate_greetings_")).map(([, v]) => [v.label, v.value])
      ),
      draft: Object.fromEntries(Object.entries(e.draftFields).map(([, v]) => [v.label, v.value]))
    }
  };
  if (i.charCard) {
    const v = [];
    o.selectedCharacterIndexes.forEach((p) => {
      const S = vr.characters[parseInt(p)];
      S && v.push(S);
    }), m.characters = v;
  }
  if (i.worldInfo) {
    const v = {};
    await Promise.all(
      o.selectedWorldNames.map(async (p) => {
        const S = await vr.loadWorldInfo(p);
        S && (v[p] = ep(S));
      })
    ), m.lorebooks = v;
  }
  for (const v of c.prompts) {
    if (!v.enabled || v.promptName === "stDescription" && !i.stDescription || v.promptName === "charDefinitions" && !i.charCard || v.promptName === "lorebookDefinitions" && !i.worldInfo || v.promptName === "existingFieldDefinitions" && !i.existingFields || v.promptName === "personaDescription" && !i.persona || v.promptName === "chatHistory" && i.messages.type === "none" || an === void 0 && !or && v.promptName === "chatHistory") continue;
    if (v.promptName === "chatHistory") {
      f.push({
        id: Jh,
        role: "system",
        content: "[[Chat history placeholder]]",
        isInitial: !0
      });
      continue;
    }
    if (["taskDescription", "existingFieldDefinitions"].includes(v.promptName))
      continue;
    const S = u.prompts[v.promptName];
    if (!S || S.content.includes("{{activeFormatInstructions}}"))
      continue;
    let w = "";
    w = _n.compile(S.content, { noEscape: !0 })(m), w = vr.substituteParams(w), w.trim() && f.push({
      id: `im-${f.length}`,
      role: v.role,
      content: w.trim(),
      isInitial: !0
    });
  }
  const g = n ? e.fields[n]?.label || e.draftFields[n]?.label : "Global", b = u.prompts.reviseTaskDescription.content, y = _n.compile(b, { noEscape: !0 })({
    isFieldSession: !!n,
    targetLabel: g
  });
  return f.push({
    id: `im-${f.length}`,
    role: "system",
    content: y,
    isInitial: !0
  }), f;
}
const db = "charCreator", hb = "charCreator_reviseSessions", nl = () => SillyTavern.libs.localforage, HT = (e) => {
  if (!e)
    return { value: null, recovered: !1 };
  try {
    return { value: JSON.parse(e), recovered: !1 };
  } catch (n) {
    return { value: null, recovered: !0, error: n };
  }
}, pb = async (e, n, a) => {
  try {
    const i = await n.getItem(e);
    if (i !== null)
      return { value: i, migrated: !1, recovered: !1 };
    const o = HT(a.getItem(e));
    return o.value === null ? (o.recovered && a.removeItem(e), { value: null, migrated: !1, recovered: o.recovered, error: o.error }) : (await n.setItem(e, o.value), a.removeItem(e), { value: o.value, migrated: !0, recovered: o.recovered });
  } catch (i) {
    return { value: null, migrated: !1, recovered: !0, error: i };
  }
}, mb = async (e, n, a = nl()) => {
  try {
    return await a.setItem(e, n), { persisted: !0 };
  } catch (i) {
    return { persisted: !1, error: i };
  }
}, wh = (e = nl(), n = localStorage) => pb(db, e, n), qT = (e, n = nl()) => mb(db, e, n), ZT = (e = nl(), n = localStorage) => pb(hb, e, n), GT = (e, n = nl()) => mb(hb, e, n), nc = SillyTavern.getContext(), VT = ({
  target: e,
  onClose: n,
  onApply: a,
  initialState: i,
  contextToSend: o,
  sessionForContext: u
}) => {
  const [c, f] = J.useState([]), [d, m] = J.useState(null), [g, b] = J.useState(!0);
  J.useEffect(() => {
    let D = !0;
    return ZT().then(({ value: E, recovered: N }) => {
      D && (f(Array.isArray(E) ? E : []), N && fe("warning", "Some saved revise sessions were invalid and have been reset."));
    }).catch((E) => {
      console.error("Failed to load revise sessions:", E), fe("warning", "Saved revise sessions could not be loaded.");
    }).finally(() => {
      D && b(!1);
    }), () => {
      D = !1;
    };
  }, []);
  const y = J.useMemo(() => c.filter((D) => D.type === e.type && (D.type === "global" || D.targetFieldId === e.fieldId)).sort((D, E) => new Date(E.createdAt).getTime() - new Date(D.createdAt).getTime()), [c, e]), v = (D) => {
    f(D), GT(D).then((E) => {
      E.persisted || (console.warn("Failed to save revise sessions:", E.error), fe("warning", "Revise session history could not be saved. Browser storage may be full."));
    });
  }, p = async () => {
    const D = e.type === "field" ? i.fields[e.fieldId]?.label || i.draftFields[e.fieldId]?.label : "Global", E = await nc.Popup.show.input(
      "New Session Name",
      `Session for ${D} - ${(/* @__PURE__ */ new Date()).toLocaleDateString()}`
    );
    if (E)
      try {
        const N = Gt.getSettings();
        if (!N.profileId) {
          fe("warning", "Please select a connection profile in the main popup first.");
          return;
        }
        const k = {
          id: `rs-${Date.now()}`,
          name: E,
          type: e.type,
          targetFieldId: e.fieldId,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          messages: [],
          // Will be populated next
          context: {
            mainContextTemplatePreset: N.mainContextTemplatePreset
          },
          profileId: N.profileId,
          promptEngineeringMode: N.defaultPromptEngineeringMode,
          isReadonly: !1
        }, M = await FT(
          i,
          k.targetFieldId,
          k.context.mainContextTemplatePreset,
          o,
          u
        );
        k.messages = M, m(k);
      } catch (N) {
        console.error("Failed to create session:", N), fe("error", `Failed to create session: ${N.message}`);
      }
  }, S = (D) => {
    m(D);
  }, w = async (D) => {
    if (await nc.Popup.show.confirm("Delete Session", "Are you sure? This cannot be undone.")) {
      const N = c.filter((k) => k.id !== D);
      v(N);
    }
  }, T = (D) => {
    const E = c.findIndex((k) => k.id === D.id), N = [...c];
    E !== -1 ? N[E] = D : N.push(D), v(N), m(D);
  };
  if (d) {
    const D = nc.extensionSettings.connectionManager?.profiles?.find(
      (k) => k.id === d.profileId
    ), E = {
      targetCharacterId: an,
      ignoreCharacterFields: !0,
      ignoreWorldInfo: !0,
      ignoreAuthorNote: !0,
      includeNames: !!or,
      presetName: D?.preset,
      contextName: D?.context,
      instructName: D?.instruct
    }, N = o.messages;
    switch (N.type) {
      case "none":
        E.messageIndexesBetween = { start: -1, end: -1 };
        break;
      case "first":
        E.messageIndexesBetween = { start: 0, end: N.first ?? 10 };
        break;
      case "last":
        const k = nc.chat?.length ?? 0, M = N.last ?? 10;
        E.messageIndexesBetween = {
          end: Math.max(0, k - 1),
          start: Math.max(0, k - M)
        };
        break;
      case "range":
        E.messageIndexesBetween = {
          start: N.range?.start ?? 0,
          end: N.range?.end ?? 10
        };
        break;
    }
    return an === void 0 && !or && (E.messageIndexesBetween = { start: -1, end: -1 }), /* @__PURE__ */ x.jsx(
      UT,
      {
        session: d,
        onBack: () => m(null),
        onApply: a,
        onSessionUpdate: T,
        initialState: i,
        chatContextOptions: E
      }
    );
  }
  const A = e.type === "field" ? i.fields[e.fieldId]?.label || i.draftFields[e.fieldId]?.label : "Global";
  return /* @__PURE__ */ x.jsxs("div", { className: "revise-session-manager", children: [
    /* @__PURE__ */ x.jsx("div", { className: "popup_header", children: /* @__PURE__ */ x.jsxs("h2", { children: [
      'Revise Sessions for "',
      A,
      '"'
    ] }) }),
    /* @__PURE__ */ x.jsx("div", { className: "session-list", children: g ? /* @__PURE__ */ x.jsx("p", { className: "subtle", style: { textAlign: "center" }, children: "Loading sessions..." }) : y.length === 0 ? /* @__PURE__ */ x.jsx("p", { className: "subtle", style: { textAlign: "center" }, children: "No sessions found. Create a new one to get started." }) : y.map((D) => /* @__PURE__ */ x.jsxs("div", { className: "session-item", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "session-info", onClick: () => S(D), children: [
        /* @__PURE__ */ x.jsx("span", { className: "session-name", children: D.name }),
        /* @__PURE__ */ x.jsx("span", { className: "session-date", children: new Date(D.createdAt).toLocaleString() })
      ] }),
      /* @__PURE__ */ x.jsx(we, { className: "danger_button", onClick: () => w(D.id), children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-trash-can" }) })
    ] }, D.id)) }),
    /* @__PURE__ */ x.jsx("div", { className: "session-actions", children: /* @__PURE__ */ x.jsxs(we, { onClick: p, className: "menu_button", children: [
      /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-plus" }),
      " New Session"
    ] }) })
  ] });
};
function YT(e, n) {
  return {
    name: e.name?.value ?? "",
    description: e.description?.value ?? "",
    personality: e.personality?.value ?? "",
    scenario: e.scenario?.value ?? "",
    first_mes: e.first_mes?.value ?? "",
    mes_example: e.mes_example?.value ?? "",
    alternate_greetings: n.map((a) => a.value).filter(Boolean)
  };
}
function $T(e, n = []) {
  const a = new Set(e), i = n.filter((o) => o && !a.has(o));
  return [
    ...e.map((o) => ({ value: o, label: o })),
    ...i.map((o) => ({ value: o, label: `${o} (missing)` }))
  ];
}
class ui extends Error {
  constructor(n) {
    super(n), this.name = "CharacterCardParseError";
  }
}
function Et(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function XT(e, n, a) {
  Object.defineProperty(e, n, {
    value: a,
    enumerable: !0,
    writable: !0,
    configurable: !0
  });
}
function st(e) {
  if (Array.isArray(e))
    return e.map((n) => st(n));
  if (Et(e)) {
    const n = {};
    for (const [a, i] of Object.entries(e))
      i !== void 0 && XT(n, a, st(i));
    return n;
  }
  return e;
}
function ci(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function cs(e, n, a) {
  if (e == null) return [];
  if (!Array.isArray(e))
    return a.push(`Expected "${n}" to be an array of strings; using an empty array.`), [];
  const i = [];
  for (const o of e)
    typeof o == "string" && i.push(o);
  return i.length !== e.length && a.push(`Some entries in "${n}" were not strings and were ignored.`), i;
}
function kp(e, n, a) {
  return e == null ? {} : Et(e) ? st(e) : (a.push(`Expected "${n}" to be an object; using an empty object.`), {});
}
function QT(e, n, a) {
  if (e == null) return;
  if (!Et(e)) {
    a.push(`Expected "${n}" to be an object of strings; ignoring it.`);
    return;
  }
  const i = {};
  for (const [o, u] of Object.entries(e))
    typeof u == "string" ? Object.defineProperty(i, o, {
      value: u,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }) : a.push(`Ignored non-string "${n}.${o}".`);
  return i;
}
function JT(e) {
  if (e === "before_char" || e === "after_char" || typeof e == "number" && Number.isFinite(e)) return e;
}
function KT(e, n, a) {
  if (!Et(e))
    return a.push(`Asset at index ${n} is not an object and was ignored.`), null;
  if (typeof e.type != "string" || typeof e.uri != "string" || typeof e.name != "string" || typeof e.ext != "string")
    return a.push(`Asset at index ${n} is missing required string fields and was ignored.`), null;
  const i = e.ext.toLowerCase();
  return {
    ...st(e),
    type: e.type,
    uri: e.uri,
    name: e.name,
    ext: i.startsWith(".") ? i.slice(1) : i
  };
}
function WT(e, n, a) {
  if (!Et(e))
    return a.push(`Character book entry ${n} is not an object and was ignored.`), null;
  if (typeof e.content != "string")
    return a.push(`Character book entry ${n} is missing string content and was ignored.`), null;
  const i = cs(e.keys, `character_book.entries[${n}].keys`, a), o = e.content, u = ci(e.insertion_order) ?? 100, c = {
    ...st(e),
    keys: i,
    content: o,
    extensions: kp(e.extensions, `character_book.entries[${n}].extensions`, a),
    enabled: typeof e.enabled == "boolean" ? e.enabled : !0,
    insertion_order: u,
    use_regex: typeof e.use_regex == "boolean" ? e.use_regex : !1
  };
  typeof e.case_sensitive == "boolean" ? c.case_sensitive = e.case_sensitive : delete c.case_sensitive, typeof e.constant == "boolean" ? c.constant = e.constant : delete c.constant, typeof e.name == "string" ? c.name = e.name : delete c.name, typeof e.comment == "string" ? c.comment = e.comment : delete c.comment, typeof e.selective == "boolean" ? c.selective = e.selective : delete c.selective;
  const f = ci(e.priority);
  f !== void 0 ? c.priority = f : delete c.priority;
  const d = ci(e.id);
  d !== void 0 ? c.id = d : delete c.id, Array.isArray(e.secondary_keys) ? c.secondary_keys = cs(
    e.secondary_keys,
    `character_book.entries[${n}].secondary_keys`,
    a
  ) : (delete c.secondary_keys, e.secondary_keys !== void 0 && e.secondary_keys !== null && a.push(`Expected "character_book.entries[${n}].secondary_keys" to be an array; ignoring it.`));
  const m = JT(e.position);
  return m !== void 0 ? c.position = m : delete c.position, c;
}
function e8(e, n) {
  if (e == null) return;
  if (!Et(e)) {
    n.push('Expected "character_book" to be an object; ignoring it.');
    return;
  }
  const a = [];
  Array.isArray(e.entries) ? e.entries.forEach((c, f) => {
    const d = WT(c, f, n);
    d && a.push(d);
  }) : e.entries !== void 0 && n.push('Expected "character_book.entries" to be an array; using an empty list.');
  const i = {
    ...st(e),
    extensions: kp(e.extensions, "character_book.extensions", n),
    entries: a
  };
  typeof e.name == "string" ? i.name = e.name : delete i.name, typeof e.description == "string" ? i.description = e.description : delete i.description;
  const o = ci(e.scan_depth);
  o !== void 0 ? i.scan_depth = o : delete i.scan_depth;
  const u = ci(e.token_budget);
  return u !== void 0 ? i.token_budget = u : delete i.token_budget, typeof e.recursive_scanning == "boolean" ? i.recursive_scanning = e.recursive_scanning : delete i.recursive_scanning, i;
}
function t8(e) {
  if (typeof e == "number" && Number.isFinite(e)) return e;
  if (typeof e != "string") return null;
  const n = e.trim();
  if (n.length === 0) return null;
  let a = 0, i = 0;
  for (let u = 0; u < n.length; u += 1) {
    const c = n.charCodeAt(u);
    if (c >= 48 && c <= 57)
      a += 1;
    else if (c === 46) {
      if (i += 1, i > 1) return null;
    } else
      return null;
  }
  if (a === 0) return null;
  const o = Number(n);
  return Number.isFinite(o) ? o : null;
}
function n8(e, n, a) {
  const i = st(e), o = (b, y = b) => typeof i[b] == "string" ? i[b] : typeof n[y] == "string" ? n[y] : b === "creator_notes" && typeof n.creatorcomment == "string" ? n.creatorcomment : "", u = {
    ...i,
    name: o("name"),
    description: o("description"),
    personality: o("personality"),
    scenario: o("scenario"),
    first_mes: o("first_mes"),
    mes_example: o("mes_example"),
    creator_notes: o("creator_notes"),
    system_prompt: o("system_prompt"),
    post_history_instructions: o("post_history_instructions"),
    alternate_greetings: cs(
      i.alternate_greetings ?? n.alternate_greetings,
      "alternate_greetings",
      a
    ),
    tags: cs(i.tags ?? n.tags, "tags", a),
    creator: o("creator"),
    character_version: o("character_version"),
    extensions: kp(i.extensions ?? n.extensions, "extensions", a),
    group_only_greetings: cs(i.group_only_greetings, "group_only_greetings", a)
  };
  typeof i.nickname == "string" ? u.nickname = i.nickname : delete u.nickname, i.source !== void 0 ? u.source = cs(i.source, "source", a) : delete u.source;
  const c = ci(i.creation_date);
  c !== void 0 ? u.creation_date = c : delete u.creation_date;
  const f = ci(i.modification_date);
  f !== void 0 ? u.modification_date = f : delete u.modification_date;
  const d = QT(i.creator_notes_multilingual, "creator_notes_multilingual", a);
  d !== void 0 ? u.creator_notes_multilingual = d : delete u.creator_notes_multilingual;
  const m = i.assets;
  if (m !== void 0)
    if (!Array.isArray(m))
      a.push('Expected "assets" to be an array; ignoring it.'), delete u.assets;
    else {
      const b = [];
      m.forEach((y, v) => {
        const p = KT(y, v, a);
        p && b.push(p);
      }), u.assets = b;
    }
  const g = e8(i.character_book ?? n.character_book, a);
  return g ? u.character_book = g : delete u.character_book, u;
}
function tp(e) {
  if (!Et(e))
    throw new ui("Character card must be a JSON object.");
  const n = [], a = typeof e.spec == "string" ? e.spec : "", i = Et(e.data);
  let o = "legacy", u, c;
  if (a === "chara_card_v3") {
    if (o = "v3", !i) throw new ui('CCv3 card is missing its "data" object.');
    u = e.data, c = e;
  } else if (a === "chara_card_v2") {
    if (o = "v2", !i) throw new ui('CCv2 card is missing its "data" object.');
    u = e.data, c = e, n.push("Imported a CCv2 card and upgraded it to CCv3.");
  } else i && (typeof e.data == "object" || typeof e.name == "string") ? (o = "v2", u = e.data, c = e, n.push("Imported a legacy structured card and upgraded it to CCv3.")) : (o = "legacy", u = e, c = {});
  const f = t8(c.spec_version ?? e.spec_version);
  f !== null && f > 3 && n.push(`Card spec_version "${String(c.spec_version)}" is newer than 3.0; unknown data was preserved.`), a !== "" && a !== "chara_card_v3" && a !== "chara_card_v2" && n.push(`Unrecognized card spec "${a}"; imported as a legacy card.`);
  const d = n8(u, e, n);
  return { card: {
    ...st(c),
    spec: "chara_card_v3",
    spec_version: "3.0",
    data: d
  }, warnings: n, sourceFormat: o };
}
function Mp(e) {
  let n;
  try {
    n = JSON.parse(e);
  } catch (a) {
    const i = a instanceof Error ? a.message : String(a);
    throw new ui(`Invalid card JSON: ${i}`);
  }
  return tp(n);
}
function Rc() {
  return {
    creator_notes: "",
    creator: "",
    character_version: "",
    nickname: "",
    tags: [],
    system_prompt: "",
    post_history_instructions: "",
    group_only_greetings: [],
    source: [],
    creator_notes_multilingual: {}
  };
}
function jp() {
  const e = {};
  for (const n of br)
    e[n] = { value: "", prompt: "", label: Gr[n] };
  return e;
}
function r8(e) {
  return Object.keys(e.fields).filter((n) => n.startsWith("alternate_greetings_")).sort((n, a) => {
    const i = Number.parseInt(n.split("_")[2] ?? "0", 10), o = Number.parseInt(a.split("_")[2] ?? "0", 10);
    return i - o;
  }).map((n) => e.fields[n]?.value ?? "").filter((n) => n.trim() !== "");
}
function C1() {
  return {
    name: "",
    description: "",
    personality: "",
    scenario: "",
    first_mes: "",
    mes_example: "",
    creator_notes: "",
    system_prompt: "",
    post_history_instructions: "",
    alternate_greetings: [],
    tags: [],
    creator: "",
    character_version: "",
    extensions: {},
    group_only_greetings: []
  };
}
function gb(e) {
  return st(e);
}
function vb(e) {
  return st(e);
}
function a8(e, n, a = Math.floor(Date.now() / 1e3)) {
  const i = n ? st(n) : null, o = { ...Rc(), ...e.metadata ?? {} }, u = i ? { ...C1(), ...i.data } : C1();
  i?.data.creator_notes_multilingual && (u.creator_notes_multilingual = { ...i.data.creator_notes_multilingual }), u.name = e.fields.name?.value ?? "", u.description = e.fields.description?.value ?? "", u.personality = e.fields.personality?.value ?? "", u.scenario = e.fields.scenario?.value ?? "", u.first_mes = e.fields.first_mes?.value ?? "", u.mes_example = e.fields.mes_example?.value ?? "", u.alternate_greetings = r8(e), u.creator_notes = o.creator_notes, u.creator = o.creator, u.character_version = o.character_version, u.tags = [...o.tags], u.system_prompt = o.system_prompt, u.post_history_instructions = o.post_history_instructions, u.group_only_greetings = [...o.group_only_greetings], u.creator_notes_multilingual = { ...o.creator_notes_multilingual }, o.nickname.trim() !== "" ? u.nickname = o.nickname : delete u.nickname, i?.data.source !== void 0 ? u.source = [...i.data.source] : o.source.length > 0 && (u.source = [...o.source]), e.characterBook !== void 0 && (e.characterBook === null ? delete u.character_book : u.character_book = vb(e.characterBook));
  const c = e.assets ?? i?.data.assets;
  if (c !== void 0 && (u.assets = c.map(gb)), u.creation_date === void 0) {
    const d = i?.data.creation_date;
    u.creation_date = typeof d == "number" ? d : a;
  }
  return u.modification_date = a, {
    ...i ?? {},
    spec: "chara_card_v3",
    spec_version: "3.0",
    data: u
  };
}
function yb(e) {
  const n = st(e), a = jp();
  for (const f of br) {
    const d = n.data[f] ?? n[f];
    a[f] = {
      value: typeof d == "string" ? d : "",
      prompt: "",
      label: Gr[f]
    };
  }
  (Array.isArray(n.data.alternate_greetings) ? n.data.alternate_greetings : []).forEach((f, d) => {
    const m = `alternate_greetings_${d + 1}`;
    a[m] = { value: f, prompt: "", label: `Alternate Greeting ${d + 1}` };
  });
  const o = {
    creator_notes: typeof n.data.creator_notes == "string" ? n.data.creator_notes : "",
    creator: typeof n.data.creator == "string" ? n.data.creator : "",
    character_version: typeof n.data.character_version == "string" ? n.data.character_version : "",
    nickname: typeof n.data.nickname == "string" ? n.data.nickname : "",
    tags: Array.isArray(n.data.tags) ? [...n.data.tags] : [],
    system_prompt: typeof n.data.system_prompt == "string" ? n.data.system_prompt : "",
    post_history_instructions: typeof n.data.post_history_instructions == "string" ? n.data.post_history_instructions : "",
    group_only_greetings: Array.isArray(n.data.group_only_greetings) ? [...n.data.group_only_greetings] : [],
    source: Array.isArray(n.data.source) ? [...n.data.source] : [],
    creator_notes_multilingual: Et(n.data.creator_notes_multilingual) && n.data.creator_notes_multilingual !== null ? { ...n.data.creator_notes_multilingual } : {}
  }, u = Array.isArray(n.data.assets) ? n.data.assets.map(gb) : [], c = n.data.character_book ? vb(n.data.character_book) : void 0;
  return {
    fields: a,
    draftFields: {},
    metadata: o,
    characterBook: c,
    assets: u,
    baseCard: n
  };
}
function i8(e, n = "none") {
  const a = st(e);
  return {
    ...a,
    name: a.data.name,
    description: a.data.description,
    personality: a.data.personality,
    scenario: a.data.scenario,
    first_mes: a.data.first_mes,
    mes_example: a.data.mes_example,
    creatorcomment: a.data.creator_notes,
    tags: [...a.data.tags],
    avatar: n,
    data: {
      ...a.data,
      avatar: n,
      extensions: { ...a.data.extensions }
    },
    spec: "chara_card_v3",
    spec_version: "3.0"
  };
}
function s8(e, n) {
  const a = typeof e.avatar == "string" ? e.avatar : "none";
  return {
    ...st(e),
    ...i8(n, a)
  };
}
const o8 = "st_world_info_compat";
function A1(e) {
  return Array.isArray(e) ? e.filter((n) => typeof n == "string") : [];
}
function l8(e) {
  if (e === "before_char" || e === "after_char") return e;
  if (typeof e == "number" && e === 0) return "before_char";
  if (typeof e == "number" && e === 1) return "after_char";
  if (typeof e == "number" && Number.isFinite(e)) return e;
  if (typeof e == "string") {
    const n = Number(e);
    if (Number.isFinite(n)) return n === 0 ? "before_char" : n === 1 ? "after_char" : n;
  }
  return "after_char";
}
function u8(e, n = {}) {
  const a = e.map((i, o) => {
    const u = {};
    for (const [m, g] of Object.entries(i))
      m === "uid" || m === "key" || m === "keysecondary" || m === "content" || m === "comment" || m === "disable" || m === "order" || m === "position" || m === "selective" || m === "constant" || m === "caseSensitive" || m === "useRegex" || (g === null || typeof g == "string" || typeof g == "number" || typeof g == "boolean" || Array.isArray(g) || Et(g)) && (u[m] = st(g));
    const c = typeof i.order == "number" ? i.order : 100, f = A1(i.keysecondary);
    return {
      keys: [...A1(i.key)],
      content: typeof i.content == "string" ? i.content : "",
      extensions: {
        [o8]: u
      },
      enabled: !i.disable,
      insertion_order: c,
      use_regex: i.useRegex === !0,
      case_sensitive: i.caseSensitive === !0,
      constant: i.constant === !0,
      selective: i.selective === !0,
      secondary_keys: f,
      position: l8(i.position),
      priority: c,
      id: typeof i.uid == "number" ? i.uid : o,
      name: typeof i.comment == "string" ? i.comment : "",
      comment: typeof i.comment == "string" ? i.comment : ""
    };
  });
  return {
    name: n.name ?? "",
    description: n.description ?? "",
    scan_depth: n.scan_depth ?? 4,
    token_budget: n.token_budget ?? 512,
    recursive_scanning: n.recursive_scanning ?? !1,
    extensions: st(n.extensions ?? {}),
    entries: a
  };
}
function N1(e) {
  return new TextEncoder().encode(e);
}
function c8(e) {
  return new TextDecoder("utf-8", { fatal: !0 }).decode(e);
}
function np(e) {
  let n = "";
  for (let i = 0; i < e.length; i += 32768) {
    const o = e.subarray(i, Math.min(i + 32768, e.length));
    for (let u = 0; u < o.length; u += 1)
      n += String.fromCharCode(o[u]);
  }
  return btoa(n);
}
function zc(e) {
  const n = f8(e), a = atob(n), i = new Uint8Array(a.length);
  for (let o = 0; o < a.length; o += 1)
    i[o] = a.charCodeAt(o);
  return i;
}
function f8(e) {
  let n = "";
  for (let a = 0; a < e.length; a += 1) {
    const i = e.charCodeAt(a);
    i === 9 || i === 10 || i === 13 || i === 32 || (n += e[a]);
  }
  return n;
}
const Nc = 8 * 1024 * 1024, uc = 64 * 1024 * 1024, oi = 64 * 1024 * 1024, T1 = 500, Ta = 32 * 1024 * 1024, d8 = 100;
function ys(e) {
  const n = e.toLowerCase();
  return n.startsWith("ccdefault:") ? { kind: "default" } : n.startsWith("embeded://") ? { kind: "embedded" } : n.startsWith("data:") ? { kind: "data" } : n.startsWith("https://") ? { kind: "https" } : n.startsWith("http://") ? { kind: "unsupported", reason: "Insecure HTTP asset URIs are not allowed." } : { kind: "unsupported", reason: `Unsupported asset URI scheme in "${e}".` };
}
function Rp(e) {
  const n = e.toLowerCase();
  return n === "png" ? "image/png" : n === "jpg" || n === "jpeg" ? "image/jpeg" : n === "webp" ? "image/webp" : n === "gif" ? "image/gif" : n === "avif" ? "image/avif" : n === "svg" ? "image/svg+xml" : n === "mp3" ? "audio/mpeg" : n === "wav" ? "audio/wav" : n === "ogg" ? "audio/ogg" : n === "mp4" ? "video/mp4" : n === "webm" ? "video/webm" : n === "json" ? "application/json" : n === "txt" ? "text/plain" : "application/octet-stream";
}
function zp(e) {
  const n = e.lastIndexOf(".");
  return n <= 0 || n === e.length - 1 ? "" : e.slice(n + 1).toLowerCase();
}
function fi(e, n) {
  let a = "";
  for (const o of e.trim()) {
    const u = o.charCodeAt(0);
    u >= 48 && u <= 57 || u >= 65 && u <= 90 || u >= 97 && u <= 122 || o === "-" || o === "_" || o === "." ? a += o : o === " " && (a += "_");
  }
  let i = a;
  for (; i.startsWith("."); ) i = i.slice(1);
  return i.length > 0 ? i : n;
}
function rp(e, n, a) {
  const i = fi(e, "asset"), o = fi(n, "asset"), u = a.toLowerCase(), c = u.startsWith(".") ? u.slice(1) : u;
  return `embeded://assets/${i}/${o}.${fi(c, "bin")}`;
}
function Lp(e, n, a, i, o) {
  let u = rp(n, a, i), c = 2;
  for (; e.some((f) => f.uri === u && f.uri !== o); )
    u = rp(n, `${a}-${c}`, i), c += 1;
  return u;
}
function _b(e) {
  if (!e.toLowerCase().startsWith("data:"))
    throw new Error("Not a data URI.");
  const n = e.indexOf(",");
  if (n < 0) throw new Error("Malformed data URI: missing comma.");
  const a = e.slice(5, n), i = e.slice(n + 1), o = a.split(";"), u = o.length > 0 && o[0].length > 0 ? o[0] : "application/octet-stream", c = o.slice(1).some((d) => d.toLowerCase() === "base64");
  let f;
  if (c) {
    if (i.trim().length === 0) throw new Error("Malformed data URI: empty base64 payload.");
    f = zc(i);
  } else
    try {
      f = new TextEncoder().encode(decodeURIComponent(i));
    } catch {
      f = new TextEncoder().encode(i);
    }
  if (f.length > Ta)
    throw new Error(`Data URI asset exceeds the ${Ta} byte limit.`);
  return { mime: u, bytes: f };
}
function O1(e) {
  const n = st(e), a = [], i = [];
  return n.data.assets ? (n.data.assets.forEach((o) => {
    const u = ys(o.uri);
    if (u.kind === "data")
      try {
        const c = _b(o.uri);
        a.push({ uri: o.uri, bytes: c.bytes, mime: c.mime });
      } catch (c) {
        const f = c instanceof Error ? c.message : String(c);
        i.push(`Could not decode data URI for asset "${o.name}": ${f}`);
      }
    else u.kind === "unsupported" && i.push(u.reason ?? `Unsupported asset URI "${o.uri}".`);
  }), { card: n, assets: a, warnings: i }) : { card: n, assets: a, warnings: i };
}
function h8(e, n) {
  const a = st(e), i = a.data.assets ? [...a.data.assets] : [];
  let o = i.findIndex((c) => c.type === "icon" && c.name === "main");
  o < 0 && (o = i.findIndex((c) => c.type === "icon"));
  const u = rp("icon", "main", "png");
  return o >= 0 ? i[o] = { ...i[o], uri: u, ext: "png" } : i.unshift({ type: "icon", uri: u, name: "main", ext: "png" }), i.some((c) => c.type === "icon") || i.unshift({ type: "icon", uri: u, name: "main", ext: "png" }), a.data.assets = i, { card: a, asset: { uri: u, bytes: n, mime: "image/png" } };
}
function bb(e) {
  const n = [137, 80, 78, 71, 13, 10, 26, 10];
  if (e.length < n.length) return !1;
  for (let a = 0; a < n.length; a += 1)
    if (e[a] !== n[a]) return !1;
  return !0;
}
function p8() {
  return {
    type: "icon",
    uri: "ccdefault:",
    name: "main",
    ext: "png"
  };
}
function m8(e) {
  if (new TextEncoder().encode(e).length > Nc)
    throw new Error(`Card JSON exceeds the ${Nc} byte limit.`);
  const n = Mp(e);
  return { card: n.card, warnings: n.warnings };
}
function g8(e, n = Math.floor(Date.now() / 1e3)) {
  const a = st(e), i = [];
  return a.data.name.trim() === "" && i.push("Character name is empty."), Array.isArray(a.data.tags) || (a.data.tags = [], i.push("Filled missing tags with an empty array.")), Array.isArray(a.data.alternate_greetings) || (a.data.alternate_greetings = [], i.push("Filled missing alternate greetings with an empty array.")), Array.isArray(a.data.group_only_greetings) || (a.data.group_only_greetings = [], i.push("Filled missing group_only_greetings with an empty array.")), (typeof a.data.extensions != "object" || a.data.extensions === null || Array.isArray(a.data.extensions)) && (a.data.extensions = {}, i.push("Filled missing extensions with an empty object.")), (!Array.isArray(a.data.assets) || a.data.assets.length === 0) && (a.data.assets = [p8()], i.push("Added the default icon asset because no assets were specified.")), typeof a.data.creation_date != "number" && (a.data.creation_date = n, i.push("Filled missing creation_date.")), a.data.modification_date = n, a.spec = "chara_card_v3", a.spec_version = "3.0", { card: a, warnings: i };
}
function Ip(e) {
  return JSON.stringify(e, null, 2);
}
const v8 = [137, 80, 78, 71, 13, 10, 26, 10], y8 = (() => {
  const e = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let a = n;
    for (let i = 0; i < 8; i += 1)
      a = (a & 1) !== 0 ? 3988292384 ^ a >>> 1 : a >>> 1;
    e[n] = a >>> 0;
  }
  return e;
})();
function Sb(e) {
  let n = 4294967295;
  for (let a = 0; a < e.length; a += 1)
    n = y8[(n ^ e[a]) & 255] ^ n >>> 8;
  return (n ^ 4294967295) >>> 0;
}
function D1(e, n) {
  return (e[n] << 24 | e[n + 1] << 16 | e[n + 2] << 8 | e[n + 3]) >>> 0;
}
function k1(e, n, a) {
  e[n] = a >>> 24 & 255, e[n + 1] = a >>> 16 & 255, e[n + 2] = a >>> 8 & 255, e[n + 3] = a & 255;
}
function ap(e) {
  const n = new Uint8Array(e.length);
  for (let a = 0; a < e.length; a += 1)
    n[a] = e.charCodeAt(a) & 255;
  return n;
}
function ip(e) {
  let n = "";
  for (let a = 0; a < e.length; a += 1)
    n += String.fromCharCode(e[a]);
  return n;
}
function _8(e) {
  let n = 0;
  for (const o of e) n += o.length;
  const a = new Uint8Array(n);
  let i = 0;
  for (const o of e)
    a.set(o, i), i += o.length;
  return a;
}
function xb(e) {
  if (e.length > uc)
    throw new Error(`PNG exceeds the ${uc} byte limit.`);
  if (e.length < 8 || !bb(e))
    throw new Error("File does not have a valid PNG signature.");
  const n = [];
  let a = 8, i = !1;
  for (; a < e.length; ) {
    if (a + 12 > e.length) throw new Error("PNG is truncated inside a chunk header.");
    const o = D1(e, a), u = a + 4, c = a + 8, f = c + o, d = f + 4;
    if (o > uc || d > e.length)
      throw new Error("PNG chunk length is invalid or truncated.");
    const m = ip(e.subarray(u, c)), g = e.subarray(c, f), b = e.subarray(u, f), y = D1(e, f), v = Sb(b);
    if (y !== v)
      throw new Error(`PNG chunk "${m}" has an invalid CRC.`);
    if (n.push({ type: m, data: g, raw: e.subarray(a, d), offset: a }), a = d, m === "IEND") {
      if (i = !0, a < e.length) throw new Error("PNG has trailing data after its IEND chunk.");
      break;
    }
  }
  if (!i) throw new Error("PNG is missing an IEND chunk.");
  return n;
}
function wb(e) {
  const n = e.indexOf(0);
  if (n <= 0) return null;
  const a = ip(e.subarray(0, n)), i = ip(e.subarray(n + 1));
  return { keyword: a, text: i };
}
function b8(e) {
  if (e.type !== "tEXt") return null;
  const n = wb(e.data);
  return !n || n.keyword !== "ccv3" && n.keyword !== "chara" ? null : n.text;
}
function S8(e) {
  const n = xb(e), a = /* @__PURE__ */ new Map();
  for (const b of n) {
    if (b.type !== "tEXt") continue;
    const y = wb(b.data);
    y && (y.keyword === "ccv3" || y.keyword === "chara") && (a.has(y.keyword) || a.set(y.keyword, y.text));
  }
  const i = a.get("ccv3"), o = a.get("chara");
  if (i === void 0 && o === void 0)
    throw new Error('PNG does not contain a CCv3 "ccv3" or legacy "chara" card chunk.');
  const u = i !== void 0 ? "ccv3" : "chara";
  let c = u === "ccv3" ? i ?? "" : o ?? "";
  c = c.trim();
  let f;
  try {
    f = zc(c);
  } catch {
    throw new ui(`PNG "${u}" chunk contains invalid base64 data.`);
  }
  if (f.length > Nc)
    throw new ui("PNG card payload exceeds the maximum card JSON size.");
  let d;
  try {
    d = c8(f);
  } catch {
    throw new ui(`PNG "${u}" chunk is not valid UTF-8.`);
  }
  const m = Mp(d), g = [...m.warnings];
  return u === "chara" && g.push('PNG only contained a legacy V2 "chara" chunk; upgraded to CCv3.'), i !== void 0 && o !== void 0 && g.push('PNG contained both "ccv3" and "chara" chunks; the CCv3 chunk was used.'), { card: m.card, warnings: g, chunkKeyword: u };
}
function x8(e, n) {
  const a = new Uint8Array(12 + n.length);
  k1(a, 0, n.length), a.set(ap(e), 4), a.set(n, 8);
  const i = Sb(a.subarray(4, 8 + n.length));
  return k1(a, 8 + n.length, i), a;
}
function M1(e, n) {
  const a = ap(e), i = ap(n), o = new Uint8Array(a.length + 1 + i.length);
  return o.set(a, 0), o[a.length] = 0, o.set(i, a.length + 1), x8("tEXt", o);
}
function w8(e) {
  const a = st(e).data, i = a.creator_notes ?? "", o = "[Converted from a Character Card V3 card.]", u = i.includes(o) ? i : i.length > 0 ? `${i}

${o}` : o;
  return {
    spec: "chara_card_v2",
    spec_version: "2.0",
    data: {
      name: a.name,
      description: a.description,
      personality: a.personality,
      scenario: a.scenario,
      first_mes: a.first_mes,
      mes_example: a.mes_example,
      creator_notes: u,
      system_prompt: a.system_prompt,
      post_history_instructions: a.post_history_instructions,
      alternate_greetings: [...a.alternate_greetings],
      tags: [...a.tags],
      creator: a.creator,
      character_version: a.character_version,
      extensions: st(a.extensions),
      ...a.character_book ? { character_book: st(a.character_book) } : {}
    }
  };
}
function j1(e, n, a = {}) {
  const i = xb(e), o = st(n), u = Ip(o), c = N1(u), f = [
    M1("ccv3", np(c))
  ];
  if (a.v2Backfill) {
    const g = JSON.stringify(w8(o));
    f.push(M1("chara", np(N1(g))));
  }
  const d = [new Uint8Array(v8)];
  let m = !1;
  for (const g of i)
    if (!(g.type === "tEXt" && b8(g) !== null)) {
      if (g.type === "IEND") {
        d.push(...f), d.push(g.raw), m = !0;
        continue;
      }
      d.push(g.raw);
    }
  if (!m) throw new Error("PNG is missing an IEND chunk.");
  return _8(d);
}
const E8 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
function C8() {
  return zc(E8);
}
var wt = Uint8Array, zn = Uint16Array, Pp = Int32Array, Lc = new wt([
  0,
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
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]), Ic = new wt([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]), sp = new wt([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), Eb = function(e, n) {
  for (var a = new zn(31), i = 0; i < 31; ++i)
    a[i] = n += 1 << e[i - 1];
  for (var o = new Pp(a[30]), i = 1; i < 30; ++i)
    for (var u = a[i]; u < a[i + 1]; ++u)
      o[u] = u - a[i] << 5 | i;
  return { b: a, r: o };
}, Cb = Eb(Lc, 2), Ab = Cb.b, op = Cb.r;
Ab[28] = 258, op[258] = 28;
var Nb = Eb(Ic, 0), A8 = Nb.b, R1 = Nb.r, lp = new zn(32768);
for (var ft = 0; ft < 32768; ++ft) {
  var xa = (ft & 43690) >> 1 | (ft & 21845) << 1;
  xa = (xa & 52428) >> 2 | (xa & 13107) << 2, xa = (xa & 61680) >> 4 | (xa & 3855) << 4, lp[ft] = ((xa & 65280) >> 8 | (xa & 255) << 8) >> 1;
}
var xr = (function(e, n, a) {
  for (var i = e.length, o = 0, u = new zn(n); o < i; ++o)
    e[o] && ++u[e[o] - 1];
  var c = new zn(n);
  for (o = 1; o < n; ++o)
    c[o] = c[o - 1] + u[o - 1] << 1;
  var f;
  if (a) {
    f = new zn(1 << n);
    var d = 15 - n;
    for (o = 0; o < i; ++o)
      if (e[o])
        for (var m = o << 4 | e[o], g = n - e[o], b = c[e[o] - 1]++ << g, y = b | (1 << g) - 1; b <= y; ++b)
          f[lp[b] >> d] = m;
  } else
    for (f = new zn(i), o = 0; o < i; ++o)
      e[o] && (f[o] = lp[c[e[o] - 1]++] >> 15 - e[o]);
  return f;
}), Oa = new wt(288);
for (var ft = 0; ft < 144; ++ft)
  Oa[ft] = 8;
for (var ft = 144; ft < 256; ++ft)
  Oa[ft] = 9;
for (var ft = 256; ft < 280; ++ft)
  Oa[ft] = 7;
for (var ft = 280; ft < 288; ++ft)
  Oa[ft] = 8;
var $o = new wt(32);
for (var ft = 0; ft < 32; ++ft)
  $o[ft] = 5;
var N8 = /* @__PURE__ */ xr(Oa, 9, 0), T8 = /* @__PURE__ */ xr(Oa, 9, 1), O8 = /* @__PURE__ */ xr($o, 5, 0), D8 = /* @__PURE__ */ xr($o, 5, 1), Eh = function(e) {
  for (var n = e[0], a = 1; a < e.length; ++a)
    e[a] > n && (n = e[a]);
  return n;
}, ir = function(e, n, a) {
  var i = n / 8 | 0;
  return (e[i] | e[i + 1] << 8) >> (n & 7) & a;
}, Ch = function(e, n) {
  var a = n / 8 | 0;
  return (e[a] | e[a + 1] << 8 | e[a + 2] << 16) >> (n & 7);
}, Bp = function(e) {
  return (e + 7) / 8 | 0;
}, rl = function(e, n, a) {
  return (n == null || n < 0) && (n = 0), (a == null || a > e.length) && (a = e.length), new wt(e.subarray(n, a));
}, k8 = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  // determined by unknown compression method
  "comment too long"
], Zt = function(e, n, a) {
  var i = new Error(n || k8[e]);
  if (i.code = e, Error.captureStackTrace && Error.captureStackTrace(i, Zt), !a)
    throw i;
  return i;
}, M8 = function(e, n, a, i) {
  var o = e.length, u = i ? i.length : 0, c = o * 8, f = !a, d = n.i, m = f || d != 2, g = n.f || 0, b = n.p || 0, y = n.b || 0, v = n.l, p = n.d, S = n.m, w = n.n;
  if (!o || g && !v)
    return f ? new wt(0) : a.subarray(0, n.b || 0);
  f && (a = new wt(o * 3));
  var T = function(Me) {
    var ot = a.length;
    if (Me > ot) {
      var Wt = new wt(Math.max(ot * 2, Me));
      Wt.set(a), a = Wt;
    }
  };
  do {
    if (!v) {
      g = ir(e, b, 1);
      var A = ir(e, b + 1, 3);
      if (b += 3, A)
        if (A == 1)
          v = T8, p = D8, S = 9, w = 5;
        else if (A == 2) {
          var k = ir(e, b, 31) + 257, M = ir(e, b + 10, 15) + 4, P = k + ir(e, b + 5, 31) + 1;
          b += 14;
          for (var Q = new wt(P), L = new wt(19), G = 0; G < M; ++G)
            L[sp[G]] = ir(e, b + G * 3, 7);
          b += M * 3;
          for (var X = Eh(L), de = (1 << X) - 1, le = xr(L, X, 1), G = 0; G < P; ) {
            var pe = le[ir(e, b, de)];
            b += pe & 15;
            var D = pe >> 4;
            if (D < 16)
              Q[G++] = D;
            else {
              var B = 0, ne = 0;
              for (D == 16 ? (ne = 3 + ir(e, b, 3), b += 2, B = Q[G - 1]) : D == 17 ? (ne = 3 + ir(e, b, 7), b += 3) : D == 18 && (ne = 11 + ir(e, b, 127), b += 7); ne--; )
                Q[G++] = B;
            }
          }
          var he = Q.subarray(0, k), _e = Q.subarray(k);
          S = Eh(he), w = Eh(_e), v = xr(he, S, 1), p = xr(_e, w, 1);
        } else
          Zt(1);
      else {
        var D = Bp(b) + 4, E = e[D - 4] | e[D - 3] << 8, N = D + E;
        if (N > o) {
          Zt(0);
          break;
        }
        m && T(y + E), a.set(e.subarray(D, Math.min(N, D + a.length - y)), y), n.b = y += E, n.p = b = N * 8, n.f = g;
        continue;
      }
      if (b > c) {
        Zt(0);
        break;
      }
    }
    m && T(y + 131072);
    for (var z = (1 << S) - 1, W = (1 << w) - 1, se = b; ; se = b) {
      var B = v[Ch(e, b) & z], ie = B >> 4;
      if (b += B & 15, b > c) {
        Zt(0);
        break;
      }
      if (B || Zt(2), ie < 256)
        a[y++] = ie;
      else if (ie == 256) {
        se = b, v = null;
        break;
      } else {
        var oe = ie - 254;
        if (ie > 264) {
          var G = ie - 257, me = Lc[G];
          oe = ir(e, b, (1 << me) - 1) + Ab[G], b += me;
        }
        var Y = p[Ch(e, b) & W], ge = Y >> 4;
        Y || Zt(3), b += Y & 15;
        var _e = A8[ge];
        if (ge > 3) {
          var me = Ic[ge];
          _e += Ch(e, b) & (1 << me) - 1, b += me;
        }
        if (b > c) {
          Zt(0);
          break;
        }
        m && T(y + 131072);
        var ve = y + oe;
        if (y < _e) {
          var Le = u - _e, Xe = Math.min(_e, ve);
          for (Le + y < 0 && Zt(3); y < Xe; ++y)
            a[y] = i[Le + y];
        }
        for (; y < ve; ++y)
          a[y] = a[y - _e];
      }
    }
    n.l = v, n.p = se, n.b = y, n.f = g, v && (g = 1, n.m = S, n.d = p, n.n = w);
  } while (!g && (m || y < a.length));
  return y != a.length && f ? rl(a, 0, y) : a.subarray(0, y);
}, qr = function(e, n, a) {
  a <<= n & 7;
  var i = n / 8 | 0;
  e[i] |= a, e[i + 1] |= a >> 8;
}, Mo = function(e, n, a) {
  a <<= n & 7;
  var i = n / 8 | 0;
  e[i] |= a, e[i + 1] |= a >> 8, e[i + 2] |= a >> 16;
}, Ah = function(e, n) {
  for (var a = [], i = 0; i < e.length; ++i)
    e[i] && a.push({ s: i, f: e[i] });
  var o = a.length, u = a.slice();
  if (o <= 1) {
    var c = o && a[0].s, f = new wt(c + 1);
    return f[c] = 1, { t: f, l: 1 };
  }
  a.sort(function(k, M) {
    return k.f - M.f;
  }), a.push({ s: -1, f: 25001 });
  var d = a[0], m = a[1], g = 0, b = 1, y = 2;
  for (a[0] = { s: -1, f: d.f + m.f, l: d, r: m }; b != o - 1; )
    d = a[a[g].f < a[y].f ? g++ : y++], m = a[g != b && a[g].f < a[y].f ? g++ : y++], a[b++] = { s: -1, f: d.f + m.f, l: d, r: m };
  for (var v = u[0].s, i = 1; i < o; ++i)
    u[i].s > v && (v = u[i].s);
  var p = new zn(v + 1), S = up(a[b - 1], p, 0);
  if (S > n) {
    var i = 0, w = 0, T = S - n, A = 1 << T;
    for (u.sort(function(M, P) {
      return p[P.s] - p[M.s] || M.f - P.f;
    }); i < o; ++i) {
      var D = u[i].s;
      if (p[D] > n)
        w += A - (1 << S - p[D]), p[D] = n;
      else
        break;
    }
    for (w >>= T; w > 0; ) {
      var E = u[i].s;
      p[E] < n ? w -= 1 << n - p[E]++ - 1 : ++i;
    }
    for (; i >= 0 && w; --i) {
      var N = u[i].s;
      p[N] == n && (--p[N], ++w);
    }
    S = n;
  }
  return { t: new wt(p), l: S };
}, up = function(e, n, a) {
  return e.s == -1 ? Math.max(up(e.l, n, a + 1), up(e.r, n, a + 1)) : n[e.s] = a;
}, z1 = function(e) {
  for (var n = e.length; n && !e[--n]; )
    ;
  for (var a = new zn(++n), i = 0, o = e[0], u = 1, c = function(d) {
    a[i++] = d;
  }, f = 1; f <= n; ++f)
    if (e[f] == o && f != n)
      ++u;
    else {
      if (!o && u > 2) {
        for (; u > 138; u -= 138)
          c(32754);
        u > 2 && (c(u > 10 ? u - 11 << 5 | 28690 : u - 3 << 5 | 12305), u = 0);
      } else if (u > 3) {
        for (c(o), --u; u > 6; u -= 6)
          c(8304);
        u > 2 && (c(u - 3 << 5 | 8208), u = 0);
      }
      for (; u--; )
        c(o);
      u = 1, o = e[f];
    }
  return { c: a.subarray(0, i), n };
}, jo = function(e, n) {
  for (var a = 0, i = 0; i < n.length; ++i)
    a += e[i] * n[i];
  return a;
}, Tb = function(e, n, a) {
  var i = a.length, o = Bp(n + 2);
  e[o] = i, e[o + 1] = i >> 8, e[o + 2] = e[o] ^ 255, e[o + 3] = e[o + 1] ^ 255;
  for (var u = 0; u < i; ++u)
    e[o + u + 4] = a[u];
  return (o + 4 + i) * 8;
}, L1 = function(e, n, a, i, o, u, c, f, d, m, g) {
  qr(n, g++, a), ++o[256];
  for (var b = Ah(o, 15), y = b.t, v = b.l, p = Ah(u, 15), S = p.t, w = p.l, T = z1(y), A = T.c, D = T.n, E = z1(S), N = E.c, k = E.n, M = new zn(19), P = 0; P < A.length; ++P)
    ++M[A[P] & 31];
  for (var P = 0; P < N.length; ++P)
    ++M[N[P] & 31];
  for (var Q = Ah(M, 7), L = Q.t, G = Q.l, X = 19; X > 4 && !L[sp[X - 1]]; --X)
    ;
  var de = m + 5 << 3, le = jo(o, Oa) + jo(u, $o) + c, pe = jo(o, y) + jo(u, S) + c + 14 + 3 * X + jo(M, L) + 2 * M[16] + 3 * M[17] + 7 * M[18];
  if (d >= 0 && de <= le && de <= pe)
    return Tb(n, g, e.subarray(d, d + m));
  var B, ne, he, _e;
  if (qr(n, g, 1 + (pe < le)), g += 2, pe < le) {
    B = xr(y, v, 0), ne = y, he = xr(S, w, 0), _e = S;
    var z = xr(L, G, 0);
    qr(n, g, D - 257), qr(n, g + 5, k - 1), qr(n, g + 10, X - 4), g += 14;
    for (var P = 0; P < X; ++P)
      qr(n, g + 3 * P, L[sp[P]]);
    g += 3 * X;
    for (var W = [A, N], se = 0; se < 2; ++se)
      for (var ie = W[se], P = 0; P < ie.length; ++P) {
        var oe = ie[P] & 31;
        qr(n, g, z[oe]), g += L[oe], oe > 15 && (qr(n, g, ie[P] >> 5 & 127), g += ie[P] >> 12);
      }
  } else
    B = N8, ne = Oa, he = O8, _e = $o;
  for (var P = 0; P < f; ++P) {
    var me = i[P];
    if (me > 255) {
      var oe = me >> 18 & 31;
      Mo(n, g, B[oe + 257]), g += ne[oe + 257], oe > 7 && (qr(n, g, me >> 23 & 31), g += Lc[oe]);
      var Y = me & 31;
      Mo(n, g, he[Y]), g += _e[Y], Y > 3 && (Mo(n, g, me >> 5 & 8191), g += Ic[Y]);
    } else
      Mo(n, g, B[me]), g += ne[me];
  }
  return Mo(n, g, B[256]), g + ne[256];
}, j8 = /* @__PURE__ */ new Pp([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), R8 = /* @__PURE__ */ new wt(0), z8 = function(e, n, a, i, o, u) {
  var c = u.z == null ? e.length : u.z, f = new wt(i + c + 5 * (1 + Math.ceil(c / 7e3)) + o), d = f.subarray(i, f.length - o), m = u.l, g = (u.r || 0) & 7, b = u.w || 0;
  if (n) {
    g && (d[0] = u.r >> 3);
    for (var y = j8[n - 1], v = y >> 13, p = y & 8191, S = (1 << a) - 1, w = u.p || new zn(32768), T = u.h || new zn(S + 1), A = Math.ceil(a / 3), D = 2 * A, E = function(Bt) {
      return (e[Bt] ^ e[Bt + 1] << A ^ e[Bt + 2] << D) & S;
    }, N = new Pp(25e3), k = new zn(288), M = new zn(32), P = 0, Q = 0, L = u.i || 0, G = 0, X = b; L + 2 < c; ++L) {
      var de = E(L), le = L & 32767, pe = T[de];
      if (w[le] = pe, T[de] = le, b <= L) {
        var B = c - L;
        if ((P > 7e3 || G > 24576) && (B > 423 || !m)) {
          g = L1(e, d, 0, N, k, M, Q, G, X, L - X, g), G = P = Q = 0, X = L;
          for (var ne = 0; ne < 286; ++ne)
            k[ne] = 0;
          for (var ne = 0; ne < 30; ++ne)
            M[ne] = 0;
        }
        var he = 2, _e = 0, z = p, W = le - pe & 32767;
        if (B > 2 && de == E(L - W))
          for (var se = Math.min(v, B) - 1, ie = Math.min(32767, L), oe = Math.min(258, B); W <= ie && --z && le != pe; ) {
            if (e[L + he] == e[L + he - W]) {
              for (var me = 0; me < oe && e[L + me] == e[L + me - W]; ++me)
                ;
              if (me > he) {
                if (he = me, _e = W, me > se)
                  break;
                for (var Y = Math.min(W, me - 2), ge = 0, ne = 0; ne < Y; ++ne) {
                  var ve = L - W + ne & 32767, Le = w[ve], Xe = ve - Le & 32767;
                  Xe > ge && (ge = Xe, pe = ve);
                }
              }
            }
            le = pe, pe = w[le], W += le - pe & 32767;
          }
        if (_e) {
          N[G++] = 268435456 | op[he] << 18 | R1[_e];
          var Me = op[he] & 31, ot = R1[_e] & 31;
          Q += Lc[Me] + Ic[ot], ++k[257 + Me], ++M[ot], b = L + he, ++P;
        } else
          N[G++] = e[L], ++k[e[L]];
      }
    }
    for (L = Math.max(L, b); L < c; ++L)
      N[G++] = e[L], ++k[e[L]];
    g = L1(e, d, m, N, k, M, Q, G, X, L - X, g), m || (u.r = g & 7 | d[g / 8 | 0] << 3, g -= 7, u.h = T, u.p = w, u.i = L);
  } else {
    for (var Wt = Math.max(c, b + m), L = b; L < Wt; L += 65535) {
      var _t = L + 65535;
      _t >= c && (d[g / 8 | 0] = m, _t = c), g = Tb(d, g + 1, e.subarray(L, _t));
    }
    u.i = c;
  }
  return rl(f, 0, i + Bp(g) + o);
}, L8 = /* @__PURE__ */ (function() {
  for (var e = new Int32Array(256), n = 0; n < 256; ++n) {
    for (var a = n, i = 9; --i; )
      a = (a & 1 && -306674912) ^ a >>> 1;
    e[n] = a;
  }
  return e;
})(), I8 = function() {
  var e = -1;
  return {
    p: function(n) {
      for (var a = e, i = 0; i < n.length; ++i)
        a = L8[a & 255 ^ n[i]] ^ a >>> 8;
      e = a;
    },
    d: function() {
      return ~e;
    }
  };
}, P8 = function(e, n, a, i, o) {
  if (!o && (o = { l: 1 }, n.dictionary)) {
    var u = n.dictionary.subarray(-32768), c = new wt(u.length + e.length);
    c.set(u), c.set(e, u.length), e = c, o.w = u.length;
  }
  return z8(e, n.level == null ? 6 : n.level, n.mem == null ? o.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + n.mem, a, i, o);
}, Up = function(e, n) {
  var a = {};
  for (var i in e)
    a[i] = e[i];
  for (var i in n)
    a[i] = n[i];
  return a;
}, yr = function(e, n) {
  return e[n] | e[n + 1] << 8;
}, $n = function(e, n) {
  return (e[n] | e[n + 1] << 8 | e[n + 2] << 16 | e[n + 3] << 24) >>> 0;
}, Go = function(e, n) {
  return $n(e, n) + $n(e, n + 4) * 4294967296;
}, It = function(e, n, a) {
  for (; a; ++n)
    e[n] = a, a >>>= 8;
}, Aa = function(e, n, a) {
  for (; a; ++n)
    a -= e[n] = a % 256, a /= 256;
};
function B8(e, n) {
  return P8(e, n || {}, 0, 0);
}
function U8(e, n) {
  return M8(e, { i: 2 }, n && n.out, n && n.dictionary);
}
var Ob = function(e, n, a, i) {
  for (var o in e) {
    var u = e[o], c = n + o, f = i;
    Array.isArray(u) && (f = Up(i, u[1]), u = u[0]), ArrayBuffer.isView(u) ? a[c] = [u, f] : (a[c += "/"] = [new wt(0), f], Ob(u, c, a, i));
  }
}, I1 = typeof TextEncoder < "u" && /* @__PURE__ */ new TextEncoder(), cp = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), F8 = 0;
try {
  cp.decode(R8, { stream: !0 }), F8 = 1;
} catch {
}
var H8 = function(e) {
  for (var n = "", a = 0; ; ) {
    var i = e[a++], o = (i > 127) + (i > 223) + (i > 239);
    if (a + o > e.length)
      return { s: n, r: rl(e, a - 1) };
    o ? o == 3 ? (i = ((i & 15) << 18 | (e[a++] & 63) << 12 | (e[a++] & 63) << 6 | e[a++] & 63) - 65536, n += String.fromCharCode(55296 | i >> 10, 56320 | i & 1023)) : o & 1 ? n += String.fromCharCode((i & 31) << 6 | e[a++] & 63) : n += String.fromCharCode((i & 15) << 12 | (e[a++] & 63) << 6 | e[a++] & 63) : n += String.fromCharCode(i);
  }
};
function fp(e, n) {
  var a;
  if (I1)
    return I1.encode(e);
  for (var i = e.length, o = new wt(e.length + (e.length >> 1)), u = 0, c = function(m) {
    o[u++] = m;
  }, a = 0; a < i; ++a) {
    if (u + 5 > o.length) {
      var f = new wt(u + 8 + (i - a << 1));
      f.set(o), o = f;
    }
    var d = e.charCodeAt(a);
    d < 128 || n ? c(d) : d < 2048 ? (c(192 | d >> 6), c(128 | d & 63)) : d > 55295 && d < 57344 ? (d = 65536 + ((d & 1023) << 10) | e.charCodeAt(++a) & 1023, c(240 | d >> 18), c(128 | d >> 12 & 63), c(128 | d >> 6 & 63), c(128 | d & 63)) : (c(224 | d >> 12), c(128 | d >> 6 & 63), c(128 | d & 63));
  }
  return rl(o, 0, u);
}
function dp(e, n) {
  if (n) {
    for (var a = "", i = 0; i < e.length; i += 16384)
      a += String.fromCharCode.apply(null, e.subarray(i, i + 16384));
    return a;
  } else {
    if (cp)
      return cp.decode(e);
    var o = H8(e), u = o.s, a = o.r;
    return a.length && Zt(8), u;
  }
}
var q8 = function(e, n) {
  return n + 30 + yr(e, n + 26) + yr(e, n + 28);
}, Z8 = function(e, n, a) {
  return n ? dp(e) : a ? a(e) : dp(e, !0);
}, G8 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, V8 = function(e, n, a) {
  var i = yr(e, n + 28), o = yr(e, n + 30), u = Z8(e.subarray(n + 46, n + 46 + i), yr(e, n + 8) & 2048, a), c = n + 46 + i, f = Y8(e, c, o, $n(e, n + 20), $n(e, n + 24), $n(e, n + 42)), d = f[0], m = f[1], g = f[2];
  return [yr(e, n + 10), G8($n(e, n + 12)), d, m, u, c + o + yr(e, n + 32), $n(e, n + 38), g];
}, Y8 = function(e, n, a, i, o, u) {
  var c = i == 4294967295, f = o == 4294967295, d = u == 4294967295, m = n + a, g = c + f + d;
  if (g) {
    for (; n + 4 < m; n += 4 + yr(e, n + 2))
      if (yr(e, n) == 1)
        return [
          c ? Go(e, n + 4 + 8 * f) : i,
          f ? Go(e, n + 4) : o,
          d ? Go(e, n + 4 + 8 * (f + c)) : u,
          1
        ];
  }
  return [i, o, u, 0];
}, Db = function(e) {
  var n = 0;
  if (e)
    for (var a in e) {
      var i = e[a].length;
      n += i + 4;
    }
  return n > 65535 && Zt(9), n;
}, hp = function(e, n, a) {
  return Math.max(e, n, a) > 4294967295 ? a < 0 ? 20 : 28 : 0;
}, P1 = function(e, n, a, i, o, u, c, f) {
  var d = i.length, m = f && f.length, g = a.extra, b = a.size;
  g && g[1] && Zt(9), It(e, n, c >= 0 ? 33639248 : 67324752), n += 4, c >= 0 && (e[n++] = 20, e[n++] = a.os), e[n] = 20, n += 2, e[n++] = a.flag << 1 | (u < 0 && 8), e[n++] = o && 8, e[n++] = a.compression, e[n++] = a.compression >> 8;
  var y = new Date(a.mtime == null ? Date.now() : a.mtime), v = y.getFullYear() - 1980;
  if ((v < 0 || v > 119) && Zt(10), It(e, n, v << 25 | y.getMonth() + 1 << 21 | y.getDate() << 16 | y.getHours() << 11 | y.getMinutes() << 5 | y.getSeconds() >> 1), n += 4, u >= 0) {
    var p = hp(b, u, c);
    if (p) {
      var S = new wt(p - 4);
      g = Up(g || {}, { 1: S }), Aa(S, 0, b), Aa(S, 8, u), c >= 0 && (Aa(S, 16, c), c = 4294967295), b = u = 4294967295;
    }
    It(e, n, a.crc), It(e, n + 4, u), It(e, n + 8, b);
  }
  It(e, n + 12, d), It(e, n + 14, Db(g)), n += 16, c >= 0 && (It(e, n, m), It(e, n + 6, a.attrs), It(e, n + 10, c), n += 14), e.set(i, n), n += d;
  for (var w in g) {
    var T = g[w], A = T.length;
    It(e, n, +w), It(e, n + 2, A), e.set(T, n + 4), n += 4 + A;
  }
  return m && (e.set(f, n), n += m), n;
}, $8 = function(e, n) {
  return e > 65535 || n > 4294967295 ? 98 : 22;
}, X8 = function(e, n, a, i, o, u) {
  (i > 65535 || u > 4294967295) && (It(e, n, 101075792), e[n + 4] = 44, e[n + 12] = e[n + 14] = 45, Aa(e, n + 24, i), Aa(e, n + 32, i), Aa(e, n + 40, o), Aa(e, n + 48, u), It(e, n + 56, 117853008), Aa(e, n + 64, n + a), e[n + 72] = 1, i = 65535, o = u = 4294967295, n += 76), It(e, n, 101010256), It(e, n + 8, i), It(e, n + 10, i), It(e, n + 12, o), It(e, n + 16, u);
};
function Q8(e, n) {
  n || (n = {});
  var a = /* @__PURE__ */ Object.create(null), i = [];
  Ob(e, "", a, n);
  var o = 0, u = 0;
  for (var c in a) {
    var f = a[c], d = f[0], m = f[1], g = m.level == 0 ? 0 : 8, b = fp(c), y = b.length, v = m.comment, p = v && fp(v), S = p ? p.length : 0, w = Db(m.extra);
    y > 65535 && Zt(11), S > 65535 && Zt(15);
    var T = g ? B8(d, m) : d, A = T.length, D = I8();
    D.p(d), i.push(Up(m, {
      size: d.length,
      crc: D.d(),
      c: T,
      f: b,
      m: p,
      u: y != c.length || p && v.length != S,
      o,
      compression: g
    }));
    var E = 30 + y + w + hp(d.length, A, -1) + A;
    u += E + 46 + y + w + hp(d.length, A, o) + S, o += E;
  }
  for (var N = new wt(u + $8(i.length, o)), k = o, M = u - o, P = 0; P < i.length; ++P) {
    var b = i[P];
    N.set(b.c, P1(N, b.o, b, b.f, b.u, b.c.length, -1)), o = P1(N, o, b, b.f, b.u, b.c.length, b.o, b.m);
  }
  return X8(N, o, 0, i.length, M, k), N;
}
function J8(e, n) {
  for (var a = /* @__PURE__ */ Object.create(null), i = e.length, o = i - 22; $n(e, o) != 101010256; --o)
    (o < 0 || i - o > 65558) && Zt(13);
  var u = yr(e, o + 8), c = $n(e, o + 16);
  if ($n(e, o - 20) == 117853008) {
    var f = Go(e, o - 12);
    $n(e, f) == 101075792 && (u = $n(e, f + 32), c = Go(e, f + 48));
  }
  if (!u)
    return a;
  for (var d = n && n.filter, m = n && n.filenameDecoder, g = 0; g < u; ++g) {
    var b = V8(e, c, m), y = b[0], v = b[1], p = b[2], S = b[3], w = b[4], T = b[5], A = b[6], D = b[7], E = q8(e, D);
    c = T, (c > i || E + p > i || y == 8 && S > p * 1032) && Zt(13), (!d || d({
      name: w,
      compression: y,
      mtime: v,
      attrs: A,
      size: p,
      originalSize: S
    })) && (y ? y == 8 ? a[w] = U8(e.subarray(E, E + p), { out: new wt(S) }) : Zt(14, "unknown compression type " + y) : a[w] = rl(e, E, E + p));
  }
  return a;
}
function Tc(e) {
  if (e.length === 0 || e.startsWith("/") || e.includes("\\") || e.includes("\0") || e.length >= 2 && e.charCodeAt(1) === 58) return !1;
  const n = e.split("/");
  for (const a of n)
    if (a === "" || a === "." || a === "..") return !1;
  return !0;
}
function B1(e) {
  if (!Tc(e))
    throw new Error(`Unsafe archive path "${e}" was rejected.`);
}
function cc(e) {
  return e instanceof Error ? e.message : String(e);
}
function K8(e) {
  if (e.length > oi)
    throw new Error(`CHARX archive exceeds the ${oi} byte limit.`);
  let n = 0, a = 0, i;
  try {
    i = J8(e, {
      filter: (v) => {
        if (v.name.endsWith("/")) return !1;
        if (B1(v.name), n += 1, n > T1)
          throw new Error(`CHARX archive has more than ${T1} entries.`);
        if (v.originalSize > Ta && v.name !== "card.json")
          throw new Error(`Archive entry "${v.name}" exceeds the per-asset size limit.`);
        if (v.name === "card.json" && v.originalSize > oi)
          throw new Error("card.json in the archive exceeds the size limit.");
        const p = Math.max(1, v.size);
        if (v.originalSize / p > d8 && v.originalSize > 1024 * 1024)
          throw new Error(`Archive entry "${v.name}" has a suspicious compression ratio.`);
        if (a += v.originalSize, a > oi)
          throw new Error("CHARX archive expands beyond the configured size limit.");
        return !0;
      }
    });
  } catch (v) {
    throw new Error(`Could not read CHARX archive: ${cc(v)}`);
  }
  const o = i["card.json"];
  if (!o) throw new Error('CHARX archive is missing the root "card.json" file.');
  let u;
  try {
    u = dp(o);
  } catch (v) {
    throw new Error(`Could not decode card.json as UTF-8: ${cc(v)}`);
  }
  const c = Mp(u), f = st(c.card), d = [...c.warnings], m = {}, g = /* @__PURE__ */ new Set(), b = f.data.assets ?? [];
  for (const v of b) {
    const p = ys(v.uri);
    if (p.kind === "embedded") {
      const S = v.uri.slice(10);
      if (!Tc(S)) {
        d.push(`Ignored unsafe embedded asset path in "${v.uri}".`);
        continue;
      }
      g.add(S);
      const w = i[S];
      if (!w) {
        d.push(`CHARX archive is missing embedded asset "${S}".`);
        continue;
      }
      if (w.length > Ta) {
        d.push(`Embedded asset "${S}" exceeds the per-asset size limit and was ignored.`);
        continue;
      }
      m[v.uri] = w;
    } else if (p.kind === "data")
      try {
        const S = _b(v.uri);
        m[v.uri] = S.bytes;
      } catch (S) {
        d.push(`Could not decode data URI asset "${v.name}": ${cc(S)}`);
      }
    else p.kind === "unsupported" && d.push(p.reason ?? `Unsupported asset URI "${v.uri}".`);
  }
  const y = {};
  for (const [v, p] of Object.entries(i))
    v !== "card.json" && (g.has(v) || v.startsWith("assets/") || (B1(v), y[v] = p));
  return { card: f, warnings: d, assetBytesByUri: m, extraFiles: y };
}
function W8(e, n, a = {}) {
  const i = st(e), o = [], u = {};
  for (const [f, d] of Object.entries(a.extraFiles ?? {}))
    if (!(f === "card.json" || f.startsWith("assets/"))) {
      if (!Tc(f)) {
        o.push(`Ignored unsafe extra archive path "${f}".`);
        continue;
      }
      if (d.length > Ta) {
        o.push(`Ignored oversized extra archive file "${f}".`);
        continue;
      }
      u[f] = d;
    }
  for (const f of i.data.assets ?? []) {
    const d = ys(f.uri);
    if (d.kind === "unsupported") {
      o.push(d.reason ?? `Unsupported asset URI "${f.uri}".`);
      continue;
    }
    if (d.kind !== "embedded") continue;
    const m = f.uri.slice(10);
    if (!Tc(m)) {
      o.push(`Ignored unsafe embedded asset path "${f.uri}".`);
      continue;
    }
    const g = n[f.uri];
    if (!g) {
      o.push(`No bytes available for embedded asset "${f.uri}"; it was not written to the archive.`);
      continue;
    }
    if (g.length > Ta) {
      o.push(`Asset "${f.uri}" exceeds the per-asset size limit and was not written.`);
      continue;
    }
    u[m] = g;
  }
  u["card.json"] = fp(Ip(i));
  let c;
  try {
    c = Q8(u, { level: 6 });
  } catch (f) {
    throw new Error(`Could not create CHARX archive: ${cc(f)}`);
  }
  if (c.length > oi)
    throw new Error(`Generated CHARX archive exceeds the ${oi} byte limit.`);
  return { bytes: c, warnings: o };
}
function eO(e) {
  const n = e.lastIndexOf(".");
  return n > 0 ? e.slice(0, n) : e;
}
async function tO(e) {
  const n = zp(e.name);
  if (n !== "json" && n !== "png" && n !== "charx")
    throw new Error("Unsupported card file type. Choose a .json, .png, or .charx file.");
  if (n === "json" && e.size > Nc) throw new Error("Card JSON file is too large.");
  if (n === "png" && e.size > uc) throw new Error("PNG file is too large.");
  if (n === "charx" && e.size > oi) throw new Error("CHARX file is too large.");
  const a = [];
  let i, o = {}, u = {};
  if (n === "json") {
    const c = await e.text(), f = m8(c);
    i = f.card, a.push(...f.warnings);
    const d = O1(i);
    i = d.card, a.push(...d.warnings);
    for (const m of d.assets)
      o[m.uri] = m.bytes;
  } else if (n === "png") {
    const c = new Uint8Array(await e.arrayBuffer()), f = S8(c);
    a.push(...f.warnings);
    const d = h8(f.card, c);
    i = d.card, o[d.asset.uri] = d.asset.bytes;
    const m = O1(i);
    i = m.card, a.push(...m.warnings);
    for (const g of m.assets)
      o[g.uri] = g.bytes;
  } else {
    const c = new Uint8Array(await e.arrayBuffer()), f = K8(c);
    i = f.card, a.push(...f.warnings), o = { ...f.assetBytesByUri }, u = { ...f.extraFiles };
  }
  return {
    card: i,
    warnings: a,
    assetBytesByUri: o,
    extraFiles: u,
    format: n,
    suggestedName: i.data.name.trim() || eO(e.name) || "Imported Card"
  };
}
function nO(e, n = Math.floor(Date.now() / 1e3)) {
  const a = a8(e, e.baseCard, n);
  return g8(a, n);
}
function rO(e) {
  const n = e.data.assets ?? [];
  return n.find((a) => a.type === "icon" && a.name === "main") ?? n.find((a) => a.type === "icon");
}
async function aO(e, n) {
  const a = [], i = rO(e);
  if (i) {
    const o = await n(i);
    if (o && bb(o.bytes)) return { bytes: o.bytes, warnings: a };
    o && a.push(`Icon asset "${i.name}" is not a PNG; using a placeholder image instead.`);
  }
  return a.push("No PNG icon asset was available; exported PNG uses a 1x1 placeholder image."), { bytes: C8(), warnings: a };
}
async function iO(e, n) {
  const a = {};
  for (const i of e.data.assets ?? []) {
    const o = await n(i);
    o && (a[i.uri] = o.bytes);
  }
  return a;
}
function sO(e) {
  const n = {}, a = [];
  for (const [i, o] of Object.entries(e.charxExtras ?? {}))
    try {
      n[i] = zc(o);
    } catch {
      a.push(`Could not decode preserved archive file "${i}".`);
    }
  return { extraFiles: n, warnings: a };
}
function oO(e, n) {
  return s8(e, n);
}
const kb = "charCreatorDrafts", lO = 1, gr = "drafts", yn = "assets", fs = "meta", U1 = "activeDraftId";
function fc(e, n) {
  return `${e}::${n}`;
}
function Ro(e) {
  return new Promise((n, a) => {
    e.onsuccess = () => n(e.result), e.onerror = () => a(e.error ?? new Error("IndexedDB request failed."));
  });
}
function ss(e) {
  return new Promise((n, a) => {
    e.oncomplete = () => n(), e.onerror = () => a(e.error ?? new Error("IndexedDB transaction failed.")), e.onabort = () => a(e.error ?? new Error("IndexedDB transaction was aborted."));
  });
}
function uO(e, n) {
  return new Promise((a, i) => {
    const o = e.open(n, lO);
    o.onupgradeneeded = () => {
      const u = o.result;
      u.objectStoreNames.contains(gr) || u.createObjectStore(gr, { keyPath: "id" }), u.objectStoreNames.contains(yn) || u.createObjectStore(yn, { keyPath: "key" }).createIndex("draftId", "draftId", { unique: !1 }), u.objectStoreNames.contains(fs) || u.createObjectStore(fs, { keyPath: "key" });
    }, o.onsuccess = () => a(o.result), o.onerror = () => i(o.error ?? new Error("Could not open draft database."));
  });
}
function cO(e) {
  const n = new Uint8Array(e.length);
  return n.set(e), n.buffer;
}
class Fp {
  db;
  constructor(n) {
    this.db = n;
  }
  static async open(n = indexedDB, a = kb) {
    const i = await uO(n, a);
    return new Fp(i);
  }
  close() {
    this.db.close();
  }
  async listDrafts() {
    const n = this.db.transaction(gr, "readonly");
    return (await Ro(n.objectStore(gr).getAll())).map((i) => ({
      id: i.id,
      name: i.name,
      createdAt: i.createdAt,
      updatedAt: i.updatedAt
    })).sort((i, o) => o.updatedAt - i.updatedAt);
  }
  async getDraft(n) {
    const a = this.db.transaction(gr, "readonly");
    return await Ro(
      a.objectStore(gr).get(n)
    ) ?? null;
  }
  async saveDraft(n) {
    const a = this.db.transaction(gr, "readwrite");
    a.objectStore(gr).put(n), await ss(a);
  }
  async deleteDraft(n) {
    const a = this.db.transaction([gr, yn], "readwrite");
    a.objectStore(gr).delete(n);
    const i = a.objectStore(yn), o = i.getAll(), u = ss(a);
    o.onsuccess = () => {
      for (const c of o.result)
        c.draftId === n && i.delete(c.key);
    }, await u;
  }
  async getActiveDraftId() {
    const n = this.db.transaction(fs, "readonly");
    return (await Ro(
      n.objectStore(fs).get(U1)
    ))?.value ?? null;
  }
  async setActiveDraftId(n) {
    const a = this.db.transaction(fs, "readwrite");
    a.objectStore(fs).put({ key: U1, value: n }), await ss(a);
  }
  async putAsset(n) {
    const a = this.db.transaction(yn, "readwrite");
    a.objectStore(yn).put(n), await ss(a);
  }
  async putAssetFromBytes(n, a, i, o) {
    const u = {
      key: fc(n, a.uri),
      draftId: n,
      uri: a.uri,
      type: a.type,
      name: a.name,
      ext: a.ext,
      mime: o,
      size: i.length,
      bytes: cO(i)
    };
    return await this.putAsset(u), u;
  }
  async getAsset(n, a) {
    const i = this.db.transaction(yn, "readonly");
    return await Ro(
      i.objectStore(yn).get(fc(n, a))
    ) ?? null;
  }
  async listAssets(n) {
    const a = this.db.transaction(yn, "readonly");
    return (await Ro(a.objectStore(yn).getAll())).filter((o) => o.draftId === n);
  }
  async deleteAsset(n, a) {
    const i = this.db.transaction(yn, "readwrite");
    i.objectStore(yn).delete(fc(n, a)), await ss(i);
  }
  async deleteAssetsExcept(n, a) {
    const i = new Set(a), o = this.db.transaction(yn, "readwrite"), u = o.objectStore(yn), c = u.getAll(), f = ss(o);
    c.onsuccess = () => {
      for (const d of c.result)
        d.draftId === n && !i.has(d.uri) && u.delete(d.key);
    }, await f;
  }
}
function fO(e = kb) {
  return typeof indexedDB > "u" ? null : Fp.open(indexedDB, e);
}
function Xo(e) {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? `${e}-${crypto.randomUUID()}` : `${e}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}
function dO(e) {
  const n = jp();
  if (!Et(e)) return n;
  for (const [a, i] of Object.entries(e)) {
    if (!Et(i)) continue;
    const u = n[a]?.label ?? a;
    n[a] = {
      value: typeof i.value == "string" ? i.value : "",
      prompt: typeof i.prompt == "string" ? i.prompt : "",
      label: typeof i.label == "string" && i.label.length > 0 ? i.label : u
    };
  }
  return n;
}
function hO(e) {
  const n = {};
  if (!Et(e)) return n;
  for (const [a, i] of Object.entries(e))
    Et(i) && (n[a] = {
      value: typeof i.value == "string" ? i.value : "",
      prompt: typeof i.prompt == "string" ? i.prompt : "",
      label: typeof i.label == "string" && i.label.length > 0 ? i.label : a
    });
  return n;
}
function pO(e) {
  const n = Rc();
  if (!Et(e)) return n;
  n.creator_notes = typeof e.creator_notes == "string" ? e.creator_notes : "", n.creator = typeof e.creator == "string" ? e.creator : "", n.character_version = typeof e.character_version == "string" ? e.character_version : "", n.nickname = typeof e.nickname == "string" ? e.nickname : "", n.system_prompt = typeof e.system_prompt == "string" ? e.system_prompt : "", n.post_history_instructions = typeof e.post_history_instructions == "string" ? e.post_history_instructions : "", n.tags = Array.isArray(e.tags) ? e.tags.filter((i) => typeof i == "string") : [], n.group_only_greetings = Array.isArray(e.group_only_greetings) ? e.group_only_greetings.filter((i) => typeof i == "string") : [], n.source = Array.isArray(e.source) ? e.source.filter((i) => typeof i == "string") : [];
  const a = {};
  if (Et(e.creator_notes_multilingual))
    for (const [i, o] of Object.entries(e.creator_notes_multilingual))
      typeof o == "string" && (a[i] = o);
  return n.creator_notes_multilingual = a, n;
}
function mO(e) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const a of e)
    Et(a) && (typeof a.type != "string" || typeof a.uri != "string" || typeof a.name != "string" || typeof a.ext != "string" || n.push(st(a)));
  return n;
}
function gO(e) {
  if (!Et(e)) return;
  const n = {};
  for (const [a, i] of Object.entries(e))
    typeof i == "string" && (n[a] = i);
  return Object.keys(n).length > 0 ? n : void 0;
}
function al() {
  return {
    selectedCharacterIndexes: [],
    selectedWorldNames: [],
    fields: jp(),
    draftFields: {},
    lastLoadedCharacterId: "",
    metadata: Rc(),
    assets: []
  };
}
function Qo(e) {
  const n = al();
  if (!Et(e)) return n;
  n.fields = dO(e.fields), n.draftFields = hO(e.draftFields), Array.isArray(e.selectedCharacterIndexes) && (n.selectedCharacterIndexes = e.selectedCharacterIndexes.filter(
    (i) => typeof i == "string"
  )), Array.isArray(e.selectedWorldNames) && (n.selectedWorldNames = e.selectedWorldNames.filter((i) => typeof i == "string")), typeof e.lastLoadedCharacterId == "string" && (n.lastLoadedCharacterId = e.lastLoadedCharacterId), Et(e.metadata) && (n.metadata = pO(e.metadata)), e.characterBook === null ? n.characterBook = null : Et(e.characterBook) && (n.characterBook = st(e.characterBook)), e.assets !== void 0 && (n.assets = mO(e.assets)), Et(e.baseCard) && (n.baseCard = st(e.baseCard));
  const a = gO(e.charxExtras);
  return a && (n.charxExtras = a), typeof e.id == "string" && (n.id = e.id), typeof e.name == "string" && (n.name = e.name), n;
}
class vO {
  tail = Promise.resolve();
  enqueue(n) {
    const a = this.tail.then(n, n);
    return this.tail = a.then(
      () => {
      },
      () => {
      }
    ), a;
  }
  wait() {
    return this.tail;
  }
}
function Jo(e, n, a, i, o) {
  return {
    id: n,
    name: a,
    createdAt: i,
    updatedAt: o,
    session: { ...e, id: n, name: a }
  };
}
function Mb(e, n, a) {
  const i = al(), o = yb(e.card), u = {};
  for (const [d, m] of Object.entries(e.extraFiles))
    u[d] = np(m);
  const c = e.suggestedName, f = {
    ...i,
    id: n,
    name: c,
    fields: o.fields,
    metadata: o.metadata,
    characterBook: o.characterBook,
    assets: o.assets,
    baseCard: o.baseCard,
    charxExtras: Object.keys(u).length > 0 ? u : void 0,
    lastLoadedCharacterId: ""
  };
  return {
    id: n,
    name: c,
    createdAt: a,
    updatedAt: a,
    session: f
  };
}
async function yO(e, n, a = Xo("draft"), i = Date.now()) {
  const o = Mb(n, a, i);
  await e.saveDraft(o);
  try {
    for (const u of o.session.assets ?? []) {
      const c = n.assetBytesByUri[u.uri];
      !c || ys(u.uri).kind === "unsupported" || await e.putAssetFromBytes(
        a,
        u,
        c,
        Rp(u.ext) || "application/octet-stream"
      );
    }
    await e.setActiveDraftId(a);
  } catch (u) {
    try {
      await e.deleteDraft(a);
    } catch {
    }
    throw u;
  }
  return { draft: o, list: await e.listDrafts() };
}
async function _O(e, n, a = Date.now(), i = Xo("draft")) {
  if ((await e.listDrafts()).length > 0) return null;
  const u = Qo(n), c = u.fields.name?.value?.trim() || "Default Draft", f = Jo(u, i, c, a, a);
  await e.saveDraft(f), await e.setActiveDraftId(i);
  const d = { ...f.session, id: f.id, name: f.name };
  return { draft: f, session: d, list: await e.listDrafts() };
}
async function bO(e, n, a = Date.now()) {
  let i = await e.listDrafts();
  if (i.length === 0) {
    const f = await n(), d = await _O(e, f, a);
    if (d)
      return {
        session: d.session,
        activeDraftId: d.draft.id,
        list: d.list,
        migrated: !0
      };
    i = await e.listDrafts();
  }
  const o = await e.getActiveDraftId(), u = i.find((f) => f.id === o) ?? i[0];
  return {
    session: (await jb(e, u.id)).session,
    activeDraftId: u.id,
    list: await e.listDrafts(),
    migrated: !1
  };
}
async function jb(e, n) {
  const a = await e.getDraft(n);
  if (!a) throw new Error("Draft not found.");
  const i = Qo(a.session);
  return i.id = n, i.name = a.name, await e.setActiveDraftId(n), { session: i, name: a.name };
}
async function SO(e, n, a, i = Date.now()) {
  const o = a.trim();
  if (!o) throw new Error("Draft name must not be empty.");
  const u = await e.getDraft(n);
  if (!u) throw new Error("Draft not found.");
  return u.name = o, u.updatedAt = i, u.session = { ...u.session, id: n, name: o }, await e.saveDraft(u), e.listDrafts();
}
async function xO(e, n, a = Xo("draft"), i = Date.now()) {
  const o = n.trim();
  if (!o) throw new Error("Draft name must not be empty.");
  const u = al(), c = Jo(u, a, o, i, i);
  return await e.saveDraft(c), await e.setActiveDraftId(a), { draft: c, list: await e.listDrafts() };
}
async function wO(e, n, a, i = Date.now()) {
  const o = a.filter((f) => f.id !== n);
  if (o.length === 0) throw new Error("At least one draft must remain.");
  await e.deleteDraft(n);
  const u = await e.getDraft(o[0].id) ?? Jo(al(), o[0].id, o[0].name, i, i), c = Qo(u.session);
  return c.id = o[0].id, c.name = o[0].name, await e.saveDraft({ ...u, updatedAt: i }), await e.setActiveDraftId(o[0].id), { nextDraft: u, session: c, list: await e.listDrafts() };
}
function Rb(e, n, a) {
  const i = e.trim(), o = n.trim();
  let u = a.trim().toLowerCase();
  if (u.startsWith(".") && (u = u.slice(1)), !i || !o || !u) throw new Error("Asset type, name, and extension are required.");
  return { type: i, name: o, ext: u };
}
async function EO(e, n, a, i) {
  const o = Rb(i.type, i.name, i.ext), u = Lp(a, o.type, o.name, o.ext), c = { ...o, uri: u };
  return e && n && await e.putAssetFromBytes(
    n,
    c,
    i.bytes,
    i.mime || Rp(o.ext) || "application/octet-stream"
  ), { assets: [...a, c], asset: c };
}
async function CO(e, n, a, i, o, u, c) {
  const f = zp(u) || i.ext, d = Lp(a, i.type, i.name, f, i.uri), m = { ...i, uri: d, ext: f };
  return e && n && (await e.putAssetFromBytes(
    n,
    m,
    o,
    c || Rp(f) || "application/octet-stream"
  ), d !== i.uri && await e.deleteAsset(n, i.uri)), {
    assets: a.map((g) => g.uri === i.uri ? m : g),
    asset: m
  };
}
async function AO(e, n, a, i, o) {
  const u = Rb(o.type, o.name, o.ext), c = ys(i.uri), d = c.kind === "embedded" || c.kind === "data" ? Lp(a, u.type, u.name, u.ext, i.uri) : i.uri, m = { ...i, ...u, uri: d };
  if (e && n) {
    const g = await e.getAsset(n, i.uri);
    g && d !== i.uri ? (await e.putAsset({
      ...g,
      key: fc(n, d),
      uri: d,
      type: u.type,
      name: u.name,
      ext: u.ext
    }), await e.deleteAsset(n, i.uri)) : g && await e.putAsset({ ...g, type: u.type, name: u.name, ext: u.ext });
  }
  return {
    assets: a.map((g) => g.uri === i.uri ? m : g),
    asset: m
  };
}
async function NO(e, n, a, i) {
  return e && n && await e.deleteAsset(n, i.uri), { assets: a.filter((o) => o.uri !== i.uri) };
}
class TO extends Error {
  status;
  constructor(n, a) {
    super(n), this.name = "CharacterImportError", this.status = a;
  }
}
function OO(e) {
  const n = new Uint8Array(new ArrayBuffer(e.length));
  return n.set(e), n;
}
async function DO(e, n) {
  const a = SillyTavern.getContext(), i = a.getRequestHeaders();
  Reflect.deleteProperty(i, "Content-Type");
  const o = new FormData(), u = `${fi(n, "character")}.png`, c = new Blob([OO(e)], { type: "image/png" });
  o.append("avatar", c, u), o.append("file_type", "png");
  const f = await fetch("/api/characters/import", {
    method: "POST",
    headers: i,
    body: o,
    cache: "no-cache"
  });
  if (!f.ok) {
    let d = f.statusText || `HTTP ${f.status}`;
    try {
      const m = await f.json();
      if (typeof m == "object" && m !== null && "message" in m) {
        const g = m.message;
        typeof g == "string" && g.length > 0 && (d = g);
      }
    } catch {
    }
    throw new TO(`Failed to import character card: ${d}`, f.status);
  }
  await a.getCharacters();
}
function F1(e) {
  if (typeof e != "number") return "Not set";
  const n = new Date(e * 1e3);
  return Number.isNaN(n.getTime()) ? "Not set" : n.toLocaleString();
}
const kO = ({ metadata: e, baseCard: n, onChange: a, onCompare: i }) => {
  const o = (d, m) => {
    a(hC(e, d, m));
  }, u = n?.data.source ?? e.source, c = n?.data.creation_date, f = n?.data.modification_date;
  return /* @__PURE__ */ x.jsxs("div", { className: "card tab-content active ccv3-metadata-panel", children: [
    /* @__PURE__ */ x.jsx("h3", { children: "Character Metadata" }),
    /* @__PURE__ */ x.jsx("p", { className: "subtle", children: "These fields are stored in the CCv3 card data. Source and dates are preserved from imports and are read-only." }),
    /* @__PURE__ */ x.jsxs("label", { children: [
      "Creator",
      /* @__PURE__ */ x.jsx(
        "input",
        {
          className: "text_pole",
          value: e.creator,
          onChange: (d) => o("creator", d.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ x.jsxs("label", { children: [
      "Character Version",
      /* @__PURE__ */ x.jsx(
        "input",
        {
          className: "text_pole",
          value: e.character_version,
          onChange: (d) => o("character_version", d.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ x.jsxs("label", { children: [
      "Nickname",
      /* @__PURE__ */ x.jsx(
        "input",
        {
          className: "text_pole",
          value: e.nickname,
          onChange: (d) => o("nickname", d.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ x.jsxs("label", { children: [
      "Tags (comma separated)",
      /* @__PURE__ */ x.jsx(
        "input",
        {
          className: "text_pole",
          value: e.tags.join(", "),
          onChange: (d) => o("tags", lC(d.target.value))
        }
      )
    ] }),
    /* @__PURE__ */ x.jsxs("label", { children: [
      "Creator Notes",
      /* @__PURE__ */ x.jsx(
        "textarea",
        {
          className: "text_pole",
          rows: 4,
          value: e.creator_notes,
          onChange: (d) => o("creator_notes", d.target.value)
        }
      )
    ] }),
    i && /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: () => i("creator_notes", "Creator Notes"), children: "Compare Creator Notes" }),
    /* @__PURE__ */ x.jsxs("label", { children: [
      "System Prompt",
      /* @__PURE__ */ x.jsx(
        "textarea",
        {
          className: "text_pole",
          rows: 4,
          value: e.system_prompt,
          onChange: (d) => o("system_prompt", d.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ x.jsxs("label", { children: [
      "Post-History Instructions",
      /* @__PURE__ */ x.jsx(
        "textarea",
        {
          className: "text_pole",
          rows: 4,
          value: e.post_history_instructions,
          onChange: (d) => o("post_history_instructions", d.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ x.jsxs("label", { children: [
      "Group Only Greetings (one per line)",
      /* @__PURE__ */ x.jsx(
        "textarea",
        {
          className: "text_pole",
          rows: 3,
          value: fC(e.group_only_greetings),
          onChange: (d) => o("group_only_greetings", dC(d.target.value.split(`
`)))
        }
      )
    ] }),
    /* @__PURE__ */ x.jsxs("label", { children: [
      'Multilingual Creator Notes (one "language=text" per line)',
      /* @__PURE__ */ x.jsx(
        "textarea",
        {
          className: "text_pole",
          rows: 3,
          value: cC(e.creator_notes_multilingual),
          onChange: (d) => o("creator_notes_multilingual", uC(d.target.value))
        }
      )
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "ccv3-readonly-field", children: [
      /* @__PURE__ */ x.jsx("strong", { children: "Source:" }),
      " ",
      u.length === 0 ? /* @__PURE__ */ x.jsx("span", { children: "None" }) : /* @__PURE__ */ x.jsx("ul", { children: u.map((d) => /* @__PURE__ */ x.jsx("li", { children: d }, d)) })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "ccv3-readonly-field", children: [
      /* @__PURE__ */ x.jsx("strong", { children: "Creation Date:" }),
      " ",
      F1(c)
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "ccv3-readonly-field", children: [
      /* @__PURE__ */ x.jsx("strong", { children: "Modification Date:" }),
      " ",
      F1(f)
    ] })
  ] });
}, MO = ({ book: e, worldNames: n, onAttach: a, onClear: i }) => {
  const [o, u] = J.useState(""), [c, f] = J.useState(!1), d = e?.entries ?? [], m = d.filter((b) => b.enabled).length, g = async () => {
    if (o) {
      f(!0);
      try {
        await a(o);
      } finally {
        f(!1);
      }
    }
  };
  return /* @__PURE__ */ x.jsxs("div", { className: "card ccv3-character-book-panel", children: [
    /* @__PURE__ */ x.jsx("h3", { children: "Character Book (Embedded Lorebook)" }),
    /* @__PURE__ */ x.jsx("p", { className: "subtle", children: "Attaching a SillyTavern World Info creates a one-way snapshot inside this card. Later edits to SillyTavern World Info are not synchronized back, and this card never modifies your World Info." }),
    e ? /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsxs("div", { children: [
        /* @__PURE__ */ x.jsx("strong", { children: "Name:" }),
        " ",
        e.name || "(unnamed)"
      ] }),
      /* @__PURE__ */ x.jsxs("div", { children: [
        /* @__PURE__ */ x.jsx("strong", { children: "Entries:" }),
        " ",
        d.length,
        " (",
        m,
        " enabled)"
      ] }),
      e.description && /* @__PURE__ */ x.jsxs("div", { children: [
        /* @__PURE__ */ x.jsx("strong", { children: "Description:" }),
        " ",
        e.description
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "ccv3-book-entry-list", children: d.map((b, y) => /* @__PURE__ */ x.jsxs("div", { className: "ccv3-book-entry", children: [
        /* @__PURE__ */ x.jsx("strong", { children: b.name || b.comment || `Entry ${y + 1}` }),
        " ",
        b.enabled ? "" : "(disabled)",
        /* @__PURE__ */ x.jsxs("div", { children: [
          "Keys: ",
          b.keys.length > 0 ? b.keys.join(", ") : "(none)",
          " | Insertion order:",
          " ",
          b.insertion_order
        ] }),
        /* @__PURE__ */ x.jsx("div", { className: "ccv3-book-entry-content", children: b.content })
      ] }, b.id ?? `${b.name ?? "entry"}-${y}`)) })
    ] }) : /* @__PURE__ */ x.jsx("div", { children: "No character book is attached to this card." }),
    /* @__PURE__ */ x.jsxs("div", { className: "ccv3-character-book-actions", children: [
      /* @__PURE__ */ x.jsxs(
        "select",
        {
          className: "text_pole",
          value: o,
          onChange: (b) => u(b.target.value),
          children: [
            /* @__PURE__ */ x.jsx("option", { value: "", children: "Select World Info..." }),
            n.map((b) => /* @__PURE__ */ x.jsx("option", { value: b, children: b }, b))
          ]
        }
      ),
      /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", disabled: !o || c, onClick: g, children: e ? "Replace Snapshot" : "Attach Snapshot" }),
      e && /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: i, children: "Clear Book" })
    ] })
  ] });
}, jO = ({ asset: e, resolvePreviewUrl: n }) => {
  const [a, i] = J.useState(null);
  if (J.useEffect(() => {
    let u = !0, c;
    return n(e).then((f) => {
      if (!u) {
        f?.revoke?.();
        return;
      }
      f ? (i(f.url), c = f.revoke) : i(null);
    }).catch(() => {
      u && i(null);
    }), () => {
      u = !1, c?.();
    };
  }, [e, n]), !a) return /* @__PURE__ */ x.jsx("div", { className: "ccv3-asset-preview-placeholder", children: "No preview" });
  const o = e.ext.toLowerCase();
  return o === "png" || o === "jpg" || o === "jpeg" || o === "webp" || o === "gif" ? /* @__PURE__ */ x.jsx("img", { className: "ccv3-asset-preview", src: a, alt: e.name }) : o === "mp3" || o === "wav" || o === "ogg" ? /* @__PURE__ */ x.jsx("audio", { controls: !0, src: a }) : o === "mp4" || o === "webm" ? /* @__PURE__ */ x.jsx("video", { className: "ccv3-asset-preview", controls: !0, src: a }) : /* @__PURE__ */ x.jsx("a", { href: a, target: "_blank", rel: "noreferrer", children: "Open asset" });
}, RO = ({ asset: e, resolvePreviewUrl: n, onReplace: a, onEdit: i, onRemove: o }) => {
  const [u, c] = J.useState(e.type), [f, d] = J.useState(e.name), [m, g] = J.useState(e.ext), [b, y] = J.useState(!1), v = J.useRef(null);
  J.useEffect(() => {
    c(e.type), d(e.name), g(e.ext);
  }, [e.type, e.name, e.ext]);
  const p = u !== e.type || f !== e.name || m !== e.ext, S = async (w) => {
    y(!0);
    try {
      await w();
    } finally {
      y(!1);
    }
  };
  return /* @__PURE__ */ x.jsxs("div", { className: "ccv3-asset-row", children: [
    /* @__PURE__ */ x.jsx(jO, { asset: e, resolvePreviewUrl: n }),
    /* @__PURE__ */ x.jsxs("div", { className: "ccv3-asset-fields", children: [
      /* @__PURE__ */ x.jsxs("label", { children: [
        "Type",
        /* @__PURE__ */ x.jsx("input", { className: "text_pole", value: u, onChange: (w) => c(w.target.value) })
      ] }),
      /* @__PURE__ */ x.jsxs("label", { children: [
        "Name",
        /* @__PURE__ */ x.jsx("input", { className: "text_pole", value: f, onChange: (w) => d(w.target.value) })
      ] }),
      /* @__PURE__ */ x.jsxs("label", { children: [
        "Ext",
        /* @__PURE__ */ x.jsx("input", { className: "text_pole", value: m, onChange: (w) => g(w.target.value) })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "ccv3-asset-uri", title: e.uri, children: e.uri }),
      /* @__PURE__ */ x.jsxs("div", { className: "ccv3-asset-actions", children: [
        /* @__PURE__ */ x.jsx(
          "button",
          {
            className: "menu_button",
            type: "button",
            disabled: !p || b,
            onClick: () => S(() => i(e, { ...e, type: u.trim(), name: f.trim(), ext: m.trim().toLowerCase() })),
            children: "Save Metadata"
          }
        ),
        /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", disabled: b, onClick: () => v.current?.click(), children: "Replace File" }),
        /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", disabled: b, onClick: () => S(() => o(e)), children: "Remove" })
      ] }),
      /* @__PURE__ */ x.jsx(
        "input",
        {
          ref: v,
          type: "file",
          style: { display: "none" },
          onChange: (w) => {
            const T = w.target.files?.[0];
            w.target.value = "", T && S(() => a(e, T));
          }
        }
      )
    ] })
  ] });
}, zO = ({
  assets: e,
  resolvePreviewUrl: n,
  onAdd: a,
  onReplace: i,
  onEdit: o,
  onRemove: u
}) => {
  const [c, f] = J.useState("icon"), [d, m] = J.useState("main"), [g, b] = J.useState(!1), y = J.useRef(null);
  return /* @__PURE__ */ x.jsxs("div", { className: "card tab-content active ccv3-asset-manager", children: [
    /* @__PURE__ */ x.jsx("h3", { children: "Character Assets" }),
    /* @__PURE__ */ x.jsx("p", { className: "subtle", children: "Assets are stored with the current draft. Embedded and data URI assets round-trip through CHARX exports." }),
    /* @__PURE__ */ x.jsxs("div", { className: "ccv3-asset-add", children: [
      /* @__PURE__ */ x.jsxs("label", { children: [
        "Type",
        /* @__PURE__ */ x.jsx(
          "input",
          {
            className: "text_pole",
            list: "ccv3-asset-types",
            value: c,
            onChange: (v) => f(v.target.value)
          }
        ),
        /* @__PURE__ */ x.jsxs("datalist", { id: "ccv3-asset-types", children: [
          /* @__PURE__ */ x.jsx("option", { value: "icon" }),
          /* @__PURE__ */ x.jsx("option", { value: "background" }),
          /* @__PURE__ */ x.jsx("option", { value: "user_icon" }),
          /* @__PURE__ */ x.jsx("option", { value: "emotion" })
        ] })
      ] }),
      /* @__PURE__ */ x.jsxs("label", { children: [
        "Name",
        /* @__PURE__ */ x.jsx("input", { className: "text_pole", value: d, onChange: (v) => m(v.target.value) })
      ] }),
      /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", disabled: g, onClick: () => y.current?.click(), children: "Add Asset" }),
      /* @__PURE__ */ x.jsx(
        "input",
        {
          ref: y,
          type: "file",
          style: { display: "none" },
          onChange: (v) => {
            const p = v.target.files?.[0];
            v.target.value = "", p && (b(!0), a(p, c.trim() || "icon", d.trim() || "asset").finally(() => b(!1)));
          }
        }
      )
    ] }),
    e.length === 0 && /* @__PURE__ */ x.jsx("div", { children: "No assets are attached to this card." }),
    e.map((v) => /* @__PURE__ */ x.jsx(
      RO,
      {
        asset: v,
        resolvePreviewUrl: n,
        onReplace: i,
        onEdit: o,
        onRemove: u
      },
      v.uri
    ))
  ] });
}, LO = ({ drafts: e, activeDraftId: n, onSelect: a, onCreate: i, onRename: o, onDelete: u }) => /* @__PURE__ */ x.jsxs("div", { className: "ccv3-draft-bar", children: [
  /* @__PURE__ */ x.jsxs("label", { children: [
    "Draft",
    /* @__PURE__ */ x.jsx(
      "select",
      {
        className: "text_pole",
        value: n,
        onChange: (c) => a(c.target.value),
        children: e.map((c) => /* @__PURE__ */ x.jsx("option", { value: c.id, children: c.name }, c.id))
      }
    )
  ] }),
  /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: i, children: "New Draft" }),
  /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: o, disabled: !n, children: "Rename" }),
  /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: u, disabled: e.length <= 1, children: "Delete" })
] }), IO = ({
  v2Backfill: e,
  onV2BackfillChange: n,
  onImportCard: a,
  onExportJson: i,
  onExportPng: o,
  onExportCharx: u,
  warnings: c
}) => /* @__PURE__ */ x.jsxs("div", { className: "card tab-content active ccv3-export-panel", children: [
  /* @__PURE__ */ x.jsx("h3", { children: "CCv3 Card Import / Export" }),
  /* @__PURE__ */ x.jsx("p", { className: "subtle", children: "JSON exports the complete CCv3 card. PNG embeds the card in a CCv3 tEXt chunk and keeps image chunks unchanged. CHARX packages card.json with embedded assets. Auto-filled defaults and issues are reported as warnings." }),
  /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
    /* @__PURE__ */ x.jsx(
      "input",
      {
        type: "checkbox",
        checked: e,
        onChange: (f) => n(f.target.checked)
      }
    ),
    " ",
    'Include legacy CCv2 "chara" chunk in PNG exports'
  ] }),
  /* @__PURE__ */ x.jsxs("div", { className: "ccv3-export-actions", children: [
    /* @__PURE__ */ x.jsx(
      "button",
      {
        className: "menu_button",
        type: "button",
        onClick: a,
        title: "Import a CCv3 JSON, PNG, or CHARX file as a new draft",
        children: "Import Card"
      }
    ),
    /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: i, children: "Export JSON" }),
    /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: o, children: "Export PNG" }),
    /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: u, children: "Export CHARX" })
  ] }),
  c.length > 0 && /* @__PURE__ */ x.jsxs("div", { className: "ccv3-export-warnings", children: [
    /* @__PURE__ */ x.jsx("h4", { children: "Warnings" }),
    /* @__PURE__ */ x.jsx("ul", { children: c.map((f, d) => /* @__PURE__ */ x.jsx("li", { children: f }, `${d}-${f}`)) })
  ] })
] }), Jt = SillyTavern.getContext(), rc = () => {
  const e = al();
  return e.selectedCharacterIndexes = an ? [String(an)] : [], e;
}, Nh = (e, n, a) => {
  const i = new Uint8Array(new ArrayBuffer(e.length));
  i.set(e);
  const o = new Blob([i], { type: a }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = n, c.click(), URL.revokeObjectURL(u);
}, PO = 900, H1 = {
  connection: !0,
  context: !0,
  generation: !1,
  instructions: !1
}, BO = {
  connection: !1,
  context: !1,
  generation: !1,
  instructions: !1
}, UO = {
  name: { label: Gr.name, rows: 1, large: !1, promptEnabled: !1 },
  description: { label: Gr.description, rows: 5, large: !0, promptEnabled: !0 },
  personality: { label: Gr.personality, rows: 4, large: !0, promptEnabled: !0 },
  scenario: { label: Gr.scenario, rows: 3, large: !0, promptEnabled: !0 },
  first_mes: { label: Gr.first_mes, rows: 3, large: !0, promptEnabled: !0 },
  mes_example: { label: Gr.mes_example, rows: 6, large: !0, promptEnabled: !0 }
}, FO = () => {
  const e = z_(), { containerRef: n, isNarrow: a } = t3(PO), [i, o] = J.useState(H1), u = J.useRef(a), c = Gt.getSettings(), [f, d] = J.useState(rc()), [m, g] = J.useState([]), [b, y] = J.useState(!0), [v, p] = J.useState("core"), [S, w] = J.useState([]), [T, A] = J.useState(""), [D, E] = J.useState(!1), [N, k] = J.useState([]), M = J.useRef(null), P = J.useRef([]), Q = J.useRef(new vO()), [L, G] = J.useState([]), [X, de] = J.useState([]), [le, pe] = J.useState(null), [B, ne] = J.useState(null), [he, _e] = J.useState(!1), [z, W] = J.useState(null);
  J.useEffect(() => {
    u.current !== a && (u.current = a, o(a ? BO : H1));
  }, [a]);
  const se = (j) => (q) => {
    const F = q.currentTarget.open;
    o((K) => K[j] === F ? K : { ...K, [j]: F });
  }, ie = J.useCallback((j) => {
    P.current = j, w(j);
  }, []), oe = J.useCallback((j) => {
    if (j.lastLoadedCharacterId) {
      const q = Jt.characters.find(
        (F) => F.avatar === j.lastLoadedCharacterId
      );
      q && pe(q);
    }
  }, []);
  J.useEffect(() => {
    (async () => {
      y(!0), G(Jt.characters), de(Ay);
      let q = null, F = rc(), K = "", ue = [];
      try {
        const Ae = fO();
        if (q = Ae ? await Ae : null, q) {
          M.current = q;
          const Ye = await bO(q, async () => (await wh()).value);
          F = Ye.session, K = Ye.activeDraftId, ue = Ye.list;
        } else {
          const Ye = await wh();
          F = Qo(Ye.value);
        }
      } catch (Ae) {
        console.warn("Failed to initialize draft storage:", Ae);
        const Ye = await wh();
        F = Qo(Ye.value), q = null, M.current = null;
      }
      ie(ue), A(K), oe(F), d(F), y(!1);
    })();
  }, [ie, oe]), J.useEffect(() => {
    if (b) return;
    const j = M.current;
    if (!j || !T) {
      qT(f).then((ue) => {
        ue.persisted || (console.warn("Failed to save Character Creator session:", ue.error), fe("warning", "Character Creator session could not be saved. Browser storage may be full."));
      });
      return;
    }
    const q = P.current.find((ue) => ue.id === T), F = Date.now(), K = Jo(
      f,
      T,
      q?.name ?? (f.fields.name?.value?.trim() || "Untitled Draft"),
      q?.createdAt ?? F,
      F
    );
    Q.current.enqueue(async () => {
      try {
        await j.saveDraft(K);
      } catch (ue) {
        console.warn("Failed to save Character Creator draft:", ue), fe("warning", "Character Creator draft could not be saved. Browser storage may be full.");
      }
    });
  }, [f, T, b]);
  const me = (j, q) => {
    Gt.getSettings()[j] = q, Gt.saveSettings(), e();
  }, Y = (j, q) => {
    Gt.getSettings().contextToSend[j] = q, Gt.saveSettings(), e();
  }, ge = J.useCallback(
    (j, q, F, K) => {
      d((ue) => {
        const Ae = K ? "draftFields" : "fields", Ye = { ...ue[Ae] };
        return Ye[j] || (Ye[j] = { value: "", prompt: "", label: j }), Ye[j][F] = q, { ...ue, [Ae]: Ye };
      });
    },
    []
  ), ve = J.useMemo(
    () => Object.keys(f.fields).filter((j) => j.startsWith("alternate_greetings_")).sort((j, q) => parseInt(j.split("_")[2]) - parseInt(q.split("_")[2])).map((j) => f.fields[j]),
    [f.fields]
  ), Le = J.useCallback((j) => {
    d((q) => {
      const F = { ...q.fields };
      return Object.keys(F).forEach((K) => {
        K.startsWith("alternate_greetings_") && delete F[K];
      }), j.forEach((K, ue) => {
        const Ae = `alternate_greetings_${ue + 1}`;
        F[Ae] = { ...K, label: `Alternate Greeting ${ue + 1}` };
      }), { ...q, fields: F };
    });
  }, []), Xe = J.useCallback(
    (j, q) => {
      ge(j, "", "value", q);
    },
    [ge]
  ), Me = J.useCallback(
    async (j) => {
      await Jt.Popup.show.confirm(
        "Delete Draft Field",
        `Are you sure you want to delete "${f.draftFields[j].label}"?`
      ) && d((F) => {
        const K = { ...F.draftFields };
        return delete K[j], { ...F, draftFields: K };
      });
    },
    [f.draftFields]
  ), ot = J.useCallback(async () => {
    const j = await Jt.Popup.show.input("Enter Draft Field Name", "");
    if (!j?.trim()) return;
    const q = qh(j.trim());
    if (!q) return fe("error", "Invalid field name.");
    if (f.draftFields[q] || br.includes(q))
      return fe("warning", "Field name already exists.");
    d((F) => ({
      ...F,
      draftFields: { ...F.draftFields, [q]: { value: "", prompt: "", label: j } }
    })), p("draft");
  }, [f.draftFields]), Wt = (j) => {
    W({ type: "field", fieldId: j }), _e(!0);
  }, _t = () => {
    W({ type: "global" }), _e(!0);
  }, Bt = (j) => {
    d((q) => ({
      ...q,
      fields: { ...q.fields, ...j.fields },
      draftFields: { ...q.draftFields, ...j.draftFields }
    })), fe("success", "Changes from revise session applied."), _e(!1);
  }, Pe = J.useCallback(
    async (j, q) => {
      if (!c.profileId) return fe("warning", "Please select a connection profile.");
      g((F) => [...F, j]);
      try {
        const F = Jt.extensionSettings.connectionManager?.profiles?.find(
          (Ct) => Ct.id === c.profileId
        );
        if (!F) throw new Error("Connection profile not found.");
        const K = {
          presetName: F?.preset,
          contextName: F?.context,
          instructName: F?.instruct,
          targetCharacterId: an,
          ignoreCharacterFields: !0,
          ignoreWorldInfo: !0,
          ignoreAuthorNote: !0,
          maxContext: c.maxContextType === "custom" ? c.maxContextValue : c.maxContextType === "profile" ? "preset" : "active",
          includeNames: !!or
        }, ue = c.contextToSend.messages;
        switch (ue.type) {
          case "none":
            K.messageIndexesBetween = { start: -1, end: -1 };
            break;
          case "first":
            K.messageIndexesBetween = { start: 0, end: ue.first ?? 10 };
            break;
          case "last":
            const Ct = Jt.chat?.length ?? 0, sn = ue.last ?? 10;
            K.messageIndexesBetween = {
              end: Math.max(0, Ct - 1),
              start: Math.max(0, Ct - sn)
            };
            break;
          case "range":
            K.messageIndexesBetween = {
              start: ue.range?.start ?? 0,
              end: ue.range?.end ?? 10
            };
            break;
          case "all":
          default:
            break;
        }
        an === void 0 && !or && (K.messageIndexesBetween = { start: -1, end: -1 });
        const Ae = {};
        await Promise.all(
          Ay.filter((Ct) => !Ae[Ct]).map(async (Ct) => {
            const sn = await Jt.loadWorldInfo(Ct);
            sn && (Ae[Ct] = ep(sn, { includeDisabled: !0 }));
          })
        );
        const Ye = structuredClone(c.prompts);
        c.contextToSend.stDescription || delete Ye.stDescription, (!c.contextToSend.charCard || f.selectedCharacterIndexes.length === 0) && delete Ye.charDefinitions, (!c.contextToSend.worldInfo || f.selectedWorldNames.length === 0) && delete Ye.lorebookDefinitions, c.contextToSend.existingFields || delete Ye.existingFieldDefinitions, c.contextToSend.persona || delete Ye.personaDescription, delete Ye.worldInfoCharDefinition;
        const ws = await ZC({
          profileId: c.profileId,
          userPrompt: c.promptPresets[c.promptPreset].content,
          buildPromptOptions: K,
          continueFrom: q,
          session: f,
          allCharacters: L,
          entriesGroupByWorldName: Ae,
          promptSettings: Ye,
          formatDescription: { content: c.prompts[`${c.outputFormat}Format`].content },
          mainContextList: c.mainContextTemplatePresets[c.mainContextTemplatePreset].prompts.filter(
            (Ct) => Ct.enabled
          ),
          includeUserMacro: c.contextToSend.persona,
          maxResponseToken: c.maxResponseToken,
          targetField: j,
          outputFormat: c.outputFormat
        }), Jr = j.startsWith("alternate_greetings_"), Es = !Jr && !br.includes(j);
        if (Jr) {
          const Ct = parseInt(j.split("_")[2]) - 1, sn = [...ve];
          sn[Ct] && (sn[Ct].value = ws), Le(sn);
        } else
          ge(j, ws, "value", Es);
      } catch (F) {
        console.error(F), fe("error", F.message || String(F));
      } finally {
        g((F) => F.filter((K) => K !== j));
      }
    },
    [f, c, L, ve, ge, Le]
  ), Qe = J.useCallback(async () => {
    await Jt.Popup.show.confirm("Reset Fields", "This will clear all fields. Are you sure?") && (d(rc()), pe(null));
  }, []), Ve = J.useCallback(
    (j) => {
      if (!le) return fe("warning", "Please load a character to compare against.");
      let q, F, K;
      typeof j == "number" ? (q = ve[j]?.value ?? "", F = le.data?.alternate_greetings?.[j] ?? "", K = `Alternate Greeting ${j + 1}`) : (q = f.fields[j]?.value ?? "", F = le[j] ?? le.data?.[j] ?? "", K = Gr[j]), ne({ original: F, current: q, fieldName: K });
    },
    [le, f.fields, ve]
  ), et = J.useCallback(
    (j, q) => {
      if (!le) return fe("warning", "Please load a character to compare against.");
      const K = tp(le).card.data[j], ue = typeof K == "string" ? K : "";
      let Ae = "";
      j === "creator_notes" && (Ae = f.metadata?.creator_notes ?? ""), j === "system_prompt" && (Ae = f.metadata?.system_prompt ?? ""), j === "post_history_instructions" && (Ae = f.metadata?.post_history_instructions ?? ""), j === "creator" && (Ae = f.metadata?.creator ?? ""), j === "character_version" && (Ae = f.metadata?.character_version ?? ""), ne({ original: ue, current: Ae, fieldName: q });
    },
    [le, f.metadata]
  ), be = J.useCallback(
    async (j) => {
      const q = L[parseInt(j)];
      if (!(!q || br.some((K) => f.fields[K].value.trim() !== "") && !await Jt.Popup.show.confirm("Load Character", "Overwrite current fields?")))
        try {
          const K = tp(q).card, ue = yb(K);
          pe(q), d((Ae) => ({
            ...Ae,
            fields: ue.fields,
            metadata: ue.metadata,
            characterBook: ue.characterBook,
            assets: ue.assets,
            baseCard: ue.baseCard,
            lastLoadedCharacterId: q.avatar
          })), fe("success", "Character loaded from SillyTavern.");
        } catch (K) {
          const ue = K instanceof Error ? K.message : String(K);
          fe("error", `Failed to load character: ${ue}`);
        }
    },
    [L, f.fields]
  ), Se = J.useCallback(async () => {
    if (or) {
      fe("warning", "Cannot load the current character while a group chat is open.");
      return;
    }
    if (an === void 0) {
      fe("warning", "No character chat is currently open.");
      return;
    }
    await be(String(an));
  }, [be]), Be = () => nO(f), qe = async (j) => {
    const q = M.current;
    if (!q || !T) return null;
    const F = await q.getAsset(T, j.uri);
    return F ? { bytes: new Uint8Array(F.bytes), mime: F.mime } : null;
  }, tt = (j) => aO(j, qe), cr = async () => {
    if (!f.fields.name.value) return fe("warning", "Please provide a character name.");
    if (await Jt.Popup.show.confirm("Save as New Character", "Are you sure?"))
      try {
        const { card: q, warnings: F } = Be(), K = await tt(q), ue = j1(K.bytes, q, { v2Backfill: !1 });
        await DO(ue, q.data.name), k([...F, ...K.warnings]), fe("success", `Character "${q.data.name}" imported into SillyTavern.`);
      } catch (q) {
        const F = q instanceof Error ? q.message : String(q);
        fe("error", `Failed to create character: ${F}`);
      }
  }, Kn = async () => {
    if (!le) return fe("warning", "Please load a character to override.");
    if (await Jt.Popup.show.confirm(
      "Override Character",
      `Override "${le.name}"? This cannot be undone. Full CCv3-only data should be exported as JSON/PNG/CHARX.`
    ))
      try {
        const { card: q, warnings: F } = Be(), K = oO(le, q);
        await Ex(K, !0), pe(K), k(F), fe("success", `Character "${K.name}" updated! Use CCv3 Export for full-fidelity assets/CHARX data.`);
      } catch (q) {
        const F = q instanceof Error ? q.message : String(q);
        fe("error", `Failed to override character: ${F}`);
      }
  }, mt = () => {
    try {
      const { card: j, warnings: q } = Be();
      Nh(
        new TextEncoder().encode(Ip(j)),
        `${fi(j.data.name, "character")}.json`,
        "application/json"
      ), k(q), q.forEach((F) => fe("warning", F)), fe("success", "CCv3 JSON exported.");
    } catch (j) {
      const q = j instanceof Error ? j.message : String(j);
      fe("error", `JSON export failed: ${q}`);
    }
  }, Ln = async () => {
    try {
      const { card: j, warnings: q } = Be(), F = await tt(j), K = j1(F.bytes, j, { v2Backfill: D });
      Nh(K, `${fi(j.data.name, "character")}.png`, "image/png");
      const ue = [...q, ...F.warnings];
      k(ue), ue.forEach((Ae) => fe("warning", Ae)), fe("success", "CCv3 PNG exported.");
    } catch (j) {
      const q = j instanceof Error ? j.message : String(j);
      fe("error", `PNG export failed: ${q}`);
    }
  }, Vt = async () => {
    try {
      const { card: j, warnings: q } = Be(), F = await iO(j, qe), K = sO(f);
      q.push(...K.warnings);
      const ue = W8(j, F, { extraFiles: K.extraFiles });
      Nh(ue.bytes, `${fi(j.data.name, "character")}.charx`, "application/zip");
      const Ae = [...q, ...ue.warnings];
      k(Ae), Ae.forEach((Ye) => fe("warning", Ye)), fe("success", "CCv3 CHARX exported.");
    } catch (j) {
      const q = j instanceof Error ? j.message : String(j);
      fe("error", `CHARX export failed: ${q}`);
    }
  }, cn = () => {
    const j = document.createElement("input");
    j.type = "file", j.accept = ".json,.png,.charx", j.onchange = async () => {
      const q = j.files?.[0];
      if (q)
        try {
          const F = await tO(q), K = M.current, ue = K ? (await yO(K, F)).draft : Mb(F, Xo("draft"), Date.now());
          K && ie(await K.listDrafts()), A(ue.id), d(ue.session), pe(null), k(F.warnings), fe("success", `Imported "${ue.name}" as a new draft.`), F.warnings.forEach((Ae) => fe("warning", Ae));
        } catch (F) {
          const K = F instanceof Error ? F.message : String(F);
          fe("error", `Import failed: ${K}`);
        }
    }, j.click();
  }, Er = J.useCallback((j) => {
    d((q) => ({ ...q, metadata: j }));
  }, []), Cr = async (j) => {
    try {
      const q = await Jt.loadWorldInfo(j), F = ep(q, { includeDisabled: !0 }), K = u8(F, { name: j });
      d((ue) => ({ ...ue, characterBook: K })), fe("success", `Attached a snapshot of "${j}" (${K.entries.length} entries).`);
    } catch (q) {
      const F = q instanceof Error ? q.message : String(q);
      fe("error", `Failed to attach World Info: ${F}`);
    }
  }, Wn = J.useCallback(() => {
    d((j) => ({ ...j, characterBook: null }));
  }, []), In = J.useCallback(
    async (j) => {
      const q = ys(j.uri);
      if (q.kind === "https") return { url: j.uri };
      if (q.kind === "unsupported") return null;
      const F = M.current;
      if (!F || !T) return null;
      const K = await F.getAsset(T, j.uri);
      if (!K) return null;
      const ue = URL.createObjectURL(new Blob([K.bytes], { type: K.mime }));
      return { url: ue, revoke: () => URL.revokeObjectURL(ue) };
    },
    [T]
  ), fn = async (j, q, F) => {
    try {
      if (j.size > Ta) throw new Error("Asset file exceeds the size limit.");
      const K = zp(j.name) || "bin", ue = new Uint8Array(await j.arrayBuffer()), Ae = await EO(M.current, T || null, f.assets ?? [], {
        type: q,
        name: F,
        ext: K,
        bytes: ue,
        mime: j.type
      });
      d((Ye) => ({ ...Ye, assets: [...Ye.assets ?? [], Ae.asset] })), fe("success", `Added asset "${Ae.asset.name}.${Ae.asset.ext}".`);
    } catch (K) {
      const ue = K instanceof Error ? K.message : String(K);
      fe("error", `Failed to add asset: ${ue}`);
    }
  }, Yt = async (j, q) => {
    try {
      if (q.size > Ta) throw new Error("Asset file exceeds the size limit.");
      const F = new Uint8Array(await q.arrayBuffer()), K = await CO(
        M.current,
        T || null,
        f.assets ?? [],
        j,
        F,
        q.name,
        q.type
      );
      d((ue) => ({
        ...ue,
        assets: (ue.assets ?? []).map((Ae) => Ae.uri === j.uri ? K.asset : Ae)
      })), fe("success", `Replaced asset "${j.name}".`);
    } catch (F) {
      const K = F instanceof Error ? F.message : String(F);
      fe("error", `Failed to replace asset: ${K}`);
    }
  }, en = async (j, q) => {
    try {
      const F = await AO(
        M.current,
        T || null,
        f.assets ?? [],
        j,
        q
      );
      d((K) => ({
        ...K,
        assets: (K.assets ?? []).map((ue) => ue.uri === j.uri ? F.asset : ue)
      })), fe("success", `Updated asset "${F.asset.name}.${F.asset.ext}".`);
    } catch (F) {
      const K = F instanceof Error ? F.message : String(F);
      fe("error", `Failed to update asset: ${K}`);
    }
  }, gi = async (j) => {
    if (await Jt.Popup.show.confirm(
      "Remove Asset",
      `Remove asset "${j.name}.${j.ext}" from this draft?`
    ))
      try {
        await NO(M.current, T || null, f.assets ?? [], j), d((F) => ({ ...F, assets: (F.assets ?? []).filter((K) => K.uri !== j.uri) })), fe("success", "Asset removed.");
      } catch (F) {
        const K = F instanceof Error ? F.message : String(F);
        fe("error", `Failed to remove asset: ${K}`);
      }
  }, Qr = async () => {
    const j = await Jt.Popup.show.input("New Draft Name", "New Draft");
    if (!j?.trim()) return;
    const q = Xo("draft"), F = Date.now(), K = rc();
    K.id = q, K.name = j.trim();
    const ue = M.current;
    let Ae = Jo(K, q, j.trim(), F, F);
    if (ue) {
      const Ye = await xO(ue, j.trim(), q, F);
      Ae = { ...Ye.draft, session: { ...Ye.draft.session, selectedCharacterIndexes: K.selectedCharacterIndexes } }, await ue.saveDraft(Ae), ie(Ye.list);
    } else
      ie([...P.current, { id: q, name: Ae.name, createdAt: F, updatedAt: F }]);
    A(q), d(Ae.session), pe(null), k([]), fe("success", `Created draft "${Ae.name}".`);
  }, il = async (j) => {
    if (!j || j === T) return;
    const q = M.current;
    if (q)
      try {
        const F = await Q.current.enqueue(() => jb(q, j));
        A(j), d(F.session), pe(null), oe(F.session), k([]), fe("success", `Switched to draft "${F.name}".`);
      } catch (F) {
        const K = F instanceof Error ? F.message : String(F);
        fe("error", `Failed to switch draft: ${K}`);
      }
  }, _s = async () => {
    if (!T) return;
    const j = P.current.find((K) => K.id === T)?.name ?? "", q = await Jt.Popup.show.input("Rename Draft", j);
    if (!q?.trim()) return;
    const F = M.current;
    if (F) {
      const K = await Q.current.enqueue(() => SO(F, T, q.trim()));
      ie(K);
    } else
      ie(
        P.current.map((K) => K.id === T ? { ...K, name: q.trim() } : K)
      );
    d((K) => ({ ...K, name: q.trim() })), fe("success", `Renamed draft to "${q.trim()}".`);
  }, ja = async () => {
    if (!T) return;
    const j = P.current.find((ue) => ue.id === T);
    if (!j || P.current.length <= 1 || !await Jt.Popup.show.confirm(
      "Delete Draft",
      `Delete draft "${j.name}" and its stored assets? This cannot be undone.`
    )) return;
    const F = M.current, K = P.current.filter((ue) => ue.id !== T);
    try {
      if (F) {
        const ue = await Q.current.enqueue(
          () => wO(F, T, P.current)
        );
        ie(ue.list), A(ue.nextDraft.id), d(ue.session), pe(null), oe(ue.session);
      } else
        await Q.current.wait(), ie(K), A(K[0].id);
      k([]), fe("success", `Deleted draft "${j.name}".`);
    } catch (ue) {
      const Ae = ue instanceof Error ? ue.message : String(ue);
      fe("error", `Failed to delete draft: ${Ae}`);
    }
  }, Pc = () => {
    const j = JSON.stringify({ draftFields: f.draftFields, version: M_ }, null, 2), q = new Blob([j], { type: "application/json" }), F = document.createElement("a");
    F.href = URL.createObjectURL(q), F.download = `crec-draft-fields-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, F.click(), URL.revokeObjectURL(F.href);
  }, sl = () => {
    const j = document.createElement("input");
    j.type = "file", j.accept = ".json", j.onchange = async () => {
      const q = j.files?.[0];
      if (q)
        try {
          const F = await q.text(), K = JSON.parse(F);
          if (!K.draftFields) throw new Error("Invalid file format.");
          (Object.keys(f.draftFields).length > 0 ? await Jt.Popup.show.confirm(
            "Import Drafts",
            "This will replace current draft fields. Continue?"
          ) : !0) && (d((Ae) => ({ ...Ae, draftFields: K.draftFields })), fe("success", "Draft fields imported."));
        } catch (F) {
          fe("error", `Import failed: ${F.message}`);
        }
    }, j.click();
  }, bs = J.useMemo(
    () => L.map((j, q) => ({ value: String(q), label: j.name })),
    [L]
  ), Ss = J.useMemo(
    () => X.map((j) => ({ value: j, label: j })),
    [X]
  ), xs = J.useMemo(
    () => $T(X, f.selectedWorldNames),
    [X, f.selectedWorldNames]
  ), ol = J.useMemo(
    () => Object.keys(c.promptPresets).map((j) => ({ value: j, label: j })),
    [c.promptPresets]
  ), Bc = J.useMemo(
    () => Object.keys(c.mainContextTemplatePresets).map((j) => ({ value: j, label: j })),
    [c.mainContextTemplatePresets]
  );
  return b ? /* @__PURE__ */ x.jsx("div", { children: "Loading..." }) : /* @__PURE__ */ x.jsxs("div", { id: "charCreatorPopup", ref: n, children: [
    /* @__PURE__ */ x.jsxs("div", { className: "popup-top-bar", children: [
      /* @__PURE__ */ x.jsx("h2", { children: "Character Creator" }),
      /* @__PURE__ */ x.jsxs("div", { className: "character-field-actions", children: [
        /* @__PURE__ */ x.jsxs("div", { className: "action-group", children: [
          /* @__PURE__ */ x.jsx(
            we,
            {
              onClick: Se,
              title: "Load the character from the currently open chat",
              disabled: !!or || an === void 0,
              children: "Current Char"
            }
          ),
          /* @__PURE__ */ x.jsx("div", { className: "character-load-dropdown", title: "Load Character Data", children: /* @__PURE__ */ x.jsx(
            Ju,
            {
              items: bs,
              value: le ? [String(L.indexOf(le))] : [],
              onChange: (j) => be(j[0]),
              multiple: !1,
              enableSearch: !0,
              placeholder: "Load Character..."
            }
          ) })
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "action-group", children: [
          /* @__PURE__ */ x.jsx(we, { onClick: cr, children: "Save as New" }),
          /* @__PURE__ */ x.jsx(we, { onClick: Kn, disabled: !le, children: "Override Char" }),
          c.showSaveAsWorldInfoEntry.show && /* @__PURE__ */ x.jsx(
            Ju,
            {
              items: Ss,
              placeholder: "Save as WI Entry",
              closeOnSelect: !0,
              value: [],
              onChange: (j) => {
              },
              onBeforeSelection: async (j, q) => {
                if (!f.fields.name.value)
                  return fe("warning", "Please enter a name first."), !1;
                const F = q[0], ue = _n.compile(c.prompts.worldInfoCharDefinition.content)({
                  character: YT(f.fields, ve)
                }), Ae = {
                  uid: -1,
                  key: [f.fields.name.value],
                  content: ue,
                  comment: f.fields.name.value,
                  disable: !1,
                  keysecondary: []
                };
                try {
                  await rE({ entry: Ae, selectedWorldName: F, operation: "add" }), fe("success", `Entry added to ${F}.`);
                } catch (Ye) {
                  fe("error", `Failed to add WI Entry: ${Ye.message}`);
                }
                return !1;
              }
            }
          ),
          /* @__PURE__ */ x.jsxs(we, { onClick: Qe, children: [
            /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-rotate-left" }),
            " Reset Fields"
          ] })
        ] }),
        /* @__PURE__ */ x.jsx("div", { className: "action-group action-group-revise", children: /* @__PURE__ */ x.jsx(
          we,
          {
            onClick: _t,
            title: "Open global revision sessions to edit multiple fields at once",
            children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-comments" })
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ x.jsx(
      LO,
      {
        drafts: S,
        activeDraftId: T,
        onSelect: il,
        onCreate: Qr,
        onRename: _s,
        onDelete: ja
      }
    ),
    /* @__PURE__ */ x.jsxs("div", { className: "tab-buttons", children: [
      /* @__PURE__ */ x.jsx(
        we,
        {
          onClick: () => p("core"),
          className: `menu_button tab-button ${v === "core" ? "active" : ""}`,
          children: "Core Fields"
        }
      ),
      /* @__PURE__ */ x.jsx(
        we,
        {
          onClick: () => p("draft"),
          className: `menu_button tab-button ${v === "draft" ? "active" : ""}`,
          children: "Draft Fields"
        }
      ),
      /* @__PURE__ */ x.jsx(
        we,
        {
          onClick: () => p("metadata"),
          className: `menu_button tab-button ${v === "metadata" ? "active" : ""}`,
          children: "Metadata & Book"
        }
      ),
      /* @__PURE__ */ x.jsx(
        we,
        {
          onClick: () => p("assets"),
          className: `menu_button tab-button ${v === "assets" ? "active" : ""}`,
          children: "Assets"
        }
      ),
      /* @__PURE__ */ x.jsx(
        we,
        {
          onClick: () => p("card"),
          className: `menu_button tab-button ${v === "card" ? "active" : ""}`,
          children: "Import / Export"
        }
      )
    ] }),
    v === "draft" && /* @__PURE__ */ x.jsxs("div", { className: "tab-actions", children: [
      /* @__PURE__ */ x.jsxs(we, { onClick: ot, children: [
        /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-plus" }),
        " Add"
      ] }),
      /* @__PURE__ */ x.jsx(we, { onClick: Pc, children: "Export" }),
      /* @__PURE__ */ x.jsx(we, { onClick: sl, children: "Import" })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "container", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "column", children: [
        /* @__PURE__ */ x.jsxs(
          "details",
          {
            className: "card settings-card",
            open: i.connection,
            onToggle: se("connection"),
            children: [
              /* @__PURE__ */ x.jsx("summary", { children: /* @__PURE__ */ x.jsx("h3", { children: "Connection Profile" }) }),
              /* @__PURE__ */ x.jsx("div", { className: "settings-card-body", children: /* @__PURE__ */ x.jsx(
                R_,
                {
                  initialSelectedProfileId: c.profileId,
                  onChange: (j) => me("profileId", j?.id ?? "")
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ x.jsxs(
          "details",
          {
            className: "card settings-card",
            open: i.context,
            onToggle: se("context"),
            children: [
              /* @__PURE__ */ x.jsx("summary", { children: /* @__PURE__ */ x.jsx("h3", { children: "Context to Send" }) }),
              /* @__PURE__ */ x.jsx("div", { className: "settings-card-body", children: /* @__PURE__ */ x.jsxs("div", { className: "context-options", children: [
                /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
                  /* @__PURE__ */ x.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: c.contextToSend.stDescription,
                      onChange: (j) => Y("stDescription", j.target.checked)
                    }
                  ),
                  " ",
                  "Description of SillyTavern & Char Card"
                ] }),
                /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
                  /* @__PURE__ */ x.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: c.contextToSend.persona,
                      onChange: (j) => Y("persona", j.target.checked)
                    }
                  ),
                  " ",
                  "User's Persona"
                ] }),
                (an !== void 0 || or) && /* @__PURE__ */ x.jsxs("div", { className: "message-options", children: [
                  /* @__PURE__ */ x.jsx("h4", { children: "Messages to Include" }),
                  /* @__PURE__ */ x.jsxs(
                    "select",
                    {
                      className: "text_pole",
                      value: c.contextToSend.messages.type,
                      onChange: (j) => Y("messages", {
                        ...c.contextToSend.messages,
                        type: j.target.value
                      }),
                      children: [
                        /* @__PURE__ */ x.jsx("option", { value: "none", children: "None" }),
                        /* @__PURE__ */ x.jsx("option", { value: "all", children: "All Messages" }),
                        /* @__PURE__ */ x.jsx("option", { value: "first", children: "First X Messages" }),
                        /* @__PURE__ */ x.jsx("option", { value: "last", children: "Last X Messages" }),
                        /* @__PURE__ */ x.jsx("option", { value: "range", children: "Range" })
                      ]
                    }
                  ),
                  c.contextToSend.messages.type === "first" && /* @__PURE__ */ x.jsx("div", { style: { marginTop: "10px" }, children: /* @__PURE__ */ x.jsxs("label", { children: [
                    "First",
                    " ",
                    /* @__PURE__ */ x.jsx(
                      "input",
                      {
                        type: "number",
                        className: "text_pole small message-input",
                        min: "1",
                        value: c.contextToSend.messages.first ?? 10,
                        onChange: (j) => Y("messages", {
                          ...c.contextToSend.messages,
                          first: parseInt(j.target.value) || 10
                        })
                      }
                    ),
                    " ",
                    "Messages"
                  ] }) }),
                  c.contextToSend.messages.type === "last" && /* @__PURE__ */ x.jsx("div", { style: { marginTop: "10px" }, children: /* @__PURE__ */ x.jsxs("label", { children: [
                    "Last",
                    " ",
                    /* @__PURE__ */ x.jsx(
                      "input",
                      {
                        type: "number",
                        className: "text_pole small message-input",
                        min: "1",
                        value: c.contextToSend.messages.last ?? 10,
                        onChange: (j) => Y("messages", {
                          ...c.contextToSend.messages,
                          last: parseInt(j.target.value) || 10
                        })
                      }
                    ),
                    " ",
                    "Messages"
                  ] }) }),
                  c.contextToSend.messages.type === "range" && /* @__PURE__ */ x.jsx("div", { style: { marginTop: "10px" }, children: /* @__PURE__ */ x.jsxs("label", { children: [
                    "Range:",
                    " ",
                    /* @__PURE__ */ x.jsx(
                      "input",
                      {
                        type: "number",
                        className: "text_pole small message-input",
                        min: "0",
                        placeholder: "Start",
                        value: c.contextToSend.messages.range?.start ?? 0,
                        onChange: (j) => Y("messages", {
                          ...c.contextToSend.messages,
                          range: {
                            ...c.contextToSend.messages.range,
                            start: parseInt(j.target.value) || 0
                          }
                        })
                      }
                    ),
                    " ",
                    "to",
                    " ",
                    /* @__PURE__ */ x.jsx(
                      "input",
                      {
                        type: "number",
                        className: "text_pole small message-input",
                        min: "1",
                        placeholder: "End",
                        value: c.contextToSend.messages.range?.end ?? 10,
                        onChange: (j) => Y("messages", {
                          ...c.contextToSend.messages,
                          range: { ...c.contextToSend.messages.range, end: parseInt(j.target.value) || 10 }
                        })
                      }
                    )
                  ] }) })
                ] }),
                /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
                  /* @__PURE__ */ x.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: c.contextToSend.charCard,
                      onChange: (j) => Y("charCard", j.target.checked)
                    }
                  ),
                  " ",
                  "Selected Characters' Data"
                ] }),
                c.contextToSend.charCard && /* @__PURE__ */ x.jsx(
                  Ju,
                  {
                    items: bs,
                    value: f.selectedCharacterIndexes,
                    onChange: (j) => d((q) => ({ ...q, selectedCharacterIndexes: j })),
                    multiple: !0,
                    enableSearch: !0
                  }
                ),
                /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
                  /* @__PURE__ */ x.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: c.contextToSend.worldInfo,
                      onChange: (j) => Y("worldInfo", j.target.checked)
                    }
                  ),
                  " ",
                  "Selected World Info"
                ] }),
                c.contextToSend.worldInfo && /* @__PURE__ */ x.jsx(
                  Ju,
                  {
                    items: xs,
                    value: f.selectedWorldNames,
                    onChange: (j) => d((q) => ({ ...q, selectedWorldNames: j })),
                    multiple: !0,
                    enableSearch: !0
                  }
                ),
                /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
                  /* @__PURE__ */ x.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: c.contextToSend.existingFields,
                      onChange: (j) => Y("existingFields", j.target.checked)
                    }
                  ),
                  " ",
                  "Existing Field Content"
                ] }),
                /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
                  /* @__PURE__ */ x.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: c.contextToSend.dontSendOtherGreetings,
                      onChange: (j) => Y("dontSendOtherGreetings", j.target.checked)
                    }
                  ),
                  " ",
                  "Don't send other alternate greetings"
                ] }),
                /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
                  /* @__PURE__ */ x.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: c.contextToSend.characterMetadata,
                      onChange: (j) => Y("characterMetadata", j.target.checked)
                    }
                  ),
                  " ",
                  "Character metadata (system prompt, post-history instructions, creator notes)"
                ] })
              ] }) })
            ]
          }
        ),
        /* @__PURE__ */ x.jsxs(
          "details",
          {
            className: "card settings-card",
            open: i.generation,
            onToggle: se("generation"),
            children: [
              /* @__PURE__ */ x.jsx("summary", { children: /* @__PURE__ */ x.jsx("h3", { children: "Generation Options" }) }),
              /* @__PURE__ */ x.jsxs("div", { className: "settings-card-body", children: [
                /* @__PURE__ */ x.jsxs("label", { title: "You can edit in extension settings", children: [
                  "Main Context Template",
                  /* @__PURE__ */ x.jsx(
                    Sc,
                    {
                      onItemsChange: () => {
                      },
                      label: "Main Context Template",
                      items: Bc,
                      value: c.mainContextTemplatePreset,
                      onChange: (j) => me("mainContextTemplatePreset", j ?? "default")
                    }
                  )
                ] }),
                /* @__PURE__ */ x.jsxs("label", { children: [
                  "Max Context Tokens",
                  /* @__PURE__ */ x.jsxs(
                    "select",
                    {
                      className: "text_pole",
                      value: c.maxContextType,
                      onChange: (j) => me("maxContextType", j.target.value),
                      children: [
                        /* @__PURE__ */ x.jsx("option", { value: "profile", children: "Use profile preset" }),
                        /* @__PURE__ */ x.jsx("option", { value: "sampler", children: "Use active preset" }),
                        /* @__PURE__ */ x.jsx("option", { value: "custom", children: "Custom" })
                      ]
                    }
                  )
                ] }),
                c.maxContextType === "custom" && /* @__PURE__ */ x.jsx(
                  "input",
                  {
                    type: "number",
                    className: "text_pole",
                    value: c.maxContextValue,
                    onChange: (j) => me("maxContextValue", parseInt(j.target.value) || 16384)
                  }
                ),
                /* @__PURE__ */ x.jsxs("label", { children: [
                  "Max Response Tokens",
                  /* @__PURE__ */ x.jsx(
                    "input",
                    {
                      type: "number",
                      className: "text_pole",
                      value: c.maxResponseToken,
                      onChange: (j) => me("maxResponseToken", parseInt(j.target.value) || 1024)
                    }
                  )
                ] }),
                /* @__PURE__ */ x.jsxs("label", { children: [
                  "Output Format",
                  /* @__PURE__ */ x.jsxs(
                    "select",
                    {
                      className: "text_pole",
                      value: c.outputFormat,
                      onChange: (j) => me("outputFormat", j.target.value),
                      children: [
                        /* @__PURE__ */ x.jsx("option", { value: "none", children: "Plain Text" }),
                        /* @__PURE__ */ x.jsx("option", { value: "xml", children: "XML" }),
                        /* @__PURE__ */ x.jsx("option", { value: "json", children: "JSON" })
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ x.jsxs(
          "details",
          {
            className: "card settings-card",
            open: i.instructions,
            onToggle: se("instructions"),
            children: [
              /* @__PURE__ */ x.jsx("summary", { children: /* @__PURE__ */ x.jsx("h3", { children: "Additional Instructions" }) }),
              /* @__PURE__ */ x.jsxs("div", { className: "settings-card-body", children: [
                /* @__PURE__ */ x.jsx(
                  Sc,
                  {
                    label: "Prompt Preset",
                    items: ol,
                    value: c.promptPreset,
                    onChange: (j) => me("promptPreset", j ?? "default"),
                    onItemsChange: (j) => me(
                      "promptPresets",
                      j.reduce(
                        (q, F) => ({ ...q, [F.value]: c.promptPresets[F.value] ?? { content: "" } }),
                        {}
                      )
                    ),
                    enableCreate: !0,
                    enableDelete: !0,
                    enableRename: !0,
                    readOnlyValues: ["default"]
                  }
                ),
                /* @__PURE__ */ x.jsx(
                  Qn,
                  {
                    value: c.promptPresets[c.promptPreset]?.content ?? "",
                    onChange: (j) => me("promptPresets", {
                      ...c.promptPresets,
                      [c.promptPreset]: { content: j.target.value }
                    }),
                    rows: 4
                  }
                )
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "wide-column", children: /* @__PURE__ */ x.jsxs("div", { className: "tab-content-area", children: [
        v === "core" && /* @__PURE__ */ x.jsxs("div", { className: "card tab-content active", children: [
          /* @__PURE__ */ x.jsx("h3", { children: "Core Character Fields" }),
          br.map((j) => {
            const q = UO[j];
            return q ? /* @__PURE__ */ x.jsx(
              J0,
              {
                fieldId: j,
                label: q.label,
                value: f.fields[j]?.value ?? "",
                prompt: f.fields[j]?.prompt ?? "",
                large: q.large,
                rows: q.rows,
                promptEnabled: q.promptEnabled,
                isGenerating: m.includes(j),
                onValueChange: (F, K) => ge(F, K, "value", !1),
                onPromptChange: (F, K) => ge(F, K, "prompt", !1),
                onGenerate: Pe,
                onContinue: (F) => Pe(F, f.fields[F].value),
                onClear: (F) => Xe(F, !1),
                onCompare: Ve,
                onOpenReviseSessions: Wt
              },
              j
            ) : null;
          }),
          /* @__PURE__ */ x.jsx(
            r3,
            {
              greetings: ve,
              onGreetingsChange: Le,
              isGenerating: m.some((j) => j.startsWith("alternate_greetings_")),
              onGenerate: (j) => Pe(`alternate_greetings_${j + 1}`),
              onContinue: (j) => Pe(`alternate_greetings_${j + 1}`, ve[j].value),
              onCompare: Ve
            }
          )
        ] }),
        v === "draft" && /* @__PURE__ */ x.jsxs("div", { className: "card tab-content active", children: [
          /* @__PURE__ */ x.jsx("h3", { children: "Draft Fields" }),
          Object.entries(f.draftFields).map(([j, q]) => /* @__PURE__ */ x.jsx(
            J0,
            {
              fieldId: j,
              label: q.label,
              value: q.value,
              prompt: q.prompt,
              isDraft: !0,
              rows: 5,
              isGenerating: m.includes(j),
              onValueChange: (F, K) => ge(F, K, "value", !0),
              onPromptChange: (F, K) => ge(F, K, "prompt", !0),
              onGenerate: Pe,
              onContinue: (F) => Pe(F, f.draftFields[F].value),
              onClear: (F) => Xe(F, !0),
              onDelete: Me
            },
            j
          ))
        ] }),
        v === "metadata" && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
          /* @__PURE__ */ x.jsx(
            kO,
            {
              metadata: f.metadata ?? Rc(),
              baseCard: f.baseCard,
              onChange: Er,
              onCompare: et
            }
          ),
          /* @__PURE__ */ x.jsx(
            MO,
            {
              book: f.characterBook,
              worldNames: X,
              onAttach: Cr,
              onClear: Wn
            }
          )
        ] }),
        v === "assets" && /* @__PURE__ */ x.jsx(
          zO,
          {
            assets: f.assets ?? [],
            resolvePreviewUrl: In,
            onAdd: fn,
            onReplace: Yt,
            onEdit: en,
            onRemove: gi
          }
        ),
        v === "card" && /* @__PURE__ */ x.jsx(
          IO,
          {
            v2Backfill: D,
            onV2BackfillChange: E,
            onImportCard: cn,
            onExportJson: mt,
            onExportPng: Ln,
            onExportCharx: Vt,
            warnings: N
          }
        )
      ] }) })
    ] }),
    B && /* @__PURE__ */ x.jsx(
      hs,
      {
        type: Rn.DISPLAY,
        content: /* @__PURE__ */ x.jsx(
          S3,
          {
            originalContent: B.original,
            newContent: B.current,
            fieldName: B.fieldName
          }
        ),
        onComplete: () => ne(null),
        options: { wide: !0 }
      }
    ),
    he && z && /* @__PURE__ */ x.jsx(
      hs,
      {
        type: Rn.DISPLAY,
        content: /* @__PURE__ */ x.jsx(
          VT,
          {
            target: z,
            onClose: () => _e(!1),
            onApply: Bt,
            initialState: { fields: f.fields, draftFields: f.draftFields },
            contextToSend: c.contextToSend,
            sessionForContext: {
              selectedCharacterIndexes: f.selectedCharacterIndexes,
              selectedWorldNames: f.selectedWorldNames
            }
          }
        ),
        onComplete: () => _e(!1),
        options: { wide: !0, large: !0 }
      }
    )
  ] });
}, HO = () => {
  const [e, n] = J.useState(!1), a = () => n(!0), i = () => n(!1);
  return window.openCharacterCreatorPopup = a, e ? /* @__PURE__ */ x.jsx(
    hs,
    {
      content: /* @__PURE__ */ x.jsx(FO, {}),
      type: Rn.DISPLAY,
      onComplete: i,
      options: {
        large: !0,
        wide: !0
      }
    }
  ) : null;
}, zb = SillyTavern.getContext();
async function qO() {
  const e = await zb.renderExtensionTemplateAsync(
    `third-party/${ai}`,
    "templates/settings"
  );
  document.querySelector("#extensions_settings").insertAdjacentHTML("beforeend", e);
  const n = document.createElement("div"), a = document.querySelector(".charCreator_settings .inline-drawer-content");
  a && (a.prepend(n), Uy.createRoot(n).render(
    /* @__PURE__ */ x.jsx(dc.StrictMode, { children: /* @__PURE__ */ x.jsx(e3, {}) })
  ));
  const i = '<div class="menu_button fa-solid fa-user-astronaut interactable charCreator-icon" title="Character Creator"></div>', o = [
    document.querySelector(".form_create_bottom_buttons_block"),
    document.querySelector("#GroupFavDelOkBack"),
    document.querySelector("#rm_buttons_container") ?? document.querySelector("#form_character_search_form")
  ], u = document.createElement("div");
  document.body.appendChild(u), Uy.createRoot(u).render(
    /* @__PURE__ */ x.jsx(dc.StrictMode, { children: /* @__PURE__ */ x.jsx(HO, {}) })
  ), o.forEach((f) => {
    if (!f) return;
    const d = document.createElement("div");
    d.innerHTML = i.trim();
    const m = d.firstChild;
    m && (f.prepend(m), m.addEventListener("click", () => {
      window.openCharacterCreatorPopup && window.openCharacterCreatorPopup();
    }));
  });
}
function ZO() {
  return !!zb.ConnectionManagerRequestService;
}
ZO() ? YC().then(() => {
  qO();
}) : fe("error", `[${ai}] Make sure ST is updated.`);
export {
  qO as init
};
