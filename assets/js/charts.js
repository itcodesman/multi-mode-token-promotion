/* 模型竞技场：Benchmark 排行图 + 视图切换 + 排行榜 + 盲测 */
(function () {
  const CATEGORIES = ["编程", "中文", "长文本", "成本效率"];
  const CAT_PARAM = { 编程: "code", 中文: "zh", 长文本: "long", 成本效率: "cost-eff" };
  const CAT_PARAM_REV = Object.fromEntries(Object.entries(CAT_PARAM).map(([k, v]) => [v, k]));

  let current = "编程";
  let view = "perf";
  let chart;

  function syncUrl() {
    const p = new URLSearchParams();
    p.set("cat", CAT_PARAM[current]);
    if (view === "cost") p.set("view", "cost");
    history.replaceState(null, "", "?" + p.toString());
  }

  function loadFromUrl() {
    const p = new URLSearchParams(location.search);
    const cat = p.get("cat");
    if (cat && CAT_PARAM_REV[cat]) current = CAT_PARAM_REV[cat];
    if (p.get("view") === "cost") view = "cost";
  }

  function rows() {
    const data = window.MockData.BENCHMARKS[current].slice();
    if (view === "cost") {
      const withRatio = data.map((d) => ({ ...d, ratio: d.score / d.cost }));
      const max = Math.max(...withRatio.map((d) => d.ratio));
      withRatio.forEach((d) => (d.metric = Math.round((d.ratio / max) * 100)));
      return withRatio.sort((a, b) => b.metric - a.metric);
    }
    return data.map((d) => ({ ...d, metric: d.score })).sort((a, b) => b.metric - a.metric);
  }

  function renderChart() {
    const data = rows();
    const ctx = document.getElementById("arenaChart");
    if (chart) chart.destroy();
    chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: data.map((d) => d.model),
        datasets: [
          {
            label: view === "cost" ? "性价比指数" : "能力分",
            data: data.map((d) => d.metric),
            backgroundColor: data.map((_, i) => (i === 0 ? "rgba(34,211,238,0.85)" : "rgba(99,102,241,0.55)")),
            borderRadius: 6,
            borderSkipped: false,
          },
        ],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { backgroundColor: "#0b1120" } },
        scales: {
          x: { min: 0, max: 100, grid: { color: "rgba(148,163,184,0.12)" }, ticks: { color: "#94a3b8" } },
          y: { grid: { display: false }, ticks: { color: "#cbd5e1", font: { size: 12 } } },
        },
        onClick: (_e, elements) => {
          if (!elements.length) return;
          const d = data[elements[0].index];
          if (d?.id) location.href = `model-hub.html?model=${d.id}`;
        },
      },
    });

    const suffix = view === "cost" ? " · 性价比" : "能力";
    document.getElementById("chartTitle").textContent = `${current}${suffix}排行`;
    renderList(data);
    syncUrl();
  }

  function renderList(data) {
    document.getElementById("rankList").innerHTML = data
      .map(
        (d, i) => `
      <li class="flex items-center gap-3 p-2.5 rounded-lg ${i === 0 ? "bg-cyan-400/[0.06] border border-cyan-400/20" : "hover:bg-white/5"}">
        <span class="grid place-items-center w-6 h-6 rounded-md text-xs font-bold ${i === 0 ? "bg-cyan-400 text-ink-950" : "bg-white/10 text-slate-300"}">${i + 1}</span>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-white truncate">${d.model}</p>
          <p class="text-xs text-slate-500">${view === "cost" ? "性价比 " + d.metric : "得分 " + d.metric} · ¥${d.cost}/M</p>
        </div>
        <a href="model-hub.html?model=${d.id}" data-track="arena-call-${d.id}" class="btn-ghost text-xs px-3 py-1.5 rounded-lg shrink-0">立即调用</a>
      </li>`
      )
      .join("");
  }

  function renderTabs() {
    const wrap = document.getElementById("categoryTabs");
    wrap.innerHTML = CATEGORIES.map(
      (c) =>
        `<button type="button" data-cat="${c}" data-track="arena-cat-${c}" aria-pressed="${c === current}" class="px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
          c === current ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-200" : "border-white/10 text-slate-300 hover:border-cyan-400/40"
        }">${c}</button>`
    ).join("");
    wrap.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => {
        current = b.dataset.cat;
        renderTabs();
        renderChart();
      })
    );
  }

  function setView(v) {
    view = v;
    const perf = document.getElementById("viewPerf");
    const cost = document.getElementById("viewCost");
    perf.className = "px-4 py-2 rounded-lg text-sm font-medium " + (v === "perf" ? "bg-cyan-400/10 text-cyan-200" : "text-slate-300");
    cost.className = "px-4 py-2 rounded-lg text-sm font-medium " + (v === "cost" ? "bg-cyan-400/10 text-cyan-200" : "text-slate-300");
    perf.setAttribute("aria-pressed", String(v === "perf"));
    cost.setAttribute("aria-pressed", String(v === "cost"));
    renderChart();
  }

  function renderBlindTest() {
    const panel = document.getElementById("blindPanel");
    if (!panel) return;
    const pairs = [
      { a: "方案 A：逻辑严谨，分步骤给出可执行建议，代码注释完整。", b: "方案 B：回答简洁但遗漏边界条件，代码可直接运行。", correct: "a" },
      { a: "方案 A：中文表达流畅，贴合本土语境，SEO 关键词自然嵌入。", b: "方案 B：翻译腔较重，关键词堆砌明显。", correct: "a" },
    ];
    const pair = pairs[Math.floor(Math.random() * pairs.length)];
    panel.innerHTML = `
      <p class="text-sm text-slate-400 mb-4">以下两条回答来自不同模型（已匿名），请选择你认为更好的一个：</p>
      <div class="grid sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
        <button type="button" data-vote="a" class="blind-opt card p-4 text-sm text-slate-300 hover:border-cyan-400/40 text-left">${pair.a}</button>
        <button type="button" data-vote="b" class="blind-opt card p-4 text-sm text-slate-300 hover:border-cyan-400/40 text-left">${pair.b}</button>
      </div>`;
    panel.querySelectorAll(".blind-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        panel.querySelectorAll(".blind-opt").forEach((b) => b.classList.add("opacity-50", "pointer-events-none"));
        btn.classList.remove("opacity-50");
        btn.classList.add("border-cyan-400/50", "ring-1", "ring-cyan-400/20");
        document.getElementById("blindThanks").classList.remove("hidden");
        document.getElementById("blindBtn").classList.add("hidden");
      });
    });
  }

  window.PageInit = function () {
    document.getElementById("blindIcon").innerHTML = window.icon("sparkles", "w-6 h-6");
    loadFromUrl();
    renderTabs();
    setView(view);
    document.getElementById("viewPerf").addEventListener("click", () => setView("perf"));
    document.getElementById("viewCost").addEventListener("click", () => setView("cost"));
    document.getElementById("blindBtn").addEventListener("click", () => {
      document.getElementById("blindPanel").classList.remove("hidden");
      renderBlindTest();
    });
    if (typeof window.injectArenaSchema === "function") window.injectArenaSchema();
  };
})();
