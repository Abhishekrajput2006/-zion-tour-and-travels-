const up=document.body.dataset.up||'',still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const dlg=document.createElement('dialog');dlg.className='zm';document.body.append(dlg);
const WA='91961281264';/* WhatsApp number: country code + number, no + or spaces */
const SVC={'visa-services':'Visa Services (VFS)','flight-and-hotel-bookings':'Flight & Hotel Bookings','corporate-and-group-travel':'Group & Corporate Travel'};
function enquire(subject,job){const f=(n,t='text',x='')=>`<label>${n}<input name="${n}" type="${t}" required ${x}></label>`;
const third=job?'Role you want':/Visa|Flight|Corporate|Services/.test(subject)?'Destination / details':'Destination';
dlg.innerHTML=`<button class="x" aria-label="Close">×</button><h2></h2><form class="zf">${f('Name','text','autocomplete="name"')}${f('Phone','tel','inputmode="tel" autocomplete="tel" pattern="\\+?[0-9 \\-]{8,16}" title="Enter a valid phone number"')}${f(third)}<label>${job?'Experience':'Message'}<textarea name="Message" rows="3"></textarea></label><button>${job?'Apply':'Send enquiry'} on WhatsApp</button><small>This opens WhatsApp with your details filled in.</small></form>`;
dlg.querySelector('h2').textContent=subject.replace('Enquiry: ','Enquire about ').replace('Website enquiry','Send an enquiry');const fm=dlg.querySelector('form');fm.dataset.subject=subject;if(job)fm.dataset.job='1';dlg.querySelector('.x').onclick=()=>dlg.close();dlg.showModal()}
document.addEventListener('click',e=>{if(e.target===dlg)return dlg.close();const t=e.target.closest('[data-enq]');if(t){e.preventDefault();enquire(t.dataset.enq,t.dataset.job);return}
const a=e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
const m=(a.getAttribute('href')||'').match(/(?:^|\/)(visa-services|flight-and-hotel-bookings|corporate-and-group-travel)\/?(?:index\.html)?(?:[?#].*)?$/);
if(m){e.preventDefault();const txt=a.textContent.replace(/\s+/g,' ').trim();enquire('Enquiry: '+(txt==='Services'?'Travel Services':SVC[m[1]]))}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-enq][role="button"]')){e.preventDefault();e.target.click()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;let text;
if(f.classList.contains('zf')){const d=[...new FormData(f)].filter(([k,v])=>String(v).trim()),sub=f.dataset.subject||'Website enquiry',what=sub.replace(/^Enquiry: /,'');
const intro=f.dataset.job?'Hello Zion Tour And Travel, I would like to apply for a job with you.':sub==='Website enquiry'?'Hello Zion Tour And Travel, I would like to enquire about a tour package.':`Hello Zion Tour And Travel, I would like to enquire about ${what}.`;
text=intro+'\n\n'+d.map(([k,v])=>k+': '+v).join('\n')}
else{const d=[...f.elements].filter(x=>x.value&&x.type!=='submit'&&x.type!=='button').map(x=>(x.getAttribute('aria-label')||x.placeholder||x.name||'Detail')+': '+x.value);text='Hello Zion Tour And Travel, please keep me updated with your offers.\n\n'+d.join('\n')}
const url='https://wa.me/'+WA+'?text='+encodeURIComponent(text),w=window.open(url,'_blank');if(!w){location.href=url;return}
if(f.classList.contains('zf')){f.outerHTML=`<div class="zok"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 14-16"/></svg><h3>Opening WhatsApp…</h3><p>Press Send in WhatsApp to share your details with us.</p><a class="zbtn" target="_blank" rel="noopener" href="${url}">Open WhatsApp again</a></div>`}else f.reset()});
const m=document.getElementById('zm'),b=document.getElementById('zmb');b&&(b.onclick=()=>m.classList.toggle('open'));
document.querySelectorAll('button').forEach(x=>{const t=x.textContent.trim(),n=x.nextElementSibling;
if(/Customize Your Trip|Get Quote|Group Enquiry/.test(t)){x.dataset.enq='Website enquiry';if(/Group/.test(t))(x.closest('a')||x).dataset.z='grp'}
else if(t.endsWith('?')&&n)x.onclick=()=>{n.style.cssText=n.dataset.o?'':'display:block;max-height:none;height:auto;opacity:1;grid-template-rows:1fr';n.dataset.o=n.dataset.o?'':'1'}});
document.querySelectorAll('.hs').forEach(h=>{const s=[...h.querySelectorAll('.hs-s')],dots=h.querySelector('.hs-d'),cap=h.querySelector('.hs-cap');
if(s.length<2||!dots){s[0]&&s[0].classList.add('on');return}
let i=-1,timer,hov=0;
const show=()=>{if(!cap)return;const a=s[i].dataset;if(!a.n)return;cap.replaceChildren();const b=document.createElement('b'),t=document.createElement('i'),l=document.createElement('a');b.textContent=a.n;t.textContent=a.t||'';l.textContent=(a.l||'Explore '+a.n)+' \u2192';l.href=up+(a.u||'#');cap.append(b,t,l);cap.classList.remove('cap-in');void cap.offsetWidth;cap.classList.add('cap-in')};
const next=()=>{clearTimeout(timer);still||(timer=setTimeout(()=>hov?next():go(i+1),5500))};
const go=(n,d)=>{n=(n+s.length)%s.length;if(n===i)return;const o=i;h.classList.toggle('rev',(d||1)<0);s.forEach((x,k)=>{x.classList.remove('out');x.classList.toggle('on',k===n);k===o&&x.classList.add('out')});i=n;[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));show();next()};
s.forEach((x,k)=>{const d=document.createElement('button');d.ariaLabel='Slide '+(k+1);d.onclick=()=>go(k,k<i?-1:1);dots.append(d)});
h.querySelector('.p').onclick=()=>go(i-1,-1);h.querySelector('.n').onclick=()=>go(i+1,1);
h.onmouseenter=()=>hov=1;h.onmouseleave=()=>hov=0;
let x0;h.ontouchstart=e=>x0=e.touches[0].clientX;h.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0;Math.abs(dx)>50&&go(i+(dx<0?1:-1),dx<0?1:-1)};go(0)});
if(!still&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>{t.classList.remove('rv','in');t.style.transitionDelay=''},1200)}}),{threshold:0,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('main h2,main h3,main section,main article,main figure,main table,main form,main section>div,.zd-row,.zd-cta,.zc,.z-extra,.z2>div,.zn>*,footer .grid>div').forEach((el,k)=>{if(el.closest('.hs,dialog,[class*="snap-x"],[class*="overflow-x-auto"],[class*="overflow-x-scroll"]')||el.classList.contains('rv'))return;el.classList.add('rv');el.style.transitionDelay=(k%3)*.08+'s';io.observe(el)})}
const nav=document.querySelector('.mb');nav&&nav.querySelectorAll('a,button').forEach((a,k)=>a.addEventListener('click',()=>{nav.style.setProperty('--i',k);nav.querySelectorAll('.on').forEach(o=>o.classList.remove('on'));a.classList.add('on')}));

/* v5: clickable service cards, hover helpers */
{const CARD={'Visa Assistance':'Visa Assistance','Customized Tour Packages':'Customised Tour Packages','Global Travel Network':'International Tour Packages'};
document.querySelectorAll('main h3').forEach(h=>{const t=h.textContent.trim();let k=CARD[t];const inCg=h.closest('.cg');
if(!k&&inCg&&inCg.previousElementSibling&&/kind of trip/i.test(inCg.previousElementSibling.textContent))k=t;
if(!k)return;const c=h.closest('article,[class*="rounded-2xl"]');if(!c||c.dataset.enq)return;c.dataset.enq='Enquiry: '+k;c.tabIndex=0;c.setAttribute('role','button');c.style.cursor='pointer'})}
if(!still){const mark=()=>{document.querySelectorAll('main article,main [class*="rounded-2xl"],main [class*="rounded-xl"],main [class*="rounded-3xl"],footer [class*="rounded-"]').forEach(el=>{
if(el.closest('.hs,dialog,.zd-cta')||el.matches('img,button,input,textarea,.zbtn,.zbtn-o')||/transform/.test(el.getAttribute('style')||'')||/hover:-translate|hover-scale|hover:scale/.test(el.className)||el.closest('[class*="snap-x"],[class*="overflow-x-auto"]'))return;
const r=el.getBoundingClientRect();if(r.width>720||r.height>520||r.width<110||r.height<36)return;el.classList.add('hv')});
document.querySelectorAll('main img').forEach(im=>{let p=im.parentElement;for(let i=0;i<3&&p;i++,p=p.parentElement){if(/overflow-hidden/.test(p.className)&&p.querySelectorAll('img').length===1){p.classList.add('zi');break}}})};
document.readyState==='complete'?mark():addEventListener('load',mark)}
