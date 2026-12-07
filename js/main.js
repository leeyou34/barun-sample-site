/* 노무법인 바른컨설팅 — 공통 스크립트 (업무 261206-02)
   ① 좁은 화면 메뉴 토글(앵커 클릭 시 닫기) ② 시연용 상담 신청서 검증(전송하지 않음) */
(function () {
  var btn = document.querySelector('.menu');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // 앵커 이동 후 메뉴가 열린 채 남아 내용을 덮지 않도록 닫는다
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // v4 헤더: <details> 메뉴도 링크를 고르면 닫는다
  var details = document.querySelector('.v4-menu');
  if (details) {
    details.addEventListener('click', function (e) {
      if (e.target.closest('a')) details.removeAttribute('open');
    });
    document.addEventListener('click', function (e) {
      if (details.hasAttribute('open') && !details.contains(e.target)) {
        details.removeAttribute('open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && details.hasAttribute('open')) {
        details.removeAttribute('open');
        var sm = details.querySelector('summary');
        if (sm) sm.focus();
      }
    });
  }

  var form = document.getElementById('demoform');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    var contact = form.querySelector('[name=contact]');
    var agree = form.querySelector('[name=agree]');
    var ec = document.getElementById('e-contact');
    var ea = document.getElementById('e-agree');
    if (ec) ec.textContent = '';
    if (ea) ea.textContent = '';
    if (!contact || !contact.value.trim()) {
      if (ec) ec.textContent = form.dataset.m1;
      ok = false;
    }
    if (!agree || !agree.checked) {
      if (ea) ea.textContent = form.dataset.m2;
      ok = false;
    }
    var msg = document.getElementById('formmsg');
    if (!msg) return;
    if (ok) {
      msg.hidden = false;
      msg.focus();
    } else {
      msg.hidden = true;
    }
  });
})();
