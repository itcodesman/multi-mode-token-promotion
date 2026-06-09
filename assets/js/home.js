/* 首页：数据看板、优势卡片、热门场景、热门模型 */
(function () {
  function renderStats() {
    const board = document.getElementById("statsBoard");
    const stats = window.MockData.STATS;
    board.innerHTML = stats
      .map((s) => {
        const decimals = s.decimals || 0;
        const val = s.raw != null ? s.raw : s.value;
        return `
        <div class="card p-6 text-center reveal">
          <p class="text-3xl sm:text-4xl font-bold text-white">
            <span data-counter data-target="${val}" data-decimals="${decimals}">0</span><span class="text-cyan-400">${s.unit}</span>
          </p>
          <p class="mt-2 text-sm text-slate-400">${s.label}</p>
        </div>`;
      })
      .join("");
  }

  function renderAdvantages() {
    document.getElementById("advGrid").innerHTML = window.MockData.ADVANTAGES.map(
      (a) => `
      <div class="card p-6 reveal">
        <span class="grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-cyan-300 mb-4">${window.icon(a.icon, "w-6 h-6")}</span>
        <h3 class="text-base font-semibold text-white">${a.title}</h3>
        <p class="mt-2 text-sm text-slate-400 leading-relaxed">${a.desc}</p>
      </div>`
    ).join("");
  }

  function renderHotScenarios() {
    const grid = document.getElementById("hotScenarios");
    if (!grid) return;
    grid.innerHTML = window.MockData.HOT_SCENARIOS.map(
      (s) => `
      <a href="pages/solutions.html#${s.id}" data-track="home-scene-${s.id}" class="card p-5 reveal flex items-start gap-3 group">
        <span class="grid place-items-center w-10 h-10 rounded-lg bg-cyan-400/10 text-cyan-300 shrink-0">${window.icon(s.icon, "w-5 h-5")}</span>
        <div>
          <h3 class="text-base font-semibold text-white group-hover:text-cyan-300">${s.title}</h3>
          <p class="text-sm text-slate-400 mt-0.5">${s.desc}</p>
        </div>
      </a>`
    ).join("");
  }

  function renderHotModels() {
    const ids = (window.MockData.RECOMMENDED_IDS || []).slice(0, 6);
    const hot = ids.map((id) => window.MockData.MODELS.find((m) => m.id === id)).filter(Boolean);
    document.getElementById("hotModels").innerHTML = hot
      .map((m) => {
        const tags = (m.tags || []).map((t) => `<span class="badge ${window.badgeClass(t)}">${t}</span>`).join(" ");
        const caps = m.capabilities.slice(0, 3).map((c) => `<span class="text-xs px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10">${c}</span>`).join(" ");
        return `
        <a href="pages/model-hub.html?model=${m.id}" data-track="home-model-${m.id}" class="card p-5 reveal group">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors">${m.name}</h3>
              <p class="text-xs text-slate-500 mt-0.5">${window.providerName(m.provider)}</p>
            </div>
            <span class="flex flex-col items-end gap-1">${tags}</span>
          </div>
          <div class="flex flex-wrap gap-1.5 mt-3">${caps}</div>
          <div class="mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-center text-sm">
            <div><p class="text-[10px] text-slate-500">起步价</p><p class="font-semibold text-white">¥${m.startPrice}<span class="text-[10px] text-slate-500">/M</span></p></div>
            <div><p class="text-[10px] text-slate-500">平均延迟</p><p class="font-semibold text-white">${m.latency}<span class="text-[10px] text-slate-500">ms</span></p></div>
            <div><p class="text-[10px] text-slate-500">SLA</p><p class="font-semibold text-emerald-400">${m.slaLevel}</p></div>
          </div>
        </a>`;
      })
      .join("");
  }

  window.PageInit = function () {
    document.getElementById("arrowAll").innerHTML = window.icon("arrow", "w-4 h-4");
    renderStats();
    renderAdvantages();
    renderHotScenarios();
    renderHotModels();
    if (typeof window.injectWebSiteSchema === "function") window.injectWebSiteSchema();
  };
})();
