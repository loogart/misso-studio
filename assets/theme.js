// Apply the saved choice before the page paints; dark remains the default.
(function(){
 let theme='dark';
 try{if(localStorage.getItem('misso-theme')==='light')theme='light';}catch{}
 function apply(value){
  theme=value;document.documentElement.dataset.theme=value;
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',value==='light'?'#ffffff':'#111310');
  const toggle=document.querySelector('.theme-toggle');
  if(toggle){const label=value==='light'?'Switch to dark mode':'Switch to light mode';toggle.setAttribute('aria-label',label);toggle.setAttribute('title',label);toggle.setAttribute('aria-pressed',String(value==='light'));}
 }
 apply(theme);
 document.addEventListener('DOMContentLoaded',()=>{
  apply(theme);
  document.querySelector('.theme-toggle')?.addEventListener('click',()=>{
   apply(theme==='dark'?'light':'dark');
   try{localStorage.setItem('misso-theme',theme);}catch{}
  });
 });
})();
