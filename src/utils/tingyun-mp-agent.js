/*AGENT_VERSION=1.3.7*/
'use strict';

function a(t, e, n) {
    return (
        e in t
            ? Object.defineProperty(t, e, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0
              })
            : (t[e] = n),
        t
    );
}

var i = wx;

function m() {
    return +new Date();
}

function r(t) {
    var e;

    try {
        e = i.getStorageSync(t);
    } catch (t) {}

    return e;
}

function o(t, e) {
    try {
        i.setStorageSync(t, e);
    } catch (t) {}
}

function t() {
    return i.getSystemInfoSync();
}

function y(t) {
    return t.statusCode;
}

function e() {
    return ['requestPayment', 'scanCode', 'previewImage'];
}

var n = [],
    v = {
        context: null
    },
    s = {
        networkType: '',
        system: t()
    };

function c(t) {
    n.push({
        timestamp: m(),
        route: t
    });
}

function u() {
    n = [];
}

function d() {
    return n.slice();
}

function f(e) {
    return function (t) {
        return 'Array' === e && Array.isArray ? Array.isArray(t) : Object.prototype.toString.call(t) === '[object ' + e + ']';
    };
}

var h = f('String'),
    l = f('Array'),
    g = f('Function'),
    T = f('Object'),
    p = f('Boolean'),
    D = f('Number');

function b(t, e) {
    return function () {
        if (g(e))
            try {
                e.apply(this, arguments);
            } catch (t) {}
        if (g(t)) return t.apply(this, arguments);
    };
}

function q(e, n, a) {
    return function () {
        var t;
        if (g(n))
            try {
                n.apply(this, arguments);
            } catch (t) {}
        if ((g(e) && (t = e.apply(this, arguments)), g(a)))
            try {
                a.apply(this, arguments);
            } catch (t) {}
        return t;
    };
}

function S(t, e) {
    var n, a, r;
    T(t) && g(t.handler) && ((n = t.name), (a = t.handler), (r = t.afterHandler), (e[n] = q(e[n], a, r)), (e[n]._ty_hook = !0));
}

var x = (function () {
    function t(t) {
        return t < 0 ? NaN : t <= 30 ? 0 | (Math.random() * (1 << t)) : t <= 53 ? (0 | (Math.random() * (1 << 30))) + (0 | (Math.random() * (1 << (t - 30)))) * (1 << 30) : NaN;
    }

    function e(t, e) {
        for (var n = t.toString(16), a = e - n.length, r = '0'; 0 < a; a >>>= 1, r += r) 1 & a && (n = r + n);

        return n;
    }

    return function () {
        return e(t(32), 8) + '-' + e(t(16), 4) + '-' + e(16384 | t(12), 4) + '-' + e(32768 | t(14), 4) + '-' + e(t(48), 12);
    };
})();

function I(t) {
    return t && h(t) ? JSON.parse(t) : t;
}

function E(t) {
    try {
        return I(t);
    } catch (t) {}

    return null;
}

function k(t, e) {
    var n = '',
        a = !1;

    try {
        n = JSON.stringify(t);
    } catch (t) {
        a = !(n = '');
    }

    return e
        ? {
              error: a,
              value: n
          }
        : n;
}

function _(t) {
    return t + '';
}

function A(t) {
    return t ? (T(t) ? k(t).length : h(t) ? t.length : t instanceof ArrayBuffer ? t.byteLength : t.length ? t.length : 0) : 0;
}

function O(t, e) {
    var n = T(t) ? k(t) : h(t) ? t : '';
    return e && (n = n.substring(0, e)), n;
}

var C = 'recordTyTime',
    F = 'TINGYUN_UID',
    L = 'custom',
    P = 'TRIGGER_LIFECYCLE',
    M = '2.6.4',
    R = 20,
    N = 'event',
    w = 'request',
    j = 'api',
    H = 'timer',
    z = 1500,
    Y = !0,
    B = !0,
    G = 5,
    K = 'TY_CONFIG',
    U = 'TY_SAMPLING',
    J = 'TY_SETDATA_THRESHOLD',
    V = 'TY_SETDATA_TRACE',
    X = 'TY_SETDATA_TRACEHINT',
    Q = 'TY_IGNORE_ERRCODES',
    W = 'TY_SETDATA_TIME_INTERVAL',
    Z = [500, 1500],
    $ = 256,
    tt = 256,
    et = '__ty_page_param',
    nt = {},
    at = !1;

function rt(t) {
    null == (nt = t || {}).requestFailMessageSize && (nt.requestFailMessageSize = tt), null == nt.apiFailMessageSize && (nt.apiFailMessageSize = $);
}

function it() {
    return at;
}

function ot(t) {
    at = t;
}

function st() {
    for (var t = 0; t < arguments.length; t++) if (null != arguments[t]) return arguments[t];
}

var ct = 6e5,
    ut = mt(U),
    dt = !1;

function ft(t) {
    return null != t && D(t);
}

function ht(t) {
    return null != t && p(t);
}

function lt(t) {
    return null != t && l(t);
}

function pt(t) {
    return lt(t) && 2 == t.length;
}

function mt(t) {
    var e = r(K);
    if (e && T(e)) return e[t];
}

function yt(t) {
    var e = r(K);
    if (((e && T(e)) || (e = {}), t)) for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
    o(K, e);
}

function vt(t, r) {
    var i = this,
        o = {};
    t.forEach(function (t) {
        var e = t.key,
            n = t.storeKey,
            a = t.validFunc;
        !!a && a.call(i, r[e]) && ((nt[e] = r[e]), (o[n] = r[e]));
    }),
        yt(o);
}

function gt(t) {
    nt.key &&
        nt.beacon &&
        i.request({
            url: ''.concat(nt.beacon, '/mp-config/config/pullSampling?encodeMpId=').concat(nt.key),
            method: 'GET',
            _no_record: !0,
            success: function (t) {
                var e = t.data || {},
                    n = e.data;
                200 === e.code &&
                    n &&
                    (ft(n.sampling) && ((ut = n.sampling), yt(a({}, U, ut))),
                    vt(
                        [
                            {
                                key: 'setdataThreshold',
                                storeKey: J,
                                validFunc: ft
                            },
                            {
                                key: 'setdataTrace',
                                storeKey: V,
                                validFunc: ht
                            },
                            {
                                key: 'setdataTraceHint',
                                storeKey: X,
                                validFunc: ht
                            },
                            {
                                key: 'ignoreErrorCodes',
                                storeKey: Q,
                                validFunc: lt
                            },
                            {
                                key: 'setdataTimeInterval',
                                storeKey: W,
                                validFunc: pt
                            }
                        ],
                        n
                    ));
            },
            complete: function () {
                t && t(ut);
            }
        });
}

function Tt() {
    ut = ut || +nt.sampleRate || 1;
    var t = Math.random();
    dt = t <= ut;
}

function Dt() {
    return {
        uniqueId: 0,
        requestId: 0,
        apiId: 0,
        otherActions: [],
        eventActions: [],
        setData: {
            threshold: st(nt.setdataThreshold, mt(J), z),
            setDataTrace: st(nt.setdataTrace, mt(V), Y),
            setDataTraceHint: st(nt.setdataTraceHint, mt(X), B),
            setDataTimeInterval: st(nt.setdataTimeInterval, mt(W), Z),
            stuck: !1,
            max: 0,
            currentSegmentTime: 0,
            data: {},
            requestBridge: []
        },
        reqStat: {
            currentSegmentTime: 0,
            data: {}
        },
        lastSetDataInOnReady: 0,
        stuck: !1,
        jsError: !1,
        netError: !1,
        recordFirstLoad: !1
    };
}

function bt() {
    return {
        stuck: !1,
        firstLoad: 0,
        jsError: !1,
        netError: !1
    };
}

setInterval(gt, ct);
var qt = {},
    St = [],
    xt = 0,
    It = {},
    Et = Dt(),
    kt = bt(),
    _t = {
        canSend: !1,
        sent: !1,
        apiRemain: 0,
        needClearDeferredData: !1
    };

function At() {
    (qt = {}), (St = []), (xt = 0), (_t.apiRemain = 0), (Et = Dt()), (_t.needClearDeferredData = !0);
}

function Ot() {
    kt = bt();
}

function Ct(t) {
    var e;
    Et.eventActions || (Et.eventActions = []),
        Et.otherActions || (Et.otherActions = []),
        t &&
            (t.type === N
                ? ((e = (nt && nt.eventMaxSize) || R), Et.eventActions && Et.eventActions.length >= e && Et.eventActions.shift(), Et.eventActions.push(t))
                : Et.otherActions.push(t));
}

function Ft(t, e) {
    for (var n in e)
        e.hasOwnProperty(n) &&
            e[n] &&
            0 < e[n].count &&
            t.push(
                Object.assign(e[n] || {}, {
                    timestamp: +n
                })
            );
}

function Lt() {
    var t = [],
        e = [];
    Ft(t, Et.setData.data), Ft(e, Et.reqStat.data);
    var n,
        a,
        r = {
            metric: {
                jsError: St && 0 < St.length,
                netError: Et.netError,
                stuck: Et.stuck
            }
        };
    return (
        0 < t.length &&
            (r.setData = {
                threshold: st(Et.setData.threshold, z),
                setDataTrace: st(Et.setData.setDataTrace, Y),
                setDataTraceHint: st(Et.setData.setDataTraceHint, B),
                setDataTimeInterval: st(Et.setData.setDataTimeInterval, Z),
                max: Et.setData.max,
                requestBridge: Et.setData.requestBridge,
                data: t
            }),
        0 < e.length && (r.reqStat = e),
        !qt.onLoad || ((a = (a = Et.lastSetDataInOnReady) || qt.onReady) && ((n = 0 < (n = a - qt.onLoad) ? n : 0), (r.metric.firstLoad = n))),
        (kt = r.metric),
        r
    );
}

function Pt() {
    xt = m();
}

var Mt = {
    uid: Rt(),
    sid: x(),
    v: '1.3.7',
    at: 'wx'
};

function Rt() {
    var t = r(F);
    return t || ((t = x()), o(F, t)), t;
}

function Nt(t) {
    var e;
    dt &&
        (((e = Object.assign(
            {},
            Mt,
            s || {},
            {
                key: nt.key
            },
            t || {}
        )).launch = !t),
        e.launch && (e.launchOptions = v.launchOptions),
        i.request({
            url: ''.concat(nt.beacon, '/mp-app'),
            data: e,
            method: 'POST',
            _no_record: !0,
            success: function () {}
        }));
}

function wt(t) {
    var e, n;
    dt &&
        (P === t && (_t.canSend = !0),
        !_t.sent &&
            _t.canSend &&
            ((e = Object.assign(
                {},
                {
                    path: It.current,
                    pageEvent: Object.assign({}, qt),
                    errs: St.slice(),
                    fromPath: It.prev || '',
                    actions: (Et.eventActions || []).concat(Et.otherActions || [])
                },
                Object.assign({}, Mt, s || {}, {
                    key: nt.key
                }),
                0 < xt
                    ? {
                          ct: xt
                      }
                    : {},
                Lt()
            )),
            (n = d()) && (e.routeTrack = n),
            i.request({
                url: ''.concat(nt.beacon, '/mp-page'),
                data: e,
                method: 'POST',
                _no_record: !0,
                success: function () {}
            }),
            At(),
            (_t.sent = !0),
            (_t.canSend = !1)));
}

function jt(t) {
    Tt();
    var e = t.path,
        n = t.query,
        a = t.scene;
    (s.openPath = e),
        nt.disableFetchQuery || (s.query = n),
        (s.scene = a),
        (v.launchOptions = t),
        i.getNetworkType({
            success: function (t) {
                s.networkType = t.networkType;
            },
            complete: function () {
                Nt();
            }
        });
}

function Ht(t) {
    var e,
        n = '',
        a = '';
    h(t) ? (n = t) : t && ((n = t.stack), (a = t.message)),
        n &&
            ((e = {
                time: m(),
                stack: n
            }),
            a && (e.msg = a),
            St.push(e));
}

function zt() {
    var t = d();
    u();
    var e = It.current;
    (It.prev = ''),
        (It.current = ''),
        Nt({
            routeTrack: t,
            closePath: e,
            metric: kt
        });
}

function Yt(t, e) {
    (t = t.split('.')), (e = e.split('.'));

    for (var n = Math.max(t.length, e.length); t.length < n; ) t.push('0');

    for (; e.length < n; ) e.push('0');

    for (var a = 0; a < n; a++) {
        var r = parseInt(t[a]),
            i = parseInt(e[a]);
        if (i < r) return 1;
        if (r < i) return -1;
    }

    return 0;
}

function Bt() {
    return 0 <= Gt(s, M);
}

function Gt(t, e) {
    var n = '';
    return t && t.system && (n = t.system.SDKVersion), n && e ? Yt(n, e) : -1;
}

var Kt = [
    {
        name: 'onLaunch',
        handler: jt
    },
    {
        name: 'onError',
        handler: Ht
    },
    {
        name: 'onHide',
        handler: zt
    }
];

function Ut(e) {
    return (
        Kt.forEach(function (t) {
            S(t, e);
        }),
        e
    );
}

function Jt(t) {
    return Bt() || !it() ? t : Ut.apply(this, arguments);
}

function Vt() {
    var e = App;

    App = function (t) {
        if (((t = Ut(t)), e)) return e.call(this, t);
    };
}

function Xt(t) {
    return nt.ignoredPages && l(nt.ignoredPages) ? nt.ignoredPages.indexOf(t) < 0 : !nt.pages || !l(nt.pages) || -1 < nt.pages.indexOf(t);
}

function Qt(t, e) {
    if (!T(e)) return t;

    try {
        var n = Object.keys(e)
            .map(function (t) {
                return ''.concat(t, '=').concat(e[t]);
            })
            .join('&');
        n && (t += '?'.concat(n));
    } catch (t) {}

    return t;
}

function Wt() {
    var c = this.setData,
        u = Et.setData.threshold,
        d = Et.setData.setDataTrace,
        f = Et.setData.setDataTraceHint,
        h = Et.setData.setDataTimeInterval;

    this.setData = function () {
        var a = arguments[0],
            r = arguments[1],
            t = m(),
            i = {
                start: t
            },
            o = v.context,
            s = o && o.type === w && o.data && o.data.recordFirstLoad;
        (Et.recordFirstLoad || s) && (i.calcFirstLoad = !0);

        try {
            var e = Et.setData.currentSegmentTime;
            1e3 < t - e
                ? ((Et.setData.currentSegmentTime = t),
                  (Et.setData.data[t] = {
                      count: 0,
                      grade: {
                          good: {
                              count: 0
                          },
                          normal: {
                              count: 0
                          },
                          bad: {
                              count: 0
                          }
                      },
                      traces: []
                  }),
                  (i.segmentTime = t))
                : (i.segmentTime = e);
        } catch (t) {}

        function n() {
            try {
                (i.end = m()), i.calcFirstLoad && i.end > Et.lastSetDataInOnReady && (Et.lastSetDataInOnReady = i.end), (i.duration = i.end - i.start);
                var t = Et.setData.data[i.segmentTime];
                if (
                    (t.count++,
                    i.duration > Et.setData.max && (Et.setData.max = i.duration),
                    i.duration > h[1] ? t.grade.bad.count++ : i.duration > h[0] ? t.grade.normal.count++ : t.grade.good.count++,
                    i.duration > u && (Et.stuck || (Et.stuck = !0), t.traces.length < G && d))
                )
                    try {
                        var e = k(a, !0),
                            n = {
                                timestamp: i.start,
                                duration: i.duration,
                                size: e.value.length
                            };
                        f && (n.hint = e.value.substring(0, 200)), e.error && (n.error = e.error), t.traces.push(n);
                    } catch (t) {}
                s &&
                    Et.setData.requestBridge.push({
                        start: i.start,
                        end: i.end,
                        requestId: o.data.requestId,
                        url: o.data.url
                    });
            } catch (t) {}

            return r && r.apply(this, arguments);
        }

        return c.call(this, arguments[0], n);
    };
}

function Zt() {
    Xt(this.route) &&
        (_t.needClearDeferredData && (Ot(), (_t.needClearDeferredData = !1)),
        (Et.recordFirstLoad = !0),
        Wt.call(this),
        (qt.onLoad = m()),
        (this[et] = Qt(this.route, arguments[0])));
}

function $t() {
    var t;
    Xt(this.route) &&
        (_t.needClearDeferredData && (Ot(), (_t.needClearDeferredData = !1)),
        (qt.onShow = m()),
        c((t = this[et] || this.route)),
        (It.prev = It.current),
        (It.current = t),
        (_t.sent = !1));
}

function te() {
    Xt(this.route) && (qt.onReady = m());
}

function ee() {
    Xt(this.route) && (Et.recordFirstLoad = !1);
}

function ne() {
    Xt(this.route) && ((qt.onHide = m()), wt(P));
}

function ae() {
    Xt(this.route) && ((qt.onUnload = m()), wt(P));
}

var re = [
    {
        name: 'onLoad',
        handler: Zt
    },
    {
        name: 'onShow',
        handler: $t
    },
    {
        name: 'onReady',
        handler: te,
        afterHandler: ee
    },
    {
        name: 'onHide',
        handler: ne
    },
    {
        name: 'onUnload',
        handler: ae
    }
];

function ie(t, e) {
    for (var n in t) {
        var a;
        t.hasOwnProperty(n) && g(t[n]) && !t[n]._ty_hook && g(e) && ((a = t[n]), (t[n] = e.call(this, n, a)), (t[n]._ty_hook = !0));
    }
}

var oe = [w, j, H];

function se() {
    var e = {};
    return (
        oe.forEach(function (t) {
            e[t] = {
                current: 0,
                children: 0
            };
        }),
        e
    );
}

function ce(t, e) {
    for (var n = 0; n < t.length; n++)
        if (t[n].cid === e.id) {
            e.requests && 0 < e.requests.length && (t[n].requests = e.requests), e.apis && 0 < e.apis.length && (t[n].apis = e.apis);
            break;
        }
}

function ue(t) {
    (t = t || {}),
        (this.id = ++Et.uniqueId),
        (this.parent = t.parent || null),
        (this.name = t.name || '<root>'),
        (this.type = t.type || N),
        (this.subType = this.type === N ? t.subType || 'tap' : t.subType),
        (this.requests = []),
        (this.apis = []),
        (this.remain = se()),
        (this.s = m()),
        (this.e = null),
        (this.data = t.data),
        (this.closed = !1),
        (this.path = It.current),
        (this.prevPath = It.prev),
        (this.dataComposed = t.dataComposed || !1);
}

(ue.prototype.end = function (t) {
    var e;
    this.closed ||
        (t && ((e = this.getItemsByType(t.type)) && 0 < e.length && ce(e, t), this.updateRemain(-1, t.type)),
        this.isNoRemain() && ((this.e = m()), (this.closed = !0), this.parent ? this.parent.end(this) : (Ct(this.composeActionData()), (v.context = null))));
}),
    (ue.prototype.getItemsByType = function (t) {
        var e;
        return t === w ? (e = this.requests) : t === j && (e = this.apis), e;
    }),
    (ue.prototype.isNoRemain = function (t) {
        var e = !0;

        for (var n in this.remain) {
            if (this.remain.hasOwnProperty(n))
                if (!(this.remain[n].current <= 0 && (!!t || this.remain[n].children <= 0))) {
                    e = !1;
                    break;
                }
        }

        return e;
    }),
    (ue.prototype.setData = function (t) {
        this.data = t;
    }),
    (ue.prototype.hasPrevAssignedData = function () {
        return (this.requests && 0 < this.requests.length) || (this.apis && 0 < this.apis.length);
    }),
    (ue.prototype.composeActionData = function () {
        var t = {
            id: this.id,
            name: this.name,
            type: this.type,
            start: this.s,
            end: this.e,
            duration: 0 < this.e - this.s ? this.e - this.s : 0,
            path: this.path,
            prevPath: this.prevPath
        };
        return (
            this.requests && 0 < this.requests.length && (t.requests = this.requests),
            this.apis && 0 < this.apis.length && (t.apis = this.apis),
            this.data && (t.data = this.data),
            (this.type !== w && this.type !== j) || (delete (t = Object.assign({}, t, this.data)).data, this.type === w && delete t.name),
            t
        );
    }),
    (ue.prototype.canEnd = function () {
        return this.isNoRemain(!0);
    }),
    (ue.prototype.isEventChildContext = function () {
        for (var t = this.parent, e = !1; null != t; ) {
            if (t.type === N) {
                e = !0;
                break;
            }

            t = t.parent;
        }

        return e;
    }),
    (ue.prototype.updateRemain = function (t, e) {
        e = e || w;
        var n = t || 0;
        this.remain[e].current = this.remain[e].current + n;

        for (var a = this.parent; a; ) (a.remain[e].children = a.remain[e].children + n), (a = a.parent);
    }),
    Object.defineProperty(ue.prototype, 'current', {
        get: function () {
            return v.context;
        },
        enumerable: !0,
        configurable: !0
    });
var de = 'tyname';

function fe(t) {
    return !t || 'tap' !== t.type || !T(t.target) || !T(t.currentTarget) || null == t.timeStamp;
}

function he(t, e) {
    var n,
        a = t.target || {},
        r = a.offsetLeft,
        i = a.offsetTop,
        o = a.id,
        s = a.dataset,
        c = t.detail || {},
        u = c.x,
        d = c.y;
    t._relatedInfo && (n = t._relatedInfo.anchorTargetText);
    var f = {
            target: {
                offsetLeft: r,
                offsetTop: i,
                id: o,
                x: u,
                y: d
            },
            dataset: {
                name: s[de],
                targetName: n,
                methodName: e
            }
        },
        h = e || '';
    v.context = new ue({
        name: h,
        type: N,
        subType: t.type,
        data: f,
        dataComposed: !0
    });
}

function le() {
    v.context && v.context.canEnd() && v.context.end(), (v.context = null);
}

function pe(a, r) {
    return function () {
        var t,
            e = arguments[0] || {},
            n = fe(e);
        if (!n)
            try {
                he.call(this, e, a);
            } catch (t) {}

        try {
            t = r.apply(this, arguments);
        } finally {
            if (!n)
                try {
                    le.call(this);
                } catch (t) {}
        }

        return t;
    };
}

function me(e) {
    var n = v.context;
    return function () {
        var t;
        v.context = n;

        try {
            t = e.apply(this, arguments);
        } finally {
            v.context = null;
        }

        return t;
    };
}

function ye(e) {
    return (
        re.forEach(function (t) {
            S(t, e);
        }),
        ie(e, pe),
        (e[C] = Pt),
        e
    );
}

function ve(t) {
    return Bt() || !it() ? t : ye.apply(this, arguments);
}

function ge() {
    var e = Page;

    Page = function (t) {
        if (((t = ye(t)), e)) return e.call(this, t);
    };
}

function Te(t) {
    v.context = t.context;
}

function De() {
    v.context && v.context.canEnd() && v.context.end();
}

var be = i.request;

function qe(t, e) {
    if (!t) return null;
    var n = null,
        a = E(t['X-Tingyun-Tx-Data']);
    return a && a.r && _(a.r) === _(e) && (n = a), n;
}

function Se(t, e) {
    nt.id && (t.header['X-Tingyun-Id'] = ''.concat(nt.id, ';r=').concat(e.r));
}

function xe(t) {
    if (!t) return 0;
    var e = t.header,
        n = t.data,
        a = 0;
    return ((a = +(e && e['Content-Length'])) && D(a) && !Number.isNaN(a)) || (a = A(n) || 0), a;
}

function Ie(t, e) {
    var n = {},
        a = qe(t.header, e.r);
    return a && ((n.s_id = a.id), (n.s_name = a.action), a.time && ((n.s_du = a.time.duration), (n.s_qu = a.time.qu)), (n.t_id = a.trId)), n;
}

function Ee(t, e, n) {
    return {
        requestId: t.requestId,
        type: w,
        url: t.url,
        method: t.method,
        start: t.start,
        end: t.end,
        cbTime: t.cbTime,
        duration: 0 < t.end - t.start ? t.end - t.start : 0,
        send: A(e.data),
        rec: xe(n),
        statusCode: t.statusCode || 0,
        failMessage: t.failMessage || '',
        cid: t.cid
    };
}

function ke(t, e) {
    var n;
    t.context ||
        ((n = ''.concat(t.url, '-').concat(t.requestId)),
        (t.context = new ue({
            parent: e,
            name: n,
            type: w,
            data: t.data
        })));
}

var _e = function (t) {
    var e,
        n,
        a,
        h,
        r,
        i,
        l,
        p = t || {};
    return (
        !p._no_record &&
            p.url &&
            it() &&
            (1e3 < (e = m()) - (n = Et.reqStat.currentSegmentTime) &&
                ((n = e),
                (Et.reqStat.currentSegmentTime = e),
                (Et.reqStat.data[e] = {
                    count: 0
                })),
            Et.reqStat.data[n].count++,
            (a = v.context),
            ((h = {
                requestId: ++Et.requestId,
                url: p.url,
                method: (p.method && p.method.toUpperCase()) || 'GET',
                callbackContextCreated: !1,
                cbTime: 0,
                recordFirstLoad: Et.recordFirstLoad,
                data: {}
            }).data = {
                url: h.url,
                requestId: h.requestId,
                recordFirstLoad: h.recordFirstLoad
            }),
            ke(h, a),
            h.context && (h.cid = h.context.id),
            (h.r = m() % 1e9),
            (p.header = p.header || {}),
            Se(p, h),
            (r = p.success),
            (i = p.fail),
            (l = p.complete),
            (p.success = me(function () {
                var t;

                if ((h.end || (h.end = m()), Te(h), r)) {
                    var e = m();

                    try {
                        t = r.apply(this, arguments);
                    } finally {
                        var n = m() - e;
                        0 < n && (h.cbTime += n);
                    }
                }

                return t;
            })),
            (p.fail = me(function () {
                var t;

                if ((h.end || (h.end = m()), Te(h), i)) {
                    var e = m();

                    try {
                        t = i.apply(this, arguments);
                    } finally {
                        var n = m() - e;
                        0 < n && (h.cbTime += n);
                    }
                }

                return t;
            })),
            (p.complete = me(function (t) {
                var e, n;
                h.end || (h.end = m()), (h.statusCode = y(t));
                var a = nt[L];
                if (a && g(a))
                    try {
                        var r = a.apply(this, arguments);
                        T(r) &&
                            (n = {
                                custom: r
                            });
                    } catch (t) {}

                if ((Te(h), l)) {
                    var i = m();

                    try {
                        e = l.apply(this, arguments);
                    } finally {
                        var o = m() - i;
                        0 < o && (h.cbTime += o);
                    }
                }

                var s,
                    c = t,
                    u = !1;
                400 <= (c = c || {}).statusCode && (nt.ignoreErrorCodes || []).indexOf(c.statusCode) < 0
                    ? ((u = !0), (s = c.data), (h.failMessage = O(s, nt.requestFailMessageSize)))
                    : c.errMsg && !c.statusCode && ((u = !0), (h.failMessage = c.errMsg.substring(0, nt.requestFailMessageSize))),
                    u && !Et.netError && (Et.netError = !0);
                var d = Ie(c, h),
                    f = Ee(h, p, c);
                return h.context && (h.context.dataComposed = !0), Object.assign(h.data, f, d || {}, n || {}), De(), e;
            })),
            (h.start = e),
            a && (a.updateRemain(1), a.requests.push(h.data))),
        be.apply(this, arguments)
    );
};

function Ae() {
    Object.defineProperty(i, 'request', {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: _e
    });
}

function Oe(e) {
    return (
        e.methods || (e.methods = {}),
        re.forEach(function (t) {
            S(t, e.methods);
        }),
        ie(e.methods, pe),
        e
    );
}

function Ce(t) {
    return Bt() || !it() ? t : Oe.apply(this, arguments);
}

function Fe() {
    var e = Component;

    Component = function (t) {
        (t = Oe(t)), e && e.call(this, t);
    };
}

function Le(t, e) {
    (s.uid = t), o(F, t);
}

function Pe() {
    return v.context;
}

var Me,
    Re = {
        version: '1.3.7',
        setUser: Le,
        hookApp: Jt,
        hookPage: ve,
        hookComponent: Ce,
        request: _e,
        getContext: Pe
    },
    Ne = ['success', 'fail'],
    we = [],
    je = {
        requestPayment: {
            fail: function (t) {
                var e = arguments && t,
                    n = 'fail';
                return e && T(e) && 'requestPayment:fail cancel' === e.errMsg && (n = 'cancel'), n;
            }
        }
    };

function He() {
    (Me = nt.hookApis || e()).forEach(function (t) {
        -1 < we.indexOf(t) || 'request' === t || we.push(t);
    });
}

function ze(t) {
    return {
        apiId: t.apiId,
        type: j,
        name: t.name,
        success: t.success || 0,
        fail: t.fail || 0,
        cancel: t.cancel || 0,
        start: t.start,
        end: t.end,
        duration: 0 < t.end - t.start ? t.end - t.start : 0,
        count: 1,
        failMessage: t.failMessage || '',
        cid: t.cid
    };
}

function Ye(t, e) {
    var n;
    t.context ||
        ((n = ''.concat(t.name, '-').concat(t.apiId)),
        (t.context = new ue({
            parent: e,
            name: n,
            type: j,
            data: t.data
        })));
}

function Be(r) {
    var n = i[r];
    return function () {
        var t = arguments[0] || {},
            e = v.context,
            a = {
                apiId: ++Et.apiId,
                name: r,
                data: {}
            };
        return (
            Ye(a, e),
            a.context && (a.cid = a.context.id),
            Ne.forEach(function (n) {
                t[n] = me(
                    b(t[n], function () {
                        var t, e;
                        a.end || (a.end = m()),
                            Te(a),
                            (t = je[r] && je[r][n] && g(je[r][n]) ? je[r][n].apply(this, arguments) : n) && (a[t] = 1),
                            'fail' === t && ((e = arguments && arguments[0]), (a.failMessage = O(e, nt.apiFailMessageSize)));
                    })
                );
            }),
            (t.complete = me(
                q(
                    t.complete,
                    function () {
                        a.end || (a.end = m()), Te(a);
                    },
                    function () {
                        Object.assign(a.data, ze(a)), a.context && (a.context.dataComposed = !0), De();
                    }
                )
            )),
            e && (e.updateRemain(1, j), e.apis.push(a.data)),
            (a.start = m()),
            n.apply(this, arguments)
        );
    };
}

function Ge(t) {
    t &&
        i[t] &&
        Object.defineProperty(i, t, {
            configurable: !0,
            enumerable: !0,
            writable: !0,
            value: Be(t)
        });
}

function Ke() {
    Me || He();
    var e = {};
    return (
        we.forEach(function (t) {
            e[t] = Be(t);
        }),
        e
    );
}

function Ue() {
    Me || He(),
        we.forEach(function (t) {
            Ge(t);
        });
}

function Je(t) {
    (t && !Bt()) || (Vt(), ge(), Ae(), Fe(), Ue()), t && Object.assign(Re, Ke() || {});
}

function Ve(t) {
    var e;
    it() || (rt(t || {}), ot(!0), gt(), (e = !0), null != nt.plugin && (e = nt.plugin), Je(e));
}

function Xe() {
    return (Re.config = Ve), Re;
}

i.onNetworkStatusChange(function (t) {
    s.networkType = t.networkType;
});
var Qe = Xe();
module.exports = Qe;
