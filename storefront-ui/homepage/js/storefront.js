const grid = document.querySelector('.catalog-grid');
const search = document.querySelector('.store-search input');
const params = new URLSearchParams(location.search);
let group = params.get('group') ?? ({drink:'0',snack:'1',instant:'2',candy:'3'})[params.get('category')] ?? null;
let onlyFavorites = location.hash === '#favorites';
search.value = params.get('q') || '';
function renderCatalog() {
  const favorites = JSON.parse(localStorage.getItem('dop-fav') || '[]');
  const ids = Object.keys(categoryOf).filter(id =>
    (group === null || String(categoryOf[id]) === group) &&
    (!onlyFavorites || favorites.includes(id)) &&
    catalog[id][0].toLocaleLowerCase('vi').includes(search.value.trim().toLocaleLowerCase('vi')));
  const order = document.querySelector('#sort').value;
  if (order !== 'default') ids.sort((a,b)=>(catalog[a][1]-catalog[b][1])*(order==='asc'?1:-1));
  grid.innerHTML = ids.map(id=>productCard(id)).join('');
  document.querySelector('.empty').hidden = ids.length > 0;
  document.querySelectorAll('.category').forEach(btn=>btn.classList.toggle('active',btn.dataset.category===group));
}
search.oninput = renderCatalog;
document.querySelector('#sort').onchange = renderCatalog;
document.querySelector('#all').onclick = () => { group=null; onlyFavorites=false; search.value=''; renderCatalog(); };
document.querySelectorAll('.category').forEach(btn=>btn.onclick=()=>{group=btn.dataset.category; renderCatalog();});
for (const btn of document.querySelectorAll('#favorites,#mobile-fav')) btn.onclick=event=>{
  event.preventDefault(); onlyFavorites=!onlyFavorites; renderCatalog();
};
document.addEventListener('favoriteschange',renderCatalog);
window.addEventListener('pageshow',renderCatalog);
updateCartBadge(Object.values(JSON.parse(localStorage.getItem('dop-cart')||'{}')).filter(n=>n>0).length);
renderCatalog();
