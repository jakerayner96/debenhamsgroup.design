/* DG Group Design System — Content page skeleton + content slices (21 Dec 2026, project Content skeleton, projects/content-skeleton).
   THE RULE: a content page (home, landing, brand page) is one page container (.sk) holding slices stacked top to bottom. One page value,
   the spacing (0, 4 or 8), sets every gap on the page: between slices, between the cards inside a slice, and (Edge = Inset) the page edge.
   No slice carries its own outer margin or its own gap. Text inside slices sits on one inset (16 mobile, 40 desktop).
   Every slice type is tagged LIVE (in the DS Figma library today, aIHmkCaTy9c5EWOxAGw0So "Content components" 13561:10293, and on the live sites)
   or NEW (from Figma "Homepage 2.0" Hd0yRD6JgyyyJMWhWzFcNe, Designs 69:4875, profiles 1 to 6).
   API:  DG_SLICES                     the type registry: {id:{name, st:'live'|'new', grp, fig, d (defaults), f (panel fields), it (items), r (render)}}
         DG_skHTML(blocks, ctx)        → the page container with its slices. ctx = {brand, desk, gap:0|4|8, edge:'inset'|'bleed', img(kind,i), prods(n,seed), sel, guides, still (exporting: video as its poster)}
         DG_slHTML(block, ctx, k)      → one slice
         DG_slConf(block)              → the block's settings merged over its type defaults
         DG_slItem(block, i, ctx)      → item i: {i:img (o.im on mobile when set), t, s, c, p} from the block's overrides, then the type's default copy, then the brand pool
         DG_skMount(root)              wires countdowns, before/after, takeover switch, scratch card, paging arrows (idempotent)
   A block = {id, t:type, ...only the settings that differ from its defaults, o:{index:{i,t,s,c}}}. CSS: components.css "Content page skeleton". */
(function(root){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  const T={};root.DG_SLICES=T;
  const def=(id,o)=>{T[id]=Object.assign({id,d:{},f:[]},o)};
  /* ---------- helpers ---------- */
  const conf=b=>Object.assign({},(T[b.t]||{}).d||{},b);
  root.DG_slConf=conf;
  const item=(b,i,c)=>{const t=T[b.t]||{},it=t.it||{},o=((b.o||{})[i])||{},base=((it.copy||[])[i%Math.max(1,(it.copy||[]).length)])||{};
    const kind=typeof it.kind==='function'?it.kind(conf(b),i):(it.kind||'tall');
    const img=(c&&!c.desk&&o.im)||o.i||(c&&c.img?c.img(kind,(it.from||0)+i+(b.seed||0)+((c.k||0)*3)):'');   /* each slice starts further into the pool */
    return {i:img,t:o.t!=null?o.t:base.t||'',s:o.s!=null?o.s:base.s||'',c:o.c!=null?o.c:base.c||'',p:o.p!=null?o.p:base.p||'',w:base.w||'',kind}};
  root.DG_slItem=item;
  const items=(b,c,n)=>Array.from({length:n},(_,i)=>item(b,i,c));
  const src=p=>p&&p.startsWith('@')?'':p;   /* @pic_… = an upload, swapped in by the page */
  const media=(p,cls,alt,eager)=>`<span class="sl-m${cls?' '+cls:''}">${p?`<img src="${esc(src(p))}"${p.startsWith('@')?` data-pic="${esc(p.slice(1))}"`:''} alt="${esc(alt||'')}" loading="${eager?'eager':'lazy'}" decoding="async">`:''}</span>`;
  const btn=(l,cls,span)=>l?(span?`<span class="bd md ${cls||'inv'}">${esc(l)}</span>`:`<a class="bd md ${cls||'inv'}" href="#">${esc(l)}</a>`):'';   /* span: inside a linked card or banner (no nested links) */
  const link=l=>l?`<a class="sl-link" href="#">${esc(l)}<img src="assets/ds/icons/lib/icons-right.svg" alt=""></a>`:'';
  const head=(c,o)=>{o=o||{};if(!c.title&&!c.sub&&!c.eyebrow)return '';
    return `<header class="sl-hd${o.c||c.align==='c'?' sl-hd--c':''}">${c.eyebrow?`<p class="sl-ey">${esc(c.eyebrow)}</p>`:''}${c.title?`<h2 class="sl-t">${esc(c.title)}</h2>`:''}${c.sub?`<p class="sl-s">${esc(c.sub)}</p>`:''}${o.link?link(o.link):''}</header>`};
  const copy=(x,o)=>{o=o||{};return `<div class="sl-copy${o.cls?' '+o.cls:''}">${x.ey?`<p class="sl-ey">${esc(x.ey)}</p>`:''}${x.t?`<${o.h||'h2'} class="${o.d?'sl-d':'sl-t'}">${esc(x.t)}</${o.h||'h2'}>`:''}${x.s?`<p class="sl-s">${esc(x.s)}</p>`:''}${x.c?`<div class="sl-ctas">${btn(x.c,o.btn,o.span)}</div>`:''}</div>`};
  const prodCards=(c,n,seed,o)=>{const P=c.prods?c.prods(n,seed):[];return P.map(p=>root.DG_pcarCard?root.DG_pcarCard(p,Object.assign({info:'noswatch',eager:c.eager},o||{})):'').join('')};
  const cd=(h,dark)=>{const s=Math.round((+h||48)*3600);const u=(v,l)=>`<span class="sl-cd-u"><b data-cdu="${l}">${v}</b><small>${l}</small></span>`;
    return `<div class="sl-cd${dark?' sl-cd--inv':''}" data-cd="${s}">${u(Math.floor(s/86400),'Days')}${u(Math.floor(s%86400/3600),'Hours')}${u(Math.floor(s%3600/60),'Minutes')}${u(0,'Seconds')}</div>`};
  const bt=c=>c.bg==='dark'?'inv':c.bg==='brand'?'sec':'pri';   /* button on a panel: white on dark, outline on the brand colour, primary on light */
  const tone=c=>c.bg==='dark'?' sl--dark':c.bg==='brand'?' sl--brand':c.bg==='light'?' sl--light':'';
  /* the fields every slice type can show in the configurator: [key, kind, label, options] — kinds: text, area, seg, count, toggle */
  const F={title:['title','text','Title'],sub:['sub','text','Subtitle'],eyebrow:['eyebrow','text','Eyebrow'],cta:['cta','text','Button'],
    bg:o=>['bg','seg','Background',o||[['light','Light'],['dark','Dark'],['brand','Brand']]],align:['align','seg','Text',[['l','Left'],['c','Centre']]]};

  /* =====================================================================================================
     LIVE — the DS Figma content library (aIHmkCaTy9c5EWOxAGw0So 13561:10293) and the five live home pages
     ===================================================================================================== */
  def('banner',{name:'Image banner',st:'live',grp:'Banners',fig:'11216:10018',
    note:'Small / Medium / Large, or Natural (the image\'s own shape, for art with the copy in it). Image only or Text + Image. Text left or centre. 1 to 6 slides (the live hero carousel).',
    d:{size:'l',text:1,align:'l',n:1},
    f:[['size','seg','Size',[['s','Small'],['m','Medium'],['l','Large'],['n','Natural']]],['text','toggle','Text on image'],F.align,['n','count','Slides',1,6]],
    it:{max:6,keys:['i','t','s','c'],kind:c=>c.size==='l'?'hero':'wide',copy:[{t:'The Winter Edit',s:'New season layers, from the brands you love',c:'Shop now'}]},
    r:(b,c)=>{const x=conf(b),n=Math.max(1,Math.min(6,+x.n||1));
      const one=(it,i)=>`<a class="sl-ban sl-ban--${x.size} sl-ban--a${x.align}${x.text?' sl-ban--tx':''}" href="#">${media(it.i,'',it.t,c.k<2&&!i)}<div class="sl-ban-in">${x.text?copy({t:it.t,s:it.s},{d:x.size==='l'}):''}${btn(it.c,'inv',1)}</div></a>`;
      if(n<2)return one(item(b,0,c),0);
      /* Slides: the live hero carousel. One slide in view, arrows + "1 of n" (never dots) */
      return `<div class="sl-banc" data-banc><div class="sl-banc-t">${items(b,c,n).map(one).join('')}</div><div class="sl-banc-nav"><button class="sl-arr" data-slide="-1" aria-label="Previous slide"><img src="assets/ds/icons/lib/icons-left.svg" alt=""></button><span class="sl-banc-n" data-banc-n>1 of ${n}</span><button class="sl-arr" data-slide="1" aria-label="Next slide"><img src="assets/ds/icons/lib/icons-right.svg" alt=""></button></div></div>`}});

  def('solid',{name:'Solid banner',st:'live',grp:'Banners',fig:'11225:10058',
    note:'Copy on a colour. Small or Medium, left or centre.',
    d:{size:'m',align:'c',bg:'brand'},
    f:[['size','seg','Size',[['s','Small'],['m','Medium']]],F.align,F.bg()],
    it:{n:1,keys:['t','s','c'],copy:[{t:'Up to 50% off',s:'Thousands of lines reduced, today only',c:'Shop the sale'}]},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c);
      return `<div class="sl-solid sl-solid--${x.size} sl-solid--${x.align}${tone(x)}">${copy({t:it.t,s:it.s})}${btn(it.c,bt(x))}</div>`}});

  def('half',{name:'50/50 banner',st:'live',grp:'Banners',fig:'11231:10311',
    note:'Image beside a colour panel on desktop, image over the panel on mobile.',
    d:{side:'l',align:'c',bg:'dark'},
    f:[['side','seg','Image',[['l','Left'],['r','Right']]],F.align,F.bg()],
    it:{n:1,keys:['i','t','s','c'],kind:'sq',copy:[{t:'Party season',s:'Sequins, satin and the shoes to match',c:'Shop partywear'}]},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c);
      return `<div class="sl-half sl-half--${x.side} sl-half--${x.align}">${media(it.i,'',it.t)}<div class="sl-panel${tone(x)}">${copy({t:it.t,s:it.s})}${btn(it.c,bt(x))}</div></div>`}});

  def('countdown',{name:'Countdown banner',st:'live',grp:'Banners',fig:'11201:17358',
    note:'A 50/50 banner with the live countdown (days, hours, minutes, seconds). Optional Sponsored line.',
    d:{hours:30,side:'l',bg:'dark',sponsored:0},
    f:[['hours','seg','Ends in',[[6,'6 h'],[30,'30 h'],[80,'3 days']]],['side','seg','Image',[['l','Left'],['r','Right']]],F.bg(),['sponsored','toggle','Sponsored']],
    it:{n:1,keys:['i','t','s','c'],kind:'sq',copy:[{t:'Black Friday ends soon',s:'Up to 70% off, while stocks last',c:'Shop now'}]},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c);
      return `<div class="sl-half sl-half--${x.side} sl-half--c">${media(it.i,'',it.t)}<div class="sl-panel${tone(x)}">${copy({t:it.t,s:it.s})}${cd(x.hours,x.bg==='dark')}${btn(it.c,bt(x))}</div></div>${x.sponsored?`<p class="sl-spons">Sponsored<img src="assets/ds/icons/lib/icons-info.svg" alt=""></p>`:''}`}});

  def('tiles',{name:'Card tiles',st:'live',grp:'Tiles and carousels',fig:'8479:1858, 8538:2183, 8475:1807, 8538:3547',
    note:'Fixed carousel (3 to 6 across) or Paging on desktop, Scrolling carousel (1.5 or 2.5 in view) or a 2-up grid on mobile. Card: Image, Title or Discount + Title.',
    d:{title:'Shop by category',sub:'',card:'title',n:4,mob:'s25',desk:'fixed',panel:0,fit:'crop'},
    f:[F.title,F.sub,['card','seg','Card',[['image','Image'],['title','Title'],['discount','Discount']]],['n','count','Cards',2,8],
      ['mob','seg','Mobile',[['s15','Scroll 1.5'],['s25','Scroll 2.5'],['grid','Grid'],['stack','Stack']]],['desk','seg','Desktop',[['fixed','Fixed'],['paging','Paging']]],['fit','seg','Image',[['crop','3:4'],['n','Natural']]],['panel','toggle','On a colour panel']],
    it:{max:8,keys:['i','t','s'],kind:'tall',copy:[{t:'Dresses'},{t:'Coats'},{t:'Knitwear'},{t:'Boots'},{t:'Beauty'},{t:'Home'},{t:'Gifts'},{t:'Sale'}]},
    r:(b,c)=>{const x=conf(b),n=x.n,X=items(b,c,n),per=x.desk==='paging'?Math.min(4,n):n;
      const card=it=>`<a class="sl-card sl-card--${x.card}${x.fit==='n'?' sl-card--n':''}" href="#">${media(it.i,'',it.t)}${x.card==='title'?`<span class="sl-card-t">${esc(it.t)}</span>`:x.card==='discount'?`<span class="sl-card-d"><small>Up to</small><b>${esc(it.s||'40% off')}</b><span>${esc(it.t)}</span></span><span class="sl-card-x">+ Extra 10% off</span>`:''}</a>`;
      return `<div class="sl-tiles sl-tiles--m-${x.mob} sl-tiles--d-${x.desk}${x.panel?' sl-tiles--panel sl--dark':''}" style="--n:${n};--per:${per}">${head(x,{link:x.desk==='paging'?'':''})}<div class="sl-track">${X.map(card).join('')}</div>${x.desk==='paging'&&n>per?`<div class="sl-pager"><button class="sl-arr" data-page="-1" aria-label="Previous"><img src="assets/ds/icons/lib/icons-left.svg" alt=""></button><button class="sl-arr" data-page="1" aria-label="Next"><img src="assets/ds/icons/lib/icons-right.svg" alt=""></button></div>`:''}</div>`}});

  def('roundels',{name:'Roundels strip',st:'live',grp:'Tiles and carousels',fig:'8469:1649, 8469:2295',
    note:'Default + label, Outline + label or text on the image. Scrolls on mobile, centred on desktop when they fit.',
    d:{style:'label',n:8},
    f:[['style','seg','Style',[['label','Label'],['outline','Outline'],['onimage','On image']]],['n','count','Roundels',3,12]],
    it:{max:12,keys:['i','t'],kind:'sq',copy:[{t:'Women'},{t:'Men'},{t:'Beauty'},{t:'Home'},{t:'Kids'},{t:'Shoes'},{t:'Bags'},{t:'Gifts'},{t:'Sale'},{t:'Brands'},{t:'Sports'},{t:'Electricals'}]},
    r:(b,c)=>{const x=conf(b),X=items(b,c,x.n);
      return `<div class="sl-rnd">${X.map(it=>`<a class="roundel${x.style==='outline'?' roundel--outline':x.style==='onimage'?' roundel--onimage':''}" href="#"><i>${it.i?`<img src="${esc(src(it.i))}" alt="" loading="lazy">`:''}</i><span>${esc(it.t)}</span></a>`).join('')}</div>`}});

  def('products',{name:'Product carousel',st:'live',grp:'Products',fig:'9126:9677',
    note:'The DS Product carousel (carousel.js). Cards keep the page gap.',
    d:{title:'Trending now',sub:'',tabs:'',seed:0},
    f:[F.title,F.sub,['tabs','text','Tabs (comma separated)']],
    r:(b,c)=>{const x=conf(b),P=x.items&&x.items.length?x.items:c.prods?c.prods(10,x.seed+c.k*3):[];   /* items = real products (the live rail), else the feed */
      return root.DG_pcarHTML?root.DG_pcarHTML({size:x.tabs?'lg':'md',title:x.title,sub:x.sub,tabs:x.tabs?String(x.tabs).split(',').map(t=>t.trim()).filter(Boolean).slice(0,4):null,items:P,full:true,bleed:false,gap:c.gap,eager:c.eager,round:c.brand==='plt',info:'noswatch'}):''}});

  def('brandstrip',{name:'Brand strip',st:'live',grp:'Brands',fig:'8551:2525',
    note:'One row of logos, white or black.',
    d:{dark:0,n:6},
    f:[['dark','toggle','Black'],['n','count','Logos',4,8]],
    it:{max:8,keys:['i'],kind:'logo'},
    r:(b,c)=>{const x=conf(b),X=items(b,c,x.n);
      return `<div class="sl-bstrip${x.dark?' sl--dark':''}" style="--n:${x.n}">${X.map(it=>`<a class="sl-logo" href="#">${it.i?`<img src="${esc(src(it.i))}" alt="" loading="lazy">`:''}</a>`).join('')}</div>`}});

  def('brandgrid',{name:'Brand grid',st:'live',grp:'Brands',fig:'8551:16602, 8551:16692',
    note:'Fixed grid (6 across desktop, 2 across mobile) or a scroller.',
    d:{title:'Shop by brand',dark:0,layout:'fixed',n:12},
    f:[F.title,['layout','seg','Layout',[['fixed','Fixed'],['scroll','Scroller']]],['dark','toggle','Black'],['n','count','Logos',6,18]],
    it:{max:18,keys:['i'],kind:'logo'},
    r:(b,c)=>{const x=conf(b),X=items(b,c,x.n);
      return `<div class="sl-bgrid sl-bgrid--${x.layout}${x.dark?' sl--dark':''}">${head(x,{link:'View all brands'})}<div class="sl-track">${X.map(it=>`<a class="sl-logo" href="#">${it.i?`<img src="${esc(src(it.i))}" alt="" loading="lazy">`:''}</a>`).join('')}</div></div>`}});

  def('debrief',{name:'The Debrief',st:'live',grp:'Editorial',fig:'8556:17457',
    note:'The editorial band: masthead, then article cards (category, title, standfirst, date, Read & shop).',
    d:{issue:'December 2026',n:4},
    f:[['issue','text','Issue'],['n','count','Articles',2,4]],
    it:{max:4,keys:['i','t','s'],kind:'tall',copy:[{t:'The party edit',s:'Our stylists pick the looks to wear from the office do to New Year.',p:'Fashion'},{t:'Gifts they will keep',s:'Thoughtful ideas for everyone on your list, at every price.',p:'Gifting'},{t:'Winter skin reset',s:'The routine our beauty editor swears by when the heating goes on.',p:'Beauty'},{t:'Hosting, sorted',s:'Tableware, glassware and the small touches guests remember.',p:'Home'}]},
    r:(b,c)=>{const x=conf(b),X=items(b,c,x.n);
      return `<div class="sl-deb sl--dark"><div class="sl-deb-mast"><small>The</small><b>Debrief</b><span>${esc(x.issue)}</span></div><div class="sl-track" style="--n:${x.n}">${X.map(it=>`<article class="sl-art">${media(it.i,'',it.t)}<p class="sl-ey sl-deb-cat">${esc(it.p)}</p><h3 class="sl-at">${esc(it.t)}</h3><p class="sl-s">${esc(it.s)}</p><p class="sl-date">${esc(x.issue)}</p>${btn('Read & shop')}</article>`).join('')}</div></div>`}});

  def('text',{name:'Text block',st:'live',grp:'Editorial',fig:'Live sites (CMS rich text)',
    note:'A heading, a line of copy and an optional button. Sits on the page colour or a colour.',
    d:{title:'Christmas delivery',sub:'Order by 20 December for standard delivery, or 22 December with Next Day.',cta:'Delivery dates',align:'c',bg:'none'},
    f:[F.title,['sub','area','Copy'],F.cta,F.align,F.bg([['none','None'],['light','Light'],['dark','Dark']])],
    r:(b,c)=>{const x=conf(b);return `<div class="sl-text sl-text--${x.align}${tone(x)}">${copy({t:x.title,s:x.sub,c:x.cta},{btn:x.bg==='dark'?'inv':'sec'})}</div>`}});

  def('video',{name:'Video banner',st:'live',grp:'Banners',fig:'Live sites (Debenhams, boohooMAN, PLT home video)',
    note:'A full-width film that plays muted, with a pause button. Copy optional.',
    d:{text:0,size:'l'},
    f:[['size','seg','Size',[['l','Large'],['n','Natural']]],['text','toggle','Text on video']],
    it:{n:1,keys:['i','t','c'],kind:'hero',copy:[{t:'Christmas. For everyone',c:'Watch and shop'}]},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c);
      const o=(b.o||{})[0]||{},v=(!c.desk&&o.vm)||o.v,still=c.still||!v;   /* o.v / o.vm = the film (desktop / mobile); the poster is the still for exports */
      const m=still?media(it.i,'',it.t,c.k<2):`<span class="sl-m">${it.i?`<img src="${esc(src(it.i))}" alt="" loading="eager">`:''}<video src="${esc(v)}"${it.i?` poster="${esc(src(it.i))}"`:''} muted autoplay loop playsinline preload="auto"></video></span>`;
      return `<div class="sl-ban sl-ban--${x.size||'l'} sl-ban--al${x.text?' sl-ban--tx':''} sl-vid">${m}<div class="sl-ban-in">${x.text?copy({t:it.t,c:it.c},{d:1}):''}</div>${still?'':'<button class="sl-vid-b" data-vid aria-label="Pause video"><img src="assets/ds/icons/lib/icons-pause.svg" alt=""></button>'}</div>`}});

  def('competition',{name:'Competition banner',st:'live',grp:'Engagement',fig:'9994:13417',
    note:'Image, the prize, an email field and the terms. Shows the thank you state once entered.',
    d:{title:'Win a £500 wardrobe refresh',sub:'Enter your email for the chance to win. Closes 31 December.',bg:'light',done:0},
    f:[F.title,F.sub,F.bg(),['done','toggle','Entered state']],
    it:{n:1,keys:['i'],kind:'sq'},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c);
      return `<div class="sl-half sl-half--l sl-half--l">${media(it.i,'',x.title)}<div class="sl-panel${tone(x)}">${x.done?copy({t:'You are in',s:'Good luck. We will email the winner on 2 January.'}):`${copy({t:x.title,s:x.sub})}<form class="sl-form" onsubmit="return false"><label class="sl-field"><span>Email address</span><input type="email" placeholder="you@example.com"></label><button class="bd md ${bt(x)}" type="button">Enter now</button><p class="sl-tc">By entering you agree to the competition terms and conditions.</p></form>`}</div></div>`}});

  /* =====================================================================================================
     NEW — Figma "Homepage 2.0" (Hd0yRD6JgyyyJMWhWzFcNe, Designs 69:4875, profiles 1 to 6, desktop 1440 + mobile 390)
     ===================================================================================================== */
  def('herorail',{name:'Hero with products',st:'new',grp:'Banners',fig:'Profile 1 69:5008 / 200:12260',
    note:'Personal hero: eyebrow, display headline, button, with a product rail laid over its foot.',
    d:{eyebrow:'Curated for you',n:6},
    f:[F.eyebrow,['n','count','Products',4,10]],
    it:{n:1,keys:['i','t','c'],kind:'hero',copy:[{t:'Sharpen your style',c:'Shop now'}]},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c);
      return `<div class="sl-hr">${media(it.i,'',it.t,c.k<2)}<div class="sl-hr-in">${copy({ey:x.eyebrow,t:it.t,c:it.c},{d:1,btn:'pri'})}</div><div class="sl-track sl-hr-rail">${prodCards(c,x.n,c.k*5)}</div></div>`}});

  def('takeover',{name:'Brand takeover',st:'new',grp:'Banners',fig:'Profile 1 200:10454',
    note:'A brand owns the top of the page. The shopper can switch it off.',
    d:{brand:'Prada',on:1},
    f:[['brand','text','Brand'],['on','toggle','Takeover on']],
    it:{n:1,keys:['i'],kind:'hero'},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c);
      return `<div class="sl-take${x.on?' on':''}" data-take>${x.on?media(it.i,'',x.brand):''}<div class="sl-take-bar"><b>${esc(x.brand)} takeover</b><button class="sl-sw${x.on?' on':''}" data-take-sw aria-pressed="${x.on?'true':'false'}"><i></i><span>${x.on?'On':'Off'}</span></button></div></div>`}});

  def('dealgrid',{name:'Countdown deals',st:'new',grp:'Products',fig:'Profile 1 200:12310',
    note:'A product grid against the clock: the timer pinned under the products.',
    d:{title:'Limited time',hours:30,n:4},
    f:[F.title,['hours','seg','Ends in',[[6,'6 h'],[30,'30 h'],[80,'3 days']]],['n','seg','Products',[[4,'4'],[6,'6'],[8,'8']]]],
    r:(b,c)=>{const x=conf(b);
      return `<div class="sl-deal">${head(x)}<div class="sl-grid sl-grid--p" style="--n:${x.n}">${prodCards(c,x.n,7+c.k)}</div><div class="sl-deal-cd sl--dark"><span class="sl-d sl-d--sm">${esc(x.title)}</span>${cd(x.hours,1)}</div></div>`}});

  def('split',{name:'Editorial with products',st:'new',grp:'Products',fig:'Profile 1 200:12517',
    note:'An editorial panel beside (desktop) or above (mobile) a 2 by 2 product grid.',
    d:{eyebrow:'Mens fragrance',side:'l'},
    f:[F.eyebrow,['side','seg','Panel',[['l','Left'],['r','Right']]]],
    it:{n:1,keys:['i','t','s','c'],kind:'tall',copy:[{t:'Your scent, elevated',s:'Matching body care and seasonal scent drops.',c:'Shop now'}]},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c);
      return `<div class="sl-split sl-split--${x.side}"><a class="sl-split-p" href="#">${media(it.i,'',it.t)}${copy({ey:x.eyebrow,t:it.t,s:it.s,c:it.c},{cls:'sl-copy--on',span:1})}</a><div class="sl-grid sl-grid--p" style="--n:2">${prodCards(c,4,3+c.k)}</div></div>`}});

  def('rewards',{name:'Rewards',st:'new',grp:'Engagement',fig:'Profile 1 200:12565, Profile 4 rewards balance',
    note:'Join the rewards programme, or, signed in, the shopper\'s balance.',
    d:{mode:'join',bal:'10.18',bg:'light'},
    f:[['mode','seg','State',[['join','Join'],['balance','Balance']]],['bal','text','Balance (£)'],F.bg()],
    r:(b,c)=>{const x=conf(b),bt=bt(x);
      return `<div class="sl-rew${tone(x)}">${x.mode==='balance'?`<p class="sl-s">Your rewards balance is waiting to be spent</p><p class="sl-rew-bal"><small>£</small>${esc(String(x.bal).split('.')[0])}<small>.${esc(String(x.bal).split('.')[1]||'00')}</small></p><p class="sl-ey">Rewards balance</p>${btn('Shop rewards',bt_)}`
        :`${copy({t:'Join us today and get 10% back in rewards on your first order'})}${btn('Create an account',bt_)}`}</div>`}});

  def('creator',{name:'Creator collection',st:'new',grp:'Social',fig:'Profiles 1 to 4 (Curated by …)',
    note:'A creator\'s picks: their photo and name, then a rail of their collections.',
    d:{who:'Jai Thompson',lead:'Curated by',n:4},
    f:[['who','text','Creator'],['lead','text','Lead-in'],['n','count','Collections',2,6]],
    it:{max:6,keys:['i','t','s'],kind:'tall',from:4,copy:[{t:'Living room refresh',s:'Lounge-ready looks that blend fashion and function.'},{t:'Train with purpose',s:'Gym wear to support your hardest workouts.'},{t:'Weekend away',s:'Pack light, look sharp.'},{t:'Desk to dinner',s:'Two looks, one outfit.'},{t:'Rest day',s:'Soft layers for slow mornings.'},{t:'Gifts I love',s:'My go-to presents this year.'}]},
    r:(b,c)=>{const x=conf(b),X=items(b,c,x.n);
      return `<div class="sl-crt"><header class="sl-hd sl-crt-hd">${media(c.img?c.img('face',c.k):'','sl-crt-av',x.who)}<p class="sl-s">${esc(x.lead)}</p><h2 class="sl-t">${esc(x.who)}</h2></header><div class="sl-track">${X.map(it=>`<a class="sl-card sl-card--copy" href="#">${media(it.i,'',it.t)}<span class="sl-copy sl-copy--on"><p class="sl-ey">Style like ${esc(x.who.split(' ')[0])}</p><b class="sl-at">${esc(it.t)}</b><p class="sl-s">${esc(it.s)}</p><span class="sl-ctas">${btn('View collection','inv',1)}</span></span></a>`).join('')}</div></div>`}});

  def('hotspot',{name:'Shoppable image',st:'new',grp:'Products',fig:'Profile 1 202:12655',
    note:'A room or outfit shot with hotspots. Tap one to see the product.',
    d:{spots:3},
    f:[['spots','count','Hotspots',1,4]],
    it:{n:1,keys:['i'],kind:'hero'},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c),P=c.prods?c.prods(x.spots,11+c.k):[],XY=[[22,30],[62,52],[80,22],[40,72]];
      return `<div class="sl-hot">${media(it.i,'','Shop the look')}${P.map((p,j)=>`<button class="sl-dot${j===0?' on':''}" data-dot="${j}" style="left:${XY[j][0]}%;top:${XY[j][1]}%" aria-label="${esc(p.name)}"></button>`).join('')}${P.map((p,j)=>`<a class="sl-dot-card${j===0?' on':''}" data-dotc="${j}" href="#">${media(p.img,'',p.name)}<span><small>${esc(p.brand)}</small><b>${esc(p.name)}</b><span class="price"><span class="now${p.was?' sale':''}">${esc(p.price)}</span>${p.was?`<span class="was">${esc(p.was)}</span>`:''}</span></span></a>`).join('')}</div>`}});

  def('marquee',{name:'Category marquee',st:'new',grp:'Tiles and carousels',fig:'Profile 1 202:12845',
    note:'Big category words that drift sideways, with pictures between them. Still when motion is reduced.',
    d:{rows:3},
    f:[['rows','count','Rows',1,3]],
    it:{max:6,keys:['t','i'],kind:'sq',copy:[{t:'Footwear'},{t:'Sale'},{t:'Lighting'},{t:'Gifts'},{t:'Beauty'},{t:'Knitwear'}]},
    r:(b,c)=>{const x=conf(b),X=items(b,c,6);
      return `<div class="sl-mq sl--dark">${Array.from({length:x.rows},(_,r)=>{const run=X.slice(r).concat(X.slice(0,r)).map(it=>`<a href="#" class="sl-mq-w">${esc(it.t)}</a>${media(it.i,'sl-mq-i','')}`).join('');return `<div class="sl-mq-row${r%2?' rev':''}"><div class="sl-mq-run">${run}${run}</div></div>`}).join('')}</div>`}});

  def('editorial',{name:'Editorial entry',st:'new',grp:'Editorial',fig:'Profile 1 202:12904',
    note:'A guide or story: one picture, a headline, a line and a button.',
    d:{side:'l',bg:'light'},
    f:[['side','seg','Image',[['l','Left'],['r','Right']]],F.bg()],
    it:{n:1,keys:['i','t','s','c'],kind:'sq',copy:[{t:'The gift guide',s:'Need a gift that hits the mark? From standout style to home upgrades, we have ideas for everyone on your list.',c:'View the guide'}]},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c);
      return `<div class="sl-half sl-half--${x.side} sl-half--l sl-edit">${media(it.i,'',it.t)}<div class="sl-panel${tone(x)}">${copy({t:it.t,s:it.s,c:it.c},{btn:x.bg==='dark'?'inv':'sec'})}</div></div>`}});

  def('quiz',{name:'Tool entry',st:'new',grp:'Engagement',fig:'Profiles 1, 2, 3 (room builder, skincare finder, outfit builder)',
    note:'The way into a guided tool: a question and one button, on an image.',
    d:{},
    it:{n:1,keys:['i','t','c'],kind:'wide',copy:[{t:'What is your home style?',c:'Launch room builder'}]},
    r:(b,c)=>{const x=conf(b),it=item(b,0,c);
      return `<a class="sl-ban sl-ban--m sl-ban--al sl-ban--tx sl-quiz" href="#">${media(it.i,'',it.t)}<div class="sl-ban-in">${copy({t:it.t})}${btn(it.c,'inv',1)}</div></a>`}});

  def('ugc',{name:'Social looks',st:'new',grp:'Social',fig:'Profiles 2, 3, 5 (Real looks from social)',
    note:'Shopper and creator posts in a grid, each tagged with its handle.',
    d:{title:'Real looks from social',n:4},
    f:[F.title,['n','seg','Posts',[[4,'4'],[6,'6'],[8,'8']]]],
    it:{max:8,keys:['i','t'],kind:'tall',from:8,copy:[{t:'@amyinstyle'},{t:'@jordan.wears'},{t:'@thestylefile'},{t:'@mia.daily'},{t:'@lookbyleah'},{t:'@samwears'},{t:'@ootd.rach'},{t:'@kieranfits'}]},
    r:(b,c)=>{const x=conf(b),X=items(b,c,x.n);
      return `<div class="sl-ugc">${head(x)}<div class="sl-grid" style="--n:${x.n}">${X.map(it=>`<a class="sl-post" href="#">${media(it.i,'',it.t)}<span class="sl-tag">${esc(it.t)}</span></a>`).join('')}</div></div>`}});

  def('pills',{name:'Category pills',st:'new',grp:'Tiles and carousels',fig:'Profile 2 225:5084',
    note:'Rows of category pills that scroll sideways. Built from the shopper\'s interests.',
    d:{title:'Curated for you',rows:3},
    f:[F.title,['rows','count','Rows',1,4]],
    it:{max:12,keys:['t'],copy:[{t:'Loungewear'},{t:'Haircare'},{t:'Oversized hoodies'},{t:'Fashion accessories'},{t:'Home decor'},{t:'Leggings'},{t:'Vitamins'},{t:'Trainers'},{t:'Skincare'},{t:'Candles'},{t:'Gym bags'},{t:'Fragrance'}]},
    r:(b,c)=>{const x=conf(b),X=items(b,c,12);
      return `<div class="sl-pills sl--light">${head(x,{c:1})}${Array.from({length:x.rows},(_,r)=>`<div class="sl-pill-row">${X.slice(r*3).concat(X.slice(0,r*3)).map(it=>`<a class="chip" href="#">${esc(it.t)}</a>`).join('')}</div>`).join('')}</div>`}});

  def('beforeafter',{name:'Before and after',st:'new',grp:'Engagement',fig:'Profile 2 225:9603',
    note:'Drag the handle to compare. A product card sits under it.',
    d:{title:'',pos:50},
    f:[F.title],
    it:{n:2,keys:['i'],kind:'wide',from:2},
    r:(b,c)=>{const x=conf(b),A=item(b,0,c),B=item(b,1,c);
      return `<div class="sl-ba" data-ba style="--pos:${x.pos}%">${head(x)}<div class="sl-ba-st">${media(A.i,'sl-ba-a','Before')}${media(B.i,'sl-ba-b','After')}<span class="sl-ba-l">Before</span><span class="sl-ba-r">After</span><input type="range" min="0" max="100" value="${x.pos}" aria-label="Compare before and after"><i class="sl-ba-h"></i></div></div>`}});

  def('membership',{name:'Membership bands',st:'new',grp:'Engagement',fig:'Profile 2 225:5214',
    note:'Subscribe & Save and Unlimited delivery, side by side on desktop, stacked on mobile.',
    d:{show:'both'},
    f:[['show','seg','Show',[['both','Both'],['subscribe','Subscribe'],['unlimited','Unlimited']]]],
    r:(b,c)=>{const x=conf(b),S=`<div class="sl-mem sl--light"><span class="sl-d sl-d--sm">Subscribe & Save</span><p class="sl-s">Get <b>5% off</b> all recurring orders</p>${btn('Shop now','sec')}</div>`,U=`<div class="sl-mem sl--dark"><span class="sl-d sl-d--sm">Unlimited</span><p class="sl-s"><b>Free</b> next day delivery, for a whole year</p>${btn('Get Unlimited')}</div>`;
      return `<div class="sl-grid sl-mems" style="--n:${x.show==='both'?2:1}">${x.show!=='unlimited'?S:''}${x.show!=='subscribe'?U:''}</div>`}});

  def('hub',{name:'Content hub',st:'new',grp:'Editorial',fig:'Profile 2 (Beauty & self-care hub), Profile 4 (Dad hacks)',
    note:'How-to articles in a rail: image, title, a short read and Read more.',
    d:{title:'Beauty and self-care hub',sub:'Our top products and routines to make you glow.',n:4},
    f:[F.title,F.sub,['n','count','Articles',2,6]],
    it:{max:6,keys:['i','t','s'],kind:'tall',from:2,copy:[{t:'5 minute skin',s:'Short on time? This 3-step routine gets results fast.'},{t:'Hydration heroes',s:'Dehydrated skin is a year-round issue. Here is the fix.'},{t:'Sleep better',s:'The night-time routine that actually works.'},{t:'Glow on the go',s:'The travel kit our editors pack.'},{t:'Scent layering',s:'How to make a fragrance last all day.'},{t:'Brow basics',s:'Shape, fill, set: in that order.'}]},
    r:(b,c)=>{const x=conf(b),X=items(b,c,x.n);
      return `<div class="sl-hub">${head(x)}<div class="sl-track">${X.map(it=>`<article class="sl-art">${media(it.i,'',it.t)}<h3 class="sl-at">${esc(it.t)}</h3><p class="sl-s">${esc(it.s)}</p><p class="sl-date">December 2026</p>${btn('Read more','sec')}</article>`).join('')}</div></div>`}});

  def('wordlist',{name:'Category list',st:'new',grp:'Tiles and carousels',fig:'Profile 3 (Dresses, Tops, Hair accessories …)',
    note:'Categories as a stack of big words. The shopper\'s top category is highlighted.',
    d:{hi:2,n:6},
    f:[['n','count','Words',3,8]],
    it:{max:8,keys:['t'],copy:[{t:'Dresses'},{t:'Tops'},{t:'Hair accessories'},{t:'Makeup'},{t:'Bedding'},{t:'Nightwear'},{t:'Shoes'},{t:'Bags'}]},
    r:(b,c)=>{const x=conf(b),X=items(b,c,x.n);
      return `<div class="sl-words sl--dark">${X.map((it,j)=>`<a class="sl-word${j===x.hi?' on':''}" href="#">${esc(it.t)}</a>`).join('')}</div>`}});

  def('scratch',{name:'Scratch to reveal',st:'new',grp:'Engagement',fig:'Profile 3 (Rewards, scratch to reveal)',
    note:'A reward hidden under a scratch panel. Tap to reveal.',
    d:{eyebrow:'A little something on us',prize:'15% off',code:'GLOW15'},
    f:[F.eyebrow,['prize','text','Prize'],['code','text','Code']],
    r:(b,c)=>{const x=conf(b);
      return `<div class="sl-scr sl--light" data-scr><p class="sl-s">${esc(x.eyebrow)}</p><span class="sl-d">Rewards</span><button class="sl-scr-card" data-scr-card><span class="sl-scr-prize"><b>${esc(x.prize)}</b><small>Use code ${esc(x.code)}</small></span><span class="sl-scr-foil">Scratch to reveal</span></button></div>`}});

  def('reviews',{name:'Top rated for you',st:'new',grp:'Products',fig:'Profile 4 (Top rated for you, AI review summary)',
    note:'Products with their rating and an AI summary of what reviewers say.',
    d:{title:'Top rated for you',n:4},
    f:[F.title,['n','count','Products',2,6]],
    r:(b,c)=>{const x=conf(b),P=c.prods?c.prods(x.n,19+c.k):[],S=['Noise cancelling is impressive at this price, with crisp audio and a comfortable fit.','Crisp sound, easy to set up, and the battery lasts all week.','Soft, warm and washes well. Most say it runs true to size.','Reviewers love the finish and say it feels more expensive than it is.','Holds its shape after many washes. Buy your usual size.','A favourite for gifting. Packaging is lovely.'];
      return `<div class="sl-rev">${head(x)}<div class="sl-track">${P.map((p,j)=>`<article class="sl-rv">${root.DG_pcarCard?root.DG_pcarCard(p,{info:'noswatch',eager:c.eager}):''}<div class="sl-rv-in"><p class="sl-rv-st"><b>${(4.3+((j*3)%7)/10).toFixed(1)}</b>${[0,1,2,3,4].map(k=>`<img src="assets/ds/icons/lib/icons-star-${k<4?'fill':'half'}.svg" alt="">`).join('')}<small>(${1200+j*347} reviews)</small></p><p class="sl-rv-ai"><img src="assets/ds/icons/lib/icons-ai.svg" alt=""><b>AI review summary</b></p><p class="sl-s">${esc(S[j%S.length])}</p></div></article>`).join('')}</div></div>`}});

  def('assistant',{name:'Ask the assistant',st:'new',grp:'Engagement',fig:'Profile 4 (Need some help? Ask the AI shopping assistant)',
    note:'A way into the AI shopping assistant, with prompts built from the shopper\'s browsing.',
    d:{title:'Need some help? Start shopping the right way',cta:'Launch shopping assistant'},
    f:[F.title,F.cta],
    it:{max:3,keys:['t'],copy:[{t:'Find a gift for my dad under £50'},{t:'What goes with a navy coat?'},{t:'Compare these air fryers'}]},
    r:(b,c)=>{const x=conf(b),X=items(b,c,3);
      return `<div class="sl-ask sl--light"><div class="sl-copy"><h2 class="sl-t">${esc(x.title)}</h2></div><div class="sl-ask-ps">${X.map(it=>`<a class="chip" href="#"><img src="assets/ds/icons/lib/icons-ai.svg" alt="">${esc(it.t)}</a>`).join('')}</div>${btn(x.cta,'pri')}</div>`}});

  def('routine',{name:'Routines',st:'new',grp:'Products',fig:'Profile 5 (New routines for you)',
    note:'A routine in steps, each with the product that does it.',
    d:{title:'New routines for you',n:3},
    f:[F.title,['n','count','Routines',2,4]],
    it:{max:4,keys:['t','s'],copy:[{t:'Wake up and glow',s:'Massage cleanser onto dry skin. Polish off with a warm cloth. Rinse and pat dry.'},{t:'Sleep mode on',s:'Shake the bottle well. Spray onto your pillow before bed. Breathe deeply.'},{t:'Gentle does it',s:'Apply to wet face. Massage in circles. Rinse off for clean, calm skin.'},{t:'Weekend reset',s:'Mask on. Feet up. Rinse after ten minutes.'}]},
    r:(b,c)=>{const x=conf(b),X=items(b,c,x.n),P=c.prods?c.prods(x.n,23+c.k):[];
      return `<div class="sl-rtn">${head(x)}<div class="sl-grid" style="--n:${x.n}">${X.map((it,j)=>`<article class="sl-rtn-c">${P[j]&&root.DG_pcarCard?root.DG_pcarCard(P[j],{info:'noswatch',eager:c.eager}):''}<div class="sl-rtn-in sl--light"><h3 class="sl-at">${esc(it.t)}</h3><ol>${it.s.split('. ').filter(Boolean).map(s=>`<li>${esc(s.replace(/\.$/,''))}</li>`).join('')}</ol></div></article>`).join('')}</div></div>`}});

  /* ---------- the page ---------- */
  root.DG_slHTML=function(b,c,k){const t=T[b.t];if(!t)return '';const ctx=Object.assign({},c,{k});
    let h='';try{h=t.r(b,ctx)}catch(e){h=`<p class="sl-err">${esc(t.name)}: ${esc(e.message)}</p>`}
    return `<section class="sl sl--${b.t}${c.sel===b.id?' sel':''}" data-block="${esc(b.id)}" data-t="${b.t}" data-st="${t.st}" data-name="${esc(t.name)}">${h}</section>`};
  root.DG_skHTML=function(blocks,c){c=c||{};const g=[0,4,8].includes(+c.gap)?+c.gap:4;
    return `<main class="sk${c.guides?' sk--guides':''}" data-gap="${g}" data-edge="${c.edge==='bleed'?'bleed':'inset'}" style="--sk-gap:${g}px">${(blocks||[]).map((b,k)=>root.DG_slHTML(b,c,k)).join('')||'<p class="sk-empty">Drag a component in from the left</p>'}</main>`};
  /* ---------- behaviour ---------- */
  let TICK=0;
  root.DG_skMount=function(rt){rt=rt||document;
    if(!TICK)TICK=setInterval(()=>{if(document.documentElement.classList.contains('exporting'))return;
      document.querySelectorAll('[data-cd]').forEach(el=>{let s=+el.dataset.cd;s=Math.max(0,s-1);el.dataset.cd=s;
        const v={Days:Math.floor(s/86400),Hours:Math.floor(s%86400/3600),Minutes:Math.floor(s%3600/60),Seconds:s%60};
        el.querySelectorAll('[data-cdu]').forEach(u=>u.textContent=String(v[u.dataset.cdu]).padStart(u.dataset.cdu==='Days'?1:2,'0'))})},1000);
    if(rt.__sk)return;rt.__sk=1;
    rt.addEventListener('scroll',e=>{const tr=e.target;if(!tr.classList||!tr.classList.contains('sl-banc-t'))return;const n=tr.children.length,i=Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth));const l=tr.parentNode.querySelector('[data-banc-n]');if(l)l.textContent=(i+1)+' of '+n},true);
    rt.addEventListener('input',e=>{const r=e.target.closest('[data-ba] input[type=range]');if(r)r.closest('[data-ba]').style.setProperty('--pos',r.value+'%')});
    rt.addEventListener('click',e=>{const t=e.target;
      const sw=t.closest('[data-take-sw]');if(sw){const on=!sw.classList.contains('on'),box=sw.closest('[data-take]');sw.classList.toggle('on',on);sw.setAttribute('aria-pressed',on);sw.querySelector('span').textContent=on?'On':'Off';box.classList.toggle('on',on);const m=box.querySelector('.sl-m');if(m)m.hidden=!on;e.preventDefault();return}
      const sc=t.closest('[data-scr-card]');if(sc){sc.classList.add('done');e.preventDefault();return}
      const d=t.closest('[data-dot]');if(d){const h=d.closest('.sl-hot');h.querySelectorAll('[data-dot],[data-dotc]').forEach(x=>x.classList.toggle('on',(x.dataset.dot||x.dataset.dotc)===d.dataset.dot));e.preventDefault();return}
      const sl=t.closest('[data-slide]');if(sl){const tr=sl.closest('[data-banc]').querySelector('.sl-banc-t');tr.scrollBy({left:+sl.dataset.slide*tr.clientWidth,behavior:'smooth'});e.preventDefault();return}
      const vb=t.closest('[data-vid]');if(vb){const v=vb.parentNode.querySelector('video');if(v){if(v.paused){v.play();vb.setAttribute('aria-label','Pause video')}else{v.pause();vb.setAttribute('aria-label','Play video')}}e.preventDefault();return}
      const p=t.closest('[data-page]');if(p){const tr=p.closest('.sl-tiles').querySelector('.sl-track');tr.scrollBy({left:+p.dataset.page*tr.clientWidth,behavior:'smooth'});e.preventDefault()}})};
})(window);
