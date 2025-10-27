// Nieuwsbrief popup
window.onload = function() {
  document.getElementById('newsletter-popup').style.display = 'flex';
};
function closePopup(id) { document.getElementById(id).style.display = 'none'; }

// Rollen
function showRole(role) {
  const rolePage = document.getElementById('role-page');
  let content = '';
  if(role==='spiegel') content='<h3>De Spiegel</h3><p>Kijk met aandacht naar je keuzes...</p>';
  if(role==='zoeker') content='<h3>De Zoeker</h3><p>Vergelijk bewust...</p>';
  if(role==='waarschuwing') content='<h3>De Waarschuwing</h3><p>Leer kwaliteit herkennen...</p>';
  if(role==='wieg') content='<h3>De Wieger</h3><p>Kijk voorbij marketing...</p>';
  if(role==='waardezoeker') content='<h3>De Waardezoeker</h3><p>Outfit max €60...</p>';
  if(role==='tijd') content='<h3>De Tijd</h3><p>Verken duurzame manieren van shoppen...</p>';
  rolePage.innerHTML=content;
}

// Webshop producten
const products={
  jassen:[
    {name:"Denim Jacket", price:"€69,99", img:"https://images.unsplash.com/photo-1618354695453-52a2d33a2a1f?w=300"},
    {name:"Leather Jacket", price:"€120,00", img:"https://images.unsplash.com/photo-1618354695453-52a2d33a2a1f?w=301"},
    {name:"Bomber Jacket", price:"€89,50", img:"https://images.unsplash.com/photo-1618354695453-52a2d33a2a1f?w=302"},
    {name:"Trench Coat", price:"€99,99", img:"https://images.unsplash.com/photo-1618354695453-52a2d33a2a1f?w=303"},
    {name:"Hooded Jacket", price:"€79,99", img:"https://images.unsplash.com/photo-1618354695453-52a2d33a2a1f?w=304"},
    {name:"Winter Coat", price:"€129,99", img:"https://images.unsplash.com/photo-1618354695453-52a2d33a2a1f?w=305"}
  ],
  truien:[
    {name:"Knit Sweater", price:"€39,99", img:"https://images.unsplash.com/photo-1602810316447-2d1d4f1d676e?w=300"},
    {name:"Hoodie", price:"€49,99", img:"https://images.unsplash.com/photo-1602810316447-2d1d4f1d676e?w=301"}
  ]
};

function showCategory(cat){
  const productsPage=document.getElementById('products-page');
  const items=products[cat];
  if(!items) return;
  let html=`<h2 class="section-title">${cat.charAt(0).toUpperCase()+cat.slice(1)}</h2><div class="product-grid">`;
  items.forEach(p=>{
    html+=`<div class="product">
      <img src="${p.img}" alt="${p.name}">
      <div class="product-info"><h3 class="name">${p.name}</h3><p class="price">${p.price}</p></div>
    </div>`;
  });
  html+='</div>';
  productsPage.innerHTML=html;
}
