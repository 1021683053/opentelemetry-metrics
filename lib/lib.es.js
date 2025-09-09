var sr = typeof globalThis == "object" ? globalThis : typeof self == "object" ? self : typeof window == "object" ? window : typeof global == "object" ? global : {}, M = "1.9.0", Yt = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
function cr(r) {
  var t = /* @__PURE__ */ new Set([r]), e = /* @__PURE__ */ new Set(), n = r.match(Yt);
  if (!n)
    return function() {
      return !1;
    };
  var o = {
    major: +n[1],
    minor: +n[2],
    patch: +n[3],
    prerelease: n[4]
  };
  if (o.prerelease != null)
    return function(c) {
      return c === r;
    };
  function i(s) {
    return e.add(s), !1;
  }
  function u(s) {
    return t.add(s), !0;
  }
  return function(c) {
    if (t.has(c))
      return !0;
    if (e.has(c))
      return !1;
    var a = c.match(Yt);
    if (!a)
      return i(c);
    var l = {
      major: +a[1],
      minor: +a[2],
      patch: +a[3],
      prerelease: a[4]
    };
    return l.prerelease != null || o.major !== l.major ? i(c) : o.major === 0 ? o.minor === l.minor && o.patch <= l.patch ? u(c) : i(c) : o.minor <= l.minor ? u(c) : i(c);
  };
}
var lr = cr(M), fr = M.split(".")[0], H = Symbol.for("opentelemetry.js.api." + fr), $ = sr;
function be(r, t, e, n) {
  var o;
  n === void 0 && (n = !1);
  var i = $[H] = (o = $[H]) !== null && o !== void 0 ? o : {
    version: M
  };
  if (!n && i[r]) {
    var u = new Error("@opentelemetry/api: Attempted duplicate registration of API: " + r);
    return e.error(u.stack || u.message), !1;
  }
  if (i.version !== M) {
    var u = new Error("@opentelemetry/api: Registration of version v" + i.version + " for " + r + " does not match previously registered API v" + M);
    return e.error(u.stack || u.message), !1;
  }
  return i[r] = t, e.debug("@opentelemetry/api: Registered a global for " + r + " v" + M + "."), !0;
}
function tt(r) {
  var t, e, n = (t = $[H]) === null || t === void 0 ? void 0 : t.version;
  if (!(!n || !lr(n)))
    return (e = $[H]) === null || e === void 0 ? void 0 : e[r];
}
function Ae(r, t) {
  t.debug("@opentelemetry/api: Unregistering a global for " + r + " v" + M + ".");
  var e = $[H];
  e && delete e[r];
}
var hr = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, dr = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, _r = (
  /** @class */
  (function() {
    function r(t) {
      this._namespace = t.namespace || "DiagComponentLogger";
    }
    return r.prototype.debug = function() {
      for (var t = [], e = 0; e < arguments.length; e++)
        t[e] = arguments[e];
      return k("debug", this._namespace, t);
    }, r.prototype.error = function() {
      for (var t = [], e = 0; e < arguments.length; e++)
        t[e] = arguments[e];
      return k("error", this._namespace, t);
    }, r.prototype.info = function() {
      for (var t = [], e = 0; e < arguments.length; e++)
        t[e] = arguments[e];
      return k("info", this._namespace, t);
    }, r.prototype.warn = function() {
      for (var t = [], e = 0; e < arguments.length; e++)
        t[e] = arguments[e];
      return k("warn", this._namespace, t);
    }, r.prototype.verbose = function() {
      for (var t = [], e = 0; e < arguments.length; e++)
        t[e] = arguments[e];
      return k("verbose", this._namespace, t);
    }, r;
  })()
);
function k(r, t, e) {
  var n = tt("diag");
  if (n)
    return e.unshift(t), n[r].apply(n, dr([], hr(e), !1));
}
var v;
(function(r) {
  r[r.NONE = 0] = "NONE", r[r.ERROR = 30] = "ERROR", r[r.WARN = 50] = "WARN", r[r.INFO = 60] = "INFO", r[r.DEBUG = 70] = "DEBUG", r[r.VERBOSE = 80] = "VERBOSE", r[r.ALL = 9999] = "ALL";
})(v || (v = {}));
function pr(r, t) {
  r < v.NONE ? r = v.NONE : r > v.ALL && (r = v.ALL), t = t || {};
  function e(n, o) {
    var i = t[n];
    return typeof i == "function" && r >= o ? i.bind(t) : function() {
    };
  }
  return {
    error: e("error", v.ERROR),
    warn: e("warn", v.WARN),
    info: e("info", v.INFO),
    debug: e("debug", v.DEBUG),
    verbose: e("verbose", v.VERBOSE)
  };
}
var vr = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, yr = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, mr = "diag", Mt = (
  /** @class */
  (function() {
    function r() {
      function t(o) {
        return function() {
          for (var i = [], u = 0; u < arguments.length; u++)
            i[u] = arguments[u];
          var s = tt("diag");
          if (s)
            return s[o].apply(s, yr([], vr(i), !1));
        };
      }
      var e = this, n = function(o, i) {
        var u, s, c;
        if (i === void 0 && (i = { logLevel: v.INFO }), o === e) {
          var a = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
          return e.error((u = a.stack) !== null && u !== void 0 ? u : a.message), !1;
        }
        typeof i == "number" && (i = {
          logLevel: i
        });
        var l = tt("diag"), f = pr((s = i.logLevel) !== null && s !== void 0 ? s : v.INFO, o);
        if (l && !i.suppressOverrideMessage) {
          var p = (c = new Error().stack) !== null && c !== void 0 ? c : "<failed to generate stacktrace>";
          l.warn("Current logger will be overwritten from " + p), f.warn("Current logger will overwrite one already registered from " + p);
        }
        return be("diag", f, e, !0);
      };
      e.setLogger = n, e.disable = function() {
        Ae(mr, e);
      }, e.createComponentLogger = function(o) {
        return new _r(o);
      }, e.verbose = t("verbose"), e.debug = t("debug"), e.info = t("info"), e.warn = t("warn"), e.error = t("error");
    }
    return r.instance = function() {
      return this._instance || (this._instance = new r()), this._instance;
    }, r;
  })()
);
function gr(r) {
  return Symbol.for(r);
}
var Er = (
  /** @class */
  /* @__PURE__ */ (function() {
    function r(t) {
      var e = this;
      e._currentContext = t ? new Map(t) : /* @__PURE__ */ new Map(), e.getValue = function(n) {
        return e._currentContext.get(n);
      }, e.setValue = function(n, o) {
        var i = new r(e._currentContext);
        return i._currentContext.set(n, o), i;
      }, e.deleteValue = function(n) {
        var o = new r(e._currentContext);
        return o._currentContext.delete(n), o;
      };
    }
    return r;
  })()
), Tr = new Er(), L = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), wr = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.createGauge = function(t, e) {
      return Lr;
    }, r.prototype.createHistogram = function(t, e) {
      return Pr;
    }, r.prototype.createCounter = function(t, e) {
      return xr;
    }, r.prototype.createUpDownCounter = function(t, e) {
      return Cr;
    }, r.prototype.createObservableGauge = function(t, e) {
      return Br;
    }, r.prototype.createObservableCounter = function(t, e) {
      return Ur;
    }, r.prototype.createObservableUpDownCounter = function(t, e) {
      return Gr;
    }, r.prototype.addBatchObservableCallback = function(t, e) {
    }, r.prototype.removeBatchObservableCallback = function(t) {
    }, r;
  })()
), nt = (
  /** @class */
  /* @__PURE__ */ (function() {
    function r() {
    }
    return r;
  })()
), Or = (
  /** @class */
  (function(r) {
    L(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.add = function(e, n) {
    }, t;
  })(nt)
), Sr = (
  /** @class */
  (function(r) {
    L(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.add = function(e, n) {
    }, t;
  })(nt)
), br = (
  /** @class */
  (function(r) {
    L(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.record = function(e, n) {
    }, t;
  })(nt)
), Ar = (
  /** @class */
  (function(r) {
    L(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.record = function(e, n) {
    }, t;
  })(nt)
), Vt = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.addCallback = function(t) {
    }, r.prototype.removeCallback = function(t) {
    }, r;
  })()
), Mr = (
  /** @class */
  (function(r) {
    L(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  })(Vt)
), Rr = (
  /** @class */
  (function(r) {
    L(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  })(Vt)
), Nr = (
  /** @class */
  (function(r) {
    L(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  })(Vt)
), Ir = new wr(), xr = new Or(), Lr = new br(), Pr = new Ar(), Cr = new Sr(), Ur = new Mr(), Br = new Rr(), Gr = new Nr();
function kr() {
  return Ir;
}
var O;
(function(r) {
  r[r.INT = 0] = "INT", r[r.DOUBLE = 1] = "DOUBLE";
})(O || (O = {}));
var Dr = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, Vr = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, Hr = (
  /** @class */
  (function() {
    function r() {
    }
    return r.prototype.active = function() {
      return Tr;
    }, r.prototype.with = function(t, e, n) {
      for (var o = [], i = 3; i < arguments.length; i++)
        o[i - 3] = arguments[i];
      return e.call.apply(e, Vr([n], Dr(o), !1));
    }, r.prototype.bind = function(t, e) {
      return e;
    }, r.prototype.enable = function() {
      return this;
    }, r.prototype.disable = function() {
      return this;
    }, r;
  })()
), $r = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, Fr = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, ut = "context", jr = new Hr(), Xr = (
  /** @class */
  (function() {
    function r() {
    }
    return r.getInstance = function() {
      return this._instance || (this._instance = new r()), this._instance;
    }, r.prototype.setGlobalContextManager = function(t) {
      return be(ut, t, Mt.instance());
    }, r.prototype.active = function() {
      return this._getContextManager().active();
    }, r.prototype.with = function(t, e, n) {
      for (var o, i = [], u = 3; u < arguments.length; u++)
        i[u - 3] = arguments[u];
      return (o = this._getContextManager()).with.apply(o, Fr([t, e, n], $r(i), !1));
    }, r.prototype.bind = function(t, e) {
      return this._getContextManager().bind(t, e);
    }, r.prototype._getContextManager = function() {
      return tt(ut) || jr;
    }, r.prototype.disable = function() {
      this._getContextManager().disable(), Ae(ut, Mt.instance());
    }, r;
  })()
), Rt = Xr.getInstance(), d = Mt.instance(), Nt;
(function(r) {
  r.AlwaysOff = "always_off", r.AlwaysOn = "always_on", r.ParentBasedAlwaysOff = "parentbased_always_off", r.ParentBasedAlwaysOn = "parentbased_always_on", r.ParentBasedTraceIdRatio = "parentbased_traceidratio", r.TraceIdRatio = "traceidratio";
})(Nt || (Nt = {}));
var zr = ",", Yr = ["OTEL_SDK_DISABLED"];
function Wr(r) {
  return Yr.indexOf(r) > -1;
}
var Kr = [
  "OTEL_BSP_EXPORT_TIMEOUT",
  "OTEL_BSP_MAX_EXPORT_BATCH_SIZE",
  "OTEL_BSP_MAX_QUEUE_SIZE",
  "OTEL_BSP_SCHEDULE_DELAY",
  "OTEL_BLRP_EXPORT_TIMEOUT",
  "OTEL_BLRP_MAX_EXPORT_BATCH_SIZE",
  "OTEL_BLRP_MAX_QUEUE_SIZE",
  "OTEL_BLRP_SCHEDULE_DELAY",
  "OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT",
  "OTEL_ATTRIBUTE_COUNT_LIMIT",
  "OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT",
  "OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT",
  "OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT",
  "OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT",
  "OTEL_SPAN_EVENT_COUNT_LIMIT",
  "OTEL_SPAN_LINK_COUNT_LIMIT",
  "OTEL_SPAN_ATTRIBUTE_PER_EVENT_COUNT_LIMIT",
  "OTEL_SPAN_ATTRIBUTE_PER_LINK_COUNT_LIMIT",
  "OTEL_EXPORTER_OTLP_TIMEOUT",
  "OTEL_EXPORTER_OTLP_TRACES_TIMEOUT",
  "OTEL_EXPORTER_OTLP_METRICS_TIMEOUT",
  "OTEL_EXPORTER_OTLP_LOGS_TIMEOUT",
  "OTEL_EXPORTER_JAEGER_AGENT_PORT"
];
function qr(r) {
  return Kr.indexOf(r) > -1;
}
var Jr = [
  "OTEL_NO_PATCH_MODULES",
  "OTEL_PROPAGATORS",
  "OTEL_SEMCONV_STABILITY_OPT_IN"
];
function Zr(r) {
  return Jr.indexOf(r) > -1;
}
var st = 1 / 0, ct = 128, Qr = 128, tn = 128, Me = {
  OTEL_SDK_DISABLED: !1,
  CONTAINER_NAME: "",
  ECS_CONTAINER_METADATA_URI_V4: "",
  ECS_CONTAINER_METADATA_URI: "",
  HOSTNAME: "",
  KUBERNETES_SERVICE_HOST: "",
  NAMESPACE: "",
  OTEL_BSP_EXPORT_TIMEOUT: 3e4,
  OTEL_BSP_MAX_EXPORT_BATCH_SIZE: 512,
  OTEL_BSP_MAX_QUEUE_SIZE: 2048,
  OTEL_BSP_SCHEDULE_DELAY: 5e3,
  OTEL_BLRP_EXPORT_TIMEOUT: 3e4,
  OTEL_BLRP_MAX_EXPORT_BATCH_SIZE: 512,
  OTEL_BLRP_MAX_QUEUE_SIZE: 2048,
  OTEL_BLRP_SCHEDULE_DELAY: 5e3,
  OTEL_EXPORTER_JAEGER_AGENT_HOST: "",
  OTEL_EXPORTER_JAEGER_AGENT_PORT: 6832,
  OTEL_EXPORTER_JAEGER_ENDPOINT: "",
  OTEL_EXPORTER_JAEGER_PASSWORD: "",
  OTEL_EXPORTER_JAEGER_USER: "",
  OTEL_EXPORTER_OTLP_ENDPOINT: "",
  OTEL_EXPORTER_OTLP_TRACES_ENDPOINT: "",
  OTEL_EXPORTER_OTLP_METRICS_ENDPOINT: "",
  OTEL_EXPORTER_OTLP_LOGS_ENDPOINT: "",
  OTEL_EXPORTER_OTLP_HEADERS: "",
  OTEL_EXPORTER_OTLP_TRACES_HEADERS: "",
  OTEL_EXPORTER_OTLP_METRICS_HEADERS: "",
  OTEL_EXPORTER_OTLP_LOGS_HEADERS: "",
  OTEL_EXPORTER_OTLP_TIMEOUT: 1e4,
  OTEL_EXPORTER_OTLP_TRACES_TIMEOUT: 1e4,
  OTEL_EXPORTER_OTLP_METRICS_TIMEOUT: 1e4,
  OTEL_EXPORTER_OTLP_LOGS_TIMEOUT: 1e4,
  OTEL_EXPORTER_ZIPKIN_ENDPOINT: "http://localhost:9411/api/v2/spans",
  OTEL_LOG_LEVEL: v.INFO,
  OTEL_NO_PATCH_MODULES: [],
  OTEL_PROPAGATORS: ["tracecontext", "baggage"],
  OTEL_RESOURCE_ATTRIBUTES: "",
  OTEL_SERVICE_NAME: "",
  OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT: st,
  OTEL_ATTRIBUTE_COUNT_LIMIT: ct,
  OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT: st,
  OTEL_SPAN_ATTRIBUTE_COUNT_LIMIT: ct,
  OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT: st,
  OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT: ct,
  OTEL_SPAN_EVENT_COUNT_LIMIT: 128,
  OTEL_SPAN_LINK_COUNT_LIMIT: 128,
  OTEL_SPAN_ATTRIBUTE_PER_EVENT_COUNT_LIMIT: Qr,
  OTEL_SPAN_ATTRIBUTE_PER_LINK_COUNT_LIMIT: tn,
  OTEL_TRACES_EXPORTER: "",
  OTEL_TRACES_SAMPLER: Nt.ParentBasedAlwaysOn,
  OTEL_TRACES_SAMPLER_ARG: "",
  OTEL_LOGS_EXPORTER: "",
  OTEL_EXPORTER_OTLP_INSECURE: "",
  OTEL_EXPORTER_OTLP_TRACES_INSECURE: "",
  OTEL_EXPORTER_OTLP_METRICS_INSECURE: "",
  OTEL_EXPORTER_OTLP_LOGS_INSECURE: "",
  OTEL_EXPORTER_OTLP_CERTIFICATE: "",
  OTEL_EXPORTER_OTLP_TRACES_CERTIFICATE: "",
  OTEL_EXPORTER_OTLP_METRICS_CERTIFICATE: "",
  OTEL_EXPORTER_OTLP_LOGS_CERTIFICATE: "",
  OTEL_EXPORTER_OTLP_COMPRESSION: "",
  OTEL_EXPORTER_OTLP_TRACES_COMPRESSION: "",
  OTEL_EXPORTER_OTLP_METRICS_COMPRESSION: "",
  OTEL_EXPORTER_OTLP_LOGS_COMPRESSION: "",
  OTEL_EXPORTER_OTLP_CLIENT_KEY: "",
  OTEL_EXPORTER_OTLP_TRACES_CLIENT_KEY: "",
  OTEL_EXPORTER_OTLP_METRICS_CLIENT_KEY: "",
  OTEL_EXPORTER_OTLP_LOGS_CLIENT_KEY: "",
  OTEL_EXPORTER_OTLP_CLIENT_CERTIFICATE: "",
  OTEL_EXPORTER_OTLP_TRACES_CLIENT_CERTIFICATE: "",
  OTEL_EXPORTER_OTLP_METRICS_CLIENT_CERTIFICATE: "",
  OTEL_EXPORTER_OTLP_LOGS_CLIENT_CERTIFICATE: "",
  OTEL_EXPORTER_OTLP_PROTOCOL: "http/protobuf",
  OTEL_EXPORTER_OTLP_TRACES_PROTOCOL: "http/protobuf",
  OTEL_EXPORTER_OTLP_METRICS_PROTOCOL: "http/protobuf",
  OTEL_EXPORTER_OTLP_LOGS_PROTOCOL: "http/protobuf",
  OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE: "cumulative",
  OTEL_SEMCONV_STABILITY_OPT_IN: []
};
function en(r, t, e) {
  if (!(typeof e[r] > "u")) {
    var n = String(e[r]);
    t[r] = n.toLowerCase() === "true";
  }
}
function rn(r, t, e, n, o) {
  if (n === void 0 && (n = -1 / 0), o === void 0 && (o = 1 / 0), typeof e[r] < "u") {
    var i = Number(e[r]);
    isNaN(i) || (i < n ? t[r] = n : i > o ? t[r] = o : t[r] = i);
  }
}
function nn(r, t, e, n) {
  n === void 0 && (n = zr);
  var o = e[r];
  typeof o == "string" && (t[r] = o.split(n).map(function(i) {
    return i.trim();
  }));
}
var on = {
  ALL: v.ALL,
  VERBOSE: v.VERBOSE,
  DEBUG: v.DEBUG,
  INFO: v.INFO,
  WARN: v.WARN,
  ERROR: v.ERROR,
  NONE: v.NONE
};
function an(r, t, e) {
  var n = e[r];
  if (typeof n == "string") {
    var o = on[n.toUpperCase()];
    o != null && (t[r] = o);
  }
}
function un(r) {
  var t = {};
  for (var e in Me) {
    var n = e;
    switch (n) {
      case "OTEL_LOG_LEVEL":
        an(n, t, r);
        break;
      default:
        if (Wr(n))
          en(n, t, r);
        else if (qr(n))
          rn(n, t, r);
        else if (Zr(n))
          nn(n, t, r);
        else {
          var o = r[n];
          typeof o < "u" && o !== null && (t[n] = String(o));
        }
    }
  }
  return t;
}
var sn = typeof globalThis == "object" ? globalThis : typeof self == "object" ? self : typeof window == "object" ? window : typeof global == "object" ? global : {};
function cn() {
  var r = un(sn);
  return Object.assign({}, Me, r);
}
function Wt(r) {
  return r >= 48 && r <= 57 ? r - 48 : r >= 97 && r <= 102 ? r - 87 : r - 55;
}
function Ht(r) {
  for (var t = new Uint8Array(r.length / 2), e = 0, n = 0; n < r.length; n += 2) {
    var o = Wt(r.charCodeAt(n)), i = Wt(r.charCodeAt(n + 1));
    t[e++] = o << 4 | i;
  }
  return t;
}
var ln = "process.runtime.name", fn = "service.name", hn = "telemetry.sdk.name", dn = "telemetry.sdk.language", _n = "telemetry.sdk.version", pn = ln, vn = fn, It = hn, xt = dn, Lt = _n, yn = "webjs", mn = yn, gn = 9, En = 6, Tn = Math.pow(10, En), wn = Math.pow(10, gn);
function On(r) {
  var t = r / 1e3, e = Math.trunc(t), n = Math.round(r % 1e3 * Tn);
  return [e, n];
}
function Sn(r) {
  return r[0] * wn + r[1];
}
function z(r) {
  return r[0] * 1e6 + r[1] / 1e3;
}
var g;
(function(r) {
  r[r.SUCCESS = 0] = "SUCCESS", r[r.FAILED = 1] = "FAILED";
})(g || (g = {}));
var E;
(function(r) {
  r[r.DELTA = 0] = "DELTA", r[r.CUMULATIVE = 1] = "CUMULATIVE";
})(E || (E = {}));
var y;
(function(r) {
  r[r.HISTOGRAM = 0] = "HISTOGRAM", r[r.EXPONENTIAL_HISTOGRAM = 1] = "EXPONENTIAL_HISTOGRAM", r[r.GAUGE = 2] = "GAUGE", r[r.SUM = 3] = "SUM";
})(y || (y = {}));
var bn = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})();
(function(r) {
  bn(t, r);
  function t(e) {
    var n = r.call(this, e) || this;
    return Object.setPrototypeOf(n, t.prototype), n;
  }
  return t;
})(Error);
function An(r, t) {
  for (var e = 0, n = r.length - 1, o = r.length; n >= e; ) {
    var i = e + Math.trunc((n - e) / 2);
    r[i] < t ? e = i + 1 : (o = i, n = i - 1);
  }
  return o;
}
var N;
(function(r) {
  r[r.DROP = 0] = "DROP", r[r.SUM = 1] = "SUM", r[r.LAST_VALUE = 2] = "LAST_VALUE", r[r.HISTOGRAM = 3] = "HISTOGRAM", r[r.EXPONENTIAL_HISTOGRAM = 4] = "EXPONENTIAL_HISTOGRAM";
})(N || (N = {}));
var Mn = (
  /** @class */
  (function() {
    function r() {
      this.kind = N.DROP;
    }
    return r.prototype.createAccumulation = function() {
    }, r.prototype.merge = function(t, e) {
    }, r.prototype.diff = function(t, e) {
    }, r.prototype.toMetricData = function(t, e, n, o) {
    }, r;
  })()
), h;
(function(r) {
  r.COUNTER = "COUNTER", r.GAUGE = "GAUGE", r.HISTOGRAM = "HISTOGRAM", r.UP_DOWN_COUNTER = "UP_DOWN_COUNTER", r.OBSERVABLE_COUNTER = "OBSERVABLE_COUNTER", r.OBSERVABLE_GAUGE = "OBSERVABLE_GAUGE", r.OBSERVABLE_UP_DOWN_COUNTER = "OBSERVABLE_UP_DOWN_COUNTER";
})(h || (h = {}));
var Rn = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
};
function Nn(r) {
  var t = r.map(function() {
    return 0;
  });
  return t.push(0), {
    buckets: {
      boundaries: r,
      counts: t
    },
    sum: 0,
    count: 0,
    hasMinMax: !1,
    min: 1 / 0,
    max: -1 / 0
  };
}
var lt = (
  /** @class */
  (function() {
    function r(t, e, n, o) {
      n === void 0 && (n = !0), o === void 0 && (o = Nn(e)), this.startTime = t, this._boundaries = e, this._recordMinMax = n, this._current = o;
    }
    return r.prototype.record = function(t) {
      if (!Number.isNaN(t)) {
        this._current.count += 1, this._current.sum += t, this._recordMinMax && (this._current.min = Math.min(t, this._current.min), this._current.max = Math.max(t, this._current.max), this._current.hasMinMax = !0);
        var e = An(this._boundaries, t);
        this._current.buckets.counts[e] += 1;
      }
    }, r.prototype.setStartTime = function(t) {
      this.startTime = t;
    }, r.prototype.toPointValue = function() {
      return this._current;
    }, r;
  })()
), Re = (
  /** @class */
  (function() {
    function r(t, e) {
      this._boundaries = t, this._recordMinMax = e, this.kind = N.HISTOGRAM;
    }
    return r.prototype.createAccumulation = function(t) {
      return new lt(t, this._boundaries, this._recordMinMax);
    }, r.prototype.merge = function(t, e) {
      for (var n = t.toPointValue(), o = e.toPointValue(), i = n.buckets.counts, u = o.buckets.counts, s = new Array(i.length), c = 0; c < i.length; c++)
        s[c] = i[c] + u[c];
      var a = 1 / 0, l = -1 / 0;
      return this._recordMinMax && (n.hasMinMax && o.hasMinMax ? (a = Math.min(n.min, o.min), l = Math.max(n.max, o.max)) : n.hasMinMax ? (a = n.min, l = n.max) : o.hasMinMax && (a = o.min, l = o.max)), new lt(t.startTime, n.buckets.boundaries, this._recordMinMax, {
        buckets: {
          boundaries: n.buckets.boundaries,
          counts: s
        },
        count: n.count + o.count,
        sum: n.sum + o.sum,
        hasMinMax: this._recordMinMax && (n.hasMinMax || o.hasMinMax),
        min: a,
        max: l
      });
    }, r.prototype.diff = function(t, e) {
      for (var n = t.toPointValue(), o = e.toPointValue(), i = n.buckets.counts, u = o.buckets.counts, s = new Array(i.length), c = 0; c < i.length; c++)
        s[c] = u[c] - i[c];
      return new lt(e.startTime, n.buckets.boundaries, this._recordMinMax, {
        buckets: {
          boundaries: n.buckets.boundaries,
          counts: s
        },
        count: o.count - n.count,
        sum: o.sum - n.sum,
        hasMinMax: !1,
        min: 1 / 0,
        max: -1 / 0
      });
    }, r.prototype.toMetricData = function(t, e, n, o) {
      return {
        descriptor: t,
        aggregationTemporality: e,
        dataPointType: y.HISTOGRAM,
        dataPoints: n.map(function(i) {
          var u = Rn(i, 2), s = u[0], c = u[1], a = c.toPointValue(), l = t.type === h.GAUGE || t.type === h.UP_DOWN_COUNTER || t.type === h.OBSERVABLE_GAUGE || t.type === h.OBSERVABLE_UP_DOWN_COUNTER;
          return {
            attributes: s,
            startTime: c.startTime,
            endTime: o,
            value: {
              min: a.hasMinMax ? a.min : void 0,
              max: a.hasMinMax ? a.max : void 0,
              sum: l ? void 0 : a.sum,
              buckets: a.buckets,
              count: a.count
            }
          };
        })
      };
    }, r;
  })()
), ft = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, ht = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, Kt = (
  /** @class */
  (function() {
    function r(t, e, n, o) {
      t === void 0 && (t = new In()), e === void 0 && (e = 0), n === void 0 && (n = 0), o === void 0 && (o = 0), this.backing = t, this.indexBase = e, this.indexStart = n, this.indexEnd = o;
    }
    return Object.defineProperty(r.prototype, "offset", {
      /**
       * Offset is the bucket index of the smallest entry in the counts array
       * @returns {number}
       */
      get: function() {
        return this.indexStart;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "length", {
      /**
       * Buckets is a view into the backing array.
       * @returns {number}
       */
      get: function() {
        return this.backing.length === 0 || this.indexEnd === this.indexStart && this.at(0) === 0 ? 0 : this.indexEnd - this.indexStart + 1;
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype.counts = function() {
      var t = this;
      return Array.from({ length: this.length }, function(e, n) {
        return t.at(n);
      });
    }, r.prototype.at = function(t) {
      var e = this.indexBase - this.indexStart;
      return t < e && (t += this.backing.length), t -= e, this.backing.countAt(t);
    }, r.prototype.incrementBucket = function(t, e) {
      this.backing.increment(t, e);
    }, r.prototype.decrementBucket = function(t, e) {
      this.backing.decrement(t, e);
    }, r.prototype.trim = function() {
      for (var t = 0; t < this.length; t++)
        if (this.at(t) !== 0) {
          this.indexStart += t;
          break;
        } else if (t === this.length - 1) {
          this.indexStart = this.indexEnd = this.indexBase = 0;
          return;
        }
      for (var t = this.length - 1; t >= 0; t--)
        if (this.at(t) !== 0) {
          this.indexEnd -= this.length - t - 1;
          break;
        }
      this._rotate();
    }, r.prototype.downscale = function(t) {
      this._rotate();
      for (var e = 1 + this.indexEnd - this.indexStart, n = 1 << t, o = 0, i = 0, u = this.indexStart; u <= this.indexEnd; ) {
        var s = u % n;
        s < 0 && (s += n);
        for (var c = s; c < n && o < e; c++)
          this._relocateBucket(i, o), o++, u++;
        i++;
      }
      this.indexStart >>= t, this.indexEnd >>= t, this.indexBase = this.indexStart;
    }, r.prototype.clone = function() {
      return new r(this.backing.clone(), this.indexBase, this.indexStart, this.indexEnd);
    }, r.prototype._rotate = function() {
      var t = this.indexBase - this.indexStart;
      t !== 0 && (t > 0 ? (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, t), this.backing.reverse(t, this.backing.length)) : (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, this.backing.length + t)), this.indexBase = this.indexStart);
    }, r.prototype._relocateBucket = function(t, e) {
      t !== e && this.incrementBucket(t, this.backing.emptyBucket(e));
    }, r;
  })()
), In = (
  /** @class */
  (function() {
    function r(t) {
      t === void 0 && (t = [0]), this._counts = t;
    }
    return Object.defineProperty(r.prototype, "length", {
      /**
       * length returns the physical size of the backing array, which
       * is >= buckets.length()
       */
      get: function() {
        return this._counts.length;
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype.countAt = function(t) {
      return this._counts[t];
    }, r.prototype.growTo = function(t, e, n) {
      var o = new Array(t).fill(0);
      o.splice.apply(o, ht([
        n,
        this._counts.length - e
      ], ft(this._counts.slice(e)), !1)), o.splice.apply(o, ht([0, e], ft(this._counts.slice(0, e)), !1)), this._counts = o;
    }, r.prototype.reverse = function(t, e) {
      for (var n = Math.floor((t + e) / 2) - t, o = 0; o < n; o++) {
        var i = this._counts[t + o];
        this._counts[t + o] = this._counts[e - o - 1], this._counts[e - o - 1] = i;
      }
    }, r.prototype.emptyBucket = function(t) {
      var e = this._counts[t];
      return this._counts[t] = 0, e;
    }, r.prototype.increment = function(t, e) {
      this._counts[t] += e;
    }, r.prototype.decrement = function(t, e) {
      this._counts[t] >= e ? this._counts[t] -= e : this._counts[t] = 0;
    }, r.prototype.clone = function() {
      return new r(ht([], ft(this._counts), !1));
    }, r;
  })()
), xn = 52, Ln = 2146435072, Pn = 1048575, $t = 1023, Ne = -$t + 1, Ie = $t, Pt = Math.pow(2, -1022);
function xe(r) {
  var t = new DataView(new ArrayBuffer(8));
  t.setFloat64(0, r);
  var e = t.getUint32(0), n = (e & Ln) >> 20;
  return n - $t;
}
function Le(r) {
  var t = new DataView(new ArrayBuffer(8));
  t.setFloat64(0, r);
  var e = t.getUint32(0), n = t.getUint32(4), o = (e & Pn) * Math.pow(2, 32);
  return o + n;
}
function Ct(r, t) {
  return r === 0 || r === Number.POSITIVE_INFINITY || r === Number.NEGATIVE_INFINITY || Number.isNaN(r) ? r : r * Math.pow(2, t);
}
function Cn(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
var Un = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), F = (
  /** @class */
  (function(r) {
    Un(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  })(Error)
), Bn = (
  /** @class */
  (function() {
    function r(t) {
      this._shift = -t;
    }
    return r.prototype.mapToIndex = function(t) {
      if (t < Pt)
        return this._minNormalLowerBoundaryIndex();
      var e = xe(t), n = this._rightShift(Le(t) - 1, xn);
      return e + n >> this._shift;
    }, r.prototype.lowerBoundary = function(t) {
      var e = this._minNormalLowerBoundaryIndex();
      if (t < e)
        throw new F("underflow: " + t + " is < minimum lower boundary: " + e);
      var n = this._maxNormalLowerBoundaryIndex();
      if (t > n)
        throw new F("overflow: " + t + " is > maximum lower boundary: " + n);
      return Ct(1, t << this._shift);
    }, Object.defineProperty(r.prototype, "scale", {
      /**
       * The scale used by this mapping
       * @returns {number}
       */
      get: function() {
        return this._shift === 0 ? 0 : -this._shift;
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype._minNormalLowerBoundaryIndex = function() {
      var t = Ne >> this._shift;
      return this._shift < 2 && t--, t;
    }, r.prototype._maxNormalLowerBoundaryIndex = function() {
      return Ie >> this._shift;
    }, r.prototype._rightShift = function(t, e) {
      return Math.floor(t * Math.pow(2, -e));
    }, r;
  })()
), Gn = (
  /** @class */
  (function() {
    function r(t) {
      this._scale = t, this._scaleFactor = Ct(Math.LOG2E, t), this._inverseFactor = Ct(Math.LN2, -t);
    }
    return r.prototype.mapToIndex = function(t) {
      if (t <= Pt)
        return this._minNormalLowerBoundaryIndex() - 1;
      if (Le(t) === 0) {
        var e = xe(t);
        return (e << this._scale) - 1;
      }
      var n = Math.floor(Math.log(t) * this._scaleFactor), o = this._maxNormalLowerBoundaryIndex();
      return n >= o ? o : n;
    }, r.prototype.lowerBoundary = function(t) {
      var e = this._maxNormalLowerBoundaryIndex();
      if (t >= e) {
        if (t === e)
          return 2 * Math.exp((t - (1 << this._scale)) / this._scaleFactor);
        throw new F("overflow: " + t + " is > maximum lower boundary: " + e);
      }
      var n = this._minNormalLowerBoundaryIndex();
      if (t <= n) {
        if (t === n)
          return Pt;
        if (t === n - 1)
          return Math.exp((t + (1 << this._scale)) / this._scaleFactor) / 2;
        throw new F("overflow: " + t + " is < minimum lower boundary: " + n);
      }
      return Math.exp(t * this._inverseFactor);
    }, Object.defineProperty(r.prototype, "scale", {
      /**
       * The scale used by this mapping
       * @returns {number}
       */
      get: function() {
        return this._scale;
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype._minNormalLowerBoundaryIndex = function() {
      return Ne << this._scale;
    }, r.prototype._maxNormalLowerBoundaryIndex = function() {
      return (Ie + 1 << this._scale) - 1;
    }, r;
  })()
), qt = -10, Jt = 20, kn = Array.from({ length: 31 }, function(r, t) {
  return t > 10 ? new Gn(t - 10) : new Bn(t - 10);
});
function Zt(r) {
  if (r > Jt || r < qt)
    throw new F("expected scale >= " + qt + " && <= " + Jt + ", got: " + r);
  return kn[r + 10];
}
var Dn = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, Y = (
  /** @class */
  (function() {
    function r(t, e) {
      this.low = t, this.high = e;
    }
    return r.combine = function(t, e) {
      return new r(Math.min(t.low, e.low), Math.max(t.high, e.high));
    }, r;
  })()
), Vn = 20, Hn = 160, dt = 2, $n = (
  /** @class */
  (function() {
    function r(t, e, n, o, i, u, s, c, a, l, f) {
      t === void 0 && (t = t), e === void 0 && (e = Hn), n === void 0 && (n = !0), o === void 0 && (o = 0), i === void 0 && (i = 0), u === void 0 && (u = 0), s === void 0 && (s = Number.POSITIVE_INFINITY), c === void 0 && (c = Number.NEGATIVE_INFINITY), a === void 0 && (a = new Kt()), l === void 0 && (l = new Kt()), f === void 0 && (f = Zt(Vn)), this.startTime = t, this._maxSize = e, this._recordMinMax = n, this._sum = o, this._count = i, this._zeroCount = u, this._min = s, this._max = c, this._positive = a, this._negative = l, this._mapping = f, this._maxSize < dt && (d.warn("Exponential Histogram Max Size set to " + this._maxSize + ",                 changing to the minimum size of: " + dt), this._maxSize = dt);
    }
    return r.prototype.record = function(t) {
      this.updateByIncrement(t, 1);
    }, r.prototype.setStartTime = function(t) {
      this.startTime = t;
    }, r.prototype.toPointValue = function() {
      return {
        hasMinMax: this._recordMinMax,
        min: this.min,
        max: this.max,
        sum: this.sum,
        positive: {
          offset: this.positive.offset,
          bucketCounts: this.positive.counts()
        },
        negative: {
          offset: this.negative.offset,
          bucketCounts: this.negative.counts()
        },
        count: this.count,
        scale: this.scale,
        zeroCount: this.zeroCount
      };
    }, Object.defineProperty(r.prototype, "sum", {
      /**
       * @returns {Number} The sum of values recorded by this accumulation
       */
      get: function() {
        return this._sum;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "min", {
      /**
       * @returns {Number} The minimum value recorded by this accumulation
       */
      get: function() {
        return this._min;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "max", {
      /**
       * @returns {Number} The maximum value recorded by this accumulation
       */
      get: function() {
        return this._max;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "count", {
      /**
       * @returns {Number} The count of values recorded by this accumulation
       */
      get: function() {
        return this._count;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "zeroCount", {
      /**
       * @returns {Number} The number of 0 values recorded by this accumulation
       */
      get: function() {
        return this._zeroCount;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "scale", {
      /**
       * @returns {Number} The scale used by this accumulation
       */
      get: function() {
        return this._count === this._zeroCount ? 0 : this._mapping.scale;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "positive", {
      /**
       * positive holds the positive values
       * @returns {Buckets}
       */
      get: function() {
        return this._positive;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "negative", {
      /**
       * negative holds the negative values by their absolute value
       * @returns {Buckets}
       */
      get: function() {
        return this._negative;
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype.updateByIncrement = function(t, e) {
      if (!Number.isNaN(t)) {
        if (t > this._max && (this._max = t), t < this._min && (this._min = t), this._count += e, t === 0) {
          this._zeroCount += e;
          return;
        }
        this._sum += t * e, t > 0 ? this._updateBuckets(this._positive, t, e) : this._updateBuckets(this._negative, -t, e);
      }
    }, r.prototype.merge = function(t) {
      this._count === 0 ? (this._min = t.min, this._max = t.max) : t.count !== 0 && (t.min < this.min && (this._min = t.min), t.max > this.max && (this._max = t.max)), this.startTime = t.startTime, this._sum += t.sum, this._count += t.count, this._zeroCount += t.zeroCount;
      var e = this._minScale(t);
      this._downscale(this.scale - e), this._mergeBuckets(this.positive, t, t.positive, e), this._mergeBuckets(this.negative, t, t.negative, e);
    }, r.prototype.diff = function(t) {
      this._min = 1 / 0, this._max = -1 / 0, this._sum -= t.sum, this._count -= t.count, this._zeroCount -= t.zeroCount;
      var e = this._minScale(t);
      this._downscale(this.scale - e), this._diffBuckets(this.positive, t, t.positive, e), this._diffBuckets(this.negative, t, t.negative, e);
    }, r.prototype.clone = function() {
      return new r(this.startTime, this._maxSize, this._recordMinMax, this._sum, this._count, this._zeroCount, this._min, this._max, this.positive.clone(), this.negative.clone(), this._mapping);
    }, r.prototype._updateBuckets = function(t, e, n) {
      var o = this._mapping.mapToIndex(e), i = !1, u = 0, s = 0;
      if (t.length === 0 ? (t.indexStart = o, t.indexEnd = t.indexStart, t.indexBase = t.indexStart) : o < t.indexStart && t.indexEnd - o >= this._maxSize ? (i = !0, s = o, u = t.indexEnd) : o > t.indexEnd && o - t.indexStart >= this._maxSize && (i = !0, s = t.indexStart, u = o), i) {
        var c = this._changeScale(u, s);
        this._downscale(c), o = this._mapping.mapToIndex(e);
      }
      this._incrementIndexBy(t, o, n);
    }, r.prototype._incrementIndexBy = function(t, e, n) {
      if (n !== 0) {
        if (t.length === 0 && (t.indexStart = t.indexEnd = t.indexBase = e), e < t.indexStart) {
          var o = t.indexEnd - e;
          o >= t.backing.length && this._grow(t, o + 1), t.indexStart = e;
        } else if (e > t.indexEnd) {
          var o = e - t.indexStart;
          o >= t.backing.length && this._grow(t, o + 1), t.indexEnd = e;
        }
        var i = e - t.indexBase;
        i < 0 && (i += t.backing.length), t.incrementBucket(i, n);
      }
    }, r.prototype._grow = function(t, e) {
      var n = t.backing.length, o = t.indexBase - t.indexStart, i = n - o, u = Cn(e);
      u > this._maxSize && (u = this._maxSize);
      var s = u - o;
      t.backing.growTo(u, i, s);
    }, r.prototype._changeScale = function(t, e) {
      for (var n = 0; t - e >= this._maxSize; )
        t >>= 1, e >>= 1, n++;
      return n;
    }, r.prototype._downscale = function(t) {
      if (t !== 0) {
        if (t < 0)
          throw new Error("impossible change of scale: " + this.scale);
        var e = this._mapping.scale - t;
        this._positive.downscale(t), this._negative.downscale(t), this._mapping = Zt(e);
      }
    }, r.prototype._minScale = function(t) {
      var e = Math.min(this.scale, t.scale), n = Y.combine(this._highLowAtScale(this.positive, this.scale, e), this._highLowAtScale(t.positive, t.scale, e)), o = Y.combine(this._highLowAtScale(this.negative, this.scale, e), this._highLowAtScale(t.negative, t.scale, e));
      return Math.min(e - this._changeScale(n.high, n.low), e - this._changeScale(o.high, o.low));
    }, r.prototype._highLowAtScale = function(t, e, n) {
      if (t.length === 0)
        return new Y(0, -1);
      var o = e - n;
      return new Y(t.indexStart >> o, t.indexEnd >> o);
    }, r.prototype._mergeBuckets = function(t, e, n, o) {
      for (var i = n.offset, u = e.scale - o, s = 0; s < n.length; s++)
        this._incrementIndexBy(t, i + s >> u, n.at(s));
    }, r.prototype._diffBuckets = function(t, e, n, o) {
      for (var i = n.offset, u = e.scale - o, s = 0; s < n.length; s++) {
        var c = i + s >> u, a = c - t.indexBase;
        a < 0 && (a += t.backing.length), t.decrementBucket(a, n.at(s));
      }
      t.trim();
    }, r;
  })()
), Fn = (
  /** @class */
  (function() {
    function r(t, e) {
      this._maxSize = t, this._recordMinMax = e, this.kind = N.EXPONENTIAL_HISTOGRAM;
    }
    return r.prototype.createAccumulation = function(t) {
      return new $n(t, this._maxSize, this._recordMinMax);
    }, r.prototype.merge = function(t, e) {
      var n = e.clone();
      return n.merge(t), n;
    }, r.prototype.diff = function(t, e) {
      var n = e.clone();
      return n.diff(t), n;
    }, r.prototype.toMetricData = function(t, e, n, o) {
      return {
        descriptor: t,
        aggregationTemporality: e,
        dataPointType: y.EXPONENTIAL_HISTOGRAM,
        dataPoints: n.map(function(i) {
          var u = Dn(i, 2), s = u[0], c = u[1], a = c.toPointValue(), l = t.type === h.GAUGE || t.type === h.UP_DOWN_COUNTER || t.type === h.OBSERVABLE_GAUGE || t.type === h.OBSERVABLE_UP_DOWN_COUNTER;
          return {
            attributes: s,
            startTime: c.startTime,
            endTime: o,
            value: {
              min: a.hasMinMax ? a.min : void 0,
              max: a.hasMinMax ? a.max : void 0,
              sum: l ? void 0 : a.sum,
              positive: {
                offset: a.positive.offset,
                bucketCounts: a.positive.bucketCounts
              },
              negative: {
                offset: a.negative.offset,
                bucketCounts: a.negative.bucketCounts
              },
              count: a.count,
              scale: a.scale,
              zeroCount: a.zeroCount
            }
          };
        })
      };
    }, r;
  })()
), jn = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, _t = (
  /** @class */
  (function() {
    function r(t, e, n) {
      e === void 0 && (e = 0), n === void 0 && (n = [0, 0]), this.startTime = t, this._current = e, this.sampleTime = n;
    }
    return r.prototype.record = function(t) {
      this._current = t, this.sampleTime = On(Date.now());
    }, r.prototype.setStartTime = function(t) {
      this.startTime = t;
    }, r.prototype.toPointValue = function() {
      return this._current;
    }, r;
  })()
), Xn = (
  /** @class */
  (function() {
    function r() {
      this.kind = N.LAST_VALUE;
    }
    return r.prototype.createAccumulation = function(t) {
      return new _t(t);
    }, r.prototype.merge = function(t, e) {
      var n = z(e.sampleTime) >= z(t.sampleTime) ? e : t;
      return new _t(t.startTime, n.toPointValue(), n.sampleTime);
    }, r.prototype.diff = function(t, e) {
      var n = z(e.sampleTime) >= z(t.sampleTime) ? e : t;
      return new _t(e.startTime, n.toPointValue(), n.sampleTime);
    }, r.prototype.toMetricData = function(t, e, n, o) {
      return {
        descriptor: t,
        aggregationTemporality: e,
        dataPointType: y.GAUGE,
        dataPoints: n.map(function(i) {
          var u = jn(i, 2), s = u[0], c = u[1];
          return {
            attributes: s,
            startTime: c.startTime,
            endTime: o,
            value: c.toPointValue()
          };
        })
      };
    }, r;
  })()
), zn = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, D = (
  /** @class */
  (function() {
    function r(t, e, n, o) {
      n === void 0 && (n = 0), o === void 0 && (o = !1), this.startTime = t, this.monotonic = e, this._current = n, this.reset = o;
    }
    return r.prototype.record = function(t) {
      this.monotonic && t < 0 || (this._current += t);
    }, r.prototype.setStartTime = function(t) {
      this.startTime = t;
    }, r.prototype.toPointValue = function() {
      return this._current;
    }, r;
  })()
), Qt = (
  /** @class */
  (function() {
    function r(t) {
      this.monotonic = t, this.kind = N.SUM;
    }
    return r.prototype.createAccumulation = function(t) {
      return new D(t, this.monotonic);
    }, r.prototype.merge = function(t, e) {
      var n = t.toPointValue(), o = e.toPointValue();
      return e.reset ? new D(e.startTime, this.monotonic, o, e.reset) : new D(t.startTime, this.monotonic, n + o);
    }, r.prototype.diff = function(t, e) {
      var n = t.toPointValue(), o = e.toPointValue();
      return this.monotonic && n > o ? new D(e.startTime, this.monotonic, o, !0) : new D(e.startTime, this.monotonic, o - n);
    }, r.prototype.toMetricData = function(t, e, n, o) {
      return {
        descriptor: t,
        aggregationTemporality: e,
        dataPointType: y.SUM,
        dataPoints: n.map(function(i) {
          var u = zn(i, 2), s = u[0], c = u[1];
          return {
            attributes: s,
            startTime: c.startTime,
            endTime: o,
            value: c.toPointValue()
          };
        }),
        isMonotonic: this.monotonic
      };
    }, r;
  })()
), P = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), S = (
  /** @class */
  (function() {
    function r() {
    }
    return r.Drop = function() {
      return Pe;
    }, r.Sum = function() {
      return Ce;
    }, r.LastValue = function() {
      return Ue;
    }, r.Histogram = function() {
      return Be;
    }, r.ExponentialHistogram = function() {
      return ti;
    }, r.Default = function() {
      return ei;
    }, r;
  })()
), Yn = (
  /** @class */
  (function(r) {
    P(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.createAggregator = function(e) {
      return t.DEFAULT_INSTANCE;
    }, t.DEFAULT_INSTANCE = new Mn(), t;
  })(S)
), Wn = (
  /** @class */
  (function(r) {
    P(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.createAggregator = function(e) {
      switch (e.type) {
        case h.COUNTER:
        case h.OBSERVABLE_COUNTER:
        case h.HISTOGRAM:
          return t.MONOTONIC_INSTANCE;
        default:
          return t.NON_MONOTONIC_INSTANCE;
      }
    }, t.MONOTONIC_INSTANCE = new Qt(!0), t.NON_MONOTONIC_INSTANCE = new Qt(!1), t;
  })(S)
), Kn = (
  /** @class */
  (function(r) {
    P(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.createAggregator = function(e) {
      return t.DEFAULT_INSTANCE;
    }, t.DEFAULT_INSTANCE = new Xn(), t;
  })(S)
), qn = (
  /** @class */
  (function(r) {
    P(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.createAggregator = function(e) {
      return t.DEFAULT_INSTANCE;
    }, t.DEFAULT_INSTANCE = new Re([0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4], !0), t;
  })(S)
), Jn = (
  /** @class */
  (function(r) {
    P(t, r);
    function t(e, n) {
      n === void 0 && (n = !0);
      var o = r.call(this) || this;
      if (o._recordMinMax = n, e == null)
        throw new Error("ExplicitBucketHistogramAggregation should be created with explicit boundaries, if a single bucket histogram is required, please pass an empty array");
      e = e.concat(), e = e.sort(function(s, c) {
        return s - c;
      });
      var i = e.lastIndexOf(-1 / 0), u = e.indexOf(1 / 0);
      return u === -1 && (u = void 0), o._boundaries = e.slice(i + 1, u), o;
    }
    return t.prototype.createAggregator = function(e) {
      return new Re(this._boundaries, this._recordMinMax);
    }, t;
  })(S)
), Zn = (
  /** @class */
  (function(r) {
    P(t, r);
    function t(e, n) {
      e === void 0 && (e = 160), n === void 0 && (n = !0);
      var o = r.call(this) || this;
      return o._maxSize = e, o._recordMinMax = n, o;
    }
    return t.prototype.createAggregator = function(e) {
      return new Fn(this._maxSize, this._recordMinMax);
    }, t;
  })(S)
), Qn = (
  /** @class */
  (function(r) {
    P(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype._resolve = function(e) {
      switch (e.type) {
        case h.COUNTER:
        case h.UP_DOWN_COUNTER:
        case h.OBSERVABLE_COUNTER:
        case h.OBSERVABLE_UP_DOWN_COUNTER:
          return Ce;
        case h.GAUGE:
        case h.OBSERVABLE_GAUGE:
          return Ue;
        case h.HISTOGRAM:
          return e.advice.explicitBucketBoundaries ? new Jn(e.advice.explicitBucketBoundaries) : Be;
      }
      return d.warn("Unable to recognize instrument type: " + e.type), Pe;
    }, t.prototype.createAggregator = function(e) {
      return this._resolve(e).createAggregator(e);
    }, t;
  })(S)
), Pe = new Yn(), Ce = new Wn(), Ue = new Kn(), Be = new qn(), ti = new Zn(), ei = new Qn(), et;
(function(r) {
  r[r.DELTA = 0] = "DELTA", r[r.CUMULATIVE = 1] = "CUMULATIVE", r[r.LOWMEMORY = 2] = "LOWMEMORY";
})(et || (et = {}));
var ri = (
  /** @class */
  (function() {
    function r(t) {
      this._delegate = t;
    }
    return r.prototype.export = function(t, e) {
      this._delegate.export(t, e);
    }, r.prototype.forceFlush = function() {
      return this._delegate.forceFlush();
    }, r.prototype.shutdown = function() {
      return this._delegate.shutdown();
    }, r;
  })()
), ni = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), te = (
  /** @class */
  (function(r) {
    ni(t, r);
    function t(e, n, o) {
      var i = r.call(this, e) || this;
      return i.name = "OTLPExporterError", i.data = o, i.code = n, i;
    }
    return t;
  })(Error)
);
function ii(r) {
  if (!Number.isNaN(r) && Number.isFinite(r) && r > 0)
    return r;
  throw new Error("Configuration: timeoutMillis is invalid, expected number greater than 0 (actual: '" + r + "')");
}
function oi(r) {
  if (r != null)
    return function() {
      return r;
    };
}
function ai(r, t, e) {
  var n, o, i, u, s, c;
  return {
    timeoutMillis: ii((o = (n = r.timeoutMillis) !== null && n !== void 0 ? n : t.timeoutMillis) !== null && o !== void 0 ? o : e.timeoutMillis),
    concurrencyLimit: (u = (i = r.concurrencyLimit) !== null && i !== void 0 ? i : t.concurrencyLimit) !== null && u !== void 0 ? u : e.concurrencyLimit,
    compression: (c = (s = r.compression) !== null && s !== void 0 ? s : t.compression) !== null && c !== void 0 ? c : e.compression
  };
}
function ui() {
  return {
    timeoutMillis: 1e4,
    concurrencyLimit: 30,
    compression: "none"
  };
}
var si = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, ci = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, li = (
  /** @class */
  (function() {
    function r(t) {
      this._sendingPromises = [], this._concurrencyLimit = t;
    }
    return r.prototype.pushPromise = function(t) {
      var e = this;
      if (this.hasReachedLimit())
        throw new Error("Concurrency Limit reached");
      this._sendingPromises.push(t);
      var n = function() {
        var o = e._sendingPromises.indexOf(t);
        e._sendingPromises.splice(o, 1);
      };
      t.then(n, n);
    }, r.prototype.hasReachedLimit = function() {
      return this._sendingPromises.length >= this._concurrencyLimit;
    }, r.prototype.awaitAll = function() {
      return si(this, void 0, void 0, function() {
        return ci(this, function(t) {
          switch (t.label) {
            case 0:
              return [4, Promise.all(this._sendingPromises)];
            case 1:
              return t.sent(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, r;
  })()
);
function fi(r) {
  return new li(r.concurrencyLimit);
}
function hi(r) {
  return Object.prototype.hasOwnProperty.call(r, "partialSuccess");
}
function di() {
  return {
    handleResponse: function(r) {
      r == null || !hi(r) || r.partialSuccess == null || Object.keys(r.partialSuccess).length === 0 || d.warn("Received Partial Success response:", JSON.stringify(r.partialSuccess));
    }
  };
}
var _i = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, pi = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, vi = (
  /** @class */
  (function() {
    function r(t, e, n, o, i) {
      this._transport = t, this._serializer = e, this._responseHandler = n, this._promiseQueue = o, this._timeout = i, this._diagLogger = d.createComponentLogger({
        namespace: "OTLPExportDelegate"
      });
    }
    return r.prototype.export = function(t, e) {
      var n = this;
      if (this._diagLogger.debug("items to be sent", t), this._promiseQueue.hasReachedLimit()) {
        e({
          code: g.FAILED,
          error: new Error("Concurrent export limit reached")
        });
        return;
      }
      var o = this._serializer.serializeRequest(t);
      if (o == null) {
        e({
          code: g.FAILED,
          error: new Error("Nothing to send")
        });
        return;
      }
      this._promiseQueue.pushPromise(this._transport.send(o, this._timeout).then(function(i) {
        if (i.status === "success") {
          if (i.data != null)
            try {
              n._responseHandler.handleResponse(n._serializer.deserializeResponse(i.data));
            } catch (u) {
              n._diagLogger.warn("Export succeeded but could not deserialize response - is the response specification compliant?", u, i.data);
            }
          e({
            code: g.SUCCESS
          });
          return;
        } else if (i.status === "failure" && i.error) {
          e({
            code: g.FAILED,
            error: i.error
          });
          return;
        } else i.status === "retryable" ? e({
          code: g.FAILED,
          error: new te("Export failed with retryable status")
        }) : e({
          code: g.FAILED,
          error: new te("Export failed with unknown error")
        });
      }, function(i) {
        return e({
          code: g.FAILED,
          error: i
        });
      }));
    }, r.prototype.forceFlush = function() {
      return this._promiseQueue.awaitAll();
    }, r.prototype.shutdown = function() {
      return _i(this, void 0, void 0, function() {
        return pi(this, function(t) {
          switch (t.label) {
            case 0:
              return this._diagLogger.debug("shutdown started"), [4, this.forceFlush()];
            case 1:
              return t.sent(), this._transport.shutdown(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, r;
  })()
);
function yi(r, t) {
  return new vi(r.transport, r.serializer, di(), r.promiseHandler, t.timeout);
}
function Ge(r, t, e) {
  return yi({
    transport: e,
    serializer: t,
    promiseHandler: fi(r)
  }, { timeout: r.timeoutMillis });
}
var mi = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), Ut = function() {
  return E.CUMULATIVE;
}, ke = function(r) {
  switch (r) {
    case h.COUNTER:
    case h.OBSERVABLE_COUNTER:
    case h.GAUGE:
    case h.HISTOGRAM:
    case h.OBSERVABLE_GAUGE:
      return E.DELTA;
    case h.UP_DOWN_COUNTER:
    case h.OBSERVABLE_UP_DOWN_COUNTER:
      return E.CUMULATIVE;
  }
}, De = function(r) {
  switch (r) {
    case h.COUNTER:
    case h.HISTOGRAM:
      return E.DELTA;
    case h.GAUGE:
    case h.UP_DOWN_COUNTER:
    case h.OBSERVABLE_UP_DOWN_COUNTER:
    case h.OBSERVABLE_COUNTER:
    case h.OBSERVABLE_GAUGE:
      return E.CUMULATIVE;
  }
};
function gi() {
  var r = cn(), t = r.OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE.trim().toLowerCase();
  return t === "cumulative" ? Ut : t === "delta" ? ke : t === "lowmemory" ? De : (d.warn("OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE is set to '" + r.OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE + "', but only 'cumulative' and 'delta' are allowed. Using default ('cumulative') instead."), Ut);
}
function Ei(r) {
  return r != null ? r === et.DELTA ? ke : r === et.LOWMEMORY ? De : Ut : gi();
}
function Ti(r) {
  return r?.aggregationPreference ? r.aggregationPreference : function(t) {
    return S.Default();
  };
}
var wi = (
  /** @class */
  (function(r) {
    mi(t, r);
    function t(e, n) {
      var o = r.call(this, e) || this;
      return o._aggregationSelector = Ti(n), o._aggregationTemporalitySelector = Ei(n?.temporalityPreference), o;
    }
    return t.prototype.selectAggregation = function(e) {
      return this._aggregationSelector(e);
    }, t.prototype.selectAggregationTemporality = function(e) {
      return this._aggregationTemporalitySelector(e);
    }, t;
  })(ri)
);
function Ve(r) {
  var t = BigInt(1e9);
  return BigInt(r[0]) * t + BigInt(r[1]);
}
function Oi(r) {
  var t = Number(BigInt.asUintN(32, r)), e = Number(BigInt.asUintN(32, r >> BigInt(32)));
  return { low: t, high: e };
}
function He(r) {
  var t = Ve(r);
  return Oi(t);
}
function Si(r) {
  var t = Ve(r);
  return t.toString();
}
var bi = typeof BigInt < "u" ? Si : Sn;
function ee(r) {
  return r;
}
function $e(r) {
  if (r !== void 0)
    return Ht(r);
}
var Ai = {
  encodeHrTime: He,
  encodeSpanContext: Ht,
  encodeOptionalSpanContext: $e
};
function Mi(r) {
  var t, e;
  if (r === void 0)
    return Ai;
  var n = (t = r.useLongBits) !== null && t !== void 0 ? t : !0, o = (e = r.useHex) !== null && e !== void 0 ? e : !1;
  return {
    encodeHrTime: n ? He : bi,
    encodeSpanContext: o ? ee : Ht,
    encodeOptionalSpanContext: o ? ee : $e
  };
}
var Ri = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
};
function Ni(r) {
  return {
    name: r.name,
    version: r.version
  };
}
function it(r) {
  return Object.keys(r).map(function(t) {
    return Fe(t, r[t]);
  });
}
function Fe(r, t) {
  return {
    key: r,
    value: je(t)
  };
}
function je(r) {
  var t = typeof r;
  return t === "string" ? { stringValue: r } : t === "number" ? Number.isInteger(r) ? { intValue: r } : { doubleValue: r } : t === "boolean" ? { boolValue: r } : r instanceof Uint8Array ? { bytesValue: r } : Array.isArray(r) ? { arrayValue: { values: r.map(je) } } : t === "object" && r != null ? {
    kvlistValue: {
      values: Object.entries(r).map(function(e) {
        var n = Ri(e, 2), o = n[0], i = n[1];
        return Fe(o, i);
      })
    }
  } : {};
}
function Ii(r) {
  return {
    attributes: it(r.attributes),
    droppedAttributesCount: 0
  };
}
function xi(r, t) {
  var e = Mi(t);
  return {
    resource: Ii(r.resource),
    schemaUrl: void 0,
    scopeMetrics: Li(r.scopeMetrics, e)
  };
}
function Li(r, t) {
  return Array.from(r.map(function(e) {
    return {
      scope: Ni(e.scope),
      metrics: e.metrics.map(function(n) {
        return Pi(n, t);
      }),
      schemaUrl: e.scope.schemaUrl
    };
  }));
}
function Pi(r, t) {
  var e = {
    name: r.descriptor.name,
    description: r.descriptor.description,
    unit: r.descriptor.unit
  }, n = Gi(r.aggregationTemporality);
  switch (r.dataPointType) {
    case y.SUM:
      e.sum = {
        aggregationTemporality: n,
        isMonotonic: r.isMonotonic,
        dataPoints: re(r, t)
      };
      break;
    case y.GAUGE:
      e.gauge = {
        dataPoints: re(r, t)
      };
      break;
    case y.HISTOGRAM:
      e.histogram = {
        aggregationTemporality: n,
        dataPoints: Ui(r, t)
      };
      break;
    case y.EXPONENTIAL_HISTOGRAM:
      e.exponentialHistogram = {
        aggregationTemporality: n,
        dataPoints: Bi(r, t)
      };
      break;
  }
  return e;
}
function Ci(r, t, e) {
  var n = {
    attributes: it(r.attributes),
    startTimeUnixNano: e.encodeHrTime(r.startTime),
    timeUnixNano: e.encodeHrTime(r.endTime)
  };
  switch (t) {
    case O.INT:
      n.asInt = r.value;
      break;
    case O.DOUBLE:
      n.asDouble = r.value;
      break;
  }
  return n;
}
function re(r, t) {
  return r.dataPoints.map(function(e) {
    return Ci(e, r.descriptor.valueType, t);
  });
}
function Ui(r, t) {
  return r.dataPoints.map(function(e) {
    var n = e.value;
    return {
      attributes: it(e.attributes),
      bucketCounts: n.buckets.counts,
      explicitBounds: n.buckets.boundaries,
      count: n.count,
      sum: n.sum,
      min: n.min,
      max: n.max,
      startTimeUnixNano: t.encodeHrTime(e.startTime),
      timeUnixNano: t.encodeHrTime(e.endTime)
    };
  });
}
function Bi(r, t) {
  return r.dataPoints.map(function(e) {
    var n = e.value;
    return {
      attributes: it(e.attributes),
      count: n.count,
      min: n.min,
      max: n.max,
      sum: n.sum,
      positive: {
        offset: n.positive.offset,
        bucketCounts: n.positive.bucketCounts
      },
      negative: {
        offset: n.negative.offset,
        bucketCounts: n.negative.bucketCounts
      },
      scale: n.scale,
      zeroCount: n.zeroCount,
      startTimeUnixNano: t.encodeHrTime(e.startTime),
      timeUnixNano: t.encodeHrTime(e.endTime)
    };
  });
}
function Gi(r) {
  switch (r) {
    case E.DELTA:
      return 1;
    case E.CUMULATIVE:
      return 2;
  }
}
function ki(r, t) {
  return {
    resourceMetrics: r.map(function(e) {
      return xi(e, t);
    })
  };
}
var Di = {
  serializeRequest: function(r) {
    var t = ki([r], {
      useLongBits: !1
    }), e = new TextEncoder();
    return e.encode(JSON.stringify(t));
  },
  deserializeResponse: function(r) {
    var t = new TextDecoder();
    return JSON.parse(t.decode(r));
  }
}, Vi = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, Hi = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, $i = 5, Fi = 1e3, ji = 5e3, Xi = 1.5, ne = 0.2;
function zi() {
  return Math.random() * (2 * ne) - ne;
}
var Yi = (
  /** @class */
  (function() {
    function r(t) {
      this._transport = t;
    }
    return r.prototype.retry = function(t, e, n) {
      var o = this;
      return new Promise(function(i, u) {
        setTimeout(function() {
          o._transport.send(t, e).then(i, u);
        }, n);
      });
    }, r.prototype.send = function(t, e) {
      var n;
      return Vi(this, void 0, void 0, function() {
        var o, i, u, s, c, a, l;
        return Hi(this, function(f) {
          switch (f.label) {
            case 0:
              return o = Date.now() + e, [4, this._transport.send(t, e)];
            case 1:
              i = f.sent(), u = $i, s = Fi, f.label = 2;
            case 2:
              return i.status === "retryable" && u > 0 ? (u--, c = Math.max(Math.min(s, ji) + zi(), 0), s = s * Xi, a = (n = i.retryInMillis) !== null && n !== void 0 ? n : c, l = o - Date.now(), a > l ? [2, i] : [4, this.retry(t, l, a)]) : [3, 4];
            case 3:
              return i = f.sent(), [3, 2];
            case 4:
              return [2, i];
          }
        });
      });
    }, r.prototype.shutdown = function() {
      return this._transport.shutdown();
    }, r;
  })()
);
function Xe(r) {
  return new Yi(r.transport);
}
function Wi(r) {
  var t = [429, 502, 503, 504];
  return t.includes(r);
}
function Ki(r) {
  if (r != null) {
    var t = Number.parseInt(r, 10);
    if (Number.isInteger(t))
      return t > 0 ? t * 1e3 : -1;
    var e = new Date(r).getTime() - Date.now();
    return e >= 0 ? e : 0;
  }
}
var qi = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, Ji = (
  /** @class */
  (function() {
    function r(t) {
      this._parameters = t;
    }
    return r.prototype.send = function(t, e) {
      var n = this;
      return new Promise(function(o) {
        var i = new XMLHttpRequest();
        i.timeout = e, i.open("POST", n._parameters.url);
        var u = n._parameters.headers();
        Object.entries(u).forEach(function(s) {
          var c = qi(s, 2), a = c[0], l = c[1];
          i.setRequestHeader(a, l);
        }), i.ontimeout = function(s) {
          o({
            status: "failure",
            error: new Error("XHR request timed out")
          });
        }, i.onreadystatechange = function() {
          i.status >= 200 && i.status <= 299 ? (d.debug("XHR success"), o({
            status: "success"
          })) : i.status && Wi(i.status) ? o({
            status: "retryable",
            retryInMillis: Ki(i.getResponseHeader("Retry-After"))
          }) : i.status !== 0 && o({
            status: "failure",
            error: new Error("XHR request failed with non-retryable status")
          });
        }, i.onabort = function() {
          o({
            status: "failure",
            error: new Error("XHR request aborted")
          });
        }, i.onerror = function() {
          o({
            status: "failure",
            error: new Error("XHR request errored")
          });
        }, i.send(t);
      });
    }, r.prototype.shutdown = function() {
    }, r;
  })()
);
function Zi(r) {
  return new Ji(r);
}
var Qi = (
  /** @class */
  (function() {
    function r(t) {
      this._params = t;
    }
    return r.prototype.send = function(t) {
      var e = this;
      return new Promise(function(n) {
        navigator.sendBeacon(e._params.url, new Blob([t], { type: e._params.blobType })) ? (d.debug("SendBeacon success"), n({
          status: "success"
        })) : n({
          status: "failure",
          error: new Error("SendBeacon failed")
        });
      });
    }, r.prototype.shutdown = function() {
    }, r;
  })()
);
function to(r) {
  return new Qi(r);
}
function eo(r, t) {
  return Ge(r, t, Xe({
    transport: Zi(r)
  }));
}
function ro(r, t) {
  return Ge(r, t, Xe({
    transport: to({
      url: r.url,
      blobType: r.headers()["Content-Type"]
    })
  }));
}
var no = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
};
function io(r) {
  return function() {
    var t, e = {};
    return Object.entries((t = r?.()) !== null && t !== void 0 ? t : {}).forEach(function(n) {
      var o = no(n, 2), i = o[0], u = o[1];
      typeof u < "u" ? e[i] = String(u) : d.warn('Header "' + i + '" has invalid value (' + u + ") and will be ignored");
    }), e;
  };
}
var I = function() {
  return I = Object.assign || function(r) {
    for (var t, e = 1, n = arguments.length; e < n; e++) {
      t = arguments[e];
      for (var o in t) Object.prototype.hasOwnProperty.call(t, o) && (r[o] = t[o]);
    }
    return r;
  }, I.apply(this, arguments);
};
function oo(r, t, e) {
  var n = I({}, e()), o = {};
  return function() {
    return t != null && Object.assign(o, t()), r != null && Object.assign(o, r()), Object.assign(o, n);
  };
}
function ao(r) {
  if (r != null)
    try {
      return new URL(r), r;
    } catch {
      throw new Error("Configuration: Could not parse user-provided export URL: '" + r + "'");
    }
}
function uo(r, t, e) {
  var n, o, i, u;
  return I(I({}, ai(r, t, e)), { headers: oo(io(r.headers), t.headers, e.headers), url: (o = (n = ao(r.url)) !== null && n !== void 0 ? n : t.url) !== null && o !== void 0 ? o : e.url, agentOptions: (u = (i = r.agentOptions) !== null && i !== void 0 ? i : t.agentOptions) !== null && u !== void 0 ? u : e.agentOptions });
}
function so(r, t) {
  return I(I({}, ui()), { headers: function() {
    return r;
  }, url: "http://localhost:4318/" + t, agentOptions: { keepAlive: !0 } });
}
function co(r, t, e) {
  return uo(
    {
      url: r.url,
      timeoutMillis: r.timeoutMillis,
      headers: oi(r.headers),
      concurrencyLimit: r.concurrencyLimit
    },
    {},
    // no fallback for browser case
    so(e, t)
  );
}
function lo(r, t, e, n) {
  var o = !!r.headers || typeof navigator.sendBeacon != "function", i = co(r, e, n);
  return o ? eo(i, t) : ro(i, t);
}
var fo = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), ho = (
  /** @class */
  (function(r) {
    fo(t, r);
    function t(e) {
      return r.call(this, lo(e ?? {}, Di, "v1/metrics", { "Content-Type": "application/json" })) || this;
    }
    return t;
  })(wi)
), rt;
(function(r) {
  r[r.DELTA = 0] = "DELTA", r[r.CUMULATIVE = 1] = "CUMULATIVE";
})(rt || (rt = {}));
var G;
(function(r) {
  r[r.HISTOGRAM = 0] = "HISTOGRAM", r[r.EXPONENTIAL_HISTOGRAM = 1] = "EXPONENTIAL_HISTOGRAM", r[r.GAUGE = 2] = "GAUGE", r[r.SUM = 3] = "SUM";
})(G || (G = {}));
var _o = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), ie = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, oe = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, po = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, vo = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, yo = function(r) {
  var t = typeof Symbol == "function" && Symbol.iterator, e = t && r[t], n = 0;
  if (e) return e.call(r);
  if (r && typeof r.length == "number") return {
    next: function() {
      return r && n >= r.length && (r = void 0), { value: r && r[n++], done: !r };
    }
  };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
function mo(r) {
  return r != null;
}
function ze(r) {
  var t = Object.keys(r);
  return t.length === 0 ? "" : (t = t.sort(), JSON.stringify(t.map(function(e) {
    return [e, r[e]];
  })));
}
function go(r) {
  var t, e;
  return r.name + ":" + ((t = r.version) !== null && t !== void 0 ? t : "") + ":" + ((e = r.schemaUrl) !== null && e !== void 0 ? e : "");
}
var Ye = (
  /** @class */
  (function(r) {
    _o(t, r);
    function t(e) {
      var n = r.call(this, e) || this;
      return Object.setPrototypeOf(n, t.prototype), n;
    }
    return t;
  })(Error)
);
function j(r, t) {
  var e, n = new Promise(function(i, u) {
    e = setTimeout(function() {
      u(new Ye("Operation timed out."));
    }, t);
  });
  return Promise.race([r, n]).then(function(o) {
    return clearTimeout(e), o;
  }, function(o) {
    throw clearTimeout(e), o;
  });
}
function Eo(r) {
  return ie(this, void 0, void 0, function() {
    var t = this;
    return oe(this, function(e) {
      return [2, Promise.all(r.map(function(n) {
        return ie(t, void 0, void 0, function() {
          var o, i;
          return oe(this, function(u) {
            switch (u.label) {
              case 0:
                return u.trys.push([0, 2, , 3]), [4, n];
              case 1:
                return o = u.sent(), [2, {
                  status: "fulfilled",
                  value: o
                }];
              case 2:
                return i = u.sent(), [2, {
                  status: "rejected",
                  reason: i
                }];
              case 3:
                return [
                  2
                  /*return*/
                ];
            }
          });
        });
      }))];
    });
  });
}
function To(r) {
  return r.status === "rejected";
}
function ae(r, t) {
  var e = [];
  return r.forEach(function(n) {
    e.push.apply(e, vo([], po(t(n)), !1));
  }), e;
}
function wo(r, t) {
  var e, n;
  if (r.size !== t.size)
    return !1;
  try {
    for (var o = yo(r), i = o.next(); !i.done; i = o.next()) {
      var u = i.value;
      if (!t.has(u))
        return !1;
    }
  } catch (s) {
    e = { error: s };
  } finally {
    try {
      i && !i.done && (n = o.return) && n.call(o);
    } finally {
      if (e) throw e.error;
    }
  }
  return !0;
}
function Oo(r, t) {
  for (var e = 0, n = r.length - 1, o = r.length; n >= e; ) {
    var i = e + Math.trunc((n - e) / 2);
    r[i] < t ? e = i + 1 : (o = i, n = i - 1);
  }
  return o;
}
function So(r, t) {
  return r.toLowerCase() === t.toLowerCase();
}
var x;
(function(r) {
  r[r.DROP = 0] = "DROP", r[r.SUM = 1] = "SUM", r[r.LAST_VALUE = 2] = "LAST_VALUE", r[r.HISTOGRAM = 3] = "HISTOGRAM", r[r.EXPONENTIAL_HISTOGRAM = 4] = "EXPONENTIAL_HISTOGRAM";
})(x || (x = {}));
var bo = (
  /** @class */
  (function() {
    function r() {
      this.kind = x.DROP;
    }
    return r.prototype.createAccumulation = function() {
    }, r.prototype.merge = function(t, e) {
    }, r.prototype.diff = function(t, e) {
    }, r.prototype.toMetricData = function(t, e, n, o) {
    }, r;
  })()
), _;
(function(r) {
  r.COUNTER = "COUNTER", r.GAUGE = "GAUGE", r.HISTOGRAM = "HISTOGRAM", r.UP_DOWN_COUNTER = "UP_DOWN_COUNTER", r.OBSERVABLE_COUNTER = "OBSERVABLE_COUNTER", r.OBSERVABLE_GAUGE = "OBSERVABLE_GAUGE", r.OBSERVABLE_UP_DOWN_COUNTER = "OBSERVABLE_UP_DOWN_COUNTER";
})(_ || (_ = {}));
function T(r, t, e) {
  var n, o, i, u;
  return No(r) || d.warn('Invalid metric name: "' + r + '". The metric name should be a ASCII string with a length no greater than 255 characters.'), {
    name: r,
    type: t,
    description: (n = e?.description) !== null && n !== void 0 ? n : "",
    unit: (o = e?.unit) !== null && o !== void 0 ? o : "",
    valueType: (i = e?.valueType) !== null && i !== void 0 ? i : O.DOUBLE,
    advice: (u = e?.advice) !== null && u !== void 0 ? u : {}
  };
}
function Ao(r, t) {
  var e, n;
  return {
    name: (e = r.name) !== null && e !== void 0 ? e : t.name,
    description: (n = r.description) !== null && n !== void 0 ? n : t.description,
    type: t.type,
    unit: t.unit,
    valueType: t.valueType,
    advice: t.advice
  };
}
function Mo(r, t) {
  return So(r.name, t.name) && r.unit === t.unit && r.type === t.type && r.valueType === t.valueType;
}
var Ro = /^[a-z][a-z0-9_.\-/]{0,254}$/i;
function No(r) {
  return r.match(Ro) != null;
}
var Io = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
};
function xo(r) {
  var t = r.map(function() {
    return 0;
  });
  return t.push(0), {
    buckets: {
      boundaries: r,
      counts: t
    },
    sum: 0,
    count: 0,
    hasMinMax: !1,
    min: 1 / 0,
    max: -1 / 0
  };
}
var pt = (
  /** @class */
  (function() {
    function r(t, e, n, o) {
      n === void 0 && (n = !0), o === void 0 && (o = xo(e)), this.startTime = t, this._boundaries = e, this._recordMinMax = n, this._current = o;
    }
    return r.prototype.record = function(t) {
      if (!Number.isNaN(t)) {
        this._current.count += 1, this._current.sum += t, this._recordMinMax && (this._current.min = Math.min(t, this._current.min), this._current.max = Math.max(t, this._current.max), this._current.hasMinMax = !0);
        var e = Oo(this._boundaries, t);
        this._current.buckets.counts[e] += 1;
      }
    }, r.prototype.setStartTime = function(t) {
      this.startTime = t;
    }, r.prototype.toPointValue = function() {
      return this._current;
    }, r;
  })()
), We = (
  /** @class */
  (function() {
    function r(t, e) {
      this._boundaries = t, this._recordMinMax = e, this.kind = x.HISTOGRAM;
    }
    return r.prototype.createAccumulation = function(t) {
      return new pt(t, this._boundaries, this._recordMinMax);
    }, r.prototype.merge = function(t, e) {
      for (var n = t.toPointValue(), o = e.toPointValue(), i = n.buckets.counts, u = o.buckets.counts, s = new Array(i.length), c = 0; c < i.length; c++)
        s[c] = i[c] + u[c];
      var a = 1 / 0, l = -1 / 0;
      return this._recordMinMax && (n.hasMinMax && o.hasMinMax ? (a = Math.min(n.min, o.min), l = Math.max(n.max, o.max)) : n.hasMinMax ? (a = n.min, l = n.max) : o.hasMinMax && (a = o.min, l = o.max)), new pt(t.startTime, n.buckets.boundaries, this._recordMinMax, {
        buckets: {
          boundaries: n.buckets.boundaries,
          counts: s
        },
        count: n.count + o.count,
        sum: n.sum + o.sum,
        hasMinMax: this._recordMinMax && (n.hasMinMax || o.hasMinMax),
        min: a,
        max: l
      });
    }, r.prototype.diff = function(t, e) {
      for (var n = t.toPointValue(), o = e.toPointValue(), i = n.buckets.counts, u = o.buckets.counts, s = new Array(i.length), c = 0; c < i.length; c++)
        s[c] = u[c] - i[c];
      return new pt(e.startTime, n.buckets.boundaries, this._recordMinMax, {
        buckets: {
          boundaries: n.buckets.boundaries,
          counts: s
        },
        count: o.count - n.count,
        sum: o.sum - n.sum,
        hasMinMax: !1,
        min: 1 / 0,
        max: -1 / 0
      });
    }, r.prototype.toMetricData = function(t, e, n, o) {
      return {
        descriptor: t,
        aggregationTemporality: e,
        dataPointType: G.HISTOGRAM,
        dataPoints: n.map(function(i) {
          var u = Io(i, 2), s = u[0], c = u[1], a = c.toPointValue(), l = t.type === _.GAUGE || t.type === _.UP_DOWN_COUNTER || t.type === _.OBSERVABLE_GAUGE || t.type === _.OBSERVABLE_UP_DOWN_COUNTER;
          return {
            attributes: s,
            startTime: c.startTime,
            endTime: o,
            value: {
              min: a.hasMinMax ? a.min : void 0,
              max: a.hasMinMax ? a.max : void 0,
              sum: l ? void 0 : a.sum,
              buckets: a.buckets,
              count: a.count
            }
          };
        })
      };
    }, r;
  })()
), vt = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, yt = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, ue = (
  /** @class */
  (function() {
    function r(t, e, n, o) {
      t === void 0 && (t = new Lo()), e === void 0 && (e = 0), n === void 0 && (n = 0), o === void 0 && (o = 0), this.backing = t, this.indexBase = e, this.indexStart = n, this.indexEnd = o;
    }
    return Object.defineProperty(r.prototype, "offset", {
      /**
       * Offset is the bucket index of the smallest entry in the counts array
       * @returns {number}
       */
      get: function() {
        return this.indexStart;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "length", {
      /**
       * Buckets is a view into the backing array.
       * @returns {number}
       */
      get: function() {
        return this.backing.length === 0 || this.indexEnd === this.indexStart && this.at(0) === 0 ? 0 : this.indexEnd - this.indexStart + 1;
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype.counts = function() {
      var t = this;
      return Array.from({ length: this.length }, function(e, n) {
        return t.at(n);
      });
    }, r.prototype.at = function(t) {
      var e = this.indexBase - this.indexStart;
      return t < e && (t += this.backing.length), t -= e, this.backing.countAt(t);
    }, r.prototype.incrementBucket = function(t, e) {
      this.backing.increment(t, e);
    }, r.prototype.decrementBucket = function(t, e) {
      this.backing.decrement(t, e);
    }, r.prototype.trim = function() {
      for (var t = 0; t < this.length; t++)
        if (this.at(t) !== 0) {
          this.indexStart += t;
          break;
        } else if (t === this.length - 1) {
          this.indexStart = this.indexEnd = this.indexBase = 0;
          return;
        }
      for (var t = this.length - 1; t >= 0; t--)
        if (this.at(t) !== 0) {
          this.indexEnd -= this.length - t - 1;
          break;
        }
      this._rotate();
    }, r.prototype.downscale = function(t) {
      this._rotate();
      for (var e = 1 + this.indexEnd - this.indexStart, n = 1 << t, o = 0, i = 0, u = this.indexStart; u <= this.indexEnd; ) {
        var s = u % n;
        s < 0 && (s += n);
        for (var c = s; c < n && o < e; c++)
          this._relocateBucket(i, o), o++, u++;
        i++;
      }
      this.indexStart >>= t, this.indexEnd >>= t, this.indexBase = this.indexStart;
    }, r.prototype.clone = function() {
      return new r(this.backing.clone(), this.indexBase, this.indexStart, this.indexEnd);
    }, r.prototype._rotate = function() {
      var t = this.indexBase - this.indexStart;
      t !== 0 && (t > 0 ? (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, t), this.backing.reverse(t, this.backing.length)) : (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, this.backing.length + t)), this.indexBase = this.indexStart);
    }, r.prototype._relocateBucket = function(t, e) {
      t !== e && this.incrementBucket(t, this.backing.emptyBucket(e));
    }, r;
  })()
), Lo = (
  /** @class */
  (function() {
    function r(t) {
      t === void 0 && (t = [0]), this._counts = t;
    }
    return Object.defineProperty(r.prototype, "length", {
      /**
       * length returns the physical size of the backing array, which
       * is >= buckets.length()
       */
      get: function() {
        return this._counts.length;
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype.countAt = function(t) {
      return this._counts[t];
    }, r.prototype.growTo = function(t, e, n) {
      var o = new Array(t).fill(0);
      o.splice.apply(o, yt([
        n,
        this._counts.length - e
      ], vt(this._counts.slice(e)), !1)), o.splice.apply(o, yt([0, e], vt(this._counts.slice(0, e)), !1)), this._counts = o;
    }, r.prototype.reverse = function(t, e) {
      for (var n = Math.floor((t + e) / 2) - t, o = 0; o < n; o++) {
        var i = this._counts[t + o];
        this._counts[t + o] = this._counts[e - o - 1], this._counts[e - o - 1] = i;
      }
    }, r.prototype.emptyBucket = function(t) {
      var e = this._counts[t];
      return this._counts[t] = 0, e;
    }, r.prototype.increment = function(t, e) {
      this._counts[t] += e;
    }, r.prototype.decrement = function(t, e) {
      this._counts[t] >= e ? this._counts[t] -= e : this._counts[t] = 0;
    }, r.prototype.clone = function() {
      return new r(yt([], vt(this._counts), !1));
    }, r;
  })()
), Po = 52, Co = 2146435072, Uo = 1048575, Ft = 1023, Ke = -Ft + 1, qe = Ft, Bt = Math.pow(2, -1022);
function Je(r) {
  var t = new DataView(new ArrayBuffer(8));
  t.setFloat64(0, r);
  var e = t.getUint32(0), n = (e & Co) >> 20;
  return n - Ft;
}
function Ze(r) {
  var t = new DataView(new ArrayBuffer(8));
  t.setFloat64(0, r);
  var e = t.getUint32(0), n = t.getUint32(4), o = (e & Uo) * Math.pow(2, 32);
  return o + n;
}
function Gt(r, t) {
  return r === 0 || r === Number.POSITIVE_INFINITY || r === Number.NEGATIVE_INFINITY || Number.isNaN(r) ? r : r * Math.pow(2, t);
}
function Bo(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
var Go = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), X = (
  /** @class */
  (function(r) {
    Go(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  })(Error)
), ko = (
  /** @class */
  (function() {
    function r(t) {
      this._shift = -t;
    }
    return r.prototype.mapToIndex = function(t) {
      if (t < Bt)
        return this._minNormalLowerBoundaryIndex();
      var e = Je(t), n = this._rightShift(Ze(t) - 1, Po);
      return e + n >> this._shift;
    }, r.prototype.lowerBoundary = function(t) {
      var e = this._minNormalLowerBoundaryIndex();
      if (t < e)
        throw new X("underflow: " + t + " is < minimum lower boundary: " + e);
      var n = this._maxNormalLowerBoundaryIndex();
      if (t > n)
        throw new X("overflow: " + t + " is > maximum lower boundary: " + n);
      return Gt(1, t << this._shift);
    }, Object.defineProperty(r.prototype, "scale", {
      /**
       * The scale used by this mapping
       * @returns {number}
       */
      get: function() {
        return this._shift === 0 ? 0 : -this._shift;
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype._minNormalLowerBoundaryIndex = function() {
      var t = Ke >> this._shift;
      return this._shift < 2 && t--, t;
    }, r.prototype._maxNormalLowerBoundaryIndex = function() {
      return qe >> this._shift;
    }, r.prototype._rightShift = function(t, e) {
      return Math.floor(t * Math.pow(2, -e));
    }, r;
  })()
), Do = (
  /** @class */
  (function() {
    function r(t) {
      this._scale = t, this._scaleFactor = Gt(Math.LOG2E, t), this._inverseFactor = Gt(Math.LN2, -t);
    }
    return r.prototype.mapToIndex = function(t) {
      if (t <= Bt)
        return this._minNormalLowerBoundaryIndex() - 1;
      if (Ze(t) === 0) {
        var e = Je(t);
        return (e << this._scale) - 1;
      }
      var n = Math.floor(Math.log(t) * this._scaleFactor), o = this._maxNormalLowerBoundaryIndex();
      return n >= o ? o : n;
    }, r.prototype.lowerBoundary = function(t) {
      var e = this._maxNormalLowerBoundaryIndex();
      if (t >= e) {
        if (t === e)
          return 2 * Math.exp((t - (1 << this._scale)) / this._scaleFactor);
        throw new X("overflow: " + t + " is > maximum lower boundary: " + e);
      }
      var n = this._minNormalLowerBoundaryIndex();
      if (t <= n) {
        if (t === n)
          return Bt;
        if (t === n - 1)
          return Math.exp((t + (1 << this._scale)) / this._scaleFactor) / 2;
        throw new X("overflow: " + t + " is < minimum lower boundary: " + n);
      }
      return Math.exp(t * this._inverseFactor);
    }, Object.defineProperty(r.prototype, "scale", {
      /**
       * The scale used by this mapping
       * @returns {number}
       */
      get: function() {
        return this._scale;
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype._minNormalLowerBoundaryIndex = function() {
      return Ke << this._scale;
    }, r.prototype._maxNormalLowerBoundaryIndex = function() {
      return (qe + 1 << this._scale) - 1;
    }, r;
  })()
), se = -10, ce = 20, Vo = Array.from({ length: 31 }, function(r, t) {
  return t > 10 ? new Do(t - 10) : new ko(t - 10);
});
function le(r) {
  if (r > ce || r < se)
    throw new X("expected scale >= " + se + " && <= " + ce + ", got: " + r);
  return Vo[r + 10];
}
var Ho = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, W = (
  /** @class */
  (function() {
    function r(t, e) {
      this.low = t, this.high = e;
    }
    return r.combine = function(t, e) {
      return new r(Math.min(t.low, e.low), Math.max(t.high, e.high));
    }, r;
  })()
), $o = 20, Fo = 160, mt = 2, jo = (
  /** @class */
  (function() {
    function r(t, e, n, o, i, u, s, c, a, l, f) {
      t === void 0 && (t = t), e === void 0 && (e = Fo), n === void 0 && (n = !0), o === void 0 && (o = 0), i === void 0 && (i = 0), u === void 0 && (u = 0), s === void 0 && (s = Number.POSITIVE_INFINITY), c === void 0 && (c = Number.NEGATIVE_INFINITY), a === void 0 && (a = new ue()), l === void 0 && (l = new ue()), f === void 0 && (f = le($o)), this.startTime = t, this._maxSize = e, this._recordMinMax = n, this._sum = o, this._count = i, this._zeroCount = u, this._min = s, this._max = c, this._positive = a, this._negative = l, this._mapping = f, this._maxSize < mt && (d.warn("Exponential Histogram Max Size set to " + this._maxSize + ",                 changing to the minimum size of: " + mt), this._maxSize = mt);
    }
    return r.prototype.record = function(t) {
      this.updateByIncrement(t, 1);
    }, r.prototype.setStartTime = function(t) {
      this.startTime = t;
    }, r.prototype.toPointValue = function() {
      return {
        hasMinMax: this._recordMinMax,
        min: this.min,
        max: this.max,
        sum: this.sum,
        positive: {
          offset: this.positive.offset,
          bucketCounts: this.positive.counts()
        },
        negative: {
          offset: this.negative.offset,
          bucketCounts: this.negative.counts()
        },
        count: this.count,
        scale: this.scale,
        zeroCount: this.zeroCount
      };
    }, Object.defineProperty(r.prototype, "sum", {
      /**
       * @returns {Number} The sum of values recorded by this accumulation
       */
      get: function() {
        return this._sum;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "min", {
      /**
       * @returns {Number} The minimum value recorded by this accumulation
       */
      get: function() {
        return this._min;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "max", {
      /**
       * @returns {Number} The maximum value recorded by this accumulation
       */
      get: function() {
        return this._max;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "count", {
      /**
       * @returns {Number} The count of values recorded by this accumulation
       */
      get: function() {
        return this._count;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "zeroCount", {
      /**
       * @returns {Number} The number of 0 values recorded by this accumulation
       */
      get: function() {
        return this._zeroCount;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "scale", {
      /**
       * @returns {Number} The scale used by this accumulation
       */
      get: function() {
        return this._count === this._zeroCount ? 0 : this._mapping.scale;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "positive", {
      /**
       * positive holds the positive values
       * @returns {Buckets}
       */
      get: function() {
        return this._positive;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(r.prototype, "negative", {
      /**
       * negative holds the negative values by their absolute value
       * @returns {Buckets}
       */
      get: function() {
        return this._negative;
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype.updateByIncrement = function(t, e) {
      if (!Number.isNaN(t)) {
        if (t > this._max && (this._max = t), t < this._min && (this._min = t), this._count += e, t === 0) {
          this._zeroCount += e;
          return;
        }
        this._sum += t * e, t > 0 ? this._updateBuckets(this._positive, t, e) : this._updateBuckets(this._negative, -t, e);
      }
    }, r.prototype.merge = function(t) {
      this._count === 0 ? (this._min = t.min, this._max = t.max) : t.count !== 0 && (t.min < this.min && (this._min = t.min), t.max > this.max && (this._max = t.max)), this.startTime = t.startTime, this._sum += t.sum, this._count += t.count, this._zeroCount += t.zeroCount;
      var e = this._minScale(t);
      this._downscale(this.scale - e), this._mergeBuckets(this.positive, t, t.positive, e), this._mergeBuckets(this.negative, t, t.negative, e);
    }, r.prototype.diff = function(t) {
      this._min = 1 / 0, this._max = -1 / 0, this._sum -= t.sum, this._count -= t.count, this._zeroCount -= t.zeroCount;
      var e = this._minScale(t);
      this._downscale(this.scale - e), this._diffBuckets(this.positive, t, t.positive, e), this._diffBuckets(this.negative, t, t.negative, e);
    }, r.prototype.clone = function() {
      return new r(this.startTime, this._maxSize, this._recordMinMax, this._sum, this._count, this._zeroCount, this._min, this._max, this.positive.clone(), this.negative.clone(), this._mapping);
    }, r.prototype._updateBuckets = function(t, e, n) {
      var o = this._mapping.mapToIndex(e), i = !1, u = 0, s = 0;
      if (t.length === 0 ? (t.indexStart = o, t.indexEnd = t.indexStart, t.indexBase = t.indexStart) : o < t.indexStart && t.indexEnd - o >= this._maxSize ? (i = !0, s = o, u = t.indexEnd) : o > t.indexEnd && o - t.indexStart >= this._maxSize && (i = !0, s = t.indexStart, u = o), i) {
        var c = this._changeScale(u, s);
        this._downscale(c), o = this._mapping.mapToIndex(e);
      }
      this._incrementIndexBy(t, o, n);
    }, r.prototype._incrementIndexBy = function(t, e, n) {
      if (n !== 0) {
        if (t.length === 0 && (t.indexStart = t.indexEnd = t.indexBase = e), e < t.indexStart) {
          var o = t.indexEnd - e;
          o >= t.backing.length && this._grow(t, o + 1), t.indexStart = e;
        } else if (e > t.indexEnd) {
          var o = e - t.indexStart;
          o >= t.backing.length && this._grow(t, o + 1), t.indexEnd = e;
        }
        var i = e - t.indexBase;
        i < 0 && (i += t.backing.length), t.incrementBucket(i, n);
      }
    }, r.prototype._grow = function(t, e) {
      var n = t.backing.length, o = t.indexBase - t.indexStart, i = n - o, u = Bo(e);
      u > this._maxSize && (u = this._maxSize);
      var s = u - o;
      t.backing.growTo(u, i, s);
    }, r.prototype._changeScale = function(t, e) {
      for (var n = 0; t - e >= this._maxSize; )
        t >>= 1, e >>= 1, n++;
      return n;
    }, r.prototype._downscale = function(t) {
      if (t !== 0) {
        if (t < 0)
          throw new Error("impossible change of scale: " + this.scale);
        var e = this._mapping.scale - t;
        this._positive.downscale(t), this._negative.downscale(t), this._mapping = le(e);
      }
    }, r.prototype._minScale = function(t) {
      var e = Math.min(this.scale, t.scale), n = W.combine(this._highLowAtScale(this.positive, this.scale, e), this._highLowAtScale(t.positive, t.scale, e)), o = W.combine(this._highLowAtScale(this.negative, this.scale, e), this._highLowAtScale(t.negative, t.scale, e));
      return Math.min(e - this._changeScale(n.high, n.low), e - this._changeScale(o.high, o.low));
    }, r.prototype._highLowAtScale = function(t, e, n) {
      if (t.length === 0)
        return new W(0, -1);
      var o = e - n;
      return new W(t.indexStart >> o, t.indexEnd >> o);
    }, r.prototype._mergeBuckets = function(t, e, n, o) {
      for (var i = n.offset, u = e.scale - o, s = 0; s < n.length; s++)
        this._incrementIndexBy(t, i + s >> u, n.at(s));
    }, r.prototype._diffBuckets = function(t, e, n, o) {
      for (var i = n.offset, u = e.scale - o, s = 0; s < n.length; s++) {
        var c = i + s >> u, a = c - t.indexBase;
        a < 0 && (a += t.backing.length), t.decrementBucket(a, n.at(s));
      }
      t.trim();
    }, r;
  })()
), Xo = (
  /** @class */
  (function() {
    function r(t, e) {
      this._maxSize = t, this._recordMinMax = e, this.kind = x.EXPONENTIAL_HISTOGRAM;
    }
    return r.prototype.createAccumulation = function(t) {
      return new jo(t, this._maxSize, this._recordMinMax);
    }, r.prototype.merge = function(t, e) {
      var n = e.clone();
      return n.merge(t), n;
    }, r.prototype.diff = function(t, e) {
      var n = e.clone();
      return n.diff(t), n;
    }, r.prototype.toMetricData = function(t, e, n, o) {
      return {
        descriptor: t,
        aggregationTemporality: e,
        dataPointType: G.EXPONENTIAL_HISTOGRAM,
        dataPoints: n.map(function(i) {
          var u = Ho(i, 2), s = u[0], c = u[1], a = c.toPointValue(), l = t.type === _.GAUGE || t.type === _.UP_DOWN_COUNTER || t.type === _.OBSERVABLE_GAUGE || t.type === _.OBSERVABLE_UP_DOWN_COUNTER;
          return {
            attributes: s,
            startTime: c.startTime,
            endTime: o,
            value: {
              min: a.hasMinMax ? a.min : void 0,
              max: a.hasMinMax ? a.max : void 0,
              sum: l ? void 0 : a.sum,
              positive: {
                offset: a.positive.offset,
                bucketCounts: a.positive.bucketCounts
              },
              negative: {
                offset: a.negative.offset,
                bucketCounts: a.negative.bucketCounts
              },
              count: a.count,
              scale: a.scale,
              zeroCount: a.zeroCount
            }
          };
        })
      };
    }, r;
  })()
), zo = gr("OpenTelemetry SDK Context Key SUPPRESS_TRACING");
function Yo(r) {
  return r.setValue(zo, !0);
}
function Wo() {
  return function(r) {
    d.error(Ko(r));
  };
}
function Ko(r) {
  return typeof r == "string" ? r : JSON.stringify(qo(r));
}
function qo(r) {
  for (var t = {}, e = r; e !== null; )
    Object.getOwnPropertyNames(e).forEach(function(n) {
      if (!t[n]) {
        var o = e[n];
        o && (t[n] = String(o));
      }
    }), e = Object.getPrototypeOf(e);
  return t;
}
var Jo = Wo();
function fe(r) {
  try {
    Jo(r);
  } catch {
  }
}
var Zo = "1.30.1", B, gt = (B = {}, B[It] = "opentelemetry", B[pn] = "browser", B[xt] = mn, B[Lt] = Zo, B);
var Qo = 6, ta = Math.pow(10, Qo);
function jt(r) {
  var t = r / 1e3, e = Math.trunc(t), n = Math.round(r % 1e3 * ta);
  return [e, n];
}
function K(r) {
  return r[0] * 1e6 + r[1] / 1e3;
}
var kt;
(function(r) {
  r[r.SUCCESS = 0] = "SUCCESS", r[r.FAILED = 1] = "FAILED";
})(kt || (kt = {}));
function ea(r, t) {
  return new Promise(function(e) {
    Rt.with(Yo(Rt.active()), function() {
      r.export(t, function(n) {
        e(n);
      });
    });
  });
}
var ra = {
  _export: ea
}, na = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, Et = (
  /** @class */
  (function() {
    function r(t, e, n) {
      e === void 0 && (e = 0), n === void 0 && (n = [0, 0]), this.startTime = t, this._current = e, this.sampleTime = n;
    }
    return r.prototype.record = function(t) {
      this._current = t, this.sampleTime = jt(Date.now());
    }, r.prototype.setStartTime = function(t) {
      this.startTime = t;
    }, r.prototype.toPointValue = function() {
      return this._current;
    }, r;
  })()
), ia = (
  /** @class */
  (function() {
    function r() {
      this.kind = x.LAST_VALUE;
    }
    return r.prototype.createAccumulation = function(t) {
      return new Et(t);
    }, r.prototype.merge = function(t, e) {
      var n = K(e.sampleTime) >= K(t.sampleTime) ? e : t;
      return new Et(t.startTime, n.toPointValue(), n.sampleTime);
    }, r.prototype.diff = function(t, e) {
      var n = K(e.sampleTime) >= K(t.sampleTime) ? e : t;
      return new Et(e.startTime, n.toPointValue(), n.sampleTime);
    }, r.prototype.toMetricData = function(t, e, n, o) {
      return {
        descriptor: t,
        aggregationTemporality: e,
        dataPointType: G.GAUGE,
        dataPoints: n.map(function(i) {
          var u = na(i, 2), s = u[0], c = u[1];
          return {
            attributes: s,
            startTime: c.startTime,
            endTime: o,
            value: c.toPointValue()
          };
        })
      };
    }, r;
  })()
), oa = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, V = (
  /** @class */
  (function() {
    function r(t, e, n, o) {
      n === void 0 && (n = 0), o === void 0 && (o = !1), this.startTime = t, this.monotonic = e, this._current = n, this.reset = o;
    }
    return r.prototype.record = function(t) {
      this.monotonic && t < 0 || (this._current += t);
    }, r.prototype.setStartTime = function(t) {
      this.startTime = t;
    }, r.prototype.toPointValue = function() {
      return this._current;
    }, r;
  })()
), he = (
  /** @class */
  (function() {
    function r(t) {
      this.monotonic = t, this.kind = x.SUM;
    }
    return r.prototype.createAccumulation = function(t) {
      return new V(t, this.monotonic);
    }, r.prototype.merge = function(t, e) {
      var n = t.toPointValue(), o = e.toPointValue();
      return e.reset ? new V(e.startTime, this.monotonic, o, e.reset) : new V(t.startTime, this.monotonic, n + o);
    }, r.prototype.diff = function(t, e) {
      var n = t.toPointValue(), o = e.toPointValue();
      return this.monotonic && n > o ? new V(e.startTime, this.monotonic, o, !0) : new V(e.startTime, this.monotonic, o - n);
    }, r.prototype.toMetricData = function(t, e, n, o) {
      return {
        descriptor: t,
        aggregationTemporality: e,
        dataPointType: G.SUM,
        dataPoints: n.map(function(i) {
          var u = oa(i, 2), s = u[0], c = u[1];
          return {
            attributes: s,
            startTime: c.startTime,
            endTime: o,
            value: c.toPointValue()
          };
        }),
        isMonotonic: this.monotonic
      };
    }, r;
  })()
), C = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), b = (
  /** @class */
  (function() {
    function r() {
    }
    return r.Drop = function() {
      return Qe;
    }, r.Sum = function() {
      return tr;
    }, r.LastValue = function() {
      return er;
    }, r.Histogram = function() {
      return rr;
    }, r.ExponentialHistogram = function() {
      return da;
    }, r.Default = function() {
      return _a;
    }, r;
  })()
), aa = (
  /** @class */
  (function(r) {
    C(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.createAggregator = function(e) {
      return t.DEFAULT_INSTANCE;
    }, t.DEFAULT_INSTANCE = new bo(), t;
  })(b)
), ua = (
  /** @class */
  (function(r) {
    C(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.createAggregator = function(e) {
      switch (e.type) {
        case _.COUNTER:
        case _.OBSERVABLE_COUNTER:
        case _.HISTOGRAM:
          return t.MONOTONIC_INSTANCE;
        default:
          return t.NON_MONOTONIC_INSTANCE;
      }
    }, t.MONOTONIC_INSTANCE = new he(!0), t.NON_MONOTONIC_INSTANCE = new he(!1), t;
  })(b)
), sa = (
  /** @class */
  (function(r) {
    C(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.createAggregator = function(e) {
      return t.DEFAULT_INSTANCE;
    }, t.DEFAULT_INSTANCE = new ia(), t;
  })(b)
), ca = (
  /** @class */
  (function(r) {
    C(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.createAggregator = function(e) {
      return t.DEFAULT_INSTANCE;
    }, t.DEFAULT_INSTANCE = new We([0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4], !0), t;
  })(b)
), la = (
  /** @class */
  (function(r) {
    C(t, r);
    function t(e, n) {
      n === void 0 && (n = !0);
      var o = r.call(this) || this;
      if (o._recordMinMax = n, e == null)
        throw new Error("ExplicitBucketHistogramAggregation should be created with explicit boundaries, if a single bucket histogram is required, please pass an empty array");
      e = e.concat(), e = e.sort(function(s, c) {
        return s - c;
      });
      var i = e.lastIndexOf(-1 / 0), u = e.indexOf(1 / 0);
      return u === -1 && (u = void 0), o._boundaries = e.slice(i + 1, u), o;
    }
    return t.prototype.createAggregator = function(e) {
      return new We(this._boundaries, this._recordMinMax);
    }, t;
  })(b)
), fa = (
  /** @class */
  (function(r) {
    C(t, r);
    function t(e, n) {
      e === void 0 && (e = 160), n === void 0 && (n = !0);
      var o = r.call(this) || this;
      return o._maxSize = e, o._recordMinMax = n, o;
    }
    return t.prototype.createAggregator = function(e) {
      return new Xo(this._maxSize, this._recordMinMax);
    }, t;
  })(b)
), ha = (
  /** @class */
  (function(r) {
    C(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype._resolve = function(e) {
      switch (e.type) {
        case _.COUNTER:
        case _.UP_DOWN_COUNTER:
        case _.OBSERVABLE_COUNTER:
        case _.OBSERVABLE_UP_DOWN_COUNTER:
          return tr;
        case _.GAUGE:
        case _.OBSERVABLE_GAUGE:
          return er;
        case _.HISTOGRAM:
          return e.advice.explicitBucketBoundaries ? new la(e.advice.explicitBucketBoundaries) : rr;
      }
      return d.warn("Unable to recognize instrument type: " + e.type), Qe;
    }, t.prototype.createAggregator = function(e) {
      return this._resolve(e).createAggregator(e);
    }, t;
  })(b)
), Qe = new aa(), tr = new ua(), er = new sa(), rr = new ca(), da = new fa(), _a = new ha(), pa = function(r) {
  return b.Default();
}, va = function(r) {
  return rt.CUMULATIVE;
}, Tt = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, wt = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, de = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, ya = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, ma = (
  /** @class */
  (function() {
    function r(t) {
      var e, n, o;
      this._shutdown = !1, this._aggregationSelector = (e = t?.aggregationSelector) !== null && e !== void 0 ? e : pa, this._aggregationTemporalitySelector = (n = t?.aggregationTemporalitySelector) !== null && n !== void 0 ? n : va, this._metricProducers = (o = t?.metricProducers) !== null && o !== void 0 ? o : [], this._cardinalitySelector = t?.cardinalitySelector;
    }
    return r.prototype.setMetricProducer = function(t) {
      if (this._sdkMetricProducer)
        throw new Error("MetricReader can not be bound to a MeterProvider again.");
      this._sdkMetricProducer = t, this.onInitialized();
    }, r.prototype.selectAggregation = function(t) {
      return this._aggregationSelector(t);
    }, r.prototype.selectAggregationTemporality = function(t) {
      return this._aggregationTemporalitySelector(t);
    }, r.prototype.selectCardinalityLimit = function(t) {
      return this._cardinalitySelector ? this._cardinalitySelector(t) : 2e3;
    }, r.prototype.onInitialized = function() {
    }, r.prototype.collect = function(t) {
      return Tt(this, void 0, void 0, function() {
        var e, n, o, i, u, s;
        return wt(this, function(c) {
          switch (c.label) {
            case 0:
              if (this._sdkMetricProducer === void 0)
                throw new Error("MetricReader is not bound to a MetricProducer");
              if (this._shutdown)
                throw new Error("MetricReader is shutdown");
              return [4, Promise.all(ya([
                this._sdkMetricProducer.collect({
                  timeoutMillis: t?.timeoutMillis
                })
              ], de(this._metricProducers.map(function(a) {
                return a.collect({
                  timeoutMillis: t?.timeoutMillis
                });
              })), !1))];
            case 1:
              return e = de.apply(void 0, [c.sent()]), n = e[0], o = e.slice(1), i = n.errors.concat(ae(o, function(a) {
                return a.errors;
              })), u = n.resourceMetrics.resource, s = n.resourceMetrics.scopeMetrics.concat(ae(o, function(a) {
                return a.resourceMetrics.scopeMetrics;
              })), [2, {
                resourceMetrics: {
                  resource: u,
                  scopeMetrics: s
                },
                errors: i
              }];
          }
        });
      });
    }, r.prototype.shutdown = function(t) {
      return Tt(this, void 0, void 0, function() {
        return wt(this, function(e) {
          switch (e.label) {
            case 0:
              return this._shutdown ? (d.error("Cannot call shutdown twice."), [
                2
                /*return*/
              ]) : t?.timeoutMillis != null ? [3, 2] : [4, this.onShutdown()];
            case 1:
              return e.sent(), [3, 4];
            case 2:
              return [4, j(this.onShutdown(), t.timeoutMillis)];
            case 3:
              e.sent(), e.label = 4;
            case 4:
              return this._shutdown = !0, [
                2
                /*return*/
              ];
          }
        });
      });
    }, r.prototype.forceFlush = function(t) {
      return Tt(this, void 0, void 0, function() {
        return wt(this, function(e) {
          switch (e.label) {
            case 0:
              return this._shutdown ? (d.warn("Cannot forceFlush on already shutdown MetricReader."), [
                2
                /*return*/
              ]) : t?.timeoutMillis != null ? [3, 2] : [4, this.onForceFlush()];
            case 1:
              return e.sent(), [
                2
                /*return*/
              ];
            case 2:
              return [4, j(this.onForceFlush(), t.timeoutMillis)];
            case 3:
              return e.sent(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, r;
  })()
), ga = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), q = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, J = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, Ea = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, Ta = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, wa = (
  /** @class */
  (function(r) {
    ga(t, r);
    function t(e) {
      var n, o, i, u, s = r.call(this, {
        aggregationSelector: (n = e.exporter.selectAggregation) === null || n === void 0 ? void 0 : n.bind(e.exporter),
        aggregationTemporalitySelector: (o = e.exporter.selectAggregationTemporality) === null || o === void 0 ? void 0 : o.bind(e.exporter),
        metricProducers: e.metricProducers
      }) || this;
      if (e.exportIntervalMillis !== void 0 && e.exportIntervalMillis <= 0)
        throw Error("exportIntervalMillis must be greater than 0");
      if (e.exportTimeoutMillis !== void 0 && e.exportTimeoutMillis <= 0)
        throw Error("exportTimeoutMillis must be greater than 0");
      if (e.exportTimeoutMillis !== void 0 && e.exportIntervalMillis !== void 0 && e.exportIntervalMillis < e.exportTimeoutMillis)
        throw Error("exportIntervalMillis must be greater than or equal to exportTimeoutMillis");
      return s._exportInterval = (i = e.exportIntervalMillis) !== null && i !== void 0 ? i : 6e4, s._exportTimeout = (u = e.exportTimeoutMillis) !== null && u !== void 0 ? u : 3e4, s._exporter = e.exporter, s;
    }
    return t.prototype._runOnce = function() {
      return q(this, void 0, void 0, function() {
        var e;
        return J(this, function(n) {
          switch (n.label) {
            case 0:
              return n.trys.push([0, 2, , 3]), [4, j(this._doRun(), this._exportTimeout)];
            case 1:
              return n.sent(), [3, 3];
            case 2:
              return e = n.sent(), e instanceof Ye ? (d.error("Export took longer than %s milliseconds and timed out.", this._exportTimeout), [
                2
                /*return*/
              ]) : (fe(e), [3, 3]);
            case 3:
              return [
                2
                /*return*/
              ];
          }
        });
      });
    }, t.prototype._doRun = function() {
      var e, n;
      return q(this, void 0, void 0, function() {
        var o, i, u, s, c, a;
        return J(this, function(l) {
          switch (l.label) {
            case 0:
              return [4, this.collect({
                timeoutMillis: this._exportTimeout
              })];
            case 1:
              if (o = l.sent(), i = o.resourceMetrics, u = o.errors, u.length > 0 && (a = d).error.apply(a, Ta(["PeriodicExportingMetricReader: metrics collection errors"], Ea(u), !1)), !i.resource.asyncAttributesPending) return [3, 5];
              l.label = 2;
            case 2:
              return l.trys.push([2, 4, , 5]), [4, (n = (e = i.resource).waitForAsyncAttributes) === null || n === void 0 ? void 0 : n.call(e)];
            case 3:
              return l.sent(), [3, 5];
            case 4:
              return s = l.sent(), d.debug("Error while resolving async portion of resource: ", s), fe(s), [3, 5];
            case 5:
              return i.scopeMetrics.length === 0 ? [
                2
                /*return*/
              ] : [4, ra._export(this._exporter, i)];
            case 6:
              if (c = l.sent(), c.code !== kt.SUCCESS)
                throw new Error("PeriodicExportingMetricReader: metrics export failed (error " + c.error + ")");
              return [
                2
                /*return*/
              ];
          }
        });
      });
    }, t.prototype.onInitialized = function() {
      var e = this;
      this._interval = setInterval(function() {
        e._runOnce();
      }, this._exportInterval), this._interval;
    }, t.prototype.onForceFlush = function() {
      return q(this, void 0, void 0, function() {
        return J(this, function(e) {
          switch (e.label) {
            case 0:
              return [4, this._runOnce()];
            case 1:
              return e.sent(), [4, this._exporter.forceFlush()];
            case 2:
              return e.sent(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, t.prototype.onShutdown = function() {
      return q(this, void 0, void 0, function() {
        return J(this, function(e) {
          switch (e.label) {
            case 0:
              return this._interval && clearInterval(this._interval), [4, this.onForceFlush()];
            case 1:
              return e.sent(), [4, this._exporter.shutdown()];
            case 2:
              return e.sent(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, t;
  })(ma)
);
function Oa() {
  return "unknown_service";
}
var w = function() {
  return w = Object.assign || function(r) {
    for (var t, e = 1, n = arguments.length; e < n; e++) {
      t = arguments[e];
      for (var o in t) Object.prototype.hasOwnProperty.call(t, o) && (r[o] = t[o]);
    }
    return r;
  }, w.apply(this, arguments);
}, Sa = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, ba = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, Aa = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, _e = (
  /** @class */
  (function() {
    function r(t, e) {
      var n = this, o;
      this._attributes = t, this.asyncAttributesPending = e != null, this._syncAttributes = (o = this._attributes) !== null && o !== void 0 ? o : {}, this._asyncAttributesPromise = e?.then(function(i) {
        return n._attributes = Object.assign({}, n._attributes, i), n.asyncAttributesPending = !1, i;
      }, function(i) {
        return d.debug("a resource's async attributes promise rejected: %s", i), n.asyncAttributesPending = !1, {};
      });
    }
    return r.empty = function() {
      return r.EMPTY;
    }, r.default = function() {
      var t;
      return new r((t = {}, t[vn] = Oa(), t[xt] = gt[xt], t[It] = gt[It], t[Lt] = gt[Lt], t));
    }, Object.defineProperty(r.prototype, "attributes", {
      get: function() {
        var t;
        return this.asyncAttributesPending && d.error("Accessing resource attributes before async attributes settled"), (t = this._attributes) !== null && t !== void 0 ? t : {};
      },
      enumerable: !1,
      configurable: !0
    }), r.prototype.waitForAsyncAttributes = function() {
      return Sa(this, void 0, void 0, function() {
        return ba(this, function(t) {
          switch (t.label) {
            case 0:
              return this.asyncAttributesPending ? [4, this._asyncAttributesPromise] : [3, 2];
            case 1:
              t.sent(), t.label = 2;
            case 2:
              return [
                2
                /*return*/
              ];
          }
        });
      });
    }, r.prototype.merge = function(t) {
      var e = this, n;
      if (!t)
        return this;
      var o = w(w({}, this._syncAttributes), (n = t._syncAttributes) !== null && n !== void 0 ? n : t.attributes);
      if (!this._asyncAttributesPromise && !t._asyncAttributesPromise)
        return new r(o);
      var i = Promise.all([
        this._asyncAttributesPromise,
        t._asyncAttributesPromise
      ]).then(function(u) {
        var s, c = Aa(u, 2), a = c[0], l = c[1];
        return w(w(w(w({}, e._syncAttributes), a), (s = t._syncAttributes) !== null && s !== void 0 ? s : t.attributes), l);
      });
      return new r(o, i);
    }, r.EMPTY = new r({}), r;
  })()
), Ma = (
  /** @class */
  (function() {
    function r() {
      this._registeredViews = [];
    }
    return r.prototype.addView = function(t) {
      this._registeredViews.push(t);
    }, r.prototype.findViews = function(t, e) {
      var n = this, o = this._registeredViews.filter(function(i) {
        return n._matchInstrument(i.instrumentSelector, t) && n._matchMeter(i.meterSelector, e);
      });
      return o;
    }, r.prototype._matchInstrument = function(t, e) {
      return (t.getType() === void 0 || e.type === t.getType()) && t.getNameFilter().match(e.name) && t.getUnitFilter().match(e.unit);
    }, r.prototype._matchMeter = function(t, e) {
      return t.getNameFilter().match(e.name) && (e.version === void 0 || t.getVersionFilter().match(e.version)) && (e.schemaUrl === void 0 || t.getSchemaUrlFilter().match(e.schemaUrl));
    }, r;
  })()
), U = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), ot = (
  /** @class */
  (function() {
    function r(t, e) {
      this._writableMetricStorage = t, this._descriptor = e;
    }
    return r.prototype._record = function(t, e, n) {
      if (e === void 0 && (e = {}), n === void 0 && (n = Rt.active()), typeof t != "number") {
        d.warn("non-number value provided to metric " + this._descriptor.name + ": " + t);
        return;
      }
      this._descriptor.valueType === O.INT && !Number.isInteger(t) && (d.warn("INT value type cannot accept a floating-point value for " + this._descriptor.name + ", ignoring the fractional digits."), t = Math.trunc(t), !Number.isInteger(t)) || this._writableMetricStorage.record(t, e, n, jt(Date.now()));
    }, r;
  })()
), Ra = (
  /** @class */
  (function(r) {
    U(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.add = function(e, n, o) {
      this._record(e, n, o);
    }, t;
  })(ot)
), Na = (
  /** @class */
  (function(r) {
    U(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.add = function(e, n, o) {
      if (e < 0) {
        d.warn("negative value provided to counter " + this._descriptor.name + ": " + e);
        return;
      }
      this._record(e, n, o);
    }, t;
  })(ot)
), Ia = (
  /** @class */
  (function(r) {
    U(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.record = function(e, n, o) {
      this._record(e, n, o);
    }, t;
  })(ot)
), xa = (
  /** @class */
  (function(r) {
    U(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.record = function(e, n, o) {
      if (e < 0) {
        d.warn("negative value provided to histogram " + this._descriptor.name + ": " + e);
        return;
      }
      this._record(e, n, o);
    }, t;
  })(ot)
), at = (
  /** @class */
  (function() {
    function r(t, e, n) {
      this._observableRegistry = n, this._descriptor = t, this._metricStorages = e;
    }
    return r.prototype.addCallback = function(t) {
      this._observableRegistry.addCallback(t, this);
    }, r.prototype.removeCallback = function(t) {
      this._observableRegistry.removeCallback(t, this);
    }, r;
  })()
), La = (
  /** @class */
  (function(r) {
    U(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  })(at)
), Pa = (
  /** @class */
  (function(r) {
    U(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  })(at)
), Ca = (
  /** @class */
  (function(r) {
    U(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  })(at)
);
function Dt(r) {
  return r instanceof at;
}
var Ua = (
  /** @class */
  (function() {
    function r(t) {
      this._meterSharedState = t;
    }
    return r.prototype.createGauge = function(t, e) {
      var n = T(t, _.GAUGE, e), o = this._meterSharedState.registerMetricStorage(n);
      return new Ia(o, n);
    }, r.prototype.createHistogram = function(t, e) {
      var n = T(t, _.HISTOGRAM, e), o = this._meterSharedState.registerMetricStorage(n);
      return new xa(o, n);
    }, r.prototype.createCounter = function(t, e) {
      var n = T(t, _.COUNTER, e), o = this._meterSharedState.registerMetricStorage(n);
      return new Na(o, n);
    }, r.prototype.createUpDownCounter = function(t, e) {
      var n = T(t, _.UP_DOWN_COUNTER, e), o = this._meterSharedState.registerMetricStorage(n);
      return new Ra(o, n);
    }, r.prototype.createObservableGauge = function(t, e) {
      var n = T(t, _.OBSERVABLE_GAUGE, e), o = this._meterSharedState.registerAsyncMetricStorage(n);
      return new Pa(n, o, this._meterSharedState.observableRegistry);
    }, r.prototype.createObservableCounter = function(t, e) {
      var n = T(t, _.OBSERVABLE_COUNTER, e), o = this._meterSharedState.registerAsyncMetricStorage(n);
      return new La(n, o, this._meterSharedState.observableRegistry);
    }, r.prototype.createObservableUpDownCounter = function(t, e) {
      var n = T(t, _.OBSERVABLE_UP_DOWN_COUNTER, e), o = this._meterSharedState.registerAsyncMetricStorage(n);
      return new Ca(n, o, this._meterSharedState.observableRegistry);
    }, r.prototype.addBatchObservableCallback = function(t, e) {
      this._meterSharedState.observableRegistry.addBatchCallback(t, e);
    }, r.prototype.removeBatchObservableCallback = function(t, e) {
      this._meterSharedState.observableRegistry.removeBatchCallback(t, e);
    }, r;
  })()
), nr = (
  /** @class */
  (function() {
    function r(t) {
      this._instrumentDescriptor = t;
    }
    return r.prototype.getInstrumentDescriptor = function() {
      return this._instrumentDescriptor;
    }, r.prototype.updateDescription = function(t) {
      this._instrumentDescriptor = T(this._instrumentDescriptor.name, this._instrumentDescriptor.type, {
        description: t,
        valueType: this._instrumentDescriptor.valueType,
        unit: this._instrumentDescriptor.unit,
        advice: this._instrumentDescriptor.advice
      });
    }, r;
  })()
), Ba = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), pe = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, Ga = (
  /** @class */
  (function() {
    function r(t) {
      this._hash = t, this._valueMap = /* @__PURE__ */ new Map(), this._keyMap = /* @__PURE__ */ new Map();
    }
    return r.prototype.get = function(t, e) {
      return e ?? (e = this._hash(t)), this._valueMap.get(e);
    }, r.prototype.getOrDefault = function(t, e) {
      var n = this._hash(t);
      if (this._valueMap.has(n))
        return this._valueMap.get(n);
      var o = e();
      return this._keyMap.has(n) || this._keyMap.set(n, t), this._valueMap.set(n, o), o;
    }, r.prototype.set = function(t, e, n) {
      n ?? (n = this._hash(t)), this._keyMap.has(n) || this._keyMap.set(n, t), this._valueMap.set(n, e);
    }, r.prototype.has = function(t, e) {
      return e ?? (e = this._hash(t)), this._valueMap.has(e);
    }, r.prototype.keys = function() {
      var t, e;
      return pe(this, function(n) {
        switch (n.label) {
          case 0:
            t = this._keyMap.entries(), e = t.next(), n.label = 1;
          case 1:
            return e.done === !0 ? [3, 3] : [4, [e.value[1], e.value[0]]];
          case 2:
            return n.sent(), e = t.next(), [3, 1];
          case 3:
            return [
              2
              /*return*/
            ];
        }
      });
    }, r.prototype.entries = function() {
      var t, e;
      return pe(this, function(n) {
        switch (n.label) {
          case 0:
            t = this._valueMap.entries(), e = t.next(), n.label = 1;
          case 1:
            return e.done === !0 ? [3, 3] : [4, [this._keyMap.get(e.value[0]), e.value[1], e.value[0]]];
          case 2:
            return n.sent(), e = t.next(), [3, 1];
          case 3:
            return [
              2
              /*return*/
            ];
        }
      });
    }, Object.defineProperty(r.prototype, "size", {
      get: function() {
        return this._valueMap.size;
      },
      enumerable: !1,
      configurable: !0
    }), r;
  })()
), R = (
  /** @class */
  (function(r) {
    Ba(t, r);
    function t() {
      return r.call(this, ze) || this;
    }
    return t;
  })(Ga)
), ka = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, ir = (
  /** @class */
  (function() {
    function r(t, e) {
      this._aggregator = t, this._activeCollectionStorage = new R(), this._cumulativeMemoStorage = new R(), this._overflowAttributes = { "otel.metric.overflow": !0 }, this._cardinalityLimit = (e ?? 2e3) - 1, this._overflowHashCode = ze(this._overflowAttributes);
    }
    return r.prototype.record = function(t, e, n, o) {
      var i = this, u = this._activeCollectionStorage.get(e);
      if (!u) {
        if (this._activeCollectionStorage.size >= this._cardinalityLimit) {
          var s = this._activeCollectionStorage.getOrDefault(this._overflowAttributes, function() {
            return i._aggregator.createAccumulation(o);
          });
          s?.record(t);
          return;
        }
        u = this._aggregator.createAccumulation(o), this._activeCollectionStorage.set(e, u);
      }
      u?.record(t);
    }, r.prototype.batchCumulate = function(t, e) {
      var n = this;
      Array.from(t.entries()).forEach(function(o) {
        var i = ka(o, 3), u = i[0], s = i[1], c = i[2], a = n._aggregator.createAccumulation(e);
        a?.record(s);
        var l = a;
        if (n._cumulativeMemoStorage.has(u, c)) {
          var f = n._cumulativeMemoStorage.get(u, c);
          l = n._aggregator.diff(f, a);
        } else if (n._cumulativeMemoStorage.size >= n._cardinalityLimit && (u = n._overflowAttributes, c = n._overflowHashCode, n._cumulativeMemoStorage.has(u, c))) {
          var f = n._cumulativeMemoStorage.get(u, c);
          l = n._aggregator.diff(f, a);
        }
        if (n._activeCollectionStorage.has(u, c)) {
          var p = n._activeCollectionStorage.get(u, c);
          l = n._aggregator.merge(p, l);
        }
        n._cumulativeMemoStorage.set(u, a, c), n._activeCollectionStorage.set(u, l, c);
      });
    }, r.prototype.collect = function() {
      var t = this._activeCollectionStorage;
      return this._activeCollectionStorage = new R(), t;
    }, r;
  })()
), Ot = function(r) {
  var t = typeof Symbol == "function" && Symbol.iterator, e = t && r[t], n = 0;
  if (e) return e.call(r);
  if (r && typeof r.length == "number") return {
    next: function() {
      return r && n >= r.length && (r = void 0), { value: r && r[n++], done: !r };
    }
  };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, ve = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, or = (
  /** @class */
  (function() {
    function r(t, e) {
      var n = this;
      this._aggregator = t, this._unreportedAccumulations = /* @__PURE__ */ new Map(), this._reportHistory = /* @__PURE__ */ new Map(), e.forEach(function(o) {
        n._unreportedAccumulations.set(o, []);
      });
    }
    return r.prototype.buildMetrics = function(t, e, n, o) {
      this._stashAccumulations(n);
      var i = this._getMergedUnreportedAccumulations(t), u = i, s;
      if (this._reportHistory.has(t)) {
        var c = this._reportHistory.get(t), a = c.collectionTime;
        s = c.aggregationTemporality, s === rt.CUMULATIVE ? u = r.merge(c.accumulations, i, this._aggregator) : u = r.calibrateStartTime(c.accumulations, i, a);
      } else
        s = t.selectAggregationTemporality(e.type);
      this._reportHistory.set(t, {
        accumulations: u,
        collectionTime: o,
        aggregationTemporality: s
      });
      var l = Da(u);
      if (l.length !== 0)
        return this._aggregator.toMetricData(
          e,
          s,
          l,
          /* endTime */
          o
        );
    }, r.prototype._stashAccumulations = function(t) {
      var e, n, o = this._unreportedAccumulations.keys();
      try {
        for (var i = Ot(o), u = i.next(); !u.done; u = i.next()) {
          var s = u.value, c = this._unreportedAccumulations.get(s);
          c === void 0 && (c = [], this._unreportedAccumulations.set(s, c)), c.push(t);
        }
      } catch (a) {
        e = { error: a };
      } finally {
        try {
          u && !u.done && (n = i.return) && n.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
    }, r.prototype._getMergedUnreportedAccumulations = function(t) {
      var e, n, o = new R(), i = this._unreportedAccumulations.get(t);
      if (this._unreportedAccumulations.set(t, []), i === void 0)
        return o;
      try {
        for (var u = Ot(i), s = u.next(); !s.done; s = u.next()) {
          var c = s.value;
          o = r.merge(o, c, this._aggregator);
        }
      } catch (a) {
        e = { error: a };
      } finally {
        try {
          s && !s.done && (n = u.return) && n.call(u);
        } finally {
          if (e) throw e.error;
        }
      }
      return o;
    }, r.merge = function(t, e, n) {
      for (var o = t, i = e.entries(), u = i.next(); u.done !== !0; ) {
        var s = ve(u.value, 3), c = s[0], a = s[1], l = s[2];
        if (t.has(c, l)) {
          var f = t.get(c, l), p = n.merge(f, a);
          o.set(c, p, l);
        } else
          o.set(c, a, l);
        u = i.next();
      }
      return o;
    }, r.calibrateStartTime = function(t, e, n) {
      var o, i;
      try {
        for (var u = Ot(t.keys()), s = u.next(); !s.done; s = u.next()) {
          var c = ve(s.value, 2), a = c[0], l = c[1], f = e.get(a, l);
          f?.setStartTime(n);
        }
      } catch (p) {
        o = { error: p };
      } finally {
        try {
          s && !s.done && (i = u.return) && i.call(u);
        } finally {
          if (o) throw o.error;
        }
      }
      return e;
    }, r;
  })()
);
function Da(r) {
  return Array.from(r.entries());
}
var Va = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), Ha = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, $a = (
  /** @class */
  (function(r) {
    Va(t, r);
    function t(e, n, o, i, u) {
      var s = r.call(this, e) || this;
      return s._attributesProcessor = o, s._aggregationCardinalityLimit = u, s._deltaMetricStorage = new ir(n, s._aggregationCardinalityLimit), s._temporalMetricStorage = new or(n, i), s;
    }
    return t.prototype.record = function(e, n) {
      var o = this, i = new R();
      Array.from(e.entries()).forEach(function(u) {
        var s = Ha(u, 2), c = s[0], a = s[1];
        i.set(o._attributesProcessor.process(c), a);
      }), this._deltaMetricStorage.batchCumulate(i, n);
    }, t.prototype.collect = function(e, n) {
      var o = this._deltaMetricStorage.collect();
      return this._temporalMetricStorage.buildMetrics(e, this._instrumentDescriptor, o, n);
    }, t;
  })(nr)
);
function ye(r, t) {
  var e = "";
  return r.unit !== t.unit && (e += "	- Unit '" + r.unit + "' does not match '" + t.unit + `'
`), r.type !== t.type && (e += "	- Type '" + r.type + "' does not match '" + t.type + `'
`), r.valueType !== t.valueType && (e += "	- Value Type '" + r.valueType + "' does not match '" + t.valueType + `'
`), r.description !== t.description && (e += "	- Description '" + r.description + "' does not match '" + t.description + `'
`), e;
}
function Fa(r, t) {
  return "	- use valueType '" + r.valueType + "' on instrument creation or use an instrument name other than '" + t.name + "'";
}
function ja(r, t) {
  return "	- use unit '" + r.unit + "' on instrument creation or use an instrument name other than '" + t.name + "'";
}
function Xa(r, t) {
  var e = {
    name: t.name,
    type: t.type,
    unit: t.unit
  }, n = JSON.stringify(e);
  return "	- create a new view with a name other than '" + r.name + "' and InstrumentSelector '" + n + "'";
}
function za(r, t) {
  var e = {
    name: t.name,
    type: t.type,
    unit: t.unit
  }, n = JSON.stringify(e);
  return "	- create a new view with a name other than '" + r.name + "' and InstrumentSelector '" + n + `'
    	- OR - create a new view with the name ` + r.name + " and description '" + r.description + "' and InstrumentSelector " + n + `
    	- OR - create a new view with the name ` + t.name + " and description '" + r.description + "' and InstrumentSelector " + n;
}
function me(r, t) {
  return r.valueType !== t.valueType ? Fa(r, t) : r.unit !== t.unit ? ja(r, t) : r.type !== t.type ? Xa(r, t) : r.description !== t.description ? za(r, t) : "";
}
var St = function(r) {
  var t = typeof Symbol == "function" && Symbol.iterator, e = t && r[t], n = 0;
  if (e) return e.call(r);
  if (r && typeof r.length == "number") return {
    next: function() {
      return r && n >= r.length && (r = void 0), { value: r && r[n++], done: !r };
    }
  };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, Ya = (
  /** @class */
  (function() {
    function r() {
      this._sharedRegistry = /* @__PURE__ */ new Map(), this._perCollectorRegistry = /* @__PURE__ */ new Map();
    }
    return r.create = function() {
      return new r();
    }, r.prototype.getStorages = function(t) {
      var e, n, o, i, u = [];
      try {
        for (var s = St(this._sharedRegistry.values()), c = s.next(); !c.done; c = s.next()) {
          var a = c.value;
          u = u.concat(a);
        }
      } catch (m) {
        e = { error: m };
      } finally {
        try {
          c && !c.done && (n = s.return) && n.call(s);
        } finally {
          if (e) throw e.error;
        }
      }
      var l = this._perCollectorRegistry.get(t);
      if (l != null)
        try {
          for (var f = St(l.values()), p = f.next(); !p.done; p = f.next()) {
            var a = p.value;
            u = u.concat(a);
          }
        } catch (m) {
          o = { error: m };
        } finally {
          try {
            p && !p.done && (i = f.return) && i.call(f);
          } finally {
            if (o) throw o.error;
          }
        }
      return u;
    }, r.prototype.register = function(t) {
      this._registerStorage(t, this._sharedRegistry);
    }, r.prototype.registerForCollector = function(t, e) {
      var n = this._perCollectorRegistry.get(t);
      n == null && (n = /* @__PURE__ */ new Map(), this._perCollectorRegistry.set(t, n)), this._registerStorage(e, n);
    }, r.prototype.findOrUpdateCompatibleStorage = function(t) {
      var e = this._sharedRegistry.get(t.name);
      return e === void 0 ? null : this._findOrUpdateCompatibleStorage(t, e);
    }, r.prototype.findOrUpdateCompatibleCollectorStorage = function(t, e) {
      var n = this._perCollectorRegistry.get(t);
      if (n === void 0)
        return null;
      var o = n.get(e.name);
      return o === void 0 ? null : this._findOrUpdateCompatibleStorage(e, o);
    }, r.prototype._registerStorage = function(t, e) {
      var n = t.getInstrumentDescriptor(), o = e.get(n.name);
      if (o === void 0) {
        e.set(n.name, [t]);
        return;
      }
      o.push(t);
    }, r.prototype._findOrUpdateCompatibleStorage = function(t, e) {
      var n, o, i = null;
      try {
        for (var u = St(e), s = u.next(); !s.done; s = u.next()) {
          var c = s.value, a = c.getInstrumentDescriptor();
          Mo(a, t) ? (a.description !== t.description && (t.description.length > a.description.length && c.updateDescription(t.description), d.warn("A view or instrument with the name ", t.name, ` has already been registered, but has a different description and is incompatible with another registered view.
`, `Details:
`, ye(a, t), `The longer description will be used.
To resolve the conflict:`, me(a, t))), i = c) : d.warn("A view or instrument with the name ", t.name, ` has already been registered and is incompatible with another registered view.
`, `Details:
`, ye(a, t), `To resolve the conflict:
`, me(a, t));
        }
      } catch (l) {
        n = { error: l };
      } finally {
        try {
          s && !s.done && (o = u.return) && o.call(u);
        } finally {
          if (n) throw n.error;
        }
      }
      return i;
    }, r;
  })()
), Wa = (
  /** @class */
  (function() {
    function r(t) {
      this._backingStorages = t;
    }
    return r.prototype.record = function(t, e, n, o) {
      this._backingStorages.forEach(function(i) {
        i.record(t, e, n, o);
      });
    }, r;
  })()
), Ka = (
  /** @class */
  (function() {
    function r(t, e) {
      this._instrumentName = t, this._valueType = e, this._buffer = new R();
    }
    return r.prototype.observe = function(t, e) {
      if (e === void 0 && (e = {}), typeof t != "number") {
        d.warn("non-number value provided to metric " + this._instrumentName + ": " + t);
        return;
      }
      this._valueType === O.INT && !Number.isInteger(t) && (d.warn("INT value type cannot accept a floating-point value for " + this._instrumentName + ", ignoring the fractional digits."), t = Math.trunc(t), !Number.isInteger(t)) || this._buffer.set(e, t);
    }, r;
  })()
), qa = (
  /** @class */
  (function() {
    function r() {
      this._buffer = /* @__PURE__ */ new Map();
    }
    return r.prototype.observe = function(t, e, n) {
      if (n === void 0 && (n = {}), !!Dt(t)) {
        var o = this._buffer.get(t);
        if (o == null && (o = new R(), this._buffer.set(t, o)), typeof e != "number") {
          d.warn("non-number value provided to metric " + t._descriptor.name + ": " + e);
          return;
        }
        t._descriptor.valueType === O.INT && !Number.isInteger(e) && (d.warn("INT value type cannot accept a floating-point value for " + t._descriptor.name + ", ignoring the fractional digits."), e = Math.trunc(e), !Number.isInteger(e)) || o.set(n, e);
      }
    }, r;
  })()
), bt = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, At = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, ge = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, Ee = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, Ja = (
  /** @class */
  (function() {
    function r() {
      this._callbacks = [], this._batchCallbacks = [];
    }
    return r.prototype.addCallback = function(t, e) {
      var n = this._findCallback(t, e);
      n >= 0 || this._callbacks.push({ callback: t, instrument: e });
    }, r.prototype.removeCallback = function(t, e) {
      var n = this._findCallback(t, e);
      n < 0 || this._callbacks.splice(n, 1);
    }, r.prototype.addBatchCallback = function(t, e) {
      var n = new Set(e.filter(Dt));
      if (n.size === 0) {
        d.error("BatchObservableCallback is not associated with valid instruments", e);
        return;
      }
      var o = this._findBatchCallback(t, n);
      o >= 0 || this._batchCallbacks.push({ callback: t, instruments: n });
    }, r.prototype.removeBatchCallback = function(t, e) {
      var n = new Set(e.filter(Dt)), o = this._findBatchCallback(t, n);
      o < 0 || this._batchCallbacks.splice(o, 1);
    }, r.prototype.observe = function(t, e) {
      return bt(this, void 0, void 0, function() {
        var n, o, i, u;
        return At(this, function(s) {
          switch (s.label) {
            case 0:
              return n = this._observeCallbacks(t, e), o = this._observeBatchCallbacks(t, e), [4, Eo(Ee(Ee([], ge(n), !1), ge(o), !1))];
            case 1:
              return i = s.sent(), u = i.filter(To).map(function(c) {
                return c.reason;
              }), [2, u];
          }
        });
      });
    }, r.prototype._observeCallbacks = function(t, e) {
      var n = this;
      return this._callbacks.map(function(o) {
        var i = o.callback, u = o.instrument;
        return bt(n, void 0, void 0, function() {
          var s, c;
          return At(this, function(a) {
            switch (a.label) {
              case 0:
                return s = new Ka(u._descriptor.name, u._descriptor.valueType), c = Promise.resolve(i(s)), e != null && (c = j(c, e)), [4, c];
              case 1:
                return a.sent(), u._metricStorages.forEach(function(l) {
                  l.record(s._buffer, t);
                }), [
                  2
                  /*return*/
                ];
            }
          });
        });
      });
    }, r.prototype._observeBatchCallbacks = function(t, e) {
      var n = this;
      return this._batchCallbacks.map(function(o) {
        var i = o.callback, u = o.instruments;
        return bt(n, void 0, void 0, function() {
          var s, c;
          return At(this, function(a) {
            switch (a.label) {
              case 0:
                return s = new qa(), c = Promise.resolve(i(s)), e != null && (c = j(c, e)), [4, c];
              case 1:
                return a.sent(), u.forEach(function(l) {
                  var f = s._buffer.get(l);
                  f != null && l._metricStorages.forEach(function(p) {
                    p.record(f, t);
                  });
                }), [
                  2
                  /*return*/
                ];
            }
          });
        });
      });
    }, r.prototype._findCallback = function(t, e) {
      return this._callbacks.findIndex(function(n) {
        return n.callback === t && n.instrument === e;
      });
    }, r.prototype._findBatchCallback = function(t, e) {
      return this._batchCallbacks.findIndex(function(n) {
        return n.callback === t && wo(n.instruments, e);
      });
    }, r;
  })()
), Za = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), Qa = (
  /** @class */
  (function(r) {
    Za(t, r);
    function t(e, n, o, i, u) {
      var s = r.call(this, e) || this;
      return s._attributesProcessor = o, s._aggregationCardinalityLimit = u, s._deltaMetricStorage = new ir(n, s._aggregationCardinalityLimit), s._temporalMetricStorage = new or(n, i), s;
    }
    return t.prototype.record = function(e, n, o, i) {
      n = this._attributesProcessor.process(n, o), this._deltaMetricStorage.record(e, n, o, i);
    }, t.prototype.collect = function(e, n) {
      var o = this._deltaMetricStorage.collect();
      return this._temporalMetricStorage.buildMetrics(e, this._instrumentDescriptor, o, n);
    }, t;
  })(nr)
), ar = /* @__PURE__ */ (function() {
  var r = function(t, e) {
    return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, o) {
      n.__proto__ = o;
    } || function(n, o) {
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
    }, r(t, e);
  };
  return function(t, e) {
    if (typeof e != "function" && e !== null)
      throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    r(t, e);
    function n() {
      this.constructor = t;
    }
    t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
  };
})(), Xt = (
  /** @class */
  (function() {
    function r() {
    }
    return r.Noop = function() {
      return eu;
    }, r;
  })()
), tu = (
  /** @class */
  (function(r) {
    ar(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.process = function(e, n) {
      return e;
    }, t;
  })(Xt)
);
(function(r) {
  ar(t, r);
  function t(e) {
    var n = r.call(this) || this;
    return n._allowedAttributeNames = e, n;
  }
  return t.prototype.process = function(e, n) {
    var o = this, i = {};
    return Object.keys(e).filter(function(u) {
      return o._allowedAttributeNames.includes(u);
    }).forEach(function(u) {
      return i[u] = e[u];
    }), i;
  }, t;
})(Xt);
var eu = new tu(), ru = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, nu = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, iu = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, ou = (
  /** @class */
  (function() {
    function r(t, e) {
      this._meterProviderSharedState = t, this._instrumentationScope = e, this.metricStorageRegistry = new Ya(), this.observableRegistry = new Ja(), this.meter = new Ua(this);
    }
    return r.prototype.registerMetricStorage = function(t) {
      var e = this._registerMetricStorage(t, Qa);
      return e.length === 1 ? e[0] : new Wa(e);
    }, r.prototype.registerAsyncMetricStorage = function(t) {
      var e = this._registerMetricStorage(t, $a);
      return e;
    }, r.prototype.collect = function(t, e, n) {
      return ru(this, void 0, void 0, function() {
        var o, i, u;
        return nu(this, function(s) {
          switch (s.label) {
            case 0:
              return [4, this.observableRegistry.observe(e, n?.timeoutMillis)];
            case 1:
              return o = s.sent(), i = this.metricStorageRegistry.getStorages(t), i.length === 0 ? [2, null] : (u = i.map(function(c) {
                return c.collect(t, e);
              }).filter(mo), u.length === 0 ? [2, { errors: o }] : [2, {
                scopeMetrics: {
                  scope: this._instrumentationScope,
                  metrics: u
                },
                errors: o
              }]);
          }
        });
      });
    }, r.prototype._registerMetricStorage = function(t, e) {
      var n = this, o = this._meterProviderSharedState.viewRegistry.findViews(t, this._instrumentationScope), i = o.map(function(c) {
        var a = Ao(c, t), l = n.metricStorageRegistry.findOrUpdateCompatibleStorage(a);
        if (l != null)
          return l;
        var f = c.aggregation.createAggregator(a), p = new e(a, f, c.attributesProcessor, n._meterProviderSharedState.metricCollectors, c.aggregationCardinalityLimit);
        return n.metricStorageRegistry.register(p), p;
      });
      if (i.length === 0) {
        var u = this._meterProviderSharedState.selectAggregations(t.type), s = u.map(function(c) {
          var a = iu(c, 2), l = a[0], f = a[1], p = n.metricStorageRegistry.findOrUpdateCompatibleCollectorStorage(l, t);
          if (p != null)
            return p;
          var m = f.createAggregator(t), ur = l.selectCardinalityLimit(t.type), zt = new e(t, m, Xt.Noop(), [l], ur);
          return n.metricStorageRegistry.registerForCollector(l, zt), zt;
        });
        i = i.concat(s);
      }
      return i;
    }, r;
  })()
), au = function(r) {
  var t = typeof Symbol == "function" && Symbol.iterator, e = t && r[t], n = 0;
  if (e) return e.call(r);
  if (r && typeof r.length == "number") return {
    next: function() {
      return r && n >= r.length && (r = void 0), { value: r && r[n++], done: !r };
    }
  };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, uu = (
  /** @class */
  (function() {
    function r(t) {
      this.resource = t, this.viewRegistry = new Ma(), this.metricCollectors = [], this.meterSharedStates = /* @__PURE__ */ new Map();
    }
    return r.prototype.getMeterSharedState = function(t) {
      var e = go(t), n = this.meterSharedStates.get(e);
      return n == null && (n = new ou(this, t), this.meterSharedStates.set(e, n)), n;
    }, r.prototype.selectAggregations = function(t) {
      var e, n, o = [];
      try {
        for (var i = au(this.metricCollectors), u = i.next(); !u.done; u = i.next()) {
          var s = u.value;
          o.push([s, s.selectAggregation(t)]);
        }
      } catch (c) {
        e = { error: c };
      } finally {
        try {
          u && !u.done && (n = i.return) && n.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return o;
    }, r;
  })()
), Z = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, Q = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, su = function(r, t) {
  var e = typeof Symbol == "function" && r[Symbol.iterator];
  if (!e) return r;
  var n = e.call(r), o, i = [], u;
  try {
    for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; ) i.push(o.value);
  } catch (s) {
    u = { error: s };
  } finally {
    try {
      o && !o.done && (e = n.return) && e.call(n);
    } finally {
      if (u) throw u.error;
    }
  }
  return i;
}, cu = function(r, t, e) {
  if (e || arguments.length === 2) for (var n = 0, o = t.length, i; n < o; n++)
    (i || !(n in t)) && (i || (i = Array.prototype.slice.call(t, 0, n)), i[n] = t[n]);
  return r.concat(i || Array.prototype.slice.call(t));
}, lu = (
  /** @class */
  (function() {
    function r(t, e) {
      this._sharedState = t, this._metricReader = e;
    }
    return r.prototype.collect = function(t) {
      return Z(this, void 0, void 0, function() {
        var e, n, o, i, u = this;
        return Q(this, function(s) {
          switch (s.label) {
            case 0:
              return e = jt(Date.now()), n = [], o = [], i = Array.from(this._sharedState.meterSharedStates.values()).map(function(c) {
                return Z(u, void 0, void 0, function() {
                  var a;
                  return Q(this, function(l) {
                    switch (l.label) {
                      case 0:
                        return [4, c.collect(this, e, t)];
                      case 1:
                        return a = l.sent(), a?.scopeMetrics != null && n.push(a.scopeMetrics), a?.errors != null && o.push.apply(o, cu([], su(a.errors), !1)), [
                          2
                          /*return*/
                        ];
                    }
                  });
                });
              }), [4, Promise.all(i)];
            case 1:
              return s.sent(), [2, {
                resourceMetrics: {
                  resource: this._sharedState.resource,
                  scopeMetrics: n
                },
                errors: o
              }];
          }
        });
      });
    }, r.prototype.forceFlush = function(t) {
      return Z(this, void 0, void 0, function() {
        return Q(this, function(e) {
          switch (e.label) {
            case 0:
              return [4, this._metricReader.forceFlush(t)];
            case 1:
              return e.sent(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, r.prototype.shutdown = function(t) {
      return Z(this, void 0, void 0, function() {
        return Q(this, function(e) {
          switch (e.label) {
            case 0:
              return [4, this._metricReader.shutdown(t)];
            case 1:
              return e.sent(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, r.prototype.selectAggregationTemporality = function(t) {
      return this._metricReader.selectAggregationTemporality(t);
    }, r.prototype.selectAggregation = function(t) {
      return this._metricReader.selectAggregation(t);
    }, r.prototype.selectCardinalityLimit = function(t) {
      var e, n, o;
      return (o = (n = (e = this._metricReader).selectCardinalityLimit) === null || n === void 0 ? void 0 : n.call(e, t)) !== null && o !== void 0 ? o : 2e3;
    }, r;
  })()
), Te = function(r, t, e, n) {
  function o(i) {
    return i instanceof e ? i : new e(function(u) {
      u(i);
    });
  }
  return new (e || (e = Promise))(function(i, u) {
    function s(l) {
      try {
        a(n.next(l));
      } catch (f) {
        u(f);
      }
    }
    function c(l) {
      try {
        a(n.throw(l));
      } catch (f) {
        u(f);
      }
    }
    function a(l) {
      l.done ? i(l.value) : o(l.value).then(s, c);
    }
    a((n = n.apply(r, t || [])).next());
  });
}, we = function(r, t) {
  var e = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, u;
  return u = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (u[Symbol.iterator] = function() {
    return this;
  }), u;
  function s(a) {
    return function(l) {
      return c([a, l]);
    };
  }
  function c(a) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; e; ) try {
      if (n = 1, o && (i = a[0] & 2 ? o.return : a[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, a[1])).done) return i;
      switch (o = 0, i && (a = [a[0] & 2, i.value]), a[0]) {
        case 0:
        case 1:
          i = a;
          break;
        case 4:
          return e.label++, { value: a[1], done: !1 };
        case 5:
          e.label++, o = a[1], a = [0];
          continue;
        case 7:
          a = e.ops.pop(), e.trys.pop();
          continue;
        default:
          if (i = e.trys, !(i = i.length > 0 && i[i.length - 1]) && (a[0] === 6 || a[0] === 2)) {
            e = 0;
            continue;
          }
          if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
            e.label = a[1];
            break;
          }
          if (a[0] === 6 && e.label < i[1]) {
            e.label = i[1], i = a;
            break;
          }
          if (i && e.label < i[2]) {
            e.label = i[2], e.ops.push(a);
            break;
          }
          i[2] && e.ops.pop(), e.trys.pop();
          continue;
      }
      a = t.call(r, e);
    } catch (l) {
      a = [6, l], o = 0;
    } finally {
      n = i = 0;
    }
    if (a[0] & 5) throw a[1];
    return { value: a[0] ? a[1] : void 0, done: !0 };
  }
}, Oe = function(r) {
  var t = typeof Symbol == "function" && Symbol.iterator, e = t && r[t], n = 0;
  if (e) return e.call(r);
  if (r && typeof r.length == "number") return {
    next: function() {
      return r && n >= r.length && (r = void 0), { value: r && r[n++], done: !r };
    }
  };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
function fu(r, t) {
  var e = t ?? _e.empty();
  return r ? _e.default().merge(e) : e;
}
var hu = (
  /** @class */
  (function() {
    function r(t) {
      var e, n, o, i, u;
      if (this._shutdown = !1, this._sharedState = new uu(fu((u = t?.mergeResourceWithDefaults) !== null && u !== void 0 ? u : !0, t?.resource)), t?.views != null && t.views.length > 0)
        try {
          for (var s = Oe(t.views), c = s.next(); !c.done; c = s.next()) {
            var a = c.value;
            this._sharedState.viewRegistry.addView(a);
          }
        } catch (m) {
          e = { error: m };
        } finally {
          try {
            c && !c.done && (n = s.return) && n.call(s);
          } finally {
            if (e) throw e.error;
          }
        }
      if (t?.readers != null && t.readers.length > 0)
        try {
          for (var l = Oe(t.readers), f = l.next(); !f.done; f = l.next()) {
            var p = f.value;
            this.addMetricReader(p);
          }
        } catch (m) {
          o = { error: m };
        } finally {
          try {
            f && !f.done && (i = l.return) && i.call(l);
          } finally {
            if (o) throw o.error;
          }
        }
    }
    return r.prototype.getMeter = function(t, e, n) {
      return e === void 0 && (e = ""), n === void 0 && (n = {}), this._shutdown ? (d.warn("A shutdown MeterProvider cannot provide a Meter"), kr()) : this._sharedState.getMeterSharedState({
        name: t,
        version: e,
        schemaUrl: n.schemaUrl
      }).meter;
    }, r.prototype.addMetricReader = function(t) {
      var e = new lu(this._sharedState, t);
      t.setMetricProducer(e), this._sharedState.metricCollectors.push(e);
    }, r.prototype.shutdown = function(t) {
      return Te(this, void 0, void 0, function() {
        return we(this, function(e) {
          switch (e.label) {
            case 0:
              return this._shutdown ? (d.warn("shutdown may only be called once per MeterProvider"), [
                2
                /*return*/
              ]) : (this._shutdown = !0, [4, Promise.all(this._sharedState.metricCollectors.map(function(n) {
                return n.shutdown(t);
              }))]);
            case 1:
              return e.sent(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, r.prototype.forceFlush = function(t) {
      return Te(this, void 0, void 0, function() {
        return we(this, function(e) {
          switch (e.label) {
            case 0:
              return this._shutdown ? (d.warn("invalid attempt to force flush after MeterProvider shutdown"), [
                2
                /*return*/
              ]) : [4, Promise.all(this._sharedState.metricCollectors.map(function(n) {
                return n.forceFlush(t);
              }))];
            case 1:
              return e.sent(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, r;
  })()
);
function Se(r, t) {
  const e = {
    YYYY: r.getFullYear().toString(),
    MM: (r.getMonth() + 1).toString().padStart(2, "0"),
    DD: r.getDate().toString().padStart(2, "0"),
    HH: r.getHours().toString().padStart(2, "0"),
    mm: r.getMinutes().toString().padStart(2, "0"),
    ss: r.getSeconds().toString().padStart(2, "0")
  };
  return t.replace(/YYYY|MM|DD|HH|mm|ss/g, (n) => e[n]);
}
class du {
  provider;
  meter;
  attributes = {};
  constructor(t = {}) {
    const { meterName: e, exportIntervalMillis: n, ...o } = t, i = new ho({
      headers: {
        credentials: "same-origin"
      },
      ...o
    });
    this.provider = new hu({
      readers: [
        new wa({
          exporter: i,
          exportIntervalMillis: n || 6e4
        })
      ]
    }), this.meter = this.provider.getMeter(e || "web-metrics");
  }
  setAttributes = (t) => {
    Object.assign(this.attributes, t);
  };
  createCounter = (...t) => {
    const e = this.meter.createCounter(...t);
    return {
      add: (n, o) => {
        e.add(n, { date: Se(/* @__PURE__ */ new Date(), "YYYY-MM-DD"), ...this.attributes, ...o });
      }
    };
  };
  createUpDownCounter = (...t) => {
    const e = this.meter.createUpDownCounter(...t);
    return {
      add: (n, o) => {
        e.add(n, { date: Se(/* @__PURE__ */ new Date(), "YYYY-MM-DD"), ...this.attributes, ...o });
      }
    };
  };
  force = () => {
    this.provider.forceFlush();
  };
}
let A;
const _u = {
  get _metrics_() {
    return A;
  },
  start: (r) => {
    A || (A = new du(r));
  },
  setAttributes: (r) => {
    A.setAttributes(r);
  },
  createCounter: (...r) => A.createCounter(...r),
  createUpDownCounter: (...r) => A.createUpDownCounter(...r),
  force: () => {
    A.force();
  }
};
export {
  _u as metrics
};
