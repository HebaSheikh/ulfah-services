/* أُلفة — سكربت الموقع (بدون مكتبات) */
(function () {
  'use strict';


  /* شريط تقدم التمرير */
  var bar = document.getElementById('scroll-progress');
  if (bar) {
    var upd = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    upd(); window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd);
  }

  /* حالة تحميل الصور */
  document.querySelectorAll('.media img').forEach(function (im) {
    var wrap = im.closest('.media');
    var done = function () { im.classList.add('loaded'); if (wrap) wrap.classList.add('loaded'); };
    if (im.complete && im.naturalWidth) { done(); } else { im.addEventListener('load', done); im.addEventListener('error', done); }
  });

  /* قائمة الموبايل */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ظل الهيدر عند التمرير */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('stuck', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* رسالة صغيرة أسفل الشاشة */
  var toast = document.getElementById('toast');
  var timer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 4500);
  }

  /* أزرار واتساب: الموقع عيّنة، فالرقم غير حقيقي */
  document.querySelectorAll('[data-demo-wa]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      showToast('موقع تجريبي: في الموقع الحقيقي يفتح هذا الزر محادثة واتساب مع رقم النشاط.');
    });
  });

  /* ظهور تدريجي للأقسام */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    items.forEach(function (item) { io.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add('in'); });
  }

  /* نموذج طلب الزيارة */
  var form = document.getElementById('booking-form');
  if (!form) return;

  var preview = document.getElementById('preview');
  var refEl = document.getElementById('ref-code');
  var copyBtn = document.getElementById('copy-btn');
  var fields = {
    name: form.querySelector('#f-name'),
    phone: form.querySelector('#f-phone'),
    area: form.querySelector('#f-area'),
    service: form.querySelector('#f-service'),
    when: form.querySelector('#f-when'),
    notes: form.querySelector('#f-notes')
  };

  function setError(el, message) {
    var wrap = el.closest('.field');
    if (!wrap) return;
    var msg = wrap.querySelector('.error-msg');
    wrap.classList.toggle('invalid', Boolean(message));
    if (msg) msg.textContent = message || '';
    el.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  /* إخفاء الخطأ بمجرد التصحيح */
  Object.keys(fields).forEach(function (key) {
    var el = fields[key];
    if (!el) return;
    el.addEventListener('input', function () { setError(el, ''); });
    el.addEventListener('change', function () { setError(el, ''); });
  });

  function reference() {
    var n = Math.floor(1000 + Math.random() * 9000);
    return 'أُل-٢٠٢٦-' + String(n).replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[Number(d)];
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;

    if (fields.name.value.trim().length < 3) { setError(fields.name, 'اكتب الاسم بالكامل'); ok = false; }
    var digits = fields.phone.value.replace(/[^0-9]/g, '');
    if (digits.length < 9) { setError(fields.phone, 'رقم الجوال غير مكتمل'); ok = false; }
    if (!fields.area.value) { setError(fields.area, 'اختر الحي'); ok = false; }
    if (!fields.service.value) { setError(fields.service, 'اختر الخدمة'); ok = false; }
    if (!fields.when.value) { setError(fields.when, 'اختر الوقت المناسب'); ok = false; }

    if (!ok) {
      var firstBad = form.querySelector('.field.invalid input, .field.invalid select');
      if (firstBad) firstBad.focus();
      showToast('فيه حقل ناقص أو غير صحيح. راجع الحقول المعلّمة.');
      return;
    }

    var rows = [
      ['الاسم', fields.name.value.trim()],
      ['رقم الجوال', fields.phone.value.trim()],
      ['الحي', fields.area.value],
      ['الخدمة', fields.service.value],
      ['الوقت المناسب', fields.when.value],
      ['وصف المشكلة', fields.notes.value.trim() || 'لم يُكتب']
    ];

    var dl = preview.querySelector('dl');
    dl.innerHTML = '';
    rows.forEach(function (row) {
      var dt = document.createElement('dt');
      var dd = document.createElement('dd');
      dt.textContent = row[0];
      dd.textContent = row[1];
      dl.appendChild(dt);
      dl.appendChild(dd);
    });

    if (refEl) refEl.textContent = reference();
    preview.classList.add('show');
    preview.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('تم تجهيز الطلب. هذا نموذج تجريبي، فلم تُرسل البيانات إلى أي جهة.');
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var lines = [];
      preview.querySelectorAll('dt').forEach(function (dt, i) {
        var dd = preview.querySelectorAll('dd')[i];
        lines.push(dt.textContent + ': ' + dd.textContent);
      });
      var text = 'طلب زيارة — أُلفة (نموذج تجريبي)\n' + lines.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast('تم نسخ ملخص الطلب.');
        }, function () {
          showToast('المتصفح منع النسخ. يمكنك تحديد النص ونسخه يدويًا.');
        });
      } else {
        showToast('المتصفح لا يدعم النسخ التلقائي.');
      }
    });
  }
})();
