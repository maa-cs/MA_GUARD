(() => {
  "use strict";
  const root = document.documentElement;
  const app = document.querySelector("#prototype");
  const concept = document.body.dataset.concept;
  const storage = {
    get(key) { try { return localStorage.getItem("ma-lab-" + key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem("ma-lab-" + key, value); } catch {} }
  };
  const params = new URLSearchParams(location.search);
  const language = params.get("lang") || storage.get("language");
  let lang = language === "ar" ? "ar" : "en";
  let dark = (storage.get("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
  const t = (en, ar) => lang === "ar" ? ar : en;
  const text = value => String(value ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const cv = "../../assets/resume/Mohamed_Abd_El_Aziz_Cybersecurity_GRC_Consultant_CV_2026.pdf";
  const email = "mailto:m.ashraf_1990@hotmail.com";
  const booking = email + "?subject=MA%20GUARD%20consultation";
  const linkedin = "https://www.linkedin.com/in/mohamed-ashraf-abd-el-aziz-0990b838";
  const upwork = "https://www.upwork.com/freelancers/~016a8d7b3bb1b4744f";
  const formats = [
    ["home", "Home", "الرئيسية"], ["about", "About", "نبذة"], ["expertise", "Expertise", "الخبرات"],
    ["experience", "Experience", "المسيرة"], ["work", "Work", "الأعمال"],
    ["knowledge", "Knowledge", "المعرفة"], ["contact", "Contact", "التواصل"]
  ];
  const headlines = {
    a: ["Cybersecurity leadership for regulated organizations", "قيادة الأمن السيبراني للمؤسسات الخاضعة للتنظيم"],
    b: ["From cybersecurity strategy to technical execution", "من استراتيجية الأمن السيبراني إلى التنفيذ التقني"],
    c: ["Cybersecurity practice, research and education", "الممارسة والبحث والتعليم في الأمن السيبراني"]
  };
  const section = (id, title, body) => `<section id="${id}" aria-labelledby="${id}-title" class="section"><h2 id="${id}-title">${text(title)}</h2>${body}</section>`;
  const card = (title, description, type = "") => `<article class="tile" data-category="${type}"><h3>${text(title)}</h3><p>${text(description)}</p></article>`;
  const filter = (label, options) => `<label class="filter">${text(label)} <select>${options.map(([value, caption]) =>
    `<option value="${value}">${text(caption)}</option>`).join("")}</select></label>`;
  function appearance() {
    root.dataset.theme = dark ? "dark" : "light";
    const button = document.querySelector("#theme");
    button.setAttribute("aria-pressed", String(dark));
    button.textContent = t("Dark mode", "الوضع الداكن");
  }
  function render() {
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    const ui = window.MAA_I18N[lang].ui;
    const domains = ui.serviceDomains;
    const advisory = ["strategy", "defense", "architecture", "exposure", "education"].map(key => domains[key]);
    const expertise = t(
      ["Governance and compliance", "Risk and security strategy", "Architecture and engineering", "Cyber defense and incident response", "Audit readiness and assurance", "Education and professional development"],
      ["الحوكمة والامتثال", "المخاطر والاستراتيجية الأمنية", "البنية والهندسة الأمنية", "الدفاع السيبراني والاستجابة للحوادث", "الجاهزية للتدقيق والضمان", "التعليم والتطوير المهني"]
    );
    const career = [
      ["2015–2018", t("System Administrator", "مسؤول الأنظمة")],
      ["2018–2023", t("Cybersecurity & GRC Engineer", "مهندس الأمن السيبراني والحوكمة والمخاطر والامتثال")],
      ["05/2023–04/2024", t("Supervisor", "مشرف")],
      [t("May 2024", "مايو 2024"), t("Cybersecurity & GRC Consultant", "استشاري الأمن السيبراني والحوكمة والمخاطر والامتثال")]
    ];
    const work = [
      [t("Payment security in banking", "أمن المدفوعات في القطاع المصرفي"), t("Supported PCI DSS control implementation and audit readiness in a regulated banking environment.", "دعم تنفيذ ضوابط PCI DSS والجاهزية للتدقيق في بيئة مصرفية خاضعة للتنظيم."), "banking"],
      [t("Enterprise security architecture", "البنية الأمنية للمؤسسات"), t("Reviewed security architecture and infrastructure controls for the Diriyah project.", "مراجعة البنية الأمنية وضوابط البنية التحتية لمشروع الدرعية."), "architecture"]
    ];
    const courses = [ui.visual.grcCourse, ui.visual.nistCourse];
    const labels = {
      courses: t("Courses", "الدورات"), research: t("Research", "البحوث"),
      articles: t("Articles", "المقالات"), videos: t("Videos", "الفيديوهات")
    };
    const all = t("All", "الكل");
    const role = t("Cybersecurity & GRC Consultant", "استشاري الأمن السيبراني والحوكمة والمخاطر والامتثال");
    const credentialNames = ["GIAC GCIH", "GIAC GCIA", "ISO/IEC 27001 Senior Lead Implementer", "ISO/IEC 27001 Lead Auditor"];
    app.innerHTML = `
      <a class="skip" href="#main">${t("Skip to content", "انتقل إلى المحتوى")}</a>
      <header class="mast"><div class="frame mast-inner">
        <a href="#home" class="brand">MA GUARD</a>
        <nav aria-label="${t("Main navigation", "التنقل الرئيسي")}">${formats.map(([id, en, ar]) => `<a href="#${id}">${t(en, ar)}</a>`).join("")}</nav>
        <div class="controls"><button type="button" id="language" lang="${t("ar", "en")}">${t("العربية", "English")}</button><button type="button" id="theme"></button></div>
      </div></header>
      <main id="main" tabindex="-1" class="frame">
        <section id="home" class="hero" aria-labelledby="hero-title">
          <div class="hero-copy"><p class="eyebrow">${text(role)}</p><h1 id="hero-title">${text(ui.hero.name)}</h1>
          <p class="positioning">${text(t(...headlines[concept]))}</p>
          <div class="actions"><a class="action" href="#work">${t("Explore my work", "استعرض أعمالي")}</a>
          <a href="${booking}">${t("Request a consultation", "اطلب استشارة")}</a><a href="${cv}" download>${t("Download CV", "تحميل السيرة الذاتية")}</a></div></div>
          <figure class="portrait"><img src="../../img/about/ma-photo-448.webp" srcset="../../img/about/ma-photo-448.webp 448w, ../../img/about/ma-photo-672.webp 672w" sizes="(max-width: 680px) 85vw, 420px" width="448" height="597" alt="${text(ui.hero.name)}" fetchpriority="high"></figure>
        </section>
        <ul class="proof" aria-label="${t("Professional focus", "محاور الخبرة المهنية")}"><li>${t("Banking cybersecurity", "الأمن السيبراني المصرفي")}</li><li>${t("Cybersecurity assurance", "ضمان الأمن السيبراني")}</li><li>${t("Course authorship and research", "تأليف الدورات والبحث العلمي")}</li></ul>
        <div class="sections">
          ${section("about", t("About me", "نبذة عني"), `<p class="measure">${text(ui.aboutMe.body)}</p>`)}
          ${section("expertise", t("Areas of expertise", "مجالات الخبرة"), `<div class="tiles">${expertise.map((title, i) =>
            card(title, [domains.strategy[2], domains.strategy[2].slice(0, 2), domains.architecture[2], domains.defense[2], domains.exposure[2], domains.education[2]][i].join(" · "))).join("")}</div>`)}
          ${section("experience", t("Career journey", "المسيرة المهنية"), `<ol class="timeline">${career.map(([date, title], i) =>
            `<li><bdi>${date}</bdi><div><h3>${text(title)}</h3><p>${i === 3 ? "Versatile Solutions" : t("National Bank of Egypt", "البنك الأهلي المصري")}</p></div></li>`).join("")}</ol>
            <p class="draft-note">${t("Banking role boundaries follow the owner’s working dates and await CV reconciliation.", "تواريخ الأدوار المصرفية مبدئية وبانتظار مطابقتها مع السيرة الذاتية.")}</p>`)}
          ${section("work", t("Selected engagements", "أعمال مختارة"), `<div class="filterable">${filter(t("Filter engagements", "تصفية الأعمال"), [["all", all], ["banking", t("Banking", "المصارف")], ["architecture", t("Architecture", "البنية الأمنية")]])}
            <div class="tiles">${work.map(([title, body, type]) => `<article class="tile" data-category="${type}"><h3>${text(title)}</h3><details><summary>${t("Read engagement scope", "اقرأ نطاق العمل")}</summary><p>${text(body)}</p></details></article>`).join("")}</div></div>`)}
          ${section("credentials", t("Professional credentials", "الشهادات المهنية"), `<div class="tiles">${credentialNames.map(title => card(title, title.startsWith("GIAC") ? "GIAC" : "PECB")).join("")}</div>`)}
          ${section("highlights", t("Professional and academic highlights", "أبرز المحطات المهنية والأكاديمية"), `<div class="tiles">${card(t("ControlCase Conference · 2022", "مؤتمر ControlCase · 2022"), t("Represented the National Bank of Egypt in professional discussions on data security and compliance.", "تمثيل البنك الأهلي المصري في نقاشات مهنية حول أمن البيانات والامتثال."))}${card("ICaTAS · 2019", ui.executive.researchDescription)}</div>`)}
          ${section("knowledge", t("Knowledge and publications", "المعرفة والمنشورات"), `<div class="filterable">${filter(t("Filter knowledge", "تصفية المعرفة"), [["all", all], ...Object.entries(labels)])}
            <div class="tiles">${courses.map(title => card(title, t("EC-Council course authorship", "تأليف دورات EC-Council"), "courses")).join("")}
            ${card(ui.executive.researchTitle, ui.executive.researchDescription, "research")}</div>
            <p class="empty" role="status" hidden>${t("No verified items are listed for this category in the preview.", "لا توجد مواد موثقة معروضة ضمن هذه الفئة في المعاينة.")}</p></div>`)}
          ${section("innovation", t("Cybersecurity innovation", "الابتكار في الأمن السيبراني"), card("HISN CS", t("Independent cybersecurity project in development.", "مشروع مستقل في الأمن السيبراني قيد التطوير.")))}
          ${section("advisory", t("Advisory services", "الخدمات الاستشارية"), `<div class="tiles">${advisory.map(([name, description]) => card(name, description)).join("")}</div>`)}
          ${section("contact", t("Get in touch", "تواصل معي"), `<p>${t("Consultation requests open an email draft.", "يفتح طلب الاستشارة مسودة بريد إلكتروني.")}</p><div class="actions">
            <a class="action" href="${booking}">${t("Request a consultation", "اطلب استشارة")}</a><a href="${email}">${t("Email", "البريد الإلكتروني")}</a><a href="${linkedin}">LinkedIn</a><a href="${upwork}">Upwork</a></div>`)}
        </div>
      </main>
      <footer class="frame"><a href="../">${t("Back to design lab", "العودة إلى مختبر التصاميم")}</a><p>© ${new Date().getFullYear()} MA GUARD · ${t("Design preview", "معاينة التصميم")}</p></footer>`;
    appearance();
  }
  app.addEventListener("click", event => {
    if (event.target.id === "theme") {
      dark = !dark;
      storage.set("theme", dark ? "dark" : "light");
      appearance();
    } else if (event.target.id === "language") {
      lang = t("ar", "en");
      storage.set("language", lang);
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
      const y = scrollY;
      render();
      document.querySelector("#language").focus({ preventScroll: true });
      scrollTo(0, y);
    }
  });
  app.addEventListener("change", event => {
    if (event.target.tagName !== "SELECT") return;
    const group = event.target.closest(".filterable");
    const selected = event.target.value;
    const cards = [...group.querySelectorAll("[data-category]")];
    for (const item of cards) item.hidden = selected !== "all" && item.dataset.category !== selected;
    const empty = group.querySelector(".empty");
    if (empty) empty.hidden = cards.some(item => !item.hidden);
  });
  render();
})();
