const catalog = {
  classic44: ['Lay’s Classic 44g', 15000],
  spicy: ['Lay’s vị cay 52g', 18000],
  peanuts: ['Đậu phộng cay Tân Tân 150g', 25000],
  'cola-bottle': ['Coca-Cola chai', 12000],
  redbull: ['Red Bull 250ml', 15000],
  chinsu: ['Tương ớt CHIN-SU 250g', 16000],
  sting: ['Sting đỏ', 10000],
  modern: ['Mì ly Modern lẩu Thái tôm', 12000],
  office: ['Combo Giải lao văn phòng', 46000],
  energy: ['Combo Năng lượng cả ngày', 48000],
  noodles: ['Combo Mì ăn liền tiện lợi', 31500],
  cola: ['Coca-Cola 330ml', 15000, 50],
  lays: ['Lay’s Classic 52g', 18000, 40],
  noodle: ['Mì Hảo Hảo tôm chua cay', 8000, 35],
  water: ['Nước suối Lavie 500ml', 7000],
  choco: ['Choco Pie 12 cái', 45000]
};

// Reference prices for the storefront preview. Checkout uses the catalog price.
const saleReferencePrices = { cola: 18750, lays: 22500, noodle: 10000, redbull: 18750 };

const categoryOf = {cola:0,water:0,redbull:0,sting:0,'cola-bottle':0,lays:1,classic44:1,spicy:1,peanuts:1,noodle:2,modern:2,choco:3,chinsu:4,office:5,energy:5,noodles:5};
const categoryNames = ['Đồ uống','Snack','Mì & Ăn liền','Bánh kẹo','Đồ khô','Combo'];
const newArrivals = ['sting','modern','classic44','peanuts','redbull','spicy','cola-bottle','chinsu'];
const productImage = id => 'public/assets/products/' + (categoryOf[id] === 5 ? 'deals/' : '') + id + '.webp';
