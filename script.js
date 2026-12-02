// Keep the copyright year current on every page visit.
document.querySelectorAll('[data-current-year]').forEach(node=>{node.textContent=String(new Date().getFullYear());});
const dialog=document.querySelector('#contact');
const contactLink=document.querySelector('.contact-button');
const closeButton=document.querySelector('.close-button');
const form=dialog.querySelector('form');
const status=form.querySelector('.form-status');
let returnFocus=null;
function openContact(event){event?.preventDefault();returnFocus=document.activeElement;if(!dialog.open)dialog.showModal();document.body.classList.add('modal-open');}
contactLink.addEventListener('click',openContact);
closeButton.addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');returnFocus?.focus();});
if(location.hash==='#contact')openContact();
// Emit a confirmed lead before navigating; blockers must never block the thank-you page.
function showThankYou(){
 let navigated=false;
 const navigate=()=>{if(navigated)return;navigated=true;setTimeout(()=>location.assign('/thank-you/'),300);};
 setTimeout(navigate,1200);
 try{window.fbq?.('track','Lead');}catch{}
 try{
  window.dataLayer=window.dataLayer||[];
  window.dataLayer.push({event:'generate_lead',form_id:'misso_contact'});
  window.gtag?.('event','generate_lead',{send_to:'G-M4WKJD0VKL',form_id:'misso_contact',event_callback:navigate,event_timeout:1000});
 }catch{navigate();}
}
form.addEventListener('submit',async event=>{
 event.preventDefault();if(form.getAttribute('aria-busy')==='true'||!form.reportValidity())return;
 const button=form.querySelector('[type=submit]');button.disabled=true;button.textContent='Sending…';status.textContent='';form.setAttribute('aria-busy','true');
 let sent=false;const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),25000);
 try{
  const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'},signal:controller.signal});
  if(!response.ok){const data=await response.json().catch(()=>null);throw new Error(data?.errors?.map(error=>error.message).join(' ')||'We couldn’t send your message. Please try again.');}
  sent=true;status.textContent='Message sent. Taking you to your thank-you page…';button.textContent='Message sent';form.reset();showThankYou();
 }catch(error){status.textContent=error.name==='AbortError'?'The connection timed out. Please try again shortly.':error instanceof TypeError?'Couldn’t connect. Please check your connection and try again.':error.message;}
 finally{clearTimeout(timeout);if(!sent){button.disabled=false;button.textContent='Send message';form.removeAttribute('aria-busy');}}
});
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
const stage=document.querySelector('.art-stage');
const cursor=document.querySelector('.custom-cursor');
stage.addEventListener('pointermove',event=>{
 if(!finePointer.matches||event.pointerType==='touch')return;
 if(event.target.closest('a,button')){cursor.classList.remove('visible');stage.classList.remove('cursor-active');return;}
 stage.classList.add('cursor-active');cursor.classList.add('visible');cursor.style.transform=`translate(${event.clientX-8}px,${event.clientY-4}px)`;
 if(!reducedMotion.matches){const r=stage.getBoundingClientRect();stage.style.setProperty('--art-x',`${((event.clientX-r.left)/r.width-.5)*7}px`);stage.style.setProperty('--art-y',`${((event.clientY-r.top)/r.height-.5)*7}px`);}
});
stage.addEventListener('pointerleave',()=>{cursor.classList.remove('visible');stage.classList.remove('cursor-active');stage.style.setProperty('--art-x','0px');stage.style.setProperty('--art-y','0px');});
stage.addEventListener('pointerdown',()=>cursor.classList.add('is-down'));
document.addEventListener('pointerup',()=>cursor.classList.remove('is-down'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)cursor.classList.remove('visible');});

// Every discovery works on hover, keyboard, and a direct touch tap.
function discover(node,action){
 node.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch'&&finePointer.matches)action();});
 node.addEventListener('click',event=>{if(event.pointerType==='touch'||!finePointer.matches||event.detail===0)action();});
 node.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();action();}});
}
function holdInteraction(node,className){
 const set=active=>{node.classList.toggle(className,active);node.setAttribute('aria-pressed',String(active));};
 node.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch'&&finePointer.matches)set(true);});
 node.addEventListener('pointerleave',event=>{if(event.pointerType!=='touch')set(false);});
 node.addEventListener('click',event=>{if(event.pointerType==='touch'||!finePointer.matches||event.detail===0)set(!node.classList.contains(className));else set(true);});
 node.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();set(!node.classList.contains(className));}});
 node.addEventListener('blur',()=>set(false));
}
const parking=document.querySelector('.parking');
discover(parking,()=>{if(!reducedMotion.matches)parking.classList.toggle('is-toggled');});
const metro=document.querySelector('.metro-sign');let metroAnimation=null;
discover(metro,()=>{
 if(reducedMotion.matches)return;
 metroAnimation?.cancel();metroAnimation=metro.querySelector('.detail-visual').animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:1000,easing:'cubic-bezier(.45,0,.25,1)'});
});
for(const [selector,state] of [['.f1','is-away'],['.building','is-lowered'],['.music','is-jittering'],['.ludo-arm','is-teasing'],['.train-face','is-neutral']])holdInteraction(document.querySelector(selector),state);
for(const light of document.querySelectorAll('.house-window'))holdInteraction(light,'is-lit');
for(const selector of ['.cone','.bus'])holdInteraction(document.querySelector(selector),'is-lit');
const tree=document.querySelector('.tree');
function dipTree(){if(reducedMotion.matches||tree.classList.contains('is-retreating'))return;tree.classList.add('is-retreating');}
tree.addEventListener('click',dipTree);
tree.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();dipTree();}});
tree.querySelector('.tree-visual').addEventListener('animationend',()=>tree.classList.remove('is-retreating'));
reducedMotion.addEventListener('change',()=>tree.classList.remove('is-retreating'));

const poutine=document.querySelector('.poutine');let poutineTimer;
discover(poutine,()=>{if(reducedMotion.matches)return;clearTimeout(poutineTimer);poutine.classList.add('is-serving');poutineTimer=setTimeout(()=>poutine.classList.remove('is-serving'),2100);});
// Irregular, non-overlapping arrivals; bikes pass more often, with up to two in a row.
const travelers={plane:document.querySelector('.plane'),bike:document.querySelector('.bike')};
let tripTimer,tripAnimation,tripCount=0,lastTraveler='bike',bikeStreak=0;
const randomBetween=(min,max)=>min+Math.random()*(max-min);
function queueTrip(delay=randomBetween(700,2200)){
 clearTimeout(tripTimer);if(reducedMotion.matches||document.hidden)return;
 tripTimer=setTimeout(()=>{
  const name=tripCount===0?'plane':lastTraveler==='plane'||(bikeStreak<2&&Math.random()<.7)?'bike':'plane';
  const node=travelers[name];tripCount++;lastTraveler=name;bikeStreak=name==='bike'?bikeStreak+1:0;
  const ends=name==='plane'?[-650,540]:[-790,360];
  tripAnimation=node.animate([{transform:`translateX(${ends[0]}px)`},{transform:`translateX(${ends[1]}px)`}],{duration:name==='plane'?10000:randomBetween(6500,8000),easing:'linear'});
  tripAnimation.finished.then(()=>queueTrip()).catch(()=>{});
 },delay);
}
function restartTravel(){clearTimeout(tripTimer);tripAnimation?.cancel();queueTrip(500);}
reducedMotion.addEventListener('change',restartTravel);
document.addEventListener('visibilitychange',restartTravel);queueTrip(350);
// Morph only the egg’s extra right-hand lobe; the circular body stays fixed.
const eggPaths=[...document.querySelectorAll('.egg-drip > path')];
const eggBase=eggPaths[0].getAttribute('d');let eggFrame;
function renderEgg(time){
 if(reducedMotion.matches||document.hidden){eggPaths.forEach(path=>path.setAttribute('d',eggBase));return;}
 const drip=(1-Math.cos(time/8000*Math.PI*2))*15;
 const shape=eggBase.replace('V156.579C884.461 172.966 897.739 186.244 914.126 186.244C930.506 186.244 943.785 172.966 943.785 156.579',`V${156.579+drip}C884.461 ${172.966+drip} 897.739 ${186.244+drip} 914.126 ${186.244+drip}C930.506 ${186.244+drip} 943.785 ${172.966+drip} 943.785 ${156.579+drip}`);
 eggPaths.forEach(path=>path.setAttribute('d',shape));eggFrame=requestAnimationFrame(renderEgg);
}
function restartEgg(){cancelAnimationFrame(eggFrame);eggFrame=requestAnimationFrame(renderEgg);}
reducedMotion.addEventListener('change',restartEgg);document.addEventListener('visibilitychange',restartEgg);restartEgg();
for(const name of document.querySelectorAll('.artist-name')){
 const artist=name.closest('.artist');
 name.addEventListener('click',()=>{const revealed=!artist.classList.contains('is-revealed');document.querySelectorAll('.artist').forEach(other=>{other.classList.remove('is-revealed');other.querySelector('.artist-name').setAttribute('aria-expanded','false');});artist.classList.toggle('is-revealed',revealed);name.setAttribute('aria-expanded',String(revealed));});
}
document.addEventListener('pointerdown',event=>{if(!event.target.closest('.artist'))document.querySelectorAll('.artist').forEach(artist=>{artist.classList.remove('is-revealed');artist.querySelector('.artist-name').setAttribute('aria-expanded','false');});});
