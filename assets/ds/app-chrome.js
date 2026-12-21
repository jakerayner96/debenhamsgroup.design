/* DG Group Design System — app chrome drop-in (30 Nov 2026, AI Generated badge prototype). iOS Liquid Glass, as the App Master Prototype.
   Markup for the DS app components, so no page hand-builds them:
     DG_appTop('home',  {brand, search, inbox, logo})   → .app-top.app-top--home   App Home Header (Figma App / Home Header · iOS 14317:4790); logo always centred, box fit 128 x 26 (aspect locked), scales down to keep 16 clear of the icons; agent (true|false): agent off = icons top right of the logo row, search full width; signedIn:false adds account (9 Dec)
     DG_appTop('search', {brand, search, agent})  → .app-top.app-top--search the app's Shop tab header: status + the search capsule, the AI circle when the agent is on (default Debenhams); no logo, inbox or account (device, 9 Dec)
     DG_appTop('title', {title, action})          → .app-top.app-top--title  back + centred title (fascia font) + optional action (share | filter)
     DG_appTop('flow',  {})                       → .app-top.app-top--flow   back + share, in flow (Core PDP app, Figma 11:1470)
     DG_appTop('float', {})                       → .app-top                 back + share floating over a full-bleed gallery
     DG_appTabbar(brand, sel)                     → .app-tabbar (PLT: .app-tabbar--plt). sel = home | shop | bag | wishlist | account | discover
     DG_appKeyboard({code,from})                  → .app-kbd   iOS number pad; code = the one-time code suggestion, from = 'Messages' (default) | 'Mail' (18 + 21 Dec, PLT OTP).
                                                  Keys carry data-kbd="0".."9" | "del" | "fill" for the page to wire up.
   Options: base = path to the repo root ('' when the page has <base href> at the root), island = draw the Dynamic Island (default true).
   Rules: wishlist is the bookmark on boohooMAN, Karen Millen and The Brand Room. PLT has no Account tab. Nav icons are DS lib icons (1pt).
   Sizes are measured from the app on a device (iPhone 17 Pro, iOS 26.2, 9 Dec 2026): see components.css. No tab labels on any fascia. */
(function(root){
  const BOOKMARK=['boohooman','karenmillen','brandroom','trainingdept'];
  const NAME={debenhams:'Debenhams',boohoo:'boohoo',boohooman:'boohooMAN',plt:'PrettyLittleThing',karenmillen:'Karen Millen',warehouse:'Warehouse',brandroom:'The Brand Room'};
  const SB=isl=>`<div class="sb"><span>9:41</span>${isl?'<i class="isl" aria-hidden="true"></i>':''}<span class="sys"><svg width="18" height="12" viewBox="0 0 18 12" fill="#000"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></svg><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round"><path d="M1.5 4.2a9.5 9.5 0 0 1 13 0"/><path d="M4 7a5.8 5.8 0 0 1 8 0"/><circle cx="8" cy="10.2" r="1" fill="#000" stroke="none"/></svg><svg width="28" height="13" viewBox="0 0 28 13"><rect x=".5" y=".5" width="24" height="12" rx="3.5" fill="none" stroke="#000" stroke-opacity=".4"/><rect x="2" y="2" width="21" height="9" rx="2" fill="#000"/><path d="M26 4.5v4a2 2 0 0 0 0-4z" fill="#000" fill-opacity=".4"/></svg></span></div>`;
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  root.DG_appTop=(type='flow',o={})=>{
    const A=(o.base??'')+'assets/',L=A+'ds/icons/lib/',isl=o.island!==false;
    const btn=(n,ic)=>`<button aria-label="${n}"><img src="${L}${ic}.svg" alt=""></button>`;
    if(type==='home'){const b=o.brand||'debenhams';
      // Jake, 9 Dec 2026: the logo row is the logo alone, centred, one 128 x 26 box for every brand and screen.
      // The search row: search, the AI button (agent, default Debenhams on; agentBtn:'search' keeps it for the
      // search screen only), the inbox, and Account only when Discover takes its tab-bar slot (discover, default PLT).
      const agent=(o.agent??(b==='debenhams'))&&o.agentBtn!=='search',discover=o.discover??(b==='plt');
      const logo=`<div class="app-logo"><img src="${A}brands/${b}.svg" alt="${esc(NAME[b]||b)}"></div>`;
      const acc=`<button class="app-gbtn" aria-label="Account"><img src="${b==='plt'?A+'ds/icons/plt-account.svg':L+'icons-account.svg'}" alt=""></button>`;   // PLT draws its own account glyph
      const btns=`<button class="app-gbtn" aria-label="Inbox"><img src="${L}icons-email.svg" alt="">${o.inbox?`<span class="cnt">${o.inbox}</span>`:''}</button>`+(discover?acc:'');
      return `<div class="app-top app-top--home app-top--logo-centre" data-app-top data-brand="${esc(b)}">${SB(isl)}<div class="app-lrow">${logo}</div>`
        +`<div class="app-srow"><button class="app-sbox" aria-label="Search"><img src="${L}icons-search.svg" alt=""><span>${esc(o.search||'Search')}</span><img src="${L}icons-camera.svg" alt=""></button>`
        +`${agent?'<button class="app-gbtn" aria-label="Ask AI"><i class="ai-icon"></i></button>':''}${btns}</div></div>`}
    if(type==='search'){const b=o.brand||'debenhams',agent=o.agent??(b==='debenhams');
      return `<div class="app-top app-top--search" data-app-top data-brand="${esc(b)}">${SB(isl)}<div class="app-srow"><button class="app-sbox" aria-label="Search"><img src="${L}icons-search.svg" alt=""><span>${esc(o.search||'Search')}</span><img src="${L}icons-camera.svg" alt=""></button>`
        +`${agent?'<button class="app-gbtn" aria-label="Ask AI"><i class="ai-icon"></i></button>':''}</div></div>`}
    if(type==='title'){const act=o.action==='filter'?btn('Filter','icons-filter'):o.action==='share'?btn('Share','icons-share'):'<i></i>';
      return `<div class="app-top app-top--title" data-app-top>${SB(isl)}<div class="nav">${btn('Back','icons-left')}<span class="ttl">${esc(o.title||'')}</span>${act}</div></div>`}
    return `<div class="app-top${type==='flow'?' app-top--flow':''}" data-app-top>${SB(isl)}<div class="nav">${btn('Back','icons-left')}<span>${btn('Share','icons-share')}</span></div></div>`;
  };
  root.DG_appKeyboard=(o={})=>{
    const L=[['1',''],['2','ABC'],['3','DEF'],['4','GHI'],['5','JKL'],['6','MNO'],['7','PQRS'],['8','TUV'],['9','WXYZ']];
    const del='<svg viewBox="0 0 23 17" fill="none" stroke="#000" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"><path d="M7 1h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H7L1 8.5z"/><path d="m11 5.5 6 6m0-6-6 6"/></svg>';
    const from=o.from||'Messages';   // where iOS found the code: 'Messages' (text) or 'Mail' (email), 21 Dec
    const sug=o.code?`<button data-kbd="fill" aria-label="Fill code ${esc(o.code)} from ${esc(from)}"><small>From ${esc(from)}</small><b>${esc(o.code)}</b></button>`:'';
    return `<div class="app-kbd${o.off?' off':''}" data-app-kbd><div class="sug">${sug}</div><div class="keys">${L.map(([n,l])=>`<button class="k" data-kbd="${n}">${n}${l?`<small>${l}</small>`:''}</button>`).join('')}`
      +`<button class="k k--fn" data-kbd="" aria-hidden="true" tabindex="-1">+ * #</button><button class="k" data-kbd="0">0</button><button class="k k--fn" data-kbd="del" aria-label="Delete">${del}</button></div></div>`;
  };
  root.DG_appTabbar=(brand='debenhams',sel='home',o={})=>{
    const I=(o.base??'')+'assets/ds/icons/app/';
    if(brand==='plt'){const T=[['home','plt-tab-home','Home'],['shop','plt-tab-shop','Shop'],['discover','plt-tab-discover-fill','Discover'],['wishlist','plt-tab-wishlist','Wishlist'],['bag','plt-tab-bag','Bag']];   // no labels on a device; Discover is the filled play square (9 Dec)
      return `<div class="app-tabbar app-tabbar--plt" data-app-tabbar><div class="tabs">${T.map(([k,ic,l])=>`<button class="tab${k===sel?' on':''}" aria-label="${l}"><img src="${I}${ic}.svg" alt=""></button>`).join('')}</div></div>`}
    const fav=BOOKMARK.includes(brand)?'tab-bookmark':'tab-wishlist';
    const T=[['home','tab-home'],['shop','tab-menusearch'],['bag','tab-bag'],['wishlist',fav],['account','tab-account']];
    return `<div class="app-tabbar" data-app-tabbar><div class="tabs">${T.map(([k,ic])=>`<button class="tab${k===sel?' on':''}" aria-label="${k}"><img src="${I}${ic}.svg" alt=""></button>`).join('')}</div></div>`;
  };
})(typeof window!=='undefined'?window:globalThis);
