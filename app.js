/**
 * 赵士杰 · 具身智能全链路思考站 交互控制层 (v1.0)
 */

(function () {
  const D = window.PORTFOLIO_DATA;
  if (!D) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ==================== 1. MOBILE MENU & SCROLL SPY ==================== */
  const menuToggle = $("#menuToggle");
  const mobileDrawer = $("#mobileDrawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      mobileDrawer.classList.toggle("open");
    });
    $$(".drawer-link", mobileDrawer).forEach((link) => {
      link.addEventListener("click", () => mobileDrawer.classList.remove("open"));
    });
  }

  const navLinks = $$(".nav-link");
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY + 120;
      let currentId = "";
      sections.forEach((sec) => {
        if (sec.offsetTop <= y) currentId = "#" + sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === currentId);
      });
    },
    { passive: true }
  );

  /* ==================== 2. HERO METRICS ==================== */
  $("#heroMetrics").innerHTML = D.heroMetrics
    .map(
      (m) => `
      <div class="metric-card">
        <span class="metric-tag">${m.tag}</span>
        <div class="metric-val">${m.value}</div>
        <p class="metric-label">${m.label}</p>
      </div>`
    )
    .join("");

  /* ==================== 3. MODULE 01: 5-LAYER STACK ==================== */
  let activeLayerId = D.stackLayers[2].id; // Default to L3 Brain/OS

  function renderStack() {
    $("#stackLayers").innerHTML = D.stackLayers
      .map(
        (l) => `
        <button class="layer-btn ${l.id === activeLayerId ? "active" : ""}" data-layer="${l.id}" role="tab" aria-selected="${l.id === activeLayerId}">
          <span class="layer-code" style="background:${l.color}">${l.code}</span>
          <div class="layer-meta">
            <h4>${l.name}</h4>
            <p>${l.shortDesc}</p>
          </div>
        </button>`
      )
      .join("");

    const cur = D.stackLayers.find((l) => l.id === activeLayerId) || D.stackLayers[0];
    $("#stackDetail").innerHTML = `
      <div class="detail-top">
        <h3>${cur.code} · ${cur.name}</h3>
        <span class="badge badge-blue">PM 视角拆解</span>
      </div>
      <div class="detail-grid">
        <div class="detail-box">
          <h5>核心技术与产品组成</h5>
          <ul>${cur.techStack.map((i) => `<li>${i}</li>`).join("")}</ul>
        </div>
        <div class="detail-box">
          <h5>当前工程与落地瓶颈</h5>
          <ul>${cur.bottlenecks.map((i) => `<li>${i}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="detail-box" style="margin-bottom:16px">
        <h5>产品经理核心权衡点（Trade-off）</h5>
        <ul>${cur.pmTradeoffs.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>
      <div class="transfer-callout">
        <strong>我的过往可复用迁移点：</strong>${cur.transferFit}
      </div>
      <div class="todo-callout">
        ${cur.studyTodo}
      </div>
    `;

    $$(".layer-btn", $("#stackLayers")).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeLayerId = btn.dataset.layer;
        renderStack();
      });
    });
  }
  renderStack();

  $("#industryInsights").innerHTML = D.industryInsights
    .map(
      (ins) => `
      <div class="insight-card">
        <div class="insight-num">INSIGHT ${ins.num}</div>
        <h4>${ins.title}</h4>
        <p>${ins.body}</p>
      </div>`
    )
    .join("");

  /* ==================== 4. MODULE 02: 5 COMPANIES ==================== */
  let activeCompanyId = D.companies[2].id; // Default to LimX or first; all equally clickable

  function renderQuadrant() {
    const W = 400;
    const H = 360;
    const pad = 42;
    const plotW = W - pad * 2;
    const plotH = H - pad * 2;

    const nodesSvg = D.companies
      .map((c) => {
        const cx = pad + (c.pos.x / 100) * plotW;
        const cy = H - pad - (c.pos.y / 100) * plotH;
        const isActive = c.id === activeCompanyId;
        const r = isActive ? 12 : 8;
        const labelOffset = c.pos.x > 72 ? -12 : 12;
        const anchor = c.pos.x > 72 ? "end" : "start";
        return `
          <g class="quad-node" data-company="${c.id}" style="cursor:pointer">
            ${isActive ? `<circle cx="${cx}" cy="${cy}" r="20" fill="${c.badgeColor}" opacity="0.18"/>` : ""}
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="${c.badgeColor}" stroke="#fff" stroke-width="2.5"/>
            <text x="${cx + labelOffset}" y="${cy + 4}" text-anchor="${anchor}" font-size="${isActive ? 13 : 11.5}" font-weight="${isActive ? 800 : 600}" fill="#0f172a">${c.name}</text>
          </g>`;
      })
      .join("");

    $("#quadrantMap").innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" role="img" aria-label="五大公司战略定位图">
        <!-- Grid lines -->
        <line x1="${pad}" y1="${H / 2}" x2="${W - pad}" y2="${H / 2}" stroke="#cbd5e1" stroke-dasharray="4 4"/>
        <line x1="${W / 2}" y1="${pad}" x2="${W / 2}" y2="${H - pad}" stroke="#cbd5e1" stroke-dasharray="4 4"/>
        <rect x="${pad}" y="${pad}" width="${plotW}" height="${plotH}" fill="none" stroke="#e2e8f0" rx="6"/>

        <!-- Axis Labels -->
        <text x="${W / 2}" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">↑ 偏工业产线 / 科研大 B 端</text>
        <text x="${W / 2}" y="${H - 12}" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">↓ 偏商服交互 / 消费泛 C 端</text>
        <text x="14" y="${H / 2}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569" transform="rotate(-90 14 ${H / 2})">硬件 / 运控驱动</text>
        <text x="${W - 14}" y="${H / 2}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569" transform="rotate(90 ${W - 14} ${H / 2})">模型 / OS / 生态驱动</text>

        ${nodesSvg}
      </svg>`;

    $$(".quad-node", $("#quadrantMap")).forEach((node) => {
      node.addEventListener("click", () => {
        activeCompanyId = node.dataset.company;
        renderCompanies();
      });
    });
  }

  function renderCompanies() {
    renderQuadrant();
    $("#companyTabs").innerHTML = D.companies
      .map(
        (c) => `
        <button class="tab-btn ${c.id === activeCompanyId ? "active" : ""}" data-company="${c.id}" role="tab">
          ${c.name}
        </button>`
      )
      .join("");

    const c = D.companies.find((x) => x.id === activeCompanyId) || D.companies[0];
    $("#companyDetailBody").innerHTML = `
      <div class="company-title-row">
        <h3>${c.name}</h3>
        <span class="company-en">${c.en}</span>
        <span class="badge" style="background:${c.badgeColor}18;color:${c.badgeColor}">${c.archetype}</span>
      </div>
      <div class="company-kv-grid">
        <div class="kv-box">
          <div class="kv-label">团队基因与定位</div>
          <p class="kv-val">${c.gene}</p>
        </div>
        <div class="kv-box">
          <div class="kv-label">核心构型与产品矩阵</div>
          <p class="kv-val">${c.products}</p>
        </div>
        <div class="kv-box">
          <div class="kv-label">大小脑与软件路线</div>
          <p class="kv-val">${c.techRoute}</p>
        </div>
        <div class="kv-box">
          <div class="kv-label">商业化主战场与进展</div>
          <p class="kv-val">${c.commercial}</p>
        </div>
        <div class="kv-box">
          <div class="kv-label">核心护城河</div>
          <p class="kv-val">${c.moat}</p>
        </div>
        <div class="kv-box">
          <div class="kv-label">下一阶段产品化挑战</div>
          <p class="kv-val">${c.challenges}</p>
        </div>
      </div>
      <div class="pm-takeaway">
        <strong>PM 视角启示：</strong>${c.pmTakeaway}
      </div>
    `;

    $$(".tab-btn", $("#companyTabs")).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCompanyId = btn.dataset.company;
        renderCompanies();
      });
    });
  }
  renderCompanies();

  function renderCompareTable(mode = "all") {
    const colClass = (group) => {
      if (mode === "all") return "";
      return mode === group ? "col-focus" : "col-dim";
    };
    $("#companyCompareTable").innerHTML = `
      <thead>
        <tr>
          <th>代表企业</th>
          <th>战略流派</th>
          <th class="${colClass("tech")}">核心硬件构型</th>
          <th class="${colClass("tech")}">大小脑与软件路线</th>
          <th class="${colClass("biz")}">商业化主战场</th>
          <th class="${colClass("biz")}">核心壁垒 / 关键挑战</th>
        </tr>
      </thead>
      <tbody>
        ${D.companies
          .map(
            (c) => `
          <tr>
            <td><strong>${c.name}</strong><br/><span class="hint-text">${c.en}</span></td>
            <td><span class="badge" style="background:${c.badgeColor}18;color:${c.badgeColor}">${c.archetype}</span></td>
            <td class="${colClass("tech")}">${c.products}</td>
            <td class="${colClass("tech")}">${c.techRoute}</td>
            <td class="${colClass("biz")}">${c.commercial}</td>
            <td class="${colClass("biz")}"><strong>壁垒：</strong>${c.moat}<br/><strong>挑战：</strong>${c.challenges}</td>
          </tr>`
          )
          .join("")}
      </tbody>
    `;
  }
  renderCompareTable("all");

  $$(".pill", $("#tableHighlightControls")).forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".pill", $("#tableHighlightControls")).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCompareTable(btn.dataset.col);
    });
  });

  /* ==================== 5. MODULE 03: SCENARIO MODEL ==================== */
  $("#redlineGates").innerHTML = D.redlineGates
    .map(
      (g) => `
      <div class="gate-card">
        <div class="gate-num">${g.num}</div>
        <h4>${g.title}</h4>
        <p class="gate-q">${g.question}</p>
        <p class="gate-pass">✓ 通过标准：${g.passRule}</p>
        <p class="gate-fail">✗ ${g.failExample}</p>
      </div>`
    )
    .join("");

  let activeScenarioId = D.scenarioEvaluations[0].id;

  function badgeForStatus(status, text) {
    const map = { pass: "badge-green", conditional: "badge-amber", reject: "badge-red" };
    return `<span class="badge ${map[status] || "badge-blue"}">${text}</span>`;
  }

  function barColorForScore(score) {
    if (score >= 4) return "#059669";
    if (score === 3) return "#d97706";
    return "#dc2626";
  }

  function renderScenarioScoring() {
    $("#scenarioList").innerHTML = D.scenarioEvaluations
      .map(
        (sc) => `
        <button class="scenario-item ${sc.id === activeScenarioId ? "active" : ""}" data-sc="${sc.id}">
          <div class="sc-top">
            ${badgeForStatus(sc.status, sc.statusText)}
            <span class="sc-score">${sc.totalScore} / ${sc.maxScore}</span>
          </div>
          <p class="sc-name">${sc.name}</p>
        </button>`
      )
      .join("");

    const cur = D.scenarioEvaluations.find((s) => s.id === activeScenarioId) || D.scenarioEvaluations[0];
    $("#scenarioInspector").innerHTML = `
      <div class="detail-top">
        <div>
          <div style="margin-bottom:6px">${badgeForStatus(cur.status, cur.statusText)} <span class="badge badge-blue" style="margin-left:6px">${cur.marketType}</span></div>
          <h3>${cur.name}</h3>
        </div>
        <div style="text-align:right">
          <div class="hint-text">综合评分</div>
          <div style="font-family:var(--font-mono);font-size:26px;font-weight:800;color:var(--text)">${cur.totalScore}<span style="font-size:14px;color:var(--text-muted)"> / ${cur.maxScore}</span></div>
        </div>
      </div>
      <p style="margin:0 0 14px;font-size:14.5px;color:var(--text-secondary)">${cur.summary}</p>
      <div class="dim-list">
        ${cur.dims
          .map(
            (d) => `
          <div class="dim-row">
            <div class="dim-head">
              <span>${d.name}</span>
              <span style="font-family:var(--font-mono);color:${barColorForScore(d.score)}">${d.score} / 5</span>
            </div>
            <div class="dim-bar-track">
              <div class="dim-bar-fill" style="width:${(d.score / 5) * 100}%;background:${barColorForScore(d.score)}"></div>
            </div>
            <p class="dim-note">${d.note}</p>
          </div>`
          )
          .join("")}
      </div>
    `;

    $$(".scenario-item", $("#scenarioList")).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeScenarioId = btn.dataset.sc;
        renderScenarioScoring();
      });
    });
  }
  renderScenarioScoring();

  /* ==================== 6. DEEP SOLUTIONS ==================== */
  let activeSolId = D.solutions[0].id;

  function renderSolutions() {
    $("#solutionTabs").innerHTML = D.solutions
      .map(
        (s) => `
        <button class="tab-btn ${s.id === activeSolId ? "active" : ""}" data-sol="${s.id}" role="tab">
          ${s.tabName}
        </button>`
      )
      .join("");

    const s = D.solutions.find((x) => x.id === activeSolId) || D.solutions[0];
    $("#solutionContent").innerHTML = `
      <p class="sol-tagline">${s.tagline}</p>
      <p class="sol-why"><strong>场景切入逻辑：</strong>${s.whyScene}</p>
      <div class="arch-grid">
        ${s.architecture
          .map(
            (a) => `
          <div class="arch-card">
            <h5>${a.layer}</h5>
            <p>${a.detail}</p>
          </div>`
          )
          .join("")}
      </div>
      <h4 style="margin:0 0 10px;font-size:14.5px">核心交付与验收 KPI 目标</h4>
      <div class="kpi-grid">
        ${s.kpis
          .map(
            (k) => `
          <div class="kpi-box">
            <div class="kpi-label">${k.metric}</div>
            <div class="kpi-target">${k.target}</div>
          </div>`
          )
          .join("")}
      </div>
      <div class="todo-callout">${s.studyNote}</div>
    `;

    $$(".tab-btn", $("#solutionTabs")).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSolId = btn.dataset.sol;
        renderSolutions();
      });
    });
  }
  renderSolutions();

  /* ==================== 7. INTERACTIVE SIMULATOR ==================== */
  let activeSimId = D.simScenarios[0].id;

  function renderSimulator() {
    $("#simButtons").innerHTML = D.simScenarios
      .map(
        (sim) => `
        <button class="sim-btn ${sim.id === activeSimId ? "active" : ""}" data-sim="${sim.id}">
          ${sim.label}
        </button>`
      )
      .join("");

    const cur = D.simScenarios.find((s) => s.id === activeSimId) || D.simScenarios[0];
    $("#simStage").innerHTML = `
      <div class="sim-trigger">触发事件：${cur.trigger}</div>
      <div class="sim-flow">
        ${cur.steps
          .map(
            (st, idx) => `
          <div class="sim-step ${st.status}">
            <strong>STEP 0${idx + 1} · ${st.stage}</strong>
            <span>${st.detail}</span>
          </div>`
          )
          .join("")}
      </div>
    `;

    $$(".sim-btn", $("#simButtons")).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSimId = btn.dataset.sim;
        renderSimulator();
      });
    });
  }
  renderSimulator();

  /* ==================== 8. INTERACTIVE ROI / RNV CALCULATOR ==================== */
  const inCapex = $("#inCapex");
  const inWorkers = $("#inWorkers");
  const inWage = $("#inWage");
  const inSuccess = $("#inSuccess");
  const inRatio = $("#inRatio");

  function calcRoi() {
    const capex = Number(inCapex.value); // 万元
    const workers = Number(inWorkers.value); // 人
    const wage = Number(inWage.value); // 万元/年
    const success = Number(inSuccess.value) / 100; // 0-1
    const ratio = Number(inRatio.value); // 1:N

    $("#valCapex").textContent = `${capex} 万`;
    $("#valWorkers").textContent = `${workers.toFixed(1)} 人`;
    $("#valWage").textContent = `${wage} 万/年`;
    $("#valSuccess").textContent = `${Math.round(success * 100)}%`;
    $("#valRatio").textContent = `1 : ${ratio}`;

    // Assumptions: 3-year hardware depreciation; remote operator cost 15w/yr split across N robots; misc energy/maint 1.2w/yr
    const effectiveLaborSaved = workers * wage * success;
    const opsCostPerRobot = 15 / ratio + 1.2;
    const annualDepreciation = capex / 3;
    const annualOperatingNet = effectiveLaborSaved - opsCostPerRobot; // Cash flow before capex
    const annualRnv = effectiveLaborSaved - opsCostPerRobot - annualDepreciation; // Net value after 3-yr depreciation

    const paybackMonths = annualOperatingNet > 0 ? Math.round((capex / annualOperatingNet) * 12) : 999;

    let verdictText = "";
    let verdictColor = "#34d399";
    if (annualOperatingNet <= 0) {
      verdictColor = "#f87171";
      verdictText = "不可行（负现金流）：运维与陪护成本已超过替代人力收益，属于典型“伪刚需/高陪护陷阱”。";
    } else if (paybackMonths <= 24) {
      verdictColor = "#34d399";
      verdictText = `商业闭环健康（${paybackMonths} 个月回本）：符合 B 端客户 2 年内回本心理红线，具备规模化复购潜力。`;
    } else if (paybackMonths <= 36) {
      verdictColor = "#fbbf24";
      verdictText = `临界可行（${paybackMonths} 个月回本）：需通过提升运维配比（降低陪护成本）或压低硬件成本来进一步打开放量空间。`;
    } else {
      verdictColor = "#f87171";
      verdictText = `回本过慢（>${paybackMonths} 个月）：纯替代人工难以说服客户买单，除非叠加高风控止损或增量营收逻辑。`;
    }

    $("#roiOutput").innerHTML = `
      <div class="roi-kpis">
        <div>
          <div class="roi-num-label">年有效人力节省</div>
          <div class="roi-num-val" style="color:#93c5fd">${effectiveLaborSaved.toFixed(1)} 万</div>
        </div>
        <div>
          <div class="roi-num-label">年净值 RNV（扣3年折旧+运维）</div>
          <div class="roi-num-val" style="color:${annualRnv >= 0 ? "#34d399" : "#f87171"}">${annualRnv >= 0 ? "+" : ""}${annualRnv.toFixed(1)} 万</div>
        </div>
        <div>
          <div class="roi-num-label">静态回本周期</div>
          <div class="roi-num-val" style="color:${verdictColor}">${paybackMonths >= 999 ? "无法回本" : paybackMonths + " 个月"}</div>
        </div>
      </div>
      <div class="roi-verdict" style="color:${verdictColor}">
        <strong>经济账结论：</strong>${verdictText}
      </div>
    `;
  }

  [inCapex, inWorkers, inWage, inSuccess, inRatio].forEach((el) => {
    el.addEventListener("input", () => {
      $$(".pill", $("#roiPresets")).forEach((b) => b.classList.remove("active"));
      calcRoi();
    });
  });

  function applyPreset(key) {
    const p = D.roiPresets[key];
    if (!p) return;
    inCapex.value = p.capex;
    inWorkers.value = p.workers;
    inWage.value = p.wage;
    inSuccess.value = p.success;
    inRatio.value = p.ratio;
    $$(".pill", $("#roiPresets")).forEach((b) => {
      b.classList.toggle("active", b.dataset.preset === key);
    });
    calcRoi();
  }

  $$(".pill", $("#roiPresets")).forEach((btn) => {
    btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
  });

  $("#resetRoiBtn").addEventListener("click", () => applyPreset("retail"));
  calcRoi();

  /* ==================== 9. MODULE 04: TRANSFER & ROLES ==================== */
  $("#transferMatrix").innerHTML = D.transferMatrix
    .map(
      (t) => `
      <div class="transfer-row">
        <div class="transfer-box">
          <h4>${t.fromTitle}</h4>
          <p>${t.fromDetail}</p>
        </div>
        <div class="transfer-arrow">→</div>
        <div class="transfer-box transfer-to">
          <h4>${t.toTitle}</h4>
          <p>${t.toDetail}</p>
        </div>
      </div>`
    )
    .join("");

  $("#targetRoles").innerHTML = D.targetRoles
    .map(
      (r) => `
      <div class="role-card">
        <div class="role-top">
          <span class="badge ${r.priority.startsWith("P0") ? "badge-blue" : "badge-indigo"}">${r.priority}</span>
          <span class="badge badge-green">${r.match}</span>
        </div>
        <h4>${r.title}</h4>
        <p class="role-mission">${r.mission}</p>
        <ul class="role-list">${r.value.map((v) => `<li>${v}</li>`).join("")}</ul>
        <div class="role-fit">${r.fitCompanies}</div>
      </div>`
    )
    .join("");

  $("#honestGaps").innerHTML = D.honestGaps.map((g) => `<li>${g}</li>`).join("");

  $("#roadmapSteps").innerHTML = D.roadmap
    .map(
      (st) => `
      <div class="road-item">
        <span class="road-phase">${st.phase}</span>
        <div>
          <h5>${st.title}</h5>
          <p>${st.desc}</p>
        </div>
      </div>`
    )
    .join("");

  /* ==================== 10. MODULE 05: TIMELINE & COPY ==================== */
  $("#experienceTimeline").innerHTML = D.experiences
    .map(
      (exp) => `
      <div class="exp-card">
        <div class="exp-head">
          <div>
            <span class="exp-company">${exp.company}</span>
            <span class="exp-role">${exp.role}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <span class="badge badge-blue">${exp.tag}</span>
            <span class="exp-period">${exp.period}</span>
          </div>
        </div>
        <ul class="exp-list">${exp.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
      </div>`
    )
    .join("");

  const toast = $("#toast");
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  $$(".contact-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`已复制：${text}`);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(`已复制：${text}`);
      }
    });
  });
})();
