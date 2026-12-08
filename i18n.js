// Language: ?lang=th|en wins, then the saved choice, then Thai.
(function () {
  var LANGS = ['th', 'en'];
  function setLang(lang) {
    if (LANGS.indexOf(lang) < 0) lang = 'th';
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
  }
  window.setLang = setLang;

  var fromUrl = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  // Set the attribute right away (script is in <head>) so the wrong language never flashes.
  document.documentElement.setAttribute('data-lang', fromUrl || saved || 'th');

  document.addEventListener('DOMContentLoaded', function () {
    setLang(fromUrl || saved || 'th');
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); });
    });
  });
})();
