(function () {
  var $ = function (i) {
      return document.getElementById(i);
    },
    R = document.documentElement;
  $("yr").textContent = new Date().getFullYear();
  var tools = [
      "Node.js",
      "MongoDB",
      "JavaScript",
      "React",
      "Express",
      "VS Code",
      "Claude AI",
      "ChatGPT",
      "GitHub",
    ],
    m = $("mq");
  m.innerHTML = tools
    .concat(tools, tools, tools)
    .map(function (t) {
      return "<span>" + t + "</span>";
    })
    .join("");
  var sk = [
    ["React", 85],
    ["Node.js", 89],
    ["MongoDB", 80],
    ["JavaScript", 95],
    ["Express", 90],
  ];
  $("bars").innerHTML =
    '<p class="k">What I use</p>' +
    sk
      .map(function (s) {
        return (
          '<div class="bar"><p><span>' +
          s[0] +
          "</span><span>" +
          s[1] +
          '%</span></p><div><i data-w="' +
          s[1] +
          '"></i></div></div>'
        );
      })
      .join("");
  var io = new IntersectionObserver(
    function (e) {
      e.forEach(function (x) {
        if (x.isIntersecting) {
          x.target.style.width = x.target.dataset.w + "%";
          io.unobserve(x.target);
        }
      });
    },
    { threshold: 0.3 },
  );
  document.querySelectorAll("[data-w]").forEach(function (b) {
    io.observe(b);
  });
  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) {
      return null;
    }
  }
  var th = store("mayur-theme") || "dark";
  function setTheme(t) {
    R.setAttribute("data-theme", t);
    $("theme").setAttribute("aria-pressed", t === "light");
    $("theme").textContent = t === "light" ? "Dark" : "Light";
    store("mayur-theme", t);
  }
  setTheme(th);
  $("theme").onclick = function () {
    setTheme(R.getAttribute("data-theme") === "dark" ? "light" : "dark");
  };
  fetch(
    "https://api.github.com/users/mayurmemariya077/repos?per_page=100&sort=pushed",
  )
    .then(function (r) {
      return r.ok ? r.json() : [];
    })
    .then(function (a) {
      a = (a || [])
        .filter(function (r) {
          return !r.fork && !r.archived;
        })
        .slice(0, 6);
      if (!a.length) return;
      $("repos").innerHTML = a
        .map(function (r) {
          var d = (r.description || "Public repository on GitHub.").replace(
            /</g,
            "&lt;",
          );
          return (
            '<a class="card" href="' +
            r.html_url +
            '" target="_blank" rel="noopener noreferrer"><h3>' +
            r.name.replace(/</g, "&lt;") +
            "</h3><p>" +
            d +
            "</p><small>" +
            (r.language || "Code") +
            "</small></a>"
          );
        })
        .join("");
      $("work").hidden = false;
    })
    .catch(function () {});
  var mo = store("mayur-motion");
  function setMo(off) {
    R.classList.toggle("nomo", off);
    $("mo").setAttribute("aria-pressed", off);
    $("mo").textContent = off ? "Motion off" : "Motion";
    store("mayur-motion", off ? "off" : "on");
  }
  setMo(mo === "off");
  $("mo").onclick = function () {
    setMo(!R.classList.contains("nomo"));
  };
  var nv = document.querySelector("nav"),
    mb = $("mb");
  function cm(o) {
    nv.classList.toggle("open", o);
    mb.setAttribute("aria-expanded", o);
  }
  mb.onclick = function () {
    cm(!nv.classList.contains("open"));
  };
  nv.onclick = function (e) {
    if (e.target.tagName === "A") cm(false);
  };
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") cm(false);
  });
  var links = [].slice.call(nv.querySelectorAll("a"));
  function sc() {
    var h = document.documentElement,
      m = h.scrollHeight - innerHeight;
    $("pg").style.width = (m > 0 ? (scrollY / m) * 100 : 0) + "%";
    var cur = null;
    links.forEach(function (a) {
      var t = document.querySelector(a.getAttribute("href"));
      if (
        t &&
        t.getClientRects().length &&
        t.getBoundingClientRect().top <= 140
      )
        cur = a;
    });
    links.forEach(function (a) {
      a.classList.toggle("on", a === cur);
    });
  }
  addEventListener("scroll", sc, { passive: true });
  sc();
  var KW = [
    "react",
    "node.js",
    "mongodb",
    "javascript",
    "express",
    "html",
    "css",
    "git",
    "github",
    "responsive",
    "full stack",
    "rest api",
    "frontend",
    "backend",
  ];
  $("jb").onclick = function () {
    var t = " " + $("jd").value.toLowerCase() + " ",
      hit = KW.filter(function (k) {
        return new RegExp(
          "(^|[^a-z0-9+])" + k.replace(/[.+]/g, "\\$&") + "($|[^a-z0-9+])",
        ).test(t);
      });
    $("jr").textContent = t.trim()
      ? hit.length +
        " of " +
        KW.length +
        " skills matched (" +
        Math.round((hit.length / KW.length) * 100) +
        "%)" +
        (hit.length ? ": " + hit.slice(0, 12).join(", ") : "")
      : "Paste a job description first.";
  };
  var ba = $("ba");
  function bx(p) {
    p = Math.max(0, Math.min(100, p));
    ba.style.setProperty("--x", p + "%");
    ba.setAttribute("aria-valuenow", Math.round(p));
  }
  function bm(e) {
    var r = ba.getBoundingClientRect();
    bx(((e.clientX - r.left) / r.width) * 100);
  }
  ba.onpointerdown = function (e) {
    ba.setPointerCapture(e.pointerId);
    ba.dataset.t = 1;
    bm(e);
    ba.onpointermove = bm;
  };
  ba.onpointerup = function () {
    ba.onpointermove = null;
  };
  ba.onkeydown = function (e) {
    var v = +ba.getAttribute("aria-valuenow");
    if (e.key === "ArrowLeft") {
      bx(v - 5);
      ba.dataset.t = 1;
    }
    if (e.key === "ArrowRight") {
      bx(v + 5);
      ba.dataset.t = 1;
    }
  };
  addEventListener(
    "scroll",
    function () {
      if (ba.dataset.t) return;
      var r = ba.getBoundingClientRect();
      bx(((innerHeight - r.top) / (innerHeight + r.height)) * 100);
    },
    { passive: true },
  );
  var CP = [
      [
        "build frontend",
        "React components and a responsive layout. Next action: test on mobile.",
      ],
      [
        "build api",
        "Node.js and Express routes. Next action: connect MongoDB.",
      ],
      ["store data", "MongoDB collections and queries. Next action: deploy."],
    ],
    ci = 0;
  function cr() {
    var c = CP[ci++ % CP.length];
    $("cn").innerHTML =
      "<i>mayur@web:~$</i> " + c[0] + "<br><b>" + c[1] + "</b>";
  }
  cr();
  setInterval(cr, 3000);
  var ns = "mayurpatel-portfolio",
    base = "https://abacus.jasoncameron.dev/";
  function show(v) {
    if (typeof v !== "number") return;
    $("vn").textContent = v.toLocaleString("en-IN");
    $("vis").hidden = false;
    store("mayur-visits", v);
  }
  var c = +store("mayur-visits");
  if (c > 0) show(c);
  function call(op) {
    fetch(base + op + "/" + ns + "/visits", { cache: "no-store" })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (j) {
        j && show(j.value);
      })
      .catch(function () {});
  }
  call("hit");
  setInterval(function () {
    if (document.visibilityState === "visible") call("get");
  }, 15000);
})();
