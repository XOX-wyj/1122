/* ============================================================
   甜屿 Pâtisserie · 法式甜品工坊
   交互脚本 script.js（纯原生 JS，无框架）
   包含：移动端菜单 / 滚动揭示 / Toast / 预订按钮 / 表单校验
   ============================================================ */

(function () {
  // ---------- 移动端菜单 ----------
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');

  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  // ---------- 滚动揭示（IntersectionObserver） ----------
  var revealEls = document.querySelectorAll('.reveal:not(.in)');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // ---------- Toast 提示 ----------
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3000);
  }

  // ---------- 甜点预订按钮 ----------
  document.querySelectorAll('.work-order').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showToast('已为你记下「' + btn.getAttribute('data-name') + '」，到店报名字即可');
    });
  });

  // ---------- 预约表单 ----------
  var form = document.getElementById('bookForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('name').value.trim();
    var phone = document.getElementById('phone').value.trim();
    if (!name || !phone) {
      showToast('请留下称呼和手机号，方便我们回复你');
      return;
    }
    showToast('已收到预约，我们会在 1 小时内联系你');
    form.reset();
  });
})();
