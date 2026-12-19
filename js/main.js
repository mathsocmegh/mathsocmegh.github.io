document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var page = location.pathname.split('/').pop().replace('.html', '') || 'index';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var target = a.getAttribute('href').replace('.html', '');
    if (target === page) a.classList.add('active');
  });


  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('.filter-bar').forEach(function (bar) {
    var area = document.querySelector(bar.getAttribute('data-target'));
    if (!area) return;
    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      bar.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      area.querySelectorAll('[data-category]').forEach(function (item) {
        item.style.display = (f === 'all' || item.getAttribute('data-category') === f) ? '' : 'none';
      });
    });
  });

  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  if (items.length) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<button class="lb-close" aria-label="Close">&times;</button>' +
      '<button class="lb-prev" aria-label="Previous">&#10094;</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lb-next" aria-label="Next">&#10095;</button>';
    document.body.appendChild(box);
    var big = box.querySelector('img');
    var cap = box.querySelector('figcaption');
    var current = 0;

    var visible = function () {
      return items.filter(function (i) { return i.style.display !== 'none'; });
    };
    var show = function (index) {
      var list = visible();
      if (!list.length) return;
      current = (index + list.length) % list.length;
      var img = list[current].querySelector('img');
      big.src = img.getAttribute('data-full') || img.src;
      big.alt = img.alt;
      cap.textContent = img.alt;
    };
    var close = function () {
      box.classList.remove('open');
      document.body.style.overflow = '';
    };

    items.forEach(function (item) {
      item.addEventListener('click', function () {
        show(visible().indexOf(item));
        box.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  }
});