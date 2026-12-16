/* Renders the site from window.SITE (content.js). No build step, no dependencies. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;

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
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8M8 9h2"/></svg>',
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
    var box = function (x, y, w, h, t1, t2, cls) {
      return '<rect class="box ' + (cls || "") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>' +
        '<text class="t-md" x="' + (x + w / 2) + '" y="' + (y + (t2 ? h / 2 - 2 : h / 2 + 4)) + '" text-anchor="middle">' + t1 + "</text>" +
        (t2 ? '<text class="t-sm" x="' + (x + w / 2) + '" y="' + (y + h / 2 + 13) + '" text-anchor="middle">' + t2 + "</text>" : "");
    };
    return '<svg class="dg" viewBox="0 0 540 280" role="img" aria-label="Robot block diagram: QTI line sensors, PING ultrasonic sensor and XBee radio feed an Arduino running C++ firmware, which drives the servos, RGB LEDs, serial LCD and XBee transmitter">' + defs(u) +
      '<text class="t-sm" x="80" y="20" text-anchor="middle">inputs</text><text class="t-sm" x="460" y="20" text-anchor="middle">outputs</text>' +
      box(10, 32, 140, 48, "QTI sensors ×3", "line + hash marks") +
      box(10, 112, 140, 48, "PING))) ultrasonic", "finds the target") +
      box(10, 192, 140, 48, "XBee radio in", "other bots' results") +
      '<path class="ln-a flow" d="M150 56H178V118H198"' + arrow(u, "aha") + '/><path class="ln-a flow" d="M150 136H198"' + arrow(u, "aha") + '/><path class="ln-a flow" d="M150 216H178V154H198"' + arrow(u, "aha") + "/>" +
      '<rect class="box box-a" x="200" y="86" width="140" height="100" rx="10"/>' +
      '<text class="t-lg" x="270" y="126" text-anchor="middle">Arduino Mega</text><text class="t-sm" x="270" y="144" text-anchor="middle">C++ firmware</text><text class="t-sm" x="270" y="158" text-anchor="middle">8-state line follower</text>' +
      box(390, 28, 140, 42, "Servos (L / R)") +
      box(390, 84, 140, 42, "RGB LEDs", "hash + target status") +
      box(390, 140, 140, 42, "Serial LCD", "scores + speaker") +
      box(390, 196, 140, 42, "XBee radio out", "target's hash mark") +
      '<path class="ln-g flow" d="M340 112H362V49H388"' + arrow(u, "ahg") + '/><path class="ln-g flow" d="M340 124H366V105H388"' + arrow(u, "ahg") + '/>' +
      '<path class="ln-g flow" d="M340 148H366V161H388"' + arrow(u, "ahg") + '/><path class="ln-g flow" d="M340 160H362V217H388"' + arrow(u, "ahg") + "/>" +
      '<text class="t-sm" x="270" y="270" text-anchor="middle">Parallax BOE Shield-Bot · 5 bots share results over XBee</text>' +
      "</svg>";
  };

  function diagram(key, uid) { return D[key] ? D[key](uid) : ""; }

  /* ---------------------------- Helpers ---------------------------- */
  function tags(t) { return '<div class="tags">' + t.map(function (x) { return '<span class="tag">' + esc(x) + "</span>"; }).join("") + "</div>"; }
  function chips(arr) { return '<div class="chips">' + arr.map(function (c) { return '<span class="chip">' + esc(c) + "</span>"; }).join("") + "</div>"; }
  function list(arr, cls) { return "<ul" + (cls ? ' class="' + cls + '"' : "") + ">" + arr.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>"; }
  function meta(p) { return '<div class="meta">' + esc(p.date) + (p.team ? '<span class="dot">·</span>' + esc(p.team) : "") + "</div>"; }

  /* ---------------------------- Sections ---------------------------- */
  function renderHero() {
    $("#hero").innerHTML =
      "<div>" +
        "<h1>Hi, I'm " + esc(S.name) + "</h1>" +
        '<p class="subtitle">' + esc(S.subtitle) + "</p>" +
        '<p class="loc">' + I.pin + esc(S.location) + "</p>" +
        '<p class="bio">' + esc(S.bio) + "</p>" +
        '<div class="socials">' +
          '<a href="mailto:' + esc(S.email) + '" aria-label="Email">' + I.mail + "</a>" +
          '<a href="' + esc(S.links.github) + '" target="_blank" rel="noopener" aria-label="GitHub">' + I.github + "</a>" +
          '<a href="' + esc(S.links.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + I.linkedin + "</a>" +
          (S.links.resume ? '<a href="' + esc(S.links.resume) + '" target="_blank" rel="noopener" aria-label="Resume" title="Resume">' + I.doc + "</a>" : "") +
        "</div>" +
      "</div>" +
      '<div class="photo"><img src="' + esc(S.photo) + '" alt="Photo of ' + esc(S.name) + '" width="900" height="900" fetchpriority="high" /></div>';
  }

  function renderProjects() {
    $("#project-grid").innerHTML = S.projects.map(function (p, i) {
      return '<a class="card pcard" href="project.html?p=' + encodeURIComponent(p.id) + '">' +
        (p.cover ? '<div class="pcard-fig photo-fig"><img src="' + esc(p.cover) + '" alt="' + esc(p.title) + '" loading="lazy" /></div>'
          : p.diagram ? '<div class="pcard-fig">' + diagram(p.diagram, "c" + i) + "</div>" : "") +
        '<div class="pcard-body"><h3>' + esc(p.title) + "</h3><p>" + esc(p.summary) + "</p>" + meta(p) + tags(p.tags) + "</div></a>";
    }).join("");
  }

  function gallery(title, items, cls) {
    if (!items || !items.length) return "";
    return '<section class="pp-block"><h2>' + esc(title) + '</h2><div class="gallery ' + esc(cls) + '">' + items.map(function (it) {
      return '<figure class="g-item"><button type="button" class="g-open" data-src="' + esc(it.src) + '" data-cap="' + esc(it.caption || "") + '" aria-label="Enlarge: ' + esc(it.caption || title) + '">' +
        '<img src="' + esc(it.src) + '" alt="' + esc(it.caption || "") + '" loading="lazy" /></button>' +
        (it.caption ? "<figcaption>" + esc(it.caption) + "</figcaption>" : "") + "</figure>";
    }).join("") + "</div></section>";
  }

  function galleryHTML(g) {
    if (!g) return "";
    return gallery(g.title, g.items, (g.fit === "contain" ? "figures" : "photos") + (g.dark ? " dark" : ""));
  }

  function setupLightbox() {
    var root = $("#project-page");
    if (!root || !root.querySelector(".g-open")) return;
    var box = document.createElement("dialog");
    box.className = "lightbox";
    box.innerHTML = '<button type="button" class="lb-close" aria-label="Close">×</button><img alt="" /><p></p>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), cap = box.querySelector("p");
    root.addEventListener("click", function (e) {
      var b = e.target.closest(".g-open");
      if (!b) return;
      img.src = b.getAttribute("data-src"); img.alt = b.getAttribute("data-cap");
      cap.textContent = b.getAttribute("data-cap");
      if (box.showModal) box.showModal(); else window.open(img.src, "_blank");
    });
    box.addEventListener("click", function (e) { if (e.target === box || e.target.classList.contains("lb-close")) box.close(); });
  }

  function renderProjectPage() {
    var id = new URLSearchParams(location.search).get("p");
    var i = -1;
    S.projects.forEach(function (p, k) { if (p.id === id) i = k; });
    var root = $("#project-page");
    if (i < 0) {
      root.innerHTML = '<a class="back" href="index.html#projects">← All projects</a><h1>Project not found</h1>';
      return;
    }
    var p = S.projects[i], n = S.projects.length;
    var prev = S.projects[(i - 1 + n) % n], next = S.projects[(i + 1) % n];
    var gals = p.galleries || [
      { title: "Photos", items: p.photos, fit: "cover" },
      { title: "Diagrams", items: p.figures, fit: "contain" },
    ];
    document.title = p.title + " · " + S.name;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", p.summary);

    root.innerHTML =
      '<a class="back" href="index.html#projects">← All projects</a>' +
      (p.cover ? '<figure class="pp-cover' + (p.coverFit === "contain" ? " contain" : "") + '"><img src="' + esc(p.cover) + '" alt="' + esc(p.title) + '" /></figure>'
        : p.diagram ? '<figure class="pp-fig">' + diagram(p.diagram, "pp") + "</figure>" : "") +
      "<h1>" + esc(p.title) + "</h1>" +
      '<p class="pp-sum">' + esc(p.summary) + "</p>" +
      meta(p) + tags(p.tags) +
      (p.repo ? '<div class="pp-actions"><a class="btn" href="' + esc(p.repo) + '" target="_blank" rel="noopener">' + I.github + "View code</a></div>" : "") +
      '<section class="pp-block"><h2>Results</h2><div class="nums">' + p.metrics.map(function (m) {
        return '<div class="card num-card"><div class="v">' + esc(m.value) + '</div><div class="l">' + esc(m.label) + "</div></div>";
      }).join("") + "</div></section>" +
      galleryHTML(gals[0]) +
      p.sections.map(function (s) { return '<section class="pp-block"><h2>' + esc(s.heading) + "</h2>" + list(s.items) + "</section>"; }).join("") +
      (p.cover && p.diagram ? '<section class="pp-block"><h2>System diagram</h2><figure class="pp-fig">' + diagram(p.diagram, "pp") + "</figure></section>" : "") +
      gals.slice(1).map(galleryHTML).join("") +
      '<section class="pp-block"><h2>Tools</h2>' + chips(p.tools) + "</section>" +
      '<nav class="pp-nav" aria-label="More projects">' +
        '<a href="project.html?p=' + encodeURIComponent(prev.id) + '"><small>← Previous</small>' + esc(prev.title) + "</a>" +
        '<a class="next" href="project.html?p=' + encodeURIComponent(next.id) + '"><small>Next →</small>' + esc(next.title) + "</a>" +
      "</nav>";
  }

  function renderExperience() {
    $("#jobs").innerHTML = S.experience.map(function (x) {
      return '<div class="card job"><div class="job-top"><h3>' + esc(x.role) + '</h3><span class="meta">' + esc(x.dates) + "</span></div>" +
        '<p class="org">' + esc(x.org) + (x.detail ? " · " + esc(x.detail) : "") + " · " + esc(x.location) + "</p>" +
        list(x.bullets) + "</div>";
    }).join("");
  }

  function renderEducation() {
    var e = S.education;
    $("#edu").innerHTML =
      '<div class="card panel"><div class="job-top"><h3>' + esc(e.school) + '</h3><span class="meta">' + esc(e.dates) + "</span></div>" +
        '<p class="muted">' + esc(e.college) + " · " + esc(e.location) + "</p>" +
        list(e.degrees, "degrees") +
        e.coursework.map(function (c) { return '<div class="sub">' + esc(c.group) + " coursework</div>" + chips(c.items); }).join("") +
      "</div>" +
      '<div class="card panel"><h3>Skills</h3>' +
        S.skills.map(function (s) { return '<div class="sub">' + esc(s.group) + "</div>" + chips(s.items); }).join("") +
      "</div>";
  }

  function renderLeadership() {
    var L = S.leadership;
    $("#lead").innerHTML =
      '<div class="card panel"><div class="job-top"><h3>' + esc(L.role) + '</h3><span class="meta">' + esc(L.dates) + "</span></div>" +
        '<p class="muted">' + esc(L.org) + "</p>" + list(L.bullets, "b") + "</div>" +
      '<div class="card panel"><h3>Activities</h3>' + chips(S.activities) +
        '<div class="sub">Interests</div>' + chips(S.interests) + "</div>";
  }

  function renderContact() {
    $("#contact").innerHTML = "<h2>Contact</h2><p>Email me at <a href=\"mailto:" + esc(S.email) + '">' + esc(S.email) +
      '</a>, or find me on <a href="' + esc(S.links.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>.</p>';
  }

  function renderFooter() {
    $("#footer").innerHTML = "<span>© " + new Date().getFullYear() + " " + esc(S.name) + "</span>" +
      '<a href="' + esc(S.links.github) + '" target="_blank" rel="noopener">GitHub</a>';
  }

  function setupNav() {
    var nav = $(".nav");
    var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  function setupTheme() {
    var root = document.documentElement, btn = $("#theme-toggle");
    if (!btn) return;
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    btn.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme") || (mq.matches ? "dark" : "light");
      var next = cur === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  if ($("#hero")) { renderHero(); renderProjects(); renderExperience(); renderEducation(); renderLeadership(); }
  else if ($("#project-page")) { renderProjectPage(); setupLightbox(); }
  if ($("#contact")) renderContact();
  renderFooter(); setupNav(); setupTheme();
})();
