// The only JavaScript a client site ships (inlined, about 2 KB). No libraries, no tracking.
// Mobile menu, "open now", tap-to-load map, store cart, booking times, cookie notice, and form sending (backend endpoint when set up,
// otherwise the visitor's email app opens with the request filled in).
export const RUNTIME_JS = `(()=>{const d=document;
const mb=d.querySelector('.menu-btn'),mn=d.getElementById('mnav');
if(mb&&mn){mb.addEventListener('click',()=>{const o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
mn.addEventListener('click',e=>{if(e.target.closest('a')){mn.classList.remove('open');mb.setAttribute('aria-expanded','false')}})}
const hs=d.querySelector('[data-hours]');
if(hs){try{const H=JSON.parse(hs.dataset.hours),n=new Date(),day=(n.getDay()+6)%7;
const r=hs.querySelector('tr[data-day="'+day+'"]');if(r)r.classList.add('today');
const o=hs.querySelector('[data-open-now]');if(o&&Array.isArray(H)){const t=H[day],m=n.getHours()*60+n.getMinutes(),
mm=s=>{const p=s.split(':');return p[0]*60+ +p[1]};let op=false;
if(t){const a=mm(t[0]),b=mm(t[1]);op=b>a?(m>=a&&m<b):m>=a}
const y=H[(day+6)%7];if(!op&&y){const a=mm(y[0]),b=mm(y[1]);if(b<=a&&m<b)op=true}o.textContent=op?'Open now':'Closed now';o.hidden=false}}catch(e){}}
const td=(()=>{const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0')})();
d.querySelectorAll('[data-expires]').forEach(x=>{if(x.dataset.expires<td){x.hidden=true;const s=x.closest('section');if(s&&s.querySelector('.coupon')===x)s.hidden=true}});
d.querySelectorAll('[data-events]').forEach(l=>{if(![...l.children].some(li=>!li.hidden)){const n=l.parentElement.querySelector('[data-none]');if(n)n.hidden=false}});
d.addEventListener('click',e=>{const b=e.target.closest('[data-load-map]');if(!b)return;const m=b.closest('[data-map]');if(!m)return;
const f=d.createElement('iframe');f.src='https://maps.google.com/maps?q='+m.dataset.map+'&output=embed';f.title='Map';f.loading='lazy';
f.referrerPolicy='no-referrer-when-downgrade';m.replaceChildren(f);m.style.padding='0'});
const money=c=>'$'+(c/100).toFixed(2);
const cs=(()=>{let m=[];try{m=JSON.parse(sessionStorage.getItem('c43-cart')||'[]');if(!Array.isArray(m))m=[]}catch(e){m=[]}return{get:()=>m,set:v=>{m=v;try{sessionStorage.setItem('c43-cart',JSON.stringify(v))}catch(e){}}}})();
const shop=d.querySelector('[data-cart]');
const drawCart=()=>{if(!shop)return;const items=cs.get(),ul=shop.querySelector('[data-cart-list]');ul.replaceChildren();let tot=0;
items.forEach((it,i)=>{tot+=it.p*it.q;const li=d.createElement('li'),nm=d.createElement('span'),pr=d.createElement('span');
nm.textContent=it.q+' × '+it.n+(it.o?' ('+it.o+')':'');pr.textContent=it.p?money(it.p*it.q):'';
const q=(t,dl,lab)=>{const b=d.createElement('button');b.type='button';b.className='cq';b.textContent=t;b.dataset.cq=i;b.dataset.d=dl;b.setAttribute('aria-label',lab+' '+it.n);return b};
li.append(nm,pr,q('−',-1,'One less'),q('+',1,'One more'));ul.append(li)});
shop.querySelector('[data-cart-total]').textContent=money(tot);
shop.querySelector('[data-cart-empty]').hidden=items.length>0;ul.hidden=!items.length;
const o=shop.querySelector('[data-order]');if(o)o.value=items.map(it=>it.q+' x '+it.n+(it.o?' ('+it.o+')':'')+(it.p?' '+money(it.p*it.q):'')).join('; ');
const ot=shop.querySelector('[data-order-total]');if(ot)ot.value=money(tot);
const sb=shop.querySelector('form [type=submit]');if(sb)sb.disabled=!items.length};
d.addEventListener('click',e=>{const a=e.target.closest('[data-add-cart]');if(a){const c=a.closest('[data-prod]');if(!c)return;
const o=[...c.querySelectorAll('select[data-opt]')].map(s=>s.dataset.opt+': '+s.value).join(', ');
const items=cs.get().slice(),k=c.dataset.prod+'|'+o,f=items.find(x=>x.k===k);
if(f)f.q=Math.min(99,f.q+1);else items.push({k:k,n:c.dataset.name,p:+c.dataset.price||0,o:o,q:1});cs.set(items);drawCart();
const m=c.querySelector('[data-added]');if(m){m.textContent='Added to your order';setTimeout(()=>{m.textContent=''},2500)}return}
const q=e.target.closest('[data-cq]');if(q){const items=cs.get().slice(),i=+q.dataset.cq,it=items[i];if(it){it.q=Math.min(99,it.q+ +q.dataset.d);if(it.q<1)items.splice(i,1)}cs.set(items);drawCart()}});
drawCart();
d.querySelectorAll('form[data-booking]').forEach(f=>{let R;try{R=JSON.parse(f.dataset.booking)}catch(e){return}
const di=f.querySelector('[name=date]'),box=f.querySelector('[data-slots]'),tv=f.querySelector('[data-slot-val]');if(!di)return;
const iso=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
const mx=new Date();mx.setDate(mx.getDate()+(R.ahead||30));di.min=iso(new Date());di.max=iso(mx);
if(!box||!tv)return;
const mm=s=>{const p=s.split(':');return p[0]*60+ +p[1]};
const fmt=m=>{const h=Math.floor(m/60);return ((h+11)%12+1)+':'+String(m%60).padStart(2,'0')+(h<12?' AM':' PM')};
const show=()=>{tv.value='';box.replaceChildren();const v=di.value;const msg=t=>{const p=d.createElement('p');p.className='muted';p.textContent=t;box.append(p)};
if(!v){msg('Pick a day to see open times.');return}
const P=v.split('-').map(Number),wd=(new Date(P[0],P[1]-1,P[2]).getDay()+6)%7,h=(R.hours||[])[wd];
if(!h||(R.off||[]).indexOf(v)>=0){msg('Closed that day. Pick another day.');return}
const earliest=Date.now()+(R.lead||0)*3600e3,step=R.step||30;let a=mm(h[0]),b=mm(h[1]);if(b<=a)b=24*60;let any=false;
for(let t=a;t+step<=b;t+=step){const at=new Date(P[0],P[1]-1,P[2],Math.floor(t/60),t%60).getTime();if(at<earliest)continue;any=true;
const bt=d.createElement('button');bt.type='button';bt.className='slot';bt.textContent=fmt(t);bt.dataset.t=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');bt.setAttribute('aria-pressed','false');box.append(bt)}
if(!any)msg('No open times left that day. Pick another day.')};
di.addEventListener('change',show);show();
box.addEventListener('click',e=>{const bt=e.target.closest('.slot');if(!bt)return;box.querySelectorAll('.slot').forEach(x=>x.setAttribute('aria-pressed',String(x===bt)));tv.value=bt.dataset.t})});
const ck=d.querySelector('[data-cookie]');if(ck){let ok=false;try{ok=localStorage.getItem('c43-cookie-ok')==='1'}catch(e){}if(!ok)ck.hidden=false;
ck.addEventListener('click',e=>{if(!e.target.closest('[data-cookie-ok]'))return;ck.hidden=true;try{localStorage.setItem('c43-cookie-ok','1')}catch(e){}})}
d.querySelectorAll('form[data-form]').forEach(f=>{f.addEventListener('submit',async e=>{e.preventDefault();
const msg=f.querySelector('.form-msg'),fd=new FormData(f),get=k=>(fd.get(k)||'').toString().trim();
if(get('website'))return;
f.querySelectorAll('[aria-invalid]').forEach(i=>i.removeAttribute('aria-invalid'));
const bad=[];if(!get('name'))bad.push('name');if(!get('phone')&&!get('email'))bad.push('phone');
f.querySelectorAll('[data-req]').forEach(i=>{if(i.type==='checkbox'?!i.checked:!i.value.trim())bad.push(i.name)});
const em=get('email');if(em&&!/^[^\\s@]+@[^\\s@]+\\.[a-z]{2,}$/i.test(em))bad.push('email');
if(bad.length){bad.forEach(k=>{const i=f.querySelector('[name="'+k+'"]');if(i)i.setAttribute('aria-invalid','true')});
msg.textContent=bad.includes('email')&&get('email')?'Please check the email address.':bad.some(k=>!['name','phone','email'].includes(k))&&get('name')&&(get('phone')||get('email'))?'Please answer the questions marked with *.':'Please add your name and a phone number or email.';
const first=f.querySelector('[aria-invalid]');if(first)first.focus();return}
const data={};fd.forEach((v,k)=>{if(k!=='website'&&v!=='')data[k]=v.toString()});data.page=location.href;data.type=f.dataset.form;
const btn=f.querySelector('[type=submit]');btn.disabled=true;
if(f.dataset.endpoint){try{const r=await fetch(f.dataset.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
if(!r.ok)throw 0;f.reset();if(f.dataset.form==='order'){cs.set([]);drawCart()}msg.textContent='Thank you! We got your request and will reply soon.';btn.disabled=f.dataset.form==='order';return}catch(err){}}
const lines=Object.entries(data).filter(([k])=>k!=='page').map(([k,v])=>k.replace(/_/g,' ')+': '+v).join('\\n');
const sub=({quote:'Quote request',booking:'Appointment request',catering:'Catering request',order:'Order'}[f.dataset.form]||'Website message')+' from '+get('name');
if(f.dataset.sms){location.href='sms:'+f.dataset.sms+'?&body='+encodeURIComponent(sub+'\\n'+lines);
msg.textContent='Your text app should open with your order filled in. Press send to finish. Or call us.'}
else if(f.dataset.to){location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(lines);
msg.textContent='Your email app should open with your request filled in. Press send to finish. Or call us.'}
else msg.textContent='Sorry, this form could not send. Please call us.';btn.disabled=false})});
})();`;
