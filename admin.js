'use strict';
const REPO='https://api.github.com/repos/muradsafarli1/ilmestudio';
const $=id=>document.getElementById(id);
let token='',products=[],baseHead='',dirty=false,busy=false,editId=null,photoFile=null,previewUrl='',uploads=new Map();
const say=s=>{$('status').textContent=s};
const enc=s=>{const a=new TextEncoder().encode(s);let b='';for(let i=0;i<a.length;i+=8192)b+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(b)};
const dec=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
async function api(path,method='GET',body){
 const res=await fetch(REPO+path,{method,cache:'no-store',headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
 const data=await res.json();if(!res.ok)throw Error('GitHub '+res.status+': '+(data.message||'Əməliyyat alınmadı'));return data;
}
function parseCatalog(s){const m=s.trim().match(/^const PRODUCTS\s*=\s*(\[[\s\S]*\])\s*;?$/);if(!m)throw Error('Kataloq formatı uyğun deyil.');const rows=JSON.parse(m[1]);if(!Array.isArray(rows))throw Error('Kataloq oxunmadı.');return rows;}
function setDirty(v){dirty=v;$('dirty').textContent=v?'Yayımlanmamış dəyişikliklər':'';$('publish').disabled=!v||busy;}
function setBusy(v){busy=v;$('publish').disabled=v||!dirty;$('new').disabled=v;$('logout').disabled=v;$('items').inert=v;}
function node(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;}
function imgSrc(p){return uploads.get(p.img)?.url||'https://raw.githubusercontent.com/muradsafarli1/ilmestudio/'+baseHead+'/'+p.img;}
function render(){
 $('stats').textContent=products.length+' məhsul';
 const q=$('search').value.trim().toLocaleLowerCase('az');$('items').replaceChildren();
 for(const p of products.filter(x=>(x.name+' '+x.category+' '+x.code).toLocaleLowerCase('az').includes(q))){
  const item=node('article','item'),im=node('img');im.src=imgSrc(p);im.alt=p.name;im.loading='lazy';
  const info=node('div');info.append(node('h3','',p.name),node('div','meta',p.collection+' · '+p.category+' · '+p.code));
  const price=node('span','price',Number(p.price).toLocaleString('az-AZ')+' ₼');
  const actions=node('div','actions'),edit=node('button','','Düzəliş'),del=node('button','delete','Sil');
  edit.onclick=()=>openEditor(p);del.onclick=()=>{if(busy||!confirm(p.name+' silinsin?'))return;products=products.filter(x=>x.id!==p.id);setDirty(true);render();};
  actions.append(edit,del);item.append(im,info,price,actions);$('items').append(item);
 }
 $('categories').replaceChildren(...[...new Set(products.map(p=>p.category))].map(c=>{const op=node('option');op.value=c;return op}));
}
async function load(){const ref=await api('/git/ref/heads/main');baseHead=ref.object.sha;const content=await api('/contents/products.js?ref='+baseHead);products=parseCatalog(dec(content.content));}
$('login-form').onsubmit=async e=>{e.preventDefault();token=$('token').value.trim();$('token').value='';const button=e.submitter;button.disabled=true;say('Kataloq yüklənir…');try{await load();$('login').hidden=true;$('panel').hidden=false;$('logout').hidden=false;render();say('');}catch(err){token='';say(err.message);}finally{button.disabled=false;}};
$('logout').onclick=()=>{if(dirty&&!confirm('Yayımlanmamış dəyişikliklər itəcək. Çıxmaq istəyirsiniz?'))return;token='';location.reload();};
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
$('search').oninput=render;
function clearPreview(){if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl='';}photoFile=null;}
function openEditor(p){
 if(busy)return;clearPreview();editId=p?.id??null;$('editor-title').textContent=p?'Məhsulu redaktə et':'Yeni məhsul';
 $('collection').value=p?.collection==='Çantalar'?'Çantalar':'Yeni il';$('name').value=p?.name||'';$('price').value=p?.price??'';$('category').value=p?.category||'';$('code').value=p?.code||'Avtomatik yaradılacaq';$('photo').value='';
 $('preview').hidden=!p;if(p)$('preview').src=imgSrc(p);$('editor').showModal();
}
$('new').onclick=()=>openEditor(null);$('close').onclick=()=>$('editor').close();$('editor').addEventListener('close',clearPreview);
$('photo').onchange=()=>{clearPreview();const file=$('photo').files[0];if(!file)return;if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>20*1024*1024){$('photo').value='';alert('JPG, PNG və ya WebP, maksimum 20 MB.');return;}photoFile=file;previewUrl=URL.createObjectURL(file);$('preview').src=previewUrl;$('preview').hidden=false;};
async function compress(file){
 const bitmap=await createImageBitmap(file),scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.88));if(!blob||blob.type!=='image/webp')throw Error('WebP çevirmə alınmadı. Başqa brauzerdən istifadə edin.');return blob;
}
$('edit-form').onsubmit=async e=>{
 e.preventDefault();const button=e.submitter;button.disabled=true;
 try{
 const old=products.find(x=>x.id===editId),name=$('name').value.trim(),category=$('category').value.trim(),price=Number($('price').value);
 if(!name||!category||!Number.isFinite(price)||price<0||price>100000)throw Error('Ad, kateqoriya və qiyməti düzgün daxil edin.');
 if(!old&&!photoFile)throw Error('Yeni məhsul üçün şəkil seçin.');
 let id=old?.id||Date.now();while(!old&&products.some(p=>p.id===id))id++;
 let img=old?.img;
 if(photoFile){const blob=await compress(photoFile);img='assets/product-'+id+'-'+Date.now()+'.webp';uploads.set(img,{blob,url:URL.createObjectURL(blob)});}
 const p={...old,id,name,price:Math.round(price*100)/100,category,img,collection:$('collection').value,code:old?.code||String(id)};
 if(old)products=products.map(x=>x.id===id?p:x);else products.unshift(p);
 setDirty(true);render();$('editor').close();say('Dəyişiklik hazırdır. Canlı sayta göndərmək üçün Yayımla düyməsinə basın.');
 }catch(err){alert(err.message);}finally{button.disabled=false;}
};
async function blob64(blob){const a=new Uint8Array(await blob.arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s);}
$('publish').onclick=async()=>{
 if(busy||!dirty)return;setBusy(true);say('Dəyişikliklər yoxlanılır…');
 try{
 const ref=await api('/git/ref/heads/main');if(ref.object.sha!==baseHead)throw Error('GitHub-da başqa dəyişiklik olub. Dəyişiklikləri itirməmək üçün nəşr dayandırıldı. Kataloqu yenidən açıb dəyişiklikləri təkrar edin.');
 const commit=await api('/git/commits/'+baseHead),tree=[];
 const source='const PRODUCTS = '+JSON.stringify(products,null,2)+';\n';
 tree.push({path:'products.js',mode:'100644',type:'blob',content:source});
 const active=new Set(products.map(p=>p.img));for(const [path,u] of uploads){if(!active.has(path))continue;say('Şəkil yüklənir…');const b=await api('/git/blobs','POST',{content:await blob64(u.blob),encoding:'base64'});tree.push({path,mode:'100644',type:'blob',sha:b.sha});}
 const version=Date.now();for(const path of ['index.html','products.html','order.html']){const r=await api('/contents/'+path+'?ref='+baseHead);const html=dec(r.content).replace(/products\.js\?v=\d+/g,'products.js?v='+version);tree.push({path,mode:'100644',type:'blob',content:html});}
 say('Kataloq yayımlanır…');const t=await api('/git/trees','POST',{base_tree:commit.tree.sha,tree});const c=await api('/git/commits','POST',{message:'Update product catalog via Ilme admin',tree:t.sha,parents:[baseHead]});
 await api('/git/refs/heads/main','PATCH',{sha:c.sha,force:false});
 baseHead=c.sha;for(const u of uploads.values())URL.revokeObjectURL(u.url);uploads.clear();setDirty(false);render();say('Uğurla GitHub-a göndərildi. GitHub Pages yayımlaması tamamlandıqda canlı sayt yenilənəcək.');
 }catch(err){say(err.message+' Dəyişikliklər hələ bu pəncərədə saxlanılır.');}finally{setBusy(false);}
};
