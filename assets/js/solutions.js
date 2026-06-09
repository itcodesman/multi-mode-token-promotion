/* 解决方案：左侧场景/行业导航 + 右侧内容区 */
(function () {
  let active = 0;

  const MODEL_LINKS = {
    Claude: "claude",
    GPT: "gpt",
    DeepSeek: "deepseek",
    Qwen: "qwen",
    Llama: "llama",
    Gemini: "gemini",
    Grok: "grok",
    Mistral: "mistral",
  };

  function modelBadge(name) {
    const id = MODEL_LINKS[name];
    if (id) {
      return `<a href="model-detail.html?model=${id}" data-track="solution-model-${id}" class="badge badge-enterprise hover:border-cyan-400/50">${name}</a>`;
    }
    return `<span class="badge badge-enterprise">${name}</span>`;
  }

  function hubCtaHref(s) {
    if (s.modelIds && s.modelIds.length) return `model-hub.html?model=${s.modelIds[0]}`;
    return "model-hub.html";
  }

  function setActive(i, opts) {
    const o = opts || {};
    active = i;
    const s = window.MockData.SOLUTIONS[active];
    if (o.pushHash !== false) history.replaceState(null, "", `#${s.id}`);
    renderNav();
    renderContent();
    if (o.scroll) document.getElementById("solutionContent")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderNav() {
    const data = window.MockData.SOLUTIONS;
    document.getElementById("solutionNav").innerHTML = data
      .map(
        (s, i) => `
      <button type="button" data-i="${i}" data-track="solution-${s.id}" aria-pressed="${i === active}" class="sol-nav shrink-0 flex flex-col items-start gap-0.5 px-4 py-3 rounded-xl text-sm font-medium border text-left transition-colors ${
        i === active ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-200" : "border-white/10 text-slate-300 hover:border-cyan-400/30"
      }">
        <span class="flex items-center gap-2.5">
          <span class="${i === active ? "text-cyan-300" : "text-slate-400"}">${window.icon(s.icon, "w-5 h-5")}</span>
          ${s.category}
        </span>
        <span class="text-[11px] ${i === active ? "text-cyan-300/70" : "text-slate-500"} pl-7">${s.industry || ""}</span>
      </button>`
      )
      .join("");
    document.querySelectorAll(".sol-nav").forEach((b) =>
      b.addEventListener("click", () => setActive(parseInt(b.dataset.i, 10), { scroll: true }))
    );
  }

  function renderContent() {
    const s = window.MockData.SOLUTIONS[active];
    const scenes = s.scenes.map((x) => `<span class="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-slate-200">${x}</span>`).join(" ");
    const models = s.models.map((x) => modelBadge(x)).join(" ");
    const highlights = (s.highlights || [s.value])
      .map((h) => `<li class="flex items-start gap-2 text-sm text-slate-300"><span class="text-cyan-400 mt-0.5">${window.icon("check", "w-4 h-4")}</span>${h}</li>`)
      .join("");
    const cs = s.caseStudy;
    const caseBlock = cs
      ? `
        <div class="mt-8 p-5 rounded-xl bg-white/[0.03] border border-white/10">
          <div class="flex items-center gap-2 mb-2">
            <span class="badge badge-enterprise">${cs.tag}</span>
            <span class="text-xs text-slate-500">脱敏案例</span>
          </div>
          <p class="text-sm text-slate-300 italic leading-relaxed">"${cs.quote}"</p>
          <p class="mt-2 text-xs text-slate-500">— ${cs.client} · ${cs.role}</p>
        </div>`
      : "";

    document.getElementById("solutionContent").innerHTML = `
      <div id="${s.id}" class="card p-8 reveal is-visible scroll-mt-24">
        <div class="flex items-center gap-3 mb-1">
          <span class="grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-cyan-300">${window.icon(s.icon, "w-6 h-6")}</span>
          <div>
            <h2 class="text-2xl font-bold text-white">${s.category}</h2>
            <p class="text-xs text-slate-500 mt-0.5">行业：${s.industry || "—"} · 场景：${s.scenes.join(" / ")}</p>
          </div>
        </div>
        <p class="text-slate-400 mb-8 mt-3">${s.value}</p>

        <div class="grid sm:grid-cols-2 gap-6">
          <div>
            <h3 class="text-sm font-semibold text-white mb-3">细分场景</h3>
            <div class="flex flex-wrap gap-2">${scenes}</div>
          </div>
          <div>
            <h3 class="text-sm font-semibold text-white mb-3">核心模型推荐</h3>
            <div class="flex flex-wrap gap-2">${models}</div>
          </div>
        </div>

        <div class="mt-8 p-5 rounded-xl bg-cyan-400/[0.04] border border-cyan-400/15">
          <h3 class="text-sm font-semibold text-white mb-3">关键价值点</h3>
          <ul class="space-y-2">${highlights}</ul>
        </div>

        ${caseBlock}

        <div class="mt-8 flex flex-col sm:flex-row gap-3">
          <a href="${hubCtaHref(s)}" data-track="solution-cta-hub-${s.id}" class="btn-primary px-6 py-2.5 rounded-xl text-sm font-medium text-center">查看推荐模型</a>
          <a href="enterprise.html" data-track="solution-cta-sales-${s.id}" class="btn-ghost px-6 py-2.5 rounded-xl text-sm font-medium text-center">咨询落地方案</a>
        </div>
      </div>`;
  }

  window.PageInit = function () {
    const hash = location.hash.slice(1);
    if (hash) {
      const idx = window.MockData.SOLUTIONS.findIndex((s) => s.id === hash);
      if (idx >= 0) active = idx;
    }
    renderNav();
    renderContent();
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
    if (typeof window.injectSolutionsSchema === "function") window.injectSolutionsSchema();
  };
})();
