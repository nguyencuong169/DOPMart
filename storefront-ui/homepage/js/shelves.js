(() => {
  const ids = Object.keys(categoryOf);
  const delivered = samples.filter(order=>order[3]==='done').map(order=>order[5]);
  const rank = (orders, options) => options.map(id=>({id,count:orders.filter(items=>items.includes(id)).length}))
    .filter(item=>item.count).sort((a,b)=>b.count-a.count).map(item=>item.id);
  const requested = new URLSearchParams(location.search).get('id');
  const current = ids.includes(requested) ? requested : 'cola';
  const groups = {
    new:newArrivals.slice(0,4), sales:Object.keys(saleReferencePrices), best:['water','lays','redbull','cola'],
    combos:ids.filter(id=>categoryOf[id]===5),
    related:ids.filter(id=>id!==current && categoryOf[id]===categoryOf[current]).slice(0,4),
    pairs:rank(delivered.filter(items=>items.includes(current)),ids.filter(id=>categoryOf[id]!==categoryOf[current])).slice(0,3)
  };
  for (const shelf of document.querySelectorAll('[data-shelf]')) {
    const key=shelf.dataset.shelf;
    shelf.innerHTML=groups[key].map(id=>productCard(id,key)).join('');
    if (!groups[key].length) { shelf.closest('section').hidden=true; continue; }
    if (shelf.closest('.featured-shelf')) continue;
    if (!['related','pairs','combos'].includes(key)) shelf.insertAdjacentHTML('beforeend','<a class="merch-all" href="products.html">Xem toàn bộ danh mục sản phẩm</a>');
  }
  for (const btn of document.querySelectorAll('.category')) btn.onclick=()=>{
    const group=Number(btn.dataset.category);
    location.href=group===6?'deals.html':'products.html?group='+group;
  };
  updateCartBadge(Object.values(JSON.parse(localStorage.getItem('dop-cart')||'{}')).filter(n=>n>0).length);
})();
