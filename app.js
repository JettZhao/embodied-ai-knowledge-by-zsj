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

  /* ==================== 3. MODULE 01: 3-VIEW LAYERED ARCHITECTURE + TERM WIKI ==================== */
  const ARCH_VIEWS = window.ARCH_VIEWS || [];
  const ARCH_RELATIONS = window.ARCH_RELATIONS || {};
  const MODULE_DEPLOY = window.MODULE_DEPLOY || {};
  const CLOUD_EDGE_COMPARE = window.CLOUD_EDGE_COMPARE || null;
  const GLOSSARY = window.TERM_GLOSSARY || {};
  const TERM_WIKI = window.TERM_WIKI || {};

  const DEPLOY_TIERS = {
    edge: { label: "端侧运行", fullLabel: "端侧运行 · 机载芯片本地实时闭环", badge: "端侧" },
    hybrid: { label: "端云协同", fullLabel: "端云协同 · 端侧快响应/兜底 + 边缘盒/云端重推理", badge: "端云" },
    cloud: { label: "云端集群", fullLabel: "云端 / 机房集群 · 离线训练 / 仿真 / 调度中心", badge: "云端" },
    hw: { label: "硬件/现场", fullLabel: "物理本体硬件 / 客户现场物理设施", badge: "硬件/现场" }
  };
  let activeDeployFilter = "all";

  // Build alias -> wikiKey lookup + longest-first regex for safe inline term highlighting
  const aliasToWikiKey = {};
  const allAliases = [];
  Object.entries(TERM_WIKI).forEach(([key, entry]) => {
    (entry.aliases || []).forEach((alias) => {
      if (!aliasToWikiKey[alias]) {
        aliasToWikiKey[alias] = key;
        allAliases.push(alias);
      }
    });
  });
  allAliases.sort((a, b) => b.length - a.length);
  const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const termRegex = allAliases.length
    ? new RegExp(allAliases.map(escapeRegExp).join("|"), "g")
    : null;

  function linkTerms(text) {
    if (!text || !termRegex) return text || "";
    // Preserve any existing HTML tags by only replacing text outside tags
    return String(text)
      .split(/(<[^>]+>)/g)
      .map((part) => {
        if (part.startsWith("<")) return part;
        return part.replace(termRegex, (match) => {
          const key = aliasToWikiKey[match];
          if (!key) return match;
          return `<button type="button" class="inline-term" data-wiki="${key}" title="点击查看「${match}」实现原理与图解">${match}</button>`;
        });
      })
      .join("");
  }

  function findWikiKeyForGlossaryTerm(term) {
    if (aliasToWikiKey[term]) return aliasToWikiKey[term];
    for (const alias of allAliases) {
      if (term.includes(alias)) return aliasToWikiKey[alias];
    }
    return null;
  }

  // Slide-over Term Wiki Modal controller
  const termModal = $("#termModal");
  const termDrawerTitle = $("#termDrawerTitle");
  const termDrawerCat = $("#termDrawerCat");
  const termDrawerBody = $("#termDrawerBody");
  const termSearchInput = $("#termSearchInput");

  function openTermDrawerList(filterQuery = "") {
    if (!termModal) return;
    const q = filterQuery.trim().toLowerCase();
    const entries = Object.entries(TERM_WIKI).filter(([_, e]) => {
      if (!q) return true;
      const hay = `${e.title} ${e.category} ${(e.aliases || []).join(" ")} ${e.oneLiner}`.toLowerCase();
      return hay.includes(q);
    });

    termDrawerCat.textContent = `专业名词原理词典 · 收录 ${Object.keys(TERM_WIKI).length} 个核心专题`;
    termDrawerTitle.textContent = q ? `搜索：“${filterQuery}”（${entries.length} 条）` : "全部具身核心技术名词";
    termDrawerBody.innerHTML = entries.length
      ? `<div class="term-index-grid">
          ${entries
            .map(
              ([key, e]) => `
            <button type="button" class="term-index-card" data-open-wiki="${key}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
                <strong>${e.title}</strong>
                <span class="badge badge-blue">${e.category}</span>
              </div>
              <span>${e.oneLiner}</span>
            </button>`
            )
            .join("")}
        </div>`
      : `<p class="hint-text">未找到匹配名词，可尝试搜索如 ZMP、VLA、QDD、EtherCAT、3DGS、LoRA、RNV 等关键词。</p>`;

    termModal.classList.add("open");
    termModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function openTermModalByKey(wikiKey, fallbackTerm = null) {
    if (!termModal) return;
    const entry = TERM_WIKI[wikiKey];
    if (entry) {
      termDrawerCat.textContent = `原理详解 · ${entry.category}`;
      termDrawerTitle.textContent = entry.title;
      const visualHtml =
        typeof window.renderTermVisual === "function"
          ? window.renderTermVisual(entry.visualKey)
          : "";

      termDrawerBody.innerHTML = `
        <div class="term-oneliner">一句话理解：${entry.oneLiner}</div>
        ${visualHtml}
        <div class="term-section">
          <h4>底层实现原理（怎么工作的？）</h4>
          <ol class="term-steps">${entry.howItWorks.map((s) => `<li>${s.replace(/^\d+\.\s*/, "")}</li>`).join("")}</ol>
        </div>
        <div class="term-section">
          <h4>典型工程与产品示例</h4>
          <p>${entry.examples}</p>
        </div>
        <div class="term-pm-box">
          <strong>PM 视角点破：</strong>${entry.pmNote}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <span class="hint-text">相关别名：${(entry.aliases || []).join(" / ")}</span>
          <button type="button" class="term-back-btn" id="termBrowseAllBtn">← 浏览全部专业名词词典</button>
        </div>
      `;
    } else if (fallbackTerm && GLOSSARY[fallbackTerm]) {
      const g = GLOSSARY[fallbackTerm];
      termDrawerCat.textContent = "词条速查";
      termDrawerTitle.textContent = fallbackTerm;
      if (typeof g === "object") {
        termDrawerBody.innerHTML = `
          <div class="term-oneliner">${g.def}</div>
          <div class="term-section"><h4>代表产品</h4><p>${g.products}</p></div>
          <div class="term-section"><h4>适用场景</h4><p>${g.scene}</p></div>
          <div class="term-section"><h4>为什么产生</h4><p>${g.why}</p></div>
          <button type="button" class="term-back-btn" id="termBrowseAllBtn">← 浏览全部原理词典</button>
        `;
      } else {
        termDrawerBody.innerHTML = `
          <div class="term-oneliner">${g}</div>
          <button type="button" class="term-back-btn" id="termBrowseAllBtn">← 浏览全部原理词典</button>
        `;
      }
    }

    termModal.classList.add("open");
    termModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeTermModal() {
    if (!termModal) return;
    termModal.classList.remove("open");
    termModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (termModal) {
    $("#termCloseBtn").addEventListener("click", closeTermModal);
    termModal.addEventListener("click", (e) => {
      if (e.target === termModal) closeTermModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && termModal.classList.contains("open")) closeTermModal();
    });
    termSearchInput.addEventListener("input", (e) => {
      openTermDrawerList(e.target.value);
    });
  }

  // Global delegated click listener for inline terms, clickable glossary chips, and drawer buttons
  document.addEventListener("click", (e) => {
    const inlineBtn = e.target.closest("[data-wiki]");
    if (inlineBtn) {
      e.preventDefault();
      if (termSearchInput) termSearchInput.value = "";
      openTermModalByKey(inlineBtn.dataset.wiki, inlineBtn.dataset.term || null);
      return;
    }
    const openWikiCard = e.target.closest("[data-open-wiki]");
    if (openWikiCard) {
      if (termSearchInput) termSearchInput.value = "";
      openTermModalByKey(openWikiCard.dataset.openWiki);
      return;
    }
    if (e.target.closest("#termBrowseAllBtn") || e.target.closest("#openDictBtn")) {
      if (termSearchInput) termSearchInput.value = "";
      openTermDrawerList("");
    }
  });

  let activeViewId = ARCH_VIEWS[0] ? ARCH_VIEWS[0].id : "";
  const activeModuleByView = {};
  ARCH_VIEWS.forEach((v) => {
    // Default to a richly connected core module in each view
    const preferred = { runtime: "rt_vla", build: "bd_posttrain", business: "bz_hitl_ops" }[v.id];
    const hasPref = v.layers.some((l) => l.modules.some((m) => m.id === preferred));
    activeModuleByView[v.id] = hasPref ? preferred : v.layers[0].modules[0].id;
  });

  function findModuleInView(view, modId) {
    for (const layer of view.layers) {
      const mod = layer.modules.find((m) => m.id === modId);
      if (mod) return { layer, mod };
    }
    return { layer: view.layers[0], mod: view.layers[0].modules[0] };
  }

  function buildModuleIndex(view) {
    const map = {};
    view.layers.forEach((layer) => {
      layer.modules.forEach((m) => {
        map[m.id] = { layer, mod: m };
      });
    });
    return map;
  }

  function getModuleRelations(viewId, modId) {
    const relCfg = ARCH_RELATIONS[viewId] || {
      standardTitle: "连线标准：上下游依赖流向",
      upBadge: "↑传入",
      downBadge: "↓传出",
      upTitle: "上游输入：",
      downTitle: "下游输出：",
      staticNotes: {},
      edges: []
    };
    const inEdges = (relCfg.edges || []).filter((e) => e.to === modId);
    const outEdges = (relCfg.edges || []).filter((e) => e.from === modId);
    const staticNote = (relCfg.staticNotes && relCfg.staticNotes[modId]) || null;
    return { relCfg, inEdges, outEdges, staticNote };
  }

  function drawDependencyLinks(view, curMod) {
    const col = $("#archBandsCol");
    const svg = $("#archLinksOverlay");
    if (!col || !svg) return;

    const colRect = col.getBoundingClientRect();
    const width = colRect.width;
    const height = colRect.height;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const activeEl = col.querySelector(`.arch-node[data-mod="${curMod.id}"]`);
    if (!activeEl) {
      svg.innerHTML = "";
      return;
    }

    const { inEdges, outEdges } = getModuleRelations(view.id, curMod.id);
    if (!inEdges.length && !outEdges.length) {
      svg.innerHTML = "";
      return;
    }

    const getRelRect = (el) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - colRect.left,
        y: r.top - colRect.top,
        w: r.width,
        h: r.height,
        cx: r.left - colRect.left + r.width / 2,
        cy: r.top - colRect.top + r.height / 2
      };
    };

    const aRect = getRelRect(activeEl);
    const paths = [];
    const labels = [];
    const placedBoxes = [];

    const shortenLabel = (text) => {
      if (!text) return "";
      return text.length > 16 ? text.slice(0, 15) + "…" : text;
    };

    const evalCubic = (t, p0, p1, p2, p3) => {
      const mt = 1 - t;
      return (
        mt * mt * mt * p0 +
        3 * mt * mt * t * p1 +
        3 * mt * t * t * p2 +
        t * t * t * p3
      );
    };

    const estimatePillWidth = (str) => {
      let units = 0;
      for (const ch of str) {
        units += ch.charCodeAt(0) > 127 ? 10.5 : 6.2;
      }
      return Math.max(46, Math.ceil(units + 14));
    };

    const overlaps = (a, b) =>
      !(a.x + a.w + 4 < b.x || b.x + b.w + 4 < a.x || a.y + a.h + 3 < b.y || b.y + b.h + 3 < a.y);

    const makeCurveWithLabel = (fromRect, toRect, color, bgFill, strokeCol, textCol, markerId, labelText, isIncoming, idx) => {
      const sameRow = Math.abs(fromRect.cy - toRect.cy) < 28;
      let x1, y1, x2, y2, cx1, cy1, cx2, cy2;

      if (sameRow) {
        x1 = fromRect.cx;
        y1 = fromRect.y;
        x2 = toRect.cx;
        y2 = toRect.y;
        const dist = Math.abs(x2 - x1);
        const lift = Math.min(54, 26 + dist * 0.1 + (idx % 3) * 8);
        cx1 = x1 + (x2 - x1) * 0.25;
        cy1 = y1 - lift;
        cx2 = x1 + (x2 - x1) * 0.75;
        cy2 = y2 - lift;
      } else {
        const goingDown = toRect.cy > fromRect.cy;
        x1 = fromRect.cx;
        y1 = goingDown ? fromRect.y + fromRect.h : fromRect.y;
        x2 = toRect.cx;
        y2 = goingDown ? toRect.y : toRect.y + toRect.h;
        const dy = Math.max(30, Math.abs(y2 - y1) * 0.45);
        cx1 = x1;
        cy1 = goingDown ? y1 + dy : y1 - dy;
        cx2 = x2;
        cy2 = goingDown ? y2 - dy : y2 + dy;
      }

      paths.push(
        `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.85" stroke-dasharray="5 3" opacity="0.86" marker-end="url(#${markerId})"/>`
      );

      // Bias label closer to the peer node (where curves fan out cleanly) and resolve overlaps
      const text = shortenLabel(labelText);
      const pillW = estimatePillWidth(text);
      const pillH = 19;
      const candidateTs = sameRow
        ? [0.5, 0.38, 0.62]
        : isIncoming
        ? [0.34, 0.46, 0.24, 0.56]
        : [0.66, 0.54, 0.76, 0.44];

      let bestBox = null;
      for (const t of candidateTs) {
        const px = evalCubic(t, x1, cx1, cx2, x2);
        const py = evalCubic(t, y1, cy1, cy2, y2);
        const offsets = [0, -18, 18, -34, 34];
        for (const oy of offsets) {
          const bx = Math.max(4, Math.min(width - pillW - 4, px - pillW / 2));
          const by = Math.max(2, Math.min(height - pillH - 2, py - pillH / 2 + oy));
          const box = { x: bx, y: by, w: pillW, h: pillH };
          if (!placedBoxes.some((p) => overlaps(box, p))) {
            bestBox = box;
            break;
          }
        }
        if (bestBox) break;
      }

      if (!bestBox) {
        const t = candidateTs[0];
        const px = evalCubic(t, x1, cx1, cx2, x2);
        const py = evalCubic(t, y1, cy1, cy2, y2);
        bestBox = {
          x: Math.max(4, Math.min(width - pillW - 4, px - pillW / 2)),
          y: Math.max(2, Math.min(height - pillH - 2, py - pillH / 2)),
          w: pillW,
          h: pillH
        };
      }
      placedBoxes.push(bestBox);

      const tx = bestBox.x + bestBox.w / 2;
      const ty = bestBox.y + 13;
      labels.push(`
        <g>
          <rect x="${bestBox.x.toFixed(1)}" y="${bestBox.y.toFixed(1)}" width="${bestBox.w}" height="${bestBox.h}" rx="9.5" fill="${bgFill}" stroke="${strokeCol}" stroke-width="1.2" opacity="0.97"/>
          <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${textCol}">${text}</text>
        </g>
      `);
    };

    inEdges.forEach((edge, i) => {
      const el = col.querySelector(`.arch-node[data-mod="${edge.from}"]`);
      if (el) {
        makeCurveWithLabel(
          getRelRect(el),
          aRect,
          "#059669",
          "#ECFDF5",
          "#10B981",
          "#065F46",
          "arrowUp",
          edge.label,
          true,
          i
        );
      }
    });

    outEdges.forEach((edge, i) => {
      const el = col.querySelector(`.arch-node[data-mod="${edge.to}"]`);
      if (el) {
        makeCurveWithLabel(
          aRect,
          getRelRect(el),
          "#D97706",
          "#FFFBEB",
          "#F59E0B",
          "#92400E",
          "arrowDown",
          edge.label,
          false,
          i
        );
      }
    });

    svg.innerHTML = `
      <defs>
        <marker id="arrowUp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="#059669"/>
        </marker>
        <marker id="arrowDown" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="#D97706"/>
        </marker>
      </defs>
      ${paths.join("")}
      ${labels.join("")}
    `;
  }

  function renderArchitectureModule() {
    if (!ARCH_VIEWS.length) return;
    const view = ARCH_VIEWS.find((v) => v.id === activeViewId) || ARCH_VIEWS[0];
    const modIndex = buildModuleIndex(view);
    const currentModId = activeModuleByView[view.id];
    const { layer: curLayer, mod: curMod } = findModuleInView(view, currentModId);
    const { relCfg, inEdges, outEdges, staticNote } = getModuleRelations(view.id, curMod.id);

    const upstreamSet = new Set(inEdges.map((e) => e.from));
    const downstreamSet = new Set(outEdges.map((e) => e.to));
    const hasRelations = upstreamSet.size > 0 || downstreamSet.size > 0;

    // 1. Render 3-View Switcher Tabs
    $("#archViewTabs").innerHTML = ARCH_VIEWS.map(
      (v) => `
      <button class="arch-view-tab ${v.id === view.id ? "active" : ""}" data-view="${v.id}" role="tab" aria-selected="${v.id === view.id}">
        <span class="arch-view-tab-title">${v.tabTitle}</span>
        <span class="arch-view-tab-sub">${v.tabSub}</span>
      </button>`
    ).join("");

    // 2. Render View Basis Note + Dictionary Trigger
    $("#archViewMeta").innerHTML = `
      <div><strong>架构依据：</strong>${view.basis}</div>
      <button type="button" class="dict-open-btn" id="openDictBtn">📖 专业名词原理词典（${Object.keys(TERM_WIKI).length} 专题）</button>
    `;

    // 3. Render Left Layered Architecture Diagram (Pure module names, strict single-standard arrows + subtle deploy badges!)
    const allViewModules = view.layers.flatMap((l) => l.modules);
    const totalModules = allViewModules.length;
    const tierCounts = { all: totalModules, edge: 0, hybrid: 0, cloud: 0, hw: 0 };
    allViewModules.forEach((m) => {
      const dep = MODULE_DEPLOY[m.id];
      if (dep && tierCounts[dep.tier] !== undefined) tierCounts[dep.tier] += 1;
    });
    if (activeDeployFilter !== "all" && tierCounts[activeDeployFilter] === 0) {
      activeDeployFilter = "all";
    }
    const isFiltering = activeDeployFilter !== "all";

    const bandsHtml = view.layers
      .map((layer, idx) => {
        const hasActive = layer.modules.some((m) => m.id === curMod.id);
        const connector =
          idx < view.layers.length - 1
            ? `<div class="arch-connector" aria-hidden="true">↓ ↑</div>`
            : "";
        return `
          <div class="arch-band ${hasActive ? "has-active" : ""}" style="border-left-color:${layer.color}">
            <div class="arch-band-head">
              <div class="arch-band-left">
                <span class="layer-code" style="background:${layer.color}">${layer.code}</span>
                <span class="arch-band-name">${layer.name}</span>
                <span class="arch-band-count">(${layer.modules.length})</span>
              </div>
              <span class="arch-band-freq">${layer.freq}</span>
            </div>
            <div class="arch-nodes-grid">
              ${layer.modules
                .map((m) => {
                  const dep = MODULE_DEPLOY[m.id] || { tier: "edge", short: "端侧", detail: "" };
                  const isActive = m.id === curMod.id;
                  const isUp = upstreamSet.has(m.id);
                  const isDown = downstreamSet.has(m.id);
                  let cls = "";
                  if (isFiltering) {
                    const matched = dep.tier === activeDeployFilter;
                    cls = matched
                      ? `${isActive ? "active " : ""}is-deploy-match match-${dep.tier}`
                      : "is-filter-dim";
                  } else {
                    cls = isActive
                      ? "active"
                      : isUp
                      ? "is-upstream"
                      : isDown
                      ? "is-downstream"
                      : hasRelations
                      ? "is-dimmed"
                      : "";
                  }
                  const relBadge =
                    !isFiltering && isUp
                      ? `<span class="node-rel-badge up">${relCfg.upBadge}</span>`
                      : !isFiltering && isDown
                      ? `<span class="node-rel-badge down">${relCfg.downBadge}</span>`
                      : "";
                  const deployBadge = `<span class="node-deploy-badge tier-${dep.tier}">${dep.short}</span>`;
                  return `
                    <button class="arch-node ${cls}" data-mod="${m.id}" type="button" aria-pressed="${isActive}">
                      ${deployBadge}
                      ${relBadge}
                      <span class="arch-node-name">${m.name}</span>
                    </button>`;
                })
                .join("")}
            </div>
          </div>
          ${connector}`;
      })
      .join("");

    const deployFilterBtns = [
      { key: "all", label: "全部", count: tierCounts.all },
      { key: "edge", label: "端侧", count: tierCounts.edge },
      { key: "hybrid", label: "端云协同", count: tierCounts.hybrid },
      { key: "cloud", label: "云端集群", count: tierCounts.cloud },
      { key: "hw", label: "硬件/现场", count: tierCounts.hw }
    ]
      .map((item) => {
        const disabled = item.key !== "all" && item.count === 0;
        const activeCls = activeDeployFilter === item.key ? "active" : "";
        const tip = disabled
          ? "当前视角无纯云端运行模块（纯云端主要位于构建迭代与商业运维视角）"
          : `按「${item.label}」高亮筛选模块`;
        return `<button type="button" class="deploy-filter-btn tier-${item.key} ${activeCls}" data-deploy-filter="${item.key}" ${disabled ? "disabled" : ""} title="${tip}">${item.label} <span class="df-cnt">${item.count}</span></button>`;
      })
      .join("");

    $("#archDiagramPanel").innerHTML = `
      <div class="arch-diagram-head">
        <div class="arch-diagram-title-row">
          <h3>${view.title}</h3>
          <span class="badge badge-blue">5 层 · ${totalModules} 个细粒度模块</span>
        </div>
        <div class="arch-standard-banner">${relCfg.standardTitle}</div>
        <div class="arch-flow-strip">
          <div class="arch-legend">
            <span class="legend-item"><i class="legend-dot cur"></i>当前选中</span>
            <span class="legend-item"><i class="legend-dot up"></i>${relCfg.upBadge}（${upstreamSet.size}）</span>
            <span class="legend-item"><i class="legend-dot down"></i>${relCfg.downBadge}（${downstreamSet.size}）</span>
          </div>
          <span class="hint-text">${isFiltering ? "已按运行位置高亮筛选 · 点「全部」恢复上下游连线" : "右侧可查看每条连线的具体传递物"}</span>
        </div>
        <div class="arch-deploy-bar">
          <div class="arch-deploy-filters">
            <span class="deploy-bar-label">运行位置：</span>
            ${deployFilterBtns}
          </div>
          <a href="#cloudEdgeSection" class="deploy-compare-jump">云端 vs 边缘盒 vs 端侧对比 ↓</a>
        </div>
      </div>
      <div class="arch-diagram-body">
        <div class="arch-bands-col" id="archBandsCol">
          <svg class="arch-links-overlay" id="archLinksOverlay" aria-hidden="true"></svg>
          ${bandsHtml}
        </div>
        <div class="arch-side-bus" title="${view.sideBus.title} · ${view.sideBus.sub}">
          <div class="arch-side-bus-inner">
            <span class="arch-side-bus-title">${view.sideBus.title}</span>
            <span class="arch-side-bus-sub">${view.sideBus.sub}</span>
          </div>
        </div>
      </div>
    `;

    // 4. Render Right Inspector (Explicit Labeled Flows + Visual Schematic + Term Glossary + 4 Deep-Dive Blocks)
    const relPanelHtml = staticNote
      ? `<div class="rel-panel rel-static">
           <div class="rel-static-badge">静态物理承载约束 · 无运行时信号流</div>
           <p class="rel-static-text">${staticNote}</p>
         </div>`
      : `<div class="rel-panel">
           <div class="rel-group">
             <div class="rel-label up">${relCfg.upTitle}</div>
             <div class="rel-flow-list">
               ${
                 inEdges.length
                   ? inEdges
                       .filter((e) => modIndex[e.from])
                       .map(
                         (e) => `
                       <button class="rel-flow-item up" data-jump="${e.from}" type="button">
                         <span class="rel-node-pill up">${modIndex[e.from].layer.code} ${modIndex[e.from].mod.name}</span>
                         <span class="rel-medium">→ 传入：<strong>${e.label}</strong></span>
                       </button>`
                       )
                       .join("")
                   : '<span class="rel-empty">流程源头模块（无上游传入流）</span>'
               }
             </div>
           </div>
           <div class="rel-group">
             <div class="rel-label down">${relCfg.downTitle}</div>
             <div class="rel-flow-list">
               ${
                 outEdges.length
                   ? outEdges
                       .filter((e) => modIndex[e.to])
                       .map(
                         (e) => `
                       <button class="rel-flow-item down" data-jump="${e.to}" type="button">
                         <span class="rel-medium">传出：<strong>${e.label}</strong> →</span>
                         <span class="rel-node-pill down">${modIndex[e.to].layer.code} ${modIndex[e.to].mod.name}</span>
                       </button>`
                       )
                       .join("")
                   : '<span class="rel-empty">业务终局输出模块（无更下游流向）</span>'
               }
             </div>
           </div>
         </div>`;

    const glossaryHtml = (curMod.examples || [])
      .map((term) => {
        const entry = GLOSSARY[term];
        const wikiKey = findWikiKeyForGlossaryTerm(term);
        const termTag = wikiKey
          ? `<button type="button" class="glossary-term is-clickable" data-wiki="${wikiKey}" data-term="${term}" title="点击查看实现原理与图解">${term} ↗</button>`
          : `<span class="glossary-term">${term}</span>`;
        if (entry && typeof entry === "object") {
          return `
            <div class="glossary-item glossary-rich">
              <div class="glossary-rich-head">
                ${termTag}
                <span>${linkTerms(entry.def)}</span>
              </div>
              <div class="glossary-meta">
                <div><strong>代表产品：</strong>${entry.products}</div>
                <div><strong>适用场景：</strong>${linkTerms(entry.scene)}</div>
                <div><strong>为何产生：</strong>${linkTerms(entry.why)}</div>
              </div>
            </div>`;
        }
        const def = entry || "该模块中的核心工程术语与典型技术代表。";
        return `<div class="glossary-item">${termTag}${linkTerms(def)}</div>`;
      })
      .join("");

    const visualHtml =
      typeof window.renderModuleVisual === "function"
        ? window.renderModuleVisual(curMod, curLayer, view)
        : "";

    const humanCompareHtml =
      curMod.humanCompare && curMod.humanCompare.length
        ? `
        <div class="human-compare-block">
          <div class="hc-head">
            <h5>人机物理参数量化对比（Human vs Robot · 2026 基线）</h5>
            <div class="hc-legend">
              <span class="hc-pill behind">人类领先</span>
              <span class="hc-pill ahead">机器人反超</span>
              <span class="hc-pill mixed">各有胜负</span>
            </div>
          </div>
          <div class="hc-table-wrap">
            <table class="hc-table">
              <thead>
                <tr>
                  <th>核心维度</th>
                  <th>人类基线（Human）</th>
                  <th>当前机器人（2026）</th>
                  <th>量化差距与工程结论</th>
                </tr>
              </thead>
              <tbody>
                ${curMod.humanCompare
                  .map(
                    (row) => `
                  <tr>
                    <td><strong>${linkTerms(row.dim)}</strong></td>
                    <td>${linkTerms(row.human)}</td>
                    <td>${linkTerms(row.robot)}</td>
                    <td>
                      <span class="hc-pill ${row.status}">${row.gap}</span>
                      <div class="hc-note">${linkTerms(row.note)}</div>
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>`
        : "";

    const curDep = MODULE_DEPLOY[curMod.id];
    const curTierMeta = curDep ? DEPLOY_TIERS[curDep.tier] || DEPLOY_TIERS.edge : null;
    const deployBoxHtml = curDep
      ? `
      <div class="inspector-deploy-box tier-${curDep.tier}">
        <div class="inspector-deploy-head">
          <span class="inspector-deploy-pill tier-${curDep.tier}">${curTierMeta.label}（${curDep.short}）</span>
          <span class="inspector-deploy-sub">${curTierMeta.fullLabel}</span>
        </div>
        <p class="inspector-deploy-detail">${linkTerms(curDep.detail)}</p>
      </div>`
      : "";

    $("#archInspector").innerHTML = `
      <div class="inspector-crumb">
        <span class="inspector-path">${view.tabTitle} / ${curLayer.code} ${curLayer.name}</span>
        <span class="badge badge-indigo">${curLayer.freq}</span>
      </div>
      <h3 class="inspector-title">${curMod.name}</h3>
      <p class="inspector-summary">${linkTerms(curMod.summary)}</p>

      <!-- Runtime Deployment Location (Cloud vs Local Edge vs On-Device) -->
      ${deployBoxHtml}

      <!-- Module Dependency Relationships -->
      ${relPanelHtml}

      <!-- Visual Schematic Illustration -->
      ${visualHtml}

      <!-- Human vs Robot Quantitative Benchmark (L1 Hardware Layer) -->
      ${humanCompareHtml}

      <!-- Core Term Explanations (Moved from left cards!) -->
      <div class="glossary-block">
        <h5>核心名词与典型示例解析 <span class="hint-text" style="font-weight:400;margin-left:6px">（点击蓝色下划线名词可看底层实现原理与图解）</span></h5>
        <div class="glossary-list">${glossaryHtml}</div>
      </div>

      <div class="inspector-sections">
        <div class="ins-block blue">
          <h5>一、知识定义与核心原理</h5>
          <ul>${curMod.principles.map((p) => `<li>${linkTerms(p)}</li>`).join("")}</ul>
        </div>
        <div class="ins-block indigo">
          <h5>二、主流技术路线与工程方案</h5>
          <ul>${curMod.techRoutes.map((t) => `<li>${linkTerms(t)}</li>`).join("")}</ul>
        </div>
        <div class="ins-block red">
          <h5>三、当前核心工程瓶颈</h5>
          <ul>${curMod.bottlenecks.map((b) => `<li>${linkTerms(b)}</li>`).join("")}</ul>
        </div>
        <div class="ins-block amber">
          <h5>四、产品权衡点（Trade-off）</h5>
          <ul>${curMod.tradeoffs.map((tr) => `<li>${linkTerms(tr)}</li>`).join("")}</ul>
        </div>
      </div>
    `;

    // Draw SVG dependency curves after layout settles (hide arrows while filtering by deployment tier for clean spatial view)
    if (!isFiltering) {
      requestAnimationFrame(() => drawDependencyLinks(view, curMod));
    }

    // Bind events
    $$(".arch-view-tab", $("#archViewTabs")).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeViewId = btn.dataset.view;
        activeDeployFilter = "all";
        renderArchitectureModule();
      });
    });

    $$("[data-deploy-filter]", $("#archDiagramPanel")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.deployFilter;
        activeDeployFilter = activeDeployFilter === key ? "all" : key;
        renderArchitectureModule();
      });
    });

    $$(".arch-node", $("#archDiagramPanel")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const clickedId = btn.dataset.mod;
        const clickedDep = MODULE_DEPLOY[clickedId];
        if (activeDeployFilter !== "all" && (!clickedDep || clickedDep.tier !== activeDeployFilter)) {
          activeDeployFilter = "all";
        }
        activeModuleByView[view.id] = clickedId;
        renderArchitectureModule();
        if (window.innerWidth <= 1080) {
          $("#archInspector").scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    $$("[data-jump]", $("#archInspector")).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDeployFilter = "all";
        activeModuleByView[view.id] = btn.dataset.jump;
        renderArchitectureModule();
      });
    });
  }
  renderArchitectureModule();

  // Render Cloud vs Local Edge Box vs On-Device Comparison Panel
  const cloudEdgeEl = $("#cloudEdgeSection");
  if (cloudEdgeEl && CLOUD_EDGE_COMPARE) {
    cloudEdgeEl.innerHTML = `
      <div class="ce-header">
        <div>
          <h3 class="sub-title" style="margin-bottom:4px">云端模型 vs 局域网边缘盒 vs 端侧模型：运行差异与工程铁律</h3>
          <p class="ce-subtitle">具身智能与纯云端对话大模型（Chatbot）最大的架构差异在于<strong>物理硬实时性、整机功耗墙与商业成本结构</strong>——不是所有模型都该上云，也不是越全塞进端侧越好。</p>
        </div>
      </div>
      <div class="ce-rules-grid">
        ${CLOUD_EDGE_COMPARE.rules
          .map(
            (r) => `
          <div class="ce-rule-card">
            <span class="ce-rule-badge">${r.badge}</span>
            <p>${linkTerms(r.text)}</p>
          </div>`
          )
          .join("")}
      </div>
      <div class="card ce-table-card">
        <div class="ce-table-wrap">
          <table class="ce-table">
            <thead>
              <tr>
                <th style="width:15%">对比维度</th>
                <th style="width:28.3%" class="ce-th-edge"><span class="ce-th-dot edge"></span>端侧运行（机载芯片 · Orin / RT-Linux）</th>
                <th style="width:28.3%" class="ce-th-hybrid"><span class="ce-th-dot hybrid"></span>局域网边缘盒（Local Edge Box）</th>
                <th style="width:28.4%" class="ce-th-cloud"><span class="ce-th-dot cloud"></span>云端运行（Cloud GPU 集群）</th>
              </tr>
            </thead>
            <tbody>
              ${CLOUD_EDGE_COMPARE.rows
                .map(
                  (row) => `
                <tr>
                  <td class="ce-dim-cell"><strong>${row.dim}</strong></td>
                  <td>${linkTerms(row.edge)}</td>
                  <td>${linkTerms(row.localBox)}</td>
                  <td>${linkTerms(row.cloud)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  let archResizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(archResizeTimer);
    archResizeTimer = setTimeout(() => {
      if (activeDeployFilter !== "all") return;
      const view = ARCH_VIEWS.find((v) => v.id === activeViewId);
      if (view) {
        const { mod } = findModuleInView(view, activeModuleByView[view.id]);
        drawDependencyLinks(view, mod);
      }
    }, 120);
  });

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
          <div class="roi-num-label">年净值 RNV（扣折旧运维）</div>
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

  /* ==================== 11. GLOBAL ENGLISH ACRONYM HOVER TOOLTIPS ==================== */
  const ACRONYMS = window.ACRONYM_DICT || {};
  const acronymKeys = Object.keys(ACRONYMS).sort((a, b) => b.length - a.length);
  const acronymRegex = acronymKeys.length
    ? new RegExp(
        `(?<![A-Za-z0-9])(${acronymKeys.map(escapeRegExp).join("|")})(?![A-Za-z0-9])`,
        "g"
      )
    : null;

  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "SVG", "TEXTAREA", "INPUT", "SELECT", "OPTION", "ABBR"]);
  let isEnhancingAcronyms = false;

  function shouldSkipElement(el) {
    if (!el || el.nodeType !== 1) return true;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.closest("svg, #abbrTooltip, .section-eyebrow, .brand-tag, .version-pill, .insight-num, .gate-num, .layer-code, .exp-period")) {
      return true;
    }
    return false;
  }

  function enhanceAcronyms(root) {
    if (!acronymRegex || !root || isEnhancingAcronyms) return;
    isEnhancingAcronyms = true;
    try {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !/[A-Za-z0-9]/.test(node.nodeValue)) {
            return NodeFilter.FILTER_REJECT;
          }
          const parent = node.parentElement;
          if (!parent || shouldSkipElement(parent)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      const textNodes = [];
      let n;
      while ((n = walker.nextNode())) textNodes.push(n);

      textNodes.forEach((textNode) => {
        const val = textNode.nodeValue;
        const parent = textNode.parentElement;
        if (!parent) return;

        // If inside an existing clickable inline-term button whose whole text is an acronym, attach data-abbr directly
        if (parent.classList.contains("inline-term") && ACRONYMS[val.trim()]) {
          parent.dataset.abbr = val.trim();
          parent.removeAttribute("title");
          return;
        }

        acronymRegex.lastIndex = 0;
        if (!acronymRegex.test(val)) return;
        acronymRegex.lastIndex = 0;

        const frag = document.createDocumentFragment();
        let lastIdx = 0;
        let match;
        while ((match = acronymRegex.exec(val)) !== null) {
          const word = match[1];
          const start = match.index;
          if (start > lastIdx) {
            frag.appendChild(document.createTextNode(val.slice(lastIdx, start)));
          }
          const abbr = document.createElement("abbr");
          abbr.className = "abbr-tip";
          abbr.dataset.abbr = word;
          abbr.textContent = word;
          frag.appendChild(abbr);
          lastIdx = start + word.length;
        }
        if (lastIdx < val.length) {
          frag.appendChild(document.createTextNode(val.slice(lastIdx)));
        }
        parent.replaceChild(frag, textNode);
      });
    } finally {
      isEnhancingAcronyms = false;
    }
  }

  // Instant viewport-clamped floating tooltip
  const abbrTooltip = $("#abbrTooltip");
  let activeAbbrEl = null;

  function showAbbrTooltip(targetEl) {
    if (!abbrTooltip || !targetEl) return;
    const key = targetEl.dataset.abbr;
    const baseInfo = ACRONYMS[key];
    if (!baseInfo) return;
    const info =
      typeof window.getAcronymEnriched === "function"
        ? window.getAcronymEnriched(key, baseInfo)
        : baseInfo;

    const hasWiki = Boolean(targetEl.dataset.wiki || targetEl.closest("[data-wiki]"));
    const tone = info.stageTone || "standard";
    abbrTooltip.innerHTML = `
      <div class="abbr-tt-top">
        <div class="abbr-tt-head">
          <span class="abbr-tt-key">${key}</span>
          <span class="abbr-tt-full">${info.full}</span>
        </div>
        ${info.stage ? `<span class="abbr-tt-stage ${tone}">${info.stage}</span>` : ""}
      </div>
      <div class="abbr-tt-zh">${info.zh}</div>
      ${
        info.mainstream
          ? `
        <div class="abbr-tt-grid">
          <div class="abbr-tt-row"><span class="abbr-tt-lbl c-blue">主流方案</span><span>${info.mainstream}</span></div>
          <div class="abbr-tt-row"><span class="abbr-tt-lbl c-red">核心瓶颈</span><span>${info.bottleneck}</span></div>
          <div class="abbr-tt-row"><span class="abbr-tt-lbl c-green">发展趋势</span><span>${info.trend}</span></div>
          <div class="abbr-tt-row abbr-tt-pm"><span class="abbr-tt-lbl c-amber">PM 掌握度</span><span>${info.pmDepth}</span></div>
        </div>`
          : ""
      }
      ${hasWiki ? '<div class="abbr-tt-hint">💡 点击可展开底层实现原理与矢量图解</div>' : ""}
    `;
    abbrTooltip.classList.add("visible");
    abbrTooltip.setAttribute("aria-hidden", "false");

    const rect = targetEl.getBoundingClientRect();
    const ttRect = abbrTooltip.getBoundingClientRect();
    const pad = 12;
    let left = rect.left + rect.width / 2 - ttRect.width / 2;
    left = Math.max(pad, Math.min(window.innerWidth - ttRect.width - pad, left));

    // Prefer above; if not enough room above, place below; clamp strictly within viewport
    let top = rect.top - ttRect.height - 10;
    if (top < pad) {
      top = rect.bottom + 10;
    }
    if (top + ttRect.height > window.innerHeight - pad) {
      top = Math.max(pad, window.innerHeight - ttRect.height - pad);
    }

    abbrTooltip.style.left = `${left.toFixed(1)}px`;
    abbrTooltip.style.top = `${top.toFixed(1)}px`;
    activeAbbrEl = targetEl;
  }

  function hideAbbrTooltip() {
    if (!abbrTooltip) return;
    abbrTooltip.classList.remove("visible");
    abbrTooltip.setAttribute("aria-hidden", "true");
    activeAbbrEl = null;
  }

  document.addEventListener("mouseover", (e) => {
    const el = e.target.closest("[data-abbr]");
    if (el) {
      if (el !== activeAbbrEl) showAbbrTooltip(el);
    } else if (activeAbbrEl) {
      hideAbbrTooltip();
    }
  });

  document.addEventListener("focusin", (e) => {
    const el = e.target.closest("[data-abbr]");
    if (el) showAbbrTooltip(el);
  });

  document.addEventListener("focusout", () => {
    if (activeAbbrEl) hideAbbrTooltip();
  });

  window.addEventListener("scroll", hideAbbrTooltip, { passive: true });

  // Enhance initial full document + watch dynamic updates automatically
  enhanceAcronyms(document.body);
  const acronymObserver = new MutationObserver((mutations) => {
    if (isEnhancingAcronyms) return;
    const targets = new Set();
    mutations.forEach((m) => {
      if (m.type === "childList" && m.addedNodes.length > 0 && m.target && m.target.nodeType === 1) {
        if (!shouldSkipElement(m.target)) targets.add(m.target);
      }
    });
    targets.forEach((t) => enhanceAcronyms(t));
  });
  acronymObserver.observe(document.body, { childList: true, subtree: true });
})();
