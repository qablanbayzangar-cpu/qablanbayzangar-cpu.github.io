(function () {
  var root = document.documentElement;
  var langBtn = document.getElementById('lang');
  var themeBtn = document.getElementById('theme');
  var nodes = document.querySelectorAll('[data-en]');

  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  // русский текст берём из самой страницы, английский из data-en
  nodes.forEach(function (el) { el._ru = el.innerHTML; });

  function setLang(lang) {
    var en = lang === 'en';
    root.lang = lang;
    nodes.forEach(function (el) { el.innerHTML = en ? el.dataset.en : el._ru; });
    langBtn.textContent = en ? 'RU' : 'EN';
    langBtn.setAttribute('aria-label', en ? 'Переключить на русский' : 'Switch to English');
    labelTheme();
  }
  function labelTheme() {
    var dark = root.dataset.theme === 'dark';
    var en = root.lang === 'en';
    themeBtn.setAttribute('aria-label', dark ? (en ? 'Light theme' : 'Светлая тема') : (en ? 'Dark theme' : 'Тёмная тема'));
  }

  langBtn.addEventListener('click', function () {
    var next = root.lang === 'en' ? 'ru' : 'en';
    setLang(next); save('primery-lang', next);
  });
  themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next; labelTheme(); save('primery-theme', next);
  });

  setLang(root.lang === 'en' ? 'en' : 'ru');
})();
