/* API 文档：目录导航、滚动高亮、全文搜索、语法高亮、复制、语言切换、Postman */
(function () {
  function hl(code) {
    return code
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, '<span class="tok-str">$1</span>')
      .replace(/(^|[^:])((?:#|\/\/).*)$/gm, '$1<span class="tok-com">$2</span>')
      .replace(/\b(curl|from|import|const|await|return|def|func|print|Authorization|Bearer|POST|GET)\b/g, '<span class="tok-key">$1</span>')
      .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
  }

  function codeBlock(code, lang) {
    return `
    <div class="code-block my-3" data-lang="${lang || ""}">
      <button type="button" class="copy-btn btn-ghost rounded-lg p-2" data-copy data-track="docs-copy" aria-label="复制代码">${window.icon("copy", "w-4 h-4")}</button>
      <pre><code data-raw="${code.replace(/"/g, "&quot;")}">${hl(code)}</code></pre>
    </div>`;
  }

  const ERROR_CODES = [
    ["400", "Bad Request", "请求体格式错误或缺少必填参数"],
    ["401", "Unauthorized", "API Key 无效或缺失"],
    ["403", "Forbidden", "无该模型/区域访问权限，或 IP 不在白名单"],
    ["404", "Not Found", "模型 ID 不存在"],
    ["429", "Too Many Requests", "超出 RPM / TPM 速率限制"],
    ["500", "Internal Error", "服务内部错误，请重试或联系支持"],
    ["503", "Service Unavailable", "上游渠道暂不可用，智能路由将自动切换"],
  ];

  const RATE_LIMITS = [
    ["个人版", "60", "60K", "按量计费"],
    ["团队版", "600", "600K", "包含基础额度"],
    ["企业版", "自定义", "自定义", "专属配额 + 优先级"],
  ];

  const SECTIONS = [
    {
      id: "quickstart",
      title: { zh: "快速开始", en: "Quickstart" },
      body: (L) => `
        <p class="text-slate-400">${L === "zh" ? "三步完成接入：注册获取 API Key、选择模型、发起第一个请求。Base URL 兼容 OpenAI 格式。" : "Three steps: get an API Key, pick a model, send your first request. The base URL is OpenAI-compatible."}</p>
        <p class="mt-3 text-sm text-slate-300">Base URL</p>
        ${codeBlock("https://api.modelhub.com/v1")}
        ${codeBlock('curl https://api.modelhub.com/v1/chat/completions \\\n  -H "Authorization: Bearer $MODELHUB_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model":"claude-4-opus","messages":[{"role":"user","content":"Hello"}]}\'', "bash")}
      `,
    },
    {
      id: "auth",
      title: { zh: "认证方式", en: "Authentication" },
      body: (L) => `
        <p class="text-slate-400">${L === "zh" ? "所有请求通过 Bearer Token 认证。API Key 仅在服务端使用，切勿暴露在前端代码中。" : "All requests use Bearer Token auth. Keep your API Key server-side and never expose it in frontend code."}</p>
        ${codeBlock('Authorization: Bearer YOUR_API_KEY', "http")}
        <div class="mt-3 p-4 rounded-lg bg-amber-400/[0.06] border border-amber-400/20 text-sm text-amber-200/90">
          ${L === "zh" ? "安全提示：API Key 等敏感信息绝不应出现在浏览器、移动端或公共仓库中。" : "Security: never put API keys in browsers, mobile apps, or public repos."}
        </div>
      `,
    },
    {
      id: "request",
      title: { zh: "请求 / 响应示例", en: "Request / Response" },
      body: (L) => `
        <p class="text-slate-400">${L === "zh" ? "请求体与 OpenAI Chat Completions 一致，model 字段填写平台模型 ID。" : "Request body matches OpenAI Chat Completions; set the platform model ID in the model field."}</p>
        <p class="mt-3 text-sm text-slate-300">${L === "zh" ? "请求" : "Request"}</p>
        ${codeBlock('POST /v1/chat/completions\n{\n  "model": "claude-4-opus",\n  "messages": [{"role": "user", "content": "你好"}],\n  "temperature": 0.7,\n  "stream": false\n}', "json")}
        <p class="mt-3 text-sm text-slate-300">${L === "zh" ? "响应" : "Response"}</p>
        ${codeBlock('{\n  "id": "chatcmpl-abc123",\n  "model": "claude-4-opus",\n  "choices": [{\n    "message": {"role": "assistant", "content": "你好！有什么可以帮你？"},\n    "finish_reason": "stop"\n  }],\n  "usage": {"prompt_tokens": 9, "completion_tokens": 12, "total_tokens": 21}\n}', "json")}
      `,
    },
    {
      id: "errors",
      title: { zh: "错误码字典", en: "Error Codes" },
      body: (L) => `
        <p class="text-slate-400 mb-4">${L === "zh" ? "标准 HTTP 状态码 + 结构化错误体，便于程序化处理。" : "Standard HTTP status codes with structured error bodies for programmatic handling."}</p>
        <div class="card overflow-x-auto">
          <table class="w-full text-sm min-w-[520px]">
            <thead><tr class="text-left text-slate-400 border-b border-white/10">
              <th class="px-4 py-3 font-medium">Code</th><th class="px-4 py-3 font-medium">Type</th><th class="px-4 py-3 font-medium">${L === "zh" ? "说明" : "Description"}</th>
            </tr></thead>
            <tbody>${ERROR_CODES.map((e) => `<tr class="border-b border-white/5"><td class="px-4 py-3 font-mono text-cyan-300">${e[0]}</td><td class="px-4 py-3 text-slate-300">${e[1]}</td><td class="px-4 py-3 text-slate-400">${e[2]}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      `,
    },
    {
      id: "ratelimit",
      title: { zh: "速率限制", en: "Rate Limits" },
      body: (L) => `
        <p class="text-slate-400 mb-4">${L === "zh" ? "按套餐提供 RPM（每分钟请求）与 TPM（每分钟 Token）限制，超出返回 429。" : "RPM (requests/min) and TPM (tokens/min) limits per plan; exceeding returns 429."}</p>
        <div class="card overflow-x-auto">
          <table class="w-full text-sm min-w-[520px]">
            <thead><tr class="text-left text-slate-400 border-b border-white/10">
              <th class="px-4 py-3 font-medium">${L === "zh" ? "套餐" : "Plan"}</th><th class="px-4 py-3 font-medium">RPM</th><th class="px-4 py-3 font-medium">TPM</th><th class="px-4 py-3 font-medium">${L === "zh" ? "配额" : "Quota"}</th>
            </tr></thead>
            <tbody>${RATE_LIMITS.map((r) => `<tr class="border-b border-white/5"><td class="px-4 py-3 text-white">${r[0]}</td><td class="px-4 py-3 text-slate-300">${r[1]}</td><td class="px-4 py-3 text-slate-300">${r[2]}</td><td class="px-4 py-3 text-slate-400">${r[3]}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      `,
    },
    {
      id: "billing",
      title: { zh: "计费规则", en: "Billing" },
      body: (L) => `
        <p class="text-slate-400">${L === "zh" ? "按输入 / 输出 Token 分别计价，单位为元 / 百万 Token（¥/M）。智能路由在保证 SLA 的前提下自动选择最优成本渠道。" : "Billed separately for input/output tokens (¥ per million tokens). Smart routing auto-selects the most cost-efficient channel within SLA."}</p>
        <ul class="mt-3 space-y-2 text-sm text-slate-300">
          <li class="flex gap-2"><span class="text-cyan-400">•</span> ${L === "zh" ? "实时用量与成本在控制台看板可查" : "Real-time usage & cost in the console dashboard"}</li>
          <li class="flex gap-2"><span class="text-cyan-400">•</span> ${L === "zh" ? "支持按部门 / 项目出账单与财务对账" : "Per-department / project invoicing & reconciliation"}</li>
          <li class="flex gap-2"><span class="text-cyan-400">•</span> ${L === "zh" ? "企业版支持预付额度与账期结算" : "Enterprise supports prepaid quota & billing terms"}</li>
        </ul>
        <a href="model-hub.html" data-track="docs-billing-cta" class="btn-primary inline-block mt-6 px-6 py-2.5 rounded-xl text-sm font-medium">${L === "zh" ? "查看各模型定价" : "View model pricing"}</a>
      `,
    },
  ];

  let lang = localStorage.getItem("docs-lang") || "zh";

  function renderNav() {
    document.getElementById("docNav").innerHTML = SECTIONS.map(
      (s) =>
        `<a href="#${s.id}" data-doc="${s.id}" data-track="docs-nav-${s.id}" class="doc-link">${s.title[lang]}</a>`
    ).join("");
  }

  function initKeyboardNav() {
    const nav = document.getElementById("docNav");
    if (!nav) return;
    nav.addEventListener("keydown", (e) => {
      const links = [...nav.querySelectorAll(".doc-link:not(.hidden)")];
      const i = links.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && i < links.length - 1) {
        e.preventDefault();
        links[i + 1].focus();
      } else if (e.key === "ArrowUp" && i > 0) {
        e.preventDefault();
        links[i - 1].focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        links[0]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        links[links.length - 1]?.focus();
      }
    });
  }

  function initSidebarToggle() {
    const btn = document.getElementById("docSidebarToggle");
    const panel = document.getElementById("docSidebar");
    if (!btn || !panel) return;
    btn.addEventListener("click", () => {
      const willOpen = panel.classList.contains("hidden");
      panel.classList.toggle("hidden");
      panel.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  }

  function renderContent() {
    document.getElementById("docContent").innerHTML = SECTIONS.map(
      (s) => `
      <section id="${s.id}" class="scroll-mt-24" data-search="${(s.title.zh + " " + s.title.en).toLowerCase()}">
        <h2 class="text-xl font-bold text-white mb-3">${s.title[lang]}</h2>
        ${s.body(lang)}
      </section>`
    ).join("");

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.parentElement.querySelector("code");
        window.copyText(code.dataset.raw, btn);
      });
    });
  }

  function initScrollSpy() {
    const links = document.querySelectorAll(".doc-link");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            links.forEach((l) => l.classList.toggle("active", l.dataset.doc === e.target.id));
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
  }

  function initSearch() {
    const input = document.getElementById("docSearch");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      let visible = 0;
      SECTIONS.forEach((s) => {
        const sec = document.getElementById(s.id);
        const navLink = document.querySelector(`.doc-link[data-doc="${s.id}"]`);
        const text = sec.dataset.search + " " + sec.textContent.toLowerCase();
        const match = !q || text.includes(q);
        sec.classList.toggle("hidden", !match);
        if (navLink) navLink.classList.toggle("hidden", !match);
        if (match) visible++;
      });
      document.getElementById("searchEmpty").classList.toggle("hidden", visible > 0);
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        input.focus();
      }
    });
  }

  function setLang(l) {
    lang = l;
    localStorage.setItem("docs-lang", l);
    const zh = document.getElementById("langZh");
    const en = document.getElementById("langEn");
    zh.className = "px-3 py-1.5 " + (l === "zh" ? "bg-cyan-400/10 text-cyan-200" : "text-slate-300");
    en.className = "px-3 py-1.5 " + (l === "en" ? "bg-cyan-400/10 text-cyan-200" : "text-slate-300");
    zh.setAttribute("aria-pressed", String(l === "zh"));
    en.setAttribute("aria-pressed", String(l === "en"));
    renderNav();
    renderContent();
    initScrollSpy();
  }

  window.PageInit = function () {
    document.getElementById("docSearchIcon").innerHTML = window.icon("search", "w-4 h-4");
    document.getElementById("postmanIcon").innerHTML = window.icon("zap", "w-4 h-4");
    const postmanUrl = window.MockData?.PLATFORM?.postmanCollectionUrl || "https://www.postman.com/";
    document.getElementById("postmanBtn").href = postmanUrl;
    renderNav();
    renderContent();
    initScrollSpy();
    initSearch();
    initKeyboardNav();
    initSidebarToggle();
    setLang(lang);
    document.getElementById("langZh").addEventListener("click", () => setLang("zh"));
    document.getElementById("langEn").addEventListener("click", () => setLang("en"));
    document.getElementById("postmanBtn").addEventListener("click", (e) => {
      e.preventDefault();
      window.open(postmanUrl, "_blank", "noopener");
    });
    if (typeof window.injectDocsSchema === "function") window.injectDocsSchema();
  };
})();
