/* Md Rumanur Rahman — immersive chronological portfolio.
   One pinned stage, one particle scene that morphs per stop,
   scroll = travel through the career. Procedural, modelled in code. */
(function () {
  "use strict";

  /* ---------------- content ---------------- */
  var CASES = {
    thesis: {
      title: "Pilling, treated", year: "2022", role: "Thesis researcher",
      stack: "EN ISO 12945-2 · Martindale · wet finishing", visual: "3 → <em>4</em>",
      lead: "Surface treated, strength kept: chemically treated PC blended woven fabric, without diminishing its physical properties.",
      body: [
        "65/35 polyester–cotton woven fabric at 105 GSM, treated with nonionic polyelectrolyte, benzoic acid (10 g/L) and silicone softener (10 mL/L).",
        "At 40 g/L polyelectrolyte the fabric pills readily — grade 3 on EN ISO 12945-2. Raise the concentration toward 50 g/L and the fuzz clears, lifting the grade toward 4.",
        "Every gain was checked against the properties that matter: tensile strength (EN ISO 13934-2), Martindale abrasion, crease recovery, vertical wicking and drape."
      ]
    },
    degree: {
      title: "Woven through study", year: "2017 — 2023", role: "B.Sc. Textile Engineering (Fabric)",
      stack: "Polymer science · wet processing · technical textiles", visual: "3.36<em>/4</em>",
      lead: "166 credits at Bangladesh University of Textiles — Textile Engineering College, Begumganj, Noakhali.",
      body: [
        "Modules included Polymer Science & Engineering, Wet Processing I & II, Technical Textiles, Nonwoven, Textile Testing & Quality Control and Environmental Studies.",
        "Before that: HSC Science at Notre Dame College, Dhaka (GPA 5.00/5.00) and SSC Science at Begumganj Govt. Pilot High School (GPA 5.00/5.00, government scholarship, BISE Comilla)."
      ]
    },
    procurement: {
      title: "−12% procurement", year: "2023", role: "Executive, Debonair Padding & Quilting",
      stack: "Supplier negotiation · raw-material audits", visual: "−<em>12%</em>",
      lead: "Procurement costs cut by 12% through supplier negotiations — without touching quality.",
      body: [
        "Systematic raw-material audits kept 98% ISO conformity sustained while prices came down.",
        "Sample-approval workflows were digitised in the same year, cutting lead times by 20%."
      ]
    },
    iso: {
      title: "98% ISO conformity", year: "2023", role: "QA & audits",
      stack: "ISO 9001 · textile testing · Martindale", visual: "<em>98%</em>",
      lead: "Quality is not an accident. It is engineered — audit by audit, lot by lot.",
      body: [
        "Raw-material audits run systematically, so conformity held at 98% across the year.",
        "Testing discipline from the lab — Martindale abrasion, tensile, wicking, drape — carried straight onto the factory floor."
      ]
    },
    shetu: {
      title: "Operations, modernised", year: "2024 — now", role: "Operations Manager, Shetu Agro",
      stack: "Warehouse · logistics · energy efficiency", visual: "Ops<em>.</em>",
      lead: "Resource-efficient material, warehouse and logistics control for a commercial fisheries and agro enterprise in Noakhali.",
      body: [
        "Local procurement optimised, packaging-material use and waste reduced.",
        "Operations, energy efficiency and documentation modernised in line with sustainable practice — the same obsession with sourcing and quality, applied to a different material."
      ]
    },
    nurain: {
      title: "Nurain Sunnah Store", year: "Now", role: "Founder",
      stack: "Sourcing · branding · e-commerce", visual: "Nurain<em>.</em>",
      lead: "My premium Saudi dates business — run with the same obsession over sourcing and quality that runs through everything else.",
      body: [
        "Graphic design (NSDA certified), branding and freelancing skills put to work on my own shelf: product, packaging and presentation held to factory-floor standards."
      ]
    },
    saarland: {
      title: "Noakhali → Saarland", year: "2027", role: "M.Sc. candidate",
      stack: "Sustainable materials · circular economy", visual: "2027<em>→</em>",
      lead: "Admitted to the M.Sc. in Sustainable Materials and Engineering at Saarland University, starting Summer Semester 2027.",
      body: [
        "The arc is the journey: from fabric surface treatment in Bangladesh toward sustainable material concepts and circular-economy processes in Germany — the same thread, a longer loom.",
        "German A1 self-study is already under way. IELTS Academic 7.5 (CEFR C1) in hand."
      ]
    },
    credentials: {
      title: "Certificates & honours", year: "2019 — 2026", role: "Always learning",
      stack: "Energy · fisheries · design · languages", visual: "A<em>+</em>",
      lead: "A shelf of proofs that the learning never really stops.",
      body: [
        "<ul><li>Digital Technology for Energy Efficiency — Asian Development Bank Institute, Mar 2026</li>" +
        "<li>Fisheries — DYD, Govt. of Bangladesh, Nov 2025, grade A+</li>" +
        "<li>IELTS Academic 7.5 · CEFR C1</li>" +
        "<li>NSDA graphic design · freelancing · automotive mechanics</li>" +
        "<li>Government merit scholarships — PSC, JSC, SSC</li>" +
        "<li>Upazila chess champion (higher-secondary level)</li>" +
        "<li>Art exhibition prize — Obscure Artists of Bangladesh, 2019</li></ul>",
        "Languages: Bengali native; English C2 listening/reading, C1 speaking, B2 writing; Hindi basic; German A1 in progress."
      ]
    }
  };

  var STOPS = [
    {
      id: "intro", years: "Hi", name: "Rumanur Rahman", stage: "Rumanur Rahman",
      kicker: "Textile Engineer · Bangladesh → Germany", role: "Procurement · QA · Operations",
      lead: "Fiber, fabric, future.",
      story: "I am Md Rumanur Rahman — a textile engineer with 3+ years across raw-material procurement, quality assurance, production processes and operational management. Below are the places I worked and studied, in order, from 2017 to what's next. Scroll — the scene rebuilds itself into my story.",
      theme: "dark", shape: "bust", hero: true,
      stats: [["98<em>%</em>", "ISO conformity sustained"], ["−12<em>%</em>", "procurement costs"],
              ["−20<em>%</em>", "sample-approval lead time"], ["3 → 4", "pilling grade in my thesis"]],
      did: [], cases: []
    },
    {
      id: "degree", years: "2017 — 2023", name: "B.Sc. Textiles", stage: "Textiles",
      kicker: "Education", role: "B.Sc. Textile Engineering (Fabric)",
      lead: "Bangladesh University of Textiles, Begumganj.",
      story: "Four years inside the fabric: polymer science, wet processing, technical textiles, nonwovens and testing. CGPA 3.36/4.00 across 166 credits — and a thesis that would follow me onto the factory floor.",
      theme: "light", shape: "books",
      did: ["Polymer Science & Engineering", "Wet Processing I & II", "Technical Textiles & Nonwoven",
            "Textile Testing & Quality Control", "Environmental Studies"],
      cases: [["degree", "the degree, in full"]]
    },
    {
      id: "thesis", years: "2022", name: "Thesis Lab", stage: "Thesis Lab",
      kicker: "Thesis lab", role: "Researcher — surface treatment",
      lead: "Surface, treated. Strength, kept.",
      story: "An investigation on the pilling attitudes of chemically treated PC blended woven fabric — 65/35 polyester–cotton at 105 GSM. Polyelectrolyte concentration up, pills down: grade 3 toward grade 4, physical properties verified throughout.",
      theme: "dark", shape: "fabric",
      did: ["Nonionic polyelectrolyte treatment", "Benzoic acid 10 g/L · silicone softener 10 mL/L",
            "Pilling to EN ISO 12945-2", "Tensile, Martindale, wicking, drape verified"],
      cases: [["thesis", "grade 3 → 4, how"]]
    },
    {
      id: "debonair", years: "2023", name: "Debonair", stage: "Debonair",
      kicker: "Experience · Dhaka", role: "Executive — procurement & QA",
      lead: "Debonair Padding and Quilting Solutions Ltd.",
      story: "My first factory floor. Supplier negotiations, raw-material audits and a sample-approval workflow that badly needed digitising. The numbers moved: costs down, lead times down, conformity held.",
      theme: "light", shape: "spools",
      did: ["Reduced procurement costs by <b>12%</b>", "Digitised sample approval, lead time <b>−20%</b>",
            "Sustained <b>98% ISO conformity</b>", "Systematic raw-material audits"],
      cases: [["procurement", "the −12% story"], ["iso", "holding 98%"]]
    },
    {
      id: "shetu", years: "2024 — Now", name: "Shetu Agro", stage: "Shetu Agro",
      kicker: "Experience · Noakhali", role: "Operations Manager",
      lead: "Shetu Agro Limited — fisheries & agro enterprise.",
      story: "Operations and resource-efficient material, warehouse and logistics control. Optimising local procurement, packaging use and waste — and modernising energy efficiency and documentation in line with sustainable practice.",
      theme: "dark", shape: "blocks",
      did: ["Material, warehouse & logistics control", "Local procurement optimisation",
            "Packaging use & waste reduction", "Energy efficiency & documentation"],
      cases: [["shetu", "operations, modernised"], ["nurain", "my own store, on the side"]]
    },
    {
      id: "skills", years: "Core", name: "Skills", stage: "One Core",
      kicker: "Skills in orbit", role: "Many threads, one core",
      lead: "The disciplines I work between every day.",
      story: "Textile and materials testing, polymer processing, chemical wet finishing, QA and ISO 9001 audits, sustainable materials assessment — plus procurement, supplier negotiation and production optimisation. Design and freelancing on the side.",
      theme: "light", shape: "orbit",
      did: ["Martindale & tensile testing", "Polymer processing · wet finishing",
            "QA & ISO 9001 audits", "Sustainable materials assessment",
            "Excel · Word · PowerPoint"],
      cases: [["credentials", "certificates & honours"]]
    },
    {
      id: "saarland", years: "2027", name: "Saarland", stage: "Saarland",
      kicker: "The next warp", role: "M.Sc. Sustainable Materials & Engineering",
      lead: "Noakhali → Saarland, Summer Semester 2027.",
      story: "Admitted to Saarland University (Universität des Saarlandes), Germany. From fabric surface treatment in Bangladesh toward sustainable material concepts and circular-economy processes — the same thread, a longer loom. German A1 already under way.",
      theme: "dark", shape: "globe",
      did: ["Sustainable material concepts", "Circular-economy processes",
            "IELTS Academic 7.5 · CEFR C1", "German A1 in progress"],
      cases: [["saarland", "the journey, in full"]]
    },
    {
      id: "contact", years: "Now", name: "Contact", stage: "Let's Talk",
      kicker: "Reassemble", role: "Quality is engineered",
      lead: "Quality is not an accident. It is engineered.",
      story: "Research collaboration in sustainable materials, quality and supply-chain work — or an immersive website like this one for your own work. Tell me about your project or opportunity and let's start the conversation.",
      theme: "light", shape: "envelope", contact: true,
      did: [], cases: []
    }
  ];

  /* ---------------- dom ---------------- */
  function $(id) { return document.getElementById(id); }
  var els = {
    kicker: $("kicker"), years: $("years"), role: $("role"), lead: $("lead"), story: $("story"),
    did: $("did"), cases: $("cases"), didWrap: $("didWrap"), caseWrap: $("caseWrap"),
    heroCta: $("heroCta"), stats: $("stats"), contactBox: $("contactBox"),
    stageName: $("stageName"), nextBtn: $("nextBtn"), timeline: $("timeline")
  };

  var current = 0, traveling = false, caseOrder = [], openCaseId = null;

  /* timeline */
  var fill = document.createElement("div"); fill.className = "timeline-fill";
  els.timeline.appendChild(fill);
  STOPS.forEach(function (s, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "stop"; b.setAttribute("role", "tab");
    b.innerHTML = '<span class="stop-years"></span><span class="stop-name"></span>';
    b.children[0].textContent = s.id === "intro" ? "Intro" : s.years;
    b.children[1].textContent = s.name;
    b.addEventListener("click", function () { goTo(i); });
    els.timeline.appendChild(b);
  });
  var stopEls = Array.prototype.slice.call(els.timeline.querySelectorAll(".stop"));

  /* character scramble for labels */
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·—→%";
  function scramble(el, text) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = text; return; }
    var frame = 0, total = 14;
    (function tick() {
      var out = "", settled = Math.floor((frame / total) * text.length);
      for (var i = 0; i < text.length; i++) {
        out += i < settled || text[i] === " " ? text[i]
             : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      el.textContent = out;
      if (++frame <= total) requestAnimationFrame(tick); else el.textContent = text;
    })();
  }

  function render(i) {
    var s = STOPS[i];
    document.body.dataset.theme = s.theme;
    scramble(els.kicker, s.kicker);
    els.years.textContent = s.years;
    scramble(els.role, s.role);
    els.lead.textContent = s.lead;
    els.story.textContent = s.story;
    els.stageName.innerHTML = s.stage.replace(/(\S+)$/, '<span class="accent">$1</span>');
    els.heroCta.hidden = !s.hero;
    els.stats.hidden = !s.stats;
    if (s.stats) {
      els.stats.innerHTML = s.stats.map(function (st) {
        return '<div class="stat"><b>' + st[0] + '</b><span>' + st[1] + "</span></div>";
      }).join("");
    }
    els.didWrap.style.display = s.did.length ? "" : "none";
    els.did.innerHTML = s.did.map(function (d) { return "<li>" + d + "</li>"; }).join("");
    els.caseWrap.style.display = s.cases.length ? "" : "none";
    caseOrder = s.cases.map(function (c) { return c[0]; });
    els.cases.innerHTML = "";
    s.cases.forEach(function (c) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "case-link";
      btn.innerHTML = CASES[c[0]].title + '<span class="case-tag">[case]</span>' +
                      '<span class="case-desc">— ' + c[1] + "</span>";
      btn.addEventListener("click", function () { openCase(c[0]); });
      li.appendChild(btn); els.cases.appendChild(li);
    });
    els.contactBox.hidden = !s.contact;
    stopEls.forEach(function (el, j) { el.classList.toggle("active", j === i); });
    fill.style.width = ((i + 0.5) / STOPS.length * 100) + "%";
    if (i < STOPS.length - 1) {
      els.nextBtn.innerHTML = "Next: <b>" + STOPS[i + 1].name + "</b> ↓";
      els.nextBtn.style.visibility = "visible";
    } else {
      els.nextBtn.style.visibility = "hidden";
    }
    if (window.__scene) window.__scene.morphTo(s.shape, s.theme);
  }

  function goTo(i) {
    i = Math.max(0, Math.min(STOPS.length - 1, i));
    if (i === current || traveling) return;
    traveling = true;
    document.body.classList.add("traveling");
    setTimeout(function () {
      current = i; render(i);
      document.body.classList.remove("traveling");
      setTimeout(function () { traveling = false; }, 650);
    }, 320);
  }

  /* ---------------- drawer ---------------- */
  var drawer = $("drawer"), backdrop = $("drawerBackdrop");
  function openCase(id) {
    var c = CASES[id]; if (!c) return;
    openCaseId = id;
    var idx = caseOrder.indexOf(id);
    $("drawerMeta").textContent = "Case " + (idx + 1) + " / " + caseOrder.length + " · " + c.year;
    $("drawerTitle").textContent = c.title;
    $("drawerVisual").innerHTML = '<span class="big">' + c.visual + "</span>";
    $("drawerRole").textContent = c.role;
    $("drawerYear").textContent = c.year;
    $("drawerStack").textContent = c.stack;
    $("drawerLead").textContent = c.lead;
    $("drawerBody").innerHTML = c.body.map(function (p) {
      return p.indexOf("<ul>") === 0 ? p : "<p>" + p + "</p>";
    }).join("");
    $("drawerFootNote").textContent = "Md Rumanur Rahman · " + STOPS[current].name;
    var next = caseOrder[(idx + 1) % caseOrder.length];
    $("drawerNext").textContent = caseOrder.length > 1 ? "Next case: " + CASES[next].title + " →" : "";
    backdrop.hidden = false;
    requestAnimationFrame(function () {
      backdrop.classList.add("show"); drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false"); drawer.scrollTop = 0;
    });
  }
  function closeCase() {
    backdrop.classList.remove("show"); drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true"); openCaseId = null;
    setTimeout(function () { backdrop.hidden = true; }, 450);
  }
  $("drawerClose").addEventListener("click", closeCase);
  backdrop.addEventListener("click", closeCase);
  $("drawerNext").addEventListener("click", function () {
    if (!openCaseId || caseOrder.length < 2) return;
    openCase(caseOrder[(caseOrder.indexOf(openCaseId) + 1) % caseOrder.length]);
  });

  /* ---------------- navigation input ---------------- */
  var wheelLock = 0;
  window.addEventListener("wheel", function (e) {
    if (openCaseId) return;
    var now = Date.now();
    if (now - wheelLock < 1150 || Math.abs(e.deltaY) < 24) return;
    wheelLock = now;
    goTo(current + (e.deltaY > 0 ? 1 : -1));
  }, { passive: true });

  var touchY = null;
  window.addEventListener("touchstart", function (e) { touchY = e.touches[0].clientY; }, { passive: true });
  window.addEventListener("touchend", function (e) {
    if (touchY === null || openCaseId) return;
    var dy = touchY - e.changedTouches[0].clientY; touchY = null;
    if (Math.abs(dy) > 56) goTo(current + (dy > 0 ? 1 : -1));
  }, { passive: true });

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && openCaseId) closeCase();
    else if (!openCaseId && (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === " ")) goTo(current + 1);
    else if (!openCaseId && (e.key === "ArrowUp" || e.key === "ArrowLeft")) goTo(current - 1);
  });

  els.nextBtn.addEventListener("click", function () { goTo(current + 1); });
  $("startBtn").addEventListener("click", function () { goTo(1); });
  $("brandBtn").addEventListener("click", function () { goTo(0); });
  $("contactBtn").addEventListener("click", function () { goTo(STOPS.length - 1); });

  $("copyBrief").addEventListener("click", function () {
    var msg = "Hello Rumanur,\n\nI am writing about: " + $("briefType").value + ".\n" +
              ($("briefText").value.trim() || "(tell me about your project or opportunity)") +
              "\n\n— sent from your portfolio";
    function done() { $("copyNote").textContent = "Copied. Paste it into email or Messenger and send."; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = msg; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (err) { /* leave note */ }
      document.body.removeChild(ta);
    }
  });

  /* ---------------- 3D particle stage ---------------- */
  (function initScene() {
    if (typeof THREE === "undefined") return;
    var canvas = $("scene");
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 1.15, 10.5);

    var mobile = window.innerWidth < 900;
    var N = mobile ? 4200 : 9000;
    var ACCENT_FROM = Math.floor(N * 0.93);

    /* seeded rng so shapes are stable */
    var seed = 1234567;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    function rr(a, b) { return a + rnd() * (b - a); }

    function shapePoints(name) {
      var pts = new Float32Array(N * 3);
      function put(i, x, y, z) { pts[i * 3] = x; pts[i * 3 + 1] = y; pts[i * 3 + 2] = z; }
      for (var i = 0; i < N; i++) {
        var t = i / N, a, b, r, x, y, z;
        if (name === "bust") {
          if (t < 0.42) { /* head */
            a = rnd() * Math.PI * 2; b = Math.acos(rr(-1, 1));
            x = Math.sin(b) * Math.cos(a) * 0.78; y = 1.55 + Math.cos(b) * 0.95; z = Math.sin(b) * Math.sin(a) * 0.82;
          } else if (t < 0.5) { /* neck */
            a = rnd() * Math.PI * 2; x = Math.cos(a) * 0.34; y = rr(0.35, 0.85); z = Math.sin(a) * 0.34;
          } else { /* shoulders */
            a = rnd() * Math.PI * 2; b = Math.acos(rr(0.05, 1));
            x = Math.sin(b) * Math.cos(a) * 1.85; y = 0.55 - Math.abs(Math.cos(b)) * 1.15; z = Math.sin(b) * Math.sin(a) * 0.95;
          }
        } else if (name === "books") {
          var book = Math.floor(rnd() * 3), bw = 2.5 - book * 0.45, by = -0.75 + book * 0.62;
          var face = rnd();
          if (face < 0.55) { x = rr(-bw / 2, bw / 2); y = by + rr(-0.26, 0.26); z = 0.85; }
          else if (face < 0.8) { x = rr(-bw / 2, bw / 2); y = by + 0.26; z = rr(-0.85, 0.85); }
          else { x = (rnd() < 0.5 ? -1 : 1) * bw / 2; y = by + rr(-0.26, 0.26); z = rr(-0.85, 0.85); }
          if (t > 0.9) { /* mortarboard diamond on top */
            x = rr(-1.15, 1.15); z = rr(-1.15, 1.15);
            if (Math.abs(x) + Math.abs(z) > 1.35) { x *= 0.55; z *= 0.55; }
            y = 1.45 + rr(-0.03, 0.03);
          }
        } else if (name === "fabric") {
          var layer = Math.floor(rnd() * 3);
          x = rr(-2.5, 2.5); z = rr(-1.25, 1.25);
          y = -0.55 + layer * 0.62 + Math.sin(x * 1.7 + layer) * 0.16 + Math.cos(z * 2.4) * 0.08;
          if (i >= ACCENT_FROM) { /* pills rising off the top layer */
            x = rr(-2.4, 2.4); z = rr(-1.15, 1.15); y = rr(0.85, 1.9);
          }
        } else if (name === "spools") {
          var spool = Math.floor(rnd() * 3), sx = (spool - 1) * 1.55;
          a = rnd() * Math.PI * 2;
          var part = rnd();
          if (part < 0.68) { r = 0.52; y = rr(-0.85, 0.85); }
          else { r = rr(0.2, 0.72); y = (rnd() < 0.5 ? -0.95 : 0.95) + rr(-0.05, 0.05); }
          x = sx + Math.cos(a) * r; z = Math.sin(a) * r; y += 0.35;
          if (i >= ACCENT_FROM) { /* loose thread */
            var u = rnd(); x = rr(-2.3, 2.3); y = 1.65 + Math.sin(u * 9) * 0.22; z = rr(-0.3, 0.3);
          }
        } else if (name === "blocks") {
          var col = Math.floor(rnd() * 5), row = Math.floor(rnd() * 3), dep = Math.floor(rnd() * 2);
          var cx = (col - 2) * 1.02, cy = -0.85 + row * 0.92, cz = (dep - 0.5) * 1.05;
          var f2 = rnd();
          if (f2 < 0.5) { x = cx + rr(-0.44, 0.44); y = cy + rr(-0.4, 0.4); z = cz + 0.46; }
          else if (f2 < 0.78) { x = cx + rr(-0.44, 0.44); y = cy + 0.4; z = cz + rr(-0.46, 0.46); }
          else { x = cx + (rnd() < 0.5 ? -0.44 : 0.44); y = cy + rr(-0.4, 0.4); z = cz + rr(-0.46, 0.46); }
        } else if (name === "orbit") {
          if (t < 0.34) {
            a = rnd() * Math.PI * 2; b = Math.acos(rr(-1, 1));
            x = Math.sin(b) * Math.cos(a) * 0.72; y = 0.55 + Math.cos(b) * 0.72; z = Math.sin(b) * Math.sin(a) * 0.72;
          } else {
            var ring = Math.floor(rnd() * 3), tilt = [0.5, -0.35, 1.05][ring], rad = 1.55 + ring * 0.42;
            a = rnd() * Math.PI * 2;
            x = Math.cos(a) * rad; y = 0.55 + Math.sin(a) * rad * Math.sin(tilt) * 0.55;
            z = Math.sin(a) * rad * Math.cos(tilt) * 0.8;
            if (rnd() < 0.06) { x += rr(-0.16, 0.16); y += rr(-0.16, 0.16); z += rr(-0.16, 0.16); }
          }
        } else if (name === "globe") {
          a = rnd() * Math.PI * 2; b = Math.acos(rr(-1, 1));
          x = Math.sin(b) * Math.cos(a) * 1.5; y = 0.55 + Math.cos(b) * 1.5; z = Math.sin(b) * Math.sin(a) * 1.5;
          if (i >= ACCENT_FROM) { /* journey arc */
            var u2 = rnd(), ang = -0.6 + u2 * 2.1;
            x = Math.sin(ang) * 1.85; y = 0.55 + Math.cos(ang) * 1.55 + Math.sin(u2 * Math.PI) * 0.55;
            z = 0.55 + rr(-0.05, 0.05);
          }
        } else { /* envelope */
          var e = rnd();
          if (e < 0.62) { x = rr(-2.1, 2.1); y = rr(-1.05, 1.05) + 0.45; z = rr(-0.06, 0.06); }
          else { /* flap diagonals */
            var u3 = rnd(), side = rnd() < 0.5 ? -1 : 1;
            x = side * (2.1 - u3 * 2.1); y = 1.5 - u3 * 1.15; z = 0.1;
          }
          if (i >= ACCENT_FROM) { x = rr(-2.1, 2.1); y = (rnd() < 0.5 ? -0.6 : 1.5) + rr(-0.04, 0.04); z = 0.12; }
        }
        put(i, x, y, z);
      }
      return pts;
    }

    /* particle cloud */
    var geo = new THREE.BufferGeometry();
    var positions = shapePoints("bust");
    var colors = new Float32Array(N * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(positions.slice(), 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    var mat = new THREE.PointsMaterial({
      size: mobile ? 0.045 : 0.038, vertexColors: true, transparent: true, opacity: 0.95,
      depthWrite: false, blending: THREE.NormalBlending
    });
    var cloud = new THREE.Points(geo, mat);
    cloud.position.y = 0.55;
    scene.add(cloud);

    var scatter = new Float32Array(N * 3);
    for (var si = 0; si < N * 3; si++) scatter[si] = rr(-1, 1);

    /* plinth + wireframe room */
    var roomMat = new THREE.LineBasicMaterial({ color: 0x55534f, transparent: true, opacity: 0.5 });
    function lineLoop(points) {
      var g = new THREE.BufferGeometry().setFromPoints(points);
      return new THREE.Line(g, roomMat);
    }
    var room = new THREE.Group();
    var W = 7.5, H = 4.6, D = -3.2;
    room.add(lineLoop([new THREE.Vector3(-W, -1.7, D), new THREE.Vector3(W, -1.7, D),
                       new THREE.Vector3(W, H, D), new THREE.Vector3(-W, H, D),
                       new THREE.Vector3(-W, -1.7, D)]));
    for (var gx = -3; gx <= 3; gx++) {
      room.add(lineLoop([new THREE.Vector3(gx * 2.2, -1.7, D), new THREE.Vector3(gx * 3.4, -1.7, 4.5)]));
      room.add(lineLoop([new THREE.Vector3(gx * 2.2, -1.7, D), new THREE.Vector3(gx * 2.2, H, D)]));
    }
    for (var gy = 0; gy <= 3; gy++) {
      room.add(lineLoop([new THREE.Vector3(-W, -1.7 + gy * 1.55, D), new THREE.Vector3(W, -1.7 + gy * 1.55, D)]));
    }
    scene.add(room);

    var plinthMat = new THREE.MeshBasicMaterial({ color: 0x1c1c1e, transparent: true, opacity: 0.9 });
    var plinth = new THREE.Mesh(new THREE.CircleGeometry(3.1, 72), plinthMat);
    plinth.rotation.x = -Math.PI / 2; plinth.scale.set(1.35, 0.52, 1);
    plinth.position.y = -1.68;
    scene.add(plinth);
    var rimPts = [];
    for (var ri = 0; ri <= 90; ri++) {
      var ra = ri / 90 * Math.PI * 2;
      rimPts.push(new THREE.Vector3(Math.cos(ra) * 4.18, -1.66, Math.sin(ra) * 1.61));
    }
    var rim = lineLoop(rimPts); scene.add(rim);

    function setThemeColors(theme) {
      var neutral = theme === "dark" ? [0.93, 0.92, 0.89] : [0.1, 0.1, 0.1];
      var accent = [1, 0.36, 0];
      for (var i = 0; i < N; i++) {
        var c = i >= ACCENT_FROM ? accent : neutral;
        var shade = 0.72 + ((i * 37) % 100) / 100 * 0.28;
        colors[i * 3] = c[0] * shade; colors[i * 3 + 1] = c[1] * shade; colors[i * 3 + 2] = c[2] * shade;
      }
      geo.attributes.color.needsUpdate = true;
      roomMat.color.set(theme === "dark" ? 0x4a4844 : 0xb9b4aa);
      plinthMat.color.set(theme === "dark" ? 0x1c1c1e : 0xe4e0d6);
    }

    /* morph state */
    var from = positions.slice(), to = positions.slice(), morphStart = 0, MORPH_MS = 1500;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.__scene = {
      morphTo: function (shape, theme) {
        from = geo.attributes.position.array.slice();
        seed = 987654; to = shapePoints(shape);
        morphStart = performance.now();
        setThemeColors(theme);
      }
    };

    var mouseX = 0, mouseY = 0;
    window.addEventListener("pointermove", function (e) {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    function resize() {
      var w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 900 ? 14.5 : 10.5;
      cloud.position.y = w < 900 ? 1.5 : 0.55;
      camera.updateProjectionMatrix();
    }
    window.addEventListener("resize", resize);
    resize();
    setThemeColors("dark");

    function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    var startTime = performance.now();
    (function animate(now) {
      requestAnimationFrame(animate);
      var t = Math.min(1, (now - morphStart) / (reduced ? 1 : MORPH_MS));
      var e = ease(t), burst = Math.sin(e * Math.PI) * 0.55;
      var arr = geo.attributes.position.array;
      for (var i = 0; i < N * 3; i++) {
        arr[i] = from[i] + (to[i] - from[i]) * e + scatter[i] * burst;
      }
      geo.attributes.position.needsUpdate = true;
      var idle = (now - startTime) / 1000;
      cloud.rotation.y = Math.sin(idle * 0.16) * 0.16 + mouseX * 0.14;
      cloud.rotation.x = mouseY * 0.05;
      cloud.position.y = (window.innerWidth < 900 ? 1.5 : 0.55) + Math.sin(idle * 0.7) * 0.05;
      renderer.render(scene, camera);
    })(performance.now());
  })();

  render(0);
})();
