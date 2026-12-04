/*
 * babel_ui.js — V13 Visual 8-Scale Explorer ('Eight Levels, One Mechanism')
 * 100% EN single-source architecture, tiers.length === 8 (#scale-1..#scale-8),
 * centred Flag & SVG Zoom Lightbox (#babelPopupModal) on EVERY image & diagram,
 * Level 4 split titles, Level 5 Schengen+DAC, Level 6 Microstates, Level 7 Outer Ring,
 * Level 8 Simple Human Conclusion + 8-Scale Reveal, WCAG AAA.
 */
(function () {
  "use strict";

  if (!window.BABEL_DATA) return;

  var root = document.getElementById("babel-tower-root");
  if (!root) return;

  var DATA = window.BABEL_DATA.en || window.BABEL_DATA[(document.body.getAttribute("data-babel-lang") || "en").toLowerCase()];
  if (!DATA || !Array.isArray(DATA.tiers) || DATA.tiers.length !== 8) return;

  var TOTAL_SCALES = DATA.tiers.length;
  var MANIFEST = window.FLAG_MANIFEST || {};
  var FLAG_BY_CODE = {};

  (function buildFlagIndex() {
    var lists = ["nl_provinces", "be_regions", "be_provinces", "be_enclaves", "eu27", "us_states", "microstates", "eu_friends"];
    lists.forEach(function (k) {
      (MANIFEST[k] || []).forEach(function (item) {
        if (item && item.code) FLAG_BY_CODE[item.code] = item;
      });
    });
    if (MANIFEST.us_federal && MANIFEST.us_federal.code) {
      FLAG_BY_CODE[MANIFEST.us_federal.code] = MANIFEST.us_federal;
    }
    // Alias ext_GB -> ext_UK zodat beide codes naar dezelfde UK-vlag verwijzen
    if (FLAG_BY_CODE.ext_UK && !FLAG_BY_CODE.ext_GB) {
      FLAG_BY_CODE.ext_GB = FLAG_BY_CODE.ext_UK;
    }
    // EU emblem voor klikbare kopvlag zonder dode afbeeldingen
    if (!FLAG_BY_CODE.eu_emblem) {
      FLAG_BY_CODE.eu_emblem = {
        code: "eu_emblem",
        name_en: "European Union (27 Member States)",
        file: "../assets/vlaggen/flag_eu.svg",
        group: "eu_symbol",
        fact_en: "Shared emblem of the 27 Member States cooperating beside their own national flags, laws, languages and traditions (Art. 4(2) TEU & Art. 20 TFEU)."
      };
    }
  })();

  var READ_MORE_MAP = {};
  (DATA.read_more || []).forEach(function (card) {
    READ_MORE_MAP[card.id] = card;
  });

  var liveEl = document.getElementById("babelLiveStatus");
  if (!liveEl) {
    liveEl = document.createElement("div");
    liveEl.id = "babelLiveStatus";
    liveEl.className = "sr-only";
    liveEl.setAttribute("aria-live", "polite");
    liveEl.setAttribute("aria-atomic", "true");
    if (root.parentNode) {
      root.parentNode.insertBefore(liveEl, root.nextSibling);
    }
  }

  function announce(msg) {
    if (!liveEl || !msg) return;
    liveEl.textContent = "";
    window.setTimeout(function () {
      liveEl.textContent = msg;
    }, 20);
  }

  var UI = {
    zoomAria: "Navigation across 8 levels",
    zoomIn: "− Zoom in",
    zoomOut: "+ Zoom out",
    prevTier: "← Previous level",
    nextTier: "Next level →",
    distanceLabel: "Distance",
    escModeSerial: "",
    escModeClimax: "Conclusion: Two Ways to Live",
    paradoxEyebrow: "From One Angle to Both Sides",
    ofOfTitle: "1. Looking at only one side",
    enEnTitle: "2. Looking from a wider distance to see both sides",
    bodyTollLabel: "3. The direct toll on body, mind, and family",
    examplesTitle: "Top 5 everyday examples at this level (click + for details)",
    readMorePrefix: "Historical context",
    readMoreHint: "Timeline and milestones",
    localPatternsTitle: "What this is called at this distance",
    localUnitLabel: "Unit",
    deepDrawerLabel: "Local terms, historical cards & Settler/Mover lens",
    coreTitle: "Settler vs. Mover & The Human Behind the Machine",
    pickerLabel: "The Settler Side (roots & home)",
    hunterLabel: "The Mover Side (movement & switching)",
    humanLabel: "The Human Behind the Machine",
    revealEyebrow: "Eight Levels Synthesis · Level 8",
    revealTitle: "All 8 levels stacked together: six recurring patterns",
    revealLead: "For seven scales you saw a different world with its own working terms and units. Click below to overlay all eight levels and uncover how the exact same six rules recur everywhere.",
    dropMaskOpen: "Hide the 8-scale comparison",
    dropMaskClosed: "Overlay all 8 levels: uncover the 6 universal patterns",
    revealCascadeTitle: "Same mechanism across all 8 levels",
    revealGoTier: "Open Scale",
    patternMech: "Mechanism",
    patternEveryday: "In everyday life",
    patternAudit: "In the Field Audit",
    patternBadge: "Pattern",
    stageHint: "Visual stage",
    tapToEnlarge: "Tap to enlarge ⤢",
    swipeHint: "Swipe horizontally to inspect details ↔",
    closeLabel: "Close",
    topOfFlags: "↑ Top of flags",
    t1LeftHead: "0 metres: nose against the brick",
    t1RightHead: "Serial (EITHER / OR) versus Parallel (BOTH / AND)",
    t1WallLabel: "Every brick feels normal",
    t1CoffeeLabel: "Same daily coffee habit",
    t1SerialLbl: "Serial (EITHER / OR) → Locked",
    t1ParallelLbl: "Parallel (BOTH / AND) → Clear passage",
    t2BounceBtn: "Bounce ticket ↔",
    t2DeskALines: ["Service Desk A", "Infrastructure"],
    t2DeskBLines: ["Service Desk B", "Delivery & Billing"],
    t2Center: "One Household",
    t2CenterStatus: "Service offline between two closed partial tickets",
    t2MsgA: "Ticket #A closed: 'Our infrastructure segment passes tests — contact Service Desk B.'",
    t2MsgB: "Ticket #B closed: 'Our records show active contract — fault lies with Service Desk A.'",
    t3ViewVillage: "Shared local middle",
    t3ViewDesk: "Municipal desk & template",
    t3FamA: "Group A",
    t3FamB: "Group B",
    t3Center: "Two overlapping groups share one daily middle, while a hard line cuts straight through it.",
    t3DeskBox: "Standard form → Local form-assistance desk",
    t4ClickHint: "Tap any flag (including national flags) to open its full story in a centred popup",
    t4Part3Badge: "Part III",
    t4Part2Badge: "Part II",
    t4UnderdogZeeland: "29.6% · unrecognised",
    t4UnderdogBrabant: "unrecognised",
    t4BeSubRegions: "3 Regions & German-speaking Community (4 flags)",
    t4BeSubProvs: "All 10 Belgian provinces (+ Brussels: 19 municipalities, no province)",
    t4BeSubEnclaves: "Language border 8 Nov 1962 (27 facil.) & Enclaves (Voeren · Baarle 30 enclaves)",
    t5Rooms: [
      { key: "care", label: "Health & Care", short: "Health & Care", detail: "Medical clinics, specialists, and insurers work inside separate software screens; clinical documentation stays inside room 1." },
      { key: "tax", label: "Tax & Revenue", short: "Tax & Revenue", detail: "Financial and revenue reporting runs automatically under DAC1/DAC2 while cross-desk income adjustments demand repeated proof." },
      { key: "work", label: "Work & Licensing", short: "Work & Licensing", detail: "Hiring portals and occupational templates sort by single-track credentials rather than lived multidisciplinary skill." },
      { key: "pension", label: "Pensions & Social", short: "Pensions & Social", detail: "Income replacement, allowances, and retirement credits verify eligibility separately on the same personal ID." }
    ],
    t5IdLabel: "1 National Personal ID Number · 4 sealed social rooms",
    t5WallNote: "Tap diagram to enlarge ⤢",
    t5SchengenHeading: "Schengen & Automatic Tax Exchange (DAC)",
    t5ColOpenHead: "Open road & automatic tax reporting (Schengen 29 + DAC1–DAC9)",
    t5ColClosedHead: "Closed social protection rooms",
    t5ClosedBody: "While Schengen (29 countries) opens physical roads and DAC1–DAC9 exchange foreign pay and bank balances automatically, healthcare, sickness, disability, and social protection counters remain locked inside separate domestic rooms.",
    t6ClickHint: "Tap any US, EU-27 or microstate flag to read its scale, traditions & agreements",
    t6UsTopTitle: "United States — Vertically UNDER 1 federal flag",
    t6UsTopMeta: "50 States · 1 Passport (14th Amendment, 1868) · 1 Portable SSN",
    t6UsAnalogy: "States larger than France, Germany & Italy under 1 flag — just like regions under 1 national flag",
    t6UsGridLabel: "US Federal Union & 20 States (tap any flag)",
    t6EuTopTitle: "European Union — Horizontally: 27 homes BESIDE 1 EU flag",
    t6EuTopMeta: "27 Member States · Art. 4(2) TEU · Art. 20 TFEU · 14M+ mobile EU citizens · 7M+ workers",
    t6EuGridLabel: "All 27 EU Member States (tap any flag)",
    t6MicroHeading: "The 5 European Microstates",
    t6MicroGridLabel: "Andorra, Monaco, San Marino, Liechtenstein & Vatican City (tap any flag)",
    t6LensesTitle: "Deep comparison US vs. EU — click + for 4 angles",
    t6LensUs: "United States",
    t6LensEu: "European Union",
    t6LensContrast: "Core contrast",
    t6AsymHeading: "Settlers in the US vs. Movers in the EU",
    t6AsymUsTitle: "Settler Nests Inside the US",
    t6AsymEuTitle: "Mobile Citizens Inside the EU (14M+ Movers)",
    t6AsymSynthLabel: "Synthesis",
    t6ToggleMover: "Mover in a Settler system",
    t6TogglePicker: "Settler in a Mover system",
    t6MapBtn: "Open EU-27 & Regions Map →",
    t6AuditBtn: "Open NL–BE Field Audit (NL) →",
    t7ClickHint: "Tap any outer-ring or EU partner flag to inspect its treaties, currency & role",
    t7OuterTitle: "Europe's Outer Ring — One Foot Inside, One Foot Outside",
    t7InLabel: "One foot in",
    t7OutLabel: "One foot out",
    t8DiptychEyebrow: "Architectural & Legal Detail · Serial vs. Parallel",
    t8SettledNodes: ["Born", "Living", "Working", "Care"],
    t8SettledCenter: "1 City · 1 Flag",
    t8NomadBroken: "Serial EITHER/OR → Caught across 4 desks",
    t8NomadBridge: "Parallel BOTH/AND → EU-Nomad links A → B → C → D",
    t8WhyNomads: "Why mobile citizens remain",
    t8SerialFail: "Where serial (EITHER/OR) breaks down",
    t8ParallelOut: "The parallel way forward (BOTH/AND)",
    t8TowerEyebrow: "Full 8-Scale Cross-Section",
    t8TowerTitle: "All 8 levels in one cross-section (click any floor to jump, or tap frame to enlarge ⤢)",
    t8TowerAxis: "Moving outward from 0 m to Full 8-Level View ↑",
    hashPrefix: "scale-"
  };

  var GROUP_STATUS_LABELS = {
    nl_provinces: "The Netherlands · Historic Province",
    be_regions: "Belgium · Region / Community",
    be_provinces: "Belgium · Province",
    be_enclaves: "Cross-Border Enclave Municipality",
    eu27: "European Union · Member State",
    us_federal: "United States · Federal Union",
    us_states: "United States · State under 1 Federal Flag",
    microstates: "Europe · Non-EU Microstate",
    eu_friends: "Europe · Outer-Ring Partner",
    eu_symbol: "European Union · Shared Emblem"
  };

  var state = {
    tierIdx: 0,
    openExamples: {},
    openLenses: { history: true },
    revealOpen: false,
    revealPatternIdx: 0,
    t2Side: "A",
    t3View: "village",
    t5SiloIdx: 0,
    t5ZoneIdx: 0,
    t7ZoneIdx: 0,
    t6ClashMode: "hunter"
  };

  var lastPopupTrigger = null;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escProse(str) {
    return esc(str).replace(/\[(\d+)\]/g, '<sup class="babel-fn-ref" data-tts-skip="true"><button type="button" class="fn-trigger" data-fn-ref="$1" aria-expanded="false" aria-label="Footnote $1">[$1]</button></sup>');
  }

  function renderLocalFootnotesStrip(tier) {
    var fns = tier && Array.isArray(tier.footnotes) ? tier.footnotes : [];
    if (!fns.length) return "";
    var items = fns.map(function (fn) {
      var shortLabel = (fn.code || fn.text || "").slice(0, 62);
      return '<button type="button" class="fn-trigger section-fn-item" data-fn-ref="' + esc(fn.ref) + '" aria-expanded="false" aria-label="Footnote ' + esc(fn.ref) + ': ' + esc(shortLabel) + '"><strong>[' + esc(fn.ref) + ']</strong> ' + esc(shortLabel) + '</button>';
    }).join("");
    return '<div class="section-footnotes-strip" data-tts-skip="true" role="note" aria-label="Footnotes for this level"><span class="section-fn-label">Sources:</span>' + items + '</div>';
  }

  function renderZoneCollisions(zc) {
    if (!zc || !Array.isArray(zc.cards) || !zc.cards.length) return "";
    var cardsHtml = zc.cards.map(function (c) {
      return (
        '<article class="babel-collision-card">' +
          '<h5>' + esc(c.title) + '</h5>' +
          '<p>' + escProse(c.body) + '</p>' +
        '</article>'
      );
    }).join("");
    return (
      '<section class="babel-collision-section" aria-label="' + esc(zc.title || "When Two Zones Meet") + '">' +
        '<div class="babel-collision-head">' +
          '<span class="eyebrow">' + esc(zc.eyebrow || "Zone Seams") + '</span>' +
          '<h4>' + esc(zc.title || "When Two Zones Meet") + '</h4>' +
        '</div>' +
        '<div class="babel-collision-grid">' + cardsHtml + '</div>' +
      '</section>'
    );
  }

  function renderTierFootnotes(tier) {
    var fns = tier.footnotes;
    if (!Array.isArray(fns) || !fns.length) return "";
    var itemsHtml = fns.map(function (fn) {
      return (
        '<li>' +
          '<span class="babel-fn-num">[' + esc(fn.ref) + ']</span> ' +
          '<strong class="babel-fn-code">' + esc(fn.code) + ':</strong> ' +
          '<span>' + esc(fn.text) + '</span>' +
        '</li>'
      );
    }).join("");
    var sbHtml = "";
    if (tier.source_basis && Array.isArray(tier.source_basis.items) && tier.source_basis.items.length) {
      sbHtml =
        '<div class="babel-source-basis">' +
          '<h4 class="babel-footnotes-title">' + esc(tier.source_basis.title || "Data & Source Basis") + '</h4>' +
          '<ul class="babel-footnotes-list">' +
            tier.source_basis.items.map(function (line) {
              return '<li>' + esc(line) + '</li>';
            }).join("") +
          '</ul>' +
        '</div>';
    }
    return (
      '<aside class="babel-footnotes" aria-label="Technical references and footnotes">' +
        '<h4 class="babel-footnotes-title">Technical References &amp; Footnotes</h4>' +
        '<ul class="babel-footnotes-list">' + itemsHtml + '</ul>' +
        sbHtml +
      '</aside>'
    );
  }


  function flagName(item) {
    if (!item) return "";
    return item.name_en || item.name_nl || "";
  }

  function flagFact(item) {
    if (!item) return "";
    return item.fact_en || item.fact_nl || "";
  }

  function parseHashTier() {
    var h = (window.location.hash || "").toLowerCase();
    var m = h.match(/^#(?:scale|trede|tier)-([1-8])$/);
    if (m) return parseInt(m[1], 10) - 1;
    return 0;
  }

  function syncHash() {
    var targetHash = "#" + UI.hashPrefix + (state.tierIdx + 1);
    if (window.location.hash !== targetHash) {
      try {
        history.replaceState(null, "", targetHash);
      } catch (e) {
        window.location.hash = targetHash;
      }
    }
  }

  function prefersReducedMotion() {
    if (document.documentElement.getAttribute("data-quiet") === "true") return true;
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function smoothScrollToElement(targetEl) {
    if (!targetEl) return;
    var header = document.querySelector(".site-topbar");
    var offset = (header ? header.getBoundingClientRect().height : 64) + 14;
    var y = targetEl.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({
      top: Math.max(0, y),
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }

  function scrollToTierTop() {
    var target = document.getElementById("babel-tabpanel") || document.getElementById("babel-tier-heading") || root;
    smoothScrollToElement(target);
  }

  var FOCUS_ATTRS = [
    "data-set-tier",
    "data-nav-dir",
    "data-toggle-ex",
    "data-toggle-lens",
    "data-flag-popup",
    "data-reveal-pat",
    "data-jump-tier",
    "data-t2-bounce",
    "data-t3-view",
    "data-t5-silo",
    "data-t5-zone",
    "data-t7-zone",
    "data-t6-clash"
  ];

  function captureFocusSelector() {
    var ae = document.activeElement;
    if (!ae || !root.contains(ae)) return null;
    if (ae.id) return "#" + ae.id;
    for (var i = 0; i < FOCUS_ATTRS.length; i++) {
      var attr = FOCUS_ATTRS[i];
      if (ae.hasAttribute(attr)) {
        var val = ae.getAttribute(attr);
        return "[" + attr + '="' + val.replace(/"/g, '\\"') + '"]';
      }
    }
    return null;
  }

  function restoreFocus(selector) {
    if (!selector) return;
    var el = root.querySelector(selector);
    if (el && el.disabled) {
      el = root.querySelector("#babel-tab-" + state.tierIdx) || root.querySelector("#babelZoomOutBtn") || root.querySelector("#babelZoomInBtn");
    }
    if (el && typeof el.focus === "function") {
      try {
        el.focus({ preventScroll: true });
      } catch (e) {
        el.focus();
      }
    }
  }

  /* ========================================================================
   * CENTERED POPUP MODAL (#babelPopupModal) — ALL FLAGS & ALL SVG DIAGRAMS
   * ======================================================================== */
  function ensurePopupModal() {
    var modal = document.getElementById("babelPopupModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "babelPopupModal";
    modal.className = "babel-modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "babelPopupTitle");
    modal.hidden = true;
    modal.innerHTML =
      '<div class="babel-modal-card" role="document">' +
        '<div class="babel-modal-head">' +
          '<div class="babel-modal-head-titles">' +
            '<span class="babel-modal-badge" id="babelPopupBadge"></span>' +
            '<h3 class="babel-modal-title" id="babelPopupTitle"></h3>' +
          '</div>' +
          '<button type="button" class="babel-modal-close" id="babelPopupClose" aria-label="Close popup">× ' + esc(UI.closeLabel) + '</button>' +
        '</div>' +
        '<div class="babel-modal-body" id="babelPopupBody"></div>' +
      '</div>';
    document.body.appendChild(modal);

    var closeBtn = modal.querySelector("#babelPopupClose");
    if (closeBtn) {
      closeBtn.addEventListener("click", closePopupModal);
    }
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) {
        closePopupModal();
      }
    });
    // Maak vloer-klikken in vergrote 8-verdiepingen SVG ook werkzaam
    modal.addEventListener("click", function (ev) {
      var target = ev.target;
      if (!target || !target.closest) return;
      var floorBtn = target.closest("[data-jump-tier]");
      if (floorBtn) {
        var jt = parseInt(floorBtn.getAttribute("data-jump-tier"), 10);
        closePopupModal();
        setTier(jt);
      }
    });
    return modal;
  }

  function openFlagPopupModal(code, badgeOverride, triggerEl) {
    var item = FLAG_BY_CODE[code];
    if (!item) return;
    lastPopupTrigger = triggerEl || document.activeElement;
    var modal = ensurePopupModal();
    var titleEl = modal.querySelector("#babelPopupTitle");
    var badgeEl = modal.querySelector("#babelPopupBadge");
    var bodyEl = modal.querySelector("#babelPopupBody");

    var nm = flagName(item);
    var groupLabel = GROUP_STATUS_LABELS[item.group] || "Regional / National Flag";
    var fullBadge = badgeOverride ? (groupLabel + " · " + badgeOverride) : groupLabel;
    var fact = flagFact(item);

    if (badgeEl) badgeEl.textContent = fullBadge;
    if (titleEl) titleEl.textContent = nm;
    if (bodyEl) {
      bodyEl.innerHTML =
        '<div class="babel-modal-flag-layout">' +
          '<div class="babel-modal-flag-frame">' +
            '<img class="babel-modal-flag" src="' + esc(item.file) + '" alt="' + esc(nm) + '" width="150" height="100"/>' +
          '</div>' +
          '<div class="babel-modal-flag-copy">' +
            (item.area_meta ? '<p class="babel-modal-flag-meta"><strong>Territory:</strong> ' + esc(item.area_meta) + '</p>' : "") +
            '<p>' + esc(fact) + '</p>' +
          '</div>' +
        '</div>';
    }
    modal.hidden = false;
    var closeBtn = modal.querySelector("#babelPopupClose");
    if (closeBtn) {
      window.setTimeout(function () {
        closeBtn.focus();
      }, 15);
    }
    announce(nm + ": " + fact);
  }

  function cloneSvgForLightbox(svgEl) {
    var clone = svgEl.cloneNode(true);
    var uidPrefix = "lb_" + Date.now() + "_";
    var idEls = clone.querySelectorAll("[id]");
    var idMap = {};
    for (var i = 0; i < idEls.length; i++) {
      var oldId = idEls[i].getAttribute("id");
      if (oldId) {
        var nextId = uidPrefix + oldId;
        idMap[oldId] = nextId;
        idEls[i].setAttribute("id", nextId);
      }
    }
    Object.keys(idMap).forEach(function (oldId) {
      var refs = clone.querySelectorAll("[marker-start],[marker-end],[fill],[stroke]");
      for (var r = 0; r < refs.length; r++) {
        ["marker-start", "marker-end", "fill", "stroke"].forEach(function (attr) {
          var v = refs[r].getAttribute(attr);
          if (v && v.indexOf("url(#" + oldId + ")") !== -1) {
            refs[r].setAttribute(attr, v.replace("url(#" + oldId + ")", "url(#" + idMap[oldId] + ")"));
          }
        });
      }
    });
    clone.classList.add("babel-modal-svg-el");
    clone.removeAttribute("width");
    clone.removeAttribute("height");
    return clone;
  }

  function openSvgPopupModal(svgEl, titleText, captionText, triggerEl) {
    if (!svgEl) return;
    lastPopupTrigger = triggerEl || document.activeElement;
    var modal = ensurePopupModal();
    var titleEl = modal.querySelector("#babelPopupTitle");
    var badgeEl = modal.querySelector("#babelPopupBadge");
    var bodyEl = modal.querySelector("#babelPopupBody");

    if (badgeEl) badgeEl.textContent = DATA.tiers[state.tierIdx].scale_label || "Enlarged Diagram";
    if (titleEl) titleEl.textContent = titleText || svgEl.getAttribute("aria-label") || "Diagram View";
    if (bodyEl) {
      bodyEl.innerHTML = "";
      var hintP = document.createElement("p");
      hintP.className = "babel-modal-swipe-hint";
      hintP.textContent = UI.swipeHint;
      bodyEl.appendChild(hintP);

      var scrollWrap = document.createElement("div");
      scrollWrap.className = "babel-modal-svg-scroll";
      var cloned = cloneSvgForLightbox(svgEl);
      scrollWrap.appendChild(cloned);
      bodyEl.appendChild(scrollWrap);
      if (captionText) {
        var capP = document.createElement("p");
        capP.className = "babel-modal-caption";
        capP.textContent = captionText;
        bodyEl.appendChild(capP);
      }
    }
    modal.hidden = false;
    var closeBtn = modal.querySelector("#babelPopupClose");
    if (closeBtn) {
      window.setTimeout(function () {
        closeBtn.focus();
      }, 15);
    }
    announce("Opened enlarged diagram: " + (titleText || ""));
  }

  function closePopupModal() {
    var modal = document.getElementById("babelPopupModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    var bodyEl = modal.querySelector("#babelPopupBody");
    if (bodyEl) bodyEl.innerHTML = "";
    if (lastPopupTrigger && document.contains(lastPopupTrigger) && typeof lastPopupTrigger.focus === "function") {
      try {
        lastPopupTrigger.focus({ preventScroll: true });
      } catch (e) {
        lastPopupTrigger.focus();
      }
    }
    lastPopupTrigger = null;
  }

  function openExampleLensModal(tierId, exIdx, triggerEl) {
    var tier = null;
    for (var i = 0; i < DATA.tiers.length; i++) {
      if (String(DATA.tiers[i].id) === String(tierId)) {
        tier = DATA.tiers[i];
        break;
      }
    }
    if (!tier) return;
    var ex = (tier.everyday_examples || [])[exIdx];
    if (!ex) return;

    lastPopupTrigger = triggerEl || document.activeElement;
    var modal = ensurePopupModal();
    var titleEl = modal.querySelector("#babelPopupTitle");
    var badgeEl = modal.querySelector("#babelPopupBadge");
    var bodyEl = modal.querySelector("#babelPopupBody");

    if (badgeEl) badgeEl.textContent = (tier.scale_label || "") + " · " + (ex.tag || "Deeper Lens");
    if (titleEl) titleEl.textContent = ex.title || "Deeper Lens & History";

    var lpIdx = typeof ex.local_pattern_idx === "number" ? ex.local_pattern_idx : (exIdx % Math.max(1, (tier.local_patterns || []).length));
    var lp = (tier.local_patterns || [])[lpIdx];
    var hg = tier.hunter_gatherer_core || {};

    var rmCard = null;
    if (ex.read_more_id && DATA.read_more) {
      for (var r = 0; r < DATA.read_more.length; r++) {
        if (DATA.read_more[r].id === ex.read_more_id) {
          rmCard = DATA.read_more[r];
          break;
        }
      }
    }

    var parts = [];
    if (lp) {
      var lpName = lp.local_name || lp.name || lp.label || "";
      var lpDesc = lp.one_liner || lp.local_meaning || lp.desc || lp.explanation || "";
      parts.push(
        '<div class="babel-lens-section">' +
          '<span class="eyebrow">Local Term &amp; Mechanism</span>' +
          '<h4>' + esc(lpName) + '</h4>' +
          (lpDesc ? '<p>' + escProse(lpDesc) + '</p>' : "") +
        '</div>'
      );
    }

    if (hg.plukker_zijde || hg.jager_zijde || hg.mens_achter_machine) {
      parts.push(
        '<div class="babel-lens-section">' +
          '<span class="eyebrow">' + esc(UI.coreTitle || "Settler vs. Mover Lens") + '</span>' +
          '<div class="babel-diptych">' +
            '<div class="babel-diptych-card"><h4>' + esc(UI.pickerLabel) + '</h4><p>' + esc(hg.plukker_zijde || "") + '</p></div>' +
            '<div class="babel-diptych-card"><h4>' + esc(UI.hunterLabel) + '</h4><p>' + esc(hg.jager_zijde || "") + '</p></div>' +
          '</div>' +
          (hg.mens_achter_machine ? '<div class="babel-human-bar"><strong>' + esc(UI.humanLabel) + ':</strong> ' + esc(hg.mens_achter_machine) + '</div>' : "") +
        '</div>'
      );
    }

    if (rmCard) {
      var timelineHtml = "";
      var rmSteps = rmCard.milestones || rmCard.timeline || [];
      if (rmSteps.length) {
        timelineHtml = '<ul class="babel-lens-timeline">' +
          rmSteps.map(function (step) {
            return '<li><strong>' + esc(step.year || "") + ':</strong> ' + escProse(step.label || step.text || step.event || "") + '</li>';
          }).join("") +
        '</ul>';
      }
      parts.push(
        '<div class="babel-lens-section">' +
          '<span class="eyebrow">Historical Context</span>' +
          '<h4>' + esc(rmCard.title || "") + '</h4>' +
          (rmCard.summary ? '<p>' + esc(rmCard.summary) + '</p>' : "") +
          timelineHtml +
        '</div>'
      );
    }

    if (bodyEl) {
      bodyEl.innerHTML = parts.join("");
    }
    modal.hidden = false;
    var closeBtn = modal.querySelector("#babelPopupClose");
    if (closeBtn) {
      window.setTimeout(function () { closeBtn.focus(); }, 15);
    }
    announce("Opened deeper lens: " + (ex.title || ""));
  }

  function renderDistanceMeter(tierIdx, zoomDistance) {
    var bars = "";
    for (var i = 0; i < TOTAL_SCALES; i++) {
      var cls = "babel-dist-tick" + (i < tierIdx ? " is-past" : "") + (i === tierIdx ? " is-active" : "");
      bars += '<span class="' + cls + '" style="height:' + (8 + i * 3) + 'px"></span>';
    }
    return (
      '<div class="babel-distance-bar" aria-hidden="true">' +
        '<span class="babel-dist-tower">' + bars + '</span>' +
        '<span class="babel-dist-text">' + esc(UI.distanceLabel + ": " + (zoomDistance || "")) + '</span>' +
      '</div>'
    );
  }

  function renderFlagTile(code, badgeText, extraCls) {
    var item = FLAG_BY_CODE[code];
    if (!item) return "";
    var nm = flagName(item);
    return (
      '<button type="button" class="babel-flag-tile' + (extraCls ? " " + extraCls : "") + '" ' +
        'data-flag-popup="' + esc(item.code) + '" data-flag-badge="' + esc(badgeText || "") + '" aria-label="' + esc(nm) + ' — open story popup">' +
        '<span class="babel-flag-frame">' +
          '<img class="babel-flag-img" src="' + esc(item.file) + '" alt="' + esc(nm) + '" loading="lazy" width="60" height="40"/>' +
        '</span>' +
        '<span class="babel-flag-meta">' +
          '<span class="babel-flag-name">' + esc(nm) + '</span>' +
          (badgeText ? '<span class="babel-flag-badge">' + esc(badgeText) + '</span>' : "") +
        '</span>' +
        '<span class="babel-flag-plus" aria-hidden="true">+</span>' +
      '</button>'
    );
  }

  function renderTopOfFlagsLink(targetId) {
    return (
      '<div class="babel-top-flags-row">' +
        '<a class="babel-top-flags-link" href="#' + esc(targetId) + '" data-scroll-target="' + esc(targetId) + '">' + esc(UI.topOfFlags) + '</a>' +
      '</div>'
    );
  }

  function wrapZoomableSvg(svgHtml, diagTitle, diagId) {
    return (
      '<div class="babel-diagram-frame is-zoomable" role="button" tabindex="0" data-enlarge-svg="' + esc(diagId) + '" ' +
        'data-diag-title="' + esc(diagTitle) + '" aria-label="Tap to enlarge diagram: ' + esc(diagTitle) + '">' +
        svgHtml +
        '<span class="babel-zoom-badge" aria-hidden="true">' + esc(UI.tapToEnlarge) + '</span>' +
      '</div>'
    );
  }

  function renderTier1ProjectionCard() {
    var projSvg =
      '<svg class="babel-stage-svg" id="babelMechL1Svg" viewBox="0 0 640 210" role="img" aria-label="2D versus 3D perspective projection diagram">' +
        '<rect x="12" y="12" width="616" height="186" rx="12" class="bsvg-panel"/>' +
        '<rect x="30" y="38" width="132" height="124" rx="8" class="bsvg-box"/>' +
        '<circle cx="96" cy="96" r="34" class="bsvg-proj-shape"/>' +
        '<text x="96" y="148" text-anchor="middle" class="bsvg-small">Circle (2D)</text>' +
        '<text x="96" y="30" text-anchor="middle" class="bsvg-muted">View A</text>' +
        '<line x1="162" y1="66" x2="268" y2="66" class="bsvg-proj-ray"/>' +
        '<line x1="162" y1="128" x2="268" y2="128" class="bsvg-proj-ray"/>' +
        '<ellipse cx="284" cy="97" rx="16" ry="32" class="bsvg-proj-cyl"/>' +
        '<rect x="284" y="65" width="72" height="64" class="bsvg-proj-cyl"/>' +
        '<ellipse cx="356" cy="97" rx="16" ry="32" class="bsvg-proj-cyl"/>' +
        '<text x="320" y="152" text-anchor="middle" class="bsvg-title">3D Object</text>' +
        '<line x1="372" y1="66" x2="478" y2="66" class="bsvg-proj-ray"/>' +
        '<line x1="372" y1="128" x2="478" y2="128" class="bsvg-proj-ray"/>' +
        '<rect x="478" y="38" width="132" height="124" rx="8" class="bsvg-box"/>' +
        '<rect x="508" y="65" width="72" height="64" rx="3" class="bsvg-proj-shape"/>' +
        '<text x="544" y="148" text-anchor="middle" class="bsvg-small">Rectangle (2D)</text>' +
        '<text x="544" y="30" text-anchor="middle" class="bsvg-muted">View B</text>' +
      '</svg>';
    return (
      '<div class="babel-mech-card" id="babelMechL1Card">' +
        wrapZoomableSvg(projSvg, "2D Shadows vs. 3D Reality", "mech-l1-2d3d") +
        '<p class="babel-mech-caption">One fixed angle sees only a flat 2D shadow, while combining both angles reveals the real 3D object.</p>' +
      '</div>'
    );
  }

  function renderTier3FrameworkCard() {
    var fwSvg =
      '<svg class="babel-stage-svg" id="babelMechL3Svg" viewBox="0 0 640 220" role="img" aria-label="National framework law above Municipality A and Municipality B">' +
        '<rect x="12" y="12" width="616" height="196" rx="12" class="bsvg-panel"/>' +
        '<rect x="32" y="26" width="576" height="38" rx="8" class="bsvg-box is-lit"/>' +
        '<text x="320" y="50" text-anchor="middle" class="bsvg-title">National framework</text>' +
        '<rect x="32" y="82" width="264" height="108" rx="10" class="bsvg-ok-flow"/>' +
        '<text x="164" y="108" text-anchor="middle" class="bsvg-title">Municipality A</text>' +
        '<text x="164" y="132" text-anchor="middle" class="bsvg-small">Active support</text>' +
        '<text x="164" y="156" text-anchor="middle" class="bsvg-muted">Local rules A</text>' +
        '<line x1="320" y1="76" x2="320" y2="194" class="bsvg-wall" stroke-dasharray="6 4"/>' +
        '<rect x="344" y="82" width="264" height="108" rx="10" class="bsvg-stop-flow"/>' +
        '<text x="476" y="108" text-anchor="middle" class="bsvg-title">Municipality B</text>' +
        '<text x="476" y="132" text-anchor="middle" class="bsvg-small">New check / pause</text>' +
        '<text x="476" y="156" text-anchor="middle" class="bsvg-muted">Local rules B</text>' +
        '<line x1="244" y1="136" x2="392" y2="136" class="bsvg-arrow is-lit"/>' +
        '<polygon points="398,136 386,130 386,142" class="bsvg-arrowhead"/>' +
        '<circle cx="240" cy="136" r="7" class="bsvg-proj-cyl"/>' +
        '<rect x="292" y="112" width="56" height="20" rx="6" class="bsvg-box"/>' +
        '<text x="320" y="126" text-anchor="middle" class="bsvg-small">5 km</text>' +
      '</svg>';
    return (
      '<div class="babel-mech-card" id="babelMechL3Card">' +
        wrapZoomableSvg(fwSvg, "National Framework vs. Local Municipal Rules", "mech-l3-framework") +
        '<p class="babel-mech-caption">One national framework sits above both towns, yet moving five kilometres from Municipality A to Municipality B can halt support under different local rules.</p>' +
      '</div>'
    );
  }

  function renderTier4GridCard() {
    var gridSvg =
      '<svg class="babel-stage-svg" id="babelMechL4Svg" viewBox="0 0 640 216" role="img" aria-label="Daily life radius overlaid on a 2x2 regional grid">' +
        '<rect x="12" y="12" width="616" height="192" rx="12" class="bsvg-panel"/>' +
        '<rect x="120" y="26" width="198" height="78" rx="6" class="bsvg-box"/>' +
        '<rect x="322" y="26" width="198" height="78" rx="6" class="bsvg-box"/>' +
        '<rect x="120" y="108" width="198" height="78" rx="6" class="bsvg-box"/>' +
        '<rect x="322" y="108" width="198" height="78" rx="6" class="bsvg-box"/>' +
        '<text x="164" y="50" text-anchor="middle" class="bsvg-muted">Region A</text>' +
        '<text x="476" y="50" text-anchor="middle" class="bsvg-muted">Region B</text>' +
        '<text x="164" y="174" text-anchor="middle" class="bsvg-muted">Region C</text>' +
        '<text x="476" y="174" text-anchor="middle" class="bsvg-muted">Region D</text>' +
        '<circle cx="320" cy="106" r="62" class="bsvg-life-circle"/>' +
        '<text x="320" y="102" text-anchor="middle" class="bsvg-title">Daily life radius</text>' +
        '<text x="320" y="122" text-anchor="middle" class="bsvg-small">30 to 50 km</text>' +
      '</svg>';
    return (
      '<div class="babel-mech-card" id="babelMechL4Card">' +
        wrapZoomableSvg(gridSvg, "Daily Life Radius on an Administrative Grid", "mech-l4-grid") +
        '<p class="babel-mech-caption">Work, schooling, and care form one smooth daily circle, even when internal provincial or regional lines cut that circle into four separate jurisdictions.</p>' +
      '</div>'
    );
  }

  function renderTier1Stage(tier) {
    var leftSvg =
      '<svg class="babel-stage-svg" viewBox="0 0 320 156" role="img" aria-label="' + esc(UI.t1LeftHead) + '">' +
        '<rect x="6" y="6" width="308" height="144" rx="10" class="bsvg-panel"/>' +
        '<rect x="20" y="20" width="66" height="24" rx="3" class="bsvg-brick"/>' +
        '<rect x="92" y="20" width="66" height="24" rx="3" class="bsvg-brick is-lit"/>' +
        '<rect x="164" y="20" width="66" height="24" rx="3" class="bsvg-brick"/>' +
        '<rect x="236" y="20" width="64" height="24" rx="3" class="bsvg-brick"/>' +
        '<rect x="20" y="50" width="38" height="24" rx="3" class="bsvg-brick"/>' +
        '<rect x="64" y="50" width="66" height="24" rx="3" class="bsvg-brick"/>' +
        '<rect x="136" y="50" width="66" height="24" rx="3" class="bsvg-brick is-lit"/>' +
        '<rect x="208" y="50" width="92" height="24" rx="3" class="bsvg-brick"/>' +
        '<rect x="20" y="80" width="76" height="24" rx="3" class="bsvg-brick"/>' +
        '<rect x="102" y="80" width="66" height="24" rx="3" class="bsvg-brick"/>' +
        '<rect x="174" y="80" width="126" height="24" rx="3" class="bsvg-brick"/>' +
        '<text x="160" y="130" text-anchor="middle" class="bsvg-small">' + esc(UI.t1WallLabel + " · " + UI.t1CoffeeLabel) + '</text>' +
      '</svg>';

    var rightSvg =
      '<svg class="babel-stage-svg" viewBox="0 0 320 156" role="img" aria-label="' + esc(UI.t1RightHead) + '">' +
        '<rect x="6" y="6" width="308" height="144" rx="10" class="bsvg-panel"/>' +
        '<rect x="22" y="24" width="276" height="44" rx="8" class="bsvg-box"/>' +
        '<line x1="38" y1="46" x2="178" y2="46" class="bsvg-arrow"/>' +
        '<line x1="184" y1="32" x2="184" y2="60" class="bsvg-wall"/>' +
        '<text x="242" y="50" text-anchor="middle" class="bsvg-small">EITHER / OR</text>' +
        '<text x="160" y="82" text-anchor="middle" class="bsvg-muted">' + esc(UI.t1SerialLbl) + '</text>' +
        '<rect x="22" y="92" width="276" height="36" rx="8" class="bsvg-box is-lit"/>' +
        '<line x1="38" y1="110" x2="274" y2="110" class="bsvg-arrow is-lit"/>' +
        '<polygon points="282,110 270,104 270,116" class="bsvg-arrowhead"/>' +
        '<text x="160" y="142" text-anchor="middle" class="bsvg-small">' + esc(UI.t1ParallelLbl) + '</text>' +
      '</svg>';

    return (
      renderTier1ProjectionCard() +
      '<div class="babel-t1-grid">' +
        '<div class="babel-t1-panel">' +
          '<h4>' + esc(UI.t1LeftHead) + '</h4>' +
          wrapZoomableSvg(leftSvg, UI.t1LeftHead, "t1-left") +
        '</div>' +
        '<div class="babel-t1-panel">' +
          '<h4>' + esc(UI.t1RightHead) + '</h4>' +
          wrapZoomableSvg(rightSvg, UI.t1RightHead, "t1-right") +
        '</div>' +
      '</div>'
    );
  }

  function renderNestAtlasStage(tier) {
    var na = tier.nest_atlas;
    if (!na || !na.nl || !na.be) return "";
    var nlData = na.nl;
    var beData = na.be;

    var nlStatusMap = {
      nl_prov_fryslan: UI.t4Part3Badge,
      nl_prov_groningen: UI.t4Part2Badge,
      nl_prov_drenthe: UI.t4Part2Badge,
      nl_prov_overijssel: UI.t4Part2Badge,
      nl_prov_limburg: UI.t4Part2Badge,
      nl_prov_zeeland: UI.t4UnderdogZeeland,
      nl_prov_noord_brabant: UI.t4UnderdogBrabant
    };
    var nlClsMap = {
      nl_prov_fryslan: "is-part3",
      nl_prov_groningen: "is-part2",
      nl_prov_drenthe: "is-part2",
      nl_prov_overijssel: "is-part2",
      nl_prov_limburg: "is-part2",
      nl_prov_zeeland: "is-underdog",
      nl_prov_noord_brabant: "is-underdog"
    };

    var nlTiles = (nlData.flag_codes || []).map(function (code) {
      return renderFlagTile(code, "", "");
    }).join("");

    var beRegTiles = (beData.region_flag_codes || []).map(function (code) {
      return renderFlagTile(code, "", "is-part3");
    }).join("");
    var beProvTiles = (beData.province_flag_codes || []).map(function (code) {
      return renderFlagTile(code, "", "");
    }).join("");
    var beEncTiles = (beData.enclave_flag_codes || []).map(function (code) {
      return renderFlagTile(code, "", "is-underdog");
    }).join("");

    var nlCountry = nlData.country_name || "The Netherlands";
    var nlSub = nlData.subtitle || "12 Provinces · 1 Language";
    var beCountry = beData.country_name || "Belgium";
    var beSub = beData.subtitle || "3 Regions · 3 Communities · 10 Provinces";

    var panEuStrip =
      '<div class="babel-t4-paneu-strip" aria-label="Pan-European cross-border basins">' +
        '<div class="babel-t4-paneu-card"><span>FR · DE · CH</span><strong>Upper Rhine: Alsace, Baden &amp; Basel</strong><p>One Alemannic Rhine basin split across three national social and tax regimes.</p></div>' +
        '<div class="babel-t4-paneu-card"><span>IT · AT</span><strong>Brenner Corridor: South Tyrol &amp; Tyrol</strong><p>One Alpine valley and shared heritage divided across Austrian and Italian funds.</p></div>' +
        '<div class="babel-t4-paneu-card"><span>ES · FR</span><strong>Pyrenees: Basque Country &amp; Catalonia</strong><p>Two living linguistic nations spanning both sides of the Spanish–French border.</p></div>' +
      '</div>';

    return (
      renderTier4GridCard() +
      panEuStrip +
      '<p class="babel-stage-hint-line">' + esc(UI.t4ClickHint) + '</p>' +
      '<div class="babel-nest-grid">' +
        '<section class="babel-nest-col babel-nest-nl" aria-label="' + esc(nlCountry) + '">' +
          '<div class="babel-nest-head" id="flags-top-nl">' +
            '<button type="button" class="babel-hero-flag-btn" data-flag-popup="eu_NL" aria-label="Netherlands national flag story">' +
              '<img class="babel-head-flag" src="../assets/vlaggen/flag_netherlands.svg" alt="Netherlands" width="42" height="28"/>' +
            '</button>' +
            '<div class="babel-nest-title-wrap">' +
              '<h4>' + esc(nlCountry) + '</h4>' +
              '<p class="babel-nest-sub">' + esc(nlSub) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="babel-flag-wall is-compact">' + nlTiles + '</div>' +
          renderTopOfFlagsLink("flags-top-nl") +
          '<div class="babel-nest-notes">' +
            '<p><strong>1:</strong> ' + esc(nlData.official_languages) + '</p>' +
            '<p><strong>2:</strong> ' + esc(nlData.cultural_regional_languages) + '</p>' +
            (Array.isArray(nlData.language_groups) && nlData.language_groups.length
              ? '<ul class="babel-nest-groups-list">' +
                  nlData.language_groups.map(function (g) {
                    return '<li><strong>' + esc(g.name) + ':</strong> ' + esc(g.detail) + '</li>';
                  }).join("") +
                '</ul>'
              : "") +
          '</div>' +
        '</section>' +

        '<section class="babel-nest-col babel-nest-be" aria-label="' + esc(beCountry) + '">' +
          '<div class="babel-nest-head" id="flags-top-be">' +
            '<button type="button" class="babel-hero-flag-btn" data-flag-popup="eu_BE" aria-label="Belgium national flag story">' +
              '<img class="babel-head-flag" src="../assets/vlaggen/flag_belgium.svg" alt="Belgium" width="42" height="28"/>' +
            '</button>' +
            '<div class="babel-nest-title-wrap">' +
              '<h4>' + esc(beCountry) + '</h4>' +
              '<p class="babel-nest-sub">' + esc(beSub) + '</p>' +
            '</div>' +
          '</div>' +
          '<p class="babel-subwall-label">' + esc(UI.t4BeSubRegions) + '</p>' +
          '<div class="babel-flag-wall is-compact">' + beRegTiles + '</div>' +
          '<p class="babel-subwall-label">' + esc(UI.t4BeSubProvs) + '</p>' +
          '<div class="babel-flag-wall is-compact">' + beProvTiles + '</div>' +
          '<p class="babel-subwall-label">' + esc(UI.t4BeSubEnclaves) + '</p>' +
          '<div class="babel-flag-wall is-compact">' + beEncTiles + '</div>' +
          renderTopOfFlagsLink("flags-top-be") +
          '<div class="babel-nest-notes">' +
            '<p>' + esc(beData.language_areas) + '</p>' +
            '<ul class="babel-facility-list">' +
              (beData.facility_breakdown || []).map(function (line) {
                return '<li>' + esc(line) + '</li>';
              }).join("") +
            '</ul>' +
          '</div>' +
        '</section>' +
      '</div>' +
      (na.stats_footnote ? '<p class="babel-nest-footnote">' + esc(na.stats_footnote) + '</p>' : "") +

      (na.shared_conclusion
        ? '<div class="babel-nest-conclusion"><p><strong>Shared lesson (Netherlands 1579 &amp; Belgium):</strong> ' + esc(na.shared_conclusion) + '</p></div>'
        : "")
    );
  }

  function renderDoubleParadoxSection(dp) {
    var cards = (dp.cards || []).map(function (c, idx) {
      return (
        '<button type="button" class="babel-paradox-region-card" data-open-paradox-card="' + idx + '" aria-label="' + esc(c.title) + ' — open border story">' +
          '<span class="babel-paradox-region-flags">' + esc(c.flags_label || "") + '</span>' +
          '<strong class="babel-paradox-region-title">' + esc(c.title) + '</strong>' +
          '<span class="babel-paradox-region-short">' + esc(c.short) + '</span>' +
          '<span class="babel-paradox-region-cta" aria-hidden="true">Read border story &#8599;</span>' +
        '</button>'
      );
    }).join("");
    return (
      '<section class="babel-double-paradox" aria-label="' + esc(dp.title) + '">' +
        '<div class="babel-double-paradox-head">' +
          '<span class="eyebrow">' + esc(dp.eyebrow || "Cross-Border Reality") + '</span>' +
          '<h4>' + esc(dp.title) + '</h4>' +
          (dp.intro ? '<p class="babel-double-paradox-intro">' + esc(dp.intro) + '</p>' : "") +
        '</div>' +
        '<div class="babel-double-paradox-grid">' + cards + '</div>' +
        (dp.why_matters ? renderWhyMattersBlock(dp.why_matters) : "") +
        (dp.conclusion ? '<p class="babel-double-paradox-conclusion">' + esc(dp.conclusion) + '</p>' : "") +
      '</section>'
    );
  }

    function renderWhyMattersBlock(wm) {
    if (!wm) return "";
    var wmCards = (wm.cards || []).map(function (c) {
      return (
        '<article class="babel-why-card">' +
          '<span class="babel-why-badge">' + esc(c.badge || "") + '</span>' +
          '<h5>' + esc(c.title || "") + '</h5>' +
          '<p>' + escProse(c.body || "") + '</p>' +
        '</article>'
      );
    }).join("");
    return (
      '<div class="babel-why-matters">' +
        '<div class="babel-why-head">' +
          '<span class="eyebrow">' + esc(wm.eyebrow || "Institutional Impact") + '</span>' +
          '<h5>' + esc(wm.title || "") + '</h5>' +
        '</div>' +
        '<div class="babel-why-grid">' + wmCards + '</div>' +
        (wm.closing ? '<p class="babel-why-closing">' + esc(wm.closing) + '</p>' : "") +
      '</div>'
    );
  }

function openDoubleParadoxModal(cardIdx, triggerEl) {
    var t4 = DATA.tiers[3];
    var dp = t4 && t4.nest_atlas && t4.nest_atlas.double_paradox;
    var card = dp && dp.cards ? dp.cards[cardIdx] : null;
    if (!card) return;
    lastPopupTrigger = triggerEl || document.activeElement;
    var modal = ensurePopupModal();
    var titleEl = modal.querySelector("#babelPopupTitle");
    var badgeEl = modal.querySelector("#babelPopupBadge");
    var bodyEl = modal.querySelector("#babelPopupBody");
    if (badgeEl) badgeEl.textContent = "Double Paradox · " + (card.flags_label || "");
    if (titleEl) titleEl.textContent = card.title || "";
    if (bodyEl) {
      bodyEl.innerHTML =
        '<div class="babel-lens-section">' +
          '<p><strong>' + esc(card.short || "") + '</strong></p>' +
          '<p>' + esc(card.detail || "") + '</p>' +
        '</div>';
    }
    modal.hidden = false;
    var closeBtn = modal.querySelector("#babelPopupClose");
    if (closeBtn) {
      window.setTimeout(function () { closeBtn.focus(); }, 15);
    }
    announce("Opened border region story: " + (card.title || ""));
  }

    function renderTier5PillarPanel(tier, activeIdx) {
    var pillars = tier.pillars || [];
    if (!pillars.length) return "";
    var idx = ((activeIdx || 0) % pillars.length + pillars.length) % pillars.length;
    var p = pillars[idx];
    return (
      '<section class="babel-t5-pillar-panel" aria-live="polite" aria-label="' + esc(p.label) + ' details">' +
        '<div class="babel-t5-pillar-head">' +
          '<span class="babel-t5-pillar-tag">' + esc(p.tag || ("Pillar " + (idx + 1) + " of " + pillars.length)) + '</span>' +
          '<h4>' + esc(p.label) + '</h4>' +
        '</div>' +
        '<div class="babel-t5-pillar-grid">' +
          '<article class="babel-t5-pillar-card">' +
            '<h5>History &amp; Legal Frame</h5>' +
            '<p>' + escProse(p.history_legal || "") + '</p>' +
          '</article>' +
          '<article class="babel-t5-pillar-card">' +
            '<h5>How the Network Works</h5>' +
            '<p>' + escProse(p.network_reality || "") + '</p>' +
          '</article>' +
          '<article class="babel-t5-pillar-card">' +
            '<h5>In Practice Across the EU</h5>' +
            '<p>' + escProse(p.eu_practice || "") + '</p>' +
          '</article>' +
        '</div>' +
      '</section>'
    );
  }

  function renderTier5ZonesMap(tier) {
    var iz = tier.internal_zones;
    if (!iz || !Array.isArray(iz.zones) || !iz.zones.length) return "";
    var idx = ((state.t5ZoneIdx || 0) % iz.zones.length + iz.zones.length) % iz.zones.length;
    var z = iz.zones[idx];
    var tabsHtml = iz.zones.map(function (item, i) {
      var active = i === idx;
      return '<button type="button" class="babel-chip-btn babel-zone-tab' + (active ? " is-active" : "") + '" data-t5-zone="' + i + '" aria-pressed="' + (active ? "true" : "false") + '">' + esc(item.short || item.label) + '</button>';
    }).join("");

    var mapHtml = (window.EUZonesMap && typeof window.EUZonesMap.renderSvg === "function")
      ? window.EUZonesMap.renderSvg({
          idPrefix: "t5z-" + z.id,
          activeCodes: z.codes || [],
          secondaryCodes: z.secondaryCodes || [],
          showMicroMarkers: false,
          ariaLabel: z.label + " highlighted on fixed European map",
          legend: z.legend || []
        })
      : "";

    var p = z.pillars || {};
    return (
      '<section class="babel-zones-section" aria-label="' + esc(iz.title) + '">' +
        '<div class="babel-zones-head">' +
          '<span class="eyebrow">' + esc(iz.eyebrow || "Inside the EU-27") + '</span>' +
          '<h4>' + esc(iz.title) + '</h4>' +
          (iz.intro ? '<p class="babel-zones-intro">' + esc(iz.intro) + '</p>' : "") +
        '</div>' +
        '<div class="babel-stage-controls babel-zone-tabs" role="group" aria-label="Select internal EU-27 zone">' + tabsHtml + '</div>' +
        '<div class="babel-zones-layout">' +
          '<div class="babel-zones-map-col">' + mapHtml + '</div>' +
          '<div class="babel-zone-panel" aria-live="polite">' +
            '<h5 class="babel-zone-panel-title">' + esc(z.label) + '</h5>' +
            '<div class="babel-zone-facts">' +
              '<div class="babel-zone-fact"><strong>History &amp; Why Founded</strong><p>' + esc(z.history || "") + '</p></div>' +
              '<div class="babel-zone-fact"><strong>Key Accords Meant to Ease Daily Life</strong><p>' + esc(z.accords || "") + '</p></div>' +
              '<div class="babel-zone-fact is-contrast"><strong>Reality vs. Promise</strong><p>' + esc(z.reality || "") + '</p></div>' +
            '</div>' +
            '<div class="babel-zone-pillars">' +
              '<div><span>Health</span><p>' + esc(p.health || "") + '</p></div>' +
              '<div><span>Work</span><p>' + esc(p.work || "") + '</p></div>' +
              '<div><span>Pensions</span><p>' + esc(p.pensions || "") + '</p></div>' +
              '<div><span>Tax</span><p>' + esc(p.tax || "") + '</p></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderTier5VsTable(tier) {
    var vs = tier.human_vs_material;
    if (!vs || !Array.isArray(vs.rows)) return "";
    var rowsHtml = vs.rows.map(function (r) {
      return (
        '<tr>' +
          '<th scope="row" class="babel-t5-vs-domain">' + esc(r.domain) + '</th>' +
          '<td class="babel-t5-vs-human"><span class="babel-t5-pill is-manual">Manual</span> ' + escProse(r.human) + '</td>' +
          '<td class="babel-t5-vs-fiscal"><span class="babel-t5-pill is-auto">Automatic</span> ' + escProse(r.fiscal) + '</td>' +
        '</tr>'
      );
    }).join("");
    return (
      '<section class="babel-t5-vs-wrap" aria-label="' + esc(vs.title || "Human Life vs. Material and Fiscal Flows") + '">' +
        '<div class="babel-t5-vs-head">' +
          '<span class="eyebrow">' + esc(vs.eyebrow || "Asymmetry at a Glance") + '</span>' +
          '<h4>' + esc(vs.title || "Human Life vs. Material &amp; Fiscal Flows") + '</h4>' +
          (vs.intro ? '<p class="babel-t5-vs-intro">' + esc(vs.intro) + '</p>' : "") +
        '</div>' +
        '<div class="babel-t5-vs-scroll">' +
          '<table class="babel-t5-vs-table">' +
            '<thead>' +
              '<tr>' +
                '<th scope="col">' + esc(vs.col_domain || "Life Domain") + '</th>' +
                '<th scope="col">' + esc(vs.col_human || "Human &amp; Daily Needs") + '</th>' +
                '<th scope="col">' + esc(vs.col_fiscal || "Financial &amp; Fiscal Data") + '</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
        (vs.closing ? '<p class="babel-t5-vs-closing">' + esc(vs.closing) + '</p>' : "") +
        (tier.enforcement_asymmetry && tier.enforcement_asymmetry.body ? '<div class="choice-card" style="margin-top:0.85rem;cursor:default;">' +'<h5 style="margin:0 0 0.35rem 0;font-size:0.98rem;">' + esc(tier.enforcement_asymmetry.title || '') + '</h5>' +'<p style="margin:0;">' + esc(tier.enforcement_asymmetry.body) + '</p>' +(tier.enforcement_asymmetry.mirror_body ? '<p style="margin:0.6rem 0 0 0;"><strong>' + esc(tier.enforcement_asymmetry.mirror_label || '') + '</strong> ' + esc(tier.enforcement_asymmetry.mirror_body) + '</p>' : '') +(tier.enforcement_asymmetry.time_body ? '<p style="margin:0.6rem 0 0 0;"><strong>' + esc(tier.enforcement_asymmetry.time_label || '') + '</strong> ' + esc(tier.enforcement_asymmetry.time_body) + '</p>' : '') +(tier.enforcement_asymmetry.deadline_table && Array.isArray(tier.enforcement_asymmetry.deadline_table.rows) ? '<h6 style="margin:0.9rem 0 0.45rem 0;font-size:0.94rem;">' + esc(tier.enforcement_asymmetry.deadline_table.title || '') + '</h6>' + '<div class="babel-t5-vs-scroll"><table class="babel-t5-vs-table"><thead><tr>' + '<th scope="col">' + esc(tier.enforcement_asymmetry.deadline_table.col_sector || 'Sector') + '</th>' + '<th scope="col">' + esc(tier.enforcement_asymmetry.deadline_table.col_citizen || 'Citizen') + '</th>' + '<th scope="col">' + esc(tier.enforcement_asymmetry.deadline_table.col_institution || 'Institution') + '</th>' + '</tr></thead><tbody>' + tier.enforcement_asymmetry.deadline_table.rows.map(function(r){ return '<tr><td><strong>' + esc(r.sector || '') + '</strong></td><td>' + esc(r.citizen || '') + '</td><td>' + esc(r.institution || '') + '</td></tr>'; }).join('') + '</tbody></table></div>' : '') +(tier.enforcement_asymmetry.banking_contradiction && tier.enforcement_asymmetry.banking_contradiction.body ? '<div class="choice-card" style="margin-top:0.85rem;cursor:default;"><h6 style="margin:0 0 0.35rem 0;font-size:0.94rem;">' + esc(tier.enforcement_asymmetry.banking_contradiction.title || '') + '</h6><p style="margin:0;">' + esc(tier.enforcement_asymmetry.banking_contradiction.body) + '</p></div>' : '') +(tier.enforcement_asymmetry.eu_deadline_table && Array.isArray(tier.enforcement_asymmetry.eu_deadline_table.rows) ? '<h6 style="margin:1rem 0 0.45rem 0;font-size:0.94rem;">' + esc(tier.enforcement_asymmetry.eu_deadline_table.title || '') + '</h6>' + '<div class="babel-t5-vs-scroll"><table class="babel-t5-vs-table"><thead><tr>' + '<th scope="col">' + esc(tier.enforcement_asymmetry.eu_deadline_table.col_country || 'Country or Bloc') + '</th>' + '<th scope="col">' + esc(tier.enforcement_asymmetry.eu_deadline_table.col_citizen || 'Citizen') + '</th>' + '<th scope="col">' + esc(tier.enforcement_asymmetry.eu_deadline_table.col_institution || 'Institution') + '</th>' + '</tr></thead><tbody>' + tier.enforcement_asymmetry.eu_deadline_table.rows.map(function(r){ return '<tr><td><strong>' + esc(r.country || '') + '</strong></td><td>' + esc(r.citizen || '') + '</td><td>' + esc(r.institution || '') + '</td></tr>'; }).join('') + '</tbody></table></div>' + (tier.enforcement_asymmetry.eu_deadline_table.closing ? '<p style="margin:0.65rem 0 0 0;">' + esc(tier.enforcement_asymmetry.eu_deadline_table.closing) + '</p>' : '') : '') +'</div>' : "") +
      '</section>'
    );
  }

    function renderTier6HistoricalBridge(hb) {
    if (!hb || !hb.body) return "";
    return (
      '<section class="babel-t6-bridge" aria-label="' + esc(hb.title || "Historical Origin") + '">' +
        '<span class="eyebrow">' + esc(hb.eyebrow || "Historical Origin") + '</span>' +
        '<h4>' + esc(hb.title || "") + '</h4>' +
        '<p>' + esc(hb.body) + '</p>' +
      '</section>'
    );
  }

  function renderTier6FourPillarTable(fp) {
    if (!fp || !Array.isArray(fp.rows)) return "";
    var rowsHtml = fp.rows.map(function (r) {
      return (
        '<tr>' +
          '<th scope="row" class="babel-t6-fp-pillar">' + esc(r.pillar) + '</th>' +
          '<td>' + escProse(r.us) + '</td>' +
          '<td>' + escProse(r.eu) + '</td>' +
        '</tr>'
      );
    }).join("");
    return (
      '<section class="babel-t6-fp-wrap" aria-label="' + esc(fp.title || "Four-Pillar Comparison") + '">' +
        '<div class="babel-t6-fp-head">' +
          '<span class="eyebrow">' + esc(fp.eyebrow || "Same 4 Pillars as Level 5") + '</span>' +
          '<h4>' + esc(fp.title || "") + '</h4>' +
          (fp.intro ? '<p class="babel-t6-fp-intro">' + esc(fp.intro) + '</p>' : "") +
        '</div>' +
        '<div class="babel-t6-fp-scroll">' +
          '<table class="babel-t6-fp-table">' +
            '<thead>' +
              '<tr>' +
                '<th scope="col">' + esc(fp.col_pillar || "Pillar") + '</th>' +
                '<th scope="col">' + esc(fp.col_us || "United States") + '</th>' +
                '<th scope="col">' + esc(fp.col_eu || "European Union") + '</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>'
    );
  }

  function renderTier6TransatlanticCards(tf) {
    if (!tf || !Array.isArray(tf.cards)) return "";
    var cardsHtml = tf.cards.map(function (c) {
      return (
        '<article class="babel-t6-friction-card">' +
          '<span class="babel-t6-friction-tag">' + esc(c.tag || "") + '</span>' +
          '<h5>' + esc(c.title || "") + '</h5>' +
          '<p>' + escProse(c.body || "") + '</p>' +
        '</article>'
      );
    }).join("");
    return (
      '<section class="babel-t6-friction-wrap" aria-label="' + esc(tf.title || "When the Two Blocs Meet in Everyday Life") + '">' +
        '<div class="babel-t6-friction-head">' +
          '<span class="eyebrow">' + esc(tf.eyebrow || "Transatlantic Reality") + '</span>' +
          '<h4>' + esc(tf.title || "") + '</h4>' +
          (tf.intro ? '<p class="babel-t6-friction-intro">' + esc(tf.intro) + '</p>' : "") +
        '</div>' +
        '<div class="babel-t6-friction-grid">' + cardsHtml + '</div>' +
      '</section>'
    );
  }

function renderTier6Stage(tier) {
    var deep = tier.us_vs_eu_deep;
    var rc = tier.reciprocal_clash;
    var mb = tier.microstates_block || (deep && deep.microstates_block) || null;
    var isMover = state.t6ClashMode === "hunter";
    if (!deep) return "";

    var asym = deep.asymmetry || {};
    var usFed = FLAG_BY_CODE[deep.us_flag_code];
    var usTiles = (deep.us_state_codes || []).map(function (code) {
      return renderFlagTile(code, "", "is-mini");
    }).join("");
    var euTiles = (deep.eu_flag_codes || []).map(function (code) {
      return renderFlagTile(code, "", "is-mini");
    }).join("");

    var microHtml = "";
    if (mb && Array.isArray(mb.flag_codes)) {
      var microTiles = mb.flag_codes.map(function (code) {
        return renderFlagTile(code, "", "is-mini");
      }).join("");
      microHtml =
        '<section class="babel-microstates-box" aria-label="' + esc(UI.t6MicroHeading) + '">' +
          '<div class="babel-asym-head">' +
            '<span class="eyebrow">' + esc(mb.eyebrow || UI.t6MicroHeading) + '</span>' +
            '<h4>' + esc(mb.title || UI.t6MicroHeading) + '</h4>' +
          '</div>' +
          '<p class="babel-microstates-note"><strong>EU-27 clarity:</strong> ' + esc(mb.eu_small_members_note || "") + '</p>' +
          '<p class="babel-arch-copy" style="margin-bottom:0.6rem;">' + esc(mb.summary || "") + '</p>' +
          '<p class="babel-subwall-label">' + esc(UI.t6MicroGridLabel) + '</p>' +
          '<div class="babel-flag-wall is-dense">' + microTiles + '</div>' +
        '</section>';
    }

    var asymHtml = (asym.us_nests_in_hunter_land || asym.eu_hunters_in_nest_land)
      ? '<section class="babel-asymmetry-box" aria-label="' + esc(UI.t6AsymHeading) + '">' +
          '<div class="babel-asym-head">' +
            '<span class="eyebrow">' + esc(asym.eyebrow || "Transatlantic Asymmetry") + '</span>' +
            '<h4>' + esc(UI.t6AsymHeading) + '</h4>' +
            (asym.title ? '<p class="babel-asym-lead">' + esc(asym.title) + '</p>' : '') +
          '</div>' +
          '<div class="babel-asym-grid">' +
            '<div class="babel-asym-card">' +
              '<h5>' + esc(UI.t6AsymUsTitle) + '</h5>' +
              '<p>' + esc(asym.us_nests_in_hunter_land) + '</p>' +
            '</div>' +
            '<div class="babel-asym-card is-eu">' +
              '<h5>' + esc(UI.t6AsymEuTitle) + '</h5>' +
              '<p>' + esc(asym.eu_hunters_in_nest_land) + '</p>' +
            '</div>' +
          '</div>' +
          (asym.synthesis ? '<p class="babel-asym-synth"><strong>' + esc(UI.t6AsymSynthLabel) + ':</strong> ' + esc(asym.synthesis) + '</p>' : '') +
        '</section>'
      : "";

    return (
      '<p class="babel-stage-hint-line">' + esc(UI.t6ClickHint) + '</p>' +
      '<div class="babel-v10-flag-arch">' +
        '<section class="babel-arch-panel babel-arch-us" aria-label="' + esc(UI.t6UsTopTitle) + '">' +
          '<div class="babel-arch-top" id="flags-top-us">' +
            (usFed ? '<button type="button" class="babel-hero-flag-btn" data-flag-popup="' + esc(usFed.code) + '" aria-label="United States federal flag story"><img class="babel-arch-hero-flag" src="' + esc(usFed.file) + '" alt="' + esc(flagName(usFed)) + '" width="84" height="56"/></button>' : "") +
            '<div>' +
              '<h4>' + esc(UI.t6UsTopTitle) + '</h4>' +
              '<p class="babel-arch-meta">' + esc(UI.t6UsTopMeta) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="babel-hierarchy-stem" aria-hidden="true"><span>↓</span><small>' + esc(UI.t6UsAnalogy) + '</small></div>' +
          '<p class="babel-arch-copy">' + esc(deep.us_summary) + '</p>' +
          '<p class="babel-subwall-label">' + esc(UI.t6UsGridLabel) + '</p>' +
          '<div class="babel-flag-wall is-dense">' + usTiles + '</div>' +
          renderTopOfFlagsLink("flags-top-us") +
        '</section>' +

        '<section class="babel-arch-panel babel-arch-eu" aria-label="' + esc(UI.t6EuTopTitle) + '">' +
          '<div class="babel-arch-top" id="flags-top-eu">' +
            '<button type="button" class="babel-hero-flag-btn" data-flag-popup="eu_emblem" aria-label="European Union flag story">' +
              '<img class="babel-arch-hero-flag" src="../assets/vlaggen/flag_eu.svg" alt="European Union" width="84" height="56"/>' +
            '</button>' +
            '<div>' +
              '<h4>' + esc(UI.t6EuTopTitle) + '</h4>' +
              '<p class="babel-arch-meta">' + esc(UI.t6EuTopMeta) + '</p>' +
            '</div>' +
          '</div>' +
          '<p class="babel-arch-copy">' + esc(deep.eu_summary) + '</p>' +
          '<p class="babel-subwall-label">' + esc(UI.t6EuGridLabel) + '</p>' +
          '<div class="babel-flag-wall is-dense">' + euTiles + '</div>' +
          renderTopOfFlagsLink("flags-top-eu") +
        '</section>' +
      '</div>' +

      '<div class="babel-stage-cta-row">' +
        '<a class="secondary-cta" href="../eu/countries.html">' + esc(UI.t6MapBtn) + '</a>' +
        '<a class="primary-cta" style="margin-top:0;" href="../nl/overzicht.html">' + esc(UI.t6AuditBtn) + '</a>' +
      '</div>'
    );
  }

  function renderTier7OuterMap(tier) {
    var orm = tier.outer_ring_map;
    if (!orm || !Array.isArray(orm.zones) || !orm.zones.length) return "";
    var idx = ((state.t7ZoneIdx || 0) % orm.zones.length + orm.zones.length) % orm.zones.length;
    var z = orm.zones[idx];
    var tabsHtml = orm.zones.map(function (item, i) {
      var active = i === idx;
      return '<button type="button" class="babel-chip-btn babel-zone-tab' + (active ? " is-active" : "") + '" data-t7-zone="' + i + '" aria-pressed="' + (active ? "true" : "false") + '">' + esc(item.short || item.label) + '</button>';
    }).join("");

    var mapHtml = (window.EUZonesMap && typeof window.EUZonesMap.renderSvg === "function")
      ? window.EUZonesMap.renderSvg({
          idPrefix: "t7z-" + z.id,
          activeCodes: z.codes || [],
          secondaryCodes: z.secondaryCodes || [],
          showMicroMarkers: true,
          ariaLabel: z.label + " highlighted on fixed European outer-ring map",
          legend: z.legend || []
        })
      : "";

    return (
      '<section class="babel-zones-section" style="margin-top:0;margin-bottom:1.1rem;" aria-label="' + esc(orm.title) + '">' +
        '<div class="babel-zones-head">' +
          '<span class="eyebrow">' + esc(orm.eyebrow || "Outside the EU-27") + '</span>' +
          '<h4>' + esc(orm.title) + '</h4>' +
          (orm.intro ? '<p class="babel-zones-intro">' + esc(orm.intro) + '</p>' : "") +
        '</div>' +
        '<div class="babel-stage-controls babel-zone-tabs" role="group" aria-label="Select European outer-ring group">' + tabsHtml + '</div>' +
        '<div class="babel-zones-layout">' +
          '<div class="babel-zones-map-col">' + mapHtml + '</div>' +
          '<div class="babel-zone-panel" aria-live="polite">' +
            '<h5 class="babel-zone-panel-title">' + esc(z.label) + '</h5>' +
            '<div class="babel-zone-facts">' +
              '<div class="babel-zone-fact is-contrast"><strong>Outside EU-27 Treaty Link</strong><p>' + esc(z.summary || "") + '</p></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderOuterRingStage(tier) {
    var groups = tier.outer_ring_groups || [];
    if (!groups.length) return "";

    var ringCards = groups.map(function (g) {
      var flagHtml = (g.flag_codes || []).map(function (fc) {
        return renderFlagTile(fc, "", "is-mini");
      }).join("");
      return (
        '<section class="babel-outer-card" aria-label="' + esc(g.title) + '">' +
          '<div class="babel-outer-head">' +
            '<span class="babel-ex-tag">' + esc(g.tag) + '</span>' +
            '<h4>' + esc(g.title) + '</h4>' +
          '</div>' +
          '<p class="babel-outer-summary">' + esc(g.summary) + '</p>' +
          '<div class="babel-outer-feet">' +
            '<div class="babel-foot-pill is-in"><strong>' + esc(UI.t7InLabel) + ':</strong> ' + escProse(g.in_foot) + '</div>' +
            '<div class="babel-foot-pill is-out"><strong>' + esc(UI.t7OutLabel) + ':</strong> ' + escProse(g.out_foot) + '</div>' +
          '</div>' +
          (flagHtml ? '<div class="babel-flag-wall is-dense" style="margin-top:0.5rem;">' + flagHtml + '</div>' : "") +
        '</section>'
      );
    }).join("");

    return (
      '<p class="babel-stage-hint-line" id="flags-top-outer">' + esc(UI.t7ClickHint) + '</p>' +
      '<div class="babel-outer-headbar">' +
        '<button type="button" class="babel-hero-flag-btn" data-flag-popup="eu_emblem" aria-label="European Union flag story">' +
          '<img class="babel-head-flag" src="../assets/vlaggen/flag_eu.svg" alt="European Union" width="42" height="28"/>' +
        '</button>' +
        '<h4>' + esc(UI.t7OuterTitle) + '</h4>' +
      '</div>' +
      '<div class="babel-outer-ring-grid">' + ringCards + '</div>' +
      renderTopOfFlagsLink("flags-top-outer") +
      '<div class="babel-stage-cta-row">' +
        '<a class="secondary-cta" href="../eu/countries.html">' + esc(UI.t6MapBtn) + '</a>' +
        '<a class="primary-cta" style="margin-top:0;" href="../eu/proposal.html">Inspect the Voluntary Bridge (Proposal) →</a>' +
      '</div>'
    );
  }

  function renderTier8GlobalStage(gs) {
    if (!gs || !Array.isArray(gs.pillars)) return "";
    var blocsHtml = (gs.blocs || []).map(function (b) {
      return '<span class="babel-t8-bloc-pill">' + escProse(b) + '</span>';
    }).join("");
    var pillarsHtml = gs.pillars.map(function (p) {
      return (
        '<article class="babel-t8-pillar-card">' +
          '<h5>' + esc(p.title) + '</h5>' +
          '<p>' + escProse(p.body) + '</p>' +
        '</article>'
      );
    }).join("");
    return (
      '<section class="babel-t8-global" aria-label="' + esc(gs.title || "Global Scale") + '">' +
        '<div class="babel-t8-global-head">' +
          '<span class="eyebrow">' + esc(gs.eyebrow || "10,000 km · Planetary Scale") + '</span>' +
          '<h4>' + esc(gs.title || "") + '</h4>' +
          (gs.intro ? '<p class="babel-t8-global-intro">' + escProse(gs.intro) + '</p>' : "") +
        '</div>' +
        (blocsHtml ? '<div class="babel-t8-blocs">' + blocsHtml + '</div>' : "") +
        '<div class="babel-t8-pillars">' + pillarsHtml + '</div>' +
      '</section>'
    );
  }

  function renderTier8HeroVisual() {
    var flagStrip =
      '<div class="babel-t8-flag-strip" aria-label="Scale progression from local regions to 193 United Nations countries">' +
        '<div class="babel-t8-strip-node">' +
          '<div class="babel-t8-strip-flags">' +
            '<img src="../assets/vlaggen/flag_netherlands.svg" alt="Netherlands" height="24"/>' +
            '<img src="../assets/vlaggen/flag_belgium.svg" alt="Belgium" height="24"/>' +
            '<img src="../assets/vlaggen/eu_DE.svg" alt="Germany" height="24"/>' +
          '</div>' +
          '<span>Local &amp; Regional</span>' +
        '</div>' +
        '<span class="babel-t8-strip-arrow" aria-hidden="true">&#8594;</span>' +
        '<div class="babel-t8-strip-node">' +
          '<div class="babel-t8-strip-flags">' +
            '<img src="../assets/vlaggen/flag_eu.svg" alt="European Union" height="24"/>' +
          '</div>' +
          '<span>EU-27 Union</span>' +
        '</div>' +
        '<span class="babel-t8-strip-arrow" aria-hidden="true">&#8594;</span>' +
        '<div class="babel-t8-strip-node">' +
          '<div class="babel-t8-strip-flags">' +
            '<img src="../assets/vlaggen/us_USA.svg" alt="United States" height="24"/>' +
            '<img src="../assets/vlaggen/ext_CH.svg" alt="Switzerland" height="24"/>' +
            '<img src="../assets/vlaggen/ext_NO.svg" alt="Norway" height="24"/>' +
            '<img src="../assets/vlaggen/ext_UK.svg" alt="United Kingdom" height="24"/>' +
          '</div>' +
          '<span>US &amp; Outer Ring</span>' +
        '</div>' +
        '<span class="babel-t8-strip-arrow" aria-hidden="true">&#8594;</span>' +
        '<div class="babel-t8-strip-node is-world">' +
          '<div class="babel-t8-strip-badge">193 UN States</div>' +
          '<span>Planetary Scale</span>' +
        '</div>' +
      '</div>' +
      '<p class="babel-t8-strip-caption">One repeating design habit runs from a local counter all the way to 193 United Nations countries.</p>';

    var hingeSvg =
      '<div class="babel-t8-hinge-svg-wrap">' +
        '<h4 class="babel-t8-hinge-title">The Single Hinge: From EITHER/OR Locks to a Parallel BOTH/AND Bridge</h4>' +
        '<svg class="babel-t8-hinge-svg" viewBox="0 0 820 260" role="img" aria-label="Diagram comparing 27 national homes behind a closed EITHER/OR gate on the left, one compact BOTH/AND parallel hinge in the center, and all 27 national homes intact with continuous cross-border flow for Movers on the right">' +
          /* Left box: EITHER / OR lock */
          '<rect x="14" y="18" width="252" height="224" rx="12" class="bsvg-panel"/>' +
          '<text x="140" y="44" text-anchor="middle" class="bsvg-title">27 National Homes</text>' +
          '<text x="140" y="64" text-anchor="middle" class="bsvg-muted">Closed EITHER / OR Gate</text>' +
          '<rect x="34" y="80" width="96" height="44" rx="7" class="bsvg-box"/>' +
          '<text x="82" y="106" text-anchor="middle" class="bsvg-small">Home A</text>' +
          '<rect x="150" y="80" width="96" height="44" rx="7" class="bsvg-box"/>' +
          '<text x="198" y="106" text-anchor="middle" class="bsvg-small">Home B</text>' +
          '<line x1="140" y1="74" x2="140" y2="132" class="bsvg-wall"/>' +
          '<rect x="34" y="142" width="212" height="36" rx="7" class="bsvg-box"/>' +
          '<text x="140" y="164" text-anchor="middle" class="bsvg-small">Settlers protected inside</text>' +
          '<rect x="34" y="188" width="212" height="36" rx="7" class="bsvg-box is-blocked"/>' +
          '<text x="140" y="210" text-anchor="middle" class="bsvg-small">Movers stalled on the seam</text>' +

          /* Arrow Left -> Center */
          '<line x1="272" y1="130" x2="298" y2="130" class="bsvg-arrow is-lit"/>' +

          /* Center box: BOTH / AND Hinge */
          '<rect x="304" y="34" width="212" height="192" rx="14" class="bsvg-box is-lit"/>' +
          '<text x="410" y="72" text-anchor="middle" class="bsvg-title">1 BOTH / AND Hinge</text>' +
          '<text x="410" y="96" text-anchor="middle" class="bsvg-small">Voluntary Parallel Bridge</text>' +
          '<rect x="326" y="114" width="168" height="36" rx="7" class="bsvg-panel"/>' +
          '<text x="410" y="136" text-anchor="middle" class="bsvg-small">No flags erased</text>' +
          '<rect x="326" y="160" width="168" height="36" rx="7" class="bsvg-panel"/>' +
          '<text x="410" y="182" text-anchor="middle" class="bsvg-small">No welfare home dismantled</text>' +

          /* Arrow Center -> Right */
          '<line x1="522" y1="130" x2="548" y2="130" class="bsvg-arrow is-lit"/>' +

          /* Right box: Both intact + continuous flow */
          '<rect x="554" y="18" width="252" height="224" rx="12" class="bsvg-panel"/>' +
          '<text x="680" y="44" text-anchor="middle" class="bsvg-title">All 27 Homes Intact</text>' +
          '<text x="680" y="64" text-anchor="middle" class="bsvg-muted">Continuous Cross-Border Flow</text>' +
          '<rect x="574" y="80" width="96" height="44" rx="7" class="bsvg-box"/>' +
          '<text x="622" y="106" text-anchor="middle" class="bsvg-small">Home A</text>' +
          '<rect x="690" y="80" width="96" height="44" rx="7" class="bsvg-box"/>' +
          '<text x="738" y="106" text-anchor="middle" class="bsvg-small">Home B</text>' +
          '<line x1="670" y1="102" x2="690" y2="102" class="bsvg-arrow is-lit"/>' +
          '<rect x="574" y="140" width="212" height="38" rx="7" class="bsvg-bar-ok"/>' +
          '<text x="680" y="163" text-anchor="middle" class="bsvg-on-accent">Health · Work · Pensions · Tax</text>' +
          '<rect x="574" y="188" width="212" height="36" rx="7" class="bsvg-box"/>' +
          '<text x="680" y="210" text-anchor="middle" class="bsvg-small">Settlers &amp; Movers both covered</text>' +
        '</svg>' +
      '</div>';

    return '<section class="babel-t8-hero-visual">' + flagStrip + hingeSvg + '</section>';
  }

  function renderTier8SharedCore(sc) {
    if (!sc || !sc.already_works || !sc.missing_hinge) return "";
    return (
      '<section class="babel-t8-core" aria-label="' + esc(sc.title || "What All Seven Scales Share") + '">' +
        '<div class="babel-t8-core-head">' +
          '<span class="eyebrow">' + esc(sc.eyebrow || "Common Thread") + '</span>' +
          '<h4>' + esc(sc.title || "") + '</h4>' +
        '</div>' +
        '<div class="babel-t8-core-grid">' +
          '<article class="babel-t8-core-card">' +
            '<span class="babel-why-badge">' + esc(sc.already_works.badge || "") + '</span>' +
            '<h5>' + esc(sc.already_works.title || "") + '</h5>' +
            '<p>' + escProse(sc.already_works.body || "") + '</p>' +
          '</article>' +
          '<article class="babel-t8-core-card is-hinge">' +
            '<span class="babel-why-badge">' + esc(sc.missing_hinge.badge || "") + '</span>' +
            '<h5>' + esc(sc.missing_hinge.title || "") + '</h5>' +
            '<p>' + escProse(sc.missing_hinge.body || "") + '</p>' +
          '</article>' +
        '</div>' +
      '</section>'
    );
  }

  function renderTier8SevenSteps(ss) {
    if (!ss || !Array.isArray(ss.steps) || !ss.steps.length) return "";
    var listHtml = ss.steps.map(function (st, i) {
      return (
        '<details class="babel-t8-action-item">' +
          '<summary class="babel-t8-action-summary">' +
            '<span class="babel-t8-step-num" aria-hidden="true">' + (i + 1) + '</span>' +
            '<span class="babel-t8-action-head">' +
              '<span class="babel-t8-step-scale">' + esc(st.scale || "") + '</span>' +
              '<strong class="babel-t8-action-title">' + esc(st.title || "") + '</strong>' +
              '<span class="babel-t8-action-short">' + esc(st.short_action || "") + '</span>' +
            '</span>' +
            '<span class="babel-collapsible-icon" aria-hidden="true"></span>' +
          '</summary>' +
          '<div class="babel-t8-action-detail">' +
            '<p>' + escProse(st.body || "") + '</p>' +
          '</div>' +
        '</details>'
      );
    }).join("");
    return (
      '<section class="babel-t8-steps" aria-label="' + esc(ss.title || "Seven Practical BOTH/AND Steps") + '">' +
        '<div class="babel-t8-steps-head">' +
          '<span class="eyebrow">' + esc(ss.eyebrow || "Action Board") + '</span>' +
          '<h4>' + esc(ss.title || "") + '</h4>' +
          (ss.intro ? '<p class="babel-t8-steps-intro">' + escProse(ss.intro) + '</p>' : "") +
        '</div>' +
        '<div class="babel-t8-action-board">' + listHtml + '</div>' +
      '</section>'
    );
  }

  function renderTier8PracticeExit() {
    if (state.tierIdx !== (TOTAL_SCALES - 1)) return "";
    return (
      '<section class="babel-t8-exit-wrap" aria-label="Explore the Evidence in Practice">' +
        '<div class="babel-t8-exit-head">' +
          '<span class="eyebrow">Theory to Practice</span>' +
          '<h3>Explore the Evidence in Practice</h3>' +
          '<p>Move directly from the eight-level pattern into the concrete 2030 blueprint, the European hotspot map, or the documented Netherlands–Belgium case file.</p>' +
        '</div>' +
        '<div class="babel-t8-exit-grid">' +
          '<a class="babel-t8-exit-card" href="proposal.html">' +
            '<span class="babel-t8-exit-tag">Deepens Scales 5, 6 &amp; 8</span>' +
            '<strong>EU-Nomad 2030 (Proposal) &#8594;</strong>' +
            '<p>Three legally feasible 2030 building blocks that plug onto national systems without dismantling domestic welfare homes.</p>' +
          '</a>' +
          '<a class="babel-t8-exit-card" href="countries.html">' +
            '<span class="babel-t8-exit-tag">Deepens Levels 4 to 7</span>' +
            '<strong>EU-27 Hotspots (Map) &#8594;</strong>' +
            '<p>Interactive European vector map showing ten live cross-border commuter corridors and national financing families.</p>' +
          '</a>' +
          '<a class="babel-t8-exit-card" href="../nl/overzicht.html" lang="nl">' +
            '<span class="babel-t8-exit-tag" lang="en">Empirical Proof · Scales 1 to 5</span>' +
            '<strong lang="en">NL–BE Field Audit (NL) &#8594;</strong>' +
            '<p lang="en">The chronological Netherlands–Belgium forensic register spanning 18+ months, 1,000+ records, and 65+ authorities.</p>' +
          '</a>' +
        '</div>' +
      '</section>'
    );
  }

  function renderTier8Stage(tier) {
    return (
      '<div class="babel-t8-rebuild">' +
        renderTier8HeroVisual() +
        renderTier8SharedCore(tier.shared_core) +
        renderTier8SevenSteps(tier.seven_steps) +
      '</div>'
    );
  }

  function renderVisualStage(tier) {
    var vt = tier.visual_type;

    if (vt === "workfloor_split") {
      return renderTier1Stage(tier);
    }

    if (vt === "pingpong_tickets") {
      var isA = state.t2Side === "A";
      var activeMsg = isA ? UI.t2MsgA : UI.t2MsgB;
      var t2Svg =
        '<svg class="babel-stage-svg" viewBox="0 0 640 226" role="img" aria-label="' + esc(tier.visual_caption) + '">' +
          '<rect x="20" y="20" width="210" height="94" rx="10" class="bsvg-box' + (isA ? " is-lit" : "") + '"/>' +
          '<text x="125" y="46" text-anchor="middle" class="bsvg-title">' +
            '<tspan x="125" dy="0">' + esc(UI.t2DeskALines[0]) + '</tspan>' +
            '<tspan x="125" dy="18">' + esc(UI.t2DeskALines[1]) + '</tspan>' +
          '</text>' +
          '<text x="125" y="92" text-anchor="middle" class="bsvg-muted">Ticket #A · Closed</text>' +
          '<rect x="410" y="20" width="210" height="94" rx="10" class="bsvg-box' + (!isA ? " is-lit" : "") + '"/>' +
          '<text x="515" y="46" text-anchor="middle" class="bsvg-title">' +
            '<tspan x="515" dy="0">' + esc(UI.t2DeskBLines[0]) + '</tspan>' +
            '<tspan x="515" dy="18">' + esc(UI.t2DeskBLines[1]) + '</tspan>' +
          '</text>' +
          '<text x="515" y="92" text-anchor="middle" class="bsvg-muted">Ticket #B · Closed</text>' +
          '<line x1="238" y1="56" x2="402" y2="56" class="bsvg-arrow' + (isA ? " is-lit" : "") + '"/>' +
          '<polygon points="402,56 392,50 392,62" class="bsvg-arrowhead"/>' +
          '<line x1="402" y1="80" x2="238" y2="80" class="bsvg-arrow' + (!isA ? " is-lit" : "") + '"/>' +
          '<polygon points="238,80 248,74 248,86" class="bsvg-arrowhead"/>' +
          '<rect x="150" y="138" width="340" height="72" rx="10" class="bsvg-panel"/>' +
          '<circle cx="182" cy="174" r="10" class="bsvg-lamp-blink"/>' +
          '<text x="342" y="166" text-anchor="middle" class="bsvg-title">' + esc(UI.t2Center) + '</text>' +
          '<text x="342" y="190" text-anchor="middle" class="bsvg-muted">' + esc(UI.t2CenterStatus) + '</text>' +
        '</svg>';
      return (
        '<div class="babel-stage-controls">' +
          '<button type="button" class="babel-chip-btn is-active" data-t2-bounce="1" aria-pressed="' + (isA ? "true" : "false") + '">' + esc(UI.t2BounceBtn) + '</button>' +
          '<span class="babel-stage-status">' + esc(activeMsg) + '</span>' +
        '</div>' +
        wrapZoomableSvg(t2Svg, tier.title, "t2-desks")
      );
    }

    if (vt === "village_fences") {
      var isVillage = state.t3View === "village";
      var t3Svg =
        '<svg class="babel-stage-svg" viewBox="0 0 640 220" role="img" aria-label="' + esc(tier.visual_caption) + '">' +
          '<rect x="16" y="16" width="608" height="188" rx="12" class="bsvg-panel"/>' +
          (isVillage
            ? '<circle cx="248" cy="100" r="74" class="bsvg-estate-a"/>' +
              '<circle cx="392" cy="100" r="74" class="bsvg-estate-b"/>' +
              '<line x1="320" y1="24" x2="320" y2="172" class="bsvg-wall" stroke-dasharray="6 4"/>' +
              '<rect x="258" y="82" width="124" height="36" rx="8" class="bsvg-box is-lit"/>' +
              '<text x="196" y="104" text-anchor="middle" class="bsvg-title">' + esc(UI.t3FamA) + '</text>' +
              '<text x="444" y="104" text-anchor="middle" class="bsvg-title">' + esc(UI.t3FamB) + '</text>' +
              '<text x="320" y="104" text-anchor="middle" class="bsvg-small">Shared daily life</text>' +
              '<text x="320" y="38" text-anchor="middle" class="bsvg-muted">Hard boundary line</text>' +
              '<text x="320" y="194" text-anchor="middle" class="bsvg-muted">' + esc(UI.t3Center) + '</text>'
            : '<rect x="44" y="64" width="160" height="72" rx="10" class="bsvg-box"/>' +
              '<text x="124" y="104" text-anchor="middle" class="bsvg-title">Non-standard file</text>' +
              '<line x1="210" y1="100" x2="262" y2="100" class="bsvg-arrow is-lit"/>' +
              '<rect x="268" y="54" width="328" height="92" rx="10" class="bsvg-box is-lit"/>' +
              '<text x="432" y="92" text-anchor="middle" class="bsvg-title">' + esc(UI.t3DeskBox) + '</text>' +
              '<text x="432" y="118" text-anchor="middle" class="bsvg-muted">No tailored ruling, pushed back into the template</text>') +
        '</svg>';
      return (
        '<div class="babel-stage-controls">' +
          '<button type="button" class="babel-chip-btn' + (isVillage ? " is-active" : "") + '" data-t3-view="village" aria-pressed="' + (isVillage ? "true" : "false") + '">' + esc(UI.t3ViewVillage) + '</button>' +
          '<button type="button" class="babel-chip-btn' + (!isVillage ? " is-active" : "") + '" data-t3-view="desk" aria-pressed="' + (!isVillage ? "true" : "false") + '">' + esc(UI.t3ViewDesk) + '</button>' +
        '</div>' +
        wrapZoomableSvg(t3Svg, tier.title, "t3-village") +
        renderTier3FrameworkCard()
      );
    }

    if (vt === "language_bridge") {
      return renderNestAtlasStage(tier);
    }

    if (vt === "sector_silos") {
      var rooms = UI.t5Rooms;
      var curR = rooms[state.t5SiloIdx % rooms.length];
      var xs = [32, 184, 336, 488];
      var siloRects = rooms.map(function (s, idx) {
        var lit = idx === state.t5SiloIdx;
        return '<g class="bsvg-silo' + (lit ? " is-lit" : "") + '" role="button" tabindex="0" data-t5-silo="' + idx + '" aria-pressed="' + (lit ? "true" : "false") + '" aria-label="' + esc(s.label) + ' — inspect room">' +
          '<rect x="' + xs[idx] + '" y="24" width="120" height="106" rx="10" class="bsvg-box' + (lit ? " is-lit" : "") + '"/>' +
          '<text x="' + (xs[idx] + 60) + '" y="64" text-anchor="middle" class="bsvg-title">' + esc(s.label) + '</text>' +
          '<text x="' + (xs[idx] + 60) + '" y="94" text-anchor="middle" class="bsvg-muted">Sealed screen</text>' +
          '</g>' +
          (idx < 3 ? '<line x1="' + (xs[idx] + 136) + '" y1="22" x2="' + (xs[idx] + 136) + '" y2="132" class="bsvg-wall"/>' : '');
      }).join("");
      var t5SvgHtml =
        '<svg class="babel-stage-svg" id="babelT5SiloSvg" viewBox="0 0 640 210" role="img" aria-label="' + esc(tier.visual_caption) + '">' +
          siloRects +
          '<rect x="32" y="150" width="576" height="44" rx="8" class="bsvg-panel"/>' +
          '<text x="320" y="177" text-anchor="middle" class="bsvg-title">' + esc(UI.t5IdLabel) + ' · ' + esc(UI.t5WallNote) + '</text>' +
        '</svg>';
      return (
        '<div class="babel-stage-bar-split">' +
          '<div class="babel-stage-controls">' +
            rooms.map(function (s, idx) {
              return '<button type="button" class="babel-chip-btn' + (idx === state.t5SiloIdx ? " is-active" : "") + '" data-t5-silo="' + idx + '" aria-pressed="' + (idx === state.t5SiloIdx ? "true" : "false") + '">' + esc(s.short) + '</button>';
            }).join("") +
          '</div>' +
          '<button type="button" class="babel-zoom-pill is-btn" data-enlarge-target="babelT5SiloSvg" data-diag-title="' + esc(tier.title) + '">' + esc(UI.tapToEnlarge) + '</button>' +
        '</div>' +
        '<div class="babel-diagram-frame babel-t5-frame">' + t5SvgHtml + '</div>' +
        renderTier5PillarPanel(tier, state.t5SiloIdx)
      );
    }

    if (vt === "flags_us_vs_eu") {
      return renderTier6Stage(tier);
    }

    if (vt === "eu_outer_ring") {
      return renderOuterRingStage(tier);
    }

    return renderTier8Stage(tier);
  }

  function renderEnEnParadox(tier) {
    var p = tier.en_en_paradox;
    if (!p) return "";
    var ofRule = p.either_or_rule || p.of_of_rule || "";
    var enRule = p.both_and_reality || p.en_en_reality || "";
    var es = tier.escalation_step || {};
    var conflictTag = es.conflict_label ? (' · ' + es.conflict_label) : "";
    return (
      '<div class="babel-paradox-card" role="region" aria-label="' + esc(UI.paradoxEyebrow) + '">' +
        '<div class="babel-paradox-head">' +
          '<span class="eyebrow">' + esc(UI.paradoxEyebrow + conflictTag) + '</span>' +
        '</div>' +
        '<div class="babel-paradox-grid">' +
          '<div class="babel-paradox-col is-either">' +
            '<span class="tts-only">First, when you look at only one side: </span>' +
            '<h4>' + esc(UI.ofOfTitle) + '</h4>' +
            '<p>' + escProse(ofRule) + '</p>' +
          '</div>' +
          '<div class="babel-paradox-col is-both">' +
            '<span class="tts-only">Second, when you look from a wider distance and see both sides together: </span>' +
            '<h4>' + esc(UI.enEnTitle) + '</h4>' +
            '<p>' + escProse(enRule) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="babel-paradox-toll"><span class="tts-only">As a direct result, </span><strong>' + esc(UI.bodyTollLabel) + ':</strong> ' + escProse(p.body_toll || "") + '</div>' +
      '</div>'
    );
  }

  function renderBabelReveal() {
    if (state.tierIdx !== (TOTAL_SCALES - 1)) return "";
    var activeP = DATA.patterns[state.revealPatternIdx] || DATA.patterns[0];
    var revealBody = "";
    if (state.revealOpen && activeP) {
      var rows = DATA.tiers.map(function (t, tIdx) {
        var match = (t.local_patterns || []).filter(function (lp) { return lp.pattern_id === activeP.id; })[0];
        var shortTier = (t.scale_label.split("—")[1] || t.title).trim();
        var isCurrent = tIdx === state.tierIdx;
        return '<div class="babel-reveal-row' + (isCurrent ? " is-current" : "") + '">' +
          '<div class="babel-reveal-scale">' +
            '<span class="babel-reveal-num">' + (tIdx + 1) + '</span>' +
            '<div><strong>' + esc(shortTier) + '</strong><span class="babel-local-unit">' + esc(match ? match.unit : "") + '</span></div>' +
          '</div>' +
          '<div class="babel-reveal-dialect">' +
            '<strong>' + esc(match ? match.local_name : "") + '</strong>' +
            '<p>' + esc(match ? match.one_liner : "") + '</p>' +
          '</div>' +
          '<div class="babel-reveal-go">' +
            '<button type="button" class="babel-chip-btn' + (isCurrent ? " is-active" : "") + '" data-jump-tier="' + tIdx + '">' + esc(UI.revealGoTier + " " + (tIdx + 1)) + '</button>' +
          '</div>' +
        '</div>';
      }).join("");

      revealBody =
        '<div class="babel-reveal-tabs" role="group" aria-label="' + esc(UI.revealTitle) + '">' +
          DATA.patterns.map(function (p, idx) {
            var isAct = idx === state.revealPatternIdx;
            return '<button type="button" class="babel-dict-btn' + (isAct ? " is-active" : "") + '" data-reveal-pat="' + idx + '" aria-pressed="' + (isAct ? "true" : "false") + '">' +
              '<span class="babel-dict-sector">' + esc(UI.patternBadge + " " + p.number) + '</span>' +
              '<strong>' + esc(p.title) + '</strong>' +
            '</button>';
          }).join("") +
        '</div>' +
        '<div class="babel-reveal-law">' +
          '<span class="babel-pattern-num">' + esc(activeP.number) + '</span>' +
          '<h3>' + esc(activeP.title) + '</h3>' +
          '<p class="babel-pattern-sub">' + esc(activeP.subtitle) + '</p>' +
          '<dl class="babel-pattern-dl">' +
            '<dt>' + esc(UI.patternMech) + '</dt><dd>' + esc(activeP.mechanism) + '</dd>' +
            '<dt>' + esc(UI.patternEveryday) + '</dt><dd>' + esc(activeP.everyday_trace) + '</dd>' +
            '<dt>' + esc(UI.patternAudit) + '</dt><dd>' + esc(activeP.audit_trace) + '</dd>' +
          '</dl>' +
        '</div>' +
        '<h4 class="babel-reveal-subhead">' + esc(UI.revealCascadeTitle + ": " + activeP.number + " — " + activeP.title) + '</h4>' +
        '<div class="babel-reveal-cascade">' + rows + '</div>';
    }

    return (
      '<section class="audit-section babel-reveal-section" id="sec-babel-reveal">' +
        '<div class="babel-reveal-header">' +
          '<div>' +
            '<span class="eyebrow">' + esc(UI.revealEyebrow) + '</span>' +
            '<h2>' + esc(UI.revealTitle) + '</h2>' +
            '<p class="babel-crown-lead">' + esc(UI.revealLead) + '</p>' +
          '</div>' +
          '<button type="button" class="primary-cta babel-reveal-mask-btn" id="babelMaskBtn" style="margin-top:0;" aria-expanded="' + (state.revealOpen ? "true" : "false") + '">' +
            esc(state.revealOpen ? UI.dropMaskOpen : UI.dropMaskClosed) +
          '</button>' +
        '</div>' +
        revealBody +
      '</section>'
    );
  }

  function renderCollapsible(title, preview, bodyHtml) {
    if (!bodyHtml) return "";
    return (
      '<details class="babel-collapsible">' +
        '<summary class="babel-collapsible-summary">' +
          '<span class="babel-collapsible-text">' +
            '<strong class="babel-collapsible-title">' + esc(title) + '</strong>' +
            (preview ? '<span class="babel-collapsible-preview">' + esc(preview) + '</span>' : "") +
          '</span>' +
          '<span class="babel-collapsible-icon" aria-hidden="true"></span>' +
        '</summary>' +
        '<div class="babel-collapsible-body">' + bodyHtml + '</div>' +
      '</details>'
    );
  }

  function renderTier6CulturalContrast(cc) {
    if (!cc || !Array.isArray(cc.cards)) return "";
    var cardsHtml = cc.cards.map(function (c) {
      return (
        '<article class="babel-why-card">' +
          '<span class="babel-why-badge">' + esc(c.badge || "") + '</span>' +
          '<h5>' + esc(c.title || "") + '</h5>' +
          '<p>' + escProse(c.body || "") + '</p>' +
        '</article>'
      );
    }).join("");
    return (
      '<div class="babel-why-matters" style="margin-top:0;">' +
        '<div class="babel-why-head">' +
          '<span class="eyebrow">' + esc(cc.eyebrow || "Peoples & Cultures") + '</span>' +
          '<h5>' + esc(cc.title || "") + '</h5>' +
        '</div>' +
        '<div class="babel-why-grid">' + cardsHtml + '</div>' +
        (cc.closing ? '<p class="babel-why-closing">' + esc(cc.closing) + '</p>' : "") +
      '</div>'
    );
  }

  function renderSecondaryCollapsibles(tier) {
    var parts = [];
    // Level 4: Double Paradox + Why This Matters
    if (tier.id === 4 && tier.nest_atlas && tier.nest_atlas.double_paradox) {
      parts.push(renderCollapsible(
        "The Double Paradox & Why This Matters",
        "6 border regions split across national lines + institutional walls in daily life.",
        renderDoubleParadoxSection(tier.nest_atlas.double_paradox)
      ));
    }
    // Level 5: Interactive EU-27 Zones Map + Human Life vs Material & Fiscal Flows
    if (tier.id === 5 && tier.internal_zones) {
      parts.push(renderTier5ZonesMap(tier));
    }
    if (tier.id === 5 && tier.zone_collisions) {
      parts.push(renderZoneCollisions(tier.zone_collisions));
    }
    if (tier.id === 5 && tier.human_vs_material) {
      parts.push(renderCollapsible(
        "Human Life vs. Material & Fiscal Flows",
        "5-domain comparison of what citizens carry manually versus what flows automatically across EU borders.",
        renderTier5VsTable(tier)
      ));
    }
    // Level 6: Historical Bridge + Mutual Blind Spot, 4-Pillar Table, Cultural Contrast, Transatlantic Friction, Microstates
    if (tier.id === 6 && tier.us_vs_eu_deep) {
      var deep = tier.us_vs_eu_deep;
      var asym = deep.asymmetry || {};
      var rc = tier.reciprocal_clash || {};
      var isMover = state.t6ClashMode === "hunter";
      var mb = tier.microstates_block || deep.microstates_block || null;

      var asymHtml = (asym.us_nests_in_hunter_land || asym.eu_hunters_in_nest_land)
        ? '<section class="babel-asymmetry-box" style="margin-top:0.9rem;" aria-label="' + esc(UI.t6AsymHeading) + '">' +
            '<div class="babel-asym-head">' +
              '<span class="eyebrow">' + esc(asym.eyebrow || "Transatlantic Asymmetry") + '</span>' +
              '<h4>' + esc(UI.t6AsymHeading) + '</h4>' +
              (asym.title ? '<p class="babel-asym-lead">' + esc(asym.title) + '</p>' : '') +
            '</div>' +
            '<div class="babel-asym-grid">' +
              '<div class="babel-asym-card"><h5>' + esc(UI.t6AsymUsTitle) + '</h5><p>' + esc(asym.us_nests_in_hunter_land) + '</p></div>' +
              '<div class="babel-asym-card is-eu"><h5>' + esc(UI.t6AsymEuTitle) + '</h5><p>' + esc(asym.eu_hunters_in_nest_land) + '</p></div>' +
            '</div>' +
            (asym.synthesis ? '<p class="babel-asym-synth"><strong>' + esc(UI.t6AsymSynthLabel) + ':</strong> ' + esc(asym.synthesis) + '</p>' : '') +
          '</section>'
        : "";

      var clashHtml = rc.title
        ? '<div class="babel-clash-box" style="margin-top:0.9rem;">' +
            '<div class="babel-clash-head">' +
              '<strong>' + esc(rc.title) + '</strong>' +
              '<div class="babel-stage-controls">' +
                '<button type="button" class="babel-chip-btn' + (isMover ? " is-active" : "") + '" data-t6-clash="hunter" aria-pressed="' + (isMover ? "true" : "false") + '">' + esc(UI.t6ToggleMover) + '</button>' +
                '<button type="button" class="babel-chip-btn' + (!isMover ? " is-active" : "") + '" data-t6-clash="picker" aria-pressed="' + (!isMover ? "true" : "false") + '">' + esc(UI.t6TogglePicker) + '</button>' +
              '</div>' +
            '</div>' +
            '<p class="babel-clash-text">' + esc(isMover ? rc.hunter_in_picker_nest : rc.picker_in_hunter_system) + '</p>' +
            '<p class="babel-clash-mech">' + esc(rc.mechanism) + '</p>' +
          '</div>'
        : "";

      if (deep.historical_bridge || asymHtml) {
        parts.push(renderCollapsible(
          "Old Continent vs. New World & Mutual Blind Spot",
          "Why two opposite templates emerged — and why neither model is ideal on its own.",
          renderTier6HistoricalBridge(deep.historical_bridge) + asymHtml + clashHtml
        ));
      }
      if (deep.four_pillar_compare) {
        parts.push(renderCollapsible(
          "4-Pillar Comparison: State A ↔ State B (US) vs. Member State A ↔ B (EU)",
          "Health & Care, Work & Licensing, Pensions & Social Security, and Tax & Revenue side by side.",
          renderTier6FourPillarTable(deep.four_pillar_compare)
        ));
      }
      if (deep.cultural_contrast) {
        parts.push(renderCollapsible(
          "How Both Unions Handle Different Peoples & Cultures",
          "Federal melting pot vs. 24 official languages and 27 protected national homes.",
          renderTier6CulturalContrast(deep.cultural_contrast)
        ));
      }
      if (deep.transatlantic_friction) {
        parts.push(renderCollapsible(
          "When the Two Blocs Meet in Everyday Life (EU ↔ US Friction)",
          "Customs & VAT, Erasmus+ vs. US visas, FATCA banking reach, and cross-Atlantic healthcare.",
          renderTier6TransatlanticCards(deep.transatlantic_friction)
        ));
      }
      if (mb && Array.isArray(mb.flag_codes)) {
        var microTiles = mb.flag_codes.map(function (code) {
          return renderFlagTile(code, "", "is-mini");
        }).join("");
        var microHtml =
          '<section class="babel-microstates-box" style="margin-top:0;" aria-label="' + esc(UI.t6MicroHeading) + '">' +
            '<div class="babel-asym-head">' +
              '<span class="eyebrow">' + esc(mb.eyebrow || UI.t6MicroHeading) + '</span>' +
              '<h4>' + esc(mb.title || UI.t6MicroHeading) + '</h4>' +
            '</div>' +
            '<p class="babel-microstates-note"><strong>EU-27 clarity:</strong> ' + esc(mb.eu_small_members_note || "") + '</p>' +
            '<p class="babel-arch-copy" style="margin-bottom:0.6rem;">' + esc(mb.summary || "") + '</p>' +
            '<p class="babel-subwall-label">' + esc(UI.t6MicroGridLabel) + '</p>' +
            '<div class="babel-flag-wall is-dense">' + microTiles + '</div>' +
          '</section>';
        parts.push(renderCollapsible(
          "European Microstates: Open vs. Closed Models (incl. Vatican City & Swiss Guard)",
          "Andorra, San Marino, Monaco, Liechtenstein, and Vatican City — click any flag for its full profile.",
          microHtml
        ));
      }
    }
    // Level 7: Interactive Outer-Ring Map + Switzerland as a Mini-EU Laboratory
    if (tier.id === 7 && tier.outer_ring_map) {
      parts.push(renderTier7OuterMap(tier));
    }
    if (tier.id === 7 && tier.zone_collisions) {
      parts.push(renderZoneCollisions(tier.zone_collisions));
    }
    if (tier.id === 7 && tier.switzerland_lab) {
      var sl = tier.switzerland_lab;
      var slCards = (sl.pillars || []).map(function (p) {
        return (
          '<article class="babel-ch-pillar-card">' +
            '<h5>' + esc(p.name) + '</h5>' +
            '<p>' + escProse(p.detail) + '</p>' +
          '</article>'
        );
      }).join("");
      var slHtml =
        '<section class="babel-ch-lab" aria-label="' + esc(sl.title || "Switzerland as a Mini-EU Laboratory") + '">' +
          '<span class="eyebrow">' + esc(sl.eyebrow || "Inside & Across Borders") + '</span>' +
          '<h4>' + esc(sl.title || "") + '</h4>' +
          (sl.intro ? '<p class="babel-ch-lab-intro">' + esc(sl.intro) + '</p>' : "") +
          '<div class="babel-ch-lab-grid">' + slCards + '</div>' +
          (sl.seam_body
            ? '<div class="babel-ch-seam">' +
                '<h5>' + esc(sl.seam_title || "Across the Swiss–EU Seam") + '</h5>' +
                '<p>' + escProse(sl.seam_body) + '</p>' +
              '</div>'
            : "") +
        '</section>';
      parts.push(renderCollapsible(
        "Switzerland as a Mini-EU Laboratory (26 Cantons, 4 Languages, 400,000+ Frontier Workers)",
        "How 26 Swiss cantons reflect the EU-27 across all 4 pillars — plus the Swiss–EU commuter seam.",
        slHtml
      ));
    }

    // Level 8: Global Scale (193 UN Member States & Four Pillars)
    if (tier.id === 8 && tier.global_stage) {
      parts.push(renderCollapsible(
        "Planetary Scale: 193 United Nations Countries & The Four Pillars",
        "Inspect how movement, work, healthcare, and automatic tax flows behave across 193 states.",
        renderTier8GlobalStage(tier.global_stage)
      ));
    }

    if (!parts.length) return "";
    return '<div class="babel-collapsibles-stack">' + parts.join("") + '</div>';
  }

  function render(statusMsg, opts) {
    var onTierSwitch = !!(opts && opts.onTierSwitch);
    var focusSel = onTierSwitch ? null : captureFocusSelector();
    var tier = DATA.tiers[state.tierIdx];

    var html =
      '<section class="babel-tower-shell" id="babel-tower-app" aria-label="' + esc(DATA.title) + '">' +
        '<div class="babel-controller">' +
          '<div class="babel-zoom-actions">' +
            '<span class="babel-zoom-readout">' + esc(tier.scale_label) + '</span>' +
          '</div>' +
          '<div class="babel-stepbar babel-stepbar-8" role="tablist" aria-label="' + esc(UI.zoomAria) + '">' +
            DATA.tiers.map(function (t, idx) {
              var shortLbl = (t.escalation_step && t.escalation_step.conflict_label)
                ? t.escalation_step.conflict_label
                : (t.scale_label.split("—")[1] || t.title).trim();
              return '<button type="button" id="babel-tab-' + idx + '" role="tab" aria-controls="babel-tabpanel" aria-selected="' + (idx === state.tierIdx ? "true" : "false") + '" class="babel-step-btn' + (idx === state.tierIdx ? " is-active" : "") + '" data-set-tier="' + idx + '">' +
                '<span class="babel-step-num">' + (idx + 1) + '</span>' +
                '<span class="babel-step-name">' + esc(shortLbl) + '</span>' +
              '</button>';
            }).join("") +
          '</div>' +
        '</div>' +

        '<div class="babel-single-col" role="tabpanel" id="babel-tabpanel" aria-labelledby="babel-tab-' + state.tierIdx + '">' +
          '<header class="babel-tier-head">' +
            '<div class="babel-tier-head-top">' +
              '<span class="eyebrow">' + esc(tier.scale_label) + '</span>' +
              renderDistanceMeter(state.tierIdx, tier.zoom_distance) +
            '</div>' +
            '<h2 id="babel-tier-heading" tabindex="-1">' + esc(tier.title) + '</h2>' +
            '<p class="babel-tier-sub">' + esc(tier.subtitle) + '</p>' +
          '</header>' +

          '<div class="babel-prose babel-tier-intro"><p>' + escProse(tier.summary) + '</p>' + renderLocalFootnotesStrip(tier) + '</div>' +

          '<div class="babel-visual-stage" aria-label="' + esc(UI.stageHint) + '">' +
            renderVisualStage(tier) +

          '</div>' +

          renderEnEnParadox(tier) +

          renderSecondaryCollapsibles(tier) +

          renderTierFootnotes(tier) +

          '<div class="babel-block">' +
            '<h3>' + esc(UI.examplesTitle) + '</h3>' +
            '<span class="tts-only tts-cue">Examples are:</span>' +
            '<div class="babel-examples-grid">' +
              tier.everyday_examples.map(function (ex, idx) {
                var key = tier.id + "-" + idx;
                var isOpen = !!state.openExamples[key];
                return '<article class="babel-ex-card' + (isOpen ? " is-open" : "") + (idx === 4 ? " is-wide" : "") + '">' +
                  '<button type="button" class="babel-ex-toggle" data-toggle-ex="' + key + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
                    '<span class="babel-ex-tag">' + esc(ex.tag) + '</span>' +
                    '<strong class="babel-ex-title">' + esc(ex.title) + '</strong>' +
                    '<span class="babel-ex-short">' + esc(ex.short) + '</span>' +
                    '<span class="babel-ex-caret" aria-hidden="true">' + (isOpen ? "−" : "+") + '</span>' +
                  '</button>' +
                  (isOpen ? '<div class="babel-ex-detail"><p>' + esc(ex.detail) + '</p><div class="babel-ex-actions"><button type="button" class="babel-ex-lens-btn" data-open-ex-lens="' + tier.id + ':' + idx + '">Open deeper lens &amp; history &#8599;</button></div></div>' : "") +
                '</article>';
              }).join("") +
            '</div>' +
          '</div>' +



          '<div class="babel-tier-footer">' +
            '<div class="babel-tier-nav">' +
              '<button type="button" class="secondary-cta babel-nav-btn" data-nav-dir="-1"' + (state.tierIdx === 0 ? " disabled" : "") + '>' + esc(UI.prevTier) + '</button>' +
              '<button type="button" class="primary-cta babel-nav-btn" style="margin-top:0;" data-nav-dir="1"' + (state.tierIdx === (TOTAL_SCALES - 1) ? " disabled" : "") + '>' + esc(UI.nextTier) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      (state.tierIdx === (TOTAL_SCALES - 1)
        ? '<div class="babel-collapsibles-stack" style="margin-top:1.25rem;">' +
            renderCollapsible(
              "Six Recurring Patterns Across All 8 Levels",
              "Inspect the six structural mechanisms that repeat from 0 metres to 10,000 kilometres.",
              renderBabelReveal()
            ) +
          '</div>'
        : "") +
      renderTier8PracticeExit();

    root.innerHTML = html;
    window.dispatchEvent(new CustomEvent("site:footnotesUpdated"));
    syncHash();
    if (onTierSwitch) {
      window.requestAnimationFrame(function () {
        scrollToTierTop();
        var heading = root.querySelector("#babel-tier-heading");
        if (heading && typeof heading.focus === "function") {
          try {
            heading.focus({ preventScroll: true });
          } catch (e) {
            heading.focus();
          }
        }
      });
    } else {
      restoreFocus(focusSel);
    }
    if (statusMsg) announce(statusMsg);
  }

  function setTier(idx) {
    var next = Math.max(0, Math.min(TOTAL_SCALES - 1, idx));
    if (next !== state.tierIdx) {
      state.tierIdx = next;
      render(DATA.tiers[next].scale_label + ": " + DATA.tiers[next].title, { onTierSwitch: true });
      window.dispatchEvent(new CustomEvent("site:storyChanged", { detail: { tierIdx: next, tierId: DATA.tiers[next].id } }));
    }
  }

  root.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var scrollLink = t.closest("[data-scroll-target]");
    if (scrollLink) {
      ev.preventDefault();
      var targetEl = document.getElementById(scrollLink.getAttribute("data-scroll-target"));
      smoothScrollToElement(targetEl);
      return;
    }

    var flagBtn = t.closest("[data-flag-popup]");
    if (flagBtn) {
      ev.preventDefault();
      openFlagPopupModal(flagBtn.getAttribute("data-flag-popup"), flagBtn.getAttribute("data-flag-badge") || "", flagBtn);
      return;
    }

    var jumpTier = t.closest("[data-jump-tier]");
    if (jumpTier) {
      ev.preventDefault();
      var jt = parseInt(jumpTier.getAttribute("data-jump-tier"), 10);
      setTier(jt);
      return;
    }

    var targetZoomBtn = t.closest("[data-enlarge-target]");
    if (targetZoomBtn) {
      ev.preventDefault();
      var targetSvg = document.getElementById(targetZoomBtn.getAttribute("data-enlarge-target"));
      openSvgPopupModal(targetSvg, targetZoomBtn.getAttribute("data-diag-title") || "", DATA.tiers[state.tierIdx].visual_caption, targetZoomBtn);
      return;
    }

    var diagFrame = t.closest("[data-enlarge-svg]");
    if (diagFrame) {
      ev.preventDefault();
      var innerSvg = diagFrame.querySelector("svg");
      openSvgPopupModal(innerSvg, diagFrame.getAttribute("data-diag-title") || "", DATA.tiers[state.tierIdx].visual_caption, diagFrame);
      return;
    }

    var btnTier = t.closest("[data-set-tier]");
    if (btnTier) { setTier(parseInt(btnTier.getAttribute("data-set-tier"), 10)); return; }

    if (t.closest("#babelZoomInBtn")) { setTier(state.tierIdx - 1); return; }
    if (t.closest("#babelZoomOutBtn")) { setTier(state.tierIdx + 1); return; }

    var navDir = t.closest("[data-nav-dir]");
    if (navDir) { setTier(state.tierIdx + parseInt(navDir.getAttribute("data-nav-dir"), 10)); return; }

    var paradoxBtn = t.closest("[data-open-paradox-card]");
    if (paradoxBtn) {
      ev.preventDefault();
      openDoubleParadoxModal(parseInt(paradoxBtn.getAttribute("data-open-paradox-card"), 10), paradoxBtn);
      return;
    }

    var exLensBtn = t.closest("[data-open-ex-lens]");
    if (exLensBtn) {
      ev.preventDefault();
      var spec = (exLensBtn.getAttribute("data-open-ex-lens") || "").split(":");
      if (spec.length === 2) {
        openExampleLensModal(spec[0], parseInt(spec[1], 10), exLensBtn);
      }
      return;
    }

    var exBtn = t.closest("[data-toggle-ex]");
    if (exBtn) {
      var k = exBtn.getAttribute("data-toggle-ex");
      state.openExamples[k] = !state.openExamples[k];
      render();
      return;
    }

    var lensBtn = t.closest("[data-toggle-lens]");
    if (lensBtn) {
      var lk = lensBtn.getAttribute("data-toggle-lens");
      state.openLenses[lk] = !state.openLenses[lk];
      render();
      return;
    }

    if (t.closest("#babelMaskBtn")) {
      state.revealOpen = !state.revealOpen;
      render(state.revealOpen ? UI.dropMaskOpen : UI.dropMaskClosed);
      return;
    }

    var revPat = t.closest("[data-reveal-pat]");
    if (revPat) {
      state.revealPatternIdx = parseInt(revPat.getAttribute("data-reveal-pat"), 10);
      state.revealOpen = true;
      var chosen = DATA.patterns[state.revealPatternIdx];
      render(chosen ? (chosen.number + " " + chosen.title) : "");
      return;
    }

    if (t.closest("[data-t2-bounce]")) {
      state.t2Side = state.t2Side === "A" ? "B" : "A";
      render(state.t2Side === "A" ? UI.t2MsgA : UI.t2MsgB);
      return;
    }

    var t3 = t.closest("[data-t3-view]");
    if (t3) {
      state.t3View = t3.getAttribute("data-t3-view");
      render(state.t3View === "village" ? UI.t3ViewVillage : UI.t3ViewDesk);
      return;
    }

    var t7ZoneBtn = t.closest("[data-t7-zone]");
    if (t7ZoneBtn) {
      ev.preventDefault();
      state.t7ZoneIdx = parseInt(t7ZoneBtn.getAttribute("data-t7-zone"), 10) || 0;
      render("Selected European outer-ring group");
      return;
    }

    var t5ZoneBtn = t.closest("[data-t5-zone]");
    if (t5ZoneBtn) {
      ev.preventDefault();
      state.t5ZoneIdx = parseInt(t5ZoneBtn.getAttribute("data-t5-zone"), 10) || 0;
      render("Selected EU-27 internal zone");
      return;
    }

    var t5 = t.closest("[data-t5-silo]");
    if (t5) {
      state.t5SiloIdx = parseInt(t5.getAttribute("data-t5-silo"), 10);
      render(UI.t5Rooms[state.t5SiloIdx].label);
      return;
    }

    var t6 = t.closest("[data-t6-clash]");
    if (t6) {
      state.t6ClashMode = t6.getAttribute("data-t6-clash");
      render(state.t6ClashMode === "hunter" ? UI.t6ToggleMover : UI.t6TogglePicker);
      return;
    }
  });

  root.addEventListener("keydown", function (ev) {
    var t = ev.target;
    if ((ev.key === "Enter" || ev.key === " ") && t && t.getAttribute) {
      if (t.hasAttribute("data-flag-popup")) {
        ev.preventDefault();
        openFlagPopupModal(t.getAttribute("data-flag-popup"), t.getAttribute("data-flag-badge") || "", t);
      } else if (t.hasAttribute("data-t5-silo")) {
        ev.preventDefault();
        state.t5SiloIdx = parseInt(t.getAttribute("data-t5-silo"), 10);
        render(UI.t5Rooms[state.t5SiloIdx].label);
      } else if (t.hasAttribute("data-jump-tier")) {
        ev.preventDefault();
        setTier(parseInt(t.getAttribute("data-jump-tier"), 10));
      } else if (t.hasAttribute("data-enlarge-target")) {
        ev.preventDefault();
        var targetSvg = document.getElementById(t.getAttribute("data-enlarge-target"));
        openSvgPopupModal(targetSvg, t.getAttribute("data-diag-title") || "", DATA.tiers[state.tierIdx].visual_caption, t);
      } else if (t.hasAttribute("data-enlarge-svg")) {
        ev.preventDefault();
        var innerSvg = t.querySelector("svg");
        openSvgPopupModal(innerSvg, t.getAttribute("data-diag-title") || "", DATA.tiers[state.tierIdx].visual_caption, t);
      }
    }
  });

  document.addEventListener("keydown", function (ev) {
    var popup = document.getElementById("babelPopupModal");
    if (popup && !popup.hidden) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        closePopupModal();
      }
      return;
    }
    var modal = document.getElementById("globalSearchModal");
    if (modal && !modal.hidden) return;
    var settings = document.getElementById("settingsDrawer");
    if (settings && !settings.hidden) return;

    var ae = document.activeElement;
    var tag = (ae && ae.tagName) ? ae.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if ((tag === "button" || tag === "a") && ae && !root.contains(ae)) return;
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;

    if (ev.key === "ArrowLeft") { setTier(state.tierIdx - 1); }
    else if (ev.key === "ArrowRight") { setTier(state.tierIdx + 1); }
  });

  window.addEventListener("hashchange", function () {
    var idx = parseHashTier();
    if (idx !== state.tierIdx) {
      state.tierIdx = idx;
      render(DATA.tiers[idx].scale_label + ": " + DATA.tiers[idx].title, { onTierSwitch: true });
      window.dispatchEvent(new CustomEvent("site:storyChanged", { detail: { tierIdx: idx, tierId: DATA.tiers[idx].id } }));
    }
  });

  state.tierIdx = parseHashTier();
  render();
})();
