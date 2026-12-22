(function () {
  "use strict";

  var MONTHS = ["Jan", "Feb", "Mrt", "Apr", "Mei", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"];
  var AUTO_KEYWORDS = [
    "automatisch",
    "ontvangstbevestiging",
    "auto-reply",
    "afsluitingsmail",
    "systeemmelding",
    "noreply",
    "no-reply",
    "aanmaning",
    "incasso",
    "betalingsherinnering",
    "herinnering",
    "ticket",
    "ontvangstmelding",
    "portaalmelding"
  ];

  function parseDate(datumStr) {
    if (!datumStr || typeof datumStr !== "string") return null;
    var m = datumStr.trim().match(/^(\d{2})-(\d{2})-(\d{4})$/);
    if (!m) return null;
    var month = parseInt(m[2], 10);
    var year = parseInt(m[3], 10);
    if (month < 1 || month > 12 || year < 1900 || year > 2100) return null;
    return { month: month - 1, year: String(year) };
  }

  function isAutomated(rec) {
    var hay = ((rec.titel || "") + " " + (rec.body || "")).toLowerCase();
    for (var i = 0; i < AUTO_KEYWORDS.length; i++) {
      if (hay.indexOf(AUTO_KEYWORDS[i]) !== -1) return true;
    }
    return false;
  }

  function isInbound(rec) {
    var r = String(rec.richting || "").toUpperCase();
    return r === "IN" || r === "ONTVANGEN";
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function init() {
    var root = document.getElementById("seizoensritmeRoot");
    if (!root) return;
    var data = window.NL_AUDIT_DATA;
    if (!data || !Array.isArray(data.records)) {
      root.innerHTML = '<p class="muted">Dossiergegevens worden geladen.</p>';
      return;
    }

    var allRecords = data.records;
    var yearSet = {};
    allRecords.forEach(function (rec) {
      var d = parseDate(rec.datum);
      if (d) yearSet[d.year] = true;
    });
    var years = Object.keys(yearSet).sort(function (a, b) { return Number(b) - Number(a); });

    var state = { year: "ALL", dir: "IN" };

    var controls = document.createElement("div");
    controls.className = "map-toolbar";
    controls.style.marginBottom = "0.85rem";

    var selectGroup = document.createElement("div");
    selectGroup.className = "map-select-group";

    var yearLabel = document.createElement("label");
    yearLabel.className = "sr-only";
    yearLabel.setAttribute("for", "seizoenYearSelect");
    yearLabel.textContent = "Jaar";

    var yearSelect = document.createElement("select");
    yearSelect.id = "seizoenYearSelect";
    yearSelect.className = "audit-select";
    var optAll = document.createElement("option");
    optAll.value = "ALL";
    optAll.textContent = "Alle jaren";
    yearSelect.appendChild(optAll);
    years.forEach(function (y) {
      var opt = document.createElement("option");
      opt.value = y;
      opt.textContent = y;
      yearSelect.appendChild(opt);
    });

    var dirLabel = document.createElement("label");
    dirLabel.className = "sr-only";
    dirLabel.setAttribute("for", "seizoenDirSelect");
    dirLabel.textContent = "Richting";

    var dirSelect = document.createElement("select");
    dirSelect.id = "seizoenDirSelect";
    dirSelect.className = "audit-select";
    var optIn = document.createElement("option");
    optIn.value = "IN";
    optIn.textContent = "Alleen ontvangen van instanties (IN)";
    var optBoth = document.createElement("option");
    optBoth.value = "ALL";
    optBoth.textContent = "Alle stukken (IN + UIT)";
    dirSelect.appendChild(optIn);
    dirSelect.appendChild(optBoth);

    selectGroup.appendChild(yearLabel);
    selectGroup.appendChild(yearSelect);
    selectGroup.appendChild(dirLabel);
    selectGroup.appendChild(dirSelect);
    controls.appendChild(selectGroup);

    var svgWrap = document.createElement("div");
    svgWrap.style.overflowX = "auto";
    svgWrap.style.borderRadius = "10px";

    var summary = document.createElement("p");
    summary.className = "muted";
    summary.style.fontSize = "0.9rem";
    summary.style.marginTop = "0.65rem";
    summary.style.lineHeight = "1.5";

    root.innerHTML = "";
    root.appendChild(controls);
    root.appendChild(svgWrap);
    root.appendChild(summary);

    function render() {
      var human = new Array(12).fill(0);
      var auto = new Array(12).fill(0);
      var total = 0;
      var totalHuman = 0;
      var totalAuto = 0;

      for (var i = 0; i < allRecords.length; i++) {
        var rec = allRecords[i];
        var d = parseDate(rec.datum);
        if (!d) continue;
        if (state.year !== "ALL" && d.year !== state.year) continue;
        if (state.dir === "IN" && !isInbound(rec)) continue;
        if (isAutomated(rec)) {
          auto[d.month]++;
          totalAuto++;
        } else {
          human[d.month]++;
          totalHuman++;
        }
        total++;
      }

      var maxVal = 1;
      for (var m = 0; m < 12; m++) {
        if (human[m] + auto[m] > maxVal) maxVal = human[m] + auto[m];
      }
      var avg = total / 12;

      var x0 = 64;
      var x1 = 1120;
      var yTop = 58;
      var yBottom = 268;
      var plotW = x1 - x0;
      var plotH = yBottom - yTop;
      var colW = plotW / 12;
      var barW = Math.min(54, colW * 0.62);

      var yMaxScale = Math.ceil(maxVal * 1.15);
      if (yMaxScale < 4) yMaxScale = 4;

      var parts = [];
      parts.push('<svg role="img" aria-label="Maandelijks praktijkritme: menselijke reacties tegenover geautomatiseerde meldingen" viewBox="0 0 1160 330" style="width:100%;height:auto;display:block;min-width:680px;" xmlns="http://www.w3.org/2000/svg">');
      parts.push('<rect x="4" y="4" width="1152" height="322" rx="10" fill="var(--au-surface)" stroke="var(--au-border)" stroke-width="1.2"/>');

      // Legend top
      parts.push('<rect x="64" y="18" width="14" height="14" rx="3" fill="var(--au-accent)"/>');
      parts.push('<text x="84" y="29" fill="var(--au-text)" font-size="11.5" font-weight="600">Menselijke / inhoudelijke reacties</text>');
      parts.push('<rect x="315" y="18" width="14" height="14" rx="3" fill="var(--au-surface-alt)" stroke="var(--au-accent-strong)" stroke-width="1.2"/>');
      parts.push('<text x="335" y="29" fill="var(--au-text)" font-size="11.5" font-weight="600">Geautomatiseerde / systeemmeldingen</text>');
      parts.push('<line x1="600" y1="25" x2="624" y2="25" stroke="var(--au-text-muted)" stroke-width="1.8" stroke-dasharray="5 4"/>');
      parts.push('<text x="630" y="29" fill="var(--au-text-muted)" font-size="11" font-weight="600">Vlakke referentielijn</text>');
      parts.push('<line x1="780" y1="25" x2="804" y2="25" stroke="var(--au-accent-strong)" stroke-width="2.2"/>');
      parts.push('<text x="810" y="29" fill="var(--au-accent-strong)" font-size="11" font-weight="600">Theoretische seizoenssinus</text>');

      // Baseline & Y grid
      for (var g = 0; g <= 4; g++) {
        var gv = Math.round((yMaxScale / 4) * g);
        var gy = yBottom - (gv / yMaxScale) * plotH;
        parts.push('<line x1="' + x0 + '" y1="' + gy.toFixed(1) + '" x2="' + x1 + '" y2="' + gy.toFixed(1) + '" stroke="var(--au-border)" stroke-opacity="0.55" stroke-width="1"/>');
        parts.push('<text x="' + (x0 - 10) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" fill="var(--au-text-muted)" font-size="10.5">' + gv + '</text>');
      }

      // Stacked bars per month
      for (var k = 0; k < 12; k++) {
        var cx = x0 + (k + 0.5) * colW;
        var bx = cx - barW / 2;
        var hVal = human[k];
        var aVal = auto[k];
        var sumVal = hVal + aVal;
        var hPx = (hVal / yMaxScale) * plotH;
        var aPx = (aVal / yMaxScale) * plotH;
        var hy = yBottom - hPx;
        var ay = hy - aPx;
        var tip = MONTHS[k] + ": " + sumVal + " stukken (" + hVal + " menselijk, " + aVal + " geautomatiseerd)";

        parts.push("<g><title>" + escapeXml(tip) + "</title>");
        if (hPx > 0) {
          parts.push('<rect x="' + bx.toFixed(1) + '" y="' + hy.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + hPx.toFixed(1) + '" rx="2" fill="var(--au-accent)"/>');
        }
        if (aPx > 0) {
          parts.push('<rect x="' + bx.toFixed(1) + '" y="' + ay.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + aPx.toFixed(1) + '" rx="2" fill="var(--au-surface-alt)" stroke="var(--au-accent-strong)" stroke-width="1"/>');
        }
        var labelY = Math.max(yTop - 6, ay - 6);
        parts.push('<text x="' + cx.toFixed(1) + '" y="' + labelY.toFixed(1) + '" text-anchor="middle" fill="var(--au-text)" font-size="11" font-weight="700">' + sumVal + '</text>');
        parts.push('<text x="' + cx.toFixed(1) + '" y="' + (yBottom + 20) + '" text-anchor="middle" fill="var(--au-text-muted)" font-size="11.5" font-weight="600">' + MONTHS[k] + '</text>');
        parts.push("</g>");
      }

      // Flat reference line (average)
      var avgY = yBottom - (avg / yMaxScale) * plotH;
      parts.push('<line x1="' + x0 + '" y1="' + avgY.toFixed(1) + '" x2="' + x1 + '" y2="' + avgY.toFixed(1) + '" stroke="var(--au-text-muted)" stroke-width="1.8" stroke-dasharray="6 5"/>');

      // Theoretical seasonal sinusoid scaled around average
      var amp = Math.max(avg * 0.42, yMaxScale * 0.12);
      var sinPts = [];
      for (var s = 0; s <= 120; s++) {
        var t = s / 120;
        var sx = x0 + t * plotW;
        var sVal = avg - amp * Math.cos(2 * Math.PI * t);
        var sy = yBottom - (sVal / yMaxScale) * plotH;
        if (sy < yTop) sy = yTop;
        if (sy > yBottom) sy = yBottom;
        sinPts.push(sx.toFixed(1) + "," + sy.toFixed(1));
      }
      parts.push('<path d="M ' + sinPts.join(" L ") + '" fill="none" stroke="var(--au-accent-strong)" stroke-width="2.2" stroke-opacity="0.88"/>');

      parts.push('<text x="580" y="314" text-anchor="middle" fill="var(--au-text-muted)" font-size="11">Gemiddelde per maand: ' + avg.toFixed(1) + ' stukken (selectie: ' + (state.year === "ALL" ? "alle jaren" : state.year) + ', ' + (state.dir === "IN" ? "alleen ontvangen IN" : "IN + UIT") + ')</text>');
      parts.push("</svg>");
      svgWrap.innerHTML = parts.join("");

      var pctHuman = total > 0 ? Math.round((totalHuman / total) * 100) : 0;
      var pctAuto = total > 0 ? 100 - pctHuman : 0;
      summary.innerHTML =
        "In deze selectie staan <strong>" + total + "</strong> stukken: " +
        "<strong>" + totalHuman + "</strong> menselijke of inhoudelijke reacties (" + pctHuman + "%) en " +
        "<strong>" + totalAuto + "</strong> geautomatiseerde of systeemmeldingen (" + pctAuto + "%). " +
        "Indeling op basis van transparante trefwoorden in titel of beschrijving (onder meer automatisch, ontvangstbevestiging, aanmaning, incasso, herinnering, ticket en portaalmelding). " +
        '<a href="cyclus.html#sec-cyclus-seizoen">Lees meer over de twee klokken en de seizoenssinus →</a>';
    }

    yearSelect.addEventListener("change", function () {
      state.year = yearSelect.value;
      render();
    });
    dirSelect.addEventListener("change", function () {
      state.dir = dirSelect.value;
      render();
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
