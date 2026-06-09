/* 模型详情页：版本选择/时间轴、雷达图、渠道对比、API 矩阵、企业能力、套餐 */
(function () {
  function getModel() {
    const id = new URLSearchParams(location.search).get("model") || "claude";
    return window.MockData.MODELS.find((m) => m.id === id) || window.MockData.MODELS[0];
  }

  const selectedChannels = new Set();
  let radar;
  let channelRows = [];

  function renderHeader(m, versionIdx) {
    const v = m.versions[versionIdx] || m.versions[0];
    const displayName = versionIdx > 0 ? v.name : m.name;
    document.getElementById("pageTitle").textContent = `${displayName} | ModelHub`;
    document.getElementById("metaDesc").setAttribute("content", `${displayName}（${window.providerName(m.provider)}）模型详情：版本时间轴、能力雷达图、渠道价格对比、API 兼容性与企业级能力。`);
    document.getElementById("crumb").textContent = displayName;
    document.getElementById("modelName").textContent = displayName;
    document.getElementById("modelProvider").textContent =
      window.providerName(m.provider) + " · 上下文 " + m.context + " · 起步价 ¥" + m.startPrice + "/M";
    document.getElementById("modelBlurb").textContent = m.blurb;
    document.getElementById("modelTags").innerHTML = (m.tags || []).map((t) => `<span class="badge ${window.badgeClass(t)}">${t}</span>`).join(" ");
    document.getElementById("iconTimeline").innerHTML = window.icon("clock", "w-5 h-5");
    document.getElementById("iconChart").innerHTML = window.icon("chart", "w-5 h-5");
    const src = document.getElementById("benchmarkSource");
    if (src) src.textContent = "数据来源：" + (m.benchmarkSource || "内部 Benchmark");
  }

  function renderVersions(m) {
    const sel = document.getElementById("versionSelector");
    sel.innerHTML = m.versions
      .map(
        (v, i) =>
          `<button type="button" data-v="${i}" data-track="version-${m.id}-${i}" aria-pressed="${i === 0}" class="version-btn px-3 py-1.5 rounded-lg text-sm border transition-colors ${
            i === 0 ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-200" : "border-white/10 text-slate-300 hover:border-cyan-400/40"
          }">${v.name}</button>`
      )
      .join("");
    sel.querySelectorAll(".version-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        sel.querySelectorAll(".version-btn").forEach((b) => {
          b.className = "version-btn px-3 py-1.5 rounded-lg text-sm border transition-colors border-white/10 text-slate-300 hover:border-cyan-400/40";
          b.setAttribute("aria-pressed", "false");
        });
        btn.className = "version-btn px-3 py-1.5 rounded-lg text-sm border transition-colors border-cyan-400/60 bg-cyan-400/10 text-cyan-200";
        btn.setAttribute("aria-pressed", "true");
        const idx = parseInt(btn.dataset.v, 10);
        document.querySelectorAll("#timeline li").forEach((li, i) => {
          li.classList.toggle("opacity-40", i !== idx);
          li.classList.toggle("is-active", i === idx);
        });
        renderHeader(m, idx);
        if (radar) radar.data.datasets[0].label = m.versions[idx].name;
        if (radar) radar.update();
      });
    });
  }

  function renderTimeline(m) {
    const tl = document.getElementById("timeline");
    tl.innerHTML = m.versions
      .map(
        (v, idx) => `
      <li class="transition-opacity ${idx === 0 ? "is-active" : "opacity-40"}">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="flex items-center gap-2 flex-wrap">
          <h4 class="text-sm font-semibold text-white">${v.name}</h4>
          <span class="text-xs text-slate-500">发布 ${v.released}</span>
        </div>
        <p class="text-sm text-slate-400 mt-0.5">${v.note}</p>
        <p class="text-xs text-slate-500 mt-1">本平台上线：${v.platform} · <a href="${v.url}" class="text-cyan-400 hover:underline" data-track="version-announce">官方公告</a></p>
      </li>`
      )
      .join("");
  }

  function renderRadar(m) {
    const ctx = document.getElementById("radarChart");
    const labels = Object.keys(m.radar);
    const data = Object.values(m.radar);
    if (radar) radar.destroy();
    radar = new Chart(ctx, {
      type: "radar",
      data: {
        labels,
        datasets: [
          {
            label: m.name,
            data,
            fill: true,
            backgroundColor: "rgba(34, 211, 238, 0.18)",
            borderColor: "#22d3ee",
            pointBackgroundColor: "#22d3ee",
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            min: 0,
            max: 100,
            angleLines: { color: "rgba(148,163,184,0.15)" },
            grid: { color: "rgba(148,163,184,0.15)" },
            pointLabels: { color: "#cbd5e1", font: { size: 12 } },
            ticks: { display: false, stepSize: 25 },
          },
        },
      },
    });

    const tableEl = document.getElementById("radarTable");
    if (tableEl) {
      const rows = labels.map((l, i) => `<tr class="border-b border-white/5"><td class="py-1.5 pr-4 text-slate-400">${l}</td><td class="py-1.5 font-medium text-white">${data[i]}</td></tr>`).join("");
      tableEl.innerHTML = `<table class="w-full text-sm"><caption class="sr-only">${m.name} 能力评分表</caption><tbody>${rows}</tbody></table>`;
    }
  }

  function updateCompareBar() {
    const bar = document.getElementById("channelCompareBar");
    const content = document.getElementById("channelCompareContent");
    if (!bar || !content) return;
    if (selectedChannels.size < 2) {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    const cols = [...selectedChannels].map((idx) => {
      const c = channelRows[idx];
      return `
      <div class="rounded-lg border border-cyan-400/25 bg-cyan-400/5 p-3">
        <p class="text-sm font-semibold text-white mb-2">${c.source}</p>
        <dl class="grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
          <dt class="text-slate-500">输入价</dt><dd class="text-slate-200">¥${c.priceIn}/M</dd>
          <dt class="text-slate-500">输出价</dt><dd class="text-slate-200">¥${c.priceOut}/M</dd>
          <dt class="text-slate-500">RPM/TPM</dt><dd class="text-slate-200">${c.rpm} / ${c.tpm}</dd>
          <dt class="text-slate-500">上下文</dt><dd class="text-slate-200">${c.context}</dd>
          <dt class="text-slate-500">稳定性</dt><dd class="text-emerald-400">${c.stability}/100</dd>
          <dt class="text-slate-500">SLA</dt><dd class="text-slate-200">${c.sla}</dd>
        </dl>
        <p class="text-[11px] text-slate-500 mt-2">${c.scene}</p>
      </div>`;
    });
    content.innerHTML = cols.join("");
  }

  function toggleChannel(cb, body) {
    const idx = cb.dataset.ch;
    const row = body.querySelector(`tr[data-row="${idx}"]`);
    const hint = document.getElementById("channelHint");
    if (cb.checked) {
      if (selectedChannels.size >= 3) {
        cb.checked = false;
        if (hint) hint.classList.remove("hidden");
        return;
      }
      if (hint) hint.classList.add("hidden");
      selectedChannels.add(idx);
      row.classList.add("channel-selected");
    } else {
      selectedChannels.delete(idx);
      row.classList.remove("channel-selected");
      if (hint) hint.classList.add("hidden");
    }
    updateCompareBar();
  }

  function renderChannels(m) {
    channelRows = window.MockData.CHANNELS[m.id] || window.MockData.buildChannels(m);
    const body = document.getElementById("channelBody");
    body.innerHTML = channelRows
      .map(
        (c, i) => `
      <tr data-row="${i}" class="border-b border-white/5 ${c.recommended ? "is-recommended" : ""}">
        <td class="px-4 py-3"><input type="checkbox" data-ch="${i}" class="accent-cyan-500 w-4 h-4" aria-label="选择${c.source}对比" /></td>
        <td class="px-4 py-3 font-medium text-white">${c.source}${c.recommended ? ' <span class="badge badge-new ml-1">推荐</span>' : ""}</td>
        <td class="px-4 py-3 text-slate-300">¥${c.priceIn} / ¥${c.priceOut}</td>
        <td class="px-4 py-3 text-slate-300">${c.rpm} / ${c.tpm}</td>
        <td class="px-4 py-3 text-slate-300">${c.context}</td>
        <td class="px-4 py-3"><span class="text-emerald-400 font-medium">${c.stability}</span><span class="text-slate-500 text-xs">/100</span></td>
        <td class="px-4 py-3 text-slate-300">${c.sla}</td>
        <td class="px-4 py-3 text-slate-400">${c.scene}</td>
      </tr>`
      )
      .join("");

    body.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", () => toggleChannel(cb, body));
    });

    // 默认勾选智能路由（推荐渠道）
    const recIdx = channelRows.findIndex((c) => c.recommended);
    if (recIdx >= 0) {
      const recCb = body.querySelector(`input[data-ch="${recIdx}"]`);
      if (recCb) {
        recCb.checked = true;
        selectedChannels.add(String(recIdx));
        body.querySelector(`tr[data-row="${recIdx}"]`).classList.add("channel-selected");
        updateCompareBar();
      }
    }
  }

  function renderApiMatrix(m) {
    const compat = window.MockData.API_COMPAT;
    const apiModel = m.apiModel || m.id;
    document.getElementById("formatList").innerHTML = compat.formats
      .map(
        (f) => `<div class="flex items-center gap-2 text-sm text-slate-300">
          <span class="text-emerald-400">${window.icon("check", "w-4 h-4")}</span> ${f.name}
        </div>`
      )
      .join("");

    const tabs = document.getElementById("sdkTabs");
    const codeEl = document.getElementById("sdkCode");
    function highlight(code) {
      return code
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, '<span class="tok-str">$1</span>')
        .replace(/(^|[^:])((?:#|\/\/).*)$/gm, '$1<span class="tok-com">$2</span>')
        .replace(/\b(from|import|const|await|return|print|client|resp|curl|option)\b/g, '<span class="tok-key">$1</span>');
    }
    function show(idx) {
      const sdk = compat.sdks[idx];
      const code = sdk.code.replace(/claude-4-opus/g, apiModel);
      codeEl.innerHTML = highlight(code);
      codeEl.dataset.raw = code;
      tabs.querySelectorAll("button").forEach((b, i) => {
        b.className = `px-3 py-1.5 rounded-lg text-xs border transition-colors ${
          i === idx ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-200" : "border-white/10 text-slate-300 hover:border-cyan-400/40"
        }`;
      });
    }
    tabs.innerHTML = compat.sdks.map((s, i) => `<button type="button" data-track="sdk-${s.lang}" data-i="${i}">${s.lang}</button>`).join("");
    tabs.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => show(parseInt(b.dataset.i, 10))));
    show(0);

    document.getElementById("copyCode").innerHTML = window.icon("copy", "w-4 h-4");
    document.getElementById("copyCode").addEventListener("click", (e) => {
      window.copyText(codeEl.dataset.raw || codeEl.textContent, e.currentTarget);
    });
  }

  function renderEnterprise() {
    document.getElementById("enterpriseGrid").innerHTML = window.MockData.ENTERPRISE_FEATURES.map(
      (f) => `
      <div class="card p-5 flex items-start gap-3">
        <span class="grid place-items-center w-10 h-10 rounded-lg bg-cyan-400/10 text-cyan-300 shrink-0">${window.icon(f.icon, "w-5 h-5")}</span>
        <div><h4 class="text-sm font-semibold text-white">${f.title}</h4><p class="text-xs text-slate-400 mt-0.5">${f.desc}</p></div>
      </div>`
    ).join("");
  }

  function renderPricing() {
    document.getElementById("pricingGrid").innerHTML = window.MockData.PRICING_TIERS.map((t) => {
      const feats = t.features.map((f) => `<li class="flex items-start gap-2 text-sm text-slate-300"><span class="text-cyan-400 mt-0.5">${window.icon("check", "w-4 h-4")}</span>${f}</li>`).join("");
      return `
      <div class="card p-5 flex flex-col ${t.highlight ? "border-cyan-400/40 ring-1 ring-cyan-400/20" : ""}">
        ${t.highlight ? '<span class="badge badge-new self-start mb-2">最受欢迎</span>' : ""}
        <h3 class="text-base font-semibold text-white">${t.tier}</h3>
        <p class="mt-1"><span class="text-2xl font-bold text-white">${t.price}</span> <span class="text-xs text-slate-500">${t.unit}</span></p>
        <ul class="mt-4 space-y-2 flex-1">${feats}</ul>
        <a href="${t.contact ? "enterprise.html" : "docs.html"}" data-track="pricing-${t.tier}" class="${t.contact ? "btn-ghost" : "btn-primary"} mt-5 text-center text-sm font-medium px-4 py-2.5 rounded-lg">${t.cta}</a>
      </div>`;
    }).join("");
  }

  window.PageInit = function () {
    const m = getModel();
    renderHeader(m, 0);
    renderVersions(m);
    renderTimeline(m);
    renderRadar(m);
    renderChannels(m);
    renderApiMatrix(m);
    renderEnterprise();
    renderPricing();
    if (typeof window.injectModelSchema === "function") window.injectModelSchema(m);
  };
})();
