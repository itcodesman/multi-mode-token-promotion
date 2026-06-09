/* SEO：Schema.org 结构化数据注入（Readme 4.2） */
(function () {
  function inject(json) {
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.textContent = JSON.stringify(json);
    document.head.appendChild(el);
  }

  window.injectModelSchema = function (model) {
    inject({
      "@context": "https://schema.org",
      "@type": "Product",
      name: model.name,
      description: model.blurb,
      brand: { "@type": "Brand", name: window.providerName(model.provider) },
      offers: {
        "@type": "Offer",
        price: model.startPrice,
        priceCurrency: "CNY",
        availability: "https://schema.org/InStock",
      },
    });
  };

  window.injectSolutionsSchema = function () {
    const items = (window.MockData?.SOLUTIONS || []).map((s) => ({
      "@type": "Service",
      name: s.category,
      description: s.value,
      serviceType: s.scenes.join(", "),
    }));
    inject({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: items });
  };

  window.injectEnterpriseSchema = function () {
    inject({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "ModelHub",
      description: "企业级 AI 模型统一接入与智能路由平台",
      url: location.origin,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: window.MockData?.PLATFORM?.salesEmail || "sales@modelhub.com",
        availableLanguage: ["Chinese", "English"],
      },
    });
  };

  window.injectDocsSchema = function () {
    inject({
      "@context": "https://schema.org",
      "@type": "TechArticle",
      name: "ModelHub API 文档",
      description: "快速开始、认证、请求响应、错误码、速率限制与计费规则",
      author: { "@type": "Organization", name: "ModelHub" },
      inLanguage: ["zh-CN", "en"],
    });
  };

  window.injectArenaSchema = function () {
    inject({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "模型竞技场",
      description: "编程 / 中文 / 长文本 / 成本效率 Benchmark 排行与匿名盲测",
      isPartOf: { "@type": "WebSite", name: "ModelHub" },
    });
  };

  window.injectWebSiteSchema = function () {
    inject({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "ModelHub",
      description: "企业级 AI 模型统一接入与智能路由平台",
      url: location.origin + location.pathname.replace(/[^/]+$/, ""),
    });
  };
})();
