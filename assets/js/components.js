(function () {
  const base = document.documentElement.dataset.base || '';

  const LOGO = `
    <img src="${base}assets/img/logo.svg" alt="Томиока Кос" style="height:40px;"
         onerror="this.onerror=null; this.outerHTML='<span style=&quot;font-family:Oswald,sans-serif;font-size:22px;font-weight:700;color:#87344E;&quot;>ТОМИОКА КОС</span>'">`;

  function navLinks(role) {
    let links = `<a href="index.html" class="nav-link">ГЛАВНАЯ</a>`;
    // КАТАЛОГ есть у всех, КРОМЕ продавца
    if (role !== 'seller') {
      links += `<a href="catalog.html" class="nav-link">КАТАЛОГ</a>`;
    }
    links += `<a href="${base}assets/documents/doc.docx" class="nav-link" download>ДОКУМЕНТЫ</a>`;

    if (role === 'admin') {
      links += `
        <a href="orders.html" class="nav-link">ЗАКАЗЫ</a>
        <a href="reviews.html" class="nav-link">ОТЗЫВЫ</a>
        <a href="categories.html" class="nav-link">КАТЕГОРИИ</a>
      `;
    }
    return links;
  }

  function iconLink(href, icon, extraClass = '', title = '') {
    return `<a href="${href}" class="${extraClass}" title="${title}"><i class="fas ${icon}"></i></a>`;
  }

  // Явная кнопка выхода с текстом
  const logoutBtn = (href) => `
    <a href="${href}" class="logout-icon-btn" title="Выйти"
       style="display:flex; align-items:center; gap:6px; color:#BE476C;
              font-family:Oswald,sans-serif; font-size:14px; text-decoration:none;">
      <i class="fas fa-sign-out-alt" style="font-size:20px;"></i>
      <span>Выйти</span>
    </a>`;

  function userMenu(role) {
    if (role === 'guest') {
      return `
        <div class="auth-buttons">
          <a href="login.html" class="btn btn-login">Войти</a>
          <a href="register.html" class="btn btn-register">Регистрация</a>
        </div>`;
    }

    if (role === 'user') {
      return `
        <div class="user-menu">
          ${iconLink('profile.html', 'fa-user', '', 'Профиль')}
          ${iconLink('favorites.html', 'fa-heart', '', 'Избранное')}
          <div class="cart-icon-wrapper" style="position:relative; display:inline-block;">
            <a href="cart.html" title="Корзина">
              <i class="fas fa-shopping-cart" style="font-size:22px; color:#87344E;"></i>
              <span class="cart-badge" id="cart-badge"
                    style="display:none; position:absolute; top:-8px; right:-10px;
                           background:#EC5F95; color:#fff; border-radius:10px;
                           font-size:11px; padding:1px 6px; font-weight:700;">0</span>
            </a>
          </div>
          ${logoutBtn(`${base}index.html`)}
        </div>`;
    }

    if (role === 'seller') {
      return `
        <div class="user-menu">
          <a href="index.html" title="Панель продавца" style="color:#87344E; font-size:22px;">
            <i class="fas fa-user-tie"></i>
          </a>
          ${logoutBtn(`${base}index.html`)}
        </div>`;
    }

    if (role === 'admin') {
      return `
        <div class="user-menu">
          <a href="index.html" title="Админ-панель" style="color:#87344E; font-size:22px;">
            <i class="fas fa-cog"></i>
          </a>
          ${logoutBtn(`${base}index.html`)}
        </div>`;
    }
    return '';
  }

  function dropdown(role) {
    let links = `<a href="index.html" class="dropdown-link">ГЛАВНАЯ</a>`;
    if (role !== 'seller') {
      links += `<a href="catalog.html" class="dropdown-link">КАТАЛОГ</a>`;
    }
    links += `<a href="${base}assets/documents/doc.docx" download class="dropdown-link">ДОКУМЕНТЫ</a>`;

    let extra = '';
    if (role === 'guest') {
      extra = `
        <div class="dropdown-buttons">
          <a href="login.html" class="btn btn-login">Войти</a>
          <a href="register.html" class="btn btn-register">Регистрация</a>
        </div>`;
    }
    if (role === 'user') {
      extra = `
        <div class="dropdown-user-menu">
          <a href="profile.html" class="dropdown-user-item"><i class="fas fa-user"></i><span>Профиль</span></a>
          <a href="favorites.html" class="dropdown-user-item"><i class="fas fa-heart"></i><span>Избранное</span></a>
          <a href="cart.html" class="dropdown-user-item"><i class="fas fa-shopping-cart"></i><span>Корзина</span></a>
          <a href="${base}index.html" class="dropdown-user-item"><i class="fas fa-sign-out-alt"></i><span>Выйти</span></a>
        </div>`;
    }
    if (role === 'seller' || role === 'admin') {
      extra = `
        <div class="dropdown-user-menu">
          <a href="index.html" class="dropdown-user-item"><i class="fas fa-user"></i><span>Панель</span></a>
          <a href="${base}index.html" class="dropdown-user-item"><i class="fas fa-sign-out-alt"></i><span>Выйти</span></a>
        </div>`;
    }
    return `<div class="dropdown-menu">${links}${extra}</div>`;
  }

  function renderHeader(role) {
    return `
      <section class="demo-section">
        <header class="site-header">
          <div class="site-header-container">
            <a href="index.html" style="text-decoration:none;">${LOGO}</a>
            <nav class="nav-menu">${navLinks(role)}</nav>
            ${userMenu(role)}
            <div class="burger-menu">
              <span class="burger-line"></span>
              <span class="burger-line"></span>
              <span class="burger-line"></span>
            </div>
            ${dropdown(role)}
          </div>
        </header>
      </section>`;
  }

  function renderFooter(role) {
    // Показываем ссылки "О компании" и "Доставка и оплата" только гостю и пользователю
    const showInfoLinks = (role === 'guest' || role === 'user');

    return `
      <section class="demo-section" style="border-bottom:none;">
        <footer class="footer">
          <div class="footer-container">
            <div class="footer-content">
              <div class="footer-brand">
                <div class="footer-logo">
                  <img src="${base}assets/img/logo2.svg" alt="Томиока Кос" style="height:40px;"
                       onerror="this.onerror=null; this.outerHTML='<span style=&quot;font-family:Oswald,sans-serif;font-size:22px;font-weight:700;color:#fff;&quot;>ТОМИОКА КОС</span>'">
                </div>
                <p class="footer-desc">Интернет-магазин качественных косплей костюмов и аксессуаров.</p>
                <div class="social-links">
                  <a href="https://web.telegram.org/" class="social-icon"><i class="fab fa-telegram"></i></a>
                  <a href="https://m.vk.com/" class="social-icon"><i class="fab fa-vk"></i></a>
                </div>
              </div>
              <div class="footer-links-container">
                <h3 class="footer-heading">Контакты</h3>
                <ul class="footer-links">
                  <li><a href="tel:84956464999" class="footer-link">8 (495) 646-49-99</a></li>
                  <li><a href="mailto:info@tomiokacos.com" class="footer-link">INFO@TOMIOKACOS.COM</a></li>
                </ul>
              </div>
              <div class="footer-links-container">
                <h3 class="footer-heading">Информация</h3>
                <ul class="footer-links">
                  ${showInfoLinks ? `
                    <li><a href="index.html#about" class="footer-link">О компании</a></li>
                    <li><a href="index.html#faq" class="footer-link">Доставка и оплата</a></li>
                  ` : ''}
                  <li><a href="${base}assets/documents/doc.docx" class="footer-link" download>Конфиденциальность</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <div class="copyright">© 2026 Томиока Кос. Все права защищены.</div>
            </div>
          </div>
        </footer>
      </section>`;
  }

  document.addEventListener('DOMContentLoaded', function () {
    const role = document.body.dataset.role || 'guest';
    const headerEl = document.querySelector('[data-header]');
    const footerEl = document.querySelector('[data-footer]');

    if (headerEl) headerEl.innerHTML = renderHeader(role);
    if (footerEl) footerEl.innerHTML = renderFooter(role);

    document.querySelectorAll('.burger-menu').forEach(burger => {
      burger.addEventListener('click', function () {
        const dd = this.parentElement.querySelector('.dropdown-menu');
        if (dd) dd.classList.toggle('active');
      });
    });

    document.querySelectorAll('.burger-menu').forEach(burger => {
      burger.addEventListener('click', function () {
        const dd = this.parentElement.querySelector('.dropdown-menu');
        if (dd) dd.classList.toggle('active');
      });
    });

    if (typeof Store !== 'undefined') Store.updateCartBadge();
  });
})();