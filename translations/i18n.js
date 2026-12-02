/*
  MAA I18N - loader / singleton.
  Load AFTER the language catalogs (translations/en.js, translations/ar.js, ...)
  and BEFORE app.js.

  API:
    I18n.get("ui.nav.home", { ... })   dotted-path lookup + {placeholder} interpolation
    I18n.pick("services:pci:title")    store-pointer lookup (section:id:path) for
                                       object maps (services) and id-keyed arrays
                                       (caseStudies, certifications)
    I18n.init()                        apply saved (or default) language on load
    I18n.setLanguage(code, opts)       switch language, set <html dir/lang>,
                                       re-apply static text, emit "change"
    I18n.applyStatic()                 translate [data-i18n] elements
    I18n.onChange(fn)                  subscribe to language-change events

  Persistence: localStorage key "maa-lang" ("en" | "ar"). The legacy "rtl"
  flag is migrated to "ar" automatically.
*/
(function () {
  "use strict";

  var STORAGE_KEY = "maa-lang";
  var DEFAULT_LANG = "en";
  var listeners = [];

  function resolvePath(obj, path) {
    if (obj == null) return undefined;
    var parts = String(path).split(".");
    var val = obj;
    for (var i = 0; i < parts.length; i++) {
      if (val == null) return undefined;
      val = val[parts[i]];
    }
    return val;
  }

  function interp(str, data) {
    if (typeof str !== "string" || !data) return str;
    return str.replace(/\{(\w+)\}/g, function (m, name) {
      return data[name] != null ? data[name] : m;
    });
  }

  var I18n = {
    catalog: window.MAA_I18N || {},
    currentLang: DEFAULT_LANG,
    STORAGE_KEY: STORAGE_KEY,

    get: function (key, data) {
      var val = resolvePath(this.catalog[this.currentLang], key);
      if (val == null) val = resolvePath(this.catalog[DEFAULT_LANG], key);
      if (typeof val === "string" && data) val = interp(val, data);
      return val;
    },

    pick: function (key, data) {
      var cat = this.catalog[this.currentLang];
      if (!cat) return undefined;
      var parts = String(key).split(":");
      if (parts.length < 2) return undefined;
      var section = parts[0];
      var id = parts[1];
      var sub = parts.slice(2).join(".");
      var val = cat[section];
      // Some id-keyed stores live under the ui branch (e.g. ui.gallery);
      // resolve those too so the store is readable wherever it sits.
      if (val == null && cat.ui != null) val = cat.ui[section];
      if (val == null) return undefined;
      if (Array.isArray(val)) {
        var found = null;
        for (var i = 0; i < val.length; i++) {
          if (val[i] && val[i].id === id) {
            found = val[i];
            break;
          }
        }
        val = found;
      } else {
        val = val[id];
      }
      if (val == null) return undefined;
      if (sub) val = resolvePath(val, sub);
      if (typeof val === "string" && data) val = interp(val, data);
      return val;
    },

    setLanguage: function (code, opts) {
      opts = opts || {};
      var cat = this.catalog[code];
      if (!cat) return false;
      this.currentLang = code;

      var dir = (cat.meta && cat.meta.dir) || "ltr";
      var root = document.documentElement;
      if (root) {
        root.setAttribute("dir", dir);
        root.setAttribute("lang", code);
      }
      var body = document.body;
      if (body) body.classList.toggle("rtl-mode", dir === "rtl");

      if (opts.persist !== false) {
        try { localStorage.setItem(STORAGE_KEY, code); } catch (e) { /* noop */ }
      }

      this.applyDocument();
      this.applyStatic();
      this.updateLangButton();

      for (var i = 0; i < listeners.length; i++) {
        try { listeners[i](code); } catch (e) { /* noop */ }
      }
      return true;
    },

    applyDocument: function () {
      try {
        var cat = this.catalog[this.currentLang];
        if (!cat || !cat.ui) return;
        if (cat.ui.documentTitle) document.title = cat.ui.documentTitle;
        var meta = document.querySelector('meta[name="description"]');
        if (meta && cat.ui.metaDescription) meta.setAttribute("content", cat.ui.metaDescription);
        var ogLocale = document.querySelector('meta[property="og:locale"]');
        if (ogLocale) ogLocale.setAttribute("content", this.currentLang === "ar" ? "ar_SA" : "en_US");
        var setContent = function (selector, value) {
          var el = document.querySelector(selector);
          if (el && value) el.setAttribute("content", value);
        };
        setContent('meta[property="og:title"]', cat.ui.ogTitle);
        setContent('meta[property="og:description"]', cat.ui.ogDescription);
        setContent('meta[name="twitter:title"]', cat.ui.ogTitle);
        setContent('meta[name="twitter:description"]', cat.ui.ogDescription);
      } catch (e) { /* noop */ }
    },

    applyStatic: function () {
      try {
        var nodes = document.querySelectorAll("[data-i18n]");
        var i;
        for (i = 0; i < nodes.length; i++) {
          var el = nodes[i];
          var key = el.getAttribute("data-i18n");
          if (!key) continue;
          var text = this.get(key);
          if (text != null && el.textContent !== text) el.textContent = text;
        }

        var attrMaps = [
          ["data-i18n-placeholder", "placeholder"],
          ["data-i18n-title", "title"],
          ["data-i18n-aria-label", "aria-label"],
          ["data-i18n-alt", "alt"]
        ];
        for (var a = 0; a < attrMaps.length; a++) {
          var attr = attrMaps[a][0];
          var dest = attrMaps[a][1];
          var els = document.querySelectorAll("[" + attr + "]");
          for (i = 0; i < els.length; i++) {
            var k2 = els[i].getAttribute(attr);
            if (!k2) continue;
            var t2 = this.get(k2);
            if (t2 != null && els[i].getAttribute(dest) !== t2) els[i].setAttribute(dest, t2);
          }
        }
      } catch (e) { /* noop */ }
    },

    updateLangButton: function () {
      var btn = document.getElementById("lang-toggle-btn");
      if (!btn) return;
      var cat = this.catalog[this.currentLang];
      var meta = cat && cat.meta;
      btn.textContent = this.currentLang === "ar" ? "EN" : "\u0639\u0631\u0628\u064A";
      if (meta) {
        if (meta.buttonTitle) {
          btn.setAttribute("title", meta.buttonTitle);
          btn.setAttribute("aria-label", btn.textContent + " — " + meta.buttonTitle);
        }
      }
    },

    onChange: function (fn) {
      if (typeof fn === "function") listeners.push(fn);
      return fn;
    },

    init: function () {
      var saved = null;
      try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* noop */ }
      if (saved === "rtl") saved = "ar"; // migrate legacy RTL flag
      // Honor explicit ?lang=en|ar (used by hreflang alternates).
      var qs = null;
      try { qs = new URLSearchParams(window.location.search).get("lang"); } catch (e) { /* noop */ }
      if (qs && this.catalog[qs]) saved = qs;
      var code = this.catalog[saved] ? saved : DEFAULT_LANG;
      this.setLanguage(code, { persist: false });
    }
  };

  window.I18n = I18n;
  if (document.documentElement.classList.contains("awaiting-arabic")) {
    I18n.init();
    document.documentElement.classList.remove("awaiting-arabic");
  }
})();
