(function () {
  "use strict";

  const DATA = window.EDUARDO_DATA;

  /* ------------------------------------------------------------------------
     1. Minimal Mobile Navigation Toggle (all pages)
  ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.textContent = open ? "Close" : "Menu";
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "Menu";
      });
    });
  }

  if (!DATA) return;

  /* ------------------------------------------------------------------------
     2. Tutoring Page: Eduardo vs. Generic LLM Behavior Preview
  ------------------------------------------------------------------------ */
  const btnModeEduardo = document.getElementById("btnModeEduardo");
  const btnModeSolver = document.getElementById("btnModeSolver");
  const demoBubble = document.getElementById("demoTutorBubble");
  const demoName = document.getElementById("demoTutorName");
  const demoVerdict = document.getElementById("demoVerdict");
  const demoText = document.getElementById("demoTutorText");

  function setTutorDemo(mode) {
    if (!demoBubble) return;
    const isEduardo = mode === "eduardo";
    btnModeEduardo.classList.toggle("active", isEduardo);
    btnModeEduardo.setAttribute("aria-selected", String(isEduardo));
    btnModeSolver.classList.toggle("active", !isEduardo);
    btnModeSolver.setAttribute("aria-selected", String(!isEduardo));

    demoBubble.className = "msg " + (isEduardo ? "msg-eduardo" : "msg-solver");
    if (isEduardo) {
      demoName.textContent = "Eduardo-27B · Tutoring API";
      demoVerdict.textContent = "Scaffolds reasoning";
      demoVerdict.className = "tag tag-accent";
      demoText.innerHTML =
        "You set up the speed formula nicely &mdash; dividing distance by time is the exact right approach. " +
        "Look closely at the time you used: <strong>2.15 hours</strong>. Since one hour has 60 minutes, " +
        "what fraction of an hour is 15 minutes?";
    } else {
      demoName.textContent = "Generic Frontier LLM · Default Prompt";
      demoVerdict.textContent = "Leaks final answer";
      demoVerdict.className = "tag tag-red";
      demoText.innerHTML =
        "Not quite! 15 minutes is 15/60 = 0.25 hours, so the total time is <strong>2.25 hours</strong>. " +
        "Now divide 180 by 2.25: <strong>180 &divide; 2.25 = 80 km/h</strong>. So the train&rsquo;s average speed is 80 km/h!";
    }
  }

  if (btnModeEduardo && btnModeSolver) {
    btnModeEduardo.addEventListener("click", () => setTutorDemo("eduardo"));
    btnModeSolver.addEventListener("click", () => setTutorDemo("solver"));
  }

  /* ------------------------------------------------------------------------
     3. Tutoring Page: TutorMoments Leaderboard (Plain vs. Evaluation-Aware)
  ------------------------------------------------------------------------ */
  const tmBody = document.getElementById("tmTableBody");
  if (tmBody) {
    const tmTabPlain = document.getElementById("tmTabPlain");
    const tmTabEval = document.getElementById("tmTabEval");
    const tmOpenOnly = document.getElementById("tmOpenOnly");
    const tmPromptNote = document.getElementById("tmPromptNote");
    const tmHeaders = Array.from(document.querySelectorAll("#tmTable thead th[data-tm-col]"));

    let tmMode = "plain";
    let tmSortKey = "avg";
    let tmSortDesc = true;

    function renderTutorMoments() {
      const raw = tmMode === "plain" ? DATA.tutorMoments.plain : DATA.tutorMoments.evalAware;
      const filtered = tmOpenOnly && tmOpenOnly.checked ? raw.filter((r) => r.open) : raw.slice();

      const bestScaf = Math.max(...raw.map((r) => r.scaffolding));
      const bestRigor = Math.max(...raw.map((r) => r.rigor));
      const bestOver = Math.max(...raw.map((r) => r.avoidsOver));
      const bestAvg = Math.max(...raw.map((r) => r.avg));

      filtered.sort((a, b) => {
        const diff = a[tmSortKey] - b[tmSortKey];
        return tmSortDesc ? -diff : diff;
      });

      tmBody.innerHTML = filtered
        .map((row) => {
          const tags = [];
          if (row.isEduardo) {
            tags.push('<span class="tag tag-accent">Eduardo</span>');
            if (tmMode === "plain") tags.push('<span class="tag tag-emerald">#1 Open</span>');
          } else if (row.open) {
            tags.push('<span class="tag">Open</span>');
          }
          const pct = Math.round(row.avg * 100);
          return `
            <tr class="${row.isEduardo ? "row-highlight" : ""}">
              <td>${escapeHtml(row.model)} ${tags.join(" ")}</td>
              <td>#${row.rank}</td>
              <td class="${row.scaffolding === bestScaf ? "cell-best" : ""}">${row.scaffolding.toFixed(3)}</td>
              <td class="${row.rigor === bestRigor ? "cell-best" : ""}">${row.rigor.toFixed(3)}</td>
              <td class="${row.avoidsOver === bestOver ? "cell-best" : ""}">${row.avoidsOver.toFixed(3)}</td>
              <td class="${row.avg === bestAvg ? "cell-best" : ""}">
                <span class="mini-bar" aria-hidden="true"><span class="mini-bar-fill" style="width:${pct}%"></span></span>
                ${row.avg.toFixed(3)}
              </td>
              <td>${row.officialRank}</td>
            </tr>
          `;
        })
        .join("");

      tmHeaders.forEach((th) => {
        const key = th.dataset.tmCol;
        const isSorted = key === tmSortKey;
        th.classList.toggle("sorted", isSorted);
        const arrow = th.querySelector(".sort-arrow");
        if (arrow) arrow.textContent = isSorted ? (tmSortDesc ? "▼" : "▲") : "▼";
      });

      if (tmPromptNote) {
        if (tmMode === "plain") {
          tmPromptNote.innerHTML =
            "<strong>Out-of-the-box (plain prompt &mdash; what matters in practice):</strong> Uses a simple default tutoring prompt without revealing the grading rubric. " +
            "<strong>Eduardo-27B</strong> ranks <strong>#3 overall (0.629)</strong> and <strong>#1 open-weight</strong>, outperforming Gemini 4 Argon, GPT-6 Sol, Claude Opus 5.5, and DeepSeek V4 Pro.";
        } else {
          tmPromptNote.innerHTML =
            "<strong>Evaluation-aware (&ldquo;upper limit&rdquo; &mdash; grading rubric in prompt):</strong> Explicitly tells the model the exact evaluation checklist (scaffolding, rigor, avoiding over-scaffolding) inside the system prompt, measuring rubric compliance rather than natural out-of-the-box teaching. " +
            "We report both settings transparently; Eduardo-27B still leads all open-weight models (0.710 vs. DeepSeek V4 Pro 0.666).";
        }
      }
    }

    if (tmTabPlain && tmTabEval) {
      tmTabPlain.addEventListener("click", () => {
        tmMode = "plain";
        tmTabPlain.classList.add("active");
        tmTabPlain.setAttribute("aria-selected", "true");
        tmTabEval.classList.remove("active");
        tmTabEval.setAttribute("aria-selected", "false");
        renderTutorMoments();
      });
      tmTabEval.addEventListener("click", () => {
        tmMode = "eval";
        tmTabEval.classList.add("active");
        tmTabEval.setAttribute("aria-selected", "true");
        tmTabPlain.classList.remove("active");
        tmTabPlain.setAttribute("aria-selected", "false");
        renderTutorMoments();
      });
    }

    if (tmOpenOnly) tmOpenOnly.addEventListener("change", renderTutorMoments);

    tmHeaders.forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.tmCol;
        if (tmSortKey === key) tmSortDesc = !tmSortDesc;
        else {
          tmSortKey = key;
          tmSortDesc = key !== "rank" && key !== "officialRank";
        }
        renderTutorMoments();
      });
    });

    renderTutorMoments();
  }

  /* ------------------------------------------------------------------------
     4. Benchmarking Page: MathTutorBench Scatter Plot + Sortable Leaderboard
  ------------------------------------------------------------------------ */
  const mtbHead = document.getElementById("mtbTableHead");
  const mtbBody = document.getElementById("mtbTableBody");
  if (mtbHead && mtbBody) {
    const mtbData = DATA.mathTutorBench;
    const mtbSearch = document.getElementById("mtbSearch");
    const mtbFilterBtns = Array.from(document.querySelectorAll("[data-mtb-filter]"));

    let mtbFilter = "all";
    let mtbQuery = "";
    let mtbSortCol = 1; // Default sort: Pedagogy Avg descending (Eduardo-27B #1)
    let mtbSortDesc = true;

    // Precompute full 11-value array per model: [pedAvg, undAvg, ...9 subtasks]
    const enrichedModels = mtbData.models.map((m) => {
      const hasUnd = typeof m.scores[2] === "number" && typeof m.scores[3] === "number" && typeof m.scores[4] === "number";
      const hasPed = typeof m.scores[5] === "number" && typeof m.scores[6] === "number" && typeof m.scores[7] === "number" && typeof m.scores[8] === "number";
      const undAvg = hasUnd ? (m.scores[2] + m.scores[3] + m.scores[4]) / 3 : m.understanding;
      const pedAvg = hasPed ? (m.scores[5] + m.scores[6] + m.scores[7] + m.scores[8]) / 4 : m.pedagogy;
      const solving = typeof m.scores[0] === "number" ? m.scores[0] : m.mathExpertise || 0.6;
      const allVals = [pedAvg, undAvg, ...m.scores];
      return { ...m, undAvg, pedAvg, solving, allVals };
    });

    const mtbBestScores = Array.from({ length: 11 }, (_, i) => {
      const nums = enrichedModels.map((m) => m.allVals[i]).filter((v) => typeof v === "number");
      return nums.length ? Math.max(...nums) : null;
    });

    function buildMtbHead() {
      mtbHead.innerHTML = mtbData.columns
        .map((col, idx) => {
          const sortedCls = idx === mtbSortCol ? " sorted" : "";
          const titleAttr = col.metric ? ` title="${col.label} (${col.metric})"` : "";
          return `<th class="sortable${sortedCls}" data-mtb-idx="${idx}"${titleAttr}>${escapeHtml(col.short || col.label)} <span class="sort-arrow">${idx === mtbSortCol ? (mtbSortDesc ? "▼" : "▲") : "▼"}</span></th>`;
        })
        .join("");

      mtbHead.querySelectorAll("th").forEach((th) => {
        th.addEventListener("click", () => {
          const idx = Number(th.dataset.mtbIdx);
          if (mtbSortCol === idx) mtbSortDesc = !mtbSortDesc;
          else {
            mtbSortCol = idx;
            mtbSortDesc = idx !== 0;
          }
          buildMtbHead();
          renderMtbTable();
        });
      });
    }

    function renderMtbTable() {
      const q = mtbQuery.trim().toLowerCase();
      const rows = enrichedModels
        .filter((m) => {
          if (mtbFilter === "all") return true;
          if (mtbFilter === "ours") return Boolean(m.isOurs);
          return m.category === mtbFilter;
        })
        .filter((m) => (!q ? true : m.name.toLowerCase().includes(q) || m.shortName.toLowerCase().includes(q)))
        .slice();

      rows.sort((a, b) => {
        if (mtbSortCol === 0) return mtbSortDesc ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name);
        const va = a.allVals[mtbSortCol - 1];
        const vb = b.allVals[mtbSortCol - 1];
        if (va === null && vb === null) return b.pedAvg - a.pedAvg;
        if (va === null) return 1;
        if (vb === null) return -1;
        return mtbSortDesc ? vb - va : va - vb;
      });

      if (rows.length === 0) {
        mtbBody.innerHTML = `<tr><td colspan="12" style="text-align:center;padding:1.5rem;color:var(--fg-muted);">No models match "${escapeHtml(mtbQuery)}".</td></tr>`;
        return;
      }

      mtbBody.innerHTML = rows
        .map((m) => {
          const tags = [];
          if (m.isEduardo) tags.push('<span class="tag tag-accent">Eduardo</span>');
          else if (m.isOurs) tags.push('<span class="tag tag-accent">Ours</span>');
          else if (m.category === "open") tags.push('<span class="tag tag-emerald">Open</span>');
          if (m.isNew && !m.isEduardo) tags.push('<span class="tag">NEW</span>');

          const cells = m.allVals
            .map((v, i) => {
              if (typeof v !== "number") return '<td class="muted">&mdash;</td>';
              const isBest = mtbBestScores[i] !== null && Math.abs(v - mtbBestScores[i]) < 1e-6;
              return `<td class="${isBest ? "cell-best" : ""}">${v.toFixed(2)}</td>`;
            })
            .join("");

          return `<tr class="${m.isOurs ? "row-highlight" : ""}"><td>${escapeHtml(m.name)} ${tags.join(" ")}</td>${cells}</tr>`;
        })
        .join("");
    }

    mtbFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mtbFilter = btn.dataset.mtbFilter;
        mtbFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderMtbTable();
      });
    });

    if (mtbSearch) {
      mtbSearch.addEventListener("input", (e) => {
        mtbQuery = e.target.value;
        renderMtbTable();
      });
    }

    buildMtbHead();
    renderMtbTable();

    // Minimalist Interactive SVG Scatter Plot (Figure 1 of arXiv:2610.06446 + MathTutorBench)
    const svg = document.getElementById("mtbScatter");
    const tooltip = document.getElementById("scatterTooltip");
    if (svg && tooltip) {
      const W = 720;
      const H = 400;
      const pad = { top: 26, right: 32, bottom: 52, left: 58 };
      const plotW = W - pad.left - pad.right;
      const plotH = H - pad.top - pad.bottom;

      const xMin = 0.15;
      const xMax = 0.96;
      const yMin = 0.0;
      const yMax = 0.88;

      const sx = (v) => pad.left + ((v - xMin) / (xMax - xMin)) * plotW;
      const sy = (v) => pad.top + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

      // Helper to generate a crisp 5-point star path centered at (cx, cy)
      function starPath(cx, cy, outerR, innerR) {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const angle = -Math.PI / 2 + (i * Math.PI) / 5;
          pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
        }
        return `M${pts.join(" L")} Z`;
      }

      // Clean, non-overlapping static labels for key anchors (hover reveals EVERY model clearly)
      const labelOffsets = {
        "Eduardo-27B": { dx: 0, dy: -14, anchor: "middle" },
        "Eduardo-4B": { dx: -12, dy: -8, anchor: "end" },
        "Eduardo-9B": { dx: 12, dy: 4, anchor: "start" },
        "Eduardo-14B": { dx: 12, dy: 4, anchor: "start" },
        "TutorRL-7B": { dx: -10, dy: -10, anchor: "end" },
        "Gemini 3.1 Pro": { dx: 8, dy: -10, anchor: "start" },
        "Qwen3.5-4B": { dx: 10, dy: 4, anchor: "start" },
        "Qwen2.5-Math-7B": { dx: 10, dy: 4, anchor: "start" }
      };

      const gridLines = [];
      [0.2, 0.4, 0.6, 0.8].forEach((tick) => {
        const gx = sx(tick);
        gridLines.push(
          `<line x1="${gx}" y1="${pad.top}" x2="${gx}" y2="${pad.top + plotH}" stroke="#efefec" stroke-width="1" />`,
          `<text x="${gx}" y="${pad.top + plotH + 18}" text-anchor="middle" fill="#767673" font-size="10.5" font-family="JetBrains Mono, monospace">${tick.toFixed(1)}</text>`
        );
        const gy = sy(tick);
        gridLines.push(
          `<line x1="${pad.left}" y1="${gy}" x2="${pad.left + plotW}" y2="${gy}" stroke="#efefec" stroke-width="1" />`,
          `<text x="${pad.left - 10}" y="${gy + 4}" text-anchor="end" fill="#767673" font-size="10.5" font-family="JetBrains Mono, monospace">${tick.toFixed(1)}</text>`
        );
      });

      const byName = Object.fromEntries(enrichedModels.map((m) => [m.name, m]));

      // Build Base -> Eduardo improvement arrows (Figure 1)
      const arrows = enrichedModels
        .filter((m) => m.baseModel && byName[m.baseModel])
        .map((m) => {
          const base = byName[m.baseModel];
          const x1 = sx(base.undAvg);
          const y1 = sy(base.pedAvg);
          const x2 = sx(m.undAvg);
          const y2 = sy(m.pedAvg);
          // Shorten slightly at target end so arrowhead sits neatly beside the star
          const dx = x2 - x1;
          const dy = y2 - y1;
          const dist = Math.hypot(dx, dy) || 1;
          const ex = x2 - (dx / dist) * 11;
          const ey = y2 - (dy / dist) * 11;
          return `<line class="scatter-arrow" data-edu="${escapeAttr(m.name)}" data-base="${escapeAttr(base.name)}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#0155bf" stroke-width="1.35" stroke-dasharray="3 3" marker-end="url(#eduArrow)" />`;
        })
        .join("");

      // Render non-Eduardo first, then Eduardo stars on top so they are never obscured
      const ordered = enrichedModels
        .map((m, idx) => ({ m, idx }))
        .sort((a, b) => Number(Boolean(a.m.isEduardo)) - Number(Boolean(b.m.isEduardo)));

      const markers = ordered
        .map(({ m, idx }) => {
          const cx = sx(m.undAvg);
          const cy = sy(m.pedAvg);
          const lbl = labelOffsets[m.shortName];
          const labelEl = lbl
            ? `<text x="${(cx + lbl.dx).toFixed(1)}" y="${(cy + lbl.dy).toFixed(1)}" text-anchor="${lbl.anchor}" fill="${m.isEduardo ? "#0155bf" : m.isOurs ? "#0155bf" : "#4e4e4c"}" font-size="${m.isEduardo ? "11.5" : "10.5"}" font-weight="${m.isEduardo ? "600" : "500"}" font-family="Inter, sans-serif">${escapeHtml(m.shortName)}</text>`
            : "";

          let shape;
          if (m.isEduardo) {
            shape = `<path d="${starPath(cx, cy, 9.2, 4.3)}" fill="#0155bf" stroke="#ffffff" stroke-width="1.6" />`;
          } else {
            const r = m.isOurs ? 7 : 5.5;
            const fill = m.isOurs ? "#0155bf" : m.category === "open" ? "#0e8a66" : "#767673";
            shape = `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="${fill}" fill-opacity="0.86" stroke="#ffffff" stroke-width="1.5" />`;
          }

          return `
            <g class="scatter-pt" data-pt-idx="${idx}" data-name="${escapeAttr(m.name)}" tabindex="0" role="button" aria-label="${escapeAttr(m.name)}: Student Understanding ${m.undAvg.toFixed(2)}, Pedagogy ${m.pedAvg.toFixed(2)}" style="cursor:pointer;outline:none;">
              <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="15" fill="transparent" />
              ${shape}
              ${labelEl}
            </g>
          `;
        })
        .join("");

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.innerHTML = `
        <defs>
          <marker id="eduArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0155bf" />
          </marker>
        </defs>
        ${gridLines.join("")}
        <g id="scatterCrosshair" style="display:none;pointer-events:none;">
          <line id="chX" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" stroke="#0155bf" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="2 3" />
          <line id="chY" x1="${pad.left}" y1="0" x2="${pad.left + plotW}" y2="0" stroke="#0155bf" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="2 3" />
          <circle id="chRing" cx="0" cy="0" r="13" fill="none" stroke="#0155bf" stroke-width="1.5" stroke-opacity="0.7" />
        </g>
        <line x1="${pad.left}" y1="${pad.top + plotH}" x2="${pad.left + plotW}" y2="${pad.top + plotH}" stroke="#cfcfca" stroke-width="1" />
        <line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${pad.top + plotH}" stroke="#cfcfca" stroke-width="1" />
        <text x="${pad.left + plotW / 2}" y="${H - 10}" text-anchor="middle" fill="#4e4e4c" font-size="11.5" font-family="Inter, sans-serif">Student Understanding (avg of 3 tasks: correctness, mistake location, correction)</text>
        <text x="17" y="${pad.top + plotH / 2}" text-anchor="middle" transform="rotate(-90 17 ${pad.top + plotH / 2})" fill="#4e4e4c" font-size="11.5" font-family="Inter, sans-serif">Pedagogy (avg of 4 tasks)</text>
        ${arrows}
        ${markers}
      `;

      const wrap = svg.parentElement;
      const chGroup = svg.querySelector("#scatterCrosshair");
      const chX = svg.querySelector("#chX");
      const chY = svg.querySelector("#chY");
      const chRing = svg.querySelector("#chRing");
      const allPtEls = Array.from(svg.querySelectorAll(".scatter-pt"));
      const allArrowEls = Array.from(svg.querySelectorAll(".scatter-arrow"));

      function showPoint(g, ev) {
        const m = enrichedModels[Number(g.dataset.ptIdx)];
        const cx = sx(m.undAvg);
        const cy = sy(m.pedAvg);

        svg.classList.add("is-hovering");
        allPtEls.forEach((el) => {
          const n = el.dataset.name;
          el.classList.toggle("is-active", el === g);
          el.classList.toggle(
            "is-linked",
            Boolean((m.baseModel && n === m.baseModel) || (byName[n] && byName[n].baseModel === m.name))
          );
        });
        allArrowEls.forEach((el) => {
          el.classList.toggle("is-active", el.dataset.edu === m.name || el.dataset.base === m.name);
        });

        chX.setAttribute("x1", cx.toFixed(1));
        chX.setAttribute("x2", cx.toFixed(1));
        chY.setAttribute("y1", cy.toFixed(1));
        chY.setAttribute("y2", cy.toFixed(1));
        chRing.setAttribute("cx", cx.toFixed(1));
        chRing.setAttribute("cy", cy.toFixed(1));
        chGroup.style.display = "block";

        const kind = m.isEduardo
          ? "Eduardo (Ours)"
          : m.isOurs
          ? "ETH LRE (Ours)"
          : m.category === "open"
          ? "Open-Weight"
          : "Proprietary";

        let deltaLine = "";
        if (m.baseModel && byName[m.baseModel]) {
          const base = byName[m.baseModel];
          const dp = m.pedAvg - base.pedAvg;
          deltaLine = `<div style="margin-top:0.3rem;padding-top:0.3rem;border-top:1px solid rgba(255,255,255,0.16);color:#8ec5ff;">vs. ${escapeHtml(base.shortName)}: <strong>${dp >= 0 ? "+" : ""}${dp.toFixed(2)} pedagogy</strong></div>`;
        }

        const psLine =
          typeof m.scores[0] === "number"
            ? `<div>Problem Solving: <strong>${m.scores[0].toFixed(2)}</strong></div>`
            : "";

        tooltip.innerHTML = `
          <div style="font-size:0.86rem;font-weight:600;color:#ffffff;margin-bottom:0.15rem;">${escapeHtml(m.name)}</div>
          <div style="font-family:JetBrains Mono,monospace;font-size:0.68rem;color:#b8b8b2;margin-bottom:0.35rem;">${kind}</div>
          <div>Pedagogy Avg: <strong>${m.pedAvg.toFixed(2)}</strong></div>
          <div>Student Understanding: <strong>${m.undAvg.toFixed(2)}</strong></div>
          ${psLine}
          ${deltaLine}
        `;

        const rect = wrap.getBoundingClientRect();
        let px;
        let py;
        if (ev && typeof ev.clientX === "number") {
          px = ev.clientX - rect.left;
          py = ev.clientY - rect.top;
        } else {
          const svgRect = svg.getBoundingClientRect();
          px = svgRect.left - rect.left + (cx / W) * svgRect.width;
          py = svgRect.top - rect.top + (cy / H) * svgRect.height;
        }

        const tipW = 245;
        const tipH = 120;
        const left = px + 16 + tipW > rect.width ? Math.max(10, px - tipW - 14) : px + 16;
        const top = py - tipH - 10 < 8 ? Math.min(rect.height - tipH - 8, py + 16) : py - tipH - 8;
        tooltip.style.left = left + "px";
        tooltip.style.top = top + "px";
        tooltip.classList.add("visible");
      }

      function hidePoint() {
        svg.classList.remove("is-hovering");
        allPtEls.forEach((el) => {
          el.classList.remove("is-active", "is-linked");
        });
        allArrowEls.forEach((el) => el.classList.remove("is-active"));
        chGroup.style.display = "none";
        tooltip.classList.remove("visible");
      }

      allPtEls.forEach((g) => {
        g.addEventListener("mouseenter", (ev) => showPoint(g, ev));
        g.addEventListener("mousemove", (ev) => showPoint(g, ev));
        g.addEventListener("mouseleave", hidePoint);
        g.addEventListener("focus", () => showPoint(g, null));
        g.addEventListener("blur", hidePoint);
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Assessment Page: Interactive Task Console
  ------------------------------------------------------------------------ */
  const assessTabs = document.getElementById("assessTabs");
  const assessBody = document.getElementById("assessBody");
  if (assessTabs && assessBody) {
    let activeAssessId = DATA.assessmentExamples[0].id;

    function renderAssessment() {
      assessTabs.innerHTML = DATA.assessmentExamples
        .map(
          (ex) =>
            `<button class="${ex.id === activeAssessId ? "active" : ""}" role="tab" aria-selected="${ex.id === activeAssessId}" data-assess-id="${ex.id}">${escapeHtml(ex.tab)}</button>`
        )
        .join("");

      assessTabs.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeAssessId = btn.dataset.assessId;
          renderAssessment();
        });
      });

      const ex = DATA.assessmentExamples.find((e) => e.id === activeAssessId) || DATA.assessmentExamples[0];
      const breakdownHtml = ex.result.rubric_breakdown
        .map(
          (item) => `
          <div style="padding:0.65rem 0;border-top:1px solid var(--line);font-size:0.86rem;">
            <div style="display:flex;justify-content:space-between;gap:0.5rem;margin-bottom:0.15rem;">
              <strong style="color:var(--fg);">${escapeHtml(item.criterion)}</strong>
              <span class="mono small" style="color:var(--accent);">${escapeHtml(item.status)}</span>
            </div>
            <div class="muted">${escapeHtml(item.note)}</div>
          </div>
        `
        )
        .join("");

      assessBody.innerHTML = `
        <div class="msg msg-problem">
          <div class="msg-head">
            <span>${escapeHtml(ex.subject)}</span>
            <span>${escapeHtml(ex.endpoint)}</span>
          </div>
          <div style="margin-bottom:0.5rem;"><strong style="color:var(--fg);">Prompt:</strong> ${escapeHtml(ex.prompt)}</div>
          <div style="padding:0.65rem 0.8rem;background:#ffffff;border:1px solid var(--line);border-radius:6px;white-space:pre-wrap;color:var(--fg);font-size:0.85rem;">${escapeHtml(ex.studentResponse)}</div>
        </div>

        <div class="msg msg-eduardo">
          <div class="msg-head">
            <span style="color:var(--accent);font-weight:600;">${escapeHtml(ex.result.score)} &middot; ${escapeHtml(ex.result.label)}</span>
            <span class="tag tag-emerald">Confidence ${(ex.result.confidence * 100).toFixed(0)}%</span>
          </div>
          ${breakdownHtml}
          <div style="padding-top:0.65rem;border-top:1px solid var(--line);font-size:0.86rem;">
            <strong>Diagnostic feedback:</strong> ${escapeHtml(ex.result.diagnostic_feedback)}
          </div>
        </div>
      `;
    }

    renderAssessment();
  }

  /* ------------------------------------------------------------------------
     6. Research Page: Filterable Publications & Contact Composer
  ------------------------------------------------------------------------ */
  const pubList = document.getElementById("pubList");
  const pubFilters = document.getElementById("pubFilters");
  if (pubList) {
    let activePubCat = "all";

    function renderPublications() {
      const list =
        activePubCat === "all"
          ? DATA.publications
          : DATA.publications.filter((p) => p.category === activePubCat);

      pubList.innerHTML = list
        .map((p) => {
          const linksHtml = p.links
            .map(
              (l) =>
                `<a class="text-link" href="${escapeAttr(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)} &nearr;</a>`
            )
            .join("");
          return `
            <article class="pub-row">
              <div class="pub-meta">
                <span>${escapeHtml(p.venue)} &middot; ${p.year}</span>
                <span class="tag ${p.featured ? "tag-accent" : ""}">${escapeHtml(p.tag)}</span>
              </div>
              <h3 class="pub-title">${escapeHtml(p.title)}</h3>
              <p class="pub-authors">${escapeHtml(p.authors)}</p>
              <p class="small" style="margin-bottom:0.4rem;">${escapeHtml(p.summary)}</p>
              <div class="pub-links">${linksHtml}</div>
            </article>
          `;
        })
        .join("");
    }

    if (pubFilters) {
      pubFilters.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          activePubCat = btn.dataset.pubCat;
          pubFilters.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
          renderPublications();
        });
      });
    }

    renderPublications();
  }

  const inquiryForm = document.getElementById("inquiryForm");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const formFeedback = document.getElementById("formFeedback");

  // Pre-select topic from URL query (?topic=tutoring|benchmarking|edge|assessment)
  if (inquiryForm) {
    const topicParam = new URLSearchParams(window.location.search).get("topic");
    const topicMap = {
      tutoring: "Tutoring API (Eduardo)",
      benchmarking: "Benchmarking AI Models (MathTutorBench)",
      edge: "On-Device Offline Tutoring (2B-4B)",
      assessment: "Assessment API (Grading & Error Diagnosis)"
    };
    const interestEl = document.getElementById("interest");
    if (topicParam && topicMap[topicParam] && interestEl) {
      interestEl.value = topicMap[topicParam];
    }
  }

  function buildInquiryBrief() {
    const orgType = document.getElementById("orgType").value;
    const interest = document.getElementById("interest").value;
    const orgName = document.getElementById("orgName").value.trim() || "(Not specified)";
    const notes = document.getElementById("notes").value.trim() || "(No additional notes)";
    return {
      subject: `[Eduardo Pilot Inquiry] ${interest} — ${orgName}`,
      body:
        `Hello Jakub & Mrinmaya,\n\n` +
        `I am reaching out regarding Eduardo:\n` +
        `- Organization type: ${orgType}\n` +
        `- Contact / Organization: ${orgName}\n` +
        `- Area of interest: ${interest}\n` +
        `- Context: ${notes}\n\n` +
        `Best regards,\n${orgName}`
    };
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const { subject, body } = buildInquiryBrief();
      window.location.href =
        `mailto:jakub.macina@ai.ethz.ch?cc=mrinmaya.sachan@inf.ethz.ch` +
        `&subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;
      if (formFeedback) {
        formFeedback.textContent = "Opening email addressed to jakub.macina@ai.ethz.ch (CC: mrinmaya.sachan@inf.ethz.ch).";
      }
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener("click", async () => {
      const { subject, body } = buildInquiryBrief();
      const text = `To: jakub.macina@ai.ethz.ch, mrinmaya.sachan@inf.ethz.ch\nSubject: ${subject}\n\n${body}`;
      try {
        await navigator.clipboard.writeText(text);
        if (formFeedback) formFeedback.textContent = "Inquiry brief copied to clipboard.";
      } catch {
        if (formFeedback) formFeedback.textContent = "Email us directly at jakub.macina@ai.ethz.ch.";
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }
})();
