(function () {
  // The address is assembled here so it is not written out in the page HTML.
  var MAIL = ['mkdanbdmntn1', 'gmail.com'].join('@');
  function mailto(subject, body) {
    return 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  document.querySelectorAll('.pay-mail').forEach(function (a) {
    var card = a.closest('.card');
    var name = card ? card.querySelector('h3').textContent : 'Course';
    a.href = mailto('Payment for ' + name,
      'Hi M K Dan,\n\nI have paid. Payment screenshot attached.\n\nName:\nCourse: ' + name + '\n');
  });
  document.querySelectorAll('.footer-mail').forEach(function (a) {
    a.href = mailto('Hello from your website', 'Hi M K Dan,\n\n');
  });

  // International payments (USA, Canada, UAE): the student picks a country and emails us to
  // request bank details. No bank details are stored on the site.
  // Approximate rates per 1 USD; update now and then (AED is fixed to the dollar).
  var RATES = {
    USA: { code: 'USD', perUsd: 1 },
    Canada: { code: 'CAD', perUsd: 1.44 },
    UAE: { code: 'AED', perUsd: 3.6725 }
  };
  document.querySelectorAll('.intl').forEach(function (box) {
    var select = box.querySelector('.intl__country');
    var amount = box.querySelector('.intl__amount');
    var mail = box.querySelector('.intl__mail');
    select.addEventListener('change', function () {
      var rate = RATES[select.value];
      if (!rate) {
        amount.textContent = '';
        mail.setAttribute('aria-disabled', 'true');
        mail.setAttribute('href', '#');
        return;
      }
      var usd = parseFloat(box.dataset.usd);
      var local = Math.ceil(usd * rate.perUsd * 2) / 2;
      var text = rate.code + ' ' + local.toFixed(2) + (rate.code === 'USD' ? '' : ' (approx., $' + usd.toFixed(2) + ' USD)');
      amount.textContent = 'Amount: ' + text;
      mail.setAttribute('href', mailto('Bank details request: ' + box.dataset.course + ' (' + select.value + ')',
        'Hi,\n\nI would like to buy: ' + box.dataset.course + '\nCountry: ' + select.value +
        '\nAmount: ' + text + '\n\nPlease send me the bank details.\n\nName:\n'));
      mail.setAttribute('aria-disabled', 'false');
    });
  });

  // Mobile menu
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  function setMenu(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', function () {
    setMenu(!links.classList.contains('open'));
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });

  // Nav shadow on scroll
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Copy UPI ID
  document.querySelectorAll('.upi__copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(btn.dataset.upi).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 2000);
      });
    });
  });

  // Payment confirmation message
  document.querySelectorAll('.upi__paid').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.nextElementSibling.hidden = false;
      btn.hidden = true;
    });
  });

  // Scroll reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { el.classList.add('will-reveal'); io.observe(el); });
  }
})();
