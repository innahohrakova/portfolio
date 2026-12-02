/* Просмотр документа: клик по картинке открывает её крупно с подписью.
   Только локальный файл, без библиотек. */
(function () {
  'use strict';

  var overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.hidden = true;
  overlay.innerHTML =
    '<div class="lightbox-inner">' +
      '<button class="lightbox-close" type="button" aria-label="Закрыть">×</button>' +
      '<img class="lightbox-img" alt="">' +
      '<img class="lightbox-extra" alt="Второй документ" hidden>' +
      '<div class="lightbox-caption">' +
        '<p class="lightbox-year"></p>' +
        '<h3 class="lightbox-title"></h3>' +
        '<p class="lightbox-note"></p>' +
      '</div>' +
    '</div>';
  document.body.appendChild(overlay);

  var img = overlay.querySelector('.lightbox-img');
  var extra = overlay.querySelector('.lightbox-extra');
  var year = overlay.querySelector('.lightbox-year');
  var title = overlay.querySelector('.lightbox-title');
  var note = overlay.querySelector('.lightbox-note');
  var lastFocus = null;

  function open(card) {
    var source = card.querySelector('img');
    if (!source) return;
    lastFocus = document.activeElement;
    img.src = source.getAttribute('src');
    img.alt = source.getAttribute('alt') || '';
    var second = card.getAttribute('data-extra');
    if (second) {
      extra.src = second;
      extra.hidden = false;
    } else {
      extra.hidden = true;
      extra.removeAttribute('src');
    }
    var y = card.getAttribute('data-year') || '';
    year.textContent = y ? y : '';
    title.textContent = card.getAttribute('data-title') || '';
    note.textContent = card.getAttribute('data-note') || '';
    overlay.hidden = false;
    document.documentElement.classList.add('lightbox-open');
    overlay.querySelector('.lightbox-close').focus();
  }

  function close() {
    overlay.hidden = true;
    img.removeAttribute('src');
    document.documentElement.classList.remove('lightbox-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', function (event) {
    var image = event.target.closest('.doc img');
    if (image) {
      var card = image.closest('.doc');
      if (card) { event.preventDefault(); open(card); }
      return;
    }
    if (event.target === overlay || event.target.closest('.lightbox-close')) close();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !overlay.hidden) close();
  });
})();
