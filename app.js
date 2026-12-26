'use strict';

// Illustrative catalogue only. Replace with verified product data before any real launch.
const products = [
  {id:'hamper-01',name:'Soft Form Laundry Hamper',category:'laundry',price:649,description:'A simple, lightweight hamper concept.',symbol:'01'},
  {id:'sorter-01',name:'Everyday Laundry Sorter',category:'laundry',price:899,description:'A demo concept for keeping laundry organised.',symbol:'02'},
  {id:'basket-01',name:'Quiet Storage Basket',category:'storage',price:429,description:'An understated storage basket concept.',symbol:'03'},
  {id:'organiser-01',name:'Shelf Organiser Set',category:'storage',price:359,description:'A modular organisation concept.',symbol:'04'},
  {id:'bag-01',name:'Foldaway Laundry Bag',category:'laundry',price:279,description:'A compact laundry bag concept.',symbol:'05'},
  {id:'box-01',name:'Minimal Storage Box',category:'storage',price:319,description:'A clean-lined storage box concept.',symbol:'06'}
];
const cart = new Map();
const grid = document.querySelector('#product-grid');
const status = document.querySelector('#status');
const money = value => new Intl.NumberFormat('en-ZA',{style:'currency',currency:'ZAR'}).format(value);
function renderProducts(filter='all') {
  const shown = products.filter(p => filter==='all' || p.category===filter);
  grid.innerHTML = shown.map(p => `<article class="product-card"><div class="product-art" aria-hidden="true"><span>${p.symbol}</span></div><div class="product-meta"><h3>${p.name}</h3><p>${money(p.price)}</p></div><p>${p.description}</p><button class="add-button" type="button" data-add="${p.id}">Add to demo bag</button></article>`).join('');
}
function renderCart() {
  const items = [...cart.entries()];
  document.querySelector('#cart-count').textContent = items.reduce((n,[,qty])=>n+qty,0);
  document.querySelector('#cart-items').innerHTML = items.length ? items.map(([id,qty])=>{const p=products.find(x=>x.id===id);return `<li>${p.name} × ${qty} — ${money(p.price*qty)}</li>`}).join('') : '<li>Your bag is empty.</li>';
  document.querySelector('#cart-total').textContent = money(items.reduce((sum,[id,qty])=>sum+products.find(p=>p.id===id).price*qty,0));
}
grid.addEventListener('click',event=>{const button=event.target.closest('[data-add]');if(!button)return;const id=button.dataset.add;cart.set(id,(cart.get(id)||0)+1);renderCart();status.textContent=`${products.find(p=>p.id===id).name} added to demo bag.`;});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{const active=b===button;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});renderProducts(button.dataset.filter);}));
const panel=document.querySelector('#cart-panel');
function setCartOpen(open){panel.hidden=!open;document.querySelector('#cart-toggle').setAttribute('aria-expanded',String(open));if(open)document.querySelector('#cart-close').focus();else document.querySelector('#cart-toggle').focus();}
document.querySelector('#cart-toggle').addEventListener('click',()=>setCartOpen(panel.hidden));
document.querySelector('#cart-close').addEventListener('click',()=>setCartOpen(false));
renderProducts();renderCart();
