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
      kicker: "Textile Engineer · BD → DE", role: "Procurement · QA · Operations",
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


  /* section emblems — drawn marks per stop (monogram / trade-style badges) */
  var EMBLEMS = {
    intro: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><circle cx="50" cy="36" r="20"/><path d="M14 92c4-20 18-30 36-30s32 10 36 30"/><circle class="acc-fill" cx="50" cy="36" r="4"/></svg>',
    degree: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M50 22 96 40 50 58 4 40Z"/><path d="M24 50v22c0 8 52 8 52 0V50"/><path class="acc" d="M96 40v26"/></svg>',
    thesis: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M42 8h16M46 8v26L24 82a8 8 0 0 0 7 12h38a8 8 0 0 0 7-12L54 34V8"/><path class="acc" d="M33 64h34"/><circle class="acc-fill" cx="46" cy="76" r="3.5"/><circle class="acc-fill" cx="58" cy="84" r="2.5"/></svg>',
    debonair: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><rect x="10" y="10" width="80" height="80"/><path d="M10 50 50 10l40 40-40 40Z"/><path d="M30 30l40 40M70 30L30 70"/><text x="50" y="60" text-anchor="middle" font-family="Anton,sans-serif" font-size="30" fill="currentColor" stroke="none">D</text></svg>',
    shetu: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M8 52c16-20 38-28 58-20l22-16-6 36 6 36-22-16C46 80 24 72 8 52Z"/><circle class="acc-fill" cx="30" cy="46" r="4"/><path class="acc" d="M14 88c10-6 20-6 30 0s20 6 30 0"/></svg>',
    skills: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><circle cx="50" cy="50" r="13"/><ellipse cx="50" cy="50" rx="44" ry="17"/><ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(60 50 50)"/><circle class="acc-fill" cx="88" cy="34" r="5"/></svg>',
    saarland: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M50 6 86 18v34c0 24-16 36-36 42C30 88 14 76 14 52V18Z"/><text x="50" y="52" text-anchor="middle" font-family="Anton,sans-serif" font-size="24" fill="currentColor" stroke="none">UdS</text><path class="acc" d="M28 66h44"/></svg>',
    contact: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><rect x="8" y="24" width="84" height="54"/><path d="m8 28 42 32 42-32"/><circle class="acc-fill" cx="84" cy="18" r="7"/></svg>'
  };

  /* ---------------- dom ---------------- */
  function $(id) { return document.getElementById(id); }
  var els = {
    kicker: $("kicker"), years: $("years"), role: $("role"), lead: $("lead"), story: $("story"),
    did: $("did"), cases: $("cases"), didWrap: $("didWrap"), caseWrap: $("caseWrap"),
    heroCta: $("heroCta"), stats: $("stats"), contactBox: $("contactBox"),
    stageName: $("stageName"), emblem: $("emblem"), nextBtn: $("nextBtn"), timeline: $("timeline")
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
    els.emblem.innerHTML = EMBLEMS[s.id] || "";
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
    if (window.__scene) window.__scene.morphTo(s.shape, s.theme, s.stage);
  }

  function goTo(i) {
    i = Math.max(0, Math.min(STOPS.length - 1, i));
    if (i === current || traveling) return;
    traveling = true;
    document.body.classList.add("traveling");
    var wipe = $("dotWipe");
    wipe.classList.remove("run"); void wipe.offsetWidth; wipe.classList.add("run");
    if (window.__scene) window.__scene.spin(i > current ? 1 : -1);
    setTimeout(function () {
      current = i; render(i);
      document.body.classList.remove("traveling");
      setTimeout(function () { traveling = false; }, 1050);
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
    if (now - wheelLock < 1700 || Math.abs(e.deltaY) < 24) return;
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

  /* portrait sampled from the owner photo: x,y,z,shade (x100) */
  var BUST_PTS=[-36,226,25,101,-32,226,26,81,-28,226,28,67,-25,226,29,71,-21,226,30,57,-17,226,30,55,-13,226,31,60,-9,226,31,68,-6,226,32,76,-2,226,32,73,2,226,32,64,6,226,32,68,9,226,31,69,13,226,31,55,17,226,30,55,21,226,30,66,25,226,29,72,28,226,28,85,32,226,26,94,36,226,25,102,40,226,24,104,-47,222,22,86,-44,222,24,67,-40,222,26,50,-36,222,28,33,-32,222,28,27,-28,222,28,22,-25,222,28,21,-21,222,28,22,-17,222,28,23,-13,222,28,22,-9,222,28,21,-6,222,28,21,-2,222,28,20,2,222,28,22,6,222,28,25,9,222,28,21,13,222,28,19,17,222,28,22,21,222,28,19,25,222,28,19,28,222,28,23,32,222,28,30,36,222,28,36,40,222,26,41,44,222,24,61,47,222,22,95,-59,219,18,95,-55,219,20,64,-51,219,28,35,-47,219,28,26,-44,219,28,22,-40,219,28,21,-36,219,28,22,-32,219,28,25,-28,219,28,27,-25,219,28,25,-21,219,28,25,-17,219,28,25,-13,219,28,23,-9,219,28,22,-6,219,28,21,-2,219,28,21,2,219,28,22,6,219,28,24,9,219,28,25,13,219,28,26,17,219,28,26,21,219,28,25,25,219,28,26,28,219,28,24,32,219,28,23,36,219,28,22,40,219,28,22,44,219,28,20,47,219,28,36,51,219,22,75,55,219,20,103,-66,216,28,101,-63,216,17,61,-59,216,28,29,-55,216,28,20,-51,216,28,23,-47,216,28,24,-44,216,28,26,-40,216,28,24,-36,216,28,26,-32,216,28,24,-28,216,28,23,-25,216,28,21,-21,216,28,22,-17,216,28,24,-13,216,28,27,-9,216,28,27,-6,216,28,23,-2,216,28,21,2,216,28,20,6,216,28,20,9,216,28,19,13,216,28,18,17,216,28,21,21,216,28,23,25,216,28,22,28,216,28,24,32,216,28,27,36,216,28,32,40,216,28,33,44,216,28,21,47,216,28,23,51,216,28,33,55,216,22,45,59,216,20,61,63,216,17,77,66,216,28,89,70,216,28,101,-70,213,28,94,-66,213,16,44,-63,213,28,21,-59,213,28,24,-55,213,28,24,-51,213,28,25,-47,213,28,25,-44,213,28,26,-40,213,28,26,-36,213,28,25,-32,213,28,27,-28,213,28,27,-25,213,28,25,-21,213,28,24,-17,213,28,24,-13,213,28,25,-9,213,28,24,-6,213,28,21,-2,213,28,22,2,213,28,25,6,213,28,26,9,213,28,27,13,213,28,23,17,213,28,20,21,213,28,19,25,213,28,21,28,213,28,19,32,213,28,22,36,213,28,25,40,213,28,29,44,213,28,25,47,213,28,21,51,213,28,27,55,213,28,26,59,213,28,21,63,213,28,26,66,213,28,36,70,213,28,73,74,213,28,92,-74,210,28,78,-70,210,28,33,-66,210,28,23,-63,210,28,25,-59,210,28,25,-55,210,28,24,-51,210,28,26,-47,210,28,25,-44,210,28,24,-40,210,28,23,-36,210,28,24,-32,210,28,26,-28,210,28,26,-25,210,28,26,-21,210,28,26,-17,210,28,25,-13,210,28,22,-9,210,28,21,-6,210,28,23,-2,210,28,25,2,210,28,24,6,210,28,26,9,210,28,28,13,210,28,29,17,210,28,25,21,210,28,22,25,210,28,22,28,210,28,22,32,210,28,21,36,210,28,18,40,210,28,21,44,210,28,23,47,210,28,20,51,210,28,18,55,210,28,18,59,210,28,19,63,210,28,21,66,210,28,25,70,210,28,23,74,210,28,33,78,210,28,74,-81,206,28,100,-78,206,28,57,-74,206,28,26,-70,206,28,24,-66,206,28,25,-63,206,28,23,-59,206,28,22,-55,206,28,26,-51,206,28,26,-47,206,28,25,-44,206,28,27,-40,206,28,27,-36,206,28,26,-32,206,28,25,-28,206,28,24,-25,206,28,24,-21,206,28,24,-17,206,28,23,-13,206,28,22,-9,206,28,20,-6,206,28,18,-2,206,28,20,2,206,28,23,6,206,28,25,9,206,28,24,13,206,28,21,17,206,28,25,21,206,28,28,25,206,28,25,28,206,28,25,32,206,28,25,36,206,28,21,40,206,28,17,44,206,28,18,47,206,28,20,51,206,28,21,55,206,28,18,59,206,28,20,63,206,28,23,66,206,28,27,70,206,28,28,74,206,28,23,78,206,28,30,81,206,28,78,-85,203,28,91,-81,203,28,38,-78,203,28,22,-74,203,28,22,-70,203,28,23,-66,203,28,22,-63,203,28,22,-59,203,28,27,-55,203,28,25,-51,203,28,26,-47,203,28,25,-44,203,28,24,-40,203,28,24,-36,203,28,25,-32,203,28,27,-28,203,28,26,-25,203,28,21,-21,203,28,19,-17,203,28,26,-13,203,28,31,-9,203,28,29,-6,203,28,24,-2,203,28,24,2,203,28,26,6,203,28,23,9,203,28,21,13,203,28,19,17,203,28,21,21,203,28,28,25,203,28,30,28,203,28,28,32,203,28,26,36,203,28,24,40,203,28,21,44,203,28,17,47,203,28,22,51,203,28,24,55,203,28,20,59,203,28,18,63,203,28,18,66,203,28,19,70,203,28,20,74,203,28,20,78,203,28,18,81,203,28,24,85,203,28,56,89,203,28,95,-89,200,28,96,-85,200,28,37,-81,200,28,25,-78,200,28,22,-74,200,28,21,-70,200,28,22,-66,200,28,25,-63,200,28,26,-59,200,28,26,-55,200,28,25,-51,200,28,26,-47,200,28,29,-44,200,28,27,-40,200,28,26,-36,200,28,26,-32,200,28,27,-28,200,28,27,-25,200,28,25,-21,200,28,23,-17,200,28,25,-13,200,28,26,-9,200,28,22,-6,200,28,23,-2,200,28,25,2,200,28,26,6,200,28,26,9,200,28,24,13,200,28,20,17,200,28,19,21,200,28,21,25,200,28,22,28,200,28,24,32,200,28,23,36,200,28,21,40,200,28,23,44,200,28,23,47,200,28,20,51,200,28,24,55,200,28,25,59,200,28,20,63,200,28,18,66,200,28,16,70,200,28,17,74,200,28,17,78,200,28,17,81,200,28,18,85,200,28,18,89,200,28,27,93,200,28,71,-93,197,28,101,-89,197,28,44,-85,197,28,26,-81,197,28,25,-78,197,28,21,-74,197,28,24,-70,197,28,27,-66,197,28,27,-63,197,28,24,-59,197,28,22,-55,197,28,24,-51,197,28,25,-47,197,28,20,-44,197,28,20,-40,197,28,20,-36,197,28,19,-32,197,28,20,-28,197,28,22,-25,197,28,22,-21,197,28,23,-17,197,28,26,-13,197,28,28,-9,197,28,28,-6,197,28,23,-2,197,28,21,2,197,28,22,6,197,28,26,9,197,28,29,13,197,28,28,17,197,28,23,21,197,28,21,25,197,28,21,28,197,28,19,32,197,28,22,36,197,28,23,40,197,28,23,44,197,28,26,47,197,28,24,51,197,28,24,55,197,28,28,59,197,28,27,63,197,28,19,66,197,28,17,70,197,28,19,74,197,28,19,78,197,28,18,81,197,28,18,85,197,28,20,89,197,28,20,93,197,28,20,97,197,28,73,-93,193,28,62,-89,193,28,25,-85,193,28,25,-81,193,28,23,-78,193,28,28,-74,193,28,26,-70,193,28,27,-66,193,28,24,-63,193,28,23,-59,193,28,23,-55,193,28,22,-51,193,28,23,-47,193,28,21,-44,193,28,18,-40,193,28,19,-36,193,28,21,-32,193,28,22,-28,193,28,21,-25,193,28,21,-21,193,28,20,-17,193,28,22,-13,193,28,26,-9,193,28,29,-6,193,28,26,-2,193,28,21,2,193,28,24,6,193,28,23,9,193,28,26,13,193,28,29,17,193,28,28,21,193,28,22,25,193,28,19,28,193,28,21,32,193,28,20,36,193,28,22,40,193,28,31,44,193,28,30,47,193,28,30,51,193,28,27,55,193,28,27,59,193,28,30,63,193,28,24,66,193,28,17,70,193,28,17,74,193,28,19,78,193,28,21,81,193,28,21,85,193,28,23,89,193,28,24,93,193,28,21,97,193,28,28,100,193,28,85,-97,190,28,79,-93,190,28,28,-89,190,28,23,-85,190,28,23,-81,190,28,25,-78,190,28,24,-74,190,28,24,-70,190,28,22,-66,190,28,26,-63,190,28,23,-59,190,28,22,-55,190,28,25,-51,190,28,27,-47,190,28,24,-44,190,28,23,-40,190,28,23,-36,190,28,20,-32,190,28,24,-28,190,28,27,-25,190,28,26,-21,190,28,23,-17,190,28,22,-13,190,28,21,-9,190,28,20,-6,190,28,21,-2,190,28,24,2,190,28,22,6,190,28,22,9,190,28,21,13,190,28,20,17,190,28,21,21,190,28,23,25,190,28,24,28,190,28,22,32,190,28,22,36,190,28,23,40,190,28,26,44,190,28,34,47,190,28,25,51,190,28,26,55,190,28,30,59,190,28,28,63,190,28,29,66,190,28,23,70,190,28,16,74,190,28,17,78,190,28,16,81,190,28,17,85,190,28,21,89,190,28,30,93,190,28,30,97,190,28,25,100,190,28,43,104,190,28,92,-100,187,28,101,-97,187,28,38,-93,187,28,23,-89,187,28,24,-85,187,28,25,-81,187,28,20,-78,187,28,20,-74,187,28,21,-70,187,28,25,-66,187,28,27,-63,187,28,23,-59,187,28,22,-55,187,28,27,-51,187,28,30,-47,187,28,28,-44,187,28,25,-40,187,28,22,-36,187,28,20,-32,187,28,20,-28,187,28,22,-25,187,28,25,-21,187,28,26,-17,187,28,23,-13,187,28,22,-9,187,28,24,-6,187,28,22,-2,187,28,18,2,187,28,17,6,187,28,19,9,187,28,21,13,187,28,21,17,187,28,20,21,187,28,22,25,187,28,26,28,187,28,26,32,187,28,24,36,187,28,26,40,187,28,25,44,187,28,29,47,187,28,28,51,187,28,20,55,187,28,21,59,187,28,25,63,187,28,21,66,187,28,26,70,187,28,22,74,187,28,16,78,187,28,16,81,187,28,18,85,187,28,19,89,187,28,19,93,187,28,22,97,187,28,24,100,187,28,25,104,187,28,54,108,187,28,101,-100,184,28,71,-97,184,28,22,-93,184,28,23,-89,184,28,23,-85,184,28,22,-81,184,28,22,-78,184,28,23,-74,184,28,22,-70,184,28,21,-66,184,28,20,-63,184,28,20,-59,184,28,22,-55,184,28,20,-51,184,28,25,-47,184,28,26,-44,184,28,29,-40,184,28,29,-36,184,28,24,-32,184,28,20,-28,184,28,20,-25,184,28,21,-21,184,28,23,-17,184,28,29,-13,184,28,27,-9,184,28,22,-6,184,28,24,-2,184,28,24,2,184,28,22,6,184,28,18,9,184,28,17,13,184,28,20,17,184,28,22,21,184,28,22,25,184,28,22,28,184,28,26,32,184,28,29,36,184,28,27,40,184,28,27,44,184,28,29,47,184,28,26,51,184,28,24,55,184,28,18,59,184,28,17,63,184,28,18,66,184,28,19,70,184,28,21,74,184,28,19,78,184,28,17,81,184,28,17,85,184,28,16,89,184,28,16,93,184,28,17,97,184,28,18,100,184,28,17,104,184,28,31,108,184,28,87,-104,181,28,101,-100,181,28,35,-97,181,28,25,-93,181,28,23,-89,181,28,22,-85,181,28,26,-81,181,28,23,-78,181,28,20,-74,181,28,21,-70,181,28,24,-66,181,28,26,-63,181,28,28,-59,181,28,25,-55,181,28,22,-51,181,28,21,-47,181,28,22,-44,181,28,24,-40,181,28,26,-36,181,28,24,-32,181,28,25,-28,181,28,25,-25,181,28,23,-21,181,28,22,-17,181,28,23,-13,181,28,24,-9,181,28,28,-6,181,28,28,-2,181,28,26,2,181,28,25,6,181,28,21,9,181,28,19,13,181,28,20,17,181,28,22,21,181,28,20,25,181,28,22,28,181,28,27,32,181,28,28,36,181,28,26,40,181,28,24,44,181,28,25,47,181,28,27,51,181,28,20,55,181,28,19,59,181,28,18,63,181,28,16,66,181,28,17,70,181,28,18,74,181,28,18,78,181,28,17,81,181,28,16,85,181,28,17,89,181,28,17,93,181,28,18,97,181,28,19,100,181,28,17,104,181,28,17,108,181,28,53,-104,177,28,60,-100,177,28,23,-97,177,28,23,-93,177,28,22,-89,177,28,26,-85,177,28,21,-81,177,28,19,-78,177,28,22,-74,177,28,25,-70,177,28,24,-66,177,28,24,-63,177,28,23,-59,177,28,25,-55,177,28,25,-51,177,28,22,-47,177,28,23,-44,177,28,24,-40,177,28,26,-36,177,28,26,-32,177,28,26,-28,177,28,22,-25,177,28,21,-21,177,28,22,-17,177,28,21,-13,177,28,20,-9,177,28,22,-6,177,28,27,-2,177,28,30,2,177,28,29,6,177,28,24,9,177,28,20,13,177,28,21,17,177,28,22,21,177,28,23,25,177,28,21,28,177,28,26,32,177,28,28,36,177,28,30,40,177,28,24,44,177,28,18,47,177,28,19,51,177,28,22,55,177,28,18,59,177,28,17,63,177,28,17,66,177,28,16,70,177,28,18,74,177,28,18,78,177,28,17,81,177,28,16,85,177,28,16,89,177,28,17,93,177,28,17,97,177,28,17,100,177,28,17,104,177,28,17,108,177,28,30,112,177,28,93,-108,174,28,90,-104,174,28,28,-100,174,28,25,-97,174,28,22,-93,174,28,25,-89,174,28,18,-85,174,28,21,-81,174,28,23,-78,174,28,22,-74,174,28,18,-70,174,28,17,-66,174,28,18,-63,174,28,20,-59,174,28,24,-55,174,28,24,-51,174,28,26,-47,174,28,23,-44,174,28,25,-40,174,28,25,-36,174,28,27,-32,174,28,26,-28,174,28,24,-25,174,28,23,-21,174,28,22,-17,174,28,22,-13,174,28,20,-9,174,28,19,-6,174,28,21,-2,174,28,25,2,174,28,29,6,174,28,30,9,174,28,27,13,174,28,24,17,174,28,21,21,174,28,19,25,174,28,22,28,174,28,26,32,174,28,30,36,174,28,28,40,174,28,26,44,174,28,21,47,174,28,16,51,174,28,21,55,174,28,21,59,174,28,17,63,174,28,16,66,174,28,17,70,174,28,17,74,174,28,17,78,174,28,17,81,174,28,17,85,174,28,16,89,174,28,16,93,174,28,17,97,174,28,17,100,174,28,18,104,174,28,17,108,174,28,23,112,174,28,87,-108,171,28,60,-104,171,28,26,-100,171,28,24,-97,171,28,23,-93,171,28,18,-89,171,28,19,-85,171,28,25,-81,171,28,25,-78,171,28,22,-74,171,28,17,-70,171,28,18,-66,171,28,20,-63,171,28,23,-59,171,28,25,-55,171,28,28,-51,171,28,27,-47,171,28,25,-44,171,28,24,-40,171,28,24,-36,171,28,26,-32,171,28,23,-28,171,28,22,-25,171,28,21,-21,171,28,20,-17,171,28,20,-13,171,28,22,-9,171,28,24,-6,171,28,21,-2,171,28,21,2,171,28,23,6,171,28,28,9,171,28,29,13,171,28,26,17,171,28,23,21,171,28,20,25,171,28,18,28,171,28,20,32,171,28,26,36,171,28,25,40,171,28,21,44,171,28,23,47,171,28,19,51,171,28,17,55,171,28,22,59,171,28,19,63,171,28,18,66,171,28,17,70,171,28,16,74,171,28,16,78,171,28,16,81,171,28,16,85,171,28,16,89,171,28,17,93,171,28,17,97,171,28,17,100,171,28,17,104,171,28,17,108,171,28,21,112,171,28,80,-112,168,28,104,-108,168,28,39,-104,168,28,27,-100,168,28,23,-97,168,28,21,-93,168,28,19,-89,168,28,22,-85,168,28,21,-81,168,28,21,-78,168,28,19,-74,168,28,18,-70,168,28,18,-66,168,28,19,-63,168,28,22,-59,168,28,23,-55,168,28,28,-51,168,28,31,-47,168,28,28,-44,168,28,23,-40,168,28,23,-36,168,28,24,-32,168,28,23,-28,168,28,21,-25,168,28,18,-21,168,28,18,-17,168,28,20,-13,168,28,22,-9,168,28,24,-6,168,28,24,-2,168,28,20,2,168,28,21,6,168,28,23,9,168,28,26,13,168,28,30,17,168,28,31,21,168,28,27,25,168,28,20,28,168,28,17,32,168,28,18,36,168,28,20,40,168,28,21,44,168,28,22,47,168,28,20,51,168,28,18,55,168,28,17,59,168,28,21,63,168,28,21,66,168,28,18,70,168,28,17,74,168,28,17,78,168,28,17,81,168,28,16,85,168,28,17,89,168,28,17,93,168,28,17,97,168,28,18,100,168,28,17,104,168,28,18,108,168,28,19,112,168,28,68,-112,164,28,81,-108,164,28,27,-104,164,28,25,-100,164,28,24,-97,164,28,23,-93,164,28,22,-89,164,28,21,-85,164,28,19,-81,164,28,16,-78,164,28,17,-74,164,28,18,-70,164,28,19,-66,164,28,19,-63,164,28,20,-59,164,28,22,-55,164,28,26,-51,164,28,29,-47,164,28,30,-44,164,28,25,-40,164,28,22,-36,164,28,22,-32,164,28,23,-28,164,28,25,-25,164,28,25,-21,164,28,27,-17,164,28,30,-13,164,28,32,-9,164,28,35,-6,164,28,37,-2,164,28,36,2,164,28,32,6,164,28,34,9,164,28,37,13,164,28,38,17,164,28,38,21,164,28,37,25,164,28,35,28,164,28,32,32,164,28,33,36,164,28,37,40,164,49,41,44,164,48,40,47,164,28,36,51,164,28,31,55,164,28,27,59,164,28,24,63,164,28,22,66,164,28,19,70,164,28,18,74,164,28,17,78,164,28,18,81,164,28,17,85,164,28,17,89,164,28,17,93,164,28,17,97,164,28,18,100,164,28,17,104,164,28,17,108,164,28,17,112,164,28,64,-112,161,28,62,-108,161,28,25,-104,161,28,26,-100,161,28,24,-97,161,28,21,-93,161,28,21,-89,161,28,20,-85,161,28,17,-81,161,28,19,-78,161,28,19,-74,161,28,19,-70,161,28,20,-66,161,28,18,-63,161,28,18,-59,161,28,22,-55,161,28,24,-51,161,28,30,-47,161,28,36,-44,161,28,35,-40,161,28,38,-36,161,51,45,-32,161,53,49,-28,161,54,47,-25,161,55,49,-21,161,56,54,-17,161,57,54,-13,161,57,56,-9,161,58,59,-6,161,58,60,-2,161,58,57,2,161,58,58,6,161,58,58,9,161,58,61,13,161,57,64,17,161,57,65,21,161,56,63,25,161,55,60,28,161,54,53,32,161,53,50,36,161,51,56,40,161,50,63,44,161,48,64,47,161,47,59,51,161,45,52,55,161,43,44,59,161,28,37,63,161,28,28,66,161,28,24,70,161,28,19,74,161,28,17,78,161,28,17,81,161,28,17,85,161,28,17,89,161,28,17,93,161,28,17,97,161,28,18,100,161,28,19,104,161,28,18,108,161,28,19,112,161,28,60,-112,158,28,50,-108,158,28,26,-104,158,28,26,-100,158,28,23,-97,158,28,19,-93,158,28,20,-89,158,28,18,-85,158,28,18,-81,158,28,18,-78,158,28,19,-74,158,28,19,-70,158,28,20,-66,158,28,26,-63,158,28,31,-59,158,28,33,-55,158,28,38,-51,158,45,45,-47,158,47,54,-44,158,49,62,-40,158,51,68,-36,158,52,72,-32,158,53,75,-28,158,55,76,-25,158,56,77,-21,158,57,76,-17,158,57,76,-13,158,58,77,-9,158,58,77,-6,158,59,78,-2,158,59,76,2,158,59,75,6,158,59,77,9,158,58,79,13,158,58,80,17,158,57,79,21,158,57,79,25,158,56,77,28,158,55,76,32,158,53,74,36,158,52,74,40,158,51,75,44,158,49,73,47,158,47,69,51,158,45,65,55,158,43,61,59,158,41,52,63,158,39,44,66,158,28,35,70,158,28,26,74,158,28,21,78,158,28,18,81,158,28,17,85,158,28,17,89,158,28,17,93,158,28,17,97,158,28,18,100,158,28,19,104,158,28,20,108,158,28,17,112,158,28,54,-112,155,28,41,-108,155,28,25,-104,155,28,25,-100,155,28,20,-97,155,28,18,-93,155,28,19,-89,155,28,19,-85,155,28,19,-81,155,28,19,-78,155,28,18,-74,155,28,21,-70,155,28,33,-66,155,37,47,-63,155,39,55,-59,155,42,59,-55,155,44,66,-51,155,46,70,-47,155,48,74,-44,155,50,76,-40,155,51,79,-36,155,53,80,-32,155,54,81,-28,155,55,81,-25,155,56,81,-21,155,57,81,-17,155,58,82,-13,155,58,82,-9,155,59,82,-6,155,59,82,-2,155,59,81,2,155,59,80,6,155,59,82,9,155,59,84,13,155,58,84,17,155,58,84,21,155,57,83,25,155,56,83,28,155,55,82,32,155,54,82,36,155,53,81,40,155,51,81,44,155,50,80,47,155,48,76,51,155,46,72,55,155,44,69,59,155,42,65,63,155,39,60,66,155,37,47,70,155,28,38,74,155,28,28,78,155,28,21,81,155,28,18,85,155,28,16,89,155,28,17,93,155,28,17,97,155,28,17,100,155,28,19,104,155,28,19,108,155,28,17,112,155,28,43,-116,152,28,96,-112,152,28,33,-108,152,28,22,-104,152,28,22,-100,152,28,18,-97,152,28,20,-93,152,28,20,-89,152,28,22,-85,152,28,21,-81,152,28,19,-78,152,28,22,-74,152,28,34,-70,152,35,52,-66,152,37,61,-63,152,40,67,-59,152,42,71,-55,152,44,73,-51,152,46,75,-47,152,48,77,-44,152,50,78,-40,152,52,79,-36,152,53,81,-32,152,55,83,-28,152,56,83,-25,152,57,82,-21,152,58,82,-17,152,58,83,-13,152,59,83,-9,152,59,83,-6,152,60,84,-2,152,60,84,2,152,60,85,6,152,60,84,9,152,59,85,13,152,59,85,17,152,58,84,21,152,58,84,25,152,57,84,28,152,56,84,32,152,55,83,36,152,53,84,40,152,52,83,44,152,50,81,47,152,48,78,51,152,46,74,55,152,44,71,59,152,42,69,63,152,40,65,66,152,37,59,70,152,35,49,74,152,28,36,78,152,28,25,81,152,28,19,85,152,28,17,89,152,28,17,93,152,28,17,97,152,28,18,100,152,28,18,104,152,28,19,108,152,28,17,112,152,28,33,116,152,28,101,-116,148,28,89,-112,148,28,28,-108,148,28,20,-104,148,28,20,-100,148,28,22,-97,148,28,23,-93,148,28,22,-89,148,28,28,-85,148,28,22,-81,148,28,22,-78,148,28,30,-74,148,32,46,-70,148,35,61,-66,148,38,69,-63,148,40,71,-59,148,43,73,-55,148,45,74,-51,148,47,76,-47,148,49,78,-44,148,51,79,-40,148,52,81,-36,148,54,83,-32,148,55,84,-28,148,56,84,-25,148,57,84,-21,148,58,84,-17,148,59,84,-13,148,59,85,-9,148,60,85,-6,148,60,85,-2,148,60,86,2,148,60,85,6,148,60,86,9,148,60,86,13,148,59,85,17,148,59,85,21,148,58,86,25,148,57,86,28,148,56,86,32,148,55,85,36,148,54,85,40,148,52,84,44,148,51,82,47,148,49,80,51,148,47,77,55,148,45,74,59,148,43,71,63,148,40,69,66,148,38,67,70,148,35,58,74,148,32,43,78,148,28,27,81,148,28,19,85,148,28,17,89,148,28,17,93,148,28,17,97,148,28,17,100,148,28,17,104,148,28,18,108,148,28,17,112,148,28,28,116,148,28,97,-116,145,28,94,-112,145,28,30,-108,145,28,19,-104,145,28,23,-100,145,28,25,-97,145,28,21,-93,145,28,26,-89,145,28,27,-85,145,28,25,-81,145,28,27,-78,145,28,34,-74,145,33,50,-70,145,35,65,-66,145,38,70,-63,145,41,73,-59,145,43,75,-55,145,45,76,-51,145,47,77,-47,145,49,78,-44,145,51,80,-40,145,53,82,-36,145,54,84,-32,145,55,85,-28,145,57,84,-25,145,58,85,-21,145,59,85,-17,145,59,85,-13,145,60,86,-9,145,60,86,-6,145,61,86,-2,145,61,86,2,145,61,86,6,145,61,86,9,145,60,86,13,145,60,86,17,145,59,87,21,145,59,87,25,145,58,87,28,145,57,87,32,145,55,87,36,145,54,86,40,145,53,85,44,145,51,82,47,145,49,80,51,145,47,78,55,145,45,75,59,145,43,73,63,145,41,71,66,145,38,68,70,145,35,63,74,145,33,49,78,145,28,27,81,145,28,19,85,145,28,18,89,145,28,17,93,145,28,18,97,145,28,17,100,145,28,17,104,145,28,18,108,145,28,17,112,145,28,27,116,145,28,94,-116,142,28,94,-112,142,28,30,-108,142,28,23,-104,142,28,26,-100,142,28,20,-97,142,28,22,-93,142,28,23,-89,142,28,22,-85,142,28,29,-81,142,28,30,-78,142,28,36,-74,142,33,53,-70,142,36,67,-66,142,38,71,-63,142,41,75,-59,142,43,77,-55,142,46,77,-51,142,48,78,-47,142,50,79,-44,142,51,80,-40,142,53,82,-36,142,54,85,-32,142,56,86,-28,142,57,86,-25,142,58,85,-21,142,59,85,-17,142,60,86,-13,142,60,87,-9,142,61,87,-6,142,61,87,-2,142,61,87,2,142,61,87,6,142,61,87,9,142,61,87,13,142,60,87,17,142,60,87,21,142,59,87,25,142,58,88,28,142,57,87,32,142,56,87,36,142,54,86,40,142,53,85,44,142,51,83,47,142,50,80,51,142,48,78,55,142,46,76,59,142,43,75,63,142,41,72,66,142,38,68,70,142,36,62,74,142,33,49,78,142,28,26,81,142,28,19,85,142,28,19,89,142,28,19,93,142,28,18,97,142,28,19,100,142,28,19,104,142,28,18,108,142,28,18,112,142,28,34,116,142,28,100,-116,139,28,99,-112,139,28,33,-108,139,28,26,-104,139,28,21,-100,139,28,18,-97,139,28,20,-93,139,28,20,-89,139,28,23,-85,139,28,30,-81,139,28,30,-78,139,28,39,-74,139,33,55,-70,139,36,67,-66,139,39,73,-63,139,41,76,-59,139,44,77,-55,139,46,78,-51,139,48,79,-47,139,50,80,-44,139,52,81,-40,139,53,83,-36,139,55,85,-32,139,56,86,-28,139,57,86,-25,139,58,86,-21,139,59,86,-17,139,60,86,-13,139,61,87,-9,139,61,87,-6,139,61,87,-2,139,61,87,2,139,61,87,6,139,61,87,9,139,61,88,13,139,61,88,17,139,60,88,21,139,59,88,25,139,58,88,28,139,57,87,32,139,56,87,36,139,55,86,40,139,53,84,44,139,52,82,47,139,50,81,51,139,48,79,55,139,46,78,59,139,44,76,63,139,41,74,66,139,39,70,70,139,36,63,74,139,33,49,78,139,28,29,81,139,28,22,85,139,28,22,89,139,28,26,93,139,28,20,97,139,28,19,100,139,28,19,104,139,28,18,108,139,28,18,112,139,28,43,-116,135,28,97,-112,135,28,30,-108,135,28,24,-104,135,28,20,-100,135,28,18,-97,135,28,20,-93,135,28,20,-89,135,28,23,-85,135,28,27,-81,135,28,31,-78,135,31,41,-74,135,34,54,-70,135,36,66,-66,135,39,74,-63,135,42,76,-59,135,44,77,-55,135,46,79,-51,135,48,80,-47,135,50,80,-44,135,52,81,-40,135,54,83,-36,135,55,85,-32,135,56,86,-28,135,58,85,-25,135,59,86,-21,135,59,85,-17,135,60,86,-13,135,61,87,-9,135,61,87,-6,135,62,88,-2,135,62,87,2,135,62,86,6,135,62,86,9,135,61,87,13,135,61,88,17,135,60,88,21,135,59,87,25,135,59,87,28,135,58,87,32,135,56,86,36,135,55,85,40,135,54,84,44,135,52,83,47,135,50,82,51,135,48,81,55,135,46,79,59,135,44,77,63,135,42,75,66,135,39,72,70,135,36,63,74,135,34,49,78,135,28,35,81,135,28,26,85,135,28,27,89,135,28,29,93,135,28,20,97,135,28,21,100,135,28,20,104,135,28,20,108,135,28,18,112,135,28,64,-116,132,28,100,-112,132,28,42,-108,132,28,22,-104,132,28,19,-100,132,28,18,-97,132,28,20,-93,132,28,20,-89,132,28,22,-85,132,28,27,-81,132,28,32,-78,132,31,42,-74,132,34,57,-70,132,37,70,-66,132,39,75,-63,132,42,77,-59,132,44,79,-55,132,46,80,-51,132,48,81,-47,132,50,81,-44,132,52,82,-40,132,54,83,-36,132,55,84,-32,132,57,85,-28,132,58,85,-25,132,59,85,-21,132,60,84,-17,132,60,85,-13,132,61,86,-9,132,61,87,-6,132,62,88,-2,132,62,88,2,132,62,88,6,132,62,87,9,132,61,87,13,132,61,88,17,132,60,88,21,132,60,87,25,132,59,86,28,132,58,86,32,132,57,85,36,132,55,84,40,132,54,83,44,132,52,82,47,132,50,82,51,132,48,82,55,132,46,81,59,132,44,78,63,132,42,75,66,132,39,71,70,132,37,66,74,132,34,54,78,132,31,40,81,132,28,30,85,132,28,24,89,132,28,24,93,132,28,22,97,132,28,22,100,132,28,22,104,132,28,24,108,132,28,26,112,132,28,77,-112,129,28,58,-108,129,28,22,-104,129,28,19,-100,129,28,19,-97,129,28,20,-93,129,28,20,-89,129,28,21,-85,129,28,25,-81,129,28,30,-78,129,31,44,-74,129,34,62,-70,129,37,71,-66,129,39,75,-63,129,42,77,-59,129,44,79,-55,129,46,79,-51,129,48,80,-47,129,50,81,-44,129,52,82,-40,129,54,83,-36,129,55,83,-32,129,57,84,-28,129,58,85,-25,129,59,84,-21,129,60,84,-17,129,60,84,-13,129,61,85,-9,129,61,87,-6,129,62,88,-2,129,62,89,2,129,62,88,6,129,62,88,9,129,61,88,13,129,61,87,17,129,60,88,21,129,60,88,25,129,59,87,28,129,58,85,32,129,57,84,36,129,55,85,40,129,54,83,44,129,52,82,47,129,50,81,51,129,48,81,55,129,46,80,59,129,44,79,63,129,42,76,66,129,39,73,70,129,37,69,74,129,34,56,78,129,28,40,81,129,28,32,85,129,28,28,89,129,28,23,93,129,28,23,97,129,28,23,100,129,28,25,104,129,28,23,108,129,28,38,112,129,28,98,-112,126,28,83,-108,126,28,27,-104,126,28,21,-100,126,28,20,-97,126,28,21,-93,126,28,21,-89,126,28,22,-85,126,28,26,-81,126,28,37,-78,126,31,59,-74,126,34,70,-70,126,37,74,-66,126,39,76,-63,126,42,77,-59,126,44,79,-55,126,46,79,-51,126,49,80,-47,126,50,81,-44,126,52,82,-40,126,54,83,-36,126,55,84,-32,126,57,85,-28,126,58,86,-25,126,59,86,-21,126,60,85,-17,126,61,85,-13,126,61,86,-9,126,62,88,-6,126,62,88,-2,126,62,89,2,126,62,89,6,126,62,88,9,126,62,88,13,126,61,88,17,126,61,88,21,126,60,87,25,126,59,87,28,126,58,86,32,126,57,85,36,126,55,85,40,126,54,83,44,126,52,82,47,126,50,82,51,126,49,81,55,126,46,80,59,126,44,79,63,126,42,76,66,126,39,74,70,126,37,70,74,126,34,60,78,126,31,43,81,126,28,33,85,126,28,29,89,126,28,21,93,126,28,24,97,126,28,24,100,126,28,24,104,126,28,24,108,126,28,52,-108,123,28,43,-104,123,28,21,-100,123,28,21,-97,123,28,22,-93,123,28,23,-89,123,28,23,-85,123,28,31,-81,123,28,55,-78,123,31,70,-74,123,34,73,-70,123,37,75,-66,123,39,77,-63,123,42,77,-59,123,44,78,-55,123,46,80,-51,123,48,81,-47,123,50,83,-44,123,52,84,-40,123,54,85,-36,123,55,87,-32,123,57,88,-28,123,58,87,-25,123,59,87,-21,123,60,87,-17,123,60,87,-13,123,61,88,-9,123,62,89,-6,123,62,90,-2,123,62,90,2,123,62,89,6,123,62,89,9,123,62,88,13,123,61,89,17,123,60,89,21,123,60,89,25,123,59,88,28,123,58,87,32,123,57,87,36,123,55,86,40,123,54,84,44,123,52,83,47,123,50,83,51,123,48,81,55,123,46,80,59,123,44,77,63,123,42,75,66,123,39,73,70,123,37,71,74,123,34,65,78,123,31,47,81,123,28,28,85,123,28,29,89,123,28,25,93,123,28,21,97,123,28,24,100,123,28,23,104,123,28,23,108,123,28,63,-108,119,28,59,-104,119,28,21,-100,119,28,21,-97,119,28,22,-93,119,28,24,-89,119,28,26,-85,119,24,44,-81,119,28,67,-78,119,31,73,-74,119,34,74,-70,119,37,76,-66,119,39,77,-63,119,42,78,-59,119,44,79,-55,119,46,80,-51,119,48,83,-47,119,50,84,-44,119,52,86,-40,119,54,87,-36,119,55,88,-32,119,57,89,-28,119,58,90,-25,119,59,89,-21,119,60,89,-17,119,60,89,-13,119,61,89,-9,119,61,90,-6,119,62,90,-2,119,62,90,2,119,62,90,6,119,62,89,9,119,61,89,13,119,61,90,17,119,60,91,21,119,60,91,25,119,59,90,28,119,58,90,32,119,57,89,36,119,55,88,40,119,54,87,44,119,52,85,47,119,50,84,51,119,48,82,55,119,46,80,59,119,44,78,63,119,42,75,66,119,39,72,70,119,37,70,74,119,34,67,78,119,31,59,81,119,28,33,85,119,28,22,89,119,28,25,93,119,28,20,97,119,28,24,100,119,28,25,104,119,28,21,108,119,28,69,-108,116,28,85,-104,116,28,24,-100,116,28,20,-97,116,28,21,-93,116,28,25,-89,116,28,28,-85,116,24,58,-81,116,28,73,-78,116,31,74,-74,116,34,75,-70,116,36,76,-66,116,39,77,-63,116,42,80,-59,116,44,78,-55,116,46,79,-51,116,48,82,-47,116,50,85,-44,116,52,87,-40,116,54,88,-36,116,55,89,-32,116,56,91,-28,116,58,91,-25,116,59,90,-21,116,60,90,-17,116,60,90,-13,116,61,90,-9,116,61,90,-6,116,62,90,-2,116,62,91,2,116,62,91,6,116,62,90,9,116,61,90,13,116,61,90,17,116,60,91,21,116,60,91,25,116,59,91,28,116,58,92,32,116,56,92,36,116,55,91,40,116,54,88,44,116,52,87,47,116,50,86,51,116,48,84,55,116,46,81,59,116,44,79,63,116,42,75,66,116,39,73,70,116,36,71,74,116,34,70,78,116,31,67,81,116,28,50,85,116,28,20,89,116,28,22,93,116,28,20,97,116,28,21,100,116,28,21,104,116,28,34,108,116,28,100,-108,113,28,102,-104,113,28,33,-100,113,28,20,-97,113,28,24,-93,113,28,24,-89,113,28,31,-85,113,24,65,-81,113,27,74,-78,113,30,75,-74,113,33,75,-70,113,36,77,-66,113,39,76,-63,113,41,66,-59,113,44,58,-55,113,46,62,-51,113,48,67,-47,113,50,75,-44,113,52,79,-40,113,53,84,-36,113,55,88,-32,113,56,89,-28,113,57,90,-25,113,58,91,-21,113,59,91,-17,113,60,92,-13,113,61,91,-9,113,61,91,-6,113,61,91,-2,113,62,91,2,113,62,91,6,113,61,90,9,113,61,90,13,113,61,91,17,113,60,91,21,113,59,92,25,113,58,92,28,113,57,92,32,113,56,92,36,113,55,89,40,113,53,87,44,113,52,85,47,113,50,84,51,113,48,81,55,113,46,76,59,113,44,75,63,113,41,78,66,113,39,74,70,113,36,71,74,113,33,71,78,113,30,70,81,113,27,61,85,113,28,27,89,113,28,20,93,113,28,20,97,113,28,19,100,113,28,16,104,113,28,68,-104,110,28,48,-100,110,28,24,-97,110,28,24,-93,110,28,21,-89,110,28,33,-85,110,24,69,-81,110,27,75,-78,110,30,75,-74,110,33,74,-70,110,36,68,-66,110,39,49,-63,110,41,42,-59,110,44,45,-55,110,46,43,-51,110,48,45,-47,110,50,48,-44,110,52,57,-40,110,53,60,-36,110,55,69,-32,110,56,79,-28,110,57,87,-25,110,58,90,-21,110,59,90,-17,110,60,90,-13,110,60,91,-9,110,61,91,-6,110,61,90,-2,110,61,91,2,110,61,91,6,110,61,90,9,110,61,89,13,110,60,89,17,110,60,89,21,110,59,88,25,110,58,89,28,110,57,86,32,110,56,75,36,110,55,68,40,110,53,63,44,110,52,60,47,110,50,62,51,110,48,57,55,110,46,53,59,110,44,49,63,110,41,59,66,110,39,68,70,110,36,73,74,110,33,72,78,110,30,71,81,110,27,68,85,110,28,37,89,110,28,17,93,110,28,20,97,110,28,17,100,110,28,24,104,110,28,93,-104,106,28,79,-100,106,28,26,-97,106,28,24,-93,106,28,22,-89,106,28,39,-85,106,24,73,-81,106,27,75,-78,106,30,76,-74,106,33,73,-70,106,36,57,-66,106,38,56,-63,106,41,57,-59,106,43,59,-55,106,45,63,-51,106,47,58,-47,106,49,47,-44,106,51,40,-40,106,28,40,-36,106,28,38,-32,106,56,44,-28,106,57,57,-25,106,58,71,-21,106,59,81,-17,106,59,85,-13,106,60,86,-9,106,61,89,-6,106,61,89,-2,106,61,91,2,106,61,90,6,106,61,89,9,106,61,89,13,106,60,86,17,106,59,82,21,106,59,77,25,106,58,64,28,106,57,50,32,106,56,45,36,106,54,44,40,106,53,44,44,106,51,48,47,106,49,51,51,106,47,57,55,106,45,59,59,106,43,55,63,106,41,45,66,106,38,46,70,106,36,64,74,106,33,72,78,106,30,73,81,106,27,71,85,106,24,46,89,106,28,17,93,106,28,19,97,106,28,16,100,106,28,47,-104,103,28,101,-100,103,28,33,-97,103,28,23,-93,103,28,23,-89,103,20,45,-85,103,23,75,-81,103,26,76,-78,103,29,75,-74,103,32,71,-70,103,35,71,-66,103,38,74,-63,103,40,75,-59,103,43,77,-55,103,45,80,-51,103,47,82,-47,103,49,82,-44,103,51,73,-40,103,52,64,-36,103,54,56,-32,103,55,49,-28,103,56,44,-25,103,57,51,-21,103,58,61,-17,103,59,71,-13,103,60,80,-9,103,60,85,-6,103,60,88,-2,103,61,87,2,103,61,88,6,103,60,88,9,103,60,85,13,103,60,79,17,103,59,76,21,103,58,61,25,103,57,49,28,103,56,54,32,103,55,55,36,103,54,54,40,103,52,60,44,103,51,70,47,103,49,77,51,103,47,80,55,103,45,75,59,103,43,71,63,103,40,70,66,103,38,64,70,103,35,61,74,103,32,71,78,103,29,74,81,103,26,74,85,103,23,53,89,103,28,22,93,103,28,20,97,103,28,17,100,103,28,55,-108,100,28,104,-104,100,28,80,-100,100,28,37,-97,100,28,25,-93,100,28,24,-89,100,19,48,-85,100,23,76,-81,100,26,75,-78,100,29,74,-74,100,32,73,-70,100,35,75,-66,100,37,76,-63,100,40,75,-59,100,42,73,-55,100,45,75,-51,100,47,76,-47,100,49,75,-44,100,50,76,-40,100,52,75,-36,100,53,72,-32,100,55,68,-28,100,56,65,-25,100,57,63,-21,100,58,60,-17,100,59,65,-13,100,59,77,-9,100,60,84,-6,100,60,87,-2,100,60,87,2,100,60,88,6,100,60,86,9,100,60,80,13,100,59,74,17,100,59,70,21,100,58,67,25,100,57,66,28,100,56,68,32,100,55,69,36,100,53,73,40,100,52,77,44,100,50,79,47,100,49,81,51,100,47,79,55,100,45,76,59,100,42,74,63,100,40,72,66,100,37,70,70,100,35,69,74,100,32,69,78,100,29,73,81,100,26,74,85,100,23,57,89,100,28,23,93,100,28,21,97,100,28,21,100,100,28,68,-108,97,28,84,-104,97,28,72,-100,97,28,45,-97,97,28,26,-93,97,28,25,-89,97,19,52,-85,97,22,78,-81,97,25,76,-78,97,29,75,-74,97,31,75,-70,97,34,75,-66,97,37,73,-63,97,39,66,-59,97,42,59,-55,97,44,51,-51,97,46,51,-47,97,48,44,-44,97,28,38,-40,97,51,40,-36,97,53,55,-32,97,54,63,-28,97,55,61,-25,97,56,63,-21,97,57,66,-17,97,58,68,-13,97,59,75,-9,97,59,83,-6,97,59,87,-2,97,60,89,2,97,60,89,6,97,59,87,9,97,59,81,13,97,59,74,17,97,58,69,21,97,57,66,25,97,56,64,28,97,55,64,32,97,54,63,36,97,53,55,40,97,51,52,44,97,50,57,47,97,48,61,51,97,46,60,55,97,44,62,59,97,42,66,63,97,39,70,66,97,37,70,70,97,34,71,74,97,31,71,78,97,29,73,81,97,25,74,85,97,22,59,89,97,28,24,93,97,28,21,97,97,28,40,100,97,28,69,-108,94,28,77,-104,94,28,68,-100,94,28,57,-97,94,28,29,-93,94,28,24,-89,94,18,54,-85,94,22,77,-81,94,25,77,-78,94,28,76,-74,94,31,76,-70,94,34,73,-66,94,36,66,-63,94,39,51,-59,94,28,39,-55,94,43,51,-51,94,46,75,-47,94,47,44,-44,94,28,36,-40,94,28,33,-36,94,52,48,-32,94,54,75,-28,94,55,65,-25,94,56,62,-21,94,57,61,-17,94,58,63,-13,94,58,73,-9,94,59,82,-6,94,59,87,-2,94,59,89,2,94,59,90,6,94,59,88,9,94,59,81,13,94,58,71,17,94,58,65,21,94,57,62,25,94,56,61,28,94,55,65,32,94,54,52,36,94,28,34,40,94,28,31,44,94,28,38,47,94,47,53,51,94,46,50,55,94,43,42,59,94,41,50,63,94,39,58,66,94,36,67,70,94,34,71,74,94,31,74,78,94,28,74,81,94,25,74,85,94,22,61,89,94,28,26,93,94,28,25,97,94,28,63,100,94,28,75,104,94,28,103,-108,90,28,79,-104,90,28,71,-100,90,28,68,-97,90,28,34,-93,90,28,25,-89,90,18,57,-85,90,21,77,-81,90,24,77,-78,90,27,78,-74,90,30,78,-70,90,33,73,-66,90,36,65,-63,90,38,52,-59,90,41,54,-55,90,43,75,-51,90,45,91,-47,90,47,65,-44,90,28,33,-40,90,28,29,-36,90,52,64,-32,90,53,101,-28,90,54,85,-25,90,55,62,-21,90,56,68,-17,90,57,67,-13,90,58,72,-9,90,58,79,-6,90,58,86,-2,90,58,89,2,90,58,89,6,90,58,85,9,90,58,78,13,90,58,70,17,90,57,71,21,90,56,66,25,90,55,71,28,90,54,89,32,90,53,70,36,90,28,34,40,90,28,26,44,90,28,36,47,90,47,80,51,90,45,82,55,90,43,48,59,90,28,39,63,90,38,53,66,90,36,66,70,90,33,73,74,90,30,76,78,90,27,75,81,90,24,75,85,90,21,61,89,90,28,27,93,90,28,28,97,90,28,67,100,90,28,76,104,90,28,99,-108,87,28,85,-104,87,28,74,-100,87,28,77,-97,87,28,41,-93,87,28,25,-89,87,17,60,-85,87,20,78,-81,87,24,78,-78,87,27,78,-74,87,30,78,-70,87,32,75,-66,87,35,70,-63,87,38,66,-59,87,40,63,-55,87,42,62,-51,87,44,72,-47,87,46,82,-44,87,48,73,-40,87,50,72,-36,87,51,84,-32,87,52,81,-28,87,54,74,-25,87,55,69,-21,87,55,69,-17,87,56,70,-13,87,57,72,-9,87,57,78,-6,87,58,84,-2,87,58,87,2,87,58,87,6,87,58,83,9,87,57,77,13,87,57,71,17,87,56,73,21,87,55,62,25,87,55,68,28,87,54,78,32,87,52,84,36,87,51,59,40,87,50,49,44,87,48,70,47,87,46,87,51,87,44,74,55,87,42,56,59,87,40,53,63,87,38,63,66,87,35,70,70,87,32,76,74,87,30,77,78,87,27,75,81,87,24,75,85,87,20,63,89,87,28,26,93,87,28,43,97,87,28,75,100,87,28,75,104,87,28,99,-108,84,28,97,-104,84,28,75,-100,84,28,78,-97,84,28,49,-93,84,28,25,-89,84,16,61,-85,84,20,78,-81,84,23,78,-78,84,26,79,-74,84,29,78,-70,84,32,77,-66,84,34,75,-63,84,37,71,-59,84,39,70,-55,84,41,69,-51,84,43,70,-47,84,45,72,-44,84,47,73,-40,84,49,73,-36,84,50,73,-32,84,52,75,-28,84,53,78,-25,84,54,81,-21,84,55,76,-17,84,55,71,-13,84,56,74,-9,84,56,79,-6,84,57,83,-2,84,57,86,2,84,57,87,6,84,57,82,9,84,56,77,13,84,56,71,17,84,55,74,21,84,55,77,25,84,54,76,28,84,53,73,32,84,52,71,36,84,50,70,40,84,49,73,44,84,47,74,47,84,45,69,51,84,43,65,55,84,41,63,59,84,39,68,63,84,37,73,66,84,34,75,70,84,32,77,74,84,29,77,78,84,26,76,81,84,23,75,85,84,20,63,89,84,28,24,93,84,28,55,97,84,28,77,100,84,28,74,-104,81,28,80,-100,81,28,80,-97,81,28,50,-93,81,28,24,-89,81,28,65,-85,81,19,78,-81,81,22,78,-78,81,25,79,-74,81,28,79,-70,81,31,78,-66,81,33,78,-63,81,36,78,-59,81,38,77,-55,81,41,78,-51,81,43,79,-47,81,45,81,-44,81,46,81,-40,81,48,78,-36,81,49,78,-32,81,51,78,-28,81,52,80,-25,81,53,78,-21,81,54,73,-17,81,55,73,-13,81,55,77,-9,81,56,81,-6,81,56,84,-2,81,56,87,2,81,56,86,6,81,56,82,9,81,56,78,13,81,55,74,17,81,55,74,21,81,54,77,25,81,53,77,28,81,52,76,32,81,51,75,36,81,49,75,40,81,48,76,44,81,46,79,47,81,45,77,51,81,43,74,55,81,41,73,59,81,38,75,63,81,36,76,66,81,33,79,70,81,31,78,74,81,28,77,78,81,25,76,81,81,22,75,85,81,19,64,89,81,28,26,93,81,28,50,97,81,28,77,100,81,28,82,-104,77,28,88,-100,77,28,79,-97,77,28,48,-93,77,28,29,-89,77,28,68,-85,77,18,78,-81,77,21,79,-78,77,24,80,-74,77,27,81,-70,77,30,80,-66,77,33,79,-63,77,35,81,-59,77,37,83,-55,77,40,84,-51,77,42,85,-47,77,44,85,-44,77,45,85,-40,77,47,82,-36,77,49,81,-32,77,50,81,-28,77,51,79,-25,77,52,77,-21,77,53,76,-17,77,54,76,-13,77,54,79,-9,77,55,82,-6,77,55,85,-2,77,55,86,2,77,55,86,6,77,55,83,9,77,55,81,13,77,54,78,17,77,54,77,21,77,53,77,25,77,52,78,28,77,51,79,32,77,50,80,36,77,49,83,40,77,47,85,44,77,45,87,47,77,44,85,51,77,42,82,55,77,40,81,59,77,37,80,63,77,35,80,66,77,33,80,70,77,30,79,74,77,27,78,78,77,24,76,81,77,21,75,85,77,18,67,89,77,28,29,93,77,28,37,97,77,28,74,100,77,28,96,-104,74,28,93,-100,74,28,77,-97,74,28,51,-93,74,28,35,-89,74,28,71,-85,74,17,79,-81,74,20,80,-78,74,23,81,-74,74,26,82,-70,74,29,82,-66,74,32,83,-63,74,34,83,-59,74,37,84,-55,74,39,86,-51,74,41,86,-47,74,43,86,-44,74,45,85,-40,74,46,83,-36,74,48,81,-32,74,49,81,-28,74,50,80,-25,74,51,80,-21,74,52,79,-17,74,53,79,-13,74,53,80,-9,74,54,82,-6,74,54,84,-2,74,54,86,2,74,54,87,6,74,54,84,9,74,54,82,13,74,53,81,17,74,53,80,21,74,52,81,25,74,51,80,28,74,50,81,32,74,49,82,36,74,48,82,40,74,46,85,44,74,45,89,47,74,43,89,51,74,41,87,55,74,39,83,59,74,37,82,63,74,34,83,66,74,32,82,70,74,29,81,74,74,26,78,78,74,23,76,81,74,20,74,85,74,17,69,89,74,28,37,93,74,28,40,97,74,28,72,-104,71,28,100,-100,71,28,78,-97,71,28,58,-93,71,28,41,-89,71,28,74,-85,71,16,78,-81,71,19,80,-78,71,22,81,-74,71,25,82,-70,71,28,83,-66,71,31,84,-63,71,33,86,-59,71,36,86,-55,71,38,85,-51,71,40,85,-47,71,42,85,-44,71,44,84,-40,71,45,83,-36,71,47,82,-32,71,48,83,-28,71,49,84,-25,71,50,81,-21,71,51,79,-17,71,52,80,-13,71,52,80,-9,71,53,80,-6,71,53,84,-2,71,53,86,2,71,53,87,6,71,53,83,9,71,53,82,13,71,52,83,17,71,52,81,21,71,51,82,25,71,50,84,28,71,49,84,32,71,48,83,36,71,47,84,40,71,45,86,44,71,44,87,47,71,42,87,51,71,40,86,55,71,38,85,59,71,36,85,63,71,33,85,66,71,31,84,70,71,28,81,74,71,25,79,78,71,22,76,81,71,19,74,85,71,16,70,89,71,28,41,93,71,28,42,97,71,28,81,-100,68,28,77,-97,68,28,67,-93,68,28,51,-89,68,28,75,-85,68,28,78,-81,68,18,80,-78,68,21,81,-74,68,24,82,-70,68,27,84,-66,68,30,84,-63,68,32,87,-59,68,34,88,-55,68,37,87,-51,68,39,86,-47,68,41,85,-44,68,42,85,-40,68,44,85,-36,68,46,85,-32,68,47,86,-28,68,48,84,-25,68,49,81,-21,68,50,80,-17,68,51,80,-13,68,51,78,-9,68,52,79,-6,68,52,84,-2,68,52,87,2,68,52,87,6,68,52,83,9,68,52,81,13,68,51,82,17,68,51,83,21,68,50,83,25,68,49,85,28,68,48,86,32,68,47,85,36,68,46,85,40,68,44,85,44,68,42,85,47,68,41,86,51,68,39,86,55,68,37,87,59,68,34,88,63,68,32,87,66,68,30,84,70,68,27,82,74,68,24,80,78,68,21,77,81,68,18,74,85,68,28,72,89,68,28,45,93,68,28,56,97,68,28,90,-100,65,28,80,-97,65,28,66,-93,65,28,58,-89,65,28,74,-85,65,28,78,-81,65,17,79,-78,65,20,81,-74,65,23,82,-70,65,26,83,-66,65,28,85,-63,65,31,87,-59,65,33,89,-55,65,36,88,-51,65,38,87,-47,65,40,86,-44,65,41,87,-40,65,43,87,-36,65,44,87,-32,65,46,87,-28,65,47,84,-25,65,48,82,-21,65,49,79,-17,65,50,76,-13,65,50,76,-9,65,51,79,-6,65,51,84,-2,65,51,86,2,65,51,85,6,65,51,83,9,65,51,81,13,65,50,81,17,65,50,83,21,65,49,83,25,65,48,85,28,65,47,87,32,65,46,87,36,65,44,87,40,65,43,86,44,65,41,87,47,65,40,87,51,65,38,88,55,65,36,90,59,65,33,89,63,65,31,86,66,65,28,84,70,65,26,82,74,65,23,80,78,65,20,77,81,65,17,75,85,65,28,72,89,65,28,53,93,65,28,59,97,65,28,96,-100,61,28,87,-97,61,28,64,-93,61,28,56,-89,61,28,71,-85,61,28,78,-81,61,16,80,-78,61,19,81,-74,61,22,82,-70,61,25,83,-66,61,27,84,-63,61,30,86,-59,61,32,86,-55,61,34,88,-51,61,36,87,-47,61,38,87,-44,61,40,88,-40,61,42,88,-36,61,43,88,-32,61,45,87,-28,61,46,86,-25,61,47,82,-21,61,48,74,-17,61,48,73,-13,61,49,75,-9,61,49,80,-6,61,50,85,-2,61,50,86,2,61,50,85,6,61,50,82,9,61,49,79,13,61,49,78,17,61,48,81,21,61,48,85,25,61,47,87,28,61,46,88,32,61,45,88,36,61,43,87,40,61,42,88,44,61,40,88,47,61,38,88,51,61,36,89,55,61,34,89,59,61,32,88,63,61,30,85,66,61,27,83,70,61,25,83,74,61,22,80,78,61,19,77,81,61,16,75,85,61,28,72,89,61,28,54,93,61,28,57,97,61,28,103,-100,58,28,87,-97,58,28,59,-93,58,28,54,-89,58,28,70,-85,58,28,78,-81,58,28,80,-78,58,18,81,-74,58,21,81,-70,58,23,83,-66,58,26,84,-63,58,29,85,-59,58,31,87,-55,58,33,88,-51,58,35,89,-47,58,37,89,-44,58,39,88,-40,58,41,89,-36,58,42,89,-32,58,43,88,-28,58,45,84,-25,58,46,74,-21,58,46,71,-17,58,47,74,-13,58,48,79,-9,58,48,82,-6,58,48,86,-2,58,49,87,2,58,49,86,6,58,48,83,9,58,48,79,13,58,48,76,17,58,47,74,21,58,46,82,25,58,46,88,28,58,45,90,32,58,43,90,36,58,42,90,40,58,41,90,44,58,39,88,47,58,37,89,51,58,35,89,55,58,33,87,59,58,31,86,63,58,29,85,66,58,26,84,70,58,23,82,74,58,21,80,78,58,18,78,81,58,28,75,85,58,28,72,89,58,28,51,93,58,28,62,-100,55,28,82,-97,55,28,63,-93,55,28,51,-89,55,28,66,-85,55,28,77,-81,55,28,80,-78,55,16,81,-74,55,19,82,-70,55,22,82,-66,55,25,84,-63,55,27,85,-59,55,30,87,-55,55,32,88,-51,55,34,90,-47,55,36,91,-44,55,38,90,-40,55,39,90,-36,55,41,89,-32,55,42,85,-28,55,43,76,-25,55,44,73,-21,55,45,76,-17,55,46,78,-13,55,46,82,-9,55,47,86,-6,55,47,88,-2,55,47,89,2,55,47,90,6,55,47,85,9,55,47,81,13,55,46,78,17,55,46,74,21,55,45,76,25,55,44,83,28,55,43,88,32,55,42,91,36,55,41,91,40,55,39,90,44,55,38,89,47,55,36,89,51,55,34,89,55,55,32,88,59,55,30,87,63,55,27,85,66,55,25,84,70,55,22,80,74,55,19,79,78,55,16,78,81,55,28,75,85,55,28,70,89,55,28,51,93,55,28,62,-100,52,28,89,-97,52,28,64,-93,52,28,46,-89,52,28,64,-85,52,28,74,-81,52,28,79,-78,52,28,81,-74,52,18,82,-70,52,21,82,-66,52,23,84,-63,52,26,85,-59,52,28,87,-55,52,30,88,-51,52,32,89,-47,52,34,91,-44,52,36,91,-40,52,38,90,-36,52,39,88,-32,52,41,79,-28,52,42,71,-25,52,43,77,-21,52,44,80,-17,52,44,81,-13,52,45,84,-9,52,46,91,-6,52,46,90,-2,52,46,91,2,52,46,93,6,52,46,90,9,52,46,83,13,52,45,81,17,52,44,81,21,52,44,77,25,52,43,78,28,52,42,84,32,52,41,89,36,52,39,92,40,52,38,92,44,52,36,91,47,52,34,89,51,52,32,89,55,52,30,88,59,52,28,86,63,52,26,84,66,52,23,83,70,52,21,80,74,52,18,78,78,52,28,76,81,52,28,73,85,52,28,66,89,52,28,48,93,52,28,63,-100,48,28,99,-97,48,28,68,-93,48,28,50,-89,48,28,61,-85,48,28,72,-81,48,28,78,-78,48,28,80,-74,48,16,81,-70,48,19,82,-66,48,22,84,-63,48,24,84,-59,48,27,87,-55,48,29,89,-51,48,31,89,-47,48,33,91,-44,48,35,92,-40,48,36,90,-36,48,38,85,-32,48,39,76,-28,48,40,72,-25,48,41,79,-21,48,42,81,-17,48,43,72,-13,48,44,75,-9,48,44,85,-6,48,44,88,-2,48,45,89,2,48,45,88,6,48,44,82,9,48,44,76,13,48,44,82,17,48,43,84,21,48,42,78,25,48,41,76,28,48,40,81,32,48,39,88,36,48,38,92,40,48,36,92,44,48,35,91,47,48,33,90,51,48,31,88,55,48,29,87,59,48,27,86,63,48,24,85,66,48,22,81,70,48,19,79,74,48,16,78,78,48,28,75,81,48,28,71,85,48,28,64,89,48,28,47,93,48,28,67,-97,45,28,94,-93,45,28,60,-89,45,28,58,-85,45,28,69,-81,45,28,76,-78,45,28,79,-74,45,28,80,-70,45,18,81,-66,45,20,83,-63,45,23,85,-59,45,25,87,-55,45,27,88,-51,45,30,89,-47,45,31,90,-44,45,33,92,-40,45,35,90,-36,45,36,84,-32,45,38,79,-28,45,39,74,-25,45,40,74,-21,45,41,66,-17,45,28,37,-13,45,28,30,-9,45,43,69,-6,45,43,85,-2,45,43,84,2,45,43,82,6,45,43,58,9,45,28,35,13,45,42,59,17,45,42,78,21,45,41,75,25,45,40,79,28,45,39,83,32,45,38,88,36,45,36,91,40,45,35,92,44,45,33,92,47,45,31,91,51,45,30,89,55,45,27,87,59,45,25,86,63,45,23,84,66,45,20,81,70,45,18,79,74,45,28,78,78,45,28,74,81,45,28,67,85,45,28,61,89,45,28,47,93,45,28,80,-93,42,28,82,-89,42,28,62,-85,42,28,69,-81,42,28,74,-78,42,28,78,-74,42,28,80,-70,42,16,80,-66,42,19,82,-63,42,21,84,-59,42,24,85,-55,42,26,87,-51,42,28,89,-47,42,30,89,-44,42,32,90,-40,42,33,90,-36,42,35,87,-32,42,36,84,-28,42,37,81,-25,42,38,73,-21,42,39,66,-17,42,40,69,-13,42,41,63,-9,42,41,67,-6,42,41,74,-2,42,41,77,2,42,41,75,6,42,41,71,9,42,41,72,13,42,41,69,17,42,40,70,21,42,39,79,25,42,38,84,28,42,37,86,32,42,36,88,36,42,35,90,40,42,33,91,44,42,32,91,47,42,30,90,51,42,28,89,55,42,26,88,59,42,24,85,63,42,21,83,66,42,19,81,70,42,16,78,74,42,28,76,78,42,28,73,81,42,28,66,85,42,28,55,89,42,28,54,93,42,28,94,-93,39,28,95,-89,39,28,65,-85,39,28,68,-81,39,28,74,-78,39,28,76,-74,39,28,78,-70,39,28,78,-66,39,17,81,-63,39,20,82,-59,39,22,84,-55,39,24,86,-51,39,26,86,-47,39,28,87,-44,39,30,88,-40,39,32,87,-36,39,33,87,-32,39,34,86,-28,39,36,85,-25,39,37,83,-21,39,38,76,-17,39,38,72,-13,39,39,77,-9,39,39,75,-6,39,40,73,-2,39,40,75,2,39,40,78,6,39,40,79,9,39,39,79,13,39,39,79,17,39,38,82,21,39,38,84,25,39,37,84,28,39,36,86,32,39,34,88,36,39,33,89,40,39,32,90,44,39,30,90,47,39,28,89,51,39,26,88,55,39,24,86,59,39,22,84,63,39,20,82,66,39,17,79,70,39,28,75,74,39,28,72,78,39,28,71,81,39,28,61,85,39,28,53,89,39,28,66,93,39,28,101,-93,35,28,99,-89,35,28,64,-85,35,28,67,-81,35,28,72,-78,35,28,75,-74,35,28,76,-70,35,28,76,-66,35,16,79,-63,35,18,81,-59,35,20,83,-55,35,23,83,-51,35,25,83,-47,35,27,84,-44,35,28,85,-40,35,30,83,-36,35,31,82,-32,35,33,82,-28,35,34,81,-25,35,35,77,-21,35,36,71,-17,35,37,65,-13,35,37,62,-9,35,38,68,-6,35,38,76,-2,35,38,76,2,35,38,72,6,35,38,65,9,35,38,56,13,35,37,73,17,35,37,79,21,35,36,77,25,35,35,78,28,35,34,82,32,35,33,84,36,35,31,86,40,35,30,87,44,35,28,88,47,35,27,87,51,35,25,85,55,35,23,84,59,35,20,83,63,35,18,80,66,35,16,77,70,35,28,75,74,35,28,71,78,35,28,66,81,35,28,57,85,35,28,52,89,35,28,79,-93,32,28,104,-89,32,28,73,-85,32,28,63,-81,32,28,71,-78,32,28,73,-74,32,28,73,-70,32,28,73,-66,32,28,76,-63,32,16,79,-59,32,19,81,-55,32,21,81,-51,32,23,82,-47,32,25,82,-44,32,27,77,-40,32,28,71,-36,32,30,69,-32,32,31,69,-28,32,32,66,-25,32,33,58,-21,32,34,55,-17,32,35,56,-13,32,36,55,-9,32,36,61,-6,32,36,71,-2,32,36,68,2,32,36,69,6,32,36,55,9,32,36,47,13,32,36,63,17,32,35,67,21,32,34,62,25,32,33,62,28,32,32,70,32,32,31,73,36,32,30,78,40,32,28,81,44,32,27,84,47,32,25,83,51,32,23,83,55,32,21,82,59,32,19,81,63,32,16,79,66,32,28,77,70,32,28,73,74,32,28,69,78,32,28,61,81,32,28,53,85,32,28,51,89,32,28,91,-89,29,28,82,-85,29,28,61,-81,29,28,69,-78,29,28,73,-74,29,28,74,-70,29,28,72,-66,29,28,73,-63,29,28,77,-59,29,17,79,-55,29,19,80,-51,29,21,79,-47,29,23,72,-44,29,25,58,-40,29,26,54,-36,29,28,58,-32,29,29,59,-28,29,30,56,-25,29,31,57,-21,29,32,59,-17,29,33,67,-13,29,34,73,-9,29,34,75,-6,29,34,73,-2,29,35,69,2,29,35,75,6,29,34,70,9,29,34,68,13,29,34,66,17,29,33,59,21,29,32,57,25,29,31,52,28,29,30,51,32,29,29,56,36,29,28,57,40,29,26,69,44,29,25,80,47,29,23,81,51,29,21,81,55,29,19,81,59,29,17,80,63,29,28,77,66,29,28,76,70,29,28,71,74,29,28,67,78,29,28,61,81,29,28,49,85,29,28,53,89,29,28,96,-89,26,28,93,-85,26,28,62,-81,26,28,67,-78,26,28,73,-74,26,28,74,-70,26,28,75,-66,26,28,75,-63,26,28,77,-59,26,28,78,-55,26,17,79,-51,26,19,71,-47,26,21,57,-44,26,23,46,-40,26,25,50,-36,26,26,51,-32,26,27,50,-28,26,29,53,-25,26,30,64,-21,26,30,64,-17,26,31,65,-13,26,32,69,-9,26,32,71,-6,26,33,76,-2,26,33,79,2,26,33,76,6,26,33,72,9,26,32,70,13,26,32,68,17,26,31,65,21,26,30,56,25,26,30,47,28,26,28,38,32,26,27,42,36,26,26,41,40,26,25,57,44,26,23,73,47,26,21,79,51,26,19,80,55,26,17,80,59,26,28,77,63,26,28,76,66,26,28,75,70,26,28,71,74,26,28,64,78,26,28,58,81,26,28,48,85,26,28,59,89,26,28,98,-89,23,28,101,-85,23,28,67,-81,23,28,60,-78,23,28,68,-74,23,28,71,-70,23,28,72,-66,23,28,72,-63,23,28,76,-59,23,28,77,-55,23,28,76,-51,23,17,68,-47,23,19,56,-44,23,21,55,-40,23,23,50,-36,23,24,45,-32,23,25,41,-28,23,27,46,-25,23,28,51,-21,23,29,52,-17,23,29,55,-13,23,30,57,-9,23,30,58,-6,23,31,63,-2,23,31,63,2,23,31,61,6,23,31,59,9,23,30,57,13,23,30,55,17,23,29,55,21,23,29,53,25,23,28,41,28,23,28,39,32,23,25,41,36,23,24,45,40,23,23,53,44,23,21,74,47,23,19,80,51,23,17,80,55,23,28,78,59,23,28,75,63,23,28,75,66,23,28,74,70,23,28,69,74,23,28,60,78,23,28,53,81,23,28,43,85,23,28,65,-85,19,28,76,-81,19,28,53,-78,19,28,61,-74,19,28,69,-70,19,28,70,-66,19,28,72,-63,19,28,72,-59,19,28,76,-55,19,28,77,-51,19,28,72,-47,19,17,66,-44,19,19,61,-40,19,21,59,-36,19,22,66,-32,19,23,63,-28,19,25,54,-25,19,26,56,-21,19,27,63,-17,19,27,69,-13,19,28,72,-9,19,28,75,-6,19,29,78,-2,19,29,77,2,19,29,75,6,19,29,73,9,19,28,71,13,19,28,68,17,19,27,63,21,19,27,58,25,19,26,65,28,19,25,72,32,19,23,60,36,19,22,55,40,19,21,67,44,19,19,79,47,19,17,80,51,19,28,79,55,19,28,77,59,19,28,76,63,19,28,75,66,19,28,73,70,19,28,66,74,19,28,54,78,19,28,40,81,19,28,42,85,19,28,82,-85,16,28,83,-81,16,28,55,-78,16,28,50,-74,16,28,63,-70,16,28,66,-66,16,28,68,-63,16,28,69,-59,16,28,73,-55,16,28,75,-51,16,28,74,-47,16,28,71,-44,16,17,70,-40,16,19,73,-36,16,20,76,-32,16,21,75,-28,16,23,71,-25,16,24,65,-21,16,25,64,-17,16,25,70,-13,16,26,80,-9,16,26,83,-6,16,27,83,-2,16,27,83,2,16,27,84,6,16,27,81,9,16,26,74,13,16,26,68,17,16,25,65,21,16,25,70,25,16,24,76,28,16,23,78,32,16,21,75,36,16,20,66,40,16,19,70,44,16,17,79,47,16,28,79,51,16,28,77,55,16,28,76,59,16,28,75,63,16,28,73,66,16,28,67,70,16,28,61,74,16,28,44,78,16,28,38,81,16,28,58,85,16,28,99,-85,13,28,86,-81,13,28,56,-78,13,28,42,-74,13,28,55,-70,13,28,66,-66,13,28,70,-63,13,28,67,-59,13,28,72,-55,13,28,74,-51,13,28,74,-47,13,28,73,-44,13,28,74,-40,13,16,77,-36,13,18,77,-32,13,19,75,-28,13,20,74,-25,13,21,75,-21,13,22,72,-17,13,23,70,-13,13,24,72,-9,13,24,74,-6,13,24,75,-2,13,25,75,2,13,25,75,6,13,24,74,9,13,24,71,13,13,24,71,17,13,23,74,21,13,22,76,25,13,21,77,28,13,20,80,32,13,19,79,36,13,18,76,40,13,16,75,44,13,28,77,47,13,28,77,51,13,28,75,55,13,28,74,59,13,28,73,63,13,28,70,66,13,28,63,70,13,28,54,74,13,28,36,78,13,28,46,81,13,28,79,-85,10,8,91,-81,10,8,56,-78,10,8,35,-74,10,8,39,-70,10,8,55,-66,10,8,65,-63,10,8,67,-59,10,8,69,-55,10,8,71,-51,10,8,71,-47,10,8,74,-44,10,8,76,-40,10,8,77,-36,10,16,76,-32,10,17,74,-28,10,18,70,-25,10,19,65,-21,10,20,66,-17,10,21,63,-13,10,22,60,-9,10,22,53,-6,10,22,50,-2,10,22,51,2,10,22,56,6,10,22,64,9,10,22,66,13,10,22,67,17,10,21,68,21,10,20,72,25,10,19,77,28,10,18,80,32,10,17,80,36,10,16,78,40,10,8,76,44,10,8,76,47,10,8,75,51,10,8,73,55,10,8,72,59,10,8,70,63,10,8,64,66,10,8,56,70,10,8,39,74,10,8,33,78,10,8,52,81,10,8,85,85,10,8,101,-85,6,8,81,-81,6,8,45,-78,6,8,30,-74,6,8,28,-70,6,8,39,-66,6,8,49,-63,6,8,58,-59,6,8,65,-55,6,8,65,-51,6,8,70,-47,6,8,75,-44,6,8,76,-40,6,8,77,-36,6,8,76,-32,6,8,74,-28,6,16,69,-25,6,17,61,-21,6,18,50,-17,6,19,47,-13,6,19,43,-9,6,8,34,-6,6,8,31,-2,6,8,36,2,6,20,46,6,6,20,54,9,6,20,56,13,6,19,64,17,6,19,71,21,6,18,75,25,6,17,77,28,6,16,78,32,6,8,78,36,6,8,77,40,6,8,74,44,6,8,71,47,6,8,71,51,6,8,70,55,6,8,66,59,6,8,63,63,6,8,55,66,6,8,42,70,6,8,28,74,6,8,33,78,6,8,50,81,6,8,87,-85,3,8,75,-81,3,8,48,-78,3,8,30,-74,3,8,27,-70,3,8,26,-66,3,8,37,-63,3,8,47,-59,3,8,57,-55,3,8,63,-51,3,8,68,-47,3,8,70,-44,3,8,75,-40,3,8,76,-36,3,8,76,-32,3,8,75,-28,3,8,75,-25,3,8,68,-21,3,16,61,-17,3,16,53,-13,3,17,41,-9,3,8,36,-6,3,8,38,-2,3,8,38,2,3,18,49,6,3,18,59,9,3,17,62,13,3,17,70,17,3,16,78,21,3,16,79,25,3,8,78,28,3,8,78,32,3,8,78,36,3,8,73,40,3,8,68,44,3,8,64,47,3,8,65,51,3,8,62,55,3,8,58,59,3,8,52,63,3,8,43,66,3,8,30,70,3,8,25,74,3,8,36,78,3,8,69,81,3,8,104,-85,0,8,78,-81,0,8,44,-78,0,8,29,-74,0,8,27,-70,0,8,25,-66,0,8,28,-63,0,8,34,-59,0,8,41,-55,0,8,47,-51,0,8,55,-47,0,8,63,-44,0,8,71,-40,0,8,73,-36,0,8,77,-32,0,8,76,-28,0,8,77,-25,0,8,78,-21,0,8,78,-17,0,8,69,-13,0,8,54,-9,0,8,52,-6,0,8,53,-2,0,16,53,2,0,16,57,6,0,8,67,9,0,8,73,13,0,8,79,17,0,8,82,21,0,8,79,25,0,8,78,28,0,8,78,32,0,8,77,36,0,8,70,40,0,8,62,44,0,8,63,47,0,8,59,51,0,8,51,55,0,8,42,59,0,8,39,63,0,8,27,66,0,8,25,70,0,8,28,74,0,8,34,78,0,8,75,-85,-3,8,76,-81,-3,8,34,-78,-3,8,36,-74,-3,8,26,-70,-3,8,25,-66,-3,8,21,-63,-3,8,24,-59,-3,8,28,-55,-3,8,32,-51,-3,8,38,-47,-3,8,49,-44,-3,8,57,-40,-3,8,65,-36,-3,8,73,-32,-3,8,72,-28,-3,8,72,-25,-3,8,74,-21,-3,8,72,-17,-3,8,65,-13,-3,8,66,-9,-3,8,67,-6,-3,8,62,-2,-3,8,60,2,-3,8,61,6,-3,8,70,9,-3,8,78,13,-3,8,79,17,-3,8,79,21,-3,8,76,25,-3,8,74,28,-3,8,74,32,-3,8,67,36,-3,8,59,40,-3,8,57,44,-3,8,53,47,-3,8,50,51,-3,8,37,55,-3,8,29,59,-3,8,22,63,-3,8,23,66,-3,8,25,70,-3,8,28,74,-3,8,38,78,-3,8,56,-85,-6,8,75,-81,-6,8,27,-78,-6,8,30,-74,-6,8,25,-70,-6,8,22,-66,-6,8,22,-63,-6,8,20,-59,-6,8,20,-55,-6,8,23,-51,-6,8,29,-47,-6,8,31,-44,-6,8,40,-40,-6,8,51,-36,-6,8,59,-32,-6,8,58,-28,-6,8,63,-25,-6,8,63,-21,-6,8,62,-17,-6,8,62,-13,-6,8,63,-9,-6,8,64,-6,-6,8,63,-2,-6,8,53,2,-6,8,57,6,-6,8,62,9,-6,8,66,13,-6,8,70,17,-6,8,68,21,-6,8,66,25,-6,8,67,28,-6,8,64,32,-6,8,51,36,-6,8,41,40,-6,8,41,44,-6,8,39,47,-6,8,38,51,-6,8,28,55,-6,8,23,59,-6,8,20,63,-6,8,24,66,-6,8,26,70,-6,8,29,74,-6,8,53,78,-6,8,34,81,-6,8,89,-89,-10,8,100,-85,-10,8,39,-81,-10,8,34,-78,-10,8,45,-74,-10,8,29,-70,-10,8,23,-66,-10,8,21,-63,-10,8,21,-59,-10,8,18,-55,-10,8,21,-51,-10,8,22,-47,-10,8,22,-44,-10,8,26,-40,-10,8,31,-36,-10,8,42,-32,-10,8,44,-28,-10,8,45,-25,-10,8,46,-21,-10,8,48,-17,-10,8,48,-13,-10,8,55,-9,-10,8,53,-6,-10,8,47,-2,-10,8,47,2,-10,8,44,6,-10,8,45,9,-10,8,53,13,-10,8,49,17,-10,8,53,21,-10,8,49,25,-10,8,46,28,-10,8,44,32,-10,8,34,36,-10,8,32,40,-10,8,27,44,-10,8,27,47,-10,8,23,51,-10,8,21,55,-10,8,21,59,-10,8,23,63,-10,8,25,66,-10,8,32,70,-10,8,30,74,-10,8,56,78,-10,8,41,81,-10,8,44,-93,-13,8,103,-89,-13,8,50,-85,-13,8,25,-81,-13,8,42,-78,-13,8,57,-74,-13,8,35,-70,-13,8,25,-66,-13,8,23,-63,-13,8,23,-59,-13,8,20,-55,-13,8,18,-51,-13,8,19,-47,-13,8,21,-44,-13,8,22,-40,-13,8,24,-36,-13,8,27,-32,-13,8,28,-28,-13,8,30,-25,-13,8,33,-21,-13,8,31,-17,-13,8,33,-13,-13,8,38,-9,-13,8,36,-6,-13,8,35,-2,-13,8,32,2,-13,8,33,6,-13,8,33,9,-13,8,33,13,-13,8,32,17,-13,8,30,21,-13,8,31,25,-13,8,30,28,-13,8,24,32,-13,8,24,36,-13,8,24,40,-13,8,22,44,-13,8,21,47,-13,8,19,51,-13,8,19,55,-13,8,21,59,-13,8,26,63,-13,8,30,66,-13,8,32,70,-13,8,35,74,-13,8,66,78,-13,8,58,81,-13,8,22,85,-13,8,57,-97,-16,8,99,-93,-16,8,46,-89,-16,8,27,-85,-16,8,25,-81,-16,8,45,-78,-16,8,71,-74,-16,8,43,-70,-16,8,27,-66,-16,8,22,-63,-16,8,22,-59,-16,8,21,-55,-16,8,19,-51,-16,8,19,-47,-16,8,22,-44,-16,8,22,-40,-16,8,23,-36,-16,8,21,-32,-16,8,22,-28,-16,8,24,-25,-16,8,24,-21,-16,8,24,-17,-16,8,24,-13,-16,8,26,-9,-16,8,27,-6,-16,8,27,-2,-16,8,24,2,-16,8,24,6,-16,8,24,9,-16,8,23,13,-16,8,24,17,-16,8,23,21,-16,8,23,25,-16,8,21,28,-16,8,21,32,-16,8,22,36,-16,8,19,40,-16,8,19,44,-16,8,18,47,-16,8,19,51,-16,8,20,55,-16,8,23,59,-16,8,27,63,-16,8,35,66,-16,8,35,70,-16,8,50,74,-16,8,88,78,-16,8,67,81,-16,8,23,85,-16,8,27,89,-16,8,54,93,-16,8,103,-100,-19,8,93,-97,-19,8,41,-93,-19,8,27,-89,-19,8,28,-85,-19,8,23,-81,-19,8,46,-78,-19,8,96,-74,-19,8,67,-70,-19,8,32,-66,-19,8,24,-63,-19,8,23,-59,-19,8,21,-55,-19,8,20,-51,-19,8,20,-47,-19,8,21,-44,-19,8,22,-40,-19,8,23,-36,-19,8,23,-32,-19,8,22,-28,-19,8,22,-25,-19,8,22,-21,-19,8,24,-17,-19,8,22,-13,-19,8,22,-9,-19,8,21,-6,-19,8,22,-2,-19,8,20,2,-19,8,22,6,-19,8,21,9,-19,8,22,13,-19,8,20,17,-19,8,22,21,-19,8,22,25,-19,8,20,28,-19,8,20,32,-19,8,20,36,-19,8,20,40,-19,8,20,44,-19,8,21,47,-19,8,22,51,-19,8,22,55,-19,8,24,59,-19,8,32,63,-19,8,37,66,-19,8,37,70,-19,8,80,74,-19,8,103,78,-19,8,70,81,-19,8,23,85,-19,8,27,89,-19,8,27,93,-19,8,43,97,-19,8,95,-108,-23,8,97,-104,-23,8,73,-100,-23,8,34,-97,-23,8,27,-93,-23,8,28,-89,-23,8,27,-85,-23,8,24,-81,-23,8,40,-78,-23,8,96,-74,-23,8,80,-70,-23,8,52,-66,-23,8,31,-63,-23,8,24,-59,-23,8,22,-55,-23,8,22,-51,-23,8,21,-47,-23,8,19,-44,-23,8,21,-40,-23,8,22,-36,-23,8,22,-32,-23,8,22,-28,-23,8,21,-25,-23,8,23,-21,-23,8,26,-17,-23,8,22,-13,-23,8,22,-9,-23,8,20,-6,-23,8,20,-2,-23,8,21,2,-23,8,23,6,-23,8,21,9,-23,8,23,13,-23,8,19,17,-23,8,20,21,-23,8,20,25,-23,8,20,28,-23,8,19,32,-23,8,20,36,-23,8,22,40,-23,8,20,44,-23,8,21,47,-23,8,22,51,-23,8,23,55,-23,8,27,59,-23,8,32,63,-23,8,36,66,-23,8,51,70,-23,8,91,78,-23,8,70,81,-23,8,23,85,-23,8,26,89,-23,8,28,93,-23,8,26,97,-23,8,35,100,-23,8,76,104,-23,8,99,-119,-26,8,102,-116,-26,8,77,-112,-26,8,49,-108,-26,8,33,-104,-26,8,27,-100,-26,8,27,-97,-26,8,28,-93,-26,8,27,-89,-26,8,26,-85,-26,8,24,-81,-26,8,31,-78,-26,8,95,-74,-26,8,103,-70,-26,8,84,-66,-26,8,38,-63,-26,8,32,-59,-26,8,26,-55,-26,8,22,-51,-26,8,22,-47,-26,8,20,-44,-26,8,20,-40,-26,8,22,-36,-26,8,23,-32,-26,8,20,-28,-26,8,23,-25,-26,8,25,-21,-26,8,24,-17,-26,8,20,-13,-26,8,21,-9,-26,8,22,-6,-26,8,21,-2,-26,8,22,2,-26,8,22,6,-26,8,22,9,-26,8,22,13,-26,8,20,17,-26,8,20,21,-26,8,19,25,-26,8,19,28,-26,8,19,32,-26,8,19,36,-26,8,23,40,-26,8,23,44,-26,8,21,47,-26,8,25,51,-26,8,26,55,-26,8,31,59,-26,8,36,63,-26,8,40,66,-26,8,77,70,-26,8,101,78,-26,8,63,81,-26,8,22,85,-26,8,25,89,-26,8,27,93,-26,8,27,97,-26,8,25,100,-26,8,26,104,-26,8,34,108,-26,8,51,112,-26,8,78,116,-26,8,102,-127,-29,8,91,-123,-29,8,59,-119,-29,8,33,-116,-29,8,21,-112,-29,8,24,-108,-29,8,28,-104,-29,8,27,-100,-29,8,27,-97,-29,8,27,-93,-29,8,27,-89,-29,8,26,-85,-29,8,25,-81,-29,8,24,-78,-29,8,86,-70,-29,8,101,-66,-29,8,72,-63,-29,8,40,-59,-29,8,29,-55,-29,8,25,-51,-29,8,24,-47,-29,8,22,-44,-29,8,21,-40,-29,8,22,-36,-29,8,20,-32,-29,8,20,-28,-29,8,23,-25,-29,8,24,-21,-29,8,21,-17,-29,8,18,-13,-29,8,21,-9,-29,8,21,-6,-29,8,21,-2,-29,8,23,2,-29,8,21,6,-29,8,22,9,-29,8,24,13,-29,8,21,17,-29,8,20,21,-29,8,18,25,-29,8,19,28,-29,8,19,32,-29,8,19,36,-29,8,22,40,-29,8,23,44,-29,8,25,47,-29,8,31,51,-29,8,33,55,-29,8,36,59,-29,8,44,63,-29,8,79,66,-29,8,100,78,-29,8,51,81,-29,8,23,85,-29,8,26,89,-29,8,25,93,-29,8,26,97,-29,8,25,100,-29,8,25,104,-29,8,26,108,-29,8,25,112,-29,8,23,116,-29,8,34,119,-29,8,59,123,-29,8,86,-138,-32,8,98,-135,-32,8,72,-131,-32,8,46,-127,-32,8,28,-123,-32,8,22,-119,-32,8,21,-116,-32,8,24,-112,-32,8,27,-108,-32,8,27,-104,-32,8,26,-100,-32,8,27,-97,-32,8,26,-93,-32,8,26,-89,-32,8,26,-85,-32,8,25,-81,-32,8,20,-78,-32,8,69,-66,-32,8,101,-63,-32,8,82,-59,-32,8,53,-55,-32,8,29,-51,-32,8,25,-47,-32,8,25,-44,-32,8,24,-40,-32,8,25,-36,-32,8,24,-32,-32,8,24,-28,-32,8,22,-25,-32,8,21,-21,-32,8,20,-17,-32,8,19,-13,-32,8,19,-9,-32,8,20,-6,-32,8,21,-2,-32,8,21,2,-32,8,21,6,-32,8,24,9,-32,8,22,13,-32,8,20,17,-32,8,18,21,-32,8,19,25,-32,8,21,28,-32,8,20,32,-32,8,20,36,-32,8,22,40,-32,8,24,44,-32,8,30,47,-32,8,38,51,-32,8,38,55,-32,8,38,59,-32,8,71,63,-32,8,104,66,-32,8,104,74,-32,8,102,78,-32,8,41,81,-32,8,24,85,-32,8,25,89,-32,8,25,93,-32,8,25,97,-32,8,25,100,-32,8,25,104,-32,8,25,108,-32,8,25,112,-32,8,25,116,-32,8,24,119,-32,8,24,123,-32,8,27,127,-32,8,40,131,-32,8,62,135,-32,8,88,-146,-35,8,83,-142,-35,8,54,-138,-35,8,34,-135,-35,8,26,-131,-35,8,25,-127,-35,8,24,-123,-35,8,23,-119,-35,8,22,-116,-35,8,26,-112,-35,8,26,-108,-35,8,26,-104,-35,8,26,-100,-35,8,27,-97,-35,8,26,-93,-35,8,26,-89,-35,8,26,-85,-35,8,25,-81,-35,8,21,-78,-35,8,49,-59,-35,8,94,-55,-35,8,47,-51,-35,8,30,-47,-35,8,30,-44,-35,8,28,-40,-35,8,28,-36,-35,8,27,-32,-35,8,24,-28,-35,8,21,-25,-35,8,22,-21,-35,8,20,-17,-35,8,20,-13,-35,8,20,-9,-35,8,20,-6,-35,8,20,-2,-35,8,21,2,-35,8,22,6,-35,8,21,9,-35,8,20,13,-35,8,20,17,-35,8,20,21,-35,8,22,25,-35,8,22,28,-35,8,23,32,-35,8,23,36,-35,8,26,40,-35,8,37,44,-35,8,43,47,-35,8,44,51,-35,8,42,55,-35,8,69,59,-35,8,99,63,-35,8,104,74,-35,8,96,78,-35,8,33,81,-35,8,24,85,-35,8,25,89,-35,8,25,93,-35,8,25,97,-35,8,25,100,-35,8,25,104,-35,8,25,108,-35,8,25,112,-35,8,25,116,-35,8,24,119,-35,8,25,123,-35,8,25,127,-35,8,25,131,-35,8,25,135,-35,8,29,138,-35,8,43,142,-35,8,69,146,-35,8,97,-157,-39,8,93,-153,-39,8,65,-150,-39,8,40,-146,-39,8,28,-142,-39,8,26,-138,-39,8,26,-135,-39,8,26,-131,-39,8,25,-127,-39,8,24,-123,-39,8,23,-119,-39,8,24,-116,-39,8,26,-112,-39,8,26,-108,-39,8,27,-104,-39,8,27,-100,-39,8,27,-97,-39,8,27,-93,-39,8,26,-89,-39,8,26,-85,-39,8,25,-81,-39,8,22,-78,-39,8,32,-74,-39,8,98,-55,-39,8,89,-51,-39,8,62,-47,-39,8,37,-44,-39,8,30,-40,-39,8,32,-36,-39,8,31,-32,-39,8,27,-28,-39,8,24,-25,-39,8,24,-21,-39,8,20,-17,-39,8,20,-13,-39,8,20,-9,-39,8,20,-6,-39,8,22,-2,-39,8,21,2,-39,8,20,6,-39,8,21,9,-39,8,21,13,-39,8,21,17,-39,8,24,21,-39,8,24,25,-39,8,23,28,-39,8,25,32,-39,8,26,36,-39,8,34,40,-39,8,47,44,-39,8,48,47,-39,8,46,51,-39,8,72,55,-39,8,103,74,-39,8,85,78,-39,8,26,81,-39,8,25,85,-39,8,25,89,-39,8,26,93,-39,8,26,97,-39,8,25,100,-39,8,25,104,-39,8,25,108,-39,8,25,112,-39,8,25,116,-39,8,25,119,-39,8,24,123,-39,8,25,127,-39,8,25,131,-39,8,25,135,-39,8,26,138,-39,8,26,142,-39,8,26,146,-39,8,33,150,-39,8,51,153,-39,8,79,157,-39,8,101,-169,-42,8,95,-165,-42,8,72,-161,-42,8,47,-157,-42,8,31,-153,-42,8,26,-150,-42,8,26,-146,-42,8,27,-142,-42,8,26,-138,-42,8,26,-135,-42,8,25,-131,-42,8,25,-127,-42,8,23,-123,-42,8,23,-119,-42,8,26,-116,-42,8,26,-112,-42,8,26,-108,-42,8,27,-104,-42,8,27,-100,-42,8,27,-97,-42,8,27,-93,-42,8,27,-89,-42,8,26,-85,-42,8,25,-81,-42,8,24,-78,-42,8,22,-74,-42,8,81,-51,-42,8,104,-47,-42,8,79,-44,-42,8,49,-40,-42,8,35,-36,-42,8,33,-32,-42,8,31,-28,-42,8,30,-25,-42,8,26,-21,-42,8,23,-17,-42,8,22,-13,-42,8,21,-9,-42,8,21,-6,-42,8,21,-2,-42,8,21,2,-42,8,21,6,-42,8,22,9,-42,8,23,13,-42,8,26,17,-42,8,24,21,-42,8,26,25,-42,8,30,28,-42,8,29,32,-42,8,35,36,-42,8,44,40,-42,8,50,44,-42,8,46,47,-42,8,75,51,-42,8,104,74,-42,8,71,78,-42,8,23,81,-42,8,25,85,-42,8,25,89,-42,8,26,93,-42,8,26,97,-42,8,25,100,-42,8,25,104,-42,8,25,108,-42,8,25,112,-42,8,25,116,-42,8,25,119,-42,8,25,123,-42,8,24,127,-42,8,25,131,-42,8,25,135,-42,8,25,138,-42,8,26,142,-42,8,26,146,-42,8,26,150,-42,8,26,153,-42,8,27,157,-42,8,36,161,-42,8,54,165,-42,8,77,169,-42,8,100,-180,-45,8,92,-176,-45,8,69,-172,-45,8,46,-169,-45,8,31,-165,-45,8,27,-161,-45,8,27,-157,-45,8,27,-153,-45,8,27,-150,-45,8,26,-146,-45,8,25,-142,-45,8,26,-138,-45,8,26,-135,-45,8,25,-131,-45,8,25,-127,-45,8,23,-123,-45,8,25,-119,-45,8,26,-116,-45,8,26,-112,-45,8,26,-108,-45,8,26,-104,-45,8,27,-100,-45,8,27,-97,-45,8,28,-93,-45,8,27,-89,-45,8,26,-85,-45,8,26,-81,-45,8,25,-78,-45,8,21,-74,-45,8,57,-47,-45,8,104,-44,-45,8,97,-40,-45,8,67,-36,-45,8,40,-32,-45,8,39,-28,-45,8,36,-25,-45,8,35,-21,-45,8,32,-17,-45,8,27,-13,-45,8,28,-9,-45,8,24,-6,-45,8,27,-2,-45,8,25,2,-45,8,25,6,-45,8,26,9,-45,8,31,13,-45,8,31,17,-45,8,29,21,-45,8,32,25,-45,8,40,28,-45,8,45,32,-45,8,43,36,-45,8,43,40,-45,8,41,44,-45,8,74,74,-45,8,57,78,-45,8,24,81,-45,8,25,85,-45,8,26,89,-45,8,26,93,-45,8,25,97,-45,8,25,100,-45,8,25,104,-45,8,25,108,-45,8,25,112,-45,8,25,116,-45,8,26,119,-45,8,25,123,-45,8,24,127,-45,8,24,131,-45,8,25,135,-45,8,25,138,-45,8,25,142,-45,8,25,146,-45,8,25,150,-45,8,26,153,-45,8,26,157,-45,8,26,161,-45,8,26,165,-45,8,27,169,-45,8,35,172,-45,8,54,176,-45,8,80,180,-45,8,97,-180,-48,8,31,-176,-48,8,27,-172,-48,8,27,-169,-48,8,28,-165,-48,8,27,-161,-48,8,26,-157,-48,8,27,-153,-48,8,26,-150,-48,8,26,-146,-48,8,25,-142,-48,8,25,-138,-48,8,25,-135,-48,8,25,-131,-48,8,24,-127,-48,8,23,-123,-48,8,26,-119,-48,8,26,-116,-48,8,26,-112,-48,8,26,-108,-48,8,26,-104,-48,8,26,-100,-48,8,26,-97,-48,8,26,-93,-48,8,26,-89,-48,8,26,-85,-48,8,26,-81,-48,8,25,-78,-48,8,23,-74,-48,8,36,-70,-48,8,101,-36,-48,8,77,-32,-48,8,46,-28,-48,8,40,-25,-48,8,45,-21,-48,8,44,-17,-48,8,43,-13,-48,8,42,-9,-48,8,39,-6,-48,8,42,-2,-48,8,37,2,-48,8,37,6,-48,8,37,9,-48,8,39,13,-48,8,39,17,-48,8,44,21,-48,8,50,25,-48,8,52,28,-48,8,53,32,-48,8,45,36,-48,8,46,40,-48,8,81,70,-48,8,101,74,-48,8,39,78,-48,8,25,81,-48,8,26,85,-48,8,26,89,-48,8,26,93,-48,8,25,97,-48,8,25,100,-48,8,25,104,-48,8,25,108,-48,8,25,112,-48,8,26,116,-48,8,26,119,-48,8,26,123,-48,8,25,127,-48,8,24,131,-48,8,25,135,-48,8,25,138,-48,8,24,142,-48,8,24,146,-48,8,25,150,-48,8,26,153,-48,8,26,157,-48,8,26,161,-48,8,27,165,-48,8,27,169,-48,8,27,172,-48,8,26,176,-48,8,28,180,-48,8,35,-180,-52,8,28,-176,-52,8,28,-172,-52,8,27,-169,-52,8,27,-165,-52,8,26,-161,-52,8,26,-157,-52,8,26,-153,-52,8,26,-150,-52,8,26,-146,-52,8,26,-142,-52,8,25,-138,-52,8,25,-135,-52,8,24,-131,-52,8,23,-127,-52,8,25,-123,-52,8,28,-119,-52,8,26,-116,-52,8,26,-112,-52,8,26,-108,-52,8,26,-104,-52,8,26,-100,-52,8,26,-97,-52,8,26,-93,-52,8,27,-89,-52,8,27,-85,-52,8,26,-81,-52,8,25,-78,-52,8,24,-74,-52,8,24,-70,-52,8,82,-32,-52,8,93,-28,-52,8,66,-25,-52,8,47,-21,-52,8,51,-17,-52,8,61,-13,-52,8,62,-9,-52,8,61,-6,-52,8,56,-2,-52,8,61,2,-52,8,55,6,-52,8,55,9,-52,8,54,13,-52,8,56,17,-52,8,60,21,-52,8,63,25,-52,8,59,28,-52,8,46,32,-52,8,53,36,-52,8,93,70,-52,8,88,74,-52,8,28,78,-52,8,26,81,-52,8,26,85,-52,8,26,89,-52,8,26,93,-52,8,26,97,-52,8,25,100,-52,8,25,104,-52,8,25,108,-52,8,25,112,-52,8,26,116,-52,8,26,119,-52,8,27,123,-52,8,26,127,-52,8,24,131,-52,8,24,135,-52,8,25,138,-52,8,25,142,-52,8,25,146,-52,8,25,150,-52,8,25,153,-52,8,26,157,-52,8,26,161,-52,8,26,165,-52,8,26,169,-52,8,26,172,-52,8,27,176,-52,8,27,180,-52,8,27,-180,-55,8,27,-176,-55,8,27,-172,-55,8,26,-169,-55,8,26,-165,-55,8,26,-161,-55,8,26,-157,-55,8,26,-153,-55,8,26,-150,-55,8,25,-146,-55,8,26,-142,-55,8,26,-138,-55,8,25,-135,-55,8,24,-131,-55,8,23,-127,-55,8,27,-123,-55,8,27,-119,-55,8,26,-116,-55,8,26,-112,-55,8,26,-108,-55,8,26,-104,-55,8,26,-100,-55,8,26,-97,-55,8,26,-93,-55,8,27,-89,-55,8,27,-85,-55,8,26,-81,-55,8,25,-78,-55,8,24,-74,-55,8,22,-70,-55,8,56,-25,-55,8,86,-21,-55,8,62,-17,-55,8,60,-13,-55,8,69,-9,-55,8,71,-6,-55,8,72,-2,-55,8,72,2,-55,8,72,6,-55,8,70,9,-55,8,67,13,-55,8,66,17,-55,8,67,21,-55,8,61,25,-55,8,51,28,-55,8,65,32,-55,8,101,70,-55,8,67,74,-55,8,24,78,-55,8,25,81,-55,8,26,85,-55,8,27,89,-55,8,26,93,-55,8,26,97,-55,8,26,100,-55,8,25,104,-55,8,26,108,-55,8,26,112,-55,8,26,116,-55,8,26,119,-55,8,26,123,-55,8,26,127,-55,8,26,131,-55,8,23,135,-55,8,24,138,-55,8,25,142,-55,8,24,146,-55,8,25,150,-55,8,25,153,-55,8,25,157,-55,8,25,161,-55,8,26,165,-55,8,26,169,-55,8,26,172,-55,8,26,176,-55,8,26,180,-55,8,27,-180,-58,8,27,-176,-58,8,27,-172,-58,8,26,-169,-58,8,26,-165,-58,8,25,-161,-58,8,26,-157,-58,8,26,-153,-58,8,26,-150,-58,8,26,-146,-58,8,25,-142,-58,8,25,-138,-58,8,25,-135,-58,8,23,-131,-58,8,25,-127,-58,8,28,-123,-58,8,27,-119,-58,8,27,-116,-58,8,26,-112,-58,8,26,-108,-58,8,26,-104,-58,8,26,-100,-58,8,26,-97,-58,8,26,-93,-58,8,26,-89,-58,8,26,-85,-58,8,26,-81,-58,8,25,-78,-58,8,25,-74,-58,8,23,-70,-58,8,37,-66,-58,8,101,-21,-58,8,101,-17,-58,8,78,-13,-58,8,65,-9,-58,8,71,-6,-58,8,74,-2,-58,8,75,2,-58,8,74,6,-58,8,73,9,-58,8,72,13,-58,8,70,17,-58,8,63,21,-58,8,55,25,-58,8,77,66,-58,8,104,70,-58,8,47,74,-58,8,24,78,-58,8,25,81,-58,8,25,85,-58,8,26,89,-58,8,26,93,-58,8,26,97,-58,8,26,100,-58,8,26,104,-58,8,26,108,-58,8,26,112,-58,8,26,116,-58,8,26,119,-58,8,26,123,-58,8,26,127,-58,8,26,131,-58,8,24,135,-58,8,24,138,-58,8,25,142,-58,8,25,146,-58,8,25,150,-58,8,25,153,-58,8,25,157,-58,8,25,161,-58,8,25,165,-58,8,25,169,-58,8,25,172,-58,8,25,176,-58,8,26,180,-58,8,27,-180,-61,8,26,-176,-61,8,26,-172,-61,8,26,-169,-61,8,26,-165,-61,8,25,-161,-61,8,26,-157,-61,8,26,-153,-61,8,26,-150,-61,8,26,-146,-61,8,26,-142,-61,8,25,-138,-61,8,24,-135,-61,8,23,-131,-61,8,27,-127,-61,8,27,-123,-61,8,27,-119,-61,8,27,-116,-61,8,27,-112,-61,8,26,-108,-61,8,26,-104,-61,8,26,-100,-61,8,26,-97,-61,8,26,-93,-61,8,27,-89,-61,8,26,-85,-61,8,25,-81,-61,8,26,-78,-61,8,26,-74,-61,8,25,-70,-61,8,26,-66,-61,8,84,-13,-61,8,95,-9,-61,8,74,-6,-61,8,69,-2,-61,8,73,2,-61,8,74,6,-61,8,74,9,-61,8,70,13,-61,8,61,17,-61,8,61,21,-61,8,90,66,-61,8,94,70,-61,8,34,74,-61,8,25,78,-61,8,26,81,-61,8,25,85,-61,8,25,89,-61,8,26,93,-61,8,26,97,-61,8,26,100,-61,8,26,104,-61,8,26,108,-61,8,26,112,-61,8,26,116,-61,8,26,119,-61,8,26,123,-61,8,26,127,-61,8,26,131,-61,8,26,135,-61,8,23,138,-61,8,24,142,-61,8,25,146,-61,8,25,150,-61,8,25,153,-61,8,25,157,-61,8,25,161,-61,8,25,165,-61,8,26,169,-61,8,26,172,-61,8,25,176,-61,8,26,180,-61,8,26,-180,-64,8,26,-176,-64,8,27,-172,-64,8,27,-169,-64,8,26,-165,-64,8,26,-161,-64,8,26,-157,-64,8,26,-153,-64,8,26,-150,-64,8,26,-146,-64,8,26,-142,-64,8,25,-138,-64,8,23,-135,-64,8,25,-131,-64,8,26,-127,-64,8,27,-123,-64,8,27,-119,-64,8,27,-116,-64,8,27,-112,-64,8,26,-108,-64,8,26,-104,-64,8,26,-100,-64,8,26,-97,-64,8,26,-93,-64,8,26,-89,-64,8,26,-85,-64,8,26,-81,-64,8,26,-78,-64,8,26,-74,-64,8,26,-70,-64,8,24,-66,-64,8,60,-6,-64,8,87,-2,-64,8,71,2,-64,8,66,6,-64,8,63,9,-64,8,61,13,-64,8,75,17,-64,8,101,66,-64,8,77,70,-64,8,26,74,-64,8,25,78,-64,8,26,81,-64,8,26,85,-64,8,25,89,-64,8,25,93,-64,8,26,97,-64,8,26,100,-64,8,26,104,-64,8,26,108,-64,8,26,112,-64,8,26,116,-64,8,26,119,-64,8,26,123,-64,8,26,127,-64,8,26,131,-64,8,26,135,-64,8,25,138,-64,8,23,142,-64,8,25,146,-64,8,25,150,-64,8,25,153,-64,8,25,157,-64,8,25,161,-64,8,25,165,-64,8,25,169,-64,8,26,172,-64,8,25,176,-64,8,26,180,-64,8,26,-180,-68,8,26,-176,-68,8,26,-172,-68,8,26,-169,-68,8,26,-165,-68,8,26,-161,-68,8,26,-157,-68,8,26,-153,-68,8,26,-150,-68,8,26,-146,-68,8,26,-142,-68,8,24,-138,-68,8,23,-135,-68,8,26,-131,-68,8,26,-127,-68,8,26,-123,-68,8,27,-119,-68,8,27,-116,-68,8,27,-112,-68,8,27,-108,-68,8,26,-104,-68,8,26,-100,-68,8,27,-97,-68,8,26,-93,-68,8,26,-89,-68,8,27,-85,-68,8,26,-81,-68,8,26,-78,-68,8,26,-74,-68,8,26,-70,-68,8,25,-66,-68,8,39,-63,-68,8,100,-6,-68,8,103,-2,-68,8,101,2,-68,8,92,6,-68,8,88,9,-68,8,93,66,-68,8,61,70,-68,8,25,74,-68,8,26,78,-68,8,25,81,-68,8,26,85,-68,8,26,89,-68,8,25,93,-68,8,25,97,-68,8,26,100,-68,8,26,104,-68,8,25,108,-68,8,26,112,-68,8,26,116,-68,8,26,119,-68,8,26,123,-68,8,26,127,-68,8,26,131,-68,8,26,135,-68,8,26,138,-68,8,24,142,-68,8,24,146,-68,8,25,150,-68,8,25,153,-68,8,25,157,-68,8,25,161,-68,8,25,165,-68,8,25,169,-68,8,25,172,-68,8,25,176,-68,8,26,180,-68,8,26,-180,-71,8,26,-176,-71,8,26,-172,-71,8,26,-169,-71,8,26,-165,-71,8,26,-161,-71,8,26,-157,-71,8,26,-153,-71,8,25,-150,-71,8,25,-146,-71,8,25,-142,-71,8,23,-138,-71,8,26,-135,-71,8,27,-131,-71,8,27,-127,-71,8,27,-123,-71,8,27,-119,-71,8,26,-116,-71,8,26,-112,-71,8,26,-108,-71,8,26,-104,-71,8,26,-100,-71,8,26,-97,-71,8,26,-93,-71,8,26,-89,-71,8,26,-85,-71,8,26,-81,-71,8,26,-78,-71,8,26,-74,-71,8,26,-70,-71,8,25,-66,-71,8,30,-63,-71,8,87,-13,-71,8,95,-9,-71,8,61,-6,-71,8,50,-2,-71,8,64,2,-71,8,65,6,-71,8,63,9,-71,8,56,13,-71,8,50,17,-71,8,81,63,-71,8,100,66,-71,8,46,70,-71,8,24,74,-71,8,25,78,-71,8,25,81,-71,8,25,85,-71,8,26,89,-71,8,26,93,-71,8,25,97,-71,8,25,100,-71,8,25,104,-71,8,26,108,-71,8,25,112,-71,8,25,116,-71,8,25,119,-71,8,26,123,-71,8,26,127,-71,8,26,131,-71,8,26,135,-71,8,26,138,-71,8,26,142,-71,8,23,146,-71,8,25,150,-71,8,25,153,-71,8,25,157,-71,8,25,161,-71,8,26,165,-71,8,25,169,-71,8,26,172,-71,8,25,176,-71,8,25,180,-71,8,26,-180,-74,8,26,-176,-74,8,26,-172,-74,8,26,-169,-74,8,26,-165,-74,8,26,-161,-74,8,26,-157,-74,8,26,-153,-74,8,26,-150,-74,8,25,-146,-74,8,25,-142,-74,8,23,-138,-74,8,22,-135,-74,8,23,-131,-74,8,25,-127,-74,8,27,-123,-74,8,28,-119,-74,8,27,-116,-74,8,26,-112,-74,8,27,-108,-74,8,26,-104,-74,8,26,-100,-74,8,26,-97,-74,8,26,-93,-74,8,26,-89,-74,8,26,-85,-74,8,26,-81,-74,8,26,-78,-74,8,26,-74,-74,8,26,-70,-74,8,26,-66,-74,8,25,-63,-74,8,72,-17,-74,8,74,-13,-74,8,35,-9,-74,8,29,-6,-74,8,31,-2,-74,8,31,2,-74,8,30,6,-74,8,30,9,-74,8,30,13,-74,8,30,17,-74,8,29,21,-74,8,50,25,-74,8,94,63,-74,8,92,66,-74,8,36,70,-74,8,25,74,-74,8,26,78,-74,8,26,81,-74,8,26,85,-74,8,26,89,-74,8,26,93,-74,8,26,97,-74,8,26,100,-74,8,25,104,-74,8,25,108,-74,8,26,112,-74,8,25,116,-74,8,25,119,-74,8,26,123,-74,8,26,127,-74,8,26,131,-74,8,26,135,-74,8,24,138,-74,8,22,142,-74,8,23,146,-74,8,25,150,-74,8,25,153,-74,8,25,157,-74,8,25,161,-74,8,25,165,-74,8,25,169,-74,8,25,172,-74,8,26,176,-74,8,26,180,-74,8,26,-180,-77,8,26,-176,-77,8,26,-172,-77,8,26,-169,-77,8,26,-165,-77,8,26,-161,-77,8,26,-157,-77,8,26,-153,-77,8,26,-150,-77,8,25,-146,-77,8,25,-142,-77,8,24,-138,-77,8,22,-135,-77,8,21,-131,-77,8,20,-127,-77,8,20,-123,-77,8,22,-119,-77,8,24,-116,-77,8,26,-112,-77,8,26,-108,-77,8,26,-104,-77,8,26,-100,-77,8,26,-97,-77,8,26,-93,-77,8,26,-89,-77,8,26,-85,-77,8,26,-81,-77,8,26,-78,-77,8,26,-74,-77,8,26,-70,-77,8,26,-66,-77,8,24,-63,-77,8,55,-59,-77,8,104,-21,-77,8,57,-17,-77,8,28,-13,-77,8,31,-9,-77,8,32,-6,-77,8,32,-2,-77,8,30,2,-77,8,30,6,-77,8,30,9,-77,8,31,13,-77,8,31,17,-77,8,31,21,-77,8,29,25,-77,8,31,28,-77,8,72,63,-77,8,81,66,-77,8,29,70,-77,8,25,74,-77,8,26,78,-77,8,26,81,-77,8,26,85,-77,8,26,89,-77,8,26,93,-77,8,26,97,-77,8,26,100,-77,8,26,104,-77,8,25,108,-77,8,25,112,-77,8,26,116,-77,8,26,119,-77,8,26,123,-77,8,25,127,-77,8,22,131,-77,8,21,135,-77,8,21,138,-77,8,22,142,-77,8,25,146,-77,8,25,150,-77,8,25,153,-77,8,25,157,-77,8,25,161,-77,8,25,165,-77,8,25,169,-77,8,25,172,-77,8,25,176,-77,8,25,180,-77,8,25,-180,-81,8,26,-176,-81,8,26,-172,-81,8,27,-169,-81,8,26,-165,-81,8,26,-161,-81,8,26,-157,-81,8,26,-153,-81,8,25,-150,-81,8,25,-146,-81,8,26,-142,-81,8,25,-138,-81,8,25,-135,-81,8,24,-131,-81,8,23,-127,-81,8,23,-123,-81,8,20,-119,-81,8,19,-116,-81,8,23,-112,-81,8,26,-108,-81,8,26,-104,-81,8,26,-100,-81,8,26,-97,-81,8,26,-93,-81,8,26,-89,-81,8,26,-85,-81,8,26,-81,-81,8,26,-78,-81,8,26,-74,-81,8,26,-70,-81,8,26,-66,-81,8,25,-63,-81,8,41,-59,-81,8,97,-28,-81,8,99,-25,-81,8,43,-21,-81,8,24,-17,-81,8,29,-13,-81,8,31,-9,-81,8,31,-6,-81,8,31,-2,-81,8,31,2,-81,8,30,6,-81,8,30,9,-81,8,31,13,-81,8,31,17,-81,8,31,21,-81,8,29,25,-81,8,25,28,-81,8,20,32,-81,8,56,63,-81,8,68,66,-81,8,25,70,-81,8,26,74,-81,8,26,78,-81,8,26,81,-81,8,26,85,-81,8,26,89,-81,8,26,93,-81,8,25,97,-81,8,25,100,-81,8,26,104,-81,8,25,108,-81,8,25,112,-81,8,25,116,-81,8,24,119,-81,8,22,123,-81,8,21,127,-81,8,21,131,-81,8,23,135,-81,8,24,138,-81,8,25,142,-81,8,25,146,-81,8,25,150,-81,8,25,153,-81,8,25,157,-81,8,25,161,-81,8,25,165,-81,8,25,169,-81,8,25,172,-81,8,25,176,-81,8,25,180,-81,8,25,-180,-84,8,26,-176,-84,8,26,-172,-84,8,26,-169,-84,8,26,-165,-84,8,26,-161,-84,8,26,-157,-84,8,26,-153,-84,8,25,-150,-84,8,25,-146,-84,8,26,-142,-84,8,25,-138,-84,8,25,-135,-84,8,25,-131,-84,8,24,-127,-84,8,24,-123,-84,8,23,-119,-84,8,25,-116,-84,8,26,-112,-84,8,26,-108,-84,8,26,-104,-84,8,26,-100,-84,8,26,-97,-84,8,26,-93,-84,8,26,-89,-84,8,26,-85,-84,8,26,-81,-84,8,26,-78,-84,8,26,-74,-84,8,27,-70,-84,8,26,-66,-84,8,26,-63,-84,8,31,-59,-84,8,86,-32,-84,8,104,-28,-84,8,59,-25,-84,8,20,-21,-84,8,24,-17,-84,8,26,-13,-84,8,29,-9,-84,8,31,-6,-84,8,31,-2,-84,8,32,2,-84,8,31,6,-84,8,32,9,-84,8,32,13,-84,8,31,17,-84,8,29,21,-84,8,26,25,-84,8,24,28,-84,8,22,32,-84,8,37,36,-84,8,72,59,-84,8,104,63,-84,8,54,66,-84,8,25,70,-84,8,26,74,-84,8,26,78,-84,8,26,81,-84,8,26,85,-84,8,26,89,-84,8,26,93,-84,8,26,97,-84,8,26,100,-84,8,26,104,-84,8,26,108,-84,8,26,112,-84,8,26,116,-84,8,25,119,-84,8,23,123,-84,8,23,127,-84,8,25,131,-84,8,25,135,-84,8,25,138,-84,8,25,142,-84,8,25,146,-84,8,25,150,-84,8,25,153,-84,8,25,157,-84,8,25,161,-84,8,25,165,-84,8,25,169,-84,8,25,172,-84,8,25,176,-84,8,25,180,-84,8,25,-180,-87,8,26,-176,-87,8,26,-172,-87,8,26,-169,-87,8,26,-165,-87,8,26,-161,-87,8,26,-157,-87,8,26,-153,-87,8,26,-150,-87,8,26,-146,-87,8,26,-142,-87,8,26,-138,-87,8,25,-135,-87,8,24,-131,-87,8,24,-127,-87,8,25,-123,-87,8,26,-119,-87,8,26,-116,-87,8,26,-112,-87,8,26,-108,-87,8,26,-104,-87,8,26,-100,-87,8,26,-97,-87,8,26,-93,-87,8,26,-89,-87,8,26,-85,-87,8,26,-81,-87,8,27,-78,-87,8,27,-74,-87,8,26,-70,-87,8,26,-66,-87,8,26,-63,-87,8,26,-59,-87,8,72,-36,-87,8,104,-32,-87,8,78,-28,-87,8,64,-25,-87,8,42,-21,-87,8,22,-17,-87,8,24,-13,-87,8,26,-9,-87,8,29,-6,-87,8,32,-2,-87,8,32,2,-87,8,33,6,-87,8,33,9,-87,8,33,13,-87,8,29,17,-87,8,26,21,-87,8,24,25,-87,8,21,28,-87,8,48,32,-87,8,72,36,-87,8,72,40,-87,8,83,44,-87,8,104,59,-87,8,97,63,-87,8,41,66,-87,8,25,70,-87,8,26,74,-87,8,26,78,-87,8,26,81,-87,8,26,85,-87,8,26,89,-87,8,26,93,-87,8,26,97,-87,8,26,100,-87,8,26,104,-87,8,25,108,-87,8,26,112,-87,8,26,116,-87,8,26,119,-87,8,26,123,-87,8,25,127,-87,8,24,131,-87,8,25,135,-87,8,25,138,-87,8,25,142,-87,8,25,146,-87,8,25,150,-87,8,26,153,-87,8,25,157,-87,8,25,161,-87,8,25,165,-87,8,25,169,-87,8,25,172,-87,8,25,176,-87,8,25,180,-87,8,25,-180,-90,8,26,-176,-90,8,26,-172,-90,8,26,-169,-90,8,26,-165,-90,8,26,-161,-90,8,26,-157,-90,8,26,-153,-90,8,26,-150,-90,8,26,-146,-90,8,26,-142,-90,8,25,-138,-90,8,24,-135,-90,8,25,-131,-90,8,26,-127,-90,8,26,-123,-90,8,26,-119,-90,8,26,-116,-90,8,26,-112,-90,8,26,-108,-90,8,26,-104,-90,8,26,-100,-90,8,26,-97,-90,8,26,-93,-90,8,26,-89,-90,8,27,-85,-90,8,26,-81,-90,8,26,-78,-90,8,27,-74,-90,8,26,-70,-90,8,26,-66,-90,8,26,-63,-90,8,24,-59,-90,8,56,-55,-90,8,103,-36,-90,8,87,-32,-90,8,80,-28,-90,8,82,-25,-90,8,80,-21,-90,8,51,-17,-90,8,23,-13,-90,8,24,-9,-90,8,27,-6,-90,8,30,-2,-90,8,33,2,-90,8,33,6,-90,8,34,9,-90,8,33,13,-90,8,27,17,-90,8,24,21,-90,8,21,25,-90,8,44,28,-90,8,94,32,-90,8,96,36,-90,8,88,40,-90,8,83,44,-90,8,88,47,-90,8,103,59,-90,8,88,63,-90,8,31,66,-90,8,26,70,-90,8,26,74,-90,8,26,78,-90,8,26,81,-90,8,26,85,-90,8,26,89,-90,8,26,93,-90,8,26,97,-90,8,26,100,-90,8,26,104,-90,8,26,108,-90,8,26,112,-90,8,26,116,-90,8,26,119,-90,8,26,123,-90,8,26,127,-90,8,26,131,-90,8,25,135,-90,8,24,138,-90,8,25,142,-90,8,25,146,-90,8,25,150,-90,8,25,153,-90,8,25,157,-90,8,25,161,-90,8,25,165,-90,8,25,169,-90,8,25,172,-90,8,25,176,-90,8,25,180,-90,8,25,-180,-93,8,26,-176,-93,8,26,-172,-93,8,26,-169,-93,8,25,-165,-93,8,26,-161,-93,8,26,-157,-93,8,26,-153,-93,8,26,-150,-93,8,25,-146,-93,8,24,-142,-93,8,24,-138,-93,8,26,-135,-93,8,26,-131,-93,8,26,-127,-93,8,26,-123,-93,8,26,-119,-93,8,26,-116,-93,8,26,-112,-93,8,26,-108,-93,8,26,-104,-93,8,26,-100,-93,8,26,-97,-93,8,26,-93,-93,8,26,-89,-93,8,27,-85,-93,8,27,-81,-93,8,26,-78,-93,8,27,-74,-93,8,27,-70,-93,8,27,-66,-93,8,26,-63,-93,8,25,-59,-93,8,44,-55,-93,8,99,-40,-93,8,94,-36,-93,8,90,-32,-93,8,93,-28,-93,8,100,-25,-93,8,99,-21,-93,8,90,-17,-93,8,57,-13,-93,8,24,-9,-93,8,25,-6,-93,8,28,-2,-93,8,33,2,-93,8,33,6,-93,8,34,9,-93,8,31,13,-93,8,25,17,-93,8,22,21,-93,8,30,25,-93,8,88,32,-93,8,104,36,-93,8,100,40,-93,8,98,44,-93,8,96,47,-93,8,91,51,-93,8,102,59,-93,8,73,63,-93,8,25,66,-93,8,26,70,-93,8,26,74,-93,8,26,78,-93,8,26,81,-93,8,26,85,-93,8,26,89,-93,8,26,93,-93,8,26,97,-93,8,26,100,-93,8,26,104,-93,8,26,108,-93,8,26,112,-93,8,26,116,-93,8,26,119,-93,8,26,123,-93,8,26,127,-93,8,26,131,-93,8,25,135,-93,8,25,138,-93,8,24,142,-93,8,25,146,-93,8,25,150,-93,8,25,153,-93,8,25,157,-93,8,25,161,-93,8,25,165,-93,8,26,169,-93,8,26,172,-93,8,25,176,-93,8,26,180,-93,8,26,-180,-97,8,26,-176,-97,8,26,-172,-97,8,26,-169,-97,8,26,-165,-97,8,26,-161,-97,8,26,-157,-97,8,26,-153,-97,8,26,-150,-97,8,25,-146,-97,8,22,-142,-97,8,25,-138,-97,8,26,-135,-97,8,26,-131,-97,8,26,-127,-97,8,26,-123,-97,8,26,-119,-97,8,26,-116,-97,8,26,-112,-97,8,26,-108,-97,8,26,-104,-97,8,26,-100,-97,8,26,-97,-97,8,26,-93,-97,8,26,-89,-97,8,26,-85,-97,8,26,-81,-97,8,26,-78,-97,8,27,-74,-97,8,27,-70,-97,8,26,-66,-97,8,26,-63,-97,8,25,-59,-97,8,33,-55,-97,8,93,-47,-97,8,103,-44,-97,8,99,-40,-97,8,100,-36,-97,8,99,-32,-97,8,101,-25,-97,8,103,-21,-97,8,100,-17,-97,8,95,-13,-97,8,45,-9,-97,8,23,-6,-97,8,27,-2,-97,8,32,2,-97,8,34,6,-97,8,35,9,-97,8,30,13,-97,8,24,17,-97,8,23,21,-97,8,68,25,-97,8,104,32,-97,8,104,36,-97,8,103,47,-97,8,102,51,-97,8,97,55,-97,8,101,59,-97,8,60,63,-97,8,24,66,-97,8,26,70,-97,8,26,74,-97,8,26,78,-97,8,26,81,-97,8,26,85,-97,8,26,89,-97,8,26,93,-97,8,26,97,-97,8,26,100,-97,8,26,104,-97,8,26,108,-97,8,26,112,-97,8,26,116,-97,8,26,119,-97,8,26,123,-97,8,26,127,-97,8,26,131,-97,8,25,135,-97,8,25,138,-97,8,25,142,-97,8,25,146,-97,8,24,150,-97,8,24,153,-97,8,25,157,-97,8,25,161,-97,8,25,165,-97,8,26,169,-97,8,26,172,-97,8,26,176,-97,8,26,180,-97,8,26,-180,-100,8,26,-176,-100,8,26,-172,-100,8,26,-169,-100,8,26,-165,-100,8,26,-161,-100,8,26,-157,-100,8,26,-153,-100,8,25,-150,-100,8,25,-146,-100,8,22,-142,-100,8,23,-138,-100,8,27,-135,-100,8,26,-131,-100,8,26,-127,-100,8,27,-123,-100,8,26,-119,-100,8,26,-116,-100,8,26,-112,-100,8,26,-108,-100,8,26,-104,-100,8,26,-100,-100,8,26,-97,-100,8,26,-93,-100,8,26,-89,-100,8,26,-85,-100,8,26,-81,-100,8,26,-78,-100,8,27,-74,-100,8,27,-70,-100,8,26,-66,-100,8,26,-63,-100,8,26,-59,-100,8,25,-55,-100,8,81,-51,-100,8,103,-47,-100,8,98,-36,-100,8,103,-32,-100,8,102,-28,-100,8,103,-17,-100,8,103,-13,-100,8,77,-9,-100,8,26,-6,-100,8,25,-2,-100,8,31,2,-100,8,34,6,-100,8,34,9,-100,8,29,13,-100,8,22,17,-100,8,46,21,-100,8,98,25,-100,8,102,28,-100,8,103,32,-100,8,103,36,-100,8,104,51,-100,8,103,55,-100,8,94,59,-100,8,48,63,-100,8,25,66,-100,8,27,70,-100,8,26,74,-100,8,26,78,-100,8,26,81,-100,8,26,85,-100,8,26,89,-100,8,26,93,-100,8,25,97,-100,8,26,100,-100,8,26,104,-100,8,26,108,-100,8,26,112,-100,8,26,116,-100,8,26,119,-100,8,26,123,-100,8,26,127,-100,8,26,131,-100,8,26,135,-100,8,26,138,-100,8,25,142,-100,8,25,146,-100,8,23,150,-100,8,24,153,-100,8,25,157,-100,8,25,161,-100,8,25,165,-100,8,25,169,-100,8,25,172,-100,8,26,176,-100,8,26,180,-100,8,26,-180,-103,8,26,-176,-103,8,26,-172,-103,8,26,-169,-103,8,25,-165,-103,8,26,-161,-103,8,26,-157,-103,8,26,-153,-103,8,26,-150,-103,8,25,-146,-103,8,23,-142,-103,8,22,-138,-103,8,26,-135,-103,8,27,-131,-103,8,27,-127,-103,8,27,-123,-103,8,26,-119,-103,8,26,-116,-103,8,26,-112,-103,8,26,-108,-103,8,26,-104,-103,8,26,-100,-103,8,26,-97,-103,8,26,-93,-103,8,26,-89,-103,8,26,-85,-103,8,26,-81,-103,8,26,-78,-103,8,27,-74,-103,8,26,-70,-103,8,26,-66,-103,8,26,-63,-103,8,26,-59,-103,8,24,-55,-103,8,67,-51,-103,8,101,-47,-103,8,104,-32,-103,8,104,-28,-103,8,103,-25,-103,8,104,-17,-103,8,102,-13,-103,8,93,-9,-103,8,42,-6,-103,8,24,-2,-103,8,28,2,-103,8,29,6,-103,8,28,9,-103,8,26,13,-103,8,24,17,-103,8,76,21,-103,8,101,25,-103,8,101,28,-103,8,102,32,-103,8,104,51,-103,8,102,55,-103,8,91,59,-103,8,37,63,-103,8,25,66,-103,8,26,70,-103,8,26,74,-103,8,26,78,-103,8,26,81,-103,8,26,85,-103,8,26,89,-103,8,26,93,-103,8,25,97,-103,8,26,100,-103,8,25,104,-103,8,26,108,-103,8,26,112,-103,8,26,116,-103,8,26,119,-103,8,26,123,-103,8,26,127,-103,8,26,131,-103,8,26,135,-103,8,26,138,-103,8,26,142,-103,8,25,146,-103,8,22,150,-103,8,24,153,-103,8,25,157,-103,8,25,161,-103,8,25,165,-103,8,25,169,-103,8,25,172,-103,8,25,176,-103,8,25,180,-103,8,25,-180,-106,8,26,-176,-106,8,26,-172,-106,8,26,-169,-106,8,26,-165,-106,8,26,-161,-106,8,26,-157,-106,8,26,-153,-106,8,26,-150,-106,8,26,-146,-106,8,24,-142,-106,8,22,-138,-106,8,24,-135,-106,8,27,-131,-106,8,27,-127,-106,8,26,-123,-106,8,26,-119,-106,8,27,-116,-106,8,26,-112,-106,8,26,-108,-106,8,26,-104,-106,8,26,-100,-106,8,25,-97,-106,8,26,-93,-106,8,26,-89,-106,8,26,-85,-106,8,26,-81,-106,8,26,-78,-106,8,26,-74,-106,8,26,-70,-106,8,26,-66,-106,8,26,-63,-106,8,26,-59,-106,8,24,-55,-106,8,52,-51,-106,8,103,-28,-106,8,104,-17,-106,8,102,-13,-106,8,97,-9,-106,8,45,-6,-106,8,24,-2,-106,8,30,2,-106,8,32,6,-106,8,32,9,-106,8,28,13,-106,8,24,17,-106,8,75,21,-106,8,102,25,-106,8,102,28,-106,8,104,51,-106,8,101,55,-106,8,82,59,-106,8,29,63,-106,8,26,66,-106,8,26,70,-106,8,26,74,-106,8,26,78,-106,8,26,81,-106,8,26,85,-106,8,26,89,-106,8,26,93,-106,8,26,97,-106,8,26,100,-106,8,26,104,-106,8,26,108,-106,8,26,112,-106,8,26,116,-106,8,26,119,-106,8,26,123,-106,8,26,127,-106,8,25,131,-106,8,25,135,-106,8,26,138,-106,8,25,142,-106,8,23,146,-106,8,22,150,-106,8,25,153,-106,8,25,157,-106,8,25,161,-106,8,25,165,-106,8,25,169,-106,8,26,172,-106,8,25,176,-106,8,25,180,-106,8,25,-180,-110,8,26,-176,-110,8,26,-172,-110,8,26,-169,-110,8,26,-165,-110,8,26,-161,-110,8,26,-157,-110,8,26,-153,-110,8,26,-150,-110,8,26,-146,-110,8,25,-142,-110,8,23,-138,-110,8,22,-135,-110,8,26,-131,-110,8,26,-127,-110,8,26,-123,-110,8,26,-119,-110,8,26,-116,-110,8,26,-112,-110,8,26,-108,-110,8,26,-104,-110,8,26,-100,-110,8,26,-97,-110,8,26,-93,-110,8,27,-89,-110,8,26,-85,-110,8,26,-81,-110,8,26,-78,-110,8,26,-74,-110,8,26,-70,-110,8,26,-66,-110,8,26,-63,-110,8,26,-59,-110,8,25,-55,-110,8,39,-51,-110,8,99,-21,-110,8,104,-17,-110,8,104,-13,-110,8,78,-9,-110,8,28,-6,-110,8,25,-2,-110,8,31,2,-110,8,35,6,-110,8,35,9,-110,8,28,13,-110,8,23,17,-110,8,42,21,-110,8,99,25,-110,8,104,51,-110,8,101,55,-110,8,70,59,-110,8,25,63,-110,8,27,66,-110,8,26,70,-110,8,26,74,-110,8,26,78,-110,8,26,81,-110,8,26,85,-110,8,26,89,-110,8,26,93,-110,8,26,97,-110,8,26,100,-110,8,26,104,-110,8,26,108,-110,8,26,112,-110,8,26,116,-110,8,26,119,-110,8,26,123,-110,8,25,127,-110,8,26,131,-110,8,25,135,-110,8,25,138,-110,8,25,142,-110,8,22,146,-110,8,24,150,-110,8,25,153,-110,8,25,157,-110,8,25,161,-110,8,25,165,-110,8,25,169,-110,8,25,172,-110,8,25,176,-110,8,25,180,-110,8,25,-180,-113,8,26,-176,-113,8,26,-172,-113,8,26,-169,-113,8,26,-165,-113,8,26,-161,-113,8,26,-157,-113,8,26,-153,-113,8,26,-150,-113,8,26,-146,-113,8,26,-142,-113,8,24,-138,-113,8,21,-135,-113,8,25,-131,-113,8,27,-127,-113,8,26,-123,-113,8,26,-119,-113,8,26,-116,-113,8,26,-112,-113,8,26,-108,-113,8,26,-104,-113,8,26,-100,-113,8,26,-97,-113,8,26,-93,-113,8,26,-89,-113,8,26,-85,-113,8,27,-81,-113,8,27,-78,-113,8,27,-74,-113,8,26,-70,-113,8,26,-66,-113,8,26,-63,-113,8,26,-59,-113,8,26,-55,-113,8,29,-51,-113,8,88,-21,-113,8,103,-17,-113,8,100,-13,-113,8,44,-9,-113,8,24,-6,-113,8,26,-2,-113,8,31,2,-113,8,34,6,-113,8,34,9,-113,8,29,13,-113,8,25,17,-113,8,22,21,-113,8,67,51,-113,8,100,55,-113,8,54,59,-113,8,25,63,-113,8,27,66,-113,8,26,70,-113,8,26,74,-113,8,26,78,-113,8,26,81,-113,8,26,85,-113,8,26,89,-113,8,26,93,-113,8,26,97,-113,8,26,100,-113,8,25,104,-113,8,26,108,-113,8,26,112,-113,8,26,116,-113,8,26,119,-113,8,26,123,-113,8,25,127,-113,8,25,131,-113,8,26,135,-113,8,25,138,-113,8,25,142,-113,8,22,146,-113,8,25,150,-113,8,25,153,-113,8,25,157,-113,8,26,161,-113,8,25,165,-113,8,25,169,-113,8,25,172,-113,8,25,176,-113,8,25,180,-113,8,25,-180,-116,8,26,-176,-116,8,26,-172,-116,8,26,-169,-116,8,26,-165,-116,8,26,-161,-116,8,26,-157,-116,8,26,-153,-116,8,26,-150,-116,8,26,-146,-116,8,26,-142,-116,8,25,-138,-116,8,22,-135,-116,8,23,-131,-116,8,26,-127,-116,8,26,-123,-116,8,26,-119,-116,8,26,-116,-116,8,26,-112,-116,8,26,-108,-116,8,26,-104,-116,8,26,-100,-116,8,26,-97,-116,8,26,-93,-116,8,26,-89,-116,8,26,-85,-116,8,27,-81,-116,8,26,-78,-116,8,26,-74,-116,8,26,-70,-116,8,27,-66,-116,8,27,-63,-116,8,26,-59,-116,8,26,-55,-116,8,24,-51,-116,8,73,-21,-116,8,103,-17,-116,8,78,-13,-116,8,26,-9,-116,8,24,-6,-116,8,26,-2,-116,8,30,2,-116,8,34,6,-116,8,35,9,-116,8,28,13,-116,8,24,17,-116,8,23,21,-116,8,35,25,-116,8,98,51,-116,8,95,55,-116,8,39,59,-116,8,26,63,-116,8,26,66,-116,8,26,70,-116,8,26,74,-116,8,26,78,-116,8,26,81,-116,8,26,85,-116,8,26,89,-116,8,25,93,-116,8,26,97,-116,8,26,100,-116,8,26,104,-116,8,26,108,-116,8,26,112,-116,8,26,116,-116,8,26,119,-116,8,26,123,-116,8,26,127,-116,8,25,131,-116,8,26,135,-116,8,26,138,-116,8,23,142,-116,8,23,146,-116,8,25,150,-116,8,25,153,-116,8,25,157,-116,8,25,161,-116,8,25,165,-116,8,25,169,-116,8,25,172,-116,8,25,176,-116,8,26,180,-116,8,25,-180,-119,8,26,-176,-119,8,26,-172,-119,8,26,-169,-119,8,26,-165,-119,8,26,-161,-119,8,26,-157,-119,8,25,-153,-119,8,25,-150,-119,8,26,-146,-119,8,25,-142,-119,8,25,-138,-119,8,23,-135,-119,8,22,-131,-119,8,26,-127,-119,8,26,-123,-119,8,26,-119,-119,8,26,-116,-119,8,26,-112,-119,8,26,-108,-119,8,26,-104,-119,8,26,-100,-119,8,26,-97,-119,8,26,-93,-119,8,26,-89,-119,8,26,-85,-119,8,26,-81,-119,8,27,-78,-119,8,26,-74,-119,8,26,-70,-119,8,27,-66,-119,8,26,-63,-119,8,26,-59,-119,8,26,-55,-119,8,23,-51,-119,8,56,-21,-119,8,98,-17,-119,8,46,-13,-119,8,24,-9,-119,8,25,-6,-119,8,26,-2,-119,8,30,2,-119,8,34,6,-119,8,34,9,-119,8,28,13,-119,8,24,17,-119,8,24,21,-119,8,25,25,-119,8,71,51,-119,8,85,55,-119,8,29,59,-119,8,26,63,-119,8,27,66,-119,8,27,70,-119,8,26,74,-119,8,26,78,-119,8,26,81,-119,8,26,85,-119,8,26,89,-119,8,26,93,-119,8,26,97,-119,8,26,100,-119,8,25,104,-119,8,26,108,-119,8,26,112,-119,8,26,116,-119,8,26,119,-119,8,25,123,-119,8,26,127,-119,8,26,131,-119,8,26,135,-119,8,25,138,-119,8,22,142,-119,8,25,146,-119,8,25,150,-119,8,25,153,-119,8,25,157,-119,8,25,161,-119,8,25,165,-119,8,25,169,-119,8,25,172,-119,8,26,176,-119,8,26,180,-119,8,25,-180,-122,8,26,-176,-122,8,26,-172,-122,8,26,-169,-122,8,26,-165,-122,8,25,-161,-122,8,25,-157,-122,8,26,-153,-122,8,26,-150,-122,8,26,-146,-122,8,26,-142,-122,8,25,-138,-122,8,25,-135,-122,8,22,-131,-122,8,24,-127,-122,8,26,-123,-122,8,26,-119,-122,8,26,-116,-122,8,26,-112,-122,8,26,-108,-122,8,26,-104,-122,8,26,-100,-122,8,26,-97,-122,8,26,-93,-122,8,26,-89,-122,8,26,-85,-122,8,26,-81,-122,8,26,-78,-122,8,26,-74,-122,8,26,-70,-122,8,26,-66,-122,8,26,-63,-122,8,26,-59,-122,8,26,-55,-122,8,24,-51,-122,8,40,-47,-122,8,101,-21,-122,8,83,-17,-122,8,29,-13,-122,8,25,-9,-122,8,25,-6,-122,8,27,-2,-122,8,31,2,-122,8,33,6,-122,8,34,9,-122,8,28,13,-122,8,25,17,-122,8,25,21,-122,8,26,25,-122,8,43,28,-122,8,103,51,-122,8,71,55,-122,8,24,59,-122,8,26,63,-122,8,27,66,-122,8,26,70,-122,8,26,74,-122,8,26,78,-122,8,26,81,-122,8,26,85,-122,8,26,89,-122,8,26,93,-122,8,25,97,-122,8,26,100,-122,8,26,104,-122,8,26,108,-122,8,26,112,-122,8,26,116,-122,8,26,119,-122,8,25,123,-122,8,25,127,-122,8,25,131,-122,8,25,135,-122,8,23,138,-122,8,22,142,-122,8,25,146,-122,8,25,150,-122,8,25,153,-122,8,25,157,-122,8,25,161,-122,8,25,165,-122,8,25,169,-122,8,25,172,-122,8,26,176,-122,8,26,180,-122,8,25,-180,-126,8,26,-176,-126,8,26,-172,-126,8,26,-169,-126,8,26,-165,-126,8,26,-161,-126,8,25,-157,-126,8,26,-153,-126,8,26,-150,-126,8,26,-146,-126,8,25,-142,-126,8,25,-138,-126,8,26,-135,-126,8,23,-131,-126,8,22,-127,-126,8,26,-123,-126,8,26,-119,-126,8,26,-116,-126,8,26,-112,-126,8,26,-108,-126,8,26,-104,-126,8,26,-100,-126,8,26,-97,-126,8,26,-93,-126,8,26,-89,-126,8,26,-85,-126,8,26,-81,-126,8,26,-78,-126,8,26,-74,-126,8,26,-70,-126,8,26,-66,-126,8,26,-63,-126,8,26,-59,-126,8,26,-55,-126,8,25,-51,-126,8,29,-47,-126,8,91,-21,-126,8,61,-17,-126,8,25,-13,-126,8,26,-9,-126,8,26,-6,-126,8,28,-2,-126,8,31,2,-126,8,33,6,-126,8,33,9,-126,8,28,13,-126,8,26,17,-126,8,26,21,-126,8,27,25,-126,8,29,28,-126,8,86,47,-126,8,104,51,-126,8,53,55,-126,8,24,59,-126,8,27,63,-126,8,27,66,-126,8,26,70,-126,8,26,74,-126,8,26,78,-126,8,26,81,-126,8,26,85,-126,8,26,89,-126,8,26,93,-126,8,26,97,-126,8,26,100,-126,8,26,104,-126,8,26,108,-126,8,25,112,-126,8,26,116,-126,8,26,119,-126,8,25,123,-126,8,25,127,-126,8,25,131,-126,8,25,135,-126,8,22,138,-126,8,24,142,-126,8,25,146,-126,8,25,150,-126,8,25,153,-126,8,25,157,-126,8,25,161,-126,8,25,165,-126,8,25,169,-126,8,26,172,-126,8,25,176,-126,8,26,180,-126,8,25,-180,-129,8,26,-176,-129,8,26,-172,-129,8,26,-169,-129,8,26,-165,-129,8,26,-161,-129,8,26,-157,-129,8,26,-153,-129,8,26,-150,-129,8,25,-146,-129,8,25,-142,-129,8,26,-138,-129,8,25,-135,-129,8,25,-131,-129,8,22,-127,-129,8,25,-123,-129,8,26,-119,-129,8,27,-116,-129,8,26,-112,-129,8,26,-108,-129,8,26,-104,-129,8,26,-100,-129,8,26,-97,-129,8,26,-93,-129,8,26,-89,-129,8,26,-85,-129,8,26,-81,-129,8,25,-78,-129,8,26,-74,-129,8,26,-70,-129,8,26,-66,-129,8,26,-63,-129,8,26,-59,-129,8,26,-55,-129,8,26,-51,-129,8,24,-47,-129,8,77,-25,-129,8,99,-21,-129,8,44,-17,-129,8,26,-13,-129,8,27,-9,-129,8,27,-6,-129,8,28,-2,-129,8,31,2,-129,8,33,6,-129,8,33,9,-129,8,30,13,-129,8,27,17,-129,8,27,21,-129,8,28,25,-129,8,27,28,-129,8,64,47,-129,8,96,51,-129,8,38,55,-129,8,25,59,-129,8,27,63,-129,8,26,66,-129,8,26,70,-129,8,26,74,-129,8,26,78,-129,8,26,81,-129,8,26,85,-129,8,26,89,-129,8,26,93,-129,8,26,97,-129,8,25,100,-129,8,25,104,-129,8,26,108,-129,8,26,112,-129,8,26,116,-129,8,25,119,-129,8,25,123,-129,8,25,127,-129,8,25,131,-129,8,24,135,-129,8,22,138,-129,8,25,142,-129,8,25,146,-129,8,25,150,-129,8,25,153,-129,8,25,157,-129,8,25,161,-129,8,26,165,-129,8,26,169,-129,8,25,172,-129,8,26,176,-129,8,25,180,-129,8,25,-180,-132,8,26,-176,-132,8,26,-172,-132,8,26,-169,-132,8,26,-165,-132,8,26,-161,-132,8,26,-157,-132,8,26,-153,-132,8,26,-150,-132,8,25,-146,-132,8,26,-142,-132,8,25,-138,-132,8,25,-135,-132,8,25,-131,-132,8,23,-127,-132,8,23,-123,-132,8,26,-119,-132,8,26,-116,-132,8,26,-112,-132,8,26,-108,-132,8,26,-104,-132,8,26,-100,-132,8,26,-97,-132,8,26,-93,-132,8,26,-89,-132,8,26,-85,-132,8,26,-81,-132,8,26,-78,-132,8,26,-74,-132,8,26,-70,-132,8,26,-66,-132,8,26,-63,-132,8,26,-59,-132,8,26,-55,-132,8,26,-51,-132,8,23,-47,-132,8,59,-25,-132,8,88,-21,-132,8,32,-17,-132,8,28,-13,-132,8,27,-9,-132,8,27,-6,-132,8,29,-2,-132,8,31,2,-132,8,32,6,-132,8,33,9,-132,8,32,13,-132,8,29,17,-132,8,29,21,-132,8,29,25,-132,8,28,28,-132,8,46,32,-132,8,104,47,-132,8,83,51,-132,8,28,55,-132,8,27,59,-132,8,27,63,-132,8,26,66,-132,8,26,70,-132,8,26,74,-132,8,26,78,-132,8,26,81,-132,8,26,85,-132,8,25,89,-132,8,26,93,-132,8,26,97,-132,8,26,100,-132,8,26,104,-132,8,26,108,-132,8,26,112,-132,8,26,116,-132,8,26,119,-132,8,26,123,-132,8,26,127,-132,8,26,131,-132,8,22,135,-132,8,23,138,-132,8,25,142,-132,8,25,146,-132,8,25,150,-132,8,25,153,-132,8,25,157,-132,8,25,161,-132,8,25,165,-132,8,25,169,-132,8,25,172,-132,8,25,176,-132,8,25,180,-132,8,25,-180,-135,8,26,-176,-135,8,26,-172,-135,8,26,-169,-135,8,26,-165,-135,8,26,-161,-135,8,26,-157,-135,8,25,-153,-135,8,26,-150,-135,8,26,-146,-135,8,26,-142,-135,8,25,-138,-135,8,26,-135,-135,8,25,-131,-135,8,25,-127,-135,8,22,-123,-135,8,25,-119,-135,8,26,-116,-135,8,26,-112,-135,8,26,-108,-135,8,26,-104,-135,8,26,-100,-135,8,26,-97,-135,8,26,-93,-135,8,26,-89,-135,8,26,-85,-135,8,26,-81,-135,8,26,-78,-135,8,26,-74,-135,8,26,-70,-135,8,26,-66,-135,8,26,-63,-135,8,26,-59,-135,8,26,-55,-135,8,26,-51,-135,8,24,-47,-135,8,44,-44,-135,8,102,-25,-135,8,74,-21,-135,8,27,-17,-135,8,29,-13,-135,8,28,-9,-135,8,28,-6,-135,8,29,-2,-135,8,31,2,-135,8,32,6,-135,8,33,9,-135,8,32,13,-135,8,30,17,-135,8,29,21,-135,8,29,25,-135,8,29,28,-135,8,35,32,-135,8,94,47,-135,8,66,51,-135,8,24,55,-135,8,26,59,-135,8,26,63,-135,8,26,66,-135,8,26,70,-135,8,26,74,-135,8,26,78,-135,8,26,81,-135,8,26,85,-135,8,26,89,-135,8,26,93,-135,8,25,97,-135,8,25,100,-135,8,26,104,-135,8,26,108,-135,8,26,112,-135,8,26,116,-135,8,26,119,-135,8,26,123,-135,8,25,127,-135,8,24,131,-135,8,22,135,-135,8,25,138,-135,8,25,142,-135,8,25,146,-135,8,25,150,-135,8,25,153,-135,8,25,157,-135,8,25,161,-135,8,25,165,-135,8,25,169,-135,8,25,172,-135,8,25,176,-135,8,25,180,-135,8,25,-180,-139,8,26,-176,-139,8,26,-172,-139,8,26,-169,-139,8,26,-165,-139,8,26,-161,-139,8,26,-157,-139,8,26,-153,-139,8,26,-150,-139,8,26,-146,-139,8,27,-142,-139,8,26,-138,-139,8,26,-135,-139,8,26,-131,-139,8,25,-127,-139,8,22,-123,-139,8,23,-119,-139,8,25,-116,-139,8,26,-112,-139,8,26,-108,-139,8,26,-104,-139,8,26,-100,-139,8,26,-97,-139,8,26,-93,-139,8,26,-89,-139,8,26,-85,-139,8,26,-81,-139,8,26,-78,-139,8,26,-74,-139,8,26,-70,-139,8,26,-66,-139,8,26,-63,-139,8,26,-59,-139,8,26,-55,-139,8,26,-51,-139,8,25,-47,-139,8,32,-44,-139,8,94,-25,-139,8,61,-21,-139,8,27,-17,-139,8,29,-13,-139,8,29,-9,-139,8,28,-6,-139,8,29,-2,-139,8,31,2,-139,8,33,6,-139,8,34,9,-139,8,33,13,-139,8,32,17,-139,8,31,21,-139,8,30,25,-139,8,30,28,-139,8,29,32,-139,8,82,44,-139,8,100,47,-139,8,48,51,-139,8,24,55,-139,8,26,59,-139,8,26,63,-139,8,26,66,-139,8,26,70,-139,8,25,74,-139,8,25,78,-139,8,26,81,-139,8,26,85,-139,8,26,89,-139,8,26,93,-139,8,26,97,-139,8,25,100,-139,8,25,104,-139,8,26,108,-139,8,26,112,-139,8,26,116,-139,8,26,119,-139,8,26,123,-139,8,26,127,-139,8,23,131,-139,8,23,135,-139,8,25,138,-139,8,25,142,-139,8,25,146,-139,8,25,150,-139,8,25,153,-139,8,25,157,-139,8,25,161,-139,8,25,165,-139,8,25,169,-139,8,25,172,-139,8,26,176,-139,8,26,180,-139,8,26,-180,-142,8,26,-176,-142,8,26,-172,-142,8,26,-169,-142,8,26,-165,-142,8,26,-161,-142,8,26,-157,-142,8,26,-153,-142,8,26,-150,-142,8,27,-146,-142,8,26,-142,-142,8,27,-138,-142,8,26,-135,-142,8,26,-131,-142,8,25,-127,-142,8,24,-123,-142,8,22,-119,-142,8,25,-116,-142,8,26,-112,-142,8,26,-108,-142,8,26,-104,-142,8,26,-100,-142,8,26,-97,-142,8,26,-93,-142,8,26,-89,-142,8,26,-85,-142,8,26,-81,-142,8,26,-78,-142,8,26,-74,-142,8,26,-70,-142,8,26,-66,-142,8,27,-63,-142,8,26,-59,-142,8,26,-55,-142,8,26,-51,-142,8,26,-47,-142,8,25,-44,-142,8,80,-28,-142,8,104,-25,-142,8,50,-21,-142,8,28,-17,-142,8,29,-13,-142,8,29,-9,-142,8,29,-6,-142,8,30,-2,-142,8,32,2,-142,8,34,6,-142,8,34,9,-142,8,33,13,-142,8,32,17,-142,8,31,21,-142,8,30,25,-142,8,31,28,-142,8,28,32,-142,8,68,44,-142,8,91,47,-142,8,35,51,-142,8,25,55,-142,8,26,59,-142,8,26,63,-142,8,26,66,-142,8,26,70,-142,8,26,74,-142,8,26,78,-142,8,26,81,-142,8,26,85,-142,8,26,89,-142,8,25,93,-142,8,26,97,-142,8,26,100,-142,8,26,104,-142,8,26,108,-142,8,26,112,-142,8,26,116,-142,8,26,119,-142,8,26,123,-142,8,25,127,-142,8,22,131,-142,8,25,135,-142,8,25,138,-142,8,25,142,-142,8,25,146,-142,8,25,150,-142,8,25,153,-142,8,25,157,-142,8,26,161,-142,8,26,165,-142,8,25,169,-142,8,25,172,-142,8,25,176,-142,8,25,180,-142,8,25,-180,-145,8,26,-176,-145,8,26,-172,-145,8,26,-169,-145,8,26,-165,-145,8,26,-161,-145,8,26,-157,-145,8,26,-153,-145,8,27,-150,-145,8,27,-146,-145,8,27,-142,-145,8,26,-138,-145,8,26,-135,-145,8,26,-131,-145,8,26,-127,-145,8,26,-123,-145,8,23,-119,-145,8,24,-116,-145,8,26,-112,-145,8,26,-108,-145,8,26,-104,-145,8,26,-100,-145,8,26,-97,-145,8,26,-93,-145,8,26,-89,-145,8,26,-85,-145,8,26,-81,-145,8,26,-78,-145,8,27,-74,-145,8,27,-70,-145,8,27,-66,-145,8,27,-63,-145,8,26,-59,-145,8,26,-55,-145,8,27,-51,-145,8,27,-47,-145,8,23,-44,-145,8,64,-28,-145,8,100,-25,-145,8,43,-21,-145,8,29,-17,-145,8,30,-13,-145,8,30,-9,-145,8,30,-6,-145,8,31,-2,-145,8,33,2,-145,8,34,6,-145,8,34,9,-145,8,34,13,-145,8,33,17,-145,8,31,21,-145,8,31,25,-145,8,31,28,-145,8,29,32,-145,8,57,44,-145,8,79,47,-145,8,28,51,-145,8,26,55,-145,8,26,59,-145,8,26,63,-145,8,26,66,-145,8,26,70,-145,8,26,74,-145,8,26,78,-145,8,26,81,-145,8,26,85,-145,8,26,89,-145,8,26,93,-145,8,26,97,-145,8,26,100,-145,8,26,104,-145,8,26,108,-145,8,26,112,-145,8,26,116,-145,8,26,119,-145,8,25,123,-145,8,23,127,-145,8,23,131,-145,8,25,135,-145,8,26,138,-145,8,25,142,-145,8,25,146,-145,8,26,150,-145,8,25,153,-145,8,25,157,-145,8,25,161,-145,8,26,165,-145,8,25,169,-145,8,25,172,-145,8,25,176,-145,8,25,180,-145,8,25];

  /* ---------------- 3D particle stage ---------------- */
  try { (function initScene() {
    if (typeof THREE === "undefined") { document.body.classList.add("no3d"); return; }
    var canvas = $("scene");
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 1.15, 10.5);

    var mobile = window.innerWidth < 900;
    var N = mobile ? 4200 : 9000;
    var ACCENT_FROM = Math.floor(N * 0.93);
    var shadeArr = new Float32Array(N).fill(0.9);

    /* seeded rng so shapes are stable */
    var seed = 1234567;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    function rr(a, b) { return a + rnd() * (b - a); }

    function shapePoints(name) {
      var pts = new Float32Array(N * 3);
      for (var q = 0; q < N; q++) shadeArr[q] = 0.92;
      function put(i, x, y, z) { pts[i * 3] = x; pts[i * 3 + 1] = y; pts[i * 3 + 2] = z; }
      for (var i = 0; i < N; i++) {
        var t = i / N, a, b, r, x, y, z;
        if (name === "bust") {
          var bp = BUST_PTS, bn = bp.length / 4;
          var bi = Math.floor((i / N) * bn) % bn;
          x = bp[bi * 4] / 100 + rr(-0.012, 0.012);
          y = bp[bi * 4 + 1] / 100 + rr(-0.012, 0.012);
          z = bp[bi * 4 + 2] / 100 + rr(-0.05, 0.05);
          shadeArr[i] = bp[bi * 4 + 3] / 100;
          if (i >= ACCENT_FROM) shadeArr[i] = 0.9;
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
          if (t < 0.42) { /* quilted diamond pad behind */
            x = rr(-2.6, 2.6); y = rr(-0.7, 2.1); z = -0.85;
            var dia = Math.abs(((x + y) % 0.9 + 0.9) % 0.9 - 0.45) + Math.abs(((x - y) % 0.9 + 0.9) % 0.9 - 0.45);
            if (dia > 0.16) { x = Math.round(x / 0.45) * 0.45; }
            shadeArr[i] = 0.55;
          } else {
          var spool = Math.floor(rnd() * 3), sx = (spool - 1) * 1.55;
          a = rnd() * Math.PI * 2;
          var part = rnd();
          if (part < 0.68) { r = 0.52; y = rr(-0.85, 0.85); }
          else { r = rr(0.2, 0.72); y = (rnd() < 0.5 ? -0.95 : 0.95) + rr(-0.05, 0.05); }
          x = sx + Math.cos(a) * r; z = Math.sin(a) * r; y += 0.35;
          if (i >= ACCENT_FROM) { /* loose thread */
            var u = rnd(); x = rr(-2.3, 2.3); y = 1.65 + Math.sin(u * 9) * 0.22; z = rr(-0.3, 0.3);
          }
          }
        } else if (name === "blocks") {
          if (t < 0.68) { /* fish body */
            var u4 = rnd(), fx = -2.2 + u4 * 3.6;
            var prof = Math.sin(Math.min(1, u4 * 1.15) * Math.PI) * 0.95;
            a = rnd() * Math.PI * 2;
            x = fx; y = 0.75 + Math.cos(a) * prof; z = Math.sin(a) * prof * 0.42;
            if (u4 < 0.08 && rnd() < 0.5) { x = -1.85; y = 1.05; z = 0.42; shadeArr[i] = 0.2; } /* eye */
            shadeArr[i] = Math.min(shadeArr[i], 0.65 + prof * 0.35);
          } else if (t < 0.86) { /* tail */
            var u5 = rnd(); x = 1.4 + u5 * 1.25;
            y = 0.75 + (rnd() < 0.5 ? -1 : 1) * u5 * 0.95 + rr(-0.12, 0.12); z = rr(-0.08, 0.08);
          } else { /* waves */
            x = rr(-2.7, 2.7); y = -0.85 + Math.sin(x * 2.2) * 0.14 + rr(-0.05, 0.05); z = rr(-0.5, 0.5);
            shadeArr[i] = 0.6;
          }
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


    /* extruded lettering on an arc around the plinth front */
    var lettersGroup = new THREE.Group(); scene.add(lettersGroup);
    var spinStart = -1e9, spinDir = 1, spinPrev = 0, cloudAngle = 0;
    function letterTexture(ch, color) {
      var cv = document.createElement("canvas"); cv.width = 256; cv.height = 320;
      var ctx = cv.getContext("2d");
      ctx.font = "400 250px Anton, 'Arial Black', sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = color; ctx.fillText(ch, 128, 168);
      var tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4; return tex;
    }
    function buildLetters(text, theme) {
      while (lettersGroup.children.length) {
        var old = lettersGroup.children.pop();
        if (old.material.map) old.material.map.dispose();
        old.material.dispose(); old.geometry.dispose();
      }
      var words = text.toUpperCase().split(" ");
      var chars = text.toUpperCase().split("");
      var lastWordStart = text.length - words[words.length - 1].length;
      var widths = chars.map(function (ch) { return ch === " " ? 0.42 : (ch === "I" ? 0.34 : 0.66); });
      var total = widths.reduce(function (a, b) { return a + b; }, 0);
      var scale = Math.min(1, 7.6 / total);
      var R = 4.35, cursor = -total * scale / 2;
      chars.forEach(function (ch, idx) {
        var w = widths[idx] * scale;
        if (ch !== " ") {
          var ang = (cursor + w / 2) / R;
          var accent = idx >= lastWordStart;
          var col = accent ? "#ff5c00" : (theme === "dark" ? "#f2f0eb" : "#161614");
          for (var layer = 0; layer < 3; layer++) {
            var m = new THREE.Mesh(
              new THREE.PlaneGeometry(w * 1.55, 1.12),
              new THREE.MeshBasicMaterial({
                map: letterTexture(ch, layer === 0 ? col : (theme === "dark" ? "#55534f" : "#a9a49a")),
                transparent: true, depthWrite: false
              })
            );
            var rr2 = R - layer * 0.055;
            m.position.set(Math.sin(ang) * rr2, -1.08 - layer * 0.012, Math.cos(ang) * rr2 - 2.72);
            m.rotation.y = ang;
            lettersGroup.add(m);
          }
        }
        cursor += w;
      });
    }

    var accentOn = false;
    function setThemeColors(theme) {
      var neutral = theme === "dark" ? [0.93, 0.92, 0.89] : [0.1, 0.1, 0.1];
      var accent = [1, 0.36, 0];
      for (var i = 0; i < N; i++) {
        var c = (accentOn && i >= ACCENT_FROM) ? accent : neutral;
        var shade = shadeArr[i] * (0.82 + ((i * 37) % 100) / 100 * 0.18);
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
      morphTo: function (shape, theme, stage) {
        from = geo.attributes.position.array.slice();
        seed = 987654; to = shapePoints(shape);
        morphStart = performance.now();
        accentOn = shape !== "bust";
        setThemeColors(theme);
        buildLetters(stage || "", theme);
      },
      spin: function (dir) { spinDir = dir; spinStart = performance.now(); spinPrev = 0; }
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
    buildLetters(STOPS[0].stage, "dark");
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ buildLetters(STOPS[current].stage, STOPS[current].theme); });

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
      var sp = Math.min(1, (now - spinStart) / 1600);
      var spinAngle = spinDir * Math.PI * 2 * ease(sp);
      cloudAngle += 0.0035 + (spinAngle - spinPrev); spinPrev = spinAngle;
      cloud.rotation.y = cloudAngle + mouseX * 0.1;
      lettersGroup.rotation.y = Math.sin(idle * 0.35) * 0.14 + spinAngle;
      cloud.rotation.x = mouseY * 0.05;
      cloud.position.y = (window.innerWidth < 900 ? 1.5 : 0.55) + Math.sin(idle * 0.7) * 0.05;
      renderer.render(scene, camera);
    })(performance.now());
  })(); } catch (err) { document.body.classList.add("no3d"); }

  render(0);
})();
