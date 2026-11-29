const grid=document.querySelector('#product-grid'),comboGrid=document.querySelector('#combo-grid'),comboSection=document.querySelector('#combo-section'),productSection=document.querySelector('#product-section'),search=document.querySelector('.store-search input'),params=new URLSearchParams(location.search);
let group=params.get('group')??({drink:'0',snack:'1',instant:'2',candy:'3'})[params.get('category')]??null,onlyFavorites=location.hash==='#favorites';
search.value=params.get('q')||'';
const categoryLabels=['Đồ uống','Snack','Mì & Ăn liền','Bánh kẹo','Đồ khô','Combo'];
function renderCatalog(){
 const favorites=JSON.parse(localStorage.getItem('dop-fav')||'[]');
 const matches=Object.keys(categoryOf).filter(id=>(group===null||String(categoryOf[id])===group)&&(!onlyFavorites||favorites.includes(id))&&catalog[id][0].toLocaleLowerCase('vi').includes(search.value.trim().toLocaleLowerCase('vi')));
 const order=document.querySelector('#sort').value;if(order!=='default')matches.sort((a,b)=>(catalog[a][1]-catalog[b][1])*(order==='asc'?1:-1));
 const splitCombos=group===null&&!onlyFavorites&&!search.value.trim(),combos=splitCombos?matches.filter(id=>categoryOf[id]===5):[],products=matches.filter(id=>!combos.includes(id));
 comboGrid.innerHTML=combos.map(id=>productCard(id,'combos')).join('');grid.innerHTML=products.map(id=>productCard(id,group==='5'?'combos':'')).join('');
 grid.classList.toggle('combo-grid',group==='5');
 comboSection.hidden=!combos.length;productSection.hidden=!products.length;document.querySelector('.empty').hidden=matches.length>0;
 const heading=document.querySelector('#product-heading');
 if(onlyFavorites)heading.innerHTML='<span>DOP Favorites</span>Sản phẩm yêu thích';
 else if(group!==null)heading.innerHTML='<span>DOP - '+categoryLabels[Number(group)]+'</span>'+categoryLabels[Number(group)];
 else heading.innerHTML='<span>DOP Sản phẩm</span>Danh sách sản phẩm';
 document.querySelectorAll('.category').forEach(btn=>btn.classList.toggle('active',btn.dataset.category===group));
 document.querySelector('#all').classList.toggle('active',group===null&&!onlyFavorites);
 document.querySelectorAll('#favorites,#mobile-fav').forEach(link=>{if(onlyFavorites)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
}
function leaveFavorites(){onlyFavorites=false;if(location.hash==='#favorites')history.replaceState(null,'',location.pathname+location.search);}
search.oninput=renderCatalog;document.querySelector('#sort').onchange=renderCatalog;
document.querySelector('#all').onclick=()=>{group=null;leaveFavorites();search.value='';renderCatalog();};
document.querySelectorAll('.category').forEach(btn=>btn.onclick=()=>{group=btn.dataset.category;leaveFavorites();renderCatalog();});
document.addEventListener('favoriteschange',renderCatalog);window.addEventListener('pageshow',renderCatalog);window.addEventListener('hashchange',()=>{onlyFavorites=location.hash==='#favorites';renderCatalog();});
updateCartBadge(Object.values(JSON.parse(localStorage.getItem('dop-cart')||'{}')).filter(n=>n>0).length);renderCatalog();