const fr = (e) => e instanceof HTMLElement, br = (e, t = [], i = []) => {
  const a = {
    ...e
  }, n = [], o = [], s = () => ({ ...a }), r = () => {
    const m = [...n];
    return n.length = 0, m;
  }, l = () => {
    const m = [...o];
    o.length = 0, m.forEach(({ type: g, data: b }) => {
      p(g, b);
    });
  }, p = (m, g, b) => {
    if (b && !document.hidden) {
      o.push({ type: m, data: g });
      return;
    }
    u[m] && u[m](g), n.push({
      type: m,
      data: g
    });
  }, c = (m, ...g) => h[m] ? h[m](...g) : null, d = {
    getState: s,
    processActionQueue: r,
    processDispatchQueue: l,
    dispatch: p,
    query: c
  };
  let h = {};
  t.forEach((m) => {
    h = {
      ...m(a),
      ...h
    };
  });
  let u = {};
  return i.forEach((m) => {
    u = {
      ...m(p, c, a),
      ...u
    };
  }), d;
}, yr = (e, t, i) => {
  if (typeof i == "function") {
    e[t] = i;
    return;
  }
  Object.defineProperty(e, t, { ...i });
}, ae = (e, t) => {
  for (const i in e)
    e.hasOwnProperty(i) && t(i, e[i]);
}, nt = (e) => {
  const t = {};
  return ae(e, (i) => {
    yr(t, i, e[i]);
  }), t;
}, ue = (e, t, i = null) => {
  if (i === null)
    return e.getAttribute(t) || e.hasAttribute(t);
  e.setAttribute(t, i);
}, vr = "http://www.w3.org/2000/svg", Er = ["svg", "path"], po = (e) => Er.includes(e), Pi = (e, t, i = {}) => {
  typeof t == "object" && (i = t, t = null);
  const a = po(e) ? document.createElementNS(vr, e) : document.createElement(e);
  return t && (po(e) ? ue(a, "class", t) : a.className = t), ae(i, (n, o) => {
    ue(a, n, o);
  }), a;
}, xr = (e) => (t, i) => {
  typeof i < "u" && e.children[i] ? e.insertBefore(t, e.children[i]) : e.appendChild(t);
}, Tr = (e, t) => (i, a) => (typeof a < "u" ? t.splice(a, 0, i) : t.push(i), i), Sr = (e, t) => (i) => (t.splice(t.indexOf(i), 1), i.element.parentNode && e.removeChild(i.element), i), wr = typeof window < "u" && typeof window.document < "u", Mn = () => wr, Ir = Mn() ? Pi("svg") : {}, Cr = "children" in Ir ? (e) => e.children.length : (e) => e.childNodes.length, Ln = (e, t, i, a) => {
  const n = i[0] || e.left, o = i[1] || e.top, s = n + e.width, r = o + e.height * (a[1] || 1), l = {
    // the rectangle of the element itself
    element: {
      ...e
    },
    // the rectangle of the element expanded to contain its children, does not include any margins
    inner: {
      left: e.left,
      top: e.top,
      right: e.right,
      bottom: e.bottom
    },
    // the rectangle of the element expanded to contain its children including own margin and child margins
    // margins will be added after we've recalculated the size
    outer: {
      left: n,
      top: o,
      right: s,
      bottom: r
    }
  };
  return t.filter((p) => !p.isRectIgnored()).map((p) => p.rect).forEach((p) => {
    ho(l.inner, { ...p.inner }), ho(l.outer, { ...p.outer });
  }), uo(l.inner), l.outer.bottom += l.element.marginBottom, l.outer.right += l.element.marginRight, uo(l.outer), l;
}, ho = (e, t) => {
  t.top += e.top, t.right += e.left, t.bottom += e.top, t.left += e.left, t.bottom > e.bottom && (e.bottom = t.bottom), t.right > e.right && (e.right = t.right);
}, uo = (e) => {
  e.width = e.right - e.left, e.height = e.bottom - e.top;
}, ht = (e) => typeof e == "number", Rr = (e, t, i, a = 1e-3) => Math.abs(e - t) < a && Math.abs(i) < a, _r = (
  // default options
  ({ stiffness: e = 0.5, damping: t = 0.75, mass: i = 10 } = {}) => {
    let a = null, n = null, o = 0, s = !1;
    const p = nt({
      interpolate: (c, d) => {
        if (s) return;
        if (!(ht(a) && ht(n))) {
          s = !0, o = 0;
          return;
        }
        const h = -(n - a) * e;
        o += h / i, n += o, o *= t, Rr(n, a, o) || d ? (n = a, o = 0, s = !0, p.onupdate(n), p.oncomplete(n)) : p.onupdate(n);
      },
      target: {
        set: (c) => {
          if (ht(c) && !ht(n) && (n = c), a === null && (a = c, n = c), a = c, n === a || typeof a > "u") {
            s = !0, o = 0, p.onupdate(n), p.oncomplete(n);
            return;
          }
          s = !1;
        },
        get: () => a
      },
      resting: {
        get: () => s
      },
      onupdate: (c) => {
      },
      oncomplete: (c) => {
      }
    });
    return p;
  }
), Mr = (e) => e < 0.5 ? 2 * e * e : -1 + (4 - 2 * e) * e, Lr = (
  // default values
  ({ duration: e = 500, easing: t = Mr, delay: i = 0 } = {}) => {
    let a = null, n, o, s = !0, r = !1, l = null;
    const c = nt({
      interpolate: (d, h) => {
        s || l === null || (a === null && (a = d), !(d - a < i) && (n = d - a - i, n >= e || h ? (n = 1, o = r ? 0 : 1, c.onupdate(o * l), c.oncomplete(o * l), s = !0) : (o = n / e, c.onupdate((n >= 0 ? t(r ? 1 - o : o) : 0) * l))));
      },
      target: {
        get: () => r ? 0 : l,
        set: (d) => {
          if (l === null) {
            l = d, c.onupdate(d), c.oncomplete(d);
            return;
          }
          d < l ? (l = 1, r = !0) : (r = !1, l = d), s = !1, a = null;
        }
      },
      resting: {
        get: () => s
      },
      onupdate: (d) => {
      },
      oncomplete: (d) => {
      }
    });
    return c;
  }
), mo = {
  spring: _r,
  tween: Lr
}, kr = (e, t, i) => {
  const a = e[t] && typeof e[t][i] == "object" ? e[t][i] : e[t] || e, n = typeof a == "string" ? a : a.type, o = typeof a == "object" ? { ...a } : {};
  return mo[n] ? mo[n](o) : null;
}, Na = (e, t, i, a = !1) => {
  t = Array.isArray(t) ? t : [t], t.forEach((n) => {
    e.forEach((o) => {
      let s = o, r = () => i[o], l = (p) => i[o] = p;
      typeof o == "object" && (s = o.key, r = o.getter || r, l = o.setter || l), !(n[s] && !a) && (n[s] = {
        get: r,
        set: l
      });
    });
  });
}, Ar = ({ mixinConfig: e, viewProps: t, viewInternalAPI: i, viewExternalAPI: a }) => {
  const n = { ...t }, o = [];
  return ae(e, (s, r) => {
    const l = kr(r);
    if (!l)
      return;
    l.onupdate = (c) => {
      t[s] = c;
    }, l.target = n[s], Na([{
      key: s,
      setter: (c) => {
        l.target !== c && (l.target = c);
      },
      getter: () => t[s]
    }], [i, a], t, !0), o.push(l);
  }), {
    write: (s) => {
      let r = document.hidden, l = !0;
      return o.forEach((p) => {
        p.resting || (l = !1), p.interpolate(s, r);
      }), l;
    },
    destroy: () => {
    }
  };
}, Pr = (e) => (t, i) => {
  e.addEventListener(t, i);
}, zr = (e) => (t, i) => {
  e.removeEventListener(t, i);
}, Dr = ({
  mixinConfig: e,
  viewProps: t,
  viewInternalAPI: i,
  viewExternalAPI: a,
  viewState: n,
  view: o
}) => {
  const s = [], r = Pr(o.element), l = zr(o.element);
  return a.on = (p, c) => {
    s.push({
      type: p,
      fn: c
    }), r(p, c);
  }, a.off = (p, c) => {
    s.splice(s.findIndex((d) => d.type === p && d.fn === c), 1), l(p, c);
  }, {
    write: () => !0,
    destroy: () => {
      s.forEach((p) => {
        l(p.type, p.fn);
      });
    }
  };
}, Or = ({ mixinConfig: e, viewProps: t, viewExternalAPI: i }) => {
  Na(e, i, t);
}, Ee = (e) => e != null, Fr = {
  opacity: 1,
  scaleX: 1,
  scaleY: 1,
  translateX: 0,
  translateY: 0,
  rotateX: 0,
  rotateY: 0,
  rotateZ: 0,
  originX: 0,
  originY: 0
}, Br = ({ mixinConfig: e, viewProps: t, viewInternalAPI: i, viewExternalAPI: a, view: n }) => {
  const o = { ...t }, s = {};
  Na(e, [i, a], t);
  const r = () => [t.translateX || 0, t.translateY || 0], l = () => [t.scaleX || 0, t.scaleY || 0], p = () => n.rect ? Ln(n.rect, n.childViews, r(), l()) : null;
  return i.rect = { get: p }, a.rect = { get: p }, e.forEach((c) => {
    t[c] = typeof o[c] > "u" ? Fr[c] : o[c];
  }), {
    write: () => {
      if (Nr(s, t))
        return Vr(n.element, t), Object.assign(s, { ...t }), !0;
    },
    destroy: () => {
    }
  };
}, Nr = (e, t) => {
  if (Object.keys(e).length !== Object.keys(t).length)
    return !0;
  for (const i in t)
    if (t[i] !== e[i])
      return !0;
  return !1;
}, Vr = (e, {
  opacity: t,
  perspective: i,
  translateX: a,
  translateY: n,
  scaleX: o,
  scaleY: s,
  rotateX: r,
  rotateY: l,
  rotateZ: p,
  originX: c,
  originY: d,
  width: h,
  height: u
}) => {
  let m = "", g = "";
  (Ee(c) || Ee(d)) && (g += `transform-origin: ${c || 0}px ${d || 0}px;`), Ee(i) && (m += `perspective(${i}px) `), (Ee(a) || Ee(n)) && (m += `translate3d(${a || 0}px, ${n || 0}px, 0) `), (Ee(o) || Ee(s)) && (m += `scale3d(${Ee(o) ? o : 1}, ${Ee(s) ? s : 1}, 1) `), Ee(p) && (m += `rotateZ(${p}rad) `), Ee(r) && (m += `rotateX(${r}rad) `), Ee(l) && (m += `rotateY(${l}rad) `), m.length && (g += `transform:${m};`), Ee(t) && (g += `opacity:${t};`, t === 0 && (g += "visibility:hidden;"), t < 1 && (g += "pointer-events:none;")), Ee(u) && (g += `height:${u}px;`), Ee(h) && (g += `width:${h}px;`);
  const b = e.elementCurrentStyle || "";
  (g.length !== b.length || g !== b) && (e.style.cssText = g, e.elementCurrentStyle = g);
}, Gr = {
  styles: Br,
  listeners: Dr,
  animations: Ar,
  apis: Or
}, go = (e = {}, t = {}, i = {}) => (t.layoutCalculated || (e.paddingTop = parseInt(i.paddingTop, 10) || 0, e.marginTop = parseInt(i.marginTop, 10) || 0, e.marginRight = parseInt(i.marginRight, 10) || 0, e.marginBottom = parseInt(i.marginBottom, 10) || 0, e.marginLeft = parseInt(i.marginLeft, 10) || 0, t.layoutCalculated = !0), e.left = t.offsetLeft || 0, e.top = t.offsetTop || 0, e.width = t.offsetWidth || 0, e.height = t.offsetHeight || 0, e.right = e.left + e.width, e.bottom = e.top + e.height, e.scrollTop = t.scrollTop, e.hidden = t.offsetParent === null, e), de = (
  // default view definition
  ({
    // element definition
    tag: e = "div",
    name: t = null,
    attributes: i = {},
    // view interaction
    read: a = () => {
    },
    write: n = () => {
    },
    create: o = () => {
    },
    destroy: s = () => {
    },
    // hooks
    filterFrameActionsForChild: r = (u, m) => m,
    didCreateView: l = () => {
    },
    didWriteView: p = () => {
    },
    // rect related
    ignoreRect: c = !1,
    ignoreRectUpdate: d = !1,
    // mixins
    mixins: h = []
  } = {}) => (u, m = {}) => {
    const g = Pi(e, `filepond--${t}`, i), b = window.getComputedStyle(g, null), E = go();
    let f = null, v = !1;
    const x = [], S = [], y = {}, C = {}, T = [
      n
      // default writer
    ], w = [
      a
      // default reader
    ], D = [
      s
      // default destroy
    ], A = () => g, L = () => x.concat(), V = () => y, R = (G) => (Y, X) => Y(G, X), O = () => f || (f = Ln(E, x, [0, 0], [1, 1]), f), I = () => b, _ = () => {
      f = null, x.forEach((X) => X._read()), !(d && E.width && E.height) && go(E, g, b);
      const Y = { root: Q, props: m, rect: E };
      w.forEach((X) => X(Y));
    }, B = (G, Y, X) => {
      let se = Y.length === 0;
      return T.forEach((ie) => {
        ie({
          props: m,
          root: Q,
          actions: Y,
          timestamp: G,
          shouldOptimize: X
        }) === !1 && (se = !1);
      }), S.forEach((ie) => {
        ie.write(G) === !1 && (se = !1);
      }), x.filter((ie) => !!ie.element.parentNode).forEach((ie) => {
        ie._write(
          G,
          r(ie, Y),
          X
        ) || (se = !1);
      }), x.forEach((ie, It) => {
        ie.element.parentNode || (Q.appendChild(ie.element, It), ie._read(), ie._write(
          G,
          r(ie, Y),
          X
        ), se = !1);
      }), v = se, p({
        props: m,
        root: Q,
        actions: Y,
        timestamp: G
      }), se;
    }, F = () => {
      S.forEach((G) => G.destroy()), D.forEach((G) => {
        G({ root: Q, props: m });
      }), x.forEach((G) => G._destroy());
    }, W = {
      element: {
        get: A
      },
      style: {
        get: I
      },
      childViews: {
        get: L
      }
    }, N = {
      ...W,
      rect: {
        get: O
      },
      // access to custom children references
      ref: {
        get: V
      },
      // dom modifiers
      is: (G) => t === G,
      appendChild: xr(g),
      createChildView: R(u),
      linkView: (G) => (x.push(G), G),
      unlinkView: (G) => {
        x.splice(x.indexOf(G), 1);
      },
      appendChildView: Tr(g, x),
      removeChildView: Sr(g, x),
      registerWriter: (G) => T.push(G),
      registerReader: (G) => w.push(G),
      registerDestroyer: (G) => D.push(G),
      invalidateLayout: () => g.layoutCalculated = !1,
      // access to data store
      dispatch: u.dispatch,
      query: u.query
    }, Z = {
      element: {
        get: A
      },
      childViews: {
        get: L
      },
      rect: {
        get: O
      },
      resting: {
        get: () => v
      },
      isRectIgnored: () => c,
      _read: _,
      _write: B,
      _destroy: F
    }, K = {
      ...W,
      rect: {
        get: () => E
      }
    };
    Object.keys(h).sort((G, Y) => G === "styles" ? 1 : Y === "styles" ? -1 : 0).forEach((G) => {
      const Y = Gr[G]({
        mixinConfig: h[G],
        viewProps: m,
        viewState: C,
        viewInternalAPI: N,
        viewExternalAPI: Z,
        view: nt(K)
      });
      Y && S.push(Y);
    });
    const Q = nt(N);
    o({
      root: Q,
      props: m
    });
    const me = Cr(g);
    return x.forEach((G, Y) => {
      Q.appendChild(G.element, me + Y);
    }), l(Q), nt(Z);
  }
), Ur = (e, t, i = 60) => {
  const a = "__framePainter";
  if (window[a]) {
    window[a].readers.push(e), window[a].writers.push(t);
    return;
  }
  window[a] = {
    readers: [e],
    writers: [t]
  };
  const n = window[a], o = 1e3 / i;
  let s = null, r = null, l = null, p = null;
  const c = () => {
    document.hidden ? (l = () => window.setTimeout(() => d(performance.now()), o), p = () => window.clearTimeout(r)) : (l = () => window.requestAnimationFrame(d), p = () => window.cancelAnimationFrame(r));
  };
  document.addEventListener("visibilitychange", () => {
    p && p(), c(), d(performance.now());
  });
  const d = (h) => {
    r = l(d), s || (s = h);
    const u = h - s;
    u <= o || (s = h - u % o, n.readers.forEach((m) => m()), n.writers.forEach((m) => m(h)));
  };
  return c(), d(performance.now()), {
    pause: () => {
      p(r);
    }
  };
}, Se = (e, t) => ({ root: i, props: a, actions: n = [], timestamp: o, shouldOptimize: s }) => {
  n.filter((r) => e[r.type]).forEach(
    (r) => e[r.type]({ root: i, props: a, action: r.data, timestamp: o, shouldOptimize: s })
  ), t && t({ root: i, props: a, actions: n, timestamp: o, shouldOptimize: s });
}, fo = (e, t) => t.parentNode.insertBefore(e, t), bo = (e, t) => t.parentNode.insertBefore(e, t.nextSibling), ji = (e) => Array.isArray(e), Ze = (e) => e == null, Wr = (e) => e.trim(), Yi = (e) => "" + e, Hr = (e, t = ",") => Ze(e) ? [] : ji(e) ? e : Yi(e).split(t).map(Wr).filter((i) => i.length), kn = (e) => typeof e == "boolean", An = (e) => kn(e) ? e : e === "true", Te = (e) => typeof e == "string", Pn = (e) => ht(e) ? e : Te(e) ? Yi(e).replace(/[a-z]+/gi, "") : 0, ki = (e) => parseInt(Pn(e), 10), yo = (e) => parseFloat(Pn(e)), Wt = (e) => ht(e) && isFinite(e) && Math.floor(e) === e, vo = (e, t = 1e3) => {
  if (Wt(e))
    return e;
  let i = Yi(e).trim();
  return /MB$/i.test(i) ? (i = i.replace(/MB$i/, "").trim(), ki(i) * t * t) : /KB/i.test(i) ? (i = i.replace(/KB$i/, "").trim(), ki(i) * t) : ki(i);
}, ut = (e) => typeof e == "function", jr = (e) => {
  let t = self, i = e.split("."), a = null;
  for (; a = i.shift(); )
    if (t = t[a], !t)
      return null;
  return t;
}, Eo = {
  process: "POST",
  patch: "PATCH",
  revert: "DELETE",
  fetch: "GET",
  restore: "GET",
  load: "GET"
}, Yr = (e) => {
  const t = {};
  return t.url = Te(e) ? e : e.url || "", t.timeout = e.timeout ? parseInt(e.timeout, 10) : 0, t.headers = e.headers ? e.headers : {}, ae(Eo, (i) => {
    t[i] = $r(i, e[i], Eo[i], t.timeout, t.headers);
  }), t.process = e.process || Te(e) || e.url ? t.process : null, t.remove = e.remove || null, delete t.headers, t;
}, $r = (e, t, i, a, n) => {
  if (t === null)
    return null;
  if (typeof t == "function")
    return t;
  const o = {
    url: i === "GET" || i === "PATCH" ? `?${e}=` : "",
    method: i,
    headers: n,
    withCredentials: !1,
    timeout: a,
    onload: null,
    ondata: null,
    onerror: null
  };
  if (Te(t))
    return o.url = t, o;
  if (Object.assign(o, t), Te(o.headers)) {
    const s = o.headers.split(/:(.+)/);
    o.headers = {
      header: s[0],
      value: s[1]
    };
  }
  return o.withCredentials = An(o.withCredentials), o;
}, qr = (e) => Yr(e), Xr = (e) => e === null, be = (e) => typeof e == "object" && e !== null, Zr = (e) => be(e) && Te(e.url) && be(e.process) && be(e.revert) && be(e.restore) && be(e.fetch), ha = (e) => ji(e) ? "array" : Xr(e) ? "null" : Wt(e) ? "int" : /^[0-9]+ ?(?:GB|MB|KB)$/gi.test(e) ? "bytes" : Zr(e) ? "api" : typeof e, Kr = (e) => e.replace(/{\s*'/g, '{"').replace(/'\s*}/g, '"}').replace(/'\s*:/g, '":').replace(/:\s*'/g, ':"').replace(/,\s*'/g, ',"').replace(/'\s*,/g, '",'), Qr = {
  array: Hr,
  boolean: An,
  int: (e) => ha(e) === "bytes" ? vo(e) : ki(e),
  number: yo,
  float: yo,
  bytes: vo,
  string: (e) => ut(e) ? e : Yi(e),
  function: (e) => jr(e),
  serverapi: qr,
  object: (e) => {
    try {
      return JSON.parse(Kr(e));
    } catch {
      return null;
    }
  }
}, Jr = (e, t) => Qr[t](e), zn = (e, t, i) => {
  if (e === t)
    return e;
  let a = ha(e);
  if (a !== i) {
    const n = Jr(e, i);
    if (a = ha(n), n === null)
      throw `Trying to assign value with incorrect type to "${option}", allowed type: "${i}"`;
    e = n;
  }
  return e;
}, el = (e, t) => {
  let i = e;
  return {
    enumerable: !0,
    get: () => i,
    set: (a) => {
      i = zn(a, e, t);
    }
  };
}, tl = (e) => {
  const t = {};
  return ae(e, (i) => {
    const a = e[i];
    t[i] = el(a[0], a[1]);
  }), nt(t);
}, il = (e) => ({
  // model
  items: [],
  // timeout used for calling update items
  listUpdateTimeout: null,
  // timeout used for stacking metadata updates
  itemUpdateTimeout: null,
  // queue of items waiting to be processed
  processingQueue: [],
  // options
  options: tl(e)
}), $i = (e, t = "-") => e.split(/(?=[A-Z])/).map((i) => i.toLowerCase()).join(t), al = (e, t) => {
  const i = {};
  return ae(t, (a) => {
    i[a] = {
      get: () => e.getState().options[a],
      set: (n) => {
        e.dispatch(`SET_${$i(a, "_").toUpperCase()}`, {
          value: n
        });
      }
    };
  }), i;
}, ol = (e) => (t, i, a) => {
  const n = {};
  return ae(e, (o) => {
    const s = $i(o, "_").toUpperCase();
    n[`SET_${s}`] = (r) => {
      try {
        a.options[o] = r.value;
      } catch {
      }
      t(`DID_SET_${s}`, { value: a.options[o] });
    };
  }), n;
}, nl = (e) => (t) => {
  const i = {};
  return ae(e, (a) => {
    i[`GET_${$i(a, "_").toUpperCase()}`] = (n) => t.options[a];
  }), i;
}, Fe = {
  API: 1,
  DROP: 2,
  BROWSE: 3,
  PASTE: 4,
  NONE: 5
}, Va = () => Math.random().toString(36).substring(2, 11), Ga = (e, t) => e.splice(t, 1), sl = (e, t) => {
  t ? e() : document.hidden ? Promise.resolve(1).then(e) : setTimeout(e, 0);
}, qi = () => {
  const e = [], t = (a, n) => {
    Ga(
      e,
      e.findIndex((o) => o.event === a && (o.cb === n || !n))
    );
  }, i = (a, n, o) => {
    e.filter((s) => s.event === a).map((s) => s.cb).forEach((s) => sl(() => s(...n), o));
  };
  return {
    fireSync: (a, ...n) => {
      i(a, n, !0);
    },
    fire: (a, ...n) => {
      i(a, n, !1);
    },
    on: (a, n) => {
      e.push({ event: a, cb: n });
    },
    onOnce: (a, n) => {
      e.push({
        event: a,
        cb: (...o) => {
          t(a, n), n(...o);
        }
      });
    },
    off: t
  };
}, Dn = (e, t, i) => {
  Object.getOwnPropertyNames(e).filter((a) => !i.includes(a)).forEach(
    (a) => Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(e, a))
  );
}, rl = [
  "fire",
  "process",
  "revert",
  "load",
  "on",
  "off",
  "onOnce",
  "retryLoad",
  "extend",
  "archive",
  "archived",
  "release",
  "released",
  "requestProcessing",
  "freeze"
], Ce = (e) => {
  const t = {};
  return Dn(e, t, rl), t;
}, ll = (e) => {
  e.forEach((t, i) => {
    t.released && Ga(e, i);
  });
}, j = {
  INIT: 1,
  IDLE: 2,
  PROCESSING_QUEUED: 9,
  PROCESSING: 3,
  PROCESSING_COMPLETE: 5,
  PROCESSING_ERROR: 6,
  PROCESSING_REVERT_ERROR: 10,
  LOADING: 7,
  LOAD_ERROR: 8
}, he = {
  INPUT: 1,
  LIMBO: 2,
  LOCAL: 3
}, On = (e) => /[^0-9]+/.exec(e), Fn = () => On(1.1.toLocaleString())[0], cl = () => {
  const e = Fn(), t = 1e3.toLocaleString();
  return t !== "1000" ? On(t)[0] : e === "." ? "," : ".";
}, M = {
  BOOLEAN: "boolean",
  INT: "int",
  NUMBER: "number",
  STRING: "string",
  ARRAY: "array",
  OBJECT: "object",
  FUNCTION: "function",
  ACTION: "action",
  SERVER_API: "serverapi",
  REGEX: "regex"
}, Ua = [], Ve = (e, t, i) => new Promise((a, n) => {
  const o = Ua.filter((r) => r.key === e).map((r) => r.cb);
  if (o.length === 0) {
    a(t);
    return;
  }
  const s = o.shift();
  o.reduce(
    // loop over promises passing value to next promise
    (r, l) => r.then((p) => l(p, i)),
    // call initial filter, will return a promise
    s(t, i)
    // all executed
  ).then((r) => a(r)).catch((r) => n(r));
}), Et = (e, t, i) => Ua.filter((a) => a.key === e).map((a) => a.cb(t, i)), dl = (e, t) => Ua.push({ key: e, cb: t }), pl = (e) => Object.assign(_t, e), zi = () => ({ ..._t }), hl = (e) => {
  ae(e, (t, i) => {
    _t[t] && (_t[t][0] = zn(
      i,
      _t[t][0],
      _t[t][1]
    ));
  });
}, _t = {
  // the id to add to the root element
  id: [null, M.STRING],
  // input field name to use
  name: ["filepond", M.STRING],
  // disable the field
  disabled: [!1, M.BOOLEAN],
  // classname to put on wrapper
  className: [null, M.STRING],
  // is the field required
  required: [!1, M.BOOLEAN],
  // Allow media capture when value is set
  captureMethod: [null, M.STRING],
  // - "camera", "microphone" or "camcorder",
  // - Does not work with multiple on apple devices
  // - If set, acceptedFileTypes must be made to match with media wildcard "image/*", "audio/*" or "video/*"
  // sync `acceptedFileTypes` property with `accept` attribute
  allowSyncAcceptAttribute: [!0, M.BOOLEAN],
  // Feature toggles
  allowDrop: [!0, M.BOOLEAN],
  // Allow dropping of files
  allowBrowse: [!0, M.BOOLEAN],
  // Allow browsing the file system
  allowPaste: [!0, M.BOOLEAN],
  // Allow pasting files
  allowMultiple: [!1, M.BOOLEAN],
  // Allow multiple files (disabled by default, as multiple attribute is also required on input to allow multiple)
  allowReplace: [!0, M.BOOLEAN],
  // Allow dropping a file on other file to replace it (only works when multiple is set to false)
  allowRevert: [!0, M.BOOLEAN],
  // Allows user to revert file upload
  allowRemove: [!0, M.BOOLEAN],
  // Allow user to remove a file
  allowProcess: [!0, M.BOOLEAN],
  // Allows user to process a file, when set to false, this removes the file upload button
  allowReorder: [!1, M.BOOLEAN],
  // Allow reordering of files
  allowDirectoriesOnly: [!1, M.BOOLEAN],
  // Allow only selecting directories with browse (no support for filtering dnd at this point)
  // Try store file if `server` not set
  storeAsFile: [!1, M.BOOLEAN],
  // Revert mode
  forceRevert: [!1, M.BOOLEAN],
  // Set to 'force' to require the file to be reverted before removal
  // Input requirements
  maxFiles: [null, M.INT],
  // Max number of files
  checkValidity: [!1, M.BOOLEAN],
  // Enables custom validity messages
  // Where to put file
  itemInsertLocationFreedom: [!0, M.BOOLEAN],
  // Set to false to always add items to begin or end of list
  itemInsertLocation: ["before", M.STRING],
  // Default index in list to add items that have been dropped at the top of the list
  itemInsertInterval: [75, M.INT],
  // Drag 'n Drop related
  dropOnPage: [!1, M.BOOLEAN],
  // Allow dropping of files anywhere on page (prevents browser from opening file if dropped outside of Up)
  dropOnElement: [!0, M.BOOLEAN],
  // Drop needs to happen on element (set to false to also load drops outside of Up)
  dropValidation: [!1, M.BOOLEAN],
  // Enable or disable validating files on drop
  ignoredFiles: [[".ds_store", "thumbs.db", "desktop.ini"], M.ARRAY],
  // Upload related
  instantUpload: [!0, M.BOOLEAN],
  // Should upload files immediately on drop
  maxParallelUploads: [2, M.INT],
  // Maximum files to upload in parallel
  allowMinimumUploadDuration: [!0, M.BOOLEAN],
  // if true uploads take at least 750 ms, this ensures the user sees the upload progress giving trust the upload actually happened
  // Chunks
  chunkUploads: [!1, M.BOOLEAN],
  // Enable chunked uploads
  chunkForce: [!1, M.BOOLEAN],
  // Force use of chunk uploads even for files smaller than chunk size
  chunkSize: [5e6, M.INT],
  // Size of chunks (5MB default)
  chunkRetryDelays: [[500, 1e3, 3e3], M.ARRAY],
  // Amount of times to retry upload of a chunk when it fails
  // The server api end points to use for uploading (see docs)
  server: [null, M.SERVER_API],
  // File size calculations, can set to 1024, this is only used for display, properties use file size base 1000
  fileSizeBase: [1e3, M.INT],
  // Labels and status messages
  labelFileSizeBytes: ["bytes", M.STRING],
  labelFileSizeKilobytes: ["KB", M.STRING],
  labelFileSizeMegabytes: ["MB", M.STRING],
  labelFileSizeGigabytes: ["GB", M.STRING],
  labelDecimalSeparator: [Fn(), M.STRING],
  // Default is locale separator
  labelThousandsSeparator: [cl(), M.STRING],
  // Default is locale separator
  labelIdle: [
    'Drag & Drop your files or <span class="filepond--label-action">Browse</span>',
    M.STRING
  ],
  labelInvalidField: ["Field contains invalid files", M.STRING],
  labelFileWaitingForSize: ["Waiting for size", M.STRING],
  labelFileSizeNotAvailable: ["Size not available", M.STRING],
  labelFileCountSingular: ["file in list", M.STRING],
  labelFileCountPlural: ["files in list", M.STRING],
  labelFileLoading: ["Loading", M.STRING],
  labelFileAdded: ["Added", M.STRING],
  // assistive only
  labelFileLoadError: ["Error during load", M.STRING],
  labelFileRemoved: ["Removed", M.STRING],
  // assistive only
  labelFileRemoveError: ["Error during remove", M.STRING],
  labelFileProcessing: ["Uploading", M.STRING],
  labelFileProcessingComplete: ["Upload complete", M.STRING],
  labelFileProcessingAborted: ["Upload cancelled", M.STRING],
  labelFileProcessingError: ["Error during upload", M.STRING],
  labelFileProcessingRevertError: ["Error during revert", M.STRING],
  labelTapToCancel: ["tap to cancel", M.STRING],
  labelTapToRetry: ["tap to retry", M.STRING],
  labelTapToUndo: ["tap to undo", M.STRING],
  labelButtonRemoveItem: ["Remove", M.STRING],
  labelButtonAbortItemLoad: ["Abort", M.STRING],
  labelButtonRetryItemLoad: ["Retry", M.STRING],
  labelButtonAbortItemProcessing: ["Cancel", M.STRING],
  labelButtonUndoItemProcessing: ["Undo", M.STRING],
  labelButtonRetryItemProcessing: ["Retry", M.STRING],
  labelButtonProcessItem: ["Upload", M.STRING],
  // make sure width and height plus viewpox are even numbers so icons are nicely centered
  iconRemove: [
    '<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg"><path d="M11.586 13l-2.293 2.293a1 1 0 0 0 1.414 1.414L13 14.414l2.293 2.293a1 1 0 0 0 1.414-1.414L14.414 13l2.293-2.293a1 1 0 0 0-1.414-1.414L13 11.586l-2.293-2.293a1 1 0 0 0-1.414 1.414L11.586 13z" fill="currentColor" fill-rule="nonzero"/></svg>',
    M.STRING
  ],
  iconProcess: [
    '<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg"><path d="M14 10.414v3.585a1 1 0 0 1-2 0v-3.585l-1.293 1.293a1 1 0 0 1-1.414-1.415l3-3a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1-1.414 1.415L14 10.414zM9 18a1 1 0 0 1 0-2h8a1 1 0 0 1 0 2H9z" fill="currentColor" fill-rule="evenodd"/></svg>',
    M.STRING
  ],
  iconRetry: [
    '<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg"><path d="M10.81 9.185l-.038.02A4.997 4.997 0 0 0 8 13.683a5 5 0 0 0 5 5 5 5 0 0 0 5-5 1 1 0 0 1 2 0A7 7 0 1 1 9.722 7.496l-.842-.21a.999.999 0 1 1 .484-1.94l3.23.806c.535.133.86.675.73 1.21l-.804 3.233a.997.997 0 0 1-1.21.73.997.997 0 0 1-.73-1.21l.23-.928v-.002z" fill="currentColor" fill-rule="nonzero"/></svg>',
    M.STRING
  ],
  iconUndo: [
    '<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg"><path d="M9.185 10.81l.02-.038A4.997 4.997 0 0 1 13.683 8a5 5 0 0 1 5 5 5 5 0 0 1-5 5 1 1 0 0 0 0 2A7 7 0 1 0 7.496 9.722l-.21-.842a.999.999 0 1 0-1.94.484l.806 3.23c.133.535.675.86 1.21.73l3.233-.803a.997.997 0 0 0 .73-1.21.997.997 0 0 0-1.21-.73l-.928.23-.002-.001z" fill="currentColor" fill-rule="nonzero"/></svg>',
    M.STRING
  ],
  iconDone: [
    '<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg"><path d="M18.293 9.293a1 1 0 0 1 1.414 1.414l-7.002 7a1 1 0 0 1-1.414 0l-3.998-4a1 1 0 1 1 1.414-1.414L12 15.586l6.294-6.293z" fill="currentColor" fill-rule="nonzero"/></svg>',
    M.STRING
  ],
  // event handlers
  oninit: [null, M.FUNCTION],
  onwarning: [null, M.FUNCTION],
  onerror: [null, M.FUNCTION],
  onactivatefile: [null, M.FUNCTION],
  oninitfile: [null, M.FUNCTION],
  onaddfilestart: [null, M.FUNCTION],
  onaddfileprogress: [null, M.FUNCTION],
  onaddfile: [null, M.FUNCTION],
  onprocessfilestart: [null, M.FUNCTION],
  onprocessfileprogress: [null, M.FUNCTION],
  onprocessfileabort: [null, M.FUNCTION],
  onprocessfilerevert: [null, M.FUNCTION],
  onprocessfile: [null, M.FUNCTION],
  onprocessfiles: [null, M.FUNCTION],
  onremovefile: [null, M.FUNCTION],
  onpreparefile: [null, M.FUNCTION],
  onupdatefiles: [null, M.FUNCTION],
  onreorderfiles: [null, M.FUNCTION],
  // hooks
  beforeDropFile: [null, M.FUNCTION],
  beforeAddFile: [null, M.FUNCTION],
  beforeRemoveFile: [null, M.FUNCTION],
  beforePrepareFile: [null, M.FUNCTION],
  // styles
  stylePanelLayout: [null, M.STRING],
  // null 'integrated', 'compact', 'circle'
  stylePanelAspectRatio: [null, M.STRING],
  // null or '3:2' or 1
  styleItemPanelAspectRatio: [null, M.STRING],
  styleButtonRemoveItemPosition: ["left", M.STRING],
  styleButtonProcessItemPosition: ["right", M.STRING],
  styleLoadIndicatorPosition: ["right", M.STRING],
  styleProgressIndicatorPosition: ["right", M.STRING],
  styleButtonRemoveItemAlign: [!1, M.BOOLEAN],
  // custom initial files array
  files: [[], M.ARRAY],
  // show support by displaying credits
  credits: [["https://pqina.nl/", "Powered by PQINA"], M.ARRAY]
}, mt = (e, t) => Ze(t) ? e[0] || null : Wt(t) ? e[t] || null : (typeof t == "object" && (t = t.id), e.find((i) => i.id === t) || null), Bn = (e) => {
  if (Ze(e))
    return e;
  if (/:/.test(e)) {
    const t = e.split(":");
    return t[1] / t[0];
  }
  return parseFloat(e);
}, Ue = (e) => e.filter((t) => !t.archived), Nn = {
  EMPTY: 0,
  IDLE: 1,
  // waiting
  ERROR: 2,
  // a file is in error state
  BUSY: 3,
  // busy processing or loading
  READY: 4
  // all files uploaded
};
let Ei = null;
const ul = () => {
  if (Ei === null)
    try {
      const e = new DataTransfer();
      e.items.add(new File(["hello world"], "This_Works.txt"));
      const t = document.createElement("input");
      t.setAttribute("type", "file"), t.files = e.files, Ei = t.files.length === 1;
    } catch {
      Ei = !1;
    }
  return Ei;
}, ml = [
  j.LOAD_ERROR,
  j.PROCESSING_ERROR,
  j.PROCESSING_REVERT_ERROR
], gl = [
  j.LOADING,
  j.PROCESSING,
  j.PROCESSING_QUEUED,
  j.INIT
], fl = [j.PROCESSING_COMPLETE], bl = (e) => ml.includes(e.status), yl = (e) => gl.includes(e.status), vl = (e) => fl.includes(e.status), xo = (e) => be(e.options.server) && (be(e.options.server.process) || ut(e.options.server.process)), El = (e) => ({
  GET_STATUS: () => {
    const t = Ue(e.items), { EMPTY: i, ERROR: a, BUSY: n, IDLE: o, READY: s } = Nn;
    return t.length === 0 ? i : t.some(bl) ? a : t.some(yl) ? n : t.some(vl) ? s : o;
  },
  GET_ITEM: (t) => mt(e.items, t),
  GET_ACTIVE_ITEM: (t) => mt(Ue(e.items), t),
  GET_ACTIVE_ITEMS: () => Ue(e.items),
  GET_ITEMS: () => e.items,
  GET_ITEM_NAME: (t) => {
    const i = mt(e.items, t);
    return i ? i.filename : null;
  },
  GET_ITEM_SIZE: (t) => {
    const i = mt(e.items, t);
    return i ? i.fileSize : null;
  },
  GET_STYLES: () => Object.keys(e.options).filter((t) => /^style/.test(t)).map((t) => ({
    name: t,
    value: e.options[t]
  })),
  GET_PANEL_ASPECT_RATIO: () => /circle/.test(e.options.stylePanelLayout) ? 1 : Bn(e.options.stylePanelAspectRatio),
  GET_ITEM_PANEL_ASPECT_RATIO: () => e.options.styleItemPanelAspectRatio,
  GET_ITEMS_BY_STATUS: (t) => Ue(e.items).filter((i) => i.status === t),
  GET_TOTAL_ITEMS: () => Ue(e.items).length,
  SHOULD_UPDATE_FILE_INPUT: () => e.options.storeAsFile && ul() && !xo(e),
  IS_ASYNC: () => xo(e),
  GET_FILE_SIZE_LABELS: (t) => ({
    labelBytes: t("GET_LABEL_FILE_SIZE_BYTES") || void 0,
    labelKilobytes: t("GET_LABEL_FILE_SIZE_KILOBYTES") || void 0,
    labelMegabytes: t("GET_LABEL_FILE_SIZE_MEGABYTES") || void 0,
    labelGigabytes: t("GET_LABEL_FILE_SIZE_GIGABYTES") || void 0
  })
}), xl = (e) => {
  const t = Ue(e.items).length;
  if (!e.options.allowMultiple)
    return t === 0;
  const i = e.options.maxFiles;
  return i === null || t < i;
}, Vn = (e, t, i) => Math.max(Math.min(i, e), t), Tl = (e, t, i) => e.splice(t, 0, i), Sl = (e, t, i) => Ze(t) ? null : typeof i > "u" ? (e.push(t), t) : (i = Vn(i, 0, e.length), Tl(e, i, t), t), ua = (e) => /^\s*data:([a-z]+\/[a-z0-9-+.]+(;[a-z-]+=[a-z0-9-]+)?)?(;base64)?,([a-z0-9!$&',()*+;=\-._~:@\/?%\s]*)\s*$/i.test(
  e
), vi = (e) => `${e}`.split("/").pop().split("?").shift(), Xi = (e) => e.split(".").pop(), wl = (e) => {
  if (typeof e != "string")
    return "";
  const t = e.split("/").pop();
  return /svg/.test(t) ? "svg" : /zip|compressed/.test(t) ? "zip" : /plain/.test(t) ? "txt" : /msword/.test(t) ? "doc" : /[a-z]+/.test(t) ? t === "jpeg" ? "jpg" : t : "";
}, Xt = (e, t = "") => (t + e).slice(-t.length), Gn = (e = /* @__PURE__ */ new Date()) => `${e.getFullYear()}-${Xt(e.getMonth() + 1, "00")}-${Xt(
  e.getDate(),
  "00"
)}_${Xt(e.getHours(), "00")}-${Xt(e.getMinutes(), "00")}-${Xt(
  e.getSeconds(),
  "00"
)}`, Vt = (e, t, i = null, a = null) => {
  const n = typeof i == "string" ? e.slice(0, e.size, i) : e.slice(0, e.size, e.type);
  return n.lastModifiedDate = /* @__PURE__ */ new Date(), e._relativePath && (n._relativePath = e._relativePath), Te(t) || (t = Gn()), t && a === null && Xi(t) ? n.name = t : (a = a || wl(n.type), n.name = t + (a ? "." + a : "")), n;
}, Il = () => window.BlobBuilder = window.BlobBuilder || window.WebKitBlobBuilder || window.MozBlobBuilder || window.MSBlobBuilder, Un = (e, t) => {
  const i = Il();
  if (i) {
    const a = new i();
    return a.append(e), a.getBlob(t);
  }
  return new Blob([e], {
    type: t
  });
}, Cl = (e, t) => {
  const i = new ArrayBuffer(e.length), a = new Uint8Array(i);
  for (let n = 0; n < e.length; n++)
    a[n] = e.charCodeAt(n);
  return Un(i, t);
}, Wn = (e) => (/^data:(.+);/.exec(e) || [])[1] || null, Rl = (e) => e.split(",")[1].replace(/\s/g, ""), _l = (e) => atob(Rl(e)), Ml = (e) => {
  const t = Wn(e), i = _l(e);
  return Cl(i, t);
}, Ll = (e, t, i) => Vt(Ml(e), t, null, i), kl = (e) => {
  if (!/^content-disposition:/i.test(e)) return null;
  const t = e.split(/filename=|filename\*=.+''/).splice(1).map((i) => i.trim().replace(/^["']|[;"']{0,2}$/g, "")).filter((i) => i.length);
  return t.length ? decodeURI(t[t.length - 1]) : null;
}, Al = (e) => {
  if (/content-length:/i.test(e)) {
    const t = e.match(/[0-9]+/)[0];
    return t ? parseInt(t, 10) : null;
  }
  return null;
}, Pl = (e) => /x-content-transfer-id:/i.test(e) && (e.split(":")[1] || "").trim() || null, Wa = (e) => {
  const t = {
    source: null,
    name: null,
    size: null
  }, i = e.split(`
`);
  for (let a of i) {
    const n = kl(a);
    if (n) {
      t.name = n;
      continue;
    }
    const o = Al(a);
    if (o) {
      t.size = o;
      continue;
    }
    const s = Pl(a);
    if (s) {
      t.source = s;
      continue;
    }
  }
  return t;
}, zl = (e) => {
  const t = {
    source: null,
    complete: !1,
    progress: 0,
    size: null,
    timestamp: null,
    duration: 0,
    request: null
  }, i = () => t.progress, a = () => {
    t.request && t.request.abort && t.request.abort();
  }, n = () => {
    const r = t.source;
    s.fire("init", r), r instanceof File ? s.fire("load", r) : r instanceof Blob ? s.fire("load", Vt(r, r.name)) : ua(r) ? s.fire("load", Ll(r)) : o(r);
  }, o = (r) => {
    if (!e) {
      s.fire("error", {
        type: "error",
        body: "Can't load URL",
        code: 400
      });
      return;
    }
    t.timestamp = Date.now(), t.request = e(
      r,
      (l) => {
        t.duration = Date.now() - t.timestamp, t.complete = !0, l instanceof Blob && (l = Vt(l, l.name || vi(r))), s.fire(
          "load",
          // if has received blob, we go with blob, if no response, we return null
          l instanceof Blob ? l : l ? l.body : null
        );
      },
      (l) => {
        s.fire(
          "error",
          typeof l == "string" ? {
            type: "error",
            code: 0,
            body: l
          } : l
        );
      },
      (l, p, c) => {
        if (c && (t.size = c), t.duration = Date.now() - t.timestamp, !l) {
          t.progress = null;
          return;
        }
        t.progress = p / c, s.fire("progress", t.progress);
      },
      () => {
        s.fire("abort");
      },
      (l) => {
        const p = Wa(
          typeof l == "string" ? l : l.headers
        );
        s.fire("meta", {
          size: t.size || p.size,
          filename: p.name,
          source: p.source
        });
      }
    );
  }, s = {
    ...qi(),
    setSource: (r) => t.source = r,
    getProgress: i,
    // file load progress
    abort: a,
    // abort file load
    load: n
    // start load
  };
  return s;
}, To = (e) => /GET|HEAD/.test(e), gt = (e, t, i) => {
  const a = {
    onheaders: () => {
    },
    onprogress: () => {
    },
    onload: () => {
    },
    ontimeout: () => {
    },
    onerror: () => {
    },
    onabort: () => {
    },
    abort: () => {
      n = !0, s.abort();
    }
  };
  let n = !1, o = !1;
  i = {
    method: "POST",
    headers: {},
    withCredentials: !1,
    ...i
  }, t = encodeURI(t), To(i.method) && e && (t = `${t}${encodeURIComponent(typeof e == "string" ? e : JSON.stringify(e))}`);
  const s = new XMLHttpRequest(), r = To(i.method) ? s : s.upload;
  return r.onprogress = (l) => {
    n || a.onprogress(l.lengthComputable, l.loaded, l.total);
  }, s.onreadystatechange = () => {
    s.readyState < 2 || s.readyState === 4 && s.status === 0 || o || (o = !0, a.onheaders(s));
  }, s.onload = () => {
    s.status >= 200 && s.status < 300 ? a.onload(s) : a.onerror(s);
  }, s.onerror = () => a.onerror(s), s.onabort = () => {
    n = !0, a.onabort();
  }, s.ontimeout = () => a.ontimeout(s), s.open(i.method, t, !0), Wt(i.timeout) && (s.timeout = i.timeout), Object.keys(i.headers).forEach((l) => {
    const p = unescape(encodeURIComponent(i.headers[l]));
    s.setRequestHeader(l, p);
  }), i.responseType && (s.responseType = i.responseType), i.withCredentials && (s.withCredentials = !0), s.send(e), a;
}, oe = (e, t, i, a) => ({
  type: e,
  code: t,
  body: i,
  headers: a
}), ft = (e) => (t) => {
  e(oe("error", 0, "Timeout", t.getAllResponseHeaders()));
}, So = (e) => /\?/.test(e), oi = (...e) => {
  let t = "";
  return e.forEach((i) => {
    t += So(t) && So(i) ? i.replace(/\?/, "&") : i;
  }), t;
}, ia = (e = "", t) => {
  if (typeof t == "function")
    return t;
  if (!t || !Te(t.url))
    return null;
  const i = t.onload || ((n) => n), a = t.onerror || ((n) => null);
  return (n, o, s, r, l, p) => {
    const c = gt(n, oi(e, t.url), {
      ...t,
      responseType: "blob"
    });
    return c.onload = (d) => {
      const h = d.getAllResponseHeaders(), u = Wa(h).name || vi(n);
      o(
        oe(
          "load",
          d.status,
          t.method === "HEAD" ? null : Vt(i(d.response), u),
          h
        )
      );
    }, c.onerror = (d) => {
      s(
        oe(
          "error",
          d.status,
          a(d.response) || d.statusText,
          d.getAllResponseHeaders()
        )
      );
    }, c.onheaders = (d) => {
      p(oe("headers", d.status, null, d.getAllResponseHeaders()));
    }, c.ontimeout = ft(s), c.onprogress = r, c.onabort = l, c;
  };
}, Le = {
  QUEUED: 0,
  COMPLETE: 1,
  PROCESSING: 2,
  ERROR: 3,
  WAITING: 4
}, Dl = (e, t, i, a, n, o, s, r, l, p, c) => {
  const d = [], { chunkTransferId: h, chunkServer: u, chunkSize: m, chunkRetryDelays: g } = c, b = {
    serverId: h,
    aborted: !1
  }, E = t.ondata || ((R) => R), f = t.onload || ((R, O) => O === "HEAD" ? R.getResponseHeader("Upload-Offset") : R.response), v = t.onerror || ((R) => null), x = (R) => {
    const O = new FormData();
    be(n) && O.append(i, JSON.stringify(n));
    const I = typeof t.headers == "function" ? t.headers(a, n) : {
      ...t.headers,
      "Upload-Length": a.size
    }, _ = {
      ...t,
      headers: I
    }, B = gt(E(O), oi(e, t.url), _);
    B.onload = (F) => R(f(F, _.method)), B.onerror = (F) => s(
      oe(
        "error",
        F.status,
        v(F.response) || F.statusText,
        F.getAllResponseHeaders()
      )
    ), B.ontimeout = ft(s);
  }, S = (R) => {
    const O = oi(e, u.url, b.serverId), _ = {
      headers: typeof t.headers == "function" ? t.headers(b.serverId) : {
        ...t.headers
      },
      method: "HEAD"
    }, B = gt(null, O, _);
    B.onload = (F) => R(f(F, _.method)), B.onerror = (F) => s(
      oe(
        "error",
        F.status,
        v(F.response) || F.statusText,
        F.getAllResponseHeaders()
      )
    ), B.ontimeout = ft(s);
  }, y = Math.floor(a.size / m);
  for (let R = 0; R <= y; R++) {
    const O = R * m, I = a.slice(O, O + m, "application/offset+octet-stream");
    d[R] = {
      index: R,
      size: I.size,
      offset: O,
      data: I,
      file: a,
      progress: 0,
      retries: [...g],
      status: Le.QUEUED,
      error: null,
      request: null,
      timeout: null
    };
  }
  const C = () => o(b.serverId), T = (R) => R.status === Le.QUEUED || R.status === Le.ERROR, w = (R) => {
    if (b.aborted) return;
    if (R = R || d.find(T), !R) {
      d.every((N) => N.status === Le.COMPLETE) && C();
      return;
    }
    R.status = Le.PROCESSING, R.progress = null;
    const O = u.ondata || ((N) => N), I = u.onerror || ((N) => null), _ = u.onload || (() => {
    }), B = oi(e, u.url, b.serverId), F = typeof u.headers == "function" ? u.headers(R) : {
      ...u.headers,
      "Content-Type": "application/offset+octet-stream",
      "Upload-Offset": R.offset,
      "Upload-Length": a.size,
      "Upload-Name": a.name
    }, W = R.request = gt(O(R.data), B, {
      ...u,
      headers: F
    });
    W.onload = (N) => {
      _(N, R.index, d.length), R.status = Le.COMPLETE, R.request = null, L();
    }, W.onprogress = (N, Z, K) => {
      R.progress = N ? Z : null, A();
    }, W.onerror = (N) => {
      R.status = Le.ERROR, R.request = null, R.error = I(N.response) || N.statusText, D(R) || s(
        oe(
          "error",
          N.status,
          I(N.response) || N.statusText,
          N.getAllResponseHeaders()
        )
      );
    }, W.ontimeout = (N) => {
      R.status = Le.ERROR, R.request = null, D(R) || ft(s)(N);
    }, W.onabort = () => {
      R.status = Le.QUEUED, R.request = null, l();
    };
  }, D = (R) => R.retries.length === 0 ? !1 : (R.status = Le.WAITING, clearTimeout(R.timeout), R.timeout = setTimeout(() => {
    w(R);
  }, R.retries.shift()), !0), A = () => {
    const R = d.reduce((I, _) => I === null || _.progress === null ? null : I + _.progress, 0);
    if (R === null) return r(!1, 0, 0);
    const O = d.reduce((I, _) => I + _.size, 0);
    r(!0, R, O);
  }, L = () => {
    d.filter((O) => O.status === Le.PROCESSING).length >= 1 || w();
  }, V = () => {
    d.forEach((R) => {
      clearTimeout(R.timeout), R.request && R.request.abort();
    });
  };
  return b.serverId ? S((R) => {
    b.aborted || (d.filter((O) => O.offset < R).forEach((O) => {
      O.status = Le.COMPLETE, O.progress = O.size;
    }), L());
  }) : x((R) => {
    b.aborted || (p(R), b.serverId = R, L());
  }), {
    abort: () => {
      b.aborted = !0, V();
    }
  };
}, Ol = (e, t, i, a) => (n, o, s, r, l, p, c) => {
  if (!n) return;
  const d = a.chunkUploads, h = d && n.size > a.chunkSize, u = d && (h || a.chunkForce);
  if (n instanceof Blob && u)
    return Dl(
      e,
      t,
      i,
      n,
      o,
      s,
      r,
      l,
      p,
      c,
      a
    );
  const m = t.ondata || ((S) => S), g = t.onload || ((S) => S), b = t.onerror || ((S) => null), E = typeof t.headers == "function" ? t.headers(n, o) || {} : {
    ...t.headers
  }, f = {
    ...t,
    headers: E
  };
  var v = new FormData();
  be(o) && v.append(i, JSON.stringify(o)), (n instanceof Blob ? [{ name: null, file: n }] : n).forEach((S) => {
    v.append(
      i,
      S.file,
      S.name === null ? S.file.name : `${S.name}${S.file.name}`
    );
  });
  const x = gt(m(v), oi(e, t.url), f);
  return x.onload = (S) => {
    s(oe("load", S.status, g(S.response), S.getAllResponseHeaders()));
  }, x.onerror = (S) => {
    r(
      oe(
        "error",
        S.status,
        b(S.response) || S.statusText,
        S.getAllResponseHeaders()
      )
    );
  }, x.ontimeout = ft(r), x.onprogress = l, x.onabort = p, x;
}, Fl = (e = "", t, i, a) => typeof t == "function" ? (...n) => t(i, ...n, a) : !t || !Te(t.url) ? null : Ol(e, t, i, a), Zt = (e = "", t) => {
  if (typeof t == "function")
    return t;
  if (!t || !Te(t.url))
    return (n, o) => o();
  const i = t.onload || ((n) => n), a = t.onerror || ((n) => null);
  return (n, o, s) => {
    const r = gt(
      n,
      e + t.url,
      t
      // contains method, headers and withCredentials properties
    );
    return r.onload = (l) => {
      o(
        oe(
          "load",
          l.status,
          i(l.response),
          l.getAllResponseHeaders()
        )
      );
    }, r.onerror = (l) => {
      s(
        oe(
          "error",
          l.status,
          a(l.response) || l.statusText,
          l.getAllResponseHeaders()
        )
      );
    }, r.ontimeout = ft(s), r;
  };
}, Hn = (e = 0, t = 1) => e + Math.random() * (t - e), Bl = (e, t = 1e3, i = 0, a = 25, n = 250) => {
  let o = null;
  const s = Date.now(), r = () => {
    let l = Date.now() - s, p = Hn(a, n);
    l + p > t && (p = l + p - t);
    let c = l / t;
    if (c >= 1 || document.hidden) {
      e(1);
      return;
    }
    e(c), o = setTimeout(r, p);
  };
  return t > 0 && r(), {
    clear: () => {
      clearTimeout(o);
    }
  };
}, Nl = (e, t) => {
  const i = {
    complete: !1,
    perceivedProgress: 0,
    perceivedPerformanceUpdater: null,
    progress: null,
    timestamp: null,
    perceivedDuration: 0,
    duration: 0,
    request: null,
    response: null
  }, { allowMinimumUploadDuration: a } = t, n = (c, d) => {
    const h = () => {
      i.duration === 0 || i.progress === null || p.fire("progress", p.getProgress());
    }, u = () => {
      i.complete = !0, p.fire("load-perceived", i.response.body);
    };
    p.fire("start"), i.timestamp = Date.now(), i.perceivedPerformanceUpdater = Bl(
      (m) => {
        i.perceivedProgress = m, i.perceivedDuration = Date.now() - i.timestamp, h(), i.response && i.perceivedProgress === 1 && !i.complete && u();
      },
      // random delay as in a list of files you start noticing
      // files uploading at the exact same speed
      a ? Hn(750, 1500) : 0
    ), i.request = e(
      // the file to process
      c,
      // the metadata to send along
      d,
      // callbacks (load, error, progress, abort, transfer)
      // load expects the body to be a server id if
      // you want to make use of revert
      (m) => {
        i.response = be(m) ? m : {
          type: "load",
          code: 200,
          body: `${m}`,
          headers: {}
        }, i.duration = Date.now() - i.timestamp, i.progress = 1, p.fire("load", i.response.body), (!a || a && i.perceivedProgress === 1) && u();
      },
      // error is expected to be an object with type, code, body
      (m) => {
        i.perceivedPerformanceUpdater.clear(), p.fire(
          "error",
          be(m) ? m : {
            type: "error",
            code: 0,
            body: `${m}`
          }
        );
      },
      // actual processing progress
      (m, g, b) => {
        i.duration = Date.now() - i.timestamp, i.progress = m ? g / b : null, h();
      },
      // abort does not expect a value
      () => {
        i.perceivedPerformanceUpdater.clear(), p.fire("abort", i.response ? i.response.body : null);
      },
      // register the id for this transfer
      (m) => {
        p.fire("transfer", m);
      }
    );
  }, o = () => {
    i.request && (i.perceivedPerformanceUpdater.clear(), i.request.abort && i.request.abort(), i.complete = !0);
  }, s = () => {
    o(), i.complete = !1, i.perceivedProgress = 0, i.progress = 0, i.timestamp = null, i.perceivedDuration = 0, i.duration = 0, i.request = null, i.response = null;
  }, r = a ? () => i.progress ? Math.min(i.progress, i.perceivedProgress) : null : () => i.progress || null, l = a ? () => Math.min(i.duration, i.perceivedDuration) : () => i.duration, p = {
    ...qi(),
    process: n,
    // start processing file
    abort: o,
    // abort active process request
    getProgress: r,
    getDuration: l,
    reset: s
  };
  return p;
}, jn = (e) => e.substring(0, e.lastIndexOf(".")) || e, Vl = (e) => {
  let t = [e.name, e.size, e.type];
  return e instanceof Blob || ua(e) ? t[0] = e.name || Gn() : ua(e) ? (t[1] = e.length, t[2] = Wn(e)) : Te(e) && (t[0] = vi(e), t[1] = 0, t[2] = "application/octet-stream"), {
    name: t[0],
    size: t[1],
    type: t[2]
  };
}, bt = (e) => !!(e instanceof File || e instanceof Blob && e.name), Yn = (e) => {
  if (!be(e)) return e;
  const t = ji(e) ? [] : {};
  for (const i in e) {
    if (!e.hasOwnProperty(i)) continue;
    const a = e[i];
    t[i] = a && be(a) ? Yn(a) : a;
  }
  return t;
}, Gl = (e = null, t = null, i = null) => {
  const a = Va(), n = {
    // is archived
    archived: !1,
    // if is frozen, no longer fires events
    frozen: !1,
    // removed from view
    released: !1,
    // original source
    source: null,
    // file model reference
    file: i,
    // id of file on server
    serverFileReference: t,
    // id of file transfer on server
    transferId: null,
    // is aborted
    processingAborted: !1,
    // current item status
    status: t ? j.PROCESSING_COMPLETE : j.INIT,
    // active processes
    activeLoader: null,
    activeProcessor: null
  };
  let o = null;
  const s = {}, r = (T) => n.status = T, l = (T, ...w) => {
    n.released || n.frozen || y.fire(T, ...w);
  }, p = () => Xi(n.file.name), c = () => n.file.type, d = () => n.file.size, h = () => n.file, u = (T, w, D) => {
    if (n.source = T, y.fireSync("init"), n.file) {
      y.fireSync("load-skip");
      return;
    }
    n.file = Vl(T), w.on("init", () => {
      l("load-init");
    }), w.on("meta", (A) => {
      n.file.size = A.size, n.file.filename = A.filename, A.source && (e = he.LIMBO, n.serverFileReference = A.source, n.status = j.PROCESSING_COMPLETE), l("load-meta");
    }), w.on("progress", (A) => {
      r(j.LOADING), l("load-progress", A);
    }), w.on("error", (A) => {
      r(j.LOAD_ERROR), l("load-request-error", A);
    }), w.on("abort", () => {
      r(j.INIT), l("load-abort");
    }), w.on("load", (A) => {
      n.activeLoader = null;
      const L = (R) => {
        n.file = bt(R) ? R : n.file, e === he.LIMBO && n.serverFileReference ? r(j.PROCESSING_COMPLETE) : r(j.IDLE), l("load");
      }, V = (R) => {
        n.file = A, l("load-meta"), r(j.LOAD_ERROR), l("load-file-error", R);
      };
      if (n.serverFileReference) {
        L(A);
        return;
      }
      D(A, L, V);
    }), w.setSource(T), n.activeLoader = w, w.load();
  }, m = () => {
    n.activeLoader && n.activeLoader.load();
  }, g = () => {
    if (n.activeLoader) {
      n.activeLoader.abort();
      return;
    }
    r(j.INIT), l("load-abort");
  }, b = (T, w) => {
    if (n.processingAborted) {
      n.processingAborted = !1;
      return;
    }
    if (r(j.PROCESSING), o = null, !(n.file instanceof Blob)) {
      y.on("load", () => {
        b(T, w);
      });
      return;
    }
    T.on("load", (L) => {
      n.transferId = null, n.serverFileReference = L;
    }), T.on("transfer", (L) => {
      n.transferId = L;
    }), T.on("load-perceived", (L) => {
      n.activeProcessor = null, n.transferId = null, n.serverFileReference = L, r(j.PROCESSING_COMPLETE), l("process-complete", L);
    }), T.on("start", () => {
      l("process-start");
    }), T.on("error", (L) => {
      n.activeProcessor = null, r(j.PROCESSING_ERROR), l("process-error", L);
    }), T.on("abort", (L) => {
      n.activeProcessor = null, n.serverFileReference = L, r(j.IDLE), l("process-abort"), o && o();
    }), T.on("progress", (L) => {
      l("process-progress", L);
    });
    const D = (L) => {
      n.archived || T.process(L, { ...s });
    }, A = console.error;
    w(n.file, D, A), n.activeProcessor = T;
  }, E = () => {
    n.processingAborted = !1, r(j.PROCESSING_QUEUED);
  }, f = () => new Promise((T) => {
    if (!n.activeProcessor) {
      n.processingAborted = !0, r(j.IDLE), l("process-abort"), T();
      return;
    }
    o = () => {
      T();
    }, n.activeProcessor.abort();
  }), v = (T, w) => new Promise((D, A) => {
    const L = n.serverFileReference !== null ? n.serverFileReference : n.transferId;
    if (L === null) {
      D();
      return;
    }
    T(
      L,
      () => {
        n.serverFileReference = null, n.transferId = null, D();
      },
      (V) => {
        if (!w) {
          D();
          return;
        }
        r(j.PROCESSING_REVERT_ERROR), l("process-revert-error"), A(V);
      }
    ), r(j.IDLE), l("process-revert");
  }), x = (T, w, D) => {
    const A = T.split("."), L = A[0], V = A.pop();
    let R = s;
    A.forEach((O) => R = R[O]), JSON.stringify(R[V]) !== JSON.stringify(w) && (R[V] = w, l("metadata-update", {
      key: L,
      value: s[L],
      silent: D
    }));
  }, y = {
    id: { get: () => a },
    origin: { get: () => e, set: (T) => e = T },
    serverId: { get: () => n.serverFileReference },
    transferId: { get: () => n.transferId },
    status: { get: () => n.status },
    filename: { get: () => n.file.name },
    filenameWithoutExtension: { get: () => jn(n.file.name) },
    fileExtension: { get: p },
    fileType: { get: c },
    fileSize: { get: d },
    file: { get: h },
    relativePath: { get: () => n.file._relativePath },
    source: { get: () => n.source },
    getMetadata: (T) => Yn(T ? s[T] : s),
    setMetadata: (T, w, D) => {
      if (be(T)) {
        const A = T;
        return Object.keys(A).forEach((L) => {
          x(L, A[L], w);
        }), T;
      }
      return x(T, w, D), w;
    },
    extend: (T, w) => C[T] = w,
    abortLoad: g,
    retryLoad: m,
    requestProcessing: E,
    abortProcessing: f,
    load: u,
    process: b,
    revert: v,
    ...qi(),
    freeze: () => n.frozen = !0,
    release: () => n.released = !0,
    released: { get: () => n.released },
    archive: () => n.archived = !0,
    archived: { get: () => n.archived },
    // replace source and file object
    setFile: (T) => n.file = T
  }, C = nt(y);
  return C;
}, Ul = (e, t) => Ze(t) ? 0 : Te(t) ? e.findIndex((i) => i.id === t) : -1, wo = (e, t) => {
  const i = Ul(e, t);
  if (!(i < 0))
    return e[i] || null;
}, Io = (e, t, i, a, n, o) => {
  const s = gt(null, e, {
    method: "GET",
    responseType: "blob"
  });
  return s.onload = (r) => {
    const l = r.getAllResponseHeaders(), p = Wa(l).name || vi(e);
    t(oe("load", r.status, Vt(r.response, p), l));
  }, s.onerror = (r) => {
    i(oe("error", r.status, r.statusText, r.getAllResponseHeaders()));
  }, s.onheaders = (r) => {
    o(oe("headers", r.status, null, r.getAllResponseHeaders()));
  }, s.ontimeout = ft(i), s.onprogress = a, s.onabort = n, s;
}, Co = (e) => (e.indexOf("//") === 0 && (e = location.protocol + e), e.toLowerCase().replace("blob:", "").replace(/([a-z])?:\/\//, "$1").split("/")[0]), Wl = (e) => (e.indexOf(":") > -1 || e.indexOf("//") > -1) && Co(location.href) !== Co(e), xi = (e) => (...t) => ut(e) ? e(...t) : e, Hl = (e) => !bt(e.file), aa = (e, t) => {
  clearTimeout(t.listUpdateTimeout), t.listUpdateTimeout = setTimeout(() => {
    e("DID_UPDATE_ITEMS", { items: Ue(t.items) });
  }, 0);
}, Ro = (e, ...t) => new Promise((i) => {
  if (!e)
    return i(!0);
  const a = e(...t);
  if (a == null)
    return i(!0);
  if (typeof a == "boolean")
    return i(a);
  typeof a.then == "function" && a.then(i);
}), oa = (e, t) => {
  e.items.sort((i, a) => t(Ce(i), Ce(a)));
}, ke = (e, t) => ({
  query: i,
  success: a = () => {
  },
  failure: n = () => {
  },
  ...o
} = {}) => {
  const s = mt(e.items, i);
  if (!s) {
    n({
      error: oe("error", 0, "Item not found"),
      file: null
    });
    return;
  }
  t(s, a, n, o || {});
}, jl = (e, t, i) => ({
  /**
   * Aborts all ongoing processes
   */
  ABORT_ALL: () => {
    Ue(i.items).forEach((a) => {
      a.freeze(), a.abortLoad(), a.abortProcessing();
    });
  },
  /**
   * Sets initial files
   */
  DID_SET_FILES: ({ value: a = [] }) => {
    const n = a.map((s) => ({
      source: s.source ? s.source : s,
      options: s.options
    }));
    let o = Ue(i.items);
    o.forEach((s) => {
      n.find((r) => r.source === s.source || r.source === s.file) || e("REMOVE_ITEM", { query: s, remove: !1 });
    }), o = Ue(i.items), n.forEach((s, r) => {
      o.find((l) => l.source === s.source || l.file === s.source) || e("ADD_ITEM", {
        ...s,
        interactionMethod: Fe.NONE,
        index: r
      });
    });
  },
  DID_UPDATE_ITEM_METADATA: ({ id: a, action: n, change: o }) => {
    o.silent || (clearTimeout(i.itemUpdateTimeout), i.itemUpdateTimeout = setTimeout(() => {
      const s = wo(i.items, a);
      if (!t("IS_ASYNC")) {
        Ve("SHOULD_PREPARE_OUTPUT", !1, {
          item: s,
          query: t,
          action: n,
          change: o
        }).then((c) => {
          const d = t("GET_BEFORE_PREPARE_FILE");
          d && (c = d(s, c)), c && e(
            "REQUEST_PREPARE_OUTPUT",
            {
              query: a,
              item: s,
              success: (h) => {
                e("DID_PREPARE_OUTPUT", { id: a, file: h });
              }
            },
            !0
          );
        });
        return;
      }
      s.origin === he.LOCAL && e("DID_LOAD_ITEM", {
        id: s.id,
        error: null,
        serverFileReference: s.source
      });
      const r = () => {
        setTimeout(() => {
          e("REQUEST_ITEM_PROCESSING", { query: a });
        }, 32);
      }, l = (c) => {
        s.revert(
          Zt(i.options.server.url, i.options.server.revert),
          t("GET_FORCE_REVERT")
        ).then(c ? r : () => {
        }).catch(() => {
        });
      }, p = (c) => {
        s.abortProcessing().then(c ? r : () => {
        });
      };
      if (s.status === j.PROCESSING_COMPLETE)
        return l(i.options.instantUpload);
      if (s.status === j.PROCESSING)
        return p(i.options.instantUpload);
      i.options.instantUpload && r();
    }, 0));
  },
  MOVE_ITEM: ({ query: a, index: n }) => {
    const o = mt(i.items, a);
    if (!o) return;
    const s = i.items.indexOf(o);
    n = Vn(n, 0, i.items.length - 1), s !== n && i.items.splice(n, 0, i.items.splice(s, 1)[0]);
  },
  SORT: ({ compare: a }) => {
    oa(i, a), e("DID_SORT_ITEMS", {
      items: t("GET_ACTIVE_ITEMS")
    });
  },
  ADD_ITEMS: ({ items: a, index: n, interactionMethod: o, success: s = () => {
  }, failure: r = () => {
  } }) => {
    let l = n;
    if (n === -1 || typeof n > "u") {
      const u = t("GET_ITEM_INSERT_LOCATION"), m = t("GET_TOTAL_ITEMS");
      l = u === "before" ? 0 : m;
    }
    const p = t("GET_IGNORED_FILES"), c = (u) => bt(u) ? !p.includes(u.name.toLowerCase()) : !Ze(u), h = a.filter(c).map(
      (u) => new Promise((m, g) => {
        e("ADD_ITEM", {
          interactionMethod: o,
          source: u.source || u,
          success: m,
          failure: g,
          index: l++,
          options: u.options || {}
        });
      })
    );
    Promise.all(h).then(s).catch(r);
  },
  /**
   * @param source
   * @param index
   * @param interactionMethod
   */
  ADD_ITEM: ({
    source: a,
    index: n = -1,
    interactionMethod: o,
    success: s = () => {
    },
    failure: r = () => {
    },
    options: l = {}
  }) => {
    if (Ze(a)) {
      r({
        error: oe("error", 0, "No source"),
        file: null
      });
      return;
    }
    if (bt(a) && i.options.ignoredFiles.includes(a.name.toLowerCase()))
      return;
    if (!xl(i)) {
      if (i.options.allowMultiple || !i.options.allowMultiple && !i.options.allowReplace) {
        const f = oe("warning", 0, "Max files");
        e("DID_THROW_MAX_FILES", {
          source: a,
          error: f
        }), r({ error: f, file: null });
        return;
      }
      const E = Ue(i.items)[0];
      if (E.status === j.PROCESSING_COMPLETE || E.status === j.PROCESSING_REVERT_ERROR) {
        const f = t("GET_FORCE_REVERT");
        if (E.revert(
          Zt(i.options.server.url, i.options.server.revert),
          f
        ).then(() => {
          f && e("ADD_ITEM", {
            source: a,
            index: n,
            interactionMethod: o,
            success: s,
            failure: r,
            options: l
          });
        }).catch(() => {
        }), f) return;
      }
      e("REMOVE_ITEM", { query: E.id });
    }
    const p = l.type === "local" ? he.LOCAL : l.type === "limbo" ? he.LIMBO : he.INPUT, c = Gl(
      // where did this file come from
      p,
      // an input file never has a server file reference
      p === he.INPUT ? null : a,
      // file mock data, if defined
      l.file
    );
    Object.keys(l.metadata || {}).forEach((E) => {
      c.setMetadata(E, l.metadata[E]);
    }), Et("DID_CREATE_ITEM", c, { query: t, dispatch: e });
    const d = t("GET_ITEM_INSERT_LOCATION");
    i.options.itemInsertLocationFreedom || (n = d === "before" ? -1 : i.items.length), Sl(i.items, c, n), ut(d) && a && oa(i, d);
    const h = c.id;
    c.on("init", () => {
      e("DID_INIT_ITEM", { id: h });
    }), c.on("load-init", () => {
      e("DID_START_ITEM_LOAD", { id: h });
    }), c.on("load-meta", () => {
      e("DID_UPDATE_ITEM_META", { id: h });
    }), c.on("load-progress", (E) => {
      e("DID_UPDATE_ITEM_LOAD_PROGRESS", { id: h, progress: E });
    }), c.on("load-request-error", (E) => {
      const f = xi(i.options.labelFileLoadError)(E);
      if (E.code >= 400 && E.code < 500) {
        e("DID_THROW_ITEM_INVALID", {
          id: h,
          error: E,
          status: {
            main: f,
            sub: `${E.code} (${E.body})`
          }
        }), r({ error: E, file: Ce(c) });
        return;
      }
      e("DID_THROW_ITEM_LOAD_ERROR", {
        id: h,
        error: E,
        status: {
          main: f,
          sub: i.options.labelTapToRetry
        }
      });
    }), c.on("load-file-error", (E) => {
      e("DID_THROW_ITEM_INVALID", {
        id: h,
        error: E.status,
        status: E.status
      }), r({ error: E.status, file: Ce(c) });
    }), c.on("load-abort", () => {
      e("REMOVE_ITEM", { query: h });
    }), c.on("load-skip", () => {
      c.on("metadata-update", (E) => {
        bt(c.file) && e("DID_UPDATE_ITEM_METADATA", { id: h, change: E });
      }), e("COMPLETE_LOAD_ITEM", {
        query: h,
        item: c,
        data: {
          source: a,
          success: s
        }
      });
    }), c.on("load", () => {
      const E = (f) => {
        if (!f) {
          e("REMOVE_ITEM", {
            query: h
          });
          return;
        }
        c.on("metadata-update", (v) => {
          e("DID_UPDATE_ITEM_METADATA", { id: h, change: v });
        }), Ve("SHOULD_PREPARE_OUTPUT", !1, { item: c, query: t }).then(
          (v) => {
            const x = t("GET_BEFORE_PREPARE_FILE");
            x && (v = x(c, v));
            const S = () => {
              e("COMPLETE_LOAD_ITEM", {
                query: h,
                item: c,
                data: {
                  source: a,
                  success: s
                }
              }), aa(e, i);
            };
            if (v) {
              e(
                "REQUEST_PREPARE_OUTPUT",
                {
                  query: h,
                  item: c,
                  success: (y) => {
                    e("DID_PREPARE_OUTPUT", { id: h, file: y }), S();
                  }
                },
                !0
              );
              return;
            }
            S();
          }
        );
      };
      Ve("DID_LOAD_ITEM", c, { query: t, dispatch: e }).then(() => {
        Ro(t("GET_BEFORE_ADD_FILE"), Ce(c)).then(
          E
        );
      }).catch((f) => {
        if (!f || !f.error || !f.status) return E(!1);
        e("DID_THROW_ITEM_INVALID", {
          id: h,
          error: f.error,
          status: f.status
        });
      });
    }), c.on("process-start", () => {
      e("DID_START_ITEM_PROCESSING", { id: h });
    }), c.on("process-progress", (E) => {
      e("DID_UPDATE_ITEM_PROCESS_PROGRESS", { id: h, progress: E });
    }), c.on("process-error", (E) => {
      e("DID_THROW_ITEM_PROCESSING_ERROR", {
        id: h,
        error: E,
        status: {
          main: xi(i.options.labelFileProcessingError)(E),
          sub: i.options.labelTapToRetry
        }
      });
    }), c.on("process-revert-error", (E) => {
      e("DID_THROW_ITEM_PROCESSING_REVERT_ERROR", {
        id: h,
        error: E,
        status: {
          main: xi(i.options.labelFileProcessingRevertError)(E),
          sub: i.options.labelTapToRetry
        }
      });
    }), c.on("process-complete", (E) => {
      e("DID_COMPLETE_ITEM_PROCESSING", {
        id: h,
        error: null,
        serverFileReference: E
      }), e("DID_DEFINE_VALUE", { id: h, value: E });
    }), c.on("process-abort", () => {
      e("DID_ABORT_ITEM_PROCESSING", { id: h });
    }), c.on("process-revert", () => {
      e("DID_REVERT_ITEM_PROCESSING", { id: h }), e("DID_DEFINE_VALUE", { id: h, value: null });
    }), e("DID_ADD_ITEM", { id: h, index: n, interactionMethod: o }), aa(e, i);
    const { url: u, load: m, restore: g, fetch: b } = i.options.server || {};
    c.load(
      a,
      // this creates a function that loads the file based on the type of file (string, base64, blob, file) and location of file (local, remote, limbo)
      zl(
        p === he.INPUT ? (
          // input, if is remote, see if should use custom fetch, else use default fetchBlob
          Te(a) && Wl(a) && b ? ia(u, b) : Io
        ) : (
          // limbo or local
          p === he.LIMBO ? ia(u, g) : ia(u, m)
        )
        // local
      ),
      // called when the file is loaded so it can be piped through the filters
      (E, f, v) => {
        Ve("LOAD_FILE", E, { query: t }).then(f).catch(v);
      }
    );
  },
  REQUEST_PREPARE_OUTPUT: ({ item: a, success: n, failure: o = () => {
  } }) => {
    const s = {
      error: oe("error", 0, "Item not found"),
      file: null
    };
    if (a.archived) return o(s);
    Ve("PREPARE_OUTPUT", a.file, { query: t, item: a }).then((r) => {
      Ve("COMPLETE_PREPARE_OUTPUT", r, { query: t, item: a }).then((l) => {
        if (a.archived) return o(s);
        n(l);
      });
    });
  },
  COMPLETE_LOAD_ITEM: ({ item: a, data: n }) => {
    const { success: o, source: s } = n, r = t("GET_ITEM_INSERT_LOCATION");
    if (ut(r) && s && oa(i, r), e("DID_LOAD_ITEM", {
      id: a.id,
      error: null,
      serverFileReference: a.origin === he.INPUT ? null : s
    }), o(Ce(a)), a.origin === he.LOCAL) {
      e("DID_LOAD_LOCAL_ITEM", { id: a.id });
      return;
    }
    if (a.origin === he.LIMBO) {
      e("DID_COMPLETE_ITEM_PROCESSING", {
        id: a.id,
        error: null,
        serverFileReference: s
      }), e("DID_DEFINE_VALUE", {
        id: a.id,
        value: a.serverId || s
      });
      return;
    }
    t("IS_ASYNC") && i.options.instantUpload && e("REQUEST_ITEM_PROCESSING", { query: a.id });
  },
  RETRY_ITEM_LOAD: ke(i, (a) => {
    a.retryLoad();
  }),
  REQUEST_ITEM_PREPARE: ke(i, (a, n, o) => {
    e(
      "REQUEST_PREPARE_OUTPUT",
      {
        query: a.id,
        item: a,
        success: (s) => {
          e("DID_PREPARE_OUTPUT", { id: a.id, file: s }), n({
            file: a,
            output: s
          });
        },
        failure: o
      },
      !0
    );
  }),
  REQUEST_ITEM_PROCESSING: ke(i, (a, n, o) => {
    if (!// waiting for something
    (a.status === j.IDLE || // processing went wrong earlier
    a.status === j.PROCESSING_ERROR)) {
      const r = () => e("REQUEST_ITEM_PROCESSING", { query: a, success: n, failure: o }), l = () => document.hidden ? r() : setTimeout(r, 32);
      a.status === j.PROCESSING_COMPLETE || a.status === j.PROCESSING_REVERT_ERROR ? a.revert(
        Zt(i.options.server.url, i.options.server.revert),
        t("GET_FORCE_REVERT")
      ).then(l).catch(() => {
      }) : a.status === j.PROCESSING && a.abortProcessing().then(l);
      return;
    }
    a.status !== j.PROCESSING_QUEUED && (a.requestProcessing(), e("DID_REQUEST_ITEM_PROCESSING", { id: a.id }), e("PROCESS_ITEM", { query: a, success: n, failure: o }, !0));
  }),
  PROCESS_ITEM: ke(i, (a, n, o) => {
    const s = t("GET_MAX_PARALLEL_UPLOADS");
    if (t("GET_ITEMS_BY_STATUS", j.PROCESSING).length === s) {
      i.processingQueue.push({
        id: a.id,
        success: n,
        failure: o
      });
      return;
    }
    if (a.status === j.PROCESSING) return;
    const l = () => {
      const c = i.processingQueue.shift();
      if (!c) return;
      const { id: d, success: h, failure: u } = c, m = mt(i.items, d);
      if (!m || m.archived) {
        l();
        return;
      }
      e("PROCESS_ITEM", { query: d, success: h, failure: u }, !0);
    };
    a.onOnce("process-complete", () => {
      n(Ce(a)), l();
      const c = i.options.server;
      if (i.options.instantUpload && a.origin === he.LOCAL && ut(c.remove)) {
        const u = () => {
        };
        a.origin = he.LIMBO, i.options.server.remove(a.source, u, u);
      }
      t("GET_ITEMS_BY_STATUS", j.PROCESSING_COMPLETE).length === i.items.length && e("DID_COMPLETE_ITEM_PROCESSING_ALL");
    }), a.onOnce("process-error", (c) => {
      o({ error: c, file: Ce(a) }), l();
    });
    const p = i.options;
    a.process(
      Nl(
        Fl(p.server.url, p.server.process, p.name, {
          chunkTransferId: a.transferId,
          chunkServer: p.server.patch,
          chunkUploads: p.chunkUploads,
          chunkForce: p.chunkForce,
          chunkSize: p.chunkSize,
          chunkRetryDelays: p.chunkRetryDelays
        }),
        {
          allowMinimumUploadDuration: t("GET_ALLOW_MINIMUM_UPLOAD_DURATION")
        }
      ),
      // called when the file is about to be processed so it can be piped through the transform filters
      (c, d, h) => {
        Ve("PREPARE_OUTPUT", c, { query: t, item: a }).then((u) => {
          e("DID_PREPARE_OUTPUT", { id: a.id, file: u }), d(u);
        }).catch(h);
      }
    );
  }),
  RETRY_ITEM_PROCESSING: ke(i, (a) => {
    e("REQUEST_ITEM_PROCESSING", { query: a });
  }),
  REQUEST_REMOVE_ITEM: ke(i, (a) => {
    Ro(t("GET_BEFORE_REMOVE_FILE"), Ce(a)).then((n) => {
      n && e("REMOVE_ITEM", { query: a });
    });
  }),
  RELEASE_ITEM: ke(i, (a) => {
    a.release();
  }),
  REMOVE_ITEM: ke(i, (a, n, o, s) => {
    const r = () => {
      const p = a.id;
      wo(i.items, p).archive(), e("DID_REMOVE_ITEM", { error: null, id: p, item: a }), aa(e, i), n(Ce(a));
    }, l = i.options.server;
    a.origin === he.LOCAL && l && ut(l.remove) && s.remove !== !1 ? (e("DID_START_ITEM_REMOVE", { id: a.id }), l.remove(
      a.source,
      () => r(),
      (p) => {
        e("DID_THROW_ITEM_REMOVE_ERROR", {
          id: a.id,
          error: oe("error", 0, p, null),
          status: {
            main: xi(i.options.labelFileRemoveError)(p),
            sub: i.options.labelTapToRetry
          }
        });
      }
    )) : ((s.revert && a.origin !== he.LOCAL && a.serverId !== null || // if chunked uploads are enabled and we're uploading in chunks for this specific file
    // or if the file isn't big enough for chunked uploads but chunkForce is set then call
    // revert before removing from the view...
    i.options.chunkUploads && a.file.size > i.options.chunkSize || i.options.chunkUploads && i.options.chunkForce) && a.revert(
      Zt(i.options.server.url, i.options.server.revert),
      t("GET_FORCE_REVERT")
    ), r());
  }),
  ABORT_ITEM_LOAD: ke(i, (a) => {
    a.abortLoad();
  }),
  ABORT_ITEM_PROCESSING: ke(i, (a) => {
    if (a.serverId) {
      e("REVERT_ITEM_PROCESSING", { id: a.id });
      return;
    }
    a.abortProcessing().then(() => {
      i.options.instantUpload && e("REMOVE_ITEM", { query: a.id });
    });
  }),
  REQUEST_REVERT_ITEM_PROCESSING: ke(i, (a) => {
    if (!i.options.instantUpload) {
      e("REVERT_ITEM_PROCESSING", { query: a });
      return;
    }
    const n = (r) => {
      r && e("REVERT_ITEM_PROCESSING", { query: a });
    }, o = t("GET_BEFORE_REMOVE_FILE");
    if (!o)
      return n(!0);
    const s = o(Ce(a));
    if (s == null)
      return n(!0);
    if (typeof s == "boolean")
      return n(s);
    typeof s.then == "function" && s.then(n);
  }),
  REVERT_ITEM_PROCESSING: ke(i, (a) => {
    a.revert(
      Zt(i.options.server.url, i.options.server.revert),
      t("GET_FORCE_REVERT")
    ).then(() => {
      (i.options.instantUpload || Hl(a)) && e("REMOVE_ITEM", { query: a.id });
    }).catch(() => {
    });
  }),
  SET_OPTIONS: ({ options: a }) => {
    const n = Object.keys(a), o = Yl.filter((r) => n.includes(r));
    [
      // add prioritized first if passed to options, else remove
      ...o,
      // prevent duplicate keys
      ...Object.keys(a).filter((r) => !o.includes(r))
    ].forEach((r) => {
      e(`SET_${$i(r, "_").toUpperCase()}`, {
        value: a[r]
      });
    });
  }
}), Yl = [
  "server"
  // must be processed before "files"
], Ha = (e) => e, Ke = (e) => document.createElement(e), ne = (e, t) => {
  let i = e.childNodes[0];
  i ? t !== i.nodeValue && (i.nodeValue = t) : (i = document.createTextNode(t), e.appendChild(i));
}, _o = (e, t, i, a) => {
  const n = (a % 360 - 90) * Math.PI / 180;
  return {
    x: e + i * Math.cos(n),
    y: t + i * Math.sin(n)
  };
}, $l = (e, t, i, a, n, o) => {
  const s = _o(e, t, i, n), r = _o(e, t, i, a);
  return ["M", s.x, s.y, "A", i, i, 0, o, 0, r.x, r.y].join(" ");
}, ql = (e, t, i, a, n) => {
  let o = 1;
  return n > a && n - a <= 0.5 && (o = 0), a > n && a - n >= 0.5 && (o = 0), $l(
    e,
    t,
    i,
    Math.min(0.9999, a) * 360,
    Math.min(0.9999, n) * 360,
    o
  );
}, Xl = ({ root: e, props: t }) => {
  t.spin = !1, t.progress = 0, t.opacity = 0;
  const i = Pi("svg");
  e.ref.path = Pi("path", {
    "stroke-width": 2,
    "stroke-linecap": "round"
  }), i.appendChild(e.ref.path), e.ref.svg = i, e.appendChild(i);
}, Zl = ({ root: e, props: t }) => {
  if (t.opacity === 0)
    return;
  t.align && (e.element.dataset.align = t.align);
  const i = parseInt(ue(e.ref.path, "stroke-width"), 10), a = e.rect.element.width * 0.5;
  let n = 0, o = 0;
  t.spin ? (n = 0, o = 0.5) : (n = 0, o = t.progress);
  const s = ql(a, a, a - i, n, o);
  ue(e.ref.path, "d", s), ue(e.ref.path, "stroke-opacity", t.spin || t.progress > 0 ? 1 : 0);
}, Mo = de({
  tag: "div",
  name: "progress-indicator",
  ignoreRectUpdate: !0,
  ignoreRect: !0,
  create: Xl,
  write: Zl,
  mixins: {
    apis: ["progress", "spin", "align"],
    styles: ["opacity"],
    animations: {
      opacity: { type: "tween", duration: 500 },
      progress: {
        type: "spring",
        stiffness: 0.95,
        damping: 0.65,
        mass: 10
      }
    }
  }
}), Kl = ({ root: e, props: t }) => {
  e.element.innerHTML = (t.icon || "") + `<span>${t.label}</span>`, t.isDisabled = !1;
}, Ql = ({ root: e, props: t }) => {
  const { isDisabled: i } = t, a = e.query("GET_DISABLED") || t.opacity === 0;
  a && !i ? (t.isDisabled = !0, ue(e.element, "disabled", "disabled")) : !a && i && (t.isDisabled = !1, e.element.removeAttribute("disabled"));
}, $n = de({
  tag: "button",
  attributes: {
    type: "button"
  },
  ignoreRect: !0,
  ignoreRectUpdate: !0,
  name: "file-action-button",
  mixins: {
    apis: ["label"],
    styles: ["translateX", "translateY", "scaleX", "scaleY", "opacity"],
    animations: {
      scaleX: "spring",
      scaleY: "spring",
      translateX: "spring",
      translateY: "spring",
      opacity: { type: "tween", duration: 250 }
    },
    listeners: !0
  },
  create: Kl,
  write: Ql
}), qn = (e, t = ".", i = 1e3, a = {}) => {
  const {
    labelBytes: n = "bytes",
    labelKilobytes: o = "KB",
    labelMegabytes: s = "MB",
    labelGigabytes: r = "GB"
  } = a;
  e = Math.round(Math.abs(e));
  const l = i, p = i * i, c = i * i * i;
  return e < l ? `${e} ${n}` : e < p ? `${Math.floor(e / l)} ${o}` : e < c ? `${Lo(e / p, 1, t)} ${s}` : `${Lo(e / c, 2, t)} ${r}`;
}, Lo = (e, t, i) => e.toFixed(t).split(".").filter((a) => a !== "0").join(i), Jl = ({ root: e, props: t }) => {
  const i = Ke("span");
  i.className = "filepond--file-info-main", ue(i, "aria-hidden", "true"), e.appendChild(i), e.ref.fileName = i;
  const a = Ke("span");
  a.className = "filepond--file-info-sub", e.appendChild(a), e.ref.fileSize = a, ne(a, e.query("GET_LABEL_FILE_WAITING_FOR_SIZE")), ne(i, Ha(e.query("GET_ITEM_NAME", t.id)));
}, ma = ({ root: e, props: t }) => {
  ne(
    e.ref.fileSize,
    qn(
      e.query("GET_ITEM_SIZE", t.id),
      ".",
      e.query("GET_FILE_SIZE_BASE"),
      e.query("GET_FILE_SIZE_LABELS", e.query)
    )
  ), ne(e.ref.fileName, Ha(e.query("GET_ITEM_NAME", t.id)));
}, ko = ({ root: e, props: t }) => {
  if (Wt(e.query("GET_ITEM_SIZE", t.id))) {
    ma({ root: e, props: t });
    return;
  }
  ne(e.ref.fileSize, e.query("GET_LABEL_FILE_SIZE_NOT_AVAILABLE"));
}, ec = de({
  name: "file-info",
  ignoreRect: !0,
  ignoreRectUpdate: !0,
  write: Se({
    DID_LOAD_ITEM: ma,
    DID_UPDATE_ITEM_META: ma,
    DID_THROW_ITEM_LOAD_ERROR: ko,
    DID_THROW_ITEM_INVALID: ko
  }),
  didCreateView: (e) => {
    Et("CREATE_VIEW", { ...e, view: e });
  },
  create: Jl,
  mixins: {
    styles: ["translateX", "translateY"],
    animations: {
      translateX: "spring",
      translateY: "spring"
    }
  }
}), Xn = (e) => Math.round(e * 100), tc = ({ root: e }) => {
  const t = Ke("span");
  t.className = "filepond--file-status-main", e.appendChild(t), e.ref.main = t;
  const i = Ke("span");
  i.className = "filepond--file-status-sub", e.appendChild(i), e.ref.sub = i, Zn({ root: e, action: { progress: null } });
}, Zn = ({ root: e, action: t }) => {
  const i = t.progress === null ? e.query("GET_LABEL_FILE_LOADING") : `${e.query("GET_LABEL_FILE_LOADING")} ${Xn(t.progress)}%`;
  ne(e.ref.main, i), ne(e.ref.sub, e.query("GET_LABEL_TAP_TO_CANCEL"));
}, ic = ({ root: e, action: t }) => {
  const i = t.progress === null ? e.query("GET_LABEL_FILE_PROCESSING") : `${e.query("GET_LABEL_FILE_PROCESSING")} ${Xn(t.progress)}%`;
  ne(e.ref.main, i), ne(e.ref.sub, e.query("GET_LABEL_TAP_TO_CANCEL"));
}, ac = ({ root: e }) => {
  ne(e.ref.main, e.query("GET_LABEL_FILE_PROCESSING")), ne(e.ref.sub, e.query("GET_LABEL_TAP_TO_CANCEL"));
}, oc = ({ root: e }) => {
  ne(e.ref.main, e.query("GET_LABEL_FILE_PROCESSING_ABORTED")), ne(e.ref.sub, e.query("GET_LABEL_TAP_TO_RETRY"));
}, nc = ({ root: e }) => {
  ne(e.ref.main, e.query("GET_LABEL_FILE_PROCESSING_COMPLETE")), ne(e.ref.sub, e.query("GET_LABEL_TAP_TO_UNDO"));
}, Ao = ({ root: e }) => {
  ne(e.ref.main, ""), ne(e.ref.sub, "");
}, Kt = ({ root: e, action: t }) => {
  ne(e.ref.main, t.status.main), ne(e.ref.sub, t.status.sub);
}, sc = de({
  name: "file-status",
  ignoreRect: !0,
  ignoreRectUpdate: !0,
  write: Se({
    DID_LOAD_ITEM: Ao,
    DID_REVERT_ITEM_PROCESSING: Ao,
    DID_REQUEST_ITEM_PROCESSING: ac,
    DID_ABORT_ITEM_PROCESSING: oc,
    DID_COMPLETE_ITEM_PROCESSING: nc,
    DID_UPDATE_ITEM_PROCESS_PROGRESS: ic,
    DID_UPDATE_ITEM_LOAD_PROGRESS: Zn,
    DID_THROW_ITEM_LOAD_ERROR: Kt,
    DID_THROW_ITEM_INVALID: Kt,
    DID_THROW_ITEM_PROCESSING_ERROR: Kt,
    DID_THROW_ITEM_PROCESSING_REVERT_ERROR: Kt,
    DID_THROW_ITEM_REMOVE_ERROR: Kt
  }),
  didCreateView: (e) => {
    Et("CREATE_VIEW", { ...e, view: e });
  },
  create: tc,
  mixins: {
    styles: ["translateX", "translateY", "opacity"],
    animations: {
      opacity: { type: "tween", duration: 250 },
      translateX: "spring",
      translateY: "spring"
    }
  }
}), ga = {
  AbortItemLoad: {
    label: "GET_LABEL_BUTTON_ABORT_ITEM_LOAD",
    action: "ABORT_ITEM_LOAD",
    className: "filepond--action-abort-item-load",
    align: "LOAD_INDICATOR_POSITION"
    // right
  },
  RetryItemLoad: {
    label: "GET_LABEL_BUTTON_RETRY_ITEM_LOAD",
    action: "RETRY_ITEM_LOAD",
    icon: "GET_ICON_RETRY",
    className: "filepond--action-retry-item-load",
    align: "BUTTON_PROCESS_ITEM_POSITION"
    // right
  },
  RemoveItem: {
    label: "GET_LABEL_BUTTON_REMOVE_ITEM",
    action: "REQUEST_REMOVE_ITEM",
    icon: "GET_ICON_REMOVE",
    className: "filepond--action-remove-item",
    align: "BUTTON_REMOVE_ITEM_POSITION"
    // left
  },
  ProcessItem: {
    label: "GET_LABEL_BUTTON_PROCESS_ITEM",
    action: "REQUEST_ITEM_PROCESSING",
    icon: "GET_ICON_PROCESS",
    className: "filepond--action-process-item",
    align: "BUTTON_PROCESS_ITEM_POSITION"
    // right
  },
  AbortItemProcessing: {
    label: "GET_LABEL_BUTTON_ABORT_ITEM_PROCESSING",
    action: "ABORT_ITEM_PROCESSING",
    className: "filepond--action-abort-item-processing",
    align: "BUTTON_PROCESS_ITEM_POSITION"
    // right
  },
  RetryItemProcessing: {
    label: "GET_LABEL_BUTTON_RETRY_ITEM_PROCESSING",
    action: "RETRY_ITEM_PROCESSING",
    icon: "GET_ICON_RETRY",
    className: "filepond--action-retry-item-processing",
    align: "BUTTON_PROCESS_ITEM_POSITION"
    // right
  },
  RevertItemProcessing: {
    label: "GET_LABEL_BUTTON_UNDO_ITEM_PROCESSING",
    action: "REQUEST_REVERT_ITEM_PROCESSING",
    icon: "GET_ICON_UNDO",
    className: "filepond--action-revert-item-processing",
    align: "BUTTON_PROCESS_ITEM_POSITION"
    // right
  }
}, fa = [];
ae(ga, (e) => {
  fa.push(e);
});
const Me = (e) => {
  if (ba(e) === "right") return 0;
  const t = e.ref.buttonRemoveItem.rect.element;
  return t.hidden ? null : t.width + t.left;
}, rc = (e) => e.ref.buttonAbortItemLoad.rect.element.width, Ti = (e) => Math.floor(e.ref.buttonRemoveItem.rect.element.height / 4), lc = (e) => Math.floor(e.ref.buttonRemoveItem.rect.element.left / 2), cc = (e) => e.query("GET_STYLE_LOAD_INDICATOR_POSITION"), dc = (e) => e.query("GET_STYLE_PROGRESS_INDICATOR_POSITION"), ba = (e) => e.query("GET_STYLE_BUTTON_REMOVE_ITEM_POSITION"), pc = {
  buttonAbortItemLoad: { opacity: 0 },
  buttonRetryItemLoad: { opacity: 0 },
  buttonRemoveItem: { opacity: 0 },
  buttonProcessItem: { opacity: 0 },
  buttonAbortItemProcessing: { opacity: 0 },
  buttonRetryItemProcessing: { opacity: 0 },
  buttonRevertItemProcessing: { opacity: 0 },
  loadProgressIndicator: { opacity: 0, align: cc },
  processProgressIndicator: { opacity: 0, align: dc },
  processingCompleteIndicator: { opacity: 0, scaleX: 0.75, scaleY: 0.75 },
  info: { translateX: 0, translateY: 0, opacity: 0 },
  status: { translateX: 0, translateY: 0, opacity: 0 }
}, Po = {
  buttonRemoveItem: { opacity: 1 },
  buttonProcessItem: { opacity: 1 },
  info: { translateX: Me },
  status: { translateX: Me }
}, na = {
  buttonAbortItemProcessing: { opacity: 1 },
  processProgressIndicator: { opacity: 1 },
  status: { opacity: 1 }
}, Mt = {
  DID_THROW_ITEM_INVALID: {
    buttonRemoveItem: { opacity: 1 },
    info: { translateX: Me },
    status: { translateX: Me, opacity: 1 }
  },
  DID_START_ITEM_LOAD: {
    buttonAbortItemLoad: { opacity: 1 },
    loadProgressIndicator: { opacity: 1 },
    status: { opacity: 1 }
  },
  DID_THROW_ITEM_LOAD_ERROR: {
    buttonRetryItemLoad: { opacity: 1 },
    buttonRemoveItem: { opacity: 1 },
    info: { translateX: Me },
    status: { opacity: 1 }
  },
  DID_START_ITEM_REMOVE: {
    processProgressIndicator: { opacity: 1, align: ba },
    info: { translateX: Me },
    status: { opacity: 0 }
  },
  DID_THROW_ITEM_REMOVE_ERROR: {
    processProgressIndicator: { opacity: 0, align: ba },
    buttonRemoveItem: { opacity: 1 },
    info: { translateX: Me },
    status: { opacity: 1, translateX: Me }
  },
  DID_LOAD_ITEM: Po,
  DID_LOAD_LOCAL_ITEM: {
    buttonRemoveItem: { opacity: 1 },
    info: { translateX: Me },
    status: { translateX: Me }
  },
  DID_START_ITEM_PROCESSING: na,
  DID_REQUEST_ITEM_PROCESSING: na,
  DID_UPDATE_ITEM_PROCESS_PROGRESS: na,
  DID_COMPLETE_ITEM_PROCESSING: {
    buttonRevertItemProcessing: { opacity: 1 },
    info: { opacity: 1 },
    status: { opacity: 1 }
  },
  DID_THROW_ITEM_PROCESSING_ERROR: {
    buttonRemoveItem: { opacity: 1 },
    buttonRetryItemProcessing: { opacity: 1 },
    status: { opacity: 1 },
    info: { translateX: Me }
  },
  DID_THROW_ITEM_PROCESSING_REVERT_ERROR: {
    buttonRevertItemProcessing: { opacity: 1 },
    status: { opacity: 1 },
    info: { opacity: 1 }
  },
  DID_ABORT_ITEM_PROCESSING: {
    buttonRemoveItem: { opacity: 1 },
    buttonProcessItem: { opacity: 1 },
    info: { translateX: Me },
    status: { opacity: 1 }
  },
  DID_REVERT_ITEM_PROCESSING: Po
}, hc = de({
  create: ({ root: e }) => {
    e.element.innerHTML = e.query("GET_ICON_DONE");
  },
  name: "processing-complete-indicator",
  ignoreRect: !0,
  mixins: {
    styles: ["scaleX", "scaleY", "opacity"],
    animations: {
      scaleX: "spring",
      scaleY: "spring",
      opacity: { type: "tween", duration: 250 }
    }
  }
}), uc = ({ root: e, props: t }) => {
  const i = Object.keys(ga).reduce((m, g) => (m[g] = { ...ga[g] }, m), {}), { id: a } = t, n = e.query("GET_ALLOW_REVERT"), o = e.query("GET_ALLOW_REMOVE"), s = e.query("GET_ALLOW_PROCESS"), r = e.query("GET_INSTANT_UPLOAD"), l = e.query("IS_ASYNC"), p = e.query("GET_STYLE_BUTTON_REMOVE_ITEM_ALIGN");
  let c;
  l ? s && !n ? c = (m) => !/RevertItemProcessing/.test(m) : !s && n ? c = (m) => !/ProcessItem|RetryItemProcessing|AbortItemProcessing/.test(m) : !s && !n && (c = (m) => !/Process/.test(m)) : c = (m) => !/Process/.test(m);
  const d = c ? fa.filter(c) : fa.concat();
  if (r && n && (i.RevertItemProcessing.label = "GET_LABEL_BUTTON_REMOVE_ITEM", i.RevertItemProcessing.icon = "GET_ICON_REMOVE"), l && !n) {
    const m = Mt.DID_COMPLETE_ITEM_PROCESSING;
    m.info.translateX = lc, m.info.translateY = Ti, m.status.translateY = Ti, m.processingCompleteIndicator = { opacity: 1, scaleX: 1, scaleY: 1 };
  }
  if (l && !s && ([
    "DID_START_ITEM_PROCESSING",
    "DID_REQUEST_ITEM_PROCESSING",
    "DID_UPDATE_ITEM_PROCESS_PROGRESS",
    "DID_THROW_ITEM_PROCESSING_ERROR"
  ].forEach((m) => {
    Mt[m].status.translateY = Ti;
  }), Mt.DID_THROW_ITEM_PROCESSING_ERROR.status.translateX = rc), p && n) {
    i.RevertItemProcessing.align = "BUTTON_REMOVE_ITEM_POSITION";
    const m = Mt.DID_COMPLETE_ITEM_PROCESSING;
    m.info.translateX = Me, m.status.translateY = Ti, m.processingCompleteIndicator = { opacity: 1, scaleX: 1, scaleY: 1 };
  }
  o || (i.RemoveItem.disabled = !0), ae(i, (m, g) => {
    const b = e.createChildView($n, {
      label: e.query(g.label),
      icon: e.query(g.icon),
      opacity: 0
    });
    d.includes(m) && e.appendChildView(b), g.disabled && (b.element.setAttribute("disabled", "disabled"), b.element.setAttribute("hidden", "hidden")), b.element.dataset.align = e.query(`GET_STYLE_${g.align}`), b.element.classList.add(g.className), b.on("click", (E) => {
      E.stopPropagation(), !g.disabled && e.dispatch(g.action, { query: a });
    }), e.ref[`button${m}`] = b;
  }), e.ref.processingCompleteIndicator = e.appendChildView(
    e.createChildView(hc)
  ), e.ref.processingCompleteIndicator.element.dataset.align = e.query(
    "GET_STYLE_BUTTON_PROCESS_ITEM_POSITION"
  ), e.ref.info = e.appendChildView(e.createChildView(ec, { id: a })), e.ref.status = e.appendChildView(e.createChildView(sc, { id: a }));
  const h = e.appendChildView(
    e.createChildView(Mo, {
      opacity: 0,
      align: e.query("GET_STYLE_LOAD_INDICATOR_POSITION")
    })
  );
  h.element.classList.add("filepond--load-indicator"), e.ref.loadProgressIndicator = h;
  const u = e.appendChildView(
    e.createChildView(Mo, {
      opacity: 0,
      align: e.query("GET_STYLE_PROGRESS_INDICATOR_POSITION")
    })
  );
  u.element.classList.add("filepond--process-indicator"), e.ref.processProgressIndicator = u, e.ref.activeStyles = [];
}, mc = ({ root: e, actions: t, props: i }) => {
  gc({ root: e, actions: t, props: i });
  let a = t.concat().filter((n) => /^DID_/.test(n.type)).reverse().find((n) => Mt[n.type]);
  if (a) {
    e.ref.activeStyles = [];
    const n = Mt[a.type];
    ae(pc, (o, s) => {
      const r = e.ref[o];
      ae(s, (l, p) => {
        const c = n[o] && typeof n[o][l] < "u" ? n[o][l] : p;
        e.ref.activeStyles.push({ control: r, key: l, value: c });
      });
    });
  }
  e.ref.activeStyles.forEach(({ control: n, key: o, value: s }) => {
    n[o] = typeof s == "function" ? s(e) : s;
  });
}, gc = Se({
  DID_SET_LABEL_BUTTON_ABORT_ITEM_PROCESSING: ({ root: e, action: t }) => {
    e.ref.buttonAbortItemProcessing.label = t.value;
  },
  DID_SET_LABEL_BUTTON_ABORT_ITEM_LOAD: ({ root: e, action: t }) => {
    e.ref.buttonAbortItemLoad.label = t.value;
  },
  DID_SET_LABEL_BUTTON_ABORT_ITEM_REMOVAL: ({ root: e, action: t }) => {
    e.ref.buttonAbortItemRemoval.label = t.value;
  },
  DID_REQUEST_ITEM_PROCESSING: ({ root: e }) => {
    e.ref.processProgressIndicator.spin = !0, e.ref.processProgressIndicator.progress = 0;
  },
  DID_START_ITEM_LOAD: ({ root: e }) => {
    e.ref.loadProgressIndicator.spin = !0, e.ref.loadProgressIndicator.progress = 0;
  },
  DID_START_ITEM_REMOVE: ({ root: e }) => {
    e.ref.processProgressIndicator.spin = !0, e.ref.processProgressIndicator.progress = 0;
  },
  DID_UPDATE_ITEM_LOAD_PROGRESS: ({ root: e, action: t }) => {
    e.ref.loadProgressIndicator.spin = !1, e.ref.loadProgressIndicator.progress = t.progress;
  },
  DID_UPDATE_ITEM_PROCESS_PROGRESS: ({ root: e, action: t }) => {
    e.ref.processProgressIndicator.spin = !1, e.ref.processProgressIndicator.progress = t.progress;
  }
}), fc = de({
  create: uc,
  write: mc,
  didCreateView: (e) => {
    Et("CREATE_VIEW", { ...e, view: e });
  },
  name: "file"
}), bc = ({ root: e, props: t }) => {
  e.ref.fileName = Ke("legend"), e.appendChild(e.ref.fileName), e.ref.file = e.appendChildView(e.createChildView(fc, { id: t.id })), e.ref.data = !1;
}, yc = ({ root: e, props: t }) => {
  ne(e.ref.fileName, Ha(e.query("GET_ITEM_NAME", t.id)));
}, vc = de({
  create: bc,
  ignoreRect: !0,
  write: Se({
    DID_LOAD_ITEM: yc
  }),
  didCreateView: (e) => {
    Et("CREATE_VIEW", { ...e, view: e });
  },
  tag: "fieldset",
  name: "file-wrapper"
}), zo = { type: "spring", damping: 0.6, mass: 7 }, Ec = ({ root: e, props: t }) => {
  [
    {
      name: "top"
    },
    {
      name: "center",
      props: {
        translateY: null,
        scaleY: null
      },
      mixins: {
        animations: {
          scaleY: zo
        },
        styles: ["translateY", "scaleY"]
      }
    },
    {
      name: "bottom",
      props: {
        translateY: null
      },
      mixins: {
        animations: {
          translateY: zo
        },
        styles: ["translateY"]
      }
    }
  ].forEach((i) => {
    xc(e, i, t.name);
  }), e.element.classList.add(`filepond--${t.name}`), e.ref.scalable = null;
}, xc = (e, t, i) => {
  const a = de({
    name: `panel-${t.name} filepond--${i}`,
    mixins: t.mixins,
    ignoreRectUpdate: !0
  }), n = e.createChildView(a, t.props);
  e.ref[t.name] = e.appendChildView(n);
}, Tc = ({ root: e, props: t }) => {
  if ((e.ref.scalable === null || t.scalable !== e.ref.scalable) && (e.ref.scalable = kn(t.scalable) ? t.scalable : !0, e.element.dataset.scalable = e.ref.scalable), !t.height) return;
  const i = e.ref.top.rect.element, a = e.ref.bottom.rect.element, n = Math.max(i.height + a.height, t.height);
  e.ref.center.translateY = i.height, e.ref.center.scaleY = (n - i.height - a.height) / 100, e.ref.bottom.translateY = n - a.height;
}, Kn = de({
  name: "panel",
  read: ({ root: e, props: t }) => t.heightCurrent = e.ref.bottom.translateY,
  write: Tc,
  create: Ec,
  ignoreRect: !0,
  mixins: {
    apis: ["height", "heightCurrent", "scalable"]
  }
}), Sc = (e) => {
  const t = e.map((a) => a.id);
  let i;
  return {
    setIndex: (a) => {
      i = a;
    },
    getIndex: () => i,
    getItemIndex: (a) => t.indexOf(a.id)
  };
}, Do = {
  type: "spring",
  stiffness: 0.75,
  damping: 0.45,
  mass: 10
}, Oo = "spring", Fo = {
  DID_START_ITEM_LOAD: "busy",
  DID_UPDATE_ITEM_LOAD_PROGRESS: "loading",
  DID_THROW_ITEM_INVALID: "load-invalid",
  DID_THROW_ITEM_LOAD_ERROR: "load-error",
  DID_LOAD_ITEM: "idle",
  DID_THROW_ITEM_REMOVE_ERROR: "remove-error",
  DID_START_ITEM_REMOVE: "busy",
  DID_START_ITEM_PROCESSING: "busy processing",
  DID_REQUEST_ITEM_PROCESSING: "busy processing",
  DID_UPDATE_ITEM_PROCESS_PROGRESS: "processing",
  DID_COMPLETE_ITEM_PROCESSING: "processing-complete",
  DID_THROW_ITEM_PROCESSING_ERROR: "processing-error",
  DID_THROW_ITEM_PROCESSING_REVERT_ERROR: "processing-revert-error",
  DID_ABORT_ITEM_PROCESSING: "cancelled",
  DID_REVERT_ITEM_PROCESSING: "idle"
}, wc = ({ root: e, props: t }) => {
  if (e.ref.handleClick = (a) => e.dispatch("DID_ACTIVATE_ITEM", { id: t.id }), e.element.id = `filepond--item-${t.id}`, e.element.addEventListener("click", e.ref.handleClick), e.ref.container = e.appendChildView(e.createChildView(vc, { id: t.id })), e.ref.panel = e.appendChildView(e.createChildView(Kn, { name: "item-panel" })), e.ref.panel.height = null, t.markedForRemoval = !1, !e.query("GET_ALLOW_REORDER")) return;
  e.element.dataset.dragState = "idle";
  const i = (a) => {
    if (!a.isPrimary) return;
    let n = !1;
    const o = {
      x: a.pageX,
      y: a.pageY
    };
    t.dragOrigin = {
      x: e.translateX,
      y: e.translateY
    }, t.dragCenter = {
      x: a.offsetX,
      y: a.offsetY
    };
    const s = Sc(e.query("GET_ACTIVE_ITEMS"));
    e.dispatch("DID_GRAB_ITEM", { id: t.id, dragState: s });
    const r = (d) => {
      if (!d.isPrimary) return;
      d.stopPropagation(), d.preventDefault(), t.dragOffset = {
        x: d.pageX - o.x,
        y: d.pageY - o.y
      }, t.dragOffset.x * t.dragOffset.x + t.dragOffset.y * t.dragOffset.y > 16 && !n && (n = !0, e.element.removeEventListener("click", e.ref.handleClick)), e.dispatch("DID_DRAG_ITEM", { id: t.id, dragState: s });
    }, l = (d) => {
      d.isPrimary && (t.dragOffset = {
        x: d.pageX - o.x,
        y: d.pageY - o.y
      }, c());
    }, p = () => {
      c();
    }, c = () => {
      document.removeEventListener("pointercancel", p), document.removeEventListener("pointermove", r), document.removeEventListener("pointerup", l), e.dispatch("DID_DROP_ITEM", { id: t.id, dragState: s }), n && setTimeout(() => e.element.addEventListener("click", e.ref.handleClick), 0);
    };
    document.addEventListener("pointercancel", p), document.addEventListener("pointermove", r), document.addEventListener("pointerup", l);
  };
  e.element.addEventListener("pointerdown", i);
}, Ic = Se({
  DID_UPDATE_PANEL_HEIGHT: ({ root: e, action: t }) => {
    e.height = t.height;
  }
}), Cc = Se(
  {
    DID_GRAB_ITEM: ({ root: e, props: t }) => {
      t.dragOrigin = {
        x: e.translateX,
        y: e.translateY
      };
    },
    DID_DRAG_ITEM: ({ root: e }) => {
      e.element.dataset.dragState = "drag";
    },
    DID_DROP_ITEM: ({ root: e, props: t }) => {
      t.dragOffset = null, t.dragOrigin = null, e.element.dataset.dragState = "drop";
    }
  },
  ({ root: e, actions: t, props: i, shouldOptimize: a }) => {
    e.element.dataset.dragState === "drop" && e.scaleX <= 1 && (e.element.dataset.dragState = "idle");
    let n = t.concat().filter((s) => /^DID_/.test(s.type)).reverse().find((s) => Fo[s.type]);
    n && n.type !== i.currentState && (i.currentState = n.type, e.element.dataset.filepondItemState = Fo[i.currentState] || "");
    const o = e.query("GET_ITEM_PANEL_ASPECT_RATIO") || e.query("GET_PANEL_ASPECT_RATIO");
    o ? a || (e.height = e.rect.element.width * o) : (Ic({ root: e, actions: t, props: i }), !e.height && e.ref.container.rect.element.height > 0 && (e.height = e.ref.container.rect.element.height)), a && (e.ref.panel.height = null), e.ref.panel.height = e.height;
  }
), Rc = de({
  create: wc,
  write: Cc,
  destroy: ({ root: e, props: t }) => {
    e.element.removeEventListener("click", e.ref.handleClick), e.dispatch("RELEASE_ITEM", { query: t.id });
  },
  tag: "li",
  name: "item",
  mixins: {
    apis: [
      "id",
      "interactionMethod",
      "markedForRemoval",
      "spawnDate",
      "dragCenter",
      "dragOrigin",
      "dragOffset"
    ],
    styles: ["translateX", "translateY", "scaleX", "scaleY", "opacity", "height"],
    animations: {
      scaleX: Oo,
      scaleY: Oo,
      translateX: Do,
      translateY: Do,
      opacity: { type: "tween", duration: 150 }
    }
  }
});
var ja = (e, t) => Math.max(1, Math.floor((e + 1) / t));
const Ya = (e, t, i) => {
  if (!i) return;
  const a = e.rect.element.width, n = t.length;
  let o = null;
  if (n === 0 || i.top < t[0].rect.element.top) return -1;
  const r = t[0].rect.element, l = r.marginLeft + r.marginRight, p = r.width + l, c = ja(a, p);
  if (c === 1) {
    for (let u = 0; u < n; u++) {
      const m = t[u], g = m.rect.outer.top + m.rect.element.height * 0.5;
      if (i.top < g)
        return u;
    }
    return n;
  }
  const d = r.marginTop + r.marginBottom, h = r.height + d;
  for (let u = 0; u < n; u++) {
    const m = u % c, g = Math.floor(u / c), b = m * p, E = g * h, f = E - r.marginTop, v = b + p, x = E + h + r.marginBottom;
    if (i.top < x && i.top > f) {
      if (i.left < v)
        return u;
      u !== n - 1 ? o = u : o = null;
    }
  }
  return o !== null ? o : n;
}, Si = {
  height: 0,
  width: 0,
  get getHeight() {
    return this.height;
  },
  set setHeight(e) {
    (this.height === 0 || e === 0) && (this.height = e);
  },
  get getWidth() {
    return this.width;
  },
  set setWidth(e) {
    (this.width === 0 || e === 0) && (this.width = e);
  }
}, _c = ({ root: e }) => {
  ue(e.element, "role", "list"), e.ref.lastItemSpanwDate = Date.now();
}, Mc = ({ root: e, action: t }) => {
  const { id: i, index: a, interactionMethod: n } = t;
  e.ref.addIndex = a;
  const o = Date.now();
  let s = o, r = 1;
  if (n !== Fe.NONE) {
    r = 0;
    const l = e.query("GET_ITEM_INSERT_INTERVAL"), p = o - e.ref.lastItemSpanwDate;
    s = p < l ? o + (l - p) : o;
  }
  e.ref.lastItemSpanwDate = s, e.appendChildView(
    e.createChildView(
      // view type
      Rc,
      // props
      {
        spawnDate: s,
        id: i,
        opacity: r,
        interactionMethod: n
      }
    ),
    a
  );
}, Bo = (e, t, i, a = 0, n = 1) => {
  e.dragOffset ? (e.translateX = null, e.translateY = null, e.translateX = e.dragOrigin.x + e.dragOffset.x, e.translateY = e.dragOrigin.y + e.dragOffset.y, e.scaleX = 1.025, e.scaleY = 1.025) : (e.translateX = t, e.translateY = i, Date.now() > e.spawnDate && (e.opacity === 0 && Lc(e, t, i, a, n), e.scaleX = 1, e.scaleY = 1, e.opacity = 1));
}, Lc = (e, t, i, a, n) => {
  e.interactionMethod === Fe.NONE ? (e.translateX = null, e.translateX = t, e.translateY = null, e.translateY = i) : e.interactionMethod === Fe.DROP ? (e.translateX = null, e.translateX = t - a * 20, e.translateY = null, e.translateY = i - n * 10, e.scaleX = 0.8, e.scaleY = 0.8) : e.interactionMethod === Fe.BROWSE ? (e.translateY = null, e.translateY = i - 30) : e.interactionMethod === Fe.API && (e.translateX = null, e.translateX = t - 30, e.translateY = null);
}, kc = ({ root: e, action: t }) => {
  const { id: i } = t, a = e.childViews.find((n) => n.id === i);
  a && (a.scaleX = 0.9, a.scaleY = 0.9, a.opacity = 0, a.markedForRemoval = !0);
}, sa = (e) => e.rect.element.height + e.rect.element.marginBottom + e.rect.element.marginTop, Ac = (e) => e.rect.element.width + e.rect.element.marginLeft * 0.5 + e.rect.element.marginRight * 0.5, Pc = ({ root: e, action: t }) => {
  const { id: i, dragState: a } = t, n = e.query("GET_ITEM", { id: i }), o = e.childViews.find((b) => b.id === i), s = e.childViews.length, r = a.getItemIndex(n);
  if (!o) return;
  const l = {
    x: o.dragOrigin.x + o.dragOffset.x + o.dragCenter.x,
    y: o.dragOrigin.y + o.dragOffset.y + o.dragCenter.y
  }, p = sa(o), c = Ac(o);
  let d = Math.floor(e.rect.outer.width / c);
  d > s && (d = s);
  const h = Math.floor(s / d + 1);
  Si.setHeight = p * h, Si.setWidth = c * d;
  var u = {
    y: Math.floor(l.y / p),
    x: Math.floor(l.x / c),
    getGridIndex: function() {
      return l.y > Si.getHeight || l.y < 0 || l.x > Si.getWidth || l.x < 0 ? r : this.y * d + this.x;
    },
    getColIndex: function() {
      const E = e.query("GET_ACTIVE_ITEMS"), f = e.childViews.filter((A) => A.rect.element.height), v = E.map(
        (A) => f.find((L) => L.id === A.id)
      ), x = v.findIndex((A) => A === o), S = sa(o), y = v.length;
      let C = y, T = 0, w = 0, D = 0;
      for (let A = 0; A < y; A++)
        if (T = sa(v[A]), D = w, w = D + T, l.y < w) {
          if (x > A) {
            if (l.y < D + S) {
              C = A;
              break;
            }
            continue;
          }
          C = A;
          break;
        }
      return C;
    }
  };
  const m = d > 1 ? u.getGridIndex() : u.getColIndex();
  e.dispatch("MOVE_ITEM", { query: o, index: m });
  const g = a.getIndex();
  if (g === void 0 || g !== m) {
    if (a.setIndex(m), g === void 0) return;
    e.dispatch("DID_REORDER_ITEMS", {
      items: e.query("GET_ACTIVE_ITEMS"),
      origin: r,
      target: m
    });
  }
}, zc = Se({
  DID_ADD_ITEM: Mc,
  DID_REMOVE_ITEM: kc,
  DID_DRAG_ITEM: Pc
}), Dc = ({ root: e, props: t, actions: i, shouldOptimize: a }) => {
  zc({ root: e, props: t, actions: i });
  const { dragCoordinates: n } = t, o = e.rect.element.width, s = e.childViews.filter((v) => v.rect.element.height), r = e.query("GET_ACTIVE_ITEMS").map((v) => s.find((x) => x.id === v.id)).filter((v) => v), l = n ? Ya(e, r, n) : null, p = e.ref.addIndex || null;
  e.ref.addIndex = null;
  let c = 0, d = 0, h = 0;
  if (r.length === 0) return;
  const u = r[0].rect.element, m = u.marginTop + u.marginBottom, g = u.marginLeft + u.marginRight, b = u.width + g, E = u.height + m, f = ja(o, b);
  if (f === 1) {
    let v = 0, x = 0;
    r.forEach((S, y) => {
      if (l) {
        let w = y - l;
        w === -2 ? x = -m * 0.25 : w === -1 ? x = -m * 0.75 : w === 0 ? x = m * 0.75 : w === 1 ? x = m * 0.25 : x = 0;
      }
      a && (S.translateX = null, S.translateY = null), S.markedForRemoval || Bo(S, 0, v + x);
      let T = (S.rect.element.height + m) * (S.markedForRemoval ? S.opacity : 1);
      v += T;
    });
  } else {
    let v = 0, x = 0;
    r.forEach((S, y) => {
      y === l && (c = 1), y === p && (h += 1), S.markedForRemoval && S.opacity < 0.5 && (d -= 1);
      const C = y + h + c + d, T = C % f, w = Math.floor(C / f), D = T * b, A = w * E, L = Math.sign(D - v), V = Math.sign(A - x);
      v = D, x = A, !S.markedForRemoval && (a && (S.translateX = null, S.translateY = null), Bo(S, D, A, L, V));
    });
  }
}, Oc = (e, t) => t.filter((i) => i.data && i.data.id ? e.id === i.data.id : !0), Fc = de({
  create: _c,
  write: Dc,
  tag: "ul",
  name: "list",
  didWriteView: ({ root: e }) => {
    e.childViews.filter((t) => t.markedForRemoval && t.opacity === 0 && t.resting).forEach((t) => {
      t._destroy(), e.removeChildView(t);
    });
  },
  filterFrameActionsForChild: Oc,
  mixins: {
    apis: ["dragCoordinates"]
  }
}), Bc = ({ root: e, props: t }) => {
  e.ref.list = e.appendChildView(e.createChildView(Fc)), t.dragCoordinates = null, t.overflowing = !1;
}, Nc = ({ root: e, props: t, action: i }) => {
  e.query("GET_ITEM_INSERT_LOCATION_FREEDOM") && (t.dragCoordinates = {
    left: i.position.scopeLeft - e.ref.list.rect.element.left,
    top: i.position.scopeTop - (e.rect.outer.top + e.rect.element.marginTop + e.rect.element.scrollTop)
  });
}, Vc = ({ props: e }) => {
  e.dragCoordinates = null;
}, Gc = Se({
  DID_DRAG: Nc,
  DID_END_DRAG: Vc
}), Uc = ({ root: e, props: t, actions: i }) => {
  if (Gc({ root: e, props: t, actions: i }), e.ref.list.dragCoordinates = t.dragCoordinates, t.overflowing && !t.overflow && (t.overflowing = !1, e.element.dataset.state = "", e.height = null), t.overflow) {
    const a = Math.round(t.overflow);
    a !== e.height && (t.overflowing = !0, e.element.dataset.state = "overflow", e.height = a);
  }
}, Wc = de({
  create: Bc,
  write: Uc,
  name: "list-scroller",
  mixins: {
    apis: ["overflow", "dragCoordinates"],
    styles: ["height", "translateY"],
    animations: {
      translateY: "spring"
    }
  }
}), We = (e, t, i, a = "") => {
  i ? ue(e, t, a) : e.removeAttribute(t);
}, Hc = (e) => {
  if (!(!e || e.value === "")) {
    try {
      e.value = "";
    } catch {
    }
    if (e.value) {
      const t = Ke("form"), i = e.parentNode, a = e.nextSibling;
      t.appendChild(e), t.reset(), a ? i.insertBefore(e, a) : i.appendChild(e);
    }
  }
}, jc = ({ root: e, props: t }) => {
  e.element.id = `filepond--browser-${t.id}`, ue(e.element, "name", e.query("GET_NAME")), ue(e.element, "aria-controls", `filepond--assistant-${t.id}`), ue(e.element, "aria-labelledby", `filepond--drop-label-${t.id}`), Qn({ root: e, action: { value: e.query("GET_ACCEPTED_FILE_TYPES") } }), Jn({ root: e, action: { value: e.query("GET_ALLOW_MULTIPLE") } }), es({ root: e, action: { value: e.query("GET_ALLOW_DIRECTORIES_ONLY") } }), ya({ root: e }), ts({ root: e, action: { value: e.query("GET_REQUIRED") } }), is({ root: e, action: { value: e.query("GET_CAPTURE_METHOD") } }), e.ref.handleChange = (i) => {
    if (!e.element.value)
      return;
    const a = Array.from(e.element.files).map((n) => (n._relativePath = n.webkitRelativePath, n));
    setTimeout(() => {
      t.onload(a), Hc(e.element);
    }, 250);
  }, e.element.addEventListener("change", e.ref.handleChange);
}, Qn = ({ root: e, action: t }) => {
  e.query("GET_ALLOW_SYNC_ACCEPT_ATTRIBUTE") && We(e.element, "accept", !!t.value, t.value ? t.value.join(",") : "");
}, Jn = ({ root: e, action: t }) => {
  We(e.element, "multiple", t.value);
}, es = ({ root: e, action: t }) => {
  We(e.element, "webkitdirectory", t.value);
}, ya = ({ root: e }) => {
  const t = e.query("GET_DISABLED"), i = e.query("GET_ALLOW_BROWSE"), a = t || !i;
  We(e.element, "disabled", a);
}, ts = ({ root: e, action: t }) => {
  t.value ? e.query("GET_TOTAL_ITEMS") === 0 && We(e.element, "required", !0) : We(e.element, "required", !1);
}, is = ({ root: e, action: t }) => {
  We(e.element, "capture", !!t.value, t.value === !0 ? "" : t.value);
}, No = ({ root: e }) => {
  const { element: t } = e;
  if (e.query("GET_TOTAL_ITEMS") > 0) {
    We(t, "required", !1), We(t, "name", !1);
    const i = e.query("GET_ACTIVE_ITEMS");
    let a = !1;
    for (let n = 0; n < i.length; n++)
      i[n].status === j.LOAD_ERROR && (a = !0);
    e.element.setCustomValidity(
      a ? e.query("GET_LABEL_INVALID_FIELD") : ""
    );
  } else
    We(t, "name", !0, e.query("GET_NAME")), e.query("GET_CHECK_VALIDITY") && t.setCustomValidity(""), e.query("GET_REQUIRED") && We(t, "required", !0);
}, Yc = ({ root: e }) => {
  e.query("GET_CHECK_VALIDITY") && e.element.setCustomValidity(e.query("GET_LABEL_INVALID_FIELD"));
}, $c = de({
  tag: "input",
  name: "browser",
  ignoreRect: !0,
  ignoreRectUpdate: !0,
  attributes: {
    type: "file"
  },
  create: jc,
  destroy: ({ root: e }) => {
    e.element.removeEventListener("change", e.ref.handleChange);
  },
  write: Se({
    DID_LOAD_ITEM: No,
    DID_REMOVE_ITEM: No,
    DID_THROW_ITEM_INVALID: Yc,
    DID_SET_DISABLED: ya,
    DID_SET_ALLOW_BROWSE: ya,
    DID_SET_ALLOW_DIRECTORIES_ONLY: es,
    DID_SET_ALLOW_MULTIPLE: Jn,
    DID_SET_ACCEPTED_FILE_TYPES: Qn,
    DID_SET_CAPTURE_METHOD: is,
    DID_SET_REQUIRED: ts
  })
}), Vo = {
  ENTER: 13,
  SPACE: 32
}, qc = ({ root: e, props: t }) => {
  const i = Ke("label");
  ue(i, "for", `filepond--browser-${t.id}`), ue(i, "id", `filepond--drop-label-${t.id}`), e.ref.handleKeyDown = (a) => {
    (a.keyCode === Vo.ENTER || a.keyCode === Vo.SPACE) && (a.preventDefault(), e.ref.label.click());
  }, e.ref.handleClick = (a) => {
    a.target === i || i.contains(a.target) || e.ref.label.click();
  }, i.addEventListener("keydown", e.ref.handleKeyDown), e.element.addEventListener("click", e.ref.handleClick), as(i, t.caption), e.appendChild(i), e.ref.label = i;
}, as = (e, t) => {
  e.innerHTML = t;
  const i = e.querySelector(".filepond--label-action");
  return i && ue(i, "tabindex", "0"), t;
}, Xc = de({
  name: "drop-label",
  ignoreRect: !0,
  create: qc,
  destroy: ({ root: e }) => {
    e.ref.label.addEventListener("keydown", e.ref.handleKeyDown), e.element.removeEventListener("click", e.ref.handleClick);
  },
  write: Se({
    DID_SET_LABEL_IDLE: ({ root: e, action: t }) => {
      as(e.ref.label, t.value);
    }
  }),
  mixins: {
    styles: ["opacity", "translateX", "translateY"],
    animations: {
      opacity: { type: "tween", duration: 150 },
      translateX: "spring",
      translateY: "spring"
    }
  }
}), Zc = de({
  name: "drip-blob",
  ignoreRect: !0,
  mixins: {
    styles: ["translateX", "translateY", "scaleX", "scaleY", "opacity"],
    animations: {
      scaleX: "spring",
      scaleY: "spring",
      translateX: "spring",
      translateY: "spring",
      opacity: { type: "tween", duration: 250 }
    }
  }
}), Kc = ({ root: e }) => {
  const t = e.rect.element.width * 0.5, i = e.rect.element.height * 0.5;
  e.ref.blob = e.appendChildView(
    e.createChildView(Zc, {
      opacity: 0,
      scaleX: 2.5,
      scaleY: 2.5,
      translateX: t,
      translateY: i
    })
  );
}, Qc = ({ root: e, action: t }) => {
  if (!e.ref.blob) {
    Kc({ root: e });
    return;
  }
  e.ref.blob.translateX = t.position.scopeLeft, e.ref.blob.translateY = t.position.scopeTop, e.ref.blob.scaleX = 1, e.ref.blob.scaleY = 1, e.ref.blob.opacity = 1;
}, Jc = ({ root: e }) => {
  e.ref.blob && (e.ref.blob.opacity = 0);
}, ed = ({ root: e }) => {
  e.ref.blob && (e.ref.blob.scaleX = 2.5, e.ref.blob.scaleY = 2.5, e.ref.blob.opacity = 0);
}, td = ({ root: e, props: t, actions: i }) => {
  id({ root: e, props: t, actions: i });
  const { blob: a } = e.ref;
  i.length === 0 && a && a.opacity === 0 && (e.removeChildView(a), e.ref.blob = null);
}, id = Se({
  DID_DRAG: Qc,
  DID_DROP: ed,
  DID_END_DRAG: Jc
}), ad = de({
  ignoreRect: !0,
  ignoreRectUpdate: !0,
  name: "drip",
  write: td
}), os = (e, t) => {
  try {
    const i = new DataTransfer();
    t.forEach((a) => {
      a instanceof File ? i.items.add(a) : i.items.add(
        new File([a], a.name, {
          type: a.type
        })
      );
    }), e.files = i.files;
  } catch {
    return !1;
  }
  return !0;
}, od = ({ root: e }) => {
  e.ref.fields = {};
  const t = document.createElement("legend");
  t.textContent = "Files", e.element.appendChild(t);
}, Zi = (e, t) => e.ref.fields[t], $a = (e) => {
  e.query("GET_ACTIVE_ITEMS").forEach((t) => {
    e.ref.fields[t.id] && e.element.appendChild(e.ref.fields[t.id]);
  });
}, Go = ({ root: e }) => $a(e), nd = ({ root: e, action: t }) => {
  const n = !(e.query("GET_ITEM", t.id).origin === he.LOCAL) && e.query("SHOULD_UPDATE_FILE_INPUT"), o = Ke("input");
  o.type = n ? "file" : "hidden", o.name = e.query("GET_NAME"), e.ref.fields[t.id] = o, $a(e);
}, sd = ({ root: e, action: t }) => {
  const i = Zi(e, t.id);
  if (!i || (t.serverFileReference !== null && (i.value = t.serverFileReference), !e.query("SHOULD_UPDATE_FILE_INPUT"))) return;
  const a = e.query("GET_ITEM", t.id);
  os(i, [a.file]);
}, rd = ({ root: e, action: t }) => {
  e.query("SHOULD_UPDATE_FILE_INPUT") && setTimeout(() => {
    const i = Zi(e, t.id);
    i && os(i, [t.file]);
  }, 0);
}, ld = ({ root: e }) => {
  e.element.disabled = e.query("GET_DISABLED");
}, cd = ({ root: e, action: t }) => {
  const i = Zi(e, t.id);
  i && (i.parentNode && i.parentNode.removeChild(i), delete e.ref.fields[t.id]);
}, dd = ({ root: e, action: t }) => {
  const i = Zi(e, t.id);
  i && (t.value === null ? i.removeAttribute("value") : i.type != "file" && (i.value = t.value), $a(e));
}, pd = Se({
  DID_SET_DISABLED: ld,
  DID_ADD_ITEM: nd,
  DID_LOAD_ITEM: sd,
  DID_REMOVE_ITEM: cd,
  DID_DEFINE_VALUE: dd,
  DID_PREPARE_OUTPUT: rd,
  DID_REORDER_ITEMS: Go,
  DID_SORT_ITEMS: Go
}), hd = de({
  tag: "fieldset",
  name: "data",
  create: od,
  write: pd,
  ignoreRect: !0
}), ud = (e) => "getRootNode" in e ? e.getRootNode() : document, md = ["jpg", "jpeg", "png", "gif", "bmp", "webp", "svg", "tiff"], gd = ["css", "csv", "html", "txt"], fd = {
  zip: "zip|compressed",
  epub: "application/epub+zip"
}, ns = (e = "") => (e = e.toLowerCase(), md.includes(e) ? "image/" + (e === "jpg" ? "jpeg" : e === "svg" ? "svg+xml" : e) : gd.includes(e) ? "text/" + e : fd[e] || ""), qa = (e) => new Promise((t, i) => {
  const a = wd(e);
  if (a.length && !bd(e))
    return t(a);
  yd(e).then(t);
}), bd = (e) => e.files ? e.files.length > 0 : !1, yd = (e) => new Promise((t, i) => {
  const a = (e.items ? Array.from(e.items) : []).filter((n) => vd(n)).map((n) => Ed(n));
  if (!a.length) {
    t(e.files ? Array.from(e.files) : []);
    return;
  }
  Promise.all(a).then((n) => {
    const o = [];
    n.forEach((s) => {
      o.push.apply(o, s);
    }), t(
      o.filter((s) => s).map((s) => (s._relativePath || (s._relativePath = s.webkitRelativePath), s))
    );
  }).catch(console.error);
}), vd = (e) => {
  if (ss(e)) {
    const t = Xa(e);
    if (t)
      return t.isFile || t.isDirectory;
  }
  return e.kind === "file";
}, Ed = (e) => new Promise((t, i) => {
  if (Sd(e)) {
    xd(Xa(e)).then(t).catch(i);
    return;
  }
  t([e.getAsFile()]);
}), xd = (e) => new Promise((t, i) => {
  const a = [];
  let n = 0, o = 0;
  const s = () => {
    o === 0 && n === 0 && t(a);
  }, r = (l) => {
    n++;
    const p = l.createReader(), c = () => {
      p.readEntries((d) => {
        if (d.length === 0) {
          n--, s();
          return;
        }
        d.forEach((h) => {
          h.isDirectory ? r(h) : (o++, h.file((u) => {
            const m = Td(u);
            h.fullPath && (m._relativePath = h.fullPath), a.push(m), o--, s();
          }));
        }), c();
      }, i);
    };
    c();
  };
  r(e);
}), Td = (e) => {
  if (e.type.length) return e;
  const t = e.lastModifiedDate, i = e.name, a = ns(Xi(e.name));
  return a.length && (e = e.slice(0, e.size, a), e.name = i, e.lastModifiedDate = t), e;
}, Sd = (e) => ss(e) && (Xa(e) || {}).isDirectory, ss = (e) => "webkitGetAsEntry" in e, Xa = (e) => e.webkitGetAsEntry(), wd = (e) => {
  let t = [];
  try {
    if (t = Cd(e), t.length)
      return t;
    t = Id(e);
  } catch {
  }
  return t;
}, Id = (e) => {
  let t = e.getData("url");
  return typeof t == "string" && t.length ? [t] : [];
}, Cd = (e) => {
  let t = e.getData("text/html");
  if (typeof t == "string" && t.length) {
    const i = t.match(/src\s*=\s*"(.+?)"/);
    if (i)
      return [i[1]];
  }
  return [];
}, Di = [], yt = (e) => ({
  pageLeft: e.pageX,
  pageTop: e.pageY,
  scopeLeft: e.offsetX || e.layerX,
  scopeTop: e.offsetY || e.layerY
}), Rd = (e, t, i) => {
  const a = _d(t), n = {
    element: e,
    filterElement: i,
    state: null,
    ondrop: () => {
    },
    onenter: () => {
    },
    ondrag: () => {
    },
    onexit: () => {
    },
    onload: () => {
    },
    allowdrop: () => {
    }
  };
  return n.destroy = a.addListener(n), n;
}, _d = (e) => {
  const t = Di.find((a) => a.element === e);
  if (t)
    return t;
  const i = Md(e);
  return Di.push(i), i;
}, Md = (e) => {
  const t = [], i = {
    dragenter: kd,
    dragover: Ad,
    dragleave: zd,
    drop: Pd
  }, a = {};
  ae(i, (o, s) => {
    a[o] = s(e, t), e.addEventListener(o, a[o], !1);
  });
  const n = {
    element: e,
    addListener: (o) => (t.push(o), () => {
      t.splice(t.indexOf(o), 1), t.length === 0 && (Di.splice(Di.indexOf(n), 1), ae(i, (s) => {
        e.removeEventListener(s, a[s], !1);
      }));
    })
  };
  return n;
}, Ld = (e, t) => ("elementFromPoint" in e || (e = document), e.elementFromPoint(t.x, t.y)), Za = (e, t) => {
  const i = ud(t), a = Ld(i, {
    x: e.pageX - window.pageXOffset,
    y: e.pageY - window.pageYOffset
  });
  return a === t || t.contains(a);
};
let rs = null;
const wi = (e, t) => {
  try {
    e.dropEffect = t;
  } catch {
  }
}, kd = (e, t) => (i) => {
  i.preventDefault(), rs = i.target, t.forEach((a) => {
    const { element: n, onenter: o } = a;
    Za(i, n) && (a.state = "enter", o(yt(i)));
  });
}, Ad = (e, t) => (i) => {
  i.preventDefault();
  const a = i.dataTransfer;
  qa(a).then((n) => {
    let o = !1;
    t.some((s) => {
      const { filterElement: r, element: l, onenter: p, onexit: c, ondrag: d, allowdrop: h } = s;
      wi(a, "copy");
      const u = h(n);
      if (!u) {
        wi(a, "none");
        return;
      }
      if (Za(i, l)) {
        if (o = !0, s.state === null) {
          s.state = "enter", p(yt(i));
          return;
        }
        if (s.state = "over", r && !u) {
          wi(a, "none");
          return;
        }
        d(yt(i));
      } else
        r && !o && wi(a, "none"), s.state && (s.state = null, c(yt(i)));
    });
  });
}, Pd = (e, t) => (i) => {
  i.preventDefault();
  const a = i.dataTransfer;
  qa(a).then((n) => {
    t.forEach((o) => {
      const { filterElement: s, element: r, ondrop: l, onexit: p, allowdrop: c } = o;
      if (o.state = null, !(s && !Za(i, r))) {
        if (!c(n)) return p(yt(i));
        l(yt(i), n);
      }
    });
  });
}, zd = (e, t) => (i) => {
  rs === i.target && t.forEach((a) => {
    const { onexit: n } = a;
    a.state = null, n(yt(i));
  });
}, Dd = (e, t, i) => {
  e.classList.add("filepond--hopper");
  const { catchesDropsOnPage: a, requiresDropOnElement: n, filterItems: o = (c) => c } = i, s = Rd(
    e,
    a ? document.documentElement : e,
    n
  );
  let r = "", l = "";
  s.allowdrop = (c) => t(o(c)), s.ondrop = (c, d) => {
    const h = o(d);
    if (!t(h)) {
      p.ondragend(c);
      return;
    }
    l = "drag-drop", p.onload(h, c);
  }, s.ondrag = (c) => {
    p.ondrag(c);
  }, s.onenter = (c) => {
    l = "drag-over", p.ondragstart(c);
  }, s.onexit = (c) => {
    l = "drag-exit", p.ondragend(c);
  };
  const p = {
    updateHopperState: () => {
      r !== l && (e.dataset.hopperState = l, r = l);
    },
    onload: () => {
    },
    ondragstart: () => {
    },
    ondrag: () => {
    },
    ondragend: () => {
    },
    destroy: () => {
      s.destroy();
    }
  };
  return p;
};
let va = !1;
const zt = [], ls = (e) => {
  const t = document.activeElement;
  if (t && (/textarea|input/i.test(t.nodeName) || t.getAttribute("contenteditable") === "true" || t.getAttribute("contenteditable") === "")) {
    let a = !1, n = t;
    for (; n !== document.body; ) {
      if (n.classList.contains("filepond--root")) {
        a = !0;
        break;
      }
      n = n.parentNode;
    }
    if (!a) return;
  }
  qa(e.clipboardData).then((a) => {
    a.length && zt.forEach((n) => n(a));
  });
}, Od = (e) => {
  zt.includes(e) || (zt.push(e), !va && (va = !0, document.addEventListener("paste", ls)));
}, Fd = (e) => {
  Ga(zt, zt.indexOf(e)), zt.length === 0 && (document.removeEventListener("paste", ls), va = !1);
}, Bd = () => {
  const e = (i) => {
    t.onload(i);
  }, t = {
    destroy: () => {
      Fd(e);
    },
    onload: () => {
    }
  };
  return Od(e), t;
}, Nd = ({ root: e, props: t }) => {
  e.element.id = `filepond--assistant-${t.id}`, ue(e.element, "role", "alert"), ue(e.element, "aria-live", "polite"), ue(e.element, "aria-relevant", "additions");
};
let Uo = null, Wo = null;
const ra = [], Ki = (e, t) => {
  e.element.textContent = t;
}, Vd = (e) => {
  e.element.textContent = "";
}, cs = (e, t, i) => {
  const a = e.query("GET_TOTAL_ITEMS");
  Ki(
    e,
    `${i} ${t}, ${a} ${a === 1 ? e.query("GET_LABEL_FILE_COUNT_SINGULAR") : e.query("GET_LABEL_FILE_COUNT_PLURAL")}`
  ), clearTimeout(Wo), Wo = setTimeout(() => {
    Vd(e);
  }, 1500);
}, ds = (e) => e.element.parentNode.contains(document.activeElement), Gd = ({ root: e, action: t }) => {
  if (!ds(e))
    return;
  e.element.textContent = "";
  const i = e.query("GET_ITEM", t.id);
  ra.push(i.filename), clearTimeout(Uo), Uo = setTimeout(() => {
    cs(e, ra.join(", "), e.query("GET_LABEL_FILE_ADDED")), ra.length = 0;
  }, 750);
}, Ud = ({ root: e, action: t }) => {
  if (!ds(e))
    return;
  const i = t.item;
  cs(e, i.filename, e.query("GET_LABEL_FILE_REMOVED"));
}, Wd = ({ root: e, action: t }) => {
  const a = e.query("GET_ITEM", t.id).filename, n = e.query("GET_LABEL_FILE_PROCESSING_COMPLETE");
  Ki(e, `${a} ${n}`);
}, Ho = ({ root: e, action: t }) => {
  const a = e.query("GET_ITEM", t.id).filename, n = e.query("GET_LABEL_FILE_PROCESSING_ABORTED");
  Ki(e, `${a} ${n}`);
}, Ii = ({ root: e, action: t }) => {
  const a = e.query("GET_ITEM", t.id).filename;
  Ki(e, `${t.status.main} ${a} ${t.status.sub}`);
}, Hd = de({
  create: Nd,
  ignoreRect: !0,
  ignoreRectUpdate: !0,
  write: Se({
    DID_LOAD_ITEM: Gd,
    DID_REMOVE_ITEM: Ud,
    DID_COMPLETE_ITEM_PROCESSING: Wd,
    DID_ABORT_ITEM_PROCESSING: Ho,
    DID_REVERT_ITEM_PROCESSING: Ho,
    DID_THROW_ITEM_REMOVE_ERROR: Ii,
    DID_THROW_ITEM_LOAD_ERROR: Ii,
    DID_THROW_ITEM_INVALID: Ii,
    DID_THROW_ITEM_PROCESSING_ERROR: Ii
  }),
  tag: "span",
  name: "assistant"
}), ps = (e, t = "-") => e.replace(new RegExp(`${t}.`, "g"), (i) => i.charAt(1).toUpperCase()), hs = (e, t = 16, i = !0) => {
  let a = Date.now(), n = null;
  return (...o) => {
    clearTimeout(n);
    const s = Date.now() - a, r = () => {
      a = Date.now(), e(...o);
    };
    s < t ? i || (n = setTimeout(r, t - s)) : r();
  };
}, jd = 1e6, Oi = (e) => e.preventDefault(), Yd = ({ root: e, props: t }) => {
  const i = e.query("GET_ID");
  i && (e.element.id = i);
  const a = e.query("GET_CLASS_NAME");
  a && a.split(" ").filter((l) => l.length).forEach((l) => {
    e.element.classList.add(l);
  }), e.ref.label = e.appendChildView(
    e.createChildView(Xc, {
      ...t,
      translateY: null,
      caption: e.query("GET_LABEL_IDLE")
    })
  ), e.ref.list = e.appendChildView(e.createChildView(Wc, { translateY: null })), e.ref.panel = e.appendChildView(e.createChildView(Kn, { name: "panel-root" })), e.ref.assistant = e.appendChildView(e.createChildView(Hd, { ...t })), e.ref.data = e.appendChildView(e.createChildView(hd, { ...t })), e.ref.measure = Ke("div"), e.ref.measure.style.height = "100%", e.element.appendChild(e.ref.measure), e.ref.bounds = null, e.query("GET_STYLES").filter((l) => !Ze(l.value)).map(({ name: l, value: p }) => {
    e.element.dataset[l] = p;
  }), e.ref.widthPrevious = null, e.ref.widthUpdated = hs(() => {
    e.ref.updateHistory = [], e.dispatch("DID_RESIZE_ROOT");
  }, 250), e.ref.previousAspectRatio = null, e.ref.updateHistory = [];
  const n = window.matchMedia("(pointer: fine) and (hover: hover)").matches, o = "PointerEvent" in window;
  e.query("GET_ALLOW_REORDER") && o && !n && (e.element.addEventListener("touchmove", Oi, { passive: !1 }), e.element.addEventListener("gesturestart", Oi));
  const s = e.query("GET_CREDITS");
  if (s.length === 2) {
    const l = document.createElement("a");
    l.className = "filepond--credits", l.href = s[0], l.tabIndex = -1, l.target = "_blank", l.rel = "noopener noreferrer nofollow", l.textContent = s[1], e.element.appendChild(l), e.ref.credits = l;
  }
}, $d = ({ root: e, props: t, actions: i }) => {
  if (Qd({ root: e, props: t, actions: i }), i.filter((y) => /^DID_SET_STYLE_/.test(y.type)).filter((y) => !Ze(y.data.value)).map(({ type: y, data: C }) => {
    const T = ps(y.substring(8).toLowerCase(), "_");
    e.element.dataset[T] = C.value, e.invalidateLayout();
  }), e.rect.element.hidden) return;
  e.rect.element.width !== e.ref.widthPrevious && (e.ref.widthPrevious = e.rect.element.width, e.ref.widthUpdated());
  let a = e.ref.bounds;
  a || (a = e.ref.bounds = Zd(e), e.element.removeChild(e.ref.measure), e.ref.measure = null);
  const { hopper: n, label: o, list: s, panel: r } = e.ref;
  n && n.updateHopperState();
  const l = e.query("GET_PANEL_ASPECT_RATIO"), p = e.query("GET_ALLOW_MULTIPLE"), c = e.query("GET_TOTAL_ITEMS"), d = p ? e.query("GET_MAX_FILES") || jd : 1, h = c === d, u = i.find((y) => y.type === "DID_ADD_ITEM");
  if (h && u) {
    const y = u.data.interactionMethod;
    o.opacity = 0, p ? o.translateY = -40 : y === Fe.API ? o.translateX = 40 : y === Fe.BROWSE ? o.translateY = 40 : o.translateY = 30;
  } else h || (o.opacity = 1, o.translateX = 0, o.translateY = 0);
  const m = qd(e), g = Xd(e), b = o.rect.element.height, E = !p || h ? 0 : b, f = h ? s.rect.element.marginTop : 0, v = c === 0 ? 0 : s.rect.element.marginBottom, x = E + f + g.visual + v, S = E + f + g.bounds + v;
  if (s.translateY = Math.max(0, E - s.rect.element.marginTop) - m.top, l) {
    const y = e.rect.element.width, C = y * l;
    l !== e.ref.previousAspectRatio && (e.ref.previousAspectRatio = l, e.ref.updateHistory = []);
    const T = e.ref.updateHistory;
    T.push(y);
    const w = 2;
    if (T.length > w * 2) {
      const A = T.length, L = A - 10;
      let V = 0;
      for (let R = A; R >= L; R--)
        if (T[R] === T[R - 2] && V++, V >= w)
          return;
    }
    r.scalable = !1, r.height = C;
    const D = (
      // the height of the panel minus the label height
      C - E - // the room we leave open between the end of the list and the panel bottom
      (v - m.bottom) - // if we're full we need to leave some room between the top of the panel and the list
      (h ? f : 0)
    );
    g.visual > D ? s.overflow = D : s.overflow = null, e.height = C;
  } else if (a.fixedHeight) {
    r.scalable = !1;
    const y = (
      // the height of the panel minus the label height
      a.fixedHeight - E - // the room we leave open between the end of the list and the panel bottom
      (v - m.bottom) - // if we're full we need to leave some room between the top of the panel and the list
      (h ? f : 0)
    );
    g.visual > y ? s.overflow = y : s.overflow = null;
  } else if (a.cappedHeight) {
    const y = x >= a.cappedHeight, C = Math.min(a.cappedHeight, x);
    r.scalable = !0, r.height = y ? C : C - m.top - m.bottom;
    const T = (
      // the height of the panel minus the label height
      C - E - // the room we leave open between the end of the list and the panel bottom
      (v - m.bottom) - // if we're full we need to leave some room between the top of the panel and the list
      (h ? f : 0)
    );
    x > a.cappedHeight && g.visual > T ? s.overflow = T : s.overflow = null, e.height = Math.min(
      a.cappedHeight,
      S - m.top - m.bottom
    );
  } else {
    const y = c > 0 ? m.top + m.bottom : 0;
    r.scalable = !0, r.height = Math.max(b, x - y), e.height = Math.max(b, S - y);
  }
  e.ref.credits && r.heightCurrent && (e.ref.credits.style.transform = `translateY(${r.heightCurrent}px)`);
}, qd = (e) => {
  const t = e.ref.list.childViews[0].childViews[0];
  return t ? {
    top: t.rect.element.marginTop,
    bottom: t.rect.element.marginBottom
  } : {
    top: 0,
    bottom: 0
  };
}, Xd = (e) => {
  let t = 0, i = 0;
  const a = e.ref.list, n = a.childViews[0], o = n.childViews.filter((f) => f.rect.element.height), s = e.query("GET_ACTIVE_ITEMS").map((f) => o.find((v) => v.id === f.id)).filter((f) => f);
  if (s.length === 0) return { visual: t, bounds: i };
  const r = n.rect.element.width, l = Ya(n, s, a.dragCoordinates), p = s[0].rect.element, c = p.marginTop + p.marginBottom, d = p.marginLeft + p.marginRight, h = p.width + d, u = p.height + c, m = typeof l < "u" && l >= 0 ? 1 : 0, g = s.find((f) => f.markedForRemoval && f.opacity < 0.45) ? -1 : 0, b = s.length + m + g, E = ja(r, h);
  return E === 1 ? s.forEach((f) => {
    const v = f.rect.element.height + c;
    i += v, t += v * f.opacity;
  }) : (i = Math.ceil(b / E) * u, t = i), { visual: t, bounds: i };
}, Zd = (e) => {
  const t = e.ref.measureHeight || null;
  return {
    cappedHeight: parseInt(e.style.maxHeight, 10) || null,
    fixedHeight: t === 0 ? null : t
  };
}, Ka = (e, t) => {
  const i = e.query("GET_ALLOW_REPLACE"), a = e.query("GET_ALLOW_MULTIPLE"), n = e.query("GET_TOTAL_ITEMS");
  let o = e.query("GET_MAX_FILES");
  const s = t.length;
  return !a && s > 1 ? (e.dispatch("DID_THROW_MAX_FILES", {
    source: t,
    error: oe("warning", 0, "Max files")
  }), !0) : (o = a ? o : 1, !a && i ? !1 : Wt(o) && n + s > o ? (e.dispatch("DID_THROW_MAX_FILES", {
    source: t,
    error: oe("warning", 0, "Max files")
  }), !0) : !1);
}, Kd = (e, t, i) => {
  const a = e.childViews[0];
  return Ya(a, t, {
    left: i.scopeLeft - a.rect.element.left,
    top: i.scopeTop - (e.rect.outer.top + e.rect.element.marginTop + e.rect.element.scrollTop)
  });
}, jo = (e) => {
  const t = e.query("GET_ALLOW_DROP"), i = e.query("GET_DISABLED"), a = t && !i;
  if (a && !e.ref.hopper) {
    const n = Dd(
      e.element,
      (o) => {
        const s = e.query("GET_BEFORE_DROP_FILE") || (() => !0);
        return e.query("GET_DROP_VALIDATION") ? o.every(
          (l) => Et("ALLOW_HOPPER_ITEM", l, {
            query: e.query
          }).every((p) => p === !0) && s(l)
        ) : !0;
      },
      {
        filterItems: (o) => {
          const s = e.query("GET_IGNORED_FILES");
          return o.filter((r) => bt(r) ? !s.includes(r.name.toLowerCase()) : !0);
        },
        catchesDropsOnPage: e.query("GET_DROP_ON_PAGE"),
        requiresDropOnElement: e.query("GET_DROP_ON_ELEMENT")
      }
    );
    n.onload = (o, s) => {
      const l = e.ref.list.childViews[0].childViews.filter((c) => c.rect.element.height), p = e.query("GET_ACTIVE_ITEMS").map((c) => l.find((d) => d.id === c.id)).filter((c) => c);
      Ve("ADD_ITEMS", o, { dispatch: e.dispatch }).then((c) => {
        if (Ka(e, c)) return !1;
        e.dispatch("ADD_ITEMS", {
          items: c,
          index: Kd(e.ref.list, p, s),
          interactionMethod: Fe.DROP
        });
      }), e.dispatch("DID_DROP", { position: s }), e.dispatch("DID_END_DRAG", { position: s });
    }, n.ondragstart = (o) => {
      e.dispatch("DID_START_DRAG", { position: o });
    }, n.ondrag = hs((o) => {
      e.dispatch("DID_DRAG", { position: o });
    }), n.ondragend = (o) => {
      e.dispatch("DID_END_DRAG", { position: o });
    }, e.ref.hopper = n, e.ref.drip = e.appendChildView(e.createChildView(ad));
  } else !a && e.ref.hopper && (e.ref.hopper.destroy(), e.ref.hopper = null, e.removeChildView(e.ref.drip));
}, Yo = (e, t) => {
  const i = e.query("GET_ALLOW_BROWSE"), a = e.query("GET_DISABLED"), n = i && !a;
  n && !e.ref.browser ? e.ref.browser = e.appendChildView(
    e.createChildView($c, {
      ...t,
      onload: (o) => {
        Ve("ADD_ITEMS", o, {
          dispatch: e.dispatch
        }).then((s) => {
          if (Ka(e, s)) return !1;
          e.dispatch("ADD_ITEMS", {
            items: s,
            index: -1,
            interactionMethod: Fe.BROWSE
          });
        });
      }
    }),
    0
  ) : !n && e.ref.browser && (e.removeChildView(e.ref.browser), e.ref.browser = null);
}, $o = (e) => {
  const t = e.query("GET_ALLOW_PASTE"), i = e.query("GET_DISABLED"), a = t && !i;
  a && !e.ref.paster ? (e.ref.paster = Bd(), e.ref.paster.onload = (n) => {
    Ve("ADD_ITEMS", n, { dispatch: e.dispatch }).then((o) => {
      if (Ka(e, o)) return !1;
      e.dispatch("ADD_ITEMS", {
        items: o,
        index: -1,
        interactionMethod: Fe.PASTE
      });
    });
  }) : !a && e.ref.paster && (e.ref.paster.destroy(), e.ref.paster = null);
}, Qd = Se({
  DID_SET_ALLOW_BROWSE: ({ root: e, props: t }) => {
    Yo(e, t);
  },
  DID_SET_ALLOW_DROP: ({ root: e }) => {
    jo(e);
  },
  DID_SET_ALLOW_PASTE: ({ root: e }) => {
    $o(e);
  },
  DID_SET_DISABLED: ({ root: e, props: t }) => {
    jo(e), $o(e), Yo(e, t), e.query("GET_DISABLED") ? e.element.dataset.disabled = "disabled" : e.element.removeAttribute("data-disabled");
  }
}), Jd = de({
  name: "root",
  read: ({ root: e }) => {
    e.ref.measure && (e.ref.measureHeight = e.ref.measure.offsetHeight);
  },
  create: Yd,
  write: $d,
  destroy: ({ root: e }) => {
    e.ref.paster && e.ref.paster.destroy(), e.ref.hopper && e.ref.hopper.destroy(), e.element.removeEventListener("touchmove", Oi), e.element.removeEventListener("gesturestart", Oi);
  },
  mixins: {
    styles: ["height"]
  }
}), ep = (e = {}) => {
  let t = null;
  const i = zi(), a = br(
    // initial state (should be serializable)
    il(i),
    // queries
    [El, nl(i)],
    // action handlers
    [jl, ol(i)]
  );
  a.dispatch("SET_OPTIONS", { options: e });
  const n = () => {
    document.hidden || a.dispatch("KICK");
  };
  document.addEventListener("visibilitychange", n);
  let o = null, s = !1, r = !1, l = null, p = null;
  const c = () => {
    s || (s = !0), clearTimeout(o), o = setTimeout(() => {
      s = !1, l = null, p = null, r && (r = !1, a.dispatch("DID_STOP_RESIZE"));
    }, 500);
  };
  window.addEventListener("resize", c);
  const d = Jd(a, { id: Va() });
  let h = !1, u = !1;
  const m = {
    // necessary for update loop
    /**
     * Reads from dom (never call manually)
     * @private
     */
    _read: () => {
      s && (p = window.innerWidth, l || (l = p), !r && p !== l && (a.dispatch("DID_START_RESIZE"), r = !0)), u && h && (h = d.element.offsetParent === null), !h && (d._read(), u = d.rect.element.hidden);
    },
    /**
     * Writes to dom (never call manually)
     * @private
     */
    _write: (I) => {
      const _ = a.processActionQueue().filter((B) => !/^SET_/.test(B.type));
      h && !_.length || (f(_), h = d._write(I, _, r), ll(a.query("GET_ITEMS")), h && a.processDispatchQueue());
    }
  }, g = (I) => (_) => {
    const B = {
      type: I
    };
    if (!_)
      return B;
    if (_.hasOwnProperty("error") && (B.error = _.error ? { ..._.error } : null), _.status && (B.status = { ..._.status }), _.file && (B.output = _.file), _.source)
      B.file = _.source;
    else if (_.item || _.id) {
      const F = _.item ? _.item : a.query("GET_ITEM", _.id);
      B.file = F ? Ce(F) : null;
    }
    return _.items && (B.items = _.items.map(Ce)), /progress/.test(I) && (B.progress = _.progress), _.hasOwnProperty("origin") && _.hasOwnProperty("target") && (B.origin = _.origin, B.target = _.target), B;
  }, b = {
    DID_DESTROY: g("destroy"),
    DID_INIT: g("init"),
    DID_THROW_MAX_FILES: g("warning"),
    DID_INIT_ITEM: g("initfile"),
    DID_START_ITEM_LOAD: g("addfilestart"),
    DID_UPDATE_ITEM_LOAD_PROGRESS: g("addfileprogress"),
    DID_LOAD_ITEM: g("addfile"),
    DID_THROW_ITEM_INVALID: [g("error"), g("addfile")],
    DID_THROW_ITEM_LOAD_ERROR: [g("error"), g("addfile")],
    DID_THROW_ITEM_REMOVE_ERROR: [g("error"), g("removefile")],
    DID_PREPARE_OUTPUT: g("preparefile"),
    DID_START_ITEM_PROCESSING: g("processfilestart"),
    DID_UPDATE_ITEM_PROCESS_PROGRESS: g("processfileprogress"),
    DID_ABORT_ITEM_PROCESSING: g("processfileabort"),
    DID_COMPLETE_ITEM_PROCESSING: g("processfile"),
    DID_COMPLETE_ITEM_PROCESSING_ALL: g("processfiles"),
    DID_REVERT_ITEM_PROCESSING: g("processfilerevert"),
    DID_THROW_ITEM_PROCESSING_ERROR: [g("error"), g("processfile")],
    DID_REMOVE_ITEM: g("removefile"),
    DID_UPDATE_ITEMS: g("updatefiles"),
    DID_ACTIVATE_ITEM: g("activatefile"),
    DID_REORDER_ITEMS: g("reorderfiles")
  }, E = (I) => {
    const _ = { pond: O, ...I };
    delete _.type, d.element.dispatchEvent(
      new CustomEvent(`FilePond:${I.type}`, {
        // event info
        detail: _,
        // event behaviour
        bubbles: !0,
        cancelable: !0,
        composed: !0
        // triggers listeners outside of shadow root
      })
    );
    const B = [];
    I.hasOwnProperty("error") && B.push(I.error), I.hasOwnProperty("file") && B.push(I.file);
    const F = ["type", "error", "file"];
    Object.keys(I).filter((N) => !F.includes(N)).forEach((N) => B.push(I[N])), O.fire(I.type, ...B);
    const W = a.query(`GET_ON${I.type.toUpperCase()}`);
    W && W(...B);
  }, f = (I) => {
    I.length && I.filter((_) => b[_.type]).forEach((_) => {
      const B = b[_.type];
      (Array.isArray(B) ? B : [B]).forEach((F) => {
        _.type === "DID_INIT_ITEM" ? E(F(_.data)) : setTimeout(() => {
          E(F(_.data));
        }, 0);
      });
    });
  }, v = (I) => a.dispatch("SET_OPTIONS", { options: I }), x = (I) => a.query("GET_ACTIVE_ITEM", I), S = (I) => new Promise((_, B) => {
    a.dispatch("REQUEST_ITEM_PREPARE", {
      query: I,
      success: (F) => {
        _(F);
      },
      failure: (F) => {
        B(F);
      }
    });
  }), y = (I, _ = {}) => new Promise((B, F) => {
    w([{ source: I, options: _ }], { index: _.index }).then((W) => B(W && W[0])).catch(F);
  }), C = (I) => I.file && I.id, T = (I, _) => (typeof I == "object" && !C(I) && !_ && (_ = I, I = void 0), a.dispatch("REMOVE_ITEM", { ..._, query: I }), a.query("GET_ACTIVE_ITEM", I) === null), w = (...I) => new Promise((_, B) => {
    const F = [], W = {};
    if (ji(I[0]))
      F.push.apply(F, I[0]), Object.assign(W, I[1] || {});
    else {
      const N = I[I.length - 1];
      typeof N == "object" && !(N instanceof Blob) && Object.assign(W, I.pop()), F.push(...I);
    }
    a.dispatch("ADD_ITEMS", {
      items: F,
      index: W.index,
      interactionMethod: Fe.API,
      success: _,
      failure: B
    });
  }), D = () => a.query("GET_ACTIVE_ITEMS"), A = (I) => new Promise((_, B) => {
    a.dispatch("REQUEST_ITEM_PROCESSING", {
      query: I,
      success: (F) => {
        _(F);
      },
      failure: (F) => {
        B(F);
      }
    });
  }), L = (...I) => {
    const _ = Array.isArray(I[0]) ? I[0] : I, B = _.length ? _ : D();
    return Promise.all(B.map(S));
  }, V = (...I) => {
    const _ = Array.isArray(I[0]) ? I[0] : I;
    if (!_.length) {
      const B = D().filter(
        (F) => !(F.status === j.IDLE && F.origin === he.LOCAL) && F.status !== j.PROCESSING && F.status !== j.PROCESSING_COMPLETE && F.status !== j.PROCESSING_REVERT_ERROR
      );
      return Promise.all(B.map(A));
    }
    return Promise.all(_.map(A));
  }, R = (...I) => {
    const _ = Array.isArray(I[0]) ? I[0] : I;
    let B;
    typeof _[_.length - 1] == "object" ? B = _.pop() : Array.isArray(I[0]) && (B = I[1]);
    const F = D();
    return _.length ? _.map((N) => ht(N) ? F[N] ? F[N].id : null : N).filter((N) => N).map((N) => T(N, B)) : Promise.all(F.map((N) => T(N, B)));
  }, O = {
    // supports events
    ...qi(),
    // inject private api methods
    ...m,
    // inject all getters and setters
    ...al(a, i),
    /**
     * Override options defined in options object
     * @param options
     */
    setOptions: v,
    /**
     * Load the given file
     * @param source - the source of the file (either a File, base64 data uri or url)
     * @param options - object, { index: 0 }
     */
    addFile: y,
    /**
     * Load the given files
     * @param sources - the sources of the files to load
     * @param options - object, { index: 0 }
     */
    addFiles: w,
    /**
     * Returns the file objects matching the given query
     * @param query { string, number, null }
     */
    getFile: x,
    /**
     * Upload file with given name
     * @param query { string, number, null  }
     */
    processFile: A,
    /**
     * Request prepare output for file with given name
     * @param query { string, number, null  }
     */
    prepareFile: S,
    /**
     * Removes a file by its name
     * @param query { string, number, null  }
     */
    removeFile: T,
    /**
     * Moves a file to a new location in the files list
     */
    moveFile: (I, _) => a.dispatch("MOVE_ITEM", { query: I, index: _ }),
    /**
     * Returns all files (wrapped in public api)
     */
    getFiles: D,
    /**
     * Starts uploading all files
     */
    processFiles: V,
    /**
     * Clears all files from the files list
     */
    removeFiles: R,
    /**
     * Starts preparing output of all files
     */
    prepareFiles: L,
    /**
     * Sort list of files
     */
    sort: (I) => a.dispatch("SORT", { compare: I }),
    /**
     * Browse the file system for a file
     */
    browse: () => {
      var I = d.element.querySelector("input[type=file]");
      I && I.click();
    },
    /**
     * Destroys the app
     */
    destroy: () => {
      O.fire("destroy", d.element), a.dispatch("ABORT_ALL"), d._destroy(), window.removeEventListener("resize", c), document.removeEventListener("visibilitychange", n), a.dispatch("DID_DESTROY");
    },
    /**
     * Inserts the plugin before the target element
     */
    insertBefore: (I) => fo(d.element, I),
    /**
     * Inserts the plugin after the target element
     */
    insertAfter: (I) => bo(d.element, I),
    /**
     * Appends the plugin to the target element
     */
    appendTo: (I) => I.appendChild(d.element),
    /**
     * Replaces an element with the app
     */
    replaceElement: (I) => {
      fo(d.element, I), I.parentNode.removeChild(I), t = I;
    },
    /**
     * Restores the original element
     */
    restoreElement: () => {
      t && (bo(t, d.element), d.element.parentNode.removeChild(d.element), t = null);
    },
    /**
     * Returns true if the app root is attached to given element
     * @param element
     */
    isAttachedTo: (I) => d.element === I || t === I,
    /**
     * Returns the root element
     */
    element: {
      get: () => d.element
    },
    /**
     * Returns the current pond status
     */
    status: {
      get: () => a.query("GET_STATUS")
    }
  };
  return a.dispatch("DID_INIT"), nt(O);
}, us = (e = {}) => {
  const t = {};
  return ae(zi(), (a, n) => {
    t[a] = n[0];
  }), ep({
    // default options
    ...t,
    // custom options
    ...e
  });
}, tp = (e) => e.charAt(0).toLowerCase() + e.slice(1), ip = (e) => ps(e.replace(/^data-/, "")), ms = (e, t) => {
  ae(t, (i, a) => {
    ae(e, (n, o) => {
      const s = new RegExp(i);
      if (!s.test(n) || (delete e[n], a === !1))
        return;
      if (Te(a)) {
        e[a] = o;
        return;
      }
      const l = a.group;
      be(a) && !e[l] && (e[l] = {}), e[l][tp(n.replace(s, ""))] = o;
    }), a.mapping && ms(e[a.group], a.mapping);
  });
}, ap = (e, t = {}) => {
  const i = [];
  ae(e.attributes, (n) => {
    i.push(e.attributes[n]);
  });
  const a = i.filter((n) => n.name).reduce((n, o) => {
    const s = ue(e, o.name);
    return n[ip(o.name)] = s === o.name ? !0 : s, n;
  }, {});
  return ms(a, t), a;
}, op = (e, t = {}) => {
  const i = {
    // translate to other name
    "^class$": "className",
    "^multiple$": "allowMultiple",
    "^capture$": "captureMethod",
    "^webkitdirectory$": "allowDirectoriesOnly",
    // group under single property
    "^server": {
      group: "server",
      mapping: {
        "^process": {
          group: "process"
        },
        "^revert": {
          group: "revert"
        },
        "^fetch": {
          group: "fetch"
        },
        "^restore": {
          group: "restore"
        },
        "^load": {
          group: "load"
        }
      }
    },
    // don't include in object
    "^type$": !1,
    "^files$": !1
  };
  Et("SET_ATTRIBUTE_TO_OPTION_MAP", i);
  const a = {
    ...t
  }, n = ap(
    e.nodeName === "FIELDSET" ? e.querySelector("input[type=file]") : e,
    i
  );
  Object.keys(n).forEach((s) => {
    be(n[s]) ? (be(a[s]) || (a[s] = {}), Object.assign(a[s], n[s])) : a[s] = n[s];
  }), a.files = (t.files || []).concat(
    Array.from(e.querySelectorAll("input:not([type=file])")).map((s) => ({
      source: s.value,
      options: {
        type: s.dataset.type
      }
    }))
  );
  const o = us(a);
  return e.files && Array.from(e.files).forEach((s) => {
    o.addFile(s);
  }), o.replaceElement(e), o;
}, np = (...e) => fr(e[0]) ? op(...e) : us(...e), sp = ["fire", "_read", "_write"], qo = (e) => {
  const t = {};
  return Dn(e, t, sp), t;
}, rp = (e, t) => e.replace(/(?:{([a-zA-Z]+)})/g, (i, a) => t[a]), lp = (e) => {
  const t = new Blob(["(", e.toString(), ")()"], {
    type: "application/javascript"
  }), i = URL.createObjectURL(t), a = new Worker(i);
  return {
    transfer: (n, o) => {
    },
    post: (n, o, s) => {
      const r = Va();
      a.onmessage = (l) => {
        l.data.id === r && o(l.data.message);
      }, a.postMessage(
        {
          id: r,
          message: n
        },
        s
      );
    },
    terminate: () => {
      a.terminate(), URL.revokeObjectURL(i);
    }
  };
}, cp = (e) => new Promise((t, i) => {
  const a = new Image();
  a.onload = () => {
    t(a);
  }, a.onerror = (n) => {
    i(n);
  }, a.src = e;
}), gs = (e, t) => {
  const i = e.slice(0, e.size, e.type);
  return i.lastModifiedDate = e.lastModifiedDate, i.name = t, i;
}, dp = (e) => gs(e, e.name), Xo = [], pp = (e) => {
  if (Xo.includes(e))
    return;
  Xo.push(e);
  const t = e({
    addFilter: dl,
    utils: {
      Type: M,
      forin: ae,
      isString: Te,
      isFile: bt,
      toNaturalFileSize: qn,
      replaceInString: rp,
      getExtensionFromFilename: Xi,
      getFilenameWithoutExtension: jn,
      guesstimateMimeType: ns,
      getFileFromBlob: Vt,
      getFilenameFromURL: vi,
      createRoute: Se,
      createWorker: lp,
      createView: de,
      createItemAPI: Ce,
      loadImage: cp,
      copyFile: dp,
      renameFile: gs,
      createBlob: Un,
      applyFilterChain: Ve,
      text: ne,
      getNumericAspectRatioFromString: Bn
    },
    views: {
      fileActionButton: $n
    }
  });
  pl(t.options);
}, hp = () => Object.prototype.toString.call(window.operamini) === "[object OperaMini]", up = () => "Promise" in window, mp = () => "slice" in Blob.prototype, gp = () => "URL" in window && "createObjectURL" in window.URL, fp = () => "visibilityState" in document, bp = () => "performance" in window, yp = () => "supports" in (window.CSS || {}), vp = () => /MSIE|Trident/.test(window.navigator.userAgent), Ea = (() => {
  const e = (
    // Has to be a browser
    Mn() && // Can't run on Opera Mini due to lack of everything
    !hp() && // Require these APIs to feature detect a modern browser
    fp() && up() && mp() && gp() && bp() && // doesn't need CSSSupports but is a good way to detect Safari 9+ (we do want to support IE11 though)
    (yp() || vp())
  );
  return () => e;
})(), Qe = {
  // active app instances, used to redraw the apps and to find the later
  apps: []
}, Ep = "filepond", xt = () => {
};
let fs = {}, ni = {}, Fi = {}, xa = {}, si = xt, ri = xt, Ta = xt, Sa = xt, Be = xt, wa = xt, Bi = xt;
if (Ea()) {
  Ur(
    () => {
      Qe.apps.forEach((i) => i._read());
    },
    (i) => {
      Qe.apps.forEach((a) => a._write(i));
    }
  );
  const e = () => {
    document.dispatchEvent(
      new CustomEvent("FilePond:loaded", {
        detail: {
          supported: Ea,
          create: si,
          destroy: ri,
          parse: Ta,
          find: Sa,
          registerPlugin: Be,
          setOptions: Bi
        }
      })
    ), document.removeEventListener("DOMContentLoaded", e);
  };
  document.readyState !== "loading" ? setTimeout(() => e(), 0) : document.addEventListener("DOMContentLoaded", e);
  const t = () => ae(zi(), (i, a) => {
    xa[i] = a[1];
  });
  fs = { ...Nn }, Fi = { ...he }, ni = { ...j }, xa = {}, t(), si = (...i) => {
    const a = np(...i);
    return a.on("destroy", ri), Qe.apps.push(a), qo(a);
  }, ri = (i) => {
    const a = Qe.apps.findIndex((n) => n.isAttachedTo(i));
    return a >= 0 ? (Qe.apps.splice(a, 1)[0].restoreElement(), !0) : !1;
  }, Ta = (i) => Array.from(i.querySelectorAll(`.${Ep}`)).filter(
    (o) => !Qe.apps.find((s) => s.isAttachedTo(o))
  ).map((o) => si(o)), Sa = (i) => {
    const a = Qe.apps.find((n) => n.isAttachedTo(i));
    return a ? qo(a) : null;
  }, Be = (...i) => {
    i.forEach(pp), t();
  }, wa = () => {
    const i = {};
    return ae(zi(), (a, n) => {
      i[a] = n[0];
    }), i;
  }, Bi = (i) => (be(i) && (Qe.apps.forEach((a) => {
    a.setOptions(i);
  }), hl(i)), wa());
}
const xp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get FileOrigin() {
    return Fi;
  },
  get FileStatus() {
    return ni;
  },
  get OptionTypes() {
    return xa;
  },
  get Status() {
    return fs;
  },
  get create() {
    return si;
  },
  get destroy() {
    return ri;
  },
  get find() {
    return Sa;
  },
  get getOptions() {
    return wa;
  },
  get parse() {
    return Ta;
  },
  get registerPlugin() {
    return Be;
  },
  get setOptions() {
    return Bi;
  },
  supported: Ea
}, Symbol.toStringTag, { value: "Module" }));
function Zo(e, t) {
  var i = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), i.push.apply(i, a);
  }
  return i;
}
function bs(e) {
  for (var t = 1; t < arguments.length; t++) {
    var i = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Zo(Object(i), !0).forEach(function(a) {
      Ip(e, a, i[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(i)) : Zo(Object(i)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(i, a));
    });
  }
  return e;
}
function Tp(e, t) {
  if (typeof e != "object" || !e) return e;
  var i = e[Symbol.toPrimitive];
  if (i !== void 0) {
    var a = i.call(e, t);
    if (typeof a != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function ys(e) {
  var t = Tp(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Ia(e) {
  "@babel/helpers - typeof";
  return Ia = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ia(e);
}
function Sp(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Ko(e, t) {
  for (var i = 0; i < t.length; i++) {
    var a = t[i];
    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(e, ys(a.key), a);
  }
}
function wp(e, t, i) {
  return t && Ko(e.prototype, t), i && Ko(e, i), Object.defineProperty(e, "prototype", {
    writable: !1
  }), e;
}
function Ip(e, t, i) {
  return t = ys(t), t in e ? Object.defineProperty(e, t, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = i, e;
}
function vs(e) {
  return Cp(e) || Rp(e) || _p(e) || Mp();
}
function Cp(e) {
  if (Array.isArray(e)) return Ca(e);
}
function Rp(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function _p(e, t) {
  if (e) {
    if (typeof e == "string") return Ca(e, t);
    var i = Object.prototype.toString.call(e).slice(8, -1);
    if (i === "Object" && e.constructor && (i = e.constructor.name), i === "Map" || i === "Set") return Array.from(e);
    if (i === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)) return Ca(e, t);
  }
}
function Ca(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var i = 0, a = new Array(t); i < t; i++) a[i] = e[i];
  return a;
}
function Mp() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
var Qi = typeof window < "u" && typeof window.document < "u", Xe = Qi ? window : {}, Qa = Qi && Xe.document.documentElement ? "ontouchstart" in Xe.document.documentElement : !1, Ja = Qi ? "PointerEvent" in Xe : !1, J = "cropper", eo = "all", Es = "crop", xs = "move", Ts = "zoom", rt = "e", lt = "w", Ct = "s", Je = "n", Qt = "ne", Jt = "nw", ei = "se", ti = "sw", Ra = "".concat(J, "-crop"), Qo = "".concat(J, "-disabled"), _e = "".concat(J, "-hidden"), Jo = "".concat(J, "-hide"), Lp = "".concat(J, "-invisible"), Ni = "".concat(J, "-modal"), _a = "".concat(J, "-move"), hi = "".concat(J, "Action"), Ci = "".concat(J, "Preview"), to = "crop", Ss = "move", ws = "none", Ma = "crop", La = "cropend", ka = "cropmove", Aa = "cropstart", en = "dblclick", kp = Qa ? "touchstart" : "mousedown", Ap = Qa ? "touchmove" : "mousemove", Pp = Qa ? "touchend touchcancel" : "mouseup", tn = Ja ? "pointerdown" : kp, an = Ja ? "pointermove" : Ap, on = Ja ? "pointerup pointercancel" : Pp, nn = "ready", sn = "resize", rn = "wheel", Pa = "zoom", ln = "image/jpeg", zp = /^e|w|s|n|se|sw|ne|nw|all|crop|move|zoom$/, Dp = /^data:/, Op = /^data:image\/jpeg;base64,/, Fp = /^img|canvas$/i, Is = 200, Cs = 100, cn = {
  // Define the view mode of the cropper
  viewMode: 0,
  // 0, 1, 2, 3
  // Define the dragging mode of the cropper
  dragMode: to,
  // 'crop', 'move' or 'none'
  // Define the initial aspect ratio of the crop box
  initialAspectRatio: NaN,
  // Define the aspect ratio of the crop box
  aspectRatio: NaN,
  // An object with the previous cropping result data
  data: null,
  // A selector for adding extra containers to preview
  preview: "",
  // Re-render the cropper when resize the window
  responsive: !0,
  // Restore the cropped area after resize the window
  restore: !0,
  // Check if the current image is a cross-origin image
  checkCrossOrigin: !0,
  // Check the current image's Exif Orientation information
  checkOrientation: !0,
  // Show the black modal
  modal: !0,
  // Show the dashed lines for guiding
  guides: !0,
  // Show the center indicator for guiding
  center: !0,
  // Show the white modal to highlight the crop box
  highlight: !0,
  // Show the grid background
  background: !0,
  // Enable to crop the image automatically when initialize
  autoCrop: !0,
  // Define the percentage of automatic cropping area when initializes
  autoCropArea: 0.8,
  // Enable to move the image
  movable: !0,
  // Enable to rotate the image
  rotatable: !0,
  // Enable to scale the image
  scalable: !0,
  // Enable to zoom the image
  zoomable: !0,
  // Enable to zoom the image by dragging touch
  zoomOnTouch: !0,
  // Enable to zoom the image by wheeling mouse
  zoomOnWheel: !0,
  // Define zoom ratio when zoom the image by wheeling mouse
  wheelZoomRatio: 0.1,
  // Enable to move the crop box
  cropBoxMovable: !0,
  // Enable to resize the crop box
  cropBoxResizable: !0,
  // Toggle drag mode between "crop" and "move" when click twice on the cropper
  toggleDragModeOnDblclick: !0,
  // Size limitation
  minCanvasWidth: 0,
  minCanvasHeight: 0,
  minCropBoxWidth: 0,
  minCropBoxHeight: 0,
  minContainerWidth: Is,
  minContainerHeight: Cs,
  // Shortcuts of events
  ready: null,
  cropstart: null,
  cropmove: null,
  cropend: null,
  crop: null,
  zoom: null
}, Bp = '<div class="cropper-container" touch-action="none"><div class="cropper-wrap-box"><div class="cropper-canvas"></div></div><div class="cropper-drag-box"></div><div class="cropper-crop-box"><span class="cropper-view-box"></span><span class="cropper-dashed dashed-h"></span><span class="cropper-dashed dashed-v"></span><span class="cropper-center"></span><span class="cropper-face"></span><span class="cropper-line line-e" data-cropper-action="e"></span><span class="cropper-line line-n" data-cropper-action="n"></span><span class="cropper-line line-w" data-cropper-action="w"></span><span class="cropper-line line-s" data-cropper-action="s"></span><span class="cropper-point point-e" data-cropper-action="e"></span><span class="cropper-point point-n" data-cropper-action="n"></span><span class="cropper-point point-w" data-cropper-action="w"></span><span class="cropper-point point-s" data-cropper-action="s"></span><span class="cropper-point point-ne" data-cropper-action="ne"></span><span class="cropper-point point-nw" data-cropper-action="nw"></span><span class="cropper-point point-sw" data-cropper-action="sw"></span><span class="cropper-point point-se" data-cropper-action="se"></span></div></div>', Np = Number.isNaN || Xe.isNaN;
function q(e) {
  return typeof e == "number" && !Np(e);
}
var dn = function(t) {
  return t > 0 && t < 1 / 0;
};
function la(e) {
  return typeof e > "u";
}
function vt(e) {
  return Ia(e) === "object" && e !== null;
}
var Vp = Object.prototype.hasOwnProperty;
function Lt(e) {
  if (!vt(e))
    return !1;
  try {
    var t = e.constructor, i = t.prototype;
    return t && i && Vp.call(i, "isPrototypeOf");
  } catch {
    return !1;
  }
}
function Ie(e) {
  return typeof e == "function";
}
var Gp = Array.prototype.slice;
function Rs(e) {
  return Array.from ? Array.from(e) : Gp.call(e);
}
function ce(e, t) {
  return e && Ie(t) && (Array.isArray(e) || q(e.length) ? Rs(e).forEach(function(i, a) {
    t.call(e, i, a, e);
  }) : vt(e) && Object.keys(e).forEach(function(i) {
    t.call(e, e[i], i, e);
  })), e;
}
var ee = Object.assign || function(t) {
  for (var i = arguments.length, a = new Array(i > 1 ? i - 1 : 0), n = 1; n < i; n++)
    a[n - 1] = arguments[n];
  return vt(t) && a.length > 0 && a.forEach(function(o) {
    vt(o) && Object.keys(o).forEach(function(s) {
      t[s] = o[s];
    });
  }), t;
}, Up = /\.\d*(?:0|9){12}\d*$/;
function Dt(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1e11;
  return Up.test(e) ? Math.round(e * t) / t : e;
}
var Wp = /^width|height|left|top|marginLeft|marginTop$/;
function tt(e, t) {
  var i = e.style;
  ce(t, function(a, n) {
    Wp.test(n) && q(a) && (a = "".concat(a, "px")), i[n] = a;
  });
}
function Hp(e, t) {
  return e.classList ? e.classList.contains(t) : e.className.indexOf(t) > -1;
}
function fe(e, t) {
  if (t) {
    if (q(e.length)) {
      ce(e, function(a) {
        fe(a, t);
      });
      return;
    }
    if (e.classList) {
      e.classList.add(t);
      return;
    }
    var i = e.className.trim();
    i ? i.indexOf(t) < 0 && (e.className = "".concat(i, " ").concat(t)) : e.className = t;
  }
}
function qe(e, t) {
  if (t) {
    if (q(e.length)) {
      ce(e, function(i) {
        qe(i, t);
      });
      return;
    }
    if (e.classList) {
      e.classList.remove(t);
      return;
    }
    e.className.indexOf(t) >= 0 && (e.className = e.className.replace(t, ""));
  }
}
function kt(e, t, i) {
  if (t) {
    if (q(e.length)) {
      ce(e, function(a) {
        kt(a, t, i);
      });
      return;
    }
    i ? fe(e, t) : qe(e, t);
  }
}
var jp = /([a-z\d])([A-Z])/g;
function io(e) {
  return e.replace(jp, "$1-$2").toLowerCase();
}
function za(e, t) {
  return vt(e[t]) ? e[t] : e.dataset ? e.dataset[t] : e.getAttribute("data-".concat(io(t)));
}
function ui(e, t, i) {
  vt(i) ? e[t] = i : e.dataset ? e.dataset[t] = i : e.setAttribute("data-".concat(io(t)), i);
}
function Yp(e, t) {
  if (vt(e[t]))
    try {
      delete e[t];
    } catch {
      e[t] = void 0;
    }
  else if (e.dataset)
    try {
      delete e.dataset[t];
    } catch {
      e.dataset[t] = void 0;
    }
  else
    e.removeAttribute("data-".concat(io(t)));
}
var _s = /\s\s*/, Ms = (function() {
  var e = !1;
  if (Qi) {
    var t = !1, i = function() {
    }, a = Object.defineProperty({}, "once", {
      get: function() {
        return e = !0, t;
      },
      /**
       * This setter can fix a `TypeError` in strict mode
       * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Getter_only}
       * @param {boolean} value - The value to set
       */
      set: function(o) {
        t = o;
      }
    });
    Xe.addEventListener("test", i, a), Xe.removeEventListener("test", i, a);
  }
  return e;
})();
function Ne(e, t, i) {
  var a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, n = i;
  t.trim().split(_s).forEach(function(o) {
    if (!Ms) {
      var s = e.listeners;
      s && s[o] && s[o][i] && (n = s[o][i], delete s[o][i], Object.keys(s[o]).length === 0 && delete s[o], Object.keys(s).length === 0 && delete e.listeners);
    }
    e.removeEventListener(o, n, a);
  });
}
function De(e, t, i) {
  var a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, n = i;
  t.trim().split(_s).forEach(function(o) {
    if (a.once && !Ms) {
      var s = e.listeners, r = s === void 0 ? {} : s;
      n = function() {
        delete r[o][i], e.removeEventListener(o, n, a);
        for (var p = arguments.length, c = new Array(p), d = 0; d < p; d++)
          c[d] = arguments[d];
        i.apply(e, c);
      }, r[o] || (r[o] = {}), r[o][i] && e.removeEventListener(o, r[o][i], a), r[o][i] = n, e.listeners = r;
    }
    e.addEventListener(o, n, a);
  });
}
function Ot(e, t, i) {
  var a;
  return Ie(Event) && Ie(CustomEvent) ? a = new CustomEvent(t, {
    detail: i,
    bubbles: !0,
    cancelable: !0
  }) : (a = document.createEvent("CustomEvent"), a.initCustomEvent(t, !0, !0, i)), e.dispatchEvent(a);
}
function Ls(e) {
  var t = e.getBoundingClientRect();
  return {
    left: t.left + (window.pageXOffset - document.documentElement.clientLeft),
    top: t.top + (window.pageYOffset - document.documentElement.clientTop)
  };
}
var ca = Xe.location, $p = /^(\w+:)\/\/([^:/?#]*):?(\d*)/i;
function pn(e) {
  var t = e.match($p);
  return t !== null && (t[1] !== ca.protocol || t[2] !== ca.hostname || t[3] !== ca.port);
}
function hn(e) {
  var t = "timestamp=".concat((/* @__PURE__ */ new Date()).getTime());
  return e + (e.indexOf("?") === -1 ? "?" : "&") + t;
}
function li(e) {
  var t = e.rotate, i = e.scaleX, a = e.scaleY, n = e.translateX, o = e.translateY, s = [];
  q(n) && n !== 0 && s.push("translateX(".concat(n, "px)")), q(o) && o !== 0 && s.push("translateY(".concat(o, "px)")), q(t) && t !== 0 && s.push("rotate(".concat(t, "deg)")), q(i) && i !== 1 && s.push("scaleX(".concat(i, ")")), q(a) && a !== 1 && s.push("scaleY(".concat(a, ")"));
  var r = s.length ? s.join(" ") : "none";
  return {
    WebkitTransform: r,
    msTransform: r,
    transform: r
  };
}
function qp(e) {
  var t = bs({}, e), i = 0;
  return ce(e, function(a, n) {
    delete t[n], ce(t, function(o) {
      var s = Math.abs(a.startX - o.startX), r = Math.abs(a.startY - o.startY), l = Math.abs(a.endX - o.endX), p = Math.abs(a.endY - o.endY), c = Math.sqrt(s * s + r * r), d = Math.sqrt(l * l + p * p), h = (d - c) / c;
      Math.abs(h) > Math.abs(i) && (i = h);
    });
  }), i;
}
function Ri(e, t) {
  var i = e.pageX, a = e.pageY, n = {
    endX: i,
    endY: a
  };
  return t ? n : bs({
    startX: i,
    startY: a
  }, n);
}
function Xp(e) {
  var t = 0, i = 0, a = 0;
  return ce(e, function(n) {
    var o = n.startX, s = n.startY;
    t += o, i += s, a += 1;
  }), t /= a, i /= a, {
    pageX: t,
    pageY: i
  };
}
function it(e) {
  var t = e.aspectRatio, i = e.height, a = e.width, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "contain", o = dn(a), s = dn(i);
  if (o && s) {
    var r = i * t;
    n === "contain" && r > a || n === "cover" && r < a ? i = a / t : a = i * t;
  } else o ? i = a / t : s && (a = i * t);
  return {
    width: a,
    height: i
  };
}
function Zp(e) {
  var t = e.width, i = e.height, a = e.degree;
  if (a = Math.abs(a) % 180, a === 90)
    return {
      width: i,
      height: t
    };
  var n = a % 90 * Math.PI / 180, o = Math.sin(n), s = Math.cos(n), r = t * s + i * o, l = t * o + i * s;
  return a > 90 ? {
    width: l,
    height: r
  } : {
    width: r,
    height: l
  };
}
function Kp(e, t, i, a) {
  var n = t.aspectRatio, o = t.naturalWidth, s = t.naturalHeight, r = t.rotate, l = r === void 0 ? 0 : r, p = t.scaleX, c = p === void 0 ? 1 : p, d = t.scaleY, h = d === void 0 ? 1 : d, u = i.aspectRatio, m = i.naturalWidth, g = i.naturalHeight, b = a.fillColor, E = b === void 0 ? "transparent" : b, f = a.imageSmoothingEnabled, v = f === void 0 ? !0 : f, x = a.imageSmoothingQuality, S = x === void 0 ? "low" : x, y = a.maxWidth, C = y === void 0 ? 1 / 0 : y, T = a.maxHeight, w = T === void 0 ? 1 / 0 : T, D = a.minWidth, A = D === void 0 ? 0 : D, L = a.minHeight, V = L === void 0 ? 0 : L, R = document.createElement("canvas"), O = R.getContext("2d"), I = it({
    aspectRatio: u,
    width: C,
    height: w
  }), _ = it({
    aspectRatio: u,
    width: A,
    height: V
  }, "cover"), B = Math.min(I.width, Math.max(_.width, m)), F = Math.min(I.height, Math.max(_.height, g)), W = it({
    aspectRatio: n,
    width: C,
    height: w
  }), N = it({
    aspectRatio: n,
    width: A,
    height: V
  }, "cover"), Z = Math.min(W.width, Math.max(N.width, o)), K = Math.min(W.height, Math.max(N.height, s)), Q = [-Z / 2, -K / 2, Z, K];
  return R.width = Dt(B), R.height = Dt(F), O.fillStyle = E, O.fillRect(0, 0, B, F), O.save(), O.translate(B / 2, F / 2), O.rotate(l * Math.PI / 180), O.scale(c, h), O.imageSmoothingEnabled = v, O.imageSmoothingQuality = S, O.drawImage.apply(O, [e].concat(vs(Q.map(function(me) {
    return Math.floor(Dt(me));
  })))), O.restore(), R;
}
var ks = String.fromCharCode;
function Qp(e, t, i) {
  var a = "";
  i += t;
  for (var n = t; n < i; n += 1)
    a += ks(e.getUint8(n));
  return a;
}
var Jp = /^data:.*,/;
function eh(e) {
  var t = e.replace(Jp, ""), i = atob(t), a = new ArrayBuffer(i.length), n = new Uint8Array(a);
  return ce(n, function(o, s) {
    n[s] = i.charCodeAt(s);
  }), a;
}
function th(e, t) {
  for (var i = [], a = 8192, n = new Uint8Array(e); n.length > 0; )
    i.push(ks.apply(null, Rs(n.subarray(0, a)))), n = n.subarray(a);
  return "data:".concat(t, ";base64,").concat(btoa(i.join("")));
}
function ih(e) {
  var t = new DataView(e), i;
  try {
    var a, n, o;
    if (t.getUint8(0) === 255 && t.getUint8(1) === 216)
      for (var s = t.byteLength, r = 2; r + 1 < s; ) {
        if (t.getUint8(r) === 255 && t.getUint8(r + 1) === 225) {
          n = r;
          break;
        }
        r += 1;
      }
    if (n) {
      var l = n + 4, p = n + 10;
      if (Qp(t, l, 4) === "Exif") {
        var c = t.getUint16(p);
        if (a = c === 18761, (a || c === 19789) && t.getUint16(p + 2, a) === 42) {
          var d = t.getUint32(p + 4, a);
          d >= 8 && (o = p + d);
        }
      }
    }
    if (o) {
      var h = t.getUint16(o, a), u, m;
      for (m = 0; m < h; m += 1)
        if (u = o + m * 12 + 2, t.getUint16(u, a) === 274) {
          u += 8, i = t.getUint16(u, a), t.setUint16(u, 1, a);
          break;
        }
    }
  } catch {
    i = 1;
  }
  return i;
}
function ah(e) {
  var t = 0, i = 1, a = 1;
  switch (e) {
    // Flip horizontal
    case 2:
      i = -1;
      break;
    // Rotate left 180°
    case 3:
      t = -180;
      break;
    // Flip vertical
    case 4:
      a = -1;
      break;
    // Flip vertical and rotate right 90°
    case 5:
      t = 90, a = -1;
      break;
    // Rotate right 90°
    case 6:
      t = 90;
      break;
    // Flip horizontal and rotate right 90°
    case 7:
      t = 90, i = -1;
      break;
    // Rotate left 90°
    case 8:
      t = -90;
      break;
  }
  return {
    rotate: t,
    scaleX: i,
    scaleY: a
  };
}
var oh = {
  render: function() {
    this.initContainer(), this.initCanvas(), this.initCropBox(), this.renderCanvas(), this.cropped && this.renderCropBox();
  },
  initContainer: function() {
    var t = this.element, i = this.options, a = this.container, n = this.cropper, o = Number(i.minContainerWidth), s = Number(i.minContainerHeight);
    fe(n, _e), qe(t, _e);
    var r = {
      width: Math.max(a.offsetWidth, o >= 0 ? o : Is),
      height: Math.max(a.offsetHeight, s >= 0 ? s : Cs)
    };
    this.containerData = r, tt(n, {
      width: r.width,
      height: r.height
    }), fe(t, _e), qe(n, _e);
  },
  // Canvas (image wrapper)
  initCanvas: function() {
    var t = this.containerData, i = this.imageData, a = this.options.viewMode, n = Math.abs(i.rotate) % 180 === 90, o = n ? i.naturalHeight : i.naturalWidth, s = n ? i.naturalWidth : i.naturalHeight, r = o / s, l = t.width, p = t.height;
    t.height * r > t.width ? a === 3 ? l = t.height * r : p = t.width / r : a === 3 ? p = t.width / r : l = t.height * r;
    var c = {
      aspectRatio: r,
      naturalWidth: o,
      naturalHeight: s,
      width: l,
      height: p
    };
    this.canvasData = c, this.limited = a === 1 || a === 2, this.limitCanvas(!0, !0), c.width = Math.min(Math.max(c.width, c.minWidth), c.maxWidth), c.height = Math.min(Math.max(c.height, c.minHeight), c.maxHeight), c.left = (t.width - c.width) / 2, c.top = (t.height - c.height) / 2, c.oldLeft = c.left, c.oldTop = c.top, this.initialCanvasData = ee({}, c);
  },
  limitCanvas: function(t, i) {
    var a = this.options, n = this.containerData, o = this.canvasData, s = this.cropBoxData, r = a.viewMode, l = o.aspectRatio, p = this.cropped && s;
    if (t) {
      var c = Number(a.minCanvasWidth) || 0, d = Number(a.minCanvasHeight) || 0;
      r > 1 ? (c = Math.max(c, n.width), d = Math.max(d, n.height), r === 3 && (d * l > c ? c = d * l : d = c / l)) : r > 0 && (c ? c = Math.max(c, p ? s.width : 0) : d ? d = Math.max(d, p ? s.height : 0) : p && (c = s.width, d = s.height, d * l > c ? c = d * l : d = c / l));
      var h = it({
        aspectRatio: l,
        width: c,
        height: d
      });
      c = h.width, d = h.height, o.minWidth = c, o.minHeight = d, o.maxWidth = 1 / 0, o.maxHeight = 1 / 0;
    }
    if (i)
      if (r > (p ? 0 : 1)) {
        var u = n.width - o.width, m = n.height - o.height;
        o.minLeft = Math.min(0, u), o.minTop = Math.min(0, m), o.maxLeft = Math.max(0, u), o.maxTop = Math.max(0, m), p && this.limited && (o.minLeft = Math.min(s.left, s.left + (s.width - o.width)), o.minTop = Math.min(s.top, s.top + (s.height - o.height)), o.maxLeft = s.left, o.maxTop = s.top, r === 2 && (o.width >= n.width && (o.minLeft = Math.min(0, u), o.maxLeft = Math.max(0, u)), o.height >= n.height && (o.minTop = Math.min(0, m), o.maxTop = Math.max(0, m))));
      } else
        o.minLeft = -o.width, o.minTop = -o.height, o.maxLeft = n.width, o.maxTop = n.height;
  },
  renderCanvas: function(t, i) {
    var a = this.canvasData, n = this.imageData;
    if (i) {
      var o = Zp({
        width: n.naturalWidth * Math.abs(n.scaleX || 1),
        height: n.naturalHeight * Math.abs(n.scaleY || 1),
        degree: n.rotate || 0
      }), s = o.width, r = o.height, l = a.width * (s / a.naturalWidth), p = a.height * (r / a.naturalHeight);
      a.left -= (l - a.width) / 2, a.top -= (p - a.height) / 2, a.width = l, a.height = p, a.aspectRatio = s / r, a.naturalWidth = s, a.naturalHeight = r, this.limitCanvas(!0, !1);
    }
    (a.width > a.maxWidth || a.width < a.minWidth) && (a.left = a.oldLeft), (a.height > a.maxHeight || a.height < a.minHeight) && (a.top = a.oldTop), a.width = Math.min(Math.max(a.width, a.minWidth), a.maxWidth), a.height = Math.min(Math.max(a.height, a.minHeight), a.maxHeight), this.limitCanvas(!1, !0), a.left = Math.min(Math.max(a.left, a.minLeft), a.maxLeft), a.top = Math.min(Math.max(a.top, a.minTop), a.maxTop), a.oldLeft = a.left, a.oldTop = a.top, tt(this.canvas, ee({
      width: a.width,
      height: a.height
    }, li({
      translateX: a.left,
      translateY: a.top
    }))), this.renderImage(t), this.cropped && this.limited && this.limitCropBox(!0, !0);
  },
  renderImage: function(t) {
    var i = this.canvasData, a = this.imageData, n = a.naturalWidth * (i.width / i.naturalWidth), o = a.naturalHeight * (i.height / i.naturalHeight);
    ee(a, {
      width: n,
      height: o,
      left: (i.width - n) / 2,
      top: (i.height - o) / 2
    }), tt(this.image, ee({
      width: a.width,
      height: a.height
    }, li(ee({
      translateX: a.left,
      translateY: a.top
    }, a)))), t && this.output();
  },
  initCropBox: function() {
    var t = this.options, i = this.canvasData, a = t.aspectRatio || t.initialAspectRatio, n = Number(t.autoCropArea) || 0.8, o = {
      width: i.width,
      height: i.height
    };
    a && (i.height * a > i.width ? o.height = o.width / a : o.width = o.height * a), this.cropBoxData = o, this.limitCropBox(!0, !0), o.width = Math.min(Math.max(o.width, o.minWidth), o.maxWidth), o.height = Math.min(Math.max(o.height, o.minHeight), o.maxHeight), o.width = Math.max(o.minWidth, o.width * n), o.height = Math.max(o.minHeight, o.height * n), o.left = i.left + (i.width - o.width) / 2, o.top = i.top + (i.height - o.height) / 2, o.oldLeft = o.left, o.oldTop = o.top, this.initialCropBoxData = ee({}, o);
  },
  limitCropBox: function(t, i) {
    var a = this.options, n = this.containerData, o = this.canvasData, s = this.cropBoxData, r = this.limited, l = a.aspectRatio;
    if (t) {
      var p = Number(a.minCropBoxWidth) || 0, c = Number(a.minCropBoxHeight) || 0, d = r ? Math.min(n.width, o.width, o.width + o.left, n.width - o.left) : n.width, h = r ? Math.min(n.height, o.height, o.height + o.top, n.height - o.top) : n.height;
      p = Math.min(p, n.width), c = Math.min(c, n.height), l && (p && c ? c * l > p ? c = p / l : p = c * l : p ? c = p / l : c && (p = c * l), h * l > d ? h = d / l : d = h * l), s.minWidth = Math.min(p, d), s.minHeight = Math.min(c, h), s.maxWidth = d, s.maxHeight = h;
    }
    i && (r ? (s.minLeft = Math.max(0, o.left), s.minTop = Math.max(0, o.top), s.maxLeft = Math.min(n.width, o.left + o.width) - s.width, s.maxTop = Math.min(n.height, o.top + o.height) - s.height) : (s.minLeft = 0, s.minTop = 0, s.maxLeft = n.width - s.width, s.maxTop = n.height - s.height));
  },
  renderCropBox: function() {
    var t = this.options, i = this.containerData, a = this.cropBoxData;
    (a.width > a.maxWidth || a.width < a.minWidth) && (a.left = a.oldLeft), (a.height > a.maxHeight || a.height < a.minHeight) && (a.top = a.oldTop), a.width = Math.min(Math.max(a.width, a.minWidth), a.maxWidth), a.height = Math.min(Math.max(a.height, a.minHeight), a.maxHeight), this.limitCropBox(!1, !0), a.left = Math.min(Math.max(a.left, a.minLeft), a.maxLeft), a.top = Math.min(Math.max(a.top, a.minTop), a.maxTop), a.oldLeft = a.left, a.oldTop = a.top, t.movable && t.cropBoxMovable && ui(this.face, hi, a.width >= i.width && a.height >= i.height ? xs : eo), tt(this.cropBox, ee({
      width: a.width,
      height: a.height
    }, li({
      translateX: a.left,
      translateY: a.top
    }))), this.cropped && this.limited && this.limitCanvas(!0, !0), this.disabled || this.output();
  },
  output: function() {
    this.preview(), Ot(this.element, Ma, this.getData());
  }
}, nh = {
  initPreview: function() {
    var t = this.element, i = this.crossOrigin, a = this.options.preview, n = i ? this.crossOriginUrl : this.url, o = t.alt || "The image to preview", s = document.createElement("img");
    if (i && (s.crossOrigin = i), s.src = n, s.alt = o, this.viewBox.appendChild(s), this.viewBoxImage = s, !!a) {
      var r = a;
      typeof a == "string" ? r = t.ownerDocument.querySelectorAll(a) : a.querySelector && (r = [a]), this.previews = r, ce(r, function(l) {
        var p = document.createElement("img");
        ui(l, Ci, {
          width: l.offsetWidth,
          height: l.offsetHeight,
          html: l.innerHTML
        }), i && (p.crossOrigin = i), p.src = n, p.alt = o, p.style.cssText = 'display:block;width:100%;height:auto;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;image-orientation:0deg!important;"', l.innerHTML = "", l.appendChild(p);
      });
    }
  },
  resetPreview: function() {
    ce(this.previews, function(t) {
      var i = za(t, Ci);
      tt(t, {
        width: i.width,
        height: i.height
      }), t.innerHTML = i.html, Yp(t, Ci);
    });
  },
  preview: function() {
    var t = this.imageData, i = this.canvasData, a = this.cropBoxData, n = a.width, o = a.height, s = t.width, r = t.height, l = a.left - i.left - t.left, p = a.top - i.top - t.top;
    !this.cropped || this.disabled || (tt(this.viewBoxImage, ee({
      width: s,
      height: r
    }, li(ee({
      translateX: -l,
      translateY: -p
    }, t)))), ce(this.previews, function(c) {
      var d = za(c, Ci), h = d.width, u = d.height, m = h, g = u, b = 1;
      n && (b = h / n, g = o * b), o && g > u && (b = u / o, m = n * b, g = u), tt(c, {
        width: m,
        height: g
      }), tt(c.getElementsByTagName("img")[0], ee({
        width: s * b,
        height: r * b
      }, li(ee({
        translateX: -l * b,
        translateY: -p * b
      }, t))));
    }));
  }
}, sh = {
  bind: function() {
    var t = this.element, i = this.options, a = this.cropper;
    Ie(i.cropstart) && De(t, Aa, i.cropstart), Ie(i.cropmove) && De(t, ka, i.cropmove), Ie(i.cropend) && De(t, La, i.cropend), Ie(i.crop) && De(t, Ma, i.crop), Ie(i.zoom) && De(t, Pa, i.zoom), De(a, tn, this.onCropStart = this.cropStart.bind(this)), i.zoomable && i.zoomOnWheel && De(a, rn, this.onWheel = this.wheel.bind(this), {
      passive: !1,
      capture: !0
    }), i.toggleDragModeOnDblclick && De(a, en, this.onDblclick = this.dblclick.bind(this)), De(t.ownerDocument, an, this.onCropMove = this.cropMove.bind(this)), De(t.ownerDocument, on, this.onCropEnd = this.cropEnd.bind(this)), i.responsive && De(window, sn, this.onResize = this.resize.bind(this));
  },
  unbind: function() {
    var t = this.element, i = this.options, a = this.cropper;
    Ie(i.cropstart) && Ne(t, Aa, i.cropstart), Ie(i.cropmove) && Ne(t, ka, i.cropmove), Ie(i.cropend) && Ne(t, La, i.cropend), Ie(i.crop) && Ne(t, Ma, i.crop), Ie(i.zoom) && Ne(t, Pa, i.zoom), Ne(a, tn, this.onCropStart), i.zoomable && i.zoomOnWheel && Ne(a, rn, this.onWheel, {
      passive: !1,
      capture: !0
    }), i.toggleDragModeOnDblclick && Ne(a, en, this.onDblclick), Ne(t.ownerDocument, an, this.onCropMove), Ne(t.ownerDocument, on, this.onCropEnd), i.responsive && Ne(window, sn, this.onResize);
  }
}, rh = {
  resize: function() {
    if (!this.disabled) {
      var t = this.options, i = this.container, a = this.containerData, n = i.offsetWidth / a.width, o = i.offsetHeight / a.height, s = Math.abs(n - 1) > Math.abs(o - 1) ? n : o;
      if (s !== 1) {
        var r, l;
        t.restore && (r = this.getCanvasData(), l = this.getCropBoxData()), this.render(), t.restore && (this.setCanvasData(ce(r, function(p, c) {
          r[c] = p * s;
        })), this.setCropBoxData(ce(l, function(p, c) {
          l[c] = p * s;
        })));
      }
    }
  },
  dblclick: function() {
    this.disabled || this.options.dragMode === ws || this.setDragMode(Hp(this.dragBox, Ra) ? Ss : to);
  },
  wheel: function(t) {
    var i = this, a = Number(this.options.wheelZoomRatio) || 0.1, n = 1;
    this.disabled || (t.preventDefault(), !this.wheeling && (this.wheeling = !0, setTimeout(function() {
      i.wheeling = !1;
    }, 50), t.deltaY ? n = t.deltaY > 0 ? 1 : -1 : t.wheelDelta ? n = -t.wheelDelta / 120 : t.detail && (n = t.detail > 0 ? 1 : -1), this.zoom(-n * a, t)));
  },
  cropStart: function(t) {
    var i = t.buttons, a = t.button;
    if (!(this.disabled || (t.type === "mousedown" || t.type === "pointerdown" && t.pointerType === "mouse") && // No primary button (Usually the left button)
    (q(i) && i !== 1 || q(a) && a !== 0 || t.ctrlKey))) {
      var n = this.options, o = this.pointers, s;
      t.changedTouches ? ce(t.changedTouches, function(r) {
        o[r.identifier] = Ri(r);
      }) : o[t.pointerId || 0] = Ri(t), Object.keys(o).length > 1 && n.zoomable && n.zoomOnTouch ? s = Ts : s = za(t.target, hi), zp.test(s) && Ot(this.element, Aa, {
        originalEvent: t,
        action: s
      }) !== !1 && (t.preventDefault(), this.action = s, this.cropping = !1, s === Es && (this.cropping = !0, fe(this.dragBox, Ni)));
    }
  },
  cropMove: function(t) {
    var i = this.action;
    if (!(this.disabled || !i)) {
      var a = this.pointers;
      t.preventDefault(), Ot(this.element, ka, {
        originalEvent: t,
        action: i
      }) !== !1 && (t.changedTouches ? ce(t.changedTouches, function(n) {
        ee(a[n.identifier] || {}, Ri(n, !0));
      }) : ee(a[t.pointerId || 0] || {}, Ri(t, !0)), this.change(t));
    }
  },
  cropEnd: function(t) {
    if (!this.disabled) {
      var i = this.action, a = this.pointers;
      t.changedTouches ? ce(t.changedTouches, function(n) {
        delete a[n.identifier];
      }) : delete a[t.pointerId || 0], i && (t.preventDefault(), Object.keys(a).length || (this.action = ""), this.cropping && (this.cropping = !1, kt(this.dragBox, Ni, this.cropped && this.options.modal)), Ot(this.element, La, {
        originalEvent: t,
        action: i
      }));
    }
  }
}, lh = {
  change: function(t) {
    var i = this.options, a = this.canvasData, n = this.containerData, o = this.cropBoxData, s = this.pointers, r = this.action, l = i.aspectRatio, p = o.left, c = o.top, d = o.width, h = o.height, u = p + d, m = c + h, g = 0, b = 0, E = n.width, f = n.height, v = !0, x;
    !l && t.shiftKey && (l = d && h ? d / h : 1), this.limited && (g = o.minLeft, b = o.minTop, E = g + Math.min(n.width, a.width, a.left + a.width), f = b + Math.min(n.height, a.height, a.top + a.height));
    var S = s[Object.keys(s)[0]], y = {
      x: S.endX - S.startX,
      y: S.endY - S.startY
    }, C = function(w) {
      switch (w) {
        case rt:
          u + y.x > E && (y.x = E - u);
          break;
        case lt:
          p + y.x < g && (y.x = g - p);
          break;
        case Je:
          c + y.y < b && (y.y = b - c);
          break;
        case Ct:
          m + y.y > f && (y.y = f - m);
          break;
      }
    };
    switch (r) {
      // Move crop box
      case eo:
        p += y.x, c += y.y;
        break;
      // Resize crop box
      case rt:
        if (y.x >= 0 && (u >= E || l && (c <= b || m >= f))) {
          v = !1;
          break;
        }
        C(rt), d += y.x, d < 0 && (r = lt, d = -d, p -= d), l && (h = d / l, c += (o.height - h) / 2);
        break;
      case Je:
        if (y.y <= 0 && (c <= b || l && (p <= g || u >= E))) {
          v = !1;
          break;
        }
        C(Je), h -= y.y, c += y.y, h < 0 && (r = Ct, h = -h, c -= h), l && (d = h * l, p += (o.width - d) / 2);
        break;
      case lt:
        if (y.x <= 0 && (p <= g || l && (c <= b || m >= f))) {
          v = !1;
          break;
        }
        C(lt), d -= y.x, p += y.x, d < 0 && (r = rt, d = -d, p -= d), l && (h = d / l, c += (o.height - h) / 2);
        break;
      case Ct:
        if (y.y >= 0 && (m >= f || l && (p <= g || u >= E))) {
          v = !1;
          break;
        }
        C(Ct), h += y.y, h < 0 && (r = Je, h = -h, c -= h), l && (d = h * l, p += (o.width - d) / 2);
        break;
      case Qt:
        if (l) {
          if (y.y <= 0 && (c <= b || u >= E)) {
            v = !1;
            break;
          }
          C(Je), h -= y.y, c += y.y, d = h * l;
        } else
          C(Je), C(rt), y.x >= 0 ? u < E ? d += y.x : y.y <= 0 && c <= b && (v = !1) : d += y.x, y.y <= 0 ? c > b && (h -= y.y, c += y.y) : (h -= y.y, c += y.y);
        d < 0 && h < 0 ? (r = ti, h = -h, d = -d, c -= h, p -= d) : d < 0 ? (r = Jt, d = -d, p -= d) : h < 0 && (r = ei, h = -h, c -= h);
        break;
      case Jt:
        if (l) {
          if (y.y <= 0 && (c <= b || p <= g)) {
            v = !1;
            break;
          }
          C(Je), h -= y.y, c += y.y, d = h * l, p += o.width - d;
        } else
          C(Je), C(lt), y.x <= 0 ? p > g ? (d -= y.x, p += y.x) : y.y <= 0 && c <= b && (v = !1) : (d -= y.x, p += y.x), y.y <= 0 ? c > b && (h -= y.y, c += y.y) : (h -= y.y, c += y.y);
        d < 0 && h < 0 ? (r = ei, h = -h, d = -d, c -= h, p -= d) : d < 0 ? (r = Qt, d = -d, p -= d) : h < 0 && (r = ti, h = -h, c -= h);
        break;
      case ti:
        if (l) {
          if (y.x <= 0 && (p <= g || m >= f)) {
            v = !1;
            break;
          }
          C(lt), d -= y.x, p += y.x, h = d / l;
        } else
          C(Ct), C(lt), y.x <= 0 ? p > g ? (d -= y.x, p += y.x) : y.y >= 0 && m >= f && (v = !1) : (d -= y.x, p += y.x), y.y >= 0 ? m < f && (h += y.y) : h += y.y;
        d < 0 && h < 0 ? (r = Qt, h = -h, d = -d, c -= h, p -= d) : d < 0 ? (r = ei, d = -d, p -= d) : h < 0 && (r = Jt, h = -h, c -= h);
        break;
      case ei:
        if (l) {
          if (y.x >= 0 && (u >= E || m >= f)) {
            v = !1;
            break;
          }
          C(rt), d += y.x, h = d / l;
        } else
          C(Ct), C(rt), y.x >= 0 ? u < E ? d += y.x : y.y >= 0 && m >= f && (v = !1) : d += y.x, y.y >= 0 ? m < f && (h += y.y) : h += y.y;
        d < 0 && h < 0 ? (r = Jt, h = -h, d = -d, c -= h, p -= d) : d < 0 ? (r = ti, d = -d, p -= d) : h < 0 && (r = Qt, h = -h, c -= h);
        break;
      // Move canvas
      case xs:
        this.move(y.x, y.y), v = !1;
        break;
      // Zoom canvas
      case Ts:
        this.zoom(qp(s), t), v = !1;
        break;
      // Create crop box
      case Es:
        if (!y.x || !y.y) {
          v = !1;
          break;
        }
        x = Ls(this.cropper), p = S.startX - x.left, c = S.startY - x.top, d = o.minWidth, h = o.minHeight, y.x > 0 ? r = y.y > 0 ? ei : Qt : y.x < 0 && (p -= d, r = y.y > 0 ? ti : Jt), y.y < 0 && (c -= h), this.cropped || (qe(this.cropBox, _e), this.cropped = !0, this.limited && this.limitCropBox(!0, !0));
        break;
    }
    v && (o.width = d, o.height = h, o.left = p, o.top = c, this.action = r, this.renderCropBox()), ce(s, function(T) {
      T.startX = T.endX, T.startY = T.endY;
    });
  }
}, ch = {
  // Show the crop box manually
  crop: function() {
    return this.ready && !this.cropped && !this.disabled && (this.cropped = !0, this.limitCropBox(!0, !0), this.options.modal && fe(this.dragBox, Ni), qe(this.cropBox, _e), this.setCropBoxData(this.initialCropBoxData)), this;
  },
  // Reset the image and crop box to their initial states
  reset: function() {
    return this.ready && !this.disabled && (this.imageData = ee({}, this.initialImageData), this.canvasData = ee({}, this.initialCanvasData), this.cropBoxData = ee({}, this.initialCropBoxData), this.renderCanvas(), this.cropped && this.renderCropBox()), this;
  },
  // Clear the crop box
  clear: function() {
    return this.cropped && !this.disabled && (ee(this.cropBoxData, {
      left: 0,
      top: 0,
      width: 0,
      height: 0
    }), this.cropped = !1, this.renderCropBox(), this.limitCanvas(!0, !0), this.renderCanvas(), qe(this.dragBox, Ni), fe(this.cropBox, _e)), this;
  },
  /**
   * Replace the image's src and rebuild the cropper
   * @param {string} url - The new URL.
   * @param {boolean} [hasSameSize] - Indicate if the new image has the same size as the old one.
   * @returns {Cropper} this
   */
  replace: function(t) {
    var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    return !this.disabled && t && (this.isImg && (this.element.src = t), i ? (this.url = t, this.image.src = t, this.ready && (this.viewBoxImage.src = t, ce(this.previews, function(a) {
      a.getElementsByTagName("img")[0].src = t;
    }))) : (this.isImg && (this.replaced = !0), this.options.data = null, this.uncreate(), this.load(t))), this;
  },
  // Enable (unfreeze) the cropper
  enable: function() {
    return this.ready && this.disabled && (this.disabled = !1, qe(this.cropper, Qo)), this;
  },
  // Disable (freeze) the cropper
  disable: function() {
    return this.ready && !this.disabled && (this.disabled = !0, fe(this.cropper, Qo)), this;
  },
  /**
   * Destroy the cropper and remove the instance from the image
   * @returns {Cropper} this
   */
  destroy: function() {
    var t = this.element;
    return t[J] ? (t[J] = void 0, this.isImg && this.replaced && (t.src = this.originalUrl), this.uncreate(), this) : this;
  },
  /**
   * Move the canvas with relative offsets
   * @param {number} offsetX - The relative offset distance on the x-axis.
   * @param {number} [offsetY=offsetX] - The relative offset distance on the y-axis.
   * @returns {Cropper} this
   */
  move: function(t) {
    var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : t, a = this.canvasData, n = a.left, o = a.top;
    return this.moveTo(la(t) ? t : n + Number(t), la(i) ? i : o + Number(i));
  },
  /**
   * Move the canvas to an absolute point
   * @param {number} x - The x-axis coordinate.
   * @param {number} [y=x] - The y-axis coordinate.
   * @returns {Cropper} this
   */
  moveTo: function(t) {
    var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : t, a = this.canvasData, n = !1;
    return t = Number(t), i = Number(i), this.ready && !this.disabled && this.options.movable && (q(t) && (a.left = t, n = !0), q(i) && (a.top = i, n = !0), n && this.renderCanvas(!0)), this;
  },
  /**
   * Zoom the canvas with a relative ratio
   * @param {number} ratio - The target ratio.
   * @param {Event} _originalEvent - The original event if any.
   * @returns {Cropper} this
   */
  zoom: function(t, i) {
    var a = this.canvasData;
    return t = Number(t), t < 0 ? t = 1 / (1 - t) : t = 1 + t, this.zoomTo(a.width * t / a.naturalWidth, null, i);
  },
  /**
   * Zoom the canvas to an absolute ratio
   * @param {number} ratio - The target ratio.
   * @param {Object} pivot - The zoom pivot point coordinate.
   * @param {Event} _originalEvent - The original event if any.
   * @returns {Cropper} this
   */
  zoomTo: function(t, i, a) {
    var n = this.options, o = this.canvasData, s = o.width, r = o.height, l = o.naturalWidth, p = o.naturalHeight;
    if (t = Number(t), t >= 0 && this.ready && !this.disabled && n.zoomable) {
      var c = l * t, d = p * t;
      if (Ot(this.element, Pa, {
        ratio: t,
        oldRatio: s / l,
        originalEvent: a
      }) === !1)
        return this;
      if (a) {
        var h = this.pointers, u = Ls(this.cropper), m = h && Object.keys(h).length ? Xp(h) : {
          pageX: a.pageX,
          pageY: a.pageY
        };
        o.left -= (c - s) * ((m.pageX - u.left - o.left) / s), o.top -= (d - r) * ((m.pageY - u.top - o.top) / r);
      } else Lt(i) && q(i.x) && q(i.y) ? (o.left -= (c - s) * ((i.x - o.left) / s), o.top -= (d - r) * ((i.y - o.top) / r)) : (o.left -= (c - s) / 2, o.top -= (d - r) / 2);
      o.width = c, o.height = d, this.renderCanvas(!0);
    }
    return this;
  },
  /**
   * Rotate the canvas with a relative degree
   * @param {number} degree - The rotate degree.
   * @returns {Cropper} this
   */
  rotate: function(t) {
    return this.rotateTo((this.imageData.rotate || 0) + Number(t));
  },
  /**
   * Rotate the canvas to an absolute degree
   * @param {number} degree - The rotate degree.
   * @returns {Cropper} this
   */
  rotateTo: function(t) {
    return t = Number(t), q(t) && this.ready && !this.disabled && this.options.rotatable && (this.imageData.rotate = t % 360, this.renderCanvas(!0, !0)), this;
  },
  /**
   * Scale the image on the x-axis.
   * @param {number} scaleX - The scale ratio on the x-axis.
   * @returns {Cropper} this
   */
  scaleX: function(t) {
    var i = this.imageData.scaleY;
    return this.scale(t, q(i) ? i : 1);
  },
  /**
   * Scale the image on the y-axis.
   * @param {number} scaleY - The scale ratio on the y-axis.
   * @returns {Cropper} this
   */
  scaleY: function(t) {
    var i = this.imageData.scaleX;
    return this.scale(q(i) ? i : 1, t);
  },
  /**
   * Scale the image
   * @param {number} scaleX - The scale ratio on the x-axis.
   * @param {number} [scaleY=scaleX] - The scale ratio on the y-axis.
   * @returns {Cropper} this
   */
  scale: function(t) {
    var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : t, a = this.imageData, n = !1;
    return t = Number(t), i = Number(i), this.ready && !this.disabled && this.options.scalable && (q(t) && (a.scaleX = t, n = !0), q(i) && (a.scaleY = i, n = !0), n && this.renderCanvas(!0, !0)), this;
  },
  /**
   * Get the cropped area position and size data (base on the original image)
   * @param {boolean} [rounded=false] - Indicate if round the data values or not.
   * @returns {Object} The result cropped data.
   */
  getData: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1, i = this.options, a = this.imageData, n = this.canvasData, o = this.cropBoxData, s;
    if (this.ready && this.cropped) {
      s = {
        x: o.left - n.left,
        y: o.top - n.top,
        width: o.width,
        height: o.height
      };
      var r = a.width / a.naturalWidth;
      if (ce(s, function(c, d) {
        s[d] = c / r;
      }), t) {
        var l = Math.round(s.y + s.height), p = Math.round(s.x + s.width);
        s.x = Math.round(s.x), s.y = Math.round(s.y), s.width = p - s.x, s.height = l - s.y;
      }
    } else
      s = {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      };
    return i.rotatable && (s.rotate = a.rotate || 0), i.scalable && (s.scaleX = a.scaleX || 1, s.scaleY = a.scaleY || 1), s;
  },
  /**
   * Set the cropped area position and size with new data
   * @param {Object} data - The new data.
   * @returns {Cropper} this
   */
  setData: function(t) {
    var i = this.options, a = this.imageData, n = this.canvasData, o = {};
    if (this.ready && !this.disabled && Lt(t)) {
      var s = !1;
      i.rotatable && q(t.rotate) && t.rotate !== a.rotate && (a.rotate = t.rotate, s = !0), i.scalable && (q(t.scaleX) && t.scaleX !== a.scaleX && (a.scaleX = t.scaleX, s = !0), q(t.scaleY) && t.scaleY !== a.scaleY && (a.scaleY = t.scaleY, s = !0)), s && this.renderCanvas(!0, !0);
      var r = a.width / a.naturalWidth;
      q(t.x) && (o.left = t.x * r + n.left), q(t.y) && (o.top = t.y * r + n.top), q(t.width) && (o.width = t.width * r), q(t.height) && (o.height = t.height * r), this.setCropBoxData(o);
    }
    return this;
  },
  /**
   * Get the container size data.
   * @returns {Object} The result container data.
   */
  getContainerData: function() {
    return this.ready ? ee({}, this.containerData) : {};
  },
  /**
   * Get the image position and size data.
   * @returns {Object} The result image data.
   */
  getImageData: function() {
    return this.sized ? ee({}, this.imageData) : {};
  },
  /**
   * Get the canvas position and size data.
   * @returns {Object} The result canvas data.
   */
  getCanvasData: function() {
    var t = this.canvasData, i = {};
    return this.ready && ce(["left", "top", "width", "height", "naturalWidth", "naturalHeight"], function(a) {
      i[a] = t[a];
    }), i;
  },
  /**
   * Set the canvas position and size with new data.
   * @param {Object} data - The new canvas data.
   * @returns {Cropper} this
   */
  setCanvasData: function(t) {
    var i = this.canvasData, a = i.aspectRatio;
    return this.ready && !this.disabled && Lt(t) && (q(t.left) && (i.left = t.left), q(t.top) && (i.top = t.top), q(t.width) ? (i.width = t.width, i.height = t.width / a) : q(t.height) && (i.height = t.height, i.width = t.height * a), this.renderCanvas(!0)), this;
  },
  /**
   * Get the crop box position and size data.
   * @returns {Object} The result crop box data.
   */
  getCropBoxData: function() {
    var t = this.cropBoxData, i;
    return this.ready && this.cropped && (i = {
      left: t.left,
      top: t.top,
      width: t.width,
      height: t.height
    }), i || {};
  },
  /**
   * Set the crop box position and size with new data.
   * @param {Object} data - The new crop box data.
   * @returns {Cropper} this
   */
  setCropBoxData: function(t) {
    var i = this.cropBoxData, a = this.options.aspectRatio, n, o;
    return this.ready && this.cropped && !this.disabled && Lt(t) && (q(t.left) && (i.left = t.left), q(t.top) && (i.top = t.top), q(t.width) && t.width !== i.width && (n = !0, i.width = t.width), q(t.height) && t.height !== i.height && (o = !0, i.height = t.height), a && (n ? i.height = i.width / a : o && (i.width = i.height * a)), this.renderCropBox()), this;
  },
  /**
   * Get a canvas drawn the cropped image.
   * @param {Object} [options={}] - The config options.
   * @returns {HTMLCanvasElement} - The result canvas.
   */
  getCroppedCanvas: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!this.ready || !window.HTMLCanvasElement)
      return null;
    var i = this.canvasData, a = Kp(this.image, this.imageData, i, t);
    if (!this.cropped)
      return a;
    var n = this.getData(t.rounded), o = n.x, s = n.y, r = n.width, l = n.height, p = a.width / Math.floor(i.naturalWidth);
    p !== 1 && (o *= p, s *= p, r *= p, l *= p);
    var c = r / l, d = it({
      aspectRatio: c,
      width: t.maxWidth || 1 / 0,
      height: t.maxHeight || 1 / 0
    }), h = it({
      aspectRatio: c,
      width: t.minWidth || 0,
      height: t.minHeight || 0
    }, "cover"), u = it({
      aspectRatio: c,
      width: t.width || (p !== 1 ? a.width : r),
      height: t.height || (p !== 1 ? a.height : l)
    }), m = u.width, g = u.height;
    m = Math.min(d.width, Math.max(h.width, m)), g = Math.min(d.height, Math.max(h.height, g));
    var b = document.createElement("canvas"), E = b.getContext("2d");
    b.width = Dt(m), b.height = Dt(g), E.fillStyle = t.fillColor || "transparent", E.fillRect(0, 0, m, g);
    var f = t.imageSmoothingEnabled, v = f === void 0 ? !0 : f, x = t.imageSmoothingQuality;
    E.imageSmoothingEnabled = v, x && (E.imageSmoothingQuality = x);
    var S = a.width, y = a.height, C = o, T = s, w, D, A, L, V, R;
    C <= -r || C > S ? (C = 0, w = 0, A = 0, V = 0) : C <= 0 ? (A = -C, C = 0, w = Math.min(S, r + C), V = w) : C <= S && (A = 0, w = Math.min(r, S - C), V = w), w <= 0 || T <= -l || T > y ? (T = 0, D = 0, L = 0, R = 0) : T <= 0 ? (L = -T, T = 0, D = Math.min(y, l + T), R = D) : T <= y && (L = 0, D = Math.min(l, y - T), R = D);
    var O = [C, T, w, D];
    if (V > 0 && R > 0) {
      var I = m / r;
      O.push(A * I, L * I, V * I, R * I);
    }
    return E.drawImage.apply(E, [a].concat(vs(O.map(function(_) {
      return Math.floor(Dt(_));
    })))), b;
  },
  /**
   * Change the aspect ratio of the crop box.
   * @param {number} aspectRatio - The new aspect ratio.
   * @returns {Cropper} this
   */
  setAspectRatio: function(t) {
    var i = this.options;
    return !this.disabled && !la(t) && (i.aspectRatio = Math.max(0, t) || NaN, this.ready && (this.initCropBox(), this.cropped && this.renderCropBox())), this;
  },
  /**
   * Change the drag mode.
   * @param {string} mode - The new drag mode.
   * @returns {Cropper} this
   */
  setDragMode: function(t) {
    var i = this.options, a = this.dragBox, n = this.face;
    if (this.ready && !this.disabled) {
      var o = t === to, s = i.movable && t === Ss;
      t = o || s ? t : ws, i.dragMode = t, ui(a, hi, t), kt(a, Ra, o), kt(a, _a, s), i.cropBoxMovable || (ui(n, hi, t), kt(n, Ra, o), kt(n, _a, s));
    }
    return this;
  }
}, dh = Xe.Cropper, As = /* @__PURE__ */ (function() {
  function e(t) {
    var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (Sp(this, e), !t || !Fp.test(t.tagName))
      throw new Error("The first argument is required and must be an <img> or <canvas> element.");
    this.element = t, this.options = ee({}, cn, Lt(i) && i), this.cropped = !1, this.disabled = !1, this.pointers = {}, this.ready = !1, this.reloading = !1, this.replaced = !1, this.sized = !1, this.sizing = !1, this.init();
  }
  return wp(e, [{
    key: "init",
    value: function() {
      var i = this.element, a = i.tagName.toLowerCase(), n;
      if (!i[J]) {
        if (i[J] = this, a === "img") {
          if (this.isImg = !0, n = i.getAttribute("src") || "", this.originalUrl = n, !n)
            return;
          n = i.src;
        } else a === "canvas" && window.HTMLCanvasElement && (n = i.toDataURL());
        this.load(n);
      }
    }
  }, {
    key: "load",
    value: function(i) {
      var a = this;
      if (i) {
        this.url = i, this.imageData = {};
        var n = this.element, o = this.options;
        if (!o.rotatable && !o.scalable && (o.checkOrientation = !1), !o.checkOrientation || !window.ArrayBuffer) {
          this.clone();
          return;
        }
        if (Dp.test(i)) {
          Op.test(i) ? this.read(eh(i)) : this.clone();
          return;
        }
        var s = new XMLHttpRequest(), r = this.clone.bind(this);
        this.reloading = !0, this.xhr = s, s.onabort = r, s.onerror = r, s.ontimeout = r, s.onprogress = function() {
          s.getResponseHeader("content-type") !== ln && s.abort();
        }, s.onload = function() {
          a.read(s.response);
        }, s.onloadend = function() {
          a.reloading = !1, a.xhr = null;
        }, o.checkCrossOrigin && pn(i) && n.crossOrigin && (i = hn(i)), s.open("GET", i, !0), s.responseType = "arraybuffer", s.withCredentials = n.crossOrigin === "use-credentials", s.send();
      }
    }
  }, {
    key: "read",
    value: function(i) {
      var a = this.options, n = this.imageData, o = ih(i), s = 0, r = 1, l = 1;
      if (o > 1) {
        this.url = th(i, ln);
        var p = ah(o);
        s = p.rotate, r = p.scaleX, l = p.scaleY;
      }
      a.rotatable && (n.rotate = s), a.scalable && (n.scaleX = r, n.scaleY = l), this.clone();
    }
  }, {
    key: "clone",
    value: function() {
      var i = this.element, a = this.url, n = i.crossOrigin, o = a;
      this.options.checkCrossOrigin && pn(a) && (n || (n = "anonymous"), o = hn(a)), this.crossOrigin = n, this.crossOriginUrl = o;
      var s = document.createElement("img");
      n && (s.crossOrigin = n), s.src = o || a, s.alt = i.alt || "The image to crop", this.image = s, s.onload = this.start.bind(this), s.onerror = this.stop.bind(this), fe(s, Jo), i.parentNode.insertBefore(s, i.nextSibling);
    }
  }, {
    key: "start",
    value: function() {
      var i = this, a = this.image;
      a.onload = null, a.onerror = null, this.sizing = !0;
      var n = Xe.navigator && /(?:iPad|iPhone|iPod).*?AppleWebKit/i.test(Xe.navigator.userAgent), o = function(p, c) {
        ee(i.imageData, {
          naturalWidth: p,
          naturalHeight: c,
          aspectRatio: p / c
        }), i.initialImageData = ee({}, i.imageData), i.sizing = !1, i.sized = !0, i.build();
      };
      if (a.naturalWidth && !n) {
        o(a.naturalWidth, a.naturalHeight);
        return;
      }
      var s = document.createElement("img"), r = document.body || document.documentElement;
      this.sizingImage = s, s.onload = function() {
        o(s.width, s.height), n || r.removeChild(s);
      }, s.src = a.src, n || (s.style.cssText = "left:0;max-height:none!important;max-width:none!important;min-height:0!important;min-width:0!important;opacity:0;position:absolute;top:0;z-index:-1;", r.appendChild(s));
    }
  }, {
    key: "stop",
    value: function() {
      var i = this.image;
      i.onload = null, i.onerror = null, i.parentNode.removeChild(i), this.image = null;
    }
  }, {
    key: "build",
    value: function() {
      if (!(!this.sized || this.ready)) {
        var i = this.element, a = this.options, n = this.image, o = i.parentNode, s = document.createElement("div");
        s.innerHTML = Bp;
        var r = s.querySelector(".".concat(J, "-container")), l = r.querySelector(".".concat(J, "-canvas")), p = r.querySelector(".".concat(J, "-drag-box")), c = r.querySelector(".".concat(J, "-crop-box")), d = c.querySelector(".".concat(J, "-face"));
        this.container = o, this.cropper = r, this.canvas = l, this.dragBox = p, this.cropBox = c, this.viewBox = r.querySelector(".".concat(J, "-view-box")), this.face = d, l.appendChild(n), fe(i, _e), o.insertBefore(r, i.nextSibling), qe(n, Jo), this.initPreview(), this.bind(), a.initialAspectRatio = Math.max(0, a.initialAspectRatio) || NaN, a.aspectRatio = Math.max(0, a.aspectRatio) || NaN, a.viewMode = Math.max(0, Math.min(3, Math.round(a.viewMode))) || 0, fe(c, _e), a.guides || fe(c.getElementsByClassName("".concat(J, "-dashed")), _e), a.center || fe(c.getElementsByClassName("".concat(J, "-center")), _e), a.background && fe(r, "".concat(J, "-bg")), a.highlight || fe(d, Lp), a.cropBoxMovable && (fe(d, _a), ui(d, hi, eo)), a.cropBoxResizable || (fe(c.getElementsByClassName("".concat(J, "-line")), _e), fe(c.getElementsByClassName("".concat(J, "-point")), _e)), this.render(), this.ready = !0, this.setDragMode(a.dragMode), a.autoCrop && this.crop(), this.setData(a.data), Ie(a.ready) && De(i, nn, a.ready, {
          once: !0
        }), Ot(i, nn);
      }
    }
  }, {
    key: "unbuild",
    value: function() {
      if (this.ready) {
        this.ready = !1, this.unbind(), this.resetPreview();
        var i = this.cropper.parentNode;
        i && i.removeChild(this.cropper), qe(this.element, _e);
      }
    }
  }, {
    key: "uncreate",
    value: function() {
      this.ready ? (this.unbuild(), this.ready = !1, this.cropped = !1) : this.sizing ? (this.sizingImage.onload = null, this.sizing = !1, this.sized = !1) : this.reloading ? (this.xhr.onabort = null, this.xhr.abort()) : this.image && this.stop();
    }
    /**
     * Get the no conflict cropper class.
     * @returns {Cropper} The cropper class.
     */
  }], [{
    key: "noConflict",
    value: function() {
      return window.Cropper = dh, e;
    }
    /**
     * Change the default options.
     * @param {Object} options - The new default options.
     */
  }, {
    key: "setDefaults",
    value: function(i) {
      ee(cn, Lt(i) && i);
    }
  }]);
})();
ee(As.prototype, oh, nh, sh, rh, lh, ch);
const Ps = {
  "application/prs.cww": ["cww"],
  "application/prs.xsf+xml": ["xsf"],
  "application/vnd.1000minds.decision-model+xml": ["1km"],
  "application/vnd.3gpp.pic-bw-large": ["plb"],
  "application/vnd.3gpp.pic-bw-small": ["psb"],
  "application/vnd.3gpp.pic-bw-var": ["pvb"],
  "application/vnd.3gpp2.tcap": ["tcap"],
  "application/vnd.3m.post-it-notes": ["pwn"],
  "application/vnd.accpac.simply.aso": ["aso"],
  "application/vnd.accpac.simply.imp": ["imp"],
  "application/vnd.acucobol": ["acu"],
  "application/vnd.acucorp": ["atc", "acutc"],
  "application/vnd.adobe.air-application-installer-package+zip": ["air"],
  "application/vnd.adobe.formscentral.fcdt": ["fcdt"],
  "application/vnd.adobe.fxp": ["fxp", "fxpl"],
  "application/vnd.adobe.xdp+xml": ["xdp"],
  "application/vnd.adobe.xfdf": ["*xfdf"],
  "application/vnd.age": ["age"],
  "application/vnd.ahead.space": ["ahead"],
  "application/vnd.airzip.filesecure.azf": ["azf"],
  "application/vnd.airzip.filesecure.azs": ["azs"],
  "application/vnd.amazon.ebook": ["azw"],
  "application/vnd.americandynamics.acc": ["acc"],
  "application/vnd.amiga.ami": ["ami"],
  "application/vnd.android.package-archive": ["apk"],
  "application/vnd.anser-web-certificate-issue-initiation": ["cii"],
  "application/vnd.anser-web-funds-transfer-initiation": ["fti"],
  "application/vnd.antix.game-component": ["atx"],
  "application/vnd.apple.installer+xml": ["mpkg"],
  "application/vnd.apple.keynote": ["key"],
  "application/vnd.apple.mpegurl": ["m3u8"],
  "application/vnd.apple.numbers": ["numbers"],
  "application/vnd.apple.pages": ["pages"],
  "application/vnd.apple.pkpass": ["pkpass"],
  "application/vnd.aristanetworks.swi": ["swi"],
  "application/vnd.astraea-software.iota": ["iota"],
  "application/vnd.audiograph": ["aep"],
  "application/vnd.autodesk.fbx": ["fbx"],
  "application/vnd.balsamiq.bmml+xml": ["bmml"],
  "application/vnd.blueice.multipass": ["mpm"],
  "application/vnd.bmi": ["bmi"],
  "application/vnd.businessobjects": ["rep"],
  "application/vnd.chemdraw+xml": ["cdxml"],
  "application/vnd.chipnuts.karaoke-mmd": ["mmd"],
  "application/vnd.cinderella": ["cdy"],
  "application/vnd.citationstyles.style+xml": ["csl"],
  "application/vnd.claymore": ["cla"],
  "application/vnd.cloanto.rp9": ["rp9"],
  "application/vnd.clonk.c4group": ["c4g", "c4d", "c4f", "c4p", "c4u"],
  "application/vnd.cluetrust.cartomobile-config": ["c11amc"],
  "application/vnd.cluetrust.cartomobile-config-pkg": ["c11amz"],
  "application/vnd.commonspace": ["csp"],
  "application/vnd.contact.cmsg": ["cdbcmsg"],
  "application/vnd.cosmocaller": ["cmc"],
  "application/vnd.crick.clicker": ["clkx"],
  "application/vnd.crick.clicker.keyboard": ["clkk"],
  "application/vnd.crick.clicker.palette": ["clkp"],
  "application/vnd.crick.clicker.template": ["clkt"],
  "application/vnd.crick.clicker.wordbank": ["clkw"],
  "application/vnd.criticaltools.wbs+xml": ["wbs"],
  "application/vnd.ctc-posml": ["pml"],
  "application/vnd.cups-ppd": ["ppd"],
  "application/vnd.curl.car": ["car"],
  "application/vnd.curl.pcurl": ["pcurl"],
  "application/vnd.dart": ["dart"],
  "application/vnd.data-vision.rdz": ["rdz"],
  "application/vnd.dbf": ["dbf"],
  "application/vnd.dcmp+xml": ["dcmp"],
  "application/vnd.dece.data": ["uvf", "uvvf", "uvd", "uvvd"],
  "application/vnd.dece.ttml+xml": ["uvt", "uvvt"],
  "application/vnd.dece.unspecified": ["uvx", "uvvx"],
  "application/vnd.dece.zip": ["uvz", "uvvz"],
  "application/vnd.denovo.fcselayout-link": ["fe_launch"],
  "application/vnd.dna": ["dna"],
  "application/vnd.dolby.mlp": ["mlp"],
  "application/vnd.dpgraph": ["dpg"],
  "application/vnd.dreamfactory": ["dfac"],
  "application/vnd.ds-keypoint": ["kpxx"],
  "application/vnd.dvb.ait": ["ait"],
  "application/vnd.dvb.service": ["svc"],
  "application/vnd.dynageo": ["geo"],
  "application/vnd.ecowin.chart": ["mag"],
  "application/vnd.enliven": ["nml"],
  "application/vnd.epson.esf": ["esf"],
  "application/vnd.epson.msf": ["msf"],
  "application/vnd.epson.quickanime": ["qam"],
  "application/vnd.epson.salt": ["slt"],
  "application/vnd.epson.ssf": ["ssf"],
  "application/vnd.eszigno3+xml": ["es3", "et3"],
  "application/vnd.ezpix-album": ["ez2"],
  "application/vnd.ezpix-package": ["ez3"],
  "application/vnd.fdf": ["*fdf"],
  "application/vnd.fdsn.mseed": ["mseed"],
  "application/vnd.fdsn.seed": ["seed", "dataless"],
  "application/vnd.flographit": ["gph"],
  "application/vnd.fluxtime.clip": ["ftc"],
  "application/vnd.framemaker": ["fm", "frame", "maker", "book"],
  "application/vnd.frogans.fnc": ["fnc"],
  "application/vnd.frogans.ltf": ["ltf"],
  "application/vnd.fsc.weblaunch": ["fsc"],
  "application/vnd.fujitsu.oasys": ["oas"],
  "application/vnd.fujitsu.oasys2": ["oa2"],
  "application/vnd.fujitsu.oasys3": ["oa3"],
  "application/vnd.fujitsu.oasysgp": ["fg5"],
  "application/vnd.fujitsu.oasysprs": ["bh2"],
  "application/vnd.fujixerox.ddd": ["ddd"],
  "application/vnd.fujixerox.docuworks": ["xdw"],
  "application/vnd.fujixerox.docuworks.binder": ["xbd"],
  "application/vnd.fuzzysheet": ["fzs"],
  "application/vnd.genomatix.tuxedo": ["txd"],
  "application/vnd.geogebra.file": ["ggb"],
  "application/vnd.geogebra.slides": ["ggs"],
  "application/vnd.geogebra.tool": ["ggt"],
  "application/vnd.geometry-explorer": ["gex", "gre"],
  "application/vnd.geonext": ["gxt"],
  "application/vnd.geoplan": ["g2w"],
  "application/vnd.geospace": ["g3w"],
  "application/vnd.gmx": ["gmx"],
  "application/vnd.google-apps.document": ["gdoc"],
  "application/vnd.google-apps.drawing": ["gdraw"],
  "application/vnd.google-apps.form": ["gform"],
  "application/vnd.google-apps.jam": ["gjam"],
  "application/vnd.google-apps.map": ["gmap"],
  "application/vnd.google-apps.presentation": ["gslides"],
  "application/vnd.google-apps.script": ["gscript"],
  "application/vnd.google-apps.site": ["gsite"],
  "application/vnd.google-apps.spreadsheet": ["gsheet"],
  "application/vnd.google-earth.kml+xml": ["kml"],
  "application/vnd.google-earth.kmz": ["kmz"],
  "application/vnd.gov.sk.xmldatacontainer+xml": ["xdcf"],
  "application/vnd.grafeq": ["gqf", "gqs"],
  "application/vnd.groove-account": ["gac"],
  "application/vnd.groove-help": ["ghf"],
  "application/vnd.groove-identity-message": ["gim"],
  "application/vnd.groove-injector": ["grv"],
  "application/vnd.groove-tool-message": ["gtm"],
  "application/vnd.groove-tool-template": ["tpl"],
  "application/vnd.groove-vcard": ["vcg"],
  "application/vnd.hal+xml": ["hal"],
  "application/vnd.handheld-entertainment+xml": ["zmm"],
  "application/vnd.hbci": ["hbci"],
  "application/vnd.hhe.lesson-player": ["les"],
  "application/vnd.hp-hpgl": ["hpgl"],
  "application/vnd.hp-hpid": ["hpid"],
  "application/vnd.hp-hps": ["hps"],
  "application/vnd.hp-jlyt": ["jlt"],
  "application/vnd.hp-pcl": ["pcl"],
  "application/vnd.hp-pclxl": ["pclxl"],
  "application/vnd.hydrostatix.sof-data": ["sfd-hdstx"],
  "application/vnd.ibm.minipay": ["mpy"],
  "application/vnd.ibm.modcap": ["afp", "listafp", "list3820"],
  "application/vnd.ibm.rights-management": ["irm"],
  "application/vnd.ibm.secure-container": ["sc"],
  "application/vnd.iccprofile": ["icc", "icm"],
  "application/vnd.igloader": ["igl"],
  "application/vnd.immervision-ivp": ["ivp"],
  "application/vnd.immervision-ivu": ["ivu"],
  "application/vnd.insors.igm": ["igm"],
  "application/vnd.intercon.formnet": ["xpw", "xpx"],
  "application/vnd.intergeo": ["i2g"],
  "application/vnd.intu.qbo": ["qbo"],
  "application/vnd.intu.qfx": ["qfx"],
  "application/vnd.ipunplugged.rcprofile": ["rcprofile"],
  "application/vnd.irepository.package+xml": ["irp"],
  "application/vnd.is-xpr": ["xpr"],
  "application/vnd.isac.fcs": ["fcs"],
  "application/vnd.jam": ["jam"],
  "application/vnd.jcp.javame.midlet-rms": ["rms"],
  "application/vnd.jisp": ["jisp"],
  "application/vnd.joost.joda-archive": ["joda"],
  "application/vnd.kahootz": ["ktz", "ktr"],
  "application/vnd.kde.karbon": ["karbon"],
  "application/vnd.kde.kchart": ["chrt"],
  "application/vnd.kde.kformula": ["kfo"],
  "application/vnd.kde.kivio": ["flw"],
  "application/vnd.kde.kontour": ["kon"],
  "application/vnd.kde.kpresenter": ["kpr", "kpt"],
  "application/vnd.kde.kspread": ["ksp"],
  "application/vnd.kde.kword": ["kwd", "kwt"],
  "application/vnd.kenameaapp": ["htke"],
  "application/vnd.kidspiration": ["kia"],
  "application/vnd.kinar": ["kne", "knp"],
  "application/vnd.koan": ["skp", "skd", "skt", "skm"],
  "application/vnd.kodak-descriptor": ["sse"],
  "application/vnd.las.las+xml": ["lasxml"],
  "application/vnd.llamagraphics.life-balance.desktop": ["lbd"],
  "application/vnd.llamagraphics.life-balance.exchange+xml": ["lbe"],
  "application/vnd.lotus-1-2-3": ["123"],
  "application/vnd.lotus-approach": ["apr"],
  "application/vnd.lotus-freelance": ["pre"],
  "application/vnd.lotus-notes": ["nsf"],
  "application/vnd.lotus-organizer": ["org"],
  "application/vnd.lotus-screencam": ["scm"],
  "application/vnd.lotus-wordpro": ["lwp"],
  "application/vnd.macports.portpkg": ["portpkg"],
  "application/vnd.mapbox-vector-tile": ["mvt"],
  "application/vnd.mcd": ["mcd"],
  "application/vnd.medcalcdata": ["mc1"],
  "application/vnd.mediastation.cdkey": ["cdkey"],
  "application/vnd.mfer": ["mwf"],
  "application/vnd.mfmp": ["mfm"],
  "application/vnd.micrografx.flo": ["flo"],
  "application/vnd.micrografx.igx": ["igx"],
  "application/vnd.mif": ["mif"],
  "application/vnd.mobius.daf": ["daf"],
  "application/vnd.mobius.dis": ["dis"],
  "application/vnd.mobius.mbk": ["mbk"],
  "application/vnd.mobius.mqy": ["mqy"],
  "application/vnd.mobius.msl": ["msl"],
  "application/vnd.mobius.plc": ["plc"],
  "application/vnd.mobius.txf": ["txf"],
  "application/vnd.mophun.application": ["mpn"],
  "application/vnd.mophun.certificate": ["mpc"],
  "application/vnd.mozilla.xul+xml": ["xul"],
  "application/vnd.ms-artgalry": ["cil"],
  "application/vnd.ms-cab-compressed": ["cab"],
  "application/vnd.ms-excel": ["xls", "xlm", "xla", "xlc", "xlt", "xlw"],
  "application/vnd.ms-excel.addin.macroenabled.12": ["xlam"],
  "application/vnd.ms-excel.sheet.binary.macroenabled.12": ["xlsb"],
  "application/vnd.ms-excel.sheet.macroenabled.12": ["xlsm"],
  "application/vnd.ms-excel.template.macroenabled.12": ["xltm"],
  "application/vnd.ms-fontobject": ["eot"],
  "application/vnd.ms-htmlhelp": ["chm"],
  "application/vnd.ms-ims": ["ims"],
  "application/vnd.ms-lrm": ["lrm"],
  "application/vnd.ms-officetheme": ["thmx"],
  "application/vnd.ms-outlook": ["msg"],
  "application/vnd.ms-pki.seccat": ["cat"],
  "application/vnd.ms-pki.stl": ["*stl"],
  "application/vnd.ms-powerpoint": ["ppt", "pps", "pot"],
  "application/vnd.ms-powerpoint.addin.macroenabled.12": ["ppam"],
  "application/vnd.ms-powerpoint.presentation.macroenabled.12": ["pptm"],
  "application/vnd.ms-powerpoint.slide.macroenabled.12": ["sldm"],
  "application/vnd.ms-powerpoint.slideshow.macroenabled.12": ["ppsm"],
  "application/vnd.ms-powerpoint.template.macroenabled.12": ["potm"],
  "application/vnd.ms-project": ["*mpp", "mpt"],
  "application/vnd.ms-visio.viewer": ["vdx"],
  "application/vnd.ms-word.document.macroenabled.12": ["docm"],
  "application/vnd.ms-word.template.macroenabled.12": ["dotm"],
  "application/vnd.ms-works": ["wps", "wks", "wcm", "wdb"],
  "application/vnd.ms-wpl": ["wpl"],
  "application/vnd.ms-xpsdocument": ["xps"],
  "application/vnd.mseq": ["mseq"],
  "application/vnd.musician": ["mus"],
  "application/vnd.muvee.style": ["msty"],
  "application/vnd.mynfc": ["taglet"],
  "application/vnd.nato.bindingdataobject+xml": ["bdo"],
  "application/vnd.neurolanguage.nlu": ["nlu"],
  "application/vnd.nitf": ["ntf", "nitf"],
  "application/vnd.noblenet-directory": ["nnd"],
  "application/vnd.noblenet-sealer": ["nns"],
  "application/vnd.noblenet-web": ["nnw"],
  "application/vnd.nokia.n-gage.ac+xml": ["*ac"],
  "application/vnd.nokia.n-gage.data": ["ngdat"],
  "application/vnd.nokia.n-gage.symbian.install": ["n-gage"],
  "application/vnd.nokia.radio-preset": ["rpst"],
  "application/vnd.nokia.radio-presets": ["rpss"],
  "application/vnd.novadigm.edm": ["edm"],
  "application/vnd.novadigm.edx": ["edx"],
  "application/vnd.novadigm.ext": ["ext"],
  "application/vnd.oasis.opendocument.chart": ["odc"],
  "application/vnd.oasis.opendocument.chart-template": ["otc"],
  "application/vnd.oasis.opendocument.database": ["odb"],
  "application/vnd.oasis.opendocument.formula": ["odf"],
  "application/vnd.oasis.opendocument.formula-template": ["odft"],
  "application/vnd.oasis.opendocument.graphics": ["odg"],
  "application/vnd.oasis.opendocument.graphics-template": ["otg"],
  "application/vnd.oasis.opendocument.image": ["odi"],
  "application/vnd.oasis.opendocument.image-template": ["oti"],
  "application/vnd.oasis.opendocument.presentation": ["odp"],
  "application/vnd.oasis.opendocument.presentation-template": ["otp"],
  "application/vnd.oasis.opendocument.spreadsheet": ["ods"],
  "application/vnd.oasis.opendocument.spreadsheet-template": ["ots"],
  "application/vnd.oasis.opendocument.text": ["odt"],
  "application/vnd.oasis.opendocument.text-master": ["odm"],
  "application/vnd.oasis.opendocument.text-template": ["ott"],
  "application/vnd.oasis.opendocument.text-web": ["oth"],
  "application/vnd.olpc-sugar": ["xo"],
  "application/vnd.oma.dd2+xml": ["dd2"],
  "application/vnd.openblox.game+xml": ["obgx"],
  "application/vnd.openofficeorg.extension": ["oxt"],
  "application/vnd.openstreetmap.data+xml": ["osm"],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [
    "pptx"
  ],
  "application/vnd.openxmlformats-officedocument.presentationml.slide": [
    "sldx"
  ],
  "application/vnd.openxmlformats-officedocument.presentationml.slideshow": [
    "ppsx"
  ],
  "application/vnd.openxmlformats-officedocument.presentationml.template": [
    "potx"
  ],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ["xlsx"],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.template": [
    "xltx"
  ],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    "docx"
  ],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.template": [
    "dotx"
  ],
  "application/vnd.osgeo.mapguide.package": ["mgp"],
  "application/vnd.osgi.dp": ["dp"],
  "application/vnd.osgi.subsystem": ["esa"],
  "application/vnd.palm": ["pdb", "pqa", "oprc"],
  "application/vnd.pawaafile": ["paw"],
  "application/vnd.pg.format": ["str"],
  "application/vnd.pg.osasli": ["ei6"],
  "application/vnd.picsel": ["efif"],
  "application/vnd.pmi.widget": ["wg"],
  "application/vnd.pocketlearn": ["plf"],
  "application/vnd.powerbuilder6": ["pbd"],
  "application/vnd.previewsystems.box": ["box"],
  "application/vnd.procrate.brushset": ["brushset"],
  "application/vnd.procreate.brush": ["brush"],
  "application/vnd.procreate.dream": ["drm"],
  "application/vnd.proteus.magazine": ["mgz"],
  "application/vnd.publishare-delta-tree": ["qps"],
  "application/vnd.pvi.ptid1": ["ptid"],
  "application/vnd.pwg-xhtml-print+xml": ["xhtm"],
  "application/vnd.quark.quarkxpress": [
    "qxd",
    "qxt",
    "qwd",
    "qwt",
    "qxl",
    "qxb"
  ],
  "application/vnd.rar": ["rar"],
  "application/vnd.realvnc.bed": ["bed"],
  "application/vnd.recordare.musicxml": ["mxl"],
  "application/vnd.recordare.musicxml+xml": ["musicxml"],
  "application/vnd.rig.cryptonote": ["cryptonote"],
  "application/vnd.rim.cod": ["cod"],
  "application/vnd.rn-realmedia": ["rm"],
  "application/vnd.rn-realmedia-vbr": ["rmvb"],
  "application/vnd.route66.link66+xml": ["link66"],
  "application/vnd.sailingtracker.track": ["st"],
  "application/vnd.seemail": ["see"],
  "application/vnd.sema": ["sema"],
  "application/vnd.semd": ["semd"],
  "application/vnd.semf": ["semf"],
  "application/vnd.shana.informed.formdata": ["ifm"],
  "application/vnd.shana.informed.formtemplate": ["itp"],
  "application/vnd.shana.informed.interchange": ["iif"],
  "application/vnd.shana.informed.package": ["ipk"],
  "application/vnd.simtech-mindmapper": ["twd", "twds"],
  "application/vnd.smaf": ["mmf"],
  "application/vnd.smart.teacher": ["teacher"],
  "application/vnd.software602.filler.form+xml": ["fo"],
  "application/vnd.solent.sdkm+xml": ["sdkm", "sdkd"],
  "application/vnd.spotfire.dxp": ["dxp"],
  "application/vnd.spotfire.sfs": ["sfs"],
  "application/vnd.stardivision.calc": ["sdc"],
  "application/vnd.stardivision.draw": ["sda"],
  "application/vnd.stardivision.impress": ["sdd"],
  "application/vnd.stardivision.math": ["smf"],
  "application/vnd.stardivision.writer": ["sdw", "vor"],
  "application/vnd.stardivision.writer-global": ["sgl"],
  "application/vnd.stepmania.package": ["smzip"],
  "application/vnd.stepmania.stepchart": ["sm"],
  "application/vnd.sun.wadl+xml": ["wadl"],
  "application/vnd.sun.xml.calc": ["sxc"],
  "application/vnd.sun.xml.calc.template": ["stc"],
  "application/vnd.sun.xml.draw": ["sxd"],
  "application/vnd.sun.xml.draw.template": ["std"],
  "application/vnd.sun.xml.impress": ["sxi"],
  "application/vnd.sun.xml.impress.template": ["sti"],
  "application/vnd.sun.xml.math": ["sxm"],
  "application/vnd.sun.xml.writer": ["sxw"],
  "application/vnd.sun.xml.writer.global": ["sxg"],
  "application/vnd.sun.xml.writer.template": ["stw"],
  "application/vnd.sus-calendar": ["sus", "susp"],
  "application/vnd.svd": ["svd"],
  "application/vnd.symbian.install": ["sis", "sisx"],
  "application/vnd.syncml+xml": ["xsm"],
  "application/vnd.syncml.dm+wbxml": ["bdm"],
  "application/vnd.syncml.dm+xml": ["xdm"],
  "application/vnd.syncml.dmddf+xml": ["ddf"],
  "application/vnd.tao.intent-module-archive": ["tao"],
  "application/vnd.tcpdump.pcap": ["pcap", "cap", "dmp"],
  "application/vnd.tmobile-livetv": ["tmo"],
  "application/vnd.trid.tpt": ["tpt"],
  "application/vnd.triscape.mxs": ["mxs"],
  "application/vnd.trueapp": ["tra"],
  "application/vnd.ufdl": ["ufd", "ufdl"],
  "application/vnd.uiq.theme": ["utz"],
  "application/vnd.umajin": ["umj"],
  "application/vnd.unity": ["unityweb"],
  "application/vnd.uoml+xml": ["uoml", "uo"],
  "application/vnd.vcx": ["vcx"],
  "application/vnd.visio": ["vsd", "vst", "vss", "vsw", "vsdx", "vtx"],
  "application/vnd.visionary": ["vis"],
  "application/vnd.vsf": ["vsf"],
  "application/vnd.wap.wbxml": ["wbxml"],
  "application/vnd.wap.wmlc": ["wmlc"],
  "application/vnd.wap.wmlscriptc": ["wmlsc"],
  "application/vnd.webturbo": ["wtb"],
  "application/vnd.wolfram.player": ["nbp"],
  "application/vnd.wordperfect": ["wpd"],
  "application/vnd.wqd": ["wqd"],
  "application/vnd.wt.stf": ["stf"],
  "application/vnd.xara": ["xar"],
  "application/vnd.xfdl": ["xfdl"],
  "application/vnd.yamaha.hv-dic": ["hvd"],
  "application/vnd.yamaha.hv-script": ["hvs"],
  "application/vnd.yamaha.hv-voice": ["hvp"],
  "application/vnd.yamaha.openscoreformat": ["osf"],
  "application/vnd.yamaha.openscoreformat.osfpvg+xml": ["osfpvg"],
  "application/vnd.yamaha.smaf-audio": ["saf"],
  "application/vnd.yamaha.smaf-phrase": ["spf"],
  "application/vnd.yellowriver-custom-menu": ["cmp"],
  "application/vnd.zul": ["zir", "zirz"],
  "application/vnd.zzazz.deck+xml": ["zaz"],
  "application/x-7z-compressed": ["7z"],
  "application/x-abiword": ["abw"],
  "application/x-ace-compressed": ["ace"],
  "application/x-apple-diskimage": ["*dmg"],
  "application/x-arj": ["arj"],
  "application/x-authorware-bin": ["aab", "x32", "u32", "vox"],
  "application/x-authorware-map": ["aam"],
  "application/x-authorware-seg": ["aas"],
  "application/x-bcpio": ["bcpio"],
  "application/x-bdoc": ["*bdoc"],
  "application/x-bittorrent": ["torrent"],
  "application/x-blender": ["blend"],
  "application/x-blorb": ["blb", "blorb"],
  "application/x-bzip": ["bz"],
  "application/x-bzip2": ["bz2", "boz"],
  "application/x-cbr": ["cbr", "cba", "cbt", "cbz", "cb7"],
  "application/x-cdlink": ["vcd"],
  "application/x-cfs-compressed": ["cfs"],
  "application/x-chat": ["chat"],
  "application/x-chess-pgn": ["pgn"],
  "application/x-chrome-extension": ["crx"],
  "application/x-cocoa": ["cco"],
  "application/x-compressed": ["*rar"],
  "application/x-conference": ["nsc"],
  "application/x-cpio": ["cpio"],
  "application/x-csh": ["csh"],
  "application/x-debian-package": ["*deb", "udeb"],
  "application/x-dgc-compressed": ["dgc"],
  "application/x-director": [
    "dir",
    "dcr",
    "dxr",
    "cst",
    "cct",
    "cxt",
    "w3d",
    "fgd",
    "swa"
  ],
  "application/x-doom": ["wad"],
  "application/x-dtbncx+xml": ["ncx"],
  "application/x-dtbook+xml": ["dtb"],
  "application/x-dtbresource+xml": ["res"],
  "application/x-dvi": ["dvi"],
  "application/x-envoy": ["evy"],
  "application/x-eva": ["eva"],
  "application/x-font-bdf": ["bdf"],
  "application/x-font-ghostscript": ["gsf"],
  "application/x-font-linux-psf": ["psf"],
  "application/x-font-pcf": ["pcf"],
  "application/x-font-snf": ["snf"],
  "application/x-font-type1": ["pfa", "pfb", "pfm", "afm"],
  "application/x-freearc": ["arc"],
  "application/x-futuresplash": ["spl"],
  "application/x-gca-compressed": ["gca"],
  "application/x-glulx": ["ulx"],
  "application/x-gnumeric": ["gnumeric"],
  "application/x-gramps-xml": ["gramps"],
  "application/x-gtar": ["gtar"],
  "application/x-hdf": ["hdf"],
  "application/x-httpd-php": ["php"],
  "application/x-install-instructions": ["install"],
  "application/x-ipynb+json": ["ipynb"],
  "application/x-iso9660-image": ["*iso"],
  "application/x-iwork-keynote-sffkey": ["*key"],
  "application/x-iwork-numbers-sffnumbers": ["*numbers"],
  "application/x-iwork-pages-sffpages": ["*pages"],
  "application/x-java-archive-diff": ["jardiff"],
  "application/x-java-jnlp-file": ["jnlp"],
  "application/x-keepass2": ["kdbx"],
  "application/x-latex": ["latex"],
  "application/x-lua-bytecode": ["luac"],
  "application/x-lzh-compressed": ["lzh", "lha"],
  "application/x-makeself": ["run"],
  "application/x-mie": ["mie"],
  "application/x-mobipocket-ebook": ["*prc", "mobi"],
  "application/x-ms-application": ["application"],
  "application/x-ms-shortcut": ["lnk"],
  "application/x-ms-wmd": ["wmd"],
  "application/x-ms-wmz": ["wmz"],
  "application/x-ms-xbap": ["xbap"],
  "application/x-msaccess": ["mdb"],
  "application/x-msbinder": ["obd"],
  "application/x-mscardfile": ["crd"],
  "application/x-msclip": ["clp"],
  "application/x-msdos-program": ["*exe"],
  "application/x-msdownload": ["*exe", "*dll", "com", "bat", "*msi"],
  "application/x-msmediaview": ["mvb", "m13", "m14"],
  "application/x-msmetafile": ["*wmf", "*wmz", "*emf", "emz"],
  "application/x-msmoney": ["mny"],
  "application/x-mspublisher": ["pub"],
  "application/x-msschedule": ["scd"],
  "application/x-msterminal": ["trm"],
  "application/x-mswrite": ["wri"],
  "application/x-netcdf": ["nc", "cdf"],
  "application/x-ns-proxy-autoconfig": ["pac"],
  "application/x-nzb": ["nzb"],
  "application/x-perl": ["pl", "pm"],
  "application/x-pilot": ["*prc", "*pdb"],
  "application/x-pkcs12": ["p12", "pfx"],
  "application/x-pkcs7-certificates": ["p7b", "spc"],
  "application/x-pkcs7-certreqresp": ["p7r"],
  "application/x-rar-compressed": ["*rar"],
  "application/x-redhat-package-manager": ["rpm"],
  "application/x-research-info-systems": ["ris"],
  "application/x-sea": ["sea"],
  "application/x-sh": ["sh"],
  "application/x-shar": ["shar"],
  "application/x-shockwave-flash": ["swf"],
  "application/x-silverlight-app": ["xap"],
  "application/x-sql": ["*sql"],
  "application/x-stuffit": ["sit"],
  "application/x-stuffitx": ["sitx"],
  "application/x-subrip": ["srt"],
  "application/x-sv4cpio": ["sv4cpio"],
  "application/x-sv4crc": ["sv4crc"],
  "application/x-t3vm-image": ["t3"],
  "application/x-tads": ["gam"],
  "application/x-tar": ["tar"],
  "application/x-tcl": ["tcl", "tk"],
  "application/x-tex": ["tex"],
  "application/x-tex-tfm": ["tfm"],
  "application/x-texinfo": ["texinfo", "texi"],
  "application/x-tgif": ["*obj"],
  "application/x-ustar": ["ustar"],
  "application/x-virtualbox-hdd": ["hdd"],
  "application/x-virtualbox-ova": ["ova"],
  "application/x-virtualbox-ovf": ["ovf"],
  "application/x-virtualbox-vbox": ["vbox"],
  "application/x-virtualbox-vbox-extpack": ["vbox-extpack"],
  "application/x-virtualbox-vdi": ["vdi"],
  "application/x-virtualbox-vhd": ["vhd"],
  "application/x-virtualbox-vmdk": ["vmdk"],
  "application/x-wais-source": ["src"],
  "application/x-web-app-manifest+json": ["webapp"],
  "application/x-x509-ca-cert": ["der", "crt", "pem"],
  "application/x-xfig": ["fig"],
  "application/x-xliff+xml": ["*xlf"],
  "application/x-xpinstall": ["xpi"],
  "application/x-xz": ["xz"],
  "application/x-zip-compressed": ["*zip"],
  "application/x-zmachine": ["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"],
  "audio/vnd.dece.audio": ["uva", "uvva"],
  "audio/vnd.digital-winds": ["eol"],
  "audio/vnd.dra": ["dra"],
  "audio/vnd.dts": ["dts"],
  "audio/vnd.dts.hd": ["dtshd"],
  "audio/vnd.lucent.voice": ["lvp"],
  "audio/vnd.ms-playready.media.pya": ["pya"],
  "audio/vnd.nuera.ecelp4800": ["ecelp4800"],
  "audio/vnd.nuera.ecelp7470": ["ecelp7470"],
  "audio/vnd.nuera.ecelp9600": ["ecelp9600"],
  "audio/vnd.rip": ["rip"],
  "audio/x-aac": ["*aac"],
  "audio/x-aiff": ["aif", "aiff", "aifc"],
  "audio/x-caf": ["caf"],
  "audio/x-flac": ["flac"],
  "audio/x-m4a": ["*m4a"],
  "audio/x-matroska": ["mka"],
  "audio/x-mpegurl": ["m3u"],
  "audio/x-ms-wax": ["wax"],
  "audio/x-ms-wma": ["wma"],
  "audio/x-pn-realaudio": ["ram", "ra"],
  "audio/x-pn-realaudio-plugin": ["rmp"],
  "audio/x-realaudio": ["*ra"],
  "audio/x-wav": ["*wav"],
  "chemical/x-cdx": ["cdx"],
  "chemical/x-cif": ["cif"],
  "chemical/x-cmdf": ["cmdf"],
  "chemical/x-cml": ["cml"],
  "chemical/x-csml": ["csml"],
  "chemical/x-xyz": ["xyz"],
  "image/prs.btif": ["btif", "btf"],
  "image/prs.pti": ["pti"],
  "image/vnd.adobe.photoshop": ["psd"],
  "image/vnd.airzip.accelerator.azv": ["azv"],
  "image/vnd.blockfact.facti": ["facti"],
  "image/vnd.dece.graphic": ["uvi", "uvvi", "uvg", "uvvg"],
  "image/vnd.djvu": ["djvu", "djv"],
  "image/vnd.dvb.subtitle": ["*sub"],
  "image/vnd.dwg": ["dwg"],
  "image/vnd.dxf": ["dxf"],
  "image/vnd.fastbidsheet": ["fbs"],
  "image/vnd.fpx": ["fpx"],
  "image/vnd.fst": ["fst"],
  "image/vnd.fujixerox.edmics-mmr": ["mmr"],
  "image/vnd.fujixerox.edmics-rlc": ["rlc"],
  "image/vnd.microsoft.icon": ["ico"],
  "image/vnd.ms-dds": ["dds"],
  "image/vnd.ms-modi": ["mdi"],
  "image/vnd.ms-photo": ["wdp"],
  "image/vnd.net-fpx": ["npx"],
  "image/vnd.pco.b16": ["b16"],
  "image/vnd.tencent.tap": ["tap"],
  "image/vnd.valve.source.texture": ["vtf"],
  "image/vnd.wap.wbmp": ["wbmp"],
  "image/vnd.xiff": ["xif"],
  "image/vnd.zbrush.pcx": ["pcx"],
  "image/x-3ds": ["3ds"],
  "image/x-adobe-dng": ["dng"],
  "image/x-cmu-raster": ["ras"],
  "image/x-cmx": ["cmx"],
  "image/x-freehand": ["fh", "fhc", "fh4", "fh5", "fh7"],
  "image/x-icon": ["*ico"],
  "image/x-jng": ["jng"],
  "image/x-mrsid-image": ["sid"],
  "image/x-ms-bmp": ["*bmp"],
  "image/x-pcx": ["*pcx"],
  "image/x-pict": ["pic", "pct"],
  "image/x-portable-anymap": ["pnm"],
  "image/x-portable-bitmap": ["pbm"],
  "image/x-portable-graymap": ["pgm"],
  "image/x-portable-pixmap": ["ppm"],
  "image/x-rgb": ["rgb"],
  "image/x-tga": ["tga"],
  "image/x-xbitmap": ["xbm"],
  "image/x-xpixmap": ["xpm"],
  "image/x-xwindowdump": ["xwd"],
  "message/vnd.wfa.wsc": ["wsc"],
  "model/vnd.bary": ["bary"],
  "model/vnd.cld": ["cld"],
  "model/vnd.collada+xml": ["dae"],
  "model/vnd.dwf": ["dwf"],
  "model/vnd.gdl": ["gdl"],
  "model/vnd.gtw": ["gtw"],
  "model/vnd.mts": ["*mts"],
  "model/vnd.opengex": ["ogex"],
  "model/vnd.parasolid.transmit.binary": ["x_b"],
  "model/vnd.parasolid.transmit.text": ["x_t"],
  "model/vnd.pytha.pyox": ["pyo", "pyox"],
  "model/vnd.sap.vds": ["vds"],
  "model/vnd.usda": ["usda"],
  "model/vnd.usdz+zip": ["usdz"],
  "model/vnd.valve.source.compiled-map": ["bsp"],
  "model/vnd.vtu": ["vtu"],
  "text/prs.lines.tag": ["dsc"],
  "text/vnd.curl": ["curl"],
  "text/vnd.curl.dcurl": ["dcurl"],
  "text/vnd.curl.mcurl": ["mcurl"],
  "text/vnd.curl.scurl": ["scurl"],
  "text/vnd.dvb.subtitle": ["sub"],
  "text/vnd.familysearch.gedcom": ["ged"],
  "text/vnd.fly": ["fly"],
  "text/vnd.fmi.flexstor": ["flx"],
  "text/vnd.graphviz": ["gv"],
  "text/vnd.in3d.3dml": ["3dml"],
  "text/vnd.in3d.spot": ["spot"],
  "text/vnd.sun.j2me.app-descriptor": ["jad"],
  "text/vnd.wap.wml": ["wml"],
  "text/vnd.wap.wmlscript": ["wmls"],
  "text/x-asm": ["s", "asm"],
  "text/x-c": ["c", "cc", "cxx", "cpp", "h", "hh", "dic"],
  "text/x-component": ["htc"],
  "text/x-fortran": ["f", "for", "f77", "f90"],
  "text/x-handlebars-template": ["hbs"],
  "text/x-java-source": ["java"],
  "text/x-lua": ["lua"],
  "text/x-markdown": ["mkd"],
  "text/x-nfo": ["nfo"],
  "text/x-opml": ["opml"],
  "text/x-org": ["*org"],
  "text/x-pascal": ["p", "pas"],
  "text/x-processing": ["pde"],
  "text/x-sass": ["sass"],
  "text/x-scss": ["scss"],
  "text/x-setext": ["etx"],
  "text/x-sfv": ["sfv"],
  "text/x-suse-ymp": ["ymp"],
  "text/x-uuencode": ["uu"],
  "text/x-vcalendar": ["vcs"],
  "text/x-vcard": ["vcf"],
  "video/vnd.dece.hd": ["uvh", "uvvh"],
  "video/vnd.dece.mobile": ["uvm", "uvvm"],
  "video/vnd.dece.pd": ["uvp", "uvvp"],
  "video/vnd.dece.sd": ["uvs", "uvvs"],
  "video/vnd.dece.video": ["uvv", "uvvv"],
  "video/vnd.dvb.file": ["dvb"],
  "video/vnd.fvt": ["fvt"],
  "video/vnd.mpegurl": ["mxu", "m4u"],
  "video/vnd.ms-playready.media.pyv": ["pyv"],
  "video/vnd.uvvu.mp4": ["uvu", "uvvu"],
  "video/vnd.vivo": ["viv"],
  "video/x-f4v": ["f4v"],
  "video/x-fli": ["fli"],
  "video/x-flv": ["flv"],
  "video/x-m4v": ["m4v"],
  "video/x-matroska": ["mkv", "mk3d", "mks"],
  "video/x-mng": ["mng"],
  "video/x-ms-asf": ["asf", "asx"],
  "video/x-ms-vob": ["vob"],
  "video/x-ms-wm": ["wm"],
  "video/x-ms-wmv": ["wmv"],
  "video/x-ms-wmx": ["wmx"],
  "video/x-ms-wvx": ["wvx"],
  "video/x-msvideo": ["avi"],
  "video/x-sgi-movie": ["movie"],
  "video/x-smv": ["smv"],
  "x-conference/x-cooltalk": ["ice"]
};
Object.freeze(Ps);
const zs = {
  "application/andrew-inset": ["ez"],
  "application/appinstaller": ["appinstaller"],
  "application/applixware": ["aw"],
  "application/appx": ["appx"],
  "application/appxbundle": ["appxbundle"],
  "application/atom+xml": ["atom"],
  "application/atomcat+xml": ["atomcat"],
  "application/atomdeleted+xml": ["atomdeleted"],
  "application/atomsvc+xml": ["atomsvc"],
  "application/atsc-dwd+xml": ["dwd"],
  "application/atsc-held+xml": ["held"],
  "application/atsc-rsat+xml": ["rsat"],
  "application/automationml-aml+xml": ["aml"],
  "application/automationml-amlx+zip": ["amlx"],
  "application/bdoc": ["bdoc"],
  "application/calendar+xml": ["xcs"],
  "application/ccxml+xml": ["ccxml"],
  "application/cdfx+xml": ["cdfx"],
  "application/cdmi-capability": ["cdmia"],
  "application/cdmi-container": ["cdmic"],
  "application/cdmi-domain": ["cdmid"],
  "application/cdmi-object": ["cdmio"],
  "application/cdmi-queue": ["cdmiq"],
  "application/cpl+xml": ["cpl"],
  "application/cu-seeme": ["cu"],
  "application/cwl": ["cwl"],
  "application/dash+xml": ["mpd"],
  "application/dash-patch+xml": ["mpp"],
  "application/davmount+xml": ["davmount"],
  "application/dicom": ["dcm"],
  "application/docbook+xml": ["dbk"],
  "application/dssc+der": ["dssc"],
  "application/dssc+xml": ["xdssc"],
  "application/ecmascript": ["ecma"],
  "application/emma+xml": ["emma"],
  "application/emotionml+xml": ["emotionml"],
  "application/epub+zip": ["epub"],
  "application/exi": ["exi"],
  "application/express": ["exp"],
  "application/fdf": ["fdf"],
  "application/fdt+xml": ["fdt"],
  "application/font-tdpfr": ["pfr"],
  "application/geo+json": ["geojson"],
  "application/gml+xml": ["gml"],
  "application/gpx+xml": ["gpx"],
  "application/gxf": ["gxf"],
  "application/gzip": ["gz"],
  "application/hjson": ["hjson"],
  "application/hyperstudio": ["stk"],
  "application/inkml+xml": ["ink", "inkml"],
  "application/ipfix": ["ipfix"],
  "application/its+xml": ["its"],
  "application/java-archive": ["jar", "war", "ear"],
  "application/java-serialized-object": ["ser"],
  "application/java-vm": ["class"],
  "application/javascript": ["*js"],
  "application/json": ["json", "map"],
  "application/json5": ["json5"],
  "application/jsonml+json": ["jsonml"],
  "application/ld+json": ["jsonld"],
  "application/lgr+xml": ["lgr"],
  "application/lost+xml": ["lostxml"],
  "application/mac-binhex40": ["hqx"],
  "application/mac-compactpro": ["cpt"],
  "application/mads+xml": ["mads"],
  "application/manifest+json": ["webmanifest"],
  "application/marc": ["mrc"],
  "application/marcxml+xml": ["mrcx"],
  "application/mathematica": ["ma", "nb", "mb"],
  "application/mathml+xml": ["mathml"],
  "application/mbox": ["mbox"],
  "application/media-policy-dataset+xml": ["mpf"],
  "application/mediaservercontrol+xml": ["mscml"],
  "application/metalink+xml": ["metalink"],
  "application/metalink4+xml": ["meta4"],
  "application/mets+xml": ["mets"],
  "application/mmt-aei+xml": ["maei"],
  "application/mmt-usd+xml": ["musd"],
  "application/mods+xml": ["mods"],
  "application/mp21": ["m21", "mp21"],
  "application/mp4": ["*mp4", "*mpg4", "mp4s", "m4p"],
  "application/msix": ["msix"],
  "application/msixbundle": ["msixbundle"],
  "application/msword": ["doc", "dot"],
  "application/mxf": ["mxf"],
  "application/n-quads": ["nq"],
  "application/n-triples": ["nt"],
  "application/node": ["cjs"],
  "application/octet-stream": [
    "bin",
    "dms",
    "lrf",
    "mar",
    "so",
    "dist",
    "distz",
    "pkg",
    "bpk",
    "dump",
    "elc",
    "deploy",
    "exe",
    "dll",
    "deb",
    "dmg",
    "iso",
    "img",
    "msi",
    "msp",
    "msm",
    "buffer"
  ],
  "application/oda": ["oda"],
  "application/oebps-package+xml": ["opf"],
  "application/ogg": ["ogx"],
  "application/omdoc+xml": ["omdoc"],
  "application/onenote": [
    "onetoc",
    "onetoc2",
    "onetmp",
    "onepkg",
    "one",
    "onea"
  ],
  "application/oxps": ["oxps"],
  "application/p2p-overlay+xml": ["relo"],
  "application/patch-ops-error+xml": ["xer"],
  "application/pdf": ["pdf"],
  "application/pgp-encrypted": ["pgp"],
  "application/pgp-keys": ["asc"],
  "application/pgp-signature": ["sig", "*asc"],
  "application/pics-rules": ["prf"],
  "application/pkcs10": ["p10"],
  "application/pkcs7-mime": ["p7m", "p7c"],
  "application/pkcs7-signature": ["p7s"],
  "application/pkcs8": ["p8"],
  "application/pkix-attr-cert": ["ac"],
  "application/pkix-cert": ["cer"],
  "application/pkix-crl": ["crl"],
  "application/pkix-pkipath": ["pkipath"],
  "application/pkixcmp": ["pki"],
  "application/pls+xml": ["pls"],
  "application/postscript": ["ai", "eps", "ps"],
  "application/provenance+xml": ["provx"],
  "application/pskc+xml": ["pskcxml"],
  "application/raml+yaml": ["raml"],
  "application/rdf+xml": ["rdf", "owl"],
  "application/reginfo+xml": ["rif"],
  "application/relax-ng-compact-syntax": ["rnc"],
  "application/resource-lists+xml": ["rl"],
  "application/resource-lists-diff+xml": ["rld"],
  "application/rls-services+xml": ["rs"],
  "application/route-apd+xml": ["rapd"],
  "application/route-s-tsid+xml": ["sls"],
  "application/route-usd+xml": ["rusd"],
  "application/rpki-ghostbusters": ["gbr"],
  "application/rpki-manifest": ["mft"],
  "application/rpki-roa": ["roa"],
  "application/rsd+xml": ["rsd"],
  "application/rss+xml": ["rss"],
  "application/rtf": ["rtf"],
  "application/sbml+xml": ["sbml"],
  "application/scvp-cv-request": ["scq"],
  "application/scvp-cv-response": ["scs"],
  "application/scvp-vp-request": ["spq"],
  "application/scvp-vp-response": ["spp"],
  "application/sdp": ["sdp"],
  "application/senml+xml": ["senmlx"],
  "application/sensml+xml": ["sensmlx"],
  "application/set-payment-initiation": ["setpay"],
  "application/set-registration-initiation": ["setreg"],
  "application/shf+xml": ["shf"],
  "application/sieve": ["siv", "sieve"],
  "application/smil+xml": ["smi", "smil"],
  "application/sparql-query": ["rq"],
  "application/sparql-results+xml": ["srx"],
  "application/sql": ["sql"],
  "application/srgs": ["gram"],
  "application/srgs+xml": ["grxml"],
  "application/sru+xml": ["sru"],
  "application/ssdl+xml": ["ssdl"],
  "application/ssml+xml": ["ssml"],
  "application/swid+xml": ["swidtag"],
  "application/tei+xml": ["tei", "teicorpus"],
  "application/thraud+xml": ["tfi"],
  "application/timestamped-data": ["tsd"],
  "application/toml": ["toml"],
  "application/trig": ["trig"],
  "application/ttml+xml": ["ttml"],
  "application/ubjson": ["ubj"],
  "application/urc-ressheet+xml": ["rsheet"],
  "application/urc-targetdesc+xml": ["td"],
  "application/voicexml+xml": ["vxml"],
  "application/wasm": ["wasm"],
  "application/watcherinfo+xml": ["wif"],
  "application/widget": ["wgt"],
  "application/winhlp": ["hlp"],
  "application/wsdl+xml": ["wsdl"],
  "application/wspolicy+xml": ["wspolicy"],
  "application/xaml+xml": ["xaml"],
  "application/xcap-att+xml": ["xav"],
  "application/xcap-caps+xml": ["xca"],
  "application/xcap-diff+xml": ["xdf"],
  "application/xcap-el+xml": ["xel"],
  "application/xcap-ns+xml": ["xns"],
  "application/xenc+xml": ["xenc"],
  "application/xfdf": ["xfdf"],
  "application/xhtml+xml": ["xhtml", "xht"],
  "application/xliff+xml": ["xlf"],
  "application/xml": ["xml", "xsl", "xsd", "rng"],
  "application/xml-dtd": ["dtd"],
  "application/xop+xml": ["xop"],
  "application/xproc+xml": ["xpl"],
  "application/xslt+xml": ["*xsl", "xslt"],
  "application/xspf+xml": ["xspf"],
  "application/xv+xml": ["mxml", "xhvml", "xvml", "xvm"],
  "application/yang": ["yang"],
  "application/yin+xml": ["yin"],
  "application/zip": ["zip"],
  "application/zip+dotlottie": ["lottie"],
  "audio/3gpp": ["*3gpp"],
  "audio/aac": ["adts", "aac"],
  "audio/adpcm": ["adp"],
  "audio/amr": ["amr"],
  "audio/basic": ["au", "snd"],
  "audio/midi": ["mid", "midi", "kar", "rmi"],
  "audio/mobile-xmf": ["mxmf"],
  "audio/mp3": ["*mp3"],
  "audio/mp4": ["m4a", "mp4a", "m4b"],
  "audio/mpeg": ["mpga", "mp2", "mp2a", "mp3", "m2a", "m3a"],
  "audio/ogg": ["oga", "ogg", "spx", "opus"],
  "audio/s3m": ["s3m"],
  "audio/silk": ["sil"],
  "audio/wav": ["wav"],
  "audio/wave": ["*wav"],
  "audio/webm": ["weba"],
  "audio/xm": ["xm"],
  "font/collection": ["ttc"],
  "font/otf": ["otf"],
  "font/ttf": ["ttf"],
  "font/woff": ["woff"],
  "font/woff2": ["woff2"],
  "image/aces": ["exr"],
  "image/apng": ["apng"],
  "image/avci": ["avci"],
  "image/avcs": ["avcs"],
  "image/avif": ["avif"],
  "image/bmp": ["bmp", "dib"],
  "image/cgm": ["cgm"],
  "image/dicom-rle": ["drle"],
  "image/dpx": ["dpx"],
  "image/emf": ["emf"],
  "image/fits": ["fits"],
  "image/g3fax": ["g3"],
  "image/gif": ["gif"],
  "image/heic": ["heic"],
  "image/heic-sequence": ["heics"],
  "image/heif": ["heif"],
  "image/heif-sequence": ["heifs"],
  "image/hej2k": ["hej2"],
  "image/ief": ["ief"],
  "image/jaii": ["jaii"],
  "image/jais": ["jais"],
  "image/jls": ["jls"],
  "image/jp2": ["jp2", "jpg2"],
  "image/jpeg": ["jpg", "jpeg", "jpe"],
  "image/jph": ["jph"],
  "image/jphc": ["jhc"],
  "image/jpm": ["jpm", "jpgm"],
  "image/jpx": ["jpx", "jpf"],
  "image/jxl": ["jxl"],
  "image/jxr": ["jxr"],
  "image/jxra": ["jxra"],
  "image/jxrs": ["jxrs"],
  "image/jxs": ["jxs"],
  "image/jxsc": ["jxsc"],
  "image/jxsi": ["jxsi"],
  "image/jxss": ["jxss"],
  "image/ktx": ["ktx"],
  "image/ktx2": ["ktx2"],
  "image/pjpeg": ["jfif"],
  "image/png": ["png"],
  "image/sgi": ["sgi"],
  "image/svg+xml": ["svg", "svgz"],
  "image/t38": ["t38"],
  "image/tiff": ["tif", "tiff"],
  "image/tiff-fx": ["tfx"],
  "image/webp": ["webp"],
  "image/wmf": ["wmf"],
  "message/disposition-notification": ["disposition-notification"],
  "message/global": ["u8msg"],
  "message/global-delivery-status": ["u8dsn"],
  "message/global-disposition-notification": ["u8mdn"],
  "message/global-headers": ["u8hdr"],
  "message/rfc822": ["eml", "mime", "mht", "mhtml"],
  "model/3mf": ["3mf"],
  "model/gltf+json": ["gltf"],
  "model/gltf-binary": ["glb"],
  "model/iges": ["igs", "iges"],
  "model/jt": ["jt"],
  "model/mesh": ["msh", "mesh", "silo"],
  "model/mtl": ["mtl"],
  "model/obj": ["obj"],
  "model/prc": ["prc"],
  "model/step": ["step", "stp", "stpnc", "p21", "210"],
  "model/step+xml": ["stpx"],
  "model/step+zip": ["stpz"],
  "model/step-xml+zip": ["stpxz"],
  "model/stl": ["stl"],
  "model/u3d": ["u3d"],
  "model/vrml": ["wrl", "vrml"],
  "model/x3d+binary": ["*x3db", "x3dbz"],
  "model/x3d+fastinfoset": ["x3db"],
  "model/x3d+vrml": ["*x3dv", "x3dvz"],
  "model/x3d+xml": ["x3d", "x3dz"],
  "model/x3d-vrml": ["x3dv"],
  "text/cache-manifest": ["appcache", "manifest"],
  "text/calendar": ["ics", "ifb"],
  "text/coffeescript": ["coffee", "litcoffee"],
  "text/css": ["css"],
  "text/csv": ["csv"],
  "text/html": ["html", "htm", "shtml"],
  "text/jade": ["jade"],
  "text/javascript": ["js", "mjs"],
  "text/jsx": ["jsx"],
  "text/less": ["less"],
  "text/markdown": ["md", "markdown"],
  "text/mathml": ["mml"],
  "text/mdx": ["mdx"],
  "text/n3": ["n3"],
  "text/plain": ["txt", "text", "conf", "def", "list", "log", "in", "ini"],
  "text/richtext": ["rtx"],
  "text/rtf": ["*rtf"],
  "text/sgml": ["sgml", "sgm"],
  "text/shex": ["shex"],
  "text/slim": ["slim", "slm"],
  "text/spdx": ["spdx"],
  "text/stylus": ["stylus", "styl"],
  "text/tab-separated-values": ["tsv"],
  "text/troff": ["t", "tr", "roff", "man", "me", "ms"],
  "text/turtle": ["ttl"],
  "text/uri-list": ["uri", "uris", "urls"],
  "text/vcard": ["vcard"],
  "text/vtt": ["vtt"],
  "text/wgsl": ["wgsl"],
  "text/xml": ["*xml"],
  "text/yaml": ["yaml", "yml"],
  "video/3gpp": ["3gp", "3gpp"],
  "video/3gpp2": ["3g2"],
  "video/h261": ["h261"],
  "video/h263": ["h263"],
  "video/h264": ["h264"],
  "video/iso.segment": ["m4s"],
  "video/jpeg": ["jpgv"],
  "video/jpm": ["*jpm", "*jpgm"],
  "video/mj2": ["mj2", "mjp2"],
  "video/mp2t": ["ts", "m2t", "m2ts", "mts"],
  "video/mp4": ["mp4", "mp4v", "mpg4"],
  "video/mpeg": ["mpeg", "mpg", "mpe", "m1v", "m2v"],
  "video/ogg": ["ogv"],
  "video/quicktime": ["qt", "mov"],
  "video/webm": ["webm"]
};
Object.freeze(zs);
var Ae = function(e, t, i, a) {
  if (i === "a" && !a) throw new TypeError("Private accessor was defined without a getter");
  if (typeof t == "function" ? e !== t || !a : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return i === "m" ? a : i === "a" ? a.call(e) : a ? a.value : t.get(e);
}, Rt, ii, pt;
class ph {
  constructor(...t) {
    Rt.set(this, /* @__PURE__ */ new Map()), ii.set(this, /* @__PURE__ */ new Map()), pt.set(this, /* @__PURE__ */ new Map());
    for (const i of t)
      this.define(i);
  }
  define(t, i = !1) {
    for (let [a, n] of Object.entries(t)) {
      a = a.toLowerCase(), n = n.map((r) => r.toLowerCase()), Ae(this, pt, "f").has(a) || Ae(this, pt, "f").set(a, /* @__PURE__ */ new Set());
      const o = Ae(this, pt, "f").get(a);
      let s = !0;
      for (let r of n) {
        const l = r.startsWith("*");
        if (r = l ? r.slice(1) : r, o?.add(r), s && Ae(this, ii, "f").set(a, r), s = !1, l)
          continue;
        const p = Ae(this, Rt, "f").get(r);
        if (p && p != a && !i)
          throw new Error(`"${a} -> ${r}" conflicts with "${p} -> ${r}". Pass \`force=true\` to override this definition.`);
        Ae(this, Rt, "f").set(r, a);
      }
    }
    return this;
  }
  getType(t) {
    if (typeof t != "string")
      return null;
    const i = t.replace(/^.*[/\\]/s, "").toLowerCase(), a = i.replace(/^.*\./s, "").toLowerCase(), n = i.length < t.length;
    return !(a.length < i.length - 1) && n ? null : Ae(this, Rt, "f").get(a) ?? null;
  }
  getExtension(t) {
    return typeof t != "string" ? null : (t = t?.split?.(";")[0], (t && Ae(this, ii, "f").get(t.trim().toLowerCase())) ?? null);
  }
  getAllExtensions(t) {
    return typeof t != "string" ? null : Ae(this, pt, "f").get(t.toLowerCase()) ?? null;
  }
  _freeze() {
    this.define = () => {
      throw new Error("define() not allowed for built-in Mime objects. See https://github.com/broofa/mime/blob/main/README.md#custom-mime-instances");
    }, Object.freeze(this);
    for (const t of Ae(this, pt, "f").values())
      Object.freeze(t);
    return this;
  }
  _getTestState() {
    return {
      types: Ae(this, Rt, "f"),
      extensions: Ae(this, ii, "f")
    };
  }
}
Rt = /* @__PURE__ */ new WeakMap(), ii = /* @__PURE__ */ new WeakMap(), pt = /* @__PURE__ */ new WeakMap();
const hh = new ph(zs, Ps)._freeze();
const Ds = ({ addFilter: e, utils: t }) => {
  const { Type: i, replaceInString: a, toNaturalFileSize: n } = t;
  return e("ALLOW_HOPPER_ITEM", (o, { query: s }) => {
    if (!s("GET_ALLOW_FILE_SIZE_VALIDATION"))
      return !0;
    const r = s("GET_MAX_FILE_SIZE");
    if (r !== null && o.size > r)
      return !1;
    const l = s("GET_MIN_FILE_SIZE");
    return !(l !== null && o.size < l);
  }), e(
    "LOAD_FILE",
    (o, { query: s }) => new Promise((r, l) => {
      if (!s("GET_ALLOW_FILE_SIZE_VALIDATION"))
        return r(o);
      const p = s("GET_FILE_VALIDATE_SIZE_FILTER");
      if (p && !p(o))
        return r(o);
      const c = s("GET_MAX_FILE_SIZE");
      if (c !== null && o.size > c) {
        l({
          status: {
            main: s("GET_LABEL_MAX_FILE_SIZE_EXCEEDED"),
            sub: a(s("GET_LABEL_MAX_FILE_SIZE"), {
              filesize: n(
                c,
                ".",
                s("GET_FILE_SIZE_BASE"),
                s("GET_FILE_SIZE_LABELS", s)
              )
            })
          }
        });
        return;
      }
      const d = s("GET_MIN_FILE_SIZE");
      if (d !== null && o.size < d) {
        l({
          status: {
            main: s("GET_LABEL_MIN_FILE_SIZE_EXCEEDED"),
            sub: a(s("GET_LABEL_MIN_FILE_SIZE"), {
              filesize: n(
                d,
                ".",
                s("GET_FILE_SIZE_BASE"),
                s("GET_FILE_SIZE_LABELS", s)
              )
            })
          }
        });
        return;
      }
      const h = s("GET_MAX_TOTAL_FILE_SIZE");
      if (h !== null && s("GET_ACTIVE_ITEMS").reduce((m, g) => m + g.fileSize, 0) > h) {
        l({
          status: {
            main: s("GET_LABEL_MAX_TOTAL_FILE_SIZE_EXCEEDED"),
            sub: a(s("GET_LABEL_MAX_TOTAL_FILE_SIZE"), {
              filesize: n(
                h,
                ".",
                s("GET_FILE_SIZE_BASE"),
                s("GET_FILE_SIZE_LABELS", s)
              )
            })
          }
        });
        return;
      }
      r(o);
    })
  ), {
    options: {
      // Enable or disable file type validation
      allowFileSizeValidation: [!0, i.BOOLEAN],
      // Max individual file size in bytes
      maxFileSize: [null, i.INT],
      // Min individual file size in bytes
      minFileSize: [null, i.INT],
      // Max total file size in bytes
      maxTotalFileSize: [null, i.INT],
      // Filter the files that need to be validated for size
      fileValidateSizeFilter: [null, i.FUNCTION],
      // error labels
      labelMinFileSizeExceeded: ["File is too small", i.STRING],
      labelMinFileSize: ["Minimum file size is {filesize}", i.STRING],
      labelMaxFileSizeExceeded: ["File is too large", i.STRING],
      labelMaxFileSize: ["Maximum file size is {filesize}", i.STRING],
      labelMaxTotalFileSizeExceeded: ["Maximum total size exceeded", i.STRING],
      labelMaxTotalFileSize: ["Maximum total file size is {filesize}", i.STRING]
    }
  };
}, uh = typeof window < "u" && typeof window.document < "u";
uh && document.dispatchEvent(new CustomEvent("FilePond:pluginloaded", { detail: Ds }));
const Os = ({ addFilter: e, utils: t }) => {
  const {
    Type: i,
    isString: a,
    replaceInString: n,
    guesstimateMimeType: o,
    getExtensionFromFilename: s,
    getFilenameFromURL: r
  } = t, l = (u, m) => {
    const g = (/^[^/]+/.exec(u) || []).pop(), b = m.slice(0, -2);
    return g === b;
  }, p = (u, m) => u.some((g) => /\*$/.test(g) ? l(m, g) : g === m), c = (u) => {
    let m = "";
    if (a(u)) {
      const g = r(u), b = s(g);
      b && (m = o(b));
    } else
      m = u.type;
    return m;
  }, d = (u, m, g) => {
    if (m.length === 0)
      return !0;
    const b = c(u);
    return g ? new Promise((E, f) => {
      g(u, b).then((v) => {
        p(m, v) ? E() : f();
      }).catch(f);
    }) : p(m, b);
  }, h = (u) => (m) => u[m] === null ? !1 : u[m] || m;
  return e(
    "SET_ATTRIBUTE_TO_OPTION_MAP",
    (u) => Object.assign(u, {
      accept: "acceptedFileTypes"
    })
  ), e("ALLOW_HOPPER_ITEM", (u, { query: m }) => m("GET_ALLOW_FILE_TYPE_VALIDATION") ? d(u, m("GET_ACCEPTED_FILE_TYPES")) : !0), e(
    "LOAD_FILE",
    (u, { query: m }) => new Promise((g, b) => {
      if (!m("GET_ALLOW_FILE_TYPE_VALIDATION")) {
        g(u);
        return;
      }
      const E = m("GET_ACCEPTED_FILE_TYPES"), f = m("GET_FILE_VALIDATE_TYPE_DETECT_TYPE"), v = d(u, E, f), x = () => {
        const S = E.map(
          h(
            m("GET_FILE_VALIDATE_TYPE_LABEL_EXPECTED_TYPES_MAP")
          )
        ).filter((C) => C !== !1), y = S.filter(
          (C, T) => S.indexOf(C) === T
        );
        b({
          status: {
            main: m("GET_LABEL_FILE_TYPE_NOT_ALLOWED"),
            sub: n(
              m("GET_FILE_VALIDATE_TYPE_LABEL_EXPECTED_TYPES"),
              {
                allTypes: y.join(", "),
                allButLastType: y.slice(0, -1).join(", "),
                lastType: y[y.length - 1]
              }
            )
          }
        });
      };
      if (typeof v == "boolean")
        return v ? g(u) : x();
      v.then(() => {
        g(u);
      }).catch(x);
    })
  ), {
    // default options
    options: {
      // Enable or disable file type validation
      allowFileTypeValidation: [!0, i.BOOLEAN],
      // What file types to accept
      acceptedFileTypes: [[], i.ARRAY],
      // - must be comma separated
      // - mime types: image/png, image/jpeg, image/gif
      // - extensions: .png, .jpg, .jpeg ( not enabled yet )
      // - wildcards: image/*
      // label to show when a type is not allowed
      labelFileTypeNotAllowed: ["File is of invalid type", i.STRING],
      // nicer label
      fileValidateTypeLabelExpectedTypes: [
        "Expects {allButLastType} or {lastType}",
        i.STRING
      ],
      // map mime types to extensions
      fileValidateTypeLabelExpectedTypesMap: [{}, i.OBJECT],
      // Custom function to detect type of file
      fileValidateTypeDetectType: [null, i.FUNCTION]
    }
  };
}, mh = typeof window < "u" && typeof window.document < "u";
mh && document.dispatchEvent(new CustomEvent("FilePond:pluginloaded", { detail: Os }));
const un = (e) => /^image/.test(e.type), Fs = ({ addFilter: e, utils: t }) => {
  const { Type: i, isFile: a, getNumericAspectRatioFromString: n } = t, o = (p, c) => !(!un(p.file) || !c("GET_ALLOW_IMAGE_CROP")), s = (p) => typeof p == "object", r = (p) => typeof p == "number", l = (p, c) => p.setMetadata("crop", Object.assign({}, p.getMetadata("crop"), c));
  return e("DID_CREATE_ITEM", (p, { query: c }) => {
    p.extend("setImageCrop", (d) => {
      if (!(!o(p, c) || !s(center)))
        return p.setMetadata("crop", d), d;
    }), p.extend("setImageCropCenter", (d) => {
      if (!(!o(p, c) || !s(d)))
        return l(p, { center: d });
    }), p.extend("setImageCropZoom", (d) => {
      if (!(!o(p, c) || !r(d)))
        return l(p, { zoom: Math.max(1, d) });
    }), p.extend("setImageCropRotation", (d) => {
      if (!(!o(p, c) || !r(d)))
        return l(p, { rotation: d });
    }), p.extend("setImageCropFlip", (d) => {
      if (!(!o(p, c) || !s(d)))
        return l(p, { flip: d });
    }), p.extend("setImageCropAspectRatio", (d) => {
      if (!o(p, c) || typeof d > "u")
        return;
      const h = p.getMetadata("crop"), u = n(d), m = {
        center: {
          x: 0.5,
          y: 0.5
        },
        flip: h ? Object.assign({}, h.flip) : {
          horizontal: !1,
          vertical: !1
        },
        rotation: 0,
        zoom: 1,
        aspectRatio: u
      };
      return p.setMetadata("crop", m), m;
    });
  }), e(
    "DID_LOAD_ITEM",
    (p, { query: c }) => new Promise((d, h) => {
      const u = p.file;
      if (!a(u) || !un(u) || !c("GET_ALLOW_IMAGE_CROP") || p.getMetadata("crop"))
        return d(p);
      const g = c("GET_IMAGE_CROP_ASPECT_RATIO");
      p.setMetadata("crop", {
        center: {
          x: 0.5,
          y: 0.5
        },
        flip: {
          horizontal: !1,
          vertical: !1
        },
        rotation: 0,
        zoom: 1,
        aspectRatio: g ? n(g) : null
      }), d(p);
    })
  ), {
    options: {
      // enable or disable image cropping
      allowImageCrop: [!0, i.BOOLEAN],
      // the aspect ratio of the crop ('1:1', '16:9', etc)
      imageCropAspectRatio: [null, i.STRING]
    }
  };
}, gh = typeof window < "u" && typeof window.document < "u";
gh && document.dispatchEvent(
  new CustomEvent("FilePond:pluginloaded", { detail: Fs })
);
const da = (e) => /^image/.test(e.type), Bs = (e) => {
  const { addFilter: t, utils: i, views: a } = e, { Type: n, createRoute: o, createItemAPI: s = (c) => c } = i, { fileActionButton: r } = a;
  t(
    "SHOULD_REMOVE_ON_REVERT",
    (c, { item: d, query: h }) => new Promise((u) => {
      const { file: m } = d, g = h("GET_ALLOW_IMAGE_EDIT") && h("GET_IMAGE_EDIT_ALLOW_EDIT") && da(m);
      u(!g);
    })
  ), t(
    "DID_LOAD_ITEM",
    (c, { query: d, dispatch: h }) => new Promise((u, m) => {
      if (c.origin > 1) {
        u(c);
        return;
      }
      const { file: g } = c;
      if (!d("GET_ALLOW_IMAGE_EDIT") || !d("GET_IMAGE_EDIT_INSTANT_EDIT")) {
        u(c);
        return;
      }
      if (!da(g)) {
        u(c);
        return;
      }
      const b = (f, v, x) => (S) => {
        l.shift(), S ? v(f) : x(f), h("KICK"), E();
      }, E = () => {
        if (!l.length) return;
        const { item: f, resolve: v, reject: x } = l[0];
        h("EDIT_ITEM", {
          id: f.id,
          handleEditorResponse: b(
            f,
            v,
            x
          )
        });
      };
      p({ item: c, resolve: u, reject: m }), l.length === 1 && E();
    })
  ), t("DID_CREATE_ITEM", (c, { query: d, dispatch: h }) => {
    c.extend("edit", () => {
      h("EDIT_ITEM", { id: c.id });
    });
  });
  const l = [], p = (c) => (l.push(c), c);
  return t("CREATE_VIEW", (c) => {
    const { is: d, view: h, query: u } = c;
    if (!u("GET_ALLOW_IMAGE_EDIT")) return;
    const m = u("GET_ALLOW_IMAGE_PREVIEW");
    if (!(d("file-info") && !m || d("file") && m)) return;
    const b = u("GET_IMAGE_EDIT_EDITOR");
    if (!b) return;
    b.filepondCallbackBridge || (b.outputData = !0, b.outputFile = !1, b.filepondCallbackBridge = {
      onconfirm: b.onconfirm || (() => {
      }),
      oncancel: b.oncancel || (() => {
      })
    });
    const E = ({ root: x, props: S, action: y }) => {
      const { id: C } = S, { handleEditorResponse: T } = y;
      b.cropAspectRatio = x.query("GET_IMAGE_CROP_ASPECT_RATIO") || b.cropAspectRatio, b.outputCanvasBackgroundColor = x.query("GET_IMAGE_TRANSFORM_CANVAS_BACKGROUND_COLOR") || b.outputCanvasBackgroundColor;
      const w = x.query("GET_ITEM", C);
      if (!w) return;
      const D = w.file, A = w.getMetadata("crop"), L = {
        center: {
          x: 0.5,
          y: 0.5
        },
        flip: {
          horizontal: !1,
          vertical: !1
        },
        zoom: 1,
        rotation: 0,
        aspectRatio: null
      }, V = w.getMetadata("resize"), R = w.getMetadata("filter") || null, O = w.getMetadata("filters") || null, I = w.getMetadata("colors") || null, _ = w.getMetadata("markup") || null, B = {
        crop: A || L,
        size: V ? {
          upscale: V.upscale,
          mode: V.mode,
          width: V.size.width,
          height: V.size.height
        } : null,
        filter: O ? O.id || O.matrix : x.query("GET_ALLOW_IMAGE_FILTER") && x.query("GET_IMAGE_FILTER_COLOR_MATRIX") && !I ? R : null,
        color: I,
        markup: _
      };
      b.onconfirm = ({ data: F }) => {
        const { crop: W, size: N, filter: Z, color: K, colorMatrix: Q, markup: me } = F, G = {};
        if (W && (G.crop = W), N) {
          const Y = (w.getMetadata("resize") || {}).size, X = {
            width: N.width,
            height: N.height
          };
          !(X.width && X.height) && Y && (X.width = Y.width, X.height = Y.height), (X.width || X.height) && (G.resize = {
            upscale: N.upscale,
            mode: N.mode,
            size: X
          });
        }
        me && (G.markup = me), G.colors = K, G.filters = Z, G.filter = Q, w.setMetadata(G), b.filepondCallbackBridge.onconfirm(F, s(w)), T && (b.onclose = () => {
          T(!0), b.onclose = null;
        });
      }, b.oncancel = () => {
        b.filepondCallbackBridge.oncancel(s(w)), T && (b.onclose = () => {
          T(!1), b.onclose = null;
        });
      }, b.open(D, B);
    }, f = ({ root: x, props: S }) => {
      if (!u("GET_IMAGE_EDIT_ALLOW_EDIT")) return;
      const { id: y } = S, C = u("GET_ITEM", y);
      if (!C) return;
      const T = C.file;
      if (da(T))
        if (x.ref.handleEdit = (w) => {
          w.stopPropagation(), x.dispatch("EDIT_ITEM", { id: y });
        }, m) {
          const w = h.createChildView(r, {
            label: "edit",
            icon: u("GET_IMAGE_EDIT_ICON_EDIT"),
            opacity: 0
          });
          w.element.classList.add("filepond--action-edit-item"), w.element.dataset.align = u(
            "GET_STYLE_IMAGE_EDIT_BUTTON_EDIT_ITEM_POSITION"
          ), w.on("click", x.ref.handleEdit), x.ref.buttonEditItem = h.appendChildView(w);
        } else {
          const w = h.element.querySelector(
            ".filepond--file-info-main"
          ), D = document.createElement("button");
          D.className = "filepond--action-edit-item-alt", D.innerHTML = u("GET_IMAGE_EDIT_ICON_EDIT") + "<span>edit</span>", D.addEventListener("click", x.ref.handleEdit), w.appendChild(D), x.ref.editButton = D;
        }
    };
    h.registerDestroyer(({ root: x }) => {
      x.ref.buttonEditItem && x.ref.buttonEditItem.off("click", x.ref.handleEdit), x.ref.editButton && x.ref.editButton.removeEventListener("click", x.ref.handleEdit);
    });
    const v = {
      EDIT_ITEM: E,
      DID_LOAD_ITEM: f
    };
    if (m) {
      const x = ({ root: S }) => {
        S.ref.buttonEditItem && (S.ref.buttonEditItem.opacity = 1);
      };
      v.DID_IMAGE_PREVIEW_SHOW = x;
    }
    h.registerWriter(o(v));
  }), {
    options: {
      // enable or disable image editing
      allowImageEdit: [!0, n.BOOLEAN],
      // location of processing button
      styleImageEditButtonEditItemPosition: ["bottom center", n.STRING],
      // open editor when image is dropped
      imageEditInstantEdit: [!1, n.BOOLEAN],
      // allow editing
      imageEditAllowEdit: [!0, n.BOOLEAN],
      // the icon to use for the edit button
      imageEditIconEdit: [
        '<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path d="M8.5 17h1.586l7-7L15.5 8.414l-7 7V17zm-1.707-2.707l8-8a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-8 8A1 1 0 0 1 10.5 19h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 .293-.707z" fill="currentColor" fill-rule="nonzero"/></svg>',
        n.STRING
      ],
      // editor object
      imageEditEditor: [null, n.OBJECT]
    }
  };
}, fh = typeof window < "u" && typeof window.document < "u";
fh && document.dispatchEvent(
  new CustomEvent("FilePond:pluginloaded", { detail: Bs })
);
const bh = (e) => /^image\/jpeg/.test(e.type), ct = {
  JPEG: 65496,
  APP1: 65505,
  EXIF: 1165519206,
  TIFF: 18761,
  Orientation: 274,
  Unknown: 65280
}, dt = (e, t, i = !1) => e.getUint16(t, i), mn = (e, t, i = !1) => e.getUint32(t, i), yh = (e) => new Promise((t, i) => {
  const a = new FileReader();
  a.onload = function(n) {
    const o = new DataView(n.target.result);
    if (dt(o, 0) !== ct.JPEG) {
      t(-1);
      return;
    }
    const s = o.byteLength;
    let r = 2;
    for (; r < s; ) {
      const l = dt(o, r);
      if (r += 2, l === ct.APP1) {
        if (mn(o, r += 2) !== ct.EXIF)
          break;
        const p = dt(o, r += 6) === ct.TIFF;
        r += mn(o, r + 4, p);
        const c = dt(o, r, p);
        r += 2;
        for (let d = 0; d < c; d++)
          if (dt(o, r + d * 12, p) === ct.Orientation) {
            t(dt(o, r + d * 12 + 8, p));
            return;
          }
      } else {
        if ((l & ct.Unknown) !== ct.Unknown)
          break;
        r += dt(o, r);
      }
    }
    t(-1);
  }, a.readAsArrayBuffer(e.slice(0, 64 * 1024));
}), vh = typeof window < "u" && typeof window.document < "u", Eh = () => vh, xh = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/4QA6RXhpZgAATU0AKgAAAAgAAwESAAMAAAABAAYAAAEoAAMAAAABAAIAAAITAAMAAAABAAEAAAAAAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wAALCAABAAIBASIA/8QAJgABAAAAAAAAAAAAAAAAAAAAAxABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQAAPwBH/9k=";
let Ns;
const Ai = Eh() ? new Image() : {};
Ai.onload = () => Ns = Ai.naturalWidth > Ai.naturalHeight;
Ai.src = xh;
const Th = () => Ns, Vs = ({ addFilter: e, utils: t }) => {
  const { Type: i, isFile: a } = t;
  return e(
    "DID_LOAD_ITEM",
    (n, { query: o }) => new Promise((s, r) => {
      const l = n.file;
      if (!a(l) || !bh(l) || !o("GET_ALLOW_IMAGE_EXIF_ORIENTATION") || !Th())
        return s(n);
      yh(l).then((p) => {
        n.setMetadata("exif", { orientation: p }), s(n);
      });
    })
  ), {
    options: {
      // Enable or disable image orientation reading
      allowImageExifOrientation: [!0, i.BOOLEAN]
    }
  };
}, Sh = typeof window < "u" && typeof window.document < "u";
Sh && document.dispatchEvent(
  new CustomEvent("FilePond:pluginloaded", { detail: Vs })
);
const wh = (e) => /^image/.test(e.type), gn = (e, t) => mi(e.x * t, e.y * t), fn = (e, t) => mi(e.x + t.x, e.y + t.y), Ih = (e) => {
  const t = Math.sqrt(e.x * e.x + e.y * e.y);
  return t === 0 ? {
    x: 0,
    y: 0
  } : mi(e.x / t, e.y / t);
}, _i = (e, t, i) => {
  const a = Math.cos(t), n = Math.sin(t), o = mi(e.x - i.x, e.y - i.y);
  return mi(
    i.x + a * o.x - n * o.y,
    i.y + n * o.x + a * o.y
  );
}, mi = (e = 0, t = 0) => ({ x: e, y: t }), Re = (e, t, i = 1, a) => {
  if (typeof e == "string")
    return parseFloat(e) * i;
  if (typeof e == "number")
    return e * (a ? t[a] : Math.min(t.width, t.height));
}, Ch = (e, t, i) => {
  const a = e.borderStyle || e.lineStyle || "solid", n = e.backgroundColor || e.fontColor || "transparent", o = e.borderColor || e.lineColor || "transparent", s = Re(
    e.borderWidth || e.lineWidth,
    t,
    i
  ), r = e.lineCap || "round", l = e.lineJoin || "round", p = typeof a == "string" ? "" : a.map((d) => Re(d, t, i)).join(","), c = e.opacity || 1;
  return {
    "stroke-linecap": r,
    "stroke-linejoin": l,
    "stroke-width": s || 0,
    "stroke-dasharray": p,
    stroke: o,
    fill: n,
    opacity: c
  };
}, Pe = (e) => e != null, Rh = (e, t, i = 1) => {
  let a = Re(e.x, t, i, "width") || Re(e.left, t, i, "width"), n = Re(e.y, t, i, "height") || Re(e.top, t, i, "height"), o = Re(e.width, t, i, "width"), s = Re(e.height, t, i, "height"), r = Re(e.right, t, i, "width"), l = Re(e.bottom, t, i, "height");
  return Pe(n) || (Pe(s) && Pe(l) ? n = t.height - s - l : n = l), Pe(a) || (Pe(o) && Pe(r) ? a = t.width - o - r : a = r), Pe(o) || (Pe(a) && Pe(r) ? o = t.width - a - r : o = 0), Pe(s) || (Pe(n) && Pe(l) ? s = t.height - n - l : s = 0), {
    x: a || 0,
    y: n || 0,
    width: o || 0,
    height: s || 0
  };
}, _h = (e) => e.map((t, i) => `${i === 0 ? "M" : "L"} ${t.x} ${t.y}`).join(" "), Ye = (e, t) => Object.keys(t).forEach((i) => e.setAttribute(i, t[i])), Mh = "http://www.w3.org/2000/svg", At = (e, t) => {
  const i = document.createElementNS(Mh, e);
  return t && Ye(i, t), i;
}, Lh = (e) => Ye(e, {
  ...e.rect,
  ...e.styles
}), kh = (e) => {
  const t = e.rect.x + e.rect.width * 0.5, i = e.rect.y + e.rect.height * 0.5, a = e.rect.width * 0.5, n = e.rect.height * 0.5;
  return Ye(e, {
    cx: t,
    cy: i,
    rx: a,
    ry: n,
    ...e.styles
  });
}, Ah = {
  contain: "xMidYMid meet",
  cover: "xMidYMid slice"
}, Ph = (e, t) => {
  Ye(e, {
    ...e.rect,
    ...e.styles,
    preserveAspectRatio: Ah[t.fit] || "none"
  });
}, zh = {
  left: "start",
  center: "middle",
  right: "end"
}, Dh = (e, t, i, a) => {
  const n = Re(t.fontSize, i, a), o = t.fontFamily || "sans-serif", s = t.fontWeight || "normal", r = zh[t.textAlign] || "start";
  Ye(e, {
    ...e.rect,
    ...e.styles,
    "stroke-width": 0,
    "font-weight": s,
    "font-size": n,
    "font-family": o,
    "text-anchor": r
  }), e.text !== t.text && (e.text = t.text, e.textContent = t.text.length ? t.text : " ");
}, Oh = (e, t, i, a) => {
  Ye(e, {
    ...e.rect,
    ...e.styles,
    fill: "none"
  });
  const n = e.childNodes[0], o = e.childNodes[1], s = e.childNodes[2], r = e.rect, l = {
    x: e.rect.x + e.rect.width,
    y: e.rect.y + e.rect.height
  };
  if (Ye(n, {
    x1: r.x,
    y1: r.y,
    x2: l.x,
    y2: l.y
  }), !t.lineDecoration) return;
  o.style.display = "none", s.style.display = "none";
  const p = Ih({
    x: l.x - r.x,
    y: l.y - r.y
  }), c = Re(0.05, i, a);
  if (t.lineDecoration.indexOf("arrow-begin") !== -1) {
    const d = gn(p, c), h = fn(r, d), u = _i(r, 2, h), m = _i(r, -2, h);
    Ye(o, {
      style: "display:block;",
      d: `M${u.x},${u.y} L${r.x},${r.y} L${m.x},${m.y}`
    });
  }
  if (t.lineDecoration.indexOf("arrow-end") !== -1) {
    const d = gn(p, -c), h = fn(l, d), u = _i(l, 2, h), m = _i(l, -2, h);
    Ye(s, {
      style: "display:block;",
      d: `M${u.x},${u.y} L${l.x},${l.y} L${m.x},${m.y}`
    });
  }
}, Fh = (e, t, i, a) => {
  Ye(e, {
    ...e.styles,
    fill: "none",
    d: _h(
      t.points.map((n) => ({
        x: Re(n.x, i, a, "width"),
        y: Re(n.y, i, a, "height")
      }))
    )
  });
}, Mi = (e) => (t) => At(e, { id: t.id }), Bh = (e) => {
  const t = At("image", {
    id: e.id,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    opacity: "0"
  });
  return t.onload = () => {
    t.setAttribute("opacity", e.opacity || 1);
  }, t.setAttributeNS(
    "http://www.w3.org/1999/xlink",
    "xlink:href",
    e.src
  ), t;
}, Nh = (e) => {
  const t = At("g", {
    id: e.id,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  }), i = At("line");
  t.appendChild(i);
  const a = At("path");
  t.appendChild(a);
  const n = At("path");
  return t.appendChild(n), t;
}, Vh = {
  image: Bh,
  rect: Mi("rect"),
  ellipse: Mi("ellipse"),
  text: Mi("text"),
  path: Mi("path"),
  line: Nh
}, Gh = {
  rect: Lh,
  ellipse: kh,
  image: Ph,
  text: Dh,
  path: Fh,
  line: Oh
}, Uh = (e, t) => Vh[e](t), Wh = (e, t, i, a, n) => {
  t !== "path" && (e.rect = Rh(i, a, n)), e.styles = Ch(i, a, n), Gh[t](e, i, a, n);
}, Hh = [
  "x",
  "y",
  "left",
  "top",
  "right",
  "bottom",
  "width",
  "height"
], jh = (e) => typeof e == "string" && /%/.test(e) ? parseFloat(e) / 100 : e, Yh = (e) => {
  const [t, i] = e, a = i.points ? {} : Hh.reduce((n, o) => (n[o] = jh(i[o]), n), {});
  return [
    t,
    {
      zIndex: 0,
      ...i,
      ...a
    }
  ];
}, $h = (e, t) => e[1].zIndex > t[1].zIndex ? 1 : e[1].zIndex < t[1].zIndex ? -1 : 0, qh = (e) => e.utils.createView({
  name: "image-preview-markup",
  tag: "svg",
  ignoreRect: !0,
  mixins: {
    apis: ["width", "height", "crop", "markup", "resize", "dirty"]
  },
  write: ({ root: t, props: i }) => {
    if (!i.dirty) return;
    const { crop: a, resize: n, markup: o } = i, s = i.width, r = i.height;
    let l = a.width, p = a.height;
    if (n) {
      const { size: u } = n;
      let m = u && u.width, g = u && u.height;
      const b = n.mode, E = n.upscale;
      m && !g && (g = m), g && !m && (m = g);
      const f = l < m && p < g;
      if (!f || f && E) {
        let v = m / l, x = g / p;
        if (b === "force")
          l = m, p = g;
        else {
          let S;
          b === "cover" ? S = Math.max(v, x) : b === "contain" && (S = Math.min(v, x)), l = l * S, p = p * S;
        }
      }
    }
    const c = {
      width: s,
      height: r
    };
    t.element.setAttribute("width", c.width), t.element.setAttribute("height", c.height);
    const d = Math.min(s / l, r / p);
    t.element.innerHTML = "";
    const h = t.query("GET_IMAGE_PREVIEW_MARKUP_FILTER");
    o.filter(h).map(Yh).sort($h).forEach((u) => {
      const [m, g] = u, b = Uh(m, g);
      Wh(b, m, g, c, d), t.element.appendChild(b);
    });
  }
}), ci = (e, t) => ({ x: e, y: t }), Xh = (e, t) => e.x * t.x + e.y * t.y, bn = (e, t) => ci(e.x - t.x, e.y - t.y), Zh = (e, t) => Xh(bn(e, t), bn(e, t)), yn = (e, t) => Math.sqrt(Zh(e, t)), vn = (e, t) => {
  const i = e, a = 1.5707963267948966, n = t, o = 1.5707963267948966 - t, s = Math.sin(a), r = Math.sin(n), l = Math.sin(o), p = Math.cos(o), c = i / s, d = c * r, h = c * l;
  return ci(p * d, p * h);
}, Kh = (e, t) => {
  const i = e.width, a = e.height, n = vn(i, t), o = vn(a, t), s = ci(e.x + Math.abs(n.x), e.y - Math.abs(n.y)), r = ci(
    e.x + e.width + Math.abs(o.y),
    e.y + Math.abs(o.x)
  ), l = ci(
    e.x - Math.abs(o.y),
    e.y + e.height - Math.abs(o.x)
  );
  return {
    width: yn(s, r),
    height: yn(s, l)
  };
}, Qh = (e, t, i = 1) => {
  const a = e.height / e.width;
  let n = 1, o = t, s = 1, r = a;
  r > o && (r = o, s = r / a);
  const l = Math.max(n / s, o / r), p = e.width / (i * l * s), c = p * t;
  return {
    width: p,
    height: c
  };
}, Gs = (e, t, i, a) => {
  const n = a.x > 0.5 ? 1 - a.x : a.x, o = a.y > 0.5 ? 1 - a.y : a.y, s = n * 2 * e.width, r = o * 2 * e.height, l = Kh(t, i);
  return Math.max(
    l.width / s,
    l.height / r
  );
}, Us = (e, t) => {
  let i = e.width, a = i * t;
  a > e.height && (a = e.height, i = a / t);
  const n = (e.width - i) * 0.5, o = (e.height - a) * 0.5;
  return {
    x: n,
    y: o,
    width: i,
    height: a
  };
}, Jh = (e, t = {}) => {
  let { zoom: i, rotation: a, center: n, aspectRatio: o } = t;
  o || (o = e.height / e.width);
  const s = Qh(e, o, i), r = {
    width: s.width,
    height: s.height
  }, l = typeof t.scaleToFit > "u" || t.scaleToFit, p = Gs(
    e,
    Us(r, o),
    a,
    l ? n : { x: 0.5, y: 0.5 }
  ), c = i * p;
  return {
    widthFloat: s.width / c,
    heightFloat: s.height / c,
    width: Math.round(s.width / c),
    height: Math.round(s.height / c)
  };
}, je = {
  type: "spring",
  stiffness: 0.5,
  damping: 0.45,
  mass: 10
}, eu = (e) => e.utils.createView({
  name: "image-bitmap",
  ignoreRect: !0,
  mixins: { styles: ["scaleX", "scaleY"] },
  create: ({ root: t, props: i }) => {
    t.appendChild(i.image);
  }
}), tu = (e) => e.utils.createView({
  name: "image-canvas-wrapper",
  tag: "div",
  ignoreRect: !0,
  mixins: {
    apis: ["crop", "width", "height"],
    styles: [
      "originX",
      "originY",
      "translateX",
      "translateY",
      "scaleX",
      "scaleY",
      "rotateZ"
    ],
    animations: {
      originX: je,
      originY: je,
      scaleX: je,
      scaleY: je,
      translateX: je,
      translateY: je,
      rotateZ: je
    }
  },
  create: ({ root: t, props: i }) => {
    i.width = i.image.width, i.height = i.image.height, t.ref.bitmap = t.appendChildView(
      t.createChildView(eu(e), { image: i.image })
    );
  },
  write: ({ root: t, props: i }) => {
    const { flip: a } = i.crop, { bitmap: n } = t.ref;
    n.scaleX = a.horizontal ? -1 : 1, n.scaleY = a.vertical ? -1 : 1;
  }
}), iu = (e) => e.utils.createView({
  name: "image-clip",
  tag: "div",
  ignoreRect: !0,
  mixins: {
    apis: [
      "crop",
      "markup",
      "resize",
      "width",
      "height",
      "dirty",
      "background"
    ],
    styles: ["width", "height", "opacity"],
    animations: {
      opacity: { type: "tween", duration: 250 }
    }
  },
  didWriteView: function({ root: t, props: i }) {
    i.background && (t.element.style.backgroundColor = i.background);
  },
  create: ({ root: t, props: i }) => {
    t.ref.image = t.appendChildView(
      t.createChildView(
        tu(e),
        Object.assign({}, i)
      )
    ), t.ref.createMarkup = () => {
      t.ref.markup || (t.ref.markup = t.appendChildView(
        t.createChildView(qh(e), Object.assign({}, i))
      ));
    }, t.ref.destroyMarkup = () => {
      t.ref.markup && (t.removeChildView(t.ref.markup), t.ref.markup = null);
    };
    const a = t.query(
      "GET_IMAGE_PREVIEW_TRANSPARENCY_INDICATOR"
    );
    a !== null && (a === "grid" ? t.element.dataset.transparencyIndicator = a : t.element.dataset.transparencyIndicator = "color");
  },
  write: ({ root: t, props: i, shouldOptimize: a }) => {
    const { crop: n, markup: o, resize: s, dirty: r, width: l, height: p } = i;
    t.ref.image.crop = n;
    const c = {
      width: l,
      height: p,
      center: {
        x: l * 0.5,
        y: p * 0.5
      }
    }, d = {
      width: t.ref.image.width,
      height: t.ref.image.height
    }, h = {
      x: n.center.x * d.width,
      y: n.center.y * d.height
    }, u = {
      x: c.center.x - d.width * n.center.x,
      y: c.center.y - d.height * n.center.y
    }, m = Math.PI * 2 + n.rotation % (Math.PI * 2), g = n.aspectRatio || d.height / d.width, b = typeof n.scaleToFit > "u" || n.scaleToFit, E = Gs(
      d,
      Us(c, g),
      m,
      b ? n.center : { x: 0.5, y: 0.5 }
    ), f = n.zoom * E;
    o && o.length ? (t.ref.createMarkup(), t.ref.markup.width = l, t.ref.markup.height = p, t.ref.markup.resize = s, t.ref.markup.dirty = r, t.ref.markup.markup = o, t.ref.markup.crop = Jh(d, n)) : t.ref.markup && t.ref.destroyMarkup();
    const v = t.ref.image;
    if (a) {
      v.originX = null, v.originY = null, v.translateX = null, v.translateY = null, v.rotateZ = null, v.scaleX = null, v.scaleY = null;
      return;
    }
    v.originX = h.x, v.originY = h.y, v.translateX = u.x, v.translateY = u.y, v.rotateZ = m, v.scaleX = f, v.scaleY = f;
  }
}), au = (e) => e.utils.createView({
  name: "image-preview",
  tag: "div",
  ignoreRect: !0,
  mixins: {
    apis: ["image", "crop", "markup", "resize", "dirty", "background"],
    styles: ["translateY", "scaleX", "scaleY", "opacity"],
    animations: {
      scaleX: je,
      scaleY: je,
      translateY: je,
      opacity: { type: "tween", duration: 400 }
    }
  },
  create: ({ root: t, props: i }) => {
    t.ref.clip = t.appendChildView(
      t.createChildView(iu(e), {
        id: i.id,
        image: i.image,
        crop: i.crop,
        markup: i.markup,
        resize: i.resize,
        dirty: i.dirty,
        background: i.background
      })
    );
  },
  write: ({ root: t, props: i, shouldOptimize: a }) => {
    const { clip: n } = t.ref, { image: o, crop: s, markup: r, resize: l, dirty: p } = i;
    if (n.crop = s, n.markup = r, n.resize = l, n.dirty = p, n.opacity = a ? 0 : 1, a || t.rect.element.hidden) return;
    const c = o.height / o.width;
    let d = s.aspectRatio || c;
    const h = t.rect.inner.width, u = t.rect.inner.height;
    let m = t.query("GET_IMAGE_PREVIEW_HEIGHT");
    const g = t.query("GET_IMAGE_PREVIEW_MIN_HEIGHT"), b = t.query("GET_IMAGE_PREVIEW_MAX_HEIGHT"), E = t.query("GET_PANEL_ASPECT_RATIO"), f = t.query("GET_ALLOW_MULTIPLE");
    E && !f && (m = h * E, d = E);
    let v = m !== null ? m : Math.max(
      g,
      Math.min(h * d, b)
    ), x = v / d;
    x > h && (x = h, v = x * d), v > u && (v = u, x = u / d), n.width = x, n.height = v;
  }
});
let ou = `<svg width="500" height="200" viewBox="0 0 500 200" preserveAspectRatio="none">
    <defs>
        <radialGradient id="gradient-__UID__" cx=".5" cy="1.25" r="1.15">
            <stop offset='50%' stop-color='#000000'/>
            <stop offset='56%' stop-color='#0a0a0a'/>
            <stop offset='63%' stop-color='#262626'/>
            <stop offset='69%' stop-color='#4f4f4f'/>
            <stop offset='75%' stop-color='#808080'/>
            <stop offset='81%' stop-color='#b1b1b1'/>
            <stop offset='88%' stop-color='#dadada'/>
            <stop offset='94%' stop-color='#f6f6f6'/>
            <stop offset='100%' stop-color='#ffffff'/>
        </radialGradient>
        <mask id="mask-__UID__">
            <rect x="0" y="0" width="500" height="200" fill="url(#gradient-__UID__)"></rect>
        </mask>
    </defs>
    <rect x="0" width="500" height="200" fill="currentColor" mask="url(#mask-__UID__)"></rect>
</svg>`, En = 0;
const nu = (e) => e.utils.createView({
  name: "image-preview-overlay",
  tag: "div",
  ignoreRect: !0,
  create: ({ root: t, props: i }) => {
    let a = ou;
    if (document.querySelector("base")) {
      const n = new URL(
        window.location.href.replace(window.location.hash, "")
      ).href;
      a = a.replace(/url\(\#/g, "url(" + n + "#");
    }
    En++, t.element.classList.add(
      `filepond--image-preview-overlay-${i.status}`
    ), t.element.innerHTML = a.replace(/__UID__/g, En);
  },
  mixins: {
    styles: ["opacity"],
    animations: {
      opacity: { type: "spring", mass: 25 }
    }
  }
}), su = function() {
  self.onmessage = (e) => {
    createImageBitmap(e.data.message.file).then((t) => {
      self.postMessage({ id: e.data.id, message: t }, [t]);
    });
  };
}, ru = function() {
  self.onmessage = (e) => {
    const t = e.data.message.imageData, i = e.data.message.colorMatrix, a = t.data, n = a.length, o = i[0], s = i[1], r = i[2], l = i[3], p = i[4], c = i[5], d = i[6], h = i[7], u = i[8], m = i[9], g = i[10], b = i[11], E = i[12], f = i[13], v = i[14], x = i[15], S = i[16], y = i[17], C = i[18], T = i[19];
    let w = 0, D = 0, A = 0, L = 0, V = 0;
    for (; w < n; w += 4)
      D = a[w] / 255, A = a[w + 1] / 255, L = a[w + 2] / 255, V = a[w + 3] / 255, a[w] = Math.max(
        0,
        Math.min((D * o + A * s + L * r + V * l + p) * 255, 255)
      ), a[w + 1] = Math.max(
        0,
        Math.min((D * c + A * d + L * h + V * u + m) * 255, 255)
      ), a[w + 2] = Math.max(
        0,
        Math.min((D * g + A * b + L * E + V * f + v) * 255, 255)
      ), a[w + 3] = Math.max(
        0,
        Math.min((D * x + A * S + L * y + V * C + T) * 255, 255)
      );
    self.postMessage({ id: e.data.id, message: t }, [
      t.data.buffer
    ]);
  };
}, lu = (e, t) => {
  let i = new Image();
  i.onload = () => {
    const a = i.naturalWidth, n = i.naturalHeight;
    i = null, t(a, n);
  }, i.src = e;
}, cu = {
  1: () => [1, 0, 0, 1, 0, 0],
  2: (e) => [-1, 0, 0, 1, e, 0],
  3: (e, t) => [-1, 0, 0, -1, e, t],
  4: (e, t) => [1, 0, 0, -1, 0, t],
  5: () => [0, 1, 1, 0, 0, 0],
  6: (e, t) => [0, 1, -1, 0, t, 0],
  7: (e, t) => [0, -1, -1, 0, t, e],
  8: (e) => [0, -1, 1, 0, 0, e]
}, du = (e, t, i, a) => {
  a !== -1 && e.transform.apply(e, cu[a](t, i));
}, pu = (e, t, i, a) => {
  t = Math.round(t), i = Math.round(i);
  const n = document.createElement("canvas");
  n.width = t, n.height = i;
  const o = n.getContext("2d");
  return a >= 5 && a <= 8 && ([t, i] = [i, t]), du(o, t, i, a), o.drawImage(e, 0, 0, t, i), n;
}, Ws = (e) => /^image/.test(e.type) && !/svg/.test(e.type), hu = 10, uu = 10, mu = (e) => {
  const t = Math.min(hu / e.width, uu / e.height), i = document.createElement("canvas"), a = i.getContext("2d"), n = i.width = Math.ceil(e.width * t), o = i.height = Math.ceil(e.height * t);
  a.drawImage(e, 0, 0, n, o);
  let s = null;
  try {
    s = a.getImageData(0, 0, n, o).data;
  } catch {
    return null;
  }
  const r = s.length;
  let l = 0, p = 0, c = 0, d = 0;
  for (; d < r; d += 4)
    l += s[d] * s[d], p += s[d + 1] * s[d + 1], c += s[d + 2] * s[d + 2];
  return l = pa(l, r), p = pa(p, r), c = pa(c, r), { r: l, g: p, b: c };
}, pa = (e, t) => Math.floor(Math.sqrt(e / (t / 4))), gu = (e, t) => (t = t || document.createElement("canvas"), t.width = e.width, t.height = e.height, t.getContext("2d").drawImage(e, 0, 0), t), fu = (e) => {
  let t;
  try {
    t = new ImageData(e.width, e.height);
  } catch {
    t = document.createElement("canvas").getContext("2d").createImageData(e.width, e.height);
  }
  return t.data.set(new Uint8ClampedArray(e.data)), t;
}, bu = (e) => new Promise((t, i) => {
  const a = new Image();
  a.crossOrigin = "Anonymous", a.onload = () => {
    t(a);
  }, a.onerror = (n) => {
    i(n);
  }, a.src = e;
}), yu = (e) => {
  const t = nu(e), i = au(e), { createWorker: a } = e.utils, n = (f, v, x) => new Promise((S) => {
    f.ref.imageData || (f.ref.imageData = x.getContext("2d").getImageData(0, 0, x.width, x.height));
    const y = fu(f.ref.imageData);
    if (!v || v.length !== 20)
      return x.getContext("2d").putImageData(y, 0, 0), S();
    const C = a(ru);
    C.post(
      {
        imageData: y,
        colorMatrix: v
      },
      (T) => {
        x.getContext("2d").putImageData(T, 0, 0), C.terminate(), S();
      },
      [y.data.buffer]
    );
  }), o = (f, v) => {
    f.removeChildView(v), v.image.width = 1, v.image.height = 1, v._destroy();
  }, s = ({ root: f }) => {
    const v = f.ref.images.shift();
    return v.opacity = 0, v.translateY = -15, f.ref.imageViewBin.push(v), v;
  }, r = ({ root: f, props: v, image: x }) => {
    const S = v.id, y = f.query("GET_ITEM", { id: S });
    if (!y) return;
    const C = y.getMetadata("crop") || {
      center: {
        x: 0.5,
        y: 0.5
      },
      flip: {
        horizontal: !1,
        vertical: !1
      },
      zoom: 1,
      rotation: 0,
      aspectRatio: null
    }, T = f.query(
      "GET_IMAGE_TRANSFORM_CANVAS_BACKGROUND_COLOR"
    );
    let w, D, A = !1;
    f.query("GET_IMAGE_PREVIEW_MARKUP_SHOW") && (w = y.getMetadata("markup") || [], D = y.getMetadata("resize"), A = !0);
    const L = f.appendChildView(
      f.createChildView(i, {
        id: S,
        image: x,
        crop: C,
        resize: D,
        markup: w,
        dirty: A,
        background: T,
        opacity: 0,
        scaleX: 1.15,
        scaleY: 1.15,
        translateY: 15
      }),
      f.childViews.length
    );
    f.ref.images.push(L), L.opacity = 1, L.scaleX = 1, L.scaleY = 1, L.translateY = 0, setTimeout(() => {
      f.dispatch("DID_IMAGE_PREVIEW_SHOW", { id: S });
    }, 250);
  }, l = ({ root: f, props: v }) => {
    const x = f.query("GET_ITEM", { id: v.id });
    if (!x) return;
    const S = f.ref.images[f.ref.images.length - 1];
    S.crop = x.getMetadata("crop"), S.background = f.query(
      "GET_IMAGE_TRANSFORM_CANVAS_BACKGROUND_COLOR"
    ), f.query("GET_IMAGE_PREVIEW_MARKUP_SHOW") && (S.dirty = !0, S.resize = x.getMetadata("resize"), S.markup = x.getMetadata("markup"));
  }, p = ({ root: f, props: v, action: x }) => {
    if (!/crop|filter|markup|resize/.test(x.change.key) || !f.ref.images.length) return;
    const S = f.query("GET_ITEM", { id: v.id });
    if (S) {
      if (/filter/.test(x.change.key)) {
        const y = f.ref.images[f.ref.images.length - 1];
        n(f, x.change.value, y.image);
        return;
      }
      if (/crop|markup|resize/.test(x.change.key)) {
        const y = S.getMetadata("crop"), C = f.ref.images[f.ref.images.length - 1];
        if (y && y.aspectRatio && C.crop && C.crop.aspectRatio && Math.abs(y.aspectRatio - C.crop.aspectRatio) > 1e-5) {
          const T = s({ root: f });
          r({ root: f, props: v, image: gu(T.image) });
        } else
          l({ root: f, props: v });
      }
    }
  }, c = (f) => {
    const x = window.navigator.userAgent.match(/Firefox\/([0-9]+)\./), S = x ? parseInt(x[1]) : null;
    return S !== null && S <= 58 ? !1 : "createImageBitmap" in window && Ws(f);
  }, d = ({ root: f, props: v }) => {
    const { id: x } = v, S = f.query("GET_ITEM", x);
    if (!S) return;
    const y = URL.createObjectURL(S.file);
    lu(y, (C, T) => {
      f.dispatch("DID_IMAGE_PREVIEW_CALCULATE_SIZE", {
        id: x,
        width: C,
        height: T
      });
    });
  }, h = ({ root: f, props: v }) => {
    const { id: x } = v, S = f.query("GET_ITEM", x);
    if (!S) return;
    const y = URL.createObjectURL(S.file), C = () => {
      bu(y).then(T);
    }, T = (w) => {
      URL.revokeObjectURL(y);
      const A = (S.getMetadata("exif") || {}).orientation || -1;
      let { width: L, height: V } = w;
      if (!L || !V) return;
      A >= 5 && A <= 8 && ([L, V] = [V, L]);
      const R = Math.max(1, window.devicePixelRatio * 0.75), I = f.query("GET_IMAGE_PREVIEW_ZOOM_FACTOR") * R, _ = V / L, B = f.rect.element.width, F = f.rect.element.height;
      let W = B, N = W * _;
      _ > 1 ? (W = Math.min(L, B * I), N = W * _) : (N = Math.min(V, F * I), W = N / _);
      const Z = pu(
        w,
        W,
        N,
        A
      ), K = () => {
        const me = f.query(
          "GET_IMAGE_PREVIEW_CALCULATE_AVERAGE_IMAGE_COLOR"
        ) ? mu(data) : null;
        S.setMetadata("color", me, !0), "close" in w && w.close(), f.ref.overlayShadow.opacity = 1, r({ root: f, props: v, image: Z });
      }, Q = S.getMetadata("filter");
      Q ? n(f, Q, Z).then(K) : K();
    };
    if (c(S.file)) {
      const w = a(su);
      w.post(
        {
          file: S.file
        },
        (D) => {
          if (w.terminate(), !D) {
            C();
            return;
          }
          T(D);
        }
      );
    } else
      C();
  }, u = ({ root: f }) => {
    const v = f.ref.images[f.ref.images.length - 1];
    v.translateY = 0, v.scaleX = 1, v.scaleY = 1, v.opacity = 1;
  }, m = ({ root: f }) => {
    f.ref.overlayShadow.opacity = 1, f.ref.overlayError.opacity = 0, f.ref.overlaySuccess.opacity = 0;
  }, g = ({ root: f }) => {
    f.ref.overlayShadow.opacity = 0.25, f.ref.overlayError.opacity = 1;
  }, b = ({ root: f }) => {
    f.ref.overlayShadow.opacity = 0.25, f.ref.overlaySuccess.opacity = 1;
  }, E = ({ root: f }) => {
    f.ref.images = [], f.ref.imageData = null, f.ref.imageViewBin = [], f.ref.overlayShadow = f.appendChildView(
      f.createChildView(t, {
        opacity: 0,
        status: "idle"
      })
    ), f.ref.overlaySuccess = f.appendChildView(
      f.createChildView(t, {
        opacity: 0,
        status: "success"
      })
    ), f.ref.overlayError = f.appendChildView(
      f.createChildView(t, {
        opacity: 0,
        status: "failure"
      })
    );
  };
  return e.utils.createView({
    name: "image-preview-wrapper",
    create: E,
    styles: ["height"],
    apis: ["height"],
    destroy: ({ root: f }) => {
      f.ref.images.forEach((v) => {
        v.image.width = 1, v.image.height = 1;
      });
    },
    didWriteView: ({ root: f }) => {
      f.ref.images.forEach((v) => {
        v.dirty = !1;
      });
    },
    write: e.utils.createRoute(
      {
        // image preview stated
        DID_IMAGE_PREVIEW_DRAW: u,
        DID_IMAGE_PREVIEW_CONTAINER_CREATE: d,
        DID_FINISH_CALCULATE_PREVIEWSIZE: h,
        DID_UPDATE_ITEM_METADATA: p,
        // file states
        DID_THROW_ITEM_LOAD_ERROR: g,
        DID_THROW_ITEM_PROCESSING_ERROR: g,
        DID_THROW_ITEM_INVALID: g,
        DID_COMPLETE_ITEM_PROCESSING: b,
        DID_START_ITEM_PROCESSING: m,
        DID_REVERT_ITEM_PROCESSING: m
      },
      ({ root: f }) => {
        const v = f.ref.imageViewBin.filter(
          (x) => x.opacity === 0
        );
        f.ref.imageViewBin = f.ref.imageViewBin.filter(
          (x) => x.opacity > 0
        ), v.forEach((x) => o(f, x)), v.length = 0;
      }
    )
  });
}, Hs = (e) => {
  const { addFilter: t, utils: i } = e, { Type: a, createRoute: n, isFile: o } = i, s = yu(e);
  return t("CREATE_VIEW", (r) => {
    const { is: l, view: p, query: c } = r;
    if (!l("file") || !c("GET_ALLOW_IMAGE_PREVIEW")) return;
    const d = ({ root: b, props: E }) => {
      const { id: f } = E, v = c("GET_ITEM", f);
      if (!v || !o(v.file) || v.archived) return;
      const x = v.file;
      if (!wh(x) || !c("GET_IMAGE_PREVIEW_FILTER_ITEM")(v)) return;
      const S = "createImageBitmap" in (window || {}), y = c("GET_IMAGE_PREVIEW_MAX_FILE_SIZE");
      if (!S && y && x.size > y)
        return;
      b.ref.imagePreview = p.appendChildView(
        p.createChildView(s, { id: f })
      );
      const C = b.query("GET_IMAGE_PREVIEW_HEIGHT");
      C && b.dispatch("DID_UPDATE_PANEL_HEIGHT", {
        id: v.id,
        height: C
      });
      const T = !S && x.size > c("GET_IMAGE_PREVIEW_MAX_INSTANT_PREVIEW_FILE_SIZE");
      b.dispatch("DID_IMAGE_PREVIEW_CONTAINER_CREATE", { id: f }, T);
    }, h = (b, E) => {
      if (!b.ref.imagePreview) return;
      let { id: f } = E;
      const v = b.query("GET_ITEM", { id: f });
      if (!v) return;
      const x = b.query("GET_PANEL_ASPECT_RATIO"), S = b.query("GET_ITEM_PANEL_ASPECT_RATIO"), y = b.query("GET_IMAGE_PREVIEW_HEIGHT");
      if (x || S || y) return;
      let { imageWidth: C, imageHeight: T } = b.ref;
      if (!C || !T) return;
      const w = b.query("GET_IMAGE_PREVIEW_MIN_HEIGHT"), D = b.query("GET_IMAGE_PREVIEW_MAX_HEIGHT"), L = (v.getMetadata("exif") || {}).orientation || -1;
      if (L >= 5 && L <= 8 && ([C, T] = [T, C]), !Ws(v.file) || b.query("GET_IMAGE_PREVIEW_UPSCALE")) {
        const B = 2048 / C;
        C *= B, T *= B;
      }
      const V = T / C, R = (v.getMetadata("crop") || {}).aspectRatio || V;
      let O = Math.max(
        w,
        Math.min(T, D)
      );
      const I = b.rect.element.width, _ = Math.min(
        I * R,
        O
      );
      b.dispatch("DID_UPDATE_PANEL_HEIGHT", {
        id: v.id,
        height: _
      });
    }, u = ({ root: b }) => {
      b.ref.shouldRescale = !0;
    }, m = ({ root: b, action: E }) => {
      E.change.key === "crop" && (b.ref.shouldRescale = !0);
    }, g = ({ root: b, action: E }) => {
      b.ref.imageWidth = E.width, b.ref.imageHeight = E.height, b.ref.shouldRescale = !0, b.ref.shouldDrawPreview = !0, b.dispatch("KICK");
    };
    p.registerWriter(
      n(
        {
          DID_RESIZE_ROOT: u,
          DID_STOP_RESIZE: u,
          DID_LOAD_ITEM: d,
          DID_IMAGE_PREVIEW_CALCULATE_SIZE: g,
          DID_UPDATE_ITEM_METADATA: m
        },
        ({ root: b, props: E }) => {
          b.ref.imagePreview && (b.rect.element.hidden || (b.ref.shouldRescale && (h(b, E), b.ref.shouldRescale = !1), b.ref.shouldDrawPreview && (requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              b.dispatch("DID_FINISH_CALCULATE_PREVIEWSIZE", {
                id: E.id
              });
            });
          }), b.ref.shouldDrawPreview = !1)));
        }
      )
    );
  }), {
    options: {
      // Enable or disable image preview
      allowImagePreview: [!0, a.BOOLEAN],
      // filters file items to determine which are shown as preview
      imagePreviewFilterItem: [() => !0, a.FUNCTION],
      // Fixed preview height
      imagePreviewHeight: [null, a.INT],
      // Min image height
      imagePreviewMinHeight: [44, a.INT],
      // Max image height
      imagePreviewMaxHeight: [256, a.INT],
      // Max size of preview file for when createImageBitmap is not supported
      imagePreviewMaxFileSize: [null, a.INT],
      // The amount of extra pixels added to the image preview to allow comfortable zooming
      imagePreviewZoomFactor: [2, a.INT],
      // Should we upscale small images to fit the max bounding box of the preview area
      imagePreviewUpscale: [!1, a.BOOLEAN],
      // Max size of preview file that we allow to try to instant preview if createImageBitmap is not supported, else image is queued for loading
      imagePreviewMaxInstantPreviewFileSize: [1e6, a.INT],
      // Style of the transparancy indicator used behind images
      imagePreviewTransparencyIndicator: [null, a.STRING],
      // Enables or disables reading average image color
      imagePreviewCalculateAverageImageColor: [!1, a.BOOLEAN],
      // Enables or disables the previewing of markup
      imagePreviewMarkupShow: [!0, a.BOOLEAN],
      // Allows filtering of markup to only show certain shapes
      imagePreviewMarkupFilter: [() => !0, a.FUNCTION]
    }
  };
}, vu = typeof window < "u" && typeof window.document < "u";
vu && document.dispatchEvent(
  new CustomEvent("FilePond:pluginloaded", { detail: Hs })
);
const Eu = (e) => /^image/.test(e.type), xu = (e, t) => {
  let i = new Image();
  i.onload = () => {
    const a = i.naturalWidth, n = i.naturalHeight;
    i = null, t({ width: a, height: n });
  }, i.onerror = () => t(null), i.src = e;
}, js = ({ addFilter: e, utils: t }) => {
  const { Type: i } = t;
  return e(
    "DID_LOAD_ITEM",
    (a, { query: n }) => new Promise((o, s) => {
      const r = a.file;
      if (!Eu(r) || !n("GET_ALLOW_IMAGE_RESIZE"))
        return o(a);
      const l = n("GET_IMAGE_RESIZE_MODE"), p = n("GET_IMAGE_RESIZE_TARGET_WIDTH"), c = n("GET_IMAGE_RESIZE_TARGET_HEIGHT"), d = n("GET_IMAGE_RESIZE_UPSCALE");
      if (p === null && c === null) return o(a);
      const h = p === null ? c : p, u = c === null ? h : c, m = URL.createObjectURL(r);
      xu(m, (g) => {
        if (URL.revokeObjectURL(m), !g) return o(a);
        let { width: b, height: E } = g;
        const f = (a.getMetadata("exif") || {}).orientation || -1;
        if (f >= 5 && f <= 8 && ([b, E] = [E, b]), b === h && E === u)
          return o(a);
        if (!d) {
          if (l === "cover") {
            if (b <= h || E <= u)
              return o(a);
          } else if (b <= h && E <= h)
            return o(a);
        }
        a.setMetadata("resize", {
          mode: l,
          upscale: d,
          size: {
            width: h,
            height: u
          }
        }), o(a);
      });
    })
  ), {
    options: {
      // Enable or disable image resizing
      allowImageResize: [!0, i.BOOLEAN],
      // the method of rescaling
      // - force => force set size
      // - cover => pick biggest dimension
      // - contain => pick smaller dimension
      imageResizeMode: ["cover", i.STRING],
      // set to false to disable upscaling of image smaller than the target width / height
      imageResizeUpscale: [!0, i.BOOLEAN],
      // target width
      imageResizeTargetWidth: [null, i.INT],
      // target height
      imageResizeTargetHeight: [null, i.INT]
    }
  };
}, Tu = typeof window < "u" && typeof window.document < "u";
Tu && document.dispatchEvent(new CustomEvent("FilePond:pluginloaded", { detail: js }));
const Su = (e) => /^image/.test(e.type), wu = (e) => e.substr(0, e.lastIndexOf(".")) || e, Iu = {
  jpeg: "jpg",
  "svg+xml": "svg"
}, Cu = (e, t) => {
  const i = wu(e), a = t.split("/")[1], n = Iu[a] || a;
  return `${i}.${n}`;
}, Ru = (e) => /jpeg|png|svg\+xml/.test(e) ? e : "image/jpeg", _u = (e) => /^image/.test(e.type), Mu = {
  1: () => [1, 0, 0, 1, 0, 0],
  2: (e) => [-1, 0, 0, 1, e, 0],
  3: (e, t) => [-1, 0, 0, -1, e, t],
  4: (e, t) => [1, 0, 0, -1, 0, t],
  5: () => [0, 1, 1, 0, 0, 0],
  6: (e, t) => [0, 1, -1, 0, t, 0],
  7: (e, t) => [0, -1, -1, 0, t, e],
  8: (e) => [0, -1, 1, 0, 0, e]
}, Lu = (e, t, i) => (i === -1 && (i = 1), Mu[i](e, t)), di = (e, t) => ({ x: e, y: t }), ku = (e, t) => e.x * t.x + e.y * t.y, xn = (e, t) => di(e.x - t.x, e.y - t.y), Au = (e, t) => ku(xn(e, t), xn(e, t)), Tn = (e, t) => Math.sqrt(Au(e, t)), Sn = (e, t) => {
  const i = e, a = 1.5707963267948966, n = t, o = 1.5707963267948966 - t, s = Math.sin(a), r = Math.sin(n), l = Math.sin(o), p = Math.cos(o), c = i / s, d = c * r, h = c * l;
  return di(p * d, p * h);
}, Pu = (e, t) => {
  const i = e.width, a = e.height, n = Sn(i, t), o = Sn(a, t), s = di(e.x + Math.abs(n.x), e.y - Math.abs(n.y)), r = di(e.x + e.width + Math.abs(o.y), e.y + Math.abs(o.x)), l = di(e.x - Math.abs(o.y), e.y + e.height - Math.abs(o.x));
  return {
    width: Tn(s, r),
    height: Tn(s, l)
  };
}, Ys = (e, t, i = 0, a = { x: 0.5, y: 0.5 }) => {
  const n = a.x > 0.5 ? 1 - a.x : a.x, o = a.y > 0.5 ? 1 - a.y : a.y, s = n * 2 * e.width, r = o * 2 * e.height, l = Pu(t, i);
  return Math.max(l.width / s, l.height / r);
}, $s = (e, t) => {
  let i = e.width, a = i * t;
  a > e.height && (a = e.height, i = a / t);
  const n = (e.width - i) * 0.5, o = (e.height - a) * 0.5;
  return {
    x: n,
    y: o,
    width: i,
    height: a
  };
}, wn = (e, t, i = 1) => {
  const a = e.height / e.width;
  let n = 1, o = t, s = 1, r = a;
  r > o && (r = o, s = r / a);
  const l = Math.max(n / s, o / r), p = e.width / (i * l * s), c = p * t;
  return {
    width: p,
    height: c
  };
}, qs = (e) => {
  e.width = 1, e.height = 1, e.getContext("2d").clearRect(0, 0, 1, 1);
}, In = (e) => e && (e.horizontal || e.vertical), zu = (e, t, i) => {
  if (t <= 1 && !In(i))
    return e.width = e.naturalWidth, e.height = e.naturalHeight, e;
  const a = document.createElement("canvas"), n = e.naturalWidth, o = e.naturalHeight, s = t >= 5 && t <= 8;
  s ? (a.width = o, a.height = n) : (a.width = n, a.height = o);
  const r = a.getContext("2d");
  if (t && r.transform.apply(r, Lu(n, o, t)), In(i)) {
    const l = [1, 0, 0, 1, 0, 0];
    (!s && i.horizontal || s & i.vertical) && (l[0] = -1, l[4] = n), (!s && i.vertical || s && i.horizontal) && (l[3] = -1, l[5] = o), r.transform(...l);
  }
  return r.drawImage(e, 0, 0, n, o), a;
}, Du = (e, t, i = {}, a = {}) => {
  const { canvasMemoryLimit: n, background: o = null } = a, s = i.zoom || 1, r = zu(e, t, i.flip), l = {
    width: r.width,
    height: r.height
  }, p = i.aspectRatio || l.height / l.width;
  let c = wn(l, p, s);
  if (n) {
    const v = c.width * c.height;
    if (v > n) {
      const x = Math.sqrt(n) / Math.sqrt(v);
      l.width = Math.floor(l.width * x), l.height = Math.floor(l.height * x), c = wn(l, p, s);
    }
  }
  const d = document.createElement("canvas"), h = {
    x: c.width * 0.5,
    y: c.height * 0.5
  }, u = {
    width: c.width,
    height: c.height
  }, m = typeof i.scaleToFit > "u" || i.scaleToFit, g = s * Ys(
    l,
    $s(u, p),
    i.rotation,
    m ? i.center : { x: 0.5, y: 0.5 }
  );
  d.width = Math.round(c.width / g), d.height = Math.round(c.height / g), h.x /= g, h.y /= g;
  const b = {
    x: h.x - l.width * (i.center ? i.center.x : 0.5),
    y: h.y - l.height * (i.center ? i.center.y : 0.5)
  }, E = d.getContext("2d");
  o && (E.fillStyle = o, E.fillRect(0, 0, d.width, d.height)), E.translate(h.x, h.y), E.rotate(i.rotation || 0), E.drawImage(
    r,
    b.x - h.x,
    b.y - h.y,
    l.width,
    l.height
  );
  const f = E.getImageData(0, 0, d.width, d.height);
  return qs(d), f;
}, Ou = typeof window < "u" && typeof window.document < "u";
Ou && (HTMLCanvasElement.prototype.toBlob || Object.defineProperty(HTMLCanvasElement.prototype, "toBlob", {
  value: function(e, t, i) {
    var a = this.toDataURL(t, i).split(",")[1];
    setTimeout(function() {
      for (var n = atob(a), o = n.length, s = new Uint8Array(o), r = 0; r < o; r++)
        s[r] = n.charCodeAt(r);
      e(new Blob([s], { type: t || "image/png" }));
    });
  }
}));
const Fu = (e, t, i = null) => new Promise((a) => {
  const n = i ? i(e) : e;
  Promise.resolve(n).then((o) => {
    o.toBlob(a, t.type, t.quality);
  });
}), Vi = (e, t) => gi(e.x * t, e.y * t), Gi = (e, t) => gi(e.x + t.x, e.y + t.y), Xs = (e) => {
  const t = Math.sqrt(e.x * e.x + e.y * e.y);
  return t === 0 ? {
    x: 0,
    y: 0
  } : gi(e.x / t, e.y / t);
}, at = (e, t, i) => {
  const a = Math.cos(t), n = Math.sin(t), o = gi(e.x - i.x, e.y - i.y);
  return gi(i.x + a * o.x - n * o.y, i.y + n * o.x + a * o.y);
}, gi = (e = 0, t = 0) => ({ x: e, y: t }), ve = (e, t, i = 1, a) => {
  if (typeof e == "string")
    return parseFloat(e) * i;
  if (typeof e == "number")
    return e * (a ? t[a] : Math.min(t.width, t.height));
}, Tt = (e, t, i) => {
  const a = e.borderStyle || e.lineStyle || "solid", n = e.backgroundColor || e.fontColor || "transparent", o = e.borderColor || e.lineColor || "transparent", s = ve(e.borderWidth || e.lineWidth, t, i), r = e.lineCap || "round", l = e.lineJoin || "round", p = typeof a == "string" ? "" : a.map((d) => ve(d, t, i)).join(","), c = e.opacity || 1;
  return {
    "stroke-linecap": r,
    "stroke-linejoin": l,
    "stroke-width": s || 0,
    "stroke-dasharray": p,
    stroke: o,
    fill: n,
    opacity: c
  };
}, ze = (e) => e != null, Ht = (e, t, i = 1) => {
  let a = ve(e.x, t, i, "width") || ve(e.left, t, i, "width"), n = ve(e.y, t, i, "height") || ve(e.top, t, i, "height"), o = ve(e.width, t, i, "width"), s = ve(e.height, t, i, "height"), r = ve(e.right, t, i, "width"), l = ve(e.bottom, t, i, "height");
  return ze(n) || (ze(s) && ze(l) ? n = t.height - s - l : n = l), ze(a) || (ze(o) && ze(r) ? a = t.width - o - r : a = r), ze(o) || (ze(a) && ze(r) ? o = t.width - a - r : o = 0), ze(s) || (ze(n) && ze(l) ? s = t.height - n - l : s = 0), {
    x: a || 0,
    y: n || 0,
    width: o || 0,
    height: s || 0
  };
}, Bu = (e) => e.map((t, i) => `${i === 0 ? "M" : "L"} ${t.x} ${t.y}`).join(" "), $e = (e, t) => Object.keys(t).forEach((i) => e.setAttribute(i, t[i])), Nu = "http://www.w3.org/2000/svg", Pt = (e, t) => {
  const i = document.createElementNS(Nu, e);
  return t && $e(i, t), i;
}, Vu = (e) => $e(e, {
  ...e.rect,
  ...e.styles
}), Gu = (e) => {
  const t = e.rect.x + e.rect.width * 0.5, i = e.rect.y + e.rect.height * 0.5, a = e.rect.width * 0.5, n = e.rect.height * 0.5;
  return $e(e, {
    cx: t,
    cy: i,
    rx: a,
    ry: n,
    ...e.styles
  });
}, Uu = {
  contain: "xMidYMid meet",
  cover: "xMidYMid slice"
}, Wu = (e, t) => {
  $e(e, {
    ...e.rect,
    ...e.styles,
    preserveAspectRatio: Uu[t.fit] || "none"
  });
}, Hu = {
  left: "start",
  center: "middle",
  right: "end"
}, ju = (e, t, i, a) => {
  const n = ve(t.fontSize, i, a), o = t.fontFamily || "sans-serif", s = t.fontWeight || "normal", r = Hu[t.textAlign] || "start";
  $e(e, {
    ...e.rect,
    ...e.styles,
    "stroke-width": 0,
    "font-weight": s,
    "font-size": n,
    "font-family": o,
    "text-anchor": r
  }), e.text !== t.text && (e.text = t.text, e.textContent = t.text.length ? t.text : " ");
}, Yu = (e, t, i, a) => {
  $e(e, {
    ...e.rect,
    ...e.styles,
    fill: "none"
  });
  const n = e.childNodes[0], o = e.childNodes[1], s = e.childNodes[2], r = e.rect, l = {
    x: e.rect.x + e.rect.width,
    y: e.rect.y + e.rect.height
  };
  if ($e(n, {
    x1: r.x,
    y1: r.y,
    x2: l.x,
    y2: l.y
  }), !t.lineDecoration) return;
  o.style.display = "none", s.style.display = "none";
  const p = Xs({
    x: l.x - r.x,
    y: l.y - r.y
  }), c = ve(0.05, i, a);
  if (t.lineDecoration.indexOf("arrow-begin") !== -1) {
    const d = Vi(p, c), h = Gi(r, d), u = at(r, 2, h), m = at(r, -2, h);
    $e(o, {
      style: "display:block;",
      d: `M${u.x},${u.y} L${r.x},${r.y} L${m.x},${m.y}`
    });
  }
  if (t.lineDecoration.indexOf("arrow-end") !== -1) {
    const d = Vi(p, -c), h = Gi(l, d), u = at(l, 2, h), m = at(l, -2, h);
    $e(s, {
      style: "display:block;",
      d: `M${u.x},${u.y} L${l.x},${l.y} L${m.x},${m.y}`
    });
  }
}, $u = (e, t, i, a) => {
  $e(e, {
    ...e.styles,
    fill: "none",
    d: Bu(
      t.points.map((n) => ({
        x: ve(n.x, i, a, "width"),
        y: ve(n.y, i, a, "height")
      }))
    )
  });
}, Li = (e) => (t) => Pt(e, { id: t.id }), qu = (e) => {
  const t = Pt("image", {
    id: e.id,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    opacity: "0"
  });
  return t.onload = () => {
    t.setAttribute("opacity", e.opacity || 1);
  }, t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e.src), t;
}, Xu = (e) => {
  const t = Pt("g", {
    id: e.id,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  }), i = Pt("line");
  t.appendChild(i);
  const a = Pt("path");
  t.appendChild(a);
  const n = Pt("path");
  return t.appendChild(n), t;
}, Zu = {
  image: qu,
  rect: Li("rect"),
  ellipse: Li("ellipse"),
  text: Li("text"),
  path: Li("path"),
  line: Xu
}, Ku = {
  rect: Vu,
  ellipse: Gu,
  image: Wu,
  text: ju,
  path: $u,
  line: Yu
}, Qu = (e, t) => Zu[e](t), Ju = (e, t, i, a, n) => {
  t !== "path" && (e.rect = Ht(i, a, n)), e.styles = Tt(i, a, n), Ku[t](e, i, a, n);
}, Zs = (e, t) => e[1].zIndex > t[1].zIndex ? 1 : e[1].zIndex < t[1].zIndex ? -1 : 0, em = (e, t = {}, i, a) => new Promise((n) => {
  const { background: o = null } = a, s = new FileReader();
  s.onloadend = () => {
    const r = s.result, l = document.createElement("div");
    l.style.cssText = "position:absolute;pointer-events:none;width:0;height:0;visibility:hidden;", l.innerHTML = r;
    const p = l.querySelector("svg");
    document.body.appendChild(l);
    const c = p.getBBox();
    l.parentNode.removeChild(l);
    const d = l.querySelector("title"), h = p.getAttribute("viewBox") || "", u = p.getAttribute("width") || "", m = p.getAttribute("height") || "";
    let g = parseFloat(u) || null, b = parseFloat(m) || null;
    const E = (u.match(/[a-z]+/) || [])[0] || "", f = (m.match(/[a-z]+/) || [])[0] || "", v = h.split(" ").map(parseFloat), x = v.length ? {
      x: v[0],
      y: v[1],
      width: v[2],
      height: v[3]
    } : c;
    let S = g ?? x.width, y = b ?? x.height;
    p.style.overflow = "visible", p.setAttribute("width", S), p.setAttribute("height", y);
    let C = "";
    if (i && i.length) {
      const Q = {
        width: S,
        height: y
      };
      C = i.sort(Zs).reduce((me, G) => {
        const Y = Qu(G[0], G[1]);
        return Ju(Y, G[0], G[1], Q), Y.removeAttribute("id"), Y.getAttribute("opacity") === 1 && Y.removeAttribute("opacity"), me + `
` + Y.outerHTML + `
`;
      }, ""), C = `

<g>${C.replace(/&nbsp;/g, " ")}</g>

`;
    }
    const T = t.aspectRatio || y / S, w = S, D = w * T, A = typeof t.scaleToFit > "u" || t.scaleToFit, L = t.center ? t.center.x : 0.5, V = t.center ? t.center.y : 0.5, R = Ys(
      {
        width: S,
        height: y
      },
      $s(
        {
          width: w,
          height: D
        },
        T
      ),
      t.rotation,
      A ? { x: L, y: V } : {
        x: 0.5,
        y: 0.5
      }
    ), O = t.zoom * R, I = t.rotation * (180 / Math.PI), _ = {
      x: w * 0.5,
      y: D * 0.5
    }, B = {
      x: _.x - S * L,
      y: _.y - y * V
    }, F = [
      // rotate
      `rotate(${I} ${_.x} ${_.y})`,
      // scale
      `translate(${_.x} ${_.y})`,
      `scale(${O})`,
      `translate(${-_.x} ${-_.y})`,
      // offset
      `translate(${B.x} ${B.y})`
    ], W = t.flip && t.flip.horizontal, N = t.flip && t.flip.vertical, Z = [
      `scale(${W ? -1 : 1} ${N ? -1 : 1})`,
      `translate(${W ? -S : 0} ${N ? -y : 0})`
    ], K = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${w}${E}" height="${D}${f}" 
viewBox="0 0 ${w} ${D}" ${o ? 'style="background:' + o + '" ' : ""}
preserveAspectRatio="xMinYMin"
xmlns:xlink="http://www.w3.org/1999/xlink"
xmlns="http://www.w3.org/2000/svg">
<!-- Generated by PQINA - https://pqina.nl/ -->
<title>${d ? d.textContent : ""}</title>
<g transform="${F.join(" ")}">
<g transform="${Z.join(" ")}">
${p.outerHTML}${C}
</g>
</g>
</svg>`;
    n(K);
  }, s.readAsText(e);
}), tm = (e) => {
  let t;
  try {
    t = new ImageData(e.width, e.height);
  } catch {
    t = document.createElement("canvas").getContext("2d").createImageData(e.width, e.height);
  }
  return t.data.set(e.data), t;
}, im = () => {
  const e = { resize: c, filter: p }, t = (d, h) => (d.forEach((u) => {
    h = e[u.type](h, u.data);
  }), h), i = (d, h) => {
    let u = d.transforms, m = null;
    if (u.forEach((g) => {
      g.type === "filter" && (m = g);
    }), m) {
      let g = null;
      u.forEach((b) => {
        b.type === "resize" && (g = b);
      }), g && (g.data.matrix = m.data, u = u.filter((b) => b.type !== "filter"));
    }
    h(t(u, d.imageData));
  };
  self.onmessage = (d) => {
    i(d.data.message, (h) => {
      self.postMessage({ id: d.data.id, message: h }, [h.data.buffer]);
    });
  };
  const a = 1, n = 1, o = 1;
  function s(d, h, u) {
    const m = h[d] / 255, g = h[d + 1] / 255, b = h[d + 2] / 255, E = h[d + 3] / 255, f = m * u[0] + g * u[1] + b * u[2] + E * u[3] + u[4], v = m * u[5] + g * u[6] + b * u[7] + E * u[8] + u[9], x = m * u[10] + g * u[11] + b * u[12] + E * u[13] + u[14], S = m * u[15] + g * u[16] + b * u[17] + E * u[18] + u[19], y = Math.max(0, f * S) + a * (1 - S), C = Math.max(0, v * S) + n * (1 - S), T = Math.max(0, x * S) + o * (1 - S);
    h[d] = Math.max(0, Math.min(1, y)) * 255, h[d + 1] = Math.max(0, Math.min(1, C)) * 255, h[d + 2] = Math.max(0, Math.min(1, T)) * 255;
  }
  const r = self.JSON.stringify([
    1,
    0,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    0,
    1,
    0
  ]);
  function l(d) {
    return self.JSON.stringify(d || []) === r;
  }
  function p(d, h) {
    if (!h || l(h)) return d;
    const u = d.data, m = u.length, g = h[0], b = h[1], E = h[2], f = h[3], v = h[4], x = h[5], S = h[6], y = h[7], C = h[8], T = h[9], w = h[10], D = h[11], A = h[12], L = h[13], V = h[14], R = h[15], O = h[16], I = h[17], _ = h[18], B = h[19];
    let F = 0, W = 0, N = 0, Z = 0, K = 0, Q = 0, me = 0, G = 0, Y = 0, X = 0, se = 0, ie = 0;
    for (; F < m; F += 4)
      W = u[F] / 255, N = u[F + 1] / 255, Z = u[F + 2] / 255, K = u[F + 3] / 255, Q = W * g + N * b + Z * E + K * f + v, me = W * x + N * S + Z * y + K * C + T, G = W * w + N * D + Z * A + K * L + V, Y = W * R + N * O + Z * I + K * _ + B, X = Math.max(0, Q * Y) + a * (1 - Y), se = Math.max(0, me * Y) + n * (1 - Y), ie = Math.max(0, G * Y) + o * (1 - Y), u[F] = Math.max(0, Math.min(1, X)) * 255, u[F + 1] = Math.max(0, Math.min(1, se)) * 255, u[F + 2] = Math.max(0, Math.min(1, ie)) * 255;
    return d;
  }
  function c(d, h) {
    let { mode: u = "contain", upscale: m = !1, width: g, height: b, matrix: E } = h;
    if (E = !E || l(E) ? null : E, !g && !b)
      return p(d, E);
    if (g === null ? g = b : b === null && (b = g), u !== "force") {
      let L = g / d.width, V = b / d.height, R = 1;
      if (u === "cover" ? R = Math.max(L, V) : u === "contain" && (R = Math.min(L, V)), R > 1 && m === !1)
        return p(d, E);
      g = d.width * R, b = d.height * R;
    }
    const f = d.width, v = d.height, x = Math.round(g), S = Math.round(b), y = d.data, C = new Uint8ClampedArray(x * S * 4), T = f / x, w = v / S, D = Math.ceil(T * 0.5), A = Math.ceil(w * 0.5);
    for (let L = 0; L < S; L++)
      for (let V = 0; V < x; V++) {
        let R = (V + L * x) * 4, O = 0, I = 0, _ = 0, B = 0, F = 0, W = 0, N = 0, Z = (L + 0.5) * w;
        for (let K = Math.floor(L * w); K < (L + 1) * w; K++) {
          let Q = Math.abs(Z - (K + 0.5)) / A, me = (V + 0.5) * T, G = Q * Q;
          for (let Y = Math.floor(V * T); Y < (V + 1) * T; Y++) {
            let X = Math.abs(me - (Y + 0.5)) / D, se = Math.sqrt(G + X * X);
            if (se >= -1 && se <= 1 && (O = 2 * se * se * se - 3 * se * se + 1, O > 0)) {
              X = 4 * (Y + K * f);
              let ie = y[X + 3];
              N += O * ie, _ += O, ie < 255 && (O = O * ie / 250), B += O * y[X], F += O * y[X + 1], W += O * y[X + 2], I += O;
            }
          }
        }
        C[R] = B / I, C[R + 1] = F / I, C[R + 2] = W / I, C[R + 3] = N / _, E && s(R, C, E);
      }
    return {
      data: C,
      width: x,
      height: S
    };
  }
}, am = (e, t) => {
  if (e.getUint32(t + 4, !1) !== 1165519206) return;
  t += 4;
  const i = e.getUint16(t += 6, !1) === 18761;
  t += e.getUint32(t + 4, i);
  const a = e.getUint16(t, i);
  t += 2;
  for (let n = 0; n < a; n++)
    if (e.getUint16(t + n * 12, i) === 274)
      return e.setUint16(t + n * 12 + 8, 1, i), !0;
  return !1;
}, om = (e) => {
  const t = new DataView(e);
  if (t.getUint16(0) !== 65496) return null;
  let i = 2, a, n, o = !1;
  for (; i < t.byteLength && (a = t.getUint16(i, !1), n = t.getUint16(i + 2, !1) + 2, !(!(a >= 65504 && a <= 65519 || a === 65534) || (o || (o = am(t, i)), i + n > t.byteLength))); )
    i += n;
  return e.slice(0, i);
}, nm = (e) => new Promise((t) => {
  const i = new FileReader();
  i.onload = () => t(om(i.result) || null), i.readAsArrayBuffer(e.slice(0, 256 * 1024));
}), sm = () => window.BlobBuilder = window.BlobBuilder || window.WebKitBlobBuilder || window.MozBlobBuilder || window.MSBlobBuilder, rm = (e, t) => {
  const i = sm();
  if (i) {
    const a = new i();
    return a.append(e), a.getBlob(t);
  }
  return new Blob([e], {
    type: t
  });
}, lm = () => Math.random().toString(36).substr(2, 9), cm = (e) => {
  const t = new Blob(["(", e.toString(), ")()"], { type: "application/javascript" }), i = URL.createObjectURL(t), a = new Worker(i), n = [];
  return {
    transfer: () => {
    },
    // (message, cb) => {}
    post: (o, s, r) => {
      const l = lm();
      n[l] = s, a.onmessage = (p) => {
        const c = n[p.data.id];
        c && (c(p.data.message), delete n[p.data.id]);
      }, a.postMessage(
        {
          id: l,
          message: o
        },
        r
      );
    },
    terminate: () => {
      a.terminate(), URL.revokeObjectURL(i);
    }
  };
}, dm = (e) => new Promise((t, i) => {
  const a = new Image();
  a.onload = () => {
    t(a);
  }, a.onerror = (n) => {
    i(n);
  }, a.src = e;
}), pm = (e) => e.reduce(
  (t, i) => t.then((a) => i().then(Array.prototype.concat.bind(a))),
  Promise.resolve([])
), hm = (e, t) => new Promise((i) => {
  const a = {
    width: e.width,
    height: e.height
  }, n = e.getContext("2d"), o = t.sort(Zs).map(
    (s) => () => new Promise((r) => {
      vm[s[0]](n, a, s[1], r) && r();
    })
  );
  pm(o).then(() => i(e));
}), jt = (e, t) => {
  e.beginPath(), e.lineCap = t["stroke-linecap"], e.lineJoin = t["stroke-linejoin"], e.lineWidth = t["stroke-width"], t["stroke-dasharray"].length && e.setLineDash(t["stroke-dasharray"].split(",")), e.fillStyle = t.fill, e.strokeStyle = t.stroke, e.globalAlpha = t.opacity || 1;
}, Yt = (e) => {
  e.fill(), e.stroke(), e.globalAlpha = 1;
}, um = (e, t, i) => {
  const a = Ht(i, t), n = Tt(i, t);
  return jt(e, n), e.rect(a.x, a.y, a.width, a.height), Yt(e), !0;
}, mm = (e, t, i) => {
  const a = Ht(i, t), n = Tt(i, t);
  jt(e, n);
  const o = a.x, s = a.y, r = a.width, l = a.height, p = 0.5522848, c = r / 2 * p, d = l / 2 * p, h = o + r, u = s + l, m = o + r / 2, g = s + l / 2;
  return e.moveTo(o, g), e.bezierCurveTo(o, g - d, m - c, s, m, s), e.bezierCurveTo(m + c, s, h, g - d, h, g), e.bezierCurveTo(h, g + d, m + c, u, m, u), e.bezierCurveTo(m - c, u, o, g + d, o, g), Yt(e), !0;
}, gm = (e, t, i, a) => {
  const n = Ht(i, t), o = Tt(i, t);
  jt(e, o);
  const s = new Image();
  new URL(i.src, window.location.href).origin !== window.location.origin && (s.crossOrigin = ""), s.onload = () => {
    if (i.fit === "cover") {
      const l = n.width / n.height, p = l > 1 ? s.width : s.height * l, c = l > 1 ? s.width / l : s.height, d = s.width * 0.5 - p * 0.5, h = s.height * 0.5 - c * 0.5;
      e.drawImage(s, d, h, p, c, n.x, n.y, n.width, n.height);
    } else if (i.fit === "contain") {
      const l = Math.min(n.width / s.width, n.height / s.height), p = l * s.width, c = l * s.height, d = n.x + n.width * 0.5 - p * 0.5, h = n.y + n.height * 0.5 - c * 0.5;
      e.drawImage(s, 0, 0, s.width, s.height, d, h, p, c);
    } else
      e.drawImage(
        s,
        0,
        0,
        s.width,
        s.height,
        n.x,
        n.y,
        n.width,
        n.height
      );
    Yt(e), a();
  }, s.src = i.src;
}, fm = (e, t, i) => {
  const a = Ht(i, t), n = Tt(i, t);
  jt(e, n);
  const o = ve(i.fontSize, t), s = i.fontFamily || "sans-serif", r = i.fontWeight || "normal", l = i.textAlign || "left";
  return e.font = `${r} ${o}px ${s}`, e.textAlign = l, e.fillText(i.text, a.x, a.y), Yt(e), !0;
}, bm = (e, t, i) => {
  const a = Tt(i, t);
  jt(e, a), e.beginPath();
  const n = i.points.map((s) => ({
    x: ve(s.x, t, 1, "width"),
    y: ve(s.y, t, 1, "height")
  }));
  e.moveTo(n[0].x, n[0].y);
  const o = n.length;
  for (let s = 1; s < o; s++)
    e.lineTo(n[s].x, n[s].y);
  return Yt(e), !0;
}, ym = (e, t, i) => {
  const a = Ht(i, t), n = Tt(i, t);
  jt(e, n), e.beginPath();
  const o = {
    x: a.x,
    y: a.y
  }, s = {
    x: a.x + a.width,
    y: a.y + a.height
  };
  e.moveTo(o.x, o.y), e.lineTo(s.x, s.y);
  const r = Xs({
    x: s.x - o.x,
    y: s.y - o.y
  }), l = 0.04 * Math.min(t.width, t.height);
  if (i.lineDecoration.indexOf("arrow-begin") !== -1) {
    const p = Vi(r, l), c = Gi(o, p), d = at(o, 2, c), h = at(o, -2, c);
    e.moveTo(d.x, d.y), e.lineTo(o.x, o.y), e.lineTo(h.x, h.y);
  }
  if (i.lineDecoration.indexOf("arrow-end") !== -1) {
    const p = Vi(r, -l), c = Gi(s, p), d = at(s, 2, c), h = at(s, -2, c);
    e.moveTo(d.x, d.y), e.lineTo(s.x, s.y), e.lineTo(h.x, h.y);
  }
  return Yt(e), !0;
}, vm = {
  rect: um,
  ellipse: mm,
  image: gm,
  text: fm,
  line: ym,
  path: bm
}, Em = (e) => {
  const t = document.createElement("canvas");
  return t.width = e.width, t.height = e.height, t.getContext("2d").putImageData(e, 0, 0), t;
}, xm = (e, t, i = {}) => new Promise((a, n) => {
  if (!e || !_u(e)) return n({ status: "not an image file", file: e });
  const { stripImageHead: o, beforeCreateBlob: s, afterCreateBlob: r, canvasMemoryLimit: l } = i, { crop: p, size: c, filter: d, markup: h, output: u } = t, m = t.image && t.image.orientation ? Math.max(1, Math.min(8, t.image.orientation)) : null, g = u && u.quality, b = g === null ? null : g / 100, E = u && u.type || null, f = u && u.background || null, v = [];
  c && (typeof c.width == "number" || typeof c.height == "number") && v.push({ type: "resize", data: c }), d && d.length === 20 && v.push({ type: "filter", data: d });
  const x = (C) => {
    const T = r ? r(C) : C;
    Promise.resolve(T).then(a);
  }, S = (C, T) => {
    const w = Em(C), D = h.length ? hm(w, h) : w;
    Promise.resolve(D).then((A) => {
      Fu(A, T, s).then((L) => {
        if (qs(A), o) return x(L);
        nm(e).then((V) => {
          V !== null && (L = new Blob([V, L.slice(20)], { type: L.type })), x(L);
        });
      }).catch(n);
    });
  };
  if (/svg/.test(e.type) && E === null)
    return em(e, p, h, { background: f }).then((C) => {
      a(rm(C, "image/svg+xml"));
    });
  const y = URL.createObjectURL(e);
  dm(y).then((C) => {
    URL.revokeObjectURL(y);
    const T = Du(C, m, p, {
      canvasMemoryLimit: l,
      background: f
    }), w = {
      quality: b,
      type: E || e.type
    };
    if (!v.length)
      return S(T, w);
    const D = cm(im);
    D.post(
      {
        transforms: v,
        imageData: T
      },
      (A) => {
        S(tm(A), w), D.terminate();
      },
      [T.data.buffer]
    );
  }).catch(n);
}), Tm = ["x", "y", "left", "top", "right", "bottom", "width", "height"], Sm = (e) => typeof e == "string" && /%/.test(e) ? parseFloat(e) / 100 : e, wm = (e) => {
  const [t, i] = e, a = i.points ? {} : Tm.reduce((n, o) => (n[o] = Sm(i[o]), n), {});
  return [
    t,
    {
      zIndex: 0,
      ...i,
      ...a
    }
  ];
}, Im = (e) => new Promise((t, i) => {
  const a = new Image();
  a.src = URL.createObjectURL(e);
  const n = () => {
    const s = a.naturalWidth, r = a.naturalHeight;
    s && r && (URL.revokeObjectURL(a.src), clearInterval(o), t({ width: s, height: r }));
  };
  a.onerror = (s) => {
    URL.revokeObjectURL(a.src), clearInterval(o), i(s);
  };
  const o = setInterval(n, 1);
  n();
});
typeof window < "u" && typeof window.document < "u" && (HTMLCanvasElement.prototype.toBlob || Object.defineProperty(HTMLCanvasElement.prototype, "toBlob", {
  value: function(e, t, i) {
    const a = this;
    setTimeout(() => {
      const n = a.toDataURL(t, i).split(",")[1], o = atob(n);
      let s = o.length;
      const r = new Uint8Array(s);
      for (; s--; )
        r[s] = o.charCodeAt(s);
      e(new Blob([r], { type: t || "image/png" }));
    });
  }
}));
const ao = typeof window < "u" && typeof window.document < "u", Cm = ao && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream, Ks = ({ addFilter: e, utils: t }) => {
  const { Type: i, forin: a, getFileFromBlob: n, isFile: o } = t, s = ["crop", "resize", "filter", "markup", "output"], r = (c) => (d, h, u) => d(h, c ? c(u) : u), l = (c) => c.aspectRatio === null && c.rotation === 0 && c.zoom === 1 && c.center && c.center.x === 0.5 && c.center.y === 0.5 && c.flip && c.flip.horizontal === !1 && c.flip.vertical === !1;
  e(
    "SHOULD_PREPARE_OUTPUT",
    (c, { query: d }) => new Promise((h) => {
      h(!d("IS_ASYNC"));
    })
  );
  const p = (c, d, h) => new Promise((u) => {
    if (!c("GET_ALLOW_IMAGE_TRANSFORM") || h.archived || !o(d) || !Su(d))
      return u(!1);
    Im(d).then(() => {
      const m = c("GET_IMAGE_TRANSFORM_IMAGE_FILTER");
      if (m) {
        const g = m(d);
        if (g == null)
          return handleRevert(!0);
        if (typeof g == "boolean")
          return u(g);
        if (typeof g.then == "function")
          return g.then(u);
      }
      u(!0);
    }).catch((m) => {
      u(!1);
    });
  });
  return e("DID_CREATE_ITEM", (c, { query: d, dispatch: h }) => {
    d("GET_ALLOW_IMAGE_TRANSFORM") && c.extend(
      "requestPrepare",
      () => new Promise((u, m) => {
        h(
          "REQUEST_PREPARE_OUTPUT",
          {
            query: c.id,
            item: c,
            success: u,
            failure: m
          },
          !0
        );
      })
    );
  }), e(
    "PREPARE_OUTPUT",
    (c, { query: d, item: h }) => new Promise((u) => {
      p(d, c, h).then((m) => {
        if (!m) return u(c);
        const g = [];
        d("GET_IMAGE_TRANSFORM_VARIANTS_INCLUDE_ORIGINAL") && g.push(
          () => new Promise((T) => {
            T({
              name: d("GET_IMAGE_TRANSFORM_VARIANTS_ORIGINAL_NAME"),
              file: c
            });
          })
        ), d("GET_IMAGE_TRANSFORM_VARIANTS_INCLUDE_DEFAULT") && g.push(
          (T, w, D) => new Promise((A) => {
            T(w, D).then(
              (L) => A({
                name: d(
                  "GET_IMAGE_TRANSFORM_VARIANTS_DEFAULT_NAME"
                ),
                file: L
              })
            );
          })
        );
        const b = d("GET_IMAGE_TRANSFORM_VARIANTS") || {};
        a(b, (T, w) => {
          const D = r(w);
          g.push(
            (A, L, V) => new Promise((R) => {
              D(A, L, V).then(
                (O) => R({ name: T, file: O })
              );
            })
          );
        });
        const E = d("GET_IMAGE_TRANSFORM_OUTPUT_QUALITY"), f = d("GET_IMAGE_TRANSFORM_OUTPUT_QUALITY_MODE"), v = E === null ? null : E / 100, x = d("GET_IMAGE_TRANSFORM_OUTPUT_MIME_TYPE"), S = d("GET_IMAGE_TRANSFORM_CLIENT_TRANSFORMS") || s;
        h.setMetadata(
          "output",
          {
            type: x,
            quality: v,
            client: S
          },
          !0
        );
        const y = (T, w) => new Promise((D, A) => {
          const L = { ...w };
          Object.keys(L).filter((N) => N !== "exif").forEach((N) => {
            S.indexOf(N) === -1 && delete L[N];
          });
          const { resize: V, exif: R, output: O, crop: I, filter: _, markup: B } = L, F = {
            image: {
              orientation: R ? R.orientation : null
            },
            output: O && (O.type || typeof O.quality == "number" || O.background) ? {
              type: O.type,
              quality: typeof O.quality == "number" ? O.quality * 100 : null,
              background: O.background || d(
                "GET_IMAGE_TRANSFORM_CANVAS_BACKGROUND_COLOR"
              ) || null
            } : void 0,
            size: V && (V.size.width || V.size.height) ? {
              mode: V.mode,
              upscale: V.upscale,
              ...V.size
            } : void 0,
            crop: I && !l(I) ? {
              ...I
            } : void 0,
            markup: B && B.length ? B.map(wm) : [],
            filter: _
          };
          if (F.output) {
            const N = O.type ? (
              // type set
              O.type !== T.type
            ) : (
              // type not set
              !1
            ), Z = /\/jpe?g$/.test(T.type), K = O.quality !== null ? (
              // quality set
              Z && f === "always"
            ) : (
              // quality not set
              !1
            );
            if (!!!(F.size || F.crop || F.filter || N || K)) return D(T);
          }
          const W = {
            beforeCreateBlob: d("GET_IMAGE_TRANSFORM_BEFORE_CREATE_BLOB"),
            afterCreateBlob: d("GET_IMAGE_TRANSFORM_AFTER_CREATE_BLOB"),
            canvasMemoryLimit: d("GET_IMAGE_TRANSFORM_CANVAS_MEMORY_LIMIT"),
            stripImageHead: d(
              "GET_IMAGE_TRANSFORM_OUTPUT_STRIP_IMAGE_HEAD"
            )
          };
          xm(T, F, W).then((N) => {
            const Z = n(
              N,
              // rename the original filename to match the mime type of the output image
              Cu(
                T.name,
                Ru(N.type)
              )
            );
            D(Z);
          }).catch(A);
        }), C = g.map(
          (T) => T(y, c, h.getMetadata())
        );
        Promise.all(C).then((T) => {
          u(
            T.length === 1 && T[0].name === null ? (
              // return the File object
              T[0].file
            ) : (
              // return an array of files { name:'name', file:File }
              T
            )
          );
        });
      });
    })
  ), {
    options: {
      allowImageTransform: [!0, i.BOOLEAN],
      // filter images to transform
      imageTransformImageFilter: [null, i.FUNCTION],
      // null, 'image/jpeg', 'image/png'
      imageTransformOutputMimeType: [null, i.STRING],
      // null, 0 - 100
      imageTransformOutputQuality: [null, i.INT],
      // set to false to copy image exif data to output
      imageTransformOutputStripImageHead: [!0, i.BOOLEAN],
      // only apply transforms in this list
      imageTransformClientTransforms: [null, i.ARRAY],
      // only apply output quality when a transform is required
      imageTransformOutputQualityMode: ["always", i.STRING],
      // 'always'
      // 'optional'
      // 'mismatch' (future feature, only applied if quality differs from input)
      // get image transform variants
      imageTransformVariants: [null, i.OBJECT],
      // should we post the default transformed file
      imageTransformVariantsIncludeDefault: [!0, i.BOOLEAN],
      // which name to prefix the default transformed file with
      imageTransformVariantsDefaultName: [null, i.STRING],
      // should we post the original file
      imageTransformVariantsIncludeOriginal: [!1, i.BOOLEAN],
      // which name to prefix the original file with
      imageTransformVariantsOriginalName: ["original_", i.STRING],
      // called before creating the blob, receives canvas, expects promise resolve with canvas
      imageTransformBeforeCreateBlob: [null, i.FUNCTION],
      // expects promise resolved with blob
      imageTransformAfterCreateBlob: [null, i.FUNCTION],
      // canvas memory limit
      imageTransformCanvasMemoryLimit: [ao && Cm ? 4096 * 4096 : null, i.INT],
      // background image of the output canvas
      imageTransformCanvasBackgroundColor: [null, i.STRING]
    }
  };
};
ao && document.dispatchEvent(new CustomEvent("FilePond:pluginloaded", { detail: Ks }));
const Da = (e) => /^video/.test(e.type), pi = (e) => /^audio/.test(e.type);
class Rm {
  constructor(t, i) {
    this.mediaEl = t, this.audioElems = i, this.onplayhead = !1, this.duration = 0, this.timelineWidth = this.audioElems.timeline.offsetWidth - this.audioElems.playhead.offsetWidth, this.moveplayheadFn = this.moveplayhead.bind(this), this.registerListeners();
  }
  registerListeners() {
    this.mediaEl.addEventListener(
      "timeupdate",
      this.timeUpdate.bind(this),
      !1
    ), this.mediaEl.addEventListener(
      "canplaythrough",
      () => this.duration = this.mediaEl.duration,
      !1
    ), this.audioElems.timeline.addEventListener(
      "click",
      this.timelineClicked.bind(this),
      !1
    ), this.audioElems.button.addEventListener("click", this.play.bind(this)), this.audioElems.playhead.addEventListener(
      "mousedown",
      this.mouseDown.bind(this),
      !1
    ), window.addEventListener("mouseup", this.mouseUp.bind(this), !1);
  }
  play() {
    this.mediaEl.paused ? this.mediaEl.play() : this.mediaEl.pause(), this.audioElems.button.classList.toggle("play"), this.audioElems.button.classList.toggle("pause");
  }
  timeUpdate() {
    let t = this.mediaEl.currentTime / this.duration * 100;
    this.audioElems.playhead.style.marginLeft = t + "%", this.mediaEl.currentTime === this.duration && (this.audioElems.button.classList.toggle("play"), this.audioElems.button.classList.toggle("pause"));
  }
  moveplayhead(t) {
    let i = t.clientX - this.getPosition(this.audioElems.timeline);
    i >= 0 && i <= this.timelineWidth && (this.audioElems.playhead.style.marginLeft = i + "px"), i < 0 && (this.audioElems.playhead.style.marginLeft = "0px"), i > this.timelineWidth && (this.audioElems.playhead.style.marginLeft = this.timelineWidth - 4 + "px");
  }
  timelineClicked(t) {
    this.moveplayhead(t), this.mediaEl.currentTime = this.duration * this.clickPercent(t);
  }
  mouseDown() {
    this.onplayhead = !0, window.addEventListener("mousemove", this.moveplayheadFn, !0), this.mediaEl.removeEventListener(
      "timeupdate",
      this.timeUpdate.bind(this),
      !1
    );
  }
  mouseUp(t) {
    window.removeEventListener("mousemove", this.moveplayheadFn, !0), this.onplayhead == !0 && (this.moveplayhead(t), this.mediaEl.currentTime = this.duration * this.clickPercent(t), this.mediaEl.addEventListener(
      "timeupdate",
      this.timeUpdate.bind(this),
      !1
    )), this.onplayhead = !1;
  }
  clickPercent(t) {
    return (t.clientX - this.getPosition(this.audioElems.timeline)) / this.timelineWidth;
  }
  getPosition(t) {
    return t.getBoundingClientRect().left;
  }
}
const _m = (e) => e.utils.createView({
  name: "media-preview",
  tag: "div",
  ignoreRect: !0,
  create: ({ root: t, props: i }) => {
    const { id: a } = i, n = t.query("GET_ITEM", { id: i.id });
    let o = pi(n.file) ? "audio" : "video";
    if (t.ref.media = document.createElement(o), t.ref.media.setAttribute("controls", !0), t.element.appendChild(t.ref.media), pi(n.file)) {
      let s = document.createDocumentFragment();
      t.ref.audio = [], t.ref.audio.container = document.createElement("div"), t.ref.audio.button = document.createElement("span"), t.ref.audio.timeline = document.createElement("div"), t.ref.audio.playhead = document.createElement("div"), t.ref.audio.container.className = "audioplayer", t.ref.audio.button.className = "playpausebtn play", t.ref.audio.timeline.className = "timeline", t.ref.audio.playhead.className = "playhead", t.ref.audio.timeline.appendChild(t.ref.audio.playhead), t.ref.audio.container.appendChild(t.ref.audio.button), t.ref.audio.container.appendChild(t.ref.audio.timeline), s.appendChild(t.ref.audio.container), t.element.appendChild(s);
    }
  },
  write: e.utils.createRoute({
    DID_MEDIA_PREVIEW_LOAD: ({ root: t, props: i }) => {
      const { id: a } = i, n = t.query("GET_ITEM", { id: i.id });
      if (!n) return;
      let o = window.URL || window.webkitURL, s = new Blob([n.file], { type: n.file.type });
      t.ref.media.type = n.file.type, t.ref.media.src = n.file.mock && n.file.url || o.createObjectURL(s), pi(n.file) && new Rm(t.ref.media, t.ref.audio), t.ref.media.addEventListener(
        "loadeddata",
        () => {
          let r = 75;
          if (Da(n.file)) {
            let l = t.ref.media.offsetWidth, p = t.ref.media.videoWidth / l;
            r = t.ref.media.videoHeight / p;
          }
          t.dispatch("DID_UPDATE_PANEL_HEIGHT", {
            id: i.id,
            height: r
          });
        },
        !1
      );
    }
  })
}), Mm = (e) => {
  const t = ({ root: a, props: n }) => {
    const { id: o } = n;
    a.query("GET_ITEM", o) && a.dispatch("DID_MEDIA_PREVIEW_LOAD", {
      id: o
    });
  }, i = ({ root: a, props: n }) => {
    const o = _m(e);
    a.ref.media = a.appendChildView(
      a.createChildView(o, {
        id: n.id
      })
    );
  };
  return e.utils.createView({
    name: "media-preview-wrapper",
    create: i,
    write: e.utils.createRoute({
      // media preview stated
      DID_MEDIA_PREVIEW_CONTAINER_CREATE: t
    })
  });
}, Qs = (e) => {
  const { addFilter: t, utils: i } = e, { Type: a, createRoute: n } = i, o = Mm(e);
  return t("CREATE_VIEW", (s) => {
    const { is: r, view: l, query: p } = s;
    if (!r("file"))
      return;
    const c = ({ root: d, props: h }) => {
      const { id: u } = h, m = p("GET_ITEM", u), g = p("GET_ALLOW_VIDEO_PREVIEW"), b = p("GET_ALLOW_AUDIO_PREVIEW");
      !m || m.archived || (!Da(m.file) || !g) && (!pi(m.file) || !b) || (d.ref.mediaPreview = l.appendChildView(
        l.createChildView(o, { id: u })
      ), d.dispatch("DID_MEDIA_PREVIEW_CONTAINER_CREATE", { id: u }));
    };
    l.registerWriter(
      n(
        {
          DID_LOAD_ITEM: c
        },
        ({ root: d, props: h }) => {
          const { id: u } = h, m = p("GET_ITEM", u), g = d.query("GET_ALLOW_VIDEO_PREVIEW"), b = d.query("GET_ALLOW_AUDIO_PREVIEW");
          !m || (!Da(m.file) || !g) && (!pi(m.file) || !b) || d.rect.element.hidden;
        }
      )
    );
  }), {
    options: {
      allowVideoPreview: [!0, a.BOOLEAN],
      allowAudioPreview: [!0, a.BOOLEAN]
    }
  };
}, Lm = typeof window < "u" && typeof window.document < "u";
Lm && document.dispatchEvent(
  new CustomEvent("FilePond:pluginloaded", { detail: Qs })
);
var Js = function(e, t) {
  return (Js = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(i, a) {
    i.__proto__ = a;
  } || function(i, a) {
    for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (i[n] = a[n]);
  })(e, t);
};
function te(e, t) {
  function i() {
    this.constructor = e;
  }
  Js(e, t), e.prototype = t === null ? Object.create(t) : (i.prototype = t.prototype, new i());
}
function Cn(e, t, i, a) {
  return new (i || (i = Promise))((function(n, o) {
    function s(p) {
      try {
        l(a.next(p));
      } catch (c) {
        o(c);
      }
    }
    function r(p) {
      try {
        l(a.throw(p));
      } catch (c) {
        o(c);
      }
    }
    function l(p) {
      var c;
      p.done ? n(p.value) : (c = p.value, c instanceof i ? c : new i((function(d) {
        d(c);
      }))).then(s, r);
    }
    l((a = a.apply(e, [])).next());
  }));
}
function Rn(e, t) {
  var i, a, n, o, s = { label: 0, sent: function() {
    if (1 & n[0]) throw n[1];
    return n[1];
  }, trys: [], ops: [] };
  return o = { next: r(0), throw: r(1), return: r(2) }, typeof Symbol == "function" && (o[Symbol.iterator] = function() {
    return this;
  }), o;
  function r(l) {
    return function(p) {
      return (function(c) {
        if (i) throw new TypeError("Generator is already executing.");
        for (; s; ) try {
          if (i = 1, a && (n = 2 & c[0] ? a.return : c[0] ? a.throw || ((n = a.return) && n.call(a), 0) : a.next) && !(n = n.call(a, c[1])).done) return n;
          switch (a = 0, n && (c = [2 & c[0], n.value]), c[0]) {
            case 0:
            case 1:
              n = c;
              break;
            case 4:
              return s.label++, { value: c[1], done: !1 };
            case 5:
              s.label++, a = c[1], c = [0];
              continue;
            case 7:
              c = s.ops.pop(), s.trys.pop();
              continue;
            default:
              if (n = s.trys, !((n = n.length > 0 && n[n.length - 1]) || c[0] !== 6 && c[0] !== 2)) {
                s = 0;
                continue;
              }
              if (c[0] === 3 && (!n || c[1] > n[0] && c[1] < n[3])) {
                s.label = c[1];
                break;
              }
              if (c[0] === 6 && s.label < n[1]) {
                s.label = n[1], n = c;
                break;
              }
              if (n && s.label < n[2]) {
                s.label = n[2], s.ops.push(c);
                break;
              }
              n[2] && s.ops.pop(), s.trys.pop();
              continue;
          }
          c = t.call(e, s);
        } catch (d) {
          c = [6, d], a = 0;
        } finally {
          i = n = 0;
        }
        if (5 & c[0]) throw c[1];
        return { value: c[0] ? c[1] : void 0, done: !0 };
      })([l, p]);
    };
  }
}
function fi() {
  for (var e = 0, t = 0, i = arguments.length; t < i; t++) e += arguments[t].length;
  var a = Array(e), n = 0;
  for (t = 0; t < i; t++) for (var o = arguments[t], s = 0, r = o.length; s < r; s++, n++) a[n] = o[s];
  return a;
}
var z = (function() {
  function e() {
  }
  return e.createDefs = function() {
    return document.createElementNS("http://www.w3.org/2000/svg", "defs");
  }, e.setAttributes = function(t, i) {
    for (var a = 0, n = i; a < n.length; a++) {
      var o = n[a], s = o[0], r = o[1];
      t.setAttribute(s, r);
    }
  }, e.createRect = function(t, i, a) {
    var n = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    return n.setAttribute("width", t.toString()), n.setAttribute("height", i.toString()), a && e.setAttributes(n, a), n;
  }, e.createLine = function(t, i, a, n, o) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "line");
    return s.setAttribute("x1", t.toString()), s.setAttribute("y1", i.toString()), s.setAttribute("x2", a.toString()), s.setAttribute("y2", n.toString()), o && e.setAttributes(s, o), s;
  }, e.createPolygon = function(t, i) {
    var a = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    return a.setAttribute("points", t), i && e.setAttributes(a, i), a;
  }, e.createCircle = function(t, i) {
    var a = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    return a.setAttribute("cx", (t / 2).toString()), a.setAttribute("cy", (t / 2).toString()), a.setAttribute("r", t.toString()), i && e.setAttributes(a, i), a;
  }, e.createEllipse = function(t, i, a) {
    var n = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    return n.setAttribute("cx", (t / 2).toString()), n.setAttribute("cy", (i / 2).toString()), n.setAttribute("rx", (t / 2).toString()), n.setAttribute("ry", (i / 2).toString()), a && e.setAttributes(n, a), n;
  }, e.createGroup = function(t) {
    var i = document.createElementNS("http://www.w3.org/2000/svg", "g");
    return t && e.setAttributes(i, t), i;
  }, e.createTransform = function() {
    return document.createElementNS("http://www.w3.org/2000/svg", "svg").createSVGTransform();
  }, e.createMarker = function(t, i, a, n, o, s, r) {
    var l = document.createElementNS("http://www.w3.org/2000/svg", "marker");
    return e.setAttributes(l, [["id", t], ["orient", i], ["markerWidth", a.toString()], ["markerHeight", n.toString()], ["refX", o.toString()], ["refY", s.toString()]]), l.appendChild(r), l;
  }, e.createText = function(t) {
    var i = document.createElementNS("http://www.w3.org/2000/svg", "text");
    return i.setAttribute("x", "0"), i.setAttribute("y", "0"), t && e.setAttributes(i, t), i;
  }, e.createTSpan = function(t, i) {
    var a = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
    return a.textContent = t, i && e.setAttributes(a, i), a;
  }, e.createImage = function(t) {
    var i = document.createElementNS("http://www.w3.org/2000/svg", "image");
    return t && e.setAttributes(i, t), i;
  }, e.createPoint = function(t, i) {
    var a = document.createElementNS("http://www.w3.org/2000/svg", "svg").createSVGPoint();
    return a.x = t, a.y = i, a;
  }, e.createPath = function(t, i) {
    var a = document.createElementNS("http://www.w3.org/2000/svg", "path");
    return a.setAttribute("d", t), i && e.setAttributes(a, i), a;
  }, e;
})(), Oa = (function() {
  function e() {
  }
  return e.addKey = function(t) {
    e.key = t;
  }, Object.defineProperty(e, "isLicensed", { get: function() {
    return !!e.key && new RegExp(/^MJS2-[A-Z][0-9]{3}-[A-Z][0-9]{3}-[0-9]{4}$/, "i").test(e.key);
  }, enumerable: !1, configurable: !0 }), e;
})(), km = (function() {
  function e() {
    this.naturalSize = !1, this.imageType = "image/png", this.markersOnly = !1;
  }
  return e.prototype.rasterize = function(t, i, a) {
    var n = this;
    return new Promise((function(o) {
      var s = a !== void 0 ? a : document.createElement("canvas");
      t === null && (n.markersOnly = !0, n.naturalSize = !1);
      var r = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      r.setAttribute("xmlns", "http://www.w3.org/2000/svg"), r.setAttribute("width", i.width.baseVal.valueAsString), r.setAttribute("height", i.height.baseVal.valueAsString), r.setAttribute("viewBox", "0 0 " + i.viewBox.baseVal.width.toString() + " " + i.viewBox.baseVal.height.toString()), r.innerHTML = i.innerHTML, n.naturalSize === !0 ? (r.width.baseVal.value = t.naturalWidth, r.height.baseVal.value = t.naturalHeight) : n.width !== void 0 && n.height !== void 0 && (r.width.baseVal.value = n.width, r.height.baseVal.value = n.height), s.width = r.width.baseVal.value, s.height = r.height.baseVal.value;
      var l = r.outerHTML, p = s.getContext("2d");
      n.markersOnly !== !0 && p.drawImage(t, 0, 0, s.width, s.height);
      var c = window.URL, d = new Image(s.width, s.height);
      d.setAttribute("crossOrigin", "anonymous");
      var h = new Blob([l], { type: "image/svg+xml" }), u = c.createObjectURL(h);
      d.onload = function() {
        p.drawImage(d, 0, 0), c.revokeObjectURL(u);
        var m = s.toDataURL(n.imageType, n.imageQuality);
        o(m);
      }, d.src = u;
    }));
  }, e;
})(), Fa = function() {
}, er = (function() {
  function e(t) {
    this._classNamePrefixBase = "__markerjs2_", this.classes = [], this.rules = [], this.settings = this.defaultSettings, this._classNamePrefix = this._classNamePrefixBase + "_" + t + "_";
  }
  return Object.defineProperty(e.prototype, "classNamePrefixBase", { get: function() {
    return this._classNamePrefixBase;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "classNamePrefix", { get: function() {
    return this._classNamePrefix;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "defaultSettings", { get: function() {
    return { canvasBackgroundColor: "#ffffff", toolbarBackgroundColor: "#111111", toolbarBackgroundHoverColor: "#333333", toolbarColor: "#eeeeee", toolbarHeight: 40, toolboxColor: "#eeeeee", toolboxAccentColor: "#3080c3", undoButtonVisible: !0, redoButtonVisible: !1, zoomButtonVisible: !1, zoomOutButtonVisible: !1, clearButtonVisible: !1, resultButtonBlockVisible: !0, logoPosition: "left" };
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "fadeInAnimationClassName", { get: function() {
    return this.classNamePrefix + "fade_in";
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "fadeOutAnimationClassName", { get: function() {
    return this.classNamePrefix + "fade_out";
  }, enumerable: !1, configurable: !0 }), e.prototype.addClass = function(t) {
    return this.styleSheet === void 0 && this.addStyleSheet(), t.name = "" + this.classNamePrefix + t.localName, this.classes.push(t), this.styleSheet.sheet.insertRule("." + t.name + " {" + t.style + "}", this.styleSheet.sheet.cssRules.length), t;
  }, e.prototype.addRule = function(t) {
    this.styleSheet === void 0 && this.addStyleSheet(), this.rules.push(t), this.styleSheet.sheet.insertRule(t.selector + " {" + t.style + "}", this.styleSheet.sheet.cssRules.length);
  }, e.prototype.addStyleSheet = function() {
    var t;
    this.styleSheet = document.createElement("style"), ((t = this.styleSheetRoot) !== null && t !== void 0 ? t : document.head).appendChild(this.styleSheet), this.addRule(new Ge("." + this.classNamePrefix + " h3", "font-family: sans-serif")), this.addRule(new Ge("@keyframes " + this.classNamePrefix + "_fade_in_animation_frames", `
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
    `)), this.addRule(new Ge("@keyframes " + this.classNamePrefix + "_fade_out_animation_frames", `
        from {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
    `)), this.addClass(new le("fade_in", `
      animation-duration: 0.3s;
      animation-name: ` + this.classNamePrefix + `_fade_in_animation_frames;
    `)), this.addClass(new le("fade_out", `
      animation-duration: 0.3s;
      animation-name: ` + this.classNamePrefix + `_fade_out_animation_frames;
    `));
  }, e.prototype.removeStyleSheet = function() {
    var t;
    this.styleSheet && (((t = this.styleSheetRoot) !== null && t !== void 0 ? t : document.head).removeChild(this.styleSheet), this.styleSheet = void 0);
  }, e;
})(), Ge = function(e, t) {
  this.selector = e, this.style = t;
}, le = function(e, t) {
  this.localName = e, this.style = t;
}, Am = (function() {
  function e(t, i, a, n, o) {
    this.buttons = [], this.markerButtons = [], this.buttonClickListeners = [], this.markerjsContainer = t, this.displayMode = i, this.markerItems = a, this.uiStyleSettings = n, this.styles = o, this.addStyles(), this.adjustLayout = this.adjustLayout.bind(this), this.overflowButtonClicked = this.overflowButtonClicked.bind(this), this.setCurrentMarker = this.setCurrentMarker.bind(this);
  }
  return e.prototype.show = function(t) {
    var i = this;
    this.uiContainer = document.createElement("div"), this.uiContainer.style.visibility = t, this.uiContainer.className = this.toolbarStyleClass.name + " " + this.styles.fadeInAnimationClassName + " " + (this.uiStyleSettings.toolbarStyleColorsClassName ? this.uiStyleSettings.toolbarStyleColorsClassName : this.toolbarStyleColorsClass.name);
    var a = document.createElement("div");
    a.className = this.toolbarBlockStyleClass.name, a.style.whiteSpace = "nowrap", this.uiContainer.appendChild(a), this.addActionButton(a, '<svg viewBox="0 0 24 24"><path d="M10.07 14.27a.997.997 0 011.33.48l2.3 4.99 1.8-.85-2.31-4.98c-.24-.5-.02-1.1.48-1.33l.28-.08 2.3-.45L8 5.12V15.9l1.82-1.47.25-.16m3.57 7.7a.99.99 0 01-1.33-.47l-2.18-4.74-2.51 2.02c-.17.14-.38.22-.62.22a1 1 0 01-1-1V3a1 1 0 011-1c.24 0 .47.09.64.23l.01-.01 11.49 9.64a1.001 1.001 0 01-.44 1.75l-3.16.62 2.2 4.73c.26.5.02 1.09-.48 1.32l-3.62 1.69z"/></svg>', "select", "Select mode"), this.addActionButton(a, '<svg viewBox="0 0 24 24"><path d="M9 3v1H4v2h1v13a2 2 0 002 2h10a2 2 0 002-2V6h1V4h-5V3H9M7 6h10v13H7V6m2 2v9h2V8H9m4 0v9h2V8h-2z"/></svg>', "delete", "Delete marker"), this.uiStyleSettings.clearButtonVisible && this.addActionButton(a, '<svg viewBox="0 0 24 24"><path d="M19.36 2.72l1.42 1.42-5.72 5.71c1.07 1.54 1.22 3.39.32 4.59L9.06 8.12c1.2-.9 3.05-.75 4.59.32l5.71-5.72M5.93 17.57c-2.01-2.01-3.24-4.41-3.58-6.65l4.88-2.09 7.44 7.44-2.09 4.88c-2.24-.34-4.64-1.57-6.65-3.58z"/></svg>', "clear", "Delete all markers"), this.uiStyleSettings.undoButtonVisible && this.addActionButton(a, '<svg viewBox="0 0 24 24"><path d="M12.5 8c-2.65 0-5.05 1-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z"/></svg>', "undo", "Undo"), this.uiStyleSettings.redoButtonVisible && this.addActionButton(a, '<svg viewBox="0 0 24 24"><path d="M18.4 10.6C16.55 9 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16a8.002 8.002 0 017.6-5.5c1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z"/></svg>', "redo", "Redo"), this.uiStyleSettings.zoomButtonVisible && this.addActionButton(a, '<svg viewBox="0 0 24 24"><path d="M15.5 14l5 5-1.5 1.5-5-5v-.79l-.27-.28A6.471 6.471 0 019.5 16 6.5 6.5 0 013 9.5 6.5 6.5 0 019.5 3 6.5 6.5 0 0116 9.5c0 1.61-.59 3.09-1.57 4.23l.28.27h.79m-6 0C12 14 14 12 14 9.5S12 5 9.5 5 5 7 5 9.5 7 14 9.5 14m2.5-4h-2v2H9v-2H7V9h2V7h1v2h2v1z"/></svg>', "zoom", "Zoom in"), this.uiStyleSettings.zoomButtonVisible && this.uiStyleSettings.zoomOutButtonVisible && this.addActionButton(a, '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 009.5 3 6.5 6.5 0 003 9.5 6.5 6.5 0 009.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 5 1.5-1.5-5-5m-6 0C7 14 5 12 5 9.5S7 5 9.5 5 14 7 14 9.5 12 14 9.5 14M7 9h5v1H7V9z"/></svg>', "zoom-out", "Zoom out"), this.uiStyleSettings.notesButtonVisible && this.addActionButton(a, '<svg viewBox="0 0 24 24"><path d="M18.13 12l1.26-1.26c.44-.44 1-.68 1.61-.74V9l-6-6H5c-1.11 0-2 .89-2 2v14a2 2 0 002 2h6v-1.87l.13-.13H5V5h7v7h6.13M14 4.5l5.5 5.5H14V4.5m5.13 9.33l2.04 2.04L15.04 22H13v-2.04l6.13-6.13m3.72.36l-.98.98-2.04-2.04.98-.98c.19-.2.52-.2.72 0l1.32 1.32c.2.2.2.53 0 .72z"/></svg>', "notes", "Notes"), this.markerButtonBlock = document.createElement("div"), this.markerButtonBlock.className = this.toolbarBlockStyleClass.name, this.markerButtonBlock.style.flexGrow = "2", this.markerButtonBlock.style.textAlign = "center", this.uiContainer.appendChild(this.markerButtonBlock), this.markerButtonOverflowBlock = document.createElement("div"), this.markerButtonOverflowBlock.className = this.toolbarOverflowBlockStyleClass.name + " " + (this.uiStyleSettings.toolbarOverflowBlockStyleColorsClassName ? this.uiStyleSettings.toolbarOverflowBlockStyleColorsClassName : this.toolbarOverflowBlockStyleColorsClass.name), this.markerButtonOverflowBlock.style.display = "none", this.uiContainer.appendChild(this.markerButtonOverflowBlock), this.markerItems && (this.markerItems.forEach((function(o) {
      var s = document.createElement("div");
      s.className = "" + i.toolbarButtonStyleClass.name, s.setAttribute("data-type-name", o.typeName), s.setAttribute("aria-label", o.title), s.setAttribute("title", o.title), s.innerHTML = o.icon, s.addEventListener("click", (function() {
        i.markerToolbarButtonClicked(s, o);
      })), i.buttons.push(s), i.markerButtons.push(s);
    })), this.overflowButton = document.createElement("div"), this.overflowButton.className = this.toolbarButtonStyleClass.name + " " + (this.uiStyleSettings.toolbarButtonStyleColorsClassName ? this.uiStyleSettings.toolbarButtonStyleColorsClassName : this.toolbarButtonStyleColorsClass.name), this.overflowButton.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 16a2 2 0 012 2 2 2 0 01-2 2 2 2 0 01-2-2 2 2 0 012-2m0-6a2 2 0 012 2 2 2 0 01-2 2 2 2 0 01-2-2 2 2 0 012-2m0-6a2 2 0 012 2 2 2 0 01-2 2 2 2 0 01-2-2 2 2 0 012-2z"/></svg>', this.overflowButton.addEventListener("click", this.overflowButtonClicked), this.markerButtonBlock.appendChild(this.overflowButton));
    var n = document.createElement("div");
    n.className = this.toolbarBlockStyleClass.name, n.style.whiteSpace = "nowrap", n.style.display = this.uiStyleSettings.resultButtonBlockVisible !== !1 ? "" : "none", this.uiContainer.appendChild(n), this.addActionButton(n, '<svg viewBox="0 0 24 24"><path d="M9 20.42l-6.21-6.21 2.83-2.83L9 14.77l9.88-9.89 2.83 2.83L9 20.42z"/></svg>', "render", "Save and close"), this.addActionButton(n, '<svg viewBox="0 0 24 24"><path d="M20 6.91L17.09 4 12 9.09 6.91 4 4 6.91 9.09 12 4 17.09 6.91 20 12 14.91 17.09 20 20 17.09 14.91 12 20 6.91z"/></svg>', "close", "Close"), this.markerjsContainer.appendChild(this.uiContainer), this.setSelectMode(), this.setCurrentMarker(), this.adjustLayout();
  }, e.prototype.addButtonClickListener = function(t) {
    this.buttonClickListeners.push(t);
  }, e.prototype.removeButtonClickListener = function(t) {
    this.buttonClickListeners.indexOf(t) > -1 && this.buttonClickListeners.splice(this.buttonClickListeners.indexOf(t), 1);
  }, e.prototype.setSelectMode = function() {
    this.resetButtonStyles(), this.setActiveButton(this.buttons[0]);
  }, e.prototype.adjustLayout = function() {
    if (this.markerButtons && this.markerButtons.length > 0) {
      var t = Math.floor(this.markerButtonBlock.clientWidth / this.uiStyleSettings.toolbarHeight) - 1;
      this.markerButtonBlock.innerHTML = "", this.markerButtonOverflowBlock.innerHTML = "";
      for (var i = 0; i < this.markerButtons.length; i++) i < t || i === t && this.markerButtons.length - 1 === t ? this.markerButtonBlock.appendChild(this.markerButtons[i]) : (i === t && this.markerButtonBlock.appendChild(this.overflowButton), this.markerButtonOverflowBlock.appendChild(this.markerButtons[i]));
    }
  }, e.prototype.overflowButtonClicked = function() {
    this.markerButtonOverflowBlock.style.display !== "none" ? (this.markerButtonOverflowBlock.className = this.markerButtonOverflowBlock.className.replace(this.styles.fadeInAnimationClassName, ""), this.markerButtonOverflowBlock.style.display = "none") : (this.markerButtonOverflowBlock.className += " " + this.styles.fadeInAnimationClassName, this.markerButtonOverflowBlock.style.top = this.uiContainer.offsetTop + this.overflowButton.offsetHeight + "px", this.markerButtonOverflowBlock.style.right = this.uiContainer.offsetWidth - this.overflowButton.offsetLeft - this.overflowButton.offsetWidth + 2 * this.uiContainer.offsetLeft + "px", this.markerButtonOverflowBlock.style.display = "inline-block");
  }, e.prototype.resetButtonStyles = function() {
    var t = this;
    this.buttons.forEach((function(i) {
      i.className = i.className.replace(t.uiStyleSettings.toolbarButtonStyleColorsClassName ? t.uiStyleSettings.toolbarButtonStyleColorsClassName : t.toolbarButtonStyleColorsClass.name, "").trim(), i.className = i.className.replace(t.uiStyleSettings.toolbarActiveButtonStyleColorsClassName ? t.uiStyleSettings.toolbarActiveButtonStyleColorsClassName : t.toolbarActiveButtonStyleColorsClass.name, "").trim(), i.className += " " + (t.uiStyleSettings.toolbarButtonStyleColorsClassName ? t.uiStyleSettings.toolbarButtonStyleColorsClassName : t.toolbarButtonStyleColorsClass.name);
    }));
  }, e.prototype.addActionButton = function(t, i, a, n) {
    var o = this, s = document.createElement("div");
    switch (s.className = "" + this.toolbarButtonStyleClass.name, s.innerHTML = i, s.setAttribute("role", "button"), s.setAttribute("data-action", a), s.title = n, s.setAttribute("aria-label", n), s.addEventListener("click", (function() {
      o.actionToolbarButtonClicked(s, a);
    })), a) {
      case "select":
        s.style.fill = this.uiStyleSettings.selectButtonColor;
        break;
      case "delete":
      case "clear":
        s.style.fill = this.uiStyleSettings.deleteButtonColor;
        break;
      case "undo":
      case "redo":
        s.style.fill = this.uiStyleSettings.selectButtonColor;
        break;
      case "render":
        s.style.fill = this.uiStyleSettings.okButtonColor;
        break;
      case "close":
        s.style.fill = this.uiStyleSettings.closeButtonColor;
    }
    t.appendChild(s), this.buttons.push(s);
  }, e.prototype.addStyles = function() {
    this.toolbarStyleClass = this.styles.addClass(new le("toolbar", `
      width: 100%;
      flex-shrink: 0;
      display: flex;
      flex-direction: row;
      justify-content: space-between;      
      height: ` + this.uiStyleSettings.toolbarHeight + `px;
      box-sizing: content-box;
      ` + (this.displayMode === "inline" ? "border-top-left-radius: " + Math.round(this.uiStyleSettings.toolbarHeight / 10) + "px;" : "") + `
      ` + (this.displayMode === "inline" ? "border-top-right-radius: " + Math.round(this.uiStyleSettings.toolbarHeight / 10) + "px;" : "") + `
      overflow: hidden;
    `)), this.toolbarStyleColorsClass = this.styles.addClass(new le("toolbar_colors", `
      background-color: ` + this.uiStyleSettings.toolbarBackgroundColor + `;
      box-shadow: 0px 3px rgba(33, 33, 33, 0.1);
    `)), this.toolbarBlockStyleClass = this.styles.addClass(new le("toolbar-block", `
        display: inline-block;
        box-sizing: content-box;
    `)), this.toolbarOverflowBlockStyleClass = this.styles.addClass(new le("toolbar-overflow-block", `
        position: absolute;
        top: ` + this.uiStyleSettings.toolbarHeight + `px;
        max-width: ` + 2 * this.uiStyleSettings.toolbarHeight + `px;
        z-index: 10;
        box-sizing: content-box;
      `)), this.toolbarOverflowBlockStyleColorsClass = this.styles.addClass(new le("toolbar-overflow-block_colors", `
        background-color: ` + this.uiStyleSettings.toolbarBackgroundColor + `;
      `));
    var t = this.uiStyleSettings.toolbarHeight / 4;
    this.toolbarButtonStyleClass = this.styles.addClass(new le("toolbar_button", `
      display: inline-block;
      width: ` + (this.uiStyleSettings.toolbarHeight - 2 * t) + `px;
      height: ` + (this.uiStyleSettings.toolbarHeight - 2 * t) + `px;
      padding: ` + t + `px;
      box-sizing: content-box;
    `)), this.toolbarButtonStyleColorsClass = this.styles.addClass(new le("toolbar_button_colors", `
      fill: ` + this.uiStyleSettings.toolbarColor + `;
    `)), this.toolbarActiveButtonStyleColorsClass = this.styles.addClass(new le("toolbar_active_button", `
      fill: ` + this.uiStyleSettings.toolbarColor + `;
      background-color: ` + this.uiStyleSettings.toolbarBackgroundHoverColor + `
    `)), this.styles.addRule(new Ge("." + this.toolbarButtonStyleClass.name + " svg", `
      height: ` + this.uiStyleSettings.toolbarHeight / 2 + `px;
    `)), this.styles.addRule(new Ge("." + this.toolbarButtonStyleColorsClass.name + ":hover", `
        background-color: ` + this.uiStyleSettings.toolbarBackgroundHoverColor + `
    `));
  }, e.prototype.markerToolbarButtonClicked = function(t, i) {
    this.setActiveButton(t), this.buttonClickListeners && this.buttonClickListeners.length > 0 && this.buttonClickListeners.forEach((function(a) {
      return a("marker", i);
    })), this.markerButtonOverflowBlock.style.display = "none";
  }, e.prototype.actionToolbarButtonClicked = function(t, i) {
    this.buttonClickListeners && this.buttonClickListeners.length > 0 && this.buttonClickListeners.forEach((function(a) {
      return a("action", i);
    })), this.markerButtonOverflowBlock.style.display = "none", this.setActiveButton(this.buttons[0]);
  }, e.prototype.setActiveButton = function(t) {
    this.resetButtonStyles(), t.className = t.className.replace(this.uiStyleSettings.toolbarButtonStyleColorsClassName ? this.uiStyleSettings.toolbarButtonStyleColorsClassName : this.toolbarButtonStyleColorsClass.name, "").trim(), t.className += " " + (this.uiStyleSettings.toolbarActiveButtonStyleColorsClassName ? this.uiStyleSettings.toolbarActiveButtonStyleColorsClassName : this.toolbarActiveButtonStyleColorsClass.name);
  }, e.prototype.setActiveMarkerButton = function(t) {
    var i = this.markerButtons.find((function(a) {
      return a.getAttribute("data-type-name") === t;
    }));
    i && this.setActiveButton(i);
  }, e.prototype.setCurrentMarker = function(t) {
    var i = this;
    this.currentMarker = t, this.buttons.filter((function(a) {
      return /delete|notes/.test(a.getAttribute("data-action"));
    })).forEach((function(a) {
      i.currentMarker === void 0 ? (a.style.fillOpacity = "0.4", a.style.pointerEvents = "none") : (a.style.fillOpacity = "1", a.style.pointerEvents = "all");
    }));
  }, e;
})(), Pm = (function() {
  function e(t, i, a, n) {
    this.panels = [], this.panelButtons = [], this.markerjsContainer = t, this.displayMode = i, this.uiStyleSettings = a, this.styles = n, this.panelButtonClick = this.panelButtonClick.bind(this), this.addStyles();
  }
  return e.prototype.addStyles = function() {
    var t;
    this.toolboxStyleClass = this.styles.addClass(new le("toolbox", `
      width: 100%;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      font-family: sans-serif;
      ` + (this.displayMode === "popup" ? "height:" + 2.5 * this.uiStyleSettings.toolbarHeight + "px;" : "") + `
      box-sizing: content-box;
      ` + (this.displayMode === "popup" ? "background-color: " + this.uiStyleSettings.canvasBackgroundColor + ";" : "") + `
      ` + (this.displayMode === "inline" ? "border-bottom-left-radius: " + Math.round(this.uiStyleSettings.toolbarHeight / 10) + "px;" : "") + `
      ` + (this.displayMode === "inline" ? "border-bottom-right-radius: " + Math.round(this.uiStyleSettings.toolbarHeight / 10) + "px;" : "") + `
      overflow: hidden;
    `)), this.toolboxStyleColorsClass = this.styles.addClass(new le("toolbox_colors", `
      color: ` + this.uiStyleSettings.toolboxColor + `;
    `));
    var i = this.uiStyleSettings.toolbarHeight / 4;
    this.toolboxButtonRowStyleClass = this.styles.addClass(new le("toolbox-button-row", `
      display: flex;
      cursor: default;
      box-sizing: content-box;
    `)), this.toolboxButtonRowStyleColorsClass = this.styles.addClass(new le("toolbox-button-row_colors", `
      background-color: ` + this.uiStyleSettings.toolbarBackgroundColor + `;
    `)), this.toolboxPanelRowStyleClass = this.styles.addClass(new le("toolbox-panel-row", `
      display: flex;
      ` + (this.displayMode === "inline" ? "position: absolute;" : "") + `
      ` + (this.displayMode === "inline" ? "bottom: " + this.uiStyleSettings.toolbarHeight + "px;" : "") + `
      cursor: default;
      height: ` + 1.5 * this.uiStyleSettings.toolbarHeight + `px;
      ` + (this.displayMode === "inline" ? "width: 100%;" : "") + `
      box-sizing: content-box;
    `)), this.toolboxPanelRowStyleColorsClass = this.styles.addClass(new le("toolbox-panel-row_colors", `
      background-color: ` + ((t = this.uiStyleSettings.toolboxBackgroundColor) !== null && t !== void 0 ? t : this.uiStyleSettings.toolbarBackgroundHoverColor) + `;
    `)), this.toolboxButtonStyleClass = this.styles.addClass(new le("toolbox_button", `
      display: inline-block;
      width: ` + (this.uiStyleSettings.toolbarHeight - 2 * i) + `px;
      height: ` + (this.uiStyleSettings.toolbarHeight - 2 * i) + `px;
      padding: ` + i + `px;
      box-sizing: content-box;
    `)), this.toolboxButtonStyleColorsClass = this.styles.addClass(new le("toolbox-button_colors", `
      fill: ` + this.uiStyleSettings.toolbarColor + `;
    `)), this.toolboxActiveButtonStyleColorsClass = this.styles.addClass(new le("toolbox-active-button_colors", `
      background-color: ` + this.uiStyleSettings.toolbarBackgroundHoverColor + `;
      fill: ` + this.uiStyleSettings.toolbarColor + `;
    `)), this.styles.addRule(new Ge("." + this.toolboxButtonStyleColorsClass.name + ":hover", `
        background-color: ` + this.uiStyleSettings.toolbarBackgroundHoverColor + `
    `)), this.styles.addRule(new Ge("." + this.toolboxButtonStyleClass.name + " svg", `
      height: ` + this.uiStyleSettings.toolbarHeight / 2 + `px;
    `)), this.styles.addRule(new Ge("." + this.toolboxPanelRowStyleClass.name + " > div", `
        scrollbar-width: thin;
        `)), this.styles.addRule(new Ge("." + this.toolboxPanelRowStyleClass.name + " > div::-webkit-scrollbar", `
      height: 10px;
      width: 10px;
    `)), this.styles.addRule(new Ge("." + this.toolboxPanelRowStyleClass.name + " > div::-webkit-scrollbar-track", `
        background-color: transparent;
        `)), this.styles.addRule(new Ge("." + this.toolboxPanelRowStyleClass.name + " > div::-webkit-scrollbar-thumb", `
        background-color: #444;
        border-radius: 20px;
        border: 2px solid #aaa;
        `));
  }, e.prototype.show = function(t) {
    var i;
    this.uiContainer = document.createElement("div"), this.uiContainer.style.visibility = t, this.uiContainer.className = this.toolboxStyleClass.name + " " + ((i = this.uiStyleSettings.toolboxStyleColorsClassName) !== null && i !== void 0 ? i : this.toolboxStyleColorsClass.name), this.markerjsContainer.appendChild(this.uiContainer);
  }, e.prototype.setPanelButtons = function(t) {
    var i, a, n = this;
    this.panels = t, this.uiContainer !== void 0 && (this.uiContainer.innerHTML = "", this.panelRow = document.createElement("div"), this.panelRow.className = this.toolboxPanelRowStyleClass.name + " " + ((i = this.uiStyleSettings.toolboxPanelRowStyleColorsClassName) !== null && i !== void 0 ? i : this.toolboxPanelRowStyleColorsClass.name), this.uiContainer.appendChild(this.panelRow), this.buttonRow = document.createElement("div"), this.buttonRow.className = this.toolboxButtonRowStyleClass.name + " " + ((a = this.uiStyleSettings.toolboxButtonRowStyleColorsClassName) !== null && a !== void 0 ? a : this.toolboxButtonRowStyleColorsClass.name) + " ", this.uiContainer.appendChild(this.buttonRow), this.panelButtons.splice(0), this.panels.forEach((function(o) {
      var s;
      o.uiStyleSettings = n.uiStyleSettings;
      var r = document.createElement("div");
      r.className = n.toolboxButtonStyleClass.name + " " + ((s = n.uiStyleSettings.toolboxButtonStyleColorsClassName) !== null && s !== void 0 ? s : n.toolboxButtonStyleColorsClass.name), r.innerHTML = o.icon, r.title = o.title, r.setAttribute("role", "button"), r.setAttribute("aria-label", o.title), o.id && r.setAttribute("data-action", o.id), r.addEventListener("click", (function() {
        n.panelButtonClick(o);
      })), n.panelButtons.push(r), n.buttonRow.appendChild(r);
    })), this.displayMode === "inline" ? this.panelRow.style.display = "none" : this.panelRow.style.visibility = "hidden");
  }, e.prototype.panelButtonClick = function(t) {
    var i = this, a = -1;
    if (t !== this.activePanel) {
      a = this.panels.indexOf(t), this.panelRow.innerHTML = "";
      var n = t.getUi();
      n.style.margin = this.uiStyleSettings.toolbarHeight / 4 + "px", this.panelRow.appendChild(n), this.panelRow.style.display = "flex", this.panelRow.style.visibility = "visible", this.panelRow.className = this.panelRow.className.replace(this.styles.fadeOutAnimationClassName, ""), this.panelRow.className += " " + this.styles.fadeInAnimationClassName, this.activePanel = t;
    } else this.activePanel = void 0, this.panelRow.className = this.panelRow.className.replace(this.styles.fadeInAnimationClassName, ""), this.panelRow.className += " " + this.styles.fadeOutAnimationClassName, setTimeout((function() {
      i.displayMode === "inline" ? i.panelRow.style.display = "none" : i.panelRow.style.visibility = "hidden";
    }), 200);
    this.panelButtons.forEach((function(o, s) {
      var r, l;
      o.className = i.toolboxButtonStyleClass.name + " " + (s === a ? "" + ((r = i.uiStyleSettings.toolboxActiveButtonStyleColorsClassName) !== null && r !== void 0 ? r : i.toolboxActiveButtonStyleColorsClass.name) : "" + ((l = i.uiStyleSettings.toolboxButtonStyleColorsClassName) !== null && l !== void 0 ? l : i.toolboxButtonStyleColorsClass.name));
    }));
  }, e;
})(), St = (function() {
  function e(t, i, a) {
    this.title = t, this.icon = i, this._id = a;
  }
  return Object.defineProperty(e.prototype, "id", { get: function() {
    return this._id;
  }, enumerable: !1, configurable: !0 }), e;
})(), xe = (function(e) {
  function t(i, a, n, o, s) {
    var r = e.call(this, i, o || '<svg viewBox="0 0 24 24"><path d="M17.5 12a1.5 1.5 0 01-1.5-1.5A1.5 1.5 0 0117.5 9a1.5 1.5 0 011.5 1.5 1.5 1.5 0 01-1.5 1.5m-3-4A1.5 1.5 0 0113 6.5 1.5 1.5 0 0114.5 5 1.5 1.5 0 0116 6.5 1.5 1.5 0 0114.5 8m-5 0A1.5 1.5 0 018 6.5 1.5 1.5 0 019.5 5 1.5 1.5 0 0111 6.5 1.5 1.5 0 019.5 8m-3 4A1.5 1.5 0 015 10.5 1.5 1.5 0 016.5 9 1.5 1.5 0 018 10.5 1.5 1.5 0 016.5 12M12 3a9 9 0 00-9 9 9 9 0 009 9 1.5 1.5 0 001.5-1.5c0-.39-.15-.74-.39-1-.23-.27-.38-.62-.38-1a1.5 1.5 0 011.5-1.5H16a5 5 0 005-5c0-4.42-4.03-8-9-8z"/></svg>', s || "color-picker-panel") || this;
    return r.colors = [], r.addTransparent = !1, r.colorBoxes = [], r.colors = a, r.currentColor = n, r.setCurrentColor = r.setCurrentColor.bind(r), r.getColorBox = r.getColorBox.bind(r), r;
  }
  return te(t, e), t.prototype.getUi = function() {
    var i = this, a = document.createElement("div");
    return a.style.overflow = "hidden", a.style.overflowX = "auto", a.style.whiteSpace = "nowrap", this.colors.forEach((function(n) {
      var o = i.getColorBox(n);
      a.appendChild(o), i.colorBoxes.push(o);
    })), a;
  }, t.prototype.getColorBox = function(i) {
    var a = this, n = this.uiStyleSettings.toolbarHeight / 4, o = this.uiStyleSettings.toolbarHeight - n, s = document.createElement("div");
    s.style.display = "inline-block", s.style.boxSizing = "content-box", s.style.width = o - 2 + "px", s.style.height = o - 2 + "px", s.style.padding = "1px", s.style.marginRight = "2px", s.style.marginBottom = "2px", s.style.borderWidth = "2px", s.style.borderStyle = "solid", s.style.borderRadius = (o + 2) / 2 + "px", s.style.borderColor = i === this.currentColor ? this.uiStyleSettings.toolboxAccentColor : "transparent", s.addEventListener("click", (function() {
      a.setCurrentColor(i, s);
    }));
    var r = document.createElement("div");
    return r.style.display = "inline-block", r.style.width = o - 2 + "px", r.style.height = o - 2 + "px", r.style.backgroundColor = i, r.style.borderRadius = o / 2 + "px", i === "transparent" && (r.style.fill = this.uiStyleSettings.toolboxAccentColor, r.innerHTML = `<svg viewBox="0 0 24 24">
        <path d="M2,5.27L3.28,4L20,20.72L18.73,22L15.65,18.92C14.5,19.3 13.28,19.5 12,19.5C7,19.5 2.73,16.39 1,12C1.69,10.24 2.79,8.69 4.19,7.46L2,5.27M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9M12,4.5C17,4.5 21.27,7.61 23,12C22.18,14.08 20.79,15.88 19,17.19L17.58,15.76C18.94,14.82 20.06,13.54 20.82,12C19.17,8.64 15.76,6.5 12,6.5C10.91,6.5 9.84,6.68 8.84,7L7.3,5.47C8.74,4.85 10.33,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C12.69,17.5 13.37,17.43 14,17.29L11.72,15C10.29,14.85 9.15,13.71 9,12.28L5.6,8.87C4.61,9.72 3.78,10.78 3.18,12Z" />
      </svg>`), s.appendChild(r), s;
  }, t.prototype.setCurrentColor = function(i, a) {
    var n = this;
    this.currentColor = i, this.colorBoxes.forEach((function(o) {
      o.style.borderColor = o === a ? n.uiStyleSettings.toolboxAccentColor : "transparent";
    })), this.onColorChanged && this.onColorChanged(i);
  }, t;
})(St), oo = (function() {
  function e(t, i, a) {
    this._state = "new", this._isSelected = !1, this._container = t, this._overlayContainer = i, this.globalSettings = a, this.stateChanged = this.stateChanged.bind(this), this.colorChanged = this.colorChanged.bind(this), this.fillColorChanged = this.fillColorChanged.bind(this);
  }
  return Object.defineProperty(e.prototype, "typeName", { get: function() {
    return Object.getPrototypeOf(this).constructor.typeName;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "container", { get: function() {
    return this._container;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "overlayContainer", { get: function() {
    return this._overlayContainer;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "state", { get: function() {
    return this._state;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "toolboxPanels", { get: function() {
    return [];
  }, enumerable: !1, configurable: !0 }), e.prototype.ownsTarget = function(t) {
    return !1;
  }, Object.defineProperty(e.prototype, "isSelected", { get: function() {
    return this._isSelected;
  }, enumerable: !1, configurable: !0 }), e.prototype.select = function() {
    this.container.style.cursor = "move", this._isSelected = !0, this.manipulationStartState = this.getState();
  }, e.prototype.deselect = function() {
    this.container.style.cursor = "default", this._isSelected = !1, this.stateChanged();
  }, e.prototype.pointerDown = function(t, i) {
  }, e.prototype.dblClick = function(t, i) {
  }, e.prototype.manipulate = function(t) {
  }, e.prototype.pointerUp = function(t) {
    this.stateChanged();
  }, e.prototype.dispose = function() {
  }, e.prototype.addMarkerVisualToContainer = function(t) {
    this.container.childNodes.length > 0 ? this.container.insertBefore(t, this.container.childNodes[0]) : this.container.appendChild(t);
  }, e.prototype.getState = function() {
    return { typeName: e.typeName, state: this.state, notes: this.notes };
  }, e.prototype.restoreState = function(t) {
    this._state = t.state, this.notes = t.notes;
  }, e.prototype.scale = function(t, i) {
  }, e.prototype.colorChanged = function(t) {
    this.onColorChanged && this.onColorChanged(t), this.stateChanged();
  }, e.prototype.fillColorChanged = function(t) {
    this.onFillColorChanged && this.onFillColorChanged(t), this.stateChanged();
  }, e.prototype.stateChanged = function() {
    if (this.onStateChanged && this.state !== "creating" && this.state !== "new") {
      var t = this.getState();
      this.manipulationStartState !== void 0 && (this.manipulationStartState.state = "select"), t.state = "select", JSON.stringify(this.manipulationStartState) != JSON.stringify(t) && this.onStateChanged(this);
    }
  }, e.typeName = "MarkerBase", e;
})(), tr = (function() {
  function e() {
    this.findGripByVisual = this.findGripByVisual.bind(this);
  }
  return e.prototype.findGripByVisual = function(t) {
    return this.topLeft.ownsTarget(t) ? this.topLeft : this.topCenter.ownsTarget(t) ? this.topCenter : this.topRight.ownsTarget(t) ? this.topRight : this.centerLeft.ownsTarget(t) ? this.centerLeft : this.centerRight.ownsTarget(t) ? this.centerRight : this.bottomLeft.ownsTarget(t) ? this.bottomLeft : this.bottomCenter.ownsTarget(t) ? this.bottomCenter : this.bottomRight.ownsTarget(t) ? this.bottomRight : void 0;
  }, e;
})(), Ji = (function() {
  function e() {
    this.GRIP_SIZE = 10, this.visual = z.createGroup(), this.visual.appendChild(z.createCircle(1.5 * this.GRIP_SIZE, [["fill", "transparent"]])), this.visual.appendChild(z.createCircle(this.GRIP_SIZE, [["fill", "#cccccc"], ["fill-opacity", "0.7"], ["stroke", "#333333"], ["stroke-width", "2"], ["stroke-opacity", "0.7"]]));
  }
  return e.prototype.ownsTarget = function(t) {
    return t === this.visual || t === this.visual.childNodes[0] || t === this.visual.childNodes[1];
  }, e;
})(), ai = (function() {
  function e() {
  }
  return e.toITransformMatrix = function(t) {
    return { a: t.a, b: t.b, c: t.c, d: t.d, e: t.e, f: t.f };
  }, e.toSVGMatrix = function(t, i) {
    return t.a = i.a, t.b = i.b, t.c = i.c, t.d = i.d, t.e = i.e, t.f = i.f, t;
  }, e;
})(), $t = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.left = 0, o.top = 0, o.width = 0, o.height = 0, o.defaultSize = { x: 50, y: 20 }, o.offsetX = 0, o.offsetY = 0, o.rotationAngle = 0, o.CB_DISTANCE = 10, o._suppressMarkerCreateEvent = !1, o.container.transform.baseVal.appendItem(z.createTransform()), o.setupControlBox(), o;
  }
  return te(t, e), Object.defineProperty(t.prototype, "centerX", { get: function() {
    return this.left + this.width / 2;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(t.prototype, "centerY", { get: function() {
    return this.top + this.height / 2;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(t.prototype, "visual", { get: function() {
    return this._visual;
  }, set: function(i) {
    this._visual = i;
    var a = z.createTransform();
    this._visual.transform.baseVal.appendItem(a);
  }, enumerable: !1, configurable: !0 }), t.prototype.ownsTarget = function(i) {
    return !!e.prototype.ownsTarget.call(this, i) || !!(this.controlGrips.findGripByVisual(i) !== void 0 || this.rotatorGrip !== void 0 && this.rotatorGrip.ownsTarget(i));
  }, t.prototype.pointerDown = function(i, a) {
    e.prototype.pointerDown.call(this, i, a), this.state === "new" && (this.left = i.x, this.top = i.y), this.manipulationStartLeft = this.left, this.manipulationStartTop = this.top, this.manipulationStartWidth = this.width, this.manipulationStartHeight = this.height;
    var n = this.unrotatePoint(i);
    if (this.manipulationStartX = n.x, this.manipulationStartY = n.y, this.offsetX = n.x - this.left, this.offsetY = n.y - this.top, this.state !== "new") if (this.select(), this.activeGrip = this.controlGrips.findGripByVisual(a), this.activeGrip !== void 0) this._state = "resize";
    else if (this.rotatorGrip !== void 0 && this.rotatorGrip.ownsTarget(a)) {
      this.activeGrip = this.rotatorGrip;
      var o = this.rotatePoint({ x: this.centerX, y: this.centerY });
      this.left = o.x - this.width / 2, this.top = o.y - this.height / 2, this.moveVisual({ x: this.left, y: this.top });
      var s = this.container.transform.baseVal.getItem(0);
      s.setRotate(this.rotationAngle, this.centerX, this.centerY), this.container.transform.baseVal.replaceItem(s, 0), this.adjustControlBox(), this._state = "rotate";
    } else this._state = "move";
  }, t.prototype.pointerUp = function(i) {
    var a = this.state;
    e.prototype.pointerUp.call(this, i), this.state === "creating" && this.width < 10 && this.height < 10 ? (this.width = this.defaultSize.x, this.height = this.defaultSize.y) : this.manipulate(i), this._state = "select", a === "creating" && this.onMarkerCreated && this._suppressMarkerCreateEvent === !1 && this.onMarkerCreated(this);
  }, t.prototype.moveVisual = function(i) {
    this.visual.style.transform = "translate(" + i.x + "px, " + i.y + "px)";
  }, t.prototype.manipulate = function(i) {
    var a = this.unrotatePoint(i);
    this.state === "creating" ? this.resize(i) : this.state === "move" ? (this.left = this.manipulationStartLeft + (a.x - this.manipulationStartLeft) - this.offsetX, this.top = this.manipulationStartTop + (a.y - this.manipulationStartTop) - this.offsetY, this.moveVisual({ x: this.left, y: this.top }), this.adjustControlBox()) : this.state === "resize" ? this.resize(a) : this.state === "rotate" && this.rotate(i);
  }, t.prototype.resize = function(i) {
    var a = this.manipulationStartLeft, n = this.manipulationStartWidth, o = this.manipulationStartTop, s = this.manipulationStartHeight;
    switch (this.activeGrip) {
      case this.controlGrips.bottomLeft:
      case this.controlGrips.centerLeft:
      case this.controlGrips.topLeft:
        a = this.manipulationStartLeft + i.x - this.manipulationStartX, n = this.manipulationStartWidth + this.manipulationStartLeft - a;
        break;
      case this.controlGrips.bottomRight:
      case this.controlGrips.centerRight:
      case this.controlGrips.topRight:
      case void 0:
        n = this.manipulationStartWidth + i.x - this.manipulationStartX;
    }
    switch (this.activeGrip) {
      case this.controlGrips.topCenter:
      case this.controlGrips.topLeft:
      case this.controlGrips.topRight:
        o = this.manipulationStartTop + i.y - this.manipulationStartY, s = this.manipulationStartHeight + this.manipulationStartTop - o;
        break;
      case this.controlGrips.bottomCenter:
      case this.controlGrips.bottomLeft:
      case this.controlGrips.bottomRight:
      case void 0:
        s = this.manipulationStartHeight + i.y - this.manipulationStartY;
    }
    n >= 0 ? (this.left = a, this.width = n) : (this.left = a + n, this.width = -n), s >= 0 ? (this.top = o, this.height = s) : (this.top = o + s, this.height = -s), this.setSize();
  }, t.prototype.setSize = function() {
    this.moveVisual({ x: this.left, y: this.top }), this.adjustControlBox();
  }, t.prototype.rotate = function(i) {
    if (Math.abs(i.x - this.centerX) > 0.1) {
      var a = Math.sign(i.x - this.centerX);
      this.rotationAngle = 180 * Math.atan((i.y - this.centerY) / (i.x - this.centerX)) / Math.PI + 90 * a, this.applyRotation();
    }
  }, t.prototype.applyRotation = function() {
    var i = this.container.transform.baseVal.getItem(0);
    i.setRotate(this.rotationAngle, this.centerX, this.centerY), this.container.transform.baseVal.replaceItem(i, 0);
  }, t.prototype.rotatePoint = function(i) {
    if (this.rotationAngle === 0) return i;
    var a = this.container.getCTM(), n = z.createPoint(i.x, i.y);
    return { x: (n = n.matrixTransform(a)).x, y: n.y };
  }, t.prototype.unrotatePoint = function(i) {
    if (this.rotationAngle === 0) return i;
    var a = this.container.getCTM();
    a = a.inverse();
    var n = z.createPoint(i.x, i.y);
    return { x: (n = n.matrixTransform(a)).x, y: n.y };
  }, t.prototype.select = function() {
    e.prototype.select.call(this), this.adjustControlBox(), this.controlBox.style.display = "";
  }, t.prototype.deselect = function() {
    e.prototype.deselect.call(this), this.controlBox.style.display = "none";
  }, t.prototype.setupControlBox = function() {
    this.controlBox = z.createGroup();
    var i = z.createTransform();
    i.setTranslate(-this.CB_DISTANCE / 2, -this.CB_DISTANCE / 2), this.controlBox.transform.baseVal.appendItem(i), this.container.appendChild(this.controlBox), this.controlRect = z.createRect(this.width + this.CB_DISTANCE, this.height + this.CB_DISTANCE, [["stroke", "black"], ["stroke-width", "1"], ["stroke-opacity", "0.5"], ["stroke-dasharray", "3, 2"], ["fill", "transparent"], ["pointer-events", "none"]]), this.controlBox.appendChild(this.controlRect), this.globalSettings.disableRotation !== !0 && (this.rotatorGripLine = z.createLine((this.width + 2 * this.CB_DISTANCE) / 2, this.top - this.CB_DISTANCE, (this.width + 2 * this.CB_DISTANCE) / 2, this.top - 3 * this.CB_DISTANCE, [["stroke", "black"], ["stroke-width", "1"], ["stroke-opacity", "0.5"], ["stroke-dasharray", "3, 2"]]), this.controlBox.appendChild(this.rotatorGripLine)), this.controlGrips = new tr(), this.addControlGrips(), this.controlBox.style.display = "none";
  }, t.prototype.adjustControlBox = function() {
    var i = this.controlBox.transform.baseVal.getItem(0);
    i.setTranslate(this.left - this.CB_DISTANCE / 2, this.top - this.CB_DISTANCE / 2), this.controlBox.transform.baseVal.replaceItem(i, 0), this.controlRect.setAttribute("width", (this.width + this.CB_DISTANCE).toString()), this.controlRect.setAttribute("height", (this.height + this.CB_DISTANCE).toString()), this.rotatorGripLine !== void 0 && (this.rotatorGripLine.setAttribute("x1", ((this.width + this.CB_DISTANCE) / 2).toString()), this.rotatorGripLine.setAttribute("y1", (-this.CB_DISTANCE / 2).toString()), this.rotatorGripLine.setAttribute("x2", ((this.width + this.CB_DISTANCE) / 2).toString()), this.rotatorGripLine.setAttribute("y2", (3 * -this.CB_DISTANCE).toString())), this.positionGrips();
  }, t.prototype.addControlGrips = function() {
    this.controlGrips.topLeft = this.createGrip(), this.controlGrips.topCenter = this.createGrip(), this.controlGrips.topRight = this.createGrip(), this.controlGrips.centerLeft = this.createGrip(), this.controlGrips.centerRight = this.createGrip(), this.controlGrips.bottomLeft = this.createGrip(), this.controlGrips.bottomCenter = this.createGrip(), this.controlGrips.bottomRight = this.createGrip(), this.globalSettings.disableRotation !== !0 && (this.rotatorGrip = this.createGrip()), this.positionGrips();
  }, t.prototype.createGrip = function() {
    var i = new Ji();
    return i.visual.transform.baseVal.appendItem(z.createTransform()), this.controlBox.appendChild(i.visual), i;
  }, t.prototype.positionGrips = function() {
    var i = this.controlGrips.topLeft.GRIP_SIZE, a = -i / 2, n = a, o = (this.width + this.CB_DISTANCE) / 2 - i / 2, s = (this.height + this.CB_DISTANCE) / 2 - i / 2, r = this.height + this.CB_DISTANCE - i / 2, l = this.width + this.CB_DISTANCE - i / 2;
    this.positionGrip(this.controlGrips.topLeft.visual, a, n), this.positionGrip(this.controlGrips.topCenter.visual, o, n), this.positionGrip(this.controlGrips.topRight.visual, l, n), this.positionGrip(this.controlGrips.centerLeft.visual, a, s), this.positionGrip(this.controlGrips.centerRight.visual, l, s), this.positionGrip(this.controlGrips.bottomLeft.visual, a, r), this.positionGrip(this.controlGrips.bottomCenter.visual, o, r), this.positionGrip(this.controlGrips.bottomRight.visual, l, r), this.rotatorGrip !== void 0 && this.positionGrip(this.rotatorGrip.visual, o, n - 3 * this.CB_DISTANCE);
  }, t.prototype.positionGrip = function(i, a, n) {
    var o = i.transform.baseVal.getItem(0);
    o.setTranslate(a, n), i.transform.baseVal.replaceItem(o, 0);
  }, t.prototype.hideControlBox = function() {
    this.controlBox.style.display = "none";
  }, t.prototype.showControlBox = function() {
    this.controlBox.style.display = "";
  }, t.prototype.getState = function() {
    return Object.assign({ left: this.left, top: this.top, width: this.width, height: this.height, rotationAngle: this.rotationAngle, visualTransformMatrix: ai.toITransformMatrix(this.visual.transform.baseVal.getItem(0).matrix), containerTransformMatrix: ai.toITransformMatrix(this.container.transform.baseVal.getItem(0).matrix) }, e.prototype.getState.call(this));
  }, t.prototype.restoreState = function(i) {
    e.prototype.restoreState.call(this, i);
    var a = i;
    this.left = a.left, this.top = a.top, this.width = a.width, this.height = a.height, this.rotationAngle = a.rotationAngle, this.visual.transform.baseVal.getItem(0).setMatrix(ai.toSVGMatrix(this.visual.transform.baseVal.getItem(0).matrix, a.visualTransformMatrix)), this.container.transform.baseVal.getItem(0).setMatrix(ai.toSVGMatrix(this.container.transform.baseVal.getItem(0).matrix, a.containerTransformMatrix));
  }, t.prototype.scale = function(i, a) {
    e.prototype.scale.call(this, i, a);
    var n = this.rotatePoint({ x: this.left, y: this.top }), o = this.unrotatePoint({ x: n.x * i, y: n.y * a });
    this.left = o.x, this.top = o.y, this.width = this.width * i, this.height = this.height * a, this.adjustControlBox();
  }, t;
})(oo), no = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.fillColor = "transparent", o.strokeColor = "transparent", o.strokeWidth = 0, o.strokeDasharray = "", o.opacity = 1, o.setStrokeColor = o.setStrokeColor.bind(o), o.setFillColor = o.setFillColor.bind(o), o.setStrokeWidth = o.setStrokeWidth.bind(o), o.setStrokeDasharray = o.setStrokeDasharray.bind(o), o.createVisual = o.createVisual.bind(o), o;
  }
  return te(t, e), t.prototype.ownsTarget = function(i) {
    return !(!e.prototype.ownsTarget.call(this, i) && i !== this.visual);
  }, t.prototype.createVisual = function() {
    this.visual = z.createRect(1, 1, [["fill", this.fillColor], ["stroke", this.strokeColor], ["stroke-width", this.strokeWidth.toString()], ["stroke-dasharray", this.strokeDasharray], ["opacity", this.opacity.toString()]]), this.addMarkerVisualToContainer(this.visual);
  }, t.prototype.pointerDown = function(i, a) {
    e.prototype.pointerDown.call(this, i, a), this.state === "new" && (this.createVisual(), this.moveVisual(i), this._state = "creating");
  }, t.prototype.manipulate = function(i) {
    e.prototype.manipulate.call(this, i);
  }, t.prototype.resize = function(i) {
    e.prototype.resize.call(this, i), this.setSize();
  }, t.prototype.setSize = function() {
    e.prototype.setSize.call(this), z.setAttributes(this.visual, [["width", this.width.toString()], ["height", this.height.toString()]]);
  }, t.prototype.pointerUp = function(i) {
    e.prototype.pointerUp.call(this, i), this.setSize();
  }, t.prototype.setStrokeColor = function(i) {
    this.strokeColor = i, this.visual && z.setAttributes(this.visual, [["stroke", this.strokeColor]]), this.colorChanged(i), this.stateChanged();
  }, t.prototype.setFillColor = function(i) {
    this.fillColor = i, this.visual && z.setAttributes(this.visual, [["fill", this.fillColor]]), this.stateChanged();
  }, t.prototype.setStrokeWidth = function(i) {
    this.strokeWidth = i, this.visual && z.setAttributes(this.visual, [["stroke-width", this.strokeWidth.toString()]]), this.stateChanged();
  }, t.prototype.setStrokeDasharray = function(i) {
    this.strokeDasharray = i, this.visual && z.setAttributes(this.visual, [["stroke-dasharray", this.strokeDasharray]]), this.stateChanged();
  }, t.prototype.getState = function() {
    return Object.assign({ fillColor: this.fillColor, strokeColor: this.strokeColor, strokeWidth: this.strokeWidth, strokeDasharray: this.strokeDasharray, opacity: this.opacity }, e.prototype.getState.call(this));
  }, t.prototype.restoreState = function(i) {
    var a = i;
    this.fillColor = a.fillColor, this.strokeColor = a.strokeColor, this.strokeWidth = a.strokeWidth, this.strokeDasharray = a.strokeDasharray, this.opacity = a.opacity, this.createVisual(), e.prototype.restoreState.call(this, i), this.setSize();
  }, t.prototype.scale = function(i, a) {
    e.prototype.scale.call(this, i, a), this.setSize();
  }, t.title = "Rectangle marker", t;
})($t), wt = (function(e) {
  function t(i, a, n, o, s) {
    var r = e.call(this, i, o || '<svg viewBox="0 0 24 24"><path d="M3 17h18v-2H3v2m0 3h18v-1H3v1m0-7h18v-3H3v3m0-9v4h18V4H3z"/></svg>', s || "line-width-panel") || this;
    return r.widths = [], r.widthBoxes = [], r.widths = a, r.currentWidth = n, r.setCurrentWidth = r.setCurrentWidth.bind(r), r;
  }
  return te(t, e), t.prototype.getUi = function() {
    var i = this, a = document.createElement("div");
    return a.style.display = "flex", a.style.overflow = "hidden", a.style.flexGrow = "2", this.widths.forEach((function(n) {
      var o = document.createElement("div");
      o.style.display = "flex", o.style.flexGrow = "2", o.style.alignItems = "center", o.style.justifyContent = "space-between", o.style.padding = "5px", o.style.borderWidth = "2px", o.style.borderStyle = "solid", o.style.borderColor = n === i.currentWidth ? i.uiStyleSettings.toolboxAccentColor : "transparent", o.addEventListener("click", (function() {
        i.setCurrentWidth(n, o);
      })), a.appendChild(o);
      var s = document.createElement("div");
      s.innerText = n.toString(), s.style.marginRight = "5px", o.appendChild(s);
      var r = document.createElement("div");
      r.style.minHeight = "20px", r.style.flexGrow = "2", r.style.display = "flex", r.style.alignItems = "center";
      var l = document.createElement("hr");
      l.style.minWidth = "20px", l.style.border = "0px", l.style.borderTop = n + "px solid " + i.uiStyleSettings.toolboxColor, l.style.flexGrow = "2", r.appendChild(l), o.appendChild(r), i.widthBoxes.push(o);
    })), a;
  }, t.prototype.setCurrentWidth = function(i, a) {
    var n = this;
    this.currentWidth = i, this.widthBoxes.forEach((function(o) {
      o.style.borderColor = o === a ? n.uiStyleSettings.toolboxAccentColor : "transparent";
    })), this.onWidthChanged && this.onWidthChanged(this.currentWidth);
  }, t;
})(St), qt = (function(e) {
  function t(i, a, n, o, s) {
    var r = e.call(this, i, o || '<svg viewBox="0 0 24 24"><path d="M3 16h5v-2H3v2m6.5 0h5v-2h-5v2m6.5 0h5v-2h-5v2M3 20h2v-2H3v2m4 0h2v-2H7v2m4 0h2v-2h-2v2m4 0h2v-2h-2v2m4 0h2v-2h-2v2M3 12h8v-2H3v2m10 0h8v-2h-8v2M3 4v4h18V4H3z"/></svg>', s || "line-style-panel") || this;
    return r.styles = [], r.styleBoxes = [], r.styles = a, r.currentStyle = n, r.setCurrentStyle = r.setCurrentStyle.bind(r), r;
  }
  return te(t, e), t.prototype.getUi = function() {
    var i = this, a = document.createElement("div");
    return a.style.display = "flex", a.style.overflow = "hidden", a.style.flexGrow = "2", this.styles.forEach((function(n) {
      var o = document.createElement("div");
      o.style.display = "flex", o.style.alignItems = "center", o.style.justifyContent = "space-between", o.style.padding = "5px", o.style.borderWidth = "2px", o.style.borderStyle = "solid", o.style.overflow = "hidden", o.style.maxWidth = 100 / i.styles.length - 5 + "%", o.style.borderColor = n === i.currentStyle ? i.uiStyleSettings.toolboxAccentColor : "transparent", o.addEventListener("click", (function() {
        i.setCurrentStyle(n, o);
      })), a.appendChild(o);
      var s = document.createElement("div");
      s.style.minHeight = "20px", s.style.flexGrow = "2", s.style.overflow = "hidden";
      var r = `<svg width="100" height="20">
      <line x1="0" y1="10" x2="100" y2="10" stroke="` + i.uiStyleSettings.toolboxColor + '" stroke-width="3" ' + (n !== "" ? 'stroke-dasharray="' + n + '"' : "") + ` />
  </svg>`;
      s.innerHTML = r, o.appendChild(s), i.styleBoxes.push(o);
    })), a;
  }, t.prototype.setCurrentStyle = function(i, a) {
    var n = this;
    this.currentStyle = i, this.styleBoxes.forEach((function(o) {
      o.style.borderColor = o === a ? n.uiStyleSettings.toolboxAccentColor : "transparent";
    })), this.onStyleChanged && this.onStyleChanged(this.currentStyle);
  }, t;
})(St), Ft = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.strokeColor = n.defaultColor, o.strokeWidth = n.defaultStrokeWidth, o.strokeDasharray = n.defaultStrokeDasharray, o.strokePanel = new xe("Line color", n.defaultColorSet, n.defaultColor), o.strokePanel.onColorChanged = o.setStrokeColor, o.strokeWidthPanel = new wt("Line width", n.defaultStrokeWidths, n.defaultStrokeWidth), o.strokeWidthPanel.onWidthChanged = o.setStrokeWidth, o.strokeStylePanel = new qt("Line style", n.defaultStrokeDasharrays, n.defaultStrokeDasharray), o.strokeStylePanel.onStyleChanged = o.setStrokeDasharray, o;
  }
  return te(t, e), Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.strokePanel, this.strokeWidthPanel, this.strokeStylePanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = e.prototype.getState.call(this);
    return i.typeName = t.typeName, i;
  }, t.typeName = "FrameMarker", t.title = "Frame marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M4 6v13h16V6H4m14 11H6V8h12v9z"/></svg>', t;
})(no), ir = function() {
  this.defaultColorSet = ["#EF4444", "#10B981", "#2563EB", "#FFFF00", "#7C3AED", "#F472B6", "#000000", "#FFFFFF"], this.defaultColor = this.defaultColorSet[0], this.defaultFillColor = this.defaultColorSet[0], this.defaultStrokeColor = this.defaultColorSet[7], this.defaultHighlightColor = this.defaultColorSet[3], this.defaultStrokeWidth = 3, this.defaultStrokeDasharray = "", this.defaultHighlightOpacity = 0.5, this.defaultFontFamily = "Helvetica, Arial, sans-serif", this.defaultStrokeWidths = [1, 2, 3, 5, 10], this.defaultStrokeDasharrays = ["", "3", "12 3", "9 6 3 6"], this.defaultOpacitySteps = [0.1, 0.25, 0.5, 0.75, 1], this.displayMode = "inline", this.defaultFontFamilies = ['Times, "Times New Roman", serif', "Helvetica, Arial, sans-serif", 'Courier, "Courier New", monospace', "cursive", "fantasy"], this.popupMargin = 30, this.newFreehandMarkerOnPointerUp = !1, this.defaultColorsFollowCurrentColors = !1, this.freehandPixelRatio = 1, this.disableRotation = !1, this.defaultCaptionFontSize = "1rem", this.defaultCaptionText = "Text", this.wrapText = !1, this.defaultText = "Your text here";
}, so = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.x1 = 0, o.y1 = 0, o.x2 = 0, o.y2 = 0, o.defaultLength = 50, o.manipulationStartX = 0, o.manipulationStartY = 0, o.manipulationStartX1 = 0, o.manipulationStartY1 = 0, o.manipulationStartX2 = 0, o.manipulationStartY2 = 0, o.setupControlBox(), o;
  }
  return te(t, e), t.prototype.ownsTarget = function(i) {
    return !!e.prototype.ownsTarget.call(this, i) || !(!this.grip1.ownsTarget(i) && !this.grip2.ownsTarget(i));
  }, t.prototype.pointerDown = function(i, a) {
    e.prototype.pointerDown.call(this, i, a), this.manipulationStartX = i.x, this.manipulationStartY = i.y, this.state === "new" && (this.x1 = i.x, this.y1 = i.y, this.x2 = i.x, this.y2 = i.y), this.manipulationStartX1 = this.x1, this.manipulationStartY1 = this.y1, this.manipulationStartX2 = this.x2, this.manipulationStartY2 = this.y2, this.state !== "new" && (this.select(), this.grip1.ownsTarget(a) ? this.activeGrip = this.grip1 : this.grip2.ownsTarget(a) ? this.activeGrip = this.grip2 : this.activeGrip = void 0, this.activeGrip ? this._state = "resize" : this._state = "move");
  }, t.prototype.pointerUp = function(i) {
    var a = this.state;
    e.prototype.pointerUp.call(this, i), this.state === "creating" && Math.abs(this.x1 - this.x2) < 10 && Math.abs(this.y1 - this.y2) < 10 ? (this.x2 = this.x1 + this.defaultLength, this.adjustVisual(), this.adjustControlBox()) : this.manipulate(i), this._state = "select", a === "creating" && this.onMarkerCreated && this.onMarkerCreated(this);
  }, t.prototype.adjustVisual = function() {
  }, t.prototype.manipulate = function(i) {
    this.state === "creating" ? this.resize(i) : this.state === "move" ? (this.x1 = this.manipulationStartX1 + i.x - this.manipulationStartX, this.y1 = this.manipulationStartY1 + i.y - this.manipulationStartY, this.x2 = this.manipulationStartX2 + i.x - this.manipulationStartX, this.y2 = this.manipulationStartY2 + i.y - this.manipulationStartY, this.adjustVisual(), this.adjustControlBox()) : this.state === "resize" && this.resize(i);
  }, t.prototype.resize = function(i) {
    switch (this.activeGrip) {
      case this.grip1:
        this.x1 = i.x, this.y1 = i.y;
        break;
      case this.grip2:
      case void 0:
        this.x2 = i.x, this.y2 = i.y;
    }
    this.adjustVisual(), this.adjustControlBox();
  }, t.prototype.select = function() {
    e.prototype.select.call(this), this.adjustControlBox(), this.controlBox.style.display = "";
  }, t.prototype.deselect = function() {
    e.prototype.deselect.call(this), this.controlBox.style.display = "none";
  }, t.prototype.setupControlBox = function() {
    this.controlBox = z.createGroup(), this.container.appendChild(this.controlBox), this.addControlGrips(), this.controlBox.style.display = "none";
  }, t.prototype.adjustControlBox = function() {
    this.positionGrips();
  }, t.prototype.addControlGrips = function() {
    this.grip1 = this.createGrip(), this.grip2 = this.createGrip(), this.positionGrips();
  }, t.prototype.createGrip = function() {
    var i = new Ji();
    return i.visual.transform.baseVal.appendItem(z.createTransform()), this.controlBox.appendChild(i.visual), i;
  }, t.prototype.positionGrips = function() {
    var i = this.grip1.GRIP_SIZE;
    this.positionGrip(this.grip1.visual, this.x1 - i / 2, this.y1 - i / 2), this.positionGrip(this.grip2.visual, this.x2 - i / 2, this.y2 - i / 2);
  }, t.prototype.positionGrip = function(i, a, n) {
    var o = i.transform.baseVal.getItem(0);
    o.setTranslate(a, n), i.transform.baseVal.replaceItem(o, 0);
  }, t.prototype.getState = function() {
    return Object.assign({ x1: this.x1, y1: this.y1, x2: this.x2, y2: this.y2 }, e.prototype.getState.call(this));
  }, t.prototype.restoreState = function(i) {
    e.prototype.restoreState.call(this, i);
    var a = i;
    this.x1 = a.x1, this.y1 = a.y1, this.x2 = a.x2, this.y2 = a.y2;
  }, t.prototype.scale = function(i, a) {
    e.prototype.scale.call(this, i, a), this.x1 = this.x1 * i, this.y1 = this.y1 * a, this.x2 = this.x2 * i, this.y2 = this.y2 * a, this.adjustVisual(), this.adjustControlBox();
  }, t;
})(oo), Gt = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.strokeColor = "transparent", o.strokeWidth = 0, o.strokeDasharray = "", o.setStrokeColor = o.setStrokeColor.bind(o), o.setStrokeWidth = o.setStrokeWidth.bind(o), o.setStrokeDasharray = o.setStrokeDasharray.bind(o), o.strokeColor = n.defaultColor, o.strokeWidth = n.defaultStrokeWidth, o.strokeDasharray = n.defaultStrokeDasharray, o.strokePanel = new xe("Line color", n.defaultColorSet, n.defaultColor), o.strokePanel.onColorChanged = o.setStrokeColor, o.strokeWidthPanel = new wt("Line width", n.defaultStrokeWidths, n.defaultStrokeWidth), o.strokeWidthPanel.onWidthChanged = o.setStrokeWidth, o.strokeStylePanel = new qt("Line style", n.defaultStrokeDasharrays, n.defaultStrokeDasharray), o.strokeStylePanel.onStyleChanged = o.setStrokeDasharray, o;
  }
  return te(t, e), t.prototype.ownsTarget = function(i) {
    return !(!e.prototype.ownsTarget.call(this, i) && i !== this.visual && i !== this.selectorLine && i !== this.visibleLine);
  }, t.prototype.createVisual = function() {
    this.visual = z.createGroup(), this.selectorLine = z.createLine(this.x1, this.y1, this.x2, this.y2, [["stroke", "transparent"], ["stroke-width", (this.strokeWidth + 10).toString()]]), this.visibleLine = z.createLine(this.x1, this.y1, this.x2, this.y2, [["stroke", this.strokeColor], ["stroke-width", this.strokeWidth.toString()]]), this.visual.appendChild(this.selectorLine), this.visual.appendChild(this.visibleLine), this.addMarkerVisualToContainer(this.visual);
  }, t.prototype.pointerDown = function(i, a) {
    e.prototype.pointerDown.call(this, i, a), this.state === "new" && (this.createVisual(), this.adjustVisual(), this._state = "creating");
  }, t.prototype.adjustVisual = function() {
    this.selectorLine && this.visibleLine && (this.selectorLine.setAttribute("x1", this.x1.toString()), this.selectorLine.setAttribute("y1", this.y1.toString()), this.selectorLine.setAttribute("x2", this.x2.toString()), this.selectorLine.setAttribute("y2", this.y2.toString()), this.visibleLine.setAttribute("x1", this.x1.toString()), this.visibleLine.setAttribute("y1", this.y1.toString()), this.visibleLine.setAttribute("x2", this.x2.toString()), this.visibleLine.setAttribute("y2", this.y2.toString()), z.setAttributes(this.visibleLine, [["stroke", this.strokeColor]]), z.setAttributes(this.visibleLine, [["stroke-width", this.strokeWidth.toString()]]), z.setAttributes(this.visibleLine, [["stroke-dasharray", this.strokeDasharray.toString()]]));
  }, t.prototype.setStrokeColor = function(i) {
    this.strokeColor = i, this.adjustVisual(), this.colorChanged(i);
  }, t.prototype.setStrokeWidth = function(i) {
    this.strokeWidth = i, this.adjustVisual();
  }, t.prototype.setStrokeDasharray = function(i) {
    this.strokeDasharray = i, this.adjustVisual(), this.stateChanged();
  }, Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.strokePanel, this.strokeWidthPanel, this.strokeStylePanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = Object.assign({ strokeColor: this.strokeColor, strokeWidth: this.strokeWidth, strokeDasharray: this.strokeDasharray }, e.prototype.getState.call(this));
    return i.typeName = t.typeName, i;
  }, t.prototype.restoreState = function(i) {
    e.prototype.restoreState.call(this, i);
    var a = i;
    this.strokeColor = a.strokeColor, this.strokeWidth = a.strokeWidth, this.strokeDasharray = a.strokeDasharray, this.createVisual(), this.adjustVisual();
  }, t.typeName = "LineMarker", t.title = "Line marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M19 13H5v-2h14v2z"/></svg>', t;
})(so), ea = (function(e) {
  function t(i, a, n, o, s) {
    var r = e.call(this, i, o || '<svg viewBox="0 0 24 24"><path d="M17 8h3v12h1v1h-4v-1h1v-3h-4l-1.5 3H14v1h-4v-1h1l6-12m1 1l-3.5 7H18V9M5 3h5c1.11 0 2 .89 2 2v11H9v-5H6v5H3V5c0-1.11.89-2 2-2m1 2v4h3V5H6z"/></svg>', s || "font-family-panel") || this;
    return r.fonts = [], r.fontBoxes = [], r.fonts = a, r.currentFont = n, r.setCurrentFont = r.setCurrentFont.bind(r), r;
  }
  return te(t, e), t.prototype.getUi = function() {
    var i = this, a = document.createElement("div");
    return a.style.overflow = "hidden", a.style.flexGrow = "2", this.fonts.forEach((function(n) {
      var o = document.createElement("div");
      o.style.display = "inline-block", o.style.alignItems = "center", o.style.justifyContent = "space-between", o.style.padding = "5px", o.style.borderWidth = "2px", o.style.borderStyle = "solid", o.style.overflow = "hidden", o.style.maxWidth = 100 / i.fonts.length - 5 + "%", o.style.borderColor = n === i.currentFont ? i.uiStyleSettings.toolboxAccentColor : "transparent", o.addEventListener("click", (function() {
        i.setCurrentFont(n, o);
      })), a.appendChild(o);
      var s = document.createElement("div");
      s.style.display = "flex", s.style.minHeight = "20px", s.style.flexGrow = "2", s.style.fontFamily = n, s.style.overflow = "hidden";
      var r = document.createElement("div");
      r.style.whiteSpace = "nowrap", r.style.overflow = "hidden", r.style.textOverflow = "ellipsis", r.innerHTML = "The quick brown fox jumps over the lazy dog", s.appendChild(r), o.appendChild(s), i.fontBoxes.push(o);
    })), a;
  }, t.prototype.setCurrentFont = function(i, a) {
    var n = this;
    this.currentFont = i, this.fontBoxes.forEach((function(o) {
      o.style.borderColor = o === a ? n.uiStyleSettings.toolboxAccentColor : "transparent";
    })), this.onFontChanged && this.onFontChanged(this.currentFont);
  }, t;
})(St), ot = (function(e) {
  function t(i, a, n) {
    var o, s = e.call(this, i, a, n) || this;
    return s.color = "transparent", s.padding = 5, s.DEFAULT_TEXT = "your text here", s.isMoved = !1, s.color = n.defaultColor, s.fontFamily = n.defaultFontFamily, s.text = (o = n.defaultText) !== null && o !== void 0 ? o : s.DEFAULT_TEXT, s.defaultSize = { x: 100, y: 30 }, s.setColor = s.setColor.bind(s), s.setFont = s.setFont.bind(s), s.renderText = s.renderText.bind(s), s.sizeText = s.sizeText.bind(s), s.textEditDivClicked = s.textEditDivClicked.bind(s), s.showTextEditor = s.showTextEditor.bind(s), s.setSize = s.setSize.bind(s), s.positionTextEditor = s.positionTextEditor.bind(s), s.wrapText = s.wrapText.bind(s), s.colorPanel = new xe("Color", n.defaultColorSet, n.defaultColor), s.colorPanel.onColorChanged = s.setColor, s.fontFamilyPanel = new ea("Font", n.defaultFontFamilies, n.defaultFontFamily), s.fontFamilyPanel.onFontChanged = s.setFont, s;
  }
  return te(t, e), t.prototype.ownsTarget = function(i) {
    if (e.prototype.ownsTarget.call(this, i) || i === this.visual || i === this.textElement || i === this.bgRectangle) return !0;
    var a = !1;
    return this.textElement.childNodes.forEach((function(n) {
      n === i && (a = !0);
    })), a;
  }, t.prototype.createVisual = function() {
    this.visual = z.createGroup(), this.bgRectangle = z.createRect(1, 1, [["fill", "transparent"]]), this.visual.appendChild(this.bgRectangle), this.textElement = z.createText([["fill", this.color], ["font-family", this.fontFamily], ["font-size", "16px"], ["x", "0"], ["y", "0"]]), this.textElement.transform.baseVal.appendItem(z.createTransform()), this.textElement.transform.baseVal.appendItem(z.createTransform()), this.visual.appendChild(this.textElement), this.addMarkerVisualToContainer(this.visual), this.renderText();
  }, t.prototype.pointerDown = function(i, a) {
    e.prototype.pointerDown.call(this, i, a), this.isMoved = !1, this.pointerDownPoint = i, this.pointerDownTimestamp = Date.now(), this.state === "new" && (this.createVisual(), this.moveVisual(i), this._state = "creating");
  }, t.prototype.wrapText = function() {
    function i(p) {
      var c = p[0].length;
      return p.forEach((function(d) {
        d.length > c && (c = d.length);
      })), 0.35 * c / p.length;
    }
    if (this.text !== "") {
      for (var a = this.text.split(/\r\n|[\n\v\f\r\x85\u2028\u2029]/), n = 1 * this.width / this.height, o = new (Array.bind.apply(Array, fi([void 0], a)))(), s = i(o), r = Number.MAX_VALUE, l = function() {
        var p = o[0];
        o.forEach((function(c) {
          c.length > p.length && (p = c);
        })), (r = p.lastIndexOf(" ", r - 1)) > 0 ? (o = [], a.forEach((function(c) {
          for (var d = c; d.length > r; ) {
            var h = d.lastIndexOf(" ", r);
            h < 0 && (h = d.indexOf(" ")), h > 0 ? (o.push(d.substring(0, h)), d = d.substring(h).trim()) : (o.push(d), d = "");
          }
          o.push(d);
        })), s = i(o)) : s = -1;
      }; s > n; ) l();
      return o.join(`\r
`);
    }
    return this.text;
  }, t.prototype.renderText = function() {
    var i = this;
    if (this.textElement) {
      for (; this.textElement.lastChild; ) this.textElement.removeChild(this.textElement.lastChild);
      (this.globalSettings.wrapText ? this.wrapText() : this.text).split(/\r\n|[\n\v\f\r\x85\u2028\u2029]/).forEach((function(a) {
        i.textElement.appendChild(z.createTSpan(a.trim() === "" ? " " : a.trim(), [["x", "0"], ["dy", "1.2em"]]));
      })), setTimeout(this.sizeText, 10);
    }
  }, t.prototype.getTextScale = function() {
    var i = this.textElement.getBBox(), a = 1;
    if (i.width > 0 && i.height > 0) {
      var n = (1 * this.width - this.width * this.padding * 2 / 100) / i.width, o = (1 * this.height - this.height * this.padding * 2 / 100) / i.height;
      a = Math.min(n, o);
    }
    return a;
  }, t.prototype.getTextPosition = function(i) {
    var a = window.getComputedStyle(this.textElement).direction === "rtl" ? 1 : -1, n = this.textElement.getBBox(), o = 0, s = 0;
    return n.width > 0 && n.height > 0 && (o = (this.width + a * n.width * i) / 2, s = this.height / 2 - n.height * i / 2), { x: o, y: s };
  }, t.prototype.sizeText = function() {
    var i = this.textElement.getBBox(), a = this.getTextScale(), n = this.getTextPosition(a);
    n.y -= i.y * a, navigator.userAgent.indexOf("Edge/") > -1 ? this.textElement.style.transform = "translate(" + n.x + "px, " + n.y + "px) scale(" + a + ", " + a + ")" : (this.textElement.transform.baseVal.getItem(0).setTranslate(n.x, n.y), this.textElement.transform.baseVal.getItem(1).setScale(a, a));
  }, t.prototype.manipulate = function(i) {
    e.prototype.manipulate.call(this, i), this.pointerDownPoint !== void 0 && (this.isMoved = Math.abs(i.x - this.pointerDownPoint.x) > 5 || Math.abs(i.y - this.pointerDownPoint.y) > 5);
  }, t.prototype.resize = function(i) {
    e.prototype.resize.call(this, i), this.isMoved = !0, this.setSize(), this.globalSettings.wrapText ? this.renderText() : this.sizeText();
  }, t.prototype.setSize = function() {
    e.prototype.setSize.call(this), this.visual && this.bgRectangle && (z.setAttributes(this.visual, [["width", this.width.toString()], ["height", this.height.toString()]]), z.setAttributes(this.bgRectangle, [["width", this.width.toString()], ["height", this.height.toString()]]));
  }, t.prototype.pointerUp = function(i) {
    var a = this.state;
    a === "creating" && (this._suppressMarkerCreateEvent = !0), e.prototype.pointerUp.call(this, i), this.setSize(), (a === "creating" || !this.isMoved && Date.now() - this.pointerDownTimestamp > 500) && this.showTextEditor(), this.pointerDownPoint = void 0;
  }, t.prototype.showTextEditor = function() {
    var i = this;
    this._state = "edit", this.overlayContainer.innerHTML = "", this.textEditDiv = document.createElement("div"), this.textEditDiv.style.flexGrow = "2", this.textEditDiv.style.alignItems = "center", this.textEditDiv.style.justifyContent = "center", this.textEditDiv.style.pointerEvents = "auto", this.textEditDiv.style.overflow = "hidden", this.textEditor = document.createElement("div"), this.textEditor.style.position = "absolute", this.textEditor.style.fontFamily = this.fontFamily, this.textEditor.style.lineHeight = "1em", this.textEditor.innerText = this.text, this.textEditor.contentEditable = "true", this.textEditor.style.color = this.color, this.textEditor.style.whiteSpace = "pre", this.positionTextEditor(), this.textEditor.addEventListener("pointerup", (function(a) {
      a.stopPropagation();
    })), this.globalSettings.wrapText || this.textEditor.addEventListener("input", (function() {
      for (var a = Number.parseFloat(i.textEditor.style.fontSize); i.textEditor.clientWidth >= Number.parseInt(i.textEditor.style.maxWidth) && a > 0.9; ) a -= 0.1, i.textEditor.style.fontSize = Math.max(a, 0.9) + "em";
    })), this.textEditor.addEventListener("keyup", (function(a) {
      a.cancelBubble = !0;
    })), this.textEditor.addEventListener("paste", (function(a) {
      if (a.clipboardData) {
        var n = a.clipboardData.getData("text"), o = window.getSelection();
        if (!o.rangeCount) return !1;
        o.deleteFromDocument(), o.getRangeAt(0).insertNode(document.createTextNode(n)), a.preventDefault();
      }
    })), this.textEditDiv.addEventListener("pointerup", (function() {
      i.textEditDivClicked(i.textEditor.innerText);
    })), this.textEditDiv.appendChild(this.textEditor), this.overlayContainer.appendChild(this.textEditDiv), this.hideVisual(), this.textEditor.focus(), document.execCommand("selectAll");
  }, t.prototype.positionTextEditor = function() {
    if (this.state === "edit") if (this.textEditor === void 0) this.showTextEditor();
    else if (this.globalSettings.wrapText) this.textEditor.style.left = this.left + this.padding + "px", this.textEditor.style.top = this.top + this.padding + "px", this.textEditor.style.width = this.width - 2 * this.padding + "px", this.textEditor.style.height = this.height - 2 * this.padding + "px", this.textEditor.style.maxHeight = this.textEditor.style.height, this.textEditor.style.whiteSpace = "wrap";
    else {
      this.textElement.style.display = "";
      var i = this.getTextScale(), a = this.rotatePoint({ x: this.left + this.width / 2, y: this.top + this.height / 2 }), n = this.textElement.getBBox(), o = { x: n.width * i, y: n.height * i };
      a.x -= o.x / 2, a.y -= o.y / 2, this.textEditor.style.top = a.y + "px", this.textEditor.style.left = a.x + "px", this.textEditor.style.maxWidth = this.overlayContainer.offsetWidth - a.x + "px", this.textEditor.style.fontSize = Math.max(16 * i, 12) + "px", this.textElement.style.display = "none";
    }
  }, t.prototype.textEditDivClicked = function(i) {
    this.text = i.trim(), this.overlayContainer.innerHTML = "", this.renderText(), this.showVisual(), this._suppressMarkerCreateEvent && (this._suppressMarkerCreateEvent = !1, this.onMarkerCreated && this.onMarkerCreated(this)), this.stateChanged();
  }, t.prototype.select = function() {
    e.prototype.select.call(this), this.state === "edit" && this.textEditDivClicked(this.textEditor.innerText);
  }, t.prototype.deselect = function() {
    this.state === "edit" && this.textEditDivClicked(this.textEditor.innerText), e.prototype.deselect.call(this);
  }, t.prototype.dblClick = function(i, a) {
    e.prototype.dblClick.call(this, i, a), this.showTextEditor();
  }, t.prototype.setColor = function(i) {
    this.textElement && z.setAttributes(this.textElement, [["fill", i]]), this.color = i, this.textEditor && (this.textEditor.style.color = this.color), this.colorChanged(i);
  }, t.prototype.setFont = function(i) {
    this.textElement && z.setAttributes(this.textElement, [["font-family", i]]), this.fontFamily = i, this.textEditor && (this.textEditor.style.fontFamily = this.fontFamily), this.renderText(), this.stateChanged();
  }, t.prototype.hideVisual = function() {
    this.textElement.style.display = "none", this.hideControlBox();
  }, t.prototype.showVisual = function() {
    this.state === "edit" && (this._state = "select"), this.textElement.style.display = "", this.showControlBox();
  }, Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.colorPanel, this.fontFamilyPanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = Object.assign({ color: this.color, fontFamily: this.fontFamily, padding: this.padding, text: this.text, wrapText: this.globalSettings.wrapText }, e.prototype.getState.call(this));
    return i.typeName = t.typeName, i;
  }, t.prototype.restoreState = function(i) {
    var a = i;
    this.color = a.color, this.fontFamily = a.fontFamily, this.padding = a.padding, this.text = a.text, this.createVisual(), e.prototype.restoreState.call(this, i), this.setSize(), this.globalSettings.wrapText && this.renderText();
  }, t.prototype.scale = function(i, a) {
    e.prototype.scale.call(this, i, a), this.setSize(), this.sizeText(), this.positionTextEditor();
  }, t.typeName = "TextMarker", t.title = "Text marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M9.6 14L12 7.7l2.4 6.3M11 5L5.5 19h2.2l1.1-3H15l1.1 3h2.2L13 5h-2z"/></svg>', t;
})($t), et = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.color = "transparent", o.lineWidth = 3, o.drawing = !1, o.pixelRatio = 1, o.color = n.defaultColor, o.lineWidth = n.defaultStrokeWidth, o.pixelRatio = n.freehandPixelRatio, o.setColor = o.setColor.bind(o), o.addCanvas = o.addCanvas.bind(o), o.finishCreation = o.finishCreation.bind(o), o.setLineWidth = o.setLineWidth.bind(o), o.colorPanel = new xe("Color", n.defaultColorSet, n.defaultColor), o.colorPanel.onColorChanged = o.setColor, o.lineWidthPanel = new wt("Line width", n.defaultStrokeWidths, n.defaultStrokeWidth), o.lineWidthPanel.onWidthChanged = o.setLineWidth, o;
  }
  return te(t, e), t.prototype.ownsTarget = function(i) {
    return !(!e.prototype.ownsTarget.call(this, i) && i !== this.visual && i !== this.drawingImage);
  }, t.prototype.createVisual = function() {
    this.visual = z.createGroup(), this.drawingImage = z.createImage(), this.visual.appendChild(this.drawingImage);
    var i = z.createTransform();
    this.visual.transform.baseVal.appendItem(i), this.addMarkerVisualToContainer(this.visual);
  }, t.prototype.pointerDown = function(i, a) {
    this.state === "new" && (this.addCanvas(), this.createVisual(), this._state = "creating"), this.state === "creating" ? (this.canvasContext.strokeStyle = this.color, this.canvasContext.lineWidth = this.lineWidth, this.canvasContext.beginPath(), this.canvasContext.moveTo(i.x, i.y), this.drawing = !0) : e.prototype.pointerDown.call(this, i, a);
  }, t.prototype.manipulate = function(i) {
    this.state === "creating" ? this.drawing && (this.canvasContext.lineTo(i.x, i.y), this.canvasContext.stroke()) : e.prototype.manipulate.call(this, i);
  }, t.prototype.resize = function(i) {
    e.prototype.resize.call(this, i), z.setAttributes(this.visual, [["width", this.width.toString()], ["height", this.height.toString()]]), z.setAttributes(this.drawingImage, [["width", this.width.toString()], ["height", this.height.toString()]]);
  }, t.prototype.pointerUp = function(i) {
    this._state === "creating" ? this.drawing && (this.canvasContext.closePath(), this.drawing = !1, this.globalSettings.newFreehandMarkerOnPointerUp && this.finishCreation()) : e.prototype.pointerUp.call(this, i);
  }, t.prototype.addCanvas = function() {
    this.overlayContainer.innerHTML = "", this.canvasElement = document.createElement("canvas"), this.canvasElement.width = this.overlayContainer.clientWidth * this.pixelRatio, this.canvasElement.height = this.overlayContainer.clientHeight * this.pixelRatio, this.canvasContext = this.canvasElement.getContext("2d"), this.canvasContext.scale(this.pixelRatio, this.pixelRatio), this.overlayContainer.appendChild(this.canvasElement);
  }, t.prototype.select = function() {
    this.state === "creating" && this.finishCreation(), e.prototype.select.call(this);
  }, t.prototype.deselect = function() {
    this.state === "creating" && this.finishCreation(), e.prototype.deselect.call(this);
  }, t.prototype.finishCreation = function() {
    for (var i = this.canvasContext.getImageData(0, 0, this.canvasElement.width, this.canvasElement.height), a = [this.canvasElement.width + 1, this.canvasElement.height + 1, -1, -1], n = a[0], o = a[1], s = a[2], r = a[3], l = !1, p = 0; p < this.canvasElement.height; p++) for (var c = 0; c < this.canvasElement.width; c++)
      i.data[p * this.canvasElement.width * 4 + 4 * c + 3] > 0 && (l = !0, p < o && (o = p), c < n && (n = c), p > r && (r = p), c > s && (s = c));
    if (l) {
      this.left = n / this.pixelRatio, this.top = o / this.pixelRatio, this.width = (s - n) / this.pixelRatio, this.height = (r - o) / this.pixelRatio;
      var d = document.createElement("canvas");
      d.width = s - n, d.height = r - o, d.getContext("2d").putImageData(this.canvasContext.getImageData(n, o, s - n, r - o), 0, 0), this.drawingImgUrl = d.toDataURL("image/png"), this.setDrawingImage(), this._state = "select", this.onMarkerCreated && this.onMarkerCreated(this);
    }
    this.overlayContainer.innerHTML = "";
  }, t.prototype.setDrawingImage = function() {
    z.setAttributes(this.drawingImage, [["width", this.width.toString()], ["height", this.height.toString()]]), z.setAttributes(this.drawingImage, [["href", this.drawingImgUrl]]), this.moveVisual({ x: this.left, y: this.top });
  }, t.prototype.setColor = function(i) {
    this.color = i, this.colorChanged(i);
  }, t.prototype.setLineWidth = function(i) {
    this.lineWidth = i;
  }, Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return this.state === "new" || this.state === "creating" ? [this.colorPanel, this.lineWidthPanel] : [];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = Object.assign({ drawingImgUrl: this.drawingImgUrl }, e.prototype.getState.call(this));
    return i.typeName = t.typeName, i;
  }, t.prototype.restoreState = function(i) {
    this.createVisual(), e.prototype.restoreState.call(this, i), this.drawingImgUrl = i.drawingImgUrl, this.setDrawingImage();
  }, t.prototype.scale = function(i, a) {
    e.prototype.scale.call(this, i, a), this.setDrawingImage();
  }, t.typeName = "FreehandMarker", t.title = "Freehand marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M9.75 20.85c1.78-.7 1.39-2.63.49-3.85-.89-1.25-2.12-2.11-3.36-2.94A9.817 9.817 0 014.54 12c-.28-.33-.85-.94-.27-1.06.59-.12 1.61.46 2.13.68.91.38 1.81.82 2.65 1.34l1.01-1.7C8.5 10.23 6.5 9.32 4.64 9.05c-1.06-.16-2.18.06-2.54 1.21-.32.99.19 1.99.77 2.77 1.37 1.83 3.5 2.71 5.09 4.29.34.33.75.72.95 1.18.21.44.16.47-.31.47-1.24 0-2.79-.97-3.8-1.61l-1.01 1.7c1.53.94 4.09 2.41 5.96 1.79m11.09-15.6c.22-.22.22-.58 0-.79l-1.3-1.3a.562.562 0 00-.78 0l-1.02 1.02 2.08 2.08M11 10.92V13h2.08l6.15-6.15-2.08-2.08L11 10.92z"/></svg>', t;
})($t), ar = (function(e) {
  function t(i, a, n, o) {
    var s = e.call(this, i, n || '<svg viewBox="0 0 24 24"><path d="M8 14v4l-6-6 6-6v4h8V6l6 6-6 6v-4H8z"/></svg>', o || "arrow-type-panel") || this;
    return s.typeBoxes = [], s.currentType = a, s.setCurrentType = s.setCurrentType.bind(s), s;
  }
  return te(t, e), t.prototype.getUi = function() {
    var i = this, a = document.createElement("div");
    a.style.display = "flex", a.style.overflow = "hidden", a.style.flexGrow = "2";
    for (var n = function(r) {
      var l = "both";
      switch (r) {
        case 0:
          l = "both";
          break;
        case 1:
          l = "start";
          break;
        case 2:
          l = "end";
          break;
        case 3:
          l = "none";
      }
      var p = document.createElement("div");
      if (p.style.display = "flex", p.style.flexGrow = "2", p.style.alignItems = "center", p.style.justifyContent = "space-between", p.style.padding = "5px", p.style.borderWidth = "2px", p.style.borderStyle = "solid", p.style.borderColor = l === o.currentType ? o.uiStyleSettings.toolboxAccentColor : "transparent", p.addEventListener("click", (function() {
        i.setCurrentType(l, p);
      })), a.appendChild(p), l === "both" || l === "start") {
        var c = document.createElement("div");
        c.style.display = "flex", c.style.alignItems = "center", c.style.minHeight = "20px", c.innerHTML = `<svg viewBox="0 0 10 10" width="10" height="10" xmlns="http://www.w3.org/2000/svg">
          <polygon points="0,5 10,0 10,10" fill="` + (o.uiStyleSettings !== void 0 ? o.uiStyleSettings.toolboxColor : "#eeeeee") + `" />
        </svg>`, c.style.marginLeft = "5px", p.appendChild(c);
      }
      var d = document.createElement("div");
      d.style.display = "flex", d.style.alignItems = "center", d.style.minHeight = "20px", d.style.flexGrow = "2";
      var h = document.createElement("hr");
      if (h.style.minWidth = "20px", h.style.border = "0px", h.style.borderTop = "3px solid " + (o.uiStyleSettings !== void 0 ? o.uiStyleSettings.toolboxColor : "#eeeeee"), h.style.flexGrow = "2", d.appendChild(h), p.appendChild(d), l === "both" || l === "end") {
        var u = document.createElement("div");
        u.style.display = "flex", u.style.alignItems = "center", u.style.minHeight = "20px", u.innerHTML = `<svg viewBox="0 0 10 10" width="10" height="10" xmlns="http://www.w3.org/2000/svg">
          <polygon points="0,0 10,5 0,10" fill="` + (o.uiStyleSettings !== void 0 ? o.uiStyleSettings.toolboxColor : "#eeeeee") + `" />
        </svg>`, u.style.marginRight = "5px", p.appendChild(u);
      }
      o.typeBoxes.push(p);
    }, o = this, s = 0; s < 4; s++) n(s);
    return a;
  }, t.prototype.setCurrentType = function(i, a) {
    var n = this;
    this.currentType = i, this.typeBoxes.forEach((function(o) {
      o.style.borderColor = o === a ? n.uiStyleSettings !== void 0 ? n.uiStyleSettings.toolboxAccentColor : "#3080c3" : "transparent";
    })), this.onArrowTypeChanged && this.onArrowTypeChanged(this.currentType);
  }, t;
})(St), Bt = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.arrowType = "end", o.arrowBaseHeight = 10, o.arrowBaseWidth = 10, o.getArrowPoints = o.getArrowPoints.bind(o), o.setArrowType = o.setArrowType.bind(o), o.arrowTypePanel = new ar("Arrow type", "end"), o.arrowTypePanel.onArrowTypeChanged = o.setArrowType, o;
  }
  return te(t, e), t.prototype.ownsTarget = function(i) {
    return !(!e.prototype.ownsTarget.call(this, i) && i !== this.arrow1 && i !== this.arrow2);
  }, t.prototype.getArrowPoints = function(i, a) {
    var n = this.arrowBaseWidth + 2 * this.strokeWidth, o = this.arrowBaseHeight + 2 * this.strokeWidth;
    return i - n / 2 + "," + (a + o / 2) + " " + i + "," + (a - o / 2) + " " + (i + n / 2) + "," + (a + o / 2);
  }, t.prototype.createTips = function() {
    this.arrow1 = z.createPolygon(this.getArrowPoints(this.x1, this.y1), [["fill", this.strokeColor]]), this.arrow1.transform.baseVal.appendItem(z.createTransform()), this.visual.appendChild(this.arrow1), this.arrow2 = z.createPolygon(this.getArrowPoints(this.x2, this.y2), [["fill", this.strokeColor]]), this.arrow2.transform.baseVal.appendItem(z.createTransform()), this.visual.appendChild(this.arrow2);
  }, t.prototype.pointerDown = function(i, a) {
    e.prototype.pointerDown.call(this, i, a), this.state === "creating" && this.createTips();
  }, t.prototype.adjustVisual = function() {
    if (e.prototype.adjustVisual.call(this), this.arrow1 && this.arrow2) {
      this.arrow1.style.display = this.arrowType === "both" || this.arrowType === "start" ? "" : "none", this.arrow2.style.display = this.arrowType === "both" || this.arrowType === "end" ? "" : "none", z.setAttributes(this.arrow1, [["points", this.getArrowPoints(this.x1, this.y1)], ["fill", this.strokeColor]]), z.setAttributes(this.arrow2, [["points", this.getArrowPoints(this.x2, this.y2)], ["fill", this.strokeColor]]);
      var i = 0;
      Math.abs(this.x1 - this.x2) > 0.1 && (i = 180 * Math.atan((this.y2 - this.y1) / (this.x2 - this.x1)) / Math.PI + 90 * Math.sign(this.x1 - this.x2));
      var a = this.arrow1.transform.baseVal.getItem(0);
      a.setRotate(i, this.x1, this.y1), this.arrow1.transform.baseVal.replaceItem(a, 0);
      var n = this.arrow2.transform.baseVal.getItem(0);
      n.setRotate(i + 180, this.x2, this.y2), this.arrow2.transform.baseVal.replaceItem(n, 0);
    }
  }, t.prototype.setArrowType = function(i) {
    this.arrowType = i, this.adjustVisual(), this.stateChanged();
  }, Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.strokePanel, this.strokeWidthPanel, this.strokeStylePanel, this.arrowTypePanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = Object.assign({ arrowType: this.arrowType }, e.prototype.getState.call(this));
    return i.typeName = t.typeName, i;
  }, t.prototype.restoreState = function(i) {
    e.prototype.restoreState.call(this, i);
    var a = i;
    this.arrowType = a.arrowType, this.createTips(), this.adjustVisual();
  }, t.typeName = "ArrowMarker", t.title = "Arrow marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 7 15.59V9H5v10h10v-2H8.41L19 6.41z"/></svg>', t;
})(Gt), bi = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.fillColor = n.defaultFillColor, o.strokeWidth = 0, o.fillPanel = new xe("Color", n.defaultColorSet, n.defaultFillColor), o.fillPanel.onColorChanged = o.setFillColor, o;
  }
  return te(t, e), Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.fillPanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = e.prototype.getState.call(this);
    return i.typeName = t.typeName, i;
  }, t.typeName = "CoverMarker", t.title = "Cover marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M4 6v13h16V6H4z"/></svg>', t;
})(no), ro = (function(e) {
  function t(i, a, n, o, s) {
    var r = e.call(this, i, o || '<svg viewBox="0 0 24 24"><path d="M17.66 8L12 2.35 6.34 8A8.02 8.02 0 004 13.64c0 2 .78 4.11 2.34 5.67a7.99 7.99 0 0011.32 0c1.56-1.56 2.34-3.67 2.34-5.67S19.22 9.56 17.66 8M6 14c0-2 .62-3.27 1.76-4.4L12 5.27l4.24 4.38C17.38 10.77 18 12 18 14H6z"/></svg>', s || "opacity-panel") || this;
    return r.opacities = [], r.opacityBoxes = [], r.opacities = a, r.currentOpacity = n, r.setCurrentOpacity = r.setCurrentOpacity.bind(r), r;
  }
  return te(t, e), t.prototype.getUi = function() {
    var i = this, a = document.createElement("div");
    return a.style.display = "flex", a.style.overflow = "hidden", a.style.flexGrow = "2", a.style.justifyContent = "space-between", this.opacities.forEach((function(n) {
      var o = document.createElement("div");
      o.style.display = "flex", o.style.alignItems = "center", o.style.justifyContent = "center", o.style.padding = "5px", o.style.borderWidth = "2px", o.style.borderStyle = "solid", o.style.borderColor = n === i.currentOpacity ? i.uiStyleSettings.toolboxAccentColor : "transparent", o.addEventListener("click", (function() {
        i.setCurrentOpacity(n, o);
      })), a.appendChild(o);
      var s = document.createElement("div");
      s.innerText = 100 * n + "%", o.appendChild(s), i.opacityBoxes.push(o);
    })), a;
  }, t.prototype.setCurrentOpacity = function(i, a) {
    var n = this;
    this.currentOpacity = i, this.opacityBoxes.forEach((function(o) {
      o.style.borderColor = o === a ? n.uiStyleSettings.toolboxAccentColor : "transparent";
    })), this.onOpacityChanged && this.onOpacityChanged(this.currentOpacity);
  }, t;
})(St), Nt = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.setOpacity = o.setOpacity.bind(o), o.fillColor = n.defaultHighlightColor, o.strokeWidth = 0, o.opacity = n.defaultHighlightOpacity, o.fillPanel = new xe("Color", n.defaultColorSet, o.fillColor), o.fillPanel.onColorChanged = o.setFillColor, o.opacityPanel = new ro("Opacity", n.defaultOpacitySteps, o.opacity), o.opacityPanel.onOpacityChanged = o.setOpacity, o;
  }
  return te(t, e), t.prototype.setOpacity = function(i) {
    this.opacity = i, this.visual && z.setAttributes(this.visual, [["opacity", this.opacity.toString()]]), this.stateChanged();
  }, Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.fillPanel, this.opacityPanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = e.prototype.getState.call(this);
    return i.typeName = t.typeName, i;
  }, t.typeName = "HighlightMarker", t.title = "Highlight marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M18.5 1.15c-.53 0-1.04.19-1.43.58l-5.81 5.82 5.65 5.65 5.82-5.81c.77-.78.77-2.04 0-2.83l-2.84-2.83c-.39-.39-.89-.58-1.39-.58M10.3 8.5l-5.96 5.96c-.78.78-.78 2.04.02 2.85C3.14 18.54 1.9 19.77.67 21h5.66l.86-.86c.78.76 2.03.75 2.81-.02l5.95-5.96"/></svg>', t;
})(bi), or = '<svg viewBox="0 0 24 24"><path d="M9.62 12L12 5.67 14.37 12M11 3L5.5 17h2.25l1.12-3h6.25l1.13 3h2.25L13 3h-2z"/></svg>', lo = '<svg viewBox="0 0 24 24"><path d="M19 11.5s-2 2.17-2 3.5a2 2 0 002 2 2 2 0 002-2c0-1.33-2-3.5-2-3.5M5.21 10L10 5.21 14.79 10m1.77-1.06L7.62 0 6.21 1.41l2.38 2.38-5.15 5.15c-.59.56-.59 1.53 0 2.12l5.5 5.5c.29.29.68.44 1.06.44s.77-.15 1.06-.44l5.5-5.5c.59-.59.59-1.56 0-2.12z"/></svg>', yi = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.bgColor = "transparent", o.tipPosition = { x: 0, y: 0 }, o.tipBase1Position = { x: 0, y: 0 }, o.tipBase2Position = { x: 0, y: 0 }, o.tipMoving = !1, o.color = n.defaultStrokeColor, o.bgColor = n.defaultFillColor, o.fontFamily = n.defaultFontFamily, o.defaultSize = { x: 100, y: 30 }, o.setBgColor = o.setBgColor.bind(o), o.getTipPoints = o.getTipPoints.bind(o), o.positionTip = o.positionTip.bind(o), o.setTipPoints = o.setTipPoints.bind(o), o.colorPanel = new xe("Text color", n.defaultColorSet, o.color, or, "text-color-panel"), o.colorPanel.onColorChanged = o.setColor, o.bgColorPanel = new xe("Fill color", n.defaultColorSet, o.bgColor, lo, "fill-color-panel"), o.bgColorPanel.onColorChanged = o.setBgColor, o.fontFamilyPanel = new ea("Font", n.defaultFontFamilies, n.defaultFontFamily), o.fontFamilyPanel.onFontChanged = o.setFont, o.tipGrip = new Ji(), o.tipGrip.visual.transform.baseVal.appendItem(z.createTransform()), o.controlBox.appendChild(o.tipGrip.visual), o;
  }
  return te(t, e), t.prototype.ownsTarget = function(i) {
    return e.prototype.ownsTarget.call(this, i) || this.tipGrip.ownsTarget(i) || this.tip === i;
  }, t.prototype.createTip = function() {
    z.setAttributes(this.bgRectangle, [["fill", this.bgColor], ["rx", "10px"]]), this.tip = z.createPolygon(this.getTipPoints(), [["fill", this.bgColor]]), this.visual.appendChild(this.tip);
  }, t.prototype.pointerDown = function(i, a) {
    this.state === "new" && e.prototype.pointerDown.call(this, i, a), this.state === "creating" ? this.createTip() : this.tipGrip.ownsTarget(a) ? (this.manipulationStartLeft = this.left, this.manipulationStartTop = this.top, this.tipMoving = !0) : e.prototype.pointerDown.call(this, i, a);
  }, t.prototype.pointerUp = function(i) {
    if (this.tipMoving) this.tipMoving = !1, this.isMoved = !0, e.prototype.pointerUp.call(this, i);
    else {
      var a = this.state === "creating";
      e.prototype.pointerUp.call(this, i), this.setTipPoints(a), this.positionTip();
    }
  }, t.prototype.manipulate = function(i) {
    if (this.tipMoving) {
      var a = this.unrotatePoint(i);
      this.tipPosition = { x: a.x - this.manipulationStartLeft, y: a.y - this.manipulationStartTop }, this.positionTip();
    } else e.prototype.manipulate.call(this, i);
  }, t.prototype.setBgColor = function(i) {
    this.bgRectangle && this.tip && (z.setAttributes(this.bgRectangle, [["fill", i]]), z.setAttributes(this.tip, [["fill", i]])), this.bgColor = i, this.fillColorChanged(i);
  }, t.prototype.getTipPoints = function() {
    return this.setTipPoints(this.state === "creating"), this.tipBase1Position.x + "," + this.tipBase1Position.y + " " + this.tipBase2Position.x + "," + this.tipBase2Position.y + " " + this.tipPosition.x + "," + this.tipPosition.y;
  }, t.prototype.setTipPoints = function(i) {
    i === void 0 && (i = !1);
    var a = Math.min(this.height / 2, 15), n = this.height / 5;
    i && (this.tipPosition = { x: a + n / 2, y: this.height + 20 });
    var o = Math.atan(this.height / 2 / (this.width / 2));
    this.tipPosition.x < this.width / 2 && this.tipPosition.y < this.height / 2 ? o < Math.atan((this.height / 2 - this.tipPosition.y) / (this.width / 2 - this.tipPosition.x)) ? (n = this.width / 5, a = Math.min(this.width / 2, 15), this.tipBase1Position = { x: a, y: 0 }, this.tipBase2Position = { x: a + n, y: 0 }) : (this.tipBase1Position = { x: 0, y: a }, this.tipBase2Position = { x: 0, y: a + n }) : this.tipPosition.x >= this.width / 2 && this.tipPosition.y < this.height / 2 ? o < Math.atan((this.height / 2 - this.tipPosition.y) / (this.tipPosition.x - this.width / 2)) ? (n = this.width / 5, a = Math.min(this.width / 2, 15), this.tipBase1Position = { x: this.width - a - n, y: 0 }, this.tipBase2Position = { x: this.width - a, y: 0 }) : (this.tipBase1Position = { x: this.width, y: a }, this.tipBase2Position = { x: this.width, y: a + n }) : this.tipPosition.x >= this.width / 2 && this.tipPosition.y >= this.height / 2 ? o < Math.atan((this.tipPosition.y - this.height / 2) / (this.tipPosition.x - this.width / 2)) ? (n = this.width / 5, a = Math.min(this.width / 2, 15), this.tipBase1Position = { x: this.width - a - n, y: this.height }, this.tipBase2Position = { x: this.width - a, y: this.height }) : (this.tipBase1Position = { x: this.width, y: this.height - a - n }, this.tipBase2Position = { x: this.width, y: this.height - a }) : o < Math.atan((this.tipPosition.y - this.height / 2) / (this.width / 2 - this.tipPosition.x)) ? (n = this.width / 5, a = Math.min(this.width / 2, 15), this.tipBase1Position = { x: a, y: this.height }, this.tipBase2Position = { x: a + n, y: this.height }) : (this.tipBase1Position = { x: 0, y: this.height - a }, this.tipBase2Position = { x: 0, y: this.height - a - n });
  }, t.prototype.resize = function(i) {
    e.prototype.resize.call(this, i), this.positionTip();
  }, t.prototype.positionTip = function() {
    z.setAttributes(this.tip, [["points", this.getTipPoints()]]);
    var i = this.tipGrip.visual.transform.baseVal.getItem(0);
    i.setTranslate(this.tipPosition.x, this.tipPosition.y), this.tipGrip.visual.transform.baseVal.replaceItem(i, 0);
  }, Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.colorPanel, this.bgColorPanel, this.fontFamilyPanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.select = function() {
    this.positionTip(), e.prototype.select.call(this);
  }, t.prototype.getState = function() {
    var i = Object.assign({ bgColor: this.bgColor, tipPosition: this.tipPosition }, e.prototype.getState.call(this));
    return i.typeName = t.typeName, i;
  }, t.prototype.restoreState = function(i) {
    var a = i;
    this.bgColor = a.bgColor, this.tipPosition = a.tipPosition, e.prototype.restoreState.call(this, i), this.createTip(), this.setTipPoints();
  }, t.prototype.scale = function(i, a) {
    e.prototype.scale.call(this, i, a), this.tipPosition = { x: this.tipPosition.x * i, y: this.tipPosition.y * a }, this.positionTip();
  }, t.typeName = "CalloutMarker", t.title = "Callout marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M4 2h16a2 2 0 012 2v12a2 2 0 01-2 2h-4l-4 4-4-4H4a2 2 0 01-2-2V4a2 2 0 012-2m0 2v12h4.83L12 19.17 15.17 16H20V4H4m2 3h12v2H6V7m0 4h10v2H6v-2z"/></svg>', t;
})(ot), Ut = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.fillColor = "transparent", o.strokeColor = "transparent", o.strokeWidth = 0, o.strokeDasharray = "", o.opacity = 1, o.strokeColor = n.defaultColor, o.strokeWidth = n.defaultStrokeWidth, o.strokeDasharray = n.defaultStrokeDasharray, o.fillColor = n.defaultFillColor, o.setStrokeColor = o.setStrokeColor.bind(o), o.setFillColor = o.setFillColor.bind(o), o.setStrokeWidth = o.setStrokeWidth.bind(o), o.setStrokeDasharray = o.setStrokeDasharray.bind(o), o.setOpacity = o.setOpacity.bind(o), o.createVisual = o.createVisual.bind(o), o.strokePanel = new xe("Line color", fi(n.defaultColorSet, ["transparent"]), n.defaultColor, void 0, "stroke-color-panel"), o.strokePanel.onColorChanged = o.setStrokeColor, o.fillPanel = new xe("Fill color", fi(n.defaultColorSet, ["transparent"]), o.fillColor, lo, "fill-color-panel"), o.fillPanel.onColorChanged = o.setFillColor, o.strokeWidthPanel = new wt("Line width", n.defaultStrokeWidths, n.defaultStrokeWidth), o.strokeWidthPanel.onWidthChanged = o.setStrokeWidth, o.strokeStylePanel = new qt("Line style", n.defaultStrokeDasharrays, n.defaultStrokeDasharray), o.strokeStylePanel.onStyleChanged = o.setStrokeDasharray, o.opacityPanel = new ro("Opacity", n.defaultOpacitySteps, o.opacity), o.opacityPanel.onOpacityChanged = o.setOpacity, o;
  }
  return te(t, e), t.prototype.ownsTarget = function(i) {
    return !(!e.prototype.ownsTarget.call(this, i) && i !== this.visual);
  }, t.prototype.createVisual = function() {
    this.visual = z.createEllipse(this.width / 2, this.height / 2, [["fill", this.fillColor], ["stroke", this.strokeColor], ["stroke-width", this.strokeWidth.toString()], ["stroke-dasharray", this.strokeDasharray], ["opacity", this.opacity.toString()]]), this.addMarkerVisualToContainer(this.visual);
  }, t.prototype.pointerDown = function(i, a) {
    e.prototype.pointerDown.call(this, i, a), this.state === "new" && (this.createVisual(), this.moveVisual(i), this._state = "creating");
  }, t.prototype.manipulate = function(i) {
    e.prototype.manipulate.call(this, i);
  }, t.prototype.resize = function(i) {
    e.prototype.resize.call(this, i), this.setSize();
  }, t.prototype.setSize = function() {
    e.prototype.setSize.call(this), z.setAttributes(this.visual, [["cx", (this.width / 2).toString()], ["cy", (this.height / 2).toString()], ["rx", (this.width / 2).toString()], ["ry", (this.height / 2).toString()]]);
  }, t.prototype.pointerUp = function(i) {
    e.prototype.pointerUp.call(this, i), this.setSize();
  }, t.prototype.setStrokeColor = function(i) {
    this.strokeColor = i, this.visual && z.setAttributes(this.visual, [["stroke", this.strokeColor]]), this.colorChanged(i), this.stateChanged();
  }, t.prototype.setFillColor = function(i) {
    this.fillColor = i, this.visual && z.setAttributes(this.visual, [["fill", this.fillColor]]), this.fillColorChanged(i), this.stateChanged();
  }, t.prototype.setStrokeWidth = function(i) {
    this.strokeWidth = i, this.visual && z.setAttributes(this.visual, [["stroke-width", this.strokeWidth.toString()]]), this.stateChanged();
  }, t.prototype.setStrokeDasharray = function(i) {
    this.strokeDasharray = i, this.visual && z.setAttributes(this.visual, [["stroke-dasharray", this.strokeDasharray]]), this.stateChanged();
  }, t.prototype.setOpacity = function(i) {
    this.opacity = i, this.visual && z.setAttributes(this.visual, [["opacity", this.opacity.toString()]]), this.stateChanged();
  }, Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.strokePanel, this.fillPanel, this.strokeWidthPanel, this.strokeStylePanel, this.opacityPanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = Object.assign({ fillColor: this.fillColor, strokeColor: this.strokeColor, strokeWidth: this.strokeWidth, strokeDasharray: this.strokeDasharray, opacity: this.opacity }, e.prototype.getState.call(this));
    return i.typeName = t.typeName, i;
  }, t.prototype.restoreState = function(i) {
    var a = i;
    this.fillColor = a.fillColor, this.strokeColor = a.strokeColor, this.strokeWidth = a.strokeWidth, this.strokeDasharray = a.strokeDasharray, this.opacity = a.opacity, this.createVisual(), e.prototype.restoreState.call(this, i), this.setSize();
  }, t.prototype.scale = function(i, a) {
    e.prototype.scale.call(this, i, a), this.setSize();
  }, t.typeName = "EllipseMarker", t.title = "Ellipse marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M12 4C6.5 4 2 7.58 2 12s4.5 8 10 8 10-3.58 10-8-4.5-8-10-8z"/></svg>', t;
})($t), Ui = (function(e) {
  function t(i, a, n) {
    return e.call(this, i, a, n) || this;
  }
  return te(t, e), Object.defineProperty(t.prototype, "tipLength", { get: function() {
    return 10 + 3 * this.strokeWidth;
  }, enumerable: !1, configurable: !0 }), t.prototype.ownsTarget = function(i) {
    return !(!e.prototype.ownsTarget.call(this, i) && i !== this.tip1 && i !== this.tip2);
  }, t.prototype.createTips = function() {
    this.tip1 = z.createLine(this.x1 - this.tipLength / 2, this.y1, this.x1 + this.tipLength / 2, this.y1, [["stroke", this.strokeColor], ["stroke-width", this.strokeWidth.toString()]]), this.tip1.transform.baseVal.appendItem(z.createTransform()), this.visual.appendChild(this.tip1), this.tip2 = z.createLine(this.x2 - this.tipLength / 2, this.y2, this.x2 + this.tipLength / 2, this.y2, [["stroke", this.strokeColor], ["stroke-width", this.strokeWidth.toString()]]), this.tip2.transform.baseVal.appendItem(z.createTransform()), this.visual.appendChild(this.tip2);
  }, t.prototype.pointerDown = function(i, a) {
    e.prototype.pointerDown.call(this, i, a), this.state === "creating" && this.createTips();
  }, t.prototype.adjustVisual = function() {
    if (e.prototype.adjustVisual.call(this), this.tip1 && this.tip2 && (z.setAttributes(this.tip1, [["x1", (this.x1 - this.tipLength / 2).toString()], ["y1", this.y1.toString()], ["x2", (this.x1 + this.tipLength / 2).toString()], ["y2", this.y1.toString()], ["stroke", this.strokeColor], ["stroke-width", this.strokeWidth.toString()]]), z.setAttributes(this.tip2, [["x1", (this.x2 - this.tipLength / 2).toString()], ["y1", this.y2.toString()], ["x2", (this.x2 + this.tipLength / 2).toString()], ["y2", this.y2.toString()], ["stroke", this.strokeColor], ["stroke-width", this.strokeWidth.toString()]]), Math.abs(this.x1 - this.x2) > 0.1)) {
      var i = 180 * Math.atan((this.y2 - this.y1) / (this.x2 - this.x1)) / Math.PI + 90 * Math.sign(this.x1 - this.x2), a = this.tip1.transform.baseVal.getItem(0);
      a.setRotate(i, this.x1, this.y1), this.tip1.transform.baseVal.replaceItem(a, 0);
      var n = this.tip2.transform.baseVal.getItem(0);
      n.setRotate(i + 180, this.x2, this.y2), this.tip2.transform.baseVal.replaceItem(n, 0);
    }
  }, Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.strokePanel, this.strokeWidthPanel, this.strokeStylePanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = e.prototype.getState.call(this);
    return i.typeName = t.typeName, i;
  }, t.prototype.restoreState = function(i) {
    e.prototype.restoreState.call(this, i), this.createTips(), this.adjustVisual();
  }, t.typeName = "MeasurementMarker", t.title = "Measurement marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M1.39 18.36l1.77-1.76L4.58 18l1.06-1.05-1.42-1.41 1.42-1.42 2.47 2.48 1.06-1.06-2.47-2.48 1.41-1.41 1.42 1.41L10.59 12l-1.42-1.41 1.42-1.42 2.47 2.48 1.06-1.06-2.47-2.48 1.41-1.41 1.41 1.41 1.07-1.06-1.42-1.41 1.42-1.42L18 6.7l1.07-1.06-2.47-2.48 1.76-1.77 4.25 4.25L5.64 22.61l-4.25-4.25z"/></svg>', t;
})(Gt), Wi = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.strokePanel.colors = n.defaultColorSet, o.fillColor = "transparent", o;
  }
  return te(t, e), Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.strokePanel, this.strokeWidthPanel, this.strokeStylePanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = e.prototype.getState.call(this);
    return i.typeName = t.typeName, i;
  }, t.typeName = "EllipseFrameMarker", t.title = "Ellipse frame marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M12 6c4.41 0 8 2.69 8 6s-3.59 6-8 6-8-2.69-8-6 3.59-6 8-6m0-2C6.5 4 2 7.58 2 12s4.5 8 10 8 10-3.58 10-8-4.5-8-10-8z"/></svg>', t;
})(Ut), zm = (function() {
  function e() {
    this.undoStack = [], this.redoStack = [];
  }
  return Object.defineProperty(e.prototype, "isUndoPossible", { get: function() {
    return this.undoStack.length > 0;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "isRedoPossible", { get: function() {
    return this.redoStack.length > 0;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "undoStepCount", { get: function() {
    return this.undoStack.length;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "redoStepCount", { get: function() {
    return this.redoStack.length;
  }, enumerable: !1, configurable: !0 }), e.prototype.addUndoStep = function(t) {
    this.undoStack.length !== 0 && JSON.stringify(this.undoStack[this.undoStack.length - 1]) === JSON.stringify(t) || (this.undoStack.push(t), JSON.stringify(this.lastRedoStep) !== JSON.stringify(t) && this.redoStack.splice(0, this.redoStack.length));
  }, e.prototype.replaceLastUndoStep = function(t) {
    this.undoStack.length > 0 && (this.undoStack[this.undoStack.length - 1] = t);
  }, e.prototype.getLastUndoStep = function() {
    return this.undoStack.length > 0 ? this.undoStack[this.undoStack.length - 1] : void 0;
  }, e.prototype.undo = function() {
    if (this.undoStack.length > 1) {
      var t = this.undoStack.pop();
      return t !== void 0 && this.redoStack.push(t), this.undoStack.length > 0 ? this.undoStack[this.undoStack.length - 1] : void 0;
    }
  }, e.prototype.redo = function() {
    return this.lastRedoStep = this.redoStack.pop(), this.lastRedoStep;
  }, e;
})(), Hi = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.strokeColor = "transparent", o.strokeWidth = 0, o.strokeDasharray = "", o.curveX = 0, o.curveY = 0, o.manipulationStartCurveX = 0, o.manipulationStartCurveY = 0, o.setStrokeColor = o.setStrokeColor.bind(o), o.setStrokeWidth = o.setStrokeWidth.bind(o), o.setStrokeDasharray = o.setStrokeDasharray.bind(o), o.positionGrips = o.positionGrips.bind(o), o.addControlGrips = o.addControlGrips.bind(o), o.adjustVisual = o.adjustVisual.bind(o), o.setupControlBox = o.setupControlBox.bind(o), o.resize = o.resize.bind(o), o.strokeColor = n.defaultColor, o.strokeWidth = n.defaultStrokeWidth, o.strokeDasharray = n.defaultStrokeDasharray, o.strokePanel = new xe("Line color", n.defaultColorSet, n.defaultColor), o.strokePanel.onColorChanged = o.setStrokeColor, o.strokeWidthPanel = new wt("Line width", n.defaultStrokeWidths, n.defaultStrokeWidth), o.strokeWidthPanel.onWidthChanged = o.setStrokeWidth, o.strokeStylePanel = new qt("Line style", n.defaultStrokeDasharrays, n.defaultStrokeDasharray), o.strokeStylePanel.onStyleChanged = o.setStrokeDasharray, o;
  }
  return te(t, e), t.prototype.ownsTarget = function(i) {
    return !(!e.prototype.ownsTarget.call(this, i) && i !== this.visual && i !== this.selectorCurve && i !== this.visibleCurve && !this.curveGrip.ownsTarget(i));
  }, t.prototype.getPathD = function() {
    return "M " + this.x1 + " " + this.y1 + " Q " + this.curveX + " " + this.curveY + ", " + this.x2 + " " + this.y2;
  }, t.prototype.createVisual = function() {
    this.visual = z.createGroup(), this.selectorCurve = z.createPath(this.getPathD(), [["stroke", "transparent"], ["stroke-width", (this.strokeWidth + 10).toString()], ["fill", "transparent"]]), this.visibleCurve = z.createPath(this.getPathD(), [["stroke", this.strokeColor], ["stroke-width", this.strokeWidth.toString()], ["fill", "transparent"]]), this.visual.appendChild(this.selectorCurve), this.visual.appendChild(this.visibleCurve), this.addMarkerVisualToContainer(this.visual);
  }, t.prototype.pointerDown = function(i, a) {
    e.prototype.pointerDown.call(this, i, a), this.manipulationStartCurveX = this.curveX, this.manipulationStartCurveY = this.curveY, this.state === "new" && (this.curveX = i.x, this.curveY = i.y), this.state === "new" ? (this.createVisual(), this.adjustVisual(), this._state = "creating") : this.curveGrip.ownsTarget(a) && (this.activeGrip = this.curveGrip, this._state = "resize");
  }, t.prototype.adjustVisual = function() {
    this.selectorCurve && this.visibleCurve && (this.selectorCurve.setAttribute("d", this.getPathD()), this.visibleCurve.setAttribute("d", this.getPathD()), z.setAttributes(this.visibleCurve, [["stroke", this.strokeColor]]), z.setAttributes(this.visibleCurve, [["stroke-width", this.strokeWidth.toString()]]), z.setAttributes(this.visibleCurve, [["stroke-dasharray", this.strokeDasharray.toString()]]));
  }, t.prototype.setupControlBox = function() {
    e.prototype.setupControlBox.call(this), this.curveControlLine1 = z.createLine(this.x1, this.y1, this.curveX, this.curveY, [["stroke", "black"], ["stroke-width", "1"], ["stroke-opacity", "0.5"], ["stroke-dasharray", "3, 2"]]), this.curveControlLine2 = z.createLine(this.x2, this.y2, this.curveX, this.curveY, [["stroke", "black"], ["stroke-width", "1"], ["stroke-opacity", "0.5"], ["stroke-dasharray", "3, 2"]]), this.controlBox.insertBefore(this.curveControlLine1, this.controlBox.firstChild), this.controlBox.insertBefore(this.curveControlLine2, this.controlBox.firstChild);
  }, t.prototype.addControlGrips = function() {
    this.curveGrip = this.createGrip(), this.curveX = 0, this.curveY = 0, e.prototype.addControlGrips.call(this);
  }, t.prototype.positionGrips = function() {
    e.prototype.positionGrips.call(this);
    var i = this.curveGrip.GRIP_SIZE;
    this.positionGrip(this.curveGrip.visual, this.curveX - i / 2, this.curveY - i / 2), this.curveControlLine1 && this.curveControlLine2 && (this.curveControlLine1.setAttribute("x1", this.x1.toString()), this.curveControlLine1.setAttribute("y1", this.y1.toString()), this.curveControlLine1.setAttribute("x2", this.curveX.toString()), this.curveControlLine1.setAttribute("y2", this.curveY.toString()), this.curveControlLine2.setAttribute("x1", this.x2.toString()), this.curveControlLine2.setAttribute("y1", this.y2.toString()), this.curveControlLine2.setAttribute("x2", this.curveX.toString()), this.curveControlLine2.setAttribute("y2", this.curveY.toString()));
  }, t.prototype.manipulate = function(i) {
    this.state === "move" && (this.curveX = this.manipulationStartCurveX + i.x - this.manipulationStartX, this.curveY = this.manipulationStartCurveY + i.y - this.manipulationStartY), e.prototype.manipulate.call(this, i);
  }, t.prototype.resize = function(i) {
    this.activeGrip === this.curveGrip && (this.curveX = i.x, this.curveY = i.y), e.prototype.resize.call(this, i), this.state === "creating" && (this.curveX = this.x1 + (this.x2 - this.x1) / 2, this.curveY = this.y1 + (this.y2 - this.y1) / 2);
  }, t.prototype.setStrokeColor = function(i) {
    this.strokeColor = i, this.adjustVisual(), this.colorChanged(i);
  }, t.prototype.setStrokeWidth = function(i) {
    this.strokeWidth = i, this.adjustVisual();
  }, t.prototype.setStrokeDasharray = function(i) {
    this.strokeDasharray = i, this.adjustVisual();
  }, t.prototype.scale = function(i, a) {
    this.curveX = this.curveX * i, this.curveY = this.curveY * a, e.prototype.scale.call(this, i, a);
  }, Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.strokePanel, this.strokeWidthPanel, this.strokeStylePanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = Object.assign({ strokeColor: this.strokeColor, strokeWidth: this.strokeWidth, strokeDasharray: this.strokeDasharray, curveX: this.curveX, curveY: this.curveY }, e.prototype.getState.call(this));
    return i.typeName = t.typeName, i;
  }, t.prototype.restoreState = function(i) {
    e.prototype.restoreState.call(this, i);
    var a = i;
    this.strokeColor = a.strokeColor, this.strokeWidth = a.strokeWidth, this.strokeDasharray = a.strokeDasharray, this.curveX = a.curveX, this.curveY = a.curveY, this.createVisual(), this.adjustVisual();
  }, t.typeName = "CurveMarker", t.title = "Curve marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M18.5 2A1.5 1.5 0 0120 3.5 1.5 1.5 0 0118.5 5c-.23 0-.45-.05-.65-.15l-3.69 3.7.34.45c2.19-1.26 4.76-2 7.5-2l1 .03v2.01L22 9c-2.58 0-5 .75-7 2.04A3.96 3.96 0 0111.04 15C9.75 17 9 19.42 9 22l.04 1H7.03L7 22c0-2.74.74-5.31 2-7.5l-.45-.34-3.7 3.69c.1.2.15.42.15.65A1.5 1.5 0 013.5 20 1.5 1.5 0 012 18.5 1.5 1.5 0 013.5 17c.23 0 .45.05.65.15l3.69-3.7C7.31 12.78 7 11.92 7 11a4 4 0 014-4c.92 0 1.78.31 2.45.84l3.7-3.69c-.1-.2-.15-.42-.15-.65A1.5 1.5 0 0118.5 2M11 9a2 2 0 00-2 2 2 2 0 002 2 2 2 0 002-2 2 2 0 00-2-2z"/></svg>', t;
})(so), nr = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, a, n) || this;
    return o.fillColor = "transparent", o.strokeColor = "transparent", o.strokeWidth = 0, o.strokeDasharray = "", o.textColor = "transparent", o.fontSize = "1rem", o.isMoved = !1, o.captionText = "Caption", o.PADDING = 5, o.captionBoxWidth = 0, o.captionBoxHeight = 0, o.strokeColor = n.defaultColor, o.strokeWidth = n.defaultStrokeWidth, o.strokeDasharray = n.defaultStrokeDasharray, o.fillColor = n.defaultFillColor, o.textColor = n.defaultStrokeColor, o.fontFamily = n.defaultFontFamily, o.fontSize = n.defaultCaptionFontSize, o.captionText = n.defaultCaptionText, o.setStrokeColor = o.setStrokeColor.bind(o), o.setFillColor = o.setFillColor.bind(o), o.setStrokeWidth = o.setStrokeWidth.bind(o), o.setStrokeDasharray = o.setStrokeDasharray.bind(o), o.createVisual = o.createVisual.bind(o), o.sizeCaption = o.sizeCaption.bind(o), o.setCaptionText = o.setCaptionText.bind(o), o.showTextEditor = o.showTextEditor.bind(o), o.positionTextEditor = o.positionTextEditor.bind(o), o.finishTextEditing = o.finishTextEditing.bind(o), o.setFont = o.setFont.bind(o), o.setTextColor = o.setTextColor.bind(o), o.strokePanel = new xe("Line color", fi(n.defaultColorSet, ["transparent"]), o.strokeColor, void 0, "stroke-color-panel"), o.strokePanel.onColorChanged = o.setStrokeColor, o.fillPanel = new xe("Fill color", fi(n.defaultColorSet, ["transparent"]), o.fillColor, lo, "fill-color-panel"), o.fillPanel.onColorChanged = o.setFillColor, o.strokeWidthPanel = new wt("Line width", n.defaultStrokeWidths, n.defaultStrokeWidth), o.strokeWidthPanel.onWidthChanged = o.setStrokeWidth, o.strokeStylePanel = new qt("Line style", n.defaultStrokeDasharrays, n.defaultStrokeDasharray), o.strokeStylePanel.onStyleChanged = o.setStrokeDasharray, o.fontFamilyPanel = new ea("Font", n.defaultFontFamilies, n.defaultFontFamily), o.fontFamilyPanel.onFontChanged = o.setFont, o.textColorPanel = new xe("Text color", n.defaultColorSet, o.textColor, or, "text-color-panel"), o.textColorPanel.onColorChanged = o.setTextColor, o;
  }
  return te(t, e), t.prototype.ownsTarget = function(i) {
    return !(!e.prototype.ownsTarget.call(this, i) && i !== this.visual && i !== this.frame && i !== this.captionBg && i !== this.captionElement);
  }, t.prototype.createVisual = function() {
    this.visual = z.createGroup(), this.addMarkerVisualToContainer(this.visual), this.captionBg = z.createRect(1, 1, [["fill", this.fillColor]]), this.visual.appendChild(this.captionBg), this.captionElement = z.createText([["fill", this.textColor], ["font-family", this.fontFamily]]), this.captionElement.style.fontSize = this.fontSize, this.captionElement.style.textAnchor = "start", this.captionElement.style.dominantBaseline = "text-before-edge", this.captionElement.textContent = this.captionText, this.visual.appendChild(this.captionElement), this.frame = z.createRect(this.width, this.height, [["fill", "transparent"], ["stroke", this.strokeColor], ["stroke-width", this.strokeWidth.toString()], ["stroke-dasharray", this.strokeDasharray]]), this.visual.appendChild(this.frame), this.sizeCaption();
  }, t.prototype.setCaptionText = function(i) {
    this.captionText = i, this.captionElement.textContent = this.captionText, this.sizeCaption();
  }, t.prototype.pointerDown = function(i, a) {
    e.prototype.pointerDown.call(this, i, a), this.isMoved = !1, this.pointerDownPoint = i, this.pointerDownTimestamp = Date.now(), this.state === "new" && (this.createVisual(), this.moveVisual(i), this._state = "creating");
  }, t.prototype.manipulate = function(i) {
    e.prototype.manipulate.call(this, i), this.pointerDownPoint !== void 0 && (this.isMoved = Math.abs(i.x - this.pointerDownPoint.x) > 5 || Math.abs(i.y - this.pointerDownPoint.y) > 5);
  }, t.prototype.resize = function(i) {
    e.prototype.resize.call(this, i), this.setSize();
  }, t.prototype.sizeCaption = function() {
    var i = this.captionElement.getBBox();
    this.captionText.trim() !== "" ? (this.captionBoxWidth = i.width + 2 * this.PADDING, this.captionBoxHeight = i.height + 2 * this.PADDING) : (this.captionBoxWidth = 0, this.captionBoxHeight = 0), z.setAttributes(this.captionBg, [["width", this.captionBoxWidth.toString()], ["height", this.captionBoxHeight.toString()], ["clip-path", "path('M0,0 H" + this.width + " V" + this.height + " H" + -this.width + " Z')"]]), z.setAttributes(this.captionElement, [["x", this.PADDING.toString()], ["y", this.PADDING.toString()], ["clip-path", "path('M0,0 H" + (this.width - this.PADDING) + " V" + this.height + " H" + (-this.width - this.PADDING) + " Z')"]]);
  }, t.prototype.showTextEditor = function() {
    var i = this;
    this._state = "edit", this.overlayContainer.innerHTML = "", this.textEditDiv = document.createElement("div"), this.textEditDiv.style.flexGrow = "2", this.textEditDiv.style.alignItems = "center", this.textEditDiv.style.justifyContent = "center", this.textEditDiv.style.pointerEvents = "auto", this.textEditDiv.style.overflow = "hidden", this.textEditBox = document.createElement("input"), this.textEditBox.style.position = "absolute", this.textEditBox.style.width = this.width + "px", this.captionBoxHeight > 0 && (this.textEditBox.style.height = this.captionBoxHeight + "px"), this.textEditBox.style.fontSize = this.fontSize, this.textEditBox.style.fontFamily = this.fontFamily, this.textEditBox.style.backgroundColor = this.fillColor, this.textEditBox.style.color = this.textColor, this.textEditBox.style.borderWidth = "0", this.textEditBox.setAttribute("value", this.captionText), this.textEditBox.select(), this.textEditDiv.appendChild(this.textEditBox), this.overlayContainer.appendChild(this.textEditDiv), this.textEditBox.addEventListener("pointerup", (function(a) {
      a.stopPropagation();
    })), this.textEditBox.addEventListener("keypress", (function(a) {
      a.key === "Enter" && i.finishTextEditing(i.textEditBox.value);
    })), this.textEditBox.addEventListener("keyup", (function(a) {
      a.cancelBubble = !0;
    })), this.textEditBox.addEventListener("blur", (function() {
      i.finishTextEditing(i.textEditBox.value);
    })), this.textEditDiv.addEventListener("pointerup", (function() {
      i.finishTextEditing(i.textEditBox.value);
    })), this.positionTextEditor(), this.textEditBox.focus();
  }, t.prototype.positionTextEditor = function() {
    this.state === "edit" && (this.textEditBox === void 0 ? this.showTextEditor() : (this.textEditBox.style.left = this.left + "px", this.textEditBox.style.top = this.top + "px", this.textEditBox.style.transform = "rotate(" + this.rotationAngle + "deg)", this.textEditBox.style.transformOrigin = this.width / 2 + "px " + this.height / 2 + "px"));
  }, t.prototype.finishTextEditing = function(i) {
    this.setCaptionText(i.trim()), this.overlayContainer.innerHTML = "", this.stateChanged();
  }, t.prototype.setFont = function(i) {
    this.captionElement && z.setAttributes(this.captionElement, [["font-family", i]]), this.fontFamily = i, this.textEditBox && (this.textEditBox.style.fontFamily = this.fontFamily), this.sizeCaption(), this.stateChanged();
  }, t.prototype.setTextColor = function(i) {
    this.captionElement && z.setAttributes(this.captionElement, [["fill", i]]), this.textColor = i, this.textEditBox && (this.textEditBox.style.color = this.textColor), this.stateChanged();
  }, t.prototype.setSize = function() {
    e.prototype.setSize.call(this), z.setAttributes(this.frame, [["width", this.width.toString()], ["height", this.height.toString()]]), this.sizeCaption();
  }, t.prototype.pointerUp = function(i) {
    e.prototype.pointerUp.call(this, i), this.setSize(), !this.isMoved && Date.now() - this.pointerDownTimestamp > 500 && this.showTextEditor(), this.pointerDownPoint = void 0;
  }, t.prototype.dblClick = function(i, a) {
    e.prototype.dblClick.call(this, i, a), this.showTextEditor();
  }, t.prototype.setStrokeColor = function(i) {
    this.strokeColor = i, this.frame && z.setAttributes(this.frame, [["stroke", this.strokeColor]]), this.colorChanged(i), this.stateChanged();
  }, t.prototype.setFillColor = function(i) {
    this.fillColor = i, this.captionBg && z.setAttributes(this.captionBg, [["fill", this.fillColor]]), this.fillColorChanged(i), this.stateChanged();
  }, t.prototype.setStrokeWidth = function(i) {
    this.strokeWidth = i, this.frame && z.setAttributes(this.frame, [["stroke-width", this.strokeWidth.toString()]]), this.stateChanged();
  }, t.prototype.setStrokeDasharray = function(i) {
    this.strokeDasharray = i, this.frame && z.setAttributes(this.frame, [["stroke-dasharray", this.strokeDasharray]]), this.stateChanged();
  }, Object.defineProperty(t.prototype, "toolboxPanels", { get: function() {
    return [this.strokePanel, this.fillPanel, this.strokeWidthPanel, this.strokeStylePanel, this.fontFamilyPanel, this.textColorPanel];
  }, enumerable: !1, configurable: !0 }), t.prototype.getState = function() {
    var i = Object.assign({ fillColor: this.fillColor, strokeColor: this.strokeColor, strokeWidth: this.strokeWidth, strokeDasharray: this.strokeDasharray, opacity: 1, textColor: this.textColor, fontFamily: this.fontFamily, fontSize: this.fontSize, captionText: this.captionText }, e.prototype.getState.call(this));
    return i.typeName = this.typeName, i;
  }, t.prototype.restoreState = function(i) {
    var a = i;
    this.fillColor = a.fillColor, this.strokeColor = a.strokeColor, this.strokeWidth = a.strokeWidth, this.strokeDasharray = a.strokeDasharray, this.textColor = a.textColor, this.fontFamily = a.fontFamily, this.captionText = a.captionText, this.fontSize = a.fontSize, this.createVisual(), e.prototype.restoreState.call(this, i), this.setSize();
  }, t.prototype.scale = function(i, a) {
    e.prototype.scale.call(this, i, a), this.setSize();
  }, t.typeName = "CaptionFrameMarker", t.title = "Caption frame marker", t.icon = '<svg viewBox="0 0 24 24"><path d="M5 3c-1.11 0-2 .89-2 2v14c0 1.11.89 2 2 2h14c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2H5m0 2h14v14H5V5m2 2v2h10V7H7z"/></svg>', t;
})($t), Oe = (function() {
  function e(t, i) {
    i === void 0 && (i = !1), this.cancelable = !1, this._defaultPrevented = !1, this.markerArea = t, this.cancelable = i;
  }
  return Object.defineProperty(e.prototype, "defaultPrevented", { get: function() {
    return this._defaultPrevented;
  }, enumerable: !1, configurable: !0 }), e.prototype.preventDefault = function() {
    this._defaultPrevented = !0;
  }, e;
})(), sr = (function(e) {
  function t(i, a, n) {
    var o = e.call(this, i, !1) || this;
    return o.dataUrl = a, o.state = n, o;
  }
  return te(t, e), t;
})(Oe), He = (function(e) {
  function t(i, a, n) {
    n === void 0 && (n = !1);
    var o = e.call(this, i, n) || this;
    return o.marker = a, o;
  }
  return te(t, e), t;
})(Oe), rr = (function() {
  function e() {
    this.render = [], this.beforeclose = [], this.close = [], this.show = [], this.restorestate = [], this.statechange = [], this.markerselect = [], this.markerdeselect = [], this.markercreating = [], this.markercreate = [], this.markerbeforedelete = [], this.markerdelete = [], this.markerchange = [], this.focus = [], this.blur = [];
  }
  return e.prototype.addEventListener = function(t, i) {
    this[t].push(i);
  }, e.prototype.removeEventListener = function(t, i) {
    var a = this[t].indexOf(i);
    a > -1 && this[t].splice(a, 1);
  }, e;
})(), Ba = (function() {
  function e(t) {
    this.touchPoints = 0, this._availableMarkerTypes = this.DEFAULT_MARKER_TYPES, this.mode = "select", this.markers = [], this.isDragging = !1, this.renderEventListeners = [], this.closeEventListeners = [], this.settings = new ir(), this._isOpen = !1, this.undoRedoManager = new zm(), this.renderAtNaturalSize = !1, this.renderImageType = "image/png", this.renderMarkersOnly = !1, this.zoomSteps = [1, 1.5, 2, 4], this._zoomLevel = 1, this._isResizing = !1, this.prevPanPoint = { x: 0, y: 0 }, this.eventListeners = new rr(), this._silentRenderMode = !1, this._isFocused = !1, this._instanceNo = e.instanceCounter++, this.styles = new er(this.instanceNo), this.uiStyleSettings = this.styles.settings, this.target = t, this.targetRoot = document.body, this.width = t.clientWidth, this.height = t.clientHeight, this.styles.removeStyleSheet(), this.open = this.open.bind(this), this.setTopLeft = this.setTopLeft.bind(this), this.toolbarButtonClicked = this.toolbarButtonClicked.bind(this), this.createNewMarker = this.createNewMarker.bind(this), this.addNewMarker = this.addNewMarker.bind(this), this.markerCreated = this.markerCreated.bind(this), this.setCurrentMarker = this.setCurrentMarker.bind(this), this.onPointerDown = this.onPointerDown.bind(this), this.onDblClick = this.onDblClick.bind(this), this.onPointerMove = this.onPointerMove.bind(this), this.onPointerUp = this.onPointerUp.bind(this), this.onPointerOut = this.onPointerOut.bind(this), this.onKeyUp = this.onKeyUp.bind(this), this.overrideOverflow = this.overrideOverflow.bind(this), this.restoreOverflow = this.restoreOverflow.bind(this), this.close = this.close.bind(this), this.closeUI = this.closeUI.bind(this), this.addCloseEventListener = this.addCloseEventListener.bind(this), this.removeCloseEventListener = this.removeCloseEventListener.bind(this), this.addRenderEventListener = this.addRenderEventListener.bind(this), this.removeRenderEventListener = this.removeRenderEventListener.bind(this), this.clientToLocalCoordinates = this.clientToLocalCoordinates.bind(this), this.onWindowResize = this.onWindowResize.bind(this), this.deleteSelectedMarker = this.deleteSelectedMarker.bind(this), this.setWindowHeight = this.setWindowHeight.bind(this), this.removeMarker = this.removeMarker.bind(this), this.colorChanged = this.colorChanged.bind(this), this.fillColorChanged = this.fillColorChanged.bind(this), this.onPopupTargetResize = this.onPopupTargetResize.bind(this), this.showNotesEditor = this.showNotesEditor.bind(this), this.hideNotesEditor = this.hideNotesEditor.bind(this), this.stepZoom = this.stepZoom.bind(this), this.focus = this.focus.bind(this), this.blur = this.blur.bind(this), this.markerStateChanged = this.markerStateChanged.bind(this), this.switchToSelectMode = this.switchToSelectMode.bind(this), this.addDefs = this.addDefs.bind(this), this.addDefsToImage = this.addDefsToImage.bind(this), this.addMarkerEvents = this.addMarkerEvents.bind(this);
  }
  return Object.defineProperty(e.prototype, "ALL_MARKER_TYPES", { get: function() {
    return [Ft, et, Bt, ot, Wi, Ut, Nt, yi, Ui, bi, Gt, Hi, nr];
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "DEFAULT_MARKER_TYPES", { get: function() {
    return [Ft, et, Bt, ot, Ut, Nt, yi];
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "BASIC_MARKER_TYPES", { get: function() {
    return [Ft, et, Bt, ot, Nt];
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "availableMarkerTypes", { get: function() {
    return this._availableMarkerTypes;
  }, set: function(t) {
    var i = this;
    this._availableMarkerTypes.splice(0), t.forEach((function(a) {
      if (typeof a == "string") {
        var n = i.ALL_MARKER_TYPES.find((function(o) {
          return o.typeName === a;
        }));
        n !== void 0 && i._availableMarkerTypes.push(n);
      } else i._availableMarkerTypes.push(a);
    }));
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "currentMarker", { get: function() {
    return this._currentMarker;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "isOpen", { get: function() {
    return this._isOpen;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "isUndoPossible", { get: function() {
    return !(!this.undoRedoManager || !this.undoRedoManager.isUndoPossible);
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "isRedoPossible", { get: function() {
    return !(!this.undoRedoManager || !this.undoRedoManager.isRedoPossible);
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "zoomLevel", { get: function() {
    return this._zoomLevel;
  }, set: function(t) {
    this._zoomLevel = t, this.editorCanvas && this.contentDiv && (this.editorCanvas.style.transform = "scale(" + this._zoomLevel + ")", this.contentDiv.scrollTo({ left: (this.editorCanvas.clientWidth * this._zoomLevel - this.contentDiv.clientWidth) / 2, top: (this.editorCanvas.clientHeight * this._zoomLevel - this.contentDiv.clientHeight) / 2 }));
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "instanceNo", { get: function() {
    return this._instanceNo;
  }, enumerable: !1, configurable: !0 }), e.prototype.open = function() {
    this.setupResizeObserver(), this.setEditingTarget(), this.setTopLeft(), this.initMarkerCanvas(), this.initOverlay(), this.attachEvents(), this.settings.displayMode === "popup" && this.onPopupTargetResize(), Oa.isLicensed || this.addLogo(), this._isOpen = !0, this._isFocused = !0;
  }, e.prototype.show = function() {
    var t = this;
    this.styles.styleSheetRoot === void 0 && Fa.styleSheetRoot !== void 0 && (this.styles.styleSheetRoot = Fa.styleSheetRoot), this.markers.splice(0), this.setWindowHeight(), this.showUI(), this.open(), this.eventListeners.show.forEach((function(i) {
      return i(new Oe(t));
    }));
  }, e.prototype.render = function() {
    return Cn(this, void 0, void 0, (function() {
      var t;
      return Rn(this, (function(i) {
        switch (i.label) {
          case 0:
            return this.setCurrentMarker(), (t = new km()).naturalSize = this.renderAtNaturalSize, t.imageType = this.renderImageType, t.imageQuality = this.renderImageQuality, t.markersOnly = this.renderMarkersOnly, t.width = this.renderWidth, t.height = this.renderHeight, [4, t.rasterize(this.target instanceof HTMLImageElement ? this.target : null, this.markerImage, this.renderTarget)];
          case 1:
            return i.sent(), [4, t.rasterize(this.target instanceof HTMLImageElement ? this.target : null, this.markerImage, this.renderTarget)];
          case 2:
            return [2, i.sent()];
        }
      }));
    }));
  }, e.prototype.close = function(t) {
    var i = this;
    if (t === void 0 && (t = !1), this.isOpen) {
      var a = !1;
      t || this.eventListeners.beforeclose.forEach((function(n) {
        var o = new Oe(i, !0);
        n(o), o.defaultPrevented && (a = !0);
      })), a || (this.coverDiv && this.closeUI(), this.targetObserver && (this.targetObserver.unobserve(this.target), this.targetObserver.unobserve(this.editorCanvas)), this.settings.displayMode === "popup" && window.removeEventListener("resize", this.setWindowHeight), this.eventListeners.close.forEach((function(n) {
        return n(new Oe(i));
      })), this.detachEvents(), this._isOpen = !1);
    }
  }, e.prototype.addMarkersToToolbar = function() {
    for (var t, i = [], a = 0; a < arguments.length; a++) i[a] = arguments[a];
    (t = this._availableMarkerTypes).push.apply(t, i);
  }, e.prototype.addRenderEventListener = function(t) {
    this.addEventListener("render", (function(i) {
      t(i.dataUrl, i.state);
    }));
  }, e.prototype.removeRenderEventListener = function(t) {
  }, e.prototype.addCloseEventListener = function(t) {
    this.addEventListener("close", (function() {
      t();
    }));
  }, e.prototype.removeCloseEventListener = function(t) {
  }, e.prototype.setupResizeObserver = function() {
    var t = this;
    this.settings.displayMode === "inline" ? window.ResizeObserver && (this.targetObserver = new ResizeObserver((function() {
      t.resize(t.target.clientWidth, t.target.clientHeight);
    })), this.targetObserver.observe(this.target)) : this.settings.displayMode === "popup" && (window.ResizeObserver && (this.targetObserver = new ResizeObserver((function() {
      return t.onPopupTargetResize();
    })), this.targetObserver.observe(this.editorCanvas)), window.addEventListener("resize", this.setWindowHeight));
  }, e.prototype.onPopupTargetResize = function() {
    var t = 1 * this.target.clientWidth / this.target.clientHeight, i = this.editorCanvas.clientWidth / t > this.editorCanvas.clientHeight ? this.editorCanvas.clientHeight * t : this.editorCanvas.clientWidth, a = i < this.editorCanvas.clientWidth ? this.editorCanvas.clientHeight : this.editorCanvas.clientWidth / t;
    this.resize(i, a);
  }, e.prototype.setWindowHeight = function() {
    this.windowHeight = window.innerHeight;
  }, e.prototype.resize = function(t, i) {
    this._isResizing = !0;
    var a = t / this.imageWidth, n = i / this.imageHeight;
    this.imageWidth = Math.round(t), this.imageHeight = Math.round(i), this.target instanceof HTMLImageElement && this.editingTarget instanceof HTMLImageElement && (this.editingTarget.src = this.target.src), this.editingTarget.width = this.imageWidth, this.editingTarget.height = this.imageHeight, this.editingTarget.style.width = this.imageWidth + "px", this.editingTarget.style.height = this.imageHeight + "px", this.markerImage.setAttribute("width", this.imageWidth.toString()), this.markerImage.setAttribute("height", this.imageHeight.toString()), this.markerImage.setAttribute("viewBox", "0 0 " + this.imageWidth.toString() + " " + this.imageHeight.toString()), this.markerImageHolder.style.width = this.imageWidth + "px", this.markerImageHolder.style.height = this.imageHeight + "px", this.overlayContainer.style.width = this.imageWidth + "px", this.overlayContainer.style.height = this.imageHeight + "px", this.settings.displayMode !== "popup" ? this.coverDiv.style.width = this.imageWidth.toString() + "px" : (this.setTopLeft(), this.positionMarkerImage()), this.toolbar !== void 0 && this.toolbar.adjustLayout(), this.positionLogo(), this.scaleMarkers(a, n), this._isResizing = !1;
  }, e.prototype.scaleMarkers = function(t, i) {
    var a, n = this;
    this._currentMarker && this._currentMarker instanceof ot ? this._currentMarker.scale(t, i) : (a = this._currentMarker, this.setCurrentMarker()), this.markers.forEach((function(o) {
      o !== n._currentMarker && o.scale(t, i);
    })), a !== void 0 && this.setCurrentMarker(a);
  }, e.prototype.setEditingTarget = function() {
    this.imageWidth = Math.round(this.target.clientWidth), this.imageHeight = Math.round(this.target.clientHeight), this.target instanceof HTMLImageElement && this.editingTarget instanceof HTMLImageElement && (this.editingTarget.src = this.target.src), this.editingTarget.width = this.imageWidth, this.editingTarget.height = this.imageHeight, this.editingTarget.style.width = this.imageWidth + "px", this.editingTarget.style.height = this.imageHeight + "px";
  }, e.prototype.setTopLeft = function() {
    var t = this.editingTarget.getBoundingClientRect(), i = this.editorCanvas.getBoundingClientRect();
    this.left = t.left - i.left, this.top = t.top - i.top;
  }, e.prototype.initMarkerCanvas = function() {
    this.markerImageHolder = document.createElement("div"), this.markerImageHolder.style.setProperty("touch-action", "pinch-zoom"), this.markerImage = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.markerImage.setAttribute("xmlns", "http://www.w3.org/2000/svg"), this.markerImage.setAttribute("width", this.imageWidth.toString()), this.markerImage.setAttribute("height", this.imageHeight.toString()), this.markerImage.setAttribute("viewBox", "0 0 " + this.imageWidth.toString() + " " + this.imageHeight.toString()), this.markerImage.style.pointerEvents = "auto", this.markerImageHolder.style.position = "absolute", this.markerImageHolder.style.width = this.imageWidth + "px", this.markerImageHolder.style.height = this.imageHeight + "px", this.markerImageHolder.style.transformOrigin = "top left", this.positionMarkerImage(), this.markerImageHolder.appendChild(this.markerImage), this.editorCanvas.appendChild(this.markerImageHolder);
  }, e.prototype.addDefs = function() {
    for (var t, i = [], a = 0; a < arguments.length; a++) i[a] = arguments[a];
    this.defs = z.createDefs(), this.addDefsToImage(), (t = this.defs).append.apply(t, i);
  }, e.prototype.addDefsToImage = function() {
    this.defs && this.markerImage.insertBefore(this.defs, this.markerImage.firstChild);
  }, e.prototype.initOverlay = function() {
    this.overlayContainer = document.createElement("div"), this.overlayContainer.style.position = "absolute", this.overlayContainer.style.left = "0px", this.overlayContainer.style.top = "0px", this.overlayContainer.style.width = this.imageWidth + "px", this.overlayContainer.style.height = this.imageHeight + "px", this.overlayContainer.style.display = "flex", this.markerImageHolder.appendChild(this.overlayContainer);
  }, e.prototype.positionMarkerImage = function() {
    this.markerImageHolder.style.top = this.top / this.zoomLevel + "px", this.markerImageHolder.style.left = this.left / this.zoomLevel + "px";
  }, e.prototype.attachEvents = function() {
    this.markerImage.addEventListener("pointerdown", this.onPointerDown), this.markerImage.addEventListener("touchmove", (function(t) {
      return t.preventDefault();
    })), this.markerImage.addEventListener("dblclick", this.onDblClick), this.attachWindowEvents();
  }, e.prototype.attachWindowEvents = function() {
    window.addEventListener("pointermove", this.onPointerMove), window.addEventListener("pointerup", this.onPointerUp), window.addEventListener("pointercancel", this.onPointerOut), window.addEventListener("pointerout", this.onPointerOut), window.addEventListener("pointerleave", this.onPointerUp), window.addEventListener("resize", this.onWindowResize), window.addEventListener("keyup", this.onKeyUp);
  }, e.prototype.detachEvents = function() {
    this.markerImage.removeEventListener("pointerdown", this.onPointerDown), this.markerImage.removeEventListener("dblclick", this.onDblClick), this.detachWindowEvents();
  }, e.prototype.detachWindowEvents = function() {
    window.removeEventListener("pointermove", this.onPointerMove), window.removeEventListener("pointerup", this.onPointerUp), window.removeEventListener("pointercancel", this.onPointerOut), window.removeEventListener("pointerout", this.onPointerOut), window.removeEventListener("pointerleave", this.onPointerUp), window.removeEventListener("resize", this.onWindowResize), window.removeEventListener("keyup", this.onKeyUp);
  }, e.prototype.addLogo = function() {
    this.logoUI = document.createElement("div"), this.logoUI.style.display = "inline-block", this.logoUI.style.margin = "0px", this.logoUI.style.padding = "0px", this.logoUI.style.fill = "#333333";
    var t = document.createElement("a");
    t.href = "https://markerjs.com/", t.target = "_blank", t.innerHTML = '<svg viewBox="0 0 112 96" xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="1.414"><path fill="#e5f20d" fill-opacity=".647" d="M0 40.386h111.96V95.62H0z"/><path d="M93.61 61.452c0 .987-.328 1.831-.987 2.53-.657.7-1.52 1.048-2.591 1.048-1.481 0-2.222-.74-2.222-2.22 0-16.617-.533-29.347-1.604-38.192-1.068-8.842-2.92-13.265-5.552-13.265-4.443 0-10.94 15.509-19.497 46.52v.124c0 .987-.328 1.831-.987 2.53-.657.7-1.52 1.048-2.592 1.048-1.48 0-2.22-.74-2.22-2.22 0-3.29.165-8.392.493-15.302.33-7.732.494-13.82.494-18.262 0-6.17-.186-10.55-.556-13.142-.37-2.591-1.172-3.887-2.406-3.887-2.796 0-6.333 5.12-10.612 15.363C38.494 34.367 34.01 46.44 29.32 60.34l-1.11 3.209a5.714 5.714 0 01-1.42 2.097c-.617.578-1.295.864-2.036.864-.987 0-1.644-.081-1.974-.247-.328-.162-.533-.656-.617-1.48-.41-4.03-.74-9.418-.987-16.165-.163-1.728-.329-4.566-.494-8.515-.822-13.901-1.562-23.3-2.221-28.196-.657-4.893-.987-7.628-.987-8.205 0-.657.33-1.44.987-2.345.659-.903 1.276-1.357 1.85-1.357 1.319 0 2.387.947 3.21 2.838.411.906.863 4.526 1.357 10.859.493 6.335.905 14.19 1.233 23.568l.617 18.88c4.527-13.983 9.216-26.673 14.068-38.068C45.65 6.686 50.093.988 54.123.988c2.715 0 4.566 1.974 5.553 5.923.987 3.949 1.481 9.667 1.481 17.152 0 3.949-.081 9.625-.247 17.029l-.123 5.676c3.373-11.762 6.725-21.634 10.057-29.615 3.331-7.979 6.685-11.97 10.056-11.97 8.475 0 12.71 18.757 12.71 56.269z" fill-rule="nonzero"/></svg>', t.title = "Powered by marker.js", t.style.display = "grid", t.style.alignItems = "center", t.style.justifyItems = "center", t.style.padding = "3px", t.style.width = "20px", t.style.height = "20px", this.logoUI.appendChild(t), this.editorCanvas.appendChild(this.logoUI), this.logoUI.style.position = "absolute", this.logoUI.style.pointerEvents = "all", this.positionLogo();
  }, e.prototype.positionLogo = function() {
    this.logoUI && (this.uiStyleSettings.logoPosition !== "right" ? this.logoUI.style.left = this.markerImageHolder.offsetLeft + 10 + "px" : this.logoUI.style.left = this.markerImageHolder.offsetLeft + this.markerImageHolder.offsetWidth - this.logoUI.clientWidth - 10 + "px", this.logoUI.style.top = this.markerImageHolder.offsetTop + this.markerImageHolder.offsetHeight - this.logoUI.clientHeight - 10 + "px");
  }, e.prototype.overrideOverflow = function() {
    this.scrollXState = window.scrollX, this.scrollYState = window.scrollY, this.bodyOverflowState = document.body.style.overflow, window.scroll({ top: 0, left: 0 }), document.body.style.overflow = "hidden";
  }, e.prototype.restoreOverflow = function() {
    document.body.style.overflow = this.bodyOverflowState, window.scroll({ top: this.scrollYState, left: this.scrollXState });
  }, e.prototype.showUI = function() {
    var t;
    switch (this.settings.displayMode === "popup" && this.overrideOverflow(), this.coverDiv = document.createElement("div"), this.coverDiv.style.visibility = this._silentRenderMode ? "hidden" : "visible", this.coverDiv.className = this.styles.classNamePrefixBase + " " + this.styles.classNamePrefix, this.coverDiv.style.fontSize = "16px", this.coverDiv.style.userSelect = "none", this.settings.displayMode) {
      case "inline":
        this.coverDiv.style.position = "absolute";
        var i = this.settings.uiOffsetTop !== void 0 ? this.target.offsetTop + this.settings.uiOffsetTop : this.target.offsetTop > this.styles.settings.toolbarHeight ? this.target.offsetTop - this.styles.settings.toolbarHeight : 0, a = this.target.offsetLeft + ((t = this.settings.uiOffsetLeft) !== null && t !== void 0 ? t : 0);
        this.coverDiv.style.top = i + "px", this.coverDiv.style.left = a + "px", this.coverDiv.style.width = this.target.offsetWidth.toString() + "px", this.coverDiv.style.zIndex = this.uiStyleSettings.zIndex !== void 0 ? this.uiStyleSettings.zIndex : "5";
        break;
      case "popup":
        this.coverDiv.style.position = "fixed", this.coverDiv.style.top = "0px", this.coverDiv.style.left = "0px", this.coverDiv.style.width = "100vw", this.coverDiv.style.height = window.innerHeight + "px", this.coverDiv.style.backgroundColor = "rgba(0, 0, 0, 0.75)", this.coverDiv.style.zIndex = this.uiStyleSettings.zIndex !== void 0 ? this.uiStyleSettings.zIndex : "1000", this.coverDiv.style.display = "flex";
    }
    this.targetRoot.appendChild(this.coverDiv), this.uiDiv = document.createElement("div"), this.uiDiv.style.display = "flex", this.uiDiv.style.flexDirection = "column", this.uiDiv.style.flexGrow = "2", this.uiDiv.style.margin = this.settings.displayMode === "popup" ? this.settings.popupMargin + "px" : "0px", this.settings.displayMode === "popup" && (this.uiDiv.style.maxWidth = "calc(100vw - " + 2 * this.settings.popupMargin + "px"), this.uiDiv.style.border = "0px", this.coverDiv.appendChild(this.uiDiv), this.toolbar = new Am(this.uiDiv, this.settings.displayMode, this._availableMarkerTypes, this.uiStyleSettings, this.styles), this.toolbar.addButtonClickListener(this.toolbarButtonClicked), this.toolbar.show(this._silentRenderMode || this.uiStyleSettings.hideToolbar ? "hidden" : "visible"), this.contentDiv = document.createElement("div"), this.contentDiv.style.display = "flex", this.contentDiv.style.flexDirection = "row", this.contentDiv.style.flexGrow = "2", this.contentDiv.style.flexShrink = "1", this.settings.displayMode === "popup" && (this.contentDiv.style.backgroundColor = this.uiStyleSettings.canvasBackgroundColor, this.contentDiv.style.maxHeight = this.windowHeight - 2 * this.settings.popupMargin - 3.5 * this.uiStyleSettings.toolbarHeight + "px", this.contentDiv.style.maxWidth = "calc(100vw - " + 2 * this.settings.popupMargin + "px)"), this.contentDiv.style.overflow = "auto", this.uiDiv.appendChild(this.contentDiv), this.editorCanvas = document.createElement("div"), this.editorCanvas.style.flexGrow = "2", this.editorCanvas.style.flexShrink = "1", this.editorCanvas.style.position = "relative", this.editorCanvas.style.overflow = "hidden", this.editorCanvas.style.display = "flex", this.settings.displayMode === "popup" && (this.editorCanvas.style.alignItems = "center", this.editorCanvas.style.justifyContent = "center"), this.editorCanvas.style.pointerEvents = "none", this.editorCanvas.style.transformOrigin = "left top", this.editorCanvas.style.transform = "scale(" + this.zoomLevel + ")", this.contentDiv.appendChild(this.editorCanvas), this.editingTarget = this.target instanceof HTMLImageElement ? document.createElement("img") : document.createElement("canvas"), this.settings.displayMode === "inline" && this.settings.uiOffsetTop === void 0 && this.target.offsetTop < this.styles.settings.toolbarHeight && (this.editingTarget.style.marginTop = this.target.offsetTop - this.styles.settings.toolbarHeight + "px"), this.editorCanvas.appendChild(this.editingTarget), this.toolbox = new Pm(this.uiDiv, this.settings.displayMode, this.uiStyleSettings, this.styles), this.toolbox.show(this._silentRenderMode || this.uiStyleSettings.hideToolbox ? "hidden" : "visible");
  }, e.prototype.closeUI = function() {
    this.settings.displayMode === "popup" && this.restoreOverflow(), this.targetRoot.removeChild(this.coverDiv), this.coverDiv.remove(), this.coverDiv = null;
  }, e.prototype.removeMarker = function(t) {
    this.markerImage.removeChild(t.container), this.markers.indexOf(t) > -1 && this.markers.splice(this.markers.indexOf(t), 1), t.dispose();
  }, e.prototype.switchToSelectMode = function() {
    this.mode = "select", this.hideNotesEditor(), this._currentMarker !== void 0 && (this._currentMarker.state !== "new" ? this._currentMarker.select() : (this.removeMarker(this._currentMarker), this.setCurrentMarker(), this.markerImage.style.cursor = "default"), this.addUndoStep()), this.toolbar.setSelectMode();
  }, e.prototype.toolbarButtonClicked = function(t, i) {
    if (t === "marker" && i !== void 0) this.createNewMarker(i);
    else if (t === "action") switch (i) {
      case "select":
        this.switchToSelectMode(), this.switchToSelectMode();
        break;
      case "delete":
        this.deleteSelectedMarker();
        break;
      case "clear":
        this.clear();
        break;
      case "undo":
        this.undo();
        break;
      case "redo":
        this.redo();
        break;
      case "zoom":
        this.stepZoom();
        break;
      case "zoom-out":
        this.zoomLevel = 1;
        break;
      case "notes":
        this.notesArea === void 0 ? (this.switchToSelectMode(), this.zoomLevel = 1, this.showNotesEditor()) : this.switchToSelectMode();
        break;
      case "close":
        this.close();
        break;
      case "render":
        this.switchToSelectMode(), this.startRenderAndClose();
    }
  }, e.prototype.deleteSelectedMarker = function() {
    var t = this;
    if (this._currentMarker !== void 0 && this._currentMarker.state === "select") {
      var i = !1;
      if (this.eventListeners.markerbeforedelete.forEach((function(n) {
        var o = new He(t, t._currentMarker, !0);
        n(o), o.defaultPrevented && (i = !0);
      })), !i) {
        var a = this._currentMarker;
        this._currentMarker.dispose(), this.markerImage.removeChild(this._currentMarker.container), this.markers.splice(this.markers.indexOf(this._currentMarker), 1), this.setCurrentMarker(), this.addUndoStep(), this.eventListeners.markerdelete.forEach((function(n) {
          return n(new He(t, a));
        }));
      }
    }
  }, e.prototype.clear = function() {
    var t = this, i = !1;
    if (this.markers.length > 0 && (this.eventListeners.markerbeforedelete.forEach((function(s) {
      var r = new He(t, void 0, !0);
      s(r), r.defaultPrevented && (i = !0);
    })), !i)) {
      this.setCurrentMarker();
      for (var a = function(s) {
        var r = n.markers[s];
        n.setCurrentMarker(n.markers[s]), n._currentMarker.dispose(), n.markerImage.removeChild(n._currentMarker.container), n.markers.splice(n.markers.indexOf(n._currentMarker), 1), n.eventListeners.markerdelete.forEach((function(l) {
          return l(new He(t, r));
        }));
      }, n = this, o = this.markers.length - 1; o >= 0; o--) a(o);
      this.addUndoStep();
    }
  }, Object.defineProperty(e.prototype, "isNotesAreaOpen", { get: function() {
    return this.notesArea !== void 0;
  }, enumerable: !1, configurable: !0 }), e.prototype.showNotesEditor = function() {
    var t;
    this._currentMarker !== void 0 && (this.overlayContainer.innerHTML = "", this.notesArea = document.createElement("textarea"), this.notesArea.className = this.uiStyleSettings.notesAreaStyleClassName, this.notesArea.style.pointerEvents = "auto", this.notesArea.style.alignSelf = "stretch", this.notesArea.style.width = "100%", this.notesArea.style.margin = this.uiStyleSettings.toolbarHeight / 4 + "px", this.notesArea.value = (t = this._currentMarker.notes) !== null && t !== void 0 ? t : "", this.overlayContainer.appendChild(this.notesArea));
  }, e.prototype.hideNotesEditor = function() {
    this.isNotesAreaOpen && (this._currentMarker !== void 0 && (this._currentMarker.notes = this.notesArea.value.trim() !== "" ? this.notesArea.value : void 0), this.overlayContainer.removeChild(this.notesArea), this.notesArea = void 0);
  }, e.prototype.selectLastMarker = function() {
    this.markers.length > 0 ? this.setCurrentMarker(this.markers[this.markers.length - 1]) : this.setCurrentMarker();
  }, e.prototype.addUndoStep = function() {
    var t = this;
    if (this._currentMarker === void 0 || this._currentMarker.state !== "edit") {
      var i = this.getState(), a = this.undoRedoManager.getLastUndoStep();
      if (!a || a.width === i.width && a.height === i.height) {
        var n = this.undoRedoManager.undoStepCount;
        this.undoRedoManager.addUndoStep(i), n < this.undoRedoManager.undoStepCount && this.eventListeners.statechange.forEach((function(o) {
          return o(new Oe(t));
        }));
      } else this.undoRedoManager.replaceLastUndoStep(i);
    }
  }, e.prototype.undo = function() {
    this.switchToSelectMode(), this.addUndoStep(), this.undoStep();
  }, e.prototype.undoStep = function() {
    var t = this, i = this.undoRedoManager.undo();
    i !== void 0 && (this.restoreState(i), this.addDefsToImage(), this.selectLastMarker(), this.eventListeners.statechange.forEach((function(a) {
      return a(new Oe(t));
    })));
  }, e.prototype.redo = function() {
    this.switchToSelectMode(), this.redoStep();
  }, e.prototype.redoStep = function() {
    var t = this, i = this.undoRedoManager.redo();
    i !== void 0 && (this.restoreState(i), this.addDefsToImage(), this.selectLastMarker(), this.eventListeners.statechange.forEach((function(a) {
      return a(new Oe(t));
    })));
  }, e.prototype.stepZoom = function() {
    var t = this.zoomSteps.indexOf(this.zoomLevel);
    this.zoomLevel = t < this.zoomSteps.length - 1 ? this.zoomSteps[t + 1] : this.zoomSteps[0];
  }, e.prototype.panTo = function(t) {
    this.contentDiv.scrollBy({ left: this.prevPanPoint.x - t.x, top: this.prevPanPoint.y - t.y }), this.prevPanPoint = t;
  }, e.prototype.startRenderAndClose = function() {
    return Cn(this, void 0, void 0, (function() {
      var t, i, a = this;
      return Rn(this, (function(n) {
        switch (n.label) {
          case 0:
            return [4, this.render()];
          case 1:
            return t = n.sent(), i = this.getState(), this.eventListeners.render.forEach((function(o) {
              return o(new sr(a, t, i));
            })), this.close(!0), [2];
        }
      }));
    }));
  }, e.prototype.getState = function(t) {
    t === !0 && this.setCurrentMarker();
    var i = { width: this.imageWidth, height: this.imageHeight, markers: [] };
    return this.markers.forEach((function(a) {
      return i.markers.push(a.getState());
    })), i;
  }, e.prototype.restoreState = function(t) {
    var i = this;
    for (this.markers.splice(0); this.markerImage.lastChild; ) this.markerImage.removeChild(this.markerImage.lastChild);
    t.markers.forEach((function(a) {
      var n = i._availableMarkerTypes.find((function(s) {
        return s.typeName === a.typeName;
      }));
      if (n !== void 0) {
        var o = i.addNewMarker(n);
        o.restoreState(a), i.addMarkerEvents(o), i.markers.push(o);
      }
    })), t.width && t.height && (t.width !== this.imageWidth || t.height !== this.imageHeight) && this.scaleMarkers(this.imageWidth / t.width, this.imageHeight / t.height), this.eventListeners.restorestate.forEach((function(a) {
      return a(new Oe(i));
    }));
  }, e.prototype.addNewMarker = function(t) {
    var i = z.createGroup();
    return this.markerImage.appendChild(i), new t(i, this.overlayContainer, this.settings);
  }, e.prototype.createNewMarker = function(t) {
    var i, a = this;
    (i = typeof t == "string" ? this._availableMarkerTypes.find((function(n) {
      return n.typeName === t;
    })) : t) && (this.setCurrentMarker(), this.addUndoStep(), this._currentMarker = this.addNewMarker(i), this.addMarkerEvents(this._currentMarker), this.markerImage.style.cursor = "crosshair", this.toolbar.setActiveMarkerButton(i.typeName), this.toolbox.setPanelButtons(this._currentMarker.toolboxPanels), this.eventListeners.markercreating.forEach((function(n) {
      return n(new He(a, a._currentMarker));
    })));
  }, e.prototype.addMarkerEvents = function(t) {
    t.onMarkerCreated = this.markerCreated, t.onColorChanged = this.colorChanged, t.onFillColorChanged = this.fillColorChanged, t.onStateChanged = this.markerStateChanged;
  }, e.prototype.markerCreated = function(t) {
    var i = this;
    this.mode = "select", this.markerImage.style.cursor = "default", this.markers.push(t), this.setCurrentMarker(t), t instanceof et && this.settings.newFreehandMarkerOnPointerUp ? this.createNewMarker(et) : this.toolbar.setSelectMode(), this.addUndoStep(), this.eventListeners.markercreate.forEach((function(a) {
      return a(new He(i, t));
    }));
  }, e.prototype.colorChanged = function(t) {
    this.settings.defaultColorsFollowCurrentColors && (this.settings.defaultColor = t, this.settings.defaultStrokeColor = t);
  }, e.prototype.fillColorChanged = function(t) {
    this.settings.defaultColorsFollowCurrentColors && (this.settings.defaultFillColor = t);
  }, e.prototype.markerStateChanged = function(t) {
    var i = this;
    this.eventListeners.markerchange.forEach((function(a) {
      return a(new He(i, t));
    }));
  }, e.prototype.setCurrentMarker = function(t) {
    var i = this;
    this._currentMarker !== t && this._currentMarker !== void 0 && (this._currentMarker.deselect(), this.toolbar.setCurrentMarker(), this.toolbox.setPanelButtons([]), this._isResizing || this.eventListeners.markerdeselect.forEach((function(a) {
      return a(new He(i, i._currentMarker));
    }))), this._currentMarker = t, this._currentMarker === void 0 || this._currentMarker.isSelected || (this._currentMarker.state !== "new" && this._currentMarker.select(), this.toolbar.setCurrentMarker(this._currentMarker), this.toolbox.setPanelButtons(this._currentMarker.toolboxPanels), this._isResizing || this.eventListeners.markerselect.forEach((function(a) {
      return a(new He(i, i._currentMarker));
    })));
  }, e.prototype.onPointerDown = function(t) {
    if (this._isFocused || this.focus(), this.touchPoints++, this.touchPoints === 1 || t.pointerType !== "touch") if (this._currentMarker === void 0 || this._currentMarker.state !== "new" && this._currentMarker.state !== "creating") {
      if (this.mode === "select") {
        var i = this.markers.find((function(a) {
          return a.ownsTarget(t.target);
        }));
        i !== void 0 ? (this.setCurrentMarker(i), this.isDragging = !0, this._currentMarker.pointerDown(this.clientToLocalCoordinates(t.clientX, t.clientY), t.target)) : (this.setCurrentMarker(), this.isDragging = !0, this.prevPanPoint = { x: t.clientX, y: t.clientY });
      }
    } else this.isDragging = !0, this._currentMarker.pointerDown(this.clientToLocalCoordinates(t.clientX, t.clientY));
  }, e.prototype.onDblClick = function(t) {
    if (this._isFocused || this.focus(), this.mode === "select") {
      var i = this.markers.find((function(a) {
        return a.ownsTarget(t.target);
      }));
      i !== void 0 && i !== this._currentMarker && this.setCurrentMarker(i), this._currentMarker !== void 0 ? this._currentMarker.dblClick(this.clientToLocalCoordinates(t.clientX, t.clientY), t.target) : this.setCurrentMarker();
    }
  }, e.prototype.onPointerMove = function(t) {
    this.touchPoints !== 1 && t.pointerType === "touch" || (this._currentMarker !== void 0 || this.isDragging) && (this._currentMarker !== void 0 && this._currentMarker.state === "edit" || t.preventDefault(), this._currentMarker !== void 0 ? this._currentMarker.manipulate(this.clientToLocalCoordinates(t.clientX, t.clientY)) : this.zoomLevel > 1 && this.panTo({ x: t.clientX, y: t.clientY }));
  }, e.prototype.onPointerUp = function(t) {
    this.touchPoints > 0 && this.touchPoints--, this.touchPoints === 0 && (this.isDragging && this._currentMarker !== void 0 && this._currentMarker.pointerUp(this.clientToLocalCoordinates(t.clientX, t.clientY)), this.isDragging = !1, this.addUndoStep());
  }, e.prototype.onPointerOut = function() {
    this.touchPoints > 0 && this.touchPoints--;
  }, e.prototype.onKeyUp = function(t) {
    this._currentMarker === void 0 || this.notesArea !== void 0 || t.key !== "Delete" && t.key !== "Backspace" || this.deleteSelectedMarker();
  }, e.prototype.clientToLocalCoordinates = function(t, i) {
    var a = this.markerImage.getBoundingClientRect(), n = a.width / this.imageWidth / this.zoomLevel, o = a.height / this.imageHeight / this.zoomLevel;
    return { x: (t - a.left) / this.zoomLevel / n, y: (i - a.top) / this.zoomLevel / o };
  }, e.prototype.onWindowResize = function() {
    this.positionUI();
  }, e.prototype.positionUI = function() {
    switch (this.setTopLeft(), this.settings.displayMode) {
      case "inline":
        var t = this.target.getClientRects(), i = t.length > 0 && t.item(0) && t.item(0).y > this.styles.settings.toolbarHeight ? this.target.offsetTop - this.styles.settings.toolbarHeight : 0;
        this.coverDiv.style.top = i + "px", this.coverDiv.style.left = this.target.offsetLeft.toString() + "px";
        break;
      case "popup":
        this.coverDiv.style.top = "0px", this.coverDiv.style.left = "0px", this.coverDiv.style.width = "100vw", this.coverDiv.style.height = this.windowHeight + "px", this.contentDiv.style.maxHeight = this.windowHeight - 2 * this.settings.popupMargin - 3.5 * this.styles.settings.toolbarHeight + "px";
    }
    this.positionMarkerImage(), this.positionLogo();
  }, e.prototype.addLicenseKey = function(t) {
    Oa.addKey(t);
  }, e.prototype.addEventListener = function(t, i) {
    this.eventListeners.addEventListener(t, i);
  }, e.prototype.removeEventListener = function(t, i) {
    this.eventListeners.removeEventListener(t, i);
  }, e.prototype.renderState = function(t) {
    this._silentRenderMode = !0, this.settings.displayMode = "inline", this.isOpen || this.show(), this.restoreState(t), this.startRenderAndClose(), this._silentRenderMode = !1;
  }, Object.defineProperty(e.prototype, "isFocused", { get: function() {
    return this._isFocused;
  }, enumerable: !1, configurable: !0 }), e.prototype.focus = function() {
    var t = this;
    this._isFocused || (this.attachWindowEvents(), this._isFocused = !0, this._previousCurrentMarker !== void 0 && this.setCurrentMarker(this._previousCurrentMarker), this.eventListeners.focus.forEach((function(i) {
      return i(new Oe(t));
    })));
  }, e.prototype.blur = function() {
    var t = this;
    this._isFocused && (this.detachWindowEvents(), this._isFocused = !1, this._previousCurrentMarker = this._currentMarker, this.setCurrentMarker(), this.eventListeners.blur.forEach((function(i) {
      return i(new Oe(t));
    })));
  }, e.instanceCounter = 0, e;
})();
const Dm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Activator: Oa,
  ArrowMarker: Bt,
  ArrowTypePanel: ar,
  CalloutMarker: yi,
  CaptionFrameMarker: nr,
  ColorPickerPanel: xe,
  CoverMarker: bi,
  CurveMarker: Hi,
  EllipseFrameMarker: Wi,
  EllipseMarker: Ut,
  EventListenerRepository: rr,
  FontFamilyPanel: ea,
  FrameMarker: Ft,
  FreehandMarker: et,
  HighlightMarker: Nt,
  LineMarker: Gt,
  LineStylePanel: qt,
  LineWidthPanel: wt,
  LinearMarkerBase: so,
  MarkerArea: Ba,
  MarkerAreaEvent: Oe,
  MarkerAreaRenderEvent: sr,
  MarkerBase: oo,
  MarkerEvent: He,
  MeasurementMarker: Ui,
  OpacityPanel: ro,
  RectangleMarker: no,
  RectangularBoxMarkerBase: $t,
  RectangularBoxMarkerGrips: tr,
  ResizeGrip: Ji,
  Settings: ir,
  Style: Fa,
  StyleClass: le,
  StyleManager: er,
  SvgHelper: z,
  TextMarker: ot,
  ToolboxPanel: St,
  TransformMatrix: ai
}, Symbol.toStringTag, { value: "Module" })), Om = {
  labelIdle: 'ፋይሎች ስበው እዚህ ጋር ይልቀቁት ወይም ፋይሉን <span class="filepond--label-action"> ይምረጡ </span>',
  labelInvalidField: "መስኩ ልክ ያልሆኑ ፋይሎችን ይዟል",
  labelFileWaitingForSize: "የፋይሉን መጠን በመጠባበቅ ላይ",
  labelFileSizeNotAvailable: "የፋይሉን መጠን ሊገኝ አልቻለም",
  labelFileLoading: "በማንበብ ላይ",
  labelFileLoadError: "በማንበብ ላይ ችግር ተፈጥሯል",
  labelFileProcessing: "ፋይሉን በመጫን ላይ",
  labelFileProcessingComplete: "ፋይሉን መጫን ተጠናቅቋል",
  labelFileProcessingAborted: "ፋይሉን መጫን ተቋርጧል",
  labelFileProcessingError: "ፋይሉን በመጫን ላይ ችግር ተፈጥሯል",
  labelFileProcessingRevertError: "ፈይሉን በመቀልበስ ላይ ችግር ተፈጥሯል",
  labelFileRemoveError: "በማጥፋት ላይ ችግር ተፈጥሯል",
  labelTapToCancel: "ለማቋረጥ ነካ ያድርጉ",
  labelTapToRetry: "ደግሞ ለመሞከር ነካ ያድርጉ",
  labelTapToUndo: "ወደነበረበት ለመመለስ ነካ ያድርጉ",
  labelButtonRemoveItem: "ላጥፋ",
  labelButtonAbortItemLoad: "ላቋርጥ",
  labelButtonRetryItemLoad: "ደግሜ ልሞክር",
  labelButtonAbortItemProcessing: "ይቅር",
  labelButtonUndoItemProcessing: "ወደነበረበት ልመልስ",
  labelButtonRetryItemProcessing: "ደግሜ ልሞክር",
  labelButtonProcessItem: "ልጫን",
  labelMaxFileSizeExceeded: "ፋይሉ ተልቋል",
  labelMaxFileSize: "የፋይል መጠን ከ {filesize} መብለጥ አይፈቀድም",
  labelMaxTotalFileSizeExceeded: "የሚፈቀደውን ጠቅላላ የፋይል መጠን አልፈዋል",
  labelMaxTotalFileSize: "ጠቅላላ የፋይል መጠን ከ {filesize} መብለጥ አይፈቀድም",
  labelFileTypeNotAllowed: "የተሳሳተ የፋይል አይነት ነው",
  fileValidateTypeLabelExpectedTypes: "የፋይል አይነቱ መሆን የሚገባው {allButLastType} እና {lastType} ነው",
  imageValidateSizeLabelFormatError: "የምስል አይነቱ ለመጫን አይሆንም",
  imageValidateSizeLabelImageSizeTooSmall: "ምስሉ በጣም አንሷል",
  imageValidateSizeLabelImageSizeTooBig: "ምስሉ በጣም ተልቋል",
  imageValidateSizeLabelExpectedMinSize: "ዝቅተኛው የምስል ልኬት {minWidth} × {minHeight} ነው",
  imageValidateSizeLabelExpectedMaxSize: "ከፍተኛው የምስል ልኬት {maxWidth} × {maxHeight} ነው",
  imageValidateSizeLabelImageResolutionTooLow: "የምስሉ ጥራት በጣም ዝቅተኛ ነው",
  imageValidateSizeLabelImageResolutionTooHigh: "የምስሉ ጥራት በጣም ከፍተኛ ነው",
  imageValidateSizeLabelExpectedMinResolution: "ዝቅተኛው የምስል ጥራት {minResolution} ነው",
  imageValidateSizeLabelExpectedMaxResolution: "ከፍተኛው የምስል ጥራት {maxResolution} ነው"
}, Fm = {
  labelIdle: 'اسحب و ادرج ملفاتك أو <span class="filepond--label-action"> تصفح </span>',
  labelInvalidField: "الحقل يحتوي على ملفات غير صالحة",
  labelFileWaitingForSize: "بانتظار الحجم",
  labelFileSizeNotAvailable: "الحجم غير متاح",
  labelFileLoading: "بالإنتظار",
  labelFileLoadError: "حدث خطأ أثناء التحميل",
  labelFileProcessing: "يتم الرفع",
  labelFileProcessingComplete: "تم الرفع",
  labelFileProcessingAborted: "تم إلغاء الرفع",
  labelFileProcessingError: "حدث خطأ أثناء الرفع",
  labelFileProcessingRevertError: "حدث خطأ أثناء التراجع",
  labelFileRemoveError: "حدث خطأ أثناء الحذف",
  labelTapToCancel: "انقر للإلغاء",
  labelTapToRetry: "انقر لإعادة المحاولة",
  labelTapToUndo: "انقر للتراجع",
  labelButtonRemoveItem: "مسح",
  labelButtonAbortItemLoad: "إلغاء",
  labelButtonRetryItemLoad: "إعادة",
  labelButtonAbortItemProcessing: "إلغاء",
  labelButtonUndoItemProcessing: "تراجع",
  labelButtonRetryItemProcessing: "إعادة",
  labelButtonProcessItem: "رفع",
  labelMaxFileSizeExceeded: "الملف كبير جدا",
  labelMaxFileSize: "حجم الملف الأقصى: {filesize}",
  labelMaxTotalFileSizeExceeded: "تم تجاوز الحد الأقصى للحجم الإجمالي",
  labelMaxTotalFileSize: "الحد الأقصى لحجم الملف: {filesize}",
  labelFileTypeNotAllowed: "ملف من نوع غير صالح",
  fileValidateTypeLabelExpectedTypes: "تتوقع {allButLastType} من {lastType}",
  imageValidateSizeLabelFormatError: "نوع الصورة غير مدعوم",
  imageValidateSizeLabelImageSizeTooSmall: "الصورة صغير جدا",
  imageValidateSizeLabelImageSizeTooBig: "الصورة كبيرة جدا",
  imageValidateSizeLabelExpectedMinSize: "الحد الأدنى للأبعاد هو: {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "الحد الأقصى للأبعاد هو: {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "الدقة ضعيفة جدا",
  imageValidateSizeLabelImageResolutionTooHigh: "الدقة مرتفعة جدا",
  imageValidateSizeLabelExpectedMinResolution: "أقل دقة: {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "أقصى دقة: {maxResolution}"
}, Bm = {
  labelIdle: 'Faylınızı Sürüşdürün & Buraxın ya da <span class="filepond--label-action"> Seçin </span>',
  labelInvalidField: "Sahədə etibarsız fayllar var",
  labelFileWaitingForSize: "Ölçü hesablanır",
  labelFileSizeNotAvailable: "Ölçü mövcud deyil",
  labelFileLoading: "Yüklənir",
  labelFileLoadError: "Yükləmə əsnasında xəta baş verdi",
  labelFileProcessing: "Yüklənir",
  labelFileProcessingComplete: "Yükləmə tamamlandı",
  labelFileProcessingAborted: "Yükləmə ləğv edildi",
  labelFileProcessingError: "Yükəyərkən xəta baş verdi",
  labelFileProcessingRevertError: "Geri çəkərkən xəta baş verdi",
  labelFileRemoveError: "Çıxararkən xəta baş verdi",
  labelTapToCancel: "İmtina etmək üçün klikləyin",
  labelTapToRetry: "Təkrar yoxlamaq üçün klikləyin",
  labelTapToUndo: "Geri almaq üçün klikləyin",
  labelButtonRemoveItem: "Çıxar",
  labelButtonAbortItemLoad: "İmtina Et",
  labelButtonRetryItemLoad: "Təkrar yoxla",
  labelButtonAbortItemProcessing: "İmtina et",
  labelButtonUndoItemProcessing: "Geri Al",
  labelButtonRetryItemProcessing: "Təkrar yoxla",
  labelButtonProcessItem: "Yüklə",
  labelMaxFileSizeExceeded: "Fayl çox böyükdür",
  labelMaxFileSize: "Ən böyük fayl ölçüsü: {filesize}",
  labelMaxTotalFileSizeExceeded: "Maksimum ölçü keçildi",
  labelMaxTotalFileSize: "Maksimum fayl ölçüsü :{filesize}",
  labelFileTypeNotAllowed: "Etibarsız fayl tipi",
  fileValidateTypeLabelExpectedTypes: "Bu {allButLastType} ya da bu fayl olması lazımdır: {lastType}",
  imageValidateSizeLabelFormatError: "Şəkil tipi dəstəklənmir",
  imageValidateSizeLabelImageSizeTooSmall: "Şəkil çox kiçik",
  imageValidateSizeLabelImageSizeTooBig: "Şəkil çox böyük",
  imageValidateSizeLabelExpectedMinSize: "Minimum ölçü {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maksimum ölçü {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Görüntü imkanı çox aşağı",
  imageValidateSizeLabelImageResolutionTooHigh: "Görüntü imkanı çox yüksək",
  imageValidateSizeLabelExpectedMinResolution: "Minimum görüntü imkanı {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maximum görüntü imkanı {maxResolution}"
}, Nm = {
  labelIdle: 'Arrossega i deixa anar els teus fitxers o <span class="filepond--label-action"> Navega </span>',
  labelInvalidField: "El camp conté fitxers invàlids",
  labelFileWaitingForSize: "Esperant mida",
  labelFileSizeNotAvailable: "Mida no disponible",
  labelFileLoading: "Carregant",
  labelFileLoadError: "Error durant la càrrega",
  labelFileProcessing: "Pujant",
  labelFileProcessingComplete: "Pujada completada",
  labelFileProcessingAborted: "Pujada cancel·lada",
  labelFileProcessingError: "Error durant la pujada",
  labelFileProcessingRevertError: "Error durant la reversió",
  labelFileRemoveError: "Error durant l'eliminació",
  labelTapToCancel: "toca per cancel·lar",
  labelTapToRetry: "toca per reintentar",
  labelTapToUndo: "toca per desfer",
  labelButtonRemoveItem: "Eliminar",
  labelButtonAbortItemLoad: "Cancel·lar",
  labelButtonRetryItemLoad: "Reintentar",
  labelButtonAbortItemProcessing: "Cancel·lar",
  labelButtonUndoItemProcessing: "Desfer",
  labelButtonRetryItemProcessing: "Reintentar",
  labelButtonProcessItem: "Pujar",
  labelMaxFileSizeExceeded: "El fitxer és massa gran",
  labelMaxFileSize: "La mida màxima del fitxer és {filesize}",
  labelMaxTotalFileSizeExceeded: "Mida màxima total excedida",
  labelMaxTotalFileSize: "La mida màxima total del fitxer és {filesize}",
  labelFileTypeNotAllowed: "Fitxer de tipus invàlid",
  fileValidateTypeLabelExpectedTypes: "Espera {allButLastType} o {lastType}",
  imageValidateSizeLabelFormatError: "Tipus d'imatge no suportada",
  imageValidateSizeLabelImageSizeTooSmall: "La imatge és massa petita",
  imageValidateSizeLabelImageSizeTooBig: "La imatge és massa gran",
  imageValidateSizeLabelExpectedMinSize: "La mida mínima és {minWidth} x {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "La mida màxima és {maxWidth} x {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "La resolució és massa baixa",
  imageValidateSizeLabelImageResolutionTooHigh: "La resolució és massa alta",
  imageValidateSizeLabelExpectedMinResolution: "La resolució mínima és {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "La resolució màxima és {maxResolution}"
}, Vm = {
  labelIdle: 'پەڕگەکان فڕێ بدە ئێرە بۆ بارکردن یان <span class="filepond--label-action"> هەڵبژێرە </span>',
  labelInvalidField: "پەڕگەی نادروستی تێدایە",
  labelFileWaitingForSize: "چاوەڕوانیی قەبارە",
  labelFileSizeNotAvailable: "قەبارە بەردەست نیە",
  labelFileLoading: "بارکردن",
  labelFileLoadError: "هەڵە لەماوەی بارکردن",
  labelFileProcessing: "بارکردن",
  labelFileProcessingComplete: "بارکردن تەواو بوو",
  labelFileProcessingAborted: "بارکردن هەڵوەشایەوە",
  labelFileProcessingError: "هەڵە لەکاتی بارکردندا",
  labelFileProcessingRevertError: "هەڵە لە کاتی گەڕانەوە",
  labelFileRemoveError: "هەڵە لە کاتی سڕینەوە",
  labelTapToCancel: "بۆ هەڵوەشاندنەوە Tab دابگرە",
  labelTapToRetry: "tap دابگرە بۆ دووبارەکردنەوە",
  labelTapToUndo: "tap دابگرە بۆ گەڕاندنەوە",
  labelButtonRemoveItem: "سڕینەوە",
  labelButtonAbortItemLoad: "هەڵوەشاندنەوە",
  labelButtonRetryItemLoad: "هەوڵدانەوە",
  labelButtonAbortItemProcessing: "پەشیمانبوونەوە",
  labelButtonUndoItemProcessing: "گەڕاندنەوە",
  labelButtonRetryItemProcessing: "هەوڵدانەوە",
  labelButtonProcessItem: "بارکردن",
  labelMaxFileSizeExceeded: "پەڕگە زۆر گەورەیە",
  labelMaxFileSize: "زۆرترین قەبارە {filesize}",
  labelMaxTotalFileSizeExceeded: "زۆرترین قەبارەی کۆی گشتی تێپەڕێندرا",
  labelMaxTotalFileSize: "زۆرترین قەبارەی کۆی پەڕگە {filesize}",
  labelFileTypeNotAllowed: "جۆری پەڕگەکە نادروستە",
  fileValidateTypeLabelExpectedTypes: "جگە لە {allButLastType} یان {lastType}",
  imageValidateSizeLabelFormatError: "جۆری وێنە پاڵپشتیی نەکراوە",
  imageValidateSizeLabelImageSizeTooSmall: "وێنەکە زۆر بچووکە",
  imageValidateSizeLabelImageSizeTooBig: "وێنەکە زۆر گەورەیە",
  imageValidateSizeLabelExpectedMinSize: "کەمترین قەبارە {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "زۆرترین قەبارە {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "وردبینییەکەی زۆر کەمە",
  imageValidateSizeLabelImageResolutionTooHigh: "وردبینییەکەی زۆر بەرزە",
  imageValidateSizeLabelExpectedMinResolution: "کەمترین وردبینیی {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "زۆرترین وردبینی {maxResolution}"
}, Gm = {
  labelIdle: 'Přetáhněte soubor sem (drag&drop) nebo <span class="filepond--label-action"> Vyhledat </span>',
  labelInvalidField: "Pole obsahuje chybné soubory",
  labelFileWaitingForSize: "Zjišťuje se velikost",
  labelFileSizeNotAvailable: "Velikost není známá",
  labelFileLoading: "Přenáší se",
  labelFileLoadError: "Chyba při přenosu",
  labelFileProcessing: "Probíhá upload",
  labelFileProcessingComplete: "Upload dokončen",
  labelFileProcessingAborted: "Upload stornován",
  labelFileProcessingError: "Chyba při uploadu",
  labelFileProcessingRevertError: "Chyba při obnově",
  labelFileRemoveError: "Chyba při odstranění",
  labelTapToCancel: "klepněte pro storno",
  labelTapToRetry: "klepněte pro opakování",
  labelTapToUndo: "klepněte pro vrácení",
  labelButtonRemoveItem: "Odstranit",
  labelButtonAbortItemLoad: "Storno",
  labelButtonRetryItemLoad: "Opakovat",
  labelButtonAbortItemProcessing: "Zpět",
  labelButtonUndoItemProcessing: "Vrátit",
  labelButtonRetryItemProcessing: "Opakovat",
  labelButtonProcessItem: "Upload",
  labelMaxFileSizeExceeded: "Soubor je příliš velký",
  labelMaxFileSize: "Největší velikost souboru je {filesize}",
  labelMaxTotalFileSizeExceeded: "Překročena maximální celková velikost souboru",
  labelMaxTotalFileSize: "Maximální celková velikost souboru je {filesize}",
  labelFileTypeNotAllowed: "Soubor je nesprávného typu",
  fileValidateTypeLabelExpectedTypes: "Očekává se {allButLastType} nebo {lastType}",
  imageValidateSizeLabelFormatError: "Obrázek tohoto typu není podporován",
  imageValidateSizeLabelImageSizeTooSmall: "Obrázek je příliš malý",
  imageValidateSizeLabelImageSizeTooBig: "Obrázek je příliš velký",
  imageValidateSizeLabelExpectedMinSize: "Minimální rozměr je {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maximální rozměr je {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Rozlišení je příliš malé",
  imageValidateSizeLabelImageResolutionTooHigh: "Rozlišení je příliš velké",
  imageValidateSizeLabelExpectedMinResolution: "Minimální rozlišení je {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maximální rozlišení je {maxResolution}"
}, Um = {
  labelIdle: 'Træk & slip filer eller <span class = "filepond - label-action"> Gennemse </span>',
  labelInvalidField: "Felt indeholder ugyldige filer",
  labelFileWaitingForSize: "Venter på størrelse",
  labelFileSizeNotAvailable: "Størrelse ikke tilgængelig",
  labelFileLoading: "Loader",
  labelFileLoadError: "Load fejlede",
  labelFileProcessing: "Uploader",
  labelFileProcessingComplete: "Upload færdig",
  labelFileProcessingAborted: "Upload annulleret",
  labelFileProcessingError: "Upload fejlede",
  labelFileProcessingRevertError: "Fortryd fejlede",
  labelFileRemoveError: "Fjern fejlede",
  labelTapToCancel: "tryk for at annullere",
  labelTapToRetry: "tryk for at prøve igen",
  labelTapToUndo: "tryk for at fortryde",
  labelButtonRemoveItem: "Fjern",
  labelButtonAbortItemLoad: "Annuller",
  labelButtonRetryItemLoad: "Forsøg igen",
  labelButtonAbortItemProcessing: "Annuller",
  labelButtonUndoItemProcessing: "Fortryd",
  labelButtonRetryItemProcessing: "Prøv igen",
  labelButtonProcessItem: "Upload",
  labelMaxFileSizeExceeded: "Filen er for stor",
  labelMaxFileSize: "Maksimal filstørrelse er {filesize}",
  labelMaxTotalFileSizeExceeded: "Maksimal totalstørrelse overskredet",
  labelMaxTotalFileSize: "Maksimal total filstørrelse er {filesize}",
  labelFileTypeNotAllowed: "Ugyldig filtype",
  fileValidateTypeLabelExpectedTypes: "Forventer {allButLastType} eller {lastType}",
  imageValidateSizeLabelFormatError: "Ugyldigt format",
  imageValidateSizeLabelImageSizeTooSmall: "Billedet er for lille",
  imageValidateSizeLabelImageSizeTooBig: "Billedet er for stort",
  imageValidateSizeLabelExpectedMinSize: "Minimum størrelse er {minBredde} × {minHøjde}",
  imageValidateSizeLabelExpectedMaxSize: "Maksimal størrelse er {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "For lav opløsning",
  imageValidateSizeLabelImageResolutionTooHigh: "For høj opløsning",
  imageValidateSizeLabelExpectedMinResolution: "Minimum opløsning er {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maksimal opløsning er {maxResolution}"
}, Wm = {
  labelIdle: 'Dateien ablegen oder <span class="filepond--label-action"> auswählen </span>',
  labelInvalidField: "Feld beinhaltet ungültige Dateien",
  labelFileWaitingForSize: "Dateigröße berechnen",
  labelFileSizeNotAvailable: "Dateigröße nicht verfügbar",
  labelFileLoading: "Laden",
  labelFileLoadError: "Fehler beim Laden",
  labelFileProcessing: "Upload läuft",
  labelFileProcessingComplete: "Upload abgeschlossen",
  labelFileProcessingAborted: "Upload abgebrochen",
  labelFileProcessingError: "Fehler beim Upload",
  labelFileProcessingRevertError: "Fehler beim Wiederherstellen",
  labelFileRemoveError: "Fehler beim Löschen",
  labelTapToCancel: "abbrechen",
  labelTapToRetry: "erneut versuchen",
  labelTapToUndo: "rückgängig",
  labelButtonRemoveItem: "Entfernen",
  labelButtonAbortItemLoad: "Verwerfen",
  labelButtonRetryItemLoad: "Erneut versuchen",
  labelButtonAbortItemProcessing: "Abbrechen",
  labelButtonUndoItemProcessing: "Rückgängig",
  labelButtonRetryItemProcessing: "Erneut versuchen",
  labelButtonProcessItem: "Upload",
  labelMaxFileSizeExceeded: "Datei ist zu groß",
  labelMaxFileSize: "Maximale Dateigröße: {filesize}",
  labelMaxTotalFileSizeExceeded: "Maximale gesamte Dateigröße überschritten",
  labelMaxTotalFileSize: "Maximale gesamte Dateigröße: {filesize}",
  labelFileTypeNotAllowed: "Dateityp ungültig",
  fileValidateTypeLabelExpectedTypes: "Erwartet {allButLastType} oder {lastType}",
  imageValidateSizeLabelFormatError: "Bildtyp nicht unterstützt",
  imageValidateSizeLabelImageSizeTooSmall: "Bild ist zu klein",
  imageValidateSizeLabelImageSizeTooBig: "Bild ist zu groß",
  imageValidateSizeLabelExpectedMinSize: "Mindestgröße: {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maximale Größe: {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Auflösung ist zu niedrig",
  imageValidateSizeLabelImageResolutionTooHigh: "Auflösung ist zu hoch",
  imageValidateSizeLabelExpectedMinResolution: "Mindestauflösung: {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maximale Auflösung: {maxResolution}"
}, Hm = {
  labelIdle: 'Σύρετε τα αρχεία σας στο πλαίσιο ή <span class="filepond--label-action"> Επιλέξτε </span>',
  labelInvalidField: "Το πεδίο περιέχει μη έγκυρα αρχεία",
  labelFileWaitingForSize: "Σε αναμονή για το μέγεθος",
  labelFileSizeNotAvailable: "Μέγεθος μη διαθέσιμο",
  labelFileLoading: "Φόρτωση σε εξέλιξη",
  labelFileLoadError: "Σφάλμα κατά τη φόρτωση",
  labelFileProcessing: "Επεξεργασία",
  labelFileProcessingComplete: "Η επεξεργασία ολοκληρώθηκε",
  labelFileProcessingAborted: "Η επεξεργασία ακυρώθηκε",
  labelFileProcessingError: "Σφάλμα κατά την επεξεργασία",
  labelFileProcessingRevertError: "Σφάλμα κατά την επαναφορά",
  labelFileRemoveError: "Σφάλμα κατά την διαγραφή",
  labelTapToCancel: "πατήστε για ακύρωση",
  labelTapToRetry: "πατήστε για επανάληψη",
  labelTapToUndo: "πατήστε για αναίρεση",
  labelButtonRemoveItem: "Αφαίρεση",
  labelButtonAbortItemLoad: "Ακύρωση",
  labelButtonRetryItemLoad: "Επανάληψη",
  labelButtonAbortItemProcessing: "Ακύρωση",
  labelButtonUndoItemProcessing: "Αναίρεση",
  labelButtonRetryItemProcessing: "Επανάληψη",
  labelButtonProcessItem: "Μεταφόρτωση",
  labelMaxFileSizeExceeded: "Το αρχείο είναι πολύ μεγάλο",
  labelMaxFileSize: "Το μέγιστο μέγεθος αρχείου είναι {filesize}",
  labelMaxTotalFileSizeExceeded: "Υπέρβαση του μέγιστου συνολικού μεγέθους",
  labelMaxTotalFileSize: "Το μέγιστο συνολικό μέγεθος αρχείων είναι {filesize}",
  labelFileTypeNotAllowed: "Μη έγκυρος τύπος αρχείου",
  fileValidateTypeLabelExpectedTypes: "Τα αποδεκτά αρχεία είναι {allButLastType} ή {lastType}",
  imageValidateSizeLabelFormatError: "Ο τύπος της εικόνας δεν υποστηρίζεται",
  imageValidateSizeLabelImageSizeTooSmall: "Η εικόνα είναι πολύ μικρή",
  imageValidateSizeLabelImageSizeTooBig: "Η εικόνα είναι πολύ μεγάλη",
  imageValidateSizeLabelExpectedMinSize: "Το ελάχιστο αποδεκτό μέγεθος είναι {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Το μέγιστο αποδεκτό μέγεθος είναι {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Η ανάλυση της εικόνας είναι πολύ χαμηλή",
  imageValidateSizeLabelImageResolutionTooHigh: "Η ανάλυση της εικόνας είναι πολύ υψηλή",
  imageValidateSizeLabelExpectedMinResolution: "Η ελάχιστη αποδεκτή ανάλυση είναι {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Η μέγιστη αποδεκτή ανάλυση είναι {maxResolution}"
}, jm = {
  labelIdle: 'Drag & Drop your files or <span class="filepond--label-action"> Browse </span>',
  labelInvalidField: "Field contains invalid files",
  labelFileWaitingForSize: "Waiting for size",
  labelFileSizeNotAvailable: "Size not available",
  labelFileLoading: "Loading",
  labelFileLoadError: "Error during load",
  labelFileProcessing: "Uploading",
  labelFileProcessingComplete: "Upload complete",
  labelFileProcessingAborted: "Upload cancelled",
  labelFileProcessingError: "Error during upload",
  labelFileProcessingRevertError: "Error during revert",
  labelFileRemoveError: "Error during remove",
  labelTapToCancel: "tap to cancel",
  labelTapToRetry: "tap to retry",
  labelTapToUndo: "tap to undo",
  labelButtonRemoveItem: "Remove",
  labelButtonAbortItemLoad: "Abort",
  labelButtonRetryItemLoad: "Retry",
  labelButtonAbortItemProcessing: "Cancel",
  labelButtonUndoItemProcessing: "Undo",
  labelButtonRetryItemProcessing: "Retry",
  labelButtonProcessItem: "Upload",
  labelMaxFileSizeExceeded: "File is too large",
  labelMaxFileSize: "Maximum file size is {filesize}",
  labelMaxTotalFileSizeExceeded: "Maximum total size exceeded",
  labelMaxTotalFileSize: "Maximum total file size is {filesize}",
  labelFileTypeNotAllowed: "File of invalid type",
  fileValidateTypeLabelExpectedTypes: "Expects {allButLastType} or {lastType}",
  imageValidateSizeLabelFormatError: "Image type not supported",
  imageValidateSizeLabelImageSizeTooSmall: "Image is too small",
  imageValidateSizeLabelImageSizeTooBig: "Image is too big",
  imageValidateSizeLabelExpectedMinSize: "Minimum size is {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maximum size is {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Resolution is too low",
  imageValidateSizeLabelImageResolutionTooHigh: "Resolution is too high",
  imageValidateSizeLabelExpectedMinResolution: "Minimum resolution is {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maximum resolution is {maxResolution}"
}, Ym = {
  labelIdle: 'Arrastra y suelta tus archivos o <span class = "filepond--label-action"> Examina <span>',
  labelInvalidField: "El campo contiene archivos inválidos",
  labelFileWaitingForSize: "Esperando tamaño",
  labelFileSizeNotAvailable: "Tamaño no disponible",
  labelFileLoading: "Cargando",
  labelFileLoadError: "Error durante la carga",
  labelFileProcessing: "Subiendo",
  labelFileProcessingComplete: "Subida completa",
  labelFileProcessingAborted: "Subida cancelada",
  labelFileProcessingError: "Error durante la subida",
  labelFileProcessingRevertError: "Error durante la reversión",
  labelFileRemoveError: "Error durante la eliminación",
  labelTapToCancel: "toca para cancelar",
  labelTapToRetry: "tocar para reintentar",
  labelTapToUndo: "tocar para deshacer",
  labelButtonRemoveItem: "Eliminar",
  labelButtonAbortItemLoad: "Cancelar",
  labelButtonRetryItemLoad: "Reintentar",
  labelButtonAbortItemProcessing: "Cancelar",
  labelButtonUndoItemProcessing: "Deshacer",
  labelButtonRetryItemProcessing: "Reintentar",
  labelButtonProcessItem: "Subir",
  labelMaxFileSizeExceeded: "El archivo es demasiado grande",
  labelMaxFileSize: "El tamaño máximo del archivo es {filesize}",
  labelMaxTotalFileSizeExceeded: "Tamaño total máximo excedido",
  labelMaxTotalFileSize: "El tamaño total máximo del archivo es {filesize}",
  labelFileTypeNotAllowed: "Archivo de tipo inválido",
  fileValidateTypeLabelExpectedTypes: "Espera {allButLastType} o {lastType}",
  imageValidateSizeLabelFormatError: "Tipo de imagen no soportada",
  imageValidateSizeLabelImageSizeTooSmall: "La imagen es demasiado pequeña",
  imageValidateSizeLabelImageSizeTooBig: "La imagen es demasiado grande",
  imageValidateSizeLabelExpectedMinSize: "El tamaño mínimo es {minWidth} x {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "El tamaño máximo es {maxWidth} x {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "La resolución es demasiado baja",
  imageValidateSizeLabelImageResolutionTooHigh: "La resolución es demasiado alta",
  imageValidateSizeLabelExpectedMinResolution: "La resolución mínima es {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "La resolución máxima es {maxResolution}"
}, $m = {
  labelIdle: 'فایل را اینجا بکشید و رها کنید، یا <span class="filepond--label-action"> جستجو کنید </span>',
  labelInvalidField: "فیلد دارای فایل های نامعتبر است",
  labelFileWaitingForSize: "Waiting for size",
  labelFileSizeNotAvailable: "حجم فایل مجاز نیست",
  labelFileLoading: "درحال بارگذاری",
  labelFileLoadError: "خطا در زمان اجرا",
  labelFileProcessing: "درحال بارگذاری",
  labelFileProcessingComplete: "بارگذاری کامل شد",
  labelFileProcessingAborted: "بارگذاری لغو شد",
  labelFileProcessingError: "خطا در زمان بارگذاری",
  labelFileProcessingRevertError: "خطا در زمان حذف",
  labelFileRemoveError: "خطا در زمان حذف",
  labelTapToCancel: "برای لغو ضربه بزنید",
  labelTapToRetry: "برای تکرار کلیک کنید",
  labelTapToUndo: "برای برگشت کلیک کنید",
  labelButtonRemoveItem: "حذف",
  labelButtonAbortItemLoad: "لغو",
  labelButtonRetryItemLoad: "تکرار",
  labelButtonAbortItemProcessing: "لغو",
  labelButtonUndoItemProcessing: "برگشت",
  labelButtonRetryItemProcessing: "تکرار",
  labelButtonProcessItem: "بارگذاری",
  labelMaxFileSizeExceeded: "فایل بسیار حجیم است",
  labelMaxFileSize: "حداکثر مجاز فایل {filesize} است",
  labelMaxTotalFileSizeExceeded: "از حداکثر حجم فایل بیشتر شد",
  labelMaxTotalFileSize: "حداکثر حجم فایل {filesize} است",
  labelFileTypeNotAllowed: "نوع فایل نامعتبر است",
  fileValidateTypeLabelExpectedTypes: "در انتظار {allButLastType} یا {lastType}",
  imageValidateSizeLabelFormatError: "فرمت تصویر پشتیبانی نمی شود",
  imageValidateSizeLabelImageSizeTooSmall: "تصویر بسیار کوچک است",
  imageValidateSizeLabelImageSizeTooBig: "تصویر بسیار بزرگ است",
  imageValidateSizeLabelExpectedMinSize: "حداقل اندازه {minWidth} × {minHeight} است",
  imageValidateSizeLabelExpectedMaxSize: "حداکثر اندازه {maxWidth} × {maxHeight} است",
  imageValidateSizeLabelImageResolutionTooLow: "وضوح تصویر بسیار کم است",
  imageValidateSizeLabelImageResolutionTooHigh: "وضوع تصویر بسیار زیاد است",
  imageValidateSizeLabelExpectedMinResolution: "حداقل وضوح تصویر {minResolution} است",
  imageValidateSizeLabelExpectedMaxResolution: "حداکثر وضوح تصویر {maxResolution} است"
}, qm = {
  labelIdle: 'Vedä ja pudota tiedostoja tai <span class="filepond--label-action"> Selaa </span>',
  labelInvalidField: "Kentässä on virheellisiä tiedostoja",
  labelFileWaitingForSize: "Odotetaan kokoa",
  labelFileSizeNotAvailable: "Kokoa ei saatavilla",
  labelFileLoading: "Ladataan",
  labelFileLoadError: "Virhe latauksessa",
  labelFileProcessing: "Lähetetään",
  labelFileProcessingComplete: "Lähetys valmis",
  labelFileProcessingAborted: "Lähetys peruttu",
  labelFileProcessingError: "Virhe lähetyksessä",
  labelFileProcessingRevertError: "Virhe palautuksessa",
  labelFileRemoveError: "Virhe poistamisessa",
  labelTapToCancel: "peruuta napauttamalla",
  labelTapToRetry: "yritä uudelleen napauttamalla",
  labelTapToUndo: "kumoa napauttamalla",
  labelButtonRemoveItem: "Poista",
  labelButtonAbortItemLoad: "Keskeytä",
  labelButtonRetryItemLoad: "Yritä uudelleen",
  labelButtonAbortItemProcessing: "Peruuta",
  labelButtonUndoItemProcessing: "Kumoa",
  labelButtonRetryItemProcessing: "Yritä uudelleen",
  labelButtonProcessItem: "Lähetä",
  labelMaxFileSizeExceeded: "Tiedoston koko on liian suuri",
  labelMaxFileSize: "Tiedoston maksimikoko on {filesize}",
  labelMaxTotalFileSizeExceeded: "Tiedostojen yhdistetty maksimikoko ylitetty",
  labelMaxTotalFileSize: "Tiedostojen yhdistetty maksimikoko on {filesize}",
  labelFileTypeNotAllowed: "Tiedostotyyppiä ei sallita",
  fileValidateTypeLabelExpectedTypes: "Sallitaan {allButLastType} tai {lastType}",
  imageValidateSizeLabelFormatError: "Kuvatyyppiä ei tueta",
  imageValidateSizeLabelImageSizeTooSmall: "Kuva on liian pieni",
  imageValidateSizeLabelImageSizeTooBig: "Kuva on liian suuri",
  imageValidateSizeLabelExpectedMinSize: "Minimikoko on {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maksimikoko on {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Resoluutio on liian pieni",
  imageValidateSizeLabelImageResolutionTooHigh: "Resoluutio on liian suuri",
  imageValidateSizeLabelExpectedMinResolution: "Minimiresoluutio on {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maksimiresoluutio on {maxResolution}"
}, Xm = {
  labelIdle: 'Faites glisser vos fichiers ou <span class = "filepond--label-action"> Parcourir </span>',
  labelInvalidField: "Le champ contient des fichiers invalides",
  labelFileWaitingForSize: "En attente de taille",
  labelFileSizeNotAvailable: "Taille non disponible",
  labelFileLoading: "Chargement",
  labelFileLoadError: "Erreur durant le chargement",
  labelFileProcessing: "Traitement",
  labelFileProcessingComplete: "Traitement effectué",
  labelFileProcessingAborted: "Traitement interrompu",
  labelFileProcessingError: "Erreur durant le traitement",
  labelFileProcessingRevertError: "Erreur durant la restauration",
  labelFileRemoveError: "Erreur durant la suppression",
  labelTapToCancel: "appuyer pour annuler",
  labelTapToRetry: "appuyer pour réessayer",
  labelTapToUndo: "appuyer pour revenir en arrière",
  labelButtonRemoveItem: "Retirer",
  labelButtonAbortItemLoad: "Annuler",
  labelButtonRetryItemLoad: "Recommencer",
  labelButtonAbortItemProcessing: "Annuler",
  labelButtonUndoItemProcessing: "Revenir en arrière",
  labelButtonRetryItemProcessing: "Recommencer",
  labelButtonProcessItem: "Transférer",
  labelMaxFileSizeExceeded: "Le fichier est trop volumineux",
  labelMaxFileSize: "La taille maximale de fichier est {filesize}",
  labelMaxTotalFileSizeExceeded: "Taille totale maximale dépassée",
  labelMaxTotalFileSize: "La taille totale maximale des fichiers est {filesize}",
  labelFileTypeNotAllowed: "Fichier non valide",
  fileValidateTypeLabelExpectedTypes: "Attendu {allButLastType} ou {lastType}",
  imageValidateSizeLabelFormatError: "Type d'image non pris en charge",
  imageValidateSizeLabelImageSizeTooSmall: "L'image est trop petite",
  imageValidateSizeLabelImageSizeTooBig: "L'image est trop grande",
  imageValidateSizeLabelExpectedMinSize: "La taille minimale est {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "La taille maximale est {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "La résolution est trop faible",
  imageValidateSizeLabelImageResolutionTooHigh: "La résolution est trop élevée",
  imageValidateSizeLabelExpectedMinResolution: "La résolution minimale est {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "La résolution maximale est {maxResolution}"
}, Zm = {
  labelIdle: 'גרור ושחרר את הקבצים כאן או <span class="filepond--label-action"> לחץ כאן לבחירה </span>',
  labelInvalidField: "קובץ לא חוקי",
  labelFileWaitingForSize: "מחשב את גודל הקבצים",
  labelFileSizeNotAvailable: "לא ניתן לקבוע את גודל הקבצים",
  labelFileLoading: "טוען...",
  labelFileLoadError: "שגיאה ארעה בעת טעינת הקבצים",
  labelFileProcessing: "מעלה את הקבצים",
  labelFileProcessingComplete: "העלאת הקבצים הסתיימה",
  labelFileProcessingAborted: "העלאת הקבצים בוטלה",
  labelFileProcessingError: "שגיאה ארעה בעת העלאת הקבצים",
  labelFileProcessingRevertError: "שגיאה ארעה בעת שחזור הקבצים",
  labelFileRemoveError: "שגיאה ארעה בעת הסרת הקובץ",
  labelTapToCancel: "הקלק לביטול",
  labelTapToRetry: "הקלק לנסות שנית",
  labelTapToUndo: "הקלק לשחזר",
  labelButtonRemoveItem: "הסר",
  labelButtonAbortItemLoad: "בטל",
  labelButtonRetryItemLoad: "טען שנית",
  labelButtonAbortItemProcessing: "בטל",
  labelButtonUndoItemProcessing: "שחזר",
  labelButtonRetryItemProcessing: "נסה שנית",
  labelButtonProcessItem: "העלה קובץ",
  labelMaxFileSizeExceeded: "הקובץ גדול מדי",
  labelMaxFileSize: "גודל המירבי המותר הוא: {filesize}",
  labelMaxTotalFileSizeExceeded: "גודל הקבצים חורג מהכמות המותרת",
  labelMaxTotalFileSize: "הגודל המירבי של סך הקבצים: {filesize}",
  labelFileTypeNotAllowed: "קובץ מסוג זה אינו מותר",
  fileValidateTypeLabelExpectedTypes: "הקבצים המותרים הם {allButLastType} או {lastType}",
  imageValidateSizeLabelFormatError: "תמונה בפורמט זה אינה נתמכת",
  imageValidateSizeLabelImageSizeTooSmall: "תמונה זו קטנה מדי",
  imageValidateSizeLabelImageSizeTooBig: "תמונה זו גדולה מדי",
  imageValidateSizeLabelExpectedMinSize: "הגודל צריך להיות לפחות: {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "הגודל המרבי המותר: {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "הרזולוציה של תמונה זו נמוכה מדי",
  imageValidateSizeLabelImageResolutionTooHigh: "הרזולוציה של תמונה זו גבוהה מדי",
  imageValidateSizeLabelExpectedMinResolution: "הרזולוציה צריכה להיות לפחות: {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "הרזולוציה המירבית המותרת היא: {maxResolution}"
}, Km = {
  labelIdle: 'Ovdje "ispusti" datoteku ili <span class="filepond--label-action"> Pretraži </span>',
  labelInvalidField: "Polje sadrži neispravne datoteke",
  labelFileWaitingForSize: "Čekanje na veličinu datoteke",
  labelFileSizeNotAvailable: "Veličina datoteke nije dostupna",
  labelFileLoading: "Učitavanje",
  labelFileLoadError: "Greška tijekom učitavanja",
  labelFileProcessing: "Prijenos",
  labelFileProcessingComplete: "Prijenos završen",
  labelFileProcessingAborted: "Prijenos otkazan",
  labelFileProcessingError: "Greška tijekom prijenosa",
  labelFileProcessingRevertError: "Greška tijekom vraćanja",
  labelFileRemoveError: "Greška tijekom uklananja datoteke",
  labelTapToCancel: "Dodirni za prekid",
  labelTapToRetry: "Dodirni za ponovno",
  labelTapToUndo: "Dodirni za vraćanje",
  labelButtonRemoveItem: "Ukloni",
  labelButtonAbortItemLoad: "Odbaci",
  labelButtonRetryItemLoad: "Ponovi",
  labelButtonAbortItemProcessing: "Prekini",
  labelButtonUndoItemProcessing: "Vrati",
  labelButtonRetryItemProcessing: "Ponovi",
  labelButtonProcessItem: "Prijenos",
  labelMaxFileSizeExceeded: "Datoteka je prevelika",
  labelMaxFileSize: "Maksimalna veličina datoteke je {filesize}",
  labelMaxTotalFileSizeExceeded: "Maksimalna ukupna veličina datoteke prekoračena",
  labelMaxTotalFileSize: "Maksimalna ukupna veličina datoteke je {filesize}",
  labelFileTypeNotAllowed: "Tip datoteke nije podržan",
  fileValidateTypeLabelExpectedTypes: "Očekivan {allButLastType} ili {lastType}",
  imageValidateSizeLabelFormatError: "Tip slike nije podržan",
  imageValidateSizeLabelImageSizeTooSmall: "Slika je premala",
  imageValidateSizeLabelImageSizeTooBig: "Slika je prevelika",
  imageValidateSizeLabelExpectedMinSize: "Minimalna veličina je {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maksimalna veličina je {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Rezolucija je preniska",
  imageValidateSizeLabelImageResolutionTooHigh: "Rezolucija je previsoka",
  imageValidateSizeLabelExpectedMinResolution: "Minimalna rezolucija je {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maksimalna rezolucija je {maxResolution}"
}, Qm = {
  labelIdle: 'Mozgasd ide a fájlt a feltöltéshez, vagy <span class="filepond--label-action"> tallózás </span>',
  labelInvalidField: "A mező érvénytelen fájlokat tartalmaz",
  labelFileWaitingForSize: "Fáljméret kiszámolása",
  labelFileSizeNotAvailable: "A fájlméret nem elérhető",
  labelFileLoading: "Töltés",
  labelFileLoadError: "Hiba a betöltés során",
  labelFileProcessing: "Feltöltés",
  labelFileProcessingComplete: "Sikeres feltöltés",
  labelFileProcessingAborted: "A feltöltés megszakítva",
  labelFileProcessingError: "Hiba történt a feltöltés során",
  labelFileProcessingRevertError: "Hiba a visszaállítás során",
  labelFileRemoveError: "Hiba történt az eltávolítás során",
  labelTapToCancel: "koppints a törléshez",
  labelTapToRetry: "koppints az újrakezdéshez",
  labelTapToUndo: "koppints a visszavonáshoz",
  labelButtonRemoveItem: "Eltávolítás",
  labelButtonAbortItemLoad: "Megszakítás",
  labelButtonRetryItemLoad: "Újrapróbálkozás",
  labelButtonAbortItemProcessing: "Megszakítás",
  labelButtonUndoItemProcessing: "Visszavonás",
  labelButtonRetryItemProcessing: "Újrapróbálkozás",
  labelButtonProcessItem: "Feltöltés",
  labelMaxFileSizeExceeded: "A fájl túllépte a maximális méretet",
  labelMaxFileSize: "Maximális fájlméret: {filesize}",
  labelMaxTotalFileSizeExceeded: "Túllépte a maximális teljes méretet",
  labelMaxTotalFileSize: "A maximáis teljes fájlméret: {filesize}",
  labelFileTypeNotAllowed: "Érvénytelen típusú fájl",
  fileValidateTypeLabelExpectedTypes: "Engedélyezett típusok {allButLastType} vagy {lastType}",
  imageValidateSizeLabelFormatError: "A képtípus nem támogatott",
  imageValidateSizeLabelImageSizeTooSmall: "A kép túl kicsi",
  imageValidateSizeLabelImageSizeTooBig: "A kép túl nagy",
  imageValidateSizeLabelExpectedMinSize: "Minimum méret: {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maximum méret: {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "A felbontás túl alacsony",
  imageValidateSizeLabelImageResolutionTooHigh: "A felbontás túl magas",
  imageValidateSizeLabelExpectedMinResolution: "Minimáis felbontás: {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maximális felbontás: {maxResolution}"
}, Jm = {
  labelIdle: 'Seret & Jatuhkan berkas Anda atau <span class="filepond--label-action">Jelajahi</span>',
  labelInvalidField: "Isian berisi berkas yang tidak valid",
  labelFileWaitingForSize: "Menunggu ukuran berkas",
  labelFileSizeNotAvailable: "Ukuran berkas tidak tersedia",
  labelFileLoading: "Memuat",
  labelFileLoadError: "Kesalahan saat memuat",
  labelFileProcessing: "Mengunggah",
  labelFileProcessingComplete: "Pengunggahan selesai",
  labelFileProcessingAborted: "Pengunggahan dibatalkan",
  labelFileProcessingError: "Kesalahan saat pengunggahan",
  labelFileProcessingRevertError: "Kesalahan saat pemulihan",
  labelFileRemoveError: "Kesalahan saat penghapusan",
  labelTapToCancel: "ketuk untuk membatalkan",
  labelTapToRetry: "ketuk untuk mencoba lagi",
  labelTapToUndo: "ketuk untuk mengurungkan",
  labelButtonRemoveItem: "Hapus",
  labelButtonAbortItemLoad: "Batalkan",
  labelButtonRetryItemLoad: "Coba Kembali",
  labelButtonAbortItemProcessing: "Batalkan",
  labelButtonUndoItemProcessing: "Urungkan",
  labelButtonRetryItemProcessing: "Coba Kembali",
  labelButtonProcessItem: "Unggah",
  labelMaxFileSizeExceeded: "Berkas terlalu besar",
  labelMaxFileSize: "Ukuran berkas maksimum adalah {filesize}",
  labelMaxTotalFileSizeExceeded: "Jumlah berkas maksimum terlampaui",
  labelMaxTotalFileSize: "Jumlah berkas maksimum adalah {filesize}",
  labelFileTypeNotAllowed: "Jenis berkas tidak valid",
  fileValidateTypeLabelExpectedTypes: "Mengharapkan {allButLastType} atau {lastType}",
  imageValidateSizeLabelFormatError: "Jenis citra tidak didukung",
  imageValidateSizeLabelImageSizeTooSmall: "Citra terlalu kecil",
  imageValidateSizeLabelImageSizeTooBig: "Citra terlalu besar",
  imageValidateSizeLabelExpectedMinSize: "Ukuran minimum adalah {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Ukuran maksimum adalah {minWidth} × {minHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Resolusi terlalu rendah",
  imageValidateSizeLabelImageResolutionTooHigh: "Resolusi terlalu tinggi",
  imageValidateSizeLabelExpectedMinResolution: "Resolusi minimum adalah {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Resolusi maksimum adalah {maxResolution}"
}, eg = {
  labelIdle: 'Trascina e rilascia i tuoi file oppure <span class="filepond--label-action"> Sfoglia <span>',
  labelInvalidField: "Il campo contiene dei file non validi",
  labelFileWaitingForSize: "In attesa della dimensione",
  labelFileSizeNotAvailable: "Dimensione non disponibile",
  labelFileLoading: "Caricamento",
  labelFileLoadError: "Errore durante il caricamento",
  labelFileProcessing: "Caricamento",
  labelFileProcessingComplete: "Caricamento completato",
  labelFileProcessingAborted: "Caricamento cancellato",
  labelFileProcessingError: "Errore durante il caricamento",
  labelFileProcessingRevertError: "Errore durante il ripristino",
  labelFileRemoveError: "Errore durante l'eliminazione",
  labelTapToCancel: "tocca per cancellare",
  labelTapToRetry: "tocca per riprovare",
  labelTapToUndo: "tocca per ripristinare",
  labelButtonRemoveItem: "Elimina",
  labelButtonAbortItemLoad: "Cancella",
  labelButtonRetryItemLoad: "Ritenta",
  labelButtonAbortItemProcessing: "Cancella",
  labelButtonUndoItemProcessing: "Indietro",
  labelButtonRetryItemProcessing: "Ritenta",
  labelButtonProcessItem: "Carica",
  labelMaxFileSizeExceeded: "La dimensione del file è eccessiva",
  labelMaxFileSize: "La dimensione massima del file è {filesize}",
  labelMaxTotalFileSizeExceeded: "Dimensione totale massima superata",
  labelMaxTotalFileSize: "La dimensione massima totale dei file è {filesize}",
  labelFileTypeNotAllowed: "File non supportato",
  fileValidateTypeLabelExpectedTypes: "Aspetta {allButLastType} o {lastType}",
  imageValidateSizeLabelFormatError: "Tipo di immagine non supportata",
  imageValidateSizeLabelImageSizeTooSmall: "L'immagine è troppo piccola",
  imageValidateSizeLabelImageSizeTooBig: "L'immagine è troppo grande",
  imageValidateSizeLabelExpectedMinSize: "La dimensione minima è {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "La dimensione massima è {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "La risoluzione è troppo bassa",
  imageValidateSizeLabelImageResolutionTooHigh: "La risoluzione è troppo alta",
  imageValidateSizeLabelExpectedMinResolution: "La risoluzione minima è {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "La risoluzione massima è {maxResolution}"
}, tg = {
  labelIdle: 'ファイルをドラッグ&ドロップ又は<span class="filepond--label-action">ファイル選択</span>',
  labelInvalidField: "アップロードできないファイルが含まれています",
  labelFileWaitingForSize: "ファイルサイズを待っています",
  labelFileSizeNotAvailable: "ファイルサイズがみつかりません",
  labelFileLoading: "読込中...",
  labelFileLoadError: "読込中にエラーが発生",
  labelFileProcessing: "読込中...",
  labelFileProcessingComplete: "アップロード完了",
  labelFileProcessingAborted: "アップロードがキャンセルされました",
  labelFileProcessingError: "アップロード中にエラーが発生",
  labelFileProcessingRevertError: "ロールバック中にエラーが発生",
  labelFileRemoveError: "削除中にエラーが発生",
  labelTapToCancel: "クリックしてキャンセル",
  labelTapToRetry: "クリックしてもう一度お試し下さい",
  labelTapToUndo: "元に戻すにはタップします",
  labelButtonRemoveItem: "削除",
  labelButtonAbortItemLoad: "中断",
  labelButtonRetryItemLoad: "もう一度実行",
  labelButtonAbortItemProcessing: "キャンセル",
  labelButtonUndoItemProcessing: "元に戻す",
  labelButtonRetryItemProcessing: "もう一度実行",
  labelButtonProcessItem: "アップロード",
  labelMaxFileSizeExceeded: "ファイルサイズが大きすぎます",
  labelMaxFileSize: "最大ファイルサイズは {filesize} です",
  labelMaxTotalFileSizeExceeded: "最大合計サイズを超えました",
  labelMaxTotalFileSize: "最大合計ファイルサイズは {filesize} です",
  labelFileTypeNotAllowed: "無効なファイルです",
  fileValidateTypeLabelExpectedTypes: "サポートしているファイルは {allButLastType} 又は {lastType} です",
  imageValidateSizeLabelFormatError: "サポートしていない画像です",
  imageValidateSizeLabelImageSizeTooSmall: "画像が小さすぎます",
  imageValidateSizeLabelImageSizeTooBig: "画像が大きすぎます",
  imageValidateSizeLabelExpectedMinSize: "画像の最小サイズは{minWidth}×{minHeight}です",
  imageValidateSizeLabelExpectedMaxSize: "画像の最大サイズは{maxWidth} × {maxHeight}です",
  imageValidateSizeLabelImageResolutionTooLow: "画像の解像度が低すぎます",
  imageValidateSizeLabelImageResolutionTooHigh: "画像の解像度が高すぎます",
  imageValidateSizeLabelExpectedMinResolution: "画像の最小解像度は{minResolution}です",
  imageValidateSizeLabelExpectedMaxResolution: "画像の最大解像度は{maxResolution}です"
}, ig = {
  labelIdle: 'ទាញ&ដាក់ហ្វាល់ឯកសាររបស់អ្នក ឬ <span class="filepond--label-action"> ស្វែងរក </span>',
  labelInvalidField: "ចន្លោះមានឯកសារមិនត្រឹមត្រូវ",
  labelFileWaitingForSize: "កំពុងរង់ចាំទំហំ",
  labelFileSizeNotAvailable: "ទំហំមិនអាចប្រើបាន",
  labelFileLoading: "កំពុងដំណើរការ",
  labelFileLoadError: "មានបញ្ហាកំឡុងពេលដំណើរការ",
  labelFileProcessing: "កំពុងផ្ទុកឡើង",
  labelFileProcessingComplete: "ការផ្ទុកឡើងពេញលេញ",
  labelFileProcessingAborted: "ការបង្ហោះត្រូវបានបោះបង់",
  labelFileProcessingError: "មានបញ្ហាកំឡុងពេលកំពុងផ្ទុកឡើង",
  labelFileProcessingRevertError: "មានបញ្ហាកំឡុងពេលត្រឡប់",
  labelFileRemoveError: "មានបញ្ហាកំឡុងពេលដកចេញ",
  labelTapToCancel: "ចុចដើម្បីបោះបង់",
  labelTapToRetry: "ចុចដើម្បីព្យាយាមម្តងទៀត",
  labelTapToUndo: "ចុចដើម្បីមិនធ្វើវិញ",
  labelButtonRemoveItem: "យកចេញ",
  labelButtonAbortItemLoad: "បោះបង់",
  labelButtonRetryItemLoad: "ព្យាយាមម្តងទៀត",
  labelButtonAbortItemProcessing: "បោះបង់",
  labelButtonUndoItemProcessing: "មិនធ្វើវិញ",
  labelButtonRetryItemProcessing: "ព្យាយាមម្តងទៀត",
  labelButtonProcessItem: "ផ្ទុកឡើង",
  labelMaxFileSizeExceeded: "ឯកសារធំពេក",
  labelMaxFileSize: "ទំហំឯកសារអតិបរមាគឺ {filesize}",
  labelMaxTotalFileSizeExceeded: "លើសទំហំសរុបអតិបរមា",
  labelMaxTotalFileSize: "ទំហំឯកសារសរុបអតិបរមាគឺ {filesize}",
  labelFileTypeNotAllowed: "ប្រភេទឯកសារមិនត្រឹមត្រូវ",
  fileValidateTypeLabelExpectedTypes: "រំពឹងថា {allButLastType} ឬ {lastType}",
  imageValidateSizeLabelFormatError: "ប្រភេទរូបភាពមិនត្រឹមត្រូវ",
  imageValidateSizeLabelImageSizeTooSmall: "រូបភាពតូចពេក",
  imageValidateSizeLabelImageSizeTooBig: "រូបភាពធំពេក",
  imageValidateSizeLabelExpectedMinSize: "ទំហំអប្បបរមាគឺ {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "ទំហំអតិបរមាគឺ {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "គុណភាពបង្ហាញទាបពេក",
  imageValidateSizeLabelImageResolutionTooHigh: "គុណភាពបង្ហាញខ្ពស់ពេក",
  imageValidateSizeLabelExpectedMinResolution: "គុណភាពបង្ហាញអប្បបរមាគឺ {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "គុណភាពបង្ហាញអតិបរមាគឺ {maxResolution}"
}, ag = {
  labelIdle: '파일을 드래그 하거나 <span class="filepond--label-action"> 찾아보기 </span>',
  labelInvalidField: "필드에 유효하지 않은 파일이 있습니다.",
  labelFileWaitingForSize: "용량 확인중",
  labelFileSizeNotAvailable: "사용할 수 없는 용량",
  labelFileLoading: "불러오는 중",
  labelFileLoadError: "파일 불러오기 실패",
  labelFileProcessing: "업로드 중",
  labelFileProcessingComplete: "업로드 성공",
  labelFileProcessingAborted: "업로드 취소됨",
  labelFileProcessingError: "파일 업로드 실패",
  labelFileProcessingRevertError: "되돌리기 실패",
  labelFileRemoveError: "제거 실패",
  labelTapToCancel: "탭하여 취소",
  labelTapToRetry: "탭하여 재시작",
  labelTapToUndo: "탭하여 실행 취소",
  labelButtonRemoveItem: "제거",
  labelButtonAbortItemLoad: "중단",
  labelButtonRetryItemLoad: "재시작",
  labelButtonAbortItemProcessing: "취소",
  labelButtonUndoItemProcessing: "실행 취소",
  labelButtonRetryItemProcessing: "재시작",
  labelButtonProcessItem: "업로드",
  labelMaxFileSizeExceeded: "파일이 너무 큽니다.",
  labelMaxFileSize: "최대 파일 용량은 {filesize} 입니다.",
  labelMaxTotalFileSizeExceeded: "최대 전체 파일 용량 초과하였습니다.",
  labelMaxTotalFileSize: "최대 전체 파일 용량은 {filesize} 입니다.",
  labelFileTypeNotAllowed: "잘못된 형식의 파일",
  fileValidateTypeLabelExpectedTypes: "{allButLastType} 또는 {lastType}",
  imageValidateSizeLabelFormatError: "지원되지 않는 이미지 유형",
  imageValidateSizeLabelImageSizeTooSmall: "이미지가 너무 작습니다.",
  imageValidateSizeLabelImageSizeTooBig: "이미지가 너무 큽니다.",
  imageValidateSizeLabelExpectedMinSize: "이미지 최소 크기는 {minWidth} × {minHeight} 입니다",
  imageValidateSizeLabelExpectedMaxSize: "이미지 최대 크기는 {maxWidth} × {maxHeight} 입니다",
  imageValidateSizeLabelImageResolutionTooLow: "해상도가 너무 낮습니다.",
  imageValidateSizeLabelImageResolutionTooHigh: "해상도가 너무 높습니다.",
  imageValidateSizeLabelExpectedMinResolution: "최소 해상도는 {minResolution} 입니다.",
  imageValidateSizeLabelExpectedMaxResolution: "최대 해상도는 {maxResolution} 입니다."
}, og = {
  labelIdle: 'Įdėkite failus čia arba <span class="filepond--label-action"> Ieškokite </span>',
  labelInvalidField: "Laukelis talpina netinkamus failus",
  labelFileWaitingForSize: "Laukiama dydžio",
  labelFileSizeNotAvailable: "Dydis nežinomas",
  labelFileLoading: "Kraunama",
  labelFileLoadError: "Klaida įkeliant",
  labelFileProcessing: "Įkeliama",
  labelFileProcessingComplete: "Įkėlimas sėkmingas",
  labelFileProcessingAborted: "Įkėlimas atšauktas",
  labelFileProcessingError: "Įkeliant įvyko klaida",
  labelFileProcessingRevertError: "Atšaukiant įvyko klaida",
  labelFileRemoveError: "Ištrinant įvyko klaida",
  labelTapToCancel: "Palieskite norėdami atšaukti",
  labelTapToRetry: "Palieskite norėdami pakartoti",
  labelTapToUndo: "Palieskite norėdami atšaukti",
  labelButtonRemoveItem: "Ištrinti",
  labelButtonAbortItemLoad: "Sustabdyti",
  labelButtonRetryItemLoad: "Pakartoti",
  labelButtonAbortItemProcessing: "Atšaukti",
  labelButtonUndoItemProcessing: "Atšaukti",
  labelButtonRetryItemProcessing: "Pakartoti",
  labelButtonProcessItem: "Įkelti",
  labelMaxFileSizeExceeded: "Failas per didelis",
  labelMaxFileSize: "Maksimalus failo dydis yra {filesize}",
  labelMaxTotalFileSizeExceeded: "Viršijote maksimalų leistiną dydį",
  labelMaxTotalFileSize: "Maksimalus leistinas dydis yra {filesize}",
  labelFileTypeNotAllowed: "Netinkamas failas",
  fileValidateTypeLabelExpectedTypes: "Tikisi {allButLastType} arba {lastType}",
  imageValidateSizeLabelFormatError: "Nuotraukos formatas nepalaikomas",
  imageValidateSizeLabelImageSizeTooSmall: "Nuotrauka per maža",
  imageValidateSizeLabelImageSizeTooBig: "Nuotrauka per didelė",
  imageValidateSizeLabelExpectedMinSize: "Minimalus dydis yra {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maksimalus dydis yra {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Rezoliucija per maža",
  imageValidateSizeLabelImageResolutionTooHigh: "Rezoliucija per didelė",
  imageValidateSizeLabelExpectedMinResolution: "Minimali rezoliucija yra {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maksimali rezoliucija yra {maxResolution}"
}, ng = {
  labelIdle: 'I file hnûklût rawh, emaw <span class="filepond--label-action"> Zawnna </span>',
  labelInvalidField: "Hemi hian files diklo a kengtel",
  labelFileWaitingForSize: "A lenzawng a nghâk mek",
  labelFileSizeNotAvailable: "A lenzawng a awmlo",
  labelFileLoading: "Loading",
  labelFileLoadError: "Load laiin dik lo a awm",
  labelFileProcessing: "Uploading",
  labelFileProcessingComplete: "Upload a zo",
  labelFileProcessingAborted: "Upload sût a ni",
  labelFileProcessingError: "Upload laiin dik lo a awm",
  labelFileProcessingRevertError: "Dahkîr laiin dik lo a awm",
  labelFileRemoveError: "Paih laiin dik lo a awm",
  labelTapToCancel: "Sût turin hmet rawh",
  labelTapToRetry: "Tinawn turin hmet rawh",
  labelTapToUndo: "Tilet turin hmet rawh",
  labelButtonRemoveItem: "Paihna",
  labelButtonAbortItemLoad: "Tihtlawlhna",
  labelButtonRetryItemLoad: "Tihnawnna",
  labelButtonAbortItemProcessing: "Sûtna",
  labelButtonUndoItemProcessing: "Tihletna",
  labelButtonRetryItemProcessing: "Tihnawnna",
  labelButtonProcessItem: "Upload",
  labelMaxFileSizeExceeded: "File a lian lutuk",
  labelMaxFileSize: "File lenzawng tam ber chu {filesize} ani",
  labelMaxTotalFileSizeExceeded: "A lenzawng belh khâwm tam ber a pêl",
  labelMaxTotalFileSize: "File lenzawng belh khâwm tam ber chu {filesize} a ni",
  labelFileTypeNotAllowed: "File type dik lo a ni",
  fileValidateTypeLabelExpectedTypes: "{allButLastType} emaw {lastType} emaw beisei a ni",
  imageValidateSizeLabelFormatError: "Thlalâk type a thlâwplo",
  imageValidateSizeLabelImageSizeTooSmall: "Thlalâk hi a tê lutuk",
  imageValidateSizeLabelImageSizeTooBig: "Thlalâk hi a lian lutuk",
  imageValidateSizeLabelExpectedMinSize: "A lenzawng tlêm ber chu {minWidth} x {minHeight} a ni",
  imageValidateSizeLabelExpectedMaxSize: "A lenzawng tam ber chu {maxWidth} x {maxHeight} a ni",
  imageValidateSizeLabelImageResolutionTooLow: "Resolution a hniam lutuk",
  imageValidateSizeLabelImageResolutionTooHigh: "Resolution a sâng lutuk",
  imageValidateSizeLabelExpectedMinResolution: "Resolution hniam ber chu {minResolution} a ni",
  imageValidateSizeLabelExpectedMaxResolution: "Resolution sâng ber chu {maxResolution} a ni"
}, sg = {
  labelIdle: 'Ievelciet savus failus vai <span class="filepond--label-action"> pārlūkojiet šeit </span>',
  labelInvalidField: "Lauks satur nederīgus failus",
  labelFileWaitingForSize: "Gaidām faila izmēru",
  labelFileSizeNotAvailable: "Izmērs nav pieejams",
  labelFileLoading: "Notiek ielāde",
  labelFileLoadError: "Notika kļūda ielādes laikā",
  labelFileProcessing: "Notiek augšupielāde",
  labelFileProcessingComplete: "Augšupielāde pabeigta",
  labelFileProcessingAborted: "Augšupielāde atcelta",
  labelFileProcessingError: "Notika kļūda augšupielādes laikā",
  labelFileProcessingRevertError: "Notika kļūda atgriešanas laikā",
  labelFileRemoveError: "Notika kļūda dzēšanas laikā",
  labelTapToCancel: "pieskarieties, lai atceltu",
  labelTapToRetry: "pieskarieties, lai mēģinātu vēlreiz",
  labelTapToUndo: "pieskarieties, lai atsauktu",
  labelButtonRemoveItem: "Dzēst",
  labelButtonAbortItemLoad: "Pārtraukt",
  labelButtonRetryItemLoad: "Mēģināt vēlreiz",
  labelButtonAbortItemProcessing: "Pārtraucam",
  labelButtonUndoItemProcessing: "Atsaucam",
  labelButtonRetryItemProcessing: "Mēģinām vēlreiz",
  labelButtonProcessItem: "Augšupielādēt",
  labelMaxFileSizeExceeded: "Fails ir pārāk liels",
  labelMaxFileSize: "Maksimālais faila izmērs ir {filesize}",
  labelMaxTotalFileSizeExceeded: "Pārsniegts maksimālais kopējais failu izmērs",
  labelMaxTotalFileSize: "Maksimālais kopējais failu izmērs ir {filesize}",
  labelFileTypeNotAllowed: "Nederīgs faila tips",
  fileValidateTypeLabelExpectedTypes: "Sagaidām {allButLastType} vai {lastType}",
  imageValidateSizeLabelFormatError: "Neatbilstošs attēla tips",
  imageValidateSizeLabelImageSizeTooSmall: "Attēls ir pārāk mazs",
  imageValidateSizeLabelImageSizeTooBig: "Attēls ir pārāk liels",
  imageValidateSizeLabelExpectedMinSize: "Minimālais izmērs ir {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maksimālais izmērs ir {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Izšķirtspēja ir pārāk zema",
  imageValidateSizeLabelImageResolutionTooHigh: "Izšķirtspēja ir pārāk augsta",
  imageValidateSizeLabelExpectedMinResolution: "Minimālā izšķirtspēja ir {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maksimālā izšķirtspēja ir {maxResolution}"
}, rg = {
  labelIdle: 'Dra og slipp filene dine, eller <span class="filepond--label-action"> Bla gjennom... </span>',
  labelInvalidField: "Feltet inneholder ugyldige filer",
  labelFileWaitingForSize: "Venter på størrelse",
  labelFileSizeNotAvailable: "Størrelse ikke tilgjengelig",
  labelFileLoading: "Laster",
  labelFileLoadError: "Feil under lasting",
  labelFileProcessing: "Laster opp",
  labelFileProcessingComplete: "Opplasting ferdig",
  labelFileProcessingAborted: "Opplasting avbrutt",
  labelFileProcessingError: "Feil under opplasting",
  labelFileProcessingRevertError: "Feil under reversering",
  labelFileRemoveError: "Feil under flytting",
  labelTapToCancel: "klikk for å avbryte",
  labelTapToRetry: "klikk for å prøve på nytt",
  labelTapToUndo: "klikk for å angre",
  labelButtonRemoveItem: "Fjern",
  labelButtonAbortItemLoad: "Avbryt",
  labelButtonRetryItemLoad: "Prøv på nytt",
  labelButtonAbortItemProcessing: "Avbryt",
  labelButtonUndoItemProcessing: "Angre",
  labelButtonRetryItemProcessing: "Prøv på nytt",
  labelButtonProcessItem: "Last opp",
  labelMaxFileSizeExceeded: "Filen er for stor",
  labelMaxFileSize: "Maksimal filstørrelse er {filesize}",
  labelMaxTotalFileSizeExceeded: "Maksimal total størrelse oversteget",
  labelMaxTotalFileSize: "Maksimal total størrelse er {filesize}",
  labelFileTypeNotAllowed: "Ugyldig filtype",
  fileValidateTypeLabelExpectedTypes: "Forventer {allButLastType} eller {lastType}",
  imageValidateSizeLabelFormatError: "Bildeformat ikke støttet",
  imageValidateSizeLabelImageSizeTooSmall: "Bildet er for lite",
  imageValidateSizeLabelImageSizeTooBig: "Bildet er for stort",
  imageValidateSizeLabelExpectedMinSize: "Minimumsstørrelse er {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maksimumsstørrelse er {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Oppløsningen er for lav",
  imageValidateSizeLabelImageResolutionTooHigh: "Oppløsningen er for høy",
  imageValidateSizeLabelExpectedMinResolution: "Minimum oppløsning er {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maksimal oppløsning er {maxResolution}"
}, lg = {
  labelIdle: 'Drag & Drop je bestanden of <span class="filepond--label-action"> Bladeren </span>',
  labelInvalidField: "Veld bevat ongeldige bestanden",
  labelFileWaitingForSize: "Wachten op grootte",
  labelFileSizeNotAvailable: "Grootte niet beschikbaar",
  labelFileLoading: "Laden",
  labelFileLoadError: "Fout tijdens laden",
  labelFileProcessing: "Uploaden",
  labelFileProcessingComplete: "Upload afgerond",
  labelFileProcessingAborted: "Upload geannuleerd",
  labelFileProcessingError: "Fout tijdens upload",
  labelFileProcessingRevertError: "Fout bij herstellen",
  labelFileRemoveError: "Fout bij verwijderen",
  labelTapToCancel: "tik om te annuleren",
  labelTapToRetry: "tik om opnieuw te proberen",
  labelTapToUndo: "tik om ongedaan te maken",
  labelButtonRemoveItem: "Verwijderen",
  labelButtonAbortItemLoad: "Afbreken",
  labelButtonRetryItemLoad: "Opnieuw proberen",
  labelButtonAbortItemProcessing: "Annuleren",
  labelButtonUndoItemProcessing: "Ongedaan maken",
  labelButtonRetryItemProcessing: "Opnieuw proberen",
  labelButtonProcessItem: "Upload",
  labelMaxFileSizeExceeded: "Bestand is te groot",
  labelMaxFileSize: "Maximale bestandsgrootte is {filesize}",
  labelMaxTotalFileSizeExceeded: "Maximale totale grootte overschreden",
  labelMaxTotalFileSize: "Maximale totale bestandsgrootte is {filesize}",
  labelFileTypeNotAllowed: "Ongeldig bestandstype",
  fileValidateTypeLabelExpectedTypes: "Verwacht {allButLastType} of {lastType}",
  imageValidateSizeLabelFormatError: "Afbeeldingstype niet ondersteund",
  imageValidateSizeLabelImageSizeTooSmall: "Afbeelding is te klein",
  imageValidateSizeLabelImageSizeTooBig: "Afbeelding is te groot",
  imageValidateSizeLabelExpectedMinSize: "Minimale afmeting is {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maximale afmeting is {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Resolutie is te laag",
  imageValidateSizeLabelImageResolutionTooHigh: "Resolution is too high",
  imageValidateSizeLabelExpectedMinResolution: "Minimale resolutie is {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maximale resolutie is {maxResolution}"
}, cg = {
  labelIdle: 'Przeciągnij i upuść lub <span class="filepond--label-action">wybierz</span> pliki',
  labelInvalidField: "Nieprawidłowe pliki",
  labelFileWaitingForSize: "Pobieranie rozmiaru",
  labelFileSizeNotAvailable: "Nieznany rozmiar",
  labelFileLoading: "Wczytywanie",
  labelFileLoadError: "Błąd wczytywania",
  labelFileProcessing: "Przesyłanie",
  labelFileProcessingComplete: "Przesłano",
  labelFileProcessingAborted: "Przerwano",
  labelFileProcessingError: "Przesyłanie nie powiodło się",
  labelFileProcessingRevertError: "Coś poszło nie tak",
  labelFileRemoveError: "Nieudane usunięcie",
  labelTapToCancel: "Anuluj",
  labelTapToRetry: "Ponów",
  labelTapToUndo: "Cofnij",
  labelButtonRemoveItem: "Usuń",
  labelButtonAbortItemLoad: "Przerwij",
  labelButtonRetryItemLoad: "Ponów",
  labelButtonAbortItemProcessing: "Anuluj",
  labelButtonUndoItemProcessing: "Cofnij",
  labelButtonRetryItemProcessing: "Ponów",
  labelButtonProcessItem: "Prześlij",
  labelMaxFileSizeExceeded: "Plik jest zbyt duży",
  labelMaxFileSize: "Dopuszczalna wielkość pliku to {filesize}",
  labelMaxTotalFileSizeExceeded: "Przekroczono łączny rozmiar plików",
  labelMaxTotalFileSize: "Łączny rozmiar plików nie może przekroczyć {filesize}",
  labelFileTypeNotAllowed: "Niedozwolony rodzaj pliku",
  fileValidateTypeLabelExpectedTypes: "Oczekiwano {allButLastType} lub {lastType}",
  imageValidateSizeLabelFormatError: "Nieobsługiwany format obrazu",
  imageValidateSizeLabelImageSizeTooSmall: "Obraz jest zbyt mały",
  imageValidateSizeLabelImageSizeTooBig: "Obraz jest zbyt duży",
  imageValidateSizeLabelExpectedMinSize: "Minimalne wymiary obrazu to {minWidth}×{minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maksymalna wymiary obrazu to {maxWidth}×{maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Rozdzielczość jest zbyt niska",
  imageValidateSizeLabelImageResolutionTooHigh: "Rozdzielczość jest zbyt wysoka",
  imageValidateSizeLabelExpectedMinResolution: "Minimalna rozdzielczość to {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maksymalna rozdzielczość to {maxResolution}"
}, dg = {
  labelIdle: 'Arraste & Largue os ficheiros ou <span class="filepond--label-action"> Seleccione </span>',
  labelInvalidField: "O campo contém ficheiros inválidos",
  labelFileWaitingForSize: "A aguardar tamanho",
  labelFileSizeNotAvailable: "Tamanho não disponível",
  labelFileLoading: "A carregar",
  labelFileLoadError: "Erro ao carregar",
  labelFileProcessing: "A carregar",
  labelFileProcessingComplete: "Carregamento completo",
  labelFileProcessingAborted: "Carregamento cancelado",
  labelFileProcessingError: "Erro ao carregar",
  labelFileProcessingRevertError: "Erro ao reverter",
  labelFileRemoveError: "Erro ao remover",
  labelTapToCancel: "carregue para cancelar",
  labelTapToRetry: "carregue para tentar novamente",
  labelTapToUndo: "carregue para desfazer",
  labelButtonRemoveItem: "Remover",
  labelButtonAbortItemLoad: "Abortar",
  labelButtonRetryItemLoad: "Tentar novamente",
  labelButtonAbortItemProcessing: "Cancelar",
  labelButtonUndoItemProcessing: "Desfazer",
  labelButtonRetryItemProcessing: "Tentar novamente",
  labelButtonProcessItem: "Carregar",
  labelMaxFileSizeExceeded: "Ficheiro demasiado grande",
  labelMaxFileSize: "O tamanho máximo do ficheiro é de {filesize}",
  labelMaxTotalFileSizeExceeded: "Tamanho máximo total excedido",
  labelMaxTotalFileSize: "O tamanho máximo total do ficheiro é de {filesize}",
  labelFileTypeNotAllowed: "Tipo de ficheiro inválido",
  fileValidateTypeLabelExpectedTypes: "É esperado {allButLastType} ou {lastType}",
  imageValidateSizeLabelFormatError: "Tipo de imagem não suportada",
  imageValidateSizeLabelImageSizeTooSmall: "A imagem é demasiado pequena",
  imageValidateSizeLabelImageSizeTooBig: "A imagem é demasiado grande",
  imageValidateSizeLabelExpectedMinSize: "O tamanho mínimo é de {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "O tamanho máximo é de {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "A resolução é demasiado baixa",
  imageValidateSizeLabelImageResolutionTooHigh: "A resolução é demasiado grande",
  imageValidateSizeLabelExpectedMinResolution: "A resolução mínima é de {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "A resolução máxima é de {maxResolution}"
}, pg = {
  labelIdle: 'Arraste e solte os arquivos ou <span class="filepond--label-action"> Clique aqui </span>',
  labelInvalidField: "Arquivos inválidos",
  labelFileWaitingForSize: "Calculando o tamanho do arquivo",
  labelFileSizeNotAvailable: "Tamanho do arquivo indisponível",
  labelFileLoading: "Carregando",
  labelFileLoadError: "Erro durante o carregamento",
  labelFileProcessing: "Enviando",
  labelFileProcessingComplete: "Envio finalizado",
  labelFileProcessingAborted: "Envio cancelado",
  labelFileProcessingError: "Erro durante o envio",
  labelFileProcessingRevertError: "Erro ao reverter o envio",
  labelFileRemoveError: "Erro ao remover o arquivo",
  labelTapToCancel: "clique para cancelar",
  labelTapToRetry: "clique para reenviar",
  labelTapToUndo: "clique para desfazer",
  labelButtonRemoveItem: "Remover",
  labelButtonAbortItemLoad: "Abortar",
  labelButtonRetryItemLoad: "Reenviar",
  labelButtonAbortItemProcessing: "Cancelar",
  labelButtonUndoItemProcessing: "Desfazer",
  labelButtonRetryItemProcessing: "Reenviar",
  labelButtonProcessItem: "Enviar",
  labelMaxFileSizeExceeded: "Arquivo é muito grande",
  labelMaxFileSize: "O tamanho máximo permitido: {filesize}",
  labelMaxTotalFileSizeExceeded: "Tamanho total dos arquivos excedido",
  labelMaxTotalFileSize: "Tamanho total permitido: {filesize}",
  labelFileTypeNotAllowed: "Tipo de arquivo inválido",
  fileValidateTypeLabelExpectedTypes: "Tipos de arquivo suportados são {allButLastType} ou {lastType}",
  imageValidateSizeLabelFormatError: "Tipo de imagem inválida",
  imageValidateSizeLabelImageSizeTooSmall: "Imagem muito pequena",
  imageValidateSizeLabelImageSizeTooBig: "Imagem muito grande",
  imageValidateSizeLabelExpectedMinSize: "Tamanho mínimo permitida: {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Tamanho máximo permitido: {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Resolução muito baixa",
  imageValidateSizeLabelImageResolutionTooHigh: "Resolução muito alta",
  imageValidateSizeLabelExpectedMinResolution: "Resolução mínima permitida: {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Resolução máxima permitida: {maxResolution}"
}, hg = {
  labelIdle: 'Trage și plasează fișiere sau <span class="filepond--label-action"> Caută-le </span>',
  labelInvalidField: "Câmpul conține fișiere care nu sunt valide",
  labelFileWaitingForSize: "În așteptarea dimensiunii",
  labelFileSizeNotAvailable: "Dimensiunea nu este diponibilă",
  labelFileLoading: "Se încarcă",
  labelFileLoadError: "Eroare la încărcare",
  labelFileProcessing: "Se încarcă",
  labelFileProcessingComplete: "Încărcare finalizată",
  labelFileProcessingAborted: "Încărcare anulată",
  labelFileProcessingError: "Eroare la încărcare",
  labelFileProcessingRevertError: "Eroare la anulare",
  labelFileRemoveError: "Eroare la ştergere",
  labelTapToCancel: "apasă pentru a anula",
  labelTapToRetry: "apasă pentru a reîncerca",
  labelTapToUndo: "apasă pentru a anula",
  labelButtonRemoveItem: "Şterge",
  labelButtonAbortItemLoad: "Anulează",
  labelButtonRetryItemLoad: "Reîncearcă",
  labelButtonAbortItemProcessing: "Anulează",
  labelButtonUndoItemProcessing: "Anulează",
  labelButtonRetryItemProcessing: "Reîncearcă",
  labelButtonProcessItem: "Încarcă",
  labelMaxFileSizeExceeded: "Fișierul este prea mare",
  labelMaxFileSize: "Dimensiunea maximă a unui fișier este de {filesize}",
  labelMaxTotalFileSizeExceeded: "Dimensiunea totală maximă a fost depășită",
  labelMaxTotalFileSize: "Dimensiunea totală maximă a fișierelor este de {filesize}",
  labelFileTypeNotAllowed: "Tipul fișierului nu este valid",
  fileValidateTypeLabelExpectedTypes: "Se așteaptă {allButLastType} sau {lastType}",
  imageValidateSizeLabelFormatError: "Formatul imaginii nu este acceptat",
  imageValidateSizeLabelImageSizeTooSmall: "Imaginea este prea mică",
  imageValidateSizeLabelImageSizeTooBig: "Imaginea este prea mare",
  imageValidateSizeLabelExpectedMinSize: "Mărimea minimă este de {maxWidth} x {maxHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Mărimea maximă este de {maxWidth} x {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Rezoluția este prea mică",
  imageValidateSizeLabelImageResolutionTooHigh: "Rezoluția este prea mare",
  imageValidateSizeLabelExpectedMinResolution: "Rezoluția minimă este de {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Rezoluția maximă este de {maxResolution}"
}, ug = {
  labelIdle: 'Перетащите файлы или <span class="filepond--label-action"> выберите </span>',
  labelInvalidField: "Поле содержит недопустимые файлы",
  labelFileWaitingForSize: "Укажите размер",
  labelFileSizeNotAvailable: "Размер не поддерживается",
  labelFileLoading: "Ожидание",
  labelFileLoadError: "Ошибка при ожидании",
  labelFileProcessing: "Загрузка",
  labelFileProcessingComplete: "Загрузка завершена",
  labelFileProcessingAborted: "Загрузка отменена",
  labelFileProcessingError: "Ошибка при загрузке",
  labelFileProcessingRevertError: "Ошибка при возврате",
  labelFileRemoveError: "Ошибка при удалении",
  labelTapToCancel: "нажмите для отмены",
  labelTapToRetry: "нажмите, чтобы повторить попытку",
  labelTapToUndo: "нажмите для отмены последнего действия",
  labelButtonRemoveItem: "Удалить",
  labelButtonAbortItemLoad: "Прекращено",
  labelButtonRetryItemLoad: "Повторите попытку",
  labelButtonAbortItemProcessing: "Отмена",
  labelButtonUndoItemProcessing: "Отмена последнего действия",
  labelButtonRetryItemProcessing: "Повторите попытку",
  labelButtonProcessItem: "Загрузка",
  labelMaxFileSizeExceeded: "Файл слишком большой",
  labelMaxFileSize: "Максимальный размер файла: {filesize}",
  labelMaxTotalFileSizeExceeded: "Превышен максимальный размер",
  labelMaxTotalFileSize: "Максимальный размер файла: {filesize}",
  labelFileTypeNotAllowed: "Файл неверного типа",
  fileValidateTypeLabelExpectedTypes: "Ожидается {allButLastType} или {lastType}",
  imageValidateSizeLabelFormatError: "Тип изображения не поддерживается",
  imageValidateSizeLabelImageSizeTooSmall: "Изображение слишком маленькое",
  imageValidateSizeLabelImageSizeTooBig: "Изображение слишком большое",
  imageValidateSizeLabelExpectedMinSize: "Минимальный размер: {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Максимальный размер: {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Разрешение слишком низкое",
  imageValidateSizeLabelImageResolutionTooHigh: "Разрешение слишком высокое",
  imageValidateSizeLabelExpectedMinResolution: "Минимальное разрешение: {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Максимальное разрешение: {maxResolution}"
}, mg = {
  labelIdle: 'Natiahnúť súbor (drag&drop) alebo <span class="filepond--label-action"> Vyhľadať </span>',
  labelInvalidField: "Pole obsahuje chybné súbory",
  labelFileWaitingForSize: "Zisťuje sa veľkosť",
  labelFileSizeNotAvailable: "Neznáma veľkosť",
  labelFileLoading: "Prenáša sa",
  labelFileLoadError: "Chyba pri prenose",
  labelFileProcessing: "Prebieha upload",
  labelFileProcessingComplete: "Upload dokončený",
  labelFileProcessingAborted: "Upload stornovaný",
  labelFileProcessingError: "Chyba pri uploade",
  labelFileProcessingRevertError: "Chyba pri obnove",
  labelFileRemoveError: "Chyba pri odstránení",
  labelTapToCancel: "Kliknite pre storno",
  labelTapToRetry: "Kliknite pre opakovanie",
  labelTapToUndo: "Kliknite pre vrátenie",
  labelButtonRemoveItem: "Odstrániť",
  labelButtonAbortItemLoad: "Storno",
  labelButtonRetryItemLoad: "Opakovať",
  labelButtonAbortItemProcessing: "Späť",
  labelButtonUndoItemProcessing: "Vrátiť",
  labelButtonRetryItemProcessing: "Opakovať",
  labelButtonProcessItem: "Upload",
  labelMaxFileSizeExceeded: "Súbor je príliš veľký",
  labelMaxFileSize: "Najväčšia veľkosť súboru je {filesize}",
  labelMaxTotalFileSizeExceeded: "Prekročená maximálna celková veľkosť súboru",
  labelMaxTotalFileSize: "Maximálna celková veľkosť súboru je {filesize}",
  labelFileTypeNotAllowed: "Súbor je nesprávneho typu",
  fileValidateTypeLabelExpectedTypes: "Očakáva sa {allButLastType} alebo {lastType}",
  imageValidateSizeLabelFormatError: "Obrázok tohto typu nie je podporovaný",
  imageValidateSizeLabelImageSizeTooSmall: "Obrázok je príliš malý",
  imageValidateSizeLabelImageSizeTooBig: "Obrázok je príliš veľký",
  imageValidateSizeLabelExpectedMinSize: "Minimálny rozmer je {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maximálny rozmer je {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Rozlíšenie je príliš malé",
  imageValidateSizeLabelImageResolutionTooHigh: "Rozlišenie je príliš veľké",
  imageValidateSizeLabelExpectedMinResolution: "Minimálne rozlíšenie je {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maximálne rozlíšenie je {maxResolution}"
}, gg = {
  labelIdle: 'Drag och släpp dina filer eller <span class="filepond--label-action"> Bläddra </span>',
  labelInvalidField: "Fältet innehåller felaktiga filer",
  labelFileWaitingForSize: "Väntar på storlek",
  labelFileSizeNotAvailable: "Storleken finns inte tillgänglig",
  labelFileLoading: "Laddar",
  labelFileLoadError: "Fel under laddning",
  labelFileProcessing: "Laddar upp",
  labelFileProcessingComplete: "Uppladdning klar",
  labelFileProcessingAborted: "Uppladdning avbruten",
  labelFileProcessingError: "Fel under uppladdning",
  labelFileProcessingRevertError: "Fel under återställning",
  labelFileRemoveError: "Fel under borttagning",
  labelTapToCancel: "tryck för att avbryta",
  labelTapToRetry: "tryck för att försöka igen",
  labelTapToUndo: "tryck för att ångra",
  labelButtonRemoveItem: "Tabort",
  labelButtonAbortItemLoad: "Avbryt",
  labelButtonRetryItemLoad: "Försök igen",
  labelButtonAbortItemProcessing: "Avbryt",
  labelButtonUndoItemProcessing: "Ångra",
  labelButtonRetryItemProcessing: "Försök igen",
  labelButtonProcessItem: "Ladda upp",
  labelMaxFileSizeExceeded: "Filen är för stor",
  labelMaxFileSize: "Största tillåtna filstorlek är {filesize}",
  labelMaxTotalFileSizeExceeded: "Maximal uppladdningsstorlek uppnåd",
  labelMaxTotalFileSize: "Maximal uppladdningsstorlek är {filesize}",
  labelFileTypeNotAllowed: "Felaktig filtyp",
  fileValidateTypeLabelExpectedTypes: "Godkända filtyper {allButLastType} eller {lastType}",
  imageValidateSizeLabelFormatError: "Bildtypen saknar stöd",
  imageValidateSizeLabelImageSizeTooSmall: "Bilden är för liten",
  imageValidateSizeLabelImageSizeTooBig: "Bilden är för stor",
  imageValidateSizeLabelExpectedMinSize: "Minimal storlek är {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maximal storlek är {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Upplösningen är för låg",
  imageValidateSizeLabelImageResolutionTooHigh: "Upplösningen är för hög",
  imageValidateSizeLabelExpectedMinResolution: "Minsta tillåtna upplösning är {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Högsta tillåtna upplösning är {maxResolution}"
}, fg = {
  labelIdle: 'Dosyanızı Sürükleyin & Bırakın ya da <span class="filepond--label-action"> Seçin </span>',
  labelInvalidField: "Alan geçersiz dosyalar içeriyor",
  labelFileWaitingForSize: "Boyut hesaplanıyor",
  labelFileSizeNotAvailable: "Boyut mevcut değil",
  labelFileLoading: "Yükleniyor",
  labelFileLoadError: "Yükleme sırasında hata oluştu",
  labelFileProcessing: "Yükleniyor",
  labelFileProcessingComplete: "Yükleme tamamlandı",
  labelFileProcessingAborted: "Yükleme iptal edildi",
  labelFileProcessingError: "Yüklerken hata oluştu",
  labelFileProcessingRevertError: "Geri çekerken hata oluştu",
  labelFileRemoveError: "Kaldırırken hata oluştu",
  labelTapToCancel: "İptal etmek için tıklayın",
  labelTapToRetry: "Tekrar denemek için tıklayın",
  labelTapToUndo: "Geri almak için tıklayın",
  labelButtonRemoveItem: "Kaldır",
  labelButtonAbortItemLoad: "İptal Et",
  labelButtonRetryItemLoad: "Tekrar dene",
  labelButtonAbortItemProcessing: "İptal et",
  labelButtonUndoItemProcessing: "Geri Al",
  labelButtonRetryItemProcessing: "Tekrar dene",
  labelButtonProcessItem: "Yükle",
  labelMaxFileSizeExceeded: "Dosya çok büyük",
  labelMaxFileSize: "En fazla dosya boyutu: {filesize}",
  labelMaxTotalFileSizeExceeded: "Maximum boyut aşıldı",
  labelMaxTotalFileSize: "Maximum dosya boyutu :{filesize}",
  labelFileTypeNotAllowed: "Geçersiz dosya tipi",
  fileValidateTypeLabelExpectedTypes: "Şu {allButLastType} ya da şu dosya olması gerekir: {lastType}",
  imageValidateSizeLabelFormatError: "Resim tipi desteklenmiyor",
  imageValidateSizeLabelImageSizeTooSmall: "Resim çok küçük",
  imageValidateSizeLabelImageSizeTooBig: "Resim çok büyük",
  imageValidateSizeLabelExpectedMinSize: "Minimum boyut {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Maximum boyut {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Çözünürlük çok düşük",
  imageValidateSizeLabelImageResolutionTooHigh: "Çözünürlük çok yüksek",
  imageValidateSizeLabelExpectedMinResolution: "Minimum çözünürlük {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Maximum çözünürlük {maxResolution}"
}, bg = {
  labelIdle: 'Перетягніть файли або <span class="filepond--label-action"> виберіть </span>',
  labelInvalidField: "Поле містить недопустимі файли",
  labelFileWaitingForSize: "Вкажіть розмір",
  labelFileSizeNotAvailable: "Розмір не доступний",
  labelFileLoading: "Очікування",
  labelFileLoadError: "Помилка при очікуванні",
  labelFileProcessing: "Завантаження",
  labelFileProcessingComplete: "Завантаження завершено",
  labelFileProcessingAborted: "Завантаження скасовано",
  labelFileProcessingError: "Помилка при завантаженні",
  labelFileProcessingRevertError: "Помилка при відновленні",
  labelFileRemoveError: "Помилка при видаленні",
  labelTapToCancel: "Відмінити",
  labelTapToRetry: "Натисніть, щоб повторити спробу",
  labelTapToUndo: "Натисніть, щоб відмінити останню дію",
  labelButtonRemoveItem: "Видалити",
  labelButtonAbortItemLoad: "Відмінити",
  labelButtonRetryItemLoad: "Повторити спробу",
  labelButtonAbortItemProcessing: "Відмінити",
  labelButtonUndoItemProcessing: "Відмінити останню дію",
  labelButtonRetryItemProcessing: "Повторити спробу",
  labelButtonProcessItem: "Завантаження",
  labelMaxFileSizeExceeded: "Файл занадто великий",
  labelMaxFileSize: "Максимальний розмір файлу: {filesize}",
  labelMaxTotalFileSizeExceeded: "Перевищено максимальний загальний розмір",
  labelMaxTotalFileSize: "Максимальний загальний розмір: {filesize}",
  labelFileTypeNotAllowed: "Формат файлу не підтримується",
  fileValidateTypeLabelExpectedTypes: "Очікується {allButLastType} або {lastType}",
  imageValidateSizeLabelFormatError: "Формат зображення не підтримується",
  imageValidateSizeLabelImageSizeTooSmall: "Зображення занадто маленьке",
  imageValidateSizeLabelImageSizeTooBig: "Зображення занадто велике",
  imageValidateSizeLabelExpectedMinSize: "Мінімальний розмір: {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Максимальний розмір: {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Розміри зображення занадто маленькі",
  imageValidateSizeLabelImageResolutionTooHigh: "Розміри зображення занадто великі",
  imageValidateSizeLabelExpectedMinResolution: "Мінімальні розміри: {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Максимальні розміри: {maxResolution}"
}, yg = {
  labelIdle: 'Kéo thả tệp của bạn hoặc <span class="filepond--label-action"> Tìm kiếm </span>',
  labelInvalidField: "Trường chứa các tệp không hợp lệ",
  labelFileWaitingForSize: "Đang chờ kích thước",
  labelFileSizeNotAvailable: "Kích thước không có sẵn",
  labelFileLoading: "Đang tải",
  labelFileLoadError: "Lỗi khi tải",
  labelFileProcessing: "Đang tải lên",
  labelFileProcessingComplete: "Tải lên thành công",
  labelFileProcessingAborted: "Đã huỷ tải lên",
  labelFileProcessingError: "Lỗi khi tải lên",
  labelFileProcessingRevertError: "Lỗi khi hoàn nguyên",
  labelFileRemoveError: "Lỗi khi xóa",
  labelTapToCancel: "nhấn để hủy",
  labelTapToRetry: "nhấn để thử lại",
  labelTapToUndo: "nhấn để hoàn tác",
  labelButtonRemoveItem: "Xoá",
  labelButtonAbortItemLoad: "Huỷ bỏ",
  labelButtonRetryItemLoad: "Thử lại",
  labelButtonAbortItemProcessing: "Hủy bỏ",
  labelButtonUndoItemProcessing: "Hoàn tác",
  labelButtonRetryItemProcessing: "Thử lại",
  labelButtonProcessItem: "Tải lên",
  labelMaxFileSizeExceeded: "Tập tin quá lớn",
  labelMaxFileSize: "Kích thước tệp tối đa là {filesize}",
  labelMaxTotalFileSizeExceeded: "Đã vượt quá tổng kích thước tối đa",
  labelMaxTotalFileSize: "Tổng kích thước tệp tối đa là {filesize}",
  labelFileTypeNotAllowed: "Tệp thuộc loại không hợp lệ",
  fileValidateTypeLabelExpectedTypes: "Kiểu tệp hợp lệ là {allButLastType} hoặc {lastType}",
  imageValidateSizeLabelFormatError: "Loại hình ảnh không được hỗ trợ",
  imageValidateSizeLabelImageSizeTooSmall: "Hình ảnh quá nhỏ",
  imageValidateSizeLabelImageSizeTooBig: "Hình ảnh quá lớn",
  imageValidateSizeLabelExpectedMinSize: "Kích thước tối thiểu là {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "Kích thước tối đa là {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "Độ phân giải quá thấp",
  imageValidateSizeLabelImageResolutionTooHigh: "Độ phân giải quá cao",
  imageValidateSizeLabelExpectedMinResolution: "Độ phân giải tối thiểu là {minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "Độ phân giải tối đa là {maxResolution}"
}, vg = {
  labelIdle: '拖放文件，或者 <span class="filepond--label-action"> 浏览 </span>',
  labelInvalidField: "字段包含无效文件",
  labelFileWaitingForSize: "计算文件大小",
  labelFileSizeNotAvailable: "文件大小不可用",
  labelFileLoading: "加载",
  labelFileLoadError: "加载错误",
  labelFileProcessing: "上传",
  labelFileProcessingComplete: "已上传",
  labelFileProcessingAborted: "上传已取消",
  labelFileProcessingError: "上传出错",
  labelFileProcessingRevertError: "还原出错",
  labelFileRemoveError: "删除出错",
  labelTapToCancel: "点击取消",
  labelTapToRetry: "点击重试",
  labelTapToUndo: "点击撤消",
  labelButtonRemoveItem: "删除",
  labelButtonAbortItemLoad: "中止",
  labelButtonRetryItemLoad: "重试",
  labelButtonAbortItemProcessing: "取消",
  labelButtonUndoItemProcessing: "撤消",
  labelButtonRetryItemProcessing: "重试",
  labelButtonProcessItem: "上传",
  labelMaxFileSizeExceeded: "文件太大",
  labelMaxFileSize: "最大值: {filesize}",
  labelMaxTotalFileSizeExceeded: "超过最大文件大小",
  labelMaxTotalFileSize: "最大文件大小：{filesize}",
  labelFileTypeNotAllowed: "文件类型无效",
  fileValidateTypeLabelExpectedTypes: "应为 {allButLastType} 或 {lastType}",
  imageValidateSizeLabelFormatError: "不支持图像类型",
  imageValidateSizeLabelImageSizeTooSmall: "图像太小",
  imageValidateSizeLabelImageSizeTooBig: "图像太大",
  imageValidateSizeLabelExpectedMinSize: "最小值: {minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "最大值: {maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "分辨率太低",
  imageValidateSizeLabelImageResolutionTooHigh: "分辨率太高",
  imageValidateSizeLabelExpectedMinResolution: "最小分辨率：{minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "最大分辨率：{maxResolution}"
}, Eg = {
  labelIdle: '拖放檔案，或者 <span class="filepond--label-action"> 瀏覽 </span>',
  labelInvalidField: "不支援此檔案",
  labelFileWaitingForSize: "正在計算檔案大小",
  labelFileSizeNotAvailable: "檔案大小不符",
  labelFileLoading: "讀取中",
  labelFileLoadError: "讀取錯誤",
  labelFileProcessing: "上傳",
  labelFileProcessingComplete: "已上傳",
  labelFileProcessingAborted: "上傳已取消",
  labelFileProcessingError: "上傳發生錯誤",
  labelFileProcessingRevertError: "還原錯誤",
  labelFileRemoveError: "刪除錯誤",
  labelTapToCancel: "點擊取消",
  labelTapToRetry: "點擊重試",
  labelTapToUndo: "點擊還原",
  labelButtonRemoveItem: "刪除",
  labelButtonAbortItemLoad: "停止",
  labelButtonRetryItemLoad: "重試",
  labelButtonAbortItemProcessing: "取消",
  labelButtonUndoItemProcessing: "取消",
  labelButtonRetryItemProcessing: "重試",
  labelButtonProcessItem: "上傳",
  labelMaxFileSizeExceeded: "檔案過大",
  labelMaxFileSize: "最大值：{filesize}",
  labelMaxTotalFileSizeExceeded: "超過最大可上傳大小",
  labelMaxTotalFileSize: "最大可上傳大小：{filesize}",
  labelFileTypeNotAllowed: "不支援此類型檔案",
  fileValidateTypeLabelExpectedTypes: "應為 {allButLastType} 或 {lastType}",
  imageValidateSizeLabelFormatError: "不支持此類圖片類型",
  imageValidateSizeLabelImageSizeTooSmall: "圖片過小",
  imageValidateSizeLabelImageSizeTooBig: "圖片過大",
  imageValidateSizeLabelExpectedMinSize: "最小尺寸：{minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "最大尺寸：{maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "解析度過低",
  imageValidateSizeLabelImageResolutionTooHigh: "解析度過高",
  imageValidateSizeLabelExpectedMinResolution: "最低解析度：{minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "最高解析度：{maxResolution}"
}, xg = {
  labelIdle: '拖放檔案，或者 <span class="filepond--label-action"> 瀏覽 </span>',
  labelInvalidField: "不支援此檔案",
  labelFileWaitingForSize: "正在計算檔案大小",
  labelFileSizeNotAvailable: "檔案大小不符",
  labelFileLoading: "讀取中",
  labelFileLoadError: "讀取錯誤",
  labelFileProcessing: "上傳",
  labelFileProcessingComplete: "已上傳",
  labelFileProcessingAborted: "上傳已取消",
  labelFileProcessingError: "上傳發生錯誤",
  labelFileProcessingRevertError: "還原錯誤",
  labelFileRemoveError: "刪除錯誤",
  labelTapToCancel: "點擊取消",
  labelTapToRetry: "點擊重試",
  labelTapToUndo: "點擊還原",
  labelButtonRemoveItem: "刪除",
  labelButtonAbortItemLoad: "停止",
  labelButtonRetryItemLoad: "重試",
  labelButtonAbortItemProcessing: "取消",
  labelButtonUndoItemProcessing: "取消",
  labelButtonRetryItemProcessing: "重試",
  labelButtonProcessItem: "上傳",
  labelMaxFileSizeExceeded: "檔案過大",
  labelMaxFileSize: "最大值：{filesize}",
  labelMaxTotalFileSizeExceeded: "超過最大可上傳大小",
  labelMaxTotalFileSize: "最大可上傳大小：{filesize}",
  labelFileTypeNotAllowed: "不支援此類型檔案",
  fileValidateTypeLabelExpectedTypes: "應為 {allButLastType} 或 {lastType}",
  imageValidateSizeLabelFormatError: "不支持此類圖片類型",
  imageValidateSizeLabelImageSizeTooSmall: "圖片過小",
  imageValidateSizeLabelImageSizeTooBig: "圖片過大",
  imageValidateSizeLabelExpectedMinSize: "最小尺寸：{minWidth} × {minHeight}",
  imageValidateSizeLabelExpectedMaxSize: "最大尺寸：{maxWidth} × {maxHeight}",
  imageValidateSizeLabelImageResolutionTooLow: "解析度過低",
  imageValidateSizeLabelImageResolutionTooHigh: "解析度過高",
  imageValidateSizeLabelExpectedMinResolution: "最低解析度：{minResolution}",
  imageValidateSizeLabelExpectedMaxResolution: "最高解析度：{maxResolution}"
};
Be(Ds);
Be(Os);
Be(Fs);
Be(Bs);
Be(Vs);
Be(Hs);
Be(js);
Be(Ks);
Be(Qs);
window.FilePond = xp;
window.markerjs2 = Dm;
const _n = {
  am: Om,
  ar: Fm,
  az: Bm,
  ca: Nm,
  ckb: Vm,
  cs: Gm,
  da: Um,
  de: Wm,
  el: Hm,
  en: jm,
  es: Ym,
  fa: $m,
  fi: qm,
  fr: Xm,
  he: Zm,
  hr: Km,
  hu: Qm,
  id: Jm,
  it: eg,
  ja: tg,
  km: ig,
  ko: ag,
  lt: og,
  lus: ng,
  lv: sg,
  nb: rg,
  nl: lg,
  pl: cg,
  pt: dg,
  pt_BR: pg,
  ro: hg,
  ru: ug,
  sk: mg,
  sv: gg,
  tr: fg,
  uk: bg,
  vi: yg,
  zh_CN: vg,
  zh_HK: Eg,
  zh_TW: xg
};
function Tg({
  // Annotation-specific config
  hasAnnotation: e = !1,
  annotationTools: t = [],
  annotationColors: i = [],
  annotationStrokeWidth: a = 3,
  annotationToolbarPosition: n = "bottom",
  annotationDefaultColor: o = "#EF4444",
  // All parent FileUpload config
  acceptedFileTypes: s,
  imageEditorEmptyFillColor: r,
  imageEditorMode: l,
  imageEditorViewportHeight: p,
  imageEditorViewportWidth: c,
  deleteUploadedFileUsing: d,
  isDeletable: h,
  isDisabled: u,
  getUploadedFilesUsing: m,
  imageCropAspectRatio: g,
  imagePreviewHeight: b,
  imageResizeMode: E,
  imageResizeTargetHeight: f,
  imageResizeTargetWidth: v,
  imageResizeUpscale: x,
  isAvatar: S,
  hasImageEditor: y,
  hasCircleCropper: C,
  canEditSvgs: T,
  isSvgEditingConfirmed: w,
  confirmSvgEditingMessage: D,
  disabledSvgEditingMessage: A,
  isDownloadable: L,
  isMultiple: V,
  isOpenable: R,
  isPasteable: O,
  isPreviewable: I,
  isReorderable: _,
  itemPanelAspectRatio: B,
  loadingIndicatorPosition: F,
  locale: W,
  maxFiles: N,
  maxFilesValidationMessage: Z,
  maxSize: K,
  minSize: Q,
  maxParallelUploads: me,
  mimeTypeMap: G,
  panelAspectRatio: Y,
  panelLayout: X,
  placeholder: se,
  removeUploadedFileButtonPosition: ie,
  removeUploadedFileUsing: It,
  reorderUploadedFilesUsing: lr,
  shouldAppendFiles: ta,
  shouldOrientImageFromExif: cr,
  shouldTransformImage: dr,
  state: pr,
  uploadButtonPosition: hr,
  uploadingMessage: ur,
  uploadProgressIndicatorPosition: mr,
  uploadUsing: gr
}) {
  return {
    // ==========================================
    // Annotation state
    // ==========================================
    isAnnotating: !1,
    markerArea: null,
    annotationState: null,
    activeAnnotationTool: null,
    annotationColor: o,
    annotationCount: 0,
    originalImageDataUrl: null,
    // Store original image for annotation
    // ==========================================
    // Parent FileUpload state
    // ==========================================
    fileKeyIndex: {},
    pond: null,
    shouldUpdateState: !0,
    state: pr,
    lastState: null,
    error: null,
    uploadedFileIndex: {},
    isEditorOpen: !1,
    editingFile: {},
    currentRatio: "",
    editor: null,
    // ==========================================
    // Initialization
    // ==========================================
    async init() {
      Bi(_n[W] ?? _n.en), this.pond = si(this.$refs.input, {
        acceptedFileTypes: s,
        allowImageExifOrientation: cr,
        allowPaste: O,
        allowRemove: h,
        allowReorder: _,
        allowImagePreview: I,
        allowVideoPreview: I,
        allowAudioPreview: I,
        allowImageTransform: dr,
        credits: !1,
        files: await this.getFiles(),
        imageCropAspectRatio: g,
        imagePreviewHeight: b,
        imageResizeTargetHeight: f,
        imageResizeTargetWidth: v,
        imageResizeMode: E,
        imageResizeUpscale: x,
        imageTransformOutputStripImageHead: !1,
        itemInsertLocation: ta ? "after" : "before",
        ...se && { labelIdle: se },
        maxFiles: N,
        fileAttachmentsMaxFileSize: K,
        minFileSize: Q,
        ...me && { maxParallelUploads: me },
        styleButtonProcessItemPosition: hr,
        styleButtonRemoveItemPosition: ie,
        styleItemPanelAspectRatio: B,
        styleLoadIndicatorPosition: F,
        stylePanelAspectRatio: Y,
        stylePanelLayout: X,
        styleProgressIndicatorPosition: mr,
        server: {
          load: async (k, U) => {
            let $ = await (await fetch(k, { cache: "no-store" })).blob();
            U($);
          },
          process: (k, U, H, $, ge, re) => {
            this.shouldUpdateState = !1;
            let we = ("10000000-1000-4000-8000" + -1e11).replace(
              /[018]/g,
              (ye) => (ye ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> ye / 4).toString(16)
            );
            gr(we, U, (ye) => {
              this.shouldUpdateState = !0, $(ye);
            }, ge, re);
          },
          remove: async (k, U) => {
            let H = this.uploadedFileIndex[k] ?? null;
            H && (await d(H), U());
          },
          revert: async (k, U) => {
            await It(k), U();
          }
        },
        allowImageEdit: y,
        imageEditEditor: {
          open: (k) => this.loadEditor(k),
          onconfirm: () => {
          },
          oncancel: () => this.closeEditor(),
          onclose: () => this.closeEditor()
        },
        fileValidateTypeDetectType: (k, U) => new Promise((H, $) => {
          const ge = k.name.split(".").pop().toLowerCase(), re = G[ge] || U || hh.getType(ge);
          re ? H(re) : $();
        })
      }), this.$watch("state", async () => {
        if (!(!this.pond || !this.shouldUpdateState || this.state === void 0)) {
          if (this.state !== null && Object.values(this.state).filter((k) => k.startsWith("livewire-file:")).length) {
            this.lastState = null;
            return;
          }
          JSON.stringify(this.state) !== this.lastState && (this.lastState = JSON.stringify(this.state), this.pond.files = await this.getFiles());
        }
      }), this.pond.on("reorderfiles", async (k) => {
        const U = k.map((H) => H.source instanceof File ? H.serverId : this.uploadedFileIndex[H.source] ?? null).filter((H) => H);
        await lr(ta ? U : U.reverse());
      }), this.pond.on("initfile", async (k) => {
        !L || S || this.insertDownloadLink(k);
      }), this.pond.on("initfile", async (k) => {
        !R || S || this.insertOpenLink(k);
      }), this.pond.on("addfilestart", async (k) => {
        this.error = null, k.status === ni.PROCESSING_QUEUED && this.dispatchFormEvent("form-processing-started", { message: ur });
      });
      const P = async () => {
        this.pond.getFiles().filter(
          (k) => k.status === ni.PROCESSING || k.status === ni.PROCESSING_QUEUED
        ).length || this.dispatchFormEvent("form-processing-finished");
      };
      this.pond.on("processfile", P), this.pond.on("processfileabort", P), this.pond.on("processfilerevert", P), this.pond.on("warning", (k) => {
        k.body === "Max files" && (this.error = Z);
      }), X === "compact circle" && this.pond.on("error", (k) => {
        this.error = `${k.main}: ${k.sub}`.replace("Expects  or", "Expects");
      }), this.pond.on("removefile", () => this.error = null);
    },
    destroy() {
      this.destroyMarkerArea(), this.destroyEditor(), ri(this.$refs.input), this.pond = null;
    },
    dispatchFormEvent(P, k = {}) {
      this.$el.closest("form")?.dispatchEvent(
        new CustomEvent(P, { composed: !0, cancelable: !0, detail: k })
      );
    },
    // ==========================================
    // File Management
    // ==========================================
    async getUploadedFiles() {
      const P = await m();
      this.fileKeyIndex = P ?? {}, this.uploadedFileIndex = Object.entries(this.fileKeyIndex).filter(([k, U]) => U?.url).reduce((k, [U, H]) => (k[H.url] = U, k), {});
    },
    async getFiles() {
      await this.getUploadedFiles();
      let P = [];
      for (const k of Object.values(this.fileKeyIndex))
        k && P.push({
          source: k.url,
          options: {
            type: "local",
            ...!k.type || I && (/^audio/.test(k.type) || /^image/.test(k.type) || /^video/.test(k.type)) ? {} : { file: { name: k.name, size: k.size, type: k.type } }
          }
        });
      return ta ? P : P.reverse();
    },
    insertDownloadLink(P) {
      if (P.origin !== Fi.LOCAL) return;
      const k = this.getDownloadLink(P);
      k && document.getElementById(`filepond--item-${P.id}`)?.querySelector(".filepond--file-info-main")?.prepend(k);
    },
    insertOpenLink(P) {
      if (P.origin !== Fi.LOCAL) return;
      const k = this.getOpenLink(P);
      k && document.getElementById(`filepond--item-${P.id}`)?.querySelector(".filepond--file-info-main")?.prepend(k);
    },
    getDownloadLink(P) {
      if (!P.source) return;
      const k = document.createElement("a");
      return k.className = "filepond--download-icon", k.href = P.source, k.download = P.file.name, k;
    },
    getOpenLink(P) {
      if (!P.source) return;
      const k = document.createElement("a");
      return k.className = "filepond--open-icon", k.href = P.source, k.target = "_blank", k;
    },
    // ==========================================
    // Editor Management (Cropper)
    // ==========================================
    initEditor() {
      u || !y || (this.editor = new As(this.$refs.editor, {
        aspectRatio: c / p,
        autoCropArea: 1,
        center: !0,
        crop: (P) => {
          this.$refs.xPositionInput.value = Math.round(P.detail.x), this.$refs.yPositionInput.value = Math.round(P.detail.y), this.$refs.heightInput.value = Math.round(P.detail.height), this.$refs.widthInput.value = Math.round(P.detail.width), this.$refs.rotationInput.value = P.detail.rotate;
        },
        cropBoxResizable: !0,
        guides: !0,
        highlight: !0,
        responsive: !0,
        toggleDragModeOnDblclick: !0,
        viewMode: l,
        wheelZoomRatio: 0.02
      }));
    },
    closeEditor() {
      this.editingFile = {}, this.isEditorOpen = !1, this.isAnnotating = !1, this.activeAnnotationTool = null, this.annotationState = null, this.annotationCount = 0, this.originalImageDataUrl = null, this.destroyMarkerArea(), this.destroyEditor();
    },
    resetEditor() {
      this.editor && this.editor.reset();
    },
    fixImageDimensions(P, k) {
      if (P.type !== "image/svg+xml") return k(P);
      const U = new FileReader();
      U.onload = (H) => {
        const $ = new DOMParser().parseFromString(H.target.result, "image/svg+xml")?.querySelector("svg");
        if (!$) return k(P);
        const ge = ["viewBox", "ViewBox", "viewbox"].find((we) => $.hasAttribute(we));
        if (!ge) return k(P);
        const re = $.getAttribute(ge).split(" ");
        return !re || re.length !== 4 ? k(P) : ($.setAttribute("width", parseFloat(re[2]) + "pt"), $.setAttribute("height", parseFloat(re[3]) + "pt"), k(new File(
          [new Blob([new XMLSerializer().serializeToString($)], { type: "image/svg+xml" })],
          P.name,
          { type: "image/svg+xml", _relativePath: "" }
        )));
      }, U.readAsText(P);
    },
    loadEditor(P) {
      if (u || !y || !P) return;
      const k = P.type === "image/svg+xml";
      if (!T && k) {
        alert(A);
        return;
      }
      w && k && !confirm(D) || this.fixImageDimensions(P, (U) => {
        this.editingFile = U, this.initEditor();
        const H = new FileReader();
        H.onload = ($) => {
          this.isEditorOpen = !0, this.originalImageDataUrl = $.target.result, setTimeout(() => this.editor.replace($.target.result), 200);
        }, H.readAsDataURL(P);
      });
    },
    getRoundedCanvas(P) {
      let k = P.width, U = P.height, H = document.createElement("canvas");
      H.width = k, H.height = U;
      let $ = H.getContext("2d");
      return $.imageSmoothingEnabled = !0, $.drawImage(P, 0, 0, k, U), $.globalCompositeOperation = "destination-in", $.beginPath(), $.ellipse(k / 2, U / 2, k / 2, U / 2, 0, 0, 2 * Math.PI), $.fill(), H;
    },
    destroyEditor() {
      this.editor && typeof this.editor.destroy == "function" && this.editor.destroy(), this.editor = null;
    },
    // ==========================================
    // Annotation Methods
    // ==========================================
    activateAnnotationTool(P) {
      if (e) {
        if (this.activeAnnotationTool = P, !this.isAnnotating)
          this.startAnnotating(P);
        else if (this.markerArea) {
          const k = this.getMarkerType(P);
          k && this.markerArea.createNewMarker(k);
        }
      }
    },
    startAnnotating(P = null) {
      if (!e) return;
      const k = this.$refs.annotationImage;
      if (!k) {
        console.error("Annotation image element not found");
        return;
      }
      if (this.editor) {
        const U = this.editor.getCroppedCanvas();
        U ? k.src = U.toDataURL("image/png") : k.src = this.originalImageDataUrl || this.$refs.editor.src;
      } else
        k.src = this.originalImageDataUrl || this.$refs.editor.src;
      this.isAnnotating = !0, k.onload = () => {
        this.initMarkerArea(P);
      }, k.complete && this.$nextTick(() => {
        this.initMarkerArea(P);
      });
    },
    finishAnnotating() {
      this.isAnnotating && (this.markerArea && (this.annotationState = this.markerArea.getState(), this.annotationCount = this.annotationState?.markers?.length || 0, this.markerArea.close()), this.markerArea = null, this.isAnnotating = !1, this.activeAnnotationTool = null);
    },
    setAnnotationColor(P) {
      this.annotationColor = P, this.markerArea && (this.markerArea.settings.defaultColor = P, this.markerArea.currentMarker && (this.markerArea.currentMarker.strokeColor = P, this.markerArea.currentMarker.fillColor = P));
    },
    getMarkerType(P) {
      return {
        ArrowMarker: Bt,
        FrameMarker: Ft,
        FreehandMarker: et,
        EllipseMarker: Ut,
        HighlightMarker: Nt,
        TextMarker: ot,
        CalloutMarker: yi,
        LineMarker: Gt,
        CoverMarker: bi,
        EllipseFrameMarker: Wi,
        MeasurementMarker: Ui,
        CurveMarker: Hi
      }[P];
    },
    getAvailableMarkerTypes() {
      const P = {
        ArrowMarker: Bt,
        FrameMarker: Ft,
        FreehandMarker: et,
        EllipseMarker: Ut,
        HighlightMarker: Nt,
        TextMarker: ot,
        CalloutMarker: yi,
        LineMarker: Gt,
        CoverMarker: bi,
        EllipseFrameMarker: Wi,
        MeasurementMarker: Ui,
        CurveMarker: Hi
      };
      return !t || t.length === 0 ? Object.values(P) : t.map((k) => P[k]).filter(Boolean);
    },
    initMarkerArea(P = null) {
      if (!e) return;
      const k = this.$refs.annotationImage;
      if (!k) {
        console.error("Annotation image element not found");
        return;
      }
      this.destroyMarkerArea(), this.markerArea = new Ba(k);
      const U = this.$refs.annotationContainer;
      if (U && (this.markerArea.targetRoot = U), this.markerArea.availableMarkerTypes = this.getAvailableMarkerTypes(), this.markerArea.renderAtNaturalSize = !0, this.markerArea.renderImageType = "image/png", this.markerArea.renderImageQuality = 1, this.markerArea.uiStyleSettings.toolboxColor = "#1f2937", this.markerArea.uiStyleSettings.toolboxAccentColor = "#3b82f6", this.markerArea.uiStyleSettings.toolbarBackgroundColor = "#1f2937", this.markerArea.uiStyleSettings.toolbarBackgroundHoverColor = "#374151", this.markerArea.uiStyleSettings.toolbarColor = "#ffffff", this.markerArea.uiStyleSettings.toolbarHeight = 40, this.markerArea.settings.defaultColor = this.annotationColor, this.markerArea.settings.defaultStrokeWidth = a, this.markerArea.settings.defaultFontFamily = "Inter, system-ui, sans-serif", i.length > 0 && (this.markerArea.settings.defaultColorSet = i), this.markerArea.addEventListener("markercreate", (H) => {
        this.annotationCount = this.markerArea.getState()?.markers?.length || 0;
      }), this.markerArea.addEventListener("markerdelete", (H) => {
        this.$nextTick(() => {
          this.annotationCount = this.markerArea.getState()?.markers?.length || 0;
        });
      }), this.markerArea.show(), this.annotationState && this.annotationState.markers?.length > 0 && setTimeout(() => {
        this.markerArea && (this.markerArea.restoreState(this.annotationState), this.annotationCount = this.annotationState.markers.length);
      }, 100), P) {
        const H = this.getMarkerType(P);
        H && setTimeout(() => {
          this.markerArea && this.markerArea.createNewMarker(H);
        }, 200);
      }
    },
    destroyMarkerArea() {
      if (this.markerArea) {
        try {
          this.markerArea.close();
        } catch {
        }
        this.markerArea = null;
      }
    },
    // ==========================================
    // Save Logic (Crop + Annotation)
    // ==========================================
    async saveEditor() {
      if (!(u || !y)) {
        if (this.isAnnotating && this.markerArea)
          return new Promise((P) => {
            this.markerArea.addEventListener("render", (k) => {
              this.processAndSaveImage(k.dataUrl).then(P);
            }), this.markerArea.render();
          });
        if (e && this.annotationState?.markers?.length > 0) {
          let P = this.editor.getCroppedCanvas({
            fillColor: r ?? "transparent",
            imageSmoothingEnabled: !0,
            imageSmoothingQuality: "high"
          });
          C && (P = this.getRoundedCanvas(P));
          try {
            P = await this.applyAnnotationsToCanvas(P);
          } catch (k) {
            console.error("Error applying annotations:", k);
          }
          this.processAndSaveCanvas(P);
        } else {
          let P = this.editor.getCroppedCanvas({
            fillColor: r ?? "transparent",
            height: f,
            imageSmoothingEnabled: !0,
            imageSmoothingQuality: "high",
            width: v
          });
          C && (P = this.getRoundedCanvas(P)), this.processAndSaveCanvas(P);
        }
      }
    },
    async processAndSaveImage(P) {
      return new Promise((k) => {
        const U = new Image();
        U.onload = () => {
          const H = document.createElement("canvas");
          H.width = U.width, H.height = U.height, H.getContext("2d").drawImage(U, 0, 0), this.processAndSaveCanvas(H), k();
        }, U.src = P;
      });
    },
    processAndSaveCanvas(P) {
      P.toBlob(
        (k) => {
          V && this.pond.removeFile(
            this.pond.getFiles().find((U) => U.filename === this.editingFile.name)?.id,
            { revert: !0 }
          ), this.$nextTick(() => {
            this.shouldUpdateState = !1;
            let U = this.editingFile.name.slice(0, this.editingFile.name.lastIndexOf(".")), H = this.editingFile.name.split(".").pop();
            H === "svg" && (H = "png");
            const $ = /-v(\d+)/;
            $.test(U) ? U = U.replace($, (ge, re) => `-v${Number(re) + 1}`) : U += "-v1", this.pond.addFile(
              new File([k], `${U}.${H}`, {
                type: this.editingFile.type === "image/svg+xml" || C ? "image/png" : this.editingFile.type,
                lastModified: (/* @__PURE__ */ new Date()).getTime()
              })
            ).then(() => this.closeEditor()).catch(() => this.closeEditor());
          });
        },
        C ? "image/png" : this.editingFile.type
      );
    },
    async applyAnnotationsToCanvas(P) {
      return new Promise((k, U) => {
        const H = new Image();
        H.onload = async () => {
          const $ = document.createElement("div");
          $.style.cssText = "position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;z-index:-9999;opacity:0;", $.className = "markerjs-hidden-render", document.body.appendChild($);
          const ge = document.createElement("img");
          ge.src = P.toDataURL("image/png"), $.appendChild(ge), ge.onload = () => {
            try {
              const re = this.scaleAnnotationState(
                this.annotationState,
                this.annotationState.width,
                this.annotationState.height,
                H.width,
                H.height
              ), we = new Ba(ge);
              we.targetRoot = $, we.renderAtNaturalSize = !0, we.renderImageType = "image/png", we.renderImageQuality = 1, we.addEventListener("render", (ye) => {
                const st = new Image();
                st.onload = () => {
                  const pe = document.createElement("canvas");
                  pe.width = st.width, pe.height = st.height, pe.getContext("2d").drawImage(st, 0, 0), document.body.removeChild($), k(pe);
                }, st.onerror = () => {
                  document.body.removeChild($), U(new Error("Failed to load annotated image"));
                }, st.src = ye.dataUrl;
              }), we.show(), re.markers?.length > 0 && we.restoreState(re), setTimeout(() => {
                we.render();
              }, 50);
            } catch (re) {
              document.body.removeChild($), U(re);
            }
          }, ge.onerror = () => {
            document.body.removeChild($), U(new Error("Failed to create temp image"));
          };
        }, H.onerror = () => U(new Error("Failed to load cropped image")), H.src = P.toDataURL("image/png");
      });
    },
    scaleAnnotationState(P, k, U, H, $) {
      if (!P || !P.markers) return P;
      const ge = H / k, re = $ / U;
      return {
        ...P,
        width: H,
        height: $,
        markers: P.markers.map((we) => {
          const ye = { ...we };
          if (["left", "top", "width", "height", "x1", "y1", "x2", "y2"].forEach((pe) => {
            if (ye[pe] !== void 0) {
              const co = pe.includes("x") || pe === "left" || pe === "width" ? ge : re;
              ye[pe] = ye[pe] * co;
            }
          }), ye.visualTransformMatrix) {
            const pe = ye.visualTransformMatrix;
            pe.e !== void 0 && (pe.e *= ge), pe.f !== void 0 && (pe.f *= re);
          }
          return ye.points && Array.isArray(ye.points) && (ye.points = ye.points.map((pe) => ({
            x: pe.x * ge,
            y: pe.y * re
          }))), ye;
        })
      };
    }
  };
}
export {
  Tg as default
};
//# sourceMappingURL=annotatable-file-upload.js.map
