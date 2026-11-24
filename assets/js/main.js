/* Renders the site from window.SITE (content.js). No build step, no dependencies. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ----------------------------- Icons ----------------------------- */
  var I = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
  };

  /* ---------------------------- Diagrams ---------------------------- */
  function defs(u) {
    var m = function (id, cls) {
      return '<marker id="' + id + "-" + u + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="' + cls + '"/></marker>';
    };
    return "<defs>" + m("ah", "ah") + m("aha", "ah-a") + m("ahg", "ah-g") + "</defs>";
  }
  function arrow(u, kind) { return ' marker-end="url(#' + (kind || "ah") + "-" + u + ')"'; }

  var D = {};

  D.systolic = function (u) {
    var pe = function (x, y, r, c) {
      return '<rect class="box ' + (r === c ? "box-a" : "") + '" x="' + x + '" y="' + y + '" width="110" height="88" rx="10"/>' +
        '<text class="t-lg" x="' + (x + 55) + '" y="' + (y + 30) + '" text-anchor="middle">PE' + r + c + "</text>" +
        '<text class="t-sm" x="' + (x + 55) + '" y="' + (y + 50) + '" text-anchor="middle">Baugh-Wooley ×</text>' +
        '<text class="t-sm" x="' + (x + 55) + '" y="' + (y + 66) + '" text-anchor="middle">Wallace → CLA acc</text>';
    };
    return '<svg class="dg" viewBox="0 0 460 312" role="img" aria-label="2 by 2 output-stationary systolic array: activations flow right, weights flow down, each PE accumulates its own output">' + defs(u) +
      '<text class="t-sm" x="280" y="14" text-anchor="middle">weights (B) flow ↓</text>' +
      '<text class="t-md" x="205" y="34" text-anchor="middle">b₀</text><text class="t-md" x="355" y="34" text-anchor="middle">b₁</text>' +
      '<path class="ln-g flow" d="M205 40V60"' + arrow(u, "ahg") + "/>" +
      '<path class="ln-g flow" d="M355 40V60"' + arrow(u, "ahg") + "/>" +
      '<path class="ln-g flow" d="M205 150V180"' + arrow(u, "ahg") + "/>" +
      '<path class="ln-g flow" d="M355 150V180"' + arrow(u, "ahg") + "/>" +
      '<text class="t-sm" x="12" y="72">activations (A)</text><text class="t-sm" x="12" y="86">flow →</text>' +
      '<text class="t-md" x="40" y="110" text-anchor="middle">a₀</text><text class="t-md" x="40" y="230" text-anchor="middle">a₁</text>' +
      '<path class="ln-a flow" d="M60 106H148"' + arrow(u, "aha") + "/>" +
      '<path class="ln-a flow" d="M262 106H298"' + arrow(u, "aha") + "/>" +
      '<path class="ln-a flow" d="M60 226H148"' + arrow(u, "aha") + "/>" +
      '<path class="ln-a flow" d="M262 226H298"' + arrow(u, "aha") + "/>" +
      pe(150, 62, 0, 0) + pe(300, 62, 0, 1) + pe(150, 182, 1, 0) + pe(300, 182, 1, 1) +
      '<path class="ln dash" d="M412 106H446"/><path class="ln dash" d="M412 226H446"/>' +
      '<path class="ln dash" d="M205 272V290"/><path class="ln dash" d="M355 272V290"/>' +
      '<text class="t-sm" x="280" y="306" text-anchor="middle">output-stationary: C[i][j] accumulates inside PE[i][j] · INT8 · 65 nm</text>' +
      "</svg>";
  };

  D.mesi = function (u) {
    var st = function (x, y, L, name, cls) {
      return '<circle class="box ' + cls + '" cx="' + x + '" cy="' + y + '" r="34"/>' +
        '<text class="t-lg" x="' + x + '" y="' + (y + 3) + '" text-anchor="middle" style="font-size:20px">' + L + "</text>" +
        '<text class="t-sm" x="' + x + '" y="' + (y + 19) + '" text-anchor="middle" style="font-size:9px">' + name + "</text>";
    };
    return '<svg class="dg" viewBox="0 0 480 312" role="img" aria-label="MESI state diagram showing processor-initiated and snooped transitions between Modified, Exclusive, Shared and Invalid">' + defs(u) +
      '<path class="ln-a" d="M334 70H148"' + arrow(u, "aha") + "/>" +
      '<text class="t-sm" x="240" y="60" text-anchor="middle">PrWr (silent upgrade)</text>' +
      '<path class="ln-a" d="M110 194V108"' + arrow(u, "aha") + "/>" +
      '<text class="t-sm" x="122" y="155">PrWr / BusUpgr</text>' +
      '<path class="ln-a" d="M370 194V108"' + arrow(u, "aha") + "/>" +
      '<text class="t-sm" x="380" y="146">PrRd / BusRd</text><text class="t-sm" x="380" y="160">(no sharers)</text>' +
      '<path class="ln-a" d="M334 230H148"' + arrow(u, "aha") + "/>" +
      '<text class="t-sm" x="240" y="222" text-anchor="middle">PrRd / BusRd (shared)</text>' +
      '<path class="ln-a" d="M342 210L140 92"' + arrow(u, "aha") + "/>" +
      '<text class="t-sm" x="258" y="140" text-anchor="middle" transform="rotate(30.3 258 140)">PrWr / BusRdX</text>' +
      '<path class="ln dash" d="M80 88C34 124 34 176 80 212"' + arrow(u, "ah") + "/>" +
      '<text class="t-sm" x="30" y="150" text-anchor="middle" transform="rotate(-90 30 150)">snoop BusRd / flush</text>' +
      st(110, 70, "M", "Modified", "box-a") + st(370, 70, "E", "Exclusive", "box-g") +
      st(110, 230, "S", "Shared", "") + st(370, 230, "I", "Invalid", "") +
      '<text class="t-sm" x="240" y="296" text-anchor="middle">solid = processor request · dashed = snooped bus event</text>' +
      '<text class="t-sm" x="240" y="309" text-anchor="middle">snooped BusRdX / BusUpgr invalidate other copies → I</text>' +
      "</svg>";
  };

  D.pipeline = function (u) {
    var names = [["IF", "fetch"], ["ID", "decode · RF"], ["EX", "ALU · mul/div"], ["MEM", "dmem · MMIO"], ["WB", "writeback"]];
    var out = '<svg class="dg" viewBox="0 0 520 230" role="img" aria-label="5-stage MIPS pipeline IF ID EX MEM WB with bypass paths into EX and a hazard detection unit">' + defs(u);
    out += '<path class="ln-g dash flow" d="M356 78C356 38 262 38 262 76"' + arrow(u, "ahg") + "/>";
    out += '<path class="ln-g dash flow" d="M456 78C456 16 250 16 250 76"' + arrow(u, "ahg") + "/>";
    out += '<text class="t-sm" x="356" y="14" text-anchor="middle">bypass network → EX</text>';
    names.forEach(function (n, i) {
      var x = 20 + i * 100;
      out += '<rect class="box ' + (i === 2 ? "box-a" : "") + '" x="' + x + '" y="80" width="72" height="66" rx="9"/>';
      out += '<text class="t-lg" x="' + (x + 36) + '" y="110" text-anchor="middle">' + n[0] + "</text>";
      out += '<text class="t-sm" x="' + (x + 36) + '" y="128" text-anchor="middle" style="font-size:8.5px">' + n[1] + "</text>";
      if (i < 4) {
        out += '<rect x="' + (x + 82) + '" y="72" width="8" height="82" rx="2" style="fill:var(--border-strong)"/>';
        out += '<path class="ln" d="M' + (x + 72) + ' 113H' + (x + 81) + '"/>';
        out += '<path class="ln" d="M' + (x + 90) + ' 113H' + (x + 98) + '"' + arrow(u) + "/>";
      }
    });
    out += '<rect class="box" x="146" y="180" width="148" height="34" rx="8"/>';
    out += '<text class="t-md" x="220" y="201" text-anchor="middle">hazard detection</text>';
    out += '<path class="ln dash" d="M176 180V148"' + arrow(u) + '/><path class="ln dash" d="M264 180V148"' + arrow(u) + "/>";
    out += '<text class="t-sm" x="306" y="201">stall / flush · 32-bit MIPS · FPGA</text>';
    return out + "</svg>";
  };

  D.fifo = function (u) {
    return '<svg class="dg" viewBox="0 0 520 262" role="img" aria-label="Asynchronous FIFO: write and read pointers in separate clock domains, Gray-coded and passed through 2-flop synchronizers">' + defs(u) +
      '<path class="domain" d="M260 30V256"/>' +
      '<text class="t-md" x="130" y="22" text-anchor="middle" style="fill:var(--accent)">wclk domain</text>' +
      '<text class="t-md" x="390" y="22" text-anchor="middle" style="fill:var(--accent-2)">rclk domain</text>' +
      '<rect class="box" x="196" y="44" width="128" height="72" rx="10"/>' +
      '<text class="t-lg" x="260" y="76" text-anchor="middle">dual-port</text><text class="t-lg" x="260" y="96" text-anchor="middle">RAM</text>' +
      '<rect class="box box-a" x="20" y="58" width="130" height="50" rx="9"/>' +
      '<text class="t-md" x="85" y="80" text-anchor="middle">wptr</text><text class="t-sm" x="85" y="96" text-anchor="middle">bin → Gray</text>' +
      '<rect class="box box-g" x="370" y="58" width="130" height="50" rx="9"/>' +
      '<text class="t-md" x="435" y="80" text-anchor="middle">rptr</text><text class="t-sm" x="435" y="96" text-anchor="middle">bin → Gray</text>' +
      '<path class="ln" d="M150 70H194"' + arrow(u) + '/><text class="t-sm" x="172" y="62" text-anchor="middle">waddr</text>' +
      '<path class="ln" d="M370 70H326"' + arrow(u) + '/><text class="t-sm" x="348" y="62" text-anchor="middle">raddr</text>' +
      // wptr -> rclk sync
      '<rect class="box" x="292" y="150" width="120" height="40" rx="8"/>' +
      '<rect x="304" y="161" width="16" height="18" rx="2" class="box-g"/><rect x="328" y="161" width="16" height="18" rx="2" class="box-g"/>' +
      '<text class="t-sm" x="352" y="174">2-FF sync</text>' +
      '<path class="ln-a flow" d="M100 108V170H290"' + arrow(u, "aha") + '/><text class="t-sm" x="196" y="164" text-anchor="middle">Gray(wptr)</text>' +
      '<path class="ln-g" d="M412 170H446V110"' + arrow(u, "ahg") + '/><text class="t-sm" x="452" y="146">empty?</text>' +
      // rptr -> wclk sync
      '<rect class="box" x="114" y="206" width="124" height="40" rx="8"/>' +
      '<rect x="132" y="217" width="16" height="18" rx="2" class="box-a"/><rect x="156" y="217" width="16" height="18" rx="2" class="box-a"/>' +
      '<text class="t-sm" x="180" y="230">2-FF sync</text>' +
      '<path class="ln-g flow" d="M470 108V226H240"' + arrow(u, "ahg") + '/><text class="t-sm" x="350" y="220" text-anchor="middle">Gray(rptr)</text>' +
      '<path class="ln-a" d="M114 226H50V110"' + arrow(u, "aha") + '/><text class="t-sm" x="18" y="146">full?</text>' +
      "</svg>";
  };

  D.robot = function (u) {
    return '<svg class="dg" viewBox="0 0 480 250" role="img" aria-label="Robot block diagram: sensors into an Arduino running C++ firmware, driving actuators, with a validated power rail">' + defs(u) +
      '<rect class="box" x="16" y="40" width="120" height="30" rx="7"/><text class="t-sm" x="76" y="59" text-anchor="middle">sensor</text>' +
      '<rect class="box" x="16" y="80" width="120" height="30" rx="7"/><text class="t-sm" x="76" y="99" text-anchor="middle">sensor</text>' +
      '<rect class="box" x="16" y="120" width="120" height="30" rx="7"/><text class="t-sm" x="76" y="139" text-anchor="middle">sensor</text>' +
      '<text class="t-sm" x="76" y="28" text-anchor="middle">multi-sensor input</text>' +
      '<path class="ln-a flow" d="M136 55H176V84H186"' + arrow(u, "aha") + '/><path class="ln-a flow" d="M136 95H186"' + arrow(u, "aha") + '/><path class="ln-a flow" d="M136 135H176V106H186"' + arrow(u, "aha") + "/>" +
      '<rect class="box box-a" x="188" y="52" width="124" height="92" rx="10"/>' +
      '<text class="t-lg" x="250" y="90" text-anchor="middle">Arduino</text><text class="t-sm" x="250" y="110" text-anchor="middle">C++ firmware</text>' +
      '<rect class="box" x="352" y="72" width="112" height="48" rx="8"/><text class="t-md" x="408" y="101" text-anchor="middle">actuators</text>' +
      '<path class="ln-a flow" d="M312 96H350"' + arrow(u, "aha") + "/>" +
      '<path class="ln-g" d="M30 196H450"/><text class="t-sm" x="30" y="188">power rail</text>' +
      '<path class="ln dash" d="M250 144V194"/><path class="ln dash" d="M408 120V194"/><path class="ln dash" d="M76 150V194"/>' +
      '<path class="ln-g" d="M300 230h14l6-14 8 28 8-28 8 28 8-14h52" style="stroke-width:1.3"/>' +
      '<text class="t-sm" x="30" y="234">board bring-up · signal & power validation</text>' +
      "</svg>";
  };

  function diagram(key, uid) { return D[key] ? D[key](uid) : ""; }

  /* ---------------------------- Sections ---------------------------- */
  function renderHero() {
    var pins = function (cls) {
      var s = '<span class="' + cls + '">';
      for (var i = 0; i < 10; i++) s += "<i></i>";
      return s + "</span>";
    };
    var av = S.availability || [];
    var avail = av.map(function (a, i) {
      return i === 1
        ? '<span class="avail-item live"><span class="dot" aria-hidden="true"></span>' + esc(a) + "</span>"
        : '<span class="avail-item">' + esc(a) + "</span>";
    }).join("");

    $("#hero").innerHTML =
      '<div class="hero-text reveal">' +
        '<span class="eyebrow">// ASIC · RTL · Design Verification</span>' +
        "<h1>" + esc(S.name) + "</h1>" +
        '<p class="headline">' + esc(S.headline) + "</p>" +
        '<p class="tagline">' + esc(S.tagline) + "</p>" +
        '<div class="avail">' + avail + "</div>" +
        '<div class="hero-ctas">' +
          '<a class="btn btn-primary" href="' + esc(S.links.resume) + '" download>' + I.file + "Resume (PDF)</a>" +
          '<a class="btn" href="' + esc(S.links.linkedin) + '" target="_blank" rel="noopener">' + I.linkedin + "LinkedIn</a>" +
          '<a class="btn" href="' + esc(S.links.github) + '" target="_blank" rel="noopener">' + I.github + "GitHub</a>" +
          '<a class="btn" href="mailto:' + esc(S.email) + '">' + I.mail + "Email</a>" +
        "</div>" +
        '<p class="hero-loc">' + I.pin + esc(S.location) + "</p>" +
      "</div>" +
      '<div class="chip-wrap reveal" aria-hidden="false">' +
        '<div class="pins" aria-hidden="true">' + pins("top") + pins("bottom") + pins("left") + pins("right") + "</div>" +
        '<div class="chip">' +
          '<img src="' + esc(S.photo) + '" alt="Portrait of ' + esc(S.name) + '" width="900" height="900" fetchpriority="high" />' +
        "</div>" +
        '<span class="pin1" aria-hidden="true"></span>' +
        '<span class="chip-label" aria-hidden="true">' + esc(S.name.toUpperCase()) + "<br><b>DUKE</b> · ECE + CS · '27</span>" +
      "</div>" +
      '<div class="wave" aria-hidden="true">' + waveform() + "</div>";

    if (!reduceMotion) {
      var all = document.querySelectorAll(".pins i");
      setInterval(function () {
        for (var k = 0; k < all.length; k++) all[k].classList.remove("on");
        for (var j = 0; j < 5; j++) all[(Math.random() * all.length) | 0].classList.add("on");
      }, 900);
    }
  }

  function waveform() {
    var W = 1100, x0 = 54, p = 26, clk = "M" + x0 + " 22", x = x0;
    while (x < W) { clk += "V6H" + Math.min(x + p / 2, W) + "V22H" + Math.min(x + p, W); x += p; }
    var bits = [0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0];
    var y = function (b) { return b ? 34 : 50; };
    var dat = "M" + x0 + " " + y(bits[0]); x = x0;
    for (var i = 0; i < bits.length && x < W; i++) { dat += "V" + y(bits[i]) + "H" + Math.min(x + p, W); x += p; }
    return '<svg viewBox="0 0 ' + W + ' 60" preserveAspectRatio="xMinYMid slice">' +
      '<text class="lbl" x="0" y="18">clk</text><text class="lbl" x="0" y="46">valid</text>' +
      '<path class="sig clk draw" d="' + clk + '" vector-effect="non-scaling-stroke"/>' +
      '<path class="sig dat draw" d="' + dat + '" vector-effect="non-scaling-stroke"/></svg>';
  }

  function splitValue(v) {
    var m = String(v).match(/^([~\d.,/]+)(.*)$/);
    return m ? esc(m[1]) + (m[2] ? '<span class="u">' + esc(m[2]) + "</span>" : "") : esc(v);
  }

  function renderStats() {
    $("#stats").innerHTML = (S.stats || []).map(function (s) {
      return '<div class="stat reveal"><div class="v">' + splitValue(s.value) + '</div><div class="l">' + esc(s.label) + "</div></div>";
    }).join("");
  }

  function renderAbout() {
    $("#about-body").innerHTML =
      '<div class="about">' +
        '<div class="about-text reveal">' + S.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
      "</div>";
  }

  function metricsHTML(ms) {
    return '<div class="metrics n' + ms.length + '">' + ms.map(function (m) {
      return '<div class="metric"><div class="mv">' + esc(m.value) + '</div><div class="ml">' + esc(m.label) + "</div></div>";
    }).join("") + "</div>";
  }
  function tagsHTML(t) { return '<div class="tags">' + t.map(function (x) { return '<span class="tag">' + esc(x) + "</span>"; }).join("") + "</div>"; }
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  function renderProjects() {
    var grid = $("#project-grid");
    grid.innerHTML = S.projects.map(function (p, i) {
      var cls = i < 2 ? "feature" + (i === 1 ? " rev" : "") : "small";
      var ms = i < 2 ? p.metrics : p.metrics.slice(0, 4);
      return '<a class="card ' + cls + ' reveal" href="project.html?p=' + encodeURIComponent(p.id) + '" aria-label="' + esc(p.title) + ': project page">' +
        (p.diagram ? '<div class="card-fig">' + diagram(p.diagram, "c" + i) + "</div>" : "") +
        '<div class="card-body">' +
          '<div class="card-meta"><span class="num">P' + pad(i + 1) + "</span><span>" + esc(p.date) + "</span>" + (p.team ? '<span class="team">' + esc(p.team) + "</span>" : "") + "</div>" +
          "<h3>" + esc(p.title) + "</h3>" +
          '<p class="sum">' + esc(p.summary) + "</p>" +
          metricsHTML(ms) +
          tagsHTML(p.tags) +
          '<span class="card-cta">View project ' + I.arrow + "</span>" +
        "</div></a>";
    }).join("");
  }

  /* ------------------------- Project page ------------------------- */
  function renderProjectPage() {
    var id = new URLSearchParams(location.search).get("p");
    var i = -1;
    S.projects.forEach(function (p, k) { if (p.id === id) i = k; });
    var root = $("#project-page");
    if (i < 0) {
      root.innerHTML = '<div class="pp-missing"><h1>Project not found</h1><p class="muted">That link doesn\'t match a project.</p>' +
        '<a class="btn" href="index.html#projects">' + I.arrow + "All projects</a></div>";
      return;
    }
    var p = S.projects[i];
    var prev = S.projects[(i - 1 + S.projects.length) % S.projects.length];
    var next = S.projects[(i + 1) % S.projects.length];
    document.title = p.title + " · " + S.name;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", p.summary);

    root.innerHTML =
      '<a class="back" href="index.html#projects"><span class="back-arrow">' + I.arrow + "</span>All projects</a>" +
      '<header class="pp-head reveal">' +
        '<div class="card-meta"><span class="num">P' + pad(i + 1) + " / " + pad(S.projects.length) + "</span><span>" + esc(p.date) + "</span>" +
          (p.team ? '<span class="team">' + esc(p.team) + "</span>" : "") + "</div>" +
        "<h1>" + esc(p.title) + "</h1>" +
        '<p class="pp-sum">' + esc(p.summary) + "</p>" +
        tagsHTML(p.tags) +
        (p.repo ? '<div class="pp-actions"><a class="btn" href="' + esc(p.repo) + '" target="_blank" rel="noopener">' + I.github + "View code on GitHub</a></div>" : "") +
      "</header>" +
      (p.diagram ? '<figure class="pp-fig reveal">' + diagram(p.diagram, "pp") + "</figure>" : "") +
      '<section class="pp-block reveal" aria-label="Key numbers"><div class="pp-label">Key numbers</div>' + metricsHTML(p.metrics) + "</section>" +
      '<div class="pp-sections">' + p.sections.map(function (s, k) {
        return '<section class="pp-sec reveal"><div class="pp-label"><span class="num">' + pad(k + 1) + "</span>" + esc(s.heading) + "</div><ul>" +
          s.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul></section>";
      }).join("") + "</div>" +
      '<section class="pp-block reveal"><div class="pp-label">Tools</div>' + chips(p.tools) + "</section>" +
      '<nav class="pp-nav" aria-label="More projects">' +
        '<a class="pp-nav-item prev" href="project.html?p=' + encodeURIComponent(prev.id) + '"><span class="pp-nav-dir">← Previous</span><span class="pp-nav-title">' + esc(prev.title) + "</span></a>" +
        '<a class="pp-nav-item next" href="project.html?p=' + encodeURIComponent(next.id) + '"><span class="pp-nav-dir">Next →</span><span class="pp-nav-title">' + esc(next.title) + "</span></a>" +
      "</nav>";
  }

  function renderExperience() {
    $("#timeline").innerHTML = S.experience.map(function (x) {
      return '<li class="tl reveal' + (x.current ? " current" : "") + '"><span class="tl-node" aria-hidden="true"></span><div class="tl-card">' +
        '<div class="tl-top"><h3>' + esc(x.role) + '</h3><span class="tl-dates">' +
          (x.current ? '<span class="now">● </span>' : "") + esc(x.dates) + "</span></div>" +
        '<p class="tl-org">' + esc(x.org) + (x.detail ? ' <span class="sub">· ' + esc(x.detail) + "</span>" : "") + ' <span class="sub">· ' + esc(x.location) + "</span></p>" +
        "<ul>" + x.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
      "</div></li>";
    }).join("");
  }

  function chips(arr) { return '<div class="chips">' + arr.map(function (c) { return '<span class="chip-s">' + esc(c) + "</span>"; }).join("") + "</div>"; }

  function renderEducation() {
    var e = S.education;
    $("#edu").innerHTML =
      '<div class="panel reveal">' +
        '<div class="edu-school"><span class="edu-badge" aria-hidden="true">D</span><div><h3>' + esc(e.school) + "</h3>" +
        '<div class="edu-meta">' + esc(e.college) + " · " + esc(e.location) + "</div></div></div>" +
        '<div class="edu-meta" style="margin-top:14px">' + esc(e.dates) + "</div>" +
        '<ul class="degrees">' + e.degrees.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
        e.coursework.map(function (c) { return '<div class="subhead">Coursework · ' + esc(c.group) + "</div>" + chips(c.items); }).join("") +
      "</div>" +
      '<div class="panel reveal"><h3>Skills</h3><div style="margin-top:16px">' +
        S.skills.map(function (s) { return '<div class="skill-row"><span class="g">' + esc(s.group) + "</span>" + chips(s.items) + "</div>"; }).join("") +
      "</div></div>";
  }

  function renderLeadership() {
    var L = S.leadership;
    $("#lead").innerHTML =
      '<div class="lead-grid">' +
        '<div class="panel reveal">' +
          '<div class="card-meta"><span class="num">LEAD</span><span>' + esc(L.dates) + "</span></div>" +
          '<h3 style="margin-top:8px">' + esc(L.role) + "</h3>" +
          '<p class="muted" style="margin-top:4px">' + esc(L.org) + "</p>" +
          metricsHTML(L.metrics) +
          '<ul class="b">' + L.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
        "</div>" +
        '<div class="panel reveal">' +
          '<div class="subhead" style="margin-top:0">Activities</div>' + chips(S.activities) +
          '<div class="subhead">Outside the lab</div>' + chips(S.interests) +
        "</div>" +
      "</div>";
  }

  function renderContact() {
    $("#contact").innerHTML =
      '<div class="contact-card reveal">' +
        '<span class="sec-idx">06 · Contact</span>' +
        "<h2>Hiring for RTL design or verification?</h2>" +
        "<p>I graduate in May 2027 and I'm looking for full-time ASIC/RTL design and verification roles starting June 2027.</p>" +
        '<div><a class="contact-email" href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" +
        '<button class="copy-btn" type="button" id="copy-email">copy</button></div>' +
        '<div class="contact-ctas">' +
          '<a class="btn btn-primary" href="' + esc(S.links.resume) + '" download>' + I.file + "Download resume</a>" +
          '<a class="btn" href="' + esc(S.links.linkedin) + '" target="_blank" rel="noopener">' + I.linkedin + "LinkedIn</a>" +
          '<a class="btn" href="' + esc(S.links.github) + '" target="_blank" rel="noopener">' + I.github + "GitHub</a>" +
        "</div>" +
      "</div>";
    $("#copy-email").addEventListener("click", function () {
      var b = this;
      var done = function () { b.textContent = "copied ✓"; setTimeout(function () { b.textContent = "copy"; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(S.email).then(done, function () {});
    });
  }

  function renderFooter() {
    $("#footer").innerHTML =
      "<span>© " + new Date().getFullYear() + " " + esc(S.name) + " · Last updated " + esc(S.lastUpdated) + "</span>" +
      '<a href="#top">Back to top ↑</a>';
    $("#nav-resume").setAttribute("href", S.links.resume);
  }

  /* -------------------------- Interactions -------------------------- */
  function setupTheme() {
    var root = document.documentElement, btn = $("#theme-toggle");
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var current = function () { return root.getAttribute("data-theme") || (mq.matches ? "dark" : "light"); };
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  function setupNav() {
    var nav = $(".nav"), menu = $("#menu-btn"), links = $("#nav-links");
    var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    menu.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      menu.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
    });
    if ("IntersectionObserver" in window) {
      var map = {};
      links.querySelectorAll("a").forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && map[en.target.id]) {
            Object.keys(map).forEach(function (k) { map[k].classList.remove("active"); });
            map[en.target.id].classList.add("active");
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
    }
  }

  function setupReveal() {
    var els = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    var vh = window.innerHeight;
    els.forEach(function (e, i) {
      if (e.getBoundingClientRect().top < vh) { e.classList.add("in"); return; } // above the fold: show at once
      e.style.transitionDelay = (i % 4) * 60 + "ms"; io.observe(e);
    });
  }

  if ($("#hero")) {
    renderHero(); renderAbout(); renderProjects(); renderExperience();
    renderEducation(); renderLeadership();
  } else if ($("#project-page")) {
    renderProjectPage();
  }
  if ($("#contact")) renderContact();
  renderFooter();
  setupTheme(); setupNav(); setupReveal();
})();
