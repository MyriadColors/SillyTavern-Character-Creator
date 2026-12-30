import { renderStoryString as qS, persona_description_positions as Ey } from "../../../../power-user.js";
import { parseMesExamples as ZS, baseChatReplace as GS, chat_metadata as _o, getMaxContextSize as VS, name1 as Yr, name2 as xa, this_chid as on, extension_prompt_types as Wa, depth_prompt_role_default as YS, depth_prompt_depth_default as $S } from "../../../../../script.js";
import { createWorldInfoEntry as XS, world_info_include_names as QS, wi_anchor_position as JS, world_names as Cy } from "../../../../world-info.js";
import "../../../../slash-commands.js";
import "../../../../personas.js";
import { formatInstructModeExamples as KS, formatInstructModeSystemPrompt as WS } from "../../../../instruct-mode.js";
import { appendFileContent as ex } from "../../../../chats.js";
import { setOpenAIMessages as tx, setOpenAIMessageExamples as nx, formatWorldInfo as rx, getPromptPosition as ax, getPromptRole as ix, prepareOpenAIMessages as sx } from "../../../../openai.js";
import { metadata_keys as bo } from "../../../../authors-note.js";
import { getGroupDepthPrompts as ox, selected_group as lr } from "../../../../group-chats.js";
import { getRegexedString as lx, regex_placement as Ay } from "../../../regex/engine.js";
import { removeFromArray as Ny, runAfterAnimation as ux } from "../../../../utils.js";
import "../../../../slash-commands/SlashCommandCommonEnumsProvider.js";
import "../../../../slash-commands/SlashCommandEnumValue.js";
import { Popup as rs, fixToastrForDialogs as Gd } from "../../../../popup.js";
import Ty from "../../../../../lib/dialog-polyfill.esm.js";
function F1(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Vd = { exports: {} }, So = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Oy;
function cx() {
  if (Oy) return So;
  Oy = 1;
  var e = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
  function a(i, o, u) {
    var c = null;
    if (u !== void 0 && (c = "" + u), o.key !== void 0 && (c = "" + o.key), "key" in o) {
      u = {};
      for (var d in o)
        d !== "key" && (u[d] = o[d]);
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
var Dy;
function fx() {
  return Dy || (Dy = 1, Vd.exports = cx()), Vd.exports;
}
var x = fx(), Yd = { exports: {} }, Re = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ky;
function dx() {
  if (ky) return Re;
  ky = 1;
  var e = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), u = Symbol.for("react.consumer"), c = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), f = Symbol.for("react.suspense"), m = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), b = Symbol.iterator;
  function y(R) {
    return R === null || typeof R != "object" ? null : (R = b && R[b] || R["@@iterator"], typeof R == "function" ? R : null);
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
  function w(R, J, ie) {
    this.props = R, this.context = J, this.refs = S, this.updater = ie || v;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(R, J) {
    if (typeof R != "object" && typeof R != "function" && R != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, R, J, "setState");
  }, w.prototype.forceUpdate = function(R) {
    this.updater.enqueueForceUpdate(this, R, "forceUpdate");
  };
  function T() {
  }
  T.prototype = w.prototype;
  function A(R, J, ie) {
    this.props = R, this.context = J, this.refs = S, this.updater = ie || v;
  }
  var D = A.prototype = new T();
  D.constructor = A, p(D, w.prototype), D.isPureReactComponent = !0;
  var E = Array.isArray, N = { H: null, A: null, T: null, S: null, V: null }, k = Object.prototype.hasOwnProperty;
  function M(R, J, ie, se, oe, ve) {
    return ie = ve.ref, {
      $$typeof: e,
      type: R,
      key: J,
      ref: ie !== void 0 ? ie : null,
      props: ve
    };
  }
  function P(R, J) {
    return M(
      R.type,
      J,
      void 0,
      void 0,
      void 0,
      R.props
    );
  }
  function $(R) {
    return typeof R == "object" && R !== null && R.$$typeof === e;
  }
  function L(R) {
    var J = { "=": "=0", ":": "=2" };
    return "$" + R.replace(/[=:]/g, function(ie) {
      return J[ie];
    });
  }
  var q = /\/+/g;
  function X(R, J) {
    return typeof R == "object" && R !== null && R.key != null ? L("" + R.key) : J.toString(36);
  }
  function de() {
  }
  function he(R) {
    switch (R.status) {
      case "fulfilled":
        return R.value;
      case "rejected":
        throw R.reason;
      default:
        switch (typeof R.status == "string" ? R.then(de, de) : (R.status = "pending", R.then(
          function(J) {
            R.status === "pending" && (R.status = "fulfilled", R.value = J);
          },
          function(J) {
            R.status === "pending" && (R.status = "rejected", R.reason = J);
          }
        )), R.status) {
          case "fulfilled":
            return R.value;
          case "rejected":
            throw R.reason;
        }
    }
    throw R;
  }
  function pe(R, J, ie, se, oe) {
    var ve = typeof R;
    (ve === "undefined" || ve === "boolean") && (R = null);
    var Q = !1;
    if (R === null) Q = !0;
    else
      switch (ve) {
        case "bigint":
        case "string":
        case "number":
          Q = !0;
          break;
        case "object":
          switch (R.$$typeof) {
            case e:
            case n:
              Q = !0;
              break;
            case g:
              return Q = R._init, pe(
                Q(R._payload),
                J,
                ie,
                se,
                oe
              );
          }
      }
    if (Q)
      return oe = oe(R), Q = se === "" ? "." + X(R, 0) : se, E(oe) ? (ie = "", Q != null && (ie = Q.replace(q, "$&/") + "/"), pe(oe, J, ie, "", function(Ue) {
        return Ue;
      })) : oe != null && ($(oe) && (oe = P(
        oe,
        ie + (oe.key == null || R && R.key === oe.key ? "" : ("" + oe.key).replace(
          q,
          "$&/"
        ) + "/") + Q
      )), J.push(oe)), 1;
    Q = 0;
    var ye = se === "" ? "." : se + ":";
    if (E(R))
      for (var _e = 0; _e < R.length; _e++)
        se = R[_e], ve = ye + X(se, _e), Q += pe(
          se,
          J,
          ie,
          ve,
          oe
        );
    else if (_e = y(R), typeof _e == "function")
      for (R = _e.call(R), _e = 0; !(se = R.next()).done; )
        se = se.value, ve = ye + X(se, _e++), Q += pe(
          se,
          J,
          ie,
          ve,
          oe
        );
    else if (ve === "object") {
      if (typeof R.then == "function")
        return pe(
          he(R),
          J,
          ie,
          se,
          oe
        );
      throw J = String(R), Error(
        "Objects are not valid as a React child (found: " + (J === "[object Object]" ? "object with keys {" + Object.keys(R).join(", ") + "}" : J) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Q;
  }
  function B(R, J, ie) {
    if (R == null) return R;
    var se = [], oe = 0;
    return pe(R, se, "", "", function(ve) {
      return J.call(ie, ve, oe++);
    }), se;
  }
  function ee(R) {
    if (R._status === -1) {
      var J = R._result;
      J = J(), J.then(
        function(ie) {
          (R._status === 0 || R._status === -1) && (R._status = 1, R._result = ie);
        },
        function(ie) {
          (R._status === 0 || R._status === -1) && (R._status = 2, R._result = ie);
        }
      ), R._status === -1 && (R._status = 0, R._result = J);
    }
    if (R._status === 1) return R._result.default;
    throw R._result;
  }
  var le = typeof reportError == "function" ? reportError : function(R) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var J = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof R == "object" && R !== null && typeof R.message == "string" ? String(R.message) : String(R),
        error: R
      });
      if (!window.dispatchEvent(J)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", R);
      return;
    }
    console.error(R);
  };
  function me() {
  }
  return Re.Children = {
    map: B,
    forEach: function(R, J, ie) {
      B(
        R,
        function() {
          J.apply(this, arguments);
        },
        ie
      );
    },
    count: function(R) {
      var J = 0;
      return B(R, function() {
        J++;
      }), J;
    },
    toArray: function(R) {
      return B(R, function(J) {
        return J;
      }) || [];
    },
    only: function(R) {
      if (!$(R))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return R;
    }
  }, Re.Component = w, Re.Fragment = a, Re.Profiler = o, Re.PureComponent = A, Re.StrictMode = i, Re.Suspense = f, Re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = N, Re.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(R) {
      return N.H.useMemoCache(R);
    }
  }, Re.cache = function(R) {
    return function() {
      return R.apply(null, arguments);
    };
  }, Re.cloneElement = function(R, J, ie) {
    if (R == null)
      throw Error(
        "The argument must be a React element, but you passed " + R + "."
      );
    var se = p({}, R.props), oe = R.key, ve = void 0;
    if (J != null)
      for (Q in J.ref !== void 0 && (ve = void 0), J.key !== void 0 && (oe = "" + J.key), J)
        !k.call(J, Q) || Q === "key" || Q === "__self" || Q === "__source" || Q === "ref" && J.ref === void 0 || (se[Q] = J[Q]);
    var Q = arguments.length - 2;
    if (Q === 1) se.children = ie;
    else if (1 < Q) {
      for (var ye = Array(Q), _e = 0; _e < Q; _e++)
        ye[_e] = arguments[_e + 2];
      se.children = ye;
    }
    return M(R.type, oe, void 0, void 0, ve, se);
  }, Re.createContext = function(R) {
    return R = {
      $$typeof: c,
      _currentValue: R,
      _currentValue2: R,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, R.Provider = R, R.Consumer = {
      $$typeof: u,
      _context: R
    }, R;
  }, Re.createElement = function(R, J, ie) {
    var se, oe = {}, ve = null;
    if (J != null)
      for (se in J.key !== void 0 && (ve = "" + J.key), J)
        k.call(J, se) && se !== "key" && se !== "__self" && se !== "__source" && (oe[se] = J[se]);
    var Q = arguments.length - 2;
    if (Q === 1) oe.children = ie;
    else if (1 < Q) {
      for (var ye = Array(Q), _e = 0; _e < Q; _e++)
        ye[_e] = arguments[_e + 2];
      oe.children = ye;
    }
    if (R && R.defaultProps)
      for (se in Q = R.defaultProps, Q)
        oe[se] === void 0 && (oe[se] = Q[se]);
    return M(R, ve, void 0, void 0, null, oe);
  }, Re.createRef = function() {
    return { current: null };
  }, Re.forwardRef = function(R) {
    return { $$typeof: d, render: R };
  }, Re.isValidElement = $, Re.lazy = function(R) {
    return {
      $$typeof: g,
      _payload: { _status: -1, _result: R },
      _init: ee
    };
  }, Re.memo = function(R, J) {
    return {
      $$typeof: m,
      type: R,
      compare: J === void 0 ? null : J
    };
  }, Re.startTransition = function(R) {
    var J = N.T, ie = {};
    N.T = ie;
    try {
      var se = R(), oe = N.S;
      oe !== null && oe(ie, se), typeof se == "object" && se !== null && typeof se.then == "function" && se.then(me, le);
    } catch (ve) {
      le(ve);
    } finally {
      N.T = J;
    }
  }, Re.unstable_useCacheRefresh = function() {
    return N.H.useCacheRefresh();
  }, Re.use = function(R) {
    return N.H.use(R);
  }, Re.useActionState = function(R, J, ie) {
    return N.H.useActionState(R, J, ie);
  }, Re.useCallback = function(R, J) {
    return N.H.useCallback(R, J);
  }, Re.useContext = function(R) {
    return N.H.useContext(R);
  }, Re.useDebugValue = function() {
  }, Re.useDeferredValue = function(R, J) {
    return N.H.useDeferredValue(R, J);
  }, Re.useEffect = function(R, J, ie) {
    var se = N.H;
    if (typeof ie == "function")
      throw Error(
        "useEffect CRUD overload is not enabled in this build of React."
      );
    return se.useEffect(R, J);
  }, Re.useId = function() {
    return N.H.useId();
  }, Re.useImperativeHandle = function(R, J, ie) {
    return N.H.useImperativeHandle(R, J, ie);
  }, Re.useInsertionEffect = function(R, J) {
    return N.H.useInsertionEffect(R, J);
  }, Re.useLayoutEffect = function(R, J) {
    return N.H.useLayoutEffect(R, J);
  }, Re.useMemo = function(R, J) {
    return N.H.useMemo(R, J);
  }, Re.useOptimistic = function(R, J) {
    return N.H.useOptimistic(R, J);
  }, Re.useReducer = function(R, J, ie) {
    return N.H.useReducer(R, J, ie);
  }, Re.useRef = function(R) {
    return N.H.useRef(R);
  }, Re.useState = function(R) {
    return N.H.useState(R);
  }, Re.useSyncExternalStore = function(R, J, ie) {
    return N.H.useSyncExternalStore(
      R,
      J,
      ie
    );
  }, Re.useTransition = function() {
    return N.H.useTransition();
  }, Re.version = "19.1.1", Re;
}
var My;
function dp() {
  return My || (My = 1, Yd.exports = dx()), Yd.exports;
}
var K = dp();
const cc = /* @__PURE__ */ F1(K);
var $d = { exports: {} }, xo = {}, Xd = { exports: {} }, Qd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jy;
function hx() {
  return jy || (jy = 1, (function(e) {
    function n(B, ee) {
      var le = B.length;
      B.push(ee);
      e: for (; 0 < le; ) {
        var me = le - 1 >>> 1, R = B[me];
        if (0 < o(R, ee))
          B[me] = ee, B[le] = R, le = me;
        else break e;
      }
    }
    function a(B) {
      return B.length === 0 ? null : B[0];
    }
    function i(B) {
      if (B.length === 0) return null;
      var ee = B[0], le = B.pop();
      if (le !== ee) {
        B[0] = le;
        e: for (var me = 0, R = B.length, J = R >>> 1; me < J; ) {
          var ie = 2 * (me + 1) - 1, se = B[ie], oe = ie + 1, ve = B[oe];
          if (0 > o(se, le))
            oe < R && 0 > o(ve, se) ? (B[me] = ve, B[oe] = le, me = oe) : (B[me] = se, B[ie] = le, me = ie);
          else if (oe < R && 0 > o(ve, le))
            B[me] = ve, B[oe] = le, me = oe;
          else break e;
        }
      }
      return ee;
    }
    function o(B, ee) {
      var le = B.sortIndex - ee.sortIndex;
      return le !== 0 ? le : B.id - ee.id;
    }
    if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var u = performance;
      e.unstable_now = function() {
        return u.now();
      };
    } else {
      var c = Date, d = c.now();
      e.unstable_now = function() {
        return c.now() - d;
      };
    }
    var f = [], m = [], g = 1, b = null, y = 3, v = !1, p = !1, S = !1, w = !1, T = typeof setTimeout == "function" ? setTimeout : null, A = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    function E(B) {
      for (var ee = a(m); ee !== null; ) {
        if (ee.callback === null) i(m);
        else if (ee.startTime <= B)
          i(m), ee.sortIndex = ee.expirationTime, n(f, ee);
        else break;
        ee = a(m);
      }
    }
    function N(B) {
      if (S = !1, E(B), !p)
        if (a(f) !== null)
          p = !0, k || (k = !0, X());
        else {
          var ee = a(m);
          ee !== null && pe(N, ee.startTime - B);
        }
    }
    var k = !1, M = -1, P = 5, $ = -1;
    function L() {
      return w ? !0 : !(e.unstable_now() - $ < P);
    }
    function q() {
      if (w = !1, k) {
        var B = e.unstable_now();
        $ = B;
        var ee = !0;
        try {
          e: {
            p = !1, S && (S = !1, A(M), M = -1), v = !0;
            var le = y;
            try {
              t: {
                for (E(B), b = a(f); b !== null && !(b.expirationTime > B && L()); ) {
                  var me = b.callback;
                  if (typeof me == "function") {
                    b.callback = null, y = b.priorityLevel;
                    var R = me(
                      b.expirationTime <= B
                    );
                    if (B = e.unstable_now(), typeof R == "function") {
                      b.callback = R, E(B), ee = !0;
                      break t;
                    }
                    b === a(f) && i(f), E(B);
                  } else i(f);
                  b = a(f);
                }
                if (b !== null) ee = !0;
                else {
                  var J = a(m);
                  J !== null && pe(
                    N,
                    J.startTime - B
                  ), ee = !1;
                }
              }
              break e;
            } finally {
              b = null, y = le, v = !1;
            }
            ee = void 0;
          }
        } finally {
          ee ? X() : k = !1;
        }
      }
    }
    var X;
    if (typeof D == "function")
      X = function() {
        D(q);
      };
    else if (typeof MessageChannel < "u") {
      var de = new MessageChannel(), he = de.port2;
      de.port1.onmessage = q, X = function() {
        he.postMessage(null);
      };
    } else
      X = function() {
        T(q, 0);
      };
    function pe(B, ee) {
      M = T(function() {
        B(e.unstable_now());
      }, ee);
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
          var ee = 3;
          break;
        default:
          ee = y;
      }
      var le = y;
      y = ee;
      try {
        return B();
      } finally {
        y = le;
      }
    }, e.unstable_requestPaint = function() {
      w = !0;
    }, e.unstable_runWithPriority = function(B, ee) {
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
      var le = y;
      y = B;
      try {
        return ee();
      } finally {
        y = le;
      }
    }, e.unstable_scheduleCallback = function(B, ee, le) {
      var me = e.unstable_now();
      switch (typeof le == "object" && le !== null ? (le = le.delay, le = typeof le == "number" && 0 < le ? me + le : me) : le = me, B) {
        case 1:
          var R = -1;
          break;
        case 2:
          R = 250;
          break;
        case 5:
          R = 1073741823;
          break;
        case 4:
          R = 1e4;
          break;
        default:
          R = 5e3;
      }
      return R = le + R, B = {
        id: g++,
        callback: ee,
        priorityLevel: B,
        startTime: le,
        expirationTime: R,
        sortIndex: -1
      }, le > me ? (B.sortIndex = le, n(m, B), a(f) === null && B === a(m) && (S ? (A(M), M = -1) : S = !0, pe(N, le - me))) : (B.sortIndex = R, n(f, B), p || v || (p = !0, k || (k = !0, X()))), B;
    }, e.unstable_shouldYield = L, e.unstable_wrapCallback = function(B) {
      var ee = y;
      return function() {
        var le = y;
        y = ee;
        try {
          return B.apply(this, arguments);
        } finally {
          y = le;
        }
      };
    };
  })(Qd)), Qd;
}
var Ry;
function px() {
  return Ry || (Ry = 1, Xd.exports = hx()), Xd.exports;
}
var Jd = { exports: {} }, an = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zy;
function mx() {
  if (zy) return an;
  zy = 1;
  var e = dp();
  function n(f) {
    var m = "https://react.dev/errors/" + f;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var g = 2; g < arguments.length; g++)
        m += "&args[]=" + encodeURIComponent(arguments[g]);
    }
    return "Minified React error #" + f + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function u(f, m, g) {
    var b = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: b == null ? null : "" + b,
      children: f,
      containerInfo: m,
      implementation: g
    };
  }
  var c = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function d(f, m) {
    if (f === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return an.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, an.createPortal = function(f, m) {
    var g = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(n(299));
    return u(f, m, null, g);
  }, an.flushSync = function(f) {
    var m = c.T, g = i.p;
    try {
      if (c.T = null, i.p = 2, f) return f();
    } finally {
      c.T = m, i.p = g, i.d.f();
    }
  }, an.preconnect = function(f, m) {
    typeof f == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, i.d.C(f, m));
  }, an.prefetchDNS = function(f) {
    typeof f == "string" && i.d.D(f);
  }, an.preinit = function(f, m) {
    if (typeof f == "string" && m && typeof m.as == "string") {
      var g = m.as, b = d(g, m.crossOrigin), y = typeof m.integrity == "string" ? m.integrity : void 0, v = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      g === "style" ? i.d.S(
        f,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: b,
          integrity: y,
          fetchPriority: v
        }
      ) : g === "script" && i.d.X(f, {
        crossOrigin: b,
        integrity: y,
        fetchPriority: v,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, an.preinitModule = function(f, m) {
    if (typeof f == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var g = d(
            m.as,
            m.crossOrigin
          );
          i.d.M(f, {
            crossOrigin: g,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0
          });
        }
      } else m == null && i.d.M(f);
  }, an.preload = function(f, m) {
    if (typeof f == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var g = m.as, b = d(g, m.crossOrigin);
      i.d.L(f, g, {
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
  }, an.preloadModule = function(f, m) {
    if (typeof f == "string")
      if (m) {
        var g = d(m.as, m.crossOrigin);
        i.d.m(f, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: g,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0
        });
      } else i.d.m(f);
  }, an.requestFormReset = function(f) {
    i.d.r(f);
  }, an.unstable_batchedUpdates = function(f, m) {
    return f(m);
  }, an.useFormState = function(f, m, g) {
    return c.H.useFormState(f, m, g);
  }, an.useFormStatus = function() {
    return c.H.useHostTransitionStatus();
  }, an.version = "19.1.1", an;
}
var Ly;
function H1() {
  if (Ly) return Jd.exports;
  Ly = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (n) {
        console.error(n);
      }
  }
  return e(), Jd.exports = mx(), Jd.exports;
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
var Iy;
function gx() {
  if (Iy) return xo;
  Iy = 1;
  var e = px(), n = dp(), a = H1();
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
  function d(t) {
    if (u(t) !== t)
      throw Error(i(188));
  }
  function f(t) {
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
          if (_ === s) return d(h), t;
          if (_ === l) return d(h), r;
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
  var g = Object.assign, b = Symbol.for("react.element"), y = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), S = Symbol.for("react.strict_mode"), w = Symbol.for("react.profiler"), T = Symbol.for("react.provider"), A = Symbol.for("react.consumer"), D = Symbol.for("react.context"), E = Symbol.for("react.forward_ref"), N = Symbol.for("react.suspense"), k = Symbol.for("react.suspense_list"), M = Symbol.for("react.memo"), P = Symbol.for("react.lazy"), $ = Symbol.for("react.activity"), L = Symbol.for("react.memo_cache_sentinel"), q = Symbol.iterator;
  function X(t) {
    return t === null || typeof t != "object" ? null : (t = q && t[q] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var de = Symbol.for("react.client.reference");
  function he(t) {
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
      case $:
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
          return r = t.displayName || null, r !== null ? r : he(t.type) || "Memo";
        case P:
          r = t._payload, t = t._init;
          try {
            return he(t(r));
          } catch {
          }
      }
    return null;
  }
  var pe = Array.isArray, B = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, le = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, me = [], R = -1;
  function J(t) {
    return { current: t };
  }
  function ie(t) {
    0 > R || (t.current = me[R], me[R] = null, R--);
  }
  function se(t, r) {
    R++, me[R] = t.current, t.current = r;
  }
  var oe = J(null), ve = J(null), Q = J(null), ye = J(null);
  function _e(t, r) {
    switch (se(Q, r), se(ve, t), se(oe, null), r.nodeType) {
      case 9:
      case 11:
        t = (t = r.documentElement) && (t = t.namespaceURI) ? Kv(t) : 0;
        break;
      default:
        if (t = r.tagName, r = r.namespaceURI)
          r = Kv(r), t = Wv(r, t);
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
    ie(oe), se(oe, t);
  }
  function Ue() {
    ie(oe), ie(ve), ie(Q);
  }
  function qe(t) {
    t.memoizedState !== null && se(ye, t);
    var r = oe.current, s = Wv(r, t.type);
    r !== s && (se(ve, t), se(oe, s));
  }
  function Me(t) {
    ve.current === t && (ie(oe), ie(ve)), ye.current === t && (ie(ye), po._currentValue = le);
  }
  var et = Object.prototype.hasOwnProperty, tn = e.unstable_scheduleCallback, dt = e.unstable_cancelCallback, Bt = e.unstable_shouldYield, Fe = e.unstable_requestPaint, Xe = e.unstable_now, Ye = e.unstable_getCurrentPriorityLevel, tt = e.unstable_ImmediatePriority, Se = e.unstable_UserBlockingPriority, be = e.unstable_NormalPriority, $e = e.unstable_LowPriority, Ge = e.unstable_IdlePriority, ot = e.log, fr = e.unstable_setDisableYieldValue, Wn = null, gt = null;
  function In(t) {
    if (typeof ot == "function" && fr(t), gt && typeof gt.setStrictMode == "function")
      try {
        gt.setStrictMode(Wn, t);
      } catch {
      }
  }
  var Yt = Math.clz32 ? Math.clz32 : Nr, fn = Math.log, Ar = Math.LN2;
  function Nr(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (fn(t) / Ar | 0) | 0;
  }
  var er = 256, Pn = 4194304;
  function dn(t) {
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
  function $t(t, r, s) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var h = 0, _ = t.suspendedLanes, C = t.pingedLanes;
    t = t.warmLanes;
    var O = l & 134217727;
    return O !== 0 ? (l = O & ~_, l !== 0 ? h = dn(l) : (C &= O, C !== 0 ? h = dn(C) : s || (s = O & ~t, s !== 0 && (h = dn(s))))) : (O = l & ~_, O !== 0 ? h = dn(O) : C !== 0 ? h = dn(C) : s || (s = l & ~t, s !== 0 && (h = dn(s)))), h === 0 ? 0 : r !== 0 && r !== h && (r & _) === 0 && (_ = h & -h, s = r & -r, _ >= s || _ === 32 && (s & 4194048) !== 0) ? r : h;
  }
  function nn(t, r) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & r) === 0;
  }
  function yi(t, r) {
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
  function Tr() {
    var t = er;
    return er <<= 1, (er & 4194048) === 0 && (er = 256), t;
  }
  function il() {
    var t = Pn;
    return Pn <<= 1, (Pn & 62914560) === 0 && (Pn = 4194304), t;
  }
  function ws(t) {
    for (var r = [], s = 0; 31 > s; s++) r.push(t);
    return r;
  }
  function za(t, r) {
    t.pendingLanes |= r, r !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Lc(t, r, s, l, h, _) {
    var C = t.pendingLanes;
    t.pendingLanes = s, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= s, t.entangledLanes &= s, t.errorRecoveryDisabledLanes &= s, t.shellSuspendCounter = 0;
    var O = t.entanglements, z = t.expirationTimes, H = t.hiddenUpdates;
    for (s = C & ~s; 0 < s; ) {
      var W = 31 - Yt(s), re = 1 << W;
      O[W] = 0, z[W] = -1;
      var G = H[W];
      if (G !== null)
        for (H[W] = null, W = 0; W < G.length; W++) {
          var V = G[W];
          V !== null && (V.lane &= -536870913);
        }
      s &= ~re;
    }
    l !== 0 && j(t, l, 0), _ !== 0 && h === 0 && t.tag !== 0 && (t.suspendedLanes |= _ & ~(C & ~r));
  }
  function j(t, r, s) {
    t.pendingLanes |= r, t.suspendedLanes &= ~r;
    var l = 31 - Yt(r);
    t.entangledLanes |= r, t.entanglements[l] = t.entanglements[l] | 1073741824 | s & 4194090;
  }
  function Y(t, r) {
    var s = t.entangledLanes |= r;
    for (t = t.entanglements; s; ) {
      var l = 31 - Yt(s), h = 1 << l;
      h & r | t[l] & r && (t[l] |= r), s &= ~h;
    }
  }
  function Z(t) {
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
  function te(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ce() {
    var t = ee.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : yy(t.type));
  }
  function Ae(t, r) {
    var s = ee.p;
    try {
      return ee.p = t, r();
    } finally {
      ee.p = s;
    }
  }
  var ze = Math.random().toString(36).slice(2), jt = "__reactFiber$" + ze, Xt = "__reactProps$" + ze, Wr = "__reactContainer$" + ze, Ut = "__reactEvents$" + ze, dr = "__reactListeners$" + ze, Rb = "__reactHandles$" + ze, Up = "__reactResources$" + ze, Es = "__reactMarker$" + ze;
  function Ic(t) {
    delete t[jt], delete t[Xt], delete t[Ut], delete t[dr], delete t[Rb];
  }
  function _i(t) {
    var r = t[jt];
    if (r) return r;
    for (var s = t.parentNode; s; ) {
      if (r = s[Wr] || s[jt]) {
        if (s = r.alternate, r.child !== null || s !== null && s.child !== null)
          for (t = ry(t); t !== null; ) {
            if (s = t[jt]) return s;
            t = ry(t);
          }
        return r;
      }
      t = s, s = t.parentNode;
    }
    return null;
  }
  function bi(t) {
    if (t = t[jt] || t[Wr]) {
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
  function Si(t) {
    var r = t[Up];
    return r || (r = t[Up] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), r;
  }
  function Ft(t) {
    t[Es] = !0;
  }
  var Fp = /* @__PURE__ */ new Set(), Hp = {};
  function La(t, r) {
    xi(t, r), xi(t + "Capture", r);
  }
  function xi(t, r) {
    for (Hp[t] = r, t = 0; t < r.length; t++)
      Fp.add(r[t]);
  }
  var zb = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), qp = {}, Zp = {};
  function Lb(t) {
    return et.call(Zp, t) ? !0 : et.call(qp, t) ? !1 : zb.test(t) ? Zp[t] = !0 : (qp[t] = !0, !1);
  }
  function sl(t, r, s) {
    if (Lb(r))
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
  function ol(t, r, s) {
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
  function Or(t, r, s, l) {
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
  var Pc, Gp;
  function wi(t) {
    if (Pc === void 0)
      try {
        throw Error();
      } catch (s) {
        var r = s.stack.trim().match(/\n( *(at )?)/);
        Pc = r && r[1] || "", Gp = -1 < s.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < s.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Pc + t + Gp;
  }
  var Bc = !1;
  function Uc(t, r) {
    if (!t || Bc) return "";
    Bc = !0;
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
                } catch (V) {
                  var G = V;
                }
                Reflect.construct(t, [], re);
              } else {
                try {
                  re.call();
                } catch (V) {
                  G = V;
                }
                t.call(re.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (V) {
                G = V;
              }
              (re = t()) && typeof re.catch == "function" && re.catch(function() {
              });
            }
          } catch (V) {
            if (V && G && typeof V.stack == "string")
              return [V.stack, G.stack];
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
        var z = C.split(`
`), H = O.split(`
`);
        for (h = l = 0; l < z.length && !z[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; h < H.length && !H[h].includes(
          "DetermineComponentFrameRoot"
        ); )
          h++;
        if (l === z.length || h === H.length)
          for (l = z.length - 1, h = H.length - 1; 1 <= l && 0 <= h && z[l] !== H[h]; )
            h--;
        for (; 1 <= l && 0 <= h; l--, h--)
          if (z[l] !== H[h]) {
            if (l !== 1 || h !== 1)
              do
                if (l--, h--, 0 > h || z[l] !== H[h]) {
                  var W = `
` + z[l].replace(" at new ", " at ");
                  return t.displayName && W.includes("<anonymous>") && (W = W.replace("<anonymous>", t.displayName)), W;
                }
              while (1 <= l && 0 <= h);
            break;
          }
      }
    } finally {
      Bc = !1, Error.prepareStackTrace = s;
    }
    return (s = t ? t.displayName || t.name : "") ? wi(s) : "";
  }
  function Ib(t) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return wi(t.type);
      case 16:
        return wi("Lazy");
      case 13:
        return wi("Suspense");
      case 19:
        return wi("SuspenseList");
      case 0:
      case 15:
        return Uc(t.type, !1);
      case 11:
        return Uc(t.type.render, !1);
      case 1:
        return Uc(t.type, !0);
      case 31:
        return wi("Activity");
      default:
        return "";
    }
  }
  function Vp(t) {
    try {
      var r = "";
      do
        r += Ib(t), t = t.return;
      while (t);
      return r;
    } catch (s) {
      return `
Error generating stack: ` + s.message + `
` + s.stack;
    }
  }
  function Bn(t) {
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
  function Yp(t) {
    var r = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (r === "checkbox" || r === "radio");
  }
  function Pb(t) {
    var r = Yp(t) ? "checked" : "value", s = Object.getOwnPropertyDescriptor(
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
  function ll(t) {
    t._valueTracker || (t._valueTracker = Pb(t));
  }
  function $p(t) {
    if (!t) return !1;
    var r = t._valueTracker;
    if (!r) return !0;
    var s = r.getValue(), l = "";
    return t && (l = Yp(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== s ? (r.setValue(t), !0) : !1;
  }
  function ul(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Bb = /[\n"\\]/g;
  function Un(t) {
    return t.replace(
      Bb,
      function(r) {
        return "\\" + r.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Fc(t, r, s, l, h, _, C, O) {
    t.name = "", C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" ? t.type = C : t.removeAttribute("type"), r != null ? C === "number" ? (r === 0 && t.value === "" || t.value != r) && (t.value = "" + Bn(r)) : t.value !== "" + Bn(r) && (t.value = "" + Bn(r)) : C !== "submit" && C !== "reset" || t.removeAttribute("value"), r != null ? Hc(t, C, Bn(r)) : s != null ? Hc(t, C, Bn(s)) : l != null && t.removeAttribute("value"), h == null && _ != null && (t.defaultChecked = !!_), h != null && (t.checked = h && typeof h != "function" && typeof h != "symbol"), O != null && typeof O != "function" && typeof O != "symbol" && typeof O != "boolean" ? t.name = "" + Bn(O) : t.removeAttribute("name");
  }
  function Xp(t, r, s, l, h, _, C, O) {
    if (_ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" && (t.type = _), r != null || s != null) {
      if (!(_ !== "submit" && _ !== "reset" || r != null))
        return;
      s = s != null ? "" + Bn(s) : "", r = r != null ? "" + Bn(r) : s, O || r === t.value || (t.value = r), t.defaultValue = r;
    }
    l = l ?? h, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = O ? t.checked : !!l, t.defaultChecked = !!l, C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" && (t.name = C);
  }
  function Hc(t, r, s) {
    r === "number" && ul(t.ownerDocument) === t || t.defaultValue === "" + s || (t.defaultValue = "" + s);
  }
  function Ei(t, r, s, l) {
    if (t = t.options, r) {
      r = {};
      for (var h = 0; h < s.length; h++)
        r["$" + s[h]] = !0;
      for (s = 0; s < t.length; s++)
        h = r.hasOwnProperty("$" + t[s].value), t[s].selected !== h && (t[s].selected = h), h && l && (t[s].defaultSelected = !0);
    } else {
      for (s = "" + Bn(s), r = null, h = 0; h < t.length; h++) {
        if (t[h].value === s) {
          t[h].selected = !0, l && (t[h].defaultSelected = !0);
          return;
        }
        r !== null || t[h].disabled || (r = t[h]);
      }
      r !== null && (r.selected = !0);
    }
  }
  function Qp(t, r, s) {
    if (r != null && (r = "" + Bn(r), r !== t.value && (t.value = r), s == null)) {
      t.defaultValue !== r && (t.defaultValue = r);
      return;
    }
    t.defaultValue = s != null ? "" + Bn(s) : "";
  }
  function Jp(t, r, s, l) {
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
    s = Bn(r), t.defaultValue = s, l = t.textContent, l === s && l !== "" && l !== null && (t.value = l);
  }
  function Ci(t, r) {
    if (r) {
      var s = t.firstChild;
      if (s && s === t.lastChild && s.nodeType === 3) {
        s.nodeValue = r;
        return;
      }
    }
    t.textContent = r;
  }
  var Ub = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Kp(t, r, s) {
    var l = r.indexOf("--") === 0;
    s == null || typeof s == "boolean" || s === "" ? l ? t.setProperty(r, "") : r === "float" ? t.cssFloat = "" : t[r] = "" : l ? t.setProperty(r, s) : typeof s != "number" || s === 0 || Ub.has(r) ? r === "float" ? t.cssFloat = s : t[r] = ("" + s).trim() : t[r] = s + "px";
  }
  function Wp(t, r, s) {
    if (r != null && typeof r != "object")
      throw Error(i(62));
    if (t = t.style, s != null) {
      for (var l in s)
        !s.hasOwnProperty(l) || r != null && r.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "");
      for (var h in r)
        l = r[h], r.hasOwnProperty(h) && s[h] !== l && Kp(t, h, l);
    } else
      for (var _ in r)
        r.hasOwnProperty(_) && Kp(t, _, r[_]);
  }
  function qc(t) {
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
  var Fb = /* @__PURE__ */ new Map([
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
  ]), Hb = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function cl(t) {
    return Hb.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  var Zc = null;
  function Gc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ai = null, Ni = null;
  function em(t) {
    var r = bi(t);
    if (r && (t = r.stateNode)) {
      var s = t[Xt] || null;
      e: switch (t = r.stateNode, r.type) {
        case "input":
          if (Fc(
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
              'input[name="' + Un(
                "" + r
              ) + '"][type="radio"]'
            ), r = 0; r < s.length; r++) {
              var l = s[r];
              if (l !== t && l.form === t.form) {
                var h = l[Xt] || null;
                if (!h) throw Error(i(90));
                Fc(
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
              l = s[r], l.form === t.form && $p(l);
          }
          break e;
        case "textarea":
          Qp(t, s.value, s.defaultValue);
          break e;
        case "select":
          r = s.value, r != null && Ei(t, !!s.multiple, r, !1);
      }
    }
  }
  var Vc = !1;
  function tm(t, r, s) {
    if (Vc) return t(r, s);
    Vc = !0;
    try {
      var l = t(r);
      return l;
    } finally {
      if (Vc = !1, (Ai !== null || Ni !== null) && (Xl(), Ai && (r = Ai, t = Ni, Ni = Ai = null, em(r), t)))
        for (r = 0; r < t.length; r++) em(t[r]);
    }
  }
  function As(t, r) {
    var s = t.stateNode;
    if (s === null) return null;
    var l = s[Xt] || null;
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
  var Dr = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Yc = !1;
  if (Dr)
    try {
      var Ns = {};
      Object.defineProperty(Ns, "passive", {
        get: function() {
          Yc = !0;
        }
      }), window.addEventListener("test", Ns, Ns), window.removeEventListener("test", Ns, Ns);
    } catch {
      Yc = !1;
    }
  var ea = null, $c = null, fl = null;
  function nm() {
    if (fl) return fl;
    var t, r = $c, s = r.length, l, h = "value" in ea ? ea.value : ea.textContent, _ = h.length;
    for (t = 0; t < s && r[t] === h[t]; t++) ;
    var C = s - t;
    for (l = 1; l <= C && r[s - l] === h[_ - l]; l++) ;
    return fl = h.slice(t, 1 < l ? 1 - l : void 0);
  }
  function dl(t) {
    var r = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && r === 13 && (t = 13)) : t = r, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function hl() {
    return !0;
  }
  function rm() {
    return !1;
  }
  function hn(t) {
    function r(s, l, h, _, C) {
      this._reactName = s, this._targetInst = h, this.type = l, this.nativeEvent = _, this.target = C, this.currentTarget = null;
      for (var O in t)
        t.hasOwnProperty(O) && (s = t[O], this[O] = s ? s(_) : _[O]);
      return this.isDefaultPrevented = (_.defaultPrevented != null ? _.defaultPrevented : _.returnValue === !1) ? hl : rm, this.isPropagationStopped = rm, this;
    }
    return g(r.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var s = this.nativeEvent;
        s && (s.preventDefault ? s.preventDefault() : typeof s.returnValue != "unknown" && (s.returnValue = !1), this.isDefaultPrevented = hl);
      },
      stopPropagation: function() {
        var s = this.nativeEvent;
        s && (s.stopPropagation ? s.stopPropagation() : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0), this.isPropagationStopped = hl);
      },
      persist: function() {
      },
      isPersistent: hl
    }), r;
  }
  var Ia = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, pl = hn(Ia), Ts = g({}, Ia, { view: 0, detail: 0 }), qb = hn(Ts), Xc, Qc, Os, ml = g({}, Ts, {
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
    getModifierState: Kc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Os && (Os && t.type === "mousemove" ? (Xc = t.screenX - Os.screenX, Qc = t.screenY - Os.screenY) : Qc = Xc = 0, Os = t), Xc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Qc;
    }
  }), am = hn(ml), Zb = g({}, ml, { dataTransfer: 0 }), Gb = hn(Zb), Vb = g({}, Ts, { relatedTarget: 0 }), Jc = hn(Vb), Yb = g({}, Ia, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $b = hn(Yb), Xb = g({}, Ia, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Qb = hn(Xb), Jb = g({}, Ia, { data: 0 }), im = hn(Jb), Kb = {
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
  }, Wb = {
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
  }, e2 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function t2(t) {
    var r = this.nativeEvent;
    return r.getModifierState ? r.getModifierState(t) : (t = e2[t]) ? !!r[t] : !1;
  }
  function Kc() {
    return t2;
  }
  var n2 = g({}, Ts, {
    key: function(t) {
      if (t.key) {
        var r = Kb[t.key] || t.key;
        if (r !== "Unidentified") return r;
      }
      return t.type === "keypress" ? (t = dl(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Wb[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Kc,
    charCode: function(t) {
      return t.type === "keypress" ? dl(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? dl(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), r2 = hn(n2), a2 = g({}, ml, {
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
  }), sm = hn(a2), i2 = g({}, Ts, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Kc
  }), s2 = hn(i2), o2 = g({}, Ia, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), l2 = hn(o2), u2 = g({}, ml, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), c2 = hn(u2), f2 = g({}, Ia, {
    newState: 0,
    oldState: 0
  }), d2 = hn(f2), h2 = [9, 13, 27, 32], Wc = Dr && "CompositionEvent" in window, Ds = null;
  Dr && "documentMode" in document && (Ds = document.documentMode);
  var p2 = Dr && "TextEvent" in window && !Ds, om = Dr && (!Wc || Ds && 8 < Ds && 11 >= Ds), lm = " ", um = !1;
  function cm(t, r) {
    switch (t) {
      case "keyup":
        return h2.indexOf(r.keyCode) !== -1;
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
  function fm(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ti = !1;
  function m2(t, r) {
    switch (t) {
      case "compositionend":
        return fm(r);
      case "keypress":
        return r.which !== 32 ? null : (um = !0, lm);
      case "textInput":
        return t = r.data, t === lm && um ? null : t;
      default:
        return null;
    }
  }
  function g2(t, r) {
    if (Ti)
      return t === "compositionend" || !Wc && cm(t, r) ? (t = nm(), fl = $c = ea = null, Ti = !1, t) : null;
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
        return om && r.locale !== "ko" ? null : r.data;
      default:
        return null;
    }
  }
  var v2 = {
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
  function dm(t) {
    var r = t && t.nodeName && t.nodeName.toLowerCase();
    return r === "input" ? !!v2[t.type] : r === "textarea";
  }
  function hm(t, r, s, l) {
    Ai ? Ni ? Ni.push(l) : Ni = [l] : Ai = l, r = tu(r, "onChange"), 0 < r.length && (s = new pl(
      "onChange",
      "change",
      null,
      s,
      l
    ), t.push({ event: s, listeners: r }));
  }
  var ks = null, Ms = null;
  function y2(t) {
    Yv(t, 0);
  }
  function gl(t) {
    var r = Cs(t);
    if ($p(r)) return t;
  }
  function pm(t, r) {
    if (t === "change") return r;
  }
  var mm = !1;
  if (Dr) {
    var ef;
    if (Dr) {
      var tf = "oninput" in document;
      if (!tf) {
        var gm = document.createElement("div");
        gm.setAttribute("oninput", "return;"), tf = typeof gm.oninput == "function";
      }
      ef = tf;
    } else ef = !1;
    mm = ef && (!document.documentMode || 9 < document.documentMode);
  }
  function vm() {
    ks && (ks.detachEvent("onpropertychange", ym), Ms = ks = null);
  }
  function ym(t) {
    if (t.propertyName === "value" && gl(Ms)) {
      var r = [];
      hm(
        r,
        Ms,
        t,
        Gc(t)
      ), tm(y2, r);
    }
  }
  function _2(t, r, s) {
    t === "focusin" ? (vm(), ks = r, Ms = s, ks.attachEvent("onpropertychange", ym)) : t === "focusout" && vm();
  }
  function b2(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return gl(Ms);
  }
  function S2(t, r) {
    if (t === "click") return gl(r);
  }
  function x2(t, r) {
    if (t === "input" || t === "change")
      return gl(r);
  }
  function w2(t, r) {
    return t === r && (t !== 0 || 1 / t === 1 / r) || t !== t && r !== r;
  }
  var En = typeof Object.is == "function" ? Object.is : w2;
  function js(t, r) {
    if (En(t, r)) return !0;
    if (typeof t != "object" || t === null || typeof r != "object" || r === null)
      return !1;
    var s = Object.keys(t), l = Object.keys(r);
    if (s.length !== l.length) return !1;
    for (l = 0; l < s.length; l++) {
      var h = s[l];
      if (!et.call(r, h) || !En(t[h], r[h]))
        return !1;
    }
    return !0;
  }
  function _m(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function bm(t, r) {
    var s = _m(t);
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
      s = _m(s);
    }
  }
  function Sm(t, r) {
    return t && r ? t === r ? !0 : t && t.nodeType === 3 ? !1 : r && r.nodeType === 3 ? Sm(t, r.parentNode) : "contains" in t ? t.contains(r) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(r) & 16) : !1 : !1;
  }
  function xm(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var r = ul(t.document); r instanceof t.HTMLIFrameElement; ) {
      try {
        var s = typeof r.contentWindow.location.href == "string";
      } catch {
        s = !1;
      }
      if (s) t = r.contentWindow;
      else break;
      r = ul(t.document);
    }
    return r;
  }
  function nf(t) {
    var r = t && t.nodeName && t.nodeName.toLowerCase();
    return r && (r === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || r === "textarea" || t.contentEditable === "true");
  }
  var E2 = Dr && "documentMode" in document && 11 >= document.documentMode, Oi = null, rf = null, Rs = null, af = !1;
  function wm(t, r, s) {
    var l = s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
    af || Oi == null || Oi !== ul(l) || (l = Oi, "selectionStart" in l && nf(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Rs && js(Rs, l) || (Rs = l, l = tu(rf, "onSelect"), 0 < l.length && (r = new pl(
      "onSelect",
      "select",
      null,
      r,
      s
    ), t.push({ event: r, listeners: l }), r.target = Oi)));
  }
  function Pa(t, r) {
    var s = {};
    return s[t.toLowerCase()] = r.toLowerCase(), s["Webkit" + t] = "webkit" + r, s["Moz" + t] = "moz" + r, s;
  }
  var Di = {
    animationend: Pa("Animation", "AnimationEnd"),
    animationiteration: Pa("Animation", "AnimationIteration"),
    animationstart: Pa("Animation", "AnimationStart"),
    transitionrun: Pa("Transition", "TransitionRun"),
    transitionstart: Pa("Transition", "TransitionStart"),
    transitioncancel: Pa("Transition", "TransitionCancel"),
    transitionend: Pa("Transition", "TransitionEnd")
  }, sf = {}, Em = {};
  Dr && (Em = document.createElement("div").style, "AnimationEvent" in window || (delete Di.animationend.animation, delete Di.animationiteration.animation, delete Di.animationstart.animation), "TransitionEvent" in window || delete Di.transitionend.transition);
  function Ba(t) {
    if (sf[t]) return sf[t];
    if (!Di[t]) return t;
    var r = Di[t], s;
    for (s in r)
      if (r.hasOwnProperty(s) && s in Em)
        return sf[t] = r[s];
    return t;
  }
  var Cm = Ba("animationend"), Am = Ba("animationiteration"), Nm = Ba("animationstart"), C2 = Ba("transitionrun"), A2 = Ba("transitionstart"), N2 = Ba("transitioncancel"), Tm = Ba("transitionend"), Om = /* @__PURE__ */ new Map(), of = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  of.push("scrollEnd");
  function tr(t, r) {
    Om.set(t, r), La(r, [t]);
  }
  var Dm = /* @__PURE__ */ new WeakMap();
  function Fn(t, r) {
    if (typeof t == "object" && t !== null) {
      var s = Dm.get(t);
      return s !== void 0 ? s : (r = {
        value: t,
        source: r,
        stack: Vp(r)
      }, Dm.set(t, r), r);
    }
    return {
      value: t,
      source: r,
      stack: Vp(r)
    };
  }
  var Hn = [], ki = 0, lf = 0;
  function vl() {
    for (var t = ki, r = lf = ki = 0; r < t; ) {
      var s = Hn[r];
      Hn[r++] = null;
      var l = Hn[r];
      Hn[r++] = null;
      var h = Hn[r];
      Hn[r++] = null;
      var _ = Hn[r];
      if (Hn[r++] = null, l !== null && h !== null) {
        var C = l.pending;
        C === null ? h.next = h : (h.next = C.next, C.next = h), l.pending = h;
      }
      _ !== 0 && km(s, h, _);
    }
  }
  function yl(t, r, s, l) {
    Hn[ki++] = t, Hn[ki++] = r, Hn[ki++] = s, Hn[ki++] = l, lf |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function uf(t, r, s, l) {
    return yl(t, r, s, l), _l(t);
  }
  function Mi(t, r) {
    return yl(t, null, null, r), _l(t);
  }
  function km(t, r, s) {
    t.lanes |= s;
    var l = t.alternate;
    l !== null && (l.lanes |= s);
    for (var h = !1, _ = t.return; _ !== null; )
      _.childLanes |= s, l = _.alternate, l !== null && (l.childLanes |= s), _.tag === 22 && (t = _.stateNode, t === null || t._visibility & 1 || (h = !0)), t = _, _ = _.return;
    return t.tag === 3 ? (_ = t.stateNode, h && r !== null && (h = 31 - Yt(s), t = _.hiddenUpdates, l = t[h], l === null ? t[h] = [r] : l.push(r), r.lane = s | 536870912), _) : null;
  }
  function _l(t) {
    if (50 < io)
      throw io = 0, md = null, Error(i(185));
    for (var r = t.return; r !== null; )
      t = r, r = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ji = {};
  function T2(t, r, s, l) {
    this.tag = t, this.key = s, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = r, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Cn(t, r, s, l) {
    return new T2(t, r, s, l);
  }
  function cf(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function kr(t, r) {
    var s = t.alternate;
    return s === null ? (s = Cn(
      t.tag,
      r,
      t.key,
      t.mode
    ), s.elementType = t.elementType, s.type = t.type, s.stateNode = t.stateNode, s.alternate = t, t.alternate = s) : (s.pendingProps = r, s.type = t.type, s.flags = 0, s.subtreeFlags = 0, s.deletions = null), s.flags = t.flags & 65011712, s.childLanes = t.childLanes, s.lanes = t.lanes, s.child = t.child, s.memoizedProps = t.memoizedProps, s.memoizedState = t.memoizedState, s.updateQueue = t.updateQueue, r = t.dependencies, s.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }, s.sibling = t.sibling, s.index = t.index, s.ref = t.ref, s.refCleanup = t.refCleanup, s;
  }
  function Mm(t, r) {
    t.flags &= 65011714;
    var s = t.alternate;
    return s === null ? (t.childLanes = 0, t.lanes = r, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = s.childLanes, t.lanes = s.lanes, t.child = s.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = s.memoizedProps, t.memoizedState = s.memoizedState, t.updateQueue = s.updateQueue, t.type = s.type, r = s.dependencies, t.dependencies = r === null ? null : {
      lanes: r.lanes,
      firstContext: r.firstContext
    }), t;
  }
  function bl(t, r, s, l, h, _) {
    var C = 0;
    if (l = t, typeof t == "function") cf(t) && (C = 1);
    else if (typeof t == "string")
      C = DS(
        t,
        s,
        oe.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      e: switch (t) {
        case $:
          return t = Cn(31, s, r, h), t.elementType = $, t.lanes = _, t;
        case p:
          return Ua(s.children, h, _, r);
        case S:
          C = 8, h |= 24;
          break;
        case w:
          return t = Cn(12, s, r, h | 2), t.elementType = w, t.lanes = _, t;
        case N:
          return t = Cn(13, s, r, h), t.elementType = N, t.lanes = _, t;
        case k:
          return t = Cn(19, s, r, h), t.elementType = k, t.lanes = _, t;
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
    return r = Cn(C, s, r, h), r.elementType = t, r.type = l, r.lanes = _, r;
  }
  function Ua(t, r, s, l) {
    return t = Cn(7, t, l, r), t.lanes = s, t;
  }
  function ff(t, r, s) {
    return t = Cn(6, t, null, r), t.lanes = s, t;
  }
  function df(t, r, s) {
    return r = Cn(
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
  var Ri = [], zi = 0, Sl = null, xl = 0, qn = [], Zn = 0, Fa = null, Mr = 1, jr = "";
  function Ha(t, r) {
    Ri[zi++] = xl, Ri[zi++] = Sl, Sl = t, xl = r;
  }
  function jm(t, r, s) {
    qn[Zn++] = Mr, qn[Zn++] = jr, qn[Zn++] = Fa, Fa = t;
    var l = Mr;
    t = jr;
    var h = 32 - Yt(l) - 1;
    l &= ~(1 << h), s += 1;
    var _ = 32 - Yt(r) + h;
    if (30 < _) {
      var C = h - h % 5;
      _ = (l & (1 << C) - 1).toString(32), l >>= C, h -= C, Mr = 1 << 32 - Yt(r) + h | s << h | l, jr = _ + t;
    } else
      Mr = 1 << _ | s << h | l, jr = t;
  }
  function hf(t) {
    t.return !== null && (Ha(t, 1), jm(t, 1, 0));
  }
  function pf(t) {
    for (; t === Sl; )
      Sl = Ri[--zi], Ri[zi] = null, xl = Ri[--zi], Ri[zi] = null;
    for (; t === Fa; )
      Fa = qn[--Zn], qn[Zn] = null, jr = qn[--Zn], qn[Zn] = null, Mr = qn[--Zn], qn[Zn] = null;
  }
  var ln = null, bt = null, Je = !1, qa = null, hr = !1, mf = Error(i(519));
  function Za(t) {
    var r = Error(i(418, ""));
    throw Is(Fn(r, t)), mf;
  }
  function Rm(t) {
    var r = t.stateNode, s = t.type, l = t.memoizedProps;
    switch (r[jt] = t, r[Xt] = l, s) {
      case "dialog":
        Be("cancel", r), Be("close", r);
        break;
      case "iframe":
      case "object":
      case "embed":
        Be("load", r);
        break;
      case "video":
      case "audio":
        for (s = 0; s < oo.length; s++)
          Be(oo[s], r);
        break;
      case "source":
        Be("error", r);
        break;
      case "img":
      case "image":
      case "link":
        Be("error", r), Be("load", r);
        break;
      case "details":
        Be("toggle", r);
        break;
      case "input":
        Be("invalid", r), Xp(
          r,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        ), ll(r);
        break;
      case "select":
        Be("invalid", r);
        break;
      case "textarea":
        Be("invalid", r), Jp(r, l.value, l.defaultValue, l.children), ll(r);
    }
    s = l.children, typeof s != "string" && typeof s != "number" && typeof s != "bigint" || r.textContent === "" + s || l.suppressHydrationWarning === !0 || Jv(r.textContent, s) ? (l.popover != null && (Be("beforetoggle", r), Be("toggle", r)), l.onScroll != null && Be("scroll", r), l.onScrollEnd != null && Be("scrollend", r), l.onClick != null && (r.onclick = nu), r = !0) : r = !1, r || Za(t);
  }
  function zm(t) {
    for (ln = t.return; ln; )
      switch (ln.tag) {
        case 5:
        case 13:
          hr = !1;
          return;
        case 27:
        case 3:
          hr = !0;
          return;
        default:
          ln = ln.return;
      }
  }
  function zs(t) {
    if (t !== ln) return !1;
    if (!Je) return zm(t), Je = !0, !1;
    var r = t.tag, s;
    if ((s = r !== 3 && r !== 27) && ((s = r === 5) && (s = t.type, s = !(s !== "form" && s !== "button") || kd(t.type, t.memoizedProps)), s = !s), s && bt && Za(t), zm(t), r === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(i(317));
      e: {
        for (t = t.nextSibling, r = 0; t; ) {
          if (t.nodeType === 8)
            if (s = t.data, s === "/$") {
              if (r === 0) {
                bt = rr(t.nextSibling);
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
      r === 27 ? (r = bt, ga(t.type) ? (t = zd, zd = null, bt = t) : bt = r) : bt = ln ? rr(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ls() {
    bt = ln = null, Je = !1;
  }
  function Lm() {
    var t = qa;
    return t !== null && (gn === null ? gn = t : gn.push.apply(
      gn,
      t
    ), qa = null), t;
  }
  function Is(t) {
    qa === null ? qa = [t] : qa.push(t);
  }
  var gf = J(null), Ga = null, Rr = null;
  function ta(t, r, s) {
    se(gf, r._currentValue), r._currentValue = s;
  }
  function zr(t) {
    t._currentValue = gf.current, ie(gf);
  }
  function vf(t, r, s) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & r) !== r ? (t.childLanes |= r, l !== null && (l.childLanes |= r)) : l !== null && (l.childLanes & r) !== r && (l.childLanes |= r), t === s) break;
      t = t.return;
    }
  }
  function yf(t, r, s, l) {
    var h = t.child;
    for (h !== null && (h.return = t); h !== null; ) {
      var _ = h.dependencies;
      if (_ !== null) {
        var C = h.child;
        _ = _.firstContext;
        e: for (; _ !== null; ) {
          var O = _;
          _ = h;
          for (var z = 0; z < r.length; z++)
            if (O.context === r[z]) {
              _.lanes |= s, O = _.alternate, O !== null && (O.lanes |= s), vf(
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
        C.lanes |= s, _ = C.alternate, _ !== null && (_.lanes |= s), vf(C, s, t), C = null;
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
          En(h.pendingProps.value, C.value) || (t !== null ? t.push(O) : t = [O]);
        }
      } else if (h === ye.current) {
        if (C = h.alternate, C === null) throw Error(i(387));
        C.memoizedState.memoizedState !== h.memoizedState.memoizedState && (t !== null ? t.push(po) : t = [po]);
      }
      h = h.return;
    }
    t !== null && yf(
      r,
      t,
      s,
      l
    ), r.flags |= 262144;
  }
  function wl(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!En(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Va(t) {
    Ga = t, Rr = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function rn(t) {
    return Im(Ga, t);
  }
  function El(t, r) {
    return Ga === null && Va(t), Im(t, r);
  }
  function Im(t, r) {
    var s = r._currentValue;
    if (r = { context: r, memoizedValue: s, next: null }, Rr === null) {
      if (t === null) throw Error(i(308));
      Rr = r, t.dependencies = { lanes: 0, firstContext: r }, t.flags |= 524288;
    } else Rr = Rr.next = r;
    return s;
  }
  var O2 = typeof AbortController < "u" ? AbortController : function() {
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
  }, D2 = e.unstable_scheduleCallback, k2 = e.unstable_NormalPriority, Rt = {
    $$typeof: D,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function _f() {
    return {
      controller: new O2(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Bs(t) {
    t.refCount--, t.refCount === 0 && D2(k2, function() {
      t.controller.abort();
    });
  }
  var Us = null, bf = 0, Li = 0, Ii = null;
  function M2(t, r) {
    if (Us === null) {
      var s = Us = [];
      bf = 0, Li = xd(), Ii = {
        status: "pending",
        value: void 0,
        then: function(l) {
          s.push(l);
        }
      };
    }
    return bf++, r.then(Pm, Pm), r;
  }
  function Pm() {
    if (--bf === 0 && Us !== null) {
      Ii !== null && (Ii.status = "fulfilled");
      var t = Us;
      Us = null, Li = 0, Ii = null;
      for (var r = 0; r < t.length; r++) (0, t[r])();
    }
  }
  function j2(t, r) {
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
  var Bm = B.S;
  B.S = function(t, r) {
    typeof r == "object" && r !== null && typeof r.then == "function" && M2(t, r), Bm !== null && Bm(t, r);
  };
  var Ya = J(null);
  function Sf() {
    var t = Ya.current;
    return t !== null ? t : ut.pooledCache;
  }
  function Cl(t, r) {
    r === null ? se(Ya, Ya.current) : se(Ya, r.pool);
  }
  function Um() {
    var t = Sf();
    return t === null ? null : { parent: Rt._currentValue, pool: t };
  }
  var Fs = Error(i(460)), Fm = Error(i(474)), Al = Error(i(542)), xf = { then: function() {
  } };
  function Hm(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Nl() {
  }
  function qm(t, r, s) {
    switch (s = t[s], s === void 0 ? t.push(r) : s !== r && (r.then(Nl, Nl), r = s), r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw t = r.reason, Gm(t), t;
      default:
        if (typeof r.status == "string") r.then(Nl, Nl);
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
            throw t = r.reason, Gm(t), t;
        }
        throw Hs = r, Fs;
    }
  }
  var Hs = null;
  function Zm() {
    if (Hs === null) throw Error(i(459));
    var t = Hs;
    return Hs = null, t;
  }
  function Gm(t) {
    if (t === Fs || t === Al)
      throw Error(i(483));
  }
  var na = !1;
  function wf(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ef(t, r) {
    t = t.updateQueue, r.updateQueue === t && (r.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function ra(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function aa(t, r, s) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Ke & 2) !== 0) {
      var h = l.pending;
      return h === null ? r.next = r : (r.next = h.next, h.next = r), l.pending = r, r = _l(t), km(t, null, s), r;
    }
    return yl(t, l, r, s), _l(t);
  }
  function qs(t, r, s) {
    if (r = r.updateQueue, r !== null && (r = r.shared, (s & 4194048) !== 0)) {
      var l = r.lanes;
      l &= t.pendingLanes, s |= l, r.lanes = s, Y(t, s);
    }
  }
  function Cf(t, r) {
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
  var Af = !1;
  function Zs() {
    if (Af) {
      var t = Ii;
      if (t !== null) throw t;
    }
  }
  function Gs(t, r, s, l) {
    Af = !1;
    var h = t.updateQueue;
    na = !1;
    var _ = h.firstBaseUpdate, C = h.lastBaseUpdate, O = h.shared.pending;
    if (O !== null) {
      h.shared.pending = null;
      var z = O, H = z.next;
      z.next = null, C === null ? _ = H : C.next = H, C = z;
      var W = t.alternate;
      W !== null && (W = W.updateQueue, O = W.lastBaseUpdate, O !== C && (O === null ? W.firstBaseUpdate = H : O.next = H, W.lastBaseUpdate = z));
    }
    if (_ !== null) {
      var re = h.baseState;
      C = 0, W = H = z = null, O = _;
      do {
        var G = O.lane & -536870913, V = G !== O.lane;
        if (V ? (Ve & G) === G : (l & G) === G) {
          G !== 0 && G === Li && (Af = !0), W !== null && (W = W.next = {
            lane: 0,
            tag: O.tag,
            payload: O.payload,
            callback: null,
            next: null
          });
          e: {
            var Te = t, Ce = O;
            G = r;
            var at = s;
            switch (Ce.tag) {
              case 1:
                if (Te = Ce.payload, typeof Te == "function") {
                  re = Te.call(at, re, G);
                  break e;
                }
                re = Te;
                break e;
              case 3:
                Te.flags = Te.flags & -65537 | 128;
              case 0:
                if (Te = Ce.payload, G = typeof Te == "function" ? Te.call(at, re, G) : Te, G == null) break e;
                re = g({}, re, G);
                break e;
              case 2:
                na = !0;
            }
          }
          G = O.callback, G !== null && (t.flags |= 64, V && (t.flags |= 8192), V = h.callbacks, V === null ? h.callbacks = [G] : V.push(G));
        } else
          V = {
            lane: G,
            tag: O.tag,
            payload: O.payload,
            callback: O.callback,
            next: null
          }, W === null ? (H = W = V, z = re) : W = W.next = V, C |= G;
        if (O = O.next, O === null) {
          if (O = h.shared.pending, O === null)
            break;
          V = O, O = V.next, V.next = null, h.lastBaseUpdate = V, h.shared.pending = null;
        }
      } while (!0);
      W === null && (z = re), h.baseState = z, h.firstBaseUpdate = H, h.lastBaseUpdate = W, _ === null && (h.shared.lanes = 0), da |= C, t.lanes = C, t.memoizedState = re;
    }
  }
  function Vm(t, r) {
    if (typeof t != "function")
      throw Error(i(191, t));
    t.call(r);
  }
  function Ym(t, r) {
    var s = t.callbacks;
    if (s !== null)
      for (t.callbacks = null, t = 0; t < s.length; t++)
        Vm(s[t], r);
  }
  var Pi = J(null), Tl = J(0);
  function $m(t, r) {
    t = Hr, se(Tl, t), se(Pi, r), Hr = t | r.baseLanes;
  }
  function Nf() {
    se(Tl, Hr), se(Pi, Pi.current);
  }
  function Tf() {
    Hr = Tl.current, ie(Pi), ie(Tl);
  }
  var ia = 0, Le = null, nt = null, Tt = null, Ol = !1, Bi = !1, $a = !1, Dl = 0, Vs = 0, Ui = null, R2 = 0;
  function Ct() {
    throw Error(i(321));
  }
  function Of(t, r) {
    if (r === null) return !1;
    for (var s = 0; s < r.length && s < t.length; s++)
      if (!En(t[s], r[s])) return !1;
    return !0;
  }
  function Df(t, r, s, l, h, _) {
    return ia = _, Le = r, r.memoizedState = null, r.updateQueue = null, r.lanes = 0, B.H = t === null || t.memoizedState === null ? kg : Mg, $a = !1, _ = s(l, h), $a = !1, Bi && (_ = Qm(
      r,
      s,
      l,
      h
    )), Xm(t), _;
  }
  function Xm(t) {
    B.H = Ll;
    var r = nt !== null && nt.next !== null;
    if (ia = 0, Tt = nt = Le = null, Ol = !1, Vs = 0, Ui = null, r) throw Error(i(300));
    t === null || Ht || (t = t.dependencies, t !== null && wl(t) && (Ht = !0));
  }
  function Qm(t, r, s, l) {
    Le = t;
    var h = 0;
    do {
      if (Bi && (Ui = null), Vs = 0, Bi = !1, 25 <= h) throw Error(i(301));
      if (h += 1, Tt = nt = null, t.updateQueue != null) {
        var _ = t.updateQueue;
        _.lastEffect = null, _.events = null, _.stores = null, _.memoCache != null && (_.memoCache.index = 0);
      }
      B.H = F2, _ = r(s, l);
    } while (Bi);
    return _;
  }
  function z2() {
    var t = B.H, r = t.useState()[0];
    return r = typeof r.then == "function" ? Ys(r) : r, t = t.useState()[0], (nt !== null ? nt.memoizedState : null) !== t && (Le.flags |= 1024), r;
  }
  function kf() {
    var t = Dl !== 0;
    return Dl = 0, t;
  }
  function Mf(t, r, s) {
    r.updateQueue = t.updateQueue, r.flags &= -2053, t.lanes &= ~s;
  }
  function jf(t) {
    if (Ol) {
      for (t = t.memoizedState; t !== null; ) {
        var r = t.queue;
        r !== null && (r.pending = null), t = t.next;
      }
      Ol = !1;
    }
    ia = 0, Tt = nt = Le = null, Bi = !1, Vs = Dl = 0, Ui = null;
  }
  function pn() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Tt === null ? Le.memoizedState = Tt = t : Tt = Tt.next = t, Tt;
  }
  function Ot() {
    if (nt === null) {
      var t = Le.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = nt.next;
    var r = Tt === null ? Le.memoizedState : Tt.next;
    if (r !== null)
      Tt = r, nt = t;
    else {
      if (t === null)
        throw Le.alternate === null ? Error(i(467)) : Error(i(310));
      nt = t, t = {
        memoizedState: nt.memoizedState,
        baseState: nt.baseState,
        baseQueue: nt.baseQueue,
        queue: nt.queue,
        next: null
      }, Tt === null ? Le.memoizedState = Tt = t : Tt = Tt.next = t;
    }
    return Tt;
  }
  function Rf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ys(t) {
    var r = Vs;
    return Vs += 1, Ui === null && (Ui = []), t = qm(Ui, t, r), r = Le, (Tt === null ? r.memoizedState : Tt.next) === null && (r = r.alternate, B.H = r === null || r.memoizedState === null ? kg : Mg), t;
  }
  function kl(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Ys(t);
      if (t.$$typeof === D) return rn(t);
    }
    throw Error(i(438, String(t)));
  }
  function zf(t) {
    var r = null, s = Le.updateQueue;
    if (s !== null && (r = s.memoCache), r == null) {
      var l = Le.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (r = {
        data: l.data.map(function(h) {
          return h.slice();
        }),
        index: 0
      })));
    }
    if (r == null && (r = { data: [], index: 0 }), s === null && (s = Rf(), Le.updateQueue = s), s.memoCache = r, s = r.data[r.index], s === void 0)
      for (s = r.data[r.index] = Array(t), l = 0; l < t; l++)
        s[l] = L;
    return r.index++, s;
  }
  function Lr(t, r) {
    return typeof r == "function" ? r(t) : r;
  }
  function Ml(t) {
    var r = Ot();
    return Lf(r, nt, t);
  }
  function Lf(t, r, s) {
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
      var O = C = null, z = null, H = r, W = !1;
      do {
        var re = H.lane & -536870913;
        if (re !== H.lane ? (Ve & re) === re : (ia & re) === re) {
          var G = H.revertLane;
          if (G === 0)
            z !== null && (z = z.next = {
              lane: 0,
              revertLane: 0,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }), re === Li && (W = !0);
          else if ((ia & G) === G) {
            H = H.next, G === Li && (W = !0);
            continue;
          } else
            re = {
              lane: 0,
              revertLane: H.revertLane,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }, z === null ? (O = z = re, C = _) : z = z.next = re, Le.lanes |= G, da |= G;
          re = H.action, $a && s(_, re), _ = H.hasEagerState ? H.eagerState : s(_, re);
        } else
          G = {
            lane: re,
            revertLane: H.revertLane,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          }, z === null ? (O = z = G, C = _) : z = z.next = G, Le.lanes |= re, da |= re;
        H = H.next;
      } while (H !== null && H !== r);
      if (z === null ? C = _ : z.next = O, !En(_, t.memoizedState) && (Ht = !0, W && (s = Ii, s !== null)))
        throw s;
      t.memoizedState = _, t.baseState = C, t.baseQueue = z, l.lastRenderedState = _;
    }
    return h === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function If(t) {
    var r = Ot(), s = r.queue;
    if (s === null) throw Error(i(311));
    s.lastRenderedReducer = t;
    var l = s.dispatch, h = s.pending, _ = r.memoizedState;
    if (h !== null) {
      s.pending = null;
      var C = h = h.next;
      do
        _ = t(_, C.action), C = C.next;
      while (C !== h);
      En(_, r.memoizedState) || (Ht = !0), r.memoizedState = _, r.baseQueue === null && (r.baseState = _), s.lastRenderedState = _;
    }
    return [_, l];
  }
  function Jm(t, r, s) {
    var l = Le, h = Ot(), _ = Je;
    if (_) {
      if (s === void 0) throw Error(i(407));
      s = s();
    } else s = r();
    var C = !En(
      (nt || h).memoizedState,
      s
    );
    C && (h.memoizedState = s, Ht = !0), h = h.queue;
    var O = eg.bind(null, l, h, t);
    if ($s(2048, 8, O, [t]), h.getSnapshot !== r || C || Tt !== null && Tt.memoizedState.tag & 1) {
      if (l.flags |= 2048, Fi(
        9,
        jl(),
        Wm.bind(
          null,
          l,
          h,
          s,
          r
        ),
        null
      ), ut === null) throw Error(i(349));
      _ || (ia & 124) !== 0 || Km(l, r, s);
    }
    return s;
  }
  function Km(t, r, s) {
    t.flags |= 16384, t = { getSnapshot: r, value: s }, r = Le.updateQueue, r === null ? (r = Rf(), Le.updateQueue = r, r.stores = [t]) : (s = r.stores, s === null ? r.stores = [t] : s.push(t));
  }
  function Wm(t, r, s, l) {
    r.value = s, r.getSnapshot = l, tg(r) && ng(t);
  }
  function eg(t, r, s) {
    return s(function() {
      tg(r) && ng(t);
    });
  }
  function tg(t) {
    var r = t.getSnapshot;
    t = t.value;
    try {
      var s = r();
      return !En(t, s);
    } catch {
      return !0;
    }
  }
  function ng(t) {
    var r = Mi(t, 2);
    r !== null && Dn(r, t, 2);
  }
  function Pf(t) {
    var r = pn();
    if (typeof t == "function") {
      var s = t;
      if (t = s(), $a) {
        In(!0);
        try {
          s();
        } finally {
          In(!1);
        }
      }
    }
    return r.memoizedState = r.baseState = t, r.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Lr,
      lastRenderedState: t
    }, r;
  }
  function rg(t, r, s, l) {
    return t.baseState = s, Lf(
      t,
      nt,
      typeof l == "function" ? l : Lr
    );
  }
  function L2(t, r, s, l, h) {
    if (zl(t)) throw Error(i(485));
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
      B.T !== null ? s(!0) : _.isTransition = !1, l(_), s = r.pending, s === null ? (_.next = r.pending = _, ag(r, _)) : (_.next = s.next, r.pending = s.next = _);
    }
  }
  function ag(t, r) {
    var s = r.action, l = r.payload, h = t.state;
    if (r.isTransition) {
      var _ = B.T, C = {};
      B.T = C;
      try {
        var O = s(h, l), z = B.S;
        z !== null && z(C, O), ig(t, r, O);
      } catch (H) {
        Bf(t, r, H);
      } finally {
        B.T = _;
      }
    } else
      try {
        _ = s(h, l), ig(t, r, _);
      } catch (H) {
        Bf(t, r, H);
      }
  }
  function ig(t, r, s) {
    s !== null && typeof s == "object" && typeof s.then == "function" ? s.then(
      function(l) {
        sg(t, r, l);
      },
      function(l) {
        return Bf(t, r, l);
      }
    ) : sg(t, r, s);
  }
  function sg(t, r, s) {
    r.status = "fulfilled", r.value = s, og(r), t.state = s, r = t.pending, r !== null && (s = r.next, s === r ? t.pending = null : (s = s.next, r.next = s, ag(t, s)));
  }
  function Bf(t, r, s) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        r.status = "rejected", r.reason = s, og(r), r = r.next;
      while (r !== l);
    }
    t.action = null;
  }
  function og(t) {
    t = t.listeners;
    for (var r = 0; r < t.length; r++) (0, t[r])();
  }
  function lg(t, r) {
    return r;
  }
  function ug(t, r) {
    if (Je) {
      var s = ut.formState;
      if (s !== null) {
        e: {
          var l = Le;
          if (Je) {
            if (bt) {
              t: {
                for (var h = bt, _ = hr; h.nodeType !== 8; ) {
                  if (!_) {
                    h = null;
                    break t;
                  }
                  if (h = rr(
                    h.nextSibling
                  ), h === null) {
                    h = null;
                    break t;
                  }
                }
                _ = h.data, h = _ === "F!" || _ === "F" ? h : null;
              }
              if (h) {
                bt = rr(
                  h.nextSibling
                ), l = h.data === "F!";
                break e;
              }
            }
            Za(l);
          }
          l = !1;
        }
        l && (r = s[0]);
      }
    }
    return s = pn(), s.memoizedState = s.baseState = r, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: lg,
      lastRenderedState: r
    }, s.queue = l, s = Tg.bind(
      null,
      Le,
      l
    ), l.dispatch = s, l = Pf(!1), _ = Zf.bind(
      null,
      Le,
      !1,
      l.queue
    ), l = pn(), h = {
      state: r,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = h, s = L2.bind(
      null,
      Le,
      h,
      _,
      s
    ), h.dispatch = s, l.memoizedState = t, [r, s, !1];
  }
  function cg(t) {
    var r = Ot();
    return fg(r, nt, t);
  }
  function fg(t, r, s) {
    if (r = Lf(
      t,
      r,
      lg
    )[0], t = Ml(Lr)[0], typeof r == "object" && r !== null && typeof r.then == "function")
      try {
        var l = Ys(r);
      } catch (C) {
        throw C === Fs ? Al : C;
      }
    else l = r;
    r = Ot();
    var h = r.queue, _ = h.dispatch;
    return s !== r.memoizedState && (Le.flags |= 2048, Fi(
      9,
      jl(),
      I2.bind(null, h, s),
      null
    )), [l, _, t];
  }
  function I2(t, r) {
    t.action = r;
  }
  function dg(t) {
    var r = Ot(), s = nt;
    if (s !== null)
      return fg(r, s, t);
    Ot(), r = r.memoizedState, s = Ot();
    var l = s.queue.dispatch;
    return s.memoizedState = t, [r, l, !1];
  }
  function Fi(t, r, s, l) {
    return t = { tag: t, create: s, deps: l, inst: r, next: null }, r = Le.updateQueue, r === null && (r = Rf(), Le.updateQueue = r), s = r.lastEffect, s === null ? r.lastEffect = t.next = t : (l = s.next, s.next = t, t.next = l, r.lastEffect = t), t;
  }
  function jl() {
    return { destroy: void 0, resource: void 0 };
  }
  function hg() {
    return Ot().memoizedState;
  }
  function Rl(t, r, s, l) {
    var h = pn();
    l = l === void 0 ? null : l, Le.flags |= t, h.memoizedState = Fi(
      1 | r,
      jl(),
      s,
      l
    );
  }
  function $s(t, r, s, l) {
    var h = Ot();
    l = l === void 0 ? null : l;
    var _ = h.memoizedState.inst;
    nt !== null && l !== null && Of(l, nt.memoizedState.deps) ? h.memoizedState = Fi(r, _, s, l) : (Le.flags |= t, h.memoizedState = Fi(
      1 | r,
      _,
      s,
      l
    ));
  }
  function pg(t, r) {
    Rl(8390656, 8, t, r);
  }
  function mg(t, r) {
    $s(2048, 8, t, r);
  }
  function gg(t, r) {
    return $s(4, 2, t, r);
  }
  function vg(t, r) {
    return $s(4, 4, t, r);
  }
  function yg(t, r) {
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
  function _g(t, r, s) {
    s = s != null ? s.concat([t]) : null, $s(4, 4, yg.bind(null, r, t), s);
  }
  function Uf() {
  }
  function bg(t, r) {
    var s = Ot();
    r = r === void 0 ? null : r;
    var l = s.memoizedState;
    return r !== null && Of(r, l[1]) ? l[0] : (s.memoizedState = [t, r], t);
  }
  function Sg(t, r) {
    var s = Ot();
    r = r === void 0 ? null : r;
    var l = s.memoizedState;
    if (r !== null && Of(r, l[1]))
      return l[0];
    if (l = t(), $a) {
      In(!0);
      try {
        t();
      } finally {
        In(!1);
      }
    }
    return s.memoizedState = [l, r], l;
  }
  function Ff(t, r, s) {
    return s === void 0 || (ia & 1073741824) !== 0 ? t.memoizedState = r : (t.memoizedState = s, t = Ev(), Le.lanes |= t, da |= t, s);
  }
  function xg(t, r, s, l) {
    return En(s, r) ? s : Pi.current !== null ? (t = Ff(t, s, l), En(t, r) || (Ht = !0), t) : (ia & 42) === 0 ? (Ht = !0, t.memoizedState = s) : (t = Ev(), Le.lanes |= t, da |= t, r);
  }
  function wg(t, r, s, l, h) {
    var _ = ee.p;
    ee.p = _ !== 0 && 8 > _ ? _ : 8;
    var C = B.T, O = {};
    B.T = O, Zf(t, !1, r, s);
    try {
      var z = h(), H = B.S;
      if (H !== null && H(O, z), z !== null && typeof z == "object" && typeof z.then == "function") {
        var W = j2(
          z,
          l
        );
        Xs(
          t,
          r,
          W,
          On(t)
        );
      } else
        Xs(
          t,
          r,
          l,
          On(t)
        );
    } catch (re) {
      Xs(
        t,
        r,
        { then: function() {
        }, status: "rejected", reason: re },
        On()
      );
    } finally {
      ee.p = _, B.T = C;
    }
  }
  function P2() {
  }
  function Hf(t, r, s, l) {
    if (t.tag !== 5) throw Error(i(476));
    var h = Eg(t).queue;
    wg(
      t,
      h,
      r,
      le,
      s === null ? P2 : function() {
        return Cg(t), s(l);
      }
    );
  }
  function Eg(t) {
    var r = t.memoizedState;
    if (r !== null) return r;
    r = {
      memoizedState: le,
      baseState: le,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Lr,
        lastRenderedState: le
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
        lastRenderedReducer: Lr,
        lastRenderedState: s
      },
      next: null
    }, t.memoizedState = r, t = t.alternate, t !== null && (t.memoizedState = r), r;
  }
  function Cg(t) {
    var r = Eg(t).next.queue;
    Xs(t, r, {}, On());
  }
  function qf() {
    return rn(po);
  }
  function Ag() {
    return Ot().memoizedState;
  }
  function Ng() {
    return Ot().memoizedState;
  }
  function B2(t) {
    for (var r = t.return; r !== null; ) {
      switch (r.tag) {
        case 24:
        case 3:
          var s = On();
          t = ra(s);
          var l = aa(r, t, s);
          l !== null && (Dn(l, r, s), qs(l, r, s)), r = { cache: _f() }, t.payload = r;
          return;
      }
      r = r.return;
    }
  }
  function U2(t, r, s) {
    var l = On();
    s = {
      lane: l,
      revertLane: 0,
      action: s,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zl(t) ? Og(r, s) : (s = uf(t, r, s, l), s !== null && (Dn(s, t, l), Dg(s, r, l)));
  }
  function Tg(t, r, s) {
    var l = On();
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
    if (zl(t)) Og(r, h);
    else {
      var _ = t.alternate;
      if (t.lanes === 0 && (_ === null || _.lanes === 0) && (_ = r.lastRenderedReducer, _ !== null))
        try {
          var C = r.lastRenderedState, O = _(C, s);
          if (h.hasEagerState = !0, h.eagerState = O, En(O, C))
            return yl(t, r, h, 0), ut === null && vl(), !1;
        } catch {
        } finally {
        }
      if (s = uf(t, r, h, l), s !== null)
        return Dn(s, t, l), Dg(s, r, l), !0;
    }
    return !1;
  }
  function Zf(t, r, s, l) {
    if (l = {
      lane: 2,
      revertLane: xd(),
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zl(t)) {
      if (r) throw Error(i(479));
    } else
      r = uf(
        t,
        s,
        l,
        2
      ), r !== null && Dn(r, t, 2);
  }
  function zl(t) {
    var r = t.alternate;
    return t === Le || r !== null && r === Le;
  }
  function Og(t, r) {
    Bi = Ol = !0;
    var s = t.pending;
    s === null ? r.next = r : (r.next = s.next, s.next = r), t.pending = r;
  }
  function Dg(t, r, s) {
    if ((s & 4194048) !== 0) {
      var l = r.lanes;
      l &= t.pendingLanes, s |= l, r.lanes = s, Y(t, s);
    }
  }
  var Ll = {
    readContext: rn,
    use: kl,
    useCallback: Ct,
    useContext: Ct,
    useEffect: Ct,
    useImperativeHandle: Ct,
    useLayoutEffect: Ct,
    useInsertionEffect: Ct,
    useMemo: Ct,
    useReducer: Ct,
    useRef: Ct,
    useState: Ct,
    useDebugValue: Ct,
    useDeferredValue: Ct,
    useTransition: Ct,
    useSyncExternalStore: Ct,
    useId: Ct,
    useHostTransitionStatus: Ct,
    useFormState: Ct,
    useActionState: Ct,
    useOptimistic: Ct,
    useMemoCache: Ct,
    useCacheRefresh: Ct
  }, kg = {
    readContext: rn,
    use: kl,
    useCallback: function(t, r) {
      return pn().memoizedState = [
        t,
        r === void 0 ? null : r
      ], t;
    },
    useContext: rn,
    useEffect: pg,
    useImperativeHandle: function(t, r, s) {
      s = s != null ? s.concat([t]) : null, Rl(
        4194308,
        4,
        yg.bind(null, r, t),
        s
      );
    },
    useLayoutEffect: function(t, r) {
      return Rl(4194308, 4, t, r);
    },
    useInsertionEffect: function(t, r) {
      Rl(4, 2, t, r);
    },
    useMemo: function(t, r) {
      var s = pn();
      r = r === void 0 ? null : r;
      var l = t();
      if ($a) {
        In(!0);
        try {
          t();
        } finally {
          In(!1);
        }
      }
      return s.memoizedState = [l, r], l;
    },
    useReducer: function(t, r, s) {
      var l = pn();
      if (s !== void 0) {
        var h = s(r);
        if ($a) {
          In(!0);
          try {
            s(r);
          } finally {
            In(!1);
          }
        }
      } else h = r;
      return l.memoizedState = l.baseState = h, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: h
      }, l.queue = t, t = t.dispatch = U2.bind(
        null,
        Le,
        t
      ), [l.memoizedState, t];
    },
    useRef: function(t) {
      var r = pn();
      return t = { current: t }, r.memoizedState = t;
    },
    useState: function(t) {
      t = Pf(t);
      var r = t.queue, s = Tg.bind(null, Le, r);
      return r.dispatch = s, [t.memoizedState, s];
    },
    useDebugValue: Uf,
    useDeferredValue: function(t, r) {
      var s = pn();
      return Ff(s, t, r);
    },
    useTransition: function() {
      var t = Pf(!1);
      return t = wg.bind(
        null,
        Le,
        t.queue,
        !0,
        !1
      ), pn().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, r, s) {
      var l = Le, h = pn();
      if (Je) {
        if (s === void 0)
          throw Error(i(407));
        s = s();
      } else {
        if (s = r(), ut === null)
          throw Error(i(349));
        (Ve & 124) !== 0 || Km(l, r, s);
      }
      h.memoizedState = s;
      var _ = { value: s, getSnapshot: r };
      return h.queue = _, pg(eg.bind(null, l, _, t), [
        t
      ]), l.flags |= 2048, Fi(
        9,
        jl(),
        Wm.bind(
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
      var t = pn(), r = ut.identifierPrefix;
      if (Je) {
        var s = jr, l = Mr;
        s = (l & ~(1 << 32 - Yt(l) - 1)).toString(32) + s, r = "«" + r + "R" + s, s = Dl++, 0 < s && (r += "H" + s.toString(32)), r += "»";
      } else
        s = R2++, r = "«" + r + "r" + s.toString(32) + "»";
      return t.memoizedState = r;
    },
    useHostTransitionStatus: qf,
    useFormState: ug,
    useActionState: ug,
    useOptimistic: function(t) {
      var r = pn();
      r.memoizedState = r.baseState = t;
      var s = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return r.queue = s, r = Zf.bind(
        null,
        Le,
        !0,
        s
      ), s.dispatch = r, [t, r];
    },
    useMemoCache: zf,
    useCacheRefresh: function() {
      return pn().memoizedState = B2.bind(
        null,
        Le
      );
    }
  }, Mg = {
    readContext: rn,
    use: kl,
    useCallback: bg,
    useContext: rn,
    useEffect: mg,
    useImperativeHandle: _g,
    useInsertionEffect: gg,
    useLayoutEffect: vg,
    useMemo: Sg,
    useReducer: Ml,
    useRef: hg,
    useState: function() {
      return Ml(Lr);
    },
    useDebugValue: Uf,
    useDeferredValue: function(t, r) {
      var s = Ot();
      return xg(
        s,
        nt.memoizedState,
        t,
        r
      );
    },
    useTransition: function() {
      var t = Ml(Lr)[0], r = Ot().memoizedState;
      return [
        typeof t == "boolean" ? t : Ys(t),
        r
      ];
    },
    useSyncExternalStore: Jm,
    useId: Ag,
    useHostTransitionStatus: qf,
    useFormState: cg,
    useActionState: cg,
    useOptimistic: function(t, r) {
      var s = Ot();
      return rg(s, nt, t, r);
    },
    useMemoCache: zf,
    useCacheRefresh: Ng
  }, F2 = {
    readContext: rn,
    use: kl,
    useCallback: bg,
    useContext: rn,
    useEffect: mg,
    useImperativeHandle: _g,
    useInsertionEffect: gg,
    useLayoutEffect: vg,
    useMemo: Sg,
    useReducer: If,
    useRef: hg,
    useState: function() {
      return If(Lr);
    },
    useDebugValue: Uf,
    useDeferredValue: function(t, r) {
      var s = Ot();
      return nt === null ? Ff(s, t, r) : xg(
        s,
        nt.memoizedState,
        t,
        r
      );
    },
    useTransition: function() {
      var t = If(Lr)[0], r = Ot().memoizedState;
      return [
        typeof t == "boolean" ? t : Ys(t),
        r
      ];
    },
    useSyncExternalStore: Jm,
    useId: Ag,
    useHostTransitionStatus: qf,
    useFormState: dg,
    useActionState: dg,
    useOptimistic: function(t, r) {
      var s = Ot();
      return nt !== null ? rg(s, nt, t, r) : (s.baseState = t, [t, s.queue.dispatch]);
    },
    useMemoCache: zf,
    useCacheRefresh: Ng
  }, Hi = null, Qs = 0;
  function Il(t) {
    var r = Qs;
    return Qs += 1, Hi === null && (Hi = []), qm(Hi, t, r);
  }
  function Js(t, r) {
    r = r.props.ref, t.ref = r !== void 0 ? r : null;
  }
  function Pl(t, r) {
    throw r.$$typeof === b ? Error(i(525)) : (t = Object.prototype.toString.call(r), Error(
      i(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : t
      )
    ));
  }
  function jg(t) {
    var r = t._init;
    return r(t._payload);
  }
  function Rg(t) {
    function r(U, I) {
      if (t) {
        var F = U.deletions;
        F === null ? (U.deletions = [I], U.flags |= 16) : F.push(I);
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
      return U = kr(U, I), U.index = 0, U.sibling = null, U;
    }
    function _(U, I, F) {
      return U.index = F, t ? (F = U.alternate, F !== null ? (F = F.index, F < I ? (U.flags |= 67108866, I) : F) : (U.flags |= 67108866, I)) : (U.flags |= 1048576, I);
    }
    function C(U) {
      return t && U.alternate === null && (U.flags |= 67108866), U;
    }
    function O(U, I, F, ne) {
      return I === null || I.tag !== 6 ? (I = ff(F, U.mode, ne), I.return = U, I) : (I = h(I, F), I.return = U, I);
    }
    function z(U, I, F, ne) {
      var ge = F.type;
      return ge === p ? W(
        U,
        I,
        F.props.children,
        ne,
        F.key
      ) : I !== null && (I.elementType === ge || typeof ge == "object" && ge !== null && ge.$$typeof === P && jg(ge) === I.type) ? (I = h(I, F.props), Js(I, F), I.return = U, I) : (I = bl(
        F.type,
        F.key,
        F.props,
        null,
        U.mode,
        ne
      ), Js(I, F), I.return = U, I);
    }
    function H(U, I, F, ne) {
      return I === null || I.tag !== 4 || I.stateNode.containerInfo !== F.containerInfo || I.stateNode.implementation !== F.implementation ? (I = df(F, U.mode, ne), I.return = U, I) : (I = h(I, F.children || []), I.return = U, I);
    }
    function W(U, I, F, ne, ge) {
      return I === null || I.tag !== 7 ? (I = Ua(
        F,
        U.mode,
        ne,
        ge
      ), I.return = U, I) : (I = h(I, F), I.return = U, I);
    }
    function re(U, I, F) {
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return I = ff(
          "" + I,
          U.mode,
          F
        ), I.return = U, I;
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case y:
            return F = bl(
              I.type,
              I.key,
              I.props,
              null,
              U.mode,
              F
            ), Js(F, I), F.return = U, F;
          case v:
            return I = df(
              I,
              U.mode,
              F
            ), I.return = U, I;
          case P:
            var ne = I._init;
            return I = ne(I._payload), re(U, I, F);
        }
        if (pe(I) || X(I))
          return I = Ua(
            I,
            U.mode,
            F,
            null
          ), I.return = U, I;
        if (typeof I.then == "function")
          return re(U, Il(I), F);
        if (I.$$typeof === D)
          return re(
            U,
            El(U, I),
            F
          );
        Pl(U, I);
      }
      return null;
    }
    function G(U, I, F, ne) {
      var ge = I !== null ? I.key : null;
      if (typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint")
        return ge !== null ? null : O(U, I, "" + F, ne);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case y:
            return F.key === ge ? z(U, I, F, ne) : null;
          case v:
            return F.key === ge ? H(U, I, F, ne) : null;
          case P:
            return ge = F._init, F = ge(F._payload), G(U, I, F, ne);
        }
        if (pe(F) || X(F))
          return ge !== null ? null : W(U, I, F, ne, null);
        if (typeof F.then == "function")
          return G(
            U,
            I,
            Il(F),
            ne
          );
        if (F.$$typeof === D)
          return G(
            U,
            I,
            El(U, F),
            ne
          );
        Pl(U, F);
      }
      return null;
    }
    function V(U, I, F, ne, ge) {
      if (typeof ne == "string" && ne !== "" || typeof ne == "number" || typeof ne == "bigint")
        return U = U.get(F) || null, O(I, U, "" + ne, ge);
      if (typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case y:
            return U = U.get(
              ne.key === null ? F : ne.key
            ) || null, z(I, U, ne, ge);
          case v:
            return U = U.get(
              ne.key === null ? F : ne.key
            ) || null, H(I, U, ne, ge);
          case P:
            var Ie = ne._init;
            return ne = Ie(ne._payload), V(
              U,
              I,
              F,
              ne,
              ge
            );
        }
        if (pe(ne) || X(ne))
          return U = U.get(F) || null, W(I, U, ne, ge, null);
        if (typeof ne.then == "function")
          return V(
            U,
            I,
            F,
            Il(ne),
            ge
          );
        if (ne.$$typeof === D)
          return V(
            U,
            I,
            F,
            El(I, ne),
            ge
          );
        Pl(I, ne);
      }
      return null;
    }
    function Te(U, I, F, ne) {
      for (var ge = null, Ie = null, xe = I, Ne = I = 0, Zt = null; xe !== null && Ne < F.length; Ne++) {
        xe.index > Ne ? (Zt = xe, xe = null) : Zt = xe.sibling;
        var Qe = G(
          U,
          xe,
          F[Ne],
          ne
        );
        if (Qe === null) {
          xe === null && (xe = Zt);
          break;
        }
        t && xe && Qe.alternate === null && r(U, xe), I = _(Qe, I, Ne), Ie === null ? ge = Qe : Ie.sibling = Qe, Ie = Qe, xe = Zt;
      }
      if (Ne === F.length)
        return s(U, xe), Je && Ha(U, Ne), ge;
      if (xe === null) {
        for (; Ne < F.length; Ne++)
          xe = re(U, F[Ne], ne), xe !== null && (I = _(
            xe,
            I,
            Ne
          ), Ie === null ? ge = xe : Ie.sibling = xe, Ie = xe);
        return Je && Ha(U, Ne), ge;
      }
      for (xe = l(xe); Ne < F.length; Ne++)
        Zt = V(
          xe,
          U,
          Ne,
          F[Ne],
          ne
        ), Zt !== null && (t && Zt.alternate !== null && xe.delete(
          Zt.key === null ? Ne : Zt.key
        ), I = _(
          Zt,
          I,
          Ne
        ), Ie === null ? ge = Zt : Ie.sibling = Zt, Ie = Zt);
      return t && xe.forEach(function(Sa) {
        return r(U, Sa);
      }), Je && Ha(U, Ne), ge;
    }
    function Ce(U, I, F, ne) {
      if (F == null) throw Error(i(151));
      for (var ge = null, Ie = null, xe = I, Ne = I = 0, Zt = null, Qe = F.next(); xe !== null && !Qe.done; Ne++, Qe = F.next()) {
        xe.index > Ne ? (Zt = xe, xe = null) : Zt = xe.sibling;
        var Sa = G(U, xe, Qe.value, ne);
        if (Sa === null) {
          xe === null && (xe = Zt);
          break;
        }
        t && xe && Sa.alternate === null && r(U, xe), I = _(Sa, I, Ne), Ie === null ? ge = Sa : Ie.sibling = Sa, Ie = Sa, xe = Zt;
      }
      if (Qe.done)
        return s(U, xe), Je && Ha(U, Ne), ge;
      if (xe === null) {
        for (; !Qe.done; Ne++, Qe = F.next())
          Qe = re(U, Qe.value, ne), Qe !== null && (I = _(Qe, I, Ne), Ie === null ? ge = Qe : Ie.sibling = Qe, Ie = Qe);
        return Je && Ha(U, Ne), ge;
      }
      for (xe = l(xe); !Qe.done; Ne++, Qe = F.next())
        Qe = V(xe, U, Ne, Qe.value, ne), Qe !== null && (t && Qe.alternate !== null && xe.delete(Qe.key === null ? Ne : Qe.key), I = _(Qe, I, Ne), Ie === null ? ge = Qe : Ie.sibling = Qe, Ie = Qe);
      return t && xe.forEach(function(HS) {
        return r(U, HS);
      }), Je && Ha(U, Ne), ge;
    }
    function at(U, I, F, ne) {
      if (typeof F == "object" && F !== null && F.type === p && F.key === null && (F = F.props.children), typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case y:
            e: {
              for (var ge = F.key; I !== null; ) {
                if (I.key === ge) {
                  if (ge = F.type, ge === p) {
                    if (I.tag === 7) {
                      s(
                        U,
                        I.sibling
                      ), ne = h(
                        I,
                        F.props.children
                      ), ne.return = U, U = ne;
                      break e;
                    }
                  } else if (I.elementType === ge || typeof ge == "object" && ge !== null && ge.$$typeof === P && jg(ge) === I.type) {
                    s(
                      U,
                      I.sibling
                    ), ne = h(I, F.props), Js(ne, F), ne.return = U, U = ne;
                    break e;
                  }
                  s(U, I);
                  break;
                } else r(U, I);
                I = I.sibling;
              }
              F.type === p ? (ne = Ua(
                F.props.children,
                U.mode,
                ne,
                F.key
              ), ne.return = U, U = ne) : (ne = bl(
                F.type,
                F.key,
                F.props,
                null,
                U.mode,
                ne
              ), Js(ne, F), ne.return = U, U = ne);
            }
            return C(U);
          case v:
            e: {
              for (ge = F.key; I !== null; ) {
                if (I.key === ge)
                  if (I.tag === 4 && I.stateNode.containerInfo === F.containerInfo && I.stateNode.implementation === F.implementation) {
                    s(
                      U,
                      I.sibling
                    ), ne = h(I, F.children || []), ne.return = U, U = ne;
                    break e;
                  } else {
                    s(U, I);
                    break;
                  }
                else r(U, I);
                I = I.sibling;
              }
              ne = df(F, U.mode, ne), ne.return = U, U = ne;
            }
            return C(U);
          case P:
            return ge = F._init, F = ge(F._payload), at(
              U,
              I,
              F,
              ne
            );
        }
        if (pe(F))
          return Te(
            U,
            I,
            F,
            ne
          );
        if (X(F)) {
          if (ge = X(F), typeof ge != "function") throw Error(i(150));
          return F = ge.call(F), Ce(
            U,
            I,
            F,
            ne
          );
        }
        if (typeof F.then == "function")
          return at(
            U,
            I,
            Il(F),
            ne
          );
        if (F.$$typeof === D)
          return at(
            U,
            I,
            El(U, F),
            ne
          );
        Pl(U, F);
      }
      return typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint" ? (F = "" + F, I !== null && I.tag === 6 ? (s(U, I.sibling), ne = h(I, F), ne.return = U, U = ne) : (s(U, I), ne = ff(F, U.mode, ne), ne.return = U, U = ne), C(U)) : s(U, I);
    }
    return function(U, I, F, ne) {
      try {
        Qs = 0;
        var ge = at(
          U,
          I,
          F,
          ne
        );
        return Hi = null, ge;
      } catch (xe) {
        if (xe === Fs || xe === Al) throw xe;
        var Ie = Cn(29, xe, null, U.mode);
        return Ie.lanes = ne, Ie.return = U, Ie;
      } finally {
      }
    };
  }
  var qi = Rg(!0), zg = Rg(!1), Gn = J(null), pr = null;
  function sa(t) {
    var r = t.alternate;
    se(zt, zt.current & 1), se(Gn, t), pr === null && (r === null || Pi.current !== null || r.memoizedState !== null) && (pr = t);
  }
  function Lg(t) {
    if (t.tag === 22) {
      if (se(zt, zt.current), se(Gn, t), pr === null) {
        var r = t.alternate;
        r !== null && r.memoizedState !== null && (pr = t);
      }
    } else oa();
  }
  function oa() {
    se(zt, zt.current), se(Gn, Gn.current);
  }
  function Ir(t) {
    ie(Gn), pr === t && (pr = null), ie(zt);
  }
  var zt = J(0);
  function Bl(t) {
    for (var r = t; r !== null; ) {
      if (r.tag === 13) {
        var s = r.memoizedState;
        if (s !== null && (s = s.dehydrated, s === null || s.data === "$?" || Rd(s)))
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
  function Gf(t, r, s, l) {
    r = t.memoizedState, s = s(l, r), s = s == null ? r : g({}, r, s), t.memoizedState = s, t.lanes === 0 && (t.updateQueue.baseState = s);
  }
  var Vf = {
    enqueueSetState: function(t, r, s) {
      t = t._reactInternals;
      var l = On(), h = ra(l);
      h.payload = r, s != null && (h.callback = s), r = aa(t, h, l), r !== null && (Dn(r, t, l), qs(r, t, l));
    },
    enqueueReplaceState: function(t, r, s) {
      t = t._reactInternals;
      var l = On(), h = ra(l);
      h.tag = 1, h.payload = r, s != null && (h.callback = s), r = aa(t, h, l), r !== null && (Dn(r, t, l), qs(r, t, l));
    },
    enqueueForceUpdate: function(t, r) {
      t = t._reactInternals;
      var s = On(), l = ra(s);
      l.tag = 2, r != null && (l.callback = r), r = aa(t, l, s), r !== null && (Dn(r, t, s), qs(r, t, s));
    }
  };
  function Ig(t, r, s, l, h, _, C) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, _, C) : r.prototype && r.prototype.isPureReactComponent ? !js(s, l) || !js(h, _) : !0;
  }
  function Pg(t, r, s, l) {
    t = r.state, typeof r.componentWillReceiveProps == "function" && r.componentWillReceiveProps(s, l), typeof r.UNSAFE_componentWillReceiveProps == "function" && r.UNSAFE_componentWillReceiveProps(s, l), r.state !== t && Vf.enqueueReplaceState(r, r.state, null);
  }
  function Xa(t, r) {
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
  var Ul = typeof reportError == "function" ? reportError : function(t) {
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
  function Bg(t) {
    Ul(t);
  }
  function Ug(t) {
    console.error(t);
  }
  function Fg(t) {
    Ul(t);
  }
  function Fl(t, r) {
    try {
      var s = t.onUncaughtError;
      s(r.value, { componentStack: r.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Hg(t, r, s) {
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
  function Yf(t, r, s) {
    return s = ra(s), s.tag = 3, s.payload = { element: null }, s.callback = function() {
      Fl(t, r);
    }, s;
  }
  function qg(t) {
    return t = ra(t), t.tag = 3, t;
  }
  function Zg(t, r, s, l) {
    var h = s.type.getDerivedStateFromError;
    if (typeof h == "function") {
      var _ = l.value;
      t.payload = function() {
        return h(_);
      }, t.callback = function() {
        Hg(r, s, l);
      };
    }
    var C = s.stateNode;
    C !== null && typeof C.componentDidCatch == "function" && (t.callback = function() {
      Hg(r, s, l), typeof h != "function" && (ha === null ? ha = /* @__PURE__ */ new Set([this]) : ha.add(this));
      var O = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: O !== null ? O : ""
      });
    });
  }
  function H2(t, r, s, l, h) {
    if (s.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (r = s.alternate, r !== null && Ps(
        r,
        s,
        h,
        !0
      ), s = Gn.current, s !== null) {
        switch (s.tag) {
          case 13:
            return pr === null ? vd() : s.alternate === null && St === 0 && (St = 3), s.flags &= -257, s.flags |= 65536, s.lanes = h, l === xf ? s.flags |= 16384 : (r = s.updateQueue, r === null ? s.updateQueue = /* @__PURE__ */ new Set([l]) : r.add(l), _d(t, l, h)), !1;
          case 22:
            return s.flags |= 65536, l === xf ? s.flags |= 16384 : (r = s.updateQueue, r === null ? (r = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, s.updateQueue = r) : (s = r.retryQueue, s === null ? r.retryQueue = /* @__PURE__ */ new Set([l]) : s.add(l)), _d(t, l, h)), !1;
        }
        throw Error(i(435, s.tag));
      }
      return _d(t, l, h), vd(), !1;
    }
    if (Je)
      return r = Gn.current, r !== null ? ((r.flags & 65536) === 0 && (r.flags |= 256), r.flags |= 65536, r.lanes = h, l !== mf && (t = Error(i(422), { cause: l }), Is(Fn(t, s)))) : (l !== mf && (r = Error(i(423), {
        cause: l
      }), Is(
        Fn(r, s)
      )), t = t.current.alternate, t.flags |= 65536, h &= -h, t.lanes |= h, l = Fn(l, s), h = Yf(
        t.stateNode,
        l,
        h
      ), Cf(t, h), St !== 4 && (St = 2)), !1;
    var _ = Error(i(520), { cause: l });
    if (_ = Fn(_, s), ao === null ? ao = [_] : ao.push(_), St !== 4 && (St = 2), r === null) return !0;
    l = Fn(l, s), s = r;
    do {
      switch (s.tag) {
        case 3:
          return s.flags |= 65536, t = h & -h, s.lanes |= t, t = Yf(s.stateNode, l, t), Cf(s, t), !1;
        case 1:
          if (r = s.type, _ = s.stateNode, (s.flags & 128) === 0 && (typeof r.getDerivedStateFromError == "function" || _ !== null && typeof _.componentDidCatch == "function" && (ha === null || !ha.has(_))))
            return s.flags |= 65536, h &= -h, s.lanes |= h, h = qg(h), Zg(
              h,
              t,
              s,
              l
            ), Cf(s, h), !1;
      }
      s = s.return;
    } while (s !== null);
    return !1;
  }
  var Gg = Error(i(461)), Ht = !1;
  function Qt(t, r, s, l) {
    r.child = t === null ? zg(r, null, s, l) : qi(
      r,
      t.child,
      s,
      l
    );
  }
  function Vg(t, r, s, l, h) {
    s = s.render;
    var _ = r.ref;
    if ("ref" in l) {
      var C = {};
      for (var O in l)
        O !== "ref" && (C[O] = l[O]);
    } else C = l;
    return Va(r), l = Df(
      t,
      r,
      s,
      C,
      _,
      h
    ), O = kf(), t !== null && !Ht ? (Mf(t, r, h), Pr(t, r, h)) : (Je && O && hf(r), r.flags |= 1, Qt(t, r, l, h), r.child);
  }
  function Yg(t, r, s, l, h) {
    if (t === null) {
      var _ = s.type;
      return typeof _ == "function" && !cf(_) && _.defaultProps === void 0 && s.compare === null ? (r.tag = 15, r.type = _, $g(
        t,
        r,
        _,
        l,
        h
      )) : (t = bl(
        s.type,
        null,
        l,
        r,
        r.mode,
        h
      ), t.ref = r.ref, t.return = r, r.child = t);
    }
    if (_ = t.child, !td(t, h)) {
      var C = _.memoizedProps;
      if (s = s.compare, s = s !== null ? s : js, s(C, l) && t.ref === r.ref)
        return Pr(t, r, h);
    }
    return r.flags |= 1, t = kr(_, l), t.ref = r.ref, t.return = r, r.child = t;
  }
  function $g(t, r, s, l, h) {
    if (t !== null) {
      var _ = t.memoizedProps;
      if (js(_, l) && t.ref === r.ref)
        if (Ht = !1, r.pendingProps = l = _, td(t, h))
          (t.flags & 131072) !== 0 && (Ht = !0);
        else
          return r.lanes = t.lanes, Pr(t, r, h);
    }
    return $f(
      t,
      r,
      s,
      l,
      h
    );
  }
  function Xg(t, r, s) {
    var l = r.pendingProps, h = l.children, _ = t !== null ? t.memoizedState : null;
    if (l.mode === "hidden") {
      if ((r.flags & 128) !== 0) {
        if (l = _ !== null ? _.baseLanes | s : s, t !== null) {
          for (h = r.child = t.child, _ = 0; h !== null; )
            _ = _ | h.lanes | h.childLanes, h = h.sibling;
          r.childLanes = _ & ~l;
        } else r.childLanes = 0, r.child = null;
        return Qg(
          t,
          r,
          l,
          s
        );
      }
      if ((s & 536870912) !== 0)
        r.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Cl(
          r,
          _ !== null ? _.cachePool : null
        ), _ !== null ? $m(r, _) : Nf(), Lg(r);
      else
        return r.lanes = r.childLanes = 536870912, Qg(
          t,
          r,
          _ !== null ? _.baseLanes | s : s,
          s
        );
    } else
      _ !== null ? (Cl(r, _.cachePool), $m(r, _), oa(), r.memoizedState = null) : (t !== null && Cl(r, null), Nf(), oa());
    return Qt(t, r, h, s), r.child;
  }
  function Qg(t, r, s, l) {
    var h = Sf();
    return h = h === null ? null : { parent: Rt._currentValue, pool: h }, r.memoizedState = {
      baseLanes: s,
      cachePool: h
    }, t !== null && Cl(r, null), Nf(), Lg(r), t !== null && Ps(t, r, l, !0), null;
  }
  function Hl(t, r) {
    var s = r.ref;
    if (s === null)
      t !== null && t.ref !== null && (r.flags |= 4194816);
    else {
      if (typeof s != "function" && typeof s != "object")
        throw Error(i(284));
      (t === null || t.ref !== s) && (r.flags |= 4194816);
    }
  }
  function $f(t, r, s, l, h) {
    return Va(r), s = Df(
      t,
      r,
      s,
      l,
      void 0,
      h
    ), l = kf(), t !== null && !Ht ? (Mf(t, r, h), Pr(t, r, h)) : (Je && l && hf(r), r.flags |= 1, Qt(t, r, s, h), r.child);
  }
  function Jg(t, r, s, l, h, _) {
    return Va(r), r.updateQueue = null, s = Qm(
      r,
      l,
      s,
      h
    ), Xm(t), l = kf(), t !== null && !Ht ? (Mf(t, r, _), Pr(t, r, _)) : (Je && l && hf(r), r.flags |= 1, Qt(t, r, s, _), r.child);
  }
  function Kg(t, r, s, l, h) {
    if (Va(r), r.stateNode === null) {
      var _ = ji, C = s.contextType;
      typeof C == "object" && C !== null && (_ = rn(C)), _ = new s(l, _), r.memoizedState = _.state !== null && _.state !== void 0 ? _.state : null, _.updater = Vf, r.stateNode = _, _._reactInternals = r, _ = r.stateNode, _.props = l, _.state = r.memoizedState, _.refs = {}, wf(r), C = s.contextType, _.context = typeof C == "object" && C !== null ? rn(C) : ji, _.state = r.memoizedState, C = s.getDerivedStateFromProps, typeof C == "function" && (Gf(
        r,
        s,
        C,
        l
      ), _.state = r.memoizedState), typeof s.getDerivedStateFromProps == "function" || typeof _.getSnapshotBeforeUpdate == "function" || typeof _.UNSAFE_componentWillMount != "function" && typeof _.componentWillMount != "function" || (C = _.state, typeof _.componentWillMount == "function" && _.componentWillMount(), typeof _.UNSAFE_componentWillMount == "function" && _.UNSAFE_componentWillMount(), C !== _.state && Vf.enqueueReplaceState(_, _.state, null), Gs(r, l, _, h), Zs(), _.state = r.memoizedState), typeof _.componentDidMount == "function" && (r.flags |= 4194308), l = !0;
    } else if (t === null) {
      _ = r.stateNode;
      var O = r.memoizedProps, z = Xa(s, O);
      _.props = z;
      var H = _.context, W = s.contextType;
      C = ji, typeof W == "object" && W !== null && (C = rn(W));
      var re = s.getDerivedStateFromProps;
      W = typeof re == "function" || typeof _.getSnapshotBeforeUpdate == "function", O = r.pendingProps !== O, W || typeof _.UNSAFE_componentWillReceiveProps != "function" && typeof _.componentWillReceiveProps != "function" || (O || H !== C) && Pg(
        r,
        _,
        l,
        C
      ), na = !1;
      var G = r.memoizedState;
      _.state = G, Gs(r, l, _, h), Zs(), H = r.memoizedState, O || G !== H || na ? (typeof re == "function" && (Gf(
        r,
        s,
        re,
        l
      ), H = r.memoizedState), (z = na || Ig(
        r,
        s,
        z,
        l,
        G,
        H,
        C
      )) ? (W || typeof _.UNSAFE_componentWillMount != "function" && typeof _.componentWillMount != "function" || (typeof _.componentWillMount == "function" && _.componentWillMount(), typeof _.UNSAFE_componentWillMount == "function" && _.UNSAFE_componentWillMount()), typeof _.componentDidMount == "function" && (r.flags |= 4194308)) : (typeof _.componentDidMount == "function" && (r.flags |= 4194308), r.memoizedProps = l, r.memoizedState = H), _.props = l, _.state = H, _.context = C, l = z) : (typeof _.componentDidMount == "function" && (r.flags |= 4194308), l = !1);
    } else {
      _ = r.stateNode, Ef(t, r), C = r.memoizedProps, W = Xa(s, C), _.props = W, re = r.pendingProps, G = _.context, H = s.contextType, z = ji, typeof H == "object" && H !== null && (z = rn(H)), O = s.getDerivedStateFromProps, (H = typeof O == "function" || typeof _.getSnapshotBeforeUpdate == "function") || typeof _.UNSAFE_componentWillReceiveProps != "function" && typeof _.componentWillReceiveProps != "function" || (C !== re || G !== z) && Pg(
        r,
        _,
        l,
        z
      ), na = !1, G = r.memoizedState, _.state = G, Gs(r, l, _, h), Zs();
      var V = r.memoizedState;
      C !== re || G !== V || na || t !== null && t.dependencies !== null && wl(t.dependencies) ? (typeof O == "function" && (Gf(
        r,
        s,
        O,
        l
      ), V = r.memoizedState), (W = na || Ig(
        r,
        s,
        W,
        l,
        G,
        V,
        z
      ) || t !== null && t.dependencies !== null && wl(t.dependencies)) ? (H || typeof _.UNSAFE_componentWillUpdate != "function" && typeof _.componentWillUpdate != "function" || (typeof _.componentWillUpdate == "function" && _.componentWillUpdate(l, V, z), typeof _.UNSAFE_componentWillUpdate == "function" && _.UNSAFE_componentWillUpdate(
        l,
        V,
        z
      )), typeof _.componentDidUpdate == "function" && (r.flags |= 4), typeof _.getSnapshotBeforeUpdate == "function" && (r.flags |= 1024)) : (typeof _.componentDidUpdate != "function" || C === t.memoizedProps && G === t.memoizedState || (r.flags |= 4), typeof _.getSnapshotBeforeUpdate != "function" || C === t.memoizedProps && G === t.memoizedState || (r.flags |= 1024), r.memoizedProps = l, r.memoizedState = V), _.props = l, _.state = V, _.context = z, l = W) : (typeof _.componentDidUpdate != "function" || C === t.memoizedProps && G === t.memoizedState || (r.flags |= 4), typeof _.getSnapshotBeforeUpdate != "function" || C === t.memoizedProps && G === t.memoizedState || (r.flags |= 1024), l = !1);
    }
    return _ = l, Hl(t, r), l = (r.flags & 128) !== 0, _ || l ? (_ = r.stateNode, s = l && typeof s.getDerivedStateFromError != "function" ? null : _.render(), r.flags |= 1, t !== null && l ? (r.child = qi(
      r,
      t.child,
      null,
      h
    ), r.child = qi(
      r,
      null,
      s,
      h
    )) : Qt(t, r, s, h), r.memoizedState = _.state, t = r.child) : t = Pr(
      t,
      r,
      h
    ), t;
  }
  function Wg(t, r, s, l) {
    return Ls(), r.flags |= 256, Qt(t, r, s, l), r.child;
  }
  var Xf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Qf(t) {
    return { baseLanes: t, cachePool: Um() };
  }
  function Jf(t, r, s) {
    return t = t !== null ? t.childLanes & ~s : 0, r && (t |= Vn), t;
  }
  function ev(t, r, s) {
    var l = r.pendingProps, h = !1, _ = (r.flags & 128) !== 0, C;
    if ((C = _) || (C = t !== null && t.memoizedState === null ? !1 : (zt.current & 2) !== 0), C && (h = !0, r.flags &= -129), C = (r.flags & 32) !== 0, r.flags &= -33, t === null) {
      if (Je) {
        if (h ? sa(r) : oa(), Je) {
          var O = bt, z;
          if (z = O) {
            e: {
              for (z = O, O = hr; z.nodeType !== 8; ) {
                if (!O) {
                  O = null;
                  break e;
                }
                if (z = rr(
                  z.nextSibling
                ), z === null) {
                  O = null;
                  break e;
                }
              }
              O = z;
            }
            O !== null ? (r.memoizedState = {
              dehydrated: O,
              treeContext: Fa !== null ? { id: Mr, overflow: jr } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, z = Cn(
              18,
              null,
              null,
              0
            ), z.stateNode = O, z.return = r, r.child = z, ln = r, bt = null, z = !0) : z = !1;
          }
          z || Za(r);
        }
        if (O = r.memoizedState, O !== null && (O = O.dehydrated, O !== null))
          return Rd(O) ? r.lanes = 32 : r.lanes = 536870912, null;
        Ir(r);
      }
      return O = l.children, l = l.fallback, h ? (oa(), h = r.mode, O = ql(
        { mode: "hidden", children: O },
        h
      ), l = Ua(
        l,
        h,
        s,
        null
      ), O.return = r, l.return = r, O.sibling = l, r.child = O, h = r.child, h.memoizedState = Qf(s), h.childLanes = Jf(
        t,
        C,
        s
      ), r.memoizedState = Xf, l) : (sa(r), Kf(r, O));
    }
    if (z = t.memoizedState, z !== null && (O = z.dehydrated, O !== null)) {
      if (_)
        r.flags & 256 ? (sa(r), r.flags &= -257, r = Wf(
          t,
          r,
          s
        )) : r.memoizedState !== null ? (oa(), r.child = t.child, r.flags |= 128, r = null) : (oa(), h = l.fallback, O = r.mode, l = ql(
          { mode: "visible", children: l.children },
          O
        ), h = Ua(
          h,
          O,
          s,
          null
        ), h.flags |= 2, l.return = r, h.return = r, l.sibling = h, r.child = l, qi(
          r,
          t.child,
          null,
          s
        ), l = r.child, l.memoizedState = Qf(s), l.childLanes = Jf(
          t,
          C,
          s
        ), r.memoizedState = Xf, r = h);
      else if (sa(r), Rd(O)) {
        if (C = O.nextSibling && O.nextSibling.dataset, C) var H = C.dgst;
        C = H, l = Error(i(419)), l.stack = "", l.digest = C, Is({ value: l, source: null, stack: null }), r = Wf(
          t,
          r,
          s
        );
      } else if (Ht || Ps(t, r, s, !1), C = (s & t.childLanes) !== 0, Ht || C) {
        if (C = ut, C !== null && (l = s & -s, l = (l & 42) !== 0 ? 1 : Z(l), l = (l & (C.suspendedLanes | s)) !== 0 ? 0 : l, l !== 0 && l !== z.retryLane))
          throw z.retryLane = l, Mi(t, l), Dn(C, t, l), Gg;
        O.data === "$?" || vd(), r = Wf(
          t,
          r,
          s
        );
      } else
        O.data === "$?" ? (r.flags |= 192, r.child = t.child, r = null) : (t = z.treeContext, bt = rr(
          O.nextSibling
        ), ln = r, Je = !0, qa = null, hr = !1, t !== null && (qn[Zn++] = Mr, qn[Zn++] = jr, qn[Zn++] = Fa, Mr = t.id, jr = t.overflow, Fa = r), r = Kf(
          r,
          l.children
        ), r.flags |= 4096);
      return r;
    }
    return h ? (oa(), h = l.fallback, O = r.mode, z = t.child, H = z.sibling, l = kr(z, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = z.subtreeFlags & 65011712, H !== null ? h = kr(H, h) : (h = Ua(
      h,
      O,
      s,
      null
    ), h.flags |= 2), h.return = r, l.return = r, l.sibling = h, r.child = l, l = h, h = r.child, O = t.child.memoizedState, O === null ? O = Qf(s) : (z = O.cachePool, z !== null ? (H = Rt._currentValue, z = z.parent !== H ? { parent: H, pool: H } : z) : z = Um(), O = {
      baseLanes: O.baseLanes | s,
      cachePool: z
    }), h.memoizedState = O, h.childLanes = Jf(
      t,
      C,
      s
    ), r.memoizedState = Xf, l) : (sa(r), s = t.child, t = s.sibling, s = kr(s, {
      mode: "visible",
      children: l.children
    }), s.return = r, s.sibling = null, t !== null && (C = r.deletions, C === null ? (r.deletions = [t], r.flags |= 16) : C.push(t)), r.child = s, r.memoizedState = null, s);
  }
  function Kf(t, r) {
    return r = ql(
      { mode: "visible", children: r },
      t.mode
    ), r.return = t, t.child = r;
  }
  function ql(t, r) {
    return t = Cn(22, t, null, r), t.lanes = 0, t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }, t;
  }
  function Wf(t, r, s) {
    return qi(r, t.child, null, s), t = Kf(
      r,
      r.pendingProps.children
    ), t.flags |= 2, r.memoizedState = null, t;
  }
  function tv(t, r, s) {
    t.lanes |= r;
    var l = t.alternate;
    l !== null && (l.lanes |= r), vf(t.return, r, s);
  }
  function ed(t, r, s, l, h) {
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
  function nv(t, r, s) {
    var l = r.pendingProps, h = l.revealOrder, _ = l.tail;
    if (Qt(t, r, l.children, s), l = zt.current, (l & 2) !== 0)
      l = l & 1 | 2, r.flags |= 128;
    else {
      if (t !== null && (t.flags & 128) !== 0)
        e: for (t = r.child; t !== null; ) {
          if (t.tag === 13)
            t.memoizedState !== null && tv(t, s, r);
          else if (t.tag === 19)
            tv(t, s, r);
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
    switch (se(zt, l), h) {
      case "forwards":
        for (s = r.child, h = null; s !== null; )
          t = s.alternate, t !== null && Bl(t) === null && (h = s), s = s.sibling;
        s = h, s === null ? (h = r.child, r.child = null) : (h = s.sibling, s.sibling = null), ed(
          r,
          !1,
          h,
          s,
          _
        );
        break;
      case "backwards":
        for (s = null, h = r.child, r.child = null; h !== null; ) {
          if (t = h.alternate, t !== null && Bl(t) === null) {
            r.child = h;
            break;
          }
          t = h.sibling, h.sibling = s, s = h, h = t;
        }
        ed(
          r,
          !0,
          s,
          null,
          _
        );
        break;
      case "together":
        ed(r, !1, null, null, void 0);
        break;
      default:
        r.memoizedState = null;
    }
    return r.child;
  }
  function Pr(t, r, s) {
    if (t !== null && (r.dependencies = t.dependencies), da |= r.lanes, (s & r.childLanes) === 0)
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
      for (t = r.child, s = kr(t, t.pendingProps), r.child = s, s.return = r; t.sibling !== null; )
        t = t.sibling, s = s.sibling = kr(t, t.pendingProps), s.return = r;
      s.sibling = null;
    }
    return r.child;
  }
  function td(t, r) {
    return (t.lanes & r) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && wl(t)));
  }
  function q2(t, r, s) {
    switch (r.tag) {
      case 3:
        _e(r, r.stateNode.containerInfo), ta(r, Rt, t.memoizedState.cache), Ls();
        break;
      case 27:
      case 5:
        qe(r);
        break;
      case 4:
        _e(r, r.stateNode.containerInfo);
        break;
      case 10:
        ta(
          r,
          r.type,
          r.memoizedProps.value
        );
        break;
      case 13:
        var l = r.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (sa(r), r.flags |= 128, null) : (s & r.child.childLanes) !== 0 ? ev(t, r, s) : (sa(r), t = Pr(
            t,
            r,
            s
          ), t !== null ? t.sibling : null);
        sa(r);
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
            return nv(
              t,
              r,
              s
            );
          r.flags |= 128;
        }
        if (h = r.memoizedState, h !== null && (h.rendering = null, h.tail = null, h.lastEffect = null), se(zt, zt.current), l) break;
        return null;
      case 22:
      case 23:
        return r.lanes = 0, Xg(t, r, s);
      case 24:
        ta(r, Rt, t.memoizedState.cache);
    }
    return Pr(t, r, s);
  }
  function rv(t, r, s) {
    if (t !== null)
      if (t.memoizedProps !== r.pendingProps)
        Ht = !0;
      else {
        if (!td(t, s) && (r.flags & 128) === 0)
          return Ht = !1, q2(
            t,
            r,
            s
          );
        Ht = (t.flags & 131072) !== 0;
      }
    else
      Ht = !1, Je && (r.flags & 1048576) !== 0 && jm(r, xl, r.index);
    switch (r.lanes = 0, r.tag) {
      case 16:
        e: {
          t = r.pendingProps;
          var l = r.elementType, h = l._init;
          if (l = h(l._payload), r.type = l, typeof l == "function")
            cf(l) ? (t = Xa(l, t), r.tag = 1, r = Kg(
              null,
              r,
              l,
              t,
              s
            )) : (r.tag = 0, r = $f(
              null,
              r,
              l,
              t,
              s
            ));
          else {
            if (l != null) {
              if (h = l.$$typeof, h === E) {
                r.tag = 11, r = Vg(
                  null,
                  r,
                  l,
                  t,
                  s
                );
                break e;
              } else if (h === M) {
                r.tag = 14, r = Yg(
                  null,
                  r,
                  l,
                  t,
                  s
                );
                break e;
              }
            }
            throw r = he(l) || l, Error(i(306, r, ""));
          }
        }
        return r;
      case 0:
        return $f(
          t,
          r,
          r.type,
          r.pendingProps,
          s
        );
      case 1:
        return l = r.type, h = Xa(
          l,
          r.pendingProps
        ), Kg(
          t,
          r,
          l,
          h,
          s
        );
      case 3:
        e: {
          if (_e(
            r,
            r.stateNode.containerInfo
          ), t === null) throw Error(i(387));
          l = r.pendingProps;
          var _ = r.memoizedState;
          h = _.element, Ef(t, r), Gs(r, l, null, s);
          var C = r.memoizedState;
          if (l = C.cache, ta(r, Rt, l), l !== _.cache && yf(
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
              r = Wg(
                t,
                r,
                l,
                s
              );
              break e;
            } else if (l !== h) {
              h = Fn(
                Error(i(424)),
                r
              ), Is(h), r = Wg(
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
              for (bt = rr(t.firstChild), ln = r, Je = !0, qa = null, hr = !0, s = zg(
                r,
                null,
                l,
                s
              ), r.child = s; s; )
                s.flags = s.flags & -3 | 4096, s = s.sibling;
            }
          else {
            if (Ls(), l === h) {
              r = Pr(
                t,
                r,
                s
              );
              break e;
            }
            Qt(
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
        return Hl(t, r), t === null ? (s = oy(
          r.type,
          null,
          r.pendingProps,
          null
        )) ? r.memoizedState = s : Je || (s = r.type, t = r.pendingProps, l = ru(
          Q.current
        ).createElement(s), l[jt] = r, l[Xt] = t, Kt(l, s, t), Ft(l), r.stateNode = l) : r.memoizedState = oy(
          r.type,
          t.memoizedProps,
          r.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return qe(r), t === null && Je && (l = r.stateNode = ay(
          r.type,
          r.pendingProps,
          Q.current
        ), ln = r, hr = !0, h = bt, ga(r.type) ? (zd = h, bt = rr(
          l.firstChild
        )) : bt = h), Qt(
          t,
          r,
          r.pendingProps.children,
          s
        ), Hl(t, r), t === null && (r.flags |= 4194304), r.child;
      case 5:
        return t === null && Je && ((h = l = bt) && (l = vS(
          l,
          r.type,
          r.pendingProps,
          hr
        ), l !== null ? (r.stateNode = l, ln = r, bt = rr(
          l.firstChild
        ), hr = !1, h = !0) : h = !1), h || Za(r)), qe(r), h = r.type, _ = r.pendingProps, C = t !== null ? t.memoizedProps : null, l = _.children, kd(h, _) ? l = null : C !== null && kd(h, C) && (r.flags |= 32), r.memoizedState !== null && (h = Df(
          t,
          r,
          z2,
          null,
          null,
          s
        ), po._currentValue = h), Hl(t, r), Qt(t, r, l, s), r.child;
      case 6:
        return t === null && Je && ((t = s = bt) && (s = yS(
          s,
          r.pendingProps,
          hr
        ), s !== null ? (r.stateNode = s, ln = r, bt = null, t = !0) : t = !1), t || Za(r)), null;
      case 13:
        return ev(t, r, s);
      case 4:
        return _e(
          r,
          r.stateNode.containerInfo
        ), l = r.pendingProps, t === null ? r.child = qi(
          r,
          null,
          l,
          s
        ) : Qt(
          t,
          r,
          l,
          s
        ), r.child;
      case 11:
        return Vg(
          t,
          r,
          r.type,
          r.pendingProps,
          s
        );
      case 7:
        return Qt(
          t,
          r,
          r.pendingProps,
          s
        ), r.child;
      case 8:
        return Qt(
          t,
          r,
          r.pendingProps.children,
          s
        ), r.child;
      case 12:
        return Qt(
          t,
          r,
          r.pendingProps.children,
          s
        ), r.child;
      case 10:
        return l = r.pendingProps, ta(r, r.type, l.value), Qt(
          t,
          r,
          l.children,
          s
        ), r.child;
      case 9:
        return h = r.type._context, l = r.pendingProps.children, Va(r), h = rn(h), l = l(h), r.flags |= 1, Qt(t, r, l, s), r.child;
      case 14:
        return Yg(
          t,
          r,
          r.type,
          r.pendingProps,
          s
        );
      case 15:
        return $g(
          t,
          r,
          r.type,
          r.pendingProps,
          s
        );
      case 19:
        return nv(t, r, s);
      case 31:
        return l = r.pendingProps, s = r.mode, l = {
          mode: l.mode,
          children: l.children
        }, t === null ? (s = ql(
          l,
          s
        ), s.ref = r.ref, r.child = s, s.return = r, r = s) : (s = kr(t.child, l), s.ref = r.ref, r.child = s, s.return = r, r = s), r;
      case 22:
        return Xg(t, r, s);
      case 24:
        return Va(r), l = rn(Rt), t === null ? (h = Sf(), h === null && (h = ut, _ = _f(), h.pooledCache = _, _.refCount++, _ !== null && (h.pooledCacheLanes |= s), h = _), r.memoizedState = {
          parent: l,
          cache: h
        }, wf(r), ta(r, Rt, h)) : ((t.lanes & s) !== 0 && (Ef(t, r), Gs(r, null, null, s), Zs()), h = t.memoizedState, _ = r.memoizedState, h.parent !== l ? (h = { parent: l, cache: l }, r.memoizedState = h, r.lanes === 0 && (r.memoizedState = r.updateQueue.baseState = h), ta(r, Rt, l)) : (l = _.cache, ta(r, Rt, l), l !== h.cache && yf(
          r,
          [Rt],
          s,
          !0
        ))), Qt(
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
  function Br(t) {
    t.flags |= 4;
  }
  function av(t, r) {
    if (r.type !== "stylesheet" || (r.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !dy(r)) {
      if (r = Gn.current, r !== null && ((Ve & 4194048) === Ve ? pr !== null : (Ve & 62914560) !== Ve && (Ve & 536870912) === 0 || r !== pr))
        throw Hs = xf, Fm;
      t.flags |= 8192;
    }
  }
  function Zl(t, r) {
    r !== null && (t.flags |= 4), t.flags & 16384 && (r = t.tag !== 22 ? il() : 536870912, t.lanes |= r, Yi |= r);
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
  function vt(t) {
    var r = t.alternate !== null && t.alternate.child === t.child, s = 0, l = 0;
    if (r)
      for (var h = t.child; h !== null; )
        s |= h.lanes | h.childLanes, l |= h.subtreeFlags & 65011712, l |= h.flags & 65011712, h.return = t, h = h.sibling;
    else
      for (h = t.child; h !== null; )
        s |= h.lanes | h.childLanes, l |= h.subtreeFlags, l |= h.flags, h.return = t, h = h.sibling;
    return t.subtreeFlags |= l, t.childLanes = s, r;
  }
  function Z2(t, r, s) {
    var l = r.pendingProps;
    switch (pf(r), r.tag) {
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
        return vt(r), null;
      case 1:
        return vt(r), null;
      case 3:
        return s = r.stateNode, l = null, t !== null && (l = t.memoizedState.cache), r.memoizedState.cache !== l && (r.flags |= 2048), zr(Rt), Ue(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (t === null || t.child === null) && (zs(r) ? Br(r) : t === null || t.memoizedState.isDehydrated && (r.flags & 256) === 0 || (r.flags |= 1024, Lm())), vt(r), null;
      case 26:
        return s = r.memoizedState, t === null ? (Br(r), s !== null ? (vt(r), av(r, s)) : (vt(r), r.flags &= -16777217)) : s ? s !== t.memoizedState ? (Br(r), vt(r), av(r, s)) : (vt(r), r.flags &= -16777217) : (t.memoizedProps !== l && Br(r), vt(r), r.flags &= -16777217), null;
      case 27:
        Me(r), s = Q.current;
        var h = r.type;
        if (t !== null && r.stateNode != null)
          t.memoizedProps !== l && Br(r);
        else {
          if (!l) {
            if (r.stateNode === null)
              throw Error(i(166));
            return vt(r), null;
          }
          t = oe.current, zs(r) ? Rm(r) : (t = ay(h, l, s), r.stateNode = t, Br(r));
        }
        return vt(r), null;
      case 5:
        if (Me(r), s = r.type, t !== null && r.stateNode != null)
          t.memoizedProps !== l && Br(r);
        else {
          if (!l) {
            if (r.stateNode === null)
              throw Error(i(166));
            return vt(r), null;
          }
          if (t = oe.current, zs(r))
            Rm(r);
          else {
            switch (h = ru(
              Q.current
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
            t[jt] = r, t[Xt] = l;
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
            e: switch (Kt(t, s, l), s) {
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
            t && Br(r);
          }
        }
        return vt(r), r.flags &= -16777217, null;
      case 6:
        if (t && r.stateNode != null)
          t.memoizedProps !== l && Br(r);
        else {
          if (typeof l != "string" && r.stateNode === null)
            throw Error(i(166));
          if (t = Q.current, zs(r)) {
            if (t = r.stateNode, s = r.memoizedProps, l = null, h = ln, h !== null)
              switch (h.tag) {
                case 27:
                case 5:
                  l = h.memoizedProps;
              }
            t[jt] = r, t = !!(t.nodeValue === s || l !== null && l.suppressHydrationWarning === !0 || Jv(t.nodeValue, s)), t || Za(r);
          } else
            t = ru(t).createTextNode(
              l
            ), t[jt] = r, r.stateNode = t;
        }
        return vt(r), null;
      case 13:
        if (l = r.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (h = zs(r), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!h) throw Error(i(318));
              if (h = r.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(i(317));
              h[jt] = r;
            } else
              Ls(), (r.flags & 128) === 0 && (r.memoizedState = null), r.flags |= 4;
            vt(r), h = !1;
          } else
            h = Lm(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = h), h = !0;
          if (!h)
            return r.flags & 256 ? (Ir(r), r) : (Ir(r), null);
        }
        if (Ir(r), (r.flags & 128) !== 0)
          return r.lanes = s, r;
        if (s = l !== null, t = t !== null && t.memoizedState !== null, s) {
          l = r.child, h = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (h = l.alternate.memoizedState.cachePool.pool);
          var _ = null;
          l.memoizedState !== null && l.memoizedState.cachePool !== null && (_ = l.memoizedState.cachePool.pool), _ !== h && (l.flags |= 2048);
        }
        return s !== t && s && (r.child.flags |= 8192), Zl(r, r.updateQueue), vt(r), null;
      case 4:
        return Ue(), t === null && Ad(r.stateNode.containerInfo), vt(r), null;
      case 10:
        return zr(r.type), vt(r), null;
      case 19:
        if (ie(zt), h = r.memoizedState, h === null) return vt(r), null;
        if (l = (r.flags & 128) !== 0, _ = h.rendering, _ === null)
          if (l) Ks(h, !1);
          else {
            if (St !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = r.child; t !== null; ) {
                if (_ = Bl(t), _ !== null) {
                  for (r.flags |= 128, Ks(h, !1), t = _.updateQueue, r.updateQueue = t, Zl(r, t), r.subtreeFlags = 0, t = s, s = r.child; s !== null; )
                    Mm(s, t), s = s.sibling;
                  return se(
                    zt,
                    zt.current & 1 | 2
                  ), r.child;
                }
                t = t.sibling;
              }
            h.tail !== null && Xe() > Yl && (r.flags |= 128, l = !0, Ks(h, !1), r.lanes = 4194304);
          }
        else {
          if (!l)
            if (t = Bl(_), t !== null) {
              if (r.flags |= 128, l = !0, t = t.updateQueue, r.updateQueue = t, Zl(r, t), Ks(h, !0), h.tail === null && h.tailMode === "hidden" && !_.alternate && !Je)
                return vt(r), null;
            } else
              2 * Xe() - h.renderingStartTime > Yl && s !== 536870912 && (r.flags |= 128, l = !0, Ks(h, !1), r.lanes = 4194304);
          h.isBackwards ? (_.sibling = r.child, r.child = _) : (t = h.last, t !== null ? t.sibling = _ : r.child = _, h.last = _);
        }
        return h.tail !== null ? (r = h.tail, h.rendering = r, h.tail = r.sibling, h.renderingStartTime = Xe(), r.sibling = null, t = zt.current, se(zt, l ? t & 1 | 2 : t & 1), r) : (vt(r), null);
      case 22:
      case 23:
        return Ir(r), Tf(), l = r.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (r.flags |= 8192) : l && (r.flags |= 8192), l ? (s & 536870912) !== 0 && (r.flags & 128) === 0 && (vt(r), r.subtreeFlags & 6 && (r.flags |= 8192)) : vt(r), s = r.updateQueue, s !== null && Zl(r, s.retryQueue), s = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool), l = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (l = r.memoizedState.cachePool.pool), l !== s && (r.flags |= 2048), t !== null && ie(Ya), null;
      case 24:
        return s = null, t !== null && (s = t.memoizedState.cache), r.memoizedState.cache !== s && (r.flags |= 2048), zr(Rt), vt(r), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(i(156, r.tag));
  }
  function G2(t, r) {
    switch (pf(r), r.tag) {
      case 1:
        return t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, r) : null;
      case 3:
        return zr(Rt), Ue(), t = r.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (r.flags = t & -65537 | 128, r) : null;
      case 26:
      case 27:
      case 5:
        return Me(r), null;
      case 13:
        if (Ir(r), t = r.memoizedState, t !== null && t.dehydrated !== null) {
          if (r.alternate === null)
            throw Error(i(340));
          Ls();
        }
        return t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, r) : null;
      case 19:
        return ie(zt), null;
      case 4:
        return Ue(), null;
      case 10:
        return zr(r.type), null;
      case 22:
      case 23:
        return Ir(r), Tf(), t !== null && ie(Ya), t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, r) : null;
      case 24:
        return zr(Rt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function iv(t, r) {
    switch (pf(r), r.tag) {
      case 3:
        zr(Rt), Ue();
        break;
      case 26:
      case 27:
      case 5:
        Me(r);
        break;
      case 4:
        Ue();
        break;
      case 13:
        Ir(r);
        break;
      case 19:
        ie(zt);
        break;
      case 10:
        zr(r.type);
        break;
      case 22:
      case 23:
        Ir(r), Tf(), t !== null && ie(Ya);
        break;
      case 24:
        zr(Rt);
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
  function la(t, r, s) {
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
              var z = s, H = O;
              try {
                H();
              } catch (W) {
                lt(
                  h,
                  z,
                  W
                );
              }
            }
          }
          l = l.next;
        } while (l !== _);
      }
    } catch (W) {
      lt(r, r.return, W);
    }
  }
  function sv(t) {
    var r = t.updateQueue;
    if (r !== null) {
      var s = t.stateNode;
      try {
        Ym(r, s);
      } catch (l) {
        lt(t, t.return, l);
      }
    }
  }
  function ov(t, r, s) {
    s.props = Xa(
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
  function mr(t, r) {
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
  function lv(t) {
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
  function nd(t, r, s) {
    try {
      var l = t.stateNode;
      dS(l, t.type, s, r), l[Xt] = r;
    } catch (h) {
      lt(t, t.return, h);
    }
  }
  function uv(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ga(t.type) || t.tag === 4;
  }
  function rd(t) {
    e: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || uv(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ga(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue e;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function ad(t, r, s) {
    var l = t.tag;
    if (l === 5 || l === 6)
      t = t.stateNode, r ? (s.nodeType === 9 ? s.body : s.nodeName === "HTML" ? s.ownerDocument.body : s).insertBefore(t, r) : (r = s.nodeType === 9 ? s.body : s.nodeName === "HTML" ? s.ownerDocument.body : s, r.appendChild(t), s = s._reactRootContainer, s != null || r.onclick !== null || (r.onclick = nu));
    else if (l !== 4 && (l === 27 && ga(t.type) && (s = t.stateNode, r = null), t = t.child, t !== null))
      for (ad(t, r, s), t = t.sibling; t !== null; )
        ad(t, r, s), t = t.sibling;
  }
  function Gl(t, r, s) {
    var l = t.tag;
    if (l === 5 || l === 6)
      t = t.stateNode, r ? s.insertBefore(t, r) : s.appendChild(t);
    else if (l !== 4 && (l === 27 && ga(t.type) && (s = t.stateNode), t = t.child, t !== null))
      for (Gl(t, r, s), t = t.sibling; t !== null; )
        Gl(t, r, s), t = t.sibling;
  }
  function cv(t) {
    var r = t.stateNode, s = t.memoizedProps;
    try {
      for (var l = t.type, h = r.attributes; h.length; )
        r.removeAttributeNode(h[0]);
      Kt(r, l, s), r[jt] = t, r[Xt] = s;
    } catch (_) {
      lt(t, t.return, _);
    }
  }
  var Ur = !1, At = !1, id = !1, fv = typeof WeakSet == "function" ? WeakSet : Set, qt = null;
  function V2(t, r) {
    if (t = t.containerInfo, Od = uu, t = xm(t), nf(t)) {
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
            var C = 0, O = -1, z = -1, H = 0, W = 0, re = t, G = null;
            t: for (; ; ) {
              for (var V; re !== s || h !== 0 && re.nodeType !== 3 || (O = C + h), re !== _ || l !== 0 && re.nodeType !== 3 || (z = C + l), re.nodeType === 3 && (C += re.nodeValue.length), (V = re.firstChild) !== null; )
                G = re, re = V;
              for (; ; ) {
                if (re === t) break t;
                if (G === s && ++H === h && (O = C), G === _ && ++W === l && (z = C), (V = re.nextSibling) !== null) break;
                re = G, G = re.parentNode;
              }
              re = V;
            }
            s = O === -1 || z === -1 ? null : { start: O, end: z };
          } else s = null;
        }
      s = s || { start: 0, end: 0 };
    } else s = null;
    for (Dd = { focusedElem: t, selectionRange: s }, uu = !1, qt = r; qt !== null; )
      if (r = qt, t = r.child, (r.subtreeFlags & 1024) !== 0 && t !== null)
        t.return = r, qt = t;
      else
        for (; qt !== null; ) {
          switch (r = qt, _ = r.alternate, t = r.flags, r.tag) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && _ !== null) {
                t = void 0, s = r, h = _.memoizedProps, _ = _.memoizedState, l = s.stateNode;
                try {
                  var Te = Xa(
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
                  jd(t);
                else if (s === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      jd(t);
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
            t.return = r.return, qt = t;
            break;
          }
          qt = r.return;
        }
  }
  function dv(t, r, s) {
    var l = s.flags;
    switch (s.tag) {
      case 0:
      case 11:
      case 15:
        ua(t, s), l & 4 && Ws(5, s);
        break;
      case 1:
        if (ua(t, s), l & 4)
          if (t = s.stateNode, r === null)
            try {
              t.componentDidMount();
            } catch (C) {
              lt(s, s.return, C);
            }
          else {
            var h = Xa(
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
        l & 64 && sv(s), l & 512 && eo(s, s.return);
        break;
      case 3:
        if (ua(t, s), l & 64 && (t = s.updateQueue, t !== null)) {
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
            Ym(t, r);
          } catch (C) {
            lt(s, s.return, C);
          }
        }
        break;
      case 27:
        r === null && l & 4 && cv(s);
      case 26:
      case 5:
        ua(t, s), r === null && l & 4 && lv(s), l & 512 && eo(s, s.return);
        break;
      case 12:
        ua(t, s);
        break;
      case 13:
        ua(t, s), l & 4 && mv(t, s), l & 64 && (t = s.memoizedState, t !== null && (t = t.dehydrated, t !== null && (s = tS.bind(
          null,
          s
        ), _S(t, s))));
        break;
      case 22:
        if (l = s.memoizedState !== null || Ur, !l) {
          r = r !== null && r.memoizedState !== null || At, h = Ur;
          var _ = At;
          Ur = l, (At = r) && !_ ? ca(
            t,
            s,
            (s.subtreeFlags & 8772) !== 0
          ) : ua(t, s), Ur = h, At = _;
        }
        break;
      case 30:
        break;
      default:
        ua(t, s);
    }
  }
  function hv(t) {
    var r = t.alternate;
    r !== null && (t.alternate = null, hv(r)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (r = t.stateNode, r !== null && Ic(r)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var ht = null, mn = !1;
  function Fr(t, r, s) {
    for (s = s.child; s !== null; )
      pv(t, r, s), s = s.sibling;
  }
  function pv(t, r, s) {
    if (gt && typeof gt.onCommitFiberUnmount == "function")
      try {
        gt.onCommitFiberUnmount(Wn, s);
      } catch {
      }
    switch (s.tag) {
      case 26:
        At || mr(s, r), Fr(
          t,
          r,
          s
        ), s.memoizedState ? s.memoizedState.count-- : s.stateNode && (s = s.stateNode, s.parentNode.removeChild(s));
        break;
      case 27:
        At || mr(s, r);
        var l = ht, h = mn;
        ga(s.type) && (ht = s.stateNode, mn = !1), Fr(
          t,
          r,
          s
        ), uo(s.stateNode), ht = l, mn = h;
        break;
      case 5:
        At || mr(s, r);
      case 6:
        if (l = ht, h = mn, ht = null, Fr(
          t,
          r,
          s
        ), ht = l, mn = h, ht !== null)
          if (mn)
            try {
              (ht.nodeType === 9 ? ht.body : ht.nodeName === "HTML" ? ht.ownerDocument.body : ht).removeChild(s.stateNode);
            } catch (_) {
              lt(
                s,
                r,
                _
              );
            }
          else
            try {
              ht.removeChild(s.stateNode);
            } catch (_) {
              lt(
                s,
                r,
                _
              );
            }
        break;
      case 18:
        ht !== null && (mn ? (t = ht, ny(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          s.stateNode
        ), yo(t)) : ny(ht, s.stateNode));
        break;
      case 4:
        l = ht, h = mn, ht = s.stateNode.containerInfo, mn = !0, Fr(
          t,
          r,
          s
        ), ht = l, mn = h;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        At || la(2, s, r), At || la(4, s, r), Fr(
          t,
          r,
          s
        );
        break;
      case 1:
        At || (mr(s, r), l = s.stateNode, typeof l.componentWillUnmount == "function" && ov(
          s,
          r,
          l
        )), Fr(
          t,
          r,
          s
        );
        break;
      case 21:
        Fr(
          t,
          r,
          s
        );
        break;
      case 22:
        At = (l = At) || s.memoizedState !== null, Fr(
          t,
          r,
          s
        ), At = l;
        break;
      default:
        Fr(
          t,
          r,
          s
        );
    }
  }
  function mv(t, r) {
    if (r.memoizedState === null && (t = r.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        yo(t);
      } catch (s) {
        lt(r, r.return, s);
      }
  }
  function Y2(t) {
    switch (t.tag) {
      case 13:
      case 19:
        var r = t.stateNode;
        return r === null && (r = t.stateNode = new fv()), r;
      case 22:
        return t = t.stateNode, r = t._retryCache, r === null && (r = t._retryCache = new fv()), r;
      default:
        throw Error(i(435, t.tag));
    }
  }
  function sd(t, r) {
    var s = Y2(t);
    r.forEach(function(l) {
      var h = nS.bind(null, t, l);
      s.has(l) || (s.add(l), l.then(h, h));
    });
  }
  function An(t, r) {
    var s = r.deletions;
    if (s !== null)
      for (var l = 0; l < s.length; l++) {
        var h = s[l], _ = t, C = r, O = C;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (ga(O.type)) {
                ht = O.stateNode, mn = !1;
                break e;
              }
              break;
            case 5:
              ht = O.stateNode, mn = !1;
              break e;
            case 3:
            case 4:
              ht = O.stateNode.containerInfo, mn = !0;
              break e;
          }
          O = O.return;
        }
        if (ht === null) throw Error(i(160));
        pv(_, C, h), ht = null, mn = !1, _ = h.alternate, _ !== null && (_.return = null), h.return = null;
      }
    if (r.subtreeFlags & 13878)
      for (r = r.child; r !== null; )
        gv(r, t), r = r.sibling;
  }
  var nr = null;
  function gv(t, r) {
    var s = t.alternate, l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        An(r, t), Nn(t), l & 4 && (la(3, t, t.return), Ws(3, t), la(5, t, t.return));
        break;
      case 1:
        An(r, t), Nn(t), l & 512 && (At || s === null || mr(s, s.return)), l & 64 && Ur && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (s = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = s === null ? l : s.concat(l))));
        break;
      case 26:
        var h = nr;
        if (An(r, t), Nn(t), l & 512 && (At || s === null || mr(s, s.return)), l & 4) {
          var _ = s !== null ? s.memoizedState : null;
          if (l = t.memoizedState, s === null)
            if (l === null)
              if (t.stateNode === null) {
                e: {
                  l = t.type, s = t.memoizedProps, h = h.ownerDocument || h;
                  t: switch (l) {
                    case "title":
                      _ = h.getElementsByTagName("title")[0], (!_ || _[Es] || _[jt] || _.namespaceURI === "http://www.w3.org/2000/svg" || _.hasAttribute("itemprop")) && (_ = h.createElement(l), h.head.insertBefore(
                        _,
                        h.querySelector("head > title")
                      )), Kt(_, l, s), _[jt] = t, Ft(_), l = _;
                      break e;
                    case "link":
                      var C = cy(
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
                      _ = h.createElement(l), Kt(_, l, s), h.head.appendChild(_);
                      break;
                    case "meta":
                      if (C = cy(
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
                      _ = h.createElement(l), Kt(_, l, s), h.head.appendChild(_);
                      break;
                    default:
                      throw Error(i(468, l));
                  }
                  _[jt] = t, Ft(_), l = _;
                }
                t.stateNode = l;
              } else
                fy(
                  h,
                  t.type,
                  t.stateNode
                );
            else
              t.stateNode = uy(
                h,
                l,
                t.memoizedProps
              );
          else
            _ !== l ? (_ === null ? s.stateNode !== null && (s = s.stateNode, s.parentNode.removeChild(s)) : _.count--, l === null ? fy(
              h,
              t.type,
              t.stateNode
            ) : uy(
              h,
              l,
              t.memoizedProps
            )) : l === null && t.stateNode !== null && nd(
              t,
              t.memoizedProps,
              s.memoizedProps
            );
        }
        break;
      case 27:
        An(r, t), Nn(t), l & 512 && (At || s === null || mr(s, s.return)), s !== null && l & 4 && nd(
          t,
          t.memoizedProps,
          s.memoizedProps
        );
        break;
      case 5:
        if (An(r, t), Nn(t), l & 512 && (At || s === null || mr(s, s.return)), t.flags & 32) {
          h = t.stateNode;
          try {
            Ci(h, "");
          } catch (V) {
            lt(t, t.return, V);
          }
        }
        l & 4 && t.stateNode != null && (h = t.memoizedProps, nd(
          t,
          h,
          s !== null ? s.memoizedProps : h
        )), l & 1024 && (id = !0);
        break;
      case 6:
        if (An(r, t), Nn(t), l & 4) {
          if (t.stateNode === null)
            throw Error(i(162));
          l = t.memoizedProps, s = t.stateNode;
          try {
            s.nodeValue = l;
          } catch (V) {
            lt(t, t.return, V);
          }
        }
        break;
      case 3:
        if (su = null, h = nr, nr = au(r.containerInfo), An(r, t), nr = h, Nn(t), l & 4 && s !== null && s.memoizedState.isDehydrated)
          try {
            yo(r.containerInfo);
          } catch (V) {
            lt(t, t.return, V);
          }
        id && (id = !1, vv(t));
        break;
      case 4:
        l = nr, nr = au(
          t.stateNode.containerInfo
        ), An(r, t), Nn(t), nr = l;
        break;
      case 12:
        An(r, t), Nn(t);
        break;
      case 13:
        An(r, t), Nn(t), t.child.flags & 8192 && t.memoizedState !== null != (s !== null && s.memoizedState !== null) && (dd = Xe()), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, sd(t, l)));
        break;
      case 22:
        h = t.memoizedState !== null;
        var z = s !== null && s.memoizedState !== null, H = Ur, W = At;
        if (Ur = H || h, At = W || z, An(r, t), At = W, Ur = H, Nn(t), l & 8192)
          e: for (r = t.stateNode, r._visibility = h ? r._visibility & -2 : r._visibility | 1, h && (s === null || z || Ur || At || Qa(t)), s = null, r = t; ; ) {
            if (r.tag === 5 || r.tag === 26) {
              if (s === null) {
                z = s = r;
                try {
                  if (_ = z.stateNode, h)
                    C = _.style, typeof C.setProperty == "function" ? C.setProperty("display", "none", "important") : C.display = "none";
                  else {
                    O = z.stateNode;
                    var re = z.memoizedProps.style, G = re != null && re.hasOwnProperty("display") ? re.display : null;
                    O.style.display = G == null || typeof G == "boolean" ? "" : ("" + G).trim();
                  }
                } catch (V) {
                  lt(z, z.return, V);
                }
              }
            } else if (r.tag === 6) {
              if (s === null) {
                z = r;
                try {
                  z.stateNode.nodeValue = h ? "" : z.memoizedProps;
                } catch (V) {
                  lt(z, z.return, V);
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
        l & 4 && (l = t.updateQueue, l !== null && (s = l.retryQueue, s !== null && (l.retryQueue = null, sd(t, s))));
        break;
      case 19:
        An(r, t), Nn(t), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, sd(t, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        An(r, t), Nn(t);
    }
  }
  function Nn(t) {
    var r = t.flags;
    if (r & 2) {
      try {
        for (var s, l = t.return; l !== null; ) {
          if (uv(l)) {
            s = l;
            break;
          }
          l = l.return;
        }
        if (s == null) throw Error(i(160));
        switch (s.tag) {
          case 27:
            var h = s.stateNode, _ = rd(t);
            Gl(t, _, h);
            break;
          case 5:
            var C = s.stateNode;
            s.flags & 32 && (Ci(C, ""), s.flags &= -33);
            var O = rd(t);
            Gl(t, O, C);
            break;
          case 3:
          case 4:
            var z = s.stateNode.containerInfo, H = rd(t);
            ad(
              t,
              H,
              z
            );
            break;
          default:
            throw Error(i(161));
        }
      } catch (W) {
        lt(t, t.return, W);
      }
      t.flags &= -3;
    }
    r & 4096 && (t.flags &= -4097);
  }
  function vv(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var r = t;
        vv(r), r.tag === 5 && r.flags & 1024 && r.stateNode.reset(), t = t.sibling;
      }
  }
  function ua(t, r) {
    if (r.subtreeFlags & 8772)
      for (r = r.child; r !== null; )
        dv(t, r.alternate, r), r = r.sibling;
  }
  function Qa(t) {
    for (t = t.child; t !== null; ) {
      var r = t;
      switch (r.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          la(4, r, r.return), Qa(r);
          break;
        case 1:
          mr(r, r.return);
          var s = r.stateNode;
          typeof s.componentWillUnmount == "function" && ov(
            r,
            r.return,
            s
          ), Qa(r);
          break;
        case 27:
          uo(r.stateNode);
        case 26:
        case 5:
          mr(r, r.return), Qa(r);
          break;
        case 22:
          r.memoizedState === null && Qa(r);
          break;
        case 30:
          Qa(r);
          break;
        default:
          Qa(r);
      }
      t = t.sibling;
    }
  }
  function ca(t, r, s) {
    for (s = s && (r.subtreeFlags & 8772) !== 0, r = r.child; r !== null; ) {
      var l = r.alternate, h = t, _ = r, C = _.flags;
      switch (_.tag) {
        case 0:
        case 11:
        case 15:
          ca(
            h,
            _,
            s
          ), Ws(4, _);
          break;
        case 1:
          if (ca(
            h,
            _,
            s
          ), l = _, h = l.stateNode, typeof h.componentDidMount == "function")
            try {
              h.componentDidMount();
            } catch (H) {
              lt(l, l.return, H);
            }
          if (l = _, h = l.updateQueue, h !== null) {
            var O = l.stateNode;
            try {
              var z = h.shared.hiddenCallbacks;
              if (z !== null)
                for (h.shared.hiddenCallbacks = null, h = 0; h < z.length; h++)
                  Vm(z[h], O);
            } catch (H) {
              lt(l, l.return, H);
            }
          }
          s && C & 64 && sv(_), eo(_, _.return);
          break;
        case 27:
          cv(_);
        case 26:
        case 5:
          ca(
            h,
            _,
            s
          ), s && l === null && C & 4 && lv(_), eo(_, _.return);
          break;
        case 12:
          ca(
            h,
            _,
            s
          );
          break;
        case 13:
          ca(
            h,
            _,
            s
          ), s && C & 4 && mv(h, _);
          break;
        case 22:
          _.memoizedState === null && ca(
            h,
            _,
            s
          ), eo(_, _.return);
          break;
        case 30:
          break;
        default:
          ca(
            h,
            _,
            s
          );
      }
      r = r.sibling;
    }
  }
  function od(t, r) {
    var s = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool), t = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (t = r.memoizedState.cachePool.pool), t !== s && (t != null && t.refCount++, s != null && Bs(s));
  }
  function ld(t, r) {
    t = null, r.alternate !== null && (t = r.alternate.memoizedState.cache), r = r.memoizedState.cache, r !== t && (r.refCount++, t != null && Bs(t));
  }
  function gr(t, r, s, l) {
    if (r.subtreeFlags & 10256)
      for (r = r.child; r !== null; )
        yv(
          t,
          r,
          s,
          l
        ), r = r.sibling;
  }
  function yv(t, r, s, l) {
    var h = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 15:
        gr(
          t,
          r,
          s,
          l
        ), h & 2048 && Ws(9, r);
        break;
      case 1:
        gr(
          t,
          r,
          s,
          l
        );
        break;
      case 3:
        gr(
          t,
          r,
          s,
          l
        ), h & 2048 && (t = null, r.alternate !== null && (t = r.alternate.memoizedState.cache), r = r.memoizedState.cache, r !== t && (r.refCount++, t != null && Bs(t)));
        break;
      case 12:
        if (h & 2048) {
          gr(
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
          } catch (z) {
            lt(r, r.return, z);
          }
        } else
          gr(
            t,
            r,
            s,
            l
          );
        break;
      case 13:
        gr(
          t,
          r,
          s,
          l
        );
        break;
      case 23:
        break;
      case 22:
        _ = r.stateNode, C = r.alternate, r.memoizedState !== null ? _._visibility & 2 ? gr(
          t,
          r,
          s,
          l
        ) : to(t, r) : _._visibility & 2 ? gr(
          t,
          r,
          s,
          l
        ) : (_._visibility |= 2, Zi(
          t,
          r,
          s,
          l,
          (r.subtreeFlags & 10256) !== 0
        )), h & 2048 && od(C, r);
        break;
      case 24:
        gr(
          t,
          r,
          s,
          l
        ), h & 2048 && ld(r.alternate, r);
        break;
      default:
        gr(
          t,
          r,
          s,
          l
        );
    }
  }
  function Zi(t, r, s, l, h) {
    for (h = h && (r.subtreeFlags & 10256) !== 0, r = r.child; r !== null; ) {
      var _ = t, C = r, O = s, z = l, H = C.flags;
      switch (C.tag) {
        case 0:
        case 11:
        case 15:
          Zi(
            _,
            C,
            O,
            z,
            h
          ), Ws(8, C);
          break;
        case 23:
          break;
        case 22:
          var W = C.stateNode;
          C.memoizedState !== null ? W._visibility & 2 ? Zi(
            _,
            C,
            O,
            z,
            h
          ) : to(
            _,
            C
          ) : (W._visibility |= 2, Zi(
            _,
            C,
            O,
            z,
            h
          )), h && H & 2048 && od(
            C.alternate,
            C
          );
          break;
        case 24:
          Zi(
            _,
            C,
            O,
            z,
            h
          ), h && H & 2048 && ld(C.alternate, C);
          break;
        default:
          Zi(
            _,
            C,
            O,
            z,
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
            to(s, l), h & 2048 && od(
              l.alternate,
              l
            );
            break;
          case 24:
            to(s, l), h & 2048 && ld(l.alternate, l);
            break;
          default:
            to(s, l);
        }
        r = r.sibling;
      }
  }
  var no = 8192;
  function Gi(t) {
    if (t.subtreeFlags & no)
      for (t = t.child; t !== null; )
        _v(t), t = t.sibling;
  }
  function _v(t) {
    switch (t.tag) {
      case 26:
        Gi(t), t.flags & no && t.memoizedState !== null && MS(
          nr,
          t.memoizedState,
          t.memoizedProps
        );
        break;
      case 5:
        Gi(t);
        break;
      case 3:
      case 4:
        var r = nr;
        nr = au(t.stateNode.containerInfo), Gi(t), nr = r;
        break;
      case 22:
        t.memoizedState === null && (r = t.alternate, r !== null && r.memoizedState !== null ? (r = no, no = 16777216, Gi(t), no = r) : Gi(t));
        break;
      default:
        Gi(t);
    }
  }
  function bv(t) {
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
          qt = l, xv(
            l,
            t
          );
        }
      bv(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Sv(t), t = t.sibling;
  }
  function Sv(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ro(t), t.flags & 2048 && la(9, t, t.return);
        break;
      case 3:
        ro(t);
        break;
      case 12:
        ro(t);
        break;
      case 22:
        var r = t.stateNode;
        t.memoizedState !== null && r._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (r._visibility &= -3, Vl(t)) : ro(t);
        break;
      default:
        ro(t);
    }
  }
  function Vl(t) {
    var r = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (r !== null)
        for (var s = 0; s < r.length; s++) {
          var l = r[s];
          qt = l, xv(
            l,
            t
          );
        }
      bv(t);
    }
    for (t = t.child; t !== null; ) {
      switch (r = t, r.tag) {
        case 0:
        case 11:
        case 15:
          la(8, r, r.return), Vl(r);
          break;
        case 22:
          s = r.stateNode, s._visibility & 2 && (s._visibility &= -3, Vl(r));
          break;
        default:
          Vl(r);
      }
      t = t.sibling;
    }
  }
  function xv(t, r) {
    for (; qt !== null; ) {
      var s = qt;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          la(8, s, r);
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
      if (l = s.child, l !== null) l.return = s, qt = l;
      else
        e: for (s = t; qt !== null; ) {
          l = qt;
          var h = l.sibling, _ = l.return;
          if (hv(l), l === s) {
            qt = null;
            break e;
          }
          if (h !== null) {
            h.return = _, qt = h;
            break e;
          }
          qt = _;
        }
    }
  }
  var $2 = {
    getCacheForType: function(t) {
      var r = rn(Rt), s = r.data.get(t);
      return s === void 0 && (s = t(), r.data.set(t, s)), s;
    }
  }, X2 = typeof WeakMap == "function" ? WeakMap : Map, Ke = 0, ut = null, Pe = null, Ve = 0, We = 0, Tn = null, fa = !1, Vi = !1, ud = !1, Hr = 0, St = 0, da = 0, Ja = 0, cd = 0, Vn = 0, Yi = 0, ao = null, gn = null, fd = !1, dd = 0, Yl = 1 / 0, $l = null, ha = null, Jt = 0, pa = null, $i = null, Xi = 0, hd = 0, pd = null, wv = null, io = 0, md = null;
  function On() {
    if ((Ke & 2) !== 0 && Ve !== 0)
      return Ve & -Ve;
    if (B.T !== null) {
      var t = Li;
      return t !== 0 ? t : xd();
    }
    return ce();
  }
  function Ev() {
    Vn === 0 && (Vn = (Ve & 536870912) === 0 || Je ? Tr() : 536870912);
    var t = Gn.current;
    return t !== null && (t.flags |= 32), Vn;
  }
  function Dn(t, r, s) {
    (t === ut && (We === 2 || We === 9) || t.cancelPendingCommit !== null) && (Qi(t, 0), ma(
      t,
      Ve,
      Vn,
      !1
    )), za(t, s), ((Ke & 2) === 0 || t !== ut) && (t === ut && ((Ke & 2) === 0 && (Ja |= s), St === 4 && ma(
      t,
      Ve,
      Vn,
      !1
    )), vr(t));
  }
  function Cv(t, r, s) {
    if ((Ke & 6) !== 0) throw Error(i(327));
    var l = !s && (r & 124) === 0 && (r & t.expiredLanes) === 0 || nn(t, r), h = l ? K2(t, r) : yd(t, r, !0), _ = l;
    do {
      if (h === 0) {
        Vi && !l && ma(t, r, 0, !1);
        break;
      } else {
        if (s = t.current.alternate, _ && !Q2(s)) {
          h = yd(t, r, !1), _ = !1;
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
              var z = O.current.memoizedState.isDehydrated;
              if (z && (Qi(O, C).flags |= 256), C = yd(
                O,
                C,
                !1
              ), C !== 2) {
                if (ud && !z) {
                  O.errorRecoveryDisabledLanes |= _, Ja |= _, h = 4;
                  break e;
                }
                _ = gn, gn = h, _ !== null && (gn === null ? gn = _ : gn.push.apply(
                  gn,
                  _
                ));
              }
              h = C;
            }
            if (_ = !1, h !== 2) continue;
          }
        }
        if (h === 1) {
          Qi(t, 0), ma(t, r, 0, !0);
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
              ma(
                l,
                r,
                Vn,
                !fa
              );
              break e;
            case 2:
              gn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i(329));
          }
          if ((r & 62914560) === r && (h = dd + 300 - Xe(), 10 < h)) {
            if (ma(
              l,
              r,
              Vn,
              !fa
            ), $t(l, 0, !0) !== 0) break e;
            l.timeoutHandle = ey(
              Av.bind(
                null,
                l,
                s,
                gn,
                $l,
                fd,
                r,
                Vn,
                Ja,
                Yi,
                fa,
                _,
                2,
                -0,
                0
              ),
              h
            );
            break e;
          }
          Av(
            l,
            s,
            gn,
            $l,
            fd,
            r,
            Vn,
            Ja,
            Yi,
            fa,
            _,
            0,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    vr(t);
  }
  function Av(t, r, s, l, h, _, C, O, z, H, W, re, G, V) {
    if (t.timeoutHandle = -1, re = r.subtreeFlags, (re & 8192 || (re & 16785408) === 16785408) && (ho = { stylesheets: null, count: 0, unsuspend: kS }, _v(r), re = jS(), re !== null)) {
      t.cancelPendingCommit = re(
        jv.bind(
          null,
          t,
          r,
          _,
          s,
          l,
          h,
          C,
          O,
          z,
          W,
          1,
          G,
          V
        )
      ), ma(t, _, C, !H);
      return;
    }
    jv(
      t,
      r,
      _,
      s,
      l,
      h,
      C,
      O,
      z
    );
  }
  function Q2(t) {
    for (var r = t; ; ) {
      var s = r.tag;
      if ((s === 0 || s === 11 || s === 15) && r.flags & 16384 && (s = r.updateQueue, s !== null && (s = s.stores, s !== null)))
        for (var l = 0; l < s.length; l++) {
          var h = s[l], _ = h.getSnapshot;
          h = h.value;
          try {
            if (!En(_(), h)) return !1;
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
  function ma(t, r, s, l) {
    r &= ~cd, r &= ~Ja, t.suspendedLanes |= r, t.pingedLanes &= ~r, l && (t.warmLanes |= r), l = t.expirationTimes;
    for (var h = r; 0 < h; ) {
      var _ = 31 - Yt(h), C = 1 << _;
      l[_] = -1, h &= ~C;
    }
    s !== 0 && j(t, s, r);
  }
  function Xl() {
    return (Ke & 6) === 0 ? (so(0), !1) : !0;
  }
  function gd() {
    if (Pe !== null) {
      if (We === 0)
        var t = Pe.return;
      else
        t = Pe, Rr = Ga = null, jf(t), Hi = null, Qs = 0, t = Pe;
      for (; t !== null; )
        iv(t.alternate, t), t = t.return;
      Pe = null;
    }
  }
  function Qi(t, r) {
    var s = t.timeoutHandle;
    s !== -1 && (t.timeoutHandle = -1, pS(s)), s = t.cancelPendingCommit, s !== null && (t.cancelPendingCommit = null, s()), gd(), ut = t, Pe = s = kr(t.current, null), Ve = r, We = 0, Tn = null, fa = !1, Vi = nn(t, r), ud = !1, Yi = Vn = cd = Ja = da = St = 0, gn = ao = null, fd = !1, (r & 8) !== 0 && (r |= r & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= r; 0 < l; ) {
        var h = 31 - Yt(l), _ = 1 << h;
        r |= t[h], l &= ~_;
      }
    return Hr = r, vl(), s;
  }
  function Nv(t, r) {
    Le = null, B.H = Ll, r === Fs || r === Al ? (r = Zm(), We = 3) : r === Fm ? (r = Zm(), We = 4) : We = r === Gg ? 8 : r !== null && typeof r == "object" && typeof r.then == "function" ? 6 : 1, Tn = r, Pe === null && (St = 1, Fl(
      t,
      Fn(r, t.current)
    ));
  }
  function Tv() {
    var t = B.H;
    return B.H = Ll, t === null ? Ll : t;
  }
  function Ov() {
    var t = B.A;
    return B.A = $2, t;
  }
  function vd() {
    St = 4, fa || (Ve & 4194048) !== Ve && Gn.current !== null || (Vi = !0), (da & 134217727) === 0 && (Ja & 134217727) === 0 || ut === null || ma(
      ut,
      Ve,
      Vn,
      !1
    );
  }
  function yd(t, r, s) {
    var l = Ke;
    Ke |= 2;
    var h = Tv(), _ = Ov();
    (ut !== t || Ve !== r) && ($l = null, Qi(t, r)), r = !1;
    var C = St;
    e: do
      try {
        if (We !== 0 && Pe !== null) {
          var O = Pe, z = Tn;
          switch (We) {
            case 8:
              gd(), C = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Gn.current === null && (r = !0);
              var H = We;
              if (We = 0, Tn = null, Ji(t, O, z, H), s && Vi) {
                C = 0;
                break e;
              }
              break;
            default:
              H = We, We = 0, Tn = null, Ji(t, O, z, H);
          }
        }
        J2(), C = St;
        break;
      } catch (W) {
        Nv(t, W);
      }
    while (!0);
    return r && t.shellSuspendCounter++, Rr = Ga = null, Ke = l, B.H = h, B.A = _, Pe === null && (ut = null, Ve = 0, vl()), C;
  }
  function J2() {
    for (; Pe !== null; ) Dv(Pe);
  }
  function K2(t, r) {
    var s = Ke;
    Ke |= 2;
    var l = Tv(), h = Ov();
    ut !== t || Ve !== r ? ($l = null, Yl = Xe() + 500, Qi(t, r)) : Vi = nn(
      t,
      r
    );
    e: do
      try {
        if (We !== 0 && Pe !== null) {
          r = Pe;
          var _ = Tn;
          t: switch (We) {
            case 1:
              We = 0, Tn = null, Ji(t, r, _, 1);
              break;
            case 2:
            case 9:
              if (Hm(_)) {
                We = 0, Tn = null, kv(r);
                break;
              }
              r = function() {
                We !== 2 && We !== 9 || ut !== t || (We = 7), vr(t);
              }, _.then(r, r);
              break e;
            case 3:
              We = 7;
              break e;
            case 4:
              We = 5;
              break e;
            case 7:
              Hm(_) ? (We = 0, Tn = null, kv(r)) : (We = 0, Tn = null, Ji(t, r, _, 7));
              break;
            case 5:
              var C = null;
              switch (Pe.tag) {
                case 26:
                  C = Pe.memoizedState;
                case 5:
                case 27:
                  var O = Pe;
                  if (!C || dy(C)) {
                    We = 0, Tn = null;
                    var z = O.sibling;
                    if (z !== null) Pe = z;
                    else {
                      var H = O.return;
                      H !== null ? (Pe = H, Ql(H)) : Pe = null;
                    }
                    break t;
                  }
              }
              We = 0, Tn = null, Ji(t, r, _, 5);
              break;
            case 6:
              We = 0, Tn = null, Ji(t, r, _, 6);
              break;
            case 8:
              gd(), St = 6;
              break e;
            default:
              throw Error(i(462));
          }
        }
        W2();
        break;
      } catch (W) {
        Nv(t, W);
      }
    while (!0);
    return Rr = Ga = null, B.H = l, B.A = h, Ke = s, Pe !== null ? 0 : (ut = null, Ve = 0, vl(), St);
  }
  function W2() {
    for (; Pe !== null && !Bt(); )
      Dv(Pe);
  }
  function Dv(t) {
    var r = rv(t.alternate, t, Hr);
    t.memoizedProps = t.pendingProps, r === null ? Ql(t) : Pe = r;
  }
  function kv(t) {
    var r = t, s = r.alternate;
    switch (r.tag) {
      case 15:
      case 0:
        r = Jg(
          s,
          r,
          r.pendingProps,
          r.type,
          void 0,
          Ve
        );
        break;
      case 11:
        r = Jg(
          s,
          r,
          r.pendingProps,
          r.type.render,
          r.ref,
          Ve
        );
        break;
      case 5:
        jf(r);
      default:
        iv(s, r), r = Pe = Mm(r, Hr), r = rv(s, r, Hr);
    }
    t.memoizedProps = t.pendingProps, r === null ? Ql(t) : Pe = r;
  }
  function Ji(t, r, s, l) {
    Rr = Ga = null, jf(r), Hi = null, Qs = 0;
    var h = r.return;
    try {
      if (H2(
        t,
        h,
        r,
        s,
        Ve
      )) {
        St = 1, Fl(
          t,
          Fn(s, t.current)
        ), Pe = null;
        return;
      }
    } catch (_) {
      if (h !== null) throw Pe = h, _;
      St = 1, Fl(
        t,
        Fn(s, t.current)
      ), Pe = null;
      return;
    }
    r.flags & 32768 ? (Je || l === 1 ? t = !0 : Vi || (Ve & 536870912) !== 0 ? t = !1 : (fa = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Gn.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Mv(r, t)) : Ql(r);
  }
  function Ql(t) {
    var r = t;
    do {
      if ((r.flags & 32768) !== 0) {
        Mv(
          r,
          fa
        );
        return;
      }
      t = r.return;
      var s = Z2(
        r.alternate,
        r,
        Hr
      );
      if (s !== null) {
        Pe = s;
        return;
      }
      if (r = r.sibling, r !== null) {
        Pe = r;
        return;
      }
      Pe = r = t;
    } while (r !== null);
    St === 0 && (St = 5);
  }
  function Mv(t, r) {
    do {
      var s = G2(t.alternate, t);
      if (s !== null) {
        s.flags &= 32767, Pe = s;
        return;
      }
      if (s = t.return, s !== null && (s.flags |= 32768, s.subtreeFlags = 0, s.deletions = null), !r && (t = t.sibling, t !== null)) {
        Pe = t;
        return;
      }
      Pe = t = s;
    } while (t !== null);
    St = 6, Pe = null;
  }
  function jv(t, r, s, l, h, _, C, O, z) {
    t.cancelPendingCommit = null;
    do
      Jl();
    while (Jt !== 0);
    if ((Ke & 6) !== 0) throw Error(i(327));
    if (r !== null) {
      if (r === t.current) throw Error(i(177));
      if (_ = r.lanes | r.childLanes, _ |= lf, Lc(
        t,
        s,
        _,
        C,
        O,
        z
      ), t === ut && (Pe = ut = null, Ve = 0), $i = r, pa = t, Xi = s, hd = _, pd = h, wv = l, (r.subtreeFlags & 10256) !== 0 || (r.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, rS(be, function() {
        return Pv(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), l = (r.flags & 13878) !== 0, (r.subtreeFlags & 13878) !== 0 || l) {
        l = B.T, B.T = null, h = ee.p, ee.p = 2, C = Ke, Ke |= 4;
        try {
          V2(t, r, s);
        } finally {
          Ke = C, ee.p = h, B.T = l;
        }
      }
      Jt = 1, Rv(), zv(), Lv();
    }
  }
  function Rv() {
    if (Jt === 1) {
      Jt = 0;
      var t = pa, r = $i, s = (r.flags & 13878) !== 0;
      if ((r.subtreeFlags & 13878) !== 0 || s) {
        s = B.T, B.T = null;
        var l = ee.p;
        ee.p = 2;
        var h = Ke;
        Ke |= 4;
        try {
          gv(r, t);
          var _ = Dd, C = xm(t.containerInfo), O = _.focusedElem, z = _.selectionRange;
          if (C !== O && O && O.ownerDocument && Sm(
            O.ownerDocument.documentElement,
            O
          )) {
            if (z !== null && nf(O)) {
              var H = z.start, W = z.end;
              if (W === void 0 && (W = H), "selectionStart" in O)
                O.selectionStart = H, O.selectionEnd = Math.min(
                  W,
                  O.value.length
                );
              else {
                var re = O.ownerDocument || document, G = re && re.defaultView || window;
                if (G.getSelection) {
                  var V = G.getSelection(), Te = O.textContent.length, Ce = Math.min(z.start, Te), at = z.end === void 0 ? Ce : Math.min(z.end, Te);
                  !V.extend && Ce > at && (C = at, at = Ce, Ce = C);
                  var U = bm(
                    O,
                    Ce
                  ), I = bm(
                    O,
                    at
                  );
                  if (U && I && (V.rangeCount !== 1 || V.anchorNode !== U.node || V.anchorOffset !== U.offset || V.focusNode !== I.node || V.focusOffset !== I.offset)) {
                    var F = re.createRange();
                    F.setStart(U.node, U.offset), V.removeAllRanges(), Ce > at ? (V.addRange(F), V.extend(I.node, I.offset)) : (F.setEnd(I.node, I.offset), V.addRange(F));
                  }
                }
              }
            }
            for (re = [], V = O; V = V.parentNode; )
              V.nodeType === 1 && re.push({
                element: V,
                left: V.scrollLeft,
                top: V.scrollTop
              });
            for (typeof O.focus == "function" && O.focus(), O = 0; O < re.length; O++) {
              var ne = re[O];
              ne.element.scrollLeft = ne.left, ne.element.scrollTop = ne.top;
            }
          }
          uu = !!Od, Dd = Od = null;
        } finally {
          Ke = h, ee.p = l, B.T = s;
        }
      }
      t.current = r, Jt = 2;
    }
  }
  function zv() {
    if (Jt === 2) {
      Jt = 0;
      var t = pa, r = $i, s = (r.flags & 8772) !== 0;
      if ((r.subtreeFlags & 8772) !== 0 || s) {
        s = B.T, B.T = null;
        var l = ee.p;
        ee.p = 2;
        var h = Ke;
        Ke |= 4;
        try {
          dv(t, r.alternate, r);
        } finally {
          Ke = h, ee.p = l, B.T = s;
        }
      }
      Jt = 3;
    }
  }
  function Lv() {
    if (Jt === 4 || Jt === 3) {
      Jt = 0, Fe();
      var t = pa, r = $i, s = Xi, l = wv;
      (r.subtreeFlags & 10256) !== 0 || (r.flags & 10256) !== 0 ? Jt = 5 : (Jt = 0, $i = pa = null, Iv(t, t.pendingLanes));
      var h = t.pendingLanes;
      if (h === 0 && (ha = null), te(s), r = r.stateNode, gt && typeof gt.onCommitFiberRoot == "function")
        try {
          gt.onCommitFiberRoot(
            Wn,
            r,
            void 0,
            (r.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        r = B.T, h = ee.p, ee.p = 2, B.T = null;
        try {
          for (var _ = t.onRecoverableError, C = 0; C < l.length; C++) {
            var O = l[C];
            _(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          B.T = r, ee.p = h;
        }
      }
      (Xi & 3) !== 0 && Jl(), vr(t), h = t.pendingLanes, (s & 4194090) !== 0 && (h & 42) !== 0 ? t === md ? io++ : (io = 0, md = t) : io = 0, so(0);
    }
  }
  function Iv(t, r) {
    (t.pooledCacheLanes &= r) === 0 && (r = t.pooledCache, r != null && (t.pooledCache = null, Bs(r)));
  }
  function Jl(t) {
    return Rv(), zv(), Lv(), Pv();
  }
  function Pv() {
    if (Jt !== 5) return !1;
    var t = pa, r = hd;
    hd = 0;
    var s = te(Xi), l = B.T, h = ee.p;
    try {
      ee.p = 32 > s ? 32 : s, B.T = null, s = pd, pd = null;
      var _ = pa, C = Xi;
      if (Jt = 0, $i = pa = null, Xi = 0, (Ke & 6) !== 0) throw Error(i(331));
      var O = Ke;
      if (Ke |= 4, Sv(_.current), yv(
        _,
        _.current,
        C,
        s
      ), Ke = O, so(0, !1), gt && typeof gt.onPostCommitFiberRoot == "function")
        try {
          gt.onPostCommitFiberRoot(Wn, _);
        } catch {
        }
      return !0;
    } finally {
      ee.p = h, B.T = l, Iv(t, r);
    }
  }
  function Bv(t, r, s) {
    r = Fn(s, r), r = Yf(t.stateNode, r, 2), t = aa(t, r, 2), t !== null && (za(t, 2), vr(t));
  }
  function lt(t, r, s) {
    if (t.tag === 3)
      Bv(t, t, s);
    else
      for (; r !== null; ) {
        if (r.tag === 3) {
          Bv(
            r,
            t,
            s
          );
          break;
        } else if (r.tag === 1) {
          var l = r.stateNode;
          if (typeof r.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (ha === null || !ha.has(l))) {
            t = Fn(s, t), s = qg(2), l = aa(r, s, 2), l !== null && (Zg(
              s,
              l,
              r,
              t
            ), za(l, 2), vr(l));
            break;
          }
        }
        r = r.return;
      }
  }
  function _d(t, r, s) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new X2();
      var h = /* @__PURE__ */ new Set();
      l.set(r, h);
    } else
      h = l.get(r), h === void 0 && (h = /* @__PURE__ */ new Set(), l.set(r, h));
    h.has(s) || (ud = !0, h.add(s), t = eS.bind(null, t, r, s), r.then(t, t));
  }
  function eS(t, r, s) {
    var l = t.pingCache;
    l !== null && l.delete(r), t.pingedLanes |= t.suspendedLanes & s, t.warmLanes &= ~s, ut === t && (Ve & s) === s && (St === 4 || St === 3 && (Ve & 62914560) === Ve && 300 > Xe() - dd ? (Ke & 2) === 0 && Qi(t, 0) : cd |= s, Yi === Ve && (Yi = 0)), vr(t);
  }
  function Uv(t, r) {
    r === 0 && (r = il()), t = Mi(t, r), t !== null && (za(t, r), vr(t));
  }
  function tS(t) {
    var r = t.memoizedState, s = 0;
    r !== null && (s = r.retryLane), Uv(t, s);
  }
  function nS(t, r) {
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
    l !== null && l.delete(r), Uv(t, s);
  }
  function rS(t, r) {
    return tn(t, r);
  }
  var Kl = null, Ki = null, bd = !1, Wl = !1, Sd = !1, Ka = 0;
  function vr(t) {
    t !== Ki && t.next === null && (Ki === null ? Kl = Ki = t : Ki = Ki.next = t), Wl = !0, bd || (bd = !0, iS());
  }
  function so(t, r) {
    if (!Sd && Wl) {
      Sd = !0;
      do
        for (var s = !1, l = Kl; l !== null; ) {
          if (t !== 0) {
            var h = l.pendingLanes;
            if (h === 0) var _ = 0;
            else {
              var C = l.suspendedLanes, O = l.pingedLanes;
              _ = (1 << 31 - Yt(42 | t) + 1) - 1, _ &= h & ~(C & ~O), _ = _ & 201326741 ? _ & 201326741 | 1 : _ ? _ | 2 : 0;
            }
            _ !== 0 && (s = !0, Zv(l, _));
          } else
            _ = Ve, _ = $t(
              l,
              l === ut ? _ : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (_ & 3) === 0 || nn(l, _) || (s = !0, Zv(l, _));
          l = l.next;
        }
      while (s);
      Sd = !1;
    }
  }
  function aS() {
    Fv();
  }
  function Fv() {
    Wl = bd = !1;
    var t = 0;
    Ka !== 0 && (hS() && (t = Ka), Ka = 0);
    for (var r = Xe(), s = null, l = Kl; l !== null; ) {
      var h = l.next, _ = Hv(l, r);
      _ === 0 ? (l.next = null, s === null ? Kl = h : s.next = h, h === null && (Ki = s)) : (s = l, (t !== 0 || (_ & 3) !== 0) && (Wl = !0)), l = h;
    }
    so(t);
  }
  function Hv(t, r) {
    for (var s = t.suspendedLanes, l = t.pingedLanes, h = t.expirationTimes, _ = t.pendingLanes & -62914561; 0 < _; ) {
      var C = 31 - Yt(_), O = 1 << C, z = h[C];
      z === -1 ? ((O & s) === 0 || (O & l) !== 0) && (h[C] = yi(O, r)) : z <= r && (t.expiredLanes |= O), _ &= ~O;
    }
    if (r = ut, s = Ve, s = $t(
      t,
      t === r ? s : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, s === 0 || t === r && (We === 2 || We === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && dt(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((s & 3) === 0 || nn(t, s)) {
      if (r = s & -s, r === t.callbackPriority) return r;
      switch (l !== null && dt(l), te(s)) {
        case 2:
        case 8:
          s = Se;
          break;
        case 32:
          s = be;
          break;
        case 268435456:
          s = Ge;
          break;
        default:
          s = be;
      }
      return l = qv.bind(null, t), s = tn(s, l), t.callbackPriority = r, t.callbackNode = s, r;
    }
    return l !== null && l !== null && dt(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function qv(t, r) {
    if (Jt !== 0 && Jt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var s = t.callbackNode;
    if (Jl() && t.callbackNode !== s)
      return null;
    var l = Ve;
    return l = $t(
      t,
      t === ut ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (Cv(t, l, r), Hv(t, Xe()), t.callbackNode != null && t.callbackNode === s ? qv.bind(null, t) : null);
  }
  function Zv(t, r) {
    if (Jl()) return null;
    Cv(t, r, !0);
  }
  function iS() {
    mS(function() {
      (Ke & 6) !== 0 ? tn(
        tt,
        aS
      ) : Fv();
    });
  }
  function xd() {
    return Ka === 0 && (Ka = Tr()), Ka;
  }
  function Gv(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : cl("" + t);
  }
  function Vv(t, r) {
    var s = r.ownerDocument.createElement("input");
    return s.name = r.name, s.value = r.value, t.id && s.setAttribute("form", t.id), r.parentNode.insertBefore(s, r), t = new FormData(t), s.parentNode.removeChild(s), t;
  }
  function sS(t, r, s, l, h) {
    if (r === "submit" && s && s.stateNode === h) {
      var _ = Gv(
        (h[Xt] || null).action
      ), C = l.submitter;
      C && (r = (r = C[Xt] || null) ? Gv(r.formAction) : C.getAttribute("formAction"), r !== null && (_ = r, C = null));
      var O = new pl(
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
                if (Ka !== 0) {
                  var z = C ? Vv(h, C) : new FormData(h);
                  Hf(
                    s,
                    {
                      pending: !0,
                      data: z,
                      method: h.method,
                      action: _
                    },
                    null,
                    z
                  );
                }
              } else
                typeof _ == "function" && (O.preventDefault(), z = C ? Vv(h, C) : new FormData(h), Hf(
                  s,
                  {
                    pending: !0,
                    data: z,
                    method: h.method,
                    action: _
                  },
                  _,
                  z
                ));
            },
            currentTarget: h
          }
        ]
      });
    }
  }
  for (var wd = 0; wd < of.length; wd++) {
    var Ed = of[wd], oS = Ed.toLowerCase(), lS = Ed[0].toUpperCase() + Ed.slice(1);
    tr(
      oS,
      "on" + lS
    );
  }
  tr(Cm, "onAnimationEnd"), tr(Am, "onAnimationIteration"), tr(Nm, "onAnimationStart"), tr("dblclick", "onDoubleClick"), tr("focusin", "onFocus"), tr("focusout", "onBlur"), tr(C2, "onTransitionRun"), tr(A2, "onTransitionStart"), tr(N2, "onTransitionCancel"), tr(Tm, "onTransitionEnd"), xi("onMouseEnter", ["mouseout", "mouseover"]), xi("onMouseLeave", ["mouseout", "mouseover"]), xi("onPointerEnter", ["pointerout", "pointerover"]), xi("onPointerLeave", ["pointerout", "pointerover"]), La(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), La(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), La("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), La(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), La(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), La(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var oo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), uS = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oo)
  );
  function Yv(t, r) {
    r = (r & 4) !== 0;
    for (var s = 0; s < t.length; s++) {
      var l = t[s], h = l.event;
      l = l.listeners;
      e: {
        var _ = void 0;
        if (r)
          for (var C = l.length - 1; 0 <= C; C--) {
            var O = l[C], z = O.instance, H = O.currentTarget;
            if (O = O.listener, z !== _ && h.isPropagationStopped())
              break e;
            _ = O, h.currentTarget = H;
            try {
              _(h);
            } catch (W) {
              Ul(W);
            }
            h.currentTarget = null, _ = z;
          }
        else
          for (C = 0; C < l.length; C++) {
            if (O = l[C], z = O.instance, H = O.currentTarget, O = O.listener, z !== _ && h.isPropagationStopped())
              break e;
            _ = O, h.currentTarget = H;
            try {
              _(h);
            } catch (W) {
              Ul(W);
            }
            h.currentTarget = null, _ = z;
          }
      }
    }
  }
  function Be(t, r) {
    var s = r[Ut];
    s === void 0 && (s = r[Ut] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    s.has(l) || ($v(r, t, 2, !1), s.add(l));
  }
  function Cd(t, r, s) {
    var l = 0;
    r && (l |= 4), $v(
      s,
      t,
      l,
      r
    );
  }
  var eu = "_reactListening" + Math.random().toString(36).slice(2);
  function Ad(t) {
    if (!t[eu]) {
      t[eu] = !0, Fp.forEach(function(s) {
        s !== "selectionchange" && (uS.has(s) || Cd(s, !1, t), Cd(s, !0, t));
      });
      var r = t.nodeType === 9 ? t : t.ownerDocument;
      r === null || r[eu] || (r[eu] = !0, Cd("selectionchange", !1, r));
    }
  }
  function $v(t, r, s, l) {
    switch (yy(r)) {
      case 2:
        var h = LS;
        break;
      case 8:
        h = IS;
        break;
      default:
        h = Ud;
    }
    s = h.bind(
      null,
      r,
      s,
      t
    ), h = void 0, !Yc || r !== "touchstart" && r !== "touchmove" && r !== "wheel" || (h = !0), l ? h !== void 0 ? t.addEventListener(r, s, {
      capture: !0,
      passive: h
    }) : t.addEventListener(r, s, !0) : h !== void 0 ? t.addEventListener(r, s, {
      passive: h
    }) : t.addEventListener(r, s, !1);
  }
  function Nd(t, r, s, l, h) {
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
              var z = C.tag;
              if ((z === 3 || z === 4) && C.stateNode.containerInfo === h)
                return;
              C = C.return;
            }
          for (; O !== null; ) {
            if (C = _i(O), C === null) return;
            if (z = C.tag, z === 5 || z === 6 || z === 26 || z === 27) {
              l = _ = C;
              continue e;
            }
            O = O.parentNode;
          }
        }
        l = l.return;
      }
    tm(function() {
      var H = _, W = Gc(s), re = [];
      e: {
        var G = Om.get(t);
        if (G !== void 0) {
          var V = pl, Te = t;
          switch (t) {
            case "keypress":
              if (dl(s) === 0) break e;
            case "keydown":
            case "keyup":
              V = r2;
              break;
            case "focusin":
              Te = "focus", V = Jc;
              break;
            case "focusout":
              Te = "blur", V = Jc;
              break;
            case "beforeblur":
            case "afterblur":
              V = Jc;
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
              V = am;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = Gb;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = s2;
              break;
            case Cm:
            case Am:
            case Nm:
              V = $b;
              break;
            case Tm:
              V = l2;
              break;
            case "scroll":
            case "scrollend":
              V = qb;
              break;
            case "wheel":
              V = c2;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = Qb;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = sm;
              break;
            case "toggle":
            case "beforetoggle":
              V = d2;
          }
          var Ce = (r & 4) !== 0, at = !Ce && (t === "scroll" || t === "scrollend"), U = Ce ? G !== null ? G + "Capture" : null : G;
          Ce = [];
          for (var I = H, F; I !== null; ) {
            var ne = I;
            if (F = ne.stateNode, ne = ne.tag, ne !== 5 && ne !== 26 && ne !== 27 || F === null || U === null || (ne = As(I, U), ne != null && Ce.push(
              lo(I, ne, F)
            )), at) break;
            I = I.return;
          }
          0 < Ce.length && (G = new V(
            G,
            Te,
            null,
            s,
            W
          ), re.push({ event: G, listeners: Ce }));
        }
      }
      if ((r & 7) === 0) {
        e: {
          if (G = t === "mouseover" || t === "pointerover", V = t === "mouseout" || t === "pointerout", G && s !== Zc && (Te = s.relatedTarget || s.fromElement) && (_i(Te) || Te[Wr]))
            break e;
          if ((V || G) && (G = W.window === W ? W : (G = W.ownerDocument) ? G.defaultView || G.parentWindow : window, V ? (Te = s.relatedTarget || s.toElement, V = H, Te = Te ? _i(Te) : null, Te !== null && (at = u(Te), Ce = Te.tag, Te !== at || Ce !== 5 && Ce !== 27 && Ce !== 6) && (Te = null)) : (V = null, Te = H), V !== Te)) {
            if (Ce = am, ne = "onMouseLeave", U = "onMouseEnter", I = "mouse", (t === "pointerout" || t === "pointerover") && (Ce = sm, ne = "onPointerLeave", U = "onPointerEnter", I = "pointer"), at = V == null ? G : Cs(V), F = Te == null ? G : Cs(Te), G = new Ce(
              ne,
              I + "leave",
              V,
              s,
              W
            ), G.target = at, G.relatedTarget = F, ne = null, _i(W) === H && (Ce = new Ce(
              U,
              I + "enter",
              Te,
              s,
              W
            ), Ce.target = F, Ce.relatedTarget = at, ne = Ce), at = ne, V && Te)
              t: {
                for (Ce = V, U = Te, I = 0, F = Ce; F; F = Wi(F))
                  I++;
                for (F = 0, ne = U; ne; ne = Wi(ne))
                  F++;
                for (; 0 < I - F; )
                  Ce = Wi(Ce), I--;
                for (; 0 < F - I; )
                  U = Wi(U), F--;
                for (; I--; ) {
                  if (Ce === U || U !== null && Ce === U.alternate)
                    break t;
                  Ce = Wi(Ce), U = Wi(U);
                }
                Ce = null;
              }
            else Ce = null;
            V !== null && Xv(
              re,
              G,
              V,
              Ce,
              !1
            ), Te !== null && at !== null && Xv(
              re,
              at,
              Te,
              Ce,
              !0
            );
          }
        }
        e: {
          if (G = H ? Cs(H) : window, V = G.nodeName && G.nodeName.toLowerCase(), V === "select" || V === "input" && G.type === "file")
            var ge = pm;
          else if (dm(G))
            if (mm)
              ge = x2;
            else {
              ge = b2;
              var Ie = _2;
            }
          else
            V = G.nodeName, !V || V.toLowerCase() !== "input" || G.type !== "checkbox" && G.type !== "radio" ? H && qc(H.elementType) && (ge = pm) : ge = S2;
          if (ge && (ge = ge(t, H))) {
            hm(
              re,
              ge,
              s,
              W
            );
            break e;
          }
          Ie && Ie(t, G, H), t === "focusout" && H && G.type === "number" && H.memoizedProps.value != null && Hc(G, "number", G.value);
        }
        switch (Ie = H ? Cs(H) : window, t) {
          case "focusin":
            (dm(Ie) || Ie.contentEditable === "true") && (Oi = Ie, rf = H, Rs = null);
            break;
          case "focusout":
            Rs = rf = Oi = null;
            break;
          case "mousedown":
            af = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            af = !1, wm(re, s, W);
            break;
          case "selectionchange":
            if (E2) break;
          case "keydown":
          case "keyup":
            wm(re, s, W);
        }
        var xe;
        if (Wc)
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
          Ti ? cm(t, s) && (Ne = "onCompositionEnd") : t === "keydown" && s.keyCode === 229 && (Ne = "onCompositionStart");
        Ne && (om && s.locale !== "ko" && (Ti || Ne !== "onCompositionStart" ? Ne === "onCompositionEnd" && Ti && (xe = nm()) : (ea = W, $c = "value" in ea ? ea.value : ea.textContent, Ti = !0)), Ie = tu(H, Ne), 0 < Ie.length && (Ne = new im(
          Ne,
          t,
          null,
          s,
          W
        ), re.push({ event: Ne, listeners: Ie }), xe ? Ne.data = xe : (xe = fm(s), xe !== null && (Ne.data = xe)))), (xe = p2 ? m2(t, s) : g2(t, s)) && (Ne = tu(H, "onBeforeInput"), 0 < Ne.length && (Ie = new im(
          "onBeforeInput",
          "beforeinput",
          null,
          s,
          W
        ), re.push({
          event: Ie,
          listeners: Ne
        }), Ie.data = xe)), sS(
          re,
          t,
          H,
          s,
          W
        );
      }
      Yv(re, r);
    });
  }
  function lo(t, r, s) {
    return {
      instance: t,
      listener: r,
      currentTarget: s
    };
  }
  function tu(t, r) {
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
  function Wi(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Xv(t, r, s, l, h) {
    for (var _ = r._reactName, C = []; s !== null && s !== l; ) {
      var O = s, z = O.alternate, H = O.stateNode;
      if (O = O.tag, z !== null && z === l) break;
      O !== 5 && O !== 26 && O !== 27 || H === null || (z = H, h ? (H = As(s, _), H != null && C.unshift(
        lo(s, H, z)
      )) : h || (H = As(s, _), H != null && C.push(
        lo(s, H, z)
      ))), s = s.return;
    }
    C.length !== 0 && t.push({ event: r, listeners: C });
  }
  var cS = /\r\n?/g, fS = /\u0000|\uFFFD/g;
  function Qv(t) {
    return (typeof t == "string" ? t : "" + t).replace(cS, `
`).replace(fS, "");
  }
  function Jv(t, r) {
    return r = Qv(r), Qv(t) === r;
  }
  function nu() {
  }
  function rt(t, r, s, l, h, _) {
    switch (s) {
      case "children":
        typeof l == "string" ? r === "body" || r === "textarea" && l === "" || Ci(t, l) : (typeof l == "number" || typeof l == "bigint") && r !== "body" && Ci(t, "" + l);
        break;
      case "className":
        ol(t, "class", l);
        break;
      case "tabIndex":
        ol(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ol(t, s, l);
        break;
      case "style":
        Wp(t, l, _);
        break;
      case "data":
        if (r !== "object") {
          ol(t, "data", l);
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
        l = cl("" + l), t.setAttribute(s, l);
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
        l = cl("" + l), t.setAttribute(s, l);
        break;
      case "onClick":
        l != null && (t.onclick = nu);
        break;
      case "onScroll":
        l != null && Be("scroll", t);
        break;
      case "onScrollEnd":
        l != null && Be("scrollend", t);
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
        s = cl("" + l), t.setAttributeNS(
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
        Be("beforetoggle", t), Be("toggle", t), sl(t, "popover", l);
        break;
      case "xlinkActuate":
        Or(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Or(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Or(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Or(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Or(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Or(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Or(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Or(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Or(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        sl(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < s.length) || s[0] !== "o" && s[0] !== "O" || s[1] !== "n" && s[1] !== "N") && (s = Fb.get(s) || s, sl(t, s, l));
    }
  }
  function Td(t, r, s, l, h, _) {
    switch (s) {
      case "style":
        Wp(t, l, _);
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
        typeof l == "string" ? Ci(t, l) : (typeof l == "number" || typeof l == "bigint") && Ci(t, "" + l);
        break;
      case "onScroll":
        l != null && Be("scroll", t);
        break;
      case "onScrollEnd":
        l != null && Be("scrollend", t);
        break;
      case "onClick":
        l != null && (t.onclick = nu);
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
        if (!Hp.hasOwnProperty(s))
          e: {
            if (s[0] === "o" && s[1] === "n" && (h = s.endsWith("Capture"), r = s.slice(2, h ? s.length - 7 : void 0), _ = t[Xt] || null, _ = _ != null ? _[s] : null, typeof _ == "function" && t.removeEventListener(r, _, h), typeof l == "function")) {
              typeof _ != "function" && _ !== null && (s in t ? t[s] = null : t.hasAttribute(s) && t.removeAttribute(s)), t.addEventListener(r, l, h);
              break e;
            }
            s in t ? t[s] = l : l === !0 ? t.setAttribute(s, "") : sl(t, s, l);
          }
    }
  }
  function Kt(t, r, s) {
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
        Be("error", t), Be("load", t);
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
        Be("invalid", t);
        var O = _ = C = h = null, z = null, H = null;
        for (l in s)
          if (s.hasOwnProperty(l)) {
            var W = s[l];
            if (W != null)
              switch (l) {
                case "name":
                  h = W;
                  break;
                case "type":
                  C = W;
                  break;
                case "checked":
                  z = W;
                  break;
                case "defaultChecked":
                  H = W;
                  break;
                case "value":
                  _ = W;
                  break;
                case "defaultValue":
                  O = W;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (W != null)
                    throw Error(i(137, r));
                  break;
                default:
                  rt(t, r, l, W, s, null);
              }
          }
        Xp(
          t,
          _,
          O,
          z,
          H,
          C,
          h,
          !1
        ), ll(t);
        return;
      case "select":
        Be("invalid", t), l = C = _ = null;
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
        r = _, s = C, t.multiple = !!l, r != null ? Ei(t, !!l, r, !1) : s != null && Ei(t, !!l, s, !0);
        return;
      case "textarea":
        Be("invalid", t), _ = h = l = null;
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
        Jp(t, l, h, _), ll(t);
        return;
      case "option":
        for (z in s)
          if (s.hasOwnProperty(z) && (l = s[z], l != null))
            switch (z) {
              case "selected":
                t.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                rt(t, r, z, l, s, null);
            }
        return;
      case "dialog":
        Be("beforetoggle", t), Be("toggle", t), Be("cancel", t), Be("close", t);
        break;
      case "iframe":
      case "object":
        Be("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < oo.length; l++)
          Be(oo[l], t);
        break;
      case "image":
        Be("error", t), Be("load", t);
        break;
      case "details":
        Be("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Be("error", t), Be("load", t);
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
        for (H in s)
          if (s.hasOwnProperty(H) && (l = s[H], l != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(i(137, r));
              default:
                rt(t, r, H, l, s, null);
            }
        return;
      default:
        if (qc(r)) {
          for (W in s)
            s.hasOwnProperty(W) && (l = s[W], l !== void 0 && Td(
              t,
              r,
              W,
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
  function dS(t, r, s, l) {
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
        var h = null, _ = null, C = null, O = null, z = null, H = null, W = null;
        for (V in s) {
          var re = s[V];
          if (s.hasOwnProperty(V) && re != null)
            switch (V) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                z = re;
              default:
                l.hasOwnProperty(V) || rt(t, r, V, null, l, re);
            }
        }
        for (var G in l) {
          var V = l[G];
          if (re = s[G], l.hasOwnProperty(G) && (V != null || re != null))
            switch (G) {
              case "type":
                _ = V;
                break;
              case "name":
                h = V;
                break;
              case "checked":
                H = V;
                break;
              case "defaultChecked":
                W = V;
                break;
              case "value":
                C = V;
                break;
              case "defaultValue":
                O = V;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (V != null)
                  throw Error(i(137, r));
                break;
              default:
                V !== re && rt(
                  t,
                  r,
                  G,
                  V,
                  l,
                  re
                );
            }
        }
        Fc(
          t,
          C,
          O,
          z,
          H,
          W,
          _,
          h
        );
        return;
      case "select":
        V = C = O = G = null;
        for (_ in s)
          if (z = s[_], s.hasOwnProperty(_) && z != null)
            switch (_) {
              case "value":
                break;
              case "multiple":
                V = z;
              default:
                l.hasOwnProperty(_) || rt(
                  t,
                  r,
                  _,
                  null,
                  l,
                  z
                );
            }
        for (h in l)
          if (_ = l[h], z = s[h], l.hasOwnProperty(h) && (_ != null || z != null))
            switch (h) {
              case "value":
                G = _;
                break;
              case "defaultValue":
                O = _;
                break;
              case "multiple":
                C = _;
              default:
                _ !== z && rt(
                  t,
                  r,
                  h,
                  _,
                  l,
                  z
                );
            }
        r = O, s = C, l = V, G != null ? Ei(t, !!s, G, !1) : !!l != !!s && (r != null ? Ei(t, !!s, r, !0) : Ei(t, !!s, s ? [] : "", !1));
        return;
      case "textarea":
        V = G = null;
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
                G = h;
                break;
              case "defaultValue":
                V = h;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(i(91));
                break;
              default:
                h !== _ && rt(t, r, C, h, l, _);
            }
        Qp(t, G, V);
        return;
      case "option":
        for (var Te in s)
          if (G = s[Te], s.hasOwnProperty(Te) && G != null && !l.hasOwnProperty(Te))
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
                  G
                );
            }
        for (z in l)
          if (G = l[z], V = s[z], l.hasOwnProperty(z) && G !== V && (G != null || V != null))
            switch (z) {
              case "selected":
                t.selected = G && typeof G != "function" && typeof G != "symbol";
                break;
              default:
                rt(
                  t,
                  r,
                  z,
                  G,
                  l,
                  V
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
          G = s[Ce], s.hasOwnProperty(Ce) && G != null && !l.hasOwnProperty(Ce) && rt(t, r, Ce, null, l, G);
        for (H in l)
          if (G = l[H], V = s[H], l.hasOwnProperty(H) && G !== V && (G != null || V != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (G != null)
                  throw Error(i(137, r));
                break;
              default:
                rt(
                  t,
                  r,
                  H,
                  G,
                  l,
                  V
                );
            }
        return;
      default:
        if (qc(r)) {
          for (var at in s)
            G = s[at], s.hasOwnProperty(at) && G !== void 0 && !l.hasOwnProperty(at) && Td(
              t,
              r,
              at,
              void 0,
              l,
              G
            );
          for (W in l)
            G = l[W], V = s[W], !l.hasOwnProperty(W) || G === V || G === void 0 && V === void 0 || Td(
              t,
              r,
              W,
              G,
              l,
              V
            );
          return;
        }
    }
    for (var U in s)
      G = s[U], s.hasOwnProperty(U) && G != null && !l.hasOwnProperty(U) && rt(t, r, U, null, l, G);
    for (re in l)
      G = l[re], V = s[re], !l.hasOwnProperty(re) || G === V || G == null && V == null || rt(t, r, re, G, l, V);
  }
  var Od = null, Dd = null;
  function ru(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Kv(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Wv(t, r) {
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
  function kd(t, r) {
    return t === "textarea" || t === "noscript" || typeof r.children == "string" || typeof r.children == "number" || typeof r.children == "bigint" || typeof r.dangerouslySetInnerHTML == "object" && r.dangerouslySetInnerHTML !== null && r.dangerouslySetInnerHTML.__html != null;
  }
  var Md = null;
  function hS() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Md ? !1 : (Md = t, !0) : (Md = null, !1);
  }
  var ey = typeof setTimeout == "function" ? setTimeout : void 0, pS = typeof clearTimeout == "function" ? clearTimeout : void 0, ty = typeof Promise == "function" ? Promise : void 0, mS = typeof queueMicrotask == "function" ? queueMicrotask : typeof ty < "u" ? function(t) {
    return ty.resolve(null).then(t).catch(gS);
  } : ey;
  function gS(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ga(t) {
    return t === "head";
  }
  function ny(t, r) {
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
                var O = C.nextSibling, z = C.nodeName;
                C[Es] || z === "SCRIPT" || z === "STYLE" || z === "LINK" && C.rel.toLowerCase() === "stylesheet" || s.removeChild(C), C = O;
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
  function jd(t) {
    var r = t.firstChild;
    for (r && r.nodeType === 10 && (r = r.nextSibling); r; ) {
      var s = r;
      switch (r = r.nextSibling, s.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          jd(s), Ic(s);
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
  function vS(t, r, s, l) {
    for (; t.nodeType === 1; ) {
      var h = s;
      if (t.nodeName.toLowerCase() !== r.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (l) {
        if (!t[Es])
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
      if (t = rr(t.nextSibling), t === null) break;
    }
    return null;
  }
  function yS(t, r, s) {
    if (r === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !s || (t = rr(t.nextSibling), t === null)) return null;
    return t;
  }
  function Rd(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState === "complete";
  }
  function _S(t, r) {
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
  function rr(t) {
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
  var zd = null;
  function ry(t) {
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
  function ay(t, r, s) {
    switch (r = ru(s), t) {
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
    Ic(t);
  }
  var Yn = /* @__PURE__ */ new Map(), iy = /* @__PURE__ */ new Set();
  function au(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var qr = ee.d;
  ee.d = {
    f: bS,
    r: SS,
    D: xS,
    C: wS,
    L: ES,
    m: CS,
    X: NS,
    S: AS,
    M: TS
  };
  function bS() {
    var t = qr.f(), r = Xl();
    return t || r;
  }
  function SS(t) {
    var r = bi(t);
    r !== null && r.tag === 5 && r.type === "form" ? Cg(r) : qr.r(t);
  }
  var es = typeof document > "u" ? null : document;
  function sy(t, r, s) {
    var l = es;
    if (l && typeof r == "string" && r) {
      var h = Un(r);
      h = 'link[rel="' + t + '"][href="' + h + '"]', typeof s == "string" && (h += '[crossorigin="' + s + '"]'), iy.has(h) || (iy.add(h), t = { rel: t, crossOrigin: s, href: r }, l.querySelector(h) === null && (r = l.createElement("link"), Kt(r, "link", t), Ft(r), l.head.appendChild(r)));
    }
  }
  function xS(t) {
    qr.D(t), sy("dns-prefetch", t, null);
  }
  function wS(t, r) {
    qr.C(t, r), sy("preconnect", t, r);
  }
  function ES(t, r, s) {
    qr.L(t, r, s);
    var l = es;
    if (l && t && r) {
      var h = 'link[rel="preload"][as="' + Un(r) + '"]';
      r === "image" && s && s.imageSrcSet ? (h += '[imagesrcset="' + Un(
        s.imageSrcSet
      ) + '"]', typeof s.imageSizes == "string" && (h += '[imagesizes="' + Un(
        s.imageSizes
      ) + '"]')) : h += '[href="' + Un(t) + '"]';
      var _ = h;
      switch (r) {
        case "style":
          _ = ts(t);
          break;
        case "script":
          _ = ns(t);
      }
      Yn.has(_) || (t = g(
        {
          rel: "preload",
          href: r === "image" && s && s.imageSrcSet ? void 0 : t,
          as: r
        },
        s
      ), Yn.set(_, t), l.querySelector(h) !== null || r === "style" && l.querySelector(co(_)) || r === "script" && l.querySelector(fo(_)) || (r = l.createElement("link"), Kt(r, "link", t), Ft(r), l.head.appendChild(r)));
    }
  }
  function CS(t, r) {
    qr.m(t, r);
    var s = es;
    if (s && t) {
      var l = r && typeof r.as == "string" ? r.as : "script", h = 'link[rel="modulepreload"][as="' + Un(l) + '"][href="' + Un(t) + '"]', _ = h;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          _ = ns(t);
      }
      if (!Yn.has(_) && (t = g({ rel: "modulepreload", href: t }, r), Yn.set(_, t), s.querySelector(h) === null)) {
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
        l = s.createElement("link"), Kt(l, "link", t), Ft(l), s.head.appendChild(l);
      }
    }
  }
  function AS(t, r, s) {
    qr.S(t, r, s);
    var l = es;
    if (l && t) {
      var h = Si(l).hoistableStyles, _ = ts(t);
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
          ), (s = Yn.get(_)) && Ld(t, s);
          var z = C = l.createElement("link");
          Ft(z), Kt(z, "link", t), z._p = new Promise(function(H, W) {
            z.onload = H, z.onerror = W;
          }), z.addEventListener("load", function() {
            O.loading |= 1;
          }), z.addEventListener("error", function() {
            O.loading |= 2;
          }), O.loading |= 4, iu(C, r, l);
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
  function NS(t, r) {
    qr.X(t, r);
    var s = es;
    if (s && t) {
      var l = Si(s).hoistableScripts, h = ns(t), _ = l.get(h);
      _ || (_ = s.querySelector(fo(h)), _ || (t = g({ src: t, async: !0 }, r), (r = Yn.get(h)) && Id(t, r), _ = s.createElement("script"), Ft(_), Kt(_, "link", t), s.head.appendChild(_)), _ = {
        type: "script",
        instance: _,
        count: 1,
        state: null
      }, l.set(h, _));
    }
  }
  function TS(t, r) {
    qr.M(t, r);
    var s = es;
    if (s && t) {
      var l = Si(s).hoistableScripts, h = ns(t), _ = l.get(h);
      _ || (_ = s.querySelector(fo(h)), _ || (t = g({ src: t, async: !0, type: "module" }, r), (r = Yn.get(h)) && Id(t, r), _ = s.createElement("script"), Ft(_), Kt(_, "link", t), s.head.appendChild(_)), _ = {
        type: "script",
        instance: _,
        count: 1,
        state: null
      }, l.set(h, _));
    }
  }
  function oy(t, r, s, l) {
    var h = (h = Q.current) ? au(h) : null;
    if (!h) throw Error(i(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof s.precedence == "string" && typeof s.href == "string" ? (r = ts(s.href), s = Si(
          h
        ).hoistableStyles, l = s.get(r), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, s.set(r, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (s.rel === "stylesheet" && typeof s.href == "string" && typeof s.precedence == "string") {
          t = ts(s.href);
          var _ = Si(
            h
          ).hoistableStyles, C = _.get(t);
          if (C || (h = h.ownerDocument || h, C = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, _.set(t, C), (_ = h.querySelector(
            co(t)
          )) && !_._p && (C.instance = _, C.state.loading = 5), Yn.has(t) || (s = {
            rel: "preload",
            as: "style",
            href: s.href,
            crossOrigin: s.crossOrigin,
            integrity: s.integrity,
            media: s.media,
            hrefLang: s.hrefLang,
            referrerPolicy: s.referrerPolicy
          }, Yn.set(t, s), _ || OS(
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
        return r = s.async, s = s.src, typeof s == "string" && r && typeof r != "function" && typeof r != "symbol" ? (r = ns(s), s = Si(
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
  function ts(t) {
    return 'href="' + Un(t) + '"';
  }
  function co(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function ly(t) {
    return g({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function OS(t, r, s, l) {
    t.querySelector('link[rel="preload"][as="style"][' + r + "]") ? l.loading = 1 : (r = t.createElement("link"), l.preload = r, r.addEventListener("load", function() {
      return l.loading |= 1;
    }), r.addEventListener("error", function() {
      return l.loading |= 2;
    }), Kt(r, "link", s), Ft(r), t.head.appendChild(r));
  }
  function ns(t) {
    return '[src="' + Un(t) + '"]';
  }
  function fo(t) {
    return "script[async]" + t;
  }
  function uy(t, r, s) {
    if (r.count++, r.instance === null)
      switch (r.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + Un(s.href) + '"]'
          );
          if (l)
            return r.instance = l, Ft(l), l;
          var h = g({}, s, {
            "data-href": s.href,
            "data-precedence": s.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), Ft(l), Kt(l, "style", h), iu(l, s.precedence, t), r.instance = l;
        case "stylesheet":
          h = ts(s.href);
          var _ = t.querySelector(
            co(h)
          );
          if (_)
            return r.state.loading |= 4, r.instance = _, Ft(_), _;
          l = ly(s), (h = Yn.get(h)) && Ld(l, h), _ = (t.ownerDocument || t).createElement("link"), Ft(_);
          var C = _;
          return C._p = new Promise(function(O, z) {
            C.onload = O, C.onerror = z;
          }), Kt(_, "link", l), r.state.loading |= 4, iu(_, s.precedence, t), r.instance = _;
        case "script":
          return _ = ns(s.src), (h = t.querySelector(
            fo(_)
          )) ? (r.instance = h, Ft(h), h) : (l = s, (h = Yn.get(_)) && (l = g({}, s), Id(l, h)), t = t.ownerDocument || t, h = t.createElement("script"), Ft(h), Kt(h, "link", l), t.head.appendChild(h), r.instance = h);
        case "void":
          return null;
        default:
          throw Error(i(443, r.type));
      }
    else
      r.type === "stylesheet" && (r.state.loading & 4) === 0 && (l = r.instance, r.state.loading |= 4, iu(l, s.precedence, t));
    return r.instance;
  }
  function iu(t, r, s) {
    for (var l = s.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), h = l.length ? l[l.length - 1] : null, _ = h, C = 0; C < l.length; C++) {
      var O = l[C];
      if (O.dataset.precedence === r) _ = O;
      else if (_ !== h) break;
    }
    _ ? _.parentNode.insertBefore(t, _.nextSibling) : (r = s.nodeType === 9 ? s.head : s, r.insertBefore(t, r.firstChild));
  }
  function Ld(t, r) {
    t.crossOrigin == null && (t.crossOrigin = r.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = r.referrerPolicy), t.title == null && (t.title = r.title);
  }
  function Id(t, r) {
    t.crossOrigin == null && (t.crossOrigin = r.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = r.referrerPolicy), t.integrity == null && (t.integrity = r.integrity);
  }
  var su = null;
  function cy(t, r, s) {
    if (su === null) {
      var l = /* @__PURE__ */ new Map(), h = su = /* @__PURE__ */ new Map();
      h.set(s, l);
    } else
      h = su, l = h.get(s), l || (l = /* @__PURE__ */ new Map(), h.set(s, l));
    if (l.has(t)) return l;
    for (l.set(t, null), s = s.getElementsByTagName(t), h = 0; h < s.length; h++) {
      var _ = s[h];
      if (!(_[Es] || _[jt] || t === "link" && _.getAttribute("rel") === "stylesheet") && _.namespaceURI !== "http://www.w3.org/2000/svg") {
        var C = _.getAttribute(r) || "";
        C = t + C;
        var O = l.get(C);
        O ? O.push(_) : l.set(C, [_]);
      }
    }
    return l;
  }
  function fy(t, r, s) {
    t = t.ownerDocument || t, t.head.insertBefore(
      s,
      r === "title" ? t.querySelector("head > title") : null
    );
  }
  function DS(t, r, s) {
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
  function dy(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  var ho = null;
  function kS() {
  }
  function MS(t, r, s) {
    if (ho === null) throw Error(i(475));
    var l = ho;
    if (r.type === "stylesheet" && (typeof s.media != "string" || matchMedia(s.media).matches !== !1) && (r.state.loading & 4) === 0) {
      if (r.instance === null) {
        var h = ts(s.href), _ = t.querySelector(
          co(h)
        );
        if (_) {
          t = _._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ou.bind(l), t.then(l, l)), r.state.loading |= 4, r.instance = _, Ft(_);
          return;
        }
        _ = t.ownerDocument || t, s = ly(s), (h = Yn.get(h)) && Ld(s, h), _ = _.createElement("link"), Ft(_);
        var C = _;
        C._p = new Promise(function(O, z) {
          C.onload = O, C.onerror = z;
        }), Kt(_, "link", s), r.instance = _;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(r, t), (t = r.state.preload) && (r.state.loading & 3) === 0 && (l.count++, r = ou.bind(l), t.addEventListener("load", r), t.addEventListener("error", r));
    }
  }
  function jS() {
    if (ho === null) throw Error(i(475));
    var t = ho;
    return t.stylesheets && t.count === 0 && Pd(t, t.stylesheets), 0 < t.count ? function(r) {
      var s = setTimeout(function() {
        if (t.stylesheets && Pd(t, t.stylesheets), t.unsuspend) {
          var l = t.unsuspend;
          t.unsuspend = null, l();
        }
      }, 6e4);
      return t.unsuspend = r, function() {
        t.unsuspend = null, clearTimeout(s);
      };
    } : null;
  }
  function ou() {
    if (this.count--, this.count === 0) {
      if (this.stylesheets) Pd(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        this.unsuspend = null, t();
      }
    }
  }
  var lu = null;
  function Pd(t, r) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, lu = /* @__PURE__ */ new Map(), r.forEach(RS, t), lu = null, ou.call(t));
  }
  function RS(t, r) {
    if (!(r.state.loading & 4)) {
      var s = lu.get(t);
      if (s) var l = s.get(null);
      else {
        s = /* @__PURE__ */ new Map(), lu.set(t, s);
        for (var h = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), _ = 0; _ < h.length; _++) {
          var C = h[_];
          (C.nodeName === "LINK" || C.getAttribute("media") !== "not all") && (s.set(C.dataset.precedence, C), l = C);
        }
        l && s.set(null, l);
      }
      h = r.instance, C = h.getAttribute("data-precedence"), _ = s.get(C) || l, _ === l && s.set(null, h), s.set(C, h), this.count++, l = ou.bind(this), h.addEventListener("load", l), h.addEventListener("error", l), _ ? _.parentNode.insertBefore(h, _.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(h, t.firstChild)), r.state.loading |= 4;
    }
  }
  var po = {
    $$typeof: D,
    Provider: null,
    Consumer: null,
    _currentValue: le,
    _currentValue2: le,
    _threadCount: 0
  };
  function zS(t, r, s, l, h, _, C, O) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ws(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ws(0), this.hiddenUpdates = ws(null), this.identifierPrefix = l, this.onUncaughtError = h, this.onCaughtError = _, this.onRecoverableError = C, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function hy(t, r, s, l, h, _, C, O, z, H, W, re) {
    return t = new zS(
      t,
      r,
      s,
      C,
      O,
      z,
      H,
      re
    ), r = 1, _ === !0 && (r |= 24), _ = Cn(3, null, null, r), t.current = _, _.stateNode = t, r = _f(), r.refCount++, t.pooledCache = r, r.refCount++, _.memoizedState = {
      element: l,
      isDehydrated: s,
      cache: r
    }, wf(_), t;
  }
  function py(t) {
    return t ? (t = ji, t) : ji;
  }
  function my(t, r, s, l, h, _) {
    h = py(h), l.context === null ? l.context = h : l.pendingContext = h, l = ra(r), l.payload = { element: s }, _ = _ === void 0 ? null : _, _ !== null && (l.callback = _), s = aa(t, l, r), s !== null && (Dn(s, t, r), qs(s, t, r));
  }
  function gy(t, r) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var s = t.retryLane;
      t.retryLane = s !== 0 && s < r ? s : r;
    }
  }
  function Bd(t, r) {
    gy(t, r), (t = t.alternate) && gy(t, r);
  }
  function vy(t) {
    if (t.tag === 13) {
      var r = Mi(t, 67108864);
      r !== null && Dn(r, t, 67108864), Bd(t, 67108864);
    }
  }
  var uu = !0;
  function LS(t, r, s, l) {
    var h = B.T;
    B.T = null;
    var _ = ee.p;
    try {
      ee.p = 2, Ud(t, r, s, l);
    } finally {
      ee.p = _, B.T = h;
    }
  }
  function IS(t, r, s, l) {
    var h = B.T;
    B.T = null;
    var _ = ee.p;
    try {
      ee.p = 8, Ud(t, r, s, l);
    } finally {
      ee.p = _, B.T = h;
    }
  }
  function Ud(t, r, s, l) {
    if (uu) {
      var h = Fd(l);
      if (h === null)
        Nd(
          t,
          r,
          l,
          cu,
          s
        ), _y(t, l);
      else if (BS(
        h,
        t,
        r,
        s,
        l
      ))
        l.stopPropagation();
      else if (_y(t, l), r & 4 && -1 < PS.indexOf(t)) {
        for (; h !== null; ) {
          var _ = bi(h);
          if (_ !== null)
            switch (_.tag) {
              case 3:
                if (_ = _.stateNode, _.current.memoizedState.isDehydrated) {
                  var C = dn(_.pendingLanes);
                  if (C !== 0) {
                    var O = _;
                    for (O.pendingLanes |= 2, O.entangledLanes |= 2; C; ) {
                      var z = 1 << 31 - Yt(C);
                      O.entanglements[1] |= z, C &= ~z;
                    }
                    vr(_), (Ke & 6) === 0 && (Yl = Xe() + 500, so(0));
                  }
                }
                break;
              case 13:
                O = Mi(_, 2), O !== null && Dn(O, _, 2), Xl(), Bd(_, 2);
            }
          if (_ = Fd(l), _ === null && Nd(
            t,
            r,
            l,
            cu,
            s
          ), _ === h) break;
          h = _;
        }
        h !== null && l.stopPropagation();
      } else
        Nd(
          t,
          r,
          l,
          null,
          s
        );
    }
  }
  function Fd(t) {
    return t = Gc(t), Hd(t);
  }
  var cu = null;
  function Hd(t) {
    if (cu = null, t = _i(t), t !== null) {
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
    return cu = t, null;
  }
  function yy(t) {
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
        switch (Ye()) {
          case tt:
            return 2;
          case Se:
            return 8;
          case be:
          case $e:
            return 32;
          case Ge:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var qd = !1, va = null, ya = null, _a = null, mo = /* @__PURE__ */ new Map(), go = /* @__PURE__ */ new Map(), ba = [], PS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function _y(t, r) {
    switch (t) {
      case "focusin":
      case "focusout":
        va = null;
        break;
      case "dragenter":
      case "dragleave":
        ya = null;
        break;
      case "mouseover":
      case "mouseout":
        _a = null;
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
    }, r !== null && (r = bi(r), r !== null && vy(r)), t) : (t.eventSystemFlags |= l, r = t.targetContainers, h !== null && r.indexOf(h) === -1 && r.push(h), t);
  }
  function BS(t, r, s, l, h) {
    switch (r) {
      case "focusin":
        return va = vo(
          va,
          t,
          r,
          s,
          l,
          h
        ), !0;
      case "dragenter":
        return ya = vo(
          ya,
          t,
          r,
          s,
          l,
          h
        ), !0;
      case "mouseover":
        return _a = vo(
          _a,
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
  function by(t) {
    var r = _i(t.target);
    if (r !== null) {
      var s = u(r);
      if (s !== null) {
        if (r = s.tag, r === 13) {
          if (r = c(s), r !== null) {
            t.blockedOn = r, Ae(t.priority, function() {
              if (s.tag === 13) {
                var l = On();
                l = Z(l);
                var h = Mi(s, l);
                h !== null && Dn(h, s, l), Bd(s, l);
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
  function fu(t) {
    if (t.blockedOn !== null) return !1;
    for (var r = t.targetContainers; 0 < r.length; ) {
      var s = Fd(t.nativeEvent);
      if (s === null) {
        s = t.nativeEvent;
        var l = new s.constructor(
          s.type,
          s
        );
        Zc = l, s.target.dispatchEvent(l), Zc = null;
      } else
        return r = bi(s), r !== null && vy(r), t.blockedOn = s, !1;
      r.shift();
    }
    return !0;
  }
  function Sy(t, r, s) {
    fu(t) && s.delete(r);
  }
  function US() {
    qd = !1, va !== null && fu(va) && (va = null), ya !== null && fu(ya) && (ya = null), _a !== null && fu(_a) && (_a = null), mo.forEach(Sy), go.forEach(Sy);
  }
  function du(t, r) {
    t.blockedOn === r && (t.blockedOn = null, qd || (qd = !0, e.unstable_scheduleCallback(
      e.unstable_NormalPriority,
      US
    )));
  }
  var hu = null;
  function xy(t) {
    hu !== t && (hu = t, e.unstable_scheduleCallback(
      e.unstable_NormalPriority,
      function() {
        hu === t && (hu = null);
        for (var r = 0; r < t.length; r += 3) {
          var s = t[r], l = t[r + 1], h = t[r + 2];
          if (typeof l != "function") {
            if (Hd(l || s) === null)
              continue;
            break;
          }
          var _ = bi(s);
          _ !== null && (t.splice(r, 3), r -= 3, Hf(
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
    function r(z) {
      return du(z, t);
    }
    va !== null && du(va, t), ya !== null && du(ya, t), _a !== null && du(_a, t), mo.forEach(r), go.forEach(r);
    for (var s = 0; s < ba.length; s++) {
      var l = ba[s];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < ba.length && (s = ba[0], s.blockedOn === null); )
      by(s), s.blockedOn === null && ba.shift();
    if (s = (t.ownerDocument || t).$$reactFormReplay, s != null)
      for (l = 0; l < s.length; l += 3) {
        var h = s[l], _ = s[l + 1], C = h[Xt] || null;
        if (typeof _ == "function")
          C || xy(s);
        else if (C) {
          var O = null;
          if (_ && _.hasAttribute("formAction")) {
            if (h = _, C = _[Xt] || null)
              O = C.formAction;
            else if (Hd(h) !== null) continue;
          } else O = C.action;
          typeof O == "function" ? s[l + 1] = O : (s.splice(l, 3), l -= 3), xy(s);
        }
      }
  }
  function Zd(t) {
    this._internalRoot = t;
  }
  pu.prototype.render = Zd.prototype.render = function(t) {
    var r = this._internalRoot;
    if (r === null) throw Error(i(409));
    var s = r.current, l = On();
    my(s, l, t, r, null, null);
  }, pu.prototype.unmount = Zd.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var r = t.containerInfo;
      my(t.current, 2, null, t, null, null), Xl(), r[Wr] = null;
    }
  };
  function pu(t) {
    this._internalRoot = t;
  }
  pu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var r = ce();
      t = { blockedOn: null, target: t, priority: r };
      for (var s = 0; s < ba.length && r !== 0 && r < ba[s].priority; s++) ;
      ba.splice(s, 0, t), s === 0 && by(t);
    }
  };
  var wy = n.version;
  if (wy !== "19.1.1")
    throw Error(
      i(
        527,
        wy,
        "19.1.1"
      )
    );
  ee.findDOMNode = function(t) {
    var r = t._reactInternals;
    if (r === void 0)
      throw typeof t.render == "function" ? Error(i(188)) : (t = Object.keys(t).join(","), Error(i(268, t)));
    return t = f(r), t = t !== null ? m(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var FS = {
    bundleType: 0,
    version: "19.1.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: B,
    reconcilerVersion: "19.1.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var mu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!mu.isDisabled && mu.supportsFiber)
      try {
        Wn = mu.inject(
          FS
        ), gt = mu;
      } catch {
      }
  }
  return xo.createRoot = function(t, r) {
    if (!o(t)) throw Error(i(299));
    var s = !1, l = "", h = Bg, _ = Ug, C = Fg, O = null;
    return r != null && (r.unstable_strictMode === !0 && (s = !0), r.identifierPrefix !== void 0 && (l = r.identifierPrefix), r.onUncaughtError !== void 0 && (h = r.onUncaughtError), r.onCaughtError !== void 0 && (_ = r.onCaughtError), r.onRecoverableError !== void 0 && (C = r.onRecoverableError), r.unstable_transitionCallbacks !== void 0 && (O = r.unstable_transitionCallbacks)), r = hy(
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
    ), t[Wr] = r.current, Ad(t), new Zd(r);
  }, xo.hydrateRoot = function(t, r, s) {
    if (!o(t)) throw Error(i(299));
    var l = !1, h = "", _ = Bg, C = Ug, O = Fg, z = null, H = null;
    return s != null && (s.unstable_strictMode === !0 && (l = !0), s.identifierPrefix !== void 0 && (h = s.identifierPrefix), s.onUncaughtError !== void 0 && (_ = s.onUncaughtError), s.onCaughtError !== void 0 && (C = s.onCaughtError), s.onRecoverableError !== void 0 && (O = s.onRecoverableError), s.unstable_transitionCallbacks !== void 0 && (z = s.unstable_transitionCallbacks), s.formState !== void 0 && (H = s.formState)), r = hy(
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
      z,
      H
    ), r.context = py(null), s = r.current, l = On(), l = Z(l), h = ra(l), h.callback = null, aa(s, h, l), s = l, r.current.lanes = s, za(r, s), vr(r), t[Wr] = r.current, Ad(t), new pu(r);
  }, xo.version = "19.1.1", xo;
}
var Py;
function vx() {
  if (Py) return $d.exports;
  Py = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (n) {
        console.error(n);
      }
  }
  return e(), $d.exports = gx(), $d.exports;
}
var yx = vx();
const By = /* @__PURE__ */ F1(yx);
var _x = Object.defineProperty, bx = (e, n, a) => n in e ? _x(e, n, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[n] = a, Sx = (e, n, a) => bx(e, n + "", a);
class xx extends Error {
  constructor(n, a) {
    super(n), Sx(this, "data"), this.data = a;
  }
  toString() {
    return this.message;
  }
}
async function wx(e, n) {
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
    throw new xx(c.message || `Request failed with status ${u.status}`, u);
  }
  await i.getCharacters();
}
var Ex = Object.defineProperty, Cx = (e, n, a) => n in e ? Ex(e, n, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[n] = a, Uy = (e, n, a) => Cx(e, typeof n != "symbol" ? n + "" : n, a);
class q1 {
  constructor(n, a) {
    Uy(this, "settingsKey"), Uy(this, "defaultSettings"), this.settingsKey = n, this.defaultSettings = a;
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
    const d = {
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
      let f = function(m, g) {
        let b = !1;
        for (const y of Object.keys(g))
          m[y] === void 0 ? (m[y] = g[y], b = !0) : typeof g[y] == "object" && g[y] !== null && (m[y] = m[y] || {}, f(m[y], g[y]) && (b = !0));
        return b;
      };
      i && u.version !== i && (d.version.changed = !0, d.version.new = i, u.version = i), o && o !== "*" && u.formatVersion !== o && (d.formatVersion.changed = !0, d.formatVersion.new = o, u.formatVersion = o), (f(u, this.defaultSettings) || d.version.changed || d.formatVersion.changed) && this.saveSettings();
    } else if (Array.isArray(a)) {
      i && !u.version && (u.version = i, d.version.changed = !0, d.version.new = i), o && !u.formatVersion && (u.formatVersion = o, d.formatVersion.changed = !0, d.formatVersion.new = o);
      let f = structuredClone(u), m = u.formatVersion;
      try {
        let g;
        do {
          g = !1;
          let b = a.find((y) => y.from === m);
          if (b && b.to > m)
            f = await b.action(f), m = b.to, f.formatVersion = b.to, g = !0;
          else
            for (const y of a)
              if (y.from === "*" && y.to > m && m !== y.to) {
                f = await y.action(f), m = y.to, f.formatVersion = y.to, g = !0;
                break;
              }
        } while (g);
        if (m !== u.formatVersion) {
          d.formatVersion.changed = !0, d.formatVersion.new = m;
          const b = this.defaultSettings.version;
          b && (f.version = b);
        }
        if (d.formatVersion.changed) {
          for (const b of Object.keys(u))
            delete u[b];
          Object.assign(u, f), this.saveSettings();
        }
      } catch (g) {
        throw console.error("Failed to apply version changes:", g), new Error(`Version migration failed: ${g instanceof Error ? g.message : g}`, {
          cause: g
        });
      }
    }
    return d.newSettings = u, d;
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
function Qr(e) {
  return Array.isArray ? Array.isArray(e) : V1(e) === "[object Array]";
}
function Ax(e) {
  if (typeof e == "string")
    return e;
  let n = e + "";
  return n == "0" && 1 / e == -1 / 0 ? "-0" : n;
}
function Nx(e) {
  return e == null ? "" : Ax(e);
}
function Sr(e) {
  return typeof e == "string";
}
function Z1(e) {
  return typeof e == "number";
}
function Tx(e) {
  return e === !0 || e === !1 || Ox(e) && V1(e) == "[object Boolean]";
}
function G1(e) {
  return typeof e == "object";
}
function Ox(e) {
  return G1(e) && e !== null;
}
function Rn(e) {
  return e != null;
}
function Kd(e) {
  return !e.trim().length;
}
function V1(e) {
  return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
const Dx = "Incorrect 'index' type", kx = (e) => `Invalid value for key ${e}`, Mx = (e) => `Pattern length exceeds max of ${e}.`, jx = (e) => `Missing ${e} property in key`, Rx = (e) => `Property 'weight' in key '${e}' must be a positive integer`, Fy = Object.prototype.hasOwnProperty;
class zx {
  constructor(n) {
    this._keys = [], this._keyMap = {};
    let a = 0;
    n.forEach((i) => {
      let o = Y1(i);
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
function Y1(e) {
  let n = null, a = null, i = null, o = 1, u = null;
  if (Sr(e) || Qr(e))
    i = e, n = Hy(e), a = Ah(e);
  else {
    if (!Fy.call(e, "name"))
      throw new Error(jx("name"));
    const c = e.name;
    if (i = c, Fy.call(e, "weight") && (o = e.weight, o <= 0))
      throw new Error(Rx(c));
    n = Hy(c), a = Ah(c), u = e.getFn;
  }
  return { path: n, id: a, weight: o, src: i, getFn: u };
}
function Hy(e) {
  return Qr(e) ? e : e.split(".");
}
function Ah(e) {
  return Qr(e) ? e.join(".") : e;
}
function Lx(e, n) {
  let a = [], i = !1;
  const o = (u, c, d) => {
    if (Rn(u))
      if (!c[d])
        a.push(u);
      else {
        let f = c[d];
        const m = u[f];
        if (!Rn(m))
          return;
        if (d === c.length - 1 && (Sr(m) || Z1(m) || Tx(m)))
          a.push(Nx(m));
        else if (Qr(m)) {
          i = !0;
          for (let g = 0, b = m.length; g < b; g += 1)
            o(m[g], c, d + 1);
        } else c.length && o(m, c, d + 1);
      }
  };
  return o(e, Sr(n) ? n.split(".") : n, 0), i ? a : a[0];
}
const Ix = {
  // Whether the matches should be included in the result set. When `true`, each record in the result
  // set will include the indices of the matched characters.
  // These can consequently be used for highlighting purposes.
  includeMatches: !1,
  // When `true`, the matching function will continue to the end of a search pattern even if
  // a perfect match has already been located in the string.
  findAllMatches: !1,
  // Minimum number of characters that must be matched before a result is considered a match
  minMatchCharLength: 1
}, Px = {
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
}, Bx = {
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
}, Ux = {
  // When `true`, it enables the use of unix-like search commands
  useExtendedSearch: !1,
  // The get function to use when fetching an object's properties.
  // The default will search nested paths *ie foo.bar.baz*
  getFn: Lx,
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
  ...Px,
  ...Ix,
  ...Bx,
  ...Ux
};
const Fx = /[^ ]+/g;
function Hx(e = 1, n = 3) {
  const a = /* @__PURE__ */ new Map(), i = Math.pow(10, n);
  return {
    get(o) {
      const u = o.match(Fx).length;
      if (a.has(u))
        return a.get(u);
      const c = 1 / Math.pow(u, 0.5 * e), d = parseFloat(Math.round(c * i) / i);
      return a.set(u, d), d;
    },
    clear() {
      a.clear();
    }
  };
}
class hp {
  constructor({
    getFn: n = ke.getFn,
    fieldNormWeight: a = ke.fieldNormWeight
  } = {}) {
    this.norm = Hx(a, 3), this.getFn = n, this.isCreated = !1, this.setIndexRecords();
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
    this.isCreated || !this.docs.length || (this.isCreated = !0, Sr(this.docs[0]) ? this.docs.forEach((n, a) => {
      this._addString(n, a);
    }) : this.docs.forEach((n, a) => {
      this._addObject(n, a);
    }), this.norm.clear());
  }
  // Adds a doc to the end of the index
  add(n) {
    const a = this.size();
    Sr(n) ? this._addString(n, a) : this._addObject(n, a);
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
    if (!Rn(n) || Kd(n))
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
      if (Rn(c)) {
        if (Qr(c)) {
          let d = [];
          const f = [{ nestedArrIndex: -1, value: c }];
          for (; f.length; ) {
            const { nestedArrIndex: m, value: g } = f.pop();
            if (Rn(g))
              if (Sr(g) && !Kd(g)) {
                let b = {
                  v: g,
                  i: m,
                  n: this.norm.get(g)
                };
                d.push(b);
              } else Qr(g) && g.forEach((b, y) => {
                f.push({
                  nestedArrIndex: y,
                  value: b
                });
              });
          }
          i.$[u] = d;
        } else if (Sr(c) && !Kd(c)) {
          let d = {
            v: c,
            n: this.norm.get(c)
          };
          i.$[u] = d;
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
function $1(e, n, { getFn: a = ke.getFn, fieldNormWeight: i = ke.fieldNormWeight } = {}) {
  const o = new hp({ getFn: a, fieldNormWeight: i });
  return o.setKeys(e.map(Y1)), o.setSources(n), o.create(), o;
}
function qx(e, { getFn: n = ke.getFn, fieldNormWeight: a = ke.fieldNormWeight } = {}) {
  const { keys: i, records: o } = e, u = new hp({ getFn: n, fieldNormWeight: a });
  return u.setKeys(i), u.setIndexRecords(o), u;
}
function gu(e, {
  errors: n = 0,
  currentLocation: a = 0,
  expectedLocation: i = 0,
  distance: o = ke.distance,
  ignoreLocation: u = ke.ignoreLocation
} = {}) {
  const c = n / e.length;
  if (u)
    return c;
  const d = Math.abs(i - a);
  return o ? c + d / o : d ? 1 : c;
}
function Zx(e = [], n = ke.minMatchCharLength) {
  let a = [], i = -1, o = -1, u = 0;
  for (let c = e.length; u < c; u += 1) {
    let d = e[u];
    d && i === -1 ? i = u : !d && i !== -1 && (o = u - 1, o - i + 1 >= n && a.push([i, o]), i = -1);
  }
  return e[u - 1] && u - i >= n && a.push([i, u - 1]), a;
}
const ii = 32;
function Gx(e, n, a, {
  location: i = ke.location,
  distance: o = ke.distance,
  threshold: u = ke.threshold,
  findAllMatches: c = ke.findAllMatches,
  minMatchCharLength: d = ke.minMatchCharLength,
  includeMatches: f = ke.includeMatches,
  ignoreLocation: m = ke.ignoreLocation
} = {}) {
  if (n.length > ii)
    throw new Error(Mx(ii));
  const g = n.length, b = e.length, y = Math.max(0, Math.min(i, b));
  let v = u, p = y;
  const S = d > 1 || f, w = S ? Array(b) : [];
  let T;
  for (; (T = e.indexOf(n, p)) > -1; ) {
    let M = gu(n, {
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
    let P = 0, $ = E;
    for (; P < $; )
      gu(n, {
        errors: M,
        currentLocation: y + $,
        expectedLocation: y,
        distance: o,
        ignoreLocation: m
      }) <= v ? P = $ : E = $, $ = Math.floor((E - P) / 2 + P);
    E = $;
    let L = Math.max(1, y - $ + 1), q = c ? b : Math.min(y + $, b) + g, X = Array(q + 2);
    X[q + 1] = (1 << M) - 1;
    for (let he = q; he >= L; he -= 1) {
      let pe = he - 1, B = a[e.charAt(pe)];
      if (S && (w[pe] = +!!B), X[he] = (X[he + 1] << 1 | 1) & B, M && (X[he] |= (A[he + 1] | A[he]) << 1 | 1 | A[he + 1]), X[he] & N && (D = gu(n, {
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
    if (gu(n, {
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
    const M = Zx(w, d);
    M.length ? f && (k.indices = M) : k.isMatch = !1;
  }
  return k;
}
function Vx(e) {
  let n = {};
  for (let a = 0, i = e.length; a < i; a += 1) {
    const o = e.charAt(a);
    n[o] = (n[o] || 0) | 1 << i - a - 1;
  }
  return n;
}
const fc = String.prototype.normalize ? ((e) => e.normalize("NFD").replace(/[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g, "")) : ((e) => e);
class X1 {
  constructor(n, {
    location: a = ke.location,
    threshold: i = ke.threshold,
    distance: o = ke.distance,
    includeMatches: u = ke.includeMatches,
    findAllMatches: c = ke.findAllMatches,
    minMatchCharLength: d = ke.minMatchCharLength,
    isCaseSensitive: f = ke.isCaseSensitive,
    ignoreDiacritics: m = ke.ignoreDiacritics,
    ignoreLocation: g = ke.ignoreLocation
  } = {}) {
    if (this.options = {
      location: a,
      threshold: i,
      distance: o,
      includeMatches: u,
      findAllMatches: c,
      minMatchCharLength: d,
      isCaseSensitive: f,
      ignoreDiacritics: m,
      ignoreLocation: g
    }, n = f ? n : n.toLowerCase(), n = m ? fc(n) : n, this.pattern = n, this.chunks = [], !this.pattern.length)
      return;
    const b = (v, p) => {
      this.chunks.push({
        pattern: v,
        alphabet: Vx(v),
        startIndex: p
      });
    }, y = this.pattern.length;
    if (y > ii) {
      let v = 0;
      const p = y % ii, S = y - p;
      for (; v < S; )
        b(this.pattern.substr(v, ii), v), v += ii;
      if (p) {
        const w = y - ii;
        b(this.pattern.substr(w), w);
      }
    } else
      b(this.pattern, 0);
  }
  searchIn(n) {
    const { isCaseSensitive: a, ignoreDiacritics: i, includeMatches: o } = this.options;
    if (n = a ? n : n.toLowerCase(), n = i ? fc(n) : n, this.pattern === n) {
      let S = {
        isMatch: !0,
        score: 0
      };
      return o && (S.indices = [[0, n.length - 1]]), S;
    }
    const {
      location: u,
      distance: c,
      threshold: d,
      findAllMatches: f,
      minMatchCharLength: m,
      ignoreLocation: g
    } = this.options;
    let b = [], y = 0, v = !1;
    this.chunks.forEach(({ pattern: S, alphabet: w, startIndex: T }) => {
      const { isMatch: A, score: D, indices: E } = Gx(n, S, w, {
        location: u + T,
        distance: c,
        threshold: d,
        findAllMatches: f,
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
class Ma {
  constructor(n) {
    this.pattern = n;
  }
  static isMultiMatch(n) {
    return qy(n, this.multiRegex);
  }
  static isSingleMatch(n) {
    return qy(n, this.singleRegex);
  }
  search() {
  }
}
function qy(e, n) {
  const a = e.match(n);
  return a ? a[1] : null;
}
class Yx extends Ma {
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
class $x extends Ma {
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
class Xx extends Ma {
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
class Qx extends Ma {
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
class Jx extends Ma {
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
class Kx extends Ma {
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
class Q1 extends Ma {
  constructor(n, {
    location: a = ke.location,
    threshold: i = ke.threshold,
    distance: o = ke.distance,
    includeMatches: u = ke.includeMatches,
    findAllMatches: c = ke.findAllMatches,
    minMatchCharLength: d = ke.minMatchCharLength,
    isCaseSensitive: f = ke.isCaseSensitive,
    ignoreDiacritics: m = ke.ignoreDiacritics,
    ignoreLocation: g = ke.ignoreLocation
  } = {}) {
    super(n), this._bitapSearch = new X1(n, {
      location: a,
      threshold: i,
      distance: o,
      includeMatches: u,
      findAllMatches: c,
      minMatchCharLength: d,
      isCaseSensitive: f,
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
class J1 extends Ma {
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
const Nh = [
  Yx,
  J1,
  Xx,
  Qx,
  Kx,
  Jx,
  $x,
  Q1
], Zy = Nh.length, Wx = / +(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/, ew = "|";
function tw(e, n = {}) {
  return e.split(ew).map((a) => {
    let i = a.trim().split(Wx).filter((u) => u && !!u.trim()), o = [];
    for (let u = 0, c = i.length; u < c; u += 1) {
      const d = i[u];
      let f = !1, m = -1;
      for (; !f && ++m < Zy; ) {
        const g = Nh[m];
        let b = g.isMultiMatch(d);
        b && (o.push(new g(b, n)), f = !0);
      }
      if (!f)
        for (m = -1; ++m < Zy; ) {
          const g = Nh[m];
          let b = g.isSingleMatch(d);
          if (b) {
            o.push(new g(b, n));
            break;
          }
        }
    }
    return o;
  });
}
const nw = /* @__PURE__ */ new Set([Q1.type, J1.type]);
class rw {
  constructor(n, {
    isCaseSensitive: a = ke.isCaseSensitive,
    ignoreDiacritics: i = ke.ignoreDiacritics,
    includeMatches: o = ke.includeMatches,
    minMatchCharLength: u = ke.minMatchCharLength,
    ignoreLocation: c = ke.ignoreLocation,
    findAllMatches: d = ke.findAllMatches,
    location: f = ke.location,
    threshold: m = ke.threshold,
    distance: g = ke.distance
  } = {}) {
    this.query = null, this.options = {
      isCaseSensitive: a,
      ignoreDiacritics: i,
      includeMatches: o,
      minMatchCharLength: u,
      findAllMatches: d,
      ignoreLocation: c,
      location: f,
      threshold: m,
      distance: g
    }, n = a ? n : n.toLowerCase(), n = i ? fc(n) : n, this.pattern = n, this.query = tw(this.pattern, this.options);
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
    n = o ? n : n.toLowerCase(), n = u ? fc(n) : n;
    let c = 0, d = [], f = 0;
    for (let m = 0, g = a.length; m < g; m += 1) {
      const b = a[m];
      d.length = 0, c = 0;
      for (let y = 0, v = b.length; y < v; y += 1) {
        const p = b[y], { isMatch: S, indices: w, score: T } = p.search(n);
        if (S) {
          if (c += 1, f += T, i) {
            const A = p.constructor.type;
            nw.has(A) ? d = [...d, ...w] : d.push(w);
          }
        } else {
          f = 0, c = 0, d.length = 0;
          break;
        }
      }
      if (c) {
        let y = {
          isMatch: !0,
          score: f / c
        };
        return i && (y.indices = d), y;
      }
    }
    return {
      isMatch: !1,
      score: 1
    };
  }
}
const Th = [];
function aw(...e) {
  Th.push(...e);
}
function Oh(e, n) {
  for (let a = 0, i = Th.length; a < i; a += 1) {
    let o = Th[a];
    if (o.condition(e, n))
      return new o(e, n);
  }
  return new X1(e, n);
}
const dc = {
  AND: "$and",
  OR: "$or"
}, Dh = {
  PATH: "$path",
  PATTERN: "$val"
}, kh = (e) => !!(e[dc.AND] || e[dc.OR]), iw = (e) => !!e[Dh.PATH], sw = (e) => !Qr(e) && G1(e) && !kh(e), Gy = (e) => ({
  [dc.AND]: Object.keys(e).map((n) => ({
    [n]: e[n]
  }))
});
function K1(e, n, { auto: a = !0 } = {}) {
  const i = (o) => {
    let u = Object.keys(o);
    const c = iw(o);
    if (!c && u.length > 1 && !kh(o))
      return i(Gy(o));
    if (sw(o)) {
      const f = c ? o[Dh.PATH] : u[0], m = c ? o[Dh.PATTERN] : o[f];
      if (!Sr(m))
        throw new Error(kx(f));
      const g = {
        keyId: Ah(f),
        pattern: m
      };
      return a && (g.searcher = Oh(m, n)), g;
    }
    let d = {
      children: [],
      operator: u[0]
    };
    return u.forEach((f) => {
      const m = o[f];
      Qr(m) && m.forEach((g) => {
        d.children.push(i(g));
      });
    }), d;
  };
  return kh(e) || (e = Gy(e)), i(e);
}
function ow(e, { ignoreFieldNorm: n = ke.ignoreFieldNorm }) {
  e.forEach((a) => {
    let i = 1;
    a.matches.forEach(({ key: o, norm: u, score: c }) => {
      const d = o ? o.weight : null;
      i *= Math.pow(
        c === 0 && d ? Number.EPSILON : c,
        (d || 1) * (n ? 1 : u)
      );
    }), a.score = i;
  });
}
function lw(e, n) {
  const a = e.matches;
  n.matches = [], Rn(a) && a.forEach((i) => {
    if (!Rn(i.indices) || !i.indices.length)
      return;
    const { indices: o, value: u } = i;
    let c = {
      indices: o,
      value: u
    };
    i.key && (c.key = i.key.src), i.idx > -1 && (c.refIndex = i.idx), n.matches.push(c);
  });
}
function uw(e, n) {
  n.score = e.score;
}
function cw(e, n, {
  includeMatches: a = ke.includeMatches,
  includeScore: i = ke.includeScore
} = {}) {
  const o = [];
  return a && o.push(lw), i && o.push(uw), e.map((u) => {
    const { idx: c } = u, d = {
      item: n[c],
      refIndex: c
    };
    return o.length && o.forEach((f) => {
      f(u, d);
    }), d;
  });
}
class bs {
  constructor(n, a = {}, i) {
    this.options = { ...ke, ...a }, this.options.useExtendedSearch, this._keyStore = new zx(this.options.keys), this.setCollection(n, i);
  }
  setCollection(n, a) {
    if (this._docs = n, a && !(a instanceof hp))
      throw new Error(Dx);
    this._myIndex = a || $1(this.options.keys, this._docs, {
      getFn: this.options.getFn,
      fieldNormWeight: this.options.fieldNormWeight
    });
  }
  add(n) {
    Rn(n) && (this._docs.push(n), this._myIndex.add(n));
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
      ignoreFieldNorm: d
    } = this.options;
    let f = Sr(n) ? Sr(this._docs[0]) ? this._searchStringList(n) : this._searchObjectList(n) : this._searchLogical(n);
    return ow(f, { ignoreFieldNorm: d }), u && f.sort(c), Z1(a) && a > -1 && (f = f.slice(0, a)), cw(f, this._docs, {
      includeMatches: i,
      includeScore: o
    });
  }
  _searchStringList(n) {
    const a = Oh(n, this.options), { records: i } = this._myIndex, o = [];
    return i.forEach(({ v: u, i: c, n: d }) => {
      if (!Rn(u))
        return;
      const { isMatch: f, score: m, indices: g } = a.searchIn(u);
      f && o.push({
        item: u,
        idx: c,
        matches: [{ score: m, value: u, norm: d, indices: g }]
      });
    }), o;
  }
  _searchLogical(n) {
    const a = K1(n, this.options), i = (d, f, m) => {
      if (!d.children) {
        const { keyId: b, searcher: y } = d, v = this._findMatches({
          key: this._keyStore.get(b),
          value: this._myIndex.getValueForItemAtKeyId(f, b),
          searcher: y
        });
        return v && v.length ? [
          {
            idx: m,
            item: f,
            matches: v
          }
        ] : [];
      }
      const g = [];
      for (let b = 0, y = d.children.length; b < y; b += 1) {
        const v = d.children[b], p = i(v, f, m);
        if (p.length)
          g.push(...p);
        else if (d.operator === dc.AND)
          return [];
      }
      return g;
    }, o = this._myIndex.records, u = {}, c = [];
    return o.forEach(({ $: d, i: f }) => {
      if (Rn(d)) {
        let m = i(a, d, f);
        m.length && (u[f] || (u[f] = { idx: f, item: d, matches: [] }, c.push(u[f])), m.forEach(({ matches: g }) => {
          u[f].matches.push(...g);
        }));
      }
    }), c;
  }
  _searchObjectList(n) {
    const a = Oh(n, this.options), { keys: i, records: o } = this._myIndex, u = [];
    return o.forEach(({ $: c, i: d }) => {
      if (!Rn(c))
        return;
      let f = [];
      i.forEach((m, g) => {
        f.push(
          ...this._findMatches({
            key: m,
            value: c[g],
            searcher: a
          })
        );
      }), f.length && u.push({
        idx: d,
        item: c,
        matches: f
      });
    }), u;
  }
  _findMatches({ key: n, value: a, searcher: i }) {
    if (!Rn(a))
      return [];
    let o = [];
    if (Qr(a))
      a.forEach(({ v: u, i: c, n: d }) => {
        if (!Rn(u))
          return;
        const { isMatch: f, score: m, indices: g } = i.searchIn(u);
        f && o.push({
          score: m,
          key: n,
          value: u,
          idx: c,
          norm: d,
          indices: g
        });
      });
    else {
      const { v: u, n: c } = a, { isMatch: d, score: f, indices: m } = i.searchIn(u);
      d && o.push({ score: f, key: n, value: u, norm: c, indices: m });
    }
    return o;
  }
}
bs.version = "7.1.0";
bs.createIndex = $1;
bs.parseIndex = qx;
bs.config = ke;
bs.parseQuery = K1;
aw(rw);
var fw = Object.defineProperty, dw = (e, n, a) => n in e ? fw(e, n, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[n] = a, hw = (e, n, a) => dw(e, n + "", a);
let pw = class {
  constructor() {
    hw(this, "requestMap"), this.requestMap = /* @__PURE__ */ new Map();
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
        const d = await o.ConnectionManagerRequestService.sendRequest(
          n.profileId,
          n.prompt,
          n.maxTokens,
          n.custom,
          n.overridePayload
        );
        a != null && a.onStart && await a.onStart(u);
        let f;
        for await (const m of d())
          f = m, a != null && a.onEntry && await a.onEntry(u, m);
        a != null && a.onFinish && await a.onFinish(u, f);
      } catch (d) {
        a != null && a.onFinish && await a.onFinish(u, void 0, d);
      } finally {
        this.requestMap.delete(u);
      }
    else
      try {
        a != null && a.onStart && await a.onStart(u);
        const d = await o.ConnectionManagerRequestService.sendRequest(
          n.profileId,
          n.prompt,
          n.maxTokens,
          n.custom,
          n.overridePayload
        );
        this.requestMap.get(u) && (a != null && a.onEntry && await a.onEntry(u, d), a != null && a.onFinish && await a.onFinish(u, d));
      } catch (d) {
        a != null && a.onFinish && await a.onFinish(u, void 0, d);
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
async function mw(e, ...n) {
  await SillyTavern.getContext().SlashCommandParser.commands[e].callback(...n);
}
async function fe(e, n, { escapeHtml: a = !0 } = {}) {
  await mw("echo", { severity: e, escapeHtml: (!!a).toString() }, n);
}
function Wd(e) {
  return VS(e);
}
function Vy(e, n) {
  return ZS(e, n);
}
function vu(e, n, a) {
  return GS(e, n, a);
}
function gw(e, n, a) {
  return KS(e, n, a);
}
function vw(e, n) {
  return WS(e, n);
}
function yw(e, {
  customStoryString: n,
  customInstructSettings: a
} = {}) {
  return qS(e, { customStoryString: n, customInstructSettings: a });
}
function ei(e) {
  return ix(e);
}
function _w() {
  return {
    prompt: _o[bo.prompt],
    interval: _o[bo.interval],
    position: _o[bo.position],
    depth: _o[bo.depth],
    role: _o[bo.role]
  };
}
function bw(e, n) {
  return ox(e, n);
}
function Sw({
  name2: e,
  charDescription: n,
  charPersonality: a,
  Scenario: i,
  worldInfoBefore: o,
  worldInfoAfter: u,
  bias: c,
  type: d,
  quietPrompt: f,
  quietImage: m,
  extensionPrompts: g,
  cyclePrompt: b,
  systemPromptOverride: y,
  jailbreakPromptOverride: v,
  personaDescription: p,
  messages: S,
  messageExamples: w
}, T) {
  return sx(
    {
      name2: e,
      charDescription: n,
      charPersonality: a,
      Scenario: i,
      worldInfoBefore: o,
      worldInfoAfter: u,
      bias: c,
      type: d,
      quietPrompt: f,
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
function xw(e) {
  return tx(e);
}
function ww(e) {
  return nx(e);
}
function Ew(e, n, {
  characterOverride: a,
  isMarkdown: i,
  isPrompt: o,
  isEdit: u,
  depth: c
}) {
  return lx(e, n, { characterOverride: a, isMarkdown: i, isPrompt: o, isEdit: u, depth: c });
}
async function Cw(e, n) {
  return await ex(e, n);
}
function Yy(e, {
  wiFormat: n
} = {}) {
  return rx(e, { wiFormat: n });
}
function wo(e) {
  return ax(e);
}
function Aw(e, n) {
  return XS(e, n);
}
class Nw {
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
var Tw = Object.defineProperty, Ow = (e, n, a) => n in e ? Tw(e, n, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[n] = a, yu = (e, n, a) => Ow(e, typeof n != "symbol" ? n + "" : n, a);
class Dw {
  constructor(n) {
    yu(this, "messages", []), yu(this, "tokenizer"), yu(this, "maxContext"), yu(this, "currentTokenCount", 0), this.tokenizer = new Nw(), this.maxContext = n;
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
    const a = n.filter((d) => d.content), i = a.map((d) => this.getTokenCount(d)), o = i.reduce((d, f) => d + f, 0);
    if (this.currentTokenCount + o <= this.maxContext)
      return this.messages.push(...a), this.currentTokenCount += o, !0;
    let u = 0;
    const c = [];
    for (let d = a.length - 1; d >= 0; d--) {
      const f = a[d], m = i[d];
      if (this.currentTokenCount + u + m <= this.maxContext)
        c.unshift(f), u += m;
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
async function W1(e, {
  targetCharacterId: n,
  presetName: a,
  instructName: i,
  contextName: o,
  syspromptName: u,
  maxContext: c,
  includeNames: d,
  ignoreCharacterFields: f,
  ignoreAuthorNote: m,
  ignoreWorldInfo: g,
  messageIndexesBetween: b
} = {}) {
  var y, v, p, S, w, T, A, D, E, N, k, M, P, $;
  if (!["textgenerationwebui", "openai"].includes(e))
    throw new Error("Unsupported API");
  const L = SillyTavern.getContext();
  let { description: q, personality: X, persona: de, scenario: he, mesExamples: pe, system: B, jailbreak: ee } = f ? {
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
  const le = e === "textgenerationwebui" ? (y = L.getPresetManager("instruct")) == null ? void 0 : y.getCompletionPresetByName(i) : void 0, me = !!(le != null && le.enabled);
  let R = Vy(pe, me);
  function J() {
    var Se, be;
    if (typeof c == "number")
      return c;
    if (!c || c === "active" || !a)
      return Wd();
    if (typeof c == "number")
      return c;
    let $e;
    if (e === "textgenerationwebui") {
      const Ge = (Se = L.getPresetManager("textgenerationwebui")) == null ? void 0 : Se.getCompletionPresetByName(a);
      $e = Ge?.max_length;
    } else {
      const Ge = (be = L.getPresetManager("openai")) == null ? void 0 : be.getCompletionPresetByName(a);
      $e = Ge?.openai_max_context;
    }
    return typeof $e == "number" ? $e : Wd();
  }
  let ie = [];
  const se = J();
  if (se <= 0)
    return { result: [], warnings: ie };
  const oe = new Dw(se), ve = L.ToolManager.isToolCallingSupported(), Q = b?.start ?? 0, ye = b != null && b.end ? b.end + 1 : void 0;
  let _e = Q === -1 && ye === 0 ? [] : L.chat.slice(Q, ye).filter((Se) => {
    var be;
    return !Se.is_system || ve && Array.isArray((be = Se.extra) == null ? void 0 : be.tool_invocations);
  });
  _e = await Promise.all(
    _e.map(async (Se, be) => {
      var $e, Ge;
      let ot = Se.mes, fr = Se.is_user ? Ay.USER_INPUT : Ay.AI_OUTPUT, Wn = { isPrompt: !0, depth: _e.length - be - 1 }, gt = Ew(ot, fr, Wn);
      return gt = await Cw(Se, gt), ($e = Se?.extra) != null && $e.append_title && (Ge = Se?.extra) != null && Ge.title && (gt = `${gt}

${Se.extra.title}`), {
        ...Se,
        mes: gt,
        index: be
      };
    })
  );
  const Ue = _e.map((Se) => QS ? `${Se.name}: ${Se.mes}` : Se.mes).reverse(), { worldInfoString: qe, worldInfoBefore: Me, worldInfoAfter: et, worldInfoExamples: tn, worldInfoDepth: dt, anBefore: Bt, anAfter: Fe } = g ? {
    worldInfoString: "",
    worldInfoBefore: "",
    worldInfoAfter: "",
    worldInfoExamples: [],
    worldInfoDepth: [],
    anBefore: [],
    anAfter: []
  } : await L.getWorldInfoPrompt(Ue, se, !1);
  for (const Se of tn) {
    const be = Se.content;
    if (be.length === 0)
      continue;
    const $e = vu(be, Yr, xa), Ge = Vy($e, me);
    Se.position === JS.before ? R.unshift(...Ge) : R.push(...Ge);
  }
  function Xe() {
    const Se = [];
    for (let be = _e.length - 1; be >= 0; be--) {
      const $e = _e[be], Ge = $e.name === "System" && !$e.is_user ? "system" : $e.is_user ? "user" : "assistant";
      Se.unshift({
        role: Ge,
        content: d && Ge != "system" ? `${$e.name}: ${$e.mes}` : $e.mes,
        source: $e
      });
    }
    oe.addMany(Se);
  }
  if (e === "textgenerationwebui") {
    const Se = [...R];
    R && (R = gw(R, Yr, xa));
    const be = (v = L.getPresetManager("sysprompt")) == null ? void 0 : v.getCompletionPresetByName(u);
    be && (B = L.powerUserSettings.prefer_character_prompt && B ? B : vu(be.content, Yr, xa), B = me ? vw(
      L.substituteParams(B, Yr, xa, be.content),
      le
    ) : B);
    const $e = {
      description: q,
      personality: X,
      persona: L.powerUserSettings.persona_description_position == Ey.IN_PROMPT ? de : "",
      scenario: he,
      system: B,
      char: xa,
      user: Yr,
      wiBefore: Me,
      wiAfter: et,
      loreBefore: Me,
      loreAfter: et,
      mesExamples: R.join(""),
      mesExamplesRaw: Se.join("")
    }, Ge = (p = L.getPresetManager("context")) == null ? void 0 : p.getCompletionPresetByName(o);
    let ot = yw($e, {
      customInstructSettings: le,
      customStoryString: Ge?.story_string
    });
    ot && oe.add({ role: "system", content: ot, ignoreInstruct: !0 }), Xe();
  } else {
    let Se = function($t) {
      const nn = fn.find((Tr) => Tr.identifier === $t);
      if (nn)
        return nn;
      const yi = ot.prompts.find((Tr) => Tr.identifier === $t);
      if (yi)
        return yi;
    }, be = xw(_e), $e = ww(R);
    async function Ge() {
      let [$t, nn] = await Sw(
        {
          name2: xa,
          charDescription: q,
          charPersonality: X,
          Scenario: he,
          worldInfoBefore: Me,
          worldInfoAfter: et,
          extensionPrompts: L.extensionPrompts,
          bias: "",
          type: "normal",
          quietPrompt: void 0,
          quietImage: void 0,
          cyclePrompt: "",
          systemPromptOverride: B,
          jailbreakPromptOverride: ee,
          personaDescription: de,
          messages: be,
          messageExamples: $e
        },
        !1
      );
      oe.addMany($t);
    }
    if (!a)
      return ie.push("No preset name provided. Using default preset."), await Ge(), { result: oe.getMessages(), warnings: ie };
    const ot = (S = L.getPresetManager("openai")) == null ? void 0 : S.getCompletionPresetByName(a);
    if (!ot)
      return console.warn(`Preset not found: ${a}. Using current preset.`), ie.push(`Preset not found: ${a}. Using current preset.`), Ge(), { result: oe.getMessages(), warnings: ie };
    let fr = (w = ot.prompt_order) == null ? void 0 : w.find(($t) => $t.character_id === on);
    if (!fr && ot.prompt_order && ot.prompt_order.length > 0 && (fr = ot.prompt_order[ot.prompt_order.length - 1]), !fr)
      return console.warn(`No prompt order found for preset: ${a}. Using current preset.`), ie.push(`No prompt order found for preset: ${a}. Using current preset.`), Ge(), { result: oe.getMessages(), warnings: ie };
    const Wn = he && ot.scenario_format ? L.substituteParams(ot.scenario_format) : "", gt = X && ot.personality_format ? L.substituteParams(ot.personality_format) : "", In = L.substituteParams(ot.group_nudge_prompt), Yt = ot.impersonation_prompt ? L.substituteParams(ot.impersonation_prompt) : "", fn = [];
    g || fn.push(
      {
        role: "system",
        content: Yy(Me, { wiFormat: ot.wi_format }),
        identifier: "worldInfoBefore"
      },
      {
        role: "system",
        content: Yy(et, { wiFormat: ot.wi_format }),
        identifier: "worldInfoAfter"
      }
    ), f || fn.push(
      { role: "system", content: q, identifier: "charDescription" },
      { role: "system", content: gt, identifier: "charPersonality" },
      { role: "system", content: Wn, identifier: "scenario" }
    ), fn.push(
      { role: "system", content: Yt, identifier: "impersonate" },
      { role: "system", content: In, identifier: "groupNudge" }
    );
    const Ar = L.extensionPrompts["1_memory"];
    Ar && Ar.value && fn.push({
      role: ei(Ar.role),
      content: Ar.value,
      identifier: "summary",
      position: wo(Ar.position)
    });
    const Nr = L.extensionPrompts["2_floating_prompt"];
    !m && Nr && Nr.value && fn.push({
      role: ei(Nr.role),
      content: Nr.value,
      identifier: "authorsNote",
      position: wo(Nr.position)
    });
    const er = L.extensionPrompts["3_vectors"];
    er && er.value && fn.push({
      role: "system",
      content: er.value,
      identifier: "vectorsMemory",
      position: wo(er.position)
    });
    const Pn = L.extensionPrompts["4_vectors_data_bank"];
    Pn && Pn.value && fn.push({
      role: ei(Pn.role),
      content: Pn.value,
      identifier: "vectorsDataBank",
      position: wo(Pn.position)
    });
    const dn = L.extensionPrompts.chromadb;
    dn && dn.value && fn.push({
      role: "system",
      content: dn.value,
      identifier: "smartContext",
      position: wo(dn.position)
    }), !f && L.powerUserSettings.persona_description && L.powerUserSettings.persona_description_position === Ey.IN_PROMPT && fn.push({
      role: "system",
      content: L.powerUserSettings.persona_description,
      identifier: "personaDescription"
    }), fr.order.forEach(($t) => {
      if (!$t.enabled)
        return;
      const nn = Se($t.identifier);
      if (nn && nn.content) {
        oe.add({
          role: nn.role ?? "system",
          content: L.substituteParams(nn.content)
        });
        return;
      }
      $t.identifier === "chatHistory" && Xe();
    });
  }
  const Ye = [
    "1_memory",
    "2_floating_prompt",
    "3_vectors",
    "4_vectors_data_bank",
    "chromadb",
    "PERSONA_DESCRIPTION",
    "QUIET_PROMPT",
    "DEPTH_PROMPT"
  ];
  for (const Se in L.extensionPrompts)
    if (Object.hasOwn(L.extensionPrompts, Se)) {
      const be = L.extensionPrompts[Se];
      if (Ye.includes(Se) || !L.extensionPrompts[Se].value || ![Wa.BEFORE_PROMPT, Wa.IN_PROMPT].includes(be.position) || typeof be.filter == "function" && !await be.filter()) continue;
      const $e = {
        role: ei(be.role) ?? "system",
        content: be.value
      };
      if (be.position === Wa.BEFORE_PROMPT)
        oe.insert(be.depth, $e);
      else if (be.position === Wa.IN_PROMPT) {
        const Ge = oe.getMessages();
        oe.insert(Ge.length - be.depth, $e);
      }
    }
  for (const Se of dt) {
    const be = oe.getMessages();
    oe.insert(be.length - Se.depth, {
      role: ei(Se.role),
      content: Se.entries.join(`
`)
    });
  }
  if (!f) {
    const Se = bw(lr, Number(on));
    if (lr && Array.isArray(Se) && Se.length > 0)
      Se.filter((be) => be.text).forEach((be, $e) => {
        const Ge = oe.getMessages();
        oe.insert(Ge.length - be.depth, { role: be.role, content: be.text });
      });
    else {
      const be = vu(
        (N = (E = (D = (A = (T = L.characters[on]) == null ? void 0 : T.data) == null ? void 0 : A.extensions) == null ? void 0 : D.depth_prompt) == null ? void 0 : E.prompt) == null ? void 0 : N.trim(),
        Yr,
        xa
      ) || "";
      if (be) {
        const $e = $S, Ge = (($ = (P = (M = (k = L.characters[on]) == null ? void 0 : k.data) == null ? void 0 : M.extensions) == null ? void 0 : P.depth_prompt) == null ? void 0 : $.role) ?? YS, ot = oe.getMessages();
        oe.insert(ot.length - $e, {
          role: ei(Ge),
          content: be
        });
      }
    }
  }
  let tt = -1;
  if (!m) {
    const Se = _w();
    if (Se.prompt) {
      Se.prompt = vu(Se.prompt, Yr, xa);
      const be = { role: ei(Se.role), content: Se.prompt };
      switch (Se.position) {
        case Wa.IN_PROMPT:
          oe.insert(1, be), tt = 1;
          break;
        case Wa.IN_CHAT:
          tt = oe.getMessages().length - Se.depth, oe.insert(tt, be);
          break;
        case Wa.BEFORE_PROMPT:
          oe.addFront(be), tt = 0;
          break;
      }
    }
  }
  return tt >= 0 && (Bt.length > 0 && (oe.insert(tt, { role: "system", content: Bt.join(`
`) }), tt++), Fe.length > 0 && oe.insert(tt + 1, { role: "system", content: Fe.join(`
`) })), { result: oe.getMessages(), warnings: ie };
}
/**!
 * Sortable 1.15.6
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function $y(e, n) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    n && (i = i.filter(function(o) {
      return Object.getOwnPropertyDescriptor(e, o).enumerable;
    })), a.push.apply(a, i);
  }
  return a;
}
function Cr(e) {
  for (var n = 1; n < arguments.length; n++) {
    var a = arguments[n] != null ? arguments[n] : {};
    n % 2 ? $y(Object(a), !0).forEach(function(i) {
      kw(e, i, a[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : $y(Object(a)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(a, i));
    });
  }
  return e;
}
function nc(e) {
  "@babel/helpers - typeof";
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? nc = function(n) {
    return typeof n;
  } : nc = function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, nc(e);
}
function kw(e, n, a) {
  return n in e ? Object.defineProperty(e, n, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[n] = a, e;
}
function Jr() {
  return Jr = Object.assign || function(e) {
    for (var n = 1; n < arguments.length; n++) {
      var a = arguments[n];
      for (var i in a)
        Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i]);
    }
    return e;
  }, Jr.apply(this, arguments);
}
function Mw(e, n) {
  if (e == null) return {};
  var a = {}, i = Object.keys(e), o, u;
  for (u = 0; u < i.length; u++)
    o = i[u], !(n.indexOf(o) >= 0) && (a[o] = e[o]);
  return a;
}
function jw(e, n) {
  if (e == null) return {};
  var a = Mw(e, n), i, o;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (o = 0; o < u.length; o++)
      i = u[o], !(n.indexOf(i) >= 0) && Object.prototype.propertyIsEnumerable.call(e, i) && (a[i] = e[i]);
  }
  return a;
}
var Rw = "1.15.6";
function Xr(e) {
  if (typeof window < "u" && window.navigator)
    return !!/* @__PURE__ */ navigator.userAgent.match(e);
}
var Kr = Xr(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), Ko = Xr(/Edge/i), Xy = Xr(/firefox/i), Bo = Xr(/safari/i) && !Xr(/chrome/i) && !Xr(/android/i), pp = Xr(/iP(ad|od|hone)/i), e_ = Xr(/chrome/i) && Xr(/android/i), t_ = {
  capture: !1,
  passive: !1
};
function Ze(e, n, a) {
  e.addEventListener(n, a, !Kr && t_);
}
function He(e, n, a) {
  e.removeEventListener(n, a, !Kr && t_);
}
function hc(e, n) {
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
function n_(e) {
  return e.host && e !== document && e.host.nodeType ? e.host : e.parentNode;
}
function or(e, n, a, i) {
  if (e) {
    a = a || document;
    do {
      if (n != null && (n[0] === ">" ? e.parentNode === a && hc(e, n) : hc(e, n)) || i && e === a)
        return e;
      if (e === a) break;
    } while (e = n_(e));
  }
  return null;
}
var Qy = /\s+/g;
function Mn(e, n, a) {
  if (e && n)
    if (e.classList)
      e.classList[a ? "add" : "remove"](n);
    else {
      var i = (" " + e.className + " ").replace(Qy, " ").replace(" " + n + " ", " ");
      e.className = (i + (a ? " " + n : "")).replace(Qy, " ");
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
function gs(e, n) {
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
function r_(e, n, a) {
  if (e) {
    var i = e.getElementsByTagName(n), o = 0, u = i.length;
    if (a)
      for (; o < u; o++)
        a(i[o], o);
    return i;
  }
  return [];
}
function wr() {
  var e = document.scrollingElement;
  return e || document.documentElement;
}
function kt(e, n, a, i, o) {
  if (!(!e.getBoundingClientRect && e !== window)) {
    var u, c, d, f, m, g, b;
    if (e !== window && e.parentNode && e !== wr() ? (u = e.getBoundingClientRect(), c = u.top, d = u.left, f = u.bottom, m = u.right, g = u.height, b = u.width) : (c = 0, d = 0, f = window.innerHeight, m = window.innerWidth, g = window.innerHeight, b = window.innerWidth), (n || a) && e !== window && (o = o || e.parentNode, !Kr))
      do
        if (o && o.getBoundingClientRect && (Oe(o, "transform") !== "none" || a && Oe(o, "position") !== "static")) {
          var y = o.getBoundingClientRect();
          c -= y.top + parseInt(Oe(o, "border-top-width")), d -= y.left + parseInt(Oe(o, "border-left-width")), f = c + u.height, m = d + u.width;
          break;
        }
      while (o = o.parentNode);
    if (i && e !== window) {
      var v = gs(o || e), p = v && v.a, S = v && v.d;
      v && (c /= S, d /= p, b /= p, g /= S, f = c + g, m = d + b);
    }
    return {
      top: c,
      left: d,
      bottom: f,
      right: m,
      width: b,
      height: g
    };
  }
}
function Jy(e, n, a) {
  for (var i = Oa(e, !0), o = kt(e)[n]; i; ) {
    var u = kt(i)[a], c = void 0;
    if (c = o >= u, !c) return i;
    if (i === wr()) break;
    i = Oa(i, !1);
  }
  return !1;
}
function _s(e, n, a, i) {
  for (var o = 0, u = 0, c = e.children; u < c.length; ) {
    if (c[u].style.display !== "none" && c[u] !== De.ghost && (i || c[u] !== De.dragged) && or(c[u], a.draggable, e, !1)) {
      if (o === n)
        return c[u];
      o++;
    }
    u++;
  }
  return null;
}
function mp(e, n) {
  for (var a = e.lastElementChild; a && (a === De.ghost || Oe(a, "display") === "none" || n && !hc(a, n)); )
    a = a.previousElementSibling;
  return a || null;
}
function $n(e, n) {
  var a = 0;
  if (!e || !e.parentNode)
    return -1;
  for (; e = e.previousElementSibling; )
    e.nodeName.toUpperCase() !== "TEMPLATE" && e !== De.clone && (!n || hc(e, n)) && a++;
  return a;
}
function Ky(e) {
  var n = 0, a = 0, i = wr();
  if (e)
    do {
      var o = gs(e), u = o.a, c = o.d;
      n += e.scrollLeft * u, a += e.scrollTop * c;
    } while (e !== i && (e = e.parentNode));
  return [n, a];
}
function zw(e, n) {
  for (var a in e)
    if (e.hasOwnProperty(a)) {
      for (var i in n)
        if (n.hasOwnProperty(i) && n[i] === e[a][i]) return Number(a);
    }
  return -1;
}
function Oa(e, n) {
  if (!e || !e.getBoundingClientRect) return wr();
  var a = e, i = !1;
  do
    if (a.clientWidth < a.scrollWidth || a.clientHeight < a.scrollHeight) {
      var o = Oe(a);
      if (a.clientWidth < a.scrollWidth && (o.overflowX == "auto" || o.overflowX == "scroll") || a.clientHeight < a.scrollHeight && (o.overflowY == "auto" || o.overflowY == "scroll")) {
        if (!a.getBoundingClientRect || a === document.body) return wr();
        if (i || n) return a;
        i = !0;
      }
    }
  while (a = a.parentNode);
  return wr();
}
function Lw(e, n) {
  if (e && n)
    for (var a in n)
      n.hasOwnProperty(a) && (e[a] = n[a]);
  return e;
}
function eh(e, n) {
  return Math.round(e.top) === Math.round(n.top) && Math.round(e.left) === Math.round(n.left) && Math.round(e.height) === Math.round(n.height) && Math.round(e.width) === Math.round(n.width);
}
var Uo;
function a_(e, n) {
  return function() {
    if (!Uo) {
      var a = arguments, i = this;
      a.length === 1 ? e.call(i, a[0]) : e.apply(i, a), Uo = setTimeout(function() {
        Uo = void 0;
      }, n);
    }
  };
}
function Iw() {
  clearTimeout(Uo), Uo = void 0;
}
function i_(e, n, a) {
  e.scrollLeft += n, e.scrollTop += a;
}
function s_(e) {
  var n = window.Polymer, a = window.jQuery || window.Zepto;
  return n && n.dom ? n.dom(e).cloneNode(!0) : a ? a(e).clone(!0)[0] : e.cloneNode(!0);
}
function o_(e, n, a) {
  var i = {};
  return Array.from(e.children).forEach(function(o) {
    var u, c, d, f;
    if (!(!or(o, n.draggable, e, !1) || o.animated || o === a)) {
      var m = kt(o);
      i.left = Math.min((u = i.left) !== null && u !== void 0 ? u : 1 / 0, m.left), i.top = Math.min((c = i.top) !== null && c !== void 0 ? c : 1 / 0, m.top), i.right = Math.max((d = i.right) !== null && d !== void 0 ? d : -1 / 0, m.right), i.bottom = Math.max((f = i.bottom) !== null && f !== void 0 ? f : -1 / 0, m.bottom);
    }
  }), i.width = i.right - i.left, i.height = i.bottom - i.top, i.x = i.left, i.y = i.top, i;
}
var Sn = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
function Pw() {
  var e = [], n;
  return {
    captureAnimationState: function() {
      if (e = [], !!this.options.animation) {
        var i = [].slice.call(this.el.children);
        i.forEach(function(o) {
          if (!(Oe(o, "display") === "none" || o === De.ghost)) {
            e.push({
              target: o,
              rect: kt(o)
            });
            var u = Cr({}, e[e.length - 1].rect);
            if (o.thisAnimationDuration) {
              var c = gs(o, !0);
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
      e.splice(zw(e, {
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
      e.forEach(function(d) {
        var f = 0, m = d.target, g = m.fromRect, b = kt(m), y = m.prevFromRect, v = m.prevToRect, p = d.rect, S = gs(m, !0);
        S && (b.top -= S.f, b.left -= S.e), m.toRect = b, m.thisAnimationDuration && eh(y, b) && !eh(g, b) && // Make sure animatingRect is on line between toRect & fromRect
        (p.top - b.top) / (p.left - b.left) === (g.top - b.top) / (g.left - b.left) && (f = Uw(p, y, v, o.options)), eh(b, g) || (m.prevFromRect = g, m.prevToRect = b, f || (f = o.options.animation), o.animate(m, p, b, f)), f && (u = !0, c = Math.max(c, f), clearTimeout(m.animationResetTimer), m.animationResetTimer = setTimeout(function() {
          m.animationTime = 0, m.prevFromRect = null, m.fromRect = null, m.prevToRect = null, m.thisAnimationDuration = null;
        }, f), m.thisAnimationDuration = f);
      }), clearTimeout(n), u ? n = setTimeout(function() {
        typeof i == "function" && i();
      }, c) : typeof i == "function" && i(), e = [];
    },
    animate: function(i, o, u, c) {
      if (c) {
        Oe(i, "transition", ""), Oe(i, "transform", "");
        var d = gs(this.el), f = d && d.a, m = d && d.d, g = (o.left - u.left) / (f || 1), b = (o.top - u.top) / (m || 1);
        i.animatingX = !!g, i.animatingY = !!b, Oe(i, "transform", "translate3d(" + g + "px," + b + "px,0)"), this.forRepaintDummy = Bw(i), Oe(i, "transition", "transform " + c + "ms" + (this.options.easing ? " " + this.options.easing : "")), Oe(i, "transform", "translate3d(0,0,0)"), typeof i.animated == "number" && clearTimeout(i.animated), i.animated = setTimeout(function() {
          Oe(i, "transition", ""), Oe(i, "transform", ""), i.animated = !1, i.animatingX = !1, i.animatingY = !1;
        }, c);
      }
    }
  };
}
function Bw(e) {
  return e.offsetWidth;
}
function Uw(e, n, a, i) {
  return Math.sqrt(Math.pow(n.top - e.top, 2) + Math.pow(n.left - e.left, 2)) / Math.sqrt(Math.pow(n.top - a.top, 2) + Math.pow(n.left - a.left, 2)) * i.animation;
}
var as = [], th = {
  initializeByDefault: !0
}, Wo = {
  mount: function(n) {
    for (var a in th)
      th.hasOwnProperty(a) && !(a in n) && (n[a] = th[a]);
    as.forEach(function(i) {
      if (i.pluginName === n.pluginName)
        throw "Sortable: Cannot mount plugin ".concat(n.pluginName, " more than once");
    }), as.push(n);
  },
  pluginEvent: function(n, a, i) {
    var o = this;
    this.eventCanceled = !1, i.cancel = function() {
      o.eventCanceled = !0;
    };
    var u = n + "Global";
    as.forEach(function(c) {
      a[c.pluginName] && (a[c.pluginName][u] && a[c.pluginName][u](Cr({
        sortable: a
      }, i)), a.options[c.pluginName] && a[c.pluginName][n] && a[c.pluginName][n](Cr({
        sortable: a
      }, i)));
    });
  },
  initializePlugins: function(n, a, i, o) {
    as.forEach(function(d) {
      var f = d.pluginName;
      if (!(!n.options[f] && !d.initializeByDefault)) {
        var m = new d(n, a, n.options);
        m.sortable = n, m.options = n.options, n[f] = m, Jr(i, m.defaults);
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
    return as.forEach(function(o) {
      typeof o.eventProperties == "function" && Jr(i, o.eventProperties.call(a[o.pluginName], n));
    }), i;
  },
  modifyOption: function(n, a, i) {
    var o;
    return as.forEach(function(u) {
      n[u.pluginName] && u.optionListeners && typeof u.optionListeners[a] == "function" && (o = u.optionListeners[a].call(n[u.pluginName], i));
    }), o;
  }
};
function Fw(e) {
  var n = e.sortable, a = e.rootEl, i = e.name, o = e.targetEl, u = e.cloneEl, c = e.toEl, d = e.fromEl, f = e.oldIndex, m = e.newIndex, g = e.oldDraggableIndex, b = e.newDraggableIndex, y = e.originalEvent, v = e.putSortable, p = e.extraEventProperties;
  if (n = n || a && a[Sn], !!n) {
    var S, w = n.options, T = "on" + i.charAt(0).toUpperCase() + i.substr(1);
    window.CustomEvent && !Kr && !Ko ? S = new CustomEvent(i, {
      bubbles: !0,
      cancelable: !0
    }) : (S = document.createEvent("Event"), S.initEvent(i, !0, !0)), S.to = c || a, S.from = d || a, S.item = o || a, S.clone = u, S.oldIndex = f, S.newIndex = m, S.oldDraggableIndex = g, S.newDraggableIndex = b, S.originalEvent = y, S.pullMode = v ? v.lastPutMode : void 0;
    var A = Cr(Cr({}, p), Wo.getEventProperties(i, n));
    for (var D in A)
      S[D] = A[D];
    a && a.dispatchEvent(S), w[T] && w[T].call(n, S);
  }
}
var Hw = ["evt"], vn = function(n, a) {
  var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, o = i.evt, u = jw(i, Hw);
  Wo.pluginEvent.bind(De)(n, a, Cr({
    dragEl: ue,
    parentEl: xt,
    ghostEl: je,
    rootEl: pt,
    nextEl: ri,
    lastDownEl: rc,
    cloneEl: yt,
    cloneHidden: Na,
    dragStarted: zo,
    putSortable: en,
    activeSortable: De.active,
    originalEvent: o,
    oldIndex: ds,
    oldDraggableIndex: Fo,
    newIndex: jn,
    newDraggableIndex: Aa,
    hideGhostForTarget: f_,
    unhideGhostForTarget: d_,
    cloneNowHidden: function() {
      Na = !0;
    },
    cloneNowShown: function() {
      Na = !1;
    },
    dispatchSortableEvent: function(d) {
      un({
        sortable: a,
        name: d,
        originalEvent: o
      });
    }
  }, u));
};
function un(e) {
  Fw(Cr({
    putSortable: en,
    cloneEl: yt,
    targetEl: ue,
    rootEl: pt,
    oldIndex: ds,
    oldDraggableIndex: Fo,
    newIndex: jn,
    newDraggableIndex: Aa
  }, e));
}
var ue, xt, je, pt, ri, rc, yt, Na, ds, jn, Fo, Aa, _u, en, fs = !1, pc = !1, mc = [], ti, ar, nh, rh, Wy, e0, zo, is, Ho, qo = !1, bu = !1, ac, sn, ah = [], Mh = !1, gc = [], Nc = typeof document < "u", Su = pp, t0 = Ko || Kr ? "cssFloat" : "float", qw = Nc && !e_ && !pp && "draggable" in document.createElement("div"), l_ = (function() {
  if (Nc) {
    if (Kr)
      return !1;
    var e = document.createElement("x");
    return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
  }
})(), u_ = function(n, a) {
  var i = Oe(n), o = parseInt(i.width) - parseInt(i.paddingLeft) - parseInt(i.paddingRight) - parseInt(i.borderLeftWidth) - parseInt(i.borderRightWidth), u = _s(n, 0, a), c = _s(n, 1, a), d = u && Oe(u), f = c && Oe(c), m = d && parseInt(d.marginLeft) + parseInt(d.marginRight) + kt(u).width, g = f && parseInt(f.marginLeft) + parseInt(f.marginRight) + kt(c).width;
  if (i.display === "flex")
    return i.flexDirection === "column" || i.flexDirection === "column-reverse" ? "vertical" : "horizontal";
  if (i.display === "grid")
    return i.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
  if (u && d.float && d.float !== "none") {
    var b = d.float === "left" ? "left" : "right";
    return c && (f.clear === "both" || f.clear === b) ? "vertical" : "horizontal";
  }
  return u && (d.display === "block" || d.display === "flex" || d.display === "table" || d.display === "grid" || m >= o && i[t0] === "none" || c && i[t0] === "none" && m + g > o) ? "vertical" : "horizontal";
}, Zw = function(n, a, i) {
  var o = i ? n.left : n.top, u = i ? n.right : n.bottom, c = i ? n.width : n.height, d = i ? a.left : a.top, f = i ? a.right : a.bottom, m = i ? a.width : a.height;
  return o === d || u === f || o + c / 2 === d + m / 2;
}, Gw = function(n, a) {
  var i;
  return mc.some(function(o) {
    var u = o[Sn].options.emptyInsertThreshold;
    if (!(!u || mp(o))) {
      var c = kt(o), d = n >= c.left - u && n <= c.right + u, f = a >= c.top - u && a <= c.bottom + u;
      if (d && f)
        return i = o;
    }
  }), i;
}, c_ = function(n) {
  function a(u, c) {
    return function(d, f, m, g) {
      var b = d.options.group.name && f.options.group.name && d.options.group.name === f.options.group.name;
      if (u == null && (c || b))
        return !0;
      if (u == null || u === !1)
        return !1;
      if (c && u === "clone")
        return u;
      if (typeof u == "function")
        return a(u(d, f, m, g), c)(d, f, m, g);
      var y = (c ? d : f).options.group.name;
      return u === !0 || typeof u == "string" && u === y || u.join && u.indexOf(y) > -1;
    };
  }
  var i = {}, o = n.group;
  (!o || nc(o) != "object") && (o = {
    name: o
  }), i.name = o.name, i.checkPull = a(o.pull, !0), i.checkPut = a(o.put), i.revertClone = o.revertClone, n.group = i;
}, f_ = function() {
  !l_ && je && Oe(je, "display", "none");
}, d_ = function() {
  !l_ && je && Oe(je, "display", "");
};
Nc && !e_ && document.addEventListener("click", function(e) {
  if (pc)
    return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), pc = !1, !1;
}, !0);
var ni = function(n) {
  if (ue) {
    n = n.touches ? n.touches[0] : n;
    var a = Gw(n.clientX, n.clientY);
    if (a) {
      var i = {};
      for (var o in n)
        n.hasOwnProperty(o) && (i[o] = n[o]);
      i.target = i.rootEl = a, i.preventDefault = void 0, i.stopPropagation = void 0, a[Sn]._onDragOver(i);
    }
  }
}, Vw = function(n) {
  ue && ue.parentNode[Sn]._isOutsideThisEl(n.target);
};
function De(e, n) {
  if (!(e && e.nodeType && e.nodeType === 1))
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(e));
  this.el = e, this.options = n = Jr({}, n), e[Sn] = this;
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
      return u_(e, this.options);
    },
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    ignore: "a, img",
    filter: null,
    preventOnFilter: !0,
    animation: 0,
    easing: null,
    setData: function(c, d) {
      c.setData("Text", d.textContent);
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
    supportPointer: De.supportPointer !== !1 && "PointerEvent" in window && (!Bo || pp),
    emptyInsertThreshold: 5
  };
  Wo.initializePlugins(this, e, a);
  for (var i in a)
    !(i in n) && (n[i] = a[i]);
  c_(n);
  for (var o in this)
    o.charAt(0) === "_" && typeof this[o] == "function" && (this[o] = this[o].bind(this));
  this.nativeDraggable = n.forceFallback ? !1 : qw, this.nativeDraggable && (this.options.touchStartThreshold = 1), n.supportPointer ? Ze(e, "pointerdown", this._onTapStart) : (Ze(e, "mousedown", this._onTapStart), Ze(e, "touchstart", this._onTapStart)), this.nativeDraggable && (Ze(e, "dragover", this), Ze(e, "dragenter", this)), mc.push(this.el), n.store && n.store.get && this.sort(n.store.get(this) || []), Jr(this, Pw());
}
De.prototype = /** @lends Sortable.prototype */
{
  constructor: De,
  _isOutsideThisEl: function(n) {
    !this.el.contains(n) && n !== this.el && (is = null);
  },
  _getDirection: function(n, a) {
    return typeof this.options.direction == "function" ? this.options.direction.call(this, n, a, ue) : this.options.direction;
  },
  _onTapStart: function(n) {
    if (n.cancelable) {
      var a = this, i = this.el, o = this.options, u = o.preventOnFilter, c = n.type, d = n.touches && n.touches[0] || n.pointerType && n.pointerType === "touch" && n, f = (d || n).target, m = n.target.shadowRoot && (n.path && n.path[0] || n.composedPath && n.composedPath()[0]) || f, g = o.filter;
      if (eE(i), !ue && !(/mousedown|pointerdown/.test(c) && n.button !== 0 || o.disabled) && !m.isContentEditable && !(!this.nativeDraggable && Bo && f && f.tagName.toUpperCase() === "SELECT") && (f = or(f, o.draggable, i, !1), !(f && f.animated) && rc !== f)) {
        if (ds = $n(f), Fo = $n(f, o.draggable), typeof g == "function") {
          if (g.call(this, n, f, this)) {
            un({
              sortable: a,
              rootEl: m,
              name: "filter",
              targetEl: f,
              toEl: i,
              fromEl: i
            }), vn("filter", a, {
              evt: n
            }), u && n.preventDefault();
            return;
          }
        } else if (g && (g = g.split(",").some(function(b) {
          if (b = or(m, b.trim(), i, !1), b)
            return un({
              sortable: a,
              rootEl: b,
              name: "filter",
              targetEl: f,
              fromEl: i,
              toEl: i
            }), vn("filter", a, {
              evt: n
            }), !0;
        }), g)) {
          u && n.preventDefault();
          return;
        }
        o.handle && !or(m, o.handle, i, !1) || this._prepareDragStart(n, d, f);
      }
    }
  },
  _prepareDragStart: function(n, a, i) {
    var o = this, u = o.el, c = o.options, d = u.ownerDocument, f;
    if (i && !ue && i.parentNode === u) {
      var m = kt(i);
      if (pt = u, ue = i, xt = ue.parentNode, ri = ue.nextSibling, rc = i, _u = c.group, De.dragged = ue, ti = {
        target: ue,
        clientX: (a || n).clientX,
        clientY: (a || n).clientY
      }, Wy = ti.clientX - m.left, e0 = ti.clientY - m.top, this._lastX = (a || n).clientX, this._lastY = (a || n).clientY, ue.style["will-change"] = "all", f = function() {
        if (vn("delayEnded", o, {
          evt: n
        }), De.eventCanceled) {
          o._onDrop();
          return;
        }
        o._disableDelayedDragEvents(), !Xy && o.nativeDraggable && (ue.draggable = !0), o._triggerDragStart(n, a), un({
          sortable: o,
          name: "choose",
          originalEvent: n
        }), Mn(ue, c.chosenClass, !0);
      }, c.ignore.split(",").forEach(function(g) {
        r_(ue, g.trim(), ih);
      }), Ze(d, "dragover", ni), Ze(d, "mousemove", ni), Ze(d, "touchmove", ni), c.supportPointer ? (Ze(d, "pointerup", o._onDrop), !this.nativeDraggable && Ze(d, "pointercancel", o._onDrop)) : (Ze(d, "mouseup", o._onDrop), Ze(d, "touchend", o._onDrop), Ze(d, "touchcancel", o._onDrop)), Xy && this.nativeDraggable && (this.options.touchStartThreshold = 4, ue.draggable = !0), vn("delayStart", this, {
        evt: n
      }), c.delay && (!c.delayOnTouchOnly || a) && (!this.nativeDraggable || !(Ko || Kr))) {
        if (De.eventCanceled) {
          this._onDrop();
          return;
        }
        c.supportPointer ? (Ze(d, "pointerup", o._disableDelayedDrag), Ze(d, "pointercancel", o._disableDelayedDrag)) : (Ze(d, "mouseup", o._disableDelayedDrag), Ze(d, "touchend", o._disableDelayedDrag), Ze(d, "touchcancel", o._disableDelayedDrag)), Ze(d, "mousemove", o._delayedDragTouchMoveHandler), Ze(d, "touchmove", o._delayedDragTouchMoveHandler), c.supportPointer && Ze(d, "pointermove", o._delayedDragTouchMoveHandler), o._dragStartTimer = setTimeout(f, c.delay);
      } else
        f();
    }
  },
  _delayedDragTouchMoveHandler: function(n) {
    var a = n.touches ? n.touches[0] : n;
    Math.max(Math.abs(a.clientX - this._lastX), Math.abs(a.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
  },
  _disableDelayedDrag: function() {
    ue && ih(ue), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function() {
    var n = this.el.ownerDocument;
    He(n, "mouseup", this._disableDelayedDrag), He(n, "touchend", this._disableDelayedDrag), He(n, "touchcancel", this._disableDelayedDrag), He(n, "pointerup", this._disableDelayedDrag), He(n, "pointercancel", this._disableDelayedDrag), He(n, "mousemove", this._delayedDragTouchMoveHandler), He(n, "touchmove", this._delayedDragTouchMoveHandler), He(n, "pointermove", this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function(n, a) {
    a = a || n.pointerType == "touch" && n, !this.nativeDraggable || a ? this.options.supportPointer ? Ze(document, "pointermove", this._onTouchMove) : a ? Ze(document, "touchmove", this._onTouchMove) : Ze(document, "mousemove", this._onTouchMove) : (Ze(ue, "dragend", this), Ze(pt, "dragstart", this._onDragStart));
    try {
      document.selection ? ic(function() {
        document.selection.empty();
      }) : window.getSelection().removeAllRanges();
    } catch {
    }
  },
  _dragStarted: function(n, a) {
    if (fs = !1, pt && ue) {
      vn("dragStarted", this, {
        evt: a
      }), this.nativeDraggable && Ze(document, "dragover", Vw);
      var i = this.options;
      !n && Mn(ue, i.dragClass, !1), Mn(ue, i.ghostClass, !0), De.active = this, n && this._appendGhost(), un({
        sortable: this,
        name: "start",
        originalEvent: a
      });
    } else
      this._nulling();
  },
  _emulateDragOver: function() {
    if (ar) {
      this._lastX = ar.clientX, this._lastY = ar.clientY, f_();
      for (var n = document.elementFromPoint(ar.clientX, ar.clientY), a = n; n && n.shadowRoot && (n = n.shadowRoot.elementFromPoint(ar.clientX, ar.clientY), n !== a); )
        a = n;
      if (ue.parentNode[Sn]._isOutsideThisEl(n), a)
        do {
          if (a[Sn]) {
            var i = void 0;
            if (i = a[Sn]._onDragOver({
              clientX: ar.clientX,
              clientY: ar.clientY,
              target: n,
              rootEl: a
            }), i && !this.options.dragoverBubble)
              break;
          }
          n = a;
        } while (a = n_(a));
      d_();
    }
  },
  _onTouchMove: function(n) {
    if (ti) {
      var a = this.options, i = a.fallbackTolerance, o = a.fallbackOffset, u = n.touches ? n.touches[0] : n, c = je && gs(je, !0), d = je && c && c.a, f = je && c && c.d, m = Su && sn && Ky(sn), g = (u.clientX - ti.clientX + o.x) / (d || 1) + (m ? m[0] - ah[0] : 0) / (d || 1), b = (u.clientY - ti.clientY + o.y) / (f || 1) + (m ? m[1] - ah[1] : 0) / (f || 1);
      if (!De.active && !fs) {
        if (i && Math.max(Math.abs(u.clientX - this._lastX), Math.abs(u.clientY - this._lastY)) < i)
          return;
        this._onDragStart(n, !0);
      }
      if (je) {
        c ? (c.e += g - (nh || 0), c.f += b - (rh || 0)) : c = {
          a: 1,
          b: 0,
          c: 0,
          d: 1,
          e: g,
          f: b
        };
        var y = "matrix(".concat(c.a, ",").concat(c.b, ",").concat(c.c, ",").concat(c.d, ",").concat(c.e, ",").concat(c.f, ")");
        Oe(je, "webkitTransform", y), Oe(je, "mozTransform", y), Oe(je, "msTransform", y), Oe(je, "transform", y), nh = g, rh = b, ar = u;
      }
      n.cancelable && n.preventDefault();
    }
  },
  _appendGhost: function() {
    if (!je) {
      var n = this.options.fallbackOnBody ? document.body : pt, a = kt(ue, !0, Su, !0, n), i = this.options;
      if (Su) {
        for (sn = n; Oe(sn, "position") === "static" && Oe(sn, "transform") === "none" && sn !== document; )
          sn = sn.parentNode;
        sn !== document.body && sn !== document.documentElement ? (sn === document && (sn = wr()), a.top += sn.scrollTop, a.left += sn.scrollLeft) : sn = wr(), ah = Ky(sn);
      }
      je = ue.cloneNode(!0), Mn(je, i.ghostClass, !1), Mn(je, i.fallbackClass, !0), Mn(je, i.dragClass, !0), Oe(je, "transition", ""), Oe(je, "transform", ""), Oe(je, "box-sizing", "border-box"), Oe(je, "margin", 0), Oe(je, "top", a.top), Oe(je, "left", a.left), Oe(je, "width", a.width), Oe(je, "height", a.height), Oe(je, "opacity", "0.8"), Oe(je, "position", Su ? "absolute" : "fixed"), Oe(je, "zIndex", "100000"), Oe(je, "pointerEvents", "none"), De.ghost = je, n.appendChild(je), Oe(je, "transform-origin", Wy / parseInt(je.style.width) * 100 + "% " + e0 / parseInt(je.style.height) * 100 + "%");
    }
  },
  _onDragStart: function(n, a) {
    var i = this, o = n.dataTransfer, u = i.options;
    if (vn("dragStart", this, {
      evt: n
    }), De.eventCanceled) {
      this._onDrop();
      return;
    }
    vn("setupClone", this), De.eventCanceled || (yt = s_(ue), yt.removeAttribute("id"), yt.draggable = !1, yt.style["will-change"] = "", this._hideClone(), Mn(yt, this.options.chosenClass, !1), De.clone = yt), i.cloneId = ic(function() {
      vn("clone", i), !De.eventCanceled && (i.options.removeCloneOnHide || pt.insertBefore(yt, ue), i._hideClone(), un({
        sortable: i,
        name: "clone"
      }));
    }), !a && Mn(ue, u.dragClass, !0), a ? (pc = !0, i._loopId = setInterval(i._emulateDragOver, 50)) : (He(document, "mouseup", i._onDrop), He(document, "touchend", i._onDrop), He(document, "touchcancel", i._onDrop), o && (o.effectAllowed = "move", u.setData && u.setData.call(i, o, ue)), Ze(document, "drop", i), Oe(ue, "transform", "translateZ(0)")), fs = !0, i._dragStartId = ic(i._dragStarted.bind(i, a, n)), Ze(document, "selectstart", i), zo = !0, window.getSelection().removeAllRanges(), Bo && Oe(document.body, "user-select", "none");
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function(n) {
    var a = this.el, i = n.target, o, u, c, d = this.options, f = d.group, m = De.active, g = _u === f, b = d.sort, y = en || m, v, p = this, S = !1;
    if (Mh) return;
    function w(le, me) {
      vn(le, p, Cr({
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
        onMove: function(J, ie) {
          return xu(pt, a, ue, o, J, kt(J), n, ie);
        },
        changed: D
      }, me));
    }
    function T() {
      w("dragOverAnimationCapture"), p.captureAnimationState(), p !== y && y.captureAnimationState();
    }
    function A(le) {
      return w("dragOverCompleted", {
        insertion: le
      }), le && (g ? m._hideClone() : m._showClone(p), p !== y && (Mn(ue, en ? en.options.ghostClass : m.options.ghostClass, !1), Mn(ue, d.ghostClass, !0)), en !== p && p !== De.active ? en = p : p === De.active && en && (en = null), y === p && (p._ignoreWhileAnimating = i), p.animateAll(function() {
        w("dragOverAnimationComplete"), p._ignoreWhileAnimating = null;
      }), p !== y && (y.animateAll(), y._ignoreWhileAnimating = null)), (i === ue && !ue.animated || i === a && !i.animated) && (is = null), !d.dragoverBubble && !n.rootEl && i !== document && (ue.parentNode[Sn]._isOutsideThisEl(n.target), !le && ni(n)), !d.dragoverBubble && n.stopPropagation && n.stopPropagation(), S = !0;
    }
    function D() {
      jn = $n(ue), Aa = $n(ue, d.draggable), un({
        sortable: p,
        name: "change",
        toEl: a,
        newIndex: jn,
        newDraggableIndex: Aa,
        originalEvent: n
      });
    }
    if (n.preventDefault !== void 0 && n.cancelable && n.preventDefault(), i = or(i, d.draggable, a, !0), w("dragOver"), De.eventCanceled) return S;
    if (ue.contains(n.target) || i.animated && i.animatingX && i.animatingY || p._ignoreWhileAnimating === i)
      return A(!1);
    if (pc = !1, m && !d.disabled && (g ? b || (c = xt !== pt) : en === this || (this.lastPutMode = _u.checkPull(this, m, ue, n)) && f.checkPut(this, m, ue, n))) {
      if (v = this._getDirection(n, i) === "vertical", o = kt(ue), w("dragOverValid"), De.eventCanceled) return S;
      if (c)
        return xt = pt, T(), this._hideClone(), w("revert"), De.eventCanceled || (ri ? pt.insertBefore(ue, ri) : pt.appendChild(ue)), A(!0);
      var E = mp(a, d.draggable);
      if (!E || Qw(n, v, this) && !E.animated) {
        if (E === ue)
          return A(!1);
        if (E && a === n.target && (i = E), i && (u = kt(i)), xu(pt, a, ue, o, i, u, n, !!i) !== !1)
          return T(), E && E.nextSibling ? a.insertBefore(ue, E.nextSibling) : a.appendChild(ue), xt = a, D(), A(!0);
      } else if (E && Xw(n, v, this)) {
        var N = _s(a, 0, d, !0);
        if (N === ue)
          return A(!1);
        if (i = N, u = kt(i), xu(pt, a, ue, o, i, u, n, !1) !== !1)
          return T(), a.insertBefore(ue, N), xt = a, D(), A(!0);
      } else if (i.parentNode === a) {
        u = kt(i);
        var k = 0, M, P = ue.parentNode !== a, $ = !Zw(ue.animated && ue.toRect || o, i.animated && i.toRect || u, v), L = v ? "top" : "left", q = Jy(i, "top", "top") || Jy(ue, "top", "top"), X = q ? q.scrollTop : void 0;
        is !== i && (M = u[L], qo = !1, bu = !$ && d.invertSwap || P), k = Jw(n, i, u, v, $ ? 1 : d.swapThreshold, d.invertedSwapThreshold == null ? d.swapThreshold : d.invertedSwapThreshold, bu, is === i);
        var de;
        if (k !== 0) {
          var he = $n(ue);
          do
            he -= k, de = xt.children[he];
          while (de && (Oe(de, "display") === "none" || de === je));
        }
        if (k === 0 || de === i)
          return A(!1);
        is = i, Ho = k;
        var pe = i.nextElementSibling, B = !1;
        B = k === 1;
        var ee = xu(pt, a, ue, o, i, u, n, B);
        if (ee !== !1)
          return (ee === 1 || ee === -1) && (B = ee === 1), Mh = !0, setTimeout($w, 30), T(), B && !pe ? a.appendChild(ue) : i.parentNode.insertBefore(ue, B ? pe : i), q && i_(q, 0, X - q.scrollTop), xt = ue.parentNode, M !== void 0 && !bu && (ac = Math.abs(M - kt(i)[L])), D(), A(!0);
      }
      if (a.contains(ue))
        return A(!1);
    }
    return !1;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function() {
    He(document, "mousemove", this._onTouchMove), He(document, "touchmove", this._onTouchMove), He(document, "pointermove", this._onTouchMove), He(document, "dragover", ni), He(document, "mousemove", ni), He(document, "touchmove", ni);
  },
  _offUpEvents: function() {
    var n = this.el.ownerDocument;
    He(n, "mouseup", this._onDrop), He(n, "touchend", this._onDrop), He(n, "pointerup", this._onDrop), He(n, "pointercancel", this._onDrop), He(n, "touchcancel", this._onDrop), He(document, "selectstart", this);
  },
  _onDrop: function(n) {
    var a = this.el, i = this.options;
    if (jn = $n(ue), Aa = $n(ue, i.draggable), vn("drop", this, {
      evt: n
    }), xt = ue && ue.parentNode, jn = $n(ue), Aa = $n(ue, i.draggable), De.eventCanceled) {
      this._nulling();
      return;
    }
    fs = !1, bu = !1, qo = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), jh(this.cloneId), jh(this._dragStartId), this.nativeDraggable && (He(document, "drop", this), He(a, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), Bo && Oe(document.body, "user-select", ""), Oe(ue, "transform", ""), n && (zo && (n.cancelable && n.preventDefault(), !i.dropBubble && n.stopPropagation()), je && je.parentNode && je.parentNode.removeChild(je), (pt === xt || en && en.lastPutMode !== "clone") && yt && yt.parentNode && yt.parentNode.removeChild(yt), ue && (this.nativeDraggable && He(ue, "dragend", this), ih(ue), ue.style["will-change"] = "", zo && !fs && Mn(ue, en ? en.options.ghostClass : this.options.ghostClass, !1), Mn(ue, this.options.chosenClass, !1), un({
      sortable: this,
      name: "unchoose",
      toEl: xt,
      newIndex: null,
      newDraggableIndex: null,
      originalEvent: n
    }), pt !== xt ? (jn >= 0 && (un({
      rootEl: xt,
      name: "add",
      toEl: xt,
      fromEl: pt,
      originalEvent: n
    }), un({
      sortable: this,
      name: "remove",
      toEl: xt,
      originalEvent: n
    }), un({
      rootEl: xt,
      name: "sort",
      toEl: xt,
      fromEl: pt,
      originalEvent: n
    }), un({
      sortable: this,
      name: "sort",
      toEl: xt,
      originalEvent: n
    })), en && en.save()) : jn !== ds && jn >= 0 && (un({
      sortable: this,
      name: "update",
      toEl: xt,
      originalEvent: n
    }), un({
      sortable: this,
      name: "sort",
      toEl: xt,
      originalEvent: n
    })), De.active && ((jn == null || jn === -1) && (jn = ds, Aa = Fo), un({
      sortable: this,
      name: "end",
      toEl: xt,
      originalEvent: n
    }), this.save()))), this._nulling();
  },
  _nulling: function() {
    vn("nulling", this), pt = ue = xt = je = ri = yt = rc = Na = ti = ar = zo = jn = Aa = ds = Fo = is = Ho = en = _u = De.dragged = De.ghost = De.clone = De.active = null, gc.forEach(function(n) {
      n.checked = !0;
    }), gc.length = nh = rh = 0;
  },
  handleEvent: function(n) {
    switch (n.type) {
      case "drop":
      case "dragend":
        this._onDrop(n);
        break;
      case "dragenter":
      case "dragover":
        ue && (this._onDragOver(n), Yw(n));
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
      a = i[o], or(a, c.draggable, this.el, !1) && n.push(a.getAttribute(c.dataIdAttr) || Ww(a));
    return n;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function(n, a) {
    var i = {}, o = this.el;
    this.toArray().forEach(function(u, c) {
      var d = o.children[c];
      or(d, this.options.draggable, o, !1) && (i[u] = d);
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
    return or(n, a || this.options.draggable, this.el, !1);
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
    typeof o < "u" ? i[n] = o : i[n] = a, n === "group" && c_(i);
  },
  /**
   * Destroy
   */
  destroy: function() {
    vn("destroy", this);
    var n = this.el;
    n[Sn] = null, He(n, "mousedown", this._onTapStart), He(n, "touchstart", this._onTapStart), He(n, "pointerdown", this._onTapStart), this.nativeDraggable && (He(n, "dragover", this), He(n, "dragenter", this)), Array.prototype.forEach.call(n.querySelectorAll("[draggable]"), function(a) {
      a.removeAttribute("draggable");
    }), this._onDrop(), this._disableDelayedDragEvents(), mc.splice(mc.indexOf(this.el), 1), this.el = n = null;
  },
  _hideClone: function() {
    if (!Na) {
      if (vn("hideClone", this), De.eventCanceled) return;
      Oe(yt, "display", "none"), this.options.removeCloneOnHide && yt.parentNode && yt.parentNode.removeChild(yt), Na = !0;
    }
  },
  _showClone: function(n) {
    if (n.lastPutMode !== "clone") {
      this._hideClone();
      return;
    }
    if (Na) {
      if (vn("showClone", this), De.eventCanceled) return;
      ue.parentNode == pt && !this.options.group.revertClone ? pt.insertBefore(yt, ue) : ri ? pt.insertBefore(yt, ri) : pt.appendChild(yt), this.options.group.revertClone && this.animate(ue, yt), Oe(yt, "display", ""), Na = !1;
    }
  }
};
function Yw(e) {
  e.dataTransfer && (e.dataTransfer.dropEffect = "move"), e.cancelable && e.preventDefault();
}
function xu(e, n, a, i, o, u, c, d) {
  var f, m = e[Sn], g = m.options.onMove, b;
  return window.CustomEvent && !Kr && !Ko ? f = new CustomEvent("move", {
    bubbles: !0,
    cancelable: !0
  }) : (f = document.createEvent("Event"), f.initEvent("move", !0, !0)), f.to = n, f.from = e, f.dragged = a, f.draggedRect = i, f.related = o || n, f.relatedRect = u || kt(n), f.willInsertAfter = d, f.originalEvent = c, e.dispatchEvent(f), g && (b = g.call(m, f, c)), b;
}
function ih(e) {
  e.draggable = !1;
}
function $w() {
  Mh = !1;
}
function Xw(e, n, a) {
  var i = kt(_s(a.el, 0, a.options, !0)), o = o_(a.el, a.options, je), u = 10;
  return n ? e.clientX < o.left - u || e.clientY < i.top && e.clientX < i.right : e.clientY < o.top - u || e.clientY < i.bottom && e.clientX < i.left;
}
function Qw(e, n, a) {
  var i = kt(mp(a.el, a.options.draggable)), o = o_(a.el, a.options, je), u = 10;
  return n ? e.clientX > o.right + u || e.clientY > i.bottom && e.clientX > i.left : e.clientY > o.bottom + u || e.clientX > i.right && e.clientY > i.top;
}
function Jw(e, n, a, i, o, u, c, d) {
  var f = i ? e.clientY : e.clientX, m = i ? a.height : a.width, g = i ? a.top : a.left, b = i ? a.bottom : a.right, y = !1;
  if (!c) {
    if (d && ac < m * o) {
      if (!qo && (Ho === 1 ? f > g + m * u / 2 : f < b - m * u / 2) && (qo = !0), qo)
        y = !0;
      else if (Ho === 1 ? f < g + ac : f > b - ac)
        return -Ho;
    } else if (f > g + m * (1 - o) / 2 && f < b - m * (1 - o) / 2)
      return Kw(n);
  }
  return y = y || c, y && (f < g + m * u / 2 || f > b - m * u / 2) ? f > g + m / 2 ? 1 : -1 : 0;
}
function Kw(e) {
  return $n(ue) < $n(e) ? 1 : -1;
}
function Ww(e) {
  for (var n = e.tagName + e.className + e.src + e.href + e.textContent, a = n.length, i = 0; a--; )
    i += n.charCodeAt(a);
  return i.toString(36);
}
function eE(e) {
  gc.length = 0;
  for (var n = e.getElementsByTagName("input"), a = n.length; a--; ) {
    var i = n[a];
    i.checked && gc.push(i);
  }
}
function ic(e) {
  return setTimeout(e, 0);
}
function jh(e) {
  return clearTimeout(e);
}
Nc && Ze(document, "touchmove", function(e) {
  (De.active || fs) && e.cancelable && e.preventDefault();
});
De.utils = {
  on: Ze,
  off: He,
  css: Oe,
  find: r_,
  is: function(n, a) {
    return !!or(n, a, n, !1);
  },
  extend: Lw,
  throttle: a_,
  closest: or,
  toggleClass: Mn,
  clone: s_,
  index: $n,
  nextTick: ic,
  cancelNextTick: jh,
  detectDirection: u_,
  getChild: _s,
  expando: Sn
};
De.get = function(e) {
  return e[Sn];
};
De.mount = function() {
  for (var e = arguments.length, n = new Array(e), a = 0; a < e; a++)
    n[a] = arguments[a];
  n[0].constructor === Array && (n = n[0]), n.forEach(function(i) {
    if (!i.prototype || !i.prototype.constructor)
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(i));
    i.utils && (De.utils = Cr(Cr({}, De.utils), i.utils)), Wo.mount(i);
  });
};
De.create = function(e, n) {
  return new De(e, n);
};
De.version = Rw;
var Dt = [], Lo, Rh, zh = !1, sh, oh, vc, Io;
function tE() {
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
      this.sortable.nativeDraggable ? He(document, "dragover", this._handleAutoScroll) : (He(document, "pointermove", this._handleFallbackAutoScroll), He(document, "touchmove", this._handleFallbackAutoScroll), He(document, "mousemove", this._handleFallbackAutoScroll)), n0(), sc(), Iw();
    },
    nulling: function() {
      vc = Rh = Lo = zh = Io = sh = oh = null, Dt.length = 0;
    },
    _handleFallbackAutoScroll: function(a) {
      this._handleAutoScroll(a, !0);
    },
    _handleAutoScroll: function(a, i) {
      var o = this, u = (a.touches ? a.touches[0] : a).clientX, c = (a.touches ? a.touches[0] : a).clientY, d = document.elementFromPoint(u, c);
      if (vc = a, i || this.options.forceAutoScrollFallback || Ko || Kr || Bo) {
        lh(a, this.options, d, i);
        var f = Oa(d, !0);
        zh && (!Io || u !== sh || c !== oh) && (Io && n0(), Io = setInterval(function() {
          var m = Oa(document.elementFromPoint(u, c), !0);
          m !== f && (f = m, sc()), lh(a, o.options, m, i);
        }, 10), sh = u, oh = c);
      } else {
        if (!this.options.bubbleScroll || Oa(d, !0) === wr()) {
          sc();
          return;
        }
        lh(a, this.options, Oa(d, !1), !1);
      }
    }
  }, Jr(e, {
    pluginName: "scroll",
    initializeByDefault: !0
  });
}
function sc() {
  Dt.forEach(function(e) {
    clearInterval(e.pid);
  }), Dt = [];
}
function n0() {
  clearInterval(Io);
}
var lh = a_(function(e, n, a, i) {
  if (n.scroll) {
    var o = (e.touches ? e.touches[0] : e).clientX, u = (e.touches ? e.touches[0] : e).clientY, c = n.scrollSensitivity, d = n.scrollSpeed, f = wr(), m = !1, g;
    Rh !== a && (Rh = a, sc(), Lo = n.scroll, g = n.scrollFn, Lo === !0 && (Lo = Oa(a, !0)));
    var b = 0, y = Lo;
    do {
      var v = y, p = kt(v), S = p.top, w = p.bottom, T = p.left, A = p.right, D = p.width, E = p.height, N = void 0, k = void 0, M = v.scrollWidth, P = v.scrollHeight, $ = Oe(v), L = v.scrollLeft, q = v.scrollTop;
      v === f ? (N = D < M && ($.overflowX === "auto" || $.overflowX === "scroll" || $.overflowX === "visible"), k = E < P && ($.overflowY === "auto" || $.overflowY === "scroll" || $.overflowY === "visible")) : (N = D < M && ($.overflowX === "auto" || $.overflowX === "scroll"), k = E < P && ($.overflowY === "auto" || $.overflowY === "scroll"));
      var X = N && (Math.abs(A - o) <= c && L + D < M) - (Math.abs(T - o) <= c && !!L), de = k && (Math.abs(w - u) <= c && q + E < P) - (Math.abs(S - u) <= c && !!q);
      if (!Dt[b])
        for (var he = 0; he <= b; he++)
          Dt[he] || (Dt[he] = {});
      (Dt[b].vx != X || Dt[b].vy != de || Dt[b].el !== v) && (Dt[b].el = v, Dt[b].vx = X, Dt[b].vy = de, clearInterval(Dt[b].pid), (X != 0 || de != 0) && (m = !0, Dt[b].pid = setInterval((function() {
        i && this.layer === 0 && De.active._onTouchMove(vc);
        var pe = Dt[this.layer].vy ? Dt[this.layer].vy * d : 0, B = Dt[this.layer].vx ? Dt[this.layer].vx * d : 0;
        typeof g == "function" && g.call(De.dragged.parentNode[Sn], B, pe, e, vc, Dt[this.layer].el) !== "continue" || i_(Dt[this.layer].el, B, pe);
      }).bind({
        layer: b
      }), 24))), b++;
    } while (n.bubbleScroll && y !== f && (y = Oa(y, !1)));
    zh = m;
  }
}, 30), h_ = function(n) {
  var a = n.originalEvent, i = n.putSortable, o = n.dragEl, u = n.activeSortable, c = n.dispatchSortableEvent, d = n.hideGhostForTarget, f = n.unhideGhostForTarget;
  if (a) {
    var m = i || u;
    d();
    var g = a.changedTouches && a.changedTouches.length ? a.changedTouches[0] : a, b = document.elementFromPoint(g.clientX, g.clientY);
    f(), m && !m.el.contains(b) && (c("spill"), this.onSpill({
      dragEl: o,
      putSortable: i
    }));
  }
};
function gp() {
}
gp.prototype = {
  startIndex: null,
  dragStart: function(n) {
    var a = n.oldDraggableIndex;
    this.startIndex = a;
  },
  onSpill: function(n) {
    var a = n.dragEl, i = n.putSortable;
    this.sortable.captureAnimationState(), i && i.captureAnimationState();
    var o = _s(this.sortable.el, this.startIndex, this.options);
    o ? this.sortable.el.insertBefore(a, o) : this.sortable.el.appendChild(a), this.sortable.animateAll(), i && i.animateAll();
  },
  drop: h_
};
Jr(gp, {
  pluginName: "revertOnSpill"
});
function vp() {
}
vp.prototype = {
  onSpill: function(n) {
    var a = n.dragEl, i = n.putSortable, o = i || this.sortable;
    o.captureAnimationState(), a.parentNode && a.parentNode.removeChild(a), o.animateAll();
  },
  drop: h_
};
Jr(vp, {
  pluginName: "removeOnSpill"
});
De.mount(new tE());
De.mount(vp, gp);
async function nE({
  entry: e,
  selectedWorldName: n,
  skipSave: a = !1,
  skipReload: i = !1,
  operation: o = "auto"
}) {
  const u = SillyTavern.getContext(), c = await u.loadWorldInfo(n);
  if (!c)
    throw new Error("Failed to load world info");
  const d = Object.values(c.entries), f = d.length > 0 ? d[d.length - 1] : void 0;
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
    if (m = Aw(n, c), !m)
      throw new Error("Failed to create entry");
    if (f) {
      const b = m.uid;
      Object.assign(m, f), m.uid = b;
    }
  }
  return m.key = e.key, m.content = e.content, m.comment = e.comment, a || await u.saveWorldInfo(n, c), i || u.reloadWorldInfoEditor(n, !0), {
    entry: m,
    operation: g
  };
}
const Lh = `=======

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

=======`, Ih = `{{#if characters}}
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
{{/if}}`, rE = `=== RESPONSE FORMAT INSTRUCTIONS ===
You MUST provide your response wrapped ONLY in a single <response> XML tag.

When providing code in your response, wrap it in triple backticks:

Example:
\`\`\`
<response>Generated content for the field goes here.</response>
\`\`\``, aE = `=== RESPONSE FORMAT INSTRUCTIONS ===
You MUST provide your response as a JSON object with a single key "response" containing the generated content as a string.

When providing code in your response, wrap it in triple backticks:

Example:
\`\`\`
{
  "response": "Generated content for the field goes here."
}
\`\`\``, iE = `=== RESPONSE FORMAT INSTRUCTIONS ===
You MUST provide ONLY the raw text content for the field, without any formatting, XML tags, JSON structure, or explanatory text. Just the content itself.

When providing code in your response, wrap it in triple backticks:

Example:
\`\`\`
Generated content for the field goes here.
\`\`\``, yp = "{{activeFormatInstructions}}", p_ = `{{#is_not_empty lorebooks}}
## Selected Lorebooks for Context
{{#each lorebooks}}
### {{@key}}
  {{#each this as |entry|}}
#### {{#if entry.comment}}{{entry.comment}}{{else}}*No title*{{/if}}
Triggers: {{#if entry.key}}{{join entry.key ', '}}{{else}}*No triggers*{{/if}}
Content: {{#if entry.content}}{{entry.content}}{{else}}*No content*{{/if}}

  {{/each}}


{{/each}}
{{/is_not_empty}}`, m_ = `### {{character.name}}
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
{{/is_not_empty}}`, sE = `## User's Persona Description
name: {{user}}
{{persona}}`, _p = `Your task is to generate the content for the "{{targetField}}" field of a character card. Base your response on the preceding context (chat history, persona, system prompts, character/lore definitions, existing fields, etc.).
{{#if userInstructions}}

Follow these user instructions: {{userInstructions}}
{{/if}}
{{#if fieldSpecificInstructions}}

Field-specific instructions: {{fieldSpecificInstructions}}
{{/if}}`, oE = "You are a highly specialized AI assistant. Your SOLE purpose is to generate a single, valid JSON object that strictly adheres to the provided JSON schema.\n\n**CRITICAL INSTRUCTIONS:**\n1.  You MUST wrap the entire JSON object in a markdown code block (```json\\n...\\n```).\n2.  Your response MUST NOT contain any explanatory text, comments, or any other content outside of this single code block.\n3.  The JSON object inside the code block MUST be valid and conform to the schema.\n\n**JSON SCHEMA TO FOLLOW:**\n```json\n{{schema}}\n```\n\n**EXAMPLE OF A PERFECT RESPONSE:**\n```json\n{{example_response}}\n```", lE = "You are a highly specialized AI assistant. Your SOLE purpose is to generate a single, valid XML structure that strictly adheres to the provided example.\n\n**CRITICAL INSTRUCTIONS:**\n1.  You MUST wrap the entire XML object in a markdown code block (```xml\\n...\\n```).\n2.  Your response MUST NOT contain any explanatory text, comments, or any other content outside of this single code block.\n3.  The XML object inside the code block MUST be valid.\n\n**JSON SCHEMA TO FOLLOW:**\n```json\n{{schema}}\n```\n\n**EXAMPLE OF A PERFECT RESPONSE:**\n```json\n{{example_response}}\n```", uE = `You are an expert character writer assisting a user. Your task is to respond with the modified character data in the required structured format.
Your justification should be friendly and conversational. Be direct and focus on the changes you've made. Vary your responses and do not start every message the same way. Do not repeat the user's request back to them.

For this session, we are focusing on: {{#if isFieldSession}}the "{{targetLabel}}" field.{{else}}the entire character card.{{/if}}

Initial character state is provided in the context. Read the user's request, and provide a response that incorporates their changes.`, g_ = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD", cE = g_ + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040", fE = "[" + g_ + "][" + cE + "]*", dE = new RegExp("^" + fE + "$");
function v_(e, n) {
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
const bp = function(e) {
  const n = dE.exec(e);
  return !(n === null || typeof n > "u");
};
function hE(e) {
  return typeof e < "u";
}
const pE = {
  allowBooleanAttributes: !1,
  //A tag can have attributes without any value
  unpairedTags: []
};
function y_(e, n) {
  n = Object.assign({}, pE, n);
  const a = [];
  let i = !1, o = !1;
  e[0] === "\uFEFF" && (e = e.substr(1));
  for (let u = 0; u < e.length; u++)
    if (e[u] === "<" && e[u + 1] === "?") {
      if (u += 2, u = a0(e, u), u.err) return u;
    } else if (e[u] === "<") {
      let c = u;
      if (u++, e[u] === "!") {
        u = i0(e, u);
        continue;
      } else {
        let d = !1;
        e[u] === "/" && (d = !0, u++);
        let f = "";
        for (; u < e.length && e[u] !== ">" && e[u] !== " " && e[u] !== "	" && e[u] !== `
` && e[u] !== "\r"; u++)
          f += e[u];
        if (f = f.trim(), f[f.length - 1] === "/" && (f = f.substring(0, f.length - 1), u--), !xE(f)) {
          let b;
          return f.trim().length === 0 ? b = "Invalid space after '<'." : b = "Tag '" + f + "' is an invalid name.", Nt("InvalidTag", b, cn(e, u));
        }
        const m = vE(e, u);
        if (m === !1)
          return Nt("InvalidAttr", "Attributes for '" + f + "' have open quote.", cn(e, u));
        let g = m.value;
        if (u = m.index, g[g.length - 1] === "/") {
          const b = u - g.length;
          g = g.substring(0, g.length - 1);
          const y = s0(g, n);
          if (y === !0)
            i = !0;
          else
            return Nt(y.err.code, y.err.msg, cn(e, b + y.err.line));
        } else if (d)
          if (m.tagClosed) {
            if (g.trim().length > 0)
              return Nt("InvalidTag", "Closing tag '" + f + "' can't have attributes or invalid starting.", cn(e, c));
            if (a.length === 0)
              return Nt("InvalidTag", "Closing tag '" + f + "' has not been opened.", cn(e, c));
            {
              const b = a.pop();
              if (f !== b.tagName) {
                let y = cn(e, b.tagStartPos);
                return Nt(
                  "InvalidTag",
                  "Expected closing tag '" + b.tagName + "' (opened in line " + y.line + ", col " + y.col + ") instead of closing tag '" + f + "'.",
                  cn(e, c)
                );
              }
              a.length == 0 && (o = !0);
            }
          } else return Nt("InvalidTag", "Closing tag '" + f + "' doesn't have proper closing.", cn(e, u));
        else {
          const b = s0(g, n);
          if (b !== !0)
            return Nt(b.err.code, b.err.msg, cn(e, u - g.length + b.err.line));
          if (o === !0)
            return Nt("InvalidXml", "Multiple possible root nodes found.", cn(e, u));
          n.unpairedTags.indexOf(f) !== -1 || a.push({ tagName: f, tagStartPos: c }), i = !0;
        }
        for (u++; u < e.length; u++)
          if (e[u] === "<")
            if (e[u + 1] === "!") {
              u++, u = i0(e, u);
              continue;
            } else if (e[u + 1] === "?") {
              if (u = a0(e, ++u), u.err) return u;
            } else
              break;
          else if (e[u] === "&") {
            const b = bE(e, u);
            if (b == -1)
              return Nt("InvalidChar", "char '&' is not expected.", cn(e, u));
            u = b;
          } else if (o === !0 && !r0(e[u]))
            return Nt("InvalidXml", "Extra text at the end", cn(e, u));
        e[u] === "<" && u--;
      }
    } else {
      if (r0(e[u]))
        continue;
      return Nt("InvalidChar", "char '" + e[u] + "' is not expected.", cn(e, u));
    }
  if (i) {
    if (a.length == 1)
      return Nt("InvalidTag", "Unclosed tag '" + a[0].tagName + "'.", cn(e, a[0].tagStartPos));
    if (a.length > 0)
      return Nt("InvalidXml", "Invalid '" + JSON.stringify(a.map((u) => u.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", { line: 1, col: 1 });
  } else return Nt("InvalidXml", "Start tag expected.", 1);
  return !0;
}
function r0(e) {
  return e === " " || e === "	" || e === `
` || e === "\r";
}
function a0(e, n) {
  const a = n;
  for (; n < e.length; n++)
    if (e[n] == "?" || e[n] == " ") {
      const i = e.substr(a, n - a);
      if (n > 5 && i === "xml")
        return Nt("InvalidXml", "XML declaration allowed only at the start of the document.", cn(e, n));
      if (e[n] == "?" && e[n + 1] == ">") {
        n++;
        break;
      } else
        continue;
    }
  return n;
}
function i0(e, n) {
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
const mE = '"', gE = "'";
function vE(e, n) {
  let a = "", i = "", o = !1;
  for (; n < e.length; n++) {
    if (e[n] === mE || e[n] === gE)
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
const yE = new RegExp(`(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`, "g");
function s0(e, n) {
  const a = v_(e, yE), i = {};
  for (let o = 0; o < a.length; o++) {
    if (a[o][1].length === 0)
      return Nt("InvalidAttr", "Attribute '" + a[o][2] + "' has no space in starting.", Eo(a[o]));
    if (a[o][3] !== void 0 && a[o][4] === void 0)
      return Nt("InvalidAttr", "Attribute '" + a[o][2] + "' is without value.", Eo(a[o]));
    if (a[o][3] === void 0 && !n.allowBooleanAttributes)
      return Nt("InvalidAttr", "boolean attribute '" + a[o][2] + "' is not allowed.", Eo(a[o]));
    const u = a[o][2];
    if (!SE(u))
      return Nt("InvalidAttr", "Attribute '" + u + "' is an invalid name.", Eo(a[o]));
    if (!i.hasOwnProperty(u))
      i[u] = 1;
    else
      return Nt("InvalidAttr", "Attribute '" + u + "' is repeated.", Eo(a[o]));
  }
  return !0;
}
function _E(e, n) {
  let a = /\d/;
  for (e[n] === "x" && (n++, a = /[\da-fA-F]/); n < e.length; n++) {
    if (e[n] === ";")
      return n;
    if (!e[n].match(a))
      break;
  }
  return -1;
}
function bE(e, n) {
  if (n++, e[n] === ";")
    return -1;
  if (e[n] === "#")
    return n++, _E(e, n);
  let a = 0;
  for (; n < e.length; n++, a++)
    if (!(e[n].match(/\w/) && a < 20)) {
      if (e[n] === ";")
        break;
      return -1;
    }
  return n;
}
function Nt(e, n, a) {
  return {
    err: {
      code: e,
      msg: n,
      line: a.line || a,
      col: a.col
    }
  };
}
function SE(e) {
  return bp(e);
}
function xE(e) {
  return bp(e);
}
function cn(e, n) {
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
const wE = {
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
}, EE = function(e) {
  return Object.assign({}, wE, e);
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
function CE(e, n) {
  const a = {};
  if (e[n + 3] === "O" && e[n + 4] === "C" && e[n + 5] === "T" && e[n + 6] === "Y" && e[n + 7] === "P" && e[n + 8] === "E") {
    n = n + 9;
    let i = 1, o = !1, u = !1, c = "";
    for (; n < e.length; n++)
      if (e[n] === "<" && !u) {
        if (o && TE(e, n)) {
          n += 7;
          let d, f;
          [d, f, n] = AE(e, n + 1), f.indexOf("&") === -1 && (a[ME(d)] = {
            regx: RegExp(`&${d};`, "g"),
            val: f
          });
        } else if (o && OE(e, n)) n += 8;
        else if (o && DE(e, n)) n += 8;
        else if (o && kE(e, n)) n += 9;
        else if (NE) u = !0;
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
function AE(e, n) {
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
function NE(e, n) {
  return e[n + 1] === "!" && e[n + 2] === "-" && e[n + 3] === "-";
}
function TE(e, n) {
  return e[n + 1] === "!" && e[n + 2] === "E" && e[n + 3] === "N" && e[n + 4] === "T" && e[n + 5] === "I" && e[n + 6] === "T" && e[n + 7] === "Y";
}
function OE(e, n) {
  return e[n + 1] === "!" && e[n + 2] === "E" && e[n + 3] === "L" && e[n + 4] === "E" && e[n + 5] === "M" && e[n + 6] === "E" && e[n + 7] === "N" && e[n + 8] === "T";
}
function DE(e, n) {
  return e[n + 1] === "!" && e[n + 2] === "A" && e[n + 3] === "T" && e[n + 4] === "T" && e[n + 5] === "L" && e[n + 6] === "I" && e[n + 7] === "S" && e[n + 8] === "T";
}
function kE(e, n) {
  return e[n + 1] === "!" && e[n + 2] === "N" && e[n + 3] === "O" && e[n + 4] === "T" && e[n + 5] === "A" && e[n + 6] === "T" && e[n + 7] === "I" && e[n + 8] === "O" && e[n + 9] === "N";
}
function ME(e) {
  if (bp(e))
    return e;
  throw new Error(`Invalid entity name ${e}`);
}
const jE = /^[-+]?0x[a-fA-F0-9]+$/, RE = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/, zE = {
  hex: !0,
  // oct: false,
  leadingZeros: !0,
  decimalPoint: ".",
  eNotation: !0
  //skipLike: /regex/
};
function LE(e, n = {}) {
  if (n = Object.assign({}, zE, n), !e || typeof e != "string") return e;
  let a = e.trim();
  if (n.skipLike !== void 0 && n.skipLike.test(a)) return e;
  if (e === "0") return 0;
  if (n.hex && jE.test(a))
    return PE(a, 16);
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
    const i = RE.exec(a);
    if (i) {
      const o = i[1], u = i[2];
      let c = IE(i[3]);
      if (!n.leadingZeros && u.length > 0 && o && a[2] !== ".") return e;
      if (!n.leadingZeros && u.length > 0 && !o && a[1] !== ".") return e;
      if (n.leadingZeros && u === e) return 0;
      {
        const d = Number(a), f = "" + d;
        return f.search(/[eE]/) !== -1 ? n.eNotation ? d : e : a.indexOf(".") !== -1 ? f === "0" && c === "" || f === c || o && f === "-" + c ? d : e : u ? c === f || o + c === f ? d : e : a === f || a === o + f ? d : e;
      }
    } else
      return e;
  }
}
function IE(e) {
  return e && e.indexOf(".") !== -1 && (e = e.replace(/0+$/, ""), e === "." ? e = "0" : e[0] === "." ? e = "0" + e : e[e.length - 1] === "." && (e = e.substr(0, e.length - 1))), e;
}
function PE(e, n) {
  if (parseInt) return parseInt(e, n);
  if (Number.parseInt) return Number.parseInt(e, n);
  if (window && window.parseInt) return window.parseInt(e, n);
  throw new Error("parseInt, Number.parseInt, window.parseInt are not supported");
}
function BE(e) {
  return typeof e == "function" ? e : Array.isArray(e) ? (n) => {
    for (const a of e)
      if (typeof a == "string" && n === a || a instanceof RegExp && a.test(n))
        return !0;
  } : () => !1;
}
class UE {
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
    }, this.addExternalEntities = FE, this.parseXml = VE, this.parseTextData = HE, this.resolveNameSpace = qE, this.buildAttributesMap = GE, this.isItStopNode = QE, this.replaceEntitiesValue = $E, this.readStopNodeData = KE, this.saveTextToParentTag = XE, this.addChild = YE, this.ignoreAttributesFn = BE(this.options.ignoreAttributes);
  }
}
function FE(e) {
  const n = Object.keys(e);
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    this.lastEntities[i] = {
      regex: new RegExp("&" + i + ";", "g"),
      val: e[i]
    };
  }
}
function HE(e, n, a, i, o, u, c) {
  if (e !== void 0 && (this.options.trimValues && !i && (e = e.trim()), e.length > 0)) {
    c || (e = this.replaceEntitiesValue(e));
    const d = this.options.tagValueProcessor(n, e, a, o, u);
    return d == null ? e : typeof d != typeof e || d !== e ? d : this.options.trimValues ? Bh(e, this.options.parseTagValue, this.options.numberParseOptions) : e.trim() === e ? Bh(e, this.options.parseTagValue, this.options.numberParseOptions) : e;
  }
}
function qE(e) {
  if (this.options.removeNSPrefix) {
    const n = e.split(":"), a = e.charAt(0) === "/" ? "/" : "";
    if (n[0] === "xmlns")
      return "";
    n.length === 2 && (e = a + n[1]);
  }
  return e;
}
const ZE = new RegExp(`([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`, "gm");
function GE(e, n, a) {
  if (this.options.ignoreAttributes !== !0 && typeof e == "string") {
    const i = v_(e, ZE), o = i.length, u = {};
    for (let c = 0; c < o; c++) {
      const d = this.resolveNameSpace(i[c][1]);
      if (this.ignoreAttributesFn(d, n))
        continue;
      let f = i[c][4], m = this.options.attributeNamePrefix + d;
      if (d.length)
        if (this.options.transformAttributeName && (m = this.options.transformAttributeName(m)), m === "__proto__" && (m = "#__proto__"), f !== void 0) {
          this.options.trimValues && (f = f.trim()), f = this.replaceEntitiesValue(f);
          const g = this.options.attributeValueProcessor(d, f, n);
          g == null ? u[m] = f : typeof g != typeof f || g !== f ? u[m] = g : u[m] = Bh(
            f,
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
const VE = function(e) {
  e = e.replace(/\r\n?/g, `
`);
  const n = new Co("!xml");
  let a = n, i = "", o = "";
  for (let u = 0; u < e.length; u++)
    if (e[u] === "<")
      if (e[u + 1] === "/") {
        const d = oi(e, ">", u, "Closing Tag is not closed.");
        let f = e.substring(u + 2, d).trim();
        if (this.options.removeNSPrefix) {
          const b = f.indexOf(":");
          b !== -1 && (f = f.substr(b + 1));
        }
        this.options.transformTagName && (f = this.options.transformTagName(f)), a && (i = this.saveTextToParentTag(i, a, o));
        const m = o.substring(o.lastIndexOf(".") + 1);
        if (f && this.options.unpairedTags.indexOf(f) !== -1)
          throw new Error(`Unpaired tag can not be used as closing tag: </${f}>`);
        let g = 0;
        m && this.options.unpairedTags.indexOf(m) !== -1 ? (g = o.lastIndexOf(".", o.lastIndexOf(".") - 1), this.tagsNodeStack.pop()) : g = o.lastIndexOf("."), o = o.substring(0, g), a = this.tagsNodeStack.pop(), i = "", u = d;
      } else if (e[u + 1] === "?") {
        let d = Ph(e, u, !1, "?>");
        if (!d) throw new Error("Pi Tag is not closed.");
        if (i = this.saveTextToParentTag(i, a, o), !(this.options.ignoreDeclaration && d.tagName === "?xml" || this.options.ignorePiTags)) {
          const f = new Co(d.tagName);
          f.add(this.options.textNodeName, ""), d.tagName !== d.tagExp && d.attrExpPresent && (f[":@"] = this.buildAttributesMap(d.tagExp, o, d.tagName)), this.addChild(a, f, o);
        }
        u = d.closeIndex + 1;
      } else if (e.substr(u + 1, 3) === "!--") {
        const d = oi(e, "-->", u + 4, "Comment is not closed.");
        if (this.options.commentPropName) {
          const f = e.substring(u + 4, d - 2);
          i = this.saveTextToParentTag(i, a, o), a.add(this.options.commentPropName, [{ [this.options.textNodeName]: f }]);
        }
        u = d;
      } else if (e.substr(u + 1, 2) === "!D") {
        const d = CE(e, u);
        this.docTypeEntities = d.entities, u = d.i;
      } else if (e.substr(u + 1, 2) === "![") {
        const d = oi(e, "]]>", u, "CDATA is not closed.") - 2, f = e.substring(u + 9, d);
        i = this.saveTextToParentTag(i, a, o);
        let m = this.parseTextData(f, a.tagname, o, !0, !1, !0, !0);
        m == null && (m = ""), this.options.cdataPropName ? a.add(this.options.cdataPropName, [{ [this.options.textNodeName]: f }]) : a.add(this.options.textNodeName, m), u = d + 2;
      } else {
        let d = Ph(e, u, this.options.removeNSPrefix), f = d.tagName;
        const m = d.rawTagName;
        let g = d.tagExp, b = d.attrExpPresent, y = d.closeIndex;
        this.options.transformTagName && (f = this.options.transformTagName(f)), a && i && a.tagname !== "!xml" && (i = this.saveTextToParentTag(i, a, o, !1));
        const v = a;
        if (v && this.options.unpairedTags.indexOf(v.tagname) !== -1 && (a = this.tagsNodeStack.pop(), o = o.substring(0, o.lastIndexOf("."))), f !== n.tagname && (o += o ? "." + f : f), this.isItStopNode(this.options.stopNodes, o, f)) {
          let p = "";
          if (g.length > 0 && g.lastIndexOf("/") === g.length - 1)
            f[f.length - 1] === "/" ? (f = f.substr(0, f.length - 1), o = o.substr(0, o.length - 1), g = f) : g = g.substr(0, g.length - 1), u = d.closeIndex;
          else if (this.options.unpairedTags.indexOf(f) !== -1)
            u = d.closeIndex;
          else {
            const w = this.readStopNodeData(e, m, y + 1);
            if (!w) throw new Error(`Unexpected end of ${m}`);
            u = w.i, p = w.tagContent;
          }
          const S = new Co(f);
          f !== g && b && (S[":@"] = this.buildAttributesMap(g, o, f)), p && (p = this.parseTextData(p, f, o, !0, b, !0, !0)), o = o.substr(0, o.lastIndexOf(".")), S.add(this.options.textNodeName, p), this.addChild(a, S, o);
        } else {
          if (g.length > 0 && g.lastIndexOf("/") === g.length - 1) {
            f[f.length - 1] === "/" ? (f = f.substr(0, f.length - 1), o = o.substr(0, o.length - 1), g = f) : g = g.substr(0, g.length - 1), this.options.transformTagName && (f = this.options.transformTagName(f));
            const p = new Co(f);
            f !== g && b && (p[":@"] = this.buildAttributesMap(g, o, f)), this.addChild(a, p, o), o = o.substr(0, o.lastIndexOf("."));
          } else {
            const p = new Co(f);
            this.tagsNodeStack.push(a), f !== g && b && (p[":@"] = this.buildAttributesMap(g, o, f)), this.addChild(a, p, o), a = p;
          }
          i = "", u = y;
        }
      }
    else
      i += e[u];
  return n.child;
};
function YE(e, n, a) {
  const i = this.options.updateTag(n.tagname, a, n[":@"]);
  i === !1 || (typeof i == "string" && (n.tagname = i), e.addChild(n));
}
const $E = function(e) {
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
function XE(e, n, a, i) {
  return e && (i === void 0 && (i = n.child.length === 0), e = this.parseTextData(
    e,
    n.tagname,
    a,
    !1,
    n[":@"] ? Object.keys(n[":@"]).length !== 0 : !1,
    i
  ), e !== void 0 && e !== "" && n.add(this.options.textNodeName, e), e = ""), e;
}
function QE(e, n, a) {
  const i = "*." + a;
  for (const o in e) {
    const u = e[o];
    if (i === u || n === u) return !0;
  }
  return !1;
}
function JE(e, n, a = ">") {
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
function oi(e, n, a, i) {
  const o = e.indexOf(n, a);
  if (o === -1)
    throw new Error(i);
  return o + n.length - 1;
}
function Ph(e, n, a, i = ">") {
  const o = JE(e, n + 1, i);
  if (!o) return;
  let u = o.data;
  const c = o.index, d = u.search(/\s/);
  let f = u, m = !0;
  d !== -1 && (f = u.substring(0, d), u = u.substring(d + 1).trimStart());
  const g = f;
  if (a) {
    const b = f.indexOf(":");
    b !== -1 && (f = f.substr(b + 1), m = f !== o.data.substr(b + 1));
  }
  return {
    tagName: f,
    tagExp: u,
    closeIndex: c,
    attrExpPresent: m,
    rawTagName: g
  };
}
function KE(e, n, a) {
  const i = a;
  let o = 1;
  for (; a < e.length; a++)
    if (e[a] === "<")
      if (e[a + 1] === "/") {
        const u = oi(e, ">", a, `${n} is not closed`);
        if (e.substring(a + 2, u).trim() === n && (o--, o === 0))
          return {
            tagContent: e.substring(i, a),
            i: u
          };
        a = u;
      } else if (e[a + 1] === "?")
        a = oi(e, "?>", a + 1, "StopNode is not closed.");
      else if (e.substr(a + 1, 3) === "!--")
        a = oi(e, "-->", a + 3, "StopNode is not closed.");
      else if (e.substr(a + 1, 2) === "![")
        a = oi(e, "]]>", a, "StopNode is not closed.") - 2;
      else {
        const u = Ph(e, a, ">");
        u && ((u && u.tagName) === n && u.tagExp[u.tagExp.length - 1] !== "/" && o++, a = u.closeIndex);
      }
}
function Bh(e, n, a) {
  if (n && typeof e == "string") {
    const i = e.trim();
    return i === "true" ? !0 : i === "false" ? !1 : LE(e, a);
  } else
    return hE(e) ? e : "";
}
function WE(e, n) {
  return __(e, n);
}
function __(e, n, a) {
  let i;
  const o = {};
  for (let u = 0; u < e.length; u++) {
    const c = e[u], d = eC(c);
    let f = "";
    if (a === void 0 ? f = d : f = a + "." + d, d === n.textNodeName)
      i === void 0 ? i = c[d] : i += "" + c[d];
    else {
      if (d === void 0)
        continue;
      if (c[d]) {
        let m = __(c[d], n, f);
        const g = nC(m, n);
        c[":@"] ? tC(m, c[":@"], f, n) : Object.keys(m).length === 1 && m[n.textNodeName] !== void 0 && !n.alwaysCreateTextNode ? m = m[n.textNodeName] : Object.keys(m).length === 0 && (n.alwaysCreateTextNode ? m[n.textNodeName] = "" : m = ""), o[d] !== void 0 && o.hasOwnProperty(d) ? (Array.isArray(o[d]) || (o[d] = [o[d]]), o[d].push(m)) : n.isArray(d, f, g) ? o[d] = [m] : o[d] = m;
      }
    }
  }
  return typeof i == "string" ? i.length > 0 && (o[n.textNodeName] = i) : i !== void 0 && (o[n.textNodeName] = i), o;
}
function eC(e) {
  const n = Object.keys(e);
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (i !== ":@") return i;
  }
}
function tC(e, n, a, i) {
  if (n) {
    const o = Object.keys(n), u = o.length;
    for (let c = 0; c < u; c++) {
      const d = o[c];
      i.isArray(d, a + "." + d, !0, !0) ? e[d] = [n[d]] : e[d] = n[d];
    }
  }
}
function nC(e, n) {
  const { textNodeName: a } = n, i = Object.keys(e).length;
  return !!(i === 0 || i === 1 && (e[a] || typeof e[a] == "boolean" || e[a] === 0));
}
class rC {
  constructor(n) {
    this.externalEntities = {}, this.options = EE(n);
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
      const u = y_(n, a);
      if (u !== !0)
        throw Error(`${u.err.msg}:${u.err.line}:${u.err.col}`);
    }
    const i = new UE(this.options);
    i.addExternalEntities(this.externalEntities);
    const o = i.parseXml(n);
    return this.options.preserveOrder || o === void 0 ? o : WE(o, this.options);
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
const aC = {
  validate: y_
}, iC = new rC({
  ignoreAttributes: !0,
  textNodeName: "#text",
  trimValues: !0,
  allowBooleanAttributes: !0
});
function Uh(e, n) {
  if (!(!n || !e || !n.properties))
    for (const a in n.properties) {
      if (!e.hasOwnProperty(a)) continue;
      const i = n.properties[a];
      let o = e[a];
      i.type === "array" && !Array.isArray(o) && (o = [o], e[a] = o), i.type === "object" && typeof o == "object" && o !== null ? Uh(o, i) : i.type === "array" && i.items?.type === "object" && Array.isArray(o) && o.forEach((u) => Uh(u, i.items)), i.type === "string" && typeof o != "string" ? e[a] = String(o) : i.type === "array" && i.items?.type === "string" && Array.isArray(o) && (e[a] = o.map(String));
    }
}
function sC(e) {
  const n = /```(?:\w+\n|\n)?([\s\S]*?)```/g;
  let a, i = null;
  for (; (a = n.exec(e)) !== null; )
    i = a[1].trim();
  return i;
}
function li(e) {
  if (e == null)
    return "";
  if (typeof e != "object")
    return String(e).trim();
  if ("#text" in e)
    return li(e["#text"]);
  if ("response" in e)
    return li(e.response);
  if ("message" in e)
    return li(e.message);
  const n = Object.values(e)[0];
  return li(n);
}
function b_(e, n, a = {}) {
  let o = sC(e) ?? e.trim();
  try {
    switch (n) {
      case "xml":
        if (a.schema) {
          const d = aC.validate(o);
          if (d !== !0)
            throw new Error(`Model response is not valid XML: ${d.err.msg}`);
        }
        let u = iC.parse(o);
        if (u.root)
          u = u.root;
        else if (u.response)
          return li(u.response);
        return a.schema ? (Uh(u, a.schema), u) : li(u);
      case "json":
        const c = JSON.parse(o);
        return a.schema ? c : li(c);
      case "none":
        return o;
      default:
        throw new Error(`Unsupported format specified: ${n}`);
    }
  } catch (u) {
    if (n !== "none" && !a.schema) {
      const c = o.match(/<response>([\s\S]*)/);
      if (c) return c[1].replace(/<\/[\s\S]*$/, "").trim();
      const d = o.match(/"response":\s*"([\s\S]*)/);
      if (d) return d[1].replace(/"\s*}\s*$/, "");
    }
    throw console.error(`Error parsing response in format '${n}':`, u), console.error("Raw content received:", e), n === "xml" ? u.message.startsWith("Model response is not valid XML:") ? u : new Error(`Model response is not valid XML: ${u.message}`) : n === "json" ? new Error("Model response is not valid JSON.") : new Error(`Failed to parse response as ${n}: ${u.message}`);
  }
}
function o0(e, n) {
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
const xr = [
  "name",
  "description",
  "personality",
  "scenario",
  "first_mes",
  "mes_example"
], $r = {
  name: "Name",
  description: "Description",
  personality: "Personality",
  scenario: "Scenario",
  first_mes: "First Message",
  mes_example: "Example Dialogue"
};
function oC(e) {
  return e.split(",").map((n) => n.trim()).filter((n) => n.length > 0);
}
function lC(e) {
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
function uC(e) {
  return Object.entries(e).map(([n, a]) => `${n}=${a}`).join(`
`);
}
function cC(e) {
  return e.join(`
`);
}
function fC(e) {
  return e.map((n) => n.trim()).filter((n) => n.length > 0);
}
function dC(e, n, a) {
  return { ...e, [n]: a };
}
function hC(e, n) {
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
var wu = { exports: {} }, Eu = { exports: {} }, ir = {}, yn = {}, l0;
function xn() {
  if (l0) return yn;
  l0 = 1, yn.__esModule = !0, yn.extend = o, yn.indexOf = f, yn.escapeExpression = m, yn.isEmpty = g, yn.createFrame = b, yn.blockParams = y, yn.appendContextPath = v;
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
  yn.toString = u;
  var c = function(S) {
    return typeof S == "function";
  };
  c(/x/) && (yn.isFunction = c = function(p) {
    return typeof p == "function" && u.call(p) === "[object Function]";
  }), yn.isFunction = c;
  var d = Array.isArray || function(p) {
    return p && typeof p == "object" ? u.call(p) === "[object Array]" : !1;
  };
  yn.isArray = d;
  function f(p, S) {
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
    return !p && p !== 0 ? !0 : !!(d(p) && p.length === 0);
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
  return yn;
}
var Cu = { exports: {} }, u0;
function cr() {
  return u0 || (u0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = ["description", "fileName", "lineNumber", "endLineNumber", "message", "name", "number", "stack"];
    function i(o, u) {
      var c = u && u.loc, d = void 0, f = void 0, m = void 0, g = void 0;
      c && (d = c.start.line, f = c.end.line, m = c.start.column, g = c.end.column, o += " - " + d + ":" + m);
      for (var b = Error.prototype.constructor.call(this, o), y = 0; y < a.length; y++)
        this[a[y]] = b[a[y]];
      Error.captureStackTrace && Error.captureStackTrace(this, i);
      try {
        c && (this.lineNumber = d, this.endLineNumber = f, Object.defineProperty ? (Object.defineProperty(this, "column", {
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
  })(Cu, Cu.exports)), Cu.exports;
}
var Ao = {}, Au = { exports: {} }, c0;
function pC() {
  return c0 || (c0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = xn();
    n.default = function(i) {
      i.registerHelper("blockHelperMissing", function(o, u) {
        var c = u.inverse, d = u.fn;
        if (o === !0)
          return d(this);
        if (o === !1 || o == null)
          return c(this);
        if (a.isArray(o))
          return o.length > 0 ? (u.ids && (u.ids = [u.name]), i.helpers.each(o, u)) : c(this);
        if (u.data && u.ids) {
          var f = a.createFrame(u.data);
          f.contextPath = a.appendContextPath(u.data.contextPath, u.name), u = { data: f };
        }
        return d(o, u);
      });
    }, e.exports = n.default;
  })(Au, Au.exports)), Au.exports;
}
var Nu = { exports: {} }, f0;
function mC() {
  return f0 || (f0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(c) {
      return c && c.__esModule ? c : { default: c };
    }
    var i = xn(), o = cr(), u = a(o);
    n.default = function(c) {
      c.registerHelper("each", function(d, f) {
        if (!f)
          throw new u.default("Must pass iterator to #each");
        var m = f.fn, g = f.inverse, b = 0, y = "", v = void 0, p = void 0;
        f.data && f.ids && (p = i.appendContextPath(f.data.contextPath, f.ids[0]) + "."), i.isFunction(d) && (d = d.call(this)), f.data && (v = i.createFrame(f.data));
        function S(E, N, k) {
          v && (v.key = E, v.index = N, v.first = N === 0, v.last = !!k, p && (v.contextPath = p + E)), y = y + m(d[E], {
            data: v,
            blockParams: i.blockParams([d[E], E], [p + E, null])
          });
        }
        if (d && typeof d == "object")
          if (i.isArray(d))
            for (var w = d.length; b < w; b++)
              b in d && S(b, b, b === d.length - 1);
          else if (typeof Symbol == "function" && d[Symbol.iterator]) {
            for (var T = [], A = d[Symbol.iterator](), D = A.next(); !D.done; D = A.next())
              T.push(D.value);
            d = T;
            for (var w = d.length; b < w; b++)
              S(b, b, b === d.length - 1);
          } else
            (function() {
              var E = void 0;
              Object.keys(d).forEach(function(N) {
                E !== void 0 && S(E, b - 1), E = N, b++;
              }), E !== void 0 && S(E, b - 1, !0);
            })();
        return b === 0 && (y = g(this)), y;
      });
    }, e.exports = n.default;
  })(Nu, Nu.exports)), Nu.exports;
}
var Tu = { exports: {} }, d0;
function gC() {
  return d0 || (d0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(u) {
      return u && u.__esModule ? u : { default: u };
    }
    var i = cr(), o = a(i);
    n.default = function(u) {
      u.registerHelper("helperMissing", function() {
        if (arguments.length !== 1)
          throw new o.default('Missing helper: "' + arguments[arguments.length - 1].name + '"');
      });
    }, e.exports = n.default;
  })(Tu, Tu.exports)), Tu.exports;
}
var Ou = { exports: {} }, h0;
function vC() {
  return h0 || (h0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(c) {
      return c && c.__esModule ? c : { default: c };
    }
    var i = xn(), o = cr(), u = a(o);
    n.default = function(c) {
      c.registerHelper("if", function(d, f) {
        if (arguments.length != 2)
          throw new u.default("#if requires exactly one argument");
        return i.isFunction(d) && (d = d.call(this)), !f.hash.includeZero && !d || i.isEmpty(d) ? f.inverse(this) : f.fn(this);
      }), c.registerHelper("unless", function(d, f) {
        if (arguments.length != 2)
          throw new u.default("#unless requires exactly one argument");
        return c.helpers.if.call(this, d, {
          fn: f.inverse,
          inverse: f.fn,
          hash: f.hash
        });
      });
    }, e.exports = n.default;
  })(Ou, Ou.exports)), Ou.exports;
}
var Du = { exports: {} }, p0;
function yC() {
  return p0 || (p0 = 1, (function(e, n) {
    n.__esModule = !0, n.default = function(a) {
      a.registerHelper("log", function() {
        for (var i = [void 0], o = arguments[arguments.length - 1], u = 0; u < arguments.length - 1; u++)
          i.push(arguments[u]);
        var c = 1;
        o.hash.level != null ? c = o.hash.level : o.data && o.data.level != null && (c = o.data.level), i[0] = c, a.log.apply(a, i);
      });
    }, e.exports = n.default;
  })(Du, Du.exports)), Du.exports;
}
var ku = { exports: {} }, m0;
function _C() {
  return m0 || (m0 = 1, (function(e, n) {
    n.__esModule = !0, n.default = function(a) {
      a.registerHelper("lookup", function(i, o, u) {
        return i && u.lookupProperty(i, o);
      });
    }, e.exports = n.default;
  })(ku, ku.exports)), ku.exports;
}
var Mu = { exports: {} }, g0;
function bC() {
  return g0 || (g0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(c) {
      return c && c.__esModule ? c : { default: c };
    }
    var i = xn(), o = cr(), u = a(o);
    n.default = function(c) {
      c.registerHelper("with", function(d, f) {
        if (arguments.length != 2)
          throw new u.default("#with requires exactly one argument");
        i.isFunction(d) && (d = d.call(this));
        var m = f.fn;
        if (i.isEmpty(d))
          return f.inverse(this);
        var g = f.data;
        return f.data && f.ids && (g = i.createFrame(f.data), g.contextPath = i.appendContextPath(f.data.contextPath, f.ids[0])), m(d, {
          data: g,
          blockParams: i.blockParams([d], [g && g.contextPath])
        });
      });
    }, e.exports = n.default;
  })(Mu, Mu.exports)), Mu.exports;
}
var v0;
function S_() {
  if (v0) return Ao;
  v0 = 1, Ao.__esModule = !0, Ao.registerDefaultHelpers = S, Ao.moveHelperToHooks = w;
  function e(T) {
    return T && T.__esModule ? T : { default: T };
  }
  var n = pC(), a = e(n), i = mC(), o = e(i), u = gC(), c = e(u), d = vC(), f = e(d), m = yC(), g = e(m), b = _C(), y = e(b), v = bC(), p = e(v);
  function S(T) {
    a.default(T), o.default(T), c.default(T), f.default(T), g.default(T), y.default(T), p.default(T);
  }
  function w(T, A, D) {
    T.helpers[A] && (T.hooks[A] = T.helpers[A], D || delete T.helpers[A]);
  }
  return Ao;
}
var ju = {}, Ru = { exports: {} }, y0;
function SC() {
  return y0 || (y0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = xn();
    n.default = function(i) {
      i.registerDecorator("inline", function(o, u, c, d) {
        var f = o;
        return u.partials || (u.partials = {}, f = function(m, g) {
          var b = c.partials;
          c.partials = a.extend({}, b, u.partials);
          var y = o(m, g);
          return c.partials = b, y;
        }), u.partials[d.args[0]] = d.fn, f;
      });
    }, e.exports = n.default;
  })(Ru, Ru.exports)), Ru.exports;
}
var _0;
function xC() {
  if (_0) return ju;
  _0 = 1, ju.__esModule = !0, ju.registerDefaultDecorators = i;
  function e(o) {
    return o && o.__esModule ? o : { default: o };
  }
  var n = SC(), a = e(n);
  function i(o) {
    a.default(o);
  }
  return ju;
}
var zu = { exports: {} }, b0;
function x_() {
  return b0 || (b0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = xn(), i = {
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
          for (var d = arguments.length, f = Array(d > 1 ? d - 1 : 0), m = 1; m < d; m++)
            f[m - 1] = arguments[m];
          console[c].apply(console, f);
        }
      }
    };
    n.default = i, e.exports = n.default;
  })(zu, zu.exports)), zu.exports;
}
var ss = {}, Lu = {}, S0;
function wC() {
  if (S0) return Lu;
  S0 = 1, Lu.__esModule = !0, Lu.createNewLookupObject = n;
  var e = xn();
  function n() {
    for (var a = arguments.length, i = Array(a), o = 0; o < a; o++)
      i[o] = arguments[o];
    return e.extend.apply(void 0, [/* @__PURE__ */ Object.create(null)].concat(i));
  }
  return Lu;
}
var x0;
function w_() {
  if (x0) return ss;
  x0 = 1, ss.__esModule = !0, ss.createProtoAccessControl = u, ss.resultIsAllowed = c, ss.resetLoggedProperties = m;
  function e(g) {
    return g && g.__esModule ? g : { default: g };
  }
  var n = wC(), a = x_(), i = e(a), o = /* @__PURE__ */ Object.create(null);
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
    return d(typeof g == "function" ? b.methods : b.properties, y);
  }
  function d(g, b) {
    return g.whitelist[b] !== void 0 ? g.whitelist[b] === !0 : g.defaultValue !== void 0 ? g.defaultValue : (f(b), !1);
  }
  function f(g) {
    o[g] !== !0 && (o[g] = !0, i.default.log("error", 'Handlebars: Access has been denied to resolve the property "' + g + `" because it is not an "own property" of its parent.
You can add a runtime option to disable the check or this warning:
See https://handlebarsjs.com/api-reference/runtime-options.html#options-to-control-prototype-access for details`));
  }
  function m() {
    Object.keys(o).forEach(function(g) {
      delete o[g];
    });
  }
  return ss;
}
var w0;
function Sp() {
  if (w0) return ir;
  w0 = 1, ir.__esModule = !0, ir.HandlebarsEnvironment = p;
  function e(w) {
    return w && w.__esModule ? w : { default: w };
  }
  var n = xn(), a = cr(), i = e(a), o = S_(), u = xC(), c = x_(), d = e(c), f = w_(), m = "4.7.8";
  ir.VERSION = m;
  var g = 8;
  ir.COMPILER_REVISION = g;
  var b = 7;
  ir.LAST_COMPATIBLE_COMPILER_REVISION = b;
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
  ir.REVISION_CHANGES = y;
  var v = "[object Object]";
  function p(w, T, A) {
    this.helpers = w || {}, this.partials = T || {}, this.decorators = A || {}, o.registerDefaultHelpers(this), u.registerDefaultDecorators(this);
  }
  p.prototype = {
    constructor: p,
    logger: d.default,
    log: d.default.log,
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
      f.resetLoggedProperties();
    }
  };
  var S = d.default.log;
  return ir.log = S, ir.createFrame = n.createFrame, ir.logger = d.default, ir;
}
var Iu = { exports: {} }, E0;
function EC() {
  return E0 || (E0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(i) {
      this.string = i;
    }
    a.prototype.toString = a.prototype.toHTML = function() {
      return "" + this.string;
    }, n.default = a, e.exports = n.default;
  })(Iu, Iu.exports)), Iu.exports;
}
var Zr = {}, Pu = {}, C0;
function CC() {
  if (C0) return Pu;
  C0 = 1, Pu.__esModule = !0, Pu.wrapHelper = e;
  function e(n, a) {
    if (typeof n != "function")
      return n;
    var i = function() {
      var u = arguments[arguments.length - 1];
      return arguments[arguments.length - 1] = a(u), n.apply(this, arguments);
    };
    return i;
  }
  return Pu;
}
var A0;
function AC() {
  if (A0) return Zr;
  A0 = 1, Zr.__esModule = !0, Zr.checkRevision = g, Zr.template = b, Zr.wrapProgram = y, Zr.resolvePartial = v, Zr.invokePartial = p, Zr.noop = S;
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
  var a = xn(), i = n(a), o = cr(), u = e(o), c = Sp(), d = S_(), f = CC(), m = w_();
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
    function M(L, q, X) {
      X.hash && (q = i.extend({}, q, X.hash), X.ids && (X.ids[0] = !0)), L = N.VM.resolvePartial.call(this, L, q, X);
      var de = i.extend({}, X, {
        hooks: this.hooks,
        protoAccessControl: this.protoAccessControl
      }), he = N.VM.invokePartial.call(this, L, q, de);
      if (he == null && N.compile && (X.partials[X.name] = N.compile(L, E.compilerOptions, N), he = X.partials[X.name](q, de)), he != null) {
        if (X.indent) {
          for (var pe = he.split(`
`), B = 0, ee = pe.length; B < ee && !(!pe[B] && B + 1 === ee); B++)
            pe[B] = X.indent + pe[B];
          he = pe.join(`
`);
        }
        return he;
      } else
        throw new u.default("The partial " + X.name + " could not be compiled when running in runtime-only mode");
    }
    var P = {
      strict: function(q, X, de) {
        if (!q || !(X in q))
          throw new u.default('"' + X + '" not defined in ' + q, {
            loc: de
          });
        return P.lookupProperty(q, X);
      },
      lookupProperty: function(q, X) {
        var de = q[X];
        if (de == null || Object.prototype.hasOwnProperty.call(q, X) || m.resultIsAllowed(de, P.protoAccessControl, X))
          return de;
      },
      lookup: function(q, X) {
        for (var de = q.length, he = 0; he < de; he++) {
          var pe = q[he] && P.lookupProperty(q[he], X);
          if (pe != null)
            return q[he][X];
        }
      },
      lambda: function(q, X) {
        return typeof q == "function" ? q.call(X) : q;
      },
      escapeExpression: i.escapeExpression,
      invokePartial: M,
      fn: function(q) {
        var X = E[q];
        return X.decorator = E[q + "_d"], X;
      },
      programs: [],
      program: function(q, X, de, he, pe) {
        var B = this.programs[q], ee = this.fn(q);
        return X || pe || he || de ? B = y(this, q, ee, X, de, he, pe) : B || (B = this.programs[q] = y(this, q, ee)), B;
      },
      data: function(q, X) {
        for (; q && X--; )
          q = q._parent;
        return q;
      },
      mergeIfNeeded: function(q, X) {
        var de = q || X;
        return q && X && q !== X && (de = i.extend({}, X, q)), de;
      },
      // An empty object to use as replacement for null-contexts
      nullContext: Object.seal({}),
      noop: N.VM.noop,
      compilerInfo: E.compiler
    };
    function $(L) {
      var q = arguments.length <= 1 || arguments[1] === void 0 ? {} : arguments[1], X = q.data;
      $._setup(q), !q.partial && E.useData && (X = w(L, X));
      var de = void 0, he = E.useBlockParams ? [] : void 0;
      E.useDepths && (q.depths ? de = L != q.depths[0] ? [L].concat(q.depths) : q.depths : de = [L]);
      function pe(B) {
        return "" + E.main(P, B, P.helpers, P.partials, X, he, de);
      }
      return pe = T(E.main, pe, P, q.depths || [], X, he), pe(L, q);
    }
    return $.isTop = !0, $._setup = function(L) {
      if (L.partial)
        P.protoAccessControl = L.protoAccessControl, P.helpers = L.helpers, P.partials = L.partials, P.decorators = L.decorators, P.hooks = L.hooks;
      else {
        var q = i.extend({}, N.helpers, L.helpers);
        A(q, P), P.helpers = q, E.usePartial && (P.partials = P.mergeIfNeeded(L.partials, N.partials)), (E.usePartial || E.useDecorators) && (P.decorators = i.extend({}, N.decorators, L.decorators)), P.hooks = {}, P.protoAccessControl = m.createProtoAccessControl(L);
        var X = L.allowCallsToHelperMissing || k;
        d.moveHelperToHooks(P, "helperMissing", X), d.moveHelperToHooks(P, "blockHelperMissing", X);
      }
    }, $._child = function(L, q, X, de) {
      if (E.useBlockParams && !X)
        throw new u.default("must pass block params");
      if (E.useDepths && !de)
        throw new u.default("must pass parent depths");
      return y(P, L, E[L], q, 0, X, de);
    }, $;
  }
  function y(E, N, k, M, P, $, L) {
    function q(X) {
      var de = arguments.length <= 1 || arguments[1] === void 0 ? {} : arguments[1], he = L;
      return L && X != L[0] && !(X === E.nullContext && L[0] === null) && (he = [X].concat(L)), k(E, X, E.helpers, E.partials, de.data || M, $ && [de.blockParams].concat($), he);
    }
    return q = T(k, q, E, L, M, $), q.program = N, q.depth = L ? L.length : 0, q.blockParams = P || 0, q;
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
      var $ = k.fn;
      P = k.data["partial-block"] = function(q) {
        var X = arguments.length <= 1 || arguments[1] === void 0 ? {} : arguments[1];
        return X.data = c.createFrame(X.data), X.data["partial-block"] = M, $(q, X);
      }, $.partials && (k.partials = i.extend({}, k.partials, $.partials));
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
  function T(E, N, k, M, P, $) {
    if (E.decorator) {
      var L = {};
      N = E.decorator(N, L, k, M && M[0], P, $, M), i.extend(N, L);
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
    return f.wrapHelper(E, function(M) {
      return i.extend({ lookupProperty: k }, M);
    });
  }
  return Zr;
}
var Bu = { exports: {} }, N0;
function E_() {
  return N0 || (N0 = 1, (function(e, n) {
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
  })(Bu, Bu.exports)), Bu.exports;
}
var T0;
function NC() {
  return T0 || (T0 = 1, (function(e, n) {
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
    var o = Sp(), u = i(o), c = EC(), d = a(c), f = cr(), m = a(f), g = xn(), b = i(g), y = AC(), v = i(y), p = E_(), S = a(p);
    function w() {
      var A = new u.HandlebarsEnvironment();
      return b.extend(A, u), A.SafeString = d.default, A.Exception = m.default, A.Utils = b, A.escapeExpression = b.escapeExpression, A.VM = v, A.template = function(D) {
        return v.template(D, A);
      }, A;
    }
    var T = w();
    T.create = w, S.default(T), T.default = T, n.default = T, e.exports = n.default;
  })(Eu, Eu.exports)), Eu.exports;
}
var Uu = { exports: {} }, O0;
function C_() {
  return O0 || (O0 = 1, (function(e, n) {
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
  })(Uu, Uu.exports)), Uu.exports;
}
var os = {}, Fu = { exports: {} }, D0;
function TC() {
  return D0 || (D0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = (function() {
      var i = {
        trace: function() {
        },
        yy: {},
        symbols_: { error: 2, root: 3, program: 4, EOF: 5, program_repetition0: 6, statement: 7, mustache: 8, block: 9, rawBlock: 10, partial: 11, partialBlock: 12, content: 13, COMMENT: 14, CONTENT: 15, openRawBlock: 16, rawBlock_repetition0: 17, END_RAW_BLOCK: 18, OPEN_RAW_BLOCK: 19, helperName: 20, openRawBlock_repetition0: 21, openRawBlock_option0: 22, CLOSE_RAW_BLOCK: 23, openBlock: 24, block_option0: 25, closeBlock: 26, openInverse: 27, block_option1: 28, OPEN_BLOCK: 29, openBlock_repetition0: 30, openBlock_option0: 31, openBlock_option1: 32, CLOSE: 33, OPEN_INVERSE: 34, openInverse_repetition0: 35, openInverse_option0: 36, openInverse_option1: 37, openInverseChain: 38, OPEN_INVERSE_CHAIN: 39, openInverseChain_repetition0: 40, openInverseChain_option0: 41, openInverseChain_option1: 42, inverseAndProgram: 43, INVERSE: 44, inverseChain: 45, inverseChain_option0: 46, OPEN_ENDBLOCK: 47, OPEN: 48, mustache_repetition0: 49, mustache_option0: 50, OPEN_UNESCAPED: 51, mustache_repetition1: 52, mustache_option1: 53, CLOSE_UNESCAPED: 54, OPEN_PARTIAL: 55, partialName: 56, partial_repetition0: 57, partial_option0: 58, openPartialBlock: 59, OPEN_PARTIAL_BLOCK: 60, openPartialBlock_repetition0: 61, openPartialBlock_option0: 62, param: 63, sexpr: 64, OPEN_SEXPR: 65, sexpr_repetition0: 66, sexpr_option0: 67, CLOSE_SEXPR: 68, hash: 69, hash_repetition_plus0: 70, hashSegment: 71, ID: 72, EQUALS: 73, blockParams: 74, OPEN_BLOCK_PARAMS: 75, blockParams_repetition_plus0: 76, CLOSE_BLOCK_PARAMS: 77, path: 78, dataName: 79, STRING: 80, NUMBER: 81, BOOLEAN: 82, UNDEFINED: 83, NULL: 84, DATA: 85, pathSegments: 86, SEP: 87, $accept: 0, $end: 1 },
        terminals_: { 2: "error", 5: "EOF", 14: "COMMENT", 15: "CONTENT", 18: "END_RAW_BLOCK", 19: "OPEN_RAW_BLOCK", 23: "CLOSE_RAW_BLOCK", 29: "OPEN_BLOCK", 33: "CLOSE", 34: "OPEN_INVERSE", 39: "OPEN_INVERSE_CHAIN", 44: "INVERSE", 47: "OPEN_ENDBLOCK", 48: "OPEN", 51: "OPEN_UNESCAPED", 54: "CLOSE_UNESCAPED", 55: "OPEN_PARTIAL", 60: "OPEN_PARTIAL_BLOCK", 65: "OPEN_SEXPR", 68: "CLOSE_SEXPR", 72: "ID", 73: "EQUALS", 75: "OPEN_BLOCK_PARAMS", 77: "CLOSE_BLOCK_PARAMS", 80: "STRING", 81: "NUMBER", 82: "BOOLEAN", 83: "UNDEFINED", 84: "NULL", 85: "DATA", 87: "SEP" },
        productions_: [0, [3, 2], [4, 1], [7, 1], [7, 1], [7, 1], [7, 1], [7, 1], [7, 1], [7, 1], [13, 1], [10, 3], [16, 5], [9, 4], [9, 4], [24, 6], [27, 6], [38, 6], [43, 2], [45, 3], [45, 1], [26, 3], [8, 5], [8, 5], [11, 5], [12, 3], [59, 5], [63, 1], [63, 1], [64, 5], [69, 1], [71, 3], [74, 3], [20, 1], [20, 1], [20, 1], [20, 1], [20, 1], [20, 1], [20, 1], [56, 1], [56, 1], [79, 2], [78, 1], [86, 3], [86, 1], [6, 0], [6, 2], [17, 0], [17, 2], [21, 0], [21, 2], [22, 0], [22, 1], [25, 0], [25, 1], [28, 0], [28, 1], [30, 0], [30, 2], [31, 0], [31, 1], [32, 0], [32, 1], [35, 0], [35, 2], [36, 0], [36, 1], [37, 0], [37, 1], [40, 0], [40, 2], [41, 0], [41, 1], [42, 0], [42, 1], [46, 0], [46, 1], [49, 0], [49, 2], [50, 0], [50, 1], [52, 0], [52, 2], [53, 0], [53, 1], [57, 0], [57, 2], [58, 0], [58, 1], [61, 0], [61, 2], [62, 0], [62, 1], [66, 0], [66, 2], [67, 0], [67, 1], [70, 1], [70, 2], [76, 1], [76, 2]],
        performAction: function(d, f, m, g, b, y, v) {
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
        parseError: function(d, f) {
          throw new Error(d);
        },
        parse: function(d) {
          var f = this, m = [0], g = [null], b = [], y = this.table, v = "", p = 0, S = 0;
          this.lexer.setInput(d), this.lexer.yy = this.yy, this.yy.lexer = this.lexer, this.yy.parser = this, typeof this.lexer.yylloc > "u" && (this.lexer.yylloc = {});
          var w = this.lexer.yylloc;
          b.push(w);
          var T = this.lexer.options && this.lexer.options.ranges;
          typeof this.yy.parseError == "function" && (this.parseError = this.yy.parseError);
          function A() {
            var de;
            return de = f.lexer.lex() || 1, typeof de != "number" && (de = f.symbols_[de] || de), de;
          }
          for (var D, E, N, k, M = {}, P, $, L, q; ; ) {
            if (E = m[m.length - 1], this.defaultActions[E] ? N = this.defaultActions[E] : ((D === null || typeof D > "u") && (D = A()), N = y[E] && y[E][D]), typeof N > "u" || !N.length || !N[0]) {
              var X = "";
              {
                q = [];
                for (P in y[E]) this.terminals_[P] && P > 2 && q.push("'" + this.terminals_[P] + "'");
                this.lexer.showPosition ? X = "Parse error on line " + (p + 1) + `:
` + this.lexer.showPosition() + `
Expecting ` + q.join(", ") + ", got '" + (this.terminals_[D] || D) + "'" : X = "Parse error on line " + (p + 1) + ": Unexpected " + (D == 1 ? "end of input" : "'" + (this.terminals_[D] || D) + "'"), this.parseError(X, { text: this.lexer.match, token: this.terminals_[D] || D, line: this.lexer.yylineno, loc: w, expected: q });
              }
            }
            if (N[0] instanceof Array && N.length > 1)
              throw new Error("Parse Error: multiple actions possible at state: " + E + ", token: " + D);
            switch (N[0]) {
              case 1:
                m.push(D), g.push(this.lexer.yytext), b.push(this.lexer.yylloc), m.push(N[1]), D = null, S = this.lexer.yyleng, v = this.lexer.yytext, p = this.lexer.yylineno, w = this.lexer.yylloc;
                break;
              case 2:
                if ($ = this.productions_[N[1]][1], M.$ = g[g.length - $], M._$ = { first_line: b[b.length - ($ || 1)].first_line, last_line: b[b.length - 1].last_line, first_column: b[b.length - ($ || 1)].first_column, last_column: b[b.length - 1].last_column }, T && (M._$.range = [b[b.length - ($ || 1)].range[0], b[b.length - 1].range[1]]), k = this.performAction.call(M, v, S, p, this.yy, N[1], g, b), typeof k < "u")
                  return k;
                $ && (m = m.slice(0, -1 * $ * 2), g = g.slice(0, -1 * $), b = b.slice(0, -1 * $)), m.push(this.productions_[N[1]][0]), g.push(M.$), b.push(M._$), L = y[m[m.length - 2]][m[m.length - 1]], m.push(L);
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
          parseError: function(f, m) {
            if (this.yy.parser)
              this.yy.parser.parseError(f, m);
            else
              throw new Error(f);
          },
          setInput: function(f) {
            return this._input = f, this._more = this._less = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = { first_line: 1, first_column: 0, last_line: 1, last_column: 0 }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
          },
          input: function() {
            var f = this._input[0];
            this.yytext += f, this.yyleng++, this.offset++, this.match += f, this.matched += f;
            var m = f.match(/(?:\r\n?|\n).*/g);
            return m ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), f;
          },
          unput: function(f) {
            var m = f.length, g = f.split(/(?:\r\n?|\n)/g);
            this._input = f + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - m - 1), this.offset -= m;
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
          less: function(f) {
            this.unput(this.match.slice(f));
          },
          pastInput: function() {
            var f = this.matched.substr(0, this.matched.length - this.match.length);
            return (f.length > 20 ? "..." : "") + f.substr(-20).replace(/\n/g, "");
          },
          upcomingInput: function() {
            var f = this.match;
            return f.length < 20 && (f += this._input.substr(0, 20 - f.length)), (f.substr(0, 20) + (f.length > 20 ? "..." : "")).replace(/\n/g, "");
          },
          showPosition: function() {
            var f = this.pastInput(), m = new Array(f.length + 1).join("-");
            return f + this.upcomingInput() + `
` + m + "^";
          },
          next: function() {
            if (this.done)
              return this.EOF;
            this._input || (this.done = !0);
            var f, m, g, b, y;
            this._more || (this.yytext = "", this.match = "");
            for (var v = this._currentRules(), p = 0; p < v.length && (g = this._input.match(this.rules[v[p]]), !(g && (!m || g[0].length > m[0].length) && (m = g, b = p, !this.options.flex))); p++)
              ;
            return m ? (y = m[0].match(/(?:\r\n?|\n).*/g), y && (this.yylineno += y.length), this.yylloc = {
              first_line: this.yylloc.last_line,
              last_line: this.yylineno + 1,
              first_column: this.yylloc.last_column,
              last_column: y ? y[y.length - 1].length - y[y.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + m[0].length
            }, this.yytext += m[0], this.match += m[0], this.matches = m, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._input = this._input.slice(m[0].length), this.matched += m[0], f = this.performAction.call(this, this.yy, this, v[b], this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), f || void 0) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), { text: "", token: null, line: this.yylineno });
          },
          lex: function() {
            var f = this.next();
            return typeof f < "u" ? f : this.lex();
          },
          begin: function(f) {
            this.conditionStack.push(f);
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
          pushState: function(f) {
            this.begin(f);
          }
        };
        return c.options = {}, c.performAction = function(f, m, g, b) {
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
  })(Fu, Fu.exports)), Fu.exports;
}
var Hu = { exports: {} }, qu = { exports: {} }, k0;
function A_() {
  return k0 || (k0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(m) {
      return m && m.__esModule ? m : { default: m };
    }
    var i = cr(), o = a(i);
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
      BlockStatement: d,
      DecoratorBlock: d,
      PartialStatement: f,
      PartialBlockStatement: function(g) {
        f.call(this, g), this.acceptKey(g, "program");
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
    function d(m) {
      c.call(this, m), this.acceptKey(m, "program"), this.acceptKey(m, "inverse");
    }
    function f(m) {
      this.acceptRequired(m, "name"), this.acceptArray(m.params), this.acceptKey(m, "hash");
    }
    n.default = u, e.exports = n.default;
  })(qu, qu.exports)), qu.exports;
}
var M0;
function OC() {
  return M0 || (M0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(g) {
      return g && g.__esModule ? g : { default: g };
    }
    var i = A_(), o = a(i);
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
          var A = c(v, p, y), D = d(v, p, y), E = T.openStandalone && A, N = T.closeStandalone && D, k = T.inlineStandalone && A && D;
          T.close && f(v, p, !0), T.open && m(v, p, !0), b && k && (f(v, p), m(v, p) && w.type === "PartialStatement" && (w.indent = /([ \t]+$)/.exec(v[p - 1].original)[1])), b && E && (f((w.program || w.inverse).body), m(v, p)), b && N && (f(v, p), m((w.inverse || w.program).body));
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
        openStandalone: d(b.body),
        closeStandalone: c((v || b).body)
      };
      if (g.openStrip.close && f(b.body, null, !0), y) {
        var w = g.inverseStrip;
        w.open && m(b.body, null, !0), w.close && f(v.body, null, !0), g.closeStrip.open && m(p.body, null, !0), !this.options.ignoreStandalone && c(b.body) && d(v.body) && (m(b.body), f(v.body));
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
    function d(g, b, y) {
      b === void 0 && (b = -1);
      var v = g[b + 1], p = g[b + 2];
      if (!v)
        return y;
      if (v.type === "ContentStatement")
        return (p || !y ? /^\s*?\r?\n/ : /^\s*?(\r?\n|$)/).test(v.original);
    }
    function f(g, b, y) {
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
  })(Hu, Hu.exports)), Hu.exports;
}
var kn = {}, j0;
function DC() {
  if (j0) return kn;
  j0 = 1, kn.__esModule = !0, kn.SourceLocation = o, kn.id = u, kn.stripFlags = c, kn.stripComment = d, kn.preparePath = f, kn.prepareMustache = m, kn.prepareRawBlock = g, kn.prepareBlock = b, kn.prepareProgram = y, kn.preparePartialBlock = v;
  function e(p) {
    return p && p.__esModule ? p : { default: p };
  }
  var n = cr(), a = e(n);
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
  function d(p) {
    return p.replace(/^\{\{~?!-?-?/, "").replace(/-?-?~?\}\}$/, "");
  }
  function f(p, S, w) {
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
  return kn;
}
var R0;
function kC() {
  if (R0) return os;
  R0 = 1, os.__esModule = !0, os.parseWithoutProcessing = g, os.parse = b;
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
  var a = TC(), i = n(a), o = OC(), u = n(o), c = DC(), d = e(c), f = xn();
  os.parser = i.default;
  var m = {};
  f.extend(m, d);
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
  return os;
}
var ls = {}, z0;
function MC() {
  if (z0) return ls;
  z0 = 1, ls.__esModule = !0, ls.Compiler = d, ls.precompile = f, ls.compile = m;
  function e(y) {
    return y && y.__esModule ? y : { default: y };
  }
  var n = cr(), a = e(n), i = xn(), o = C_(), u = e(o), c = [].slice;
  function d() {
  }
  d.prototype = {
    compiler: d,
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
  function f(y, v, p) {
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
  return ls;
}
var Zu = { exports: {} }, Gu = { exports: {} }, No = {}, uh = {}, Vu = {}, Yu = {}, L0;
function jC() {
  if (L0) return Yu;
  L0 = 1;
  var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
  return Yu.encode = function(n) {
    if (0 <= n && n < e.length)
      return e[n];
    throw new TypeError("Must be between 0 and 63: " + n);
  }, Yu.decode = function(n) {
    var a = 65, i = 90, o = 97, u = 122, c = 48, d = 57, f = 43, m = 47, g = 26, b = 52;
    return a <= n && n <= i ? n - a : o <= n && n <= u ? n - o + g : c <= n && n <= d ? n - c + b : n == f ? 62 : n == m ? 63 : -1;
  }, Yu;
}
var I0;
function N_() {
  if (I0) return Vu;
  I0 = 1;
  var e = jC(), n = 5, a = 1 << n, i = a - 1, o = a;
  function u(d) {
    return d < 0 ? (-d << 1) + 1 : (d << 1) + 0;
  }
  function c(d) {
    var f = (d & 1) === 1, m = d >> 1;
    return f ? -m : m;
  }
  return Vu.encode = function(f) {
    var m = "", g, b = u(f);
    do
      g = b & i, b >>>= n, b > 0 && (g |= o), m += e.encode(g);
    while (b > 0);
    return m;
  }, Vu.decode = function(f, m, g) {
    var b = f.length, y = 0, v = 0, p, S;
    do {
      if (m >= b)
        throw new Error("Expected more digits in base 64 VLQ value.");
      if (S = e.decode(f.charCodeAt(m++)), S === -1)
        throw new Error("Invalid base64 digit: " + f.charAt(m - 1));
      p = !!(S & o), S &= i, y = y + (S << v), v += n;
    } while (p);
    g.value = c(y), g.rest = m;
  }, Vu;
}
var ch = {}, P0;
function el() {
  return P0 || (P0 = 1, (function(e) {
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
      for (var M = e.isAbsolute(N), P = N.split(/\/+/), $, L = 0, q = P.length - 1; q >= 0; q--)
        $ = P[q], $ === "." ? P.splice(q, 1) : $ === ".." ? L++ : L > 0 && ($ === "" ? (P.splice(q + 1, L), L = 0) : (P.splice(q, 2), L--));
      return N = P.join("/"), N === "" && (N = M ? "/" : "."), k ? (k.path = N, u(k)) : N;
    }
    e.normalize = c;
    function d(E, N) {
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
    e.join = d, e.isAbsolute = function(E) {
      return E.charAt(0) === "/" || a.test(E);
    };
    function f(E, N) {
      E === "" && (E = "."), E = E.replace(/\/$/, "");
      for (var k = 0; N.indexOf(E + "/") !== 0; ) {
        var M = E.lastIndexOf("/");
        if (M < 0 || (E = E.slice(0, M), E.match(/^([^\/]+:\/)?\/*$/)))
          return N;
        ++k;
      }
      return Array(k + 1).join("../") + N.substr(E.length + 1);
    }
    e.relative = f;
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
        N = d(u(M), N);
      }
      return c(N);
    }
    e.computeSourceURL = D;
  })(ch)), ch;
}
var fh = {}, B0;
function T_() {
  if (B0) return fh;
  B0 = 1;
  var e = el(), n = Object.prototype.hasOwnProperty, a = typeof Map < "u";
  function i() {
    this._array = [], this._set = a ? /* @__PURE__ */ new Map() : /* @__PURE__ */ Object.create(null);
  }
  return i.fromArray = function(u, c) {
    for (var d = new i(), f = 0, m = u.length; f < m; f++)
      d.add(u[f], c);
    return d;
  }, i.prototype.size = function() {
    return a ? this._set.size : Object.getOwnPropertyNames(this._set).length;
  }, i.prototype.add = function(u, c) {
    var d = a ? u : e.toSetString(u), f = a ? this.has(u) : n.call(this._set, d), m = this._array.length;
    (!f || c) && this._array.push(u), f || (a ? this._set.set(u, m) : this._set[d] = m);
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
      var d = e.toSetString(u);
      if (n.call(this._set, d))
        return this._set[d];
    }
    throw new Error('"' + u + '" is not in the set.');
  }, i.prototype.at = function(u) {
    if (u >= 0 && u < this._array.length)
      return this._array[u];
    throw new Error("No element indexed by " + u);
  }, i.prototype.toArray = function() {
    return this._array.slice();
  }, fh.ArraySet = i, fh;
}
var dh = {}, U0;
function RC() {
  if (U0) return dh;
  U0 = 1;
  var e = el();
  function n(i, o) {
    var u = i.generatedLine, c = o.generatedLine, d = i.generatedColumn, f = o.generatedColumn;
    return c > u || c == u && f >= d || e.compareByGeneratedPositionsInflated(i, o) <= 0;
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
  }, dh.MappingList = a, dh;
}
var F0;
function O_() {
  if (F0) return uh;
  F0 = 1;
  var e = N_(), n = el(), a = T_().ArraySet, i = RC().MappingList;
  function o(u) {
    u || (u = {}), this._file = n.getArg(u, "file", null), this._sourceRoot = n.getArg(u, "sourceRoot", null), this._skipValidation = n.getArg(u, "skipValidation", !1), this._sources = new a(), this._names = new a(), this._mappings = new i(), this._sourcesContents = null;
  }
  return o.prototype._version = 3, o.fromSourceMap = function(c) {
    var d = c.sourceRoot, f = new o({
      file: c.file,
      sourceRoot: d
    });
    return c.eachMapping(function(m) {
      var g = {
        generated: {
          line: m.generatedLine,
          column: m.generatedColumn
        }
      };
      m.source != null && (g.source = m.source, d != null && (g.source = n.relative(d, g.source)), g.original = {
        line: m.originalLine,
        column: m.originalColumn
      }, m.name != null && (g.name = m.name)), f.addMapping(g);
    }), c.sources.forEach(function(m) {
      var g = m;
      d !== null && (g = n.relative(d, m)), f._sources.has(g) || f._sources.add(g);
      var b = c.sourceContentFor(m);
      b != null && f.setSourceContent(m, b);
    }), f;
  }, o.prototype.addMapping = function(c) {
    var d = n.getArg(c, "generated"), f = n.getArg(c, "original", null), m = n.getArg(c, "source", null), g = n.getArg(c, "name", null);
    this._skipValidation || this._validateMapping(d, f, m, g), m != null && (m = String(m), this._sources.has(m) || this._sources.add(m)), g != null && (g = String(g), this._names.has(g) || this._names.add(g)), this._mappings.add({
      generatedLine: d.line,
      generatedColumn: d.column,
      originalLine: f != null && f.line,
      originalColumn: f != null && f.column,
      source: m,
      name: g
    });
  }, o.prototype.setSourceContent = function(c, d) {
    var f = c;
    this._sourceRoot != null && (f = n.relative(this._sourceRoot, f)), d != null ? (this._sourcesContents || (this._sourcesContents = /* @__PURE__ */ Object.create(null)), this._sourcesContents[n.toSetString(f)] = d) : this._sourcesContents && (delete this._sourcesContents[n.toSetString(f)], Object.keys(this._sourcesContents).length === 0 && (this._sourcesContents = null));
  }, o.prototype.applySourceMap = function(c, d, f) {
    var m = d;
    if (d == null) {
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
        p.source != null && (v.source = p.source, f != null && (v.source = n.join(f, v.source)), g != null && (v.source = n.relative(g, v.source)), v.originalLine = p.line, v.originalColumn = p.column, p.name != null && (v.name = p.name));
      }
      var S = v.source;
      S != null && !b.has(S) && b.add(S);
      var w = v.name;
      w != null && !y.has(w) && y.add(w);
    }, this), this._sources = b, this._names = y, c.sources.forEach(function(v) {
      var p = c.sourceContentFor(v);
      p != null && (f != null && (v = n.join(f, v)), g != null && (v = n.relative(g, v)), this.setSourceContent(v, p));
    }, this);
  }, o.prototype._validateMapping = function(c, d, f, m) {
    if (d && typeof d.line != "number" && typeof d.column != "number")
      throw new Error(
        "original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values."
      );
    if (!(c && "line" in c && "column" in c && c.line > 0 && c.column >= 0 && !d && !f && !m)) {
      if (c && "line" in c && "column" in c && d && "line" in d && "column" in d && c.line > 0 && c.column >= 0 && d.line > 0 && d.column >= 0 && f)
        return;
      throw new Error("Invalid mapping: " + JSON.stringify({
        generated: c,
        source: f,
        original: d,
        name: m
      }));
    }
  }, o.prototype._serializeMappings = function() {
    for (var c = 0, d = 1, f = 0, m = 0, g = 0, b = 0, y = "", v, p, S, w, T = this._mappings.toArray(), A = 0, D = T.length; A < D; A++) {
      if (p = T[A], v = "", p.generatedLine !== d)
        for (c = 0; p.generatedLine !== d; )
          v += ";", d++;
      else if (A > 0) {
        if (!n.compareByGeneratedPositionsInflated(p, T[A - 1]))
          continue;
        v += ",";
      }
      v += e.encode(p.generatedColumn - c), c = p.generatedColumn, p.source != null && (w = this._sources.indexOf(p.source), v += e.encode(w - b), b = w, v += e.encode(p.originalLine - 1 - m), m = p.originalLine - 1, v += e.encode(p.originalColumn - f), f = p.originalColumn, p.name != null && (S = this._names.indexOf(p.name), v += e.encode(S - g), g = S)), y += v;
    }
    return y;
  }, o.prototype._generateSourcesContent = function(c, d) {
    return c.map(function(f) {
      if (!this._sourcesContents)
        return null;
      d != null && (f = n.relative(d, f));
      var m = n.toSetString(f);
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
  }, uh.SourceMapGenerator = o, uh;
}
var To = {}, hh = {}, H0;
function zC() {
  return H0 || (H0 = 1, (function(e) {
    e.GREATEST_LOWER_BOUND = 1, e.LEAST_UPPER_BOUND = 2;
    function n(a, i, o, u, c, d) {
      var f = Math.floor((i - a) / 2) + a, m = c(o, u[f], !0);
      return m === 0 ? f : m > 0 ? i - f > 1 ? n(f, i, o, u, c, d) : d == e.LEAST_UPPER_BOUND ? i < u.length ? i : -1 : f : f - a > 1 ? n(a, f, o, u, c, d) : d == e.LEAST_UPPER_BOUND ? f : a < 0 ? -1 : a;
    }
    e.search = function(i, o, u, c) {
      if (o.length === 0)
        return -1;
      var d = n(
        -1,
        o.length,
        i,
        o,
        u,
        c || e.GREATEST_LOWER_BOUND
      );
      if (d < 0)
        return -1;
      for (; d - 1 >= 0 && u(o[d], o[d - 1], !0) === 0; )
        --d;
      return d;
    };
  })(hh)), hh;
}
var ph = {}, q0;
function LC() {
  if (q0) return ph;
  q0 = 1;
  function e(i, o, u) {
    var c = i[o];
    i[o] = i[u], i[u] = c;
  }
  function n(i, o) {
    return Math.round(i + Math.random() * (o - i));
  }
  function a(i, o, u, c) {
    if (u < c) {
      var d = n(u, c), f = u - 1;
      e(i, d, c);
      for (var m = i[c], g = u; g < c; g++)
        o(i[g], m) <= 0 && (f += 1, e(i, f, g));
      e(i, f + 1, g);
      var b = f + 1;
      a(i, o, u, b - 1), a(i, o, b + 1, c);
    }
  }
  return ph.quickSort = function(i, o) {
    a(i, o, 0, i.length - 1);
  }, ph;
}
var Z0;
function IC() {
  if (Z0) return To;
  Z0 = 1;
  var e = el(), n = zC(), a = T_().ArraySet, i = N_(), o = LC().quickSort;
  function u(m, g) {
    var b = m;
    return typeof m == "string" && (b = e.parseSourceMapInput(m)), b.sections != null ? new f(b, g) : new c(b, g);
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
      var E = S[A], N = new d();
      N.generatedLine = E.generatedLine, N.generatedColumn = E.generatedColumn, E.source && (N.source = p.indexOf(E.source), N.originalLine = E.originalLine, N.originalColumn = E.originalColumn, E.name && (N.name = v.indexOf(E.name)), T.push(N)), w.push(N);
    }
    return o(y.__originalMappings, e.compareByOriginalPositions), y;
  }, c.prototype._version = 3, Object.defineProperty(c.prototype, "sources", {
    get: function() {
      return this._absoluteSources.slice();
    }
  });
  function d() {
    this.generatedLine = 0, this.generatedColumn = 0, this.source = null, this.originalLine = null, this.originalColumn = null, this.name = null;
  }
  c.prototype._parseMappings = function(g, b) {
    for (var y = 1, v = 0, p = 0, S = 0, w = 0, T = 0, A = g.length, D = 0, E = {}, N = {}, k = [], M = [], P, $, L, q, X; D < A; )
      if (g.charAt(D) === ";")
        y++, D++, v = 0;
      else if (g.charAt(D) === ",")
        D++;
      else {
        for (P = new d(), P.generatedLine = y, q = D; q < A && !this._charIsMappingSeparator(g, q); q++)
          ;
        if ($ = g.slice(D, q), L = E[$], L)
          D += $.length;
        else {
          for (L = []; D < q; )
            i.decode(g, D, N), X = N.value, D = N.rest, L.push(X);
          if (L.length === 2)
            throw new Error("Found a source, but no line and column");
          if (L.length === 3)
            throw new Error("Found a source and line, but no column");
          E[$] = L;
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
  function f(m, g) {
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
  return f.prototype = Object.create(u.prototype), f.prototype.constructor = u, f.prototype._version = 3, Object.defineProperty(f.prototype, "sources", {
    get: function() {
      for (var m = [], g = 0; g < this._sections.length; g++)
        for (var b = 0; b < this._sections[g].consumer.sources.length; b++)
          m.push(this._sections[g].consumer.sources[b]);
      return m;
    }
  }), f.prototype.originalPositionFor = function(g) {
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
  }, f.prototype.hasContentsOfAllSources = function() {
    return this._sections.every(function(g) {
      return g.consumer.hasContentsOfAllSources();
    });
  }, f.prototype.sourceContentFor = function(g, b) {
    for (var y = 0; y < this._sections.length; y++) {
      var v = this._sections[y], p = v.consumer.sourceContentFor(g, !0);
      if (p)
        return p;
    }
    if (b)
      return null;
    throw new Error('"' + g + '" is not in the SourceMap.');
  }, f.prototype.generatedPositionFor = function(g) {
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
  }, f.prototype._parseMappings = function(g, b) {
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
  }, To.IndexedSourceMapConsumer = f, To;
}
var mh = {}, G0;
function PC() {
  if (G0) return mh;
  G0 = 1;
  var e = O_().SourceMapGenerator, n = el(), a = /(\r?\n)/, i = 10, o = "$$$isSourceNode$$$";
  function u(c, d, f, m, g) {
    this.children = [], this.sourceContents = {}, this.line = c ?? null, this.column = d ?? null, this.source = f ?? null, this.name = g ?? null, this[o] = !0, m != null && this.add(m);
  }
  return u.fromStringWithSourceMap = function(d, f, m) {
    var g = new u(), b = d.split(a), y = 0, v = function() {
      var A = E(), D = E() || "";
      return A + D;
      function E() {
        return y < b.length ? b[y++] : void 0;
      }
    }, p = 1, S = 0, w = null;
    return f.eachMapping(function(A) {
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
    }, this), y < b.length && (w && T(w, v()), g.add(b.splice(y).join(""))), f.sources.forEach(function(A) {
      var D = f.sourceContentFor(A);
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
  }, u.prototype.add = function(d) {
    if (Array.isArray(d))
      d.forEach(function(f) {
        this.add(f);
      }, this);
    else if (d[o] || typeof d == "string")
      d && this.children.push(d);
    else
      throw new TypeError(
        "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + d
      );
    return this;
  }, u.prototype.prepend = function(d) {
    if (Array.isArray(d))
      for (var f = d.length - 1; f >= 0; f--)
        this.prepend(d[f]);
    else if (d[o] || typeof d == "string")
      this.children.unshift(d);
    else
      throw new TypeError(
        "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + d
      );
    return this;
  }, u.prototype.walk = function(d) {
    for (var f, m = 0, g = this.children.length; m < g; m++)
      f = this.children[m], f[o] ? f.walk(d) : f !== "" && d(f, {
        source: this.source,
        line: this.line,
        column: this.column,
        name: this.name
      });
  }, u.prototype.join = function(d) {
    var f, m, g = this.children.length;
    if (g > 0) {
      for (f = [], m = 0; m < g - 1; m++)
        f.push(this.children[m]), f.push(d);
      f.push(this.children[m]), this.children = f;
    }
    return this;
  }, u.prototype.replaceRight = function(d, f) {
    var m = this.children[this.children.length - 1];
    return m[o] ? m.replaceRight(d, f) : typeof m == "string" ? this.children[this.children.length - 1] = m.replace(d, f) : this.children.push("".replace(d, f)), this;
  }, u.prototype.setSourceContent = function(d, f) {
    this.sourceContents[n.toSetString(d)] = f;
  }, u.prototype.walkSourceContents = function(d) {
    for (var f = 0, m = this.children.length; f < m; f++)
      this.children[f][o] && this.children[f].walkSourceContents(d);
    for (var g = Object.keys(this.sourceContents), f = 0, m = g.length; f < m; f++)
      d(n.fromSetString(g[f]), this.sourceContents[g[f]]);
  }, u.prototype.toString = function() {
    var d = "";
    return this.walk(function(f) {
      d += f;
    }), d;
  }, u.prototype.toStringWithSourceMap = function(d) {
    var f = {
      code: "",
      line: 1,
      column: 0
    }, m = new e(d), g = !1, b = null, y = null, v = null, p = null;
    return this.walk(function(S, w) {
      f.code += S, w.source !== null && w.line !== null && w.column !== null ? ((b !== w.source || y !== w.line || v !== w.column || p !== w.name) && m.addMapping({
        source: w.source,
        original: {
          line: w.line,
          column: w.column
        },
        generated: {
          line: f.line,
          column: f.column
        },
        name: w.name
      }), b = w.source, y = w.line, v = w.column, p = w.name, g = !0) : g && (m.addMapping({
        generated: {
          line: f.line,
          column: f.column
        }
      }), b = null, g = !1);
      for (var T = 0, A = S.length; T < A; T++)
        S.charCodeAt(T) === i ? (f.line++, f.column = 0, T + 1 === A ? (b = null, g = !1) : g && m.addMapping({
          source: w.source,
          original: {
            line: w.line,
            column: w.column
          },
          generated: {
            line: f.line,
            column: f.column
          },
          name: w.name
        })) : f.column++;
    }), this.walkSourceContents(function(S, w) {
      m.setSourceContent(S, w);
    }), { code: f.code, map: m };
  }, mh.SourceNode = u, mh;
}
var V0;
function BC() {
  return V0 || (V0 = 1, No.SourceMapGenerator = O_().SourceMapGenerator, No.SourceMapConsumer = IC().SourceMapConsumer, No.SourceNode = PC().SourceNode), No;
}
var Y0;
function UC() {
  return Y0 || (Y0 = 1, (function(e, n) {
    n.__esModule = !0;
    var a = xn(), i = void 0;
    try {
      var o = BC();
      i = o.SourceNode;
    } catch {
    }
    i || (i = function(d, f, m, g) {
      this.src = "", g && this.add(g);
    }, i.prototype = {
      add: function(f) {
        a.isArray(f) && (f = f.join("")), this.src += f;
      },
      prepend: function(f) {
        a.isArray(f) && (f = f.join("")), this.src = f + this.src;
      },
      toStringWithSourceMap: function() {
        return { code: this.toString() };
      },
      toString: function() {
        return this.src;
      }
    });
    function u(d, f, m) {
      if (a.isArray(d)) {
        for (var g = [], b = 0, y = d.length; b < y; b++)
          g.push(f.wrap(d[b], m));
        return g;
      } else if (typeof d == "boolean" || typeof d == "number")
        return d + "";
      return d;
    }
    function c(d) {
      this.srcFile = d, this.source = [];
    }
    c.prototype = {
      isEmpty: function() {
        return !this.source.length;
      },
      prepend: function(f, m) {
        this.source.unshift(this.wrap(f, m));
      },
      push: function(f, m) {
        this.source.push(this.wrap(f, m));
      },
      merge: function() {
        var f = this.empty();
        return this.each(function(m) {
          f.add(["  ", m, `
`]);
        }), f;
      },
      each: function(f) {
        for (var m = 0, g = this.source.length; m < g; m++)
          f(this.source[m]);
      },
      empty: function() {
        var f = this.currentLocation || { start: {} };
        return new i(f.start.line, f.start.column, this.srcFile);
      },
      wrap: function(f) {
        var m = arguments.length <= 1 || arguments[1] === void 0 ? this.currentLocation || { start: {} } : arguments[1];
        return f instanceof i ? f : (f = u(f, this, m), new i(m.start.line, m.start.column, this.srcFile, f));
      },
      functionCall: function(f, m, g) {
        return g = this.generateList(g), this.wrap([f, m ? "." + m + "(" : "(", g, ")"]);
      },
      quotedString: function(f) {
        return '"' + (f + "").replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029") + '"';
      },
      objectLiteral: function(f) {
        var m = this, g = [];
        Object.keys(f).forEach(function(y) {
          var v = u(f[y], m);
          v !== "undefined" && g.push([m.quotedString(y), ":", v]);
        });
        var b = this.generateList(g);
        return b.prepend("{"), b.add("}"), b;
      },
      generateList: function(f) {
        for (var m = this.empty(), g = 0, b = f.length; g < b; g++)
          g && m.add(","), m.add(u(f[g], this));
        return m;
      },
      generateArray: function(f) {
        var m = this.generateList(f);
        return m.prepend("["), m.add("]"), m;
      }
    }, n.default = c, e.exports = n.default;
  })(Gu, Gu.exports)), Gu.exports;
}
var $0;
function FC() {
  return $0 || ($0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(y) {
      return y && y.__esModule ? y : { default: y };
    }
    var i = Sp(), o = cr(), u = a(o), c = xn(), d = UC(), f = a(d);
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
        var P = this.context, $ = P.programs, L = P.decorators;
        for (E = 0, N = $.length; E < N; E++)
          $[E] && (M[E] = $[E], L[E] && (M[E + "_d"] = L[E], M.useDecorators = !0));
        return this.environment.usePartial && (M.usePartial = !0), this.options.data && (M.useData = !0), this.useDepths && (M.useDepths = !0), this.useBlockParams && (M.useBlockParams = !0), this.options.compat && (M.compat = !0), w ? M.compilerOptions = this.options : (M.compiler = JSON.stringify(M.compiler), this.source.currentLocation = { start: { line: 1, column: 0 } }, M = this.objectLiteral(M), p.srcName ? (M = M.toStringWithSourceMap({ file: p.destName }), M.map = M.map && M.map.toString()) : M = M.toString()), M;
      },
      preamble: function() {
        this.lastContext = 0, this.source = new f.default(this.options.srcName), this.decorators = new f.default(this.options.srcName);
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
  })(Zu, Zu.exports)), Zu.exports;
}
var X0;
function HC() {
  return X0 || (X0 = 1, (function(e, n) {
    n.__esModule = !0;
    function a(A) {
      return A && A.__esModule ? A : { default: A };
    }
    var i = NC(), o = a(i), u = C_(), c = a(u), d = kC(), f = MC(), m = FC(), g = a(m), b = A_(), y = a(b), v = E_(), p = a(v), S = o.default.create;
    function w() {
      var A = S();
      return A.compile = function(D, E) {
        return f.compile(D, E, A);
      }, A.precompile = function(D, E) {
        return f.precompile(D, E, A);
      }, A.AST = c.default, A.Compiler = f.Compiler, A.JavaScriptCompiler = g.default, A.Parser = d.parser, A.parse = d.parse, A.parseWithoutProcessing = d.parseWithoutProcessing, A;
    }
    var T = w();
    T.create = w, p.default(T), T.Visitor = y.default, T.default = T, n.default = T, e.exports = n.default;
  })(wu, wu.exports)), wu.exports;
}
var bn = HC();
function Ss(e, n) {
  bn.helpers[e] || bn.registerHelper(e, n);
}
Ss("add", (e, n) => Number(e) + Number(n));
Ss("join", (e, n) => Array.isArray(e) ? e.join(typeof n == "string" ? n : ", ") : "");
Ss("is_not_empty", function(e, n) {
  return e ? Array.isArray(e) ? e.length > 0 ? n.fn(this) : n.inverse(this) : typeof e == "object" && Object.keys(e).length > 0 ? n.fn(this) : typeof e != "object" && !Array.isArray(e) ? n.fn(this) : n.inverse(this) : n.inverse(this);
});
Ss("indent", (e, n) => {
  const a = " ".repeat(Math.max(0, Number(e) || 0));
  return String(n ?? "").split(`
`).join(`
${a}`);
});
Ss("json", (e) => JSON.stringify(e));
Ss(
  "xmlEscape",
  (e) => String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")
);
const _r = SillyTavern.getContext();
new q1("dumb", {}).getSettings();
async function qC({
  profileId: e,
  userPrompt: n,
  buildPromptOptions: a,
  continueFrom: i,
  session: o,
  allCharacters: u,
  entriesGroupByWorldName: c,
  promptSettings: d,
  formatDescription: f,
  mainContextList: m,
  includeUserMacro: g,
  maxResponseToken: b,
  targetField: y,
  outputFormat: v
}) {
  if (!e)
    throw new Error("No connection profile selected.");
  const p = _r.extensionSettings.connectionManager?.profiles?.find((k) => k.id === e);
  if (!p)
    throw new Error(`Connection profile with ID "${e}" not found.`);
  const S = p.api ? _r.CONNECT_API_MAP[p.api].selected : void 0;
  if (!S)
    throw new Error(`Could not determine API for profile "${p.name}".`);
  const w = {};
  w.char = o.fields.name.value ?? "{{char}}", w.user = g && Yr ? Yr : "{{user}}", w.persona = "{{persona}}", w.targetField = y, w.metadata = {
    system_prompt: o.metadata?.system_prompt ?? "",
    post_history_instructions: o.metadata?.post_history_instructions ?? "",
    creator_notes: o.metadata?.creator_notes ?? "",
    creator: o.metadata?.creator ?? "",
    character_version: o.metadata?.character_version ?? "",
    tags: o.metadata?.tags ?? []
  }, w.userInstructions = bn.compile(n.trim(), { noEscape: !0 })(w), w.fieldSpecificInstructions = bn.compile(
    o.draftFields[y]?.prompt ?? o.fields[y]?.prompt,
    { noEscape: !0 }
  )({
    ...w,
    char: y === "mes_example" ? "{{char}}" : w.char,
    user: y === "mes_example" ? "{{user}}" : w.user
  }), w.activeFormatInstructions = bn.compile(f.content, { noEscape: !0 })(
    w
  );
  {
    const k = [];
    o.selectedCharacterIndexes.forEach((M) => {
      const P = parseInt(M), $ = u[P];
      $ && k.push($);
    }), w.characters = k;
  }
  {
    const k = {};
    Object.entries(c).filter(
      ([M, P]) => P.length > 0 && o.selectedWorldNames.includes(M) && P.some(($) => !$.disable)
    ).forEach(([M, P]) => {
      k[M] = P.filter(($) => !$.disable);
    }), w.lorebooks = k;
  }
  {
    const k = {}, M = {}, P = {}, $ = y.startsWith("alternate_greetings_"), L = Vt.getSettings().contextToSend.dontSendOtherGreetings;
    Object.entries(o.fields).forEach(([X, de]) => {
      let he = !1;
      if (L) {
        const pe = X.startsWith("alternate_greetings_");
        $ ? he = pe && X !== y || X === "first_mes" : he = pe;
      }
      if (!he) {
        const pe = bn.compile(de.value, { noEscape: !0 })({
          ...w,
          char: X === "mes_example" ? "{{char}}" : w.char,
          user: X === "mes_example" ? "{{user}}" : w.user
        });
        xr.includes(X) ? k[de.label] = pe : X.startsWith("alternate_greetings_") && (M[X] = pe);
      }
    }), Object.entries(o.draftFields || {}).forEach(([X, de]) => {
      P[de.label] = bn.compile(de.value, { noEscape: !0 })(w);
    });
    const q = {};
    Object.keys(k).length > 0 && (q.core = k), Object.keys(M).length > 0 && (q.alternate_greetings = M), Object.keys(P).length > 0 && (q.draft = P), w.fields = q;
  }
  const T = [];
  {
    const k = hC(
      o.metadata,
      Vt.getSettings().contextToSend.characterMetadata
    );
    k && T.push(k);
    for (const M of m) {
      if (M.promptName === "chatHistory") {
        const q = await W1(S, a);
        if (q.warnings && q.warnings.length > 0)
          for (const X of q.warnings)
            fe("warning", X);
        T.push(...q.result);
        continue;
      }
      let P = structuredClone(w);
      M.promptName === "stDescription" && (P.char = "{{char}}", P.user = "{{user}}");
      const $ = d[M.promptName];
      if (!$)
        continue;
      const L = {
        role: M.role,
        content: bn.compile($.content, { noEscape: !0 })(P)
      };
      L.content = L.content.replaceAll("{{user}}", "[[[crec_veryUniqueUserPlaceHolder]]]"), L.content = L.content.replaceAll("{{char}}", "[[[crec_veryUniqueCharPlaceHolder]]]"), L.content = _r.substituteParams(L.content), L.content = L.content.replaceAll("[[[crec_veryUniqueUserPlaceHolder]]]", "{{user}}"), L.content = L.content.replaceAll("[[[crec_veryUniqueCharPlaceHolder]]]", "{{char}}"), L.content && T.push(L);
    }
    i && T.push({
      role: "assistant",
      content: o0(i, v)
    });
  }
  const A = await _r.ConnectionManagerRequestService.sendRequest(
    e,
    T,
    b
  ), D = i ? o0(i, v) + A.content : A.content, E = b_(D, v);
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
const si = "SillyTavern-Character-Creator", D_ = "0.3.0", ZC = "F_1.10", GC = {
  EXTENSION: "charCreator"
}, $u = [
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
  stDescription: Lh,
  charDefinitions: Ih,
  lorebookDefinitions: p_,
  xmlFormat: rE,
  jsonFormat: aE,
  noneFormat: iE,
  worldInfoCharDefinition: m_,
  existingFieldDefinitions: Zo,
  taskDescription: _p,
  outputFormatInstructions: yp,
  personaDescription: sE,
  reviseJsonPrompt: oE,
  reviseXmlPrompt: lE,
  reviseTaskDescription: uE
}, k_ = {
  version: D_,
  formatVersion: ZC,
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
      content: _p,
      isDefault: !0,
      label: "Task Description Template"
    },
    outputFormatInstructions: {
      content: yp,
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
function Fh(e) {
  const a = e.replace(/[^\w\s]/g, "").split(/\s+/).filter(Boolean);
  let i = !1;
  return a.map((o, u) => {
    const c = o.replace(/^\d+/, "");
    if (c) {
      const d = i ? `${c[0].toUpperCase()}${c.slice(1).toLowerCase()}` : c.toLowerCase();
      return i || (i = !0), d;
    }
    return "";
  }).join("");
}
const Vt = new q1(GC.EXTENSION, k_);
async function VC() {
  return new Promise((e, n) => {
    Vt.initializeSettings({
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
                  content: _p,
                  isDefault: !0,
                  label: "Task Description Template"
                },
                outputFormatInstructions: {
                  content: yp,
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
            return await fe("info", `[${si}] Added Alternate Greetings.`), {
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
            return a.prompts.stDescription.isDefault && (i.prompts.stDescription.content = Lh), i;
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
            }, a.prompts.charDefinitions.isDefault && (i.prompts.charDefinitions.content = Ih), a.prompts.lorebookDefinitions.isDefault && (i.prompts.lorebookDefinitions.content = p_), a.prompts.existingFieldDefinitions.isDefault && (i.prompts.existingFieldDefinitions.content = Zo), i;
          }
        },
        {
          from: "F_1.8",
          to: "F_1.9",
          action(a) {
            const i = {
              ...a
            };
            return a.prompts.stDescription.isDefault && (i.prompts.stDescription.content = Lh), i;
          }
        },
        {
          from: "F_1.9",
          to: "F_1.10",
          action(a) {
            const i = {
              ...a
            };
            return a.prompts.charDefinitions.isDefault && (i.prompts.charDefinitions.content = Ih), a.prompts.worldInfoCharDefinition.isDefault && (i.prompts.worldInfoCharDefinition.content = m_), i;
          }
        }
      ]
    }).then((a) => {
      e();
    }).catch((a) => {
      console.error(`[${si}] Error initializing settings:`, a), fe("error", `[${si}] Failed to initialize settings: ${a.message}`), _r.Popup.show.confirm(
        `[${si}] Failed to load settings. This might be due to an update. Reset settings to default?`,
        "Extension Error"
      ).then((i) => {
        i && (Vt.resetSettings(), fe("success", `[${si}] Settings reset. Reloading may be required.`), e());
      });
    });
  });
}
const we = ({ children: e, className: n, overrideDefaults: a = !1, ...i }) => {
  const o = K.useMemo(() => {
    const u = [];
    return a || u.push("menu_button", "interactable"), u.push(n), u.filter(Boolean).join(" ");
  }, [a, n]);
  return /* @__PURE__ */ x.jsx("button", { className: o, ...i, children: e });
}, YC = ({ label: e, className: n, overrideDefaults: a = !1, type: i = "text", ...o }) => {
  const u = K.useMemo(() => {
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
}, yc = ({ children: e, className: n, overrideDefaults: a = !1, ...i }) => {
  const o = K.useMemo(() => {
    const u = [];
    return a || u.push("text_pole"), u.push(n), u.filter(Boolean).join(" ");
  }, [a, n]);
  return /* @__PURE__ */ x.jsx("select", { className: o, ...i, children: e });
}, Jn = ({ children: e, className: n, overrideDefaults: a = !1, ...i }) => {
  const o = K.useMemo(() => {
    const u = [];
    return a || u.push("text_pole", "textarea_compact"), u.push(n), u.filter(Boolean).join(" ");
  }, [a, n]);
  return /* @__PURE__ */ x.jsx("textarea", { className: o, ...i, children: e });
};
var $C = H1(), zn = /* @__PURE__ */ ((e) => (e[e.TEXT = 1] = "TEXT", e[e.CONFIRM = 2] = "CONFIRM", e[e.INPUT = 3] = "INPUT", e[e.DISPLAY = 4] = "DISPLAY", e))(zn || {}), Ca = /* @__PURE__ */ ((e) => (e[e.AFFIRMATIVE = 1] = "AFFIRMATIVE", e[e.NEGATIVE = 0] = "NEGATIVE", e[e.CANCELLED = null] = "CANCELLED", e))(Ca || {});
const XC = SillyTavern.getContext(), vs = ({
  content: e,
  type: n,
  inputValue: a = "",
  options: i = {},
  preventEscape: o = !1,
  onComplete: u
}) => {
  var c;
  const d = K.useRef(null), f = K.useRef(null), [m, g] = K.useState(!1), [b, y] = K.useState(null), v = K.useRef(XC.uuidv4()), p = K.useRef({
    id: v.current,
    type: n,
    dlg: null,
    mainInput: null,
    lastFocus: null,
    value: void 0,
    result: void 0,
    inputResults: void 0
  });
  K.useEffect(() => {
    const A = d.current;
    if (!A) return;
    const D = (E) => {
      E.preventDefault(), o || S(Ca.CANCELLED);
    };
    return A.addEventListener("cancel", D), p.current.dlg = A, p.current.mainInput = f.current, rs.util.popups.push(p.current), A.showModal || (A.classList.add("poly_dialog"), Ty.registerDialog(A), new ResizeObserver((E) => {
      for (const N of E)
        Ty.reposition(N.target);
    }).observe(A)), A.showModal(), Gd(), () => {
      Ny(rs.util.popups, p.current), Gd(), A.removeEventListener("cancel", D);
    };
  }, []);
  const S = async (A) => {
    var D, E;
    let N = A;
    if (n === zn.INPUT && (A >= Ca.AFFIRMATIVE ? N = (D = f.current) == null ? void 0 : D.value : A === Ca.NEGATIVE ? N = !1 : A === Ca.CANCELLED ? N = null : N = !1), (E = i.customInputs) != null && E.length) {
      const M = new Map(
        i.customInputs.map((P) => {
          var $;
          const L = ($ = d.current) == null ? void 0 : $.querySelector(`#${P.id}`);
          return [L.id, L.checked];
        })
      );
      p.current.inputResults = M;
    }
    if (p.current.result = A, p.current.value = N, i.onClosing && !await i.onClosing(p.current)) {
      g(!0), p.current.value = void 0, p.current.result = void 0, p.current.inputResults = void 0;
      return;
    }
    g(!1), rs.util.lastResult = {
      value: N,
      result: A,
      inputResults: p.current.inputResults
    };
    const k = d.current;
    k && (k.setAttribute("closing", ""), Gd(), ux(k, async () => {
      var M;
      if (k.close(), i.onClose && await i.onClose(p.current), Ny(rs.util.popups, p.current), rs.util.popups.length > 0) {
        const P = (M = document.activeElement) == null ? void 0 : M.closest(".popup"), $ = P?.getAttribute("data-id"), L = rs.util.popups.find((q) => q.id === $);
        L && L.lastFocus && L.lastFocus.focus();
      }
      u(N);
    }));
  }, w = (A) => {
    A.target instanceof HTMLElement && A.target !== d.current && (y(A.target), p.current.lastFocus = A.target);
  }, T = async (A) => {
  };
  return $C.createPortal(
    /* @__PURE__ */ x.jsx(
      "dialog",
      {
        ref: d,
        className: (() => {
          const A = ["popup"];
          return i.wide && A.push("wide_dialogue_popup"), i.wider && A.push("wider_dialogue_popup"), i.large && A.push("large_dialogue_popup"), i.transparent && A.push("transparent_dialogue_popup"), i.allowHorizontalScrolling && A.push("horizontal_scrolling_dialogue_popup"), i.allowVerticalScrolling && A.push("vertical_scrolling_dialogue_popup"), i.animation && A.push(`popup--animation-${i.animation}`), A.join(" ");
        })(),
        "data-id": v.current,
        onKeyDown: T,
        onFocus: w,
        children: /* @__PURE__ */ x.jsxs("div", { className: "popup-body", children: [
          /* @__PURE__ */ x.jsx("div", { className: "popup-content", children: e }),
          n === zn.INPUT && /* @__PURE__ */ x.jsx(
            "textarea",
            {
              ref: f,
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
          n !== zn.DISPLAY && /* @__PURE__ */ x.jsxs("div", { className: "popup-controls", children: [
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
            n !== zn.DISPLAY && i.okButton !== !1 && /* @__PURE__ */ x.jsx(
              "div",
              {
                className: "popup-button-ok menu_button result-control",
                onClick: () => S(Ca.AFFIRMATIVE),
                "data-result": "1",
                children: typeof i.okButton == "string" ? i.okButton : "OK"
              }
            ),
            n !== zn.DISPLAY && i.cancelButton !== !1 && /* @__PURE__ */ x.jsx(
              "div",
              {
                className: "popup-button-cancel menu_button result-control",
                onClick: () => S(Ca.NEGATIVE),
                "data-result": "0",
                children: typeof i.cancelButton == "string" ? i.cancelButton : "Cancel"
              }
            )
          ] }),
          n === zn.DISPLAY && /* @__PURE__ */ x.jsx(
            "div",
            {
              className: "popup-button-close right_menu_button fa-solid fa-circle-xmark",
              onClick: () => S(Ca.CANCELLED),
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
}, Gr = SillyTavern.getContext(), M_ = ({
  initialSelectedProfileId: e,
  allowedTypes: n = { openai: "Chat Completion", textgenerationwebui: "Text Completion" },
  placeholder: a = "Select a Connection Profile",
  onChange: i,
  onCreate: o,
  onUpdate: u,
  onDelete: c
}) => {
  const [d, f] = K.useState(e ?? ""), [m, g] = K.useState(Date.now()), { isEnabled: b, profiles: y, connectApiMap: v } = K.useMemo(() => {
    var w, T;
    return (w = Gr.extensionSettings.disabledExtensions) != null && w.includes("connection-manager") ? (console.error("Connection Manager extension is disabled."), { isEnabled: !1, profiles: [], connectApiMap: {} }) : {
      isEnabled: !0,
      profiles: ((T = Gr.extensionSettings.connectionManager) == null ? void 0 : T.profiles) ?? [],
      connectApiMap: Gr.CONNECT_API_MAP
    };
  }, [m]);
  K.useEffect(() => {
    if (!b) return;
    const w = (D) => {
      Oo(D, n, v) && (g(Date.now()), o?.(D));
    }, T = (D, E) => {
      const N = Oo(D, n, v), k = Oo(E, n, v);
      (N || k) && g(Date.now()), u?.(D, E), d === D.id && !k && (f(""), i?.(void 0));
    }, A = (D) => {
      Oo(D, n, v) && (g(Date.now()), c?.(D), d === D.id && (f(""), i?.(void 0)));
    };
    return Gr.eventSource.on("CONNECTION_PROFILE_CREATED", w), Gr.eventSource.on("CONNECTION_PROFILE_UPDATED", T), Gr.eventSource.on("CONNECTION_PROFILE_DELETED", A), () => {
      Gr.eventSource.removeListener("CONNECTION_PROFILE_CREATED", w), Gr.eventSource.removeListener("CONNECTION_PROFILE_UPDATED", T), Gr.eventSource.removeListener("CONNECTION_PROFILE_DELETED", A);
    };
  }, [b, d, n, v, i, o, u, c]);
  const p = K.useMemo(() => {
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
  }, [b, y, n, v]), S = K.useCallback(
    (w) => {
      const T = w.target.value;
      f(T);
      const A = y.find((D) => D.id === T);
      i?.(A);
    },
    [y, i]
  );
  return b ? /* @__PURE__ */ x.jsxs(yc, { value: d, onChange: S, children: [
    /* @__PURE__ */ x.jsx("option", { value: "", children: a }),
    p.map((w) => /* @__PURE__ */ x.jsx("optgroup", { label: w.label, children: w.profiles.map((T) => /* @__PURE__ */ x.jsx("option", { value: T.id, children: T.name }, T.id)) }, w.label))
  ] }) : /* @__PURE__ */ x.jsx(yc, { disabled: !0, value: "", children: /* @__PURE__ */ x.jsx("option", { children: "Connection Manager disabled" }) });
}, QC = cc.memo(
  ({ item: e, showToggleButton: n, showDeleteButton: a, showSelectInput: i, onToggle: o, onDelete: u, onSelectChange: c }) => {
    const {
      id: d,
      label: f,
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
    return /* @__PURE__ */ x.jsxs("li", { className: "sortable-list-item", style: w, "data-id": d, children: [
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
          children: f
        }
      ),
      i && y && v && /* @__PURE__ */ x.jsx(
        yc,
        {
          value: S,
          onChange: (D) => c(d, D.target.value),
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
          onClick: () => o(d)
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
          onClick: () => u(d)
        }
      ),
      a && !g && /* @__PURE__ */ x.jsx("span", { style: { ...A, marginRight: 0 } })
    ] });
  }
), JC = ({
  items: e,
  onItemsChange: n,
  showToggleButton: a = !1,
  showDeleteButton: i = !1,
  showSelectInput: o = !1,
  sortableJsOptions: u = {}
}) => {
  const c = K.useRef(null), d = K.useRef(null);
  K.useEffect(() => (c.current && (d.current = De.create(c.current, {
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
    (b = d.current) == null || b.destroy(), d.current = null;
  }), [e, n, u]);
  const f = (b) => {
    n(e.map((y) => y.id === b ? { ...y, enabled: !y.enabled } : y));
  }, m = (b) => {
    n(e.filter((y) => y.id !== b));
  }, g = (b, y) => {
    n(e.map((v) => v.id === b ? { ...v, selectValue: y } : v));
  };
  return /* @__PURE__ */ x.jsx("ul", { ref: c, className: "sortable-list", style: { listStyle: "none", padding: 0, margin: 0 }, children: e.map((b) => /* @__PURE__ */ x.jsx(
    QC,
    {
      item: b,
      showToggleButton: a,
      showDeleteButton: i,
      showSelectInput: o,
      onToggle: f,
      onDelete: m,
      onSelectChange: g
    },
    b.id
  )) });
}, Xu = ({
  items: e,
  value: n,
  onChange: a,
  placeholder: i = "Select items...",
  closeOnSelect: o = !1,
  multiple: u = !0,
  disabled: c = !1,
  onBeforeSelection: d,
  enableSearch: f = !1,
  searchPlaceholder: m = "Search...",
  searchNoResultsText: g = "No results found",
  searchFuseOptions: b,
  inputClasses: y,
  containerClasses: v
}) => {
  const [p, S] = K.useState(!1), [w, T] = K.useState(""), A = K.useRef(null);
  K.useEffect(() => {
    const M = (P) => {
      A.current && !A.current.contains(P.target) && S(!1);
    };
    return document.addEventListener("mousedown", M), () => document.removeEventListener("mousedown", M);
  }, []), K.useEffect(() => {
    p || T("");
  }, [p]);
  const D = K.useMemo(() => {
    if (!f) return null;
    const M = {
      includeScore: !1,
      threshold: 0.4,
      keys: ["label", "value"],
      ...b
    };
    return new bs(e, M);
  }, [e, f, b]), E = K.useMemo(() => !f || !w.trim() || !D ? e : D.search(w.trim()).map((M) => M.item), [e, w, f, D]), N = async (M) => {
    let P;
    u ? P = n.includes(M) ? n.filter(($) => $ !== M) : [...n, M] : P = n.includes(M) ? [] : [M], !(d && !await Promise.resolve(d(n, P))) && (a(P), o && S(!1));
  }, k = K.useMemo(() => {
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
              f && /* @__PURE__ */ x.jsx(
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
                    YC,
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
                KC,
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
}, KC = cc.memo(({ item: e, isSelected: n, onClick: a }) => {
  const [i, o] = K.useState(!1);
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
}), gh = SillyTavern.getContext(), _c = ({
  value: e,
  items: n,
  readOnlyValues: a = [],
  label: i,
  onChange: o,
  onItemsChange: u,
  enableCreate: c = !1,
  enableRename: d = !1,
  enableDelete: f = !1,
  onCreate: m,
  onRename: g,
  onDelete: b,
  buttons: y
}) => {
  const v = K.useMemo(() => n.find((A) => A.value === e), [n, e]), p = K.useCallback((A) => A ? a.includes(A) : !1, [a]), S = async () => {
    const A = await gh.Popup.show.input(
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
    const A = await gh.Popup.show.input(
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
    if (!await gh.Popup.show.confirm(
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
    /* @__PURE__ */ x.jsx(yc, { value: e ?? "", onChange: (A) => o(A.target.value, e), children: n.map((A) => /* @__PURE__ */ x.jsx("option", { value: A.value, children: A.label }, A.value)) }),
    c && /* @__PURE__ */ x.jsx(
      we,
      {
        className: "fa-solid fa-file-circle-plus",
        title: `Create a new ${i}`,
        onClick: S,
        "data-i18n": `[title]Create a new ${i}`
      }
    ),
    d && /* @__PURE__ */ x.jsx(
      we,
      {
        className: "fa-solid fa-pencil",
        title: `Rename selected ${i}`,
        onClick: w,
        disabled: !v,
        "data-i18n": `[title]Rename selected ${i}`
      }
    ),
    f && /* @__PURE__ */ x.jsx(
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
}, j_ = () => {
  const [, e] = K.useState(0);
  return K.useCallback(() => {
    e((a) => a + 1);
  }, []);
}, vh = SillyTavern.getContext(), WC = () => {
  const e = j_(), n = Vt.getSettings(), [a, i] = K.useState($u[0]), o = K.useCallback(
    (E) => {
      const N = Vt.getSettings();
      E(N), Vt.saveSettings(), e();
    },
    [e]
  ), u = K.useMemo(
    () => Object.keys(n.mainContextTemplatePresets).map((E) => ({ value: E, label: E })),
    [n.mainContextTemplatePresets]
  ), c = K.useMemo(
    () => Object.entries(n.prompts).map(([E, N]) => ({
      value: E,
      label: `${N.label} (${E})`
    })),
    [n.prompts]
  ), d = K.useMemo(() => {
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
  }, [n.mainContextTemplatePreset, n.mainContextTemplatePresets, n.prompts]), f = (E) => {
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
      const k = E.map(($) => ({
        promptName: $.id,
        enabled: $.enabled,
        role: $.selectValue ?? "user"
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
    await vh.Popup.show.confirm("Restore default", "Are you sure?") && o((N) => {
      N.mainContextTemplatePresets = {
        ...N.mainContextTemplatePresets,
        default: structuredClone(k_.mainContextTemplatePresets.default)
      }, N.mainContextTemplatePreset === "default" ? e() : N.mainContextTemplatePreset = "default";
    });
  }, y = (E) => {
    o((N) => {
      const k = E.map((L) => L.value);
      Object.keys(N.prompts).filter((L) => !k.includes(L)).forEach((L) => {
        Object.values(N.mainContextTemplatePresets).forEach((q) => {
          q.prompts = q.prompts.filter((X) => X.promptName !== L);
        });
      });
      const $ = {};
      E.forEach((L) => {
        $[L.value] = N.prompts[L.value] ?? { content: "", isDefault: !1, label: L.label };
      }), N.prompts = $;
    });
  }, v = (E) => {
    const N = Fh(E);
    return N ? n.prompts[N] ? (fe("error", `Prompt name already exists: ${N}`), { confirmed: !1 }) : (o((k) => {
      k.prompts = {
        ...k.prompts,
        [N]: { content: k.prompts[a]?.content ?? "", isDefault: !1, label: E }
      };
      const M = Object.fromEntries(
        Object.entries(k.mainContextTemplatePresets).map(([P, $]) => [
          P,
          {
            ...$,
            prompts: [...$.prompts, { enabled: !0, promptName: N, role: "user" }]
          }
        ])
      );
      k.mainContextTemplatePresets = M;
    }), i(N), { confirmed: !0, value: N }) : (fe("error", `Invalid prompt name: ${E}`), { confirmed: !1 });
  }, p = (E, N) => {
    const k = Fh(N);
    return k ? n.prompts[k] ? (fe("error", `Prompt name already exists: ${k}`), { confirmed: !1 }) : (o((M) => {
      const { [E]: P, ...$ } = M.prompts;
      M.prompts = {
        ...$,
        [k]: { ...P, label: N }
      };
      const L = Object.fromEntries(
        Object.entries(M.mainContextTemplatePresets).map(([q, X]) => [
          q,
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
          isDefault: $u.includes(a) ? it[a] === N : !1
        }
      });
    });
  }, w = async () => {
    const E = n.prompts[a];
    if (!E) return fe("warning", "No prompt selected.");
    await vh.Popup.show.confirm("Restore Default", `Restore default for "${E.label}"?`) && o((k) => {
      k.prompts = {
        ...k.prompts,
        [a]: {
          ...k.prompts[a],
          content: it[a]
        }
      };
    });
  }, T = async () => {
    await vh.Popup.show.confirm("Reset Everything", "Are you sure? This cannot be undone.") && (Vt.resetSettings(), e(), fe("success", "Settings have been reset."));
  }, A = n.prompts[a], D = $u.includes(a);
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
        _c,
        {
          label: "Template",
          items: u,
          value: n.mainContextTemplatePreset,
          readOnlyValues: ["default"],
          onChange: f,
          onItemsChange: m,
          enableCreate: !0,
          enableRename: !0,
          enableDelete: !0
        }
      ),
      /* @__PURE__ */ x.jsx("div", { style: { marginTop: "5px" }, children: /* @__PURE__ */ x.jsx(
        JC,
        {
          items: d,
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
        _c,
        {
          label: "Prompt",
          items: c,
          value: a,
          readOnlyValues: $u,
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
        Jn,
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
}, Q0 = ({
  fieldId: e,
  label: n,
  value: a,
  prompt: i,
  large: o = !1,
  rows: u = 3,
  promptEnabled: c = !0,
  isDraft: d = !1,
  isGenerating: f = !1,
  onValueChange: m,
  onPromptChange: g,
  onGenerate: b,
  onContinue: y,
  onClear: v,
  onCompare: p,
  onDelete: S,
  onOpenReviseSessions: w
}) => /* @__PURE__ */ x.jsxs("div", { className: `character-field ${d ? "draft-field" : "core-field"}`, children: [
  /* @__PURE__ */ x.jsx("label", { children: n }),
  /* @__PURE__ */ x.jsxs("div", { className: `field-container ${o ? "large-field" : ""}`, children: [
    /* @__PURE__ */ x.jsx(Jn, { value: a, onChange: (T) => m(e, T.target.value), rows: u }),
    /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexDirection: "column" }, children: [
      /* @__PURE__ */ x.jsx(we, { onClick: () => b(e), disabled: f, title: "Generate field content", children: f ? /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-spinner fa-spin" }) : /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-wand-magic-sparkles" }) }),
      /* @__PURE__ */ x.jsx(we, { onClick: () => y(e), disabled: f, title: "Continue from current content", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-arrow-right" }) }),
      /* @__PURE__ */ x.jsx(we, { onClick: () => v(e), title: "Clear field content", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-eraser" }) }),
      w && !d && // Disabling for draft fields initially for simplicity
      /* @__PURE__ */ x.jsx(we, { onClick: () => w(e), title: "Revise with AI chat", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-comments" }) }),
      !d && p && /* @__PURE__ */ x.jsx(we, { onClick: () => p(e), title: "Compare with loaded character", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-code-compare" }) }),
      d && S && /* @__PURE__ */ x.jsx(we, { onClick: () => S(e), title: "Delete Draft Field", className: "danger_button", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-trash-can" }) })
    ] })
  ] }),
  c && /* @__PURE__ */ x.jsx("div", { className: "field-prompt-container", children: /* @__PURE__ */ x.jsx(
    Jn,
    {
      value: i,
      onChange: (T) => g(e, T.target.value),
      placeholder: `Enter additional prompt for ${n.toLowerCase()}...`,
      rows: 3
    }
  ) })
] }), e3 = SillyTavern.getContext(), t3 = ({
  greetings: e,
  onGreetingsChange: n,
  onGenerate: a,
  onContinue: i,
  onCompare: o,
  isGenerating: u
}) => {
  const [c, d] = K.useState(0);
  K.useEffect(() => {
    c >= e.length && e.length > 0 ? d(e.length - 1) : e.length === 0 && d(0);
  }, [e, c]);
  const f = () => {
    const y = [...e, { value: "", prompt: "" }];
    n(y), d(y.length - 1);
  }, m = async () => {
    if (e.length === 0) return;
    if (await e3.Popup.show.confirm("Delete Greeting", "Are you sure?")) {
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
              onClick: () => d(v),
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
      /* @__PURE__ */ x.jsxs(we, { onClick: f, title: "Add a new alternate greeting", children: [
        /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-plus" }),
        " Add"
      ] })
    ] }),
    e.length === 0 ? /* @__PURE__ */ x.jsx("p", { className: "subtle", children: 'No alternate greetings defined. Click "Add" to create one.' }) : /* @__PURE__ */ x.jsxs("div", { className: "field-container", children: [
      /* @__PURE__ */ x.jsxs("div", { style: { flexGrow: 1 }, children: [
        /* @__PURE__ */ x.jsx(
          Jn,
          {
            value: b?.value ?? "",
            onChange: (y) => g(c, "value", y.target.value),
            rows: 8,
            placeholder: "Enter greeting content..."
          }
        ),
        /* @__PURE__ */ x.jsx("div", { className: "field-prompt-container", style: { marginTop: "5px" }, children: /* @__PURE__ */ x.jsx(
          Jn,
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
var ja = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.diff = function(n, a, i) {
      i === void 0 && (i = {});
      var o;
      typeof i == "function" ? (o = i, i = {}) : "callback" in i && (o = i.callback);
      var u = this.castInput(n, i), c = this.castInput(a, i), d = this.removeEmpty(this.tokenize(u, i)), f = this.removeEmpty(this.tokenize(c, i));
      return this.diffWithOptionsObj(d, f, i, o);
    }, e.prototype.diffWithOptionsObj = function(n, a, i, o) {
      var u = this, c, d = function(E) {
        if (E = u.postProcess(E, i), o) {
          setTimeout(function() {
            o(E);
          }, 0);
          return;
        } else
          return E;
      }, f = a.length, m = n.length, g = 1, b = f + m;
      i.maxEditLength != null && (b = Math.min(b, i.maxEditLength));
      var y = (c = i.timeout) !== null && c !== void 0 ? c : 1 / 0, v = Date.now() + y, p = [{ oldPos: -1, lastComponent: void 0 }], S = this.extractCommon(p[0], a, n, 0, i);
      if (p[0].oldPos + 1 >= m && S + 1 >= f)
        return d(this.buildValues(p[0].lastComponent, a, n));
      var w = -1 / 0, T = 1 / 0, A = function() {
        for (var E = Math.max(w, -g); E <= Math.min(T, g); E += 2) {
          var N = void 0, k = p[E - 1], M = p[E + 1];
          k && (p[E - 1] = void 0);
          var P = !1;
          if (M) {
            var $ = M.oldPos - E;
            P = M && 0 <= $ && $ < f;
          }
          var L = k && k.oldPos + 1 < m;
          if (!P && !L) {
            p[E] = void 0;
            continue;
          }
          if (!L || P && k.oldPos < M.oldPos ? N = u.addToPath(M, !0, !1, 0, i) : N = u.addToPath(k, !1, !0, 1, i), S = u.extractCommon(N, a, n, E, i), N.oldPos + 1 >= m && S + 1 >= f)
            return d(u.buildValues(N.lastComponent, a, n)) || !0;
          p[E] = N, N.oldPos + 1 >= m && (T = Math.min(T, E - 1)), S + 1 >= f && (w = Math.max(w, E + 1));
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
      for (var c = a.length, d = i.length, f = n.oldPos, m = f - o, g = 0; m + 1 < c && f + 1 < d && this.equals(i[f + 1], a[m + 1], u); )
        m++, f++, g++, u.oneChangePerToken && (n.lastComponent = { count: 1, previousComponent: n.lastComponent, added: !1, removed: !1 });
      return g && !u.oneChangePerToken && (n.lastComponent = { count: g, previousComponent: n.lastComponent, added: !1, removed: !1 }), n.oldPos = f, m;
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
      for (var c = o.length, d = 0, f = 0, m = 0; d < c; d++) {
        var g = o[d];
        if (g.removed)
          g.value = this.join(i.slice(m, m + g.count)), m += g.count;
        else {
          if (!g.added && this.useLongestToken) {
            var b = a.slice(f, f + g.count);
            b = b.map(function(y, v) {
              var p = i[m + v];
              return p.length > y.length ? p : y;
            }), g.value = this.join(b);
          } else
            g.value = this.join(a.slice(f, f + g.count));
          f += g.count, g.added || (m += g.count);
        }
      }
      return o;
    }, e;
  })()
), n3 = /* @__PURE__ */ (function() {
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
})(), r3 = (
  /** @class */
  (function(e) {
    n3(n, e);
    function n() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return n;
  })(ja)
);
new r3();
function J0(e, n) {
  var a;
  for (a = 0; a < e.length && a < n.length; a++)
    if (e[a] != n[a])
      return e.slice(0, a);
  return e.slice(0, a);
}
function K0(e, n) {
  var a;
  if (!e || !n || e[e.length - 1] != n[n.length - 1])
    return "";
  for (a = 0; a < e.length && a < n.length; a++)
    if (e[e.length - (a + 1)] != n[n.length - (a + 1)])
      return e.slice(-a);
  return e.slice(-a);
}
function Hh(e, n, a) {
  if (e.slice(0, n.length) != n)
    throw Error("string ".concat(JSON.stringify(e), " doesn't start with prefix ").concat(JSON.stringify(n), "; this is a bug"));
  return a + e.slice(n.length);
}
function qh(e, n, a) {
  if (!n)
    return e + a;
  if (e.slice(-n.length) != n)
    throw Error("string ".concat(JSON.stringify(e), " doesn't end with suffix ").concat(JSON.stringify(n), "; this is a bug"));
  return e.slice(0, -n.length) + a;
}
function Do(e, n) {
  return Hh(e, n, "");
}
function Qu(e, n) {
  return qh(e, n, "");
}
function W0(e, n) {
  return n.slice(0, a3(e, n));
}
function a3(e, n) {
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
  for (var d = a; d < e.length; d++) {
    for (; u > 0 && e[d] != n[u]; )
      u = o[u];
    e[d] == n[u] && u++;
  }
  return u;
}
function ko(e) {
  var n;
  for (n = e.length - 1; n >= 0 && e[n].match(/\s/); n--)
    ;
  return e.substring(n + 1);
}
function wa(e) {
  var n = e.match(/^\s*/);
  return n ? n[0] : "";
}
var R_ = /* @__PURE__ */ (function() {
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
})(), bc = "a-zA-Z0-9_\\u{C0}-\\u{FF}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}", i3 = new RegExp("[".concat(bc, "]+|\\s+|[^").concat(bc, "]"), "ug"), s3 = (
  /** @class */
  (function(e) {
    R_(n, e);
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
        o = Array.from(u.segment(a), function(f) {
          return f.segment;
        });
      } else
        o = a.match(i3) || [];
      var c = [], d = null;
      return o.forEach(function(f) {
        /\s/.test(f) ? d == null ? c.push(f) : c.push(c.pop() + f) : d != null && /\s/.test(d) ? c[c.length - 1] == d ? c.push(c.pop() + f) : c.push(d + f) : c.push(f), d = f;
      }), c;
    }, n.prototype.join = function(a) {
      return a.map(function(i, o) {
        return o == 0 ? i : i.replace(/^\s+/, "");
      }).join("");
    }, n.prototype.postProcess = function(a, i) {
      if (!a || i.oneChangePerToken)
        return a;
      var o = null, u = null, c = null;
      return a.forEach(function(d) {
        d.added ? u = d : d.removed ? c = d : ((u || c) && e1(o, c, u, d), o = d, u = null, c = null);
      }), (u || c) && e1(o, c, u, null), a;
    }, n;
  })(ja)
), o3 = new s3();
function z_(e, n, a) {
  return o3.diff(e, n, a);
}
function e1(e, n, a, i) {
  if (n && a) {
    var o = wa(n.value), u = ko(n.value), c = wa(a.value), d = ko(a.value);
    if (e) {
      var f = J0(o, c);
      e.value = qh(e.value, c, f), n.value = Do(n.value, f), a.value = Do(a.value, f);
    }
    if (i) {
      var m = K0(u, d);
      i.value = Hh(i.value, d, m), n.value = Qu(n.value, m), a.value = Qu(a.value, m);
    }
  } else if (a) {
    if (e) {
      var g = wa(a.value);
      a.value = a.value.substring(g.length);
    }
    if (i) {
      var g = wa(i.value);
      i.value = i.value.substring(g.length);
    }
  } else if (e && i) {
    var b = wa(i.value), y = wa(n.value), v = ko(n.value), p = J0(b, y);
    n.value = Do(n.value, p);
    var S = K0(Do(b, p), v);
    n.value = Qu(n.value, S), i.value = Hh(i.value, b, S), e.value = qh(e.value, b, b.slice(0, b.length - S.length));
  } else if (i) {
    var w = wa(i.value), T = ko(n.value), A = W0(T, w);
    n.value = Qu(n.value, A);
  } else if (e) {
    var D = ko(e.value), E = wa(n.value), A = W0(D, E);
    n.value = Do(n.value, A);
  }
}
var l3 = (
  /** @class */
  (function(e) {
    R_(n, e);
    function n() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return n.prototype.tokenize = function(a) {
      var i = new RegExp("(\\r?\\n)|[".concat(bc, "]+|[^\\S\\n\\r]+|[^").concat(bc, "]"), "ug");
      return a.match(i) || [];
    }, n;
  })(ja)
);
new l3();
var u3 = /* @__PURE__ */ (function() {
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
})(), c3 = (
  /** @class */
  (function(e) {
    u3(n, e);
    function n() {
      var a = e !== null && e.apply(this, arguments) || this;
      return a.tokenize = L_, a;
    }
    return n.prototype.equals = function(a, i, o) {
      return o.ignoreWhitespace ? ((!o.newlineIsToken || !a.includes(`
`)) && (a = a.trim()), (!o.newlineIsToken || !i.includes(`
`)) && (i = i.trim())) : o.ignoreNewlineAtEof && !o.newlineIsToken && (a.endsWith(`
`) && (a = a.slice(0, -1)), i.endsWith(`
`) && (i = i.slice(0, -1))), e.prototype.equals.call(this, a, i, o);
    }, n;
  })(ja)
);
new c3();
function L_(e, n) {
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
      return e !== null && e.apply(this, arguments) || this;
    }
    return n.prototype.tokenize = function(a) {
      return a.split(new RegExp("(?<=[.!?])(\\s+|$)"));
    }, n;
  })(ja)
);
new d3();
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
      return a.split(/([{}:;,]|\s+)/);
    }, n;
  })(ja)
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
      var a = e !== null && e.apply(this, arguments) || this;
      return a.tokenize = L_, a;
    }
    return Object.defineProperty(n.prototype, "useLongestToken", {
      get: function() {
        return !0;
      },
      enumerable: !1,
      configurable: !0
    }), n.prototype.castInput = function(a, i) {
      var o = i.undefinedReplacement, u = i.stringifyReplacer, c = u === void 0 ? function(d, f) {
        return typeof f > "u" ? o : f;
      } : u;
      return typeof a == "string" ? a : JSON.stringify(Zh(a, null, null, c), null, "  ");
    }, n.prototype.equals = function(a, i, o) {
      return e.prototype.equals.call(this, a.replace(/,([\r\n])/g, "$1"), i.replace(/,([\r\n])/g, "$1"), o);
    }, n;
  })(ja)
);
new g3();
function Zh(e, n, a, i, o) {
  n = n || [], a = a || [], i && (e = i(o === void 0 ? "" : o, e));
  var u;
  for (u = 0; u < n.length; u += 1)
    if (n[u] === e)
      return a[u];
  var c;
  if (Object.prototype.toString.call(e) === "[object Array]") {
    for (n.push(e), c = new Array(e.length), a.push(c), u = 0; u < e.length; u += 1)
      c[u] = Zh(e[u], n, a, i, String(u));
    return n.pop(), a.pop(), c;
  }
  if (e && e.toJSON && (e = e.toJSON()), typeof e == "object" && e !== null) {
    n.push(e), c = {}, a.push(c);
    var d = [], f;
    for (f in e)
      Object.prototype.hasOwnProperty.call(e, f) && d.push(f);
    for (d.sort(), u = 0; u < d.length; u += 1)
      f = d[u], c[f] = Zh(e[f], n, a, i, f);
    n.pop(), a.pop();
  } else
    c = e;
  return c;
}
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
      return e !== null && e.apply(this, arguments) || this;
    }
    return n.prototype.tokenize = function(a) {
      return a.slice();
    }, n.prototype.join = function(a) {
      return a;
    }, n.prototype.removeEmpty = function(a) {
      return a;
    }, n;
  })(ja)
);
new y3();
const _3 = ({ originalContent: e, newContent: n, fieldName: a }) => {
  const i = K.useMemo(() => {
    const o = z_(e, n);
    let u = "", c = "";
    return o.forEach((d) => {
      const m = `<span style="${d.added ? "color: green; background-color: #e6ffed;" : d.removed ? "color: red; background-color: #ffebe9;" : "color: grey;"}">${d.value}</span>`;
      d.added || (u += m), d.removed || (c += m);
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
  function i(d, f) {
    var m;
    Object.defineProperty(d, "_zod", {
      value: d._zod ?? {},
      enumerable: !1
    }), (m = d._zod).traits ?? (m.traits = /* @__PURE__ */ new Set()), d._zod.traits.add(e), n(d, f);
    for (const g in c.prototype)
      g in d || Object.defineProperty(d, g, { value: c.prototype[g].bind(d) });
    d._zod.constr = c, d._zod.def = f;
  }
  const o = a?.Parent ?? Object;
  class u extends o {
  }
  Object.defineProperty(u, "name", { value: e });
  function c(d) {
    var f;
    const m = a?.Parent ? new u() : this;
    i(m, d), (f = m._zod).deferred ?? (f.deferred = []);
    for (const g of m._zod.deferred)
      g();
    return m;
  }
  return Object.defineProperty(c, "init", { value: i }), Object.defineProperty(c, Symbol.hasInstance, {
    value: (d) => a?.Parent && d instanceof a.Parent ? !0 : d?._zod?.traits?.has(e)
  }), Object.defineProperty(c, "name", { value: e }), c;
}
class ys extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class I_ extends Error {
  constructor(n) {
    super(`Encountered unidirectional transform during encode: ${n}`), this.name = "ZodEncodeError";
  }
}
const P_ = {};
function pi(e) {
  return P_;
}
function B_(e) {
  const n = Object.values(e).filter((i) => typeof i == "number");
  return Object.entries(e).filter(([i, o]) => n.indexOf(+i) === -1).map(([i, o]) => o);
}
function Gh(e, n) {
  return typeof n == "bigint" ? n.toString() : n;
}
function xp(e) {
  return {
    get value() {
      {
        const n = e();
        return Object.defineProperty(this, "value", { value: n }), n;
      }
    }
  };
}
function wp(e) {
  return e == null;
}
function Ep(e) {
  const n = e.startsWith("^") ? 1 : 0, a = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(n, a);
}
function b3(e, n) {
  const a = (e.toString().split(".")[1] || "").length, i = n.toString();
  let o = (i.split(".")[1] || "").length;
  if (o === 0 && /\d?e-\d?/.test(i)) {
    const f = i.match(/\d?e-(\d?)/);
    f?.[1] && (o = Number.parseInt(f[1]));
  }
  const u = a > o ? a : o, c = Number.parseInt(e.toFixed(u).replace(".", "")), d = Number.parseInt(n.toFixed(u).replace(".", ""));
  return c % d / 10 ** u;
}
const t1 = Symbol("evaluating");
function ct(e, n, a) {
  let i;
  Object.defineProperty(e, n, {
    get() {
      if (i !== t1)
        return i === void 0 && (i = t1, i = a()), i;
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
function gi(e, n, a) {
  Object.defineProperty(e, n, {
    value: a,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function vi(...e) {
  const n = {};
  for (const a of e) {
    const i = Object.getOwnPropertyDescriptors(a);
    Object.assign(n, i);
  }
  return Object.defineProperties({}, n);
}
function n1(e) {
  return JSON.stringify(e);
}
const U_ = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Sc(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const S3 = xp(() => {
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
  if (Sc(e) === !1)
    return !1;
  const n = e.constructor;
  if (n === void 0)
    return !0;
  const a = n.prototype;
  return !(Sc(a) === !1 || Object.prototype.hasOwnProperty.call(a, "isPrototypeOf") === !1);
}
function F_(e) {
  return Vo(e) ? { ...e } : Array.isArray(e) ? [...e] : e;
}
const x3 = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Tc(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Ra(e, n, a) {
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
function w3(e) {
  return Object.keys(e).filter((n) => e[n]._zod.optin === "optional" && e[n]._zod.optout === "optional");
}
const E3 = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function C3(e, n) {
  const a = e._zod.def, i = vi(e._zod.def, {
    get shape() {
      const o = {};
      for (const u in n) {
        if (!(u in a.shape))
          throw new Error(`Unrecognized key: "${u}"`);
        n[u] && (o[u] = a.shape[u]);
      }
      return gi(this, "shape", o), o;
    },
    checks: []
  });
  return Ra(e, i);
}
function A3(e, n) {
  const a = e._zod.def, i = vi(e._zod.def, {
    get shape() {
      const o = { ...e._zod.def.shape };
      for (const u in n) {
        if (!(u in a.shape))
          throw new Error(`Unrecognized key: "${u}"`);
        n[u] && delete o[u];
      }
      return gi(this, "shape", o), o;
    },
    checks: []
  });
  return Ra(e, i);
}
function N3(e, n) {
  if (!Vo(n))
    throw new Error("Invalid input to extend: expected a plain object");
  const a = e._zod.def.checks;
  if (a && a.length > 0)
    throw new Error("Object schemas containing refinements cannot be extended. Use `.safeExtend()` instead.");
  const o = vi(e._zod.def, {
    get shape() {
      const u = { ...e._zod.def.shape, ...n };
      return gi(this, "shape", u), u;
    },
    checks: []
  });
  return Ra(e, o);
}
function T3(e, n) {
  if (!Vo(n))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const a = {
    ...e._zod.def,
    get shape() {
      const i = { ...e._zod.def.shape, ...n };
      return gi(this, "shape", i), i;
    },
    checks: e._zod.def.checks
  };
  return Ra(e, a);
}
function O3(e, n) {
  const a = vi(e._zod.def, {
    get shape() {
      const i = { ...e._zod.def.shape, ...n._zod.def.shape };
      return gi(this, "shape", i), i;
    },
    get catchall() {
      return n._zod.def.catchall;
    },
    checks: []
    // delete existing checks
  });
  return Ra(e, a);
}
function D3(e, n, a) {
  const i = vi(n._zod.def, {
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
      return gi(this, "shape", u), u;
    },
    checks: []
  });
  return Ra(n, i);
}
function k3(e, n, a) {
  const i = vi(n._zod.def, {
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
      return gi(this, "shape", u), u;
    },
    checks: []
  });
  return Ra(n, i);
}
function hs(e, n = 0) {
  if (e.aborted === !0)
    return !0;
  for (let a = n; a < e.issues.length; a++)
    if (e.issues[a]?.continue !== !0)
      return !0;
  return !1;
}
function H_(e, n) {
  return n.map((a) => {
    var i;
    return (i = a).path ?? (i.path = []), a.path.unshift(e), a;
  });
}
function Ju(e) {
  return typeof e == "string" ? e : e?.message;
}
function mi(e, n, a) {
  const i = { ...e, path: e.path ?? [] };
  if (!e.message) {
    const o = Ju(e.inst?._zod.def?.error?.(e)) ?? Ju(n?.error?.(e)) ?? Ju(a.customError?.(e)) ?? Ju(a.localeError?.(e)) ?? "Invalid input";
    i.message = o;
  }
  return delete i.inst, delete i.continue, n?.reportInput || delete i.input, i;
}
function Cp(e) {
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
const q_ = (e, n) => {
  e.name = "$ZodError", Object.defineProperty(e, "_zod", {
    value: e._zod,
    enumerable: !1
  }), Object.defineProperty(e, "issues", {
    value: n,
    enumerable: !1
  }), e.message = JSON.stringify(n, Gh, 2), Object.defineProperty(e, "toString", {
    value: () => e.message,
    enumerable: !1
  });
}, Z_ = ae("$ZodError", q_), G_ = ae("$ZodError", q_, { Parent: Error });
function M3(e, n = (a) => a.message) {
  const a = {}, i = [];
  for (const o of e.issues)
    o.path.length > 0 ? (a[o.path[0]] = a[o.path[0]] || [], a[o.path[0]].push(n(o))) : i.push(n(o));
  return { formErrors: i, fieldErrors: a };
}
function j3(e, n = (a) => a.message) {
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
        let c = a, d = 0;
        for (; d < u.path.length; ) {
          const f = u.path[d];
          d === u.path.length - 1 ? (c[f] = c[f] || { _errors: [] }, c[f]._errors.push(n(u))) : c[f] = c[f] || { _errors: [] }, c = c[f], d++;
        }
      }
  };
  return i(e), a;
}
const Ap = (e) => (n, a, i, o) => {
  const u = i ? Object.assign(i, { async: !1 }) : { async: !1 }, c = n._zod.run({ value: a, issues: [] }, u);
  if (c instanceof Promise)
    throw new ys();
  if (c.issues.length) {
    const d = new (o?.Err ?? e)(c.issues.map((f) => mi(f, u, pi())));
    throw U_(d, o?.callee), d;
  }
  return c.value;
}, Np = (e) => async (n, a, i, o) => {
  const u = i ? Object.assign(i, { async: !0 }) : { async: !0 };
  let c = n._zod.run({ value: a, issues: [] }, u);
  if (c instanceof Promise && (c = await c), c.issues.length) {
    const d = new (o?.Err ?? e)(c.issues.map((f) => mi(f, u, pi())));
    throw U_(d, o?.callee), d;
  }
  return c.value;
}, Oc = (e) => (n, a, i) => {
  const o = i ? { ...i, async: !1 } : { async: !1 }, u = n._zod.run({ value: a, issues: [] }, o);
  if (u instanceof Promise)
    throw new ys();
  return u.issues.length ? {
    success: !1,
    error: new (e ?? Z_)(u.issues.map((c) => mi(c, o, pi())))
  } : { success: !0, data: u.value };
}, R3 = /* @__PURE__ */ Oc(G_), Dc = (e) => async (n, a, i) => {
  const o = i ? Object.assign(i, { async: !0 }) : { async: !0 };
  let u = n._zod.run({ value: a, issues: [] }, o);
  return u instanceof Promise && (u = await u), u.issues.length ? {
    success: !1,
    error: new e(u.issues.map((c) => mi(c, o, pi())))
  } : { success: !0, data: u.value };
}, z3 = /* @__PURE__ */ Dc(G_), L3 = (e) => (n, a, i) => {
  const o = i ? Object.assign(i, { direction: "backward" }) : { direction: "backward" };
  return Ap(e)(n, a, o);
}, I3 = (e) => (n, a, i) => Ap(e)(n, a, i), P3 = (e) => async (n, a, i) => {
  const o = i ? Object.assign(i, { direction: "backward" }) : { direction: "backward" };
  return Np(e)(n, a, o);
}, B3 = (e) => async (n, a, i) => Np(e)(n, a, i), U3 = (e) => (n, a, i) => {
  const o = i ? Object.assign(i, { direction: "backward" }) : { direction: "backward" };
  return Oc(e)(n, a, o);
}, F3 = (e) => (n, a, i) => Oc(e)(n, a, i), H3 = (e) => async (n, a, i) => {
  const o = i ? Object.assign(i, { direction: "backward" }) : { direction: "backward" };
  return Dc(e)(n, a, o);
}, q3 = (e) => async (n, a, i) => Dc(e)(n, a, i), Z3 = /^[cC][^\s-]{8,}$/, G3 = /^[0-9a-z]+$/, V3 = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, Y3 = /^[0-9a-vA-V]{20}$/, $3 = /^[A-Za-z0-9]{27}$/, X3 = /^[a-zA-Z0-9_-]{21}$/, Q3 = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, J3 = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, r1 = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, K3 = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, W3 = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function eA() {
  return new RegExp(W3, "u");
}
const tA = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, nA = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, rA = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, aA = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, iA = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, V_ = /^[A-Za-z0-9_-]*$/, sA = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, oA = /^\+(?:[0-9]){6,14}[0-9]$/, Y_ = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", lA = /* @__PURE__ */ new RegExp(`^${Y_}$`);
function $_(e) {
  const n = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${n}` : e.precision === 0 ? `${n}:[0-5]\\d` : `${n}:[0-5]\\d\\.\\d{${e.precision}}` : `${n}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function uA(e) {
  return new RegExp(`^${$_(e)}$`);
}
function cA(e) {
  const n = $_({ precision: e.precision }), a = ["Z"];
  e.local && a.push(""), e.offset && a.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const i = `${n}(?:${a.join("|")})`;
  return new RegExp(`^${Y_}T(?:${i})$`);
}
const fA = (e) => {
  const n = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${n}$`);
}, dA = /^-?\d+$/, hA = /^-?\d+(?:\.\d+)?/, pA = /^[^A-Z]*$/, mA = /^[^a-z]*$/, wn = /* @__PURE__ */ ae("$ZodCheck", (e, n) => {
  var a;
  e._zod ?? (e._zod = {}), e._zod.def = n, (a = e._zod).onattach ?? (a.onattach = []);
}), X_ = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Q_ = /* @__PURE__ */ ae("$ZodCheckLessThan", (e, n) => {
  wn.init(e, n);
  const a = X_[typeof n.value];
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
}), J_ = /* @__PURE__ */ ae("$ZodCheckGreaterThan", (e, n) => {
  wn.init(e, n);
  const a = X_[typeof n.value];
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
}), gA = /* @__PURE__ */ ae("$ZodCheckMultipleOf", (e, n) => {
  wn.init(e, n), e._zod.onattach.push((a) => {
    var i;
    (i = a._zod.bag).multipleOf ?? (i.multipleOf = n.value);
  }), e._zod.check = (a) => {
    if (typeof a.value != typeof n.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof a.value == "bigint" ? a.value % n.value === BigInt(0) : b3(a.value, n.value) === 0) || a.issues.push({
      origin: typeof a.value,
      code: "not_multiple_of",
      divisor: n.value,
      input: a.value,
      inst: e,
      continue: !n.abort
    });
  };
}), vA = /* @__PURE__ */ ae("$ZodCheckNumberFormat", (e, n) => {
  wn.init(e, n), n.format = n.format || "float64";
  const a = n.format?.includes("int"), i = a ? "int" : "number", [o, u] = E3[n.format];
  e._zod.onattach.push((c) => {
    const d = c._zod.bag;
    d.format = n.format, d.minimum = o, d.maximum = u, a && (d.pattern = dA);
  }), e._zod.check = (c) => {
    const d = c.value;
    if (a) {
      if (!Number.isInteger(d)) {
        c.issues.push({
          expected: i,
          format: n.format,
          code: "invalid_type",
          continue: !1,
          input: d,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(d)) {
        d > 0 ? c.issues.push({
          input: d,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: i,
          continue: !n.abort
        }) : c.issues.push({
          input: d,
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
    d < o && c.issues.push({
      origin: "number",
      input: d,
      code: "too_small",
      minimum: o,
      inclusive: !0,
      inst: e,
      continue: !n.abort
    }), d > u && c.issues.push({
      origin: "number",
      input: d,
      code: "too_big",
      maximum: u,
      inst: e
    });
  };
}), yA = /* @__PURE__ */ ae("$ZodCheckMaxLength", (e, n) => {
  var a;
  wn.init(e, n), (a = e._zod.def).when ?? (a.when = (i) => {
    const o = i.value;
    return !wp(o) && o.length !== void 0;
  }), e._zod.onattach.push((i) => {
    const o = i._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    n.maximum < o && (i._zod.bag.maximum = n.maximum);
  }), e._zod.check = (i) => {
    const o = i.value;
    if (o.length <= n.maximum)
      return;
    const c = Cp(o);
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
}), _A = /* @__PURE__ */ ae("$ZodCheckMinLength", (e, n) => {
  var a;
  wn.init(e, n), (a = e._zod.def).when ?? (a.when = (i) => {
    const o = i.value;
    return !wp(o) && o.length !== void 0;
  }), e._zod.onattach.push((i) => {
    const o = i._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    n.minimum > o && (i._zod.bag.minimum = n.minimum);
  }), e._zod.check = (i) => {
    const o = i.value;
    if (o.length >= n.minimum)
      return;
    const c = Cp(o);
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
}), bA = /* @__PURE__ */ ae("$ZodCheckLengthEquals", (e, n) => {
  var a;
  wn.init(e, n), (a = e._zod.def).when ?? (a.when = (i) => {
    const o = i.value;
    return !wp(o) && o.length !== void 0;
  }), e._zod.onattach.push((i) => {
    const o = i._zod.bag;
    o.minimum = n.length, o.maximum = n.length, o.length = n.length;
  }), e._zod.check = (i) => {
    const o = i.value, u = o.length;
    if (u === n.length)
      return;
    const c = Cp(o), d = u > n.length;
    i.issues.push({
      origin: c,
      ...d ? { code: "too_big", maximum: n.length } : { code: "too_small", minimum: n.length },
      inclusive: !0,
      exact: !0,
      input: i.value,
      inst: e,
      continue: !n.abort
    });
  };
}), kc = /* @__PURE__ */ ae("$ZodCheckStringFormat", (e, n) => {
  var a, i;
  wn.init(e, n), e._zod.onattach.push((o) => {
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
}), SA = /* @__PURE__ */ ae("$ZodCheckRegex", (e, n) => {
  kc.init(e, n), e._zod.check = (a) => {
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
}), xA = /* @__PURE__ */ ae("$ZodCheckLowerCase", (e, n) => {
  n.pattern ?? (n.pattern = pA), kc.init(e, n);
}), wA = /* @__PURE__ */ ae("$ZodCheckUpperCase", (e, n) => {
  n.pattern ?? (n.pattern = mA), kc.init(e, n);
}), EA = /* @__PURE__ */ ae("$ZodCheckIncludes", (e, n) => {
  wn.init(e, n);
  const a = Tc(n.includes), i = new RegExp(typeof n.position == "number" ? `^.{${n.position}}${a}` : a);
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
}), CA = /* @__PURE__ */ ae("$ZodCheckStartsWith", (e, n) => {
  wn.init(e, n);
  const a = new RegExp(`^${Tc(n.prefix)}.*`);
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
}), AA = /* @__PURE__ */ ae("$ZodCheckEndsWith", (e, n) => {
  wn.init(e, n);
  const a = new RegExp(`.*${Tc(n.suffix)}$`);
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
}), NA = /* @__PURE__ */ ae("$ZodCheckOverwrite", (e, n) => {
  wn.init(e, n), e._zod.check = (a) => {
    a.value = n.tx(a.value);
  };
});
class TA {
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
const OA = {
  major: 4,
  minor: 1,
  patch: 12
}, Mt = /* @__PURE__ */ ae("$ZodType", (e, n) => {
  var a;
  e ?? (e = {}), e._zod.def = n, e._zod.bag = e._zod.bag || {}, e._zod.version = OA;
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
    const o = (c, d, f) => {
      let m = hs(c), g;
      for (const b of d) {
        if (b._zod.def.when) {
          if (!b._zod.def.when(c))
            continue;
        } else if (m)
          continue;
        const y = c.issues.length, v = b._zod.check(c);
        if (v instanceof Promise && f?.async === !1)
          throw new ys();
        if (g || v instanceof Promise)
          g = (g ?? Promise.resolve()).then(async () => {
            await v, c.issues.length !== y && (m || (m = hs(c, y)));
          });
        else {
          if (c.issues.length === y)
            continue;
          m || (m = hs(c, y));
        }
      }
      return g ? g.then(() => c) : c;
    }, u = (c, d, f) => {
      if (hs(c))
        return c.aborted = !0, c;
      const m = o(d, i, f);
      if (m instanceof Promise) {
        if (f.async === !1)
          throw new ys();
        return m.then((g) => e._zod.parse(g, f));
      }
      return e._zod.parse(m, f);
    };
    e._zod.run = (c, d) => {
      if (d.skipChecks)
        return e._zod.parse(c, d);
      if (d.direction === "backward") {
        const m = e._zod.parse({ value: c.value, issues: [] }, { ...d, skipChecks: !0 });
        return m instanceof Promise ? m.then((g) => u(g, c, d)) : u(m, c, d);
      }
      const f = e._zod.parse(c, d);
      if (f instanceof Promise) {
        if (d.async === !1)
          throw new ys();
        return f.then((m) => o(m, i, d));
      }
      return o(f, i, d);
    };
  }
  e["~standard"] = {
    validate: (o) => {
      try {
        const u = R3(e, o);
        return u.success ? { value: u.data } : { issues: u.error?.issues };
      } catch {
        return z3(e, o).then((c) => c.success ? { value: c.data } : { issues: c.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  };
}), Tp = /* @__PURE__ */ ae("$ZodString", (e, n) => {
  Mt.init(e, n), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? fA(e._zod.bag), e._zod.parse = (a, i) => {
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
}), mt = /* @__PURE__ */ ae("$ZodStringFormat", (e, n) => {
  kc.init(e, n), Tp.init(e, n);
}), DA = /* @__PURE__ */ ae("$ZodGUID", (e, n) => {
  n.pattern ?? (n.pattern = J3), mt.init(e, n);
}), kA = /* @__PURE__ */ ae("$ZodUUID", (e, n) => {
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
    n.pattern ?? (n.pattern = r1(i));
  } else
    n.pattern ?? (n.pattern = r1());
  mt.init(e, n);
}), MA = /* @__PURE__ */ ae("$ZodEmail", (e, n) => {
  n.pattern ?? (n.pattern = K3), mt.init(e, n);
}), jA = /* @__PURE__ */ ae("$ZodURL", (e, n) => {
  mt.init(e, n), e._zod.check = (a) => {
    try {
      const i = a.value.trim(), o = new URL(i);
      n.hostname && (n.hostname.lastIndex = 0, n.hostname.test(o.hostname) || a.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: sA.source,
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
}), RA = /* @__PURE__ */ ae("$ZodEmoji", (e, n) => {
  n.pattern ?? (n.pattern = eA()), mt.init(e, n);
}), zA = /* @__PURE__ */ ae("$ZodNanoID", (e, n) => {
  n.pattern ?? (n.pattern = X3), mt.init(e, n);
}), LA = /* @__PURE__ */ ae("$ZodCUID", (e, n) => {
  n.pattern ?? (n.pattern = Z3), mt.init(e, n);
}), IA = /* @__PURE__ */ ae("$ZodCUID2", (e, n) => {
  n.pattern ?? (n.pattern = G3), mt.init(e, n);
}), PA = /* @__PURE__ */ ae("$ZodULID", (e, n) => {
  n.pattern ?? (n.pattern = V3), mt.init(e, n);
}), BA = /* @__PURE__ */ ae("$ZodXID", (e, n) => {
  n.pattern ?? (n.pattern = Y3), mt.init(e, n);
}), UA = /* @__PURE__ */ ae("$ZodKSUID", (e, n) => {
  n.pattern ?? (n.pattern = $3), mt.init(e, n);
}), FA = /* @__PURE__ */ ae("$ZodISODateTime", (e, n) => {
  n.pattern ?? (n.pattern = cA(n)), mt.init(e, n);
}), HA = /* @__PURE__ */ ae("$ZodISODate", (e, n) => {
  n.pattern ?? (n.pattern = lA), mt.init(e, n);
}), qA = /* @__PURE__ */ ae("$ZodISOTime", (e, n) => {
  n.pattern ?? (n.pattern = uA(n)), mt.init(e, n);
}), ZA = /* @__PURE__ */ ae("$ZodISODuration", (e, n) => {
  n.pattern ?? (n.pattern = Q3), mt.init(e, n);
}), GA = /* @__PURE__ */ ae("$ZodIPv4", (e, n) => {
  n.pattern ?? (n.pattern = tA), mt.init(e, n), e._zod.onattach.push((a) => {
    const i = a._zod.bag;
    i.format = "ipv4";
  });
}), VA = /* @__PURE__ */ ae("$ZodIPv6", (e, n) => {
  n.pattern ?? (n.pattern = nA), mt.init(e, n), e._zod.onattach.push((a) => {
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
}), YA = /* @__PURE__ */ ae("$ZodCIDRv4", (e, n) => {
  n.pattern ?? (n.pattern = rA), mt.init(e, n);
}), $A = /* @__PURE__ */ ae("$ZodCIDRv6", (e, n) => {
  n.pattern ?? (n.pattern = aA), mt.init(e, n), e._zod.check = (a) => {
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
function K_(e) {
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
const XA = /* @__PURE__ */ ae("$ZodBase64", (e, n) => {
  n.pattern ?? (n.pattern = iA), mt.init(e, n), e._zod.onattach.push((a) => {
    a._zod.bag.contentEncoding = "base64";
  }), e._zod.check = (a) => {
    K_(a.value) || a.issues.push({
      code: "invalid_format",
      format: "base64",
      input: a.value,
      inst: e,
      continue: !n.abort
    });
  };
});
function QA(e) {
  if (!V_.test(e))
    return !1;
  const n = e.replace(/[-_]/g, (i) => i === "-" ? "+" : "/"), a = n.padEnd(Math.ceil(n.length / 4) * 4, "=");
  return K_(a);
}
const JA = /* @__PURE__ */ ae("$ZodBase64URL", (e, n) => {
  n.pattern ?? (n.pattern = V_), mt.init(e, n), e._zod.onattach.push((a) => {
    a._zod.bag.contentEncoding = "base64url";
  }), e._zod.check = (a) => {
    QA(a.value) || a.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: a.value,
      inst: e,
      continue: !n.abort
    });
  };
}), KA = /* @__PURE__ */ ae("$ZodE164", (e, n) => {
  n.pattern ?? (n.pattern = oA), mt.init(e, n);
});
function WA(e, n = null) {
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
const e4 = /* @__PURE__ */ ae("$ZodJWT", (e, n) => {
  mt.init(e, n), e._zod.check = (a) => {
    WA(a.value, n.alg) || a.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: a.value,
      inst: e,
      continue: !n.abort
    });
  };
}), W_ = /* @__PURE__ */ ae("$ZodNumber", (e, n) => {
  Mt.init(e, n), e._zod.pattern = e._zod.bag.pattern ?? hA, e._zod.parse = (a, i) => {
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
}), t4 = /* @__PURE__ */ ae("$ZodNumber", (e, n) => {
  vA.init(e, n), W_.init(e, n);
}), n4 = /* @__PURE__ */ ae("$ZodUnknown", (e, n) => {
  Mt.init(e, n), e._zod.parse = (a) => a;
}), r4 = /* @__PURE__ */ ae("$ZodNever", (e, n) => {
  Mt.init(e, n), e._zod.parse = (a, i) => (a.issues.push({
    expected: "never",
    code: "invalid_type",
    input: a.value,
    inst: e
  }), a);
});
function a1(e, n, a) {
  e.issues.length && n.issues.push(...H_(a, e.issues)), n.value[a] = e.value;
}
const a4 = /* @__PURE__ */ ae("$ZodArray", (e, n) => {
  Mt.init(e, n), e._zod.parse = (a, i) => {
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
      const d = o[c], f = n.element._zod.run({
        value: d,
        issues: []
      }, i);
      f instanceof Promise ? u.push(f.then((m) => a1(m, a, c))) : a1(f, a, c);
    }
    return u.length ? Promise.all(u).then(() => a) : a;
  };
});
function xc(e, n, a, i) {
  e.issues.length && n.issues.push(...H_(a, e.issues)), e.value === void 0 ? a in i && (n.value[a] = void 0) : n.value[a] = e.value;
}
function eb(e) {
  const n = Object.keys(e.shape);
  for (const i of n)
    if (!e.shape?.[i]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${i}": expected a Zod schema`);
  const a = w3(e.shape);
  return {
    ...e,
    keys: n,
    keySet: new Set(n),
    numKeys: n.length,
    optionalKeys: new Set(a)
  };
}
function tb(e, n, a, i, o, u) {
  const c = [], d = o.keySet, f = o.catchall._zod, m = f.def.type;
  for (const g of Object.keys(n)) {
    if (d.has(g))
      continue;
    if (m === "never") {
      c.push(g);
      continue;
    }
    const b = f.run({ value: n[g], issues: [] }, i);
    b instanceof Promise ? e.push(b.then((y) => xc(y, a, g, n))) : xc(b, a, g, n);
  }
  return c.length && a.issues.push({
    code: "unrecognized_keys",
    keys: c,
    input: n,
    inst: u
  }), e.length ? Promise.all(e).then(() => a) : a;
}
const i4 = /* @__PURE__ */ ae("$ZodObject", (e, n) => {
  if (Mt.init(e, n), !Object.getOwnPropertyDescriptor(n, "shape")?.get) {
    const d = n.shape;
    Object.defineProperty(n, "shape", {
      get: () => {
        const f = { ...d };
        return Object.defineProperty(n, "shape", {
          value: f
        }), f;
      }
    });
  }
  const i = xp(() => eb(n));
  ct(e._zod, "propValues", () => {
    const d = n.shape, f = {};
    for (const m in d) {
      const g = d[m]._zod;
      if (g.values) {
        f[m] ?? (f[m] = /* @__PURE__ */ new Set());
        for (const b of g.values)
          f[m].add(b);
      }
    }
    return f;
  });
  const o = Sc, u = n.catchall;
  let c;
  e._zod.parse = (d, f) => {
    c ?? (c = i.value);
    const m = d.value;
    if (!o(m))
      return d.issues.push({
        expected: "object",
        code: "invalid_type",
        input: m,
        inst: e
      }), d;
    d.value = {};
    const g = [], b = c.shape;
    for (const y of c.keys) {
      const p = b[y]._zod.run({ value: m[y], issues: [] }, f);
      p instanceof Promise ? g.push(p.then((S) => xc(S, d, y, m))) : xc(p, d, y, m);
    }
    return u ? tb(g, m, d, f, i.value, e) : g.length ? Promise.all(g).then(() => d) : d;
  };
}), s4 = /* @__PURE__ */ ae("$ZodObjectJIT", (e, n) => {
  i4.init(e, n);
  const a = e._zod.parse, i = xp(() => eb(n)), o = (y) => {
    const v = new TA(["shape", "payload", "ctx"]), p = i.value, S = (D) => {
      const E = n1(D);
      return `shape[${E}]._zod.run({ value: input[${E}], issues: [] }, ctx)`;
    };
    v.write("const input = payload.value;");
    const w = /* @__PURE__ */ Object.create(null);
    let T = 0;
    for (const D of p.keys)
      w[D] = `key_${T++}`;
    v.write("const newResult = {};");
    for (const D of p.keys) {
      const E = w[D], N = n1(D);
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
  const c = Sc, d = !P_.jitless, m = d && S3.value, g = n.catchall;
  let b;
  e._zod.parse = (y, v) => {
    b ?? (b = i.value);
    const p = y.value;
    return c(p) ? d && m && v?.async === !1 && v.jitless !== !0 ? (u || (u = o(n.shape)), y = u(y, v), g ? tb([], p, y, v, b, e) : y) : a(y, v) : (y.issues.push({
      expected: "object",
      code: "invalid_type",
      input: p,
      inst: e
    }), y);
  };
});
function i1(e, n, a, i) {
  for (const u of e)
    if (u.issues.length === 0)
      return n.value = u.value, n;
  const o = e.filter((u) => !hs(u));
  return o.length === 1 ? (n.value = o[0].value, o[0]) : (n.issues.push({
    code: "invalid_union",
    input: n.value,
    inst: a,
    errors: e.map((u) => u.issues.map((c) => mi(c, i, pi())))
  }), n);
}
const o4 = /* @__PURE__ */ ae("$ZodUnion", (e, n) => {
  Mt.init(e, n), ct(e._zod, "optin", () => n.options.some((o) => o._zod.optin === "optional") ? "optional" : void 0), ct(e._zod, "optout", () => n.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), ct(e._zod, "values", () => {
    if (n.options.every((o) => o._zod.values))
      return new Set(n.options.flatMap((o) => Array.from(o._zod.values)));
  }), ct(e._zod, "pattern", () => {
    if (n.options.every((o) => o._zod.pattern)) {
      const o = n.options.map((u) => u._zod.pattern);
      return new RegExp(`^(${o.map((u) => Ep(u.source)).join("|")})$`);
    }
  });
  const a = n.options.length === 1, i = n.options[0]._zod.run;
  e._zod.parse = (o, u) => {
    if (a)
      return i(o, u);
    let c = !1;
    const d = [];
    for (const f of n.options) {
      const m = f._zod.run({
        value: o.value,
        issues: []
      }, u);
      if (m instanceof Promise)
        d.push(m), c = !0;
      else {
        if (m.issues.length === 0)
          return m;
        d.push(m);
      }
    }
    return c ? Promise.all(d).then((f) => i1(f, o, e, u)) : i1(d, o, e, u);
  };
}), l4 = /* @__PURE__ */ ae("$ZodIntersection", (e, n) => {
  Mt.init(e, n), e._zod.parse = (a, i) => {
    const o = a.value, u = n.left._zod.run({ value: o, issues: [] }, i), c = n.right._zod.run({ value: o, issues: [] }, i);
    return u instanceof Promise || c instanceof Promise ? Promise.all([u, c]).then(([f, m]) => s1(a, f, m)) : s1(a, u, c);
  };
});
function Vh(e, n) {
  if (e === n)
    return { valid: !0, data: e };
  if (e instanceof Date && n instanceof Date && +e == +n)
    return { valid: !0, data: e };
  if (Vo(e) && Vo(n)) {
    const a = Object.keys(n), i = Object.keys(e).filter((u) => a.indexOf(u) !== -1), o = { ...e, ...n };
    for (const u of i) {
      const c = Vh(e[u], n[u]);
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
      const o = e[i], u = n[i], c = Vh(o, u);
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
function s1(e, n, a) {
  if (n.issues.length && e.issues.push(...n.issues), a.issues.length && e.issues.push(...a.issues), hs(e))
    return e;
  const i = Vh(n.value, a.value);
  if (!i.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(i.mergeErrorPath)}`);
  return e.value = i.data, e;
}
const u4 = /* @__PURE__ */ ae("$ZodEnum", (e, n) => {
  Mt.init(e, n);
  const a = B_(n.entries), i = new Set(a);
  e._zod.values = i, e._zod.pattern = new RegExp(`^(${a.filter((o) => x3.has(typeof o)).map((o) => typeof o == "string" ? Tc(o) : o.toString()).join("|")})$`), e._zod.parse = (o, u) => {
    const c = o.value;
    return i.has(c) || o.issues.push({
      code: "invalid_value",
      values: a,
      input: c,
      inst: e
    }), o;
  };
}), c4 = /* @__PURE__ */ ae("$ZodTransform", (e, n) => {
  Mt.init(e, n), e._zod.parse = (a, i) => {
    if (i.direction === "backward")
      throw new I_(e.constructor.name);
    const o = n.transform(a.value, a);
    if (i.async)
      return (o instanceof Promise ? o : Promise.resolve(o)).then((c) => (a.value = c, a));
    if (o instanceof Promise)
      throw new ys();
    return a.value = o, a;
  };
});
function o1(e, n) {
  return e.issues.length && n === void 0 ? { issues: [], value: void 0 } : e;
}
const f4 = /* @__PURE__ */ ae("$ZodOptional", (e, n) => {
  Mt.init(e, n), e._zod.optin = "optional", e._zod.optout = "optional", ct(e._zod, "values", () => n.innerType._zod.values ? /* @__PURE__ */ new Set([...n.innerType._zod.values, void 0]) : void 0), ct(e._zod, "pattern", () => {
    const a = n.innerType._zod.pattern;
    return a ? new RegExp(`^(${Ep(a.source)})?$`) : void 0;
  }), e._zod.parse = (a, i) => {
    if (n.innerType._zod.optin === "optional") {
      const o = n.innerType._zod.run(a, i);
      return o instanceof Promise ? o.then((u) => o1(u, a.value)) : o1(o, a.value);
    }
    return a.value === void 0 ? a : n.innerType._zod.run(a, i);
  };
}), d4 = /* @__PURE__ */ ae("$ZodNullable", (e, n) => {
  Mt.init(e, n), ct(e._zod, "optin", () => n.innerType._zod.optin), ct(e._zod, "optout", () => n.innerType._zod.optout), ct(e._zod, "pattern", () => {
    const a = n.innerType._zod.pattern;
    return a ? new RegExp(`^(${Ep(a.source)}|null)$`) : void 0;
  }), ct(e._zod, "values", () => n.innerType._zod.values ? /* @__PURE__ */ new Set([...n.innerType._zod.values, null]) : void 0), e._zod.parse = (a, i) => a.value === null ? a : n.innerType._zod.run(a, i);
}), h4 = /* @__PURE__ */ ae("$ZodDefault", (e, n) => {
  Mt.init(e, n), e._zod.optin = "optional", ct(e._zod, "values", () => n.innerType._zod.values), e._zod.parse = (a, i) => {
    if (i.direction === "backward")
      return n.innerType._zod.run(a, i);
    if (a.value === void 0)
      return a.value = n.defaultValue, a;
    const o = n.innerType._zod.run(a, i);
    return o instanceof Promise ? o.then((u) => l1(u, n)) : l1(o, n);
  };
});
function l1(e, n) {
  return e.value === void 0 && (e.value = n.defaultValue), e;
}
const p4 = /* @__PURE__ */ ae("$ZodPrefault", (e, n) => {
  Mt.init(e, n), e._zod.optin = "optional", ct(e._zod, "values", () => n.innerType._zod.values), e._zod.parse = (a, i) => (i.direction === "backward" || a.value === void 0 && (a.value = n.defaultValue), n.innerType._zod.run(a, i));
}), m4 = /* @__PURE__ */ ae("$ZodNonOptional", (e, n) => {
  Mt.init(e, n), ct(e._zod, "values", () => {
    const a = n.innerType._zod.values;
    return a ? new Set([...a].filter((i) => i !== void 0)) : void 0;
  }), e._zod.parse = (a, i) => {
    const o = n.innerType._zod.run(a, i);
    return o instanceof Promise ? o.then((u) => u1(u, e)) : u1(o, e);
  };
});
function u1(e, n) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: n
  }), e;
}
const g4 = /* @__PURE__ */ ae("$ZodCatch", (e, n) => {
  Mt.init(e, n), ct(e._zod, "optin", () => n.innerType._zod.optin), ct(e._zod, "optout", () => n.innerType._zod.optout), ct(e._zod, "values", () => n.innerType._zod.values), e._zod.parse = (a, i) => {
    if (i.direction === "backward")
      return n.innerType._zod.run(a, i);
    const o = n.innerType._zod.run(a, i);
    return o instanceof Promise ? o.then((u) => (a.value = u.value, u.issues.length && (a.value = n.catchValue({
      ...a,
      error: {
        issues: u.issues.map((c) => mi(c, i, pi()))
      },
      input: a.value
    }), a.issues = []), a)) : (a.value = o.value, o.issues.length && (a.value = n.catchValue({
      ...a,
      error: {
        issues: o.issues.map((u) => mi(u, i, pi()))
      },
      input: a.value
    }), a.issues = []), a);
  };
}), v4 = /* @__PURE__ */ ae("$ZodPipe", (e, n) => {
  Mt.init(e, n), ct(e._zod, "values", () => n.in._zod.values), ct(e._zod, "optin", () => n.in._zod.optin), ct(e._zod, "optout", () => n.out._zod.optout), ct(e._zod, "propValues", () => n.in._zod.propValues), e._zod.parse = (a, i) => {
    if (i.direction === "backward") {
      const u = n.out._zod.run(a, i);
      return u instanceof Promise ? u.then((c) => Ku(c, n.in, i)) : Ku(u, n.in, i);
    }
    const o = n.in._zod.run(a, i);
    return o instanceof Promise ? o.then((u) => Ku(u, n.out, i)) : Ku(o, n.out, i);
  };
});
function Ku(e, n, a) {
  return e.issues.length ? (e.aborted = !0, e) : n._zod.run({ value: e.value, issues: e.issues }, a);
}
const y4 = /* @__PURE__ */ ae("$ZodReadonly", (e, n) => {
  Mt.init(e, n), ct(e._zod, "propValues", () => n.innerType._zod.propValues), ct(e._zod, "values", () => n.innerType._zod.values), ct(e._zod, "optin", () => n.innerType._zod.optin), ct(e._zod, "optout", () => n.innerType._zod.optout), e._zod.parse = (a, i) => {
    if (i.direction === "backward")
      return n.innerType._zod.run(a, i);
    const o = n.innerType._zod.run(a, i);
    return o instanceof Promise ? o.then(c1) : c1(o);
  };
});
function c1(e) {
  return e.value = Object.freeze(e.value), e;
}
const _4 = /* @__PURE__ */ ae("$ZodCustom", (e, n) => {
  wn.init(e, n), Mt.init(e, n), e._zod.parse = (a, i) => a, e._zod.check = (a) => {
    const i = a.value, o = n.fn(i);
    if (o instanceof Promise)
      return o.then((u) => f1(u, a, i, e));
    f1(o, a, i, e);
  };
});
function f1(e, n, a, i) {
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
class nb {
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
function b4() {
  return new nb();
}
const Po = /* @__PURE__ */ b4();
function S4(e, n) {
  return new e({
    type: "string",
    ...Ee(n)
  });
}
function x4(e, n) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function d1(e, n) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function w4(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function E4(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...Ee(n)
  });
}
function C4(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...Ee(n)
  });
}
function A4(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...Ee(n)
  });
}
function N4(e, n) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function T4(e, n) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function O4(e, n) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function D4(e, n) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function k4(e, n) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function M4(e, n) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function j4(e, n) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function R4(e, n) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function z4(e, n) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function L4(e, n) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function I4(e, n) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function P4(e, n) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function B4(e, n) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function U4(e, n) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function F4(e, n) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function H4(e, n) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Ee(n)
  });
}
function q4(e, n) {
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
function Z4(e, n) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...Ee(n)
  });
}
function G4(e, n) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Ee(n)
  });
}
function V4(e, n) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Ee(n)
  });
}
function Y4(e, n) {
  return new e({
    type: "number",
    checks: [],
    ...Ee(n)
  });
}
function $4(e, n) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Ee(n)
  });
}
function X4(e) {
  return new e({
    type: "unknown"
  });
}
function Q4(e, n) {
  return new e({
    type: "never",
    ...Ee(n)
  });
}
function h1(e, n) {
  return new Q_({
    check: "less_than",
    ...Ee(n),
    value: e,
    inclusive: !1
  });
}
function yh(e, n) {
  return new Q_({
    check: "less_than",
    ...Ee(n),
    value: e,
    inclusive: !0
  });
}
function p1(e, n) {
  return new J_({
    check: "greater_than",
    ...Ee(n),
    value: e,
    inclusive: !1
  });
}
function _h(e, n) {
  return new J_({
    check: "greater_than",
    ...Ee(n),
    value: e,
    inclusive: !0
  });
}
function m1(e, n) {
  return new gA({
    check: "multiple_of",
    ...Ee(n),
    value: e
  });
}
function rb(e, n) {
  return new yA({
    check: "max_length",
    ...Ee(n),
    maximum: e
  });
}
function wc(e, n) {
  return new _A({
    check: "min_length",
    ...Ee(n),
    minimum: e
  });
}
function ab(e, n) {
  return new bA({
    check: "length_equals",
    ...Ee(n),
    length: e
  });
}
function J4(e, n) {
  return new SA({
    check: "string_format",
    format: "regex",
    ...Ee(n),
    pattern: e
  });
}
function K4(e) {
  return new xA({
    check: "string_format",
    format: "lowercase",
    ...Ee(e)
  });
}
function W4(e) {
  return new wA({
    check: "string_format",
    format: "uppercase",
    ...Ee(e)
  });
}
function eN(e, n) {
  return new EA({
    check: "string_format",
    format: "includes",
    ...Ee(n),
    includes: e
  });
}
function tN(e, n) {
  return new CA({
    check: "string_format",
    format: "starts_with",
    ...Ee(n),
    prefix: e
  });
}
function nN(e, n) {
  return new AA({
    check: "string_format",
    format: "ends_with",
    ...Ee(n),
    suffix: e
  });
}
function tl(e) {
  return new NA({
    check: "overwrite",
    tx: e
  });
}
function rN(e) {
  return tl((n) => n.normalize(e));
}
function aN() {
  return tl((e) => e.trim());
}
function iN() {
  return tl((e) => e.toLowerCase());
}
function sN() {
  return tl((e) => e.toUpperCase());
}
function oN(e, n, a) {
  return new e({
    type: "array",
    element: n,
    // get element() {
    //   return element;
    // },
    ...Ee(a)
  });
}
function lN(e, n, a) {
  return new e({
    type: "custom",
    check: "custom",
    fn: n,
    ...Ee(a)
  });
}
function uN(e) {
  const n = cN((a) => (a.addIssue = (i) => {
    if (typeof i == "string")
      a.issues.push(Yo(i, a.value, n._zod.def));
    else {
      const o = i;
      o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), o.input ?? (o.input = a.value), o.inst ?? (o.inst = n), o.continue ?? (o.continue = !n._zod.def.abort), a.issues.push(Yo(o));
    }
  }, e(a.value, a)));
  return n;
}
function cN(e, n) {
  const a = new wn({
    check: "custom",
    ...Ee(n)
  });
  return a._zod.check = e, a;
}
class g1 {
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
    const d = { schema: {}, count: 1, cycle: void 0, path: a.path };
    this.seen.set(n, d);
    const f = n._zod.toJSONSchema?.();
    if (f)
      d.schema = f;
    else {
      const b = {
        ...a,
        schemaPath: [...a.schemaPath, n],
        path: a.path
      }, y = n._zod.parent;
      if (y)
        d.ref = y, this.process(y, b), this.seen.get(y).isParent = !0;
      else {
        const v = d.schema;
        switch (o.type) {
          case "string": {
            const p = v;
            p.type = "string";
            const { minimum: S, maximum: w, format: T, patterns: A, contentEncoding: D } = n._zod.bag;
            if (typeof S == "number" && (p.minLength = S), typeof w == "number" && (p.maxLength = w), T && (p.format = u[T] ?? T, p.format === "" && delete p.format), D && (p.contentEncoding = D), A && A.size > 0) {
              const E = [...A];
              E.length === 1 ? p.pattern = E[0].source : E.length > 1 && (d.schema.allOf = [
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
            const p = v, S = B_(o.entries);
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
            this.target === "openapi-3.0" ? (d.ref = o.innerType, v.nullable = !0) : v.anyOf = [p, { type: "null" }];
            break;
          }
          case "nonoptional": {
            this.process(o.innerType, b), d.ref = o.innerType;
            break;
          }
          case "success": {
            const p = v;
            p.type = "boolean";
            break;
          }
          case "default": {
            this.process(o.innerType, b), d.ref = o.innerType, v.default = JSON.parse(JSON.stringify(o.defaultValue));
            break;
          }
          case "prefault": {
            this.process(o.innerType, b), d.ref = o.innerType, this.io === "input" && (v._prefault = JSON.parse(JSON.stringify(o.defaultValue)));
            break;
          }
          case "catch": {
            this.process(o.innerType, b), d.ref = o.innerType;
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
            this.process(p, b), d.ref = p;
            break;
          }
          case "readonly": {
            this.process(o.innerType, b), d.ref = o.innerType, v.readOnly = !0;
            break;
          }
          // passthrough types
          case "promise": {
            this.process(o.innerType, b), d.ref = o.innerType;
            break;
          }
          case "optional": {
            this.process(o.innerType, b), d.ref = o.innerType;
            break;
          }
          case "lazy": {
            const p = n._zod.innerType;
            this.process(p, b), d.ref = p;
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
    return m && Object.assign(d.schema, m), this.io === "input" && Lt(n) && (delete d.schema.examples, delete d.schema.default), this.io === "input" && d.schema._prefault && ((i = d.schema).default ?? (i.default = d.schema._prefault)), delete d.schema._prefault, this.seen.get(n).schema;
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
    const d = (g, b) => {
      const y = this.seen.get(g), v = y.def ?? y.schema, p = { ...v };
      if (y.ref === null)
        return;
      const S = y.ref;
      if (y.ref = null, S) {
        d(S, b);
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
      d(g[0], { target: this.target });
    const f = {};
    if (this.target === "draft-2020-12" ? f.$schema = "https://json-schema.org/draft/2020-12/schema" : this.target === "draft-7" ? f.$schema = "http://json-schema.org/draft-07/schema#" : this.target === "draft-4" ? f.$schema = "http://json-schema.org/draft-04/schema#" : this.target === "openapi-3.0" || console.warn(`Invalid target: ${this.target}`), i.external?.uri) {
      const g = i.external.registry.get(n)?.id;
      if (!g)
        throw new Error("Schema is missing an `id` property");
      f.$id = i.external.uri(g);
    }
    Object.assign(f, o.def);
    const m = i.external?.defs ?? {};
    for (const g of this.seen.entries()) {
      const b = g[1];
      b.def && b.defId && (m[b.defId] = b.def);
    }
    i.external || Object.keys(m).length > 0 && (this.target === "draft-2020-12" ? f.$defs = m : f.definitions = m);
    try {
      return JSON.parse(JSON.stringify(f));
    } catch {
      throw new Error("Error converting schema to JSON.");
    }
  }
}
function fN(e, n) {
  if (e instanceof nb) {
    const i = new g1(n), o = {};
    for (const d of e._idmap.entries()) {
      const [f, m] = d;
      i.process(m);
    }
    const u = {}, c = {
      registry: e,
      uri: n?.uri,
      defs: o
    };
    for (const d of e._idmap.entries()) {
      const [f, m] = d;
      u[f] = i.emit(m, {
        ...n,
        external: c
      });
    }
    if (Object.keys(o).length > 0) {
      const d = i.target === "draft-2020-12" ? "$defs" : "definitions";
      u.__shared = {
        [d]: o
      };
    }
    return { schemas: u };
  }
  const a = new g1(n);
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
const dN = /* @__PURE__ */ ae("ZodISODateTime", (e, n) => {
  FA.init(e, n), _t.init(e, n);
});
function hN(e) {
  return q4(dN, e);
}
const pN = /* @__PURE__ */ ae("ZodISODate", (e, n) => {
  HA.init(e, n), _t.init(e, n);
});
function mN(e) {
  return Z4(pN, e);
}
const gN = /* @__PURE__ */ ae("ZodISOTime", (e, n) => {
  qA.init(e, n), _t.init(e, n);
});
function vN(e) {
  return G4(gN, e);
}
const yN = /* @__PURE__ */ ae("ZodISODuration", (e, n) => {
  ZA.init(e, n), _t.init(e, n);
});
function _N(e) {
  return V4(yN, e);
}
const bN = (e, n) => {
  Z_.init(e, n), e.name = "ZodError", Object.defineProperties(e, {
    format: {
      value: (a) => j3(e, a)
      // enumerable: false,
    },
    flatten: {
      value: (a) => M3(e, a)
      // enumerable: false,
    },
    addIssue: {
      value: (a) => {
        e.issues.push(a), e.message = JSON.stringify(e.issues, Gh, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (a) => {
        e.issues.push(...a), e.message = JSON.stringify(e.issues, Gh, 2);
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
}, Kn = ae("ZodError", bN, {
  Parent: Error
}), SN = /* @__PURE__ */ Ap(Kn), xN = /* @__PURE__ */ Np(Kn), wN = /* @__PURE__ */ Oc(Kn), EN = /* @__PURE__ */ Dc(Kn), CN = /* @__PURE__ */ L3(Kn), AN = /* @__PURE__ */ I3(Kn), NN = /* @__PURE__ */ P3(Kn), TN = /* @__PURE__ */ B3(Kn), ON = /* @__PURE__ */ U3(Kn), DN = /* @__PURE__ */ F3(Kn), kN = /* @__PURE__ */ H3(Kn), MN = /* @__PURE__ */ q3(Kn), Pt = /* @__PURE__ */ ae("ZodType", (e, n) => (Mt.init(e, n), e.def = n, e.type = n.type, Object.defineProperty(e, "_def", { value: n }), e.check = (...a) => e.clone(vi(n, {
  checks: [
    ...n.checks ?? [],
    ...a.map((i) => typeof i == "function" ? { _zod: { check: i, def: { check: "custom" }, onattach: [] } } : i)
  ]
})), e.clone = (a, i) => Ra(e, a, i), e.brand = () => e, e.register = ((a, i) => (a.add(e, i), e)), e.parse = (a, i) => SN(e, a, i, { callee: e.parse }), e.safeParse = (a, i) => wN(e, a, i), e.parseAsync = async (a, i) => xN(e, a, i, { callee: e.parseAsync }), e.safeParseAsync = async (a, i) => EN(e, a, i), e.spa = e.safeParseAsync, e.encode = (a, i) => CN(e, a, i), e.decode = (a, i) => AN(e, a, i), e.encodeAsync = async (a, i) => NN(e, a, i), e.decodeAsync = async (a, i) => TN(e, a, i), e.safeEncode = (a, i) => ON(e, a, i), e.safeDecode = (a, i) => DN(e, a, i), e.safeEncodeAsync = async (a, i) => kN(e, a, i), e.safeDecodeAsync = async (a, i) => MN(e, a, i), e.refine = (a, i) => e.check(ST(a, i)), e.superRefine = (a) => e.check(xT(a)), e.overwrite = (a) => e.check(tl(a)), e.optional = () => b1(e), e.nullable = () => S1(e), e.nullish = () => b1(S1(e)), e.nonoptional = (a) => pT(e, a), e.array = () => ur(e), e.or = (a) => aT([e, a]), e.and = (a) => sT(e, a), e.transform = (a) => x1(e, lT(a)), e.default = (a) => fT(e, a), e.prefault = (a) => hT(e, a), e.catch = (a) => gT(e, a), e.pipe = (a) => x1(e, a), e.readonly = () => _T(e), e.describe = (a) => {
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
}, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e)), ib = /* @__PURE__ */ ae("_ZodString", (e, n) => {
  Tp.init(e, n), Pt.init(e, n);
  const a = e._zod.bag;
  e.format = a.format ?? null, e.minLength = a.minimum ?? null, e.maxLength = a.maximum ?? null, e.regex = (...i) => e.check(J4(...i)), e.includes = (...i) => e.check(eN(...i)), e.startsWith = (...i) => e.check(tN(...i)), e.endsWith = (...i) => e.check(nN(...i)), e.min = (...i) => e.check(wc(...i)), e.max = (...i) => e.check(rb(...i)), e.length = (...i) => e.check(ab(...i)), e.nonempty = (...i) => e.check(wc(1, ...i)), e.lowercase = (i) => e.check(K4(i)), e.uppercase = (i) => e.check(W4(i)), e.trim = () => e.check(aN()), e.normalize = (...i) => e.check(rN(...i)), e.toLowerCase = () => e.check(iN()), e.toUpperCase = () => e.check(sN());
}), jN = /* @__PURE__ */ ae("ZodString", (e, n) => {
  Tp.init(e, n), ib.init(e, n), e.email = (a) => e.check(x4(RN, a)), e.url = (a) => e.check(N4(zN, a)), e.jwt = (a) => e.check(H4(QN, a)), e.emoji = (a) => e.check(T4(LN, a)), e.guid = (a) => e.check(d1(v1, a)), e.uuid = (a) => e.check(w4(Wu, a)), e.uuidv4 = (a) => e.check(E4(Wu, a)), e.uuidv6 = (a) => e.check(C4(Wu, a)), e.uuidv7 = (a) => e.check(A4(Wu, a)), e.nanoid = (a) => e.check(O4(IN, a)), e.guid = (a) => e.check(d1(v1, a)), e.cuid = (a) => e.check(D4(PN, a)), e.cuid2 = (a) => e.check(k4(BN, a)), e.ulid = (a) => e.check(M4(UN, a)), e.base64 = (a) => e.check(B4(YN, a)), e.base64url = (a) => e.check(U4($N, a)), e.xid = (a) => e.check(j4(FN, a)), e.ksuid = (a) => e.check(R4(HN, a)), e.ipv4 = (a) => e.check(z4(qN, a)), e.ipv6 = (a) => e.check(L4(ZN, a)), e.cidrv4 = (a) => e.check(I4(GN, a)), e.cidrv6 = (a) => e.check(P4(VN, a)), e.e164 = (a) => e.check(F4(XN, a)), e.datetime = (a) => e.check(hN(a)), e.date = (a) => e.check(mN(a)), e.time = (a) => e.check(vN(a)), e.duration = (a) => e.check(_N(a));
});
function Qn(e) {
  return S4(jN, e);
}
const _t = /* @__PURE__ */ ae("ZodStringFormat", (e, n) => {
  mt.init(e, n), ib.init(e, n);
}), RN = /* @__PURE__ */ ae("ZodEmail", (e, n) => {
  MA.init(e, n), _t.init(e, n);
}), v1 = /* @__PURE__ */ ae("ZodGUID", (e, n) => {
  DA.init(e, n), _t.init(e, n);
}), Wu = /* @__PURE__ */ ae("ZodUUID", (e, n) => {
  kA.init(e, n), _t.init(e, n);
}), zN = /* @__PURE__ */ ae("ZodURL", (e, n) => {
  jA.init(e, n), _t.init(e, n);
}), LN = /* @__PURE__ */ ae("ZodEmoji", (e, n) => {
  RA.init(e, n), _t.init(e, n);
}), IN = /* @__PURE__ */ ae("ZodNanoID", (e, n) => {
  zA.init(e, n), _t.init(e, n);
}), PN = /* @__PURE__ */ ae("ZodCUID", (e, n) => {
  LA.init(e, n), _t.init(e, n);
}), BN = /* @__PURE__ */ ae("ZodCUID2", (e, n) => {
  IA.init(e, n), _t.init(e, n);
}), UN = /* @__PURE__ */ ae("ZodULID", (e, n) => {
  PA.init(e, n), _t.init(e, n);
}), FN = /* @__PURE__ */ ae("ZodXID", (e, n) => {
  BA.init(e, n), _t.init(e, n);
}), HN = /* @__PURE__ */ ae("ZodKSUID", (e, n) => {
  UA.init(e, n), _t.init(e, n);
}), qN = /* @__PURE__ */ ae("ZodIPv4", (e, n) => {
  GA.init(e, n), _t.init(e, n);
}), ZN = /* @__PURE__ */ ae("ZodIPv6", (e, n) => {
  VA.init(e, n), _t.init(e, n);
}), GN = /* @__PURE__ */ ae("ZodCIDRv4", (e, n) => {
  YA.init(e, n), _t.init(e, n);
}), VN = /* @__PURE__ */ ae("ZodCIDRv6", (e, n) => {
  $A.init(e, n), _t.init(e, n);
}), YN = /* @__PURE__ */ ae("ZodBase64", (e, n) => {
  XA.init(e, n), _t.init(e, n);
}), $N = /* @__PURE__ */ ae("ZodBase64URL", (e, n) => {
  JA.init(e, n), _t.init(e, n);
}), XN = /* @__PURE__ */ ae("ZodE164", (e, n) => {
  KA.init(e, n), _t.init(e, n);
}), QN = /* @__PURE__ */ ae("ZodJWT", (e, n) => {
  e4.init(e, n), _t.init(e, n);
}), sb = /* @__PURE__ */ ae("ZodNumber", (e, n) => {
  W_.init(e, n), Pt.init(e, n), e.gt = (i, o) => e.check(p1(i, o)), e.gte = (i, o) => e.check(_h(i, o)), e.min = (i, o) => e.check(_h(i, o)), e.lt = (i, o) => e.check(h1(i, o)), e.lte = (i, o) => e.check(yh(i, o)), e.max = (i, o) => e.check(yh(i, o)), e.int = (i) => e.check(y1(i)), e.safe = (i) => e.check(y1(i)), e.positive = (i) => e.check(p1(0, i)), e.nonnegative = (i) => e.check(_h(0, i)), e.negative = (i) => e.check(h1(0, i)), e.nonpositive = (i) => e.check(yh(0, i)), e.multipleOf = (i, o) => e.check(m1(i, o)), e.step = (i, o) => e.check(m1(i, o)), e.finite = () => e;
  const a = e._zod.bag;
  e.minValue = Math.max(a.minimum ?? Number.NEGATIVE_INFINITY, a.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(a.maximum ?? Number.POSITIVE_INFINITY, a.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (a.format ?? "").includes("int") || Number.isSafeInteger(a.multipleOf ?? 0.5), e.isFinite = !0, e.format = a.format ?? null;
});
function Ec(e) {
  return Y4(sb, e);
}
const JN = /* @__PURE__ */ ae("ZodNumberFormat", (e, n) => {
  t4.init(e, n), sb.init(e, n);
});
function y1(e) {
  return $4(JN, e);
}
const KN = /* @__PURE__ */ ae("ZodUnknown", (e, n) => {
  n4.init(e, n), Pt.init(e, n);
});
function _1() {
  return X4(KN);
}
const WN = /* @__PURE__ */ ae("ZodNever", (e, n) => {
  r4.init(e, n), Pt.init(e, n);
});
function eT(e) {
  return Q4(WN, e);
}
const tT = /* @__PURE__ */ ae("ZodArray", (e, n) => {
  a4.init(e, n), Pt.init(e, n), e.element = n.element, e.min = (a, i) => e.check(wc(a, i)), e.nonempty = (a) => e.check(wc(1, a)), e.max = (a, i) => e.check(rb(a, i)), e.length = (a, i) => e.check(ab(a, i)), e.unwrap = () => e.element;
});
function ur(e, n) {
  return oN(tT, e, n);
}
const nT = /* @__PURE__ */ ae("ZodObject", (e, n) => {
  s4.init(e, n), Pt.init(e, n), ct(e, "shape", () => n.shape), e.keyof = () => $h(Object.keys(e._zod.def.shape)), e.catchall = (a) => e.clone({ ...e._zod.def, catchall: a }), e.passthrough = () => e.clone({ ...e._zod.def, catchall: _1() }), e.loose = () => e.clone({ ...e._zod.def, catchall: _1() }), e.strict = () => e.clone({ ...e._zod.def, catchall: eT() }), e.strip = () => e.clone({ ...e._zod.def, catchall: void 0 }), e.extend = (a) => N3(e, a), e.safeExtend = (a) => T3(e, a), e.merge = (a) => O3(e, a), e.pick = (a) => C3(e, a), e.omit = (a) => A3(e, a), e.partial = (...a) => D3(ob, e, a[0]), e.required = (...a) => k3(lb, e, a[0]);
});
function ci(e, n) {
  const a = {
    type: "object",
    shape: e ?? {},
    ...Ee(n)
  };
  return new nT(a);
}
const rT = /* @__PURE__ */ ae("ZodUnion", (e, n) => {
  o4.init(e, n), Pt.init(e, n), e.options = n.options;
});
function aT(e, n) {
  return new rT({
    type: "union",
    options: e,
    ...Ee(n)
  });
}
const iT = /* @__PURE__ */ ae("ZodIntersection", (e, n) => {
  l4.init(e, n), Pt.init(e, n);
});
function sT(e, n) {
  return new iT({
    type: "intersection",
    left: e,
    right: n
  });
}
const Yh = /* @__PURE__ */ ae("ZodEnum", (e, n) => {
  u4.init(e, n), Pt.init(e, n), e.enum = n.entries, e.options = Object.values(n.entries);
  const a = new Set(Object.keys(n.entries));
  e.extract = (i, o) => {
    const u = {};
    for (const c of i)
      if (a.has(c))
        u[c] = n.entries[c];
      else
        throw new Error(`Key ${c} not found in enum`);
    return new Yh({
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
    return new Yh({
      ...n,
      checks: [],
      ...Ee(o),
      entries: u
    });
  };
});
function $h(e, n) {
  const a = Array.isArray(e) ? Object.fromEntries(e.map((i) => [i, i])) : e;
  return new Yh({
    type: "enum",
    entries: a,
    ...Ee(n)
  });
}
const oT = /* @__PURE__ */ ae("ZodTransform", (e, n) => {
  c4.init(e, n), Pt.init(e, n), e._zod.parse = (a, i) => {
    if (i.direction === "backward")
      throw new I_(e.constructor.name);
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
function lT(e) {
  return new oT({
    type: "transform",
    transform: e
  });
}
const ob = /* @__PURE__ */ ae("ZodOptional", (e, n) => {
  f4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType;
});
function b1(e) {
  return new ob({
    type: "optional",
    innerType: e
  });
}
const uT = /* @__PURE__ */ ae("ZodNullable", (e, n) => {
  d4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType;
});
function S1(e) {
  return new uT({
    type: "nullable",
    innerType: e
  });
}
const cT = /* @__PURE__ */ ae("ZodDefault", (e, n) => {
  h4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function fT(e, n) {
  return new cT({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof n == "function" ? n() : F_(n);
    }
  });
}
const dT = /* @__PURE__ */ ae("ZodPrefault", (e, n) => {
  p4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType;
});
function hT(e, n) {
  return new dT({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof n == "function" ? n() : F_(n);
    }
  });
}
const lb = /* @__PURE__ */ ae("ZodNonOptional", (e, n) => {
  m4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType;
});
function pT(e, n) {
  return new lb({
    type: "nonoptional",
    innerType: e,
    ...Ee(n)
  });
}
const mT = /* @__PURE__ */ ae("ZodCatch", (e, n) => {
  g4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function gT(e, n) {
  return new mT({
    type: "catch",
    innerType: e,
    catchValue: typeof n == "function" ? n : () => n
  });
}
const vT = /* @__PURE__ */ ae("ZodPipe", (e, n) => {
  v4.init(e, n), Pt.init(e, n), e.in = n.in, e.out = n.out;
});
function x1(e, n) {
  return new vT({
    type: "pipe",
    in: e,
    out: n
    // ...util.normalizeParams(params),
  });
}
const yT = /* @__PURE__ */ ae("ZodReadonly", (e, n) => {
  y4.init(e, n), Pt.init(e, n), e.unwrap = () => e._zod.def.innerType;
});
function _T(e) {
  return new yT({
    type: "readonly",
    innerType: e
  });
}
const bT = /* @__PURE__ */ ae("ZodCustom", (e, n) => {
  _4.init(e, n), Pt.init(e, n);
});
function ST(e, n = {}) {
  return lN(bT, e, n);
}
function xT(e) {
  return uN(e);
}
const w1 = {
  FIELD: "FieldRevision",
  GLOBAL: "GlobalRevision"
}, Xh = "placeholder-chatHistory", wT = ci({
  justification: Qn().describe(
    "A brief, friendly, and conversational explanation of the changes made, as if you are a helpful assistant."
  ),
  response: Qn().describe("The new, full content for the character field.")
}), ET = ci({
  field: Qn(),
  value: Qn()
}), CT = ci({
  index: Ec().int().positive(),
  value: Qn()
});
ci({
  justification: Qn(),
  fields_to_change: ur(ET).optional(),
  draft_fields_to_remove: ur(Qn()).optional(),
  greetings_to_add: ur(Qn()).optional(),
  greetings_to_remove: ur(Ec().int().positive()).optional(),
  greetings_to_change: ur(CT).optional()
});
const AT = (e, n) => {
  const a = ci({
    index: Ec().int().positive().describe("The 1-based index of the alternate greeting to change."),
    value: Qn().describe("The new content for the alternate greeting.")
  }), i = {
    justification: Qn().describe(
      "A brief, friendly, and conversational explanation of the operations performed, as if you are a helpful assistant."
    ),
    greetings_to_add: ur(Qn()).optional().describe("A list of new alternate greetings to add to the end."),
    greetings_to_remove: ur(Ec().int().positive()).optional().describe("A list of 1-based indices of alternate greetings to remove."),
    greetings_to_change: ur(a).optional().describe("A list of alternate greetings to update with new content.")
  };
  if (e.length > 0) {
    const o = ci({
      field: $h(e).describe("The unique ID of the field to change (core or draft)."),
      value: Qn().describe("The new content for the field.")
    });
    i.fields_to_change = ur(o).optional().describe("A list of character fields to update with new content.");
  }
  return n.length > 0 && (i.draft_fields_to_remove = ur($h(n).describe("The unique ID of the draft field to remove.")).optional().describe("A list of draft field IDs to remove.")), ci(i);
};
function bh(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function Qh(e, n = 0) {
  const a = "  ".repeat(n);
  if (Array.isArray(e))
    return e.map((i) => i !== null && typeof i == "object" ? `${a}<item>
${Qh(i, n + 1)}${a}</item>
` : `${a}<item>${bh(i)}</item>
`).join("");
  if (e !== null && typeof e == "object") {
    let i = "";
    for (const o of Object.keys(e)) {
      const u = e[o];
      u !== null && typeof u == "object" ? i += `${a}<${o}>
${Qh(u, n + 1)}${a}</${o}>
` : i += `${a}<${o}>${bh(u)}</${o}>
`;
    }
    return i;
  }
  return `${a}<value>${bh(e)}</value>
`;
}
function NT(e, n) {
  const a = ai(e);
  return n === "xml" ? Qh(a).trim() : JSON.stringify(a, null, 2);
}
function TT(...e) {
  for (const n of e) if (n !== void 0) return n;
}
function OT(e) {
  return Array.isArray(e) ? e.find((n) => n !== "null") ?? e[0] : e;
}
function ai(e) {
  if (!e || typeof e != "object") return null;
  const n = Array.isArray(e.examples) ? e.examples[0] : void 0, a = TT(e.example, n, e.default);
  if (a !== void 0) return a;
  if (e.const !== void 0) return e.const;
  if (Array.isArray(e.enum) && e.enum.length) return e.enum[0];
  const i = Array.isArray(e.anyOf) ? e.anyOf[0] : Array.isArray(e.oneOf) ? e.oneOf[0] : void 0;
  if (i) return ai(i);
  switch (OT(e.type)) {
    case "object": {
      const u = {}, c = e.properties || {};
      for (const d of Object.keys(c))
        u[d] = ai(c[d]);
      return e.additionalProperties && typeof e.additionalProperties == "object" && (u.additionalProperty = ai(e.additionalProperties)), u;
    }
    case "array": {
      const u = e.items ?? {};
      return [ai(u)];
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
      return e.properties || e.additionalProperties ? ai({ ...e, type: "object" }) : e.items ? ai({ ...e, type: "array" }) : null;
  }
}
const DT = new pw();
async function Jh(e, n, a, i, o, u) {
  const c = !i.json_schema && !1;
  return new Promise((d, f) => {
    const m = new AbortController(), g = u ?? m.signal;
    u && u.addEventListener("abort", () => m.abort(), { once: !0 }), DT.generateRequest(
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
        onFinish: (b, y, v) => g.aborted ? f(new DOMException("Request aborted by user", "AbortError")) : v ? f(v) : y === void 0 && v === void 0 ? f(new DOMException("Request aborted by user", "AbortError")) : (y || f(new Error("No data received from LLM")), v ? f(v) : d(y))
      }
    );
  });
}
async function kT(e, n, a, i) {
  const o = await Jh(e, n, a, {}, void 0, i);
  if (!o?.content)
    throw new Error("Plain request failed to return content.");
  return o.content;
}
async function MT(e, n, a, i, o, u, c) {
  const d = Vt.getSettings();
  let f, m;
  const g = fN(a);
  if (o === "native") {
    if (f = await Jh(
      e,
      n,
      u,
      {
        json_schema: { name: i, strict: !0, value: g }
      },
      void 0,
      c
    ), !f?.content)
      throw new Error(`Structured request for ${i} failed to return content.`);
    m = typeof f.content == "string" ? JSON.parse(f.content) : f.content;
  } else {
    const y = o, v = NT(g, y), p = JSON.stringify(g, null, 2), S = y === "json" ? "reviseJsonPrompt" : "reviseXmlPrompt", w = d.prompts[S]?.content;
    if (!w)
      throw new Error(`Prompt template for mode "${y}" not found.`);
    const T = {
      example_response: v,
      schema: p
    }, D = { role: "system", content: bn.compile(w, { noEscape: !0, strict: !0 })(T) };
    if (f = await Jh(
      e,
      [...n, D],
      u,
      {},
      void 0,
      c
    ), !f?.content)
      throw new Error(`Structured request for ${i} failed to return content.`);
    m = b_(f.content, y, { schema: g });
  }
  const b = a.safeParse(m);
  if (!b.success) {
    const y = `Model response failed schema validation for ${i}. Check console for details.`;
    throw console.error("Zod validation failed:", b.error.issues), console.error("Raw content parsed:", m), await fe("error", y), new Error(y);
  }
  return b.data;
}
const ub = ({ originalContent: e, newContent: n }) => {
  const a = K.useMemo(() => {
    const i = z_(e, n);
    let o = "", u = "";
    return i.forEach((c) => {
      const d = c.value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;").replace(/\n/g, "<br>"), m = `<span style="${c.added ? "color: green; background-color: #e6ffed;" : c.removed ? "color: red; background-color: #ffebe9;" : "color: grey;"}">${d}</span>`;
      c.added || (o += m), c.removed || (u += m);
    }), { originalHtml: o, newHtml: u };
  }, [e, n]);
  return /* @__PURE__ */ x.jsxs("div", { className: "compare-state-diff-grid", children: [
    /* @__PURE__ */ x.jsx("div", { className: "content", dangerouslySetInnerHTML: { __html: a.originalHtml } }),
    /* @__PURE__ */ x.jsx("div", { className: "content", dangerouslySetInnerHTML: { __html: a.newHtml } })
  ] });
}, jT = ({ before: e, after: n }) => {
  const a = K.useMemo(() => {
    const i = [];
    return (/* @__PURE__ */ new Set([...Object.keys(e.fields), ...Object.keys(n.fields)])).forEach((u) => {
      const c = e.fields[u], d = n.fields[u], f = c?.value ?? "", m = d?.value ?? "";
      f !== m && i.push({
        label: d?.label ?? c?.label ?? u,
        before: f,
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
      /* @__PURE__ */ x.jsx(ub, { originalContent: o, newContent: u })
    ] }, i)) })
  ] });
}, RT = ({ currentState: e, initialState: n }) => {
  const [a, i] = K.useState(!1), { coreFields: o, alternateGreetings: u } = K.useMemo(() => {
    const d = [], f = [];
    return xr.forEach((m) => {
      e.fields[m] && d.push({ label: e.fields[m].label, value: e.fields[m].value });
    }), Object.entries(e.fields).filter(([m]) => m.startsWith("alternate_greetings_")).sort((m, g) => parseInt(m[0].split("_")[2]) - parseInt(g[0].split("_")[2])).forEach(([, m]) => f.push(m.value)), { coreFields: d, alternateGreetings: f };
  }, [e]), c = K.useMemo(() => {
    const d = [];
    return (/* @__PURE__ */ new Set([...Object.keys(n.fields), ...Object.keys(e.fields)])).forEach((m) => {
      const g = n.fields[m], b = e.fields[m], y = g?.value ?? "", v = b?.value ?? "";
      y !== v && d.push({
        label: b?.label ?? g?.label ?? m,
        before: y,
        after: v
      });
    }), d;
  }, [n, e]);
  return /* @__PURE__ */ x.jsxs("div", { className: "current-state-popup", children: [
    /* @__PURE__ */ x.jsxs("div", { className: "popup_header", children: [
      /* @__PURE__ */ x.jsx("h3", { children: a ? "Comparing with Original State" : "Current Character State" }),
      /* @__PURE__ */ x.jsx("div", { className: "popup_header_buttons", children: /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
        /* @__PURE__ */ x.jsx("input", { type: "checkbox", checked: a, onChange: (d) => i(d.target.checked) }),
        "Compare with Original"
      ] }) })
    ] }),
    /* @__PURE__ */ x.jsx("div", { className: "current-state-content", children: a ? /* @__PURE__ */ x.jsx("div", { className: "compare-state-list", children: c.length === 0 ? /* @__PURE__ */ x.jsx("p", { className: "subtle", style: { textAlign: "center" }, children: "No changes from the original state." }) : c.map(({ label: d, before: f, after: m }) => /* @__PURE__ */ x.jsxs("div", { className: "compare-state-item", children: [
      /* @__PURE__ */ x.jsx("h4", { children: d }),
      /* @__PURE__ */ x.jsxs("div", { className: "compare-state-header", children: [
        /* @__PURE__ */ x.jsx("span", { children: "Original" }),
        /* @__PURE__ */ x.jsx("span", { children: "Current" })
      ] }),
      /* @__PURE__ */ x.jsx(ub, { originalContent: f, newContent: m })
    ] }, d)) }) : /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx("h4", { children: "Core Fields" }),
      o.map(({ label: d, value: f }) => /* @__PURE__ */ x.jsxs("div", { className: "state-field", children: [
        /* @__PURE__ */ x.jsx("label", { children: d }),
        /* @__PURE__ */ x.jsx("div", { className: "state-value", children: f || /* @__PURE__ */ x.jsx("span", { className: "subtle-text", children: "empty" }) })
      ] }, d)),
      u.length > 0 && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx("h4", { style: { marginTop: "20px" }, children: "Alternate Greetings" }),
        u.map((d, f) => /* @__PURE__ */ x.jsxs("div", { className: "state-field", children: [
          /* @__PURE__ */ x.jsxs("label", { children: [
            "Greeting ",
            f + 1
          ] }),
          /* @__PURE__ */ x.jsx("div", { className: "state-value", children: d || /* @__PURE__ */ x.jsx("span", { className: "subtle-text", children: "empty" }) })
        ] }, f))
      ] })
    ] }) })
  ] });
}, us = SillyTavern.getContext(), zT = (e) => Object.entries(e.fields).filter(([n]) => n.startsWith("alternate_greetings_")).sort((n, a) => {
  const i = parseInt(n[0].split("_")[2]), o = parseInt(a[0].split("_")[2]);
  return i - o;
}).map(([, n]) => n.value), LT = (e, n, a, i) => {
  const o = structuredClone(e);
  if (a === "field" && i) {
    const u = n;
    return o.fields[i] && (o.fields[i].value = u.response), o;
  }
  if (a === "global") {
    const u = n;
    let c = zT(o), d = !1;
    if (u.fields_to_change?.length)
      for (const f of u.fields_to_change)
        o.fields[f.field] ? o.fields[f.field].value = f.value : o.draftFields[f.field] && (o.draftFields[f.field].value = f.value);
    if (u.draft_fields_to_remove?.length)
      for (const f of u.draft_fields_to_remove)
        o.draftFields[f] && delete o.draftFields[f];
    if (u.greetings_to_change?.length) {
      d = !0;
      for (const f of u.greetings_to_change)
        f.index > 0 && f.index <= c.length && (c[f.index - 1] = f.value);
    }
    if (u.greetings_to_remove?.length) {
      d = !0;
      const f = new Set(u.greetings_to_remove.map((m) => m - 1));
      c = c.filter((m, g) => !f.has(g));
    }
    u.greetings_to_add?.length && (d = !0, c.push(...u.greetings_to_add)), d && (Object.keys(o.fields).forEach((f) => {
      f.startsWith("alternate_greetings_") && delete o.fields[f];
    }), c.forEach((f, m) => {
      const g = `alternate_greetings_${m + 1}`;
      o.fields[g] = {
        value: f,
        prompt: "",
        // Prompts are not managed in revise sessions.
        label: `Alternate Greeting ${m + 1}`
      };
    }));
  }
  return o;
}, IT = ({ initialState: e, onSave: n, onClose: a }) => {
  const [i, o] = K.useState(() => structuredClone(e)), u = (b, y, v) => {
    const p = structuredClone(i), S = v ? "draftFields" : "fields";
    p[S][b] && (p[S][b].value = y), o(p);
  }, c = (b, y) => {
    const v = structuredClone(i), p = `alternate_greetings_${b + 1}`;
    v.fields[p] && (v.fields[p].value = y), o(v);
  }, { coreFields: d, alternateGreetings: f, draftFields: m } = K.useMemo(() => {
    const b = [], y = [], v = [];
    return xr.forEach((p) => {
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
      d.map(({ id: b, label: y, value: v }) => /* @__PURE__ */ x.jsxs("div", { className: "state-field", children: [
        /* @__PURE__ */ x.jsx("label", { children: y }),
        /* @__PURE__ */ x.jsx(Jn, { value: v, onChange: (p) => u(b, p.target.value, !1), rows: 4 })
      ] }, b)),
      m.length > 0 && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx("h4", { style: { marginTop: "20px" }, children: "Draft Fields" }),
        m.map(({ id: b, label: y, value: v }) => /* @__PURE__ */ x.jsxs("div", { className: "state-field", children: [
          /* @__PURE__ */ x.jsx("label", { children: y }),
          /* @__PURE__ */ x.jsx(Jn, { value: v, onChange: (p) => u(b, p.target.value, !0), rows: 4 })
        ] }, b))
      ] }),
      f.length > 0 && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx("h4", { style: { marginTop: "20px" }, children: "Alternate Greetings" }),
        f.map((b, y) => /* @__PURE__ */ x.jsxs("div", { className: "state-field", children: [
          /* @__PURE__ */ x.jsxs("label", { children: [
            "Greeting ",
            y + 1
          ] }),
          /* @__PURE__ */ x.jsx(Jn, { value: b, onChange: (v) => c(y, v.target.value), rows: 4 })
        ] }, y))
      ] })
    ] })
  ] });
}, PT = ({
  session: e,
  onBack: n,
  onApply: a,
  onSessionUpdate: i,
  initialState: o,
  chatContextOptions: u
}) => {
  const [c, d] = K.useState(e.messages), [f, m] = K.useState(""), [g, b] = K.useState(!1), [y, v] = K.useState(null), [p, S] = K.useState(!1), [w, T] = K.useState(!1), [A, D] = K.useState(null), [E, N] = K.useState(""), k = K.useRef(null), M = K.useRef(null);
  K.useEffect(() => {
    k.current?.scrollIntoView({ behavior: "smooth" });
  }, [c]);
  const P = K.useCallback(
    (Q, ye, _e) => {
      if (JSON.stringify(_e) === JSON.stringify(ye))
        return Q;
      const qe = Vt.getSettings().prompts.existingFieldDefinitions;
      if (!qe) return Q;
      const Me = { core: {}, alternate_greetings: {}, draft: {} };
      if ((/* @__PURE__ */ new Set([...Object.keys(_e.fields), ...Object.keys(ye.fields)])).forEach((Fe) => {
        const Xe = _e.fields[Fe]?.value ?? "", Ye = ye.fields[Fe]?.value ?? "";
        if (Xe !== Ye) {
          const tt = ye.fields[Fe];
          tt && (Fe.startsWith("alternate_greetings_") ? Me.alternate_greetings[tt.label] = tt.value : xr.includes(Fe) && (Me.core[tt.label] = tt.value));
        }
      }), (/* @__PURE__ */ new Set([...Object.keys(_e.draftFields), ...Object.keys(ye.draftFields)])).forEach((Fe) => {
        const Xe = _e.draftFields[Fe]?.value ?? "", Ye = ye.draftFields[Fe]?.value ?? "";
        if (Xe !== Ye && ye.draftFields[Fe]) {
          const tt = ye.draftFields[Fe];
          Me.draft[tt.label] = tt.value;
        }
      }), Object.keys(Me.core).length === 0 && Object.keys(Me.alternate_greetings).length === 0 && Object.keys(Me.draft).length === 0)
        return Q;
      const dt = { fields: Me };
      let Bt = bn.compile(qe.content, { noEscape: !0 })(dt);
      if (Bt = us.substituteParams(Bt), Bt.trim()) {
        const Fe = {
          id: `msg-${Date.now()}-state`,
          role: "system",
          content: Bt.trim(),
          isStateUpdate: !0
        };
        return [...Q, Fe];
      }
      return Q;
    },
    []
  ), $ = K.useCallback(
    async (Q, ye, _e, Ue) => {
      const qe = Vt.getSettings();
      if (!e.profileId) {
        fe("warning", "Please select a connection profile for this session.");
        return;
      }
      M.current = new AbortController(), _e(), b(!0);
      try {
        const Me = [], et = us.extensionSettings.connectionManager?.profiles?.find(
          (Fe) => Fe.id === e.profileId
        ), tn = et?.api ? us.CONNECT_API_MAP[et.api].selected : void 0;
        if (!tn) {
          fe("warning", "No API selected for this session.");
          return;
        }
        for (const Fe of Q)
          if (Fe.id === Xh) {
            if (on === void 0 && !lr) continue;
            const Xe = await W1(tn, u);
            Xe.warnings?.length && Xe.warnings.forEach((Ye) => fe("warning", Ye)), Me.push(...Xe.result);
          } else
            Me.push(Fe);
        const dt = Q.slice(0, Q.length - (ye ? 0 : 1)).reverse().find((Fe) => Fe.stateSnapshot)?.stateSnapshot ?? o, Bt = qe.prompts.existingFieldDefinitions;
        if (Bt) {
          const Fe = {
            fields: {
              core: Object.fromEntries(
                Object.entries(dt.fields).filter(([Ye]) => !Ye.startsWith("alternate_greetings_")).map(([, Ye]) => [Ye.label, Ye.value])
              ),
              alternate_greetings: Object.fromEntries(
                Object.entries(dt.fields).filter(([Ye]) => Ye.startsWith("alternate_greetings_")).map(([, Ye]) => [Ye.label, Ye.value])
              ),
              draft: Object.fromEntries(Object.entries(dt.draftFields).map(([, Ye]) => [Ye.label, Ye.value]))
            }
          };
          let Xe = bn.compile(Bt.content, { noEscape: !0 })(Fe);
          if (Xe = us.substituteParams(Xe), Xe.trim()) {
            const Ye = {
              id: `temp-state-${Date.now()}`,
              role: "system",
              content: Xe.trim()
            }, tt = Me.pop();
            Me.push(Ye), tt && Me.push(tt);
          }
        }
        if (e.isReadonly) {
          Me.push({
            id: `msg-${Date.now()}-readonly`,
            role: "system",
            content: "Readonly mode enabled. You can only discuss with the user without making changes."
          });
          const Fe = await kT(
            e.profileId,
            Me,
            qe.maxResponseToken,
            M.current.signal
          ), Xe = {
            id: `msg-${Date.now()}-ai`,
            role: "assistant",
            content: Fe
          }, Ye = [...Q, Xe];
          d(Ye), i({ ...e, messages: Ye });
        } else {
          const Fe = e.type === "field" ? wT : (() => {
            const $e = [...Object.keys(dt.fields), ...Object.keys(dt.draftFields)], Ge = Object.keys(dt.draftFields);
            return AT($e, Ge);
          })(), Ye = await MT(
            e.profileId,
            Me,
            Fe,
            e.type === "field" ? w1.FIELD : w1.GLOBAL,
            e.promptEngineeringMode,
            qe.maxResponseToken,
            M.current.signal
          ), tt = LT(dt, Ye, e.type, e.targetFieldId), Se = {
            id: `msg-${Date.now()}-ai`,
            role: "assistant",
            content: Ye.justification,
            stateSnapshot: tt
          };
          let be = [...Q, Se];
          be = P(be, tt, dt), d(be), i({ ...e, messages: be });
        }
      } catch (Me) {
        Me.name === "AbortError" ? fe("info", "Request was cancelled.") : (console.error("Revise request failed:", Me), fe("error", `Request failed: ${Me.message}`)), Ue();
      } finally {
        b(!1), M.current = null;
      }
    },
    [e, i, o, u, P]
  ), L = K.useCallback(async () => {
    if (!f.trim() || g) return;
    const Q = { id: `msg-${Date.now()}`, role: "user", content: f.trim() }, ye = c;
    $(
      [...c, Q],
      !1,
      () => {
        d([...c, Q]), m("");
      },
      () => d(ye)
    );
  }, [f, g, c, $]), q = K.useCallback(async () => {
    if (g || c.length === 0) return;
    const Q = c;
    let ye = [...c];
    const _e = c.findLastIndex((Ue) => !Ue.isStateUpdate);
    _e > -1 && c[_e].role === "assistant" && (ye = c.slice(0, _e)), await $(
      ye,
      !0,
      () => d(ye),
      () => d(Q)
    );
  }, [g, c, $]), X = () => {
    const Q = c.slice().reverse().find((ye) => ye.stateSnapshot)?.stateSnapshot ?? o;
    a(Q), n();
  }, de = (Q) => {
    const ye = c.findIndex((qe) => qe.id === Q);
    if (ye === -1 || !c[ye].stateSnapshot) return;
    const _e = c[ye].stateSnapshot;
    let Ue = o;
    for (let qe = ye - 1; qe >= 0; qe--)
      if (c[qe].stateSnapshot) {
        Ue = c[qe].stateSnapshot;
        break;
      }
    v({ before: Ue, after: _e });
  }, he = () => {
    S(!0);
  }, pe = (Q) => {
    D(Q.id), N(Q.content);
  }, B = () => {
    D(null), N("");
  }, ee = async () => {
    if (!A) return;
    const Q = c.findIndex((et) => et.id === A);
    if (Q === -1 || !await us.Popup.show.confirm(
      "Edit Message",
      "This will fork the conversation from this point, removing all subsequent messages. Continue?"
    )) return;
    const _e = c, Ue = c.slice(0, Q), qe = { ...c[Q], content: E }, Me = [...Ue, qe];
    B(), $(
      Me,
      !1,
      () => d(Me),
      () => d(_e)
    );
  }, le = async (Q) => {
    const ye = c.findIndex((et) => et.id === Q);
    if (ye === -1) return;
    const Ue = !!c[ye].isInitial;
    if (!await us.Popup.show.confirm(
      "Delete Message",
      Ue ? "Deleting part of the initial context will clear the entire chat history. Are you sure?" : "This will delete this message and all subsequent messages. Are you sure?"
    )) return;
    let Me;
    Ue ? Me = c.filter((et) => et.isInitial && et.id !== Q) : Me = c.slice(0, ye), d(Me), i({ ...e, messages: Me }), fe("info", "Message history has been updated.");
  }, me = c.filter((Q) => !Q.isStateUpdate), R = me.filter((Q) => Q.isInitial), J = me.filter((Q) => !Q.isInitial), ie = c.slice().reverse().find((Q) => Q.stateSnapshot)?.stateSnapshot ?? o, se = () => {
    T(!0);
  }, oe = (Q) => {
    const ye = c.slice().reverse().find((qe) => qe.stateSnapshot)?.stateSnapshot ?? o, _e = {
      id: `msg-${Date.now()}-user-edit`,
      role: "user",
      content: "I made a change.",
      // Default justification for manual edits
      stateSnapshot: Q
    };
    let Ue = [...c, _e];
    Ue = P(Ue, Q, ye), d(Ue), i({ ...e, messages: Ue }), T(!1);
  }, ve = () => {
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
              onChange: (Q) => i({ ...e, isReadonly: Q.target.checked })
            }
          ),
          "Readonly Mode"
        ] }),
        /* @__PURE__ */ x.jsx("div", { style: { maxWidth: "200px" }, children: /* @__PURE__ */ x.jsx(
          M_,
          {
            initialSelectedProfileId: e.profileId,
            onChange: (Q) => i({ ...e, profileId: Q?.id ?? "" })
          }
        ) }),
        /* @__PURE__ */ x.jsxs(
          "select",
          {
            className: "text_pole",
            value: e.promptEngineeringMode,
            onChange: (Q) => i({ ...e, promptEngineeringMode: Q.target.value }),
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
        /* @__PURE__ */ x.jsx(we, { onClick: he, title: "View current character state", children: "View State" }),
        /* @__PURE__ */ x.jsx(we, { onClick: se, title: "Manually edit the current state", children: "Edit State" }),
        /* @__PURE__ */ x.jsx(we, { onClick: n, title: "Back to sessions", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-arrow-left" }) }),
        /* @__PURE__ */ x.jsxs(we, { onClick: X, title: "Apply Changes and Close", children: [
          /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-check" }),
          " Apply"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "chat-messages", children: [
      R.length > 0 && /* @__PURE__ */ x.jsxs("details", { className: "initial-messages-container", children: [
        /* @__PURE__ */ x.jsx("summary", { children: "View Initial Context" }),
        /* @__PURE__ */ x.jsx("div", { className: "initial-messages-content", children: R.map(
          (Q) => A === Q.id ? /* @__PURE__ */ x.jsxs("div", { className: "message-editor", children: [
            /* @__PURE__ */ x.jsx(Jn, { value: E, onChange: (ye) => N(ye.target.value), rows: 5 }),
            /* @__PURE__ */ x.jsxs("div", { className: "editor-buttons", children: [
              /* @__PURE__ */ x.jsxs(we, { onClick: ee, children: [
                /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-check" }),
                " Save & Fork"
              ] }),
              /* @__PURE__ */ x.jsxs(we, { onClick: B, children: [
                /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-times" }),
                " Cancel"
              ] })
            ] })
          ] }, Q.id) : /* @__PURE__ */ x.jsxs("div", { className: `message-bubble-wrapper initial-context ${Q.role}`, children: [
            /* @__PURE__ */ x.jsx("div", { className: `message-bubble ${Q.role} initial`, children: /* @__PURE__ */ x.jsx("div", { className: "message-content", children: Q.content }) }),
            !g && Q.id !== Xh && /* @__PURE__ */ x.jsxs("div", { className: "message-actions", children: [
              /* @__PURE__ */ x.jsxs(
                we,
                {
                  className: "message-action-button",
                  onClick: () => pe(Q),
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
                  onClick: () => le(Q.id),
                  title: "Delete Context",
                  children: [
                    " ",
                    /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-trash-can" }),
                    " "
                  ]
                }
              )
            ] })
          ] }, Q.id)
        ) })
      ] }),
      J.map(
        (Q) => A === Q.id ? /* @__PURE__ */ x.jsxs("div", { className: "message-editor", children: [
          /* @__PURE__ */ x.jsx(Jn, { value: E, onChange: (ye) => N(ye.target.value), rows: 3 }),
          /* @__PURE__ */ x.jsxs("div", { className: "editor-buttons", children: [
            /* @__PURE__ */ x.jsxs(we, { onClick: ee, children: [
              /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-check" }),
              " Save & Fork"
            ] }),
            /* @__PURE__ */ x.jsxs(we, { onClick: B, children: [
              /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-times" }),
              " Cancel"
            ] })
          ] })
        ] }, Q.id) : /* @__PURE__ */ x.jsxs("div", { className: `message-bubble-wrapper ${Q.role}`, children: [
          /* @__PURE__ */ x.jsxs("div", { className: "message-actions", children: [
            Q.role === "user" && !Q.stateSnapshot && !g && /* @__PURE__ */ x.jsxs(
              we,
              {
                className: "message-action-button",
                onClick: () => pe(Q),
                title: "Edit and Fork",
                children: [
                  " ",
                  /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-pencil" }),
                  " "
                ]
              }
            ),
            Q.stateSnapshot && !g && /* @__PURE__ */ x.jsxs(
              we,
              {
                className: "message-action-button",
                onClick: () => de(Q.id),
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
                onClick: () => le(Q.id),
                title: "Delete Message",
                children: [
                  " ",
                  /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-trash-can" }),
                  " "
                ]
              }
            )
          ] }),
          /* @__PURE__ */ x.jsx("div", { className: `message-bubble ${Q.role}`, children: /* @__PURE__ */ x.jsx("div", { className: "message-content", children: Q.content }) })
        ] }, Q.id)
      ),
      J.length > 0 && !g && /* @__PURE__ */ x.jsx("div", { className: "regenerate-button-wrapper", children: /* @__PURE__ */ x.jsxs(we, { onClick: q, title: "Regenerate response", children: [
        " ",
        /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-rotate-right" }),
        " Regenerate",
        " "
      ] }) }),
      g && /* @__PURE__ */ x.jsxs("div", { className: "message-bubble-wrapper assistant", children: [
        /* @__PURE__ */ x.jsx("div", { className: "message-bubble assistant loading", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-spinner fa-spin" }) }),
        /* @__PURE__ */ x.jsx(we, { onClick: ve, className: "danger_button", title: "Cancel Request", children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-stop" }) })
      ] }),
      /* @__PURE__ */ x.jsx("div", { ref: k })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "chat-input-area", children: [
      /* @__PURE__ */ x.jsx(
        Jn,
        {
          value: f,
          onChange: (Q) => m(Q.target.value),
          placeholder: "Type your revision instructions...",
          rows: 3,
          disabled: g || !!A,
          onKeyDown: (Q) => {
            Q.key === "Enter" && !Q.shiftKey && (Q.preventDefault(), L());
          }
        }
      ),
      /* @__PURE__ */ x.jsxs(we, { onClick: L, disabled: g || !f.trim() || !!A, children: [
        " ",
        /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-paper-plane" }),
        " "
      ] })
    ] }),
    y && /* @__PURE__ */ x.jsx(
      vs,
      {
        type: zn.DISPLAY,
        content: /* @__PURE__ */ x.jsx(jT, { before: y.before, after: y.after }),
        onComplete: () => v(null),
        options: { wide: !0, large: !0 }
      }
    ),
    p && /* @__PURE__ */ x.jsx(
      vs,
      {
        type: zn.DISPLAY,
        content: /* @__PURE__ */ x.jsx(RT, { currentState: ie, initialState: o }),
        onComplete: () => S(!1),
        options: { wide: !0, large: !0 }
      }
    ),
    w && /* @__PURE__ */ x.jsx(
      vs,
      {
        type: zn.DISPLAY,
        content: /* @__PURE__ */ x.jsx(
          IT,
          {
            initialState: ie,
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
function Kh(e, n = {}) {
  const a = e?.entries;
  if (!a)
    return [];
  const i = Array.isArray(a) ? a : Object.values(a);
  return n.includeDisabled ? i : i.filter((o) => !o.disable);
}
async function BT(e, n, a, i, o) {
  const u = Vt.getSettings(), c = u.mainContextTemplatePresets[a];
  if (!c)
    throw new Error(`Main context template preset "${a}" not found.`);
  const d = [], m = {
    ...{
      user: _r.name1 || "You",
      char: e.fields.name?.value || "Character",
      persona: _r.powerUserSettings.persona_description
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
      const S = _r.characters[parseInt(p)];
      S && v.push(S);
    }), m.characters = v;
  }
  if (i.worldInfo) {
    const v = {};
    await Promise.all(
      o.selectedWorldNames.map(async (p) => {
        const S = await _r.loadWorldInfo(p);
        S && (v[p] = Kh(S));
      })
    ), m.lorebooks = v;
  }
  for (const v of c.prompts) {
    if (!v.enabled || v.promptName === "stDescription" && !i.stDescription || v.promptName === "charDefinitions" && !i.charCard || v.promptName === "lorebookDefinitions" && !i.worldInfo || v.promptName === "existingFieldDefinitions" && !i.existingFields || v.promptName === "personaDescription" && !i.persona || v.promptName === "chatHistory" && i.messages.type === "none" || on === void 0 && !lr && v.promptName === "chatHistory") continue;
    if (v.promptName === "chatHistory") {
      d.push({
        id: Xh,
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
    w = bn.compile(S.content, { noEscape: !0 })(m), w = _r.substituteParams(w), w.trim() && d.push({
      id: `im-${d.length}`,
      role: v.role,
      content: w.trim(),
      isInitial: !0
    });
  }
  const g = n ? e.fields[n]?.label || e.draftFields[n]?.label : "Global", b = u.prompts.reviseTaskDescription.content, y = bn.compile(b, { noEscape: !0 })({
    isFieldSession: !!n,
    targetLabel: g
  });
  return d.push({
    id: `im-${d.length}`,
    role: "system",
    content: y,
    isInitial: !0
  }), d;
}
const cb = "charCreator", fb = "charCreator_reviseSessions", nl = () => SillyTavern.libs.localforage, UT = (e) => {
  if (!e)
    return { value: null, recovered: !1 };
  try {
    return { value: JSON.parse(e), recovered: !1 };
  } catch (n) {
    return { value: null, recovered: !0, error: n };
  }
}, db = async (e, n, a) => {
  try {
    const i = await n.getItem(e);
    if (i !== null)
      return { value: i, migrated: !1, recovered: !1 };
    const o = UT(a.getItem(e));
    return o.value === null ? (o.recovered && a.removeItem(e), { value: null, migrated: !1, recovered: o.recovered, error: o.error }) : (await n.setItem(e, o.value), a.removeItem(e), { value: o.value, migrated: !0, recovered: o.recovered });
  } catch (i) {
    return { value: null, migrated: !1, recovered: !0, error: i };
  }
}, hb = async (e, n, a = nl()) => {
  try {
    return await a.setItem(e, n), { persisted: !0 };
  } catch (i) {
    return { persisted: !1, error: i };
  }
}, Sh = (e = nl(), n = localStorage) => db(cb, e, n), FT = (e, n = nl()) => hb(cb, e, n), HT = (e = nl(), n = localStorage) => db(fb, e, n), qT = (e, n = nl()) => hb(fb, e, n), ec = SillyTavern.getContext(), ZT = ({
  target: e,
  onClose: n,
  onApply: a,
  initialState: i,
  contextToSend: o,
  sessionForContext: u
}) => {
  const [c, d] = K.useState([]), [f, m] = K.useState(null), [g, b] = K.useState(!0);
  K.useEffect(() => {
    let D = !0;
    return HT().then(({ value: E, recovered: N }) => {
      D && (d(Array.isArray(E) ? E : []), N && fe("warning", "Some saved revise sessions were invalid and have been reset."));
    }).catch((E) => {
      console.error("Failed to load revise sessions:", E), fe("warning", "Saved revise sessions could not be loaded.");
    }).finally(() => {
      D && b(!1);
    }), () => {
      D = !1;
    };
  }, []);
  const y = K.useMemo(() => c.filter((D) => D.type === e.type && (D.type === "global" || D.targetFieldId === e.fieldId)).sort((D, E) => new Date(E.createdAt).getTime() - new Date(D.createdAt).getTime()), [c, e]), v = (D) => {
    d(D), qT(D).then((E) => {
      E.persisted || (console.warn("Failed to save revise sessions:", E.error), fe("warning", "Revise session history could not be saved. Browser storage may be full."));
    });
  }, p = async () => {
    const D = e.type === "field" ? i.fields[e.fieldId]?.label || i.draftFields[e.fieldId]?.label : "Global", E = await ec.Popup.show.input(
      "New Session Name",
      `Session for ${D} - ${(/* @__PURE__ */ new Date()).toLocaleDateString()}`
    );
    if (E)
      try {
        const N = Vt.getSettings();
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
        }, M = await BT(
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
    if (await ec.Popup.show.confirm("Delete Session", "Are you sure? This cannot be undone.")) {
      const N = c.filter((k) => k.id !== D);
      v(N);
    }
  }, T = (D) => {
    const E = c.findIndex((k) => k.id === D.id), N = [...c];
    E !== -1 ? N[E] = D : N.push(D), v(N), m(D);
  };
  if (f) {
    const D = ec.extensionSettings.connectionManager?.profiles?.find(
      (k) => k.id === f.profileId
    ), E = {
      targetCharacterId: on,
      ignoreCharacterFields: !0,
      ignoreWorldInfo: !0,
      ignoreAuthorNote: !0,
      includeNames: !!lr,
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
        const k = ec.chat?.length ?? 0, M = N.last ?? 10;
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
    return on === void 0 && !lr && (E.messageIndexesBetween = { start: -1, end: -1 }), /* @__PURE__ */ x.jsx(
      PT,
      {
        session: f,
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
function GT(e, n) {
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
function VT(e, n = []) {
  const a = new Set(e), i = n.filter((o) => o && !a.has(o));
  return [
    ...e.map((o) => ({ value: o, label: o })),
    ...i.map((o) => ({ value: o, label: `${o} (missing)` }))
  ];
}
class fi extends Error {
  constructor(n) {
    super(n), this.name = "CharacterCardParseError";
  }
}
function Et(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function YT(e, n, a) {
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
      i !== void 0 && YT(n, a, st(i));
    return n;
  }
  return e;
}
function di(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function ps(e, n, a) {
  if (e == null) return [];
  if (!Array.isArray(e))
    return a.push(`Expected "${n}" to be an array of strings; using an empty array.`), [];
  const i = [];
  for (const o of e)
    typeof o == "string" && i.push(o);
  return i.length !== e.length && a.push(`Some entries in "${n}" were not strings and were ignored.`), i;
}
function Op(e, n, a) {
  return e == null ? {} : Et(e) ? st(e) : (a.push(`Expected "${n}" to be an object; using an empty object.`), {});
}
function $T(e, n, a) {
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
function XT(e) {
  if (e === "before_char" || e === "after_char" || typeof e == "number" && Number.isFinite(e)) return e;
}
function QT(e, n, a) {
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
function JT(e, n, a) {
  if (!Et(e))
    return a.push(`Character book entry ${n} is not an object and was ignored.`), null;
  if (typeof e.content != "string")
    return a.push(`Character book entry ${n} is missing string content and was ignored.`), null;
  const i = ps(e.keys, `character_book.entries[${n}].keys`, a), o = e.content, u = di(e.insertion_order) ?? 100, c = {
    ...st(e),
    keys: i,
    content: o,
    extensions: Op(e.extensions, `character_book.entries[${n}].extensions`, a),
    enabled: typeof e.enabled == "boolean" ? e.enabled : !0,
    insertion_order: u,
    use_regex: typeof e.use_regex == "boolean" ? e.use_regex : !1
  };
  typeof e.case_sensitive == "boolean" ? c.case_sensitive = e.case_sensitive : delete c.case_sensitive, typeof e.constant == "boolean" ? c.constant = e.constant : delete c.constant, typeof e.name == "string" ? c.name = e.name : delete c.name, typeof e.comment == "string" ? c.comment = e.comment : delete c.comment, typeof e.selective == "boolean" ? c.selective = e.selective : delete c.selective;
  const d = di(e.priority);
  d !== void 0 ? c.priority = d : delete c.priority;
  const f = di(e.id);
  f !== void 0 ? c.id = f : delete c.id, Array.isArray(e.secondary_keys) ? c.secondary_keys = ps(
    e.secondary_keys,
    `character_book.entries[${n}].secondary_keys`,
    a
  ) : (delete c.secondary_keys, e.secondary_keys !== void 0 && e.secondary_keys !== null && a.push(`Expected "character_book.entries[${n}].secondary_keys" to be an array; ignoring it.`));
  const m = XT(e.position);
  return m !== void 0 ? c.position = m : delete c.position, c;
}
function KT(e, n) {
  if (e == null) return;
  if (!Et(e)) {
    n.push('Expected "character_book" to be an object; ignoring it.');
    return;
  }
  const a = [];
  Array.isArray(e.entries) ? e.entries.forEach((c, d) => {
    const f = JT(c, d, n);
    f && a.push(f);
  }) : e.entries !== void 0 && n.push('Expected "character_book.entries" to be an array; using an empty list.');
  const i = {
    ...st(e),
    extensions: Op(e.extensions, "character_book.extensions", n),
    entries: a
  };
  typeof e.name == "string" ? i.name = e.name : delete i.name, typeof e.description == "string" ? i.description = e.description : delete i.description;
  const o = di(e.scan_depth);
  o !== void 0 ? i.scan_depth = o : delete i.scan_depth;
  const u = di(e.token_budget);
  return u !== void 0 ? i.token_budget = u : delete i.token_budget, typeof e.recursive_scanning == "boolean" ? i.recursive_scanning = e.recursive_scanning : delete i.recursive_scanning, i;
}
function WT(e) {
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
function e8(e, n, a) {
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
    alternate_greetings: ps(
      i.alternate_greetings ?? n.alternate_greetings,
      "alternate_greetings",
      a
    ),
    tags: ps(i.tags ?? n.tags, "tags", a),
    creator: o("creator"),
    character_version: o("character_version"),
    extensions: Op(i.extensions ?? n.extensions, "extensions", a),
    group_only_greetings: ps(i.group_only_greetings, "group_only_greetings", a)
  };
  typeof i.nickname == "string" ? u.nickname = i.nickname : delete u.nickname, i.source !== void 0 ? u.source = ps(i.source, "source", a) : delete u.source;
  const c = di(i.creation_date);
  c !== void 0 ? u.creation_date = c : delete u.creation_date;
  const d = di(i.modification_date);
  d !== void 0 ? u.modification_date = d : delete u.modification_date;
  const f = $T(i.creator_notes_multilingual, "creator_notes_multilingual", a);
  f !== void 0 ? u.creator_notes_multilingual = f : delete u.creator_notes_multilingual;
  const m = i.assets;
  if (m !== void 0)
    if (!Array.isArray(m))
      a.push('Expected "assets" to be an array; ignoring it.'), delete u.assets;
    else {
      const b = [];
      m.forEach((y, v) => {
        const p = QT(y, v, a);
        p && b.push(p);
      }), u.assets = b;
    }
  const g = KT(i.character_book ?? n.character_book, a);
  return g ? u.character_book = g : delete u.character_book, u;
}
function Wh(e) {
  if (!Et(e))
    throw new fi("Character card must be a JSON object.");
  const n = [], a = typeof e.spec == "string" ? e.spec : "", i = Et(e.data);
  let o = "legacy", u, c;
  if (a === "chara_card_v3") {
    if (o = "v3", !i) throw new fi('CCv3 card is missing its "data" object.');
    u = e.data, c = e;
  } else if (a === "chara_card_v2") {
    if (o = "v2", !i) throw new fi('CCv2 card is missing its "data" object.');
    u = e.data, c = e, n.push("Imported a CCv2 card and upgraded it to CCv3.");
  } else i && (typeof e.data == "object" || typeof e.name == "string") ? (o = "v2", u = e.data, c = e, n.push("Imported a legacy structured card and upgraded it to CCv3.")) : (o = "legacy", u = e, c = {});
  const d = WT(c.spec_version ?? e.spec_version);
  d !== null && d > 3 && n.push(`Card spec_version "${String(c.spec_version)}" is newer than 3.0; unknown data was preserved.`), a !== "" && a !== "chara_card_v3" && a !== "chara_card_v2" && n.push(`Unrecognized card spec "${a}"; imported as a legacy card.`);
  const f = e8(u, e, n);
  return { card: {
    ...st(c),
    spec: "chara_card_v3",
    spec_version: "3.0",
    data: f
  }, warnings: n, sourceFormat: o };
}
function Dp(e) {
  let n;
  try {
    n = JSON.parse(e);
  } catch (a) {
    const i = a instanceof Error ? a.message : String(a);
    throw new fi(`Invalid card JSON: ${i}`);
  }
  return Wh(n);
}
function Mc() {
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
function kp() {
  const e = {};
  for (const n of xr)
    e[n] = { value: "", prompt: "", label: $r[n] };
  return e;
}
function t8(e) {
  return Object.keys(e.fields).filter((n) => n.startsWith("alternate_greetings_")).sort((n, a) => {
    const i = Number.parseInt(n.split("_")[2] ?? "0", 10), o = Number.parseInt(a.split("_")[2] ?? "0", 10);
    return i - o;
  }).map((n) => e.fields[n]?.value ?? "").filter((n) => n.trim() !== "");
}
function E1() {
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
function pb(e) {
  return st(e);
}
function mb(e) {
  return st(e);
}
function n8(e, n, a = Math.floor(Date.now() / 1e3)) {
  const i = n ? st(n) : null, o = { ...Mc(), ...e.metadata ?? {} }, u = i ? { ...E1(), ...i.data } : E1();
  i?.data.creator_notes_multilingual && (u.creator_notes_multilingual = { ...i.data.creator_notes_multilingual }), u.name = e.fields.name?.value ?? "", u.description = e.fields.description?.value ?? "", u.personality = e.fields.personality?.value ?? "", u.scenario = e.fields.scenario?.value ?? "", u.first_mes = e.fields.first_mes?.value ?? "", u.mes_example = e.fields.mes_example?.value ?? "", u.alternate_greetings = t8(e), u.creator_notes = o.creator_notes, u.creator = o.creator, u.character_version = o.character_version, u.tags = [...o.tags], u.system_prompt = o.system_prompt, u.post_history_instructions = o.post_history_instructions, u.group_only_greetings = [...o.group_only_greetings], u.creator_notes_multilingual = { ...o.creator_notes_multilingual }, o.nickname.trim() !== "" ? u.nickname = o.nickname : delete u.nickname, i?.data.source !== void 0 ? u.source = [...i.data.source] : o.source.length > 0 && (u.source = [...o.source]), e.characterBook !== void 0 && (e.characterBook === null ? delete u.character_book : u.character_book = mb(e.characterBook));
  const c = e.assets ?? i?.data.assets;
  if (c !== void 0 && (u.assets = c.map(pb)), u.creation_date === void 0) {
    const f = i?.data.creation_date;
    u.creation_date = typeof f == "number" ? f : a;
  }
  return u.modification_date = a, {
    ...i ?? {},
    spec: "chara_card_v3",
    spec_version: "3.0",
    data: u
  };
}
function gb(e) {
  const n = st(e), a = kp();
  for (const d of xr) {
    const f = n.data[d] ?? n[d];
    a[d] = {
      value: typeof f == "string" ? f : "",
      prompt: "",
      label: $r[d]
    };
  }
  (Array.isArray(n.data.alternate_greetings) ? n.data.alternate_greetings : []).forEach((d, f) => {
    const m = `alternate_greetings_${f + 1}`;
    a[m] = { value: d, prompt: "", label: `Alternate Greeting ${f + 1}` };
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
  }, u = Array.isArray(n.data.assets) ? n.data.assets.map(pb) : [], c = n.data.character_book ? mb(n.data.character_book) : void 0;
  return {
    fields: a,
    draftFields: {},
    metadata: o,
    characterBook: c,
    assets: u,
    baseCard: n
  };
}
function r8(e, n = "none") {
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
function a8(e, n) {
  const a = typeof e.avatar == "string" ? e.avatar : "none";
  return {
    ...st(e),
    ...r8(n, a)
  };
}
const i8 = "st_world_info_compat";
function C1(e) {
  return Array.isArray(e) ? e.filter((n) => typeof n == "string") : [];
}
function s8(e) {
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
function o8(e, n = {}) {
  const a = e.map((i, o) => {
    const u = {};
    for (const [m, g] of Object.entries(i))
      m === "uid" || m === "key" || m === "keysecondary" || m === "content" || m === "comment" || m === "disable" || m === "order" || m === "position" || m === "selective" || m === "constant" || m === "caseSensitive" || m === "useRegex" || (g === null || typeof g == "string" || typeof g == "number" || typeof g == "boolean" || Array.isArray(g) || Et(g)) && (u[m] = st(g));
    const c = typeof i.order == "number" ? i.order : 100, d = C1(i.keysecondary);
    return {
      keys: [...C1(i.key)],
      content: typeof i.content == "string" ? i.content : "",
      extensions: {
        [i8]: u
      },
      enabled: !i.disable,
      insertion_order: c,
      use_regex: i.useRegex === !0,
      case_sensitive: i.caseSensitive === !0,
      constant: i.constant === !0,
      selective: i.selective === !0,
      secondary_keys: d,
      position: s8(i.position),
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
function A1(e) {
  return new TextEncoder().encode(e);
}
function l8(e) {
  return new TextDecoder("utf-8", { fatal: !0 }).decode(e);
}
function ep(e) {
  let n = "";
  for (let i = 0; i < e.length; i += 32768) {
    const o = e.subarray(i, Math.min(i + 32768, e.length));
    for (let u = 0; u < o.length; u += 1)
      n += String.fromCharCode(o[u]);
  }
  return btoa(n);
}
function jc(e) {
  const n = u8(e), a = atob(n), i = new Uint8Array(a.length);
  for (let o = 0; o < a.length; o += 1)
    i[o] = a.charCodeAt(o);
  return i;
}
function u8(e) {
  let n = "";
  for (let a = 0; a < e.length; a += 1) {
    const i = e.charCodeAt(a);
    i === 9 || i === 10 || i === 13 || i === 32 || (n += e[a]);
  }
  return n;
}
const Cc = 8 * 1024 * 1024, oc = 64 * 1024 * 1024, ui = 64 * 1024 * 1024, N1 = 500, Da = 32 * 1024 * 1024, c8 = 100;
function xs(e) {
  const n = e.toLowerCase();
  return n.startsWith("ccdefault:") ? { kind: "default" } : n.startsWith("embeded://") ? { kind: "embedded" } : n.startsWith("data:") ? { kind: "data" } : n.startsWith("https://") ? { kind: "https" } : n.startsWith("http://") ? { kind: "unsupported", reason: "Insecure HTTP asset URIs are not allowed." } : { kind: "unsupported", reason: `Unsupported asset URI scheme in "${e}".` };
}
function Mp(e) {
  const n = e.toLowerCase();
  return n === "png" ? "image/png" : n === "jpg" || n === "jpeg" ? "image/jpeg" : n === "webp" ? "image/webp" : n === "gif" ? "image/gif" : n === "avif" ? "image/avif" : n === "svg" ? "image/svg+xml" : n === "mp3" ? "audio/mpeg" : n === "wav" ? "audio/wav" : n === "ogg" ? "audio/ogg" : n === "mp4" ? "video/mp4" : n === "webm" ? "video/webm" : n === "json" ? "application/json" : n === "txt" ? "text/plain" : "application/octet-stream";
}
function jp(e) {
  const n = e.lastIndexOf(".");
  return n <= 0 || n === e.length - 1 ? "" : e.slice(n + 1).toLowerCase();
}
function hi(e, n) {
  let a = "";
  for (const o of e.trim()) {
    const u = o.charCodeAt(0);
    u >= 48 && u <= 57 || u >= 65 && u <= 90 || u >= 97 && u <= 122 || o === "-" || o === "_" || o === "." ? a += o : o === " " && (a += "_");
  }
  let i = a;
  for (; i.startsWith("."); ) i = i.slice(1);
  return i.length > 0 ? i : n;
}
function tp(e, n, a) {
  const i = hi(e, "asset"), o = hi(n, "asset"), u = a.toLowerCase(), c = u.startsWith(".") ? u.slice(1) : u;
  return `embeded://assets/${i}/${o}.${hi(c, "bin")}`;
}
function Rp(e, n, a, i, o) {
  let u = tp(n, a, i), c = 2;
  for (; e.some((d) => d.uri === u && d.uri !== o); )
    u = tp(n, `${a}-${c}`, i), c += 1;
  return u;
}
function vb(e) {
  if (!e.toLowerCase().startsWith("data:"))
    throw new Error("Not a data URI.");
  const n = e.indexOf(",");
  if (n < 0) throw new Error("Malformed data URI: missing comma.");
  const a = e.slice(5, n), i = e.slice(n + 1), o = a.split(";"), u = o.length > 0 && o[0].length > 0 ? o[0] : "application/octet-stream", c = o.slice(1).some((f) => f.toLowerCase() === "base64");
  let d;
  if (c) {
    if (i.trim().length === 0) throw new Error("Malformed data URI: empty base64 payload.");
    d = jc(i);
  } else
    try {
      d = new TextEncoder().encode(decodeURIComponent(i));
    } catch {
      d = new TextEncoder().encode(i);
    }
  if (d.length > Da)
    throw new Error(`Data URI asset exceeds the ${Da} byte limit.`);
  return { mime: u, bytes: d };
}
function T1(e) {
  const n = st(e), a = [], i = [];
  return n.data.assets ? (n.data.assets.forEach((o) => {
    const u = xs(o.uri);
    if (u.kind === "data")
      try {
        const c = vb(o.uri);
        a.push({ uri: o.uri, bytes: c.bytes, mime: c.mime });
      } catch (c) {
        const d = c instanceof Error ? c.message : String(c);
        i.push(`Could not decode data URI for asset "${o.name}": ${d}`);
      }
    else u.kind === "unsupported" && i.push(u.reason ?? `Unsupported asset URI "${o.uri}".`);
  }), { card: n, assets: a, warnings: i }) : { card: n, assets: a, warnings: i };
}
function f8(e, n) {
  const a = st(e), i = a.data.assets ? [...a.data.assets] : [];
  let o = i.findIndex((c) => c.type === "icon" && c.name === "main");
  o < 0 && (o = i.findIndex((c) => c.type === "icon"));
  const u = tp("icon", "main", "png");
  return o >= 0 ? i[o] = { ...i[o], uri: u, ext: "png" } : i.unshift({ type: "icon", uri: u, name: "main", ext: "png" }), i.some((c) => c.type === "icon") || i.unshift({ type: "icon", uri: u, name: "main", ext: "png" }), a.data.assets = i, { card: a, asset: { uri: u, bytes: n, mime: "image/png" } };
}
function yb(e) {
  const n = [137, 80, 78, 71, 13, 10, 26, 10];
  if (e.length < n.length) return !1;
  for (let a = 0; a < n.length; a += 1)
    if (e[a] !== n[a]) return !1;
  return !0;
}
function d8() {
  return {
    type: "icon",
    uri: "ccdefault:",
    name: "main",
    ext: "png"
  };
}
function h8(e) {
  if (new TextEncoder().encode(e).length > Cc)
    throw new Error(`Card JSON exceeds the ${Cc} byte limit.`);
  const n = Dp(e);
  return { card: n.card, warnings: n.warnings };
}
function p8(e, n = Math.floor(Date.now() / 1e3)) {
  const a = st(e), i = [];
  return a.data.name.trim() === "" && i.push("Character name is empty."), Array.isArray(a.data.tags) || (a.data.tags = [], i.push("Filled missing tags with an empty array.")), Array.isArray(a.data.alternate_greetings) || (a.data.alternate_greetings = [], i.push("Filled missing alternate greetings with an empty array.")), Array.isArray(a.data.group_only_greetings) || (a.data.group_only_greetings = [], i.push("Filled missing group_only_greetings with an empty array.")), (typeof a.data.extensions != "object" || a.data.extensions === null || Array.isArray(a.data.extensions)) && (a.data.extensions = {}, i.push("Filled missing extensions with an empty object.")), (!Array.isArray(a.data.assets) || a.data.assets.length === 0) && (a.data.assets = [d8()], i.push("Added the default icon asset because no assets were specified.")), typeof a.data.creation_date != "number" && (a.data.creation_date = n, i.push("Filled missing creation_date.")), a.data.modification_date = n, a.spec = "chara_card_v3", a.spec_version = "3.0", { card: a, warnings: i };
}
function zp(e) {
  return JSON.stringify(e, null, 2);
}
const m8 = [137, 80, 78, 71, 13, 10, 26, 10], g8 = (() => {
  const e = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let a = n;
    for (let i = 0; i < 8; i += 1)
      a = (a & 1) !== 0 ? 3988292384 ^ a >>> 1 : a >>> 1;
    e[n] = a >>> 0;
  }
  return e;
})();
function _b(e) {
  let n = 4294967295;
  for (let a = 0; a < e.length; a += 1)
    n = g8[(n ^ e[a]) & 255] ^ n >>> 8;
  return (n ^ 4294967295) >>> 0;
}
function O1(e, n) {
  return (e[n] << 24 | e[n + 1] << 16 | e[n + 2] << 8 | e[n + 3]) >>> 0;
}
function D1(e, n, a) {
  e[n] = a >>> 24 & 255, e[n + 1] = a >>> 16 & 255, e[n + 2] = a >>> 8 & 255, e[n + 3] = a & 255;
}
function np(e) {
  const n = new Uint8Array(e.length);
  for (let a = 0; a < e.length; a += 1)
    n[a] = e.charCodeAt(a) & 255;
  return n;
}
function rp(e) {
  let n = "";
  for (let a = 0; a < e.length; a += 1)
    n += String.fromCharCode(e[a]);
  return n;
}
function v8(e) {
  let n = 0;
  for (const o of e) n += o.length;
  const a = new Uint8Array(n);
  let i = 0;
  for (const o of e)
    a.set(o, i), i += o.length;
  return a;
}
function bb(e) {
  if (e.length > oc)
    throw new Error(`PNG exceeds the ${oc} byte limit.`);
  if (e.length < 8 || !yb(e))
    throw new Error("File does not have a valid PNG signature.");
  const n = [];
  let a = 8, i = !1;
  for (; a < e.length; ) {
    if (a + 12 > e.length) throw new Error("PNG is truncated inside a chunk header.");
    const o = O1(e, a), u = a + 4, c = a + 8, d = c + o, f = d + 4;
    if (o > oc || f > e.length)
      throw new Error("PNG chunk length is invalid or truncated.");
    const m = rp(e.subarray(u, c)), g = e.subarray(c, d), b = e.subarray(u, d), y = O1(e, d), v = _b(b);
    if (y !== v)
      throw new Error(`PNG chunk "${m}" has an invalid CRC.`);
    if (n.push({ type: m, data: g, raw: e.subarray(a, f), offset: a }), a = f, m === "IEND") {
      if (i = !0, a < e.length) throw new Error("PNG has trailing data after its IEND chunk.");
      break;
    }
  }
  if (!i) throw new Error("PNG is missing an IEND chunk.");
  return n;
}
function Sb(e) {
  const n = e.indexOf(0);
  if (n <= 0) return null;
  const a = rp(e.subarray(0, n)), i = rp(e.subarray(n + 1));
  return { keyword: a, text: i };
}
function y8(e) {
  if (e.type !== "tEXt") return null;
  const n = Sb(e.data);
  return !n || n.keyword !== "ccv3" && n.keyword !== "chara" ? null : n.text;
}
function _8(e) {
  const n = bb(e), a = /* @__PURE__ */ new Map();
  for (const b of n) {
    if (b.type !== "tEXt") continue;
    const y = Sb(b.data);
    y && (y.keyword === "ccv3" || y.keyword === "chara") && (a.has(y.keyword) || a.set(y.keyword, y.text));
  }
  const i = a.get("ccv3"), o = a.get("chara");
  if (i === void 0 && o === void 0)
    throw new Error('PNG does not contain a CCv3 "ccv3" or legacy "chara" card chunk.');
  const u = i !== void 0 ? "ccv3" : "chara";
  let c = u === "ccv3" ? i ?? "" : o ?? "";
  c = c.trim();
  let d;
  try {
    d = jc(c);
  } catch {
    throw new fi(`PNG "${u}" chunk contains invalid base64 data.`);
  }
  if (d.length > Cc)
    throw new fi("PNG card payload exceeds the maximum card JSON size.");
  let f;
  try {
    f = l8(d);
  } catch {
    throw new fi(`PNG "${u}" chunk is not valid UTF-8.`);
  }
  const m = Dp(f), g = [...m.warnings];
  return u === "chara" && g.push('PNG only contained a legacy V2 "chara" chunk; upgraded to CCv3.'), i !== void 0 && o !== void 0 && g.push('PNG contained both "ccv3" and "chara" chunks; the CCv3 chunk was used.'), { card: m.card, warnings: g, chunkKeyword: u };
}
function b8(e, n) {
  const a = new Uint8Array(12 + n.length);
  D1(a, 0, n.length), a.set(np(e), 4), a.set(n, 8);
  const i = _b(a.subarray(4, 8 + n.length));
  return D1(a, 8 + n.length, i), a;
}
function k1(e, n) {
  const a = np(e), i = np(n), o = new Uint8Array(a.length + 1 + i.length);
  return o.set(a, 0), o[a.length] = 0, o.set(i, a.length + 1), b8("tEXt", o);
}
function S8(e) {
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
function M1(e, n, a = {}) {
  const i = bb(e), o = st(n), u = zp(o), c = A1(u), d = [
    k1("ccv3", ep(c))
  ];
  if (a.v2Backfill) {
    const g = JSON.stringify(S8(o));
    d.push(k1("chara", ep(A1(g))));
  }
  const f = [new Uint8Array(m8)];
  let m = !1;
  for (const g of i)
    if (!(g.type === "tEXt" && y8(g) !== null)) {
      if (g.type === "IEND") {
        f.push(...d), f.push(g.raw), m = !0;
        continue;
      }
      f.push(g.raw);
    }
  if (!m) throw new Error("PNG is missing an IEND chunk.");
  return v8(f);
}
const x8 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
function w8() {
  return jc(x8);
}
var wt = Uint8Array, Ln = Uint16Array, Lp = Int32Array, Rc = new wt([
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
]), zc = new wt([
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
]), ap = new wt([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), xb = function(e, n) {
  for (var a = new Ln(31), i = 0; i < 31; ++i)
    a[i] = n += 1 << e[i - 1];
  for (var o = new Lp(a[30]), i = 1; i < 30; ++i)
    for (var u = a[i]; u < a[i + 1]; ++u)
      o[u] = u - a[i] << 5 | i;
  return { b: a, r: o };
}, wb = xb(Rc, 2), Eb = wb.b, ip = wb.r;
Eb[28] = 258, ip[258] = 28;
var Cb = xb(zc, 0), E8 = Cb.b, j1 = Cb.r, sp = new Ln(32768);
for (var ft = 0; ft < 32768; ++ft) {
  var Ea = (ft & 43690) >> 1 | (ft & 21845) << 1;
  Ea = (Ea & 52428) >> 2 | (Ea & 13107) << 2, Ea = (Ea & 61680) >> 4 | (Ea & 3855) << 4, sp[ft] = ((Ea & 65280) >> 8 | (Ea & 255) << 8) >> 1;
}
var Er = (function(e, n, a) {
  for (var i = e.length, o = 0, u = new Ln(n); o < i; ++o)
    e[o] && ++u[e[o] - 1];
  var c = new Ln(n);
  for (o = 1; o < n; ++o)
    c[o] = c[o - 1] + u[o - 1] << 1;
  var d;
  if (a) {
    d = new Ln(1 << n);
    var f = 15 - n;
    for (o = 0; o < i; ++o)
      if (e[o])
        for (var m = o << 4 | e[o], g = n - e[o], b = c[e[o] - 1]++ << g, y = b | (1 << g) - 1; b <= y; ++b)
          d[sp[b] >> f] = m;
  } else
    for (d = new Ln(i), o = 0; o < i; ++o)
      e[o] && (d[o] = sp[c[e[o] - 1]++] >> 15 - e[o]);
  return d;
}), ka = new wt(288);
for (var ft = 0; ft < 144; ++ft)
  ka[ft] = 8;
for (var ft = 144; ft < 256; ++ft)
  ka[ft] = 9;
for (var ft = 256; ft < 280; ++ft)
  ka[ft] = 7;
for (var ft = 280; ft < 288; ++ft)
  ka[ft] = 8;
var $o = new wt(32);
for (var ft = 0; ft < 32; ++ft)
  $o[ft] = 5;
var C8 = /* @__PURE__ */ Er(ka, 9, 0), A8 = /* @__PURE__ */ Er(ka, 9, 1), N8 = /* @__PURE__ */ Er($o, 5, 0), T8 = /* @__PURE__ */ Er($o, 5, 1), xh = function(e) {
  for (var n = e[0], a = 1; a < e.length; ++a)
    e[a] > n && (n = e[a]);
  return n;
}, sr = function(e, n, a) {
  var i = n / 8 | 0;
  return (e[i] | e[i + 1] << 8) >> (n & 7) & a;
}, wh = function(e, n) {
  var a = n / 8 | 0;
  return (e[a] | e[a + 1] << 8 | e[a + 2] << 16) >> (n & 7);
}, Ip = function(e) {
  return (e + 7) / 8 | 0;
}, rl = function(e, n, a) {
  return (n == null || n < 0) && (n = 0), (a == null || a > e.length) && (a = e.length), new wt(e.subarray(n, a));
}, O8 = [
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
], Gt = function(e, n, a) {
  var i = new Error(n || O8[e]);
  if (i.code = e, Error.captureStackTrace && Error.captureStackTrace(i, Gt), !a)
    throw i;
  return i;
}, D8 = function(e, n, a, i) {
  var o = e.length, u = i ? i.length : 0, c = o * 8, d = !a, f = n.i, m = d || f != 2, g = n.f || 0, b = n.p || 0, y = n.b || 0, v = n.l, p = n.d, S = n.m, w = n.n;
  if (!o || g && !v)
    return d ? new wt(0) : a.subarray(0, n.b || 0);
  d && (a = new wt(o * 3));
  var T = function(Me) {
    var et = a.length;
    if (Me > et) {
      var tn = new wt(Math.max(et * 2, Me));
      tn.set(a), a = tn;
    }
  };
  do {
    if (!v) {
      g = sr(e, b, 1);
      var A = sr(e, b + 1, 3);
      if (b += 3, A)
        if (A == 1)
          v = A8, p = T8, S = 9, w = 5;
        else if (A == 2) {
          var k = sr(e, b, 31) + 257, M = sr(e, b + 10, 15) + 4, P = k + sr(e, b + 5, 31) + 1;
          b += 14;
          for (var $ = new wt(P), L = new wt(19), q = 0; q < M; ++q)
            L[ap[q]] = sr(e, b + q * 3, 7);
          b += M * 3;
          for (var X = xh(L), de = (1 << X) - 1, he = Er(L, X, 1), q = 0; q < P; ) {
            var pe = he[sr(e, b, de)];
            b += pe & 15;
            var D = pe >> 4;
            if (D < 16)
              $[q++] = D;
            else {
              var B = 0, ee = 0;
              for (D == 16 ? (ee = 3 + sr(e, b, 3), b += 2, B = $[q - 1]) : D == 17 ? (ee = 3 + sr(e, b, 7), b += 3) : D == 18 && (ee = 11 + sr(e, b, 127), b += 7); ee--; )
                $[q++] = B;
            }
          }
          var le = $.subarray(0, k), me = $.subarray(k);
          S = xh(le), w = xh(me), v = Er(le, S, 1), p = Er(me, w, 1);
        } else
          Gt(1);
      else {
        var D = Ip(b) + 4, E = e[D - 4] | e[D - 3] << 8, N = D + E;
        if (N > o) {
          Gt(0);
          break;
        }
        m && T(y + E), a.set(e.subarray(D, Math.min(N, D + a.length - y)), y), n.b = y += E, n.p = b = N * 8, n.f = g;
        continue;
      }
      if (b > c) {
        Gt(0);
        break;
      }
    }
    m && T(y + 131072);
    for (var R = (1 << S) - 1, J = (1 << w) - 1, ie = b; ; ie = b) {
      var B = v[wh(e, b) & R], se = B >> 4;
      if (b += B & 15, b > c) {
        Gt(0);
        break;
      }
      if (B || Gt(2), se < 256)
        a[y++] = se;
      else if (se == 256) {
        ie = b, v = null;
        break;
      } else {
        var oe = se - 254;
        if (se > 264) {
          var q = se - 257, ve = Rc[q];
          oe = sr(e, b, (1 << ve) - 1) + Eb[q], b += ve;
        }
        var Q = p[wh(e, b) & J], ye = Q >> 4;
        Q || Gt(3), b += Q & 15;
        var me = E8[ye];
        if (ye > 3) {
          var ve = zc[ye];
          me += wh(e, b) & (1 << ve) - 1, b += ve;
        }
        if (b > c) {
          Gt(0);
          break;
        }
        m && T(y + 131072);
        var _e = y + oe;
        if (y < me) {
          var Ue = u - me, qe = Math.min(me, _e);
          for (Ue + y < 0 && Gt(3); y < qe; ++y)
            a[y] = i[Ue + y];
        }
        for (; y < _e; ++y)
          a[y] = a[y - me];
      }
    }
    n.l = v, n.p = ie, n.b = y, n.f = g, v && (g = 1, n.m = S, n.d = p, n.n = w);
  } while (!g && (m || y < a.length));
  return y != a.length && d ? rl(a, 0, y) : a.subarray(0, y);
}, Vr = function(e, n, a) {
  a <<= n & 7;
  var i = n / 8 | 0;
  e[i] |= a, e[i + 1] |= a >> 8;
}, Mo = function(e, n, a) {
  a <<= n & 7;
  var i = n / 8 | 0;
  e[i] |= a, e[i + 1] |= a >> 8, e[i + 2] |= a >> 16;
}, Eh = function(e, n) {
  for (var a = [], i = 0; i < e.length; ++i)
    e[i] && a.push({ s: i, f: e[i] });
  var o = a.length, u = a.slice();
  if (o <= 1) {
    var c = o && a[0].s, d = new wt(c + 1);
    return d[c] = 1, { t: d, l: 1 };
  }
  a.sort(function(k, M) {
    return k.f - M.f;
  }), a.push({ s: -1, f: 25001 });
  var f = a[0], m = a[1], g = 0, b = 1, y = 2;
  for (a[0] = { s: -1, f: f.f + m.f, l: f, r: m }; b != o - 1; )
    f = a[a[g].f < a[y].f ? g++ : y++], m = a[g != b && a[g].f < a[y].f ? g++ : y++], a[b++] = { s: -1, f: f.f + m.f, l: f, r: m };
  for (var v = u[0].s, i = 1; i < o; ++i)
    u[i].s > v && (v = u[i].s);
  var p = new Ln(v + 1), S = op(a[b - 1], p, 0);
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
}, op = function(e, n, a) {
  return e.s == -1 ? Math.max(op(e.l, n, a + 1), op(e.r, n, a + 1)) : n[e.s] = a;
}, R1 = function(e) {
  for (var n = e.length; n && !e[--n]; )
    ;
  for (var a = new Ln(++n), i = 0, o = e[0], u = 1, c = function(f) {
    a[i++] = f;
  }, d = 1; d <= n; ++d)
    if (e[d] == o && d != n)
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
      u = 1, o = e[d];
    }
  return { c: a.subarray(0, i), n };
}, jo = function(e, n) {
  for (var a = 0, i = 0; i < n.length; ++i)
    a += e[i] * n[i];
  return a;
}, Ab = function(e, n, a) {
  var i = a.length, o = Ip(n + 2);
  e[o] = i, e[o + 1] = i >> 8, e[o + 2] = e[o] ^ 255, e[o + 3] = e[o + 1] ^ 255;
  for (var u = 0; u < i; ++u)
    e[o + u + 4] = a[u];
  return (o + 4 + i) * 8;
}, z1 = function(e, n, a, i, o, u, c, d, f, m, g) {
  Vr(n, g++, a), ++o[256];
  for (var b = Eh(o, 15), y = b.t, v = b.l, p = Eh(u, 15), S = p.t, w = p.l, T = R1(y), A = T.c, D = T.n, E = R1(S), N = E.c, k = E.n, M = new Ln(19), P = 0; P < A.length; ++P)
    ++M[A[P] & 31];
  for (var P = 0; P < N.length; ++P)
    ++M[N[P] & 31];
  for (var $ = Eh(M, 7), L = $.t, q = $.l, X = 19; X > 4 && !L[ap[X - 1]]; --X)
    ;
  var de = m + 5 << 3, he = jo(o, ka) + jo(u, $o) + c, pe = jo(o, y) + jo(u, S) + c + 14 + 3 * X + jo(M, L) + 2 * M[16] + 3 * M[17] + 7 * M[18];
  if (f >= 0 && de <= he && de <= pe)
    return Ab(n, g, e.subarray(f, f + m));
  var B, ee, le, me;
  if (Vr(n, g, 1 + (pe < he)), g += 2, pe < he) {
    B = Er(y, v, 0), ee = y, le = Er(S, w, 0), me = S;
    var R = Er(L, q, 0);
    Vr(n, g, D - 257), Vr(n, g + 5, k - 1), Vr(n, g + 10, X - 4), g += 14;
    for (var P = 0; P < X; ++P)
      Vr(n, g + 3 * P, L[ap[P]]);
    g += 3 * X;
    for (var J = [A, N], ie = 0; ie < 2; ++ie)
      for (var se = J[ie], P = 0; P < se.length; ++P) {
        var oe = se[P] & 31;
        Vr(n, g, R[oe]), g += L[oe], oe > 15 && (Vr(n, g, se[P] >> 5 & 127), g += se[P] >> 12);
      }
  } else
    B = C8, ee = ka, le = N8, me = $o;
  for (var P = 0; P < d; ++P) {
    var ve = i[P];
    if (ve > 255) {
      var oe = ve >> 18 & 31;
      Mo(n, g, B[oe + 257]), g += ee[oe + 257], oe > 7 && (Vr(n, g, ve >> 23 & 31), g += Rc[oe]);
      var Q = ve & 31;
      Mo(n, g, le[Q]), g += me[Q], Q > 3 && (Mo(n, g, ve >> 5 & 8191), g += zc[Q]);
    } else
      Mo(n, g, B[ve]), g += ee[ve];
  }
  return Mo(n, g, B[256]), g + ee[256];
}, k8 = /* @__PURE__ */ new Lp([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), M8 = /* @__PURE__ */ new wt(0), j8 = function(e, n, a, i, o, u) {
  var c = u.z == null ? e.length : u.z, d = new wt(i + c + 5 * (1 + Math.ceil(c / 7e3)) + o), f = d.subarray(i, d.length - o), m = u.l, g = (u.r || 0) & 7, b = u.w || 0;
  if (n) {
    g && (f[0] = u.r >> 3);
    for (var y = k8[n - 1], v = y >> 13, p = y & 8191, S = (1 << a) - 1, w = u.p || new Ln(32768), T = u.h || new Ln(S + 1), A = Math.ceil(a / 3), D = 2 * A, E = function(Bt) {
      return (e[Bt] ^ e[Bt + 1] << A ^ e[Bt + 2] << D) & S;
    }, N = new Lp(25e3), k = new Ln(288), M = new Ln(32), P = 0, $ = 0, L = u.i || 0, q = 0, X = b; L + 2 < c; ++L) {
      var de = E(L), he = L & 32767, pe = T[de];
      if (w[he] = pe, T[de] = he, b <= L) {
        var B = c - L;
        if ((P > 7e3 || q > 24576) && (B > 423 || !m)) {
          g = z1(e, f, 0, N, k, M, $, q, X, L - X, g), q = P = $ = 0, X = L;
          for (var ee = 0; ee < 286; ++ee)
            k[ee] = 0;
          for (var ee = 0; ee < 30; ++ee)
            M[ee] = 0;
        }
        var le = 2, me = 0, R = p, J = he - pe & 32767;
        if (B > 2 && de == E(L - J))
          for (var ie = Math.min(v, B) - 1, se = Math.min(32767, L), oe = Math.min(258, B); J <= se && --R && he != pe; ) {
            if (e[L + le] == e[L + le - J]) {
              for (var ve = 0; ve < oe && e[L + ve] == e[L + ve - J]; ++ve)
                ;
              if (ve > le) {
                if (le = ve, me = J, ve > ie)
                  break;
                for (var Q = Math.min(J, ve - 2), ye = 0, ee = 0; ee < Q; ++ee) {
                  var _e = L - J + ee & 32767, Ue = w[_e], qe = _e - Ue & 32767;
                  qe > ye && (ye = qe, pe = _e);
                }
              }
            }
            he = pe, pe = w[he], J += he - pe & 32767;
          }
        if (me) {
          N[q++] = 268435456 | ip[le] << 18 | j1[me];
          var Me = ip[le] & 31, et = j1[me] & 31;
          $ += Rc[Me] + zc[et], ++k[257 + Me], ++M[et], b = L + le, ++P;
        } else
          N[q++] = e[L], ++k[e[L]];
      }
    }
    for (L = Math.max(L, b); L < c; ++L)
      N[q++] = e[L], ++k[e[L]];
    g = z1(e, f, m, N, k, M, $, q, X, L - X, g), m || (u.r = g & 7 | f[g / 8 | 0] << 3, g -= 7, u.h = T, u.p = w, u.i = L);
  } else {
    for (var tn = Math.max(c, b + m), L = b; L < tn; L += 65535) {
      var dt = L + 65535;
      dt >= c && (f[g / 8 | 0] = m, dt = c), g = Ab(f, g + 1, e.subarray(L, dt));
    }
    u.i = c;
  }
  return rl(d, 0, i + Ip(g) + o);
}, R8 = /* @__PURE__ */ (function() {
  for (var e = new Int32Array(256), n = 0; n < 256; ++n) {
    for (var a = n, i = 9; --i; )
      a = (a & 1 && -306674912) ^ a >>> 1;
    e[n] = a;
  }
  return e;
})(), z8 = function() {
  var e = -1;
  return {
    p: function(n) {
      for (var a = e, i = 0; i < n.length; ++i)
        a = R8[a & 255 ^ n[i]] ^ a >>> 8;
      e = a;
    },
    d: function() {
      return ~e;
    }
  };
}, L8 = function(e, n, a, i, o) {
  if (!o && (o = { l: 1 }, n.dictionary)) {
    var u = n.dictionary.subarray(-32768), c = new wt(u.length + e.length);
    c.set(u), c.set(e, u.length), e = c, o.w = u.length;
  }
  return j8(e, n.level == null ? 6 : n.level, n.mem == null ? o.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + n.mem, a, i, o);
}, Pp = function(e, n) {
  var a = {};
  for (var i in e)
    a[i] = e[i];
  for (var i in n)
    a[i] = n[i];
  return a;
}, br = function(e, n) {
  return e[n] | e[n + 1] << 8;
}, Xn = function(e, n) {
  return (e[n] | e[n + 1] << 8 | e[n + 2] << 16 | e[n + 3] << 24) >>> 0;
}, Go = function(e, n) {
  return Xn(e, n) + Xn(e, n + 4) * 4294967296;
}, It = function(e, n, a) {
  for (; a; ++n)
    e[n] = a, a >>>= 8;
}, Ta = function(e, n, a) {
  for (; a; ++n)
    a -= e[n] = a % 256, a /= 256;
};
function I8(e, n) {
  return L8(e, n || {}, 0, 0);
}
function P8(e, n) {
  return D8(e, { i: 2 }, n && n.out, n && n.dictionary);
}
var Nb = function(e, n, a, i) {
  for (var o in e) {
    var u = e[o], c = n + o, d = i;
    Array.isArray(u) && (d = Pp(i, u[1]), u = u[0]), ArrayBuffer.isView(u) ? a[c] = [u, d] : (a[c += "/"] = [new wt(0), d], Nb(u, c, a, i));
  }
}, L1 = typeof TextEncoder < "u" && /* @__PURE__ */ new TextEncoder(), lp = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), B8 = 0;
try {
  lp.decode(M8, { stream: !0 }), B8 = 1;
} catch {
}
var U8 = function(e) {
  for (var n = "", a = 0; ; ) {
    var i = e[a++], o = (i > 127) + (i > 223) + (i > 239);
    if (a + o > e.length)
      return { s: n, r: rl(e, a - 1) };
    o ? o == 3 ? (i = ((i & 15) << 18 | (e[a++] & 63) << 12 | (e[a++] & 63) << 6 | e[a++] & 63) - 65536, n += String.fromCharCode(55296 | i >> 10, 56320 | i & 1023)) : o & 1 ? n += String.fromCharCode((i & 31) << 6 | e[a++] & 63) : n += String.fromCharCode((i & 15) << 12 | (e[a++] & 63) << 6 | e[a++] & 63) : n += String.fromCharCode(i);
  }
};
function up(e, n) {
  var a;
  if (L1)
    return L1.encode(e);
  for (var i = e.length, o = new wt(e.length + (e.length >> 1)), u = 0, c = function(m) {
    o[u++] = m;
  }, a = 0; a < i; ++a) {
    if (u + 5 > o.length) {
      var d = new wt(u + 8 + (i - a << 1));
      d.set(o), o = d;
    }
    var f = e.charCodeAt(a);
    f < 128 || n ? c(f) : f < 2048 ? (c(192 | f >> 6), c(128 | f & 63)) : f > 55295 && f < 57344 ? (f = 65536 + ((f & 1023) << 10) | e.charCodeAt(++a) & 1023, c(240 | f >> 18), c(128 | f >> 12 & 63), c(128 | f >> 6 & 63), c(128 | f & 63)) : (c(224 | f >> 12), c(128 | f >> 6 & 63), c(128 | f & 63));
  }
  return rl(o, 0, u);
}
function cp(e, n) {
  if (n) {
    for (var a = "", i = 0; i < e.length; i += 16384)
      a += String.fromCharCode.apply(null, e.subarray(i, i + 16384));
    return a;
  } else {
    if (lp)
      return lp.decode(e);
    var o = U8(e), u = o.s, a = o.r;
    return a.length && Gt(8), u;
  }
}
var F8 = function(e, n) {
  return n + 30 + br(e, n + 26) + br(e, n + 28);
}, H8 = function(e, n, a) {
  return n ? cp(e) : a ? a(e) : cp(e, !0);
}, q8 = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
}, Z8 = function(e, n, a) {
  var i = br(e, n + 28), o = br(e, n + 30), u = H8(e.subarray(n + 46, n + 46 + i), br(e, n + 8) & 2048, a), c = n + 46 + i, d = G8(e, c, o, Xn(e, n + 20), Xn(e, n + 24), Xn(e, n + 42)), f = d[0], m = d[1], g = d[2];
  return [br(e, n + 10), q8(Xn(e, n + 12)), f, m, u, c + o + br(e, n + 32), Xn(e, n + 38), g];
}, G8 = function(e, n, a, i, o, u) {
  var c = i == 4294967295, d = o == 4294967295, f = u == 4294967295, m = n + a, g = c + d + f;
  if (g) {
    for (; n + 4 < m; n += 4 + br(e, n + 2))
      if (br(e, n) == 1)
        return [
          c ? Go(e, n + 4 + 8 * d) : i,
          d ? Go(e, n + 4) : o,
          f ? Go(e, n + 4 + 8 * (d + c)) : u,
          1
        ];
  }
  return [i, o, u, 0];
}, Tb = function(e) {
  var n = 0;
  if (e)
    for (var a in e) {
      var i = e[a].length;
      n += i + 4;
    }
  return n > 65535 && Gt(9), n;
}, fp = function(e, n, a) {
  return Math.max(e, n, a) > 4294967295 ? a < 0 ? 20 : 28 : 0;
}, I1 = function(e, n, a, i, o, u, c, d) {
  var f = i.length, m = d && d.length, g = a.extra, b = a.size;
  g && g[1] && Gt(9), It(e, n, c >= 0 ? 33639248 : 67324752), n += 4, c >= 0 && (e[n++] = 20, e[n++] = a.os), e[n] = 20, n += 2, e[n++] = a.flag << 1 | (u < 0 && 8), e[n++] = o && 8, e[n++] = a.compression, e[n++] = a.compression >> 8;
  var y = new Date(a.mtime == null ? Date.now() : a.mtime), v = y.getFullYear() - 1980;
  if ((v < 0 || v > 119) && Gt(10), It(e, n, v << 25 | y.getMonth() + 1 << 21 | y.getDate() << 16 | y.getHours() << 11 | y.getMinutes() << 5 | y.getSeconds() >> 1), n += 4, u >= 0) {
    var p = fp(b, u, c);
    if (p) {
      var S = new wt(p - 4);
      g = Pp(g || {}, { 1: S }), Ta(S, 0, b), Ta(S, 8, u), c >= 0 && (Ta(S, 16, c), c = 4294967295), b = u = 4294967295;
    }
    It(e, n, a.crc), It(e, n + 4, u), It(e, n + 8, b);
  }
  It(e, n + 12, f), It(e, n + 14, Tb(g)), n += 16, c >= 0 && (It(e, n, m), It(e, n + 6, a.attrs), It(e, n + 10, c), n += 14), e.set(i, n), n += f;
  for (var w in g) {
    var T = g[w], A = T.length;
    It(e, n, +w), It(e, n + 2, A), e.set(T, n + 4), n += 4 + A;
  }
  return m && (e.set(d, n), n += m), n;
}, V8 = function(e, n) {
  return e > 65535 || n > 4294967295 ? 98 : 22;
}, Y8 = function(e, n, a, i, o, u) {
  (i > 65535 || u > 4294967295) && (It(e, n, 101075792), e[n + 4] = 44, e[n + 12] = e[n + 14] = 45, Ta(e, n + 24, i), Ta(e, n + 32, i), Ta(e, n + 40, o), Ta(e, n + 48, u), It(e, n + 56, 117853008), Ta(e, n + 64, n + a), e[n + 72] = 1, i = 65535, o = u = 4294967295, n += 76), It(e, n, 101010256), It(e, n + 8, i), It(e, n + 10, i), It(e, n + 12, o), It(e, n + 16, u);
};
function $8(e, n) {
  n || (n = {});
  var a = /* @__PURE__ */ Object.create(null), i = [];
  Nb(e, "", a, n);
  var o = 0, u = 0;
  for (var c in a) {
    var d = a[c], f = d[0], m = d[1], g = m.level == 0 ? 0 : 8, b = up(c), y = b.length, v = m.comment, p = v && up(v), S = p ? p.length : 0, w = Tb(m.extra);
    y > 65535 && Gt(11), S > 65535 && Gt(15);
    var T = g ? I8(f, m) : f, A = T.length, D = z8();
    D.p(f), i.push(Pp(m, {
      size: f.length,
      crc: D.d(),
      c: T,
      f: b,
      m: p,
      u: y != c.length || p && v.length != S,
      o,
      compression: g
    }));
    var E = 30 + y + w + fp(f.length, A, -1) + A;
    u += E + 46 + y + w + fp(f.length, A, o) + S, o += E;
  }
  for (var N = new wt(u + V8(i.length, o)), k = o, M = u - o, P = 0; P < i.length; ++P) {
    var b = i[P];
    N.set(b.c, I1(N, b.o, b, b.f, b.u, b.c.length, -1)), o = I1(N, o, b, b.f, b.u, b.c.length, b.o, b.m);
  }
  return Y8(N, o, 0, i.length, M, k), N;
}
function X8(e, n) {
  for (var a = /* @__PURE__ */ Object.create(null), i = e.length, o = i - 22; Xn(e, o) != 101010256; --o)
    (o < 0 || i - o > 65558) && Gt(13);
  var u = br(e, o + 8), c = Xn(e, o + 16);
  if (Xn(e, o - 20) == 117853008) {
    var d = Go(e, o - 12);
    Xn(e, d) == 101075792 && (u = Xn(e, d + 32), c = Go(e, d + 48));
  }
  if (!u)
    return a;
  for (var f = n && n.filter, m = n && n.filenameDecoder, g = 0; g < u; ++g) {
    var b = Z8(e, c, m), y = b[0], v = b[1], p = b[2], S = b[3], w = b[4], T = b[5], A = b[6], D = b[7], E = F8(e, D);
    c = T, (c > i || E + p > i || y == 8 && S > p * 1032) && Gt(13), (!f || f({
      name: w,
      compression: y,
      mtime: v,
      attrs: A,
      size: p,
      originalSize: S
    })) && (y ? y == 8 ? a[w] = P8(e.subarray(E, E + p), { out: new wt(S) }) : Gt(14, "unknown compression type " + y) : a[w] = rl(e, E, E + p));
  }
  return a;
}
function Ac(e) {
  if (e.length === 0 || e.startsWith("/") || e.includes("\\") || e.includes("\0") || e.length >= 2 && e.charCodeAt(1) === 58) return !1;
  const n = e.split("/");
  for (const a of n)
    if (a === "" || a === "." || a === "..") return !1;
  return !0;
}
function P1(e) {
  if (!Ac(e))
    throw new Error(`Unsafe archive path "${e}" was rejected.`);
}
function lc(e) {
  return e instanceof Error ? e.message : String(e);
}
function Q8(e) {
  if (e.length > ui)
    throw new Error(`CHARX archive exceeds the ${ui} byte limit.`);
  let n = 0, a = 0, i;
  try {
    i = X8(e, {
      filter: (v) => {
        if (v.name.endsWith("/")) return !1;
        if (P1(v.name), n += 1, n > N1)
          throw new Error(`CHARX archive has more than ${N1} entries.`);
        if (v.originalSize > Da && v.name !== "card.json")
          throw new Error(`Archive entry "${v.name}" exceeds the per-asset size limit.`);
        if (v.name === "card.json" && v.originalSize > ui)
          throw new Error("card.json in the archive exceeds the size limit.");
        const p = Math.max(1, v.size);
        if (v.originalSize / p > c8 && v.originalSize > 1024 * 1024)
          throw new Error(`Archive entry "${v.name}" has a suspicious compression ratio.`);
        if (a += v.originalSize, a > ui)
          throw new Error("CHARX archive expands beyond the configured size limit.");
        return !0;
      }
    });
  } catch (v) {
    throw new Error(`Could not read CHARX archive: ${lc(v)}`);
  }
  const o = i["card.json"];
  if (!o) throw new Error('CHARX archive is missing the root "card.json" file.');
  let u;
  try {
    u = cp(o);
  } catch (v) {
    throw new Error(`Could not decode card.json as UTF-8: ${lc(v)}`);
  }
  const c = Dp(u), d = st(c.card), f = [...c.warnings], m = {}, g = /* @__PURE__ */ new Set(), b = d.data.assets ?? [];
  for (const v of b) {
    const p = xs(v.uri);
    if (p.kind === "embedded") {
      const S = v.uri.slice(10);
      if (!Ac(S)) {
        f.push(`Ignored unsafe embedded asset path in "${v.uri}".`);
        continue;
      }
      g.add(S);
      const w = i[S];
      if (!w) {
        f.push(`CHARX archive is missing embedded asset "${S}".`);
        continue;
      }
      if (w.length > Da) {
        f.push(`Embedded asset "${S}" exceeds the per-asset size limit and was ignored.`);
        continue;
      }
      m[v.uri] = w;
    } else if (p.kind === "data")
      try {
        const S = vb(v.uri);
        m[v.uri] = S.bytes;
      } catch (S) {
        f.push(`Could not decode data URI asset "${v.name}": ${lc(S)}`);
      }
    else p.kind === "unsupported" && f.push(p.reason ?? `Unsupported asset URI "${v.uri}".`);
  }
  const y = {};
  for (const [v, p] of Object.entries(i))
    v !== "card.json" && (g.has(v) || v.startsWith("assets/") || (P1(v), y[v] = p));
  return { card: d, warnings: f, assetBytesByUri: m, extraFiles: y };
}
function J8(e, n, a = {}) {
  const i = st(e), o = [], u = {};
  for (const [d, f] of Object.entries(a.extraFiles ?? {}))
    if (!(d === "card.json" || d.startsWith("assets/"))) {
      if (!Ac(d)) {
        o.push(`Ignored unsafe extra archive path "${d}".`);
        continue;
      }
      if (f.length > Da) {
        o.push(`Ignored oversized extra archive file "${d}".`);
        continue;
      }
      u[d] = f;
    }
  for (const d of i.data.assets ?? []) {
    const f = xs(d.uri);
    if (f.kind === "unsupported") {
      o.push(f.reason ?? `Unsupported asset URI "${d.uri}".`);
      continue;
    }
    if (f.kind !== "embedded") continue;
    const m = d.uri.slice(10);
    if (!Ac(m)) {
      o.push(`Ignored unsafe embedded asset path "${d.uri}".`);
      continue;
    }
    const g = n[d.uri];
    if (!g) {
      o.push(`No bytes available for embedded asset "${d.uri}"; it was not written to the archive.`);
      continue;
    }
    if (g.length > Da) {
      o.push(`Asset "${d.uri}" exceeds the per-asset size limit and was not written.`);
      continue;
    }
    u[m] = g;
  }
  u["card.json"] = up(zp(i));
  let c;
  try {
    c = $8(u, { level: 6 });
  } catch (d) {
    throw new Error(`Could not create CHARX archive: ${lc(d)}`);
  }
  if (c.length > ui)
    throw new Error(`Generated CHARX archive exceeds the ${ui} byte limit.`);
  return { bytes: c, warnings: o };
}
function K8(e) {
  const n = e.lastIndexOf(".");
  return n > 0 ? e.slice(0, n) : e;
}
async function W8(e) {
  const n = jp(e.name);
  if (n !== "json" && n !== "png" && n !== "charx")
    throw new Error("Unsupported card file type. Choose a .json, .png, or .charx file.");
  if (n === "json" && e.size > Cc) throw new Error("Card JSON file is too large.");
  if (n === "png" && e.size > oc) throw new Error("PNG file is too large.");
  if (n === "charx" && e.size > ui) throw new Error("CHARX file is too large.");
  const a = [];
  let i, o = {}, u = {};
  if (n === "json") {
    const c = await e.text(), d = h8(c);
    i = d.card, a.push(...d.warnings);
    const f = T1(i);
    i = f.card, a.push(...f.warnings);
    for (const m of f.assets)
      o[m.uri] = m.bytes;
  } else if (n === "png") {
    const c = new Uint8Array(await e.arrayBuffer()), d = _8(c);
    a.push(...d.warnings);
    const f = f8(d.card, c);
    i = f.card, o[f.asset.uri] = f.asset.bytes;
    const m = T1(i);
    i = m.card, a.push(...m.warnings);
    for (const g of m.assets)
      o[g.uri] = g.bytes;
  } else {
    const c = new Uint8Array(await e.arrayBuffer()), d = Q8(c);
    i = d.card, a.push(...d.warnings), o = { ...d.assetBytesByUri }, u = { ...d.extraFiles };
  }
  return {
    card: i,
    warnings: a,
    assetBytesByUri: o,
    extraFiles: u,
    format: n,
    suggestedName: i.data.name.trim() || K8(e.name) || "Imported Card"
  };
}
function eO(e, n = Math.floor(Date.now() / 1e3)) {
  const a = n8(e, e.baseCard, n);
  return p8(a, n);
}
function tO(e) {
  const n = e.data.assets ?? [];
  return n.find((a) => a.type === "icon" && a.name === "main") ?? n.find((a) => a.type === "icon");
}
async function nO(e, n) {
  const a = [], i = tO(e);
  if (i) {
    const o = await n(i);
    if (o && yb(o.bytes)) return { bytes: o.bytes, warnings: a };
    o && a.push(`Icon asset "${i.name}" is not a PNG; using a placeholder image instead.`);
  }
  return a.push("No PNG icon asset was available; exported PNG uses a 1x1 placeholder image."), { bytes: w8(), warnings: a };
}
async function rO(e, n) {
  const a = {};
  for (const i of e.data.assets ?? []) {
    const o = await n(i);
    o && (a[i.uri] = o.bytes);
  }
  return a;
}
function aO(e) {
  const n = {}, a = [];
  for (const [i, o] of Object.entries(e.charxExtras ?? {}))
    try {
      n[i] = jc(o);
    } catch {
      a.push(`Could not decode preserved archive file "${i}".`);
    }
  return { extraFiles: n, warnings: a };
}
function iO(e, n) {
  return a8(e, n);
}
const Ob = "charCreatorDrafts", sO = 1, yr = "drafts", _n = "assets", ms = "meta", B1 = "activeDraftId";
function uc(e, n) {
  return `${e}::${n}`;
}
function Ro(e) {
  return new Promise((n, a) => {
    e.onsuccess = () => n(e.result), e.onerror = () => a(e.error ?? new Error("IndexedDB request failed."));
  });
}
function cs(e) {
  return new Promise((n, a) => {
    e.oncomplete = () => n(), e.onerror = () => a(e.error ?? new Error("IndexedDB transaction failed.")), e.onabort = () => a(e.error ?? new Error("IndexedDB transaction was aborted."));
  });
}
function oO(e, n) {
  return new Promise((a, i) => {
    const o = e.open(n, sO);
    o.onupgradeneeded = () => {
      const u = o.result;
      u.objectStoreNames.contains(yr) || u.createObjectStore(yr, { keyPath: "id" }), u.objectStoreNames.contains(_n) || u.createObjectStore(_n, { keyPath: "key" }).createIndex("draftId", "draftId", { unique: !1 }), u.objectStoreNames.contains(ms) || u.createObjectStore(ms, { keyPath: "key" });
    }, o.onsuccess = () => a(o.result), o.onerror = () => i(o.error ?? new Error("Could not open draft database."));
  });
}
function lO(e) {
  const n = new Uint8Array(e.length);
  return n.set(e), n.buffer;
}
class Bp {
  db;
  constructor(n) {
    this.db = n;
  }
  static async open(n = indexedDB, a = Ob) {
    const i = await oO(n, a);
    return new Bp(i);
  }
  close() {
    this.db.close();
  }
  async listDrafts() {
    const n = this.db.transaction(yr, "readonly");
    return (await Ro(n.objectStore(yr).getAll())).map((i) => ({
      id: i.id,
      name: i.name,
      createdAt: i.createdAt,
      updatedAt: i.updatedAt
    })).sort((i, o) => o.updatedAt - i.updatedAt);
  }
  async getDraft(n) {
    const a = this.db.transaction(yr, "readonly");
    return await Ro(
      a.objectStore(yr).get(n)
    ) ?? null;
  }
  async saveDraft(n) {
    const a = this.db.transaction(yr, "readwrite");
    a.objectStore(yr).put(n), await cs(a);
  }
  async deleteDraft(n) {
    const a = this.db.transaction([yr, _n], "readwrite");
    a.objectStore(yr).delete(n);
    const i = a.objectStore(_n), o = i.getAll(), u = cs(a);
    o.onsuccess = () => {
      for (const c of o.result)
        c.draftId === n && i.delete(c.key);
    }, await u;
  }
  async getActiveDraftId() {
    const n = this.db.transaction(ms, "readonly");
    return (await Ro(
      n.objectStore(ms).get(B1)
    ))?.value ?? null;
  }
  async setActiveDraftId(n) {
    const a = this.db.transaction(ms, "readwrite");
    a.objectStore(ms).put({ key: B1, value: n }), await cs(a);
  }
  async putAsset(n) {
    const a = this.db.transaction(_n, "readwrite");
    a.objectStore(_n).put(n), await cs(a);
  }
  async putAssetFromBytes(n, a, i, o) {
    const u = {
      key: uc(n, a.uri),
      draftId: n,
      uri: a.uri,
      type: a.type,
      name: a.name,
      ext: a.ext,
      mime: o,
      size: i.length,
      bytes: lO(i)
    };
    return await this.putAsset(u), u;
  }
  async getAsset(n, a) {
    const i = this.db.transaction(_n, "readonly");
    return await Ro(
      i.objectStore(_n).get(uc(n, a))
    ) ?? null;
  }
  async listAssets(n) {
    const a = this.db.transaction(_n, "readonly");
    return (await Ro(a.objectStore(_n).getAll())).filter((o) => o.draftId === n);
  }
  async deleteAsset(n, a) {
    const i = this.db.transaction(_n, "readwrite");
    i.objectStore(_n).delete(uc(n, a)), await cs(i);
  }
  async deleteAssetsExcept(n, a) {
    const i = new Set(a), o = this.db.transaction(_n, "readwrite"), u = o.objectStore(_n), c = u.getAll(), d = cs(o);
    c.onsuccess = () => {
      for (const f of c.result)
        f.draftId === n && !i.has(f.uri) && u.delete(f.key);
    }, await d;
  }
}
function uO(e = Ob) {
  return typeof indexedDB > "u" ? null : Bp.open(indexedDB, e);
}
function Xo(e) {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? `${e}-${crypto.randomUUID()}` : `${e}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}
function cO(e) {
  const n = kp();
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
function fO(e) {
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
function dO(e) {
  const n = Mc();
  if (!Et(e)) return n;
  n.creator_notes = typeof e.creator_notes == "string" ? e.creator_notes : "", n.creator = typeof e.creator == "string" ? e.creator : "", n.character_version = typeof e.character_version == "string" ? e.character_version : "", n.nickname = typeof e.nickname == "string" ? e.nickname : "", n.system_prompt = typeof e.system_prompt == "string" ? e.system_prompt : "", n.post_history_instructions = typeof e.post_history_instructions == "string" ? e.post_history_instructions : "", n.tags = Array.isArray(e.tags) ? e.tags.filter((i) => typeof i == "string") : [], n.group_only_greetings = Array.isArray(e.group_only_greetings) ? e.group_only_greetings.filter((i) => typeof i == "string") : [], n.source = Array.isArray(e.source) ? e.source.filter((i) => typeof i == "string") : [];
  const a = {};
  if (Et(e.creator_notes_multilingual))
    for (const [i, o] of Object.entries(e.creator_notes_multilingual))
      typeof o == "string" && (a[i] = o);
  return n.creator_notes_multilingual = a, n;
}
function hO(e) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const a of e)
    Et(a) && (typeof a.type != "string" || typeof a.uri != "string" || typeof a.name != "string" || typeof a.ext != "string" || n.push(st(a)));
  return n;
}
function pO(e) {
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
    fields: kp(),
    draftFields: {},
    lastLoadedCharacterId: "",
    metadata: Mc(),
    assets: []
  };
}
function Qo(e) {
  const n = al();
  if (!Et(e)) return n;
  n.fields = cO(e.fields), n.draftFields = fO(e.draftFields), Array.isArray(e.selectedCharacterIndexes) && (n.selectedCharacterIndexes = e.selectedCharacterIndexes.filter(
    (i) => typeof i == "string"
  )), Array.isArray(e.selectedWorldNames) && (n.selectedWorldNames = e.selectedWorldNames.filter((i) => typeof i == "string")), typeof e.lastLoadedCharacterId == "string" && (n.lastLoadedCharacterId = e.lastLoadedCharacterId), Et(e.metadata) && (n.metadata = dO(e.metadata)), e.characterBook === null ? n.characterBook = null : Et(e.characterBook) && (n.characterBook = st(e.characterBook)), e.assets !== void 0 && (n.assets = hO(e.assets)), Et(e.baseCard) && (n.baseCard = st(e.baseCard));
  const a = pO(e.charxExtras);
  return a && (n.charxExtras = a), typeof e.id == "string" && (n.id = e.id), typeof e.name == "string" && (n.name = e.name), n;
}
class mO {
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
function Db(e, n, a) {
  const i = al(), o = gb(e.card), u = {};
  for (const [f, m] of Object.entries(e.extraFiles))
    u[f] = ep(m);
  const c = e.suggestedName, d = {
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
    session: d
  };
}
async function gO(e, n, a = Xo("draft"), i = Date.now()) {
  const o = Db(n, a, i);
  await e.saveDraft(o);
  try {
    for (const u of o.session.assets ?? []) {
      const c = n.assetBytesByUri[u.uri];
      !c || xs(u.uri).kind === "unsupported" || await e.putAssetFromBytes(
        a,
        u,
        c,
        Mp(u.ext) || "application/octet-stream"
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
async function vO(e, n, a = Date.now(), i = Xo("draft")) {
  if ((await e.listDrafts()).length > 0) return null;
  const u = Qo(n), c = u.fields.name?.value?.trim() || "Default Draft", d = Jo(u, i, c, a, a);
  await e.saveDraft(d), await e.setActiveDraftId(i);
  const f = { ...d.session, id: d.id, name: d.name };
  return { draft: d, session: f, list: await e.listDrafts() };
}
async function yO(e, n, a = Date.now()) {
  let i = await e.listDrafts();
  if (i.length === 0) {
    const d = await n(), f = await vO(e, d, a);
    if (f)
      return {
        session: f.session,
        activeDraftId: f.draft.id,
        list: f.list,
        migrated: !0
      };
    i = await e.listDrafts();
  }
  const o = await e.getActiveDraftId(), u = i.find((d) => d.id === o) ?? i[0];
  return {
    session: (await kb(e, u.id)).session,
    activeDraftId: u.id,
    list: await e.listDrafts(),
    migrated: !1
  };
}
async function kb(e, n) {
  const a = await e.getDraft(n);
  if (!a) throw new Error("Draft not found.");
  const i = Qo(a.session);
  return i.id = n, i.name = a.name, await e.setActiveDraftId(n), { session: i, name: a.name };
}
async function _O(e, n, a, i = Date.now()) {
  const o = a.trim();
  if (!o) throw new Error("Draft name must not be empty.");
  const u = await e.getDraft(n);
  if (!u) throw new Error("Draft not found.");
  return u.name = o, u.updatedAt = i, u.session = { ...u.session, id: n, name: o }, await e.saveDraft(u), e.listDrafts();
}
async function bO(e, n, a = Xo("draft"), i = Date.now()) {
  const o = n.trim();
  if (!o) throw new Error("Draft name must not be empty.");
  const u = al(), c = Jo(u, a, o, i, i);
  return await e.saveDraft(c), await e.setActiveDraftId(a), { draft: c, list: await e.listDrafts() };
}
async function SO(e, n, a, i = Date.now()) {
  const o = a.filter((d) => d.id !== n);
  if (o.length === 0) throw new Error("At least one draft must remain.");
  await e.deleteDraft(n);
  const u = await e.getDraft(o[0].id) ?? Jo(al(), o[0].id, o[0].name, i, i), c = Qo(u.session);
  return c.id = o[0].id, c.name = o[0].name, await e.saveDraft({ ...u, updatedAt: i }), await e.setActiveDraftId(o[0].id), { nextDraft: u, session: c, list: await e.listDrafts() };
}
function Mb(e, n, a) {
  const i = e.trim(), o = n.trim();
  let u = a.trim().toLowerCase();
  if (u.startsWith(".") && (u = u.slice(1)), !i || !o || !u) throw new Error("Asset type, name, and extension are required.");
  return { type: i, name: o, ext: u };
}
async function xO(e, n, a, i) {
  const o = Mb(i.type, i.name, i.ext), u = Rp(a, o.type, o.name, o.ext), c = { ...o, uri: u };
  return e && n && await e.putAssetFromBytes(
    n,
    c,
    i.bytes,
    i.mime || Mp(o.ext) || "application/octet-stream"
  ), { assets: [...a, c], asset: c };
}
async function wO(e, n, a, i, o, u, c) {
  const d = jp(u) || i.ext, f = Rp(a, i.type, i.name, d, i.uri), m = { ...i, uri: f, ext: d };
  return e && n && (await e.putAssetFromBytes(
    n,
    m,
    o,
    c || Mp(d) || "application/octet-stream"
  ), f !== i.uri && await e.deleteAsset(n, i.uri)), {
    assets: a.map((g) => g.uri === i.uri ? m : g),
    asset: m
  };
}
async function EO(e, n, a, i, o) {
  const u = Mb(o.type, o.name, o.ext), c = xs(i.uri), f = c.kind === "embedded" || c.kind === "data" ? Rp(a, u.type, u.name, u.ext, i.uri) : i.uri, m = { ...i, ...u, uri: f };
  if (e && n) {
    const g = await e.getAsset(n, i.uri);
    g && f !== i.uri ? (await e.putAsset({
      ...g,
      key: uc(n, f),
      uri: f,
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
async function CO(e, n, a, i) {
  return e && n && await e.deleteAsset(n, i.uri), { assets: a.filter((o) => o.uri !== i.uri) };
}
class AO extends Error {
  status;
  constructor(n, a) {
    super(n), this.name = "CharacterImportError", this.status = a;
  }
}
function NO(e) {
  const n = new Uint8Array(new ArrayBuffer(e.length));
  return n.set(e), n;
}
async function TO(e, n) {
  const a = SillyTavern.getContext(), i = a.getRequestHeaders();
  Reflect.deleteProperty(i, "Content-Type");
  const o = new FormData(), u = `${hi(n, "character")}.png`, c = new Blob([NO(e)], { type: "image/png" });
  o.append("avatar", c, u), o.append("file_type", "png");
  const d = await fetch("/api/characters/import", {
    method: "POST",
    headers: i,
    body: o,
    cache: "no-cache"
  });
  if (!d.ok) {
    let f = d.statusText || `HTTP ${d.status}`;
    try {
      const m = await d.json();
      if (typeof m == "object" && m !== null && "message" in m) {
        const g = m.message;
        typeof g == "string" && g.length > 0 && (f = g);
      }
    } catch {
    }
    throw new AO(`Failed to import character card: ${f}`, d.status);
  }
  await a.getCharacters();
}
function U1(e) {
  if (typeof e != "number") return "Not set";
  const n = new Date(e * 1e3);
  return Number.isNaN(n.getTime()) ? "Not set" : n.toLocaleString();
}
const OO = ({ metadata: e, baseCard: n, onChange: a, onCompare: i }) => {
  const o = (f, m) => {
    a(dC(e, f, m));
  }, u = n?.data.source ?? e.source, c = n?.data.creation_date, d = n?.data.modification_date;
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
          onChange: (f) => o("creator", f.target.value)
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
          onChange: (f) => o("character_version", f.target.value)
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
          onChange: (f) => o("nickname", f.target.value)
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
          onChange: (f) => o("tags", oC(f.target.value))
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
          onChange: (f) => o("creator_notes", f.target.value)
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
          onChange: (f) => o("system_prompt", f.target.value)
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
          onChange: (f) => o("post_history_instructions", f.target.value)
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
          value: cC(e.group_only_greetings),
          onChange: (f) => o("group_only_greetings", fC(f.target.value.split(`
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
          value: uC(e.creator_notes_multilingual),
          onChange: (f) => o("creator_notes_multilingual", lC(f.target.value))
        }
      )
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "ccv3-readonly-field", children: [
      /* @__PURE__ */ x.jsx("strong", { children: "Source:" }),
      " ",
      u.length === 0 ? /* @__PURE__ */ x.jsx("span", { children: "None" }) : /* @__PURE__ */ x.jsx("ul", { children: u.map((f) => /* @__PURE__ */ x.jsx("li", { children: f }, f)) })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "ccv3-readonly-field", children: [
      /* @__PURE__ */ x.jsx("strong", { children: "Creation Date:" }),
      " ",
      U1(c)
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "ccv3-readonly-field", children: [
      /* @__PURE__ */ x.jsx("strong", { children: "Modification Date:" }),
      " ",
      U1(d)
    ] })
  ] });
}, DO = ({ book: e, worldNames: n, onAttach: a, onClear: i }) => {
  const [o, u] = K.useState(""), [c, d] = K.useState(!1), f = e?.entries ?? [], m = f.filter((b) => b.enabled).length, g = async () => {
    if (o) {
      d(!0);
      try {
        await a(o);
      } finally {
        d(!1);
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
        f.length,
        " (",
        m,
        " enabled)"
      ] }),
      e.description && /* @__PURE__ */ x.jsxs("div", { children: [
        /* @__PURE__ */ x.jsx("strong", { children: "Description:" }),
        " ",
        e.description
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "ccv3-book-entry-list", children: f.map((b, y) => /* @__PURE__ */ x.jsxs("div", { className: "ccv3-book-entry", children: [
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
}, kO = ({ asset: e, resolvePreviewUrl: n }) => {
  const [a, i] = K.useState(null);
  if (K.useEffect(() => {
    let u = !0, c;
    return n(e).then((d) => {
      if (!u) {
        d?.revoke?.();
        return;
      }
      d ? (i(d.url), c = d.revoke) : i(null);
    }).catch(() => {
      u && i(null);
    }), () => {
      u = !1, c?.();
    };
  }, [e, n]), !a) return /* @__PURE__ */ x.jsx("div", { className: "ccv3-asset-preview-placeholder", children: "No preview" });
  const o = e.ext.toLowerCase();
  return o === "png" || o === "jpg" || o === "jpeg" || o === "webp" || o === "gif" ? /* @__PURE__ */ x.jsx("img", { className: "ccv3-asset-preview", src: a, alt: e.name }) : o === "mp3" || o === "wav" || o === "ogg" ? /* @__PURE__ */ x.jsx("audio", { controls: !0, src: a }) : o === "mp4" || o === "webm" ? /* @__PURE__ */ x.jsx("video", { className: "ccv3-asset-preview", controls: !0, src: a }) : /* @__PURE__ */ x.jsx("a", { href: a, target: "_blank", rel: "noreferrer", children: "Open asset" });
}, MO = ({ asset: e, resolvePreviewUrl: n, onReplace: a, onEdit: i, onRemove: o }) => {
  const [u, c] = K.useState(e.type), [d, f] = K.useState(e.name), [m, g] = K.useState(e.ext), [b, y] = K.useState(!1), v = K.useRef(null);
  K.useEffect(() => {
    c(e.type), f(e.name), g(e.ext);
  }, [e.type, e.name, e.ext]);
  const p = u !== e.type || d !== e.name || m !== e.ext, S = async (w) => {
    y(!0);
    try {
      await w();
    } finally {
      y(!1);
    }
  };
  return /* @__PURE__ */ x.jsxs("div", { className: "ccv3-asset-row", children: [
    /* @__PURE__ */ x.jsx(kO, { asset: e, resolvePreviewUrl: n }),
    /* @__PURE__ */ x.jsxs("div", { className: "ccv3-asset-fields", children: [
      /* @__PURE__ */ x.jsxs("label", { children: [
        "Type",
        /* @__PURE__ */ x.jsx("input", { className: "text_pole", value: u, onChange: (w) => c(w.target.value) })
      ] }),
      /* @__PURE__ */ x.jsxs("label", { children: [
        "Name",
        /* @__PURE__ */ x.jsx("input", { className: "text_pole", value: d, onChange: (w) => f(w.target.value) })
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
            onClick: () => S(() => i(e, { ...e, type: u.trim(), name: d.trim(), ext: m.trim().toLowerCase() })),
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
}, jO = ({
  assets: e,
  resolvePreviewUrl: n,
  onAdd: a,
  onReplace: i,
  onEdit: o,
  onRemove: u
}) => {
  const [c, d] = K.useState("icon"), [f, m] = K.useState("main"), [g, b] = K.useState(!1), y = K.useRef(null);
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
            onChange: (v) => d(v.target.value)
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
        /* @__PURE__ */ x.jsx("input", { className: "text_pole", value: f, onChange: (v) => m(v.target.value) })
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
            v.target.value = "", p && (b(!0), a(p, c.trim() || "icon", f.trim() || "asset").finally(() => b(!1)));
          }
        }
      )
    ] }),
    e.length === 0 && /* @__PURE__ */ x.jsx("div", { children: "No assets are attached to this card." }),
    e.map((v) => /* @__PURE__ */ x.jsx(
      MO,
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
}, RO = ({ drafts: e, activeDraftId: n, onSelect: a, onCreate: i, onRename: o, onDelete: u }) => /* @__PURE__ */ x.jsxs("div", { className: "ccv3-draft-bar", children: [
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
] }), zO = ({
  v2Backfill: e,
  onV2BackfillChange: n,
  onExportJson: a,
  onExportPng: i,
  onExportCharx: o,
  warnings: u
}) => /* @__PURE__ */ x.jsxs("div", { className: "card tab-content active ccv3-export-panel", children: [
  /* @__PURE__ */ x.jsx("h3", { children: "CCv3 Card Import / Export" }),
  /* @__PURE__ */ x.jsx("p", { className: "subtle", children: "JSON exports the complete CCv3 card. PNG embeds the card in a CCv3 tEXt chunk and keeps image chunks unchanged. CHARX packages card.json with embedded assets. Auto-filled defaults and issues are reported as warnings." }),
  /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
    /* @__PURE__ */ x.jsx(
      "input",
      {
        type: "checkbox",
        checked: e,
        onChange: (c) => n(c.target.checked)
      }
    ),
    " ",
    'Include legacy CCv2 "chara" chunk in PNG exports'
  ] }),
  /* @__PURE__ */ x.jsxs("div", { className: "ccv3-export-actions", children: [
    /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: a, children: "Export JSON" }),
    /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: i, children: "Export PNG" }),
    /* @__PURE__ */ x.jsx("button", { className: "menu_button", type: "button", onClick: o, children: "Export CHARX" })
  ] }),
  u.length > 0 && /* @__PURE__ */ x.jsxs("div", { className: "ccv3-export-warnings", children: [
    /* @__PURE__ */ x.jsx("h4", { children: "Warnings" }),
    /* @__PURE__ */ x.jsx("ul", { children: u.map((c, d) => /* @__PURE__ */ x.jsx("li", { children: c }, `${d}-${c}`)) })
  ] })
] }), Wt = SillyTavern.getContext(), tc = () => {
  const e = al();
  return e.selectedCharacterIndexes = on ? [String(on)] : [], e;
}, Ch = (e, n, a) => {
  const i = new Uint8Array(new ArrayBuffer(e.length));
  i.set(e);
  const o = new Blob([i], { type: a }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = n, c.click(), URL.revokeObjectURL(u);
}, LO = {
  name: { label: $r.name, rows: 1, large: !1, promptEnabled: !1 },
  description: { label: $r.description, rows: 5, large: !0, promptEnabled: !0 },
  personality: { label: $r.personality, rows: 4, large: !0, promptEnabled: !0 },
  scenario: { label: $r.scenario, rows: 3, large: !0, promptEnabled: !0 },
  first_mes: { label: $r.first_mes, rows: 3, large: !0, promptEnabled: !0 },
  mes_example: { label: $r.mes_example, rows: 6, large: !0, promptEnabled: !0 }
}, IO = () => {
  const e = j_(), n = Vt.getSettings(), [a, i] = K.useState(tc()), [o, u] = K.useState([]), [c, d] = K.useState(!0), [f, m] = K.useState("core"), [g, b] = K.useState([]), [y, v] = K.useState(""), [p, S] = K.useState(!1), [w, T] = K.useState([]), A = K.useRef(null), D = K.useRef([]), E = K.useRef(new mO()), [N, k] = K.useState([]), [M, P] = K.useState([]), [$, L] = K.useState(null), [q, X] = K.useState(null), [de, he] = K.useState(!1), [pe, B] = K.useState(null), ee = K.useCallback((j) => {
    D.current = j, b(j);
  }, []), le = K.useCallback((j) => {
    if (j.lastLoadedCharacterId) {
      const Y = Wt.characters.find(
        (Z) => Z.avatar === j.lastLoadedCharacterId
      );
      Y && L(Y);
    }
  }, []);
  K.useEffect(() => {
    (async () => {
      d(!0), k(Wt.characters), P(Cy);
      let Y = null, Z = tc(), te = "", ce = [];
      try {
        const Ae = uO();
        if (Y = Ae ? await Ae : null, Y) {
          A.current = Y;
          const ze = await yO(Y, async () => (await Sh()).value);
          Z = ze.session, te = ze.activeDraftId, ce = ze.list;
        } else {
          const ze = await Sh();
          Z = Qo(ze.value);
        }
      } catch (Ae) {
        console.warn("Failed to initialize draft storage:", Ae);
        const ze = await Sh();
        Z = Qo(ze.value), Y = null, A.current = null;
      }
      ee(ce), v(te), le(Z), i(Z), d(!1);
    })();
  }, [ee, le]), K.useEffect(() => {
    if (c) return;
    const j = A.current;
    if (!j || !y) {
      FT(a).then((ce) => {
        ce.persisted || (console.warn("Failed to save Character Creator session:", ce.error), fe("warning", "Character Creator session could not be saved. Browser storage may be full."));
      });
      return;
    }
    const Y = D.current.find((ce) => ce.id === y), Z = Date.now(), te = Jo(
      a,
      y,
      Y?.name ?? (a.fields.name?.value?.trim() || "Untitled Draft"),
      Y?.createdAt ?? Z,
      Z
    );
    E.current.enqueue(async () => {
      try {
        await j.saveDraft(te);
      } catch (ce) {
        console.warn("Failed to save Character Creator draft:", ce), fe("warning", "Character Creator draft could not be saved. Browser storage may be full.");
      }
    });
  }, [a, y, c]);
  const me = (j, Y) => {
    Vt.getSettings()[j] = Y, Vt.saveSettings(), e();
  }, R = (j, Y) => {
    Vt.getSettings().contextToSend[j] = Y, Vt.saveSettings(), e();
  }, J = K.useCallback(
    (j, Y, Z, te) => {
      i((ce) => {
        const Ae = te ? "draftFields" : "fields", ze = { ...ce[Ae] };
        return ze[j] || (ze[j] = { value: "", prompt: "", label: j }), ze[j][Z] = Y, { ...ce, [Ae]: ze };
      });
    },
    []
  ), ie = K.useMemo(
    () => Object.keys(a.fields).filter((j) => j.startsWith("alternate_greetings_")).sort((j, Y) => parseInt(j.split("_")[2]) - parseInt(Y.split("_")[2])).map((j) => a.fields[j]),
    [a.fields]
  ), se = K.useCallback((j) => {
    i((Y) => {
      const Z = { ...Y.fields };
      return Object.keys(Z).forEach((te) => {
        te.startsWith("alternate_greetings_") && delete Z[te];
      }), j.forEach((te, ce) => {
        const Ae = `alternate_greetings_${ce + 1}`;
        Z[Ae] = { ...te, label: `Alternate Greeting ${ce + 1}` };
      }), { ...Y, fields: Z };
    });
  }, []), oe = K.useCallback(
    (j, Y) => {
      J(j, "", "value", Y);
    },
    [J]
  ), ve = K.useCallback(
    async (j) => {
      await Wt.Popup.show.confirm(
        "Delete Draft Field",
        `Are you sure you want to delete "${a.draftFields[j].label}"?`
      ) && i((Z) => {
        const te = { ...Z.draftFields };
        return delete te[j], { ...Z, draftFields: te };
      });
    },
    [a.draftFields]
  ), Q = K.useCallback(async () => {
    const j = await Wt.Popup.show.input("Enter Draft Field Name", "");
    if (!j?.trim()) return;
    const Y = Fh(j.trim());
    if (!Y) return fe("error", "Invalid field name.");
    if (a.draftFields[Y] || xr.includes(Y))
      return fe("warning", "Field name already exists.");
    i((Z) => ({
      ...Z,
      draftFields: { ...Z.draftFields, [Y]: { value: "", prompt: "", label: j } }
    })), m("draft");
  }, [a.draftFields]), ye = (j) => {
    B({ type: "field", fieldId: j }), he(!0);
  }, _e = () => {
    B({ type: "global" }), he(!0);
  }, Ue = (j) => {
    i((Y) => ({
      ...Y,
      fields: { ...Y.fields, ...j.fields },
      draftFields: { ...Y.draftFields, ...j.draftFields }
    })), fe("success", "Changes from revise session applied."), he(!1);
  }, qe = K.useCallback(
    async (j, Y) => {
      if (!n.profileId) return fe("warning", "Please select a connection profile.");
      u((Z) => [...Z, j]);
      try {
        const Z = Wt.extensionSettings.connectionManager?.profiles?.find(
          (Ut) => Ut.id === n.profileId
        );
        if (!Z) throw new Error("Connection profile not found.");
        const te = {
          presetName: Z?.preset,
          contextName: Z?.context,
          instructName: Z?.instruct,
          targetCharacterId: on,
          ignoreCharacterFields: !0,
          ignoreWorldInfo: !0,
          ignoreAuthorNote: !0,
          maxContext: n.maxContextType === "custom" ? n.maxContextValue : n.maxContextType === "profile" ? "preset" : "active",
          includeNames: !!lr
        }, ce = n.contextToSend.messages;
        switch (ce.type) {
          case "none":
            te.messageIndexesBetween = { start: -1, end: -1 };
            break;
          case "first":
            te.messageIndexesBetween = { start: 0, end: ce.first ?? 10 };
            break;
          case "last":
            const Ut = Wt.chat?.length ?? 0, dr = ce.last ?? 10;
            te.messageIndexesBetween = {
              end: Math.max(0, Ut - 1),
              start: Math.max(0, Ut - dr)
            };
            break;
          case "range":
            te.messageIndexesBetween = {
              start: ce.range?.start ?? 0,
              end: ce.range?.end ?? 10
            };
            break;
          case "all":
          default:
            break;
        }
        on === void 0 && !lr && (te.messageIndexesBetween = { start: -1, end: -1 });
        const Ae = {};
        await Promise.all(
          Cy.filter((Ut) => !Ae[Ut]).map(async (Ut) => {
            const dr = await Wt.loadWorldInfo(Ut);
            dr && (Ae[Ut] = Kh(dr, { includeDisabled: !0 }));
          })
        );
        const ze = structuredClone(n.prompts);
        n.contextToSend.stDescription || delete ze.stDescription, (!n.contextToSend.charCard || a.selectedCharacterIndexes.length === 0) && delete ze.charDefinitions, (!n.contextToSend.worldInfo || a.selectedWorldNames.length === 0) && delete ze.lorebookDefinitions, n.contextToSend.existingFields || delete ze.existingFieldDefinitions, n.contextToSend.persona || delete ze.personaDescription, delete ze.worldInfoCharDefinition;
        const jt = await qC({
          profileId: n.profileId,
          userPrompt: n.promptPresets[n.promptPreset].content,
          buildPromptOptions: te,
          continueFrom: Y,
          session: a,
          allCharacters: N,
          entriesGroupByWorldName: Ae,
          promptSettings: ze,
          formatDescription: { content: n.prompts[`${n.outputFormat}Format`].content },
          mainContextList: n.mainContextTemplatePresets[n.mainContextTemplatePreset].prompts.filter(
            (Ut) => Ut.enabled
          ),
          includeUserMacro: n.contextToSend.persona,
          maxResponseToken: n.maxResponseToken,
          targetField: j,
          outputFormat: n.outputFormat
        }), Xt = j.startsWith("alternate_greetings_"), Wr = !Xt && !xr.includes(j);
        if (Xt) {
          const Ut = parseInt(j.split("_")[2]) - 1, dr = [...ie];
          dr[Ut] && (dr[Ut].value = jt), se(dr);
        } else
          J(j, jt, "value", Wr);
      } catch (Z) {
        console.error(Z), fe("error", Z.message || String(Z));
      } finally {
        u((Z) => Z.filter((te) => te !== j));
      }
    },
    [a, n, N, ie, J, se]
  ), Me = K.useCallback(async () => {
    await Wt.Popup.show.confirm("Reset Fields", "This will clear all fields. Are you sure?") && (i(tc()), L(null));
  }, []), et = K.useCallback(
    (j) => {
      if (!$) return fe("warning", "Please load a character to compare against.");
      let Y, Z, te;
      typeof j == "number" ? (Y = ie[j]?.value ?? "", Z = $.data?.alternate_greetings?.[j] ?? "", te = `Alternate Greeting ${j + 1}`) : (Y = a.fields[j]?.value ?? "", Z = $[j] ?? $.data?.[j] ?? "", te = $r[j]), X({ original: Z, current: Y, fieldName: te });
    },
    [$, a.fields, ie]
  ), tn = K.useCallback(
    (j, Y) => {
      if (!$) return fe("warning", "Please load a character to compare against.");
      const te = Wh($).card.data[j], ce = typeof te == "string" ? te : "";
      let Ae = "";
      j === "creator_notes" && (Ae = a.metadata?.creator_notes ?? ""), j === "system_prompt" && (Ae = a.metadata?.system_prompt ?? ""), j === "post_history_instructions" && (Ae = a.metadata?.post_history_instructions ?? ""), j === "creator" && (Ae = a.metadata?.creator ?? ""), j === "character_version" && (Ae = a.metadata?.character_version ?? ""), X({ original: ce, current: Ae, fieldName: Y });
    },
    [$, a.metadata]
  ), dt = K.useCallback(
    async (j) => {
      const Y = N[parseInt(j)];
      if (!(!Y || xr.some((te) => a.fields[te].value.trim() !== "") && !await Wt.Popup.show.confirm("Load Character", "Overwrite current fields?")))
        try {
          const te = Wh(Y).card, ce = gb(te);
          L(Y), i((Ae) => ({
            ...Ae,
            fields: ce.fields,
            metadata: ce.metadata,
            characterBook: ce.characterBook,
            assets: ce.assets,
            baseCard: ce.baseCard,
            lastLoadedCharacterId: Y.avatar
          })), fe("success", "Character loaded from SillyTavern.");
        } catch (te) {
          const ce = te instanceof Error ? te.message : String(te);
          fe("error", `Failed to load character: ${ce}`);
        }
    },
    [N, a.fields]
  ), Bt = K.useCallback(async () => {
    if (lr) {
      fe("warning", "Cannot load the current character while a group chat is open.");
      return;
    }
    if (on === void 0) {
      fe("warning", "No character chat is currently open.");
      return;
    }
    await dt(String(on));
  }, [dt]), Fe = () => eO(a), Xe = async (j) => {
    const Y = A.current;
    if (!Y || !y) return null;
    const Z = await Y.getAsset(y, j.uri);
    return Z ? { bytes: new Uint8Array(Z.bytes), mime: Z.mime } : null;
  }, Ye = (j) => nO(j, Xe), tt = async () => {
    if (!a.fields.name.value) return fe("warning", "Please provide a character name.");
    if (await Wt.Popup.show.confirm("Save as New Character", "Are you sure?"))
      try {
        const { card: Y, warnings: Z } = Fe(), te = await Ye(Y), ce = M1(te.bytes, Y, { v2Backfill: !1 });
        await TO(ce, Y.data.name), T([...Z, ...te.warnings]), fe("success", `Character "${Y.data.name}" imported into SillyTavern.`);
      } catch (Y) {
        const Z = Y instanceof Error ? Y.message : String(Y);
        fe("error", `Failed to create character: ${Z}`);
      }
  }, Se = async () => {
    if (!$) return fe("warning", "Please load a character to override.");
    if (await Wt.Popup.show.confirm(
      "Override Character",
      `Override "${$.name}"? This cannot be undone. Full CCv3-only data should be exported as JSON/PNG/CHARX.`
    ))
      try {
        const { card: Y, warnings: Z } = Fe(), te = iO($, Y);
        await wx(te, !0), L(te), T(Z), fe("success", `Character "${te.name}" updated! Use CCv3 Export for full-fidelity assets/CHARX data.`);
      } catch (Y) {
        const Z = Y instanceof Error ? Y.message : String(Y);
        fe("error", `Failed to override character: ${Z}`);
      }
  }, be = () => {
    try {
      const { card: j, warnings: Y } = Fe();
      Ch(
        new TextEncoder().encode(zp(j)),
        `${hi(j.data.name, "character")}.json`,
        "application/json"
      ), T(Y), Y.forEach((Z) => fe("warning", Z)), fe("success", "CCv3 JSON exported.");
    } catch (j) {
      const Y = j instanceof Error ? j.message : String(j);
      fe("error", `JSON export failed: ${Y}`);
    }
  }, $e = async () => {
    try {
      const { card: j, warnings: Y } = Fe(), Z = await Ye(j), te = M1(Z.bytes, j, { v2Backfill: p });
      Ch(te, `${hi(j.data.name, "character")}.png`, "image/png");
      const ce = [...Y, ...Z.warnings];
      T(ce), ce.forEach((Ae) => fe("warning", Ae)), fe("success", "CCv3 PNG exported.");
    } catch (j) {
      const Y = j instanceof Error ? j.message : String(j);
      fe("error", `PNG export failed: ${Y}`);
    }
  }, Ge = async () => {
    try {
      const { card: j, warnings: Y } = Fe(), Z = await rO(j, Xe), te = aO(a);
      Y.push(...te.warnings);
      const ce = J8(j, Z, { extraFiles: te.extraFiles });
      Ch(ce.bytes, `${hi(j.data.name, "character")}.charx`, "application/zip");
      const Ae = [...Y, ...ce.warnings];
      T(Ae), Ae.forEach((ze) => fe("warning", ze)), fe("success", "CCv3 CHARX exported.");
    } catch (j) {
      const Y = j instanceof Error ? j.message : String(j);
      fe("error", `CHARX export failed: ${Y}`);
    }
  }, ot = () => {
    const j = document.createElement("input");
    j.type = "file", j.accept = ".json,.png,.charx", j.onchange = async () => {
      const Y = j.files?.[0];
      if (Y)
        try {
          const Z = await W8(Y), te = A.current, ce = te ? (await gO(te, Z)).draft : Db(Z, Xo("draft"), Date.now());
          te && ee(await te.listDrafts()), v(ce.id), i(ce.session), L(null), T(Z.warnings), fe("success", `Imported "${ce.name}" as a new draft.`), Z.warnings.forEach((Ae) => fe("warning", Ae));
        } catch (Z) {
          const te = Z instanceof Error ? Z.message : String(Z);
          fe("error", `Import failed: ${te}`);
        }
    }, j.click();
  }, fr = K.useCallback((j) => {
    i((Y) => ({ ...Y, metadata: j }));
  }, []), Wn = async (j) => {
    try {
      const Y = await Wt.loadWorldInfo(j), Z = Kh(Y, { includeDisabled: !0 }), te = o8(Z, { name: j });
      i((ce) => ({ ...ce, characterBook: te })), fe("success", `Attached a snapshot of "${j}" (${te.entries.length} entries).`);
    } catch (Y) {
      const Z = Y instanceof Error ? Y.message : String(Y);
      fe("error", `Failed to attach World Info: ${Z}`);
    }
  }, gt = K.useCallback(() => {
    i((j) => ({ ...j, characterBook: null }));
  }, []), In = K.useCallback(
    async (j) => {
      const Y = xs(j.uri);
      if (Y.kind === "https") return { url: j.uri };
      if (Y.kind === "unsupported") return null;
      const Z = A.current;
      if (!Z || !y) return null;
      const te = await Z.getAsset(y, j.uri);
      if (!te) return null;
      const ce = URL.createObjectURL(new Blob([te.bytes], { type: te.mime }));
      return { url: ce, revoke: () => URL.revokeObjectURL(ce) };
    },
    [y]
  ), Yt = async (j, Y, Z) => {
    try {
      if (j.size > Da) throw new Error("Asset file exceeds the size limit.");
      const te = jp(j.name) || "bin", ce = new Uint8Array(await j.arrayBuffer()), Ae = await xO(A.current, y || null, a.assets ?? [], {
        type: Y,
        name: Z,
        ext: te,
        bytes: ce,
        mime: j.type
      });
      i((ze) => ({ ...ze, assets: [...ze.assets ?? [], Ae.asset] })), fe("success", `Added asset "${Ae.asset.name}.${Ae.asset.ext}".`);
    } catch (te) {
      const ce = te instanceof Error ? te.message : String(te);
      fe("error", `Failed to add asset: ${ce}`);
    }
  }, fn = async (j, Y) => {
    try {
      if (Y.size > Da) throw new Error("Asset file exceeds the size limit.");
      const Z = new Uint8Array(await Y.arrayBuffer()), te = await wO(
        A.current,
        y || null,
        a.assets ?? [],
        j,
        Z,
        Y.name,
        Y.type
      );
      i((ce) => ({
        ...ce,
        assets: (ce.assets ?? []).map((Ae) => Ae.uri === j.uri ? te.asset : Ae)
      })), fe("success", `Replaced asset "${j.name}".`);
    } catch (Z) {
      const te = Z instanceof Error ? Z.message : String(Z);
      fe("error", `Failed to replace asset: ${te}`);
    }
  }, Ar = async (j, Y) => {
    try {
      const Z = await EO(
        A.current,
        y || null,
        a.assets ?? [],
        j,
        Y
      );
      i((te) => ({
        ...te,
        assets: (te.assets ?? []).map((ce) => ce.uri === j.uri ? Z.asset : ce)
      })), fe("success", `Updated asset "${Z.asset.name}.${Z.asset.ext}".`);
    } catch (Z) {
      const te = Z instanceof Error ? Z.message : String(Z);
      fe("error", `Failed to update asset: ${te}`);
    }
  }, Nr = async (j) => {
    if (await Wt.Popup.show.confirm(
      "Remove Asset",
      `Remove asset "${j.name}.${j.ext}" from this draft?`
    ))
      try {
        await CO(A.current, y || null, a.assets ?? [], j), i((Z) => ({ ...Z, assets: (Z.assets ?? []).filter((te) => te.uri !== j.uri) })), fe("success", "Asset removed.");
      } catch (Z) {
        const te = Z instanceof Error ? Z.message : String(Z);
        fe("error", `Failed to remove asset: ${te}`);
      }
  }, er = async () => {
    const j = await Wt.Popup.show.input("New Draft Name", "New Draft");
    if (!j?.trim()) return;
    const Y = Xo("draft"), Z = Date.now(), te = tc();
    te.id = Y, te.name = j.trim();
    const ce = A.current;
    let Ae = Jo(te, Y, j.trim(), Z, Z);
    if (ce) {
      const ze = await bO(ce, j.trim(), Y, Z);
      Ae = { ...ze.draft, session: { ...ze.draft.session, selectedCharacterIndexes: te.selectedCharacterIndexes } }, await ce.saveDraft(Ae), ee(ze.list);
    } else
      ee([...D.current, { id: Y, name: Ae.name, createdAt: Z, updatedAt: Z }]);
    v(Y), i(Ae.session), L(null), T([]), fe("success", `Created draft "${Ae.name}".`);
  }, Pn = async (j) => {
    if (!j || j === y) return;
    const Y = A.current;
    if (Y)
      try {
        const Z = await E.current.enqueue(() => kb(Y, j));
        v(j), i(Z.session), L(null), le(Z.session), T([]), fe("success", `Switched to draft "${Z.name}".`);
      } catch (Z) {
        const te = Z instanceof Error ? Z.message : String(Z);
        fe("error", `Failed to switch draft: ${te}`);
      }
  }, dn = async () => {
    if (!y) return;
    const j = D.current.find((te) => te.id === y)?.name ?? "", Y = await Wt.Popup.show.input("Rename Draft", j);
    if (!Y?.trim()) return;
    const Z = A.current;
    if (Z) {
      const te = await E.current.enqueue(() => _O(Z, y, Y.trim()));
      ee(te);
    } else
      ee(
        D.current.map((te) => te.id === y ? { ...te, name: Y.trim() } : te)
      );
    i((te) => ({ ...te, name: Y.trim() })), fe("success", `Renamed draft to "${Y.trim()}".`);
  }, $t = async () => {
    if (!y) return;
    const j = D.current.find((ce) => ce.id === y);
    if (!j || D.current.length <= 1 || !await Wt.Popup.show.confirm(
      "Delete Draft",
      `Delete draft "${j.name}" and its stored assets? This cannot be undone.`
    )) return;
    const Z = A.current, te = D.current.filter((ce) => ce.id !== y);
    try {
      if (Z) {
        const ce = await E.current.enqueue(
          () => SO(Z, y, D.current)
        );
        ee(ce.list), v(ce.nextDraft.id), i(ce.session), L(null), le(ce.session);
      } else
        await E.current.wait(), ee(te), v(te[0].id);
      T([]), fe("success", `Deleted draft "${j.name}".`);
    } catch (ce) {
      const Ae = ce instanceof Error ? ce.message : String(ce);
      fe("error", `Failed to delete draft: ${Ae}`);
    }
  }, nn = () => {
    const j = JSON.stringify({ draftFields: a.draftFields, version: D_ }, null, 2), Y = new Blob([j], { type: "application/json" }), Z = document.createElement("a");
    Z.href = URL.createObjectURL(Y), Z.download = `crec-draft-fields-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, Z.click(), URL.revokeObjectURL(Z.href);
  }, yi = () => {
    const j = document.createElement("input");
    j.type = "file", j.accept = ".json", j.onchange = async () => {
      const Y = j.files?.[0];
      if (Y)
        try {
          const Z = await Y.text(), te = JSON.parse(Z);
          if (!te.draftFields) throw new Error("Invalid file format.");
          (Object.keys(a.draftFields).length > 0 ? await Wt.Popup.show.confirm(
            "Import Drafts",
            "This will replace current draft fields. Continue?"
          ) : !0) && (i((Ae) => ({ ...Ae, draftFields: te.draftFields })), fe("success", "Draft fields imported."));
        } catch (Z) {
          fe("error", `Import failed: ${Z.message}`);
        }
    }, j.click();
  }, Tr = K.useMemo(
    () => N.map((j, Y) => ({ value: String(Y), label: j.name })),
    [N]
  ), il = K.useMemo(
    () => M.map((j) => ({ value: j, label: j })),
    [M]
  ), ws = K.useMemo(
    () => VT(M, a.selectedWorldNames),
    [M, a.selectedWorldNames]
  ), za = K.useMemo(
    () => Object.keys(n.promptPresets).map((j) => ({ value: j, label: j })),
    [n.promptPresets]
  ), Lc = K.useMemo(
    () => Object.keys(n.mainContextTemplatePresets).map((j) => ({ value: j, label: j })),
    [n.mainContextTemplatePresets]
  );
  return c ? /* @__PURE__ */ x.jsx("div", { children: "Loading..." }) : /* @__PURE__ */ x.jsxs("div", { id: "charCreatorPopup", children: [
    /* @__PURE__ */ x.jsx("h2", { children: "Character Creator" }),
    /* @__PURE__ */ x.jsxs("div", { className: "container", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "column", children: [
        /* @__PURE__ */ x.jsxs("div", { className: "card", children: [
          /* @__PURE__ */ x.jsx("h3", { children: "Connection Profile" }),
          /* @__PURE__ */ x.jsx(
            M_,
            {
              initialSelectedProfileId: n.profileId,
              onChange: (j) => me("profileId", j?.id ?? "")
            }
          )
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "card", children: [
          /* @__PURE__ */ x.jsx("h3", { children: "Context to Send" }),
          /* @__PURE__ */ x.jsxs("div", { className: "context-options", children: [
            /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
              /* @__PURE__ */ x.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: n.contextToSend.stDescription,
                  onChange: (j) => R("stDescription", j.target.checked)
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
                  checked: n.contextToSend.persona,
                  onChange: (j) => R("persona", j.target.checked)
                }
              ),
              " ",
              "User's Persona"
            ] }),
            (on !== void 0 || lr) && /* @__PURE__ */ x.jsxs("div", { className: "message-options", children: [
              /* @__PURE__ */ x.jsx("h4", { children: "Messages to Include" }),
              /* @__PURE__ */ x.jsxs(
                "select",
                {
                  className: "text_pole",
                  value: n.contextToSend.messages.type,
                  onChange: (j) => R("messages", {
                    ...n.contextToSend.messages,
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
              n.contextToSend.messages.type === "first" && /* @__PURE__ */ x.jsx("div", { style: { marginTop: "10px" }, children: /* @__PURE__ */ x.jsxs("label", { children: [
                "First",
                " ",
                /* @__PURE__ */ x.jsx(
                  "input",
                  {
                    type: "number",
                    className: "text_pole small message-input",
                    min: "1",
                    value: n.contextToSend.messages.first ?? 10,
                    onChange: (j) => R("messages", {
                      ...n.contextToSend.messages,
                      first: parseInt(j.target.value) || 10
                    })
                  }
                ),
                " ",
                "Messages"
              ] }) }),
              n.contextToSend.messages.type === "last" && /* @__PURE__ */ x.jsx("div", { style: { marginTop: "10px" }, children: /* @__PURE__ */ x.jsxs("label", { children: [
                "Last",
                " ",
                /* @__PURE__ */ x.jsx(
                  "input",
                  {
                    type: "number",
                    className: "text_pole small message-input",
                    min: "1",
                    value: n.contextToSend.messages.last ?? 10,
                    onChange: (j) => R("messages", {
                      ...n.contextToSend.messages,
                      last: parseInt(j.target.value) || 10
                    })
                  }
                ),
                " ",
                "Messages"
              ] }) }),
              n.contextToSend.messages.type === "range" && /* @__PURE__ */ x.jsx("div", { style: { marginTop: "10px" }, children: /* @__PURE__ */ x.jsxs("label", { children: [
                "Range:",
                " ",
                /* @__PURE__ */ x.jsx(
                  "input",
                  {
                    type: "number",
                    className: "text_pole small message-input",
                    min: "0",
                    placeholder: "Start",
                    value: n.contextToSend.messages.range?.start ?? 0,
                    onChange: (j) => R("messages", {
                      ...n.contextToSend.messages,
                      range: {
                        ...n.contextToSend.messages.range,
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
                    value: n.contextToSend.messages.range?.end ?? 10,
                    onChange: (j) => R("messages", {
                      ...n.contextToSend.messages,
                      range: { ...n.contextToSend.messages.range, end: parseInt(j.target.value) || 10 }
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
                  checked: n.contextToSend.charCard,
                  onChange: (j) => R("charCard", j.target.checked)
                }
              ),
              " ",
              "Selected Characters' Data"
            ] }),
            n.contextToSend.charCard && /* @__PURE__ */ x.jsx(
              Xu,
              {
                items: Tr,
                value: a.selectedCharacterIndexes,
                onChange: (j) => i((Y) => ({ ...Y, selectedCharacterIndexes: j })),
                multiple: !0,
                enableSearch: !0
              }
            ),
            /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
              /* @__PURE__ */ x.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: n.contextToSend.worldInfo,
                  onChange: (j) => R("worldInfo", j.target.checked)
                }
              ),
              " ",
              "Selected World Info"
            ] }),
            n.contextToSend.worldInfo && /* @__PURE__ */ x.jsx(
              Xu,
              {
                items: ws,
                value: a.selectedWorldNames,
                onChange: (j) => i((Y) => ({ ...Y, selectedWorldNames: j })),
                multiple: !0,
                enableSearch: !0
              }
            ),
            /* @__PURE__ */ x.jsxs("label", { className: "checkbox_label", children: [
              /* @__PURE__ */ x.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: n.contextToSend.existingFields,
                  onChange: (j) => R("existingFields", j.target.checked)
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
                  checked: n.contextToSend.dontSendOtherGreetings,
                  onChange: (j) => R("dontSendOtherGreetings", j.target.checked)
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
                  checked: n.contextToSend.characterMetadata,
                  onChange: (j) => R("characterMetadata", j.target.checked)
                }
              ),
              " ",
              "Character metadata (system prompt, post-history instructions, creator notes)"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "card", children: [
          /* @__PURE__ */ x.jsx("h3", { children: "Generation Options" }),
          /* @__PURE__ */ x.jsxs("label", { title: "You can edit in extension settings", children: [
            "Main Context Template",
            /* @__PURE__ */ x.jsx(
              _c,
              {
                onItemsChange: () => {
                },
                label: "Main Context Template",
                items: Lc,
                value: n.mainContextTemplatePreset,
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
                value: n.maxContextType,
                onChange: (j) => me("maxContextType", j.target.value),
                children: [
                  /* @__PURE__ */ x.jsx("option", { value: "profile", children: "Use profile preset" }),
                  /* @__PURE__ */ x.jsx("option", { value: "sampler", children: "Use active preset" }),
                  /* @__PURE__ */ x.jsx("option", { value: "custom", children: "Custom" })
                ]
              }
            )
          ] }),
          n.maxContextType === "custom" && /* @__PURE__ */ x.jsx(
            "input",
            {
              type: "number",
              className: "text_pole",
              value: n.maxContextValue,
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
                value: n.maxResponseToken,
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
                value: n.outputFormat,
                onChange: (j) => me("outputFormat", j.target.value),
                children: [
                  /* @__PURE__ */ x.jsx("option", { value: "none", children: "Plain Text" }),
                  /* @__PURE__ */ x.jsx("option", { value: "xml", children: "XML" }),
                  /* @__PURE__ */ x.jsx("option", { value: "json", children: "JSON" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "card", children: [
          /* @__PURE__ */ x.jsx("h3", { children: "Additional Instructions" }),
          /* @__PURE__ */ x.jsx(
            _c,
            {
              label: "Prompt Preset",
              items: za,
              value: n.promptPreset,
              onChange: (j) => me("promptPreset", j ?? "default"),
              onItemsChange: (j) => me(
                "promptPresets",
                j.reduce(
                  (Y, Z) => ({ ...Y, [Z.value]: n.promptPresets[Z.value] ?? { content: "" } }),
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
            Jn,
            {
              value: n.promptPresets[n.promptPreset]?.content ?? "",
              onChange: (j) => me("promptPresets", {
                ...n.promptPresets,
                [n.promptPreset]: { content: j.target.value }
              }),
              rows: 4
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ x.jsxs("div", { className: "wide-column", children: [
        /* @__PURE__ */ x.jsxs("div", { className: "character-field-actions", children: [
          /* @__PURE__ */ x.jsx(
            we,
            {
              onClick: _e,
              title: "Open global revision sessions to edit multiple fields at once",
              children: /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-comments" })
            }
          ),
          /* @__PURE__ */ x.jsx(we, { onClick: tt, children: "Save as New" }),
          /* @__PURE__ */ x.jsx(we, { onClick: Se, disabled: !$, children: "Override Char" }),
          /* @__PURE__ */ x.jsxs(we, { onClick: ot, title: "Import a CCv3 JSON, PNG, or CHARX file as a new draft", children: [
            /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-file-import" }),
            " Import Card"
          ] }),
          n.showSaveAsWorldInfoEntry.show && /* @__PURE__ */ x.jsx(
            Xu,
            {
              items: il,
              placeholder: "Save as WI Entry",
              closeOnSelect: !0,
              value: [],
              onChange: (j) => {
              },
              onBeforeSelection: async (j, Y) => {
                if (!a.fields.name.value)
                  return fe("warning", "Please enter a name first."), !1;
                const Z = Y[0], ce = bn.compile(n.prompts.worldInfoCharDefinition.content)({
                  character: GT(a.fields, ie)
                }), Ae = {
                  uid: -1,
                  key: [a.fields.name.value],
                  content: ce,
                  comment: a.fields.name.value,
                  disable: !1,
                  keysecondary: []
                };
                try {
                  await nE({ entry: Ae, selectedWorldName: Z, operation: "add" }), fe("success", `Entry added to ${Z}.`);
                } catch (ze) {
                  fe("error", `Failed to add WI Entry: ${ze.message}`);
                }
                return !1;
              }
            }
          ),
          /* @__PURE__ */ x.jsxs(we, { onClick: Me, children: [
            /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-rotate-left", style: { marginRight: "10px" } }),
            "Reset Fields"
          ] }),
          /* @__PURE__ */ x.jsx(
            we,
            {
              onClick: Bt,
              title: "Load the character from the currently open chat",
              disabled: !!lr || on === void 0,
              children: "Current Char"
            }
          ),
          /* @__PURE__ */ x.jsx("div", { style: { width: "200px" }, title: "Load Character Data", children: /* @__PURE__ */ x.jsx(
            Xu,
            {
              items: Tr,
              value: $ ? [String(N.indexOf($))] : [],
              onChange: (j) => dt(j[0]),
              multiple: !1,
              enableSearch: !0,
              placeholder: "Load Character..."
            }
          ) })
        ] }),
        /* @__PURE__ */ x.jsx(
          RO,
          {
            drafts: g,
            activeDraftId: y,
            onSelect: Pn,
            onCreate: er,
            onRename: dn,
            onDelete: $t
          }
        ),
        /* @__PURE__ */ x.jsxs("div", { className: "tab-buttons", children: [
          /* @__PURE__ */ x.jsx(
            we,
            {
              onClick: () => m("core"),
              className: `menu_button tab-button ${f === "core" ? "active" : ""}`,
              children: "Core Fields"
            }
          ),
          /* @__PURE__ */ x.jsx(
            we,
            {
              onClick: () => m("draft"),
              className: `menu_button tab-button ${f === "draft" ? "active" : ""}`,
              children: "Draft Fields"
            }
          ),
          /* @__PURE__ */ x.jsx(
            we,
            {
              onClick: () => m("metadata"),
              className: `menu_button tab-button ${f === "metadata" ? "active" : ""}`,
              children: "Metadata & Book"
            }
          ),
          /* @__PURE__ */ x.jsx(
            we,
            {
              onClick: () => m("assets"),
              className: `menu_button tab-button ${f === "assets" ? "active" : ""}`,
              children: "Assets"
            }
          ),
          /* @__PURE__ */ x.jsx(
            we,
            {
              onClick: () => m("card"),
              className: `menu_button tab-button ${f === "card" ? "active" : ""}`,
              children: "Import / Export"
            }
          ),
          /* @__PURE__ */ x.jsx("div", { className: "right-aligned", children: f === "draft" && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
            /* @__PURE__ */ x.jsxs(we, { onClick: Q, children: [
              /* @__PURE__ */ x.jsx("i", { className: "fa-solid fa-plus" }),
              " Add"
            ] }),
            /* @__PURE__ */ x.jsx(we, { onClick: nn, children: "Export" }),
            /* @__PURE__ */ x.jsx(we, { onClick: yi, children: "Import" })
          ] }) })
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "tab-content-area", children: [
          f === "core" && /* @__PURE__ */ x.jsxs("div", { className: "card tab-content active", children: [
            /* @__PURE__ */ x.jsx("h3", { children: "Core Character Fields" }),
            xr.map((j) => {
              const Y = LO[j];
              return Y ? /* @__PURE__ */ x.jsx(
                Q0,
                {
                  fieldId: j,
                  label: Y.label,
                  value: a.fields[j]?.value ?? "",
                  prompt: a.fields[j]?.prompt ?? "",
                  large: Y.large,
                  rows: Y.rows,
                  promptEnabled: Y.promptEnabled,
                  isGenerating: o.includes(j),
                  onValueChange: (Z, te) => J(Z, te, "value", !1),
                  onPromptChange: (Z, te) => J(Z, te, "prompt", !1),
                  onGenerate: qe,
                  onContinue: (Z) => qe(Z, a.fields[Z].value),
                  onClear: (Z) => oe(Z, !1),
                  onCompare: et,
                  onOpenReviseSessions: ye
                },
                j
              ) : null;
            }),
            /* @__PURE__ */ x.jsx(
              t3,
              {
                greetings: ie,
                onGreetingsChange: se,
                isGenerating: o.some((j) => j.startsWith("alternate_greetings_")),
                onGenerate: (j) => qe(`alternate_greetings_${j + 1}`),
                onContinue: (j) => qe(`alternate_greetings_${j + 1}`, ie[j].value),
                onCompare: et
              }
            )
          ] }),
          f === "draft" && /* @__PURE__ */ x.jsxs("div", { className: "card tab-content active", children: [
            /* @__PURE__ */ x.jsx("h3", { children: "Draft Fields" }),
            Object.entries(a.draftFields).map(([j, Y]) => /* @__PURE__ */ x.jsx(
              Q0,
              {
                fieldId: j,
                label: Y.label,
                value: Y.value,
                prompt: Y.prompt,
                isDraft: !0,
                rows: 5,
                isGenerating: o.includes(j),
                onValueChange: (Z, te) => J(Z, te, "value", !0),
                onPromptChange: (Z, te) => J(Z, te, "prompt", !0),
                onGenerate: qe,
                onContinue: (Z) => qe(Z, a.draftFields[Z].value),
                onClear: (Z) => oe(Z, !0),
                onDelete: ve
              },
              j
            ))
          ] }),
          f === "metadata" && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
            /* @__PURE__ */ x.jsx(
              OO,
              {
                metadata: a.metadata ?? Mc(),
                baseCard: a.baseCard,
                onChange: fr,
                onCompare: tn
              }
            ),
            /* @__PURE__ */ x.jsx(
              DO,
              {
                book: a.characterBook,
                worldNames: M,
                onAttach: Wn,
                onClear: gt
              }
            )
          ] }),
          f === "assets" && /* @__PURE__ */ x.jsx(
            jO,
            {
              assets: a.assets ?? [],
              resolvePreviewUrl: In,
              onAdd: Yt,
              onReplace: fn,
              onEdit: Ar,
              onRemove: Nr
            }
          ),
          f === "card" && /* @__PURE__ */ x.jsx(
            zO,
            {
              v2Backfill: p,
              onV2BackfillChange: S,
              onExportJson: be,
              onExportPng: $e,
              onExportCharx: Ge,
              warnings: w
            }
          )
        ] })
      ] })
    ] }),
    q && /* @__PURE__ */ x.jsx(
      vs,
      {
        type: zn.DISPLAY,
        content: /* @__PURE__ */ x.jsx(
          _3,
          {
            originalContent: q.original,
            newContent: q.current,
            fieldName: q.fieldName
          }
        ),
        onComplete: () => X(null),
        options: { wide: !0 }
      }
    ),
    de && pe && /* @__PURE__ */ x.jsx(
      vs,
      {
        type: zn.DISPLAY,
        content: /* @__PURE__ */ x.jsx(
          ZT,
          {
            target: pe,
            onClose: () => he(!1),
            onApply: Ue,
            initialState: { fields: a.fields, draftFields: a.draftFields },
            contextToSend: n.contextToSend,
            sessionForContext: {
              selectedCharacterIndexes: a.selectedCharacterIndexes,
              selectedWorldNames: a.selectedWorldNames
            }
          }
        ),
        onComplete: () => he(!1),
        options: { wide: !0, large: !0 }
      }
    )
  ] });
}, PO = () => {
  const [e, n] = K.useState(!1), a = () => n(!0), i = () => n(!1);
  return window.openCharacterCreatorPopup = a, e ? /* @__PURE__ */ x.jsx(
    vs,
    {
      content: /* @__PURE__ */ x.jsx(IO, {}),
      type: zn.DISPLAY,
      onComplete: i,
      options: {
        large: !0,
        wide: !0
      }
    }
  ) : null;
}, jb = SillyTavern.getContext();
async function BO() {
  const e = await jb.renderExtensionTemplateAsync(
    `third-party/${si}`,
    "templates/settings"
  );
  document.querySelector("#extensions_settings").insertAdjacentHTML("beforeend", e);
  const n = document.createElement("div"), a = document.querySelector(".charCreator_settings .inline-drawer-content");
  a && (a.prepend(n), By.createRoot(n).render(
    /* @__PURE__ */ x.jsx(cc.StrictMode, { children: /* @__PURE__ */ x.jsx(WC, {}) })
  ));
  const i = '<div class="menu_button fa-solid fa-user-astronaut interactable charCreator-icon" title="Character Creator"></div>', o = [
    document.querySelector(".form_create_bottom_buttons_block"),
    document.querySelector("#GroupFavDelOkBack"),
    document.querySelector("#rm_buttons_container") ?? document.querySelector("#form_character_search_form")
  ], u = document.createElement("div");
  document.body.appendChild(u), By.createRoot(u).render(
    /* @__PURE__ */ x.jsx(cc.StrictMode, { children: /* @__PURE__ */ x.jsx(PO, {}) })
  ), o.forEach((d) => {
    if (!d) return;
    const f = document.createElement("div");
    f.innerHTML = i.trim();
    const m = f.firstChild;
    m && (d.prepend(m), m.addEventListener("click", () => {
      window.openCharacterCreatorPopup && window.openCharacterCreatorPopup();
    }));
  });
}
function UO() {
  return !!jb.ConnectionManagerRequestService;
}
UO() ? VC().then(() => {
  BO();
}) : fe("error", `[${si}] Make sure ST is updated.`);
export {
  BO as init
};
