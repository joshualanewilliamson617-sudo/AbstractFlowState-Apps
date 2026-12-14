// The only JavaScript a client site ships (inlined, about 2 KB). No libraries, no tracking.
// Mobile menu, "open now", tap-to-load map, and form sending (backend endpoint when set up,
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
if(!r.ok)throw 0;f.reset();msg.textContent='Thank you! We got your request and will reply soon.';btn.disabled=false;return}catch(err){}}
const lines=Object.entries(data).filter(([k])=>k!=='page').map(([k,v])=>k.replace(/_/g,' ')+': '+v).join('\\n');
const sub=({quote:'Quote request',booking:'Appointment request',catering:'Catering request'}[f.dataset.form]||'Website message')+' from '+get('name');
if(f.dataset.to){location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(lines);
msg.textContent='Your email app should open with your request filled in. Press send to finish. Or call us.'}
else msg.textContent='Sorry, this form could not send. Please call us.';btn.disabled=false})});
})();`;
