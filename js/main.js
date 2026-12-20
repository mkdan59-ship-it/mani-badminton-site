(function () {
  // INTERNATIONAL BANK DETAILS: fill these in (shown on every course under "Pay by bank transfer")
  var BANK = {
    accountName: 'ACCOUNT_NAME_HERE',
    bankName: 'Karur Vysya Bank',
    accountNumber: '1240155000231765',
    swift: 'SWIFT_CODE_HERE',
    branch: 'Karaikal',
    ifsc: 'KVBL0001240'
  };
  document.querySelectorAll('[data-bank]').forEach(function (el) {
    el.textContent = BANK[el.dataset.bank];
  });
  // Keep the bank-transfer option hidden until the name and SWIFT code are filled in
  if (/_HERE/.test(BANK.accountName + BANK.swift)) {
    document.querySelectorAll('.intl').forEach(function (el) { el.hidden = true; });
  }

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
