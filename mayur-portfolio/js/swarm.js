(function () {
  var R = document.documentElement;
  var NAMES = [
    "LINTER",
    "COMPILER",
    "RUNNER",
    "DEBUGGER",
    "BUNDLER",
    "ROUTER",
    "SERVER",
    "QUERY",
    "DEPLOY",
    "TESTER",
    "GIT",
    "API",
    "REACT",
    "NODE",
  ];
  var COL = [
    "#e5323e",
    "#f2efe9",
    "#ff8a5c",
    "#ffd166",
    "#7cc6ff",
    "#9b8cff",
    "#5fe39a",
    "#ff6b9a",
  ];
  var TX = "h1,h2,.hi,.tag,.stack,.intro,.loc,.k,.big",
    BX =
      ".pill,.btn,.chip,.stats>div,.bar,.steps li,.card,.rows a,.marq,.bgword,.ring,.foot",
    MD = ".portrait img";
  var on = false,
    EP = 0,
    tasks = [],
    ag = [],
    L = null,
    sp = 1.5,
    phase = "",
    timers = [],
    tourT = 0,
    stuck = 0,
    total = 0,
    done = 0;
  var $q = function (s) {
      return document.querySelector(s);
    },
    rc = function (e) {
      return e.getBoundingClientRect();
    };
  var ez = function (t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };
  var sleep = function (ms) {
    return new Promise(function (r) {
      setTimeout(r, ms / sp);
    });
  };
  var alive = function (ep) {
    return on && ep === EP;
  };
  function tween(dur, fn, ep) {
    return new Promise(function (res) {
      var t0 = performance.now();
      (function f(now) {
        if (!alive(ep)) return res(false);
        var t = Math.min(1, (now - t0) / (dur / sp));
        fn(t);
        t < 1 ? requestAnimationFrame(f) : res(true);
      })(t0);
    });
  }
  function mk(i, x, y) {
    var e = document.createElement("div"),
      c = COL[i % COL.length];
    e.className = "sw-ag";
    e.style.setProperty("--c", c);
    e.style.setProperty("--ct", i % 8 === 0 ? "#fff" : "#0b0b0b");
    e.innerHTML =
      '<svg width="20" height="24" viewBox="0 0 20 24"><path d="M2 2v18l5-4.8 3.4 7.6 3.1-1.4-3.3-7.4H17z" fill="' +
      c +
      '" stroke="#0b0b0b" stroke-width="1.4" stroke-linejoin="round"/></svg><span class="sw-tag"></span>';
    e.lastChild.textContent = NAMES[i % NAMES.length];
    L.appendChild(e);
    var a = { e: e, x: x, y: y, busy: false, wx: x, wy: y, wt: 0 };
    a.set = function (nx, ny) {
      a.x = nx;
      a.y = ny;
      e.style.transform = "translate3d(" + nx + "px," + ny + "px,0)";
    };
    a.set(x, y);
    ag.push(a);
    return a;
  }
  function moveTo(a, pt, ep, dur) {
    var sx = a.x,
      sy = a.y,
      p0 = pt();
    dur =
      dur ||
      Math.min(800, Math.max(240, Math.hypot(p0.x - sx, p0.y - sy) * 0.7));
    return tween(
      dur,
      function (t) {
        var e = ez(t),
          p = pt();
        a.set(sx + (p.x - sx) * e, sy + (p.y - sy) * e);
      },
      ep,
    );
  }
  function showEl(el) {
    el.classList.add("sw-t");
    el.classList.remove("sw-h");
    el.style.clipPath = "";
    setTimeout(function () {
      el.classList.remove("sw-t");
    }, 450);
  }
  function reveal(t) {
    if (t.s === "done") return;
    t.s = "done";
    done++;
    showEl(t.el);
  }
  function collect() {
    var map = new Map();
    tasks = [];
    [
      [TX, "text"],
      [BX, "box"],
      [MD, "media"],
    ].forEach(function (p) {
      document.querySelectorAll(p[0]).forEach(function (el) {
        if (
          el.closest("header,#sw") ||
          !el.getClientRects().length ||
          map.has(el)
        )
          return;
        var t = { el: el, k: p[1], s: "wait", p: null };
        map.set(el, t);
        tasks.push(t);
      });
    });
    tasks.forEach(function (t) {
      for (var p = t.el.parentElement; p; p = p.parentElement)
        if (map.has(p)) {
          t.p = map.get(p);
          break;
        }
    });
    total = tasks.length;
    done = 0;
  }
  function ready(t) {
    if (t.s !== "wait" || (t.p && t.p.s !== "done")) return false;
    var r = rc(t.el);
    return r.width > 0 && r.bottom > 0 && r.top < innerHeight * 0.94;
  }
  function pick(a) {
    var best = null,
      bs = 1e9;
    tasks.forEach(function (t) {
      if (!ready(t)) return;
      var r = rc(t.el),
        s = r.top * 1.2 + Math.hypot(r.left - a.x, r.top - a.y) * 0.35;
      if (s < bs) {
        bs = s;
        best = t;
      }
    });
    if (best) best.s = "claimed";
    return best;
  }
  async function box(a, t, ep) {
    var el = t.el,
      r0 = rc(el);
    await moveTo(
      a,
      function () {
        var r = rc(el);
        return { x: r.left, y: r.top };
      },
      ep,
    );
    if (!alive(ep)) return;
    var ph = document.createElement("div"),
      wh = document.createElement("div");
    ph.className = "sw-ph";
    wh.className = "sw-wh";
    L.appendChild(ph);
    L.appendChild(wh);
    await tween(
      Math.min(1000, Math.max(400, (r0.width + r0.height) * 0.7)),
      function (k) {
        var e = ez(k),
          q = rc(el),
          w = Math.max(1, q.width * e),
          h = Math.max(1, q.height * e);
        a.set(q.left + w, q.top + h);
        ph.style.cssText =
          "transform:translate(" +
          q.left +
          "px," +
          q.top +
          "px);width:" +
          w +
          "px;height:" +
          h +
          "px";
        wh.textContent = Math.round(w) + " × " + Math.round(h);
        wh.style.transform =
          "translate(" + (q.left + w + 10) + "px," + (q.top + h + 8) + "px)";
      },
      ep,
    );
    reveal(t);
    wh.remove();
    setTimeout(function () {
      ph.remove();
    }, 300);
  }
  async function text(a, t, ep) {
    var el = t.el,
      rg = document.createRange();
    rg.selectNodeContents(el);
    var tr = rg.getBoundingClientRect(),
      r0 = rc(el);
    if (!tr.width) {
      reveal(t);
      return;
    }
    var ox = tr.left - r0.left,
      oy = tr.top - r0.top,
      tw = tr.width,
      th = tr.height;
    await moveTo(
      a,
      function () {
        var r = rc(el);
        return { x: r.left + ox - 2, y: r.top + oy + th / 2 };
      },
      ep,
    );
    if (!alive(ep)) return;
    var car = document.createElement("div");
    car.className = "sw-caret";
    L.appendChild(car);
    el.style.clipPath = "inset(-20px 100% -20px -20px)";
    el.classList.remove("sw-h");
    var big = parseFloat(getComputedStyle(el).fontSize) > 40,
      ch = (el.textContent || "").length;
    await tween(
      Math.min(big ? 1200 : 1500, Math.max(300, ch * (big ? 70 : 16))),
      function (k) {
        var r = rc(el),
          x = ox + tw * k;
        el.style.clipPath =
          "inset(-20px " + Math.max(0, r.width - x) + "px -20px -20px)";
        car.style.transform =
          "translate(" + (r.left + x) + "px," + (r.top + oy) + "px)";
        car.style.height = th + "px";
        a.set(r.left + x + 8, r.top + oy + th);
      },
      ep,
    );
    car.remove();
    reveal(t);
  }
  async function media(a, t, ep) {
    var el = t.el;
    await moveTo(
      a,
      function () {
        var r = rc(el);
        return { x: r.right - 6, y: r.top };
      },
      ep,
    );
    if (!alive(ep)) return;
    el.style.clipPath = "inset(0 0 100% 0)";
    el.classList.remove("sw-h");
    var sc = document.createElement("div");
    sc.className = "sw-scan";
    L.appendChild(sc);
    await tween(
      Math.min(900, Math.max(420, rc(el).height * 1.6)),
      function (k) {
        var e = ez(k),
          r = rc(el),
          y = r.top + r.height * e;
        el.style.clipPath = "inset(0 0 " + (100 - e * 100) + "% 0)";
        sc.style.transform = "translate(" + r.left + "px," + y + "px)";
        sc.style.width = r.width + "px";
        a.set(r.right - 6, y);
      },
      ep,
    );
    sc.remove();
    reveal(t);
  }
  async function run(a, t) {
    var ep = EP;
    a.busy = true;
    try {
      await { box: box, text: text, media: media }[t.k](a, t, ep);
    } catch (e) {}
    if (alive(ep)) reveal(t);
    a.busy = false;
  }
  async function loop(a, ep) {
    while (alive(ep)) {
      var t = pick(a);
      if (t) await run(a, t);
      else await sleep(140);
    }
  }
  function drift(ep) {
    if (!alive(ep)) return;
    var now = performance.now();
    ag.forEach(function (a, i) {
      if (phase === "finale") {
        var R =
            Math.min(innerWidth, innerHeight) * (innerWidth < 600 ? 0.34 : 0.3),
          an = now / 650 + (i / ag.length) * Math.PI * 2;
        a.set(
          a.x + (innerWidth / 2 + Math.cos(an) * R - a.x) * 0.12,
          a.y + (innerHeight / 2 + Math.sin(an) * R * 0.78 - a.y) * 0.12,
        );
        return;
      }
      if (a.busy || phase === "home") return;
      if (now > a.wt) {
        a.wx = 60 + Math.random() * (innerWidth - 120);
        a.wy = innerHeight * (0.55 + Math.random() * 0.35);
        a.wt = now + 1600 + Math.random() * 2200;
      }
      a.set(a.x + (a.wx - a.x) * 0.05, a.y + (a.wy - a.y) * 0.05);
    });
  }
  function tick(ep) {
    if (!alive(ep) || phase !== "build") return;
    var now = performance.now();
    tasks.forEach(function (t) {
      if (t.s === "wait" && rc(t.el).bottom < 0) reveal(t);
    });
    if (
      !tasks.some(function (t) {
        return t.s !== "done";
      })
    ) {
      phase = "finale";
      finale(ep);
      return;
    }
    var idle = ag.every(function (a) {
        return !a.busy;
      }),
      any = tasks.some(ready),
      bottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    if (idle && !any) {
      if (!bottom) {
        if (now > tourT) {
          tourT = now + 1100 / sp;
          scrollBy({ top: innerHeight * 0.6, behavior: "smooth" });
        }
      } else if (!stuck) stuck = now;
      else if (now - stuck > 700)
        tasks.forEach(function (t) {
          reveal(t);
        });
    } else stuck = 0;
  }
  var wait = function (ms) {
    return new Promise(function (r) {
      setTimeout(r, ms);
    });
  };
  async function finale(ep) {
    var m = document.createElement("div");
    m.className = "sw-done";
    m.setAttribute("role", "status");
    m.innerHTML =
      '<span class="ok">✓</span><h3>Agents <em>finished.</em></h3><p>' +
      total +
      " layers built by " +
      ag.length +
      " agents</p>";
    L.appendChild(m);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        m.classList.add("on");
      });
    });
    await wait(2000);
    if (!alive(ep)) return;
    scrollTo({ top: 0, behavior: "smooth" });
    var t0 = performance.now();
    while (alive(ep) && scrollY > 4 && performance.now() - t0 < 6000)
      await wait(100);
    if (!alive(ep)) return;
    m.classList.remove("on");
    phase = "home";
    var r = rc($q(".logo"));
    await Promise.all(
      ag.map(function (a, i) {
        return new Promise(function (res) {
          setTimeout(function () {
            moveTo(
              a,
              function () {
                return { x: r.left + 30, y: r.top + 20 };
              },
              ep,
              700,
            ).then(function () {
              a.e.style.opacity = 0;
              res();
            });
          }, i * 60);
        });
      }),
    );
    if (alive(ep)) teardown();
  }
  function teardown() {
    on = false;
    EP++;
    timers.forEach(clearInterval);
    timers = [];
    tasks.forEach(function (t) {
      t.el.classList.remove("sw-h", "sw-t");
      t.el.style.clipPath = "";
    });
    tasks = [];
    ag = [];
    if (L) {
      L.remove();
      L = null;
    }
  }
  async function start() {
    if (on) teardown();
    on = true;
    EP++;
    var ep = EP;
    phase = "build";
    stuck = 0;
    tourT = 0;
    scrollTo({ top: 0, behavior: "instant" });
    L = document.createElement("div");
    L.id = "sw";
    document.body.appendChild(L);
    collect();
    tasks.forEach(function (t) {
      t.el.classList.add("sw-t", "sw-h");
    });
    var lr = rc($q(".logo")),
      cx = lr.left + 30,
      cy = lr.top + lr.height / 2 + 22,
      n = innerWidth < 700 ? 5 : 9;
    for (var i = 0; i < n; i++) mk(i, cx, cy);
    await tween(
      1300,
      function (k) {
        var rad = 18 + 46 * ez(Math.min(1, k * 1.6));
        ag.forEach(function (a, i) {
          var an = k * Math.PI * 2.2 + (i / n) * Math.PI * 2;
          a.set(cx + Math.cos(an) * rad, cy + Math.sin(an) * rad * 0.7);
        });
      },
      ep,
    );
    if (!alive(ep)) return;
    tasks.forEach(function (t) {
      t.el.classList.remove("sw-t");
    });
    ag.forEach(function (a, i) {
      setTimeout(
        function () {
          loop(a, ep);
        },
        (i * 70) / sp,
      );
    });
    timers.push(
      setInterval(function () {
        tick(ep);
      }, 150),
      setInterval(function () {
        drift(ep);
      }, 33),
    );
  }
  var go = function () {
    start().catch(teardown);
  };
  $("swb").onclick = go;
  addEventListener("keydown", function (e) {
    if (e.altKey && e.shiftKey && e.code === "KeyS") {
      e.preventDefault();
      on ? teardown() : go();
      return;
    }
    if (on && e.key === "Escape") teardown();
  });
  addEventListener("pagehide", teardown);
  var first = true;
  try {
    first = !sessionStorage.getItem("mayur-sw");
  } catch (e) {}
  if (
    first &&
    matchMedia("(pointer:fine)").matches &&
    innerWidth >= 900 &&
    !matchMedia("(prefers-reduced-motion:reduce)").matches &&
    !R.classList.contains("nomo")
  ) {
    try {
      sessionStorage.setItem("mayur-sw", "1");
    } catch (e) {}
    Promise.race([document.fonts ? document.fonts.ready : 0, wait(1500)]).then(
      go,
    );
  }
  function $(i) {
    return document.getElementById(i);
  }
})();
