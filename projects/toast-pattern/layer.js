/* Toast pattern v2 — the layer (11 Dec 2026). Draws nothing of its own: it sets the two DS switches on <html> and fires the DS toast.
     data-toast-style = the panel's style (white = no attribute, today's toast) · data-toast-place = "br" for bottom right on desktop
     wishlist → DG_wishlist.toggle on the first wishlist button in view (fills it; "Added", Create a Collection) · removed → toggled twice (Undo)
     bag → DG_toast "Added to Bag", View Bag · product → the DS .toast--prod (thumbnail) · none → the hearts are live, tap one
   Shopping agent page: loads toast.js + wishlist.js if the page hasn't (the re-open toast .ai-dbar is the agent's own, styled by the same switch).
   App (C.app): the web chrome goes and the DS app chrome comes in (assets/ds/app-chrome.js, as the AI badge prototype), and the toast is the
   DS app toast (.toast--app.toast--app-glass, iOS 26) 16 above the tab bar, or above the sticky Add to bag on the PDP.
   Shell protocol: {protoReady} once the toast is up · {protoPing} → {protoPong,h} · {toastReplay} fires it again. */
(function(){
  const C=window.TOASTCFG||{};const HOLD=C.hold?864e5:6000;
  const ME=(document.currentScript&&document.currentScript.src)||location.href;
  const ROOT=new URL('../../',ME).href,DS=ROOT+'assets/ds/';
  const html=document.documentElement;
  if(!html.getAttribute('data-brand'))html.setAttribute('data-brand',C.brand||'debenhams');
  if(C.style&&C.style!=='white')html.setAttribute('data-toast-style',C.style);else html.removeAttribute('data-toast-style');
  if(C.place==='br'&&!C.app)html.setAttribute('data-toast-place','br');else html.removeAttribute('data-toast-place');
  window.DG_WISH_OPTS=Object.assign(window.DG_WISH_OPTS||{},{ms:HOLD});
  const BM=['boohooman','karenmillen','brandroom','trainingdept'];
  const wIcon=()=>DS+'icons/lib/'+(BM.includes(C.brand)?'icon-bookmark':'icons-wishlist')+'.svg';
  const load=src=>new Promise(r=>{const s=document.createElement('script');s.src=src;s.onload=s.onerror=r;document.head.appendChild(s)});
  async function need(){if(!window.DG_toast)await load(DS+'toast.js');if(!window.DG_wishlist)await load(DS+'wishlist.js');if(C.app&&!window.DG_appTop)await load(DS+'app-chrome.js')}
  const inView=el=>{const r=el.getBoundingClientRect();return r.width&&r.top>80&&r.bottom<innerHeight-160};
  const btns=()=>[...document.querySelectorAll('[aria-label="Add to wishlist"],[aria-label="Remove from wishlist"]')].filter(b=>!b.closest('[data-app-top],[data-app-tabbar],.hd'));
  /* the wishlist first-use flows (onboarding modal, Add to Collections) would open instead of the toast: start every run as a returning shopper with no collections */
  function freshWish(){const W=window.DG_wishlist;if(!W)return;try{W.reset&&W.reset();W.setState&&W.setState('seen')}catch(e){}}

  /* ---------- App view ---------- */
  function appChrome(){if(!C.app||!window.DG_appTop)return;
    document.querySelectorAll('[data-app-top],[data-app-tabbar]').forEach(n=>n.remove());
    const st=document.getElementById('app-x')||document.head.appendChild(Object.assign(document.createElement('style'),{id:'app-x'}));
    const tab=C.page==='pdp'?null:'shop';
    st.textContent=`.hd-bar,.hd-nav,nav.bc,.pgfoot,body>footer,#app>footer,.ftr,.ft{display:none!important}.hd{border:0!important;box-shadow:none!important}
      ${tab?'body{padding-bottom:84px!important}':''}[data-app-tabbar]{position:fixed!important;left:0;right:0;bottom:0;z-index:60}`;
    document.body.insertAdjacentHTML('afterbegin',DG_appTop('flow',{base:ROOT}));
    if(tab)document.body.insertAdjacentHTML('beforeend',DG_appTabbar(C.brand,tab,{base:ROOT}))}
  function appBottom(){const t=document.querySelector('[data-app-tabbar]');if(t){const r=t.getBoundingClientRect();if(r.height)return Math.round(innerHeight-r.top)+16}
    return window.DG_toastBottom?DG_toastBottom():16}
  function appToast(msg,act,img){document.querySelectorAll('[data-tp-app]').forEach(x=>x.remove());
    const t=document.createElement('div');t.className='toast toast--app toast--app-glass';t.setAttribute('role','status');t.setAttribute('data-tp-app','');
    t.innerHTML=(img?`<img class="toast-img" src="${img}" alt="" style="width:28px;height:42px;object-fit:cover;border-radius:4px;flex:none">`:`<img class="toast-ic" src="${wIcon()}" alt="">`)+`<span>${msg}</span><button class="act" type="button">${act}</button>`;
    t.style.cssText=`position:fixed;left:16px;right:16px;bottom:${appBottom()}px;z-index:700;animation:toastRise .32s cubic-bezier(.2,.8,.2,1) both`;
    document.body.appendChild(t);if(!C.hold)setTimeout(()=>{t.style.animation='toastSink .28s ease-in forwards';setTimeout(()=>t.remove(),300)},6000)}

  const IMG=ROOT+'projects/plp-alignment/img/'+(C.brand==='principles'?'debenhams':C.brand)+'/p1.jpg';
  function fire(){document.querySelectorAll('.toast--prod[data-tp]').forEach(x=>x.remove());
    const all=btns(),b=all.find(inView)||all[0],W=window.DG_wishlist;
    if(C.app){if(C.toast==='none')return;
      if((C.toast==='wishlist'||C.toast==='removed')&&b&&W&&W.set)try{W.set(b,C.toast==='wishlist')}catch(e){}
      if(C.toast==='wishlist')appToast('Added','Create a Collection');
      else if(C.toast==='removed')appToast('Removed from Wishlist','Undo');
      else if(C.toast==='bag')appToast('Added to Bag','View Bag');
      else if(C.toast==='product')appToast('Added to Bag','View Bag',IMG);
      return}
    if(C.toast==='wishlist'&&b&&W){freshWish();if(b.classList.contains('is-wished'))W.set(b,false);W.toggle(b)}
    else if(C.toast==='removed'&&b&&W){freshWish();W.set(b,true);W.toggle(b)}
    else if(C.toast==='bag'&&window.DG_toast)DG_toast({msg:'Added to Bag',action:'View Bag',ms:HOLD});
    else if(C.toast==='product'){document.querySelectorAll('[data-dg-toast]').forEach(x=>x.remove());
      const t=document.createElement('div');t.className='toast toast--top toast--prod';t.setAttribute('role','status');t.setAttribute('data-tp','');
      t.innerHTML='<img class="toast-img" src="'+IMG+'" alt=""><span class="toast-tx">Added to Bag</span><button class="act" type="button">View Bag</button>';
      document.body.appendChild(t);const place=()=>{t.style.setProperty('--toast-top',(window.DG_toastTop?DG_toastTop():16)+'px');t.style.setProperty('--toast-bottom',(window.DG_toastBottom?DG_toastBottom():16)+'px')};
      place();addEventListener('scroll',place,{passive:true});if(!C.hold)setTimeout(()=>{t.classList.add('toast--out');setTimeout(()=>t.remove(),300)},6000)}}
  async function go(){await need();appChrome();
    if(C.scroll)window.scrollTo(0,C.page==='pdp'?420:900);
    setTimeout(()=>{fire();setTimeout(()=>parent.postMessage({protoReady:1},'*'),500)},C.scroll?600:150)}
  addEventListener('message',e=>{const d=e.data||{};
    if(d.protoSet)html.classList.toggle('exporting',!!d.exporting);
    if(d.protoPing)parent.postMessage({protoPong:1,h:html.scrollHeight},'*');
    if(d.toastReplay)fire()});
  const wait=C.page==='agent'?2200:1200;
  if(document.readyState==='complete')setTimeout(go,wait);else addEventListener('load',()=>setTimeout(go,wait));
})();
