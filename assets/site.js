{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,$=id=>document.getElementById(id);

/* nav: glass on scroll, menu on small screens */
const nav=$('nav');
const onScroll=()=>nav.classList.toggle('on',scrollY>24);
addEventListener('scroll',onScroll,{passive:true});onScroll();
{const mb=$('menu');if(mb){mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
 document.querySelectorAll('.panel a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false');}));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus();}});}}

/* hero parallax: the sculpture follows the pointer and drifts with the scroll */
{const par=$('par');if(!still&&par){let tx=0,ty=0,x=0,y=0,sy=0,raf=0;
 const loop=()=>{x+=(tx-x)*.06;y+=(ty-y)*.06;par.style.transform=`translate3d(${x.toFixed(2)}px,${(y+sy).toFixed(2)}px,0)`;raf=(Math.abs(tx-x)+Math.abs(ty-y)>.05)?requestAnimationFrame(loop):0;};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(loop);};
 if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*-16;ty=(e.clientY/innerHeight-.5)*-12;kick();},{passive:true});
 addEventListener('scroll',()=>{sy=Math.min(innerHeight,scrollY)*.12;kick();},{passive:true});}}

/* counters: real value is in the HTML */
const fmt=(v,el)=>{const d=+(el.dataset.dec||0);let s=el.dataset.sep||d?v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):String(Math.round(v));return (el.dataset.pre||'')+s+(el.dataset.suf||'');};
const count=el=>{if(still)return;const to=+el.dataset.count,t0=performance.now(),dur=1700;
 const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-(1-k)**4;el.textContent=fmt(to*e,el);if(k<1)requestAnimationFrame(step);else el.textContent=fmt(to,el);};requestAnimationFrame(step);};

/* reveal */
const seen=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;const el=e.target;el.classList.add('in');el.querySelectorAll('[data-count]').forEach(count);if(el.matches('[data-count]'))count(el);seen.unobserve(el);}},{threshold:.06,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el=>seen.observe(el));

/* step switching */
{const dg=$('dg'),steps=[...document.querySelectorAll('.step')];if(dg){
 const so=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){steps.forEach(s=>s.classList.toggle('on',s===e.target));dg.dataset.s=e.target.dataset.i;}}},{rootMargin:matchMedia('(max-width:900px)').matches?'-62% 0px -34% 0px':'-45% 0px -45% 0px'});
 steps.forEach(s=>so.observe(s));}}

/* contact forms (page and dialog): sent by Web3Forms to the ARCHE inbox */
{const KEY='a7bc8398-b7ab-446f-b723-8b00a15fee6b',MAIL='contact@archestrategicllc.com';
 const bind=(p,label)=>{const fm=$(p);if(!fm)return;
 fm.addEventListener('submit',async e=>{e.preventDefault();
  const nm=$(p+'_name'),em=$(p+'_email'),btn=$(p+'_btn'),note=$(p+'_note');
  let ok=true;[nm,em].forEach(x=>{const bad=!x.value.trim()||(x.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x.value));x.classList.toggle('bad',bad);if(bad)ok=false;});
  note.classList.toggle('err',!ok);if(!ok){note.textContent='Please add your name and a valid email.';fm.querySelector('.bad').focus();return;}
  const d=Object.fromEntries(new FormData(fm));if(d._honey)return;
  btn.disabled=true;btn.textContent='Sending\u2026';note.textContent='';
  const body={access_key:KEY,subject:'Valuation request: '+(d.case||d.name),from_name:'ARCHE website',replyto:d.email,botcheck:'',
   name:d.name,email:d.email,role:d.role||'-',claim_type:d.claim||'-',case_or_company:d.case||'-',case_stage:d.stage||'-',estimated_amount:d.duties||'-',message:d.message||'-',page:location.pathname,source:label};
  try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});
   const j=await r.json();if(!r.ok||!j.success)throw 0;
   fm.reset();btn.textContent='Request received';note.textContent='Thank you. ARCHE will reply in writing.';
  }catch(_){btn.disabled=false;btn.textContent='Request my valuation';note.classList.add('err');note.innerHTML='Sending failed. Please write to <a href="mailto:'+MAIL+'">'+MAIL+'</a>.';}
 });};
 bind('f','page form');bind('f2','popup');
 /* every "Request a valuation" link opens the dialog; without dialog support it scrolls to the form itself */
 const vd=$('vd');
 document.querySelectorAll('a[href="#contact"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();nav.classList.remove('open');
  if(vd.showModal){if(!vd.open)vd.showModal();setTimeout(()=>$('f2_name').focus({preventScroll:true}),60);}
  else $('f').scrollIntoView({behavior:'smooth',block:'center'});}));
 $('vx').addEventListener('click',()=>vd.close());
 vd.addEventListener('click',e=>{if(e.target!==vd)return;const r=vd.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)vd.close();});
}
}
