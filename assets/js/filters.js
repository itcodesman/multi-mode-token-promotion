/* 模型市场：多维筛选 + 推荐区 + 卡片列表（工程师 A） */
(function () {
  const FILTERS = {
    能力: ["推理", "编程", "Agent", "长上下文", "多模态", "Embedding", "Rerank"],
    厂商: ["OpenAI", "Anthropic", "Google", "xAI", "Alibaba", "Tencent", "ByteDance", "DeepSeek", "Meta", "Mistral"],
    部署区域: ["中国大陆", "新加坡", "香港", "美国"],
    价格策略: ["最低成本", "性价比", "企业级", "顶级性能"],
  };
  const PROVIDER_LABEL = {
    anthropic: "Anthropic", openai: "OpenAI", google: "Google", xai: "xAI",
    alibaba: "Alibaba", deepseek: "DeepSeek", meta: "Meta", mistral: "Mistral",
  };
  const URL_KEYS = { 能力: "cap", 厂商: "vendor", 部署区域: "region", 价格策略: "strategy" };
  const URL_KEYS_REV = Object.fromEntries(Object.entries(URL_KEYS).map(([k, v]) => [v, k]));

  const state = { 能力: new Set(), 厂商: new Set(), 部署区域: new Set(), 价格策略: new Set(), q: "" };

  function modelMatches(m) {
    const q = state.q.trim().toLowerCase();
    if (q) {
      const hay = (m.name + " " + PROVIDER_LABEL[m.provider] + " " + m.capabilities.join(" ") + " " + m.regions.join(" ")).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    // 同维度 OR，跨维度 AND
    if (state.能力.size && ![...state.能力].some((c) => m.capabilities.includes(c))) return false;
    if (state.厂商.size && !state.厂商.has(PROVIDER_LABEL[m.provider])) return false;
    if (state.部署区域.size && ![...state.部署区域].some((r) => m.regions.includes(r))) return false;
    if (state.价格策略.size && ![...state.价格策略].some((s) => m.strategy.includes(s))) return false;
    return true;
  }

  function card(m) {
    const tags = (m.tags || []).map((t) => `<span class="badge ${window.badgeClass(t)}">${t}</span>`).join(" ");
    const caps = m.capabilities.slice(0, 4).map((c) => `<span class="text-xs px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10">${c}</span>`).join(" ");
    const regions = (m.regions || []).slice(0, 3).map((r) => `<span class="text-[10px] px-1.5 py-0.5 rounded bg-cyan-400/5 text-cyan-300/80 border border-cyan-400/15">${r}</span>`).join(" ");
    return `
    <a href="model-detail.html?model=${m.id}" data-track="model-card-${m.id}" class="card p-5 flex flex-col group">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors">${m.name}</h3>
          <p class="text-xs text-slate-500 mt-0.5">${PROVIDER_LABEL[m.provider]}</p>
        </div>
        <div class="flex flex-wrap justify-end gap-1 max-w-[120px]">${tags}</div>
      </div>
      <p class="text-sm text-slate-400 mt-3 leading-relaxed line-clamp-2">${m.blurb}</p>
      <div class="flex flex-wrap gap-1.5 mt-3">${caps}</div>
      <div class="flex flex-wrap gap-1 mt-2" title="部署区域（关联合规与延迟）">${regions}</div>
      <div class="mt-4 pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
        <div><p class="text-[11px] text-slate-500">起步价</p><p class="text-sm font-semibold text-white">¥${m.startPrice}<span class="text-[10px] text-slate-500">/M</span></p></div>
        <div><p class="text-[11px] text-slate-500">平均延迟</p><p class="text-sm font-semibold text-white">${m.latency}<span class="text-[10px] text-slate-500">ms</span></p></div>
        <div><p class="text-[11px] text-slate-500">SLA</p><p class="text-sm font-semibold text-emerald-400">${m.slaLevel}</p></div>
      </div>
    </a>`;
  }

  function renderRecommended() {
    const strip = document.getElementById("recommendedStrip");
    if (!strip) return;
    const ids = window.MockData.RECOMMENDED_IDS || [];
    const models = ids.map((id) => window.MockData.MODELS.find((m) => m.id === id)).filter(Boolean);
    strip.innerHTML = models
      .map((m) => {
        const tags = (m.tags || []).map((t) => `<span class="badge ${window.badgeClass(t)}">${t}</span>`).join("");
        const shortName = m.name.split(" ").slice(0, 2).join(" ");
        return `
        <a href="model-detail.html?model=${m.id}" data-track="rec-${m.id}" class="card shrink-0 px-4 py-3 flex items-center gap-3 min-w-[200px] group">
          <div class="min-w-0">
            <p class="text-sm font-semibold text-white group-hover:text-cyan-300 truncate">${shortName}</p>
            <p class="text-xs text-slate-500">${PROVIDER_LABEL[m.provider]}</p>
          </div>
          <span class="flex flex-col items-end gap-1 ml-auto shrink-0">${tags}</span>
        </a>`;
      })
      .join("");
  }

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    Object.entries(URL_KEYS).forEach(([group, key]) => {
      if (state[group].size) p.set(key, [...state[group]].join(","));
    });
    const highlight = new URLSearchParams(location.search).get("model");
    if (highlight) p.set("model", highlight);
    const qs = p.toString();
    history.replaceState(null, "", qs ? "?" + qs : location.pathname);
  }

  function loadFromUrl() {
    const p = new URLSearchParams(location.search);
    state.q = p.get("q") || "";
    Object.entries(URL_KEYS_REV).forEach(([key, group]) => {
      const v = p.get(key);
      if (v) v.split(",").filter(Boolean).forEach((x) => state[group].add(decodeURIComponent(x)));
    });
    const search = document.getElementById("modelSearch");
    if (search) search.value = state.q;
  }

  function renderGrid() {
    const grid = document.getElementById("modelGrid");
    const empty = document.getElementById("emptyState");
    const list = window.MockData.MODELS.filter(modelMatches);
    grid.innerHTML = list.map(card).join("");
    document.getElementById("resultCount").textContent = list.length;
    empty.classList.toggle("hidden", list.length > 0);
    const total = state.能力.size + state.厂商.size + state.部署区域.size + state.价格策略.size;
    document.getElementById("filterCount").textContent = total ? `(${total})` : "";
    syncUrl();

    const highlight = new URLSearchParams(location.search).get("model");
    if (highlight) {
      const el = grid.querySelector(`[data-track="model-card-${highlight}"]`);
      if (el) {
        el.classList.add("card-highlight");
        requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "center" }));
      }
    }
  }

  function renderFilters() {
    const panel = document.getElementById("filterPanel");
    panel.innerHTML = Object.entries(FILTERS)
      .map(([group, opts]) => {
        const items = opts
          .map(
            (o) => `
          <label class="flex items-center gap-2 text-sm text-slate-300 cursor-pointer hover:text-white py-1">
            <input type="checkbox" data-group="${group}" value="${o}" class="accent-cyan-500 w-4 h-4 rounded" ${state[group].has(o) ? "checked" : ""} />
            <span>${o}</span>
          </label>`
          )
          .join("");
        return `
        <div class="card p-4">
          <h4 class="text-sm font-semibold text-white mb-2">${group}</h4>
          <div class="space-y-0.5">${items}</div>
        </div>`;
      })
      .join("");

    panel.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const g = cb.dataset.group;
        if (cb.checked) state[g].add(cb.value);
        else state[g].delete(cb.value);
        renderGrid();
      });
    });
  }

  window.PageInit = function () {
    document.getElementById("searchIcon").innerHTML = window.icon("search", "w-4 h-4");
    loadFromUrl();
    renderFilters();
    renderRecommended();
    renderGrid();

    document.getElementById("modelSearch").addEventListener("input", (e) => {
      state.q = e.target.value;
      renderGrid();
    });

    document.getElementById("clearFilters").addEventListener("click", () => {
      ["能力", "厂商", "部署区域", "价格策略"].forEach((g) => state[g].clear());
      state.q = "";
      document.getElementById("modelSearch").value = "";
      renderFilters();
      renderGrid();
    });

    const ft = document.getElementById("filterToggle");
    if (ft) {
      ft.addEventListener("click", () => {
        const panel = document.getElementById("filterPanel");
        const willOpen = panel.classList.contains("hidden");
        panel.classList.toggle("hidden");
        panel.classList.toggle("is-open", willOpen);
        ft.setAttribute("aria-expanded", String(willOpen));
      });
    }
  };
})();
