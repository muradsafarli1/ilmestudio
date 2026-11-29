
const $ = (id) => document.getElementById(id);
const tabsEl = $('tabs');
const gridEl = $('grid');
const detailDialog = $('detail-dialog');
const cartDialog = $('cart-dialog');
const page = document.body.dataset.page || 'home';
const pageProducts = PRODUCTS;
let collection = 'Hamısı';
const rawPhotoBase = 'https://raw.githubusercontent.com/muradsafarli1/ilmestudio/main/';
function photoUrl(p){return new URL(p.img,rawPhotoBase).href;}
function collectionProducts(){return collection==='Hamısı'?pageProducts:pageProducts.filter(p=>p.collection===collection);}
let category = 'Hamısı';
let paused = false;
let cart = {};
try { cart = JSON.parse(localStorage.getItem('ilme-v3-cart') || '{}') || {}; } catch {}
for(const id of Object.keys(cart))if(!PRODUCTS.some(p=>p.id===Number(id)))delete cart[id];

const newCatalog = PRODUCTS.some(p=>p.id===41);
const heroSlides = newCatalog ? [[46,45,41],[52,53,54],[47,48,58],[57,56,59]].map((ids,i)=>{const [a,b,c]=ids.map(id=>PRODUCTS.find(p=>p.id===id)).map(p=>p||PRODUCTS[0]);return {main:a.img,smallA:b.img,smallB:c.img,altMain:a.name,altA:b.name,altB:c.name,category:["Hamısı","Hədiyyə qabları","Yolka bəzəkləri","Fincan üzlükləri"][i]};}) : [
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
  const categories = ['Hamısı', ...new Set(collectionProducts().map(p => p.category))];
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
  let list = collectionProducts().filter(p => (category === 'Hamısı' || p.category === category) && normalize(`${p.name} ${p.category} ${p.collection} ${productCode(p)}`).includes(q));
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
      <p class="product-category">Kod: ${productCode(p)}</p>
      <div class="product-actions">
        <button data-add="${p.id}">Səbətə əlavə et</button>
        <button data-info="${p.id}">Sifariş et</button>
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
  return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : '';
}

function openWhatsApp(message){
 const url=getWhatsAppUrl(message);
 if(!url){toast('Mağazanın WhatsApp nömrəsi hələ əlavə edilməyib.');return;}
 window.open(url,'_blank','noopener,noreferrer');
}

function productCode(p){return p.code||String(129830000+p.id);}
function inquiryMessage(p){return `Salam! ${p.name} — ${p.price} AZN.\nKod: ${productCode(p)}\nHazırda mövcuddur?\n${photoUrl(p)}`;}
function shareProductInfo(p){openWhatsApp(inquiryMessage(p));}
function openDetail(id){
  const p = product(id);
  if(!p) return;
  $('detail-content').innerHTML = `
    <div class="detail-layout">
      <img src="${p.img}" alt="${p.name}">
      <div class="detail-copy">
        <div class="detail-meta">Kod: ${productCode(p)}</div>
        <h2>${p.name}</h2>
        <p>Qiymət və mövcudluğu WhatsApp-da dəqiqləşdirin. Şəkil nümunə modelidir.</p>
        <strong class="detail-price">${money(p.price)}</strong>
        <div class="detail-buttons">
          <button class="primary-btn" data-add="${p.id}">Səbətə əlavə et</button>
          <button class="secondary-btn" data-info="${p.id}">Sifariş et</button>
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
  $('hero-cta').dataset.jumpCategory = slide.category || ['Hamısı','Fərdi hədiyyələr','Ev dekoru','Toxunma'][heroIndex];
  if(newCatalog)document.querySelectorAll('.hero-text h1')[3].textContent='Bayram fincanları.';
  document.querySelectorAll('#hero-dots button').forEach((el,i)=>el.setAttribute('aria-current',String(i===heroIndex)));
  const visual=$('hero-visual'); visual.classList.remove('slide-in'); void visual.offsetWidth; visual.classList.add('slide-in');
}

function resetHeroTimer(){
  clearInterval(heroTimer);
  if(!paused && !matchMedia('(prefers-reduced-motion: reduce)').matches) heroTimer=setInterval(()=>{if(!document.hidden) switchHero(heroIndex+1)},3200);
}
function startHero(){
 if(!$('hero-visual'))return;
 switchHero(0);resetHeroTimer();
 const hero=$('hero-visual').closest('.hero');
 hero.addEventListener('pointerenter',()=>{if(matchMedia('(hover:hover)').matches && document.activeElement?.id==='hero-cta'){paused=true;resetHeroTimer()}});
 hero.addEventListener('pointerleave',()=>{paused=false;resetHeroTimer()});
 hero.addEventListener('focusin',()=>{paused=true;resetHeroTimer()});
 hero.addEventListener('focusout',e=>{if(!hero.contains(e.relatedTarget)){paused=false;resetHeroTimer()}});
 let x=0,y=0;
 $('hero-visual').addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY},{passive:true});
 $('hero-visual').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){switchHero(heroIndex+(dx<0?1:-1));resetHeroTimer()}},{passive:true});
}
function jumpToCategory(cat){
  if(page==='home'){location.href='products.html'+(cat==='Hamısı'?'':'?category='+encodeURIComponent(cat));return}
  category=cat; $('search').value='';renderProducts();
}

function setupReveal(){
  const els = [...document.querySelectorAll('.featured-product, .handmade-showcase, .home-custom')];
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
$('catalog-search-form')?.addEventListener('submit',e=>{e.preventDefault();renderProducts();});
function renderFeatured(){
 const el=$('featured-grid');if(!el)return;
 el.innerHTML=(newCatalog?[41,46,52,57]:[8,31,37,29]).map(id=>product(id)).filter(Boolean).map(p=>`<article class="featured-product"><button class="featured-image" data-detail="${p.id}" aria-label="${p.name}"><img src="${p.img}" alt="${p.name}" loading="lazy"></button><div class="featured-product-info"><button class="product-name" data-detail="${p.id}">${p.name}</button><strong>${money(p.price)}</strong></div><button class="featured-order" data-info="${p.id}">Sifariş et</button></article>`).join('');
}
renderFeatured();
function startShowcase(){
 const mosaic=$('showcase-mosaic');if(!mosaic||!PRODUCTS.length)return;
 const groups=new Map();
 PRODUCTS.forEach(p=>{if(!groups.has(p.category))groups.set(p.category,[]);groups.get(p.category).push(p)});
 const buckets=[...groups.values()],pool=[];
 for(let n=0;n<Math.max(...buckets.map(b=>b.length));n++)for(const b of buckets)if(b[n])pool.push(b[n]);
 if(pool.length>=100)$('showcase-title').textContent='100-lərlə əl işi bir yerdə';
 const count=Math.min(9,pool.length),tiles=[];
 let cursor=count,slot=0,active=false,busy=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function updateTile(tile,p){tile.dataset.detail=String(p.id);tile.setAttribute('aria-label',p.name);tile.querySelector('img').alt=p.name;tile.querySelector('img').src=p.img;}
 for(let i=0;i<count;i++){const tile=document.createElement('button');tile.type='button';tile.className='showcase-tile';const img=document.createElement('img');img.loading='lazy';img.decoding='async';tile.append(img);updateTile(tile,pool[i]);mosaic.append(tile);tiles.push(tile)}
 const toggle=$('showcase-toggle');
 function sync(){toggle.setAttribute('aria-pressed',String(paused));toggle.setAttribute('aria-label',paused?'Şəkil dəyişməsini başlat':'Şəkil dəyişməsini dayandır');toggle.innerHTML=paused?'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5v14l12-7z"/></svg>':'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5h3v14H8zm5 0h3v14h-3z"/></svg>'}
 toggle.addEventListener('click',()=>{paused=!paused;sync()});sync();
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{active=entries.some(e=>e.isIntersecting)},{threshold:0.12});observer.observe(mosaic)}else active=true;
 setInterval(()=>{
   if(paused||!active||document.hidden||busy||pool.length<=count||document.querySelector('dialog[open]'))return;
   const tile=tiles[slot++%count];if(tile.matches(':hover, :focus-within'))return;
   const visible=new Set(tiles.map(t=>Number(t.dataset.detail)));let p=null;
   for(let n=0;n<pool.length;n++){const candidate=pool[cursor++%pool.length];if(!visible.has(candidate.id)){p=candidate;break}}
   if(!p)return;busy=true;
   const preload=new Image();let finished=false;
   function release(){if(finished)return;finished=true;busy=false;}
   const timeout=setTimeout(release,4000);
   preload.onerror=()=>{clearTimeout(timeout);release()};
   preload.onload=()=>{clearTimeout(timeout);if(finished||paused||!active){release();return;}tile.classList.add('switching');setTimeout(()=>{if(!paused&&!tile.matches(':hover, :focus-within'))updateTile(tile,p);tile.classList.remove('switching');release()},300)};
   preload.src=p.img;
 },900);
}
startShowcase();
$('sort')?.addEventListener('change', renderProducts);
$('basket').addEventListener('click', ()=>{ renderCart(); cartDialog.showModal(); });
$('header-whatsapp')?.addEventListener('click', ()=>openWhatsApp('Salam! Qış kolleksiyası barədə ümumi məlumat almaq istəyirəm.'));
$('footer-whatsapp')?.addEventListener('click', ()=>openWhatsApp('Salam! Qış kolleksiyası barədə ümumi məlumat almaq istəyirəm.'));
$('custom-contact')?.addEventListener('click', ()=>openWhatsApp('Salam! Fərdi sifariş vermək istəyirəm.'));
$('checkout').addEventListener('click', ()=>{
  const items = cartItems();
  if(!items.length) return;
  const total = items.reduce((n,p)=>n + p.price * cart[p.id], 0);
  const message = 'Salam! Bu məhsulları sifariş etmək istəyirəm:%0A' + items.map(p => `• ${p.name} × ${cart[p.id]} — ${money(p.price * cart[p.id])} | Kod: ${productCode(p)}\n${photoUrl(p)}`).join('%0A') + `%0A Təxmini cəm: ${money(total)}`;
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
if(tabsEl&&gridEl){
 const params=new URLSearchParams(location.search);const selected=params.get('collection');collection='Hamısı';
 const initial=params.get('category');if(initial&&collectionProducts().some(p=>p.category===initial))category=initial;
 $('search').value=params.get('q')||'';
 function syncCollection(){document.querySelectorAll('[data-collection]').forEach(b=>{const active=b.dataset.collection===collection;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});}
 document.querySelectorAll('[data-collection]').forEach(b=>b.addEventListener('click',()=>{collection=b.dataset.collection;category='Hamısı';syncCollection();buildTabs();renderProducts();}));
 syncCollection();buildTabs();renderProducts();
}
renderCart();
startHero();
setupReveal();
if($('order-form')){
 $('order-photo').addEventListener('change',()=>{$('file-name').textContent=$('order-photo').files[0]?.name||'Şəkil seçilməyib';});
 if(new URLSearchParams(location.search).get('type')==='bag')$('order-type').value='Toxunma çanta';
 $('order-form').addEventListener('submit',async e=>{e.preventDefault();const message='Salam! Fərdi sifariş vermək istəyirəm.\nMəhsul növü: '+$('order-type').value+'\n'+$('order-note').value;const file=$('order-photo').files[0];if(file&&navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],text:message});return}catch(err){if(err.name==='AbortError')return;}}openWhatsApp(message);});
}

