const productCard = (() => {
  const icon = id => `<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><use href="public/assets/products/ui-icons.svg#${id}"/></svg>`;
  const money = value => value.toLocaleString('vi-VN') + 'đ';
  const read = (key, fallback) => JSON.parse(localStorage.getItem(key) || fallback);
  const shortNames = {
    modern: 'Modern lẩu Thái tôm',
    peanuts: 'Tân Tân cay 150g',
    chinsu: 'CHIN-SU 250g',
    noodle: 'Hảo Hảo chua cay',
    water: 'La Vie 500ml',
    office: 'Giải lao văn phòng',
    energy: 'Năng lượng cả ngày',
    noodles: 'Mì ăn liền tiện lợi'
  };
  function render(id, section = '') {
    const [name, price] = catalog[id];
    const original = saleReferencePrices[id];
    const combo = categoryOf[id] === 5;
    const tags = {new:'Mới', best:icon('flame')+' Bán chạy', combos:'Combo'};
    if (original) tags.sales = icon('bolt')+' −'+Math.round(100*(1-price/original))+'%';
    const tag = tags[section];
    return `<article class="merch-card${combo ? ' merch-combo' : ''}" data-id="${id}">
      <div class="merch-tools">${tag ? `<span class="merch-chip chip-${section}">${tag}</span>` : ''}
      <button class="merch-heart" aria-label="Yêu thích ${name}" aria-pressed="${read('dop-fav','[]').includes(id)}">${icon('heart')}</button></div>
      <a href="product.html?id=${id}" class="merch-link"><span class="merch-art"><img loading="lazy" src="${productImage(id)}" alt=""></span><b title="${name}">${shortNames[id] || name}</b></a>
      <footer><div><strong>${money(price)}</strong>${original ? `<del>${money(original)}</del>` : ''}</div>
      <button class="merch-add" aria-label="Thêm ${name} vào giỏ">${icon('cart')}</button></footer></article>`;
  }
  let timer;
  document.addEventListener('click', event => {
    const button = event.target.closest('.merch-add,.merch-heart');
    if (!button) return;
    const id = button.closest('.merch-card').dataset.id;
    if (button.classList.contains('merch-heart')) {
      const saved = new Set(read('dop-fav','[]'));
      if (saved.has(id)) saved.delete(id); else saved.add(id);
      localStorage.setItem('dop-fav',JSON.stringify([...saved]));
      document.querySelectorAll(`.merch-card[data-id="${id}"] .merch-heart`).forEach(el => el.setAttribute('aria-pressed',String(saved.has(id))));
      document.dispatchEvent(new Event('favoriteschange'));
      return;
    }
    const cart = read('dop-cart','{}');
    cart[id] = (cart[id] || 0) + 1;
    localStorage.setItem('dop-cart',JSON.stringify(cart));
    updateCartBadge(Object.values(cart).filter(n=>n>0).length);
    const toast = document.querySelector('.toast');
    toast.textContent = 'Đã thêm '+catalog[id][0]+' vào giỏ';
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(()=>toast.hidden=true,1800);
  });
  return render;
})();
