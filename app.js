
const $ = (id) => document.getElementById(id);
const tabsEl = $('tabs');
const gridEl = $('grid');
const detailDialog = $('detail-dialog');
const cartDialog = $('cart-dialog');
const page = document.body.dataset.page || 'home';
const pageProducts = page==='bags' ? PRODUCTS.filter(p=>p.category==='Toxunma çantalar') : page==='toys' ? PRODUCTS.filter(p=>[6,7,8,10].includes(p.id)||p.category==='Toxunma oyuncaqlar') : PRODUCTS;
let category = 'Hamısı';
let paused = false;
let cart = {};
try { cart = JSON.parse(localStorage.getItem('ilme-v3-cart') || '{}') || {}; } catch {}

const heroSlides = [
  {label:'Hədiyyə dəstləri', price:'6 ₼ — 42 ₼', note:'Seçilmiş kolleksiyada qablaşdırma, açıqca və dekor məhsullarını birlikdə görün.', main:'assets/31.webp', smallA:'assets/35.webp', smallB:'assets/11.webp', altMain:'Bayram hədiyyə qutusu', altA:'Naxışlı hədiyyə kisəsi', altB:'Qış çələngi'},
  {label:'Qablaşdırma və detal', price:'6 ₼ — 39 ₼', note:'Hazır təqdimat hissi üçün kisə, qutu və açıqca kimi məhsulları seçin.', main:'assets/35.webp', smallA:'assets/34.webp', smallB:'assets/31.webp', altMain:'Naxışlı hədiyyə kisəsi', altA:'Əl işi açıqca', altB:'Bayram hədiyyə qutusu'},
  {label:'Ev üçün dekor', price:'24 ₼ — 42 ₼', note:'Çələng, mini yolka və işıqlı qış evi kimi məhsullar ev içi görüntünü tamamlayır.', main:'assets/11.webp', smallA:'assets/32.webp', smallB:'assets/39.webp', altMain:'Qış çələngi', altA:'İşıqlı qış evi', altB:'Bayram masa kompozisiyası'},
  {label:'Toxunma fiqurlar', price:'19 ₼ — 35 ₼', note:'Yumşaq toxuma və əl işi hissi verən fiqurlar həm dekor, həm də hədiyyə kimi seçilir.', main:'assets/08.webp', smallA:'assets/06.webp', smallB:'assets/37.webp', altMain:'Toxunma Şaxta baba', altA:'Toxunma qar adamı', altB:'Toxunma mini yolka'}
];
let heroIndex = 0;
let heroTimer;

function money(v){ return `${v} ₼`; }
function normalize(s){ return s.toLocaleLowerCase('az').normalize('NFC'); }
function saveCart(){ try { localStorage.setItem('ilme-v3-cart', JSON.stringify(cart)); } catch {} }
function product(id){ return PRODUCTS.find(p => p.id === Number(id)); }
function cartItems(){ return PRODUCTS.filter(p => cart[p.id] > 0); }
function toast(msg){ const t=$('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toast._timer); t._timer=setTimeout(()=>t.classList.remove('show'),2400); }

function buildTabs(){
  const categories = ['Hamısı', ...new Set(pageProducts.map(p => p.category))];
  tabsEl.innerHTML = '';
  categories.forEach(c => {
    const btn = document.createElement('button');
    btn.textContent = c;
    btn.dataset.category = c;
    btn.className = c === category ? 'active' : '';
    btn.addEventListener('click', () => { category = c; renderProducts(); });
    tabsEl.appendChild(btn);
  });
}

function renderProducts(){
  [...tabsEl.children].forEach(btn => btn.classList.toggle('active', btn.dataset.category === category));
  const q = normalize(($('search').value || '').trim());
  let list = pageProducts.filter(p => (category === 'Hamısı' || p.category === category) && normalize(`${p.name} ${p.category}`).includes(q));
  const sort = $('sort').value;
  if (sort === 'asc') list = [...list].sort((a,b) => a.price - b.price);
  if (sort === 'desc') list = [...list].sort((a,b) => b.price - a.price);
  $('results').textContent = `${list.length} məhsul`;
  gridEl.innerHTML = list.length ? list.map(p => `
    <article class="product-card section-reveal revealed">
      <button class="product-media" data-detail="${p.id}" aria-label="${p.name}">
        <img loading="lazy" src="${p.img}" alt="${p.name}">
        
      </button>
      <div class="product-info">
        <button class="product-name" data-detail="${p.id}">${p.name}</button>
        <span class="product-price">${money(p.price)}</span>
      </div>
      <p class="product-category">${p.category}</p>
      <div class="product-actions">
        <button data-add="${p.id}">Səbətə əlavə et</button>
        <button data-info="${p.id}">Məlumat al</button>
      </div>
    </article>
  `).join('') : (page==='bags' && !pageProducts.length ? '<div class="empty bag-empty"><h3>Yeni modellər hazırlanır</h3><p>Çanta sifarişi barədə WhatsApp-da məlumat ala bilərsiniz.</p><button class="primary-btn" data-bag-contact>Model barədə soruş</button></div>' : '<p class="empty">Axtarışınıza uyğun məhsul tapılmadı.</p>');
}

function renderCart(){
  const items = cartItems();
  $('count').textContent = items.reduce((n,p)=>n+cart[p.id],0);
  $('cart-content').innerHTML = items.length ? items.map(p => `
    <div class="cart-row">
      <img src="${p.img}" alt="${p.name}">
      <div>
        <strong>${p.name}</strong>
        <div>${money(p.price)} / ədəd</div>
      </div>
      <div class="qty">
        <button data-minus="${p.id}">−</button>
        <span>${cart[p.id]}</span>
        <button data-plus="${p.id}">+</button>
      </div>
    </div>
  `).join('') : '<p>Səbətiniz boşdur.</p>';
  const total = items.reduce((n,p)=>n + p.price * cart[p.id], 0);
  $('total').textContent = `Təxmini cəm: ${money(total)}`;
  $('checkout').disabled = !items.length;
}

function getWhatsAppUrl(message){
  const phone = String((typeof SHOP !== "undefined" && SHOP.whatsapp) || '').replace(/\D/g,'');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message){
  const phone = String((typeof SHOP !== "undefined" && SHOP.whatsapp) || '').replace(/\D/g,'');
  if(!phone){ toast('Config-də WhatsApp nömrəsi əlavə edilməyib.'); }
  window.open(getWhatsAppUrl(message),'_blank','noopener,noreferrer');
}

async function shareProductInfo(p){
  const message = `Salam! ${p.name} (${money(p.price)}) barədə məlumat almaq istəyirəm. Rəng, ölçü və mövcudluğu dəqiqləşdirə bilərsiniz?`;
  try{
    const response = await fetch(p.img);
    const blob = await response.blob();
    const ext = (p.img.split('.').pop() || 'webp').toLowerCase();
    const file = new File([blob], `${p.name}.${ext}`, {type: blob.type || `image/${ext}`});
    if (navigator.canShare && navigator.canShare({ files:[file] }) && navigator.share) {
      await navigator.share({ title: p.name, text: message, files:[file] });
      return;
    }
  }catch(err){}
  openWhatsApp(message + `
Məhsul: ${p.name}`);
  setTimeout(()=>window.open(p.img,'_blank','noopener,noreferrer'), 220);
  toast('Şəkli ayrıca açdım; onu WhatsApp-a göndərə bilərsiniz.');
}

function openDetail(id){
  const p = product(id);
  if(!p) return;
  $('detail-content').innerHTML = `
    <div class="detail-layout">
      <img src="${p.img}" alt="${p.name}">
      <div class="detail-copy">
        <div class="detail-meta"><span>${p.category}</span><span>əl işi məhsul</span></div>
        <h2>${p.name}</h2>
        <p>Bu görüntü nümunə kolleksiya vizualıdır. Son məhsulda rəng, tekstura və ölçü istəyə uyğun dəyişdirilə bilər. Qiymət ilkin təklifdir.</p>
        <strong class="detail-price">${money(p.price)}</strong>
        <div class="detail-buttons">
          <button class="primary-btn" data-add="${p.id}">Səbətə əlavə et</button>
          <button class="secondary-btn" data-info="${p.id}">Məlumat al</button>
          <button class="secondary-btn" data-open-image="${p.img}">Şəkli aç</button>
        </div>
      </div>
    </div>
  `;
  detailDialog.showModal();
}

function switchHero(index){
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[heroIndex];
  document.querySelectorAll('.hero-text').forEach((el, i)=>{el.classList.toggle('active', i===heroIndex);el.setAttribute('aria-hidden',String(i!==heroIndex));});
  document.querySelectorAll('#hero-dots button').forEach((el, i)=>el.classList.toggle('active', i===heroIndex));
  $('hero-main-image').src = slide.main; $('hero-main-image').alt = slide.altMain;
  $('hero-small-image-a').src = slide.smallA; $('hero-small-image-a').alt = slide.altA;
  $('hero-small-image-b').src = slide.smallB; $('hero-small-image-b').alt = slide.altB;
  $('hero-cta').dataset.jumpCategory = ['Hamısı','Fərdi hədiyyələr','Ev dekoru','Toxunma'][heroIndex];
  document.querySelectorAll('#hero-dots button').forEach((el,i)=>el.setAttribute('aria-current',String(i===heroIndex)));
  const visual=$('hero-visual'); visual.classList.remove('slide-in'); void visual.offsetWidth; visual.classList.add('slide-in');
}

function resetHeroTimer(){
  clearInterval(heroTimer);
  if(!paused && !matchMedia('(prefers-reduced-motion: reduce)').matches) heroTimer=setInterval(()=>{if(!document.hidden) switchHero(heroIndex+1)},6500);
}
function startHero(){
  const dots=$('hero-dots'); if(!dots)return;
  dots.innerHTML=heroSlides.map((_,i)=>`<button aria-label="Slayd ${i+1}" data-hero="${i}"></button>`).join('');
  switchHero(0);resetHeroTimer();
  $('hero-prev').addEventListener('click',()=>{switchHero(heroIndex-1);resetHeroTimer()});
  $('hero-next').addEventListener('click',()=>{switchHero(heroIndex+1);resetHeroTimer()});
  $('hero-pause').addEventListener('click',()=>{paused=!paused;$('hero-pause').textContent=paused?'▶':'Ⅱ';$('hero-pause').setAttribute('aria-label',paused?'Avtomatik keçidi başlat':'Avtomatik keçidi dayandır');resetHeroTimer()});
  let x=0,y=0;
  $('hero-visual').addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY},{passive:true});
  $('hero-visual').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){switchHero(heroIndex+(dx<0?1:-1));resetHeroTimer()}},{passive:true});
}
function jumpToCategory(cat){
  if(page==='home'){location.href=cat==='Toxunma'?'toys.html':'christmas.html'+(cat==='Hamısı'?'':'?category='+encodeURIComponent(cat));return}
  category=cat; $('search').value='';renderProducts();
}

function setupReveal(){
  const els = [...document.querySelectorAll('.home-links a, .custom-strip, .catalog-intro, .shop .section-head')];
  if (!('IntersectionObserver' in window)) { els.forEach(el=>el.classList.add('revealed')); return; }
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.06, rootMargin:'0px 0px -2% 0px'});
  els.forEach(el=>{el.classList.add('reveal-item');observer.observe(el);});
}

function setupParallax(){
  const visual = $('hero-visual');
  if (!visual || !matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
  visual.addEventListener('pointermove', e => {
    const r = visual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    visual.querySelector('.hero-main').style.transform = `translate(${x*18}px,${y*18}px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`;
    visual.querySelector('.hero-small-a').style.transform = `translate(${x*26}px,${y*18}px) rotate(${x*8}deg)`;
    visual.querySelector('.hero-small-b').style.transform = `translate(${x*14}px,${y*22}px) rotate(${x*-7}deg)`;
  });
  visual.addEventListener('pointerleave', ()=>{
    visual.querySelectorAll('.hero-card').forEach(el=>el.style.transform='');
  });
}

document.addEventListener('click', async (e)=>{
  const btn = e.target.closest('button, article.collection-card');
  if(!btn) return;
  const d = btn.dataset || {};
  if(btn.matches('article.collection-card') && d.jumpCategory){ jumpToCategory(d.jumpCategory); return; }
  if(d.hero !== undefined){switchHero(Number(d.hero));resetHeroTimer();}
  if(d.bagContact!==undefined) openWhatsApp('Salam! Toxunma çanta sifarişi barədə məlumat almaq istəyirəm.');
  if(d.detail) openDetail(d.detail);
  if(d.add){ addToCart(d.add, 1); }
  if(d.info){ const p = product(d.info); if(p) shareProductInfo(p); }
  if(d.minus){ addToCart(d.minus, -1); }
  if(d.plus){ addToCart(d.plus, 1); }
  if(d.openImage){ window.open(d.openImage, '_blank', 'noopener,noreferrer'); }
  if(d.close){ $(d.close).close(); }
  if(d.jumpCategory){ jumpToCategory(d.jumpCategory); }
});

function addToCart(id, delta){
  const p = product(id);
  if(!p) return;
  cart[id] = Math.max(0, Math.min(99, (cart[id] || 0) + delta));
  if(!cart[id]) delete cart[id];
  saveCart();
  renderCart();
  if(delta > 0) toast(`${p.name} səbətə əlavə olundu.`);
}

$('search')?.addEventListener('input', renderProducts);
$('sort')?.addEventListener('change', renderProducts);
$('basket').addEventListener('click', ()=>{ renderCart(); cartDialog.showModal(); });
$('header-whatsapp').addEventListener('click', ()=>openWhatsApp('Salam! Qış kolleksiyası barədə ümumi məlumat almaq istəyirəm.'));
$('footer-whatsapp').addEventListener('click', ()=>openWhatsApp('Salam! Qış kolleksiyası barədə ümumi məlumat almaq istəyirəm.'));
$('custom-contact').addEventListener('click', ()=>openWhatsApp('Salam! Fərdi sifariş vermək istəyirəm.'));
$('checkout').addEventListener('click', ()=>{
  const items = cartItems();
  if(!items.length) return;
  const total = items.reduce((n,p)=>n + p.price * cart[p.id], 0);
  const message = 'Salam! Bu məhsulları sifariş etmək istəyirəm:%0A' + items.map(p => `• ${p.name} × ${cart[p.id]} — ${money(p.price * cart[p.id])}`).join('%0A') + `%0A Təxmini cəm: ${money(total)}`;
  openWhatsApp(decodeURIComponent(message));
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', (e)=>{
    if(e.target === dialog){
      const rect = dialog.getBoundingClientRect();
      if(e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
    }
  });
});

document.querySelectorAll('.collection-card').forEach(el=>el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();jumpToCategory(el.dataset.jumpCategory);}}));
document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===page)a.setAttribute('aria-current','page')});
if(tabsEl&&gridEl){const initial=new URLSearchParams(location.search).get('category');if(initial&&pageProducts.some(p=>p.category===initial))category=initial;buildTabs();renderProducts();}
renderCart();
startHero();
setupReveal();

