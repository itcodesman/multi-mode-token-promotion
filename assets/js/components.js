/* ============================================================
   共享组件库：导航、页脚、图标、动画、工具函数
   通过在页面放置 <div id="site-nav"></div> 与 <div id="site-footer"></div>
   由本脚本注入，避免重复维护（静态站无服务端 include）。
   ============================================================ */
(function () {
  // 计算相对路径前缀：pages/ 子目录下需要 "../"
  const inPages = location.pathname.replace(/\\/g, "/").includes("/pages/");
  const P = inPages ? "../" : "";
  window.SITE_PREFIX = P;

  // ---------- 图标库（lucide 风格 stroke SVG）----------
  const ICONS = {
    route: '<path d="M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M6 13V9a4 4 0 0 1 4-4h4"/><path d="m13 8 3-3-3-3"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1Z"/>',
    badge: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
    bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    video: '<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/>',
    office: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/>',
    bank: '<path d="m3 10 9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    menu: '<path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20M2 12h20"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.84Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    sparkles: '<path d="M9.94 14.34A2 2 0 0 0 8.66 13L3 11l5.66-2a2 2 0 0 0 1.28-1.34L12 2l2.06 5.66A2 2 0 0 0 15.34 9L21 11l-5.66 2a2 2 0 0 0-1.28 1.34L12 20Z"/>',
  };

  window.icon = function (name, cls) {
    const path = ICONS[name] || ICONS.sparkles;
    return `<svg class="${cls || "w-5 h-5"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  };

  // ---------- 主导航（Readme 2.1 入口顺序）----------
  const NAV_ITEMS = [
    { label: "首页", href: P + "index.html", key: "home" },
    { label: "模型市场", href: P + "pages/model-hub.html", key: "hub" },
    { label: "解决方案", href: P + "pages/solutions.html", key: "solutions" },
    { label: "模型竞技场", href: P + "pages/arena.html", key: "arena" },
    { label: "API 文档", href: P + "pages/docs.html", key: "docs" },
    { label: "企业服务", href: P + "pages/enterprise.html", key: "enterprise" },
    { label: "关于我们", href: P + "pages/enterprise.html#about", key: "about" },
  ];

  function navLink(n, active, mobile) {
    const cls = active === n.key
      ? "text-cyan-300 bg-cyan-400/10"
      : mobile ? "text-slate-200 hover:bg-white/5" : "text-slate-300 hover:text-white hover:bg-white/5";
    const base = mobile ? "block px-4 py-3 text-base rounded-lg" : "px-2.5 xl:px-3 py-2 text-sm rounded-lg transition-colors";
    return `<a href="${n.href}" data-track="nav${mobile ? "m" : ""}-${n.key}" class="${base} ${cls}">${n.label}</a>`;
  }

  function renderNav() {
    const mount = document.getElementById("site-nav");
    if (!mount) return;
    const page = document.body.dataset.page || "";
    const active = page === "detail" ? "hub" : page;
    const mainTarget = document.body.dataset.main || "main-content";

    const desktopLinks = NAV_ITEMS.map((n) => navLink(n, active, false)).join("");
    const mobileLinks = NAV_ITEMS.map((n) => navLink(n, active, true)).join("");

    mount.innerHTML = `
    <a href="#${mainTarget}" class="skip-link">跳到主要内容</a>
    <header class="fixed top-0 inset-x-0 z-50 glass border-b border-white/5">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between" aria-label="主导航">
        <a href="${P}index.html" class="flex items-center gap-2 shrink-0" aria-label="返回首页">
          <span class="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 text-white">${window.icon("layers", "w-5 h-5")}</span>
          <span class="font-semibold text-white tracking-tight">Model<span class="text-cyan-400">Hub</span></span>
        </a>
        <div class="hidden lg:flex items-center gap-0.5 xl:gap-1">${desktopLinks}</div>
        <div class="hidden lg:flex items-center gap-3 shrink-0">
          <a href="${window.statusPageUrl()}" target="_blank" rel="noopener noreferrer" data-track="nav-status" class="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-200">
            <span class="status-dot" aria-hidden="true"></span> 系统正常
          </a>
          <a href="${P}pages/docs.html#quickstart" data-track="cta-register" class="btn-primary text-sm font-medium px-4 py-2 rounded-lg">免费注册获取 Key</a>
        </div>
        <button id="navToggle" class="lg:hidden text-slate-200 p-2 rounded-lg" aria-label="打开菜单" aria-expanded="false" aria-controls="mobileMenu">${window.icon("menu", "w-6 h-6")}</button>
      </nav>
      <div id="mobileMenu" class="lg:hidden hidden border-t border-white/5 bg-[#0b1120]/95 backdrop-blur" role="dialog" aria-label="移动端导航菜单">
        <div class="px-2 py-3 space-y-1">${mobileLinks}
          <div class="px-4 pt-3 flex items-center gap-2 text-xs text-emerald-400">
            <span class="status-dot" aria-hidden="true"></span> 系统正常
          </div>
          <a href="${P}pages/docs.html#quickstart" data-track="cta-register-m" class="btn-primary block text-center mx-2 mt-2 text-sm font-medium px-4 py-3 rounded-lg">免费注册获取 Key</a>
        </div>
      </div>
    </header>
    <div class="h-16" aria-hidden="true"></div>`;

    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("mobileMenu");
    toggle.addEventListener("click", () => {
      const open = !menu.classList.contains("hidden");
      menu.classList.toggle("hidden");
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.innerHTML = open ? window.icon("menu", "w-6 h-6") : window.icon("close", "w-6 h-6");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.classList.contains("hidden")) {
        menu.classList.add("hidden");
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = window.icon("menu", "w-6 h-6");
        toggle.focus();
      }
    });
  }

  // ---------- 页脚 ----------
  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const compliance = (window.MockData?.COMPLIANCE || []).map((c) => `<span class="badge bg-white/5 text-slate-300 border border-white/10 inline-flex items-center gap-1"><span class="text-cyan-400/80">${window.icon("shield", "w-3 h-3")}</span>${c}</span>`).join("");
    mount.innerHTML = `
    <footer id="system-status" class="border-t border-white/10 bg-[#070b15] mt-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div class="grid gap-10 md:grid-cols-4">
          <div class="md:col-span-1">
            <div class="flex items-center gap-2 mb-3">
              <span class="grid place-items-center w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 text-white">${window.icon("layers", "w-4 h-4")}</span>
              <span class="font-semibold text-white">Model<span class="text-cyan-400">Hub</span></span>
            </div>
            <p class="text-sm text-slate-400 leading-relaxed">企业级 AI 模型统一接入与智能路由平台。全球主流大模型 · 金融级合规 · 智能成本优化。</p>
            <div class="mt-4 flex items-center gap-2 text-xs text-emerald-400">
              <span class="status-dot"></span> 全系统运行正常 · <a href="${window.statusPageUrl()}" target="_blank" rel="noopener noreferrer" class="underline hover:text-emerald-300" data-track="status-page">查看状态页</a>
            </div>
          </div>
          <div>
            <h4 class="text-sm font-semibold text-white mb-3">产品</h4>
            <ul class="space-y-2 text-sm text-slate-400">
              <li><a href="${P}pages/model-hub.html" class="hover:text-cyan-300">模型市场</a></li>
              <li><a href="${P}pages/arena.html" class="hover:text-cyan-300">模型竞技场</a></li>
              <li><a href="${P}pages/docs.html" class="hover:text-cyan-300">API 文档</a></li>
              <li><a href="${P}pages/solutions.html" class="hover:text-cyan-300">解决方案</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-sm font-semibold text-white mb-3">企业</h4>
            <ul class="space-y-2 text-sm text-slate-400">
              <li><a href="${P}pages/enterprise.html" class="hover:text-cyan-300">企业服务</a></li>
              <li><a href="${P}pages/enterprise.html#sla" class="hover:text-cyan-300">SLA 承诺</a></li>
              <li><a href="${P}pages/enterprise.html#compliance" class="hover:text-cyan-300">合规与资质</a></li>
              <li><a href="${P}pages/enterprise.html#about" class="hover:text-cyan-300">关于我们</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-sm font-semibold text-white mb-3">信任与合规</h4>
            <div class="flex flex-wrap gap-2 mb-4">${compliance}</div>
            <p class="text-xs text-slate-500">SLA 99.95% 承诺 · 所有交易走 HTTPS + 签名验证</p>
            <span class="inline-flex items-center gap-1.5 mt-2 badge badge-enterprise">SLA 99.95%</span>
          </div>
        </div>
        <div class="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 ModelHub. 本站为演示原型，所有数据均为示例 (mock)。</p>
          <p>所有承诺均以实际签约 SLA 与合规资质为准，不构成夸大宣传。</p>
        </div>
      </div>
    </footer>`;
  }

  // ---------- 滚动出现动画 ----------
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !els.length) {
      els.forEach((e) => e.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((e) => io.observe(e));
  }

  // ---------- 数字滚动 ----------
  window.statusPageUrl = function () {
    return window.MockData?.PLATFORM?.statusPageUrl || "#system-status";
  };

  window.animateCounter = function (el) {
    if (el.dataset.animated) return;
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    if (Number.isNaN(target)) return;
    el.dataset.animated = "1";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = target.toFixed(decimals);
      return;
    }
    const dur = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(tick);
  };

  function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            window.animateCounter(e.target);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => io.observe(c));
  }

  // ---------- 复制到剪贴板 ----------
  window.copyText = function (text, btn) {
    const done = () => {
      if (!btn) return;
      const old = btn.innerHTML;
      btn.innerHTML = window.icon("check", "w-4 h-4");
      btn.classList.add("text-emerald-400");
      setTimeout(() => {
        btn.innerHTML = old;
        btn.classList.remove("text-emerald-400");
      }, 1500);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(done);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      done();
    }
  };

  // ---------- CTA 埋点（演示：console + dataLayer）----------
  function initTracking() {
    window.dataLayer = window.dataLayer || [];
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-track]");
      if (!t) return;
      const evt = { event: "cta_click", id: t.dataset.track, text: (t.textContent || "").trim().slice(0, 40) };
      window.dataLayer.push(evt);
      // 演示用：可在控制台观察 CTA 追踪
      console.debug("[track]", evt);
    });
  }

  // 工具：插值
  window.providerName = function (id) {
    return window.MockData?.PROVIDERS?.[id]?.name || id;
  };
  window.badgeClass = function (tag) {
    return { Hot: "badge-hot", New: "badge-new", Enterprise: "badge-enterprise" }[tag] || "badge-new";
  };

  // ---------- Web Vitals 监控（Readme 4.2 · LCP / FCP / CLS）----------
  function pushVital(metric, value) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "web_vitals", metric, value: Math.round(value) });
  }

  function initWebVitals() {
    try {
      const lcp = new PerformanceObserver((list) => {
        for (const e of list.getEntries()) pushVital("LCP", e.startTime);
      });
      lcp.observe({ type: "largest-contentful-paint", buffered: true });
    } catch (e) { /* 静默跳过 */ }
    try {
      const paint = performance.getEntriesByType("paint");
      const fcp = paint.find((e) => e.name === "first-contentful-paint");
      if (fcp) pushVital("FCP", fcp.startTime);
    } catch (e) { /* 静默跳过 */ }
    try {
      let cls = 0;
      const clsObs = new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (!e.hadRecentInput) cls += e.value;
        }
        pushVital("CLS", cls * 1000);
      });
      clsObs.observe({ type: "layout-shift", buffered: true });
    } catch (e) { /* 静默跳过 */ }
  }

  document.addEventListener("rescan-reveal", function () {
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((e) => e.classList.add("is-visible"));
    document.querySelectorAll("[data-counter]").forEach((el) => window.animateCounter(el));
  });

  document.addEventListener("DOMContentLoaded", function () {
    renderNav();
    renderFooter();
    initReveal();
    initCounters();
    initTracking();
    initWebVitals();
    if (typeof window.PageInit === "function") window.PageInit();
    document.dispatchEvent(new Event("rescan-reveal"));
  });
})();
