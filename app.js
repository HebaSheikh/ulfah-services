(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // demo WhatsApp buttons: never leave the page, explain what the real button does
  var toast = document.getElementById('toast');
  var timer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 4200);
  }
  document.querySelectorAll('[data-demo-wa]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      showToast('موقع تجريبي: في الموقع الحقيقي يفتح هذا الزر محادثة واتساب مع رقم النشاط.');
    });
  });

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (item) { io.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add('in'); });
  }

  // booking form: validate, then show what would be sent
  var form = document.getElementById('booking-form');
  if (form) {
    var preview = document.getElementById('preview');
    var fields = {
      name: { el: form.querySelector('#f-name'), label: 'الاسم' },
      phone: { el: form.querySelector('#f-phone'), label: 'رقم الجوال' },
      area: { el: form.querySelector('#f-area'), label: 'الحي' },
      service: { el: form.querySelector('#f-service'), label: 'الخدمة' },
      when: { el: form.querySelector('#f-when'), label: 'الوقت المناسب' },
      notes: { el: form.querySelector('#f-notes'), label: 'ملاحظات' }
    };

    function setError(key, message) {
      var wrap = fields[key].el.closest('.field');
      var msg = wrap.querySelector('.error-msg');
      wrap.classList.toggle('invalid', Boolean(message));
      if (msg) msg.textContent = message || '';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      if (!fields.name.el.value.trim() || fields.name.el.value.trim().length < 3) {
        setError('name', 'اكتب الاسم بالكامل'); ok = false;
      } else setError('name', '');
      var digits = fields.phone.el.value.replace(/[^0-9]/g, '');
      if (digits.length < 9) { setError('phone', 'رقم الجوال غير مكتمل'); ok = false; } else setError('phone', '');
      if (!fields.area.el.value) { setError('area', 'اختر الحي'); ok = false; } else setError('area', '');
      if (!fields.service.el.value) { setError('service', 'اختر الخدمة'); ok = false; } else setError('service', '');
      if (!fields.when.el.value) { setError('when', 'اختر الوقت المناسب'); ok = false; } else setError('when', '');

      if (!ok) {
        var firstBad = form.querySelector('.field.invalid input, .field.invalid select');
        if (firstBad) firstBad.focus();
        return;
      }

      var rows = [
        ['الاسم', fields.name.el.value.trim()],
        ['رقم الجوال', fields.phone.el.value.trim()],
        ['الحي', fields.area.el.value],
        ['الخدمة', fields.service.el.value],
        ['الوقت المناسب', fields.when.el.value],
        ['ملاحظات', fields.notes.el.value.trim() || 'لا يوجد']
      ];
      preview.querySelector('dl').innerHTML = rows.map(function (row) {
        var dt = document.createElement('dt');
        var dd = document.createElement('dd');
        dt.textContent = row[0];
        dd.textContent = row[1];
        return '<dt>' + dt.innerHTML + '</dt><dd>' + dd.innerHTML + '</dd>';
      }).join('');
      preview.classList.add('show');
      preview.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('تم تجهيز الطلب. هذا نموذج تجريبي، فالبيانات لم تُرسل إلى أي جهة.');
    });
  }
})();
