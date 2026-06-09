/* 企业服务 + 关于我们：合规资质、授权书、Logo 墙、客户证言、联系表单 */
(function () {
  function platformLinks() {
    const p = window.MockData?.PLATFORM || {};
    const status = document.getElementById("entStatusLink");
    if (status) status.href = p.statusPageUrl || window.statusPageUrl();
    const sales = document.getElementById("salesEmailLink");
    if (sales && p.salesEmail) {
      sales.href = "mailto:" + p.salesEmail;
      sales.textContent = p.salesEmail;
    }
  }

  function renderStats() {
    const grid = document.getElementById("enterpriseStats");
    if (!grid) return;
    const statusUrl = window.MockData?.PLATFORM?.statusPageUrl || window.statusPageUrl();
    grid.innerHTML = window.MockData.ENTERPRISE_STATS.map((s, i) => {
      const label =
        i === 0
          ? `<a href="${statusUrl}" target="_blank" rel="noopener noreferrer" data-track="ent-sla-status" class="hover:text-cyan-300">${s.label}</a>`
          : s.label;
      return `
      <div class="card p-6 text-center reveal">
        <p class="text-2xl sm:text-3xl font-bold text-white">
          <span data-counter data-target="${s.raw}" data-decimals="${s.decimals || 0}">0</span><span class="text-cyan-400">${s.unit}</span>
        </p>
        <p class="mt-2 text-sm text-slate-400">${label}</p>
      </div>`;
    }).join("");
  }

  function renderCompliance() {
    document.getElementById("complianceGrid").innerHTML = window.MockData.COMPLIANCE.map(
      (c) => `
      <div class="card p-5 flex flex-col items-center justify-center text-center gap-2 reveal">
        <span class="grid place-items-center w-10 h-10 rounded-lg bg-cyan-400/10 text-cyan-300">${window.icon("badge", "w-5 h-5")}</span>
        <p class="text-sm font-medium text-white">${c}</p>
      </div>`
    ).join("");
  }

  function renderAuthDocs() {
    const grid = document.getElementById("authDocsGrid");
    if (!grid) return;
    grid.innerHTML = window.MockData.AUTHORIZATION_DOCS.map(
      (d) => `
      <div class="card p-5 reveal">
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm font-semibold text-white">${d.vendor}</p>
          <span class="badge badge-new">${d.status}</span>
        </div>
        <p class="text-xs text-slate-400">${d.scope}</p>
        <p class="text-[11px] text-slate-500 mt-2">${d.note}</p>
      </div>`
    ).join("");
  }

  function renderLogoWall() {
    const wall = document.getElementById("clientLogoWall");
    if (!wall) return;
    wall.innerHTML = window.MockData.CLIENT_LOGOS.map(
      (c) => `
      <div class="card p-4 flex flex-col items-center justify-center text-center gap-2 reveal">
        <span class="grid place-items-center w-10 h-10 rounded-full bg-white/5 text-slate-300 text-xs font-bold">${c.name.slice(2, 4)}</span>
        <p class="text-xs text-slate-300 font-medium">${c.name}</p>
        <span class="badge bg-white/5 text-slate-400 border border-white/10">${c.tag}</span>
      </div>`
    ).join("");
  }

  function renderTestimonials() {
    document.getElementById("testimonialGrid").innerHTML = window.MockData.TESTIMONIALS.map(
      (t) => `
      <figure class="card p-6 reveal">
        <span class="badge badge-enterprise mb-3 inline-block">${t.tag}</span>
        <blockquote class="text-slate-200 leading-relaxed">"${t.quote}"</blockquote>
        <figcaption class="mt-4 text-sm">
          <span class="text-white font-medium">${t.name}</span>
          <span class="text-slate-500"> · ${t.role}</span>
        </figcaption>
      </figure>`
    ).join("");
  }

  function initForm() {
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cf-name").value.trim();
      const company = document.getElementById("cf-company").value.trim();
      const email = document.getElementById("cf-email").value.trim();
      const scene = document.getElementById("cf-scene").value;
      const ok = name && company && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
      document.getElementById("formMsg").classList.toggle("hidden", !ok);
      document.getElementById("formErr").classList.toggle("hidden", ok);
      if (ok) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "lead_submit",
          id: "ent-form-submit",
          company,
          scene,
        });
        form.reset();
      }
    });
  }

  window.PageInit = function () {
    platformLinks();
    renderStats();
    renderCompliance();
    renderAuthDocs();
    renderLogoWall();
    renderTestimonials();
    initForm();
    if (typeof window.injectEnterpriseSchema === "function") window.injectEnterpriseSchema();
  };
})();
