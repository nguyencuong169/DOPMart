// Render synchronously so each page can attach its catalog or cart behavior.
(() => {
  const header = document.currentScript.parentElement;
  const page = header.dataset.page;
  const compact = ['cart', 'checkout', 'product', 'products'].includes(page);
  const logo = compact ? 'compact' : 'accented';
  const icon = name => `<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><use href="public/assets/products/ui-icons.svg#${name}"/></svg>`;
  const isFavorites = page === 'products' && location.hash === '#favorites';
  header.innerHTML = `<div class="store-bar">
    <button class="store-menu" type="button" aria-label="Mở danh mục" aria-controls="store-drawer" aria-expanded="false">${icon('menu')}</button>
    <a class="store-logo" href="index.html" aria-label="DOP Mart – Trang chủ">
      <svg class="desktop-wordmark" aria-hidden="true" viewBox="0 0 ${compact ? 257 : 315} 67"><use href="public/assets/products/dop-mart.svg#${logo}"/></svg>
      <svg class="mobile-wordmark" aria-hidden="true" viewBox="0 0 257 67"><use href="public/assets/products/dop-mart.svg#compact"/></svg>
    </a>
    <nav aria-label="Điều hướng chính">
      <a href="products.html" ${page === 'products' && !isFavorites ? 'aria-current="page"' : ''}>Sản phẩm</a><a href="products.html#categories">Danh mục</a>
      ${compact ? '' : '<a href="deals.html#combos">Combo</a>'}
      <a href="deals.html">Ưu đãi</a><a href="index.html#hero">Về DOP Mart</a>
    </nav>
    <form class="store-search" action="products.html" role="search" id="header-search">
      ${icon('search')}<input type="search" name="q" aria-label="Tìm sản phẩm" placeholder="Tìm sản phẩm, danh mục…">
    </form>
    <div class="store-actions">
      <button class="store-search-toggle" aria-controls="header-search" aria-expanded="false" aria-label="Tìm kiếm">${icon('search')}</button>
      <a id="favorites" href="products.html#favorites" aria-label="Yêu thích" ${isFavorites ? 'aria-current="page"' : ''}>${icon('heart')}</a>
      <a class="store-account" href="${['account','orders'].includes(page) ? 'account.html' : 'login.html'}" aria-label="Tài khoản">${icon('account')}</a>
      <a id="cart" href="cart.html" aria-label="Giỏ hàng">${icon('cart')}<sup class="cart-count is-empty">0</sup></a>
    </div></div>
    <div class="store-drawer" id="store-drawer" hidden>
      <button class="store-drawer-backdrop" type="button" aria-label="Đóng menu"></button>
      <section class="store-drawer-panel" role="dialog" aria-modal="true" aria-label="Menu DOP Mart">
        <div class="store-drawer-head"><strong>Khám phá DOP Mart</strong><button class="store-drawer-close" type="button" aria-label="Đóng menu">×</button></div>
        <a href="products.html">Tất cả sản phẩm</a>
        <a href="products.html?group=0">Đồ uống</a><a href="products.html?group=1">Snack</a>
        <a href="products.html?group=2">Mì &amp; Ăn liền</a><a href="products.html?group=3">Bánh kẹo</a>
        <a href="products.html?group=4">Đồ khô</a><a href="products.html?group=5">Combo</a>
        <a href="products.html#favorites">♡ Yêu thích</a><a href="deals.html">Ưu đãi</a>
      </section>
    </div>`;
  const toggle = header.querySelector('.store-search-toggle');
  toggle.onclick = () => {
    const open = header.classList.toggle('search-open');
    toggle.setAttribute('aria-expanded', String(open));
    if (open) header.querySelector('.store-search input').focus();
  };
  const menu = header.querySelector('.store-menu');
  const drawer = header.querySelector('.store-drawer');
  const closeMenu = () => {
    drawer.hidden = true;
    menu.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  };
  menu.onclick = () => {
    drawer.hidden = false;
    menu.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
    header.querySelector('.store-drawer-close').focus();
  };
  header.querySelectorAll('.store-drawer-backdrop,.store-drawer-close').forEach(button => button.onclick = closeMenu);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !drawer.hidden) { closeMenu(); menu.focus(); } });
})();
