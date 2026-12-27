(function () {
  var STORAGE_KEY = 'site-lang';
  var WINDOW_NAME_PREFIX = 'site-lang:';
  var WINDOW_NAME_PATTERN = /(?:^|\s)site-lang:(zh|en)(?=\s|$)/;
  var root = document.documentElement;
  var pageLang = (root.lang || 'zh').toLowerCase().indexOf('en') === 0 ? 'en' : 'zh';
  var alternateUrl = root.dataset ? root.dataset.alternateUrl : root.getAttribute('data-alternate-url');

  function readWindowNamePreference() {
    try {
      var match = String(window.name || '').match(WINDOW_NAME_PATTERN);
      return match ? match[1] : null;
    } catch (error) {
      return null;
    }
  }

  function saveWindowNamePreference(lang) {
    try {
      var cleaned = String(window.name || '').replace(WINDOW_NAME_PATTERN, '').trim();
      window.name = cleaned ? cleaned + ' ' + WINDOW_NAME_PREFIX + lang : WINDOW_NAME_PREFIX + lang;
    } catch (error) {
      // Navigation still proceeds when window.name cannot be written.
    }
  }

  function readPreference() {
    var stores = ['localStorage', 'sessionStorage'];
    for (var i = 0; i < stores.length; i++) {
      try {
        var value = window[stores[i]].getItem(STORAGE_KEY);
        if (value === 'zh' || value === 'en') return value;
      } catch (error) {
        // Ignore unavailable browser storage.
      }
    }
    return readWindowNamePreference();
  }

  function savePreference(lang) {
    if (lang !== 'zh' && lang !== 'en') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
      try {
        window.sessionStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        // Ignore sessionStorage cleanup failure.
      }
      return;
    } catch (error) {
      // Fall back to sessionStorage when localStorage is unavailable.
    }
    try {
      window.sessionStorage.setItem(STORAGE_KEY, lang);
      return;
    } catch (error) {
      // Fall back to window.name when web storage is unavailable.
    }
    saveWindowNamePreference(lang);
  }

  function detectBrowserLang() {
    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || ''];
    for (var i = 0; i < list.length; i++) {
      var raw = String(list[i] || '').trim().toLowerCase();
      if (!raw) continue;
      if (raw === 'zh' || raw.indexOf('zh-') === 0 || raw.indexOf('zh_') === 0) {
        return 'zh';
      }
      return 'en';
    }
    return 'zh';
  }

  var targetLang = readPreference() || detectBrowserLang();
  if (alternateUrl && targetLang !== pageLang) {
    window.location.replace(alternateUrl + window.location.search + window.location.hash);
    return;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var links = document.querySelectorAll('[data-lang-toggle]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
          return;
        }
        var link = event.currentTarget;
        var nextLang = link.dataset ? link.dataset.targetLang : link.getAttribute('data-target-lang');
        savePreference(nextLang);
        if (alternateUrl && (window.location.search || window.location.hash)) {
          event.preventDefault();
          window.location.assign(link.getAttribute('href') + window.location.search + window.location.hash);
        }
      });
    }
  });
})();