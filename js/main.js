const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const wa=t=>`https://wa.me/${CFG.waNumber}?text=${encodeURIComponent(t)}`;
const IMG=Object.fromEntries(IMAGES.map(i=>[i.id,i]));
const total=GROUPS.reduce((n,g)=>n+g.s.length,0);

/* bindings */
$$('[data-cfg]').forEach(e=>e.textContent=CFG[e.dataset.cfg]);
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
const tel='tel:+'+CFG.waNumber;
['callBtn','call2','call3','dCall'].forEach(id=>$('#'+id).href=tel);
$('#dWa').href=wa('Hello HV Interior, I would like to discuss my project.');$('#dWa').target='_blank';$('#dWa').rel='noopener';
$('#mapBtn').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('HV Interior '+CFG.address);
$('#yr').textContent=new Date().getFullYear();

/* menu */
const bar=$('#top'),burger=$('#burger');
const setMenu=o=>{bar.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.body.classList.toggle('noscroll',o&&matchMedia('(max-width:899px)').matches)};
burger.onclick=()=>setMenu(!bar.classList.contains('open'));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('scroll',()=>bar.classList.toggle('stuck',scrollY>8),{passive:true});

/* facts row */
const facts=[...CFG.stats.map(s=>[s.n,s.l]),[total,'design services'],['Turnkey','concept to handover'],['Mavdi','studio in Rajkot']];
$('#facts').innerHTML=facts.map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('');

/* hero pins */
$('#pins').innerHTML=PINS.map((p,i)=>`<button class="pin${i?'':' on'}" data-i="${i}" style="left:${p.x}%;top:${p.y}%" aria-label="${p.t}"></button>`).join('');
const setPin=i=>{$$('.pin').forEach((b,j)=>b.classList.toggle('on',j===i));$('#pnT').textContent=PINS[i].t;$('#pnD').textContent=PINS[i].d};
$$('.pin').forEach(b=>b.onclick=()=>setPin(+b.dataset.i));setPin(0);

/* lightbox */
let list=[],cur=0,last;const lb=$('#lb');
const src=(id,t)=>`assets/img/${t?'t/':''}${id}.webp`;
const lbShow=i=>{cur=(i+list.length)%list.length;const m=IMG[list[cur]];
  $('#lbImg').src=src(m.id);$('#lbImg').alt=m.t;$('#lbCap').textContent=m.t;$('#lbNo').textContent=`${cur+1} / ${list.length}`;
  [cur+1,cur-1].forEach(k=>new Image().src=src(IMG[list[(k+list.length)%list.length]].id))};
const lbOpen=(l,i)=>{last=document.activeElement;list=l;lb.hidden=false;document.body.classList.add('noscroll');lbShow(i);$('#lbX').focus()};
const lbClose=()=>{lb.hidden=true;document.body.classList.remove('noscroll');last&&last.focus()};
$('#lbX').onclick=lbClose;$('#lbP').onclick=()=>lbShow(cur-1);$('#lbN').onclick=()=>lbShow(cur+1);
lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='FIGURE')lbClose()});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')lbShow(cur-1);if(e.key==='ArrowRight')lbShow(cur+1)});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>45)lbShow(cur+(d<0?1:-1))});

/* gallery: every tile is the same 4:5 frame */
const chips=$('#chips'),grid=$('#grid');
chips.innerHTML=CATS.map((c,i)=>`<button role="tab" aria-selected="${i===0}" data-c="${c[0]}">${c[1]}</button>`).join('');
const render=c=>{
  const items=IMAGES.filter(i=>c==='all'||i.cat===c),ids=items.map(i=>i.id);
  grid.innerHTML=items.map((m,i)=>`<button class="tile pebble" data-i="${i}" aria-label="View: ${m.t}"><img loading="${i<4?'eager':'lazy'}" decoding="async" src="${src(m.id,1)}" alt="${m.t}" width="640" height="800" style="object-position:${m.pos}"></button>`).join('');
  grid.insertAdjacentHTML('beforeend','<a class="tile ctile pebble" href="#enquire">Like what you see?<span>Start your project</span></a>');
  $$('button.tile',grid).forEach(b=>b.onclick=()=>lbOpen(ids,+b.dataset.i));
};
chips.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',chips).forEach(x=>x.setAttribute('aria-selected',x===b));render(b.dataset.c)});
render('all');

/* services */
$('#svcCount').textContent=`${total} services, all from one studio.`;
const tabs=$('#svcTabs'),panel=$('#svcPanel');
tabs.innerHTML=GROUPS.map((g,i)=>`<button role="tab" aria-selected="${i===0}" data-i="${i}">${g.k}</button>`).join('');
const setGroup=i=>{const g=GROUPS[i];$$('button',tabs).forEach((b,j)=>b.setAttribute('aria-selected',j===i));
  panel.innerHTML=`<p>${g.d}</p><ul>${g.s.map(s=>`<li>${s}</li>`).join('')}</ul>`};
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setGroup(+b.dataset.i)});setGroup(0);

/* swatches */
$('#swatches').innerHTML=SWATCH.map(s=>`<div class="sw"><i style="background:${s.c}"></i><b>${s.n}</b><span>${s.u}</span></div>`).join('');

/* enquiry */
const NEEDS=["Full home","One room","Kitchen","Bedroom","Living room","Office","Restaurant or shop","Refurbishment"];
$('#needs').innerHTML=NEEDS.map(n=>`<label class="chip"><input type="checkbox" name="Need" value="${n}"><span>${n}</span></label>`).join('');
const f=$('#f'),err=$('#err');
f.addEventListener('submit',e=>{
  e.preventDefault();err.textContent='';$$('.bad',f).forEach(x=>x.classList.remove('bad'));
  const n=f.Name,m=f.Mobile;
  if(!n.value.trim()){n.classList.add('bad');n.focus();err.textContent='Please enter your name.';return}
  if(!/^\+?[\d\s-]{10,14}$/.test(m.value.trim())){m.classList.add('bad');m.focus();err.textContent='Enter a valid 10 digit mobile number.';return}
  const needs=$$('input[name=Need]:checked',f).map(x=>x.value).join(', ');
  const L=['*New enquiry for HV Interior*',`*Name:* ${n.value.trim()}`,`*Mobile:* ${m.value.trim()}`];
  if(needs)L.push(`*Needs:* ${needs}`);
  ['Location','Budget','Notes'].forEach(k=>{const v=f[k].value.trim();if(v)L.push(`*${k}:* ${v}`)});
  window.open(wa(L.join('\n')),'_blank','noopener');
});
