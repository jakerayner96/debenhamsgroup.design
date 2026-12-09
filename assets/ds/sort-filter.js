/* DG Sort & filter — DS drop-in (9 Dec 2026, Sort & Filter project, Figma s7WDE3BkCxbgqJ4x4hoV80).
   One engine for every PLP sort & filter layout. Styles: components.css "Sort & filter" (.sf-*).

   DG_sortFilter.mount({
     variant: 'live'      // 1566:46909  split bar Filters | Sort + NDD toggle, accordion drawer
            | 'pills'     // 1713:51429  Filter, Sort, NDD, then a pill per facet (each opens its own drawer)
            | 'combined'  // 1783:11572  NDD + Sort & Filter, one drawer with Sort as the first row
            | 'exposed',  // 1783:12974  NDD, Sort, then a pill per facet, Category first
     net:  'fast' | 'medium' | 'slow'   // simulated call: 0.5s, 1s, 3s
     tick: 'instant' | 'wait'           // instant = the box fills on tap (new) · wait = it fills when the call returns (live today)
     mobile: el, desktop: el, grid: el, header: el (the mobile logo row: the drawer stops under it), lib: 'path/to/icons/lib'
   })

   Behaviour: a tap on a checkbox, radio or the Next Day Delivery toggle fires the (simulated) call straight away.
   Mobile: View products shows the DS spinner until the call returns, and can't be pressed until then.
   Desktop: the product grid dims with the DS spinner over it. When the call returns the grid re-orders (new results).
   State survives re-renders (brand switch); DG_sortFilter.reset() clears it. */
(function(){
  const NET={fast:500,medium:1000,slow:3000};
  const SORTS=['Relevance','New in','Price: Low-High','Price: High-Low','Bestsellers','Top rated']; // the live site's short labels (Jake 9 Dec)
  const DATA={
    'Size':{opts:['6','8','10','12','14','16','18','20','22','XS','S','M','L','XL','XXL']},
    'Colour':{opts:['Black','White','Cream','Beige','Brown','Grey','Navy','Blue','Green','Pink','Red','Purple','Yellow','Multi']},
    'Brands':{opts:['boohoo','Coast','Karen Millen','Oasis','Warehouse','Wallis','Dorothy Perkins','Principles','Jolie Moi','Phase Eight']},
    'Style':{opts:['A-line','Bodycon','Maxi','Midi','Mini','Shirt','Slip','Smock','Wrap','Skater']},
    'Category':{opts:['Summer Dresses','Maxi Dresses','Shirt Dresses','Wedding Dresses','Tunic','Patterned Dresses','Midi Dresses','Mini Dresses','Pink Dresses','Striped Dresses','Block Coloured Dresses','Holiday Dresses','Bubble Dresses','Layered Dresses']},
    'Body Fit':{opts:['Regular','Petite','Plus','Tall','Maternity']},
    'Price':{opts:['Under £20','£20 to £50','£50 to £100','£100 to £200','£200 and over']},
    // the rest of the desktop set (Figma 527:58152)
    'Length':{opts:['Mini','Knee length','Midi','Maxi','Floor length']},
    'Fabric Type':{opts:['Cotton','Linen','Satin','Silk','Jersey','Lace','Sequin','Denim','Chiffon','Velvet','Knit']},
    'Pattern':{opts:['Plain','Floral','Stripe','Polka dot','Animal','Check','Abstract','Geometric']},
    'Sleeve Length':{opts:['Sleeveless','Short sleeve','3/4 sleeve','Long sleeve']},
    'Neckline':{opts:['V neck','Round neck','Square neck','High neck','Off the shoulder','Halter','Sweetheart','Cowl']},
    'Strap Details':{opts:['Strapless','Spaghetti strap','Wide strap','One shoulder','Cross back']},
    'Back Exposure':{opts:['Closed back','Open back','Low back','Keyhole back']},
    'Occasion':{opts:['Casual','Work','Party','Wedding guest','Holiday','Evening','Prom']},
    'Discount':{opts:['10% off or more','20% off or more','30% off or more','50% off or more','70% off or more']}
  };
  const ROOT=['Size','Colour','Brands','Style','Category','Body Fit','Length','Fabric Type','Pattern','Sleeve Length','Neckline','Strap Details','Back Exposure','Occasion','Discount','Price'];
  const PILLS={pills:['Size','Colour','Brands','Style','Category','Body Fit','Price'],exposed:['Category','Style','Size','Colour','Brands','Body Fit','Price']};
  const DESK=['Size','Colour','Brands','Category','Body Fit','Style','Length','Fabric Type','Pattern','Sleeve Length','Neckline','Strap Details','Back Exposure','Occasion','Discount','Price']; // Figma 527:58152 order

  // state — SEL is what the shopper has tapped, DONE is what the last returned call applied
  let SEL={},DONE={},SORT='Relevance',SORT_DONE='Relevance',NDD=false,NDD_DONE=false;
  let EXP=false,O={},token=0,busy=false,LVL={t:'root'},ACC={},MORE={},POP=null;
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
  const key=(f,g,v)=>f+'|'+(g||'')+'|'+v;
  const shown=()=>O.tick==='wait'?DONE:SEL;                 // what a checkbox shows
  const shownSort=()=>O.tick==='wait'?SORT_DONE:SORT;
  const groupsOf=f=>{const d=DATA[f];return d?[[null,d.opts]]:[];}; // every facet is one flat list of tick boxes (Jake 9 Dec: no sub levels)
  const valsIn=(src,f,g)=>Object.keys(src).filter(k=>{const p=k.split('|');return p[0]===f&&(g===undefined||p[1]===(g||''));}).map(k=>k.split('|')[2]);
  const anyIn=(src,f)=>Object.keys(src).some(k=>!f||k.split('|')[0]===f);
  const ic=n=>`<img src="${O.lib}/${n}.svg" alt="">`;
  const cnt=n=>n?`<span class="sf-count" aria-label="${n} selected">${n}</span>`:''; // the bag count: black circle, white number
  const ddInner=(f,src)=>`${esc(f)}<span class="sf-dd-r">${cnt(valsIn(src,f).length)}<i></i></span>`;

  /* ---------- the simulated call ---------- */
  function call(){
    const t=++token;busy=true;paintBusy();
    setTimeout(()=>{
      if(t!==token)return;                                   // a newer tap superseded this call
      busy=false;DONE=Object.assign({},SEL);SORT_DONE=SORT;NDD_DONE=NDD;
      paintBusy();reorder(true);paintPage();if(isOpen())paintDrawer();if(POP)paintPop();
    },NET[O.net]||NET.fast);
  }
  function paintBusy(){
    const cta=document.querySelector('#sfDrawer .sf-cta');
    if(cta){cta.classList.toggle('spn',busy);cta.setAttribute('aria-busy',busy);}
    const desk=matchMedia('(min-width:1024px)').matches;
    const gridBusy=busy&&!desk&&!isOpen();                   // desktop: the open dropdown carries it; mobile drawer: the button
    if(O.grid)O.grid.classList.toggle('sf-busy',gridBusy);
    let gs=document.getElementById('sfGridSpin');
    if(gridBusy&&!gs){gs=document.createElement('div');gs.id='sfGridSpin';gs.className='sf-gridspin';gs.innerHTML='<i class="spin lg"></i>';document.body.appendChild(gs);}
    if(!gridBusy&&gs)gs.remove();
    const pp=document.getElementById('sfPop');if(pp)pp.classList.toggle('is-busy',busy);
  }
  // new results: re-order the product cards (never the content slot or agent rows), seeded by the applied state
  function reorder(fresh){
    const g=O.grid;if(!g)return;
    const arts=[...g.querySelectorAll(':scope>article.pc')];if(arts.length<2)return;
    arts.sort((a,b)=>(+a.dataset.idx)-(+b.dataset.idx));
    let seed=[...Object.keys(DONE).sort().join(),SORT_DONE,NDD_DONE].join('#').split('').reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
    if(!anyIn(DONE)&&SORT_DONE==='Relevance'&&!NDD_DONE)seed=0;
    const marks=[...g.querySelectorAll(':scope>article.pc')].map(a=>{const m=document.createComment('');a.before(m);return m;});
    let perm=arts.slice();
    if(seed){const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};for(let i=perm.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[perm[i],perm[j]]=[perm[j],perm[i]];}}
    marks.forEach((m,i)=>m.replaceWith(perm[i]));
    if(fresh){g.classList.remove('sf-fresh');void g.offsetWidth;g.classList.add('sf-fresh');}
  }

  /* ---------- page furniture: mobile bar + desktop strip ---------- */
  function pill(label,attrs,sel,tail){return `<button class="sf-pill${sel?' is-sel':''}" aria-pressed="${!!sel}" ${attrs}>${esc(label)} ${tail}</button>`;}
  // mobile Sort = a native select laid over the button: Safari / Chrome show their own picker, never our drawer (Jake 9 Dec)
  function nativeSort(){return `<select data-native-sort aria-label="Sort">${SORTS.map(o=>`<option${o===shownSort()?' selected':''}>${esc(o)}</option>`).join('')}</select>`;}
  function nativePill(sel){return `<label class="sf-pill sf-native${sel?' is-sel':''}"><span class="lbl">${esc(shownSort())}</span><i class="dn"></i>${nativeSort()}</label>`;}
  function nddPill(){return `<button class="sf-pill${NDD?' on':''}" data-ndd>Next Day Delivery <span class="track"></span></button>`;}
  function paintPage(){
    const m=O.mobile,d=O.desktop,v=O.variant;
    const anyF=anyIn(DONE),sortSel=SORT_DONE!=='Relevance';
    if(m){
      if(v==='live'){
        m.innerHTML=`<div class="sf-stack"><div class="sf-split"><button data-open="root">Filters <span class="fic"></span></button><label class="sf-native"><span class="lbl">${esc(shownSort())}</span><i class="ch"></i>${nativeSort()}</label></div>
          <span class="sf-ndd${NDD?' on':''}" data-ndd role="switch" aria-checked="${NDD}"><span class="track"></span>Next Day Delivery</span></div>`;
      }else{
        let h='';
        if(v==='combined')h=nddPill()+pill('Sort & Filter','data-open="root"',anyF||sortSel,ic('icons-filter'));
        else if(v==='pills')h=pill('Filter','data-open="root"',anyF,ic('icons-filter'))+nativePill(sortSel)+nddPill()+PILLS.pills.map(f=>pill(f,`data-open="facet" data-f="${esc(f)}"`,anyIn(DONE,f),'<i class="dn"></i>')).join('');
        else h=nddPill()+nativePill(sortSel)+PILLS.exposed.map(f=>pill(f,`data-open="facet" data-f="${esc(f)}"`,anyIn(DONE,f),'<i class="dn"></i>')).join('');
        m.innerHTML=`<div class="sf-float">${h}</div>`;
      }
      m.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>open(b.dataset.open,b.dataset.f));
      m.querySelectorAll('[data-native-sort]').forEach(sel=>sel.onchange=()=>{SORT=sel.value;if(O.tick!=='wait'){const l=sel.parentElement.querySelector('.lbl');if(l)l.textContent=SORT;}call();});
    }
    if(d){
      d.innerHTML=`${O.ndd!==false?`<span class="sf-ndd${NDD?' on':''}" data-ndd role="switch" aria-checked="${NDD}"><span class="track"></span>Next Day Delivery</span>`:''}
        <div class="sf-filters">${DESK.map(f=>`<button class="sf-dd${anyIn(shown(),f)?' is-sel':''}" data-pop="${esc(f)}">${ddInner(f,shown())}</button>`).join('')}<span class="lnk-pair sf-links"><button class="lnk-cta" data-more aria-expanded="${EXP}">${EXP?'Show less':'Show more'}</button><span class="lnk-div${anyIn(shown())?'':' is-off'}"></span><button class="lnk-cta sf-dclear${anyIn(shown())?'':' is-off'}" data-dclear>Clear</button></span></div>
        <button class="sf-dd sf-sort" data-pop="__sort"><span class="lbl">${esc(shownSort())}</span><i></i></button>`;
      d.querySelectorAll('[data-pop]').forEach(b=>b.onclick=e=>{e.stopPropagation();togglePop(b.dataset.pop,b);});
      // Sort: the button is as wide as its longest option, so the open list is the same width as the button (Jake 9 Dec)
      sizeSort();fitStrip();if(document.fonts&&!sizeSort.f){sizeSort.f=1;document.fonts.ready.then(()=>{sizeSort();fitStrip();});addEventListener('resize',fitStrip);}
      d.classList.toggle('expanded',EXP);const more=d.querySelector('[data-more]');more.onclick=e=>{e.preventDefault();EXP=!EXP;d.classList.toggle('expanded',EXP);fitStrip();more.textContent=EXP?'Show less':'Show more';more.setAttribute('aria-expanded',EXP);};
      const old=document.getElementById('sfApplied');if(old)old.remove();
      const dc=d.querySelector('[data-dclear]');dc.onclick=e=>{e.stopPropagation();if(!anyIn(shown()))return;SEL={};call();paintPage();if(POP)paintPop();}; // no applied chips on desktop (Jake 9 Dec): the count on each dropdown carries it
    }
    document.querySelectorAll('[data-ndd]').forEach(t=>t.onclick=()=>{NDD=!NDD;document.querySelectorAll('[data-ndd]').forEach(x=>{x.classList.toggle('on',NDD);x.setAttribute('aria-checked',NDD);});call();});
  }
  // Sort button hugs its longest option (label + chevron), the open list matches it (Jake 9 Dec)
  function sizeSort(){
    const sb=O.desktop&&O.desktop.querySelector('.sf-sort');if(!sb||!sb.offsetParent)return;
    const m=sb.cloneNode(true);m.style.cssText='position:absolute;visibility:hidden;left:-9999px;top:0;width:max-content;min-width:0';document.body.appendChild(m);
    let w=0;SORTS.forEach(o=>{m.querySelector('.lbl').textContent=o;w=Math.max(w,m.getBoundingClientRect().width);});m.remove();
    sb.style.width=Math.ceil(w)+'px';sb.style.minWidth='';
  }
  // Show more | Clear sits straight after the last filter on the first row, not out by Sort
  function fitStrip(){
    const d=O.desktop;if(!d)return;const fl=d.querySelector('.sf-filters');if(!fl||!fl.offsetParent)return;
    const it=[...fl.querySelectorAll('.sf-dd')],ln=fl.querySelector('.sf-links'),more=fl.querySelector('[data-more]'),dv=ln&&ln.querySelector('.lnk-div');
    it.forEach(x=>x.style.display='');if(more)more.style.display='';
    if(!it.length||!ln)return;
    const off=()=>ln.offsetTop+ln.offsetHeight>it[0].offsetTop+it[0].offsetHeight+1;let hid=0; // the links have wrapped below row 1
    if(!EXP){for(let i=it.length-1;i>0&&off();i--){it[i].style.display='none';hid++;}}
    // everything fits on one row: no Show more
    if(!EXP&&!hid){more.style.display='none';if(dv)dv.style.display='none';}else if(dv)dv.style.display='';
  }

  function chipGroups(src){ // "Women's: 12, 14, XS" per facet group, "Colour: Black, Pink" for flat facets
    const out=[];
    ROOT.forEach(f=>groupsOf(f).forEach(([g])=>{const vs=valsIn(src,f,g);if(vs.length)out.push({f,g,label:(g||f)+': '+vs.join(', ')});}));
    return out;
  }
  function clearGroup(f,g){Object.keys(SEL).forEach(k=>{const p=k.split('|');if(p[0]===f&&(g===undefined||p[1]===(g||'')))delete SEL[k];});}

  /* ---------- mobile drawer: slides up under the header, scrim over the page ---------- */
  function ensureDrawer(){
    let dr=document.getElementById('sfDrawer');if(dr)return dr;
    const sc=document.createElement('div');sc.id='sfScrim';sc.className='sf-scrim';sc.onclick=close;
    dr=document.createElement('div');dr.id='sfDrawer';dr.className='sf-drawer';dr.setAttribute('role','dialog');dr.setAttribute('aria-modal','true');
    document.body.append(sc,dr);
    addEventListener('keydown',e=>{if(e.key==='Escape'){if(isOpen())close();if(POP)closePop();}});
    return dr;
  }
  const isOpen=()=>{const d=document.getElementById('sfDrawer');return !!d&&d.classList.contains('open')&&!d.classList.contains('out');};
  function open(kind,f){
    const dr=ensureDrawer(),sc=document.getElementById('sfScrim');
    LVL=kind==='facet'?{t:'facet',f}:{t:kind};ACC={};Q={};MORE={};
    const top=O.header&&O.header.offsetHeight?O.header.offsetHeight:56;
    dr.style.setProperty('--sf-top',top+'px');
    dr.classList.remove('out');sc.classList.remove('out');dr.classList.add('open');sc.classList.add('open');
    document.documentElement.classList.add('sf-lock');
    paintDrawer();paintBusy();
  }
  function close(){
    const dr=document.getElementById('sfDrawer'),sc=document.getElementById('sfScrim');if(!dr||!dr.classList.contains('open'))return;
    dr.classList.add('out');sc.classList.add('out');
    setTimeout(()=>{dr.classList.remove('open','out');sc.classList.remove('open','out');document.documentElement.classList.remove('sf-lock');paintBusy();},260);
  }
  // Colour rows carry the DS swatch (.pc-swatch) between the tick box and the name (Jake 9 Dec)
  const SW={Black:'#000',White:'#FFF',Cream:'#F3EBD8',Beige:'#D9C4A5',Brown:'#7A4E2D',Grey:'#9A9A9A',Navy:'#1F2A44',Blue:'#3E6FB8',Green:'#3F7D4E',Pink:'#F2A7C3',Red:'#C8102E',Purple:'#6B3FA0',Yellow:'#F2C94C',Multi:'conic-gradient(#C8102E,#F2C94C,#3F7D4E,#3E6FB8,#6B3FA0,#C8102E)'};
  const sw=(f,v)=>f==='Colour'&&SW[v]?`<span class="pc-swatch sf-sw" aria-hidden="true"><i style="background:${SW[v]}"></i></span>`:'';
  function optRows(f,g,vals,src){
    return vals.map(v=>{const on=!!src[key(f,g,v)];return `<button class="sf-opt" role="checkbox" aria-checked="${on}" data-f="${esc(f)}" data-g="${esc(g||'')}" data-v="${esc(v)}"><span class="chk${on?' on':''}"></span>${sw(f,v)}${esc(v)}</button>`;}).join('');
  }
  // Brands: a search box above the list (Figma 976:36200); typing filters the list in place, every match shows
  const SEARCH={Brands:'Search for a brand'};let Q={};
  const match=(f,vals)=>{const q=(Q[f]||'').trim().toLowerCase();return q?vals.filter(v=>v.toLowerCase().includes(q)):vals;};
  const searchBox=f=>SEARCH[f]?`<label class="sf-search"><span class="sf-fld"><input type="search" data-q="${esc(f)}" value="${esc(Q[f]||'')}" placeholder="${esc(SEARCH[f])}" aria-label="${esc(SEARCH[f])}" autocomplete="off"><span class="sz" aria-hidden="true">${esc(SEARCH[f])}</span></span>${ic('icons-search')}</label>`:''; // .sz sizes the box to the placeholder, so it is never cut off
  function wireSearch(root,listHtml,rewire){
    root.querySelectorAll('[data-q]').forEach(inp=>inp.oninput=()=>{const f=inp.dataset.q;Q[f]=inp.value;const box=root.querySelector(`[data-list="${CSS.escape(f)}"]`);if(box){box.innerHTML=listHtml(f);rewire(box);}});
  }
  // 10 options, then the DS Show more (9 Dec: Jake)
  const LIMIT=10;
  function optList(f,g,vals,src){
    const k=f+'|'+(g||''),q=!!(Q[f]||'').trim();vals=match(f,vals);
    if(q&&!vals.length)return `<p class="sf-none">No brands match “${esc(Q[f].trim())}”</p>`;
    const all=!!MORE[k]||q,list=all?vals:vals.slice(0,LIMIT);
    return `<div class="sf-opts">${optRows(f,g,list,src)}</div>`+(vals.length>LIMIT&&!q?`<button class="lnk-cta sf-showmore" data-more-k="${esc(k)}" aria-expanded="${all}">${all?'Show less':'Show more'}</button>`:'');
  }
  const sortRows=s=>SORTS.map(o=>`<button class="sf-opt" role="radio" aria-checked="${o===s}" data-sort="${esc(o)}"><span class="rad${o===s?' on':''}"></span>${esc(o)}</button>`).join('');
  // a facet's options: one flat list of tick boxes, no sub levels (Jake 9 Dec)
  function facetBody(f,src){const [[g,vals]]=groupsOf(f);return searchBox(f)+`<div class="sf-list" data-list="${esc(f)}">${optList(f,g,vals,src)}</div>`;}
  const listOf=f=>{const [[g,vals]]=groupsOf(f);return optList(f,g,vals,shown());};
  function accRow(id,label,body,n){
    const on=!!ACC[id];
    return `<div class="acc${on?' open':''}"><button class="acc-h" data-acc="${esc(id)}" aria-expanded="${on}">${esc(label)}<span class="sf-acc-r">${cnt(n)}${ic('icons-down')}</span></button>${on?`<div class="acc-b">${body}</div>`:''}</div>`;
  }
  function paintDrawer(){
    const dr=document.getElementById('sfDrawer');if(!dr)return;
    const src=shown(),prev=dr.querySelector('.rows'),st=prev?prev.scrollTop:0;
    let title='Filters',body='',clr=null; // clr: Clear all sits in the header row, so nothing above the list moves when a box is ticked
    if(LVL.t==='root'){
      title=O.variant==='combined'?'Sort & Filter':'Filters';
      clr=anyIn(src)?'data-clear':'';
      // every section is an accordion: a tap expands it in place to its tick boxes (never a tap through to a second screen)
      body+=`<div class="acc-set sf-accs">${(O.variant==='combined'?accRow('__sort','Sort',`<div class="sf-opts">${sortRows(shownSort())}</div>`):'')+ROOT.map(f=>accRow(f,f,facetBody(f,src),valsIn(src,f).length)).join('')}</div>`;
    }else if(LVL.t==='sort'){
      title='Sort';body=`<div class="sf-opts">${sortRows(shownSort())}</div>`;
    }else{ // single-facet drawer (pills / exposed): Clear all + a chip per value, as Figma 1665:6045 / 1783:13205
      title=LVL.f;
      clr=anyIn(src,LVL.f)?`data-clear-f="${esc(LVL.f)}"`:'';
      body+=facetBody(LVL.f,src);
    }
    dr.setAttribute('aria-label',title);
    // header = the DS modal header (.modal-hd: title SemiBold 20, 16px close at gap 6) + Clear all left of the close when anything is ticked
    dr.innerHTML=`<div class="modal-hd"><span class="mt">${esc(title)}</span>${clr!==null?`<button class="lnk-cta sf-hclear${clr?'':' is-off'}"${clr?' '+clr:' tabindex="-1" aria-hidden="true"'}>Clear all</button>`:''}<button class="modal-x" aria-label="Close"></button></div>
      <div class="rows">${body}</div>
      <button class="sf-cta${busy?' spn':''}" aria-busy="${busy}"><span class="lbl">View products</span><i class="spin"></i></button>`;
    dr.querySelector('.rows').scrollTop=st; // a repaint keeps the scroll position
    dr.querySelector('.modal-x').onclick=close;
    dr.querySelector('.sf-cta').onclick=()=>{if(!busy)close();};
    dr.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{const id=b.dataset.acc;ACC[id]=!ACC[id];paintDrawer();});
    dr.querySelectorAll('[data-more-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.moreK;MORE[k]=!MORE[k];paintDrawer();});
    wireOpts(dr,paintDrawer);
    wireSearch(dr,listOf,box=>{wireOpts(box,paintDrawer);box.querySelectorAll('[data-more-k]').forEach(b=>b.onclick=()=>{MORE[b.dataset.moreK]=!MORE[b.dataset.moreK];paintDrawer();});});
    const cl=dr.querySelector('[data-clear]');if(cl)cl.onclick=()=>{SEL={};call();paintDrawer();};
    const cf=dr.querySelector('[data-clear-f]');if(cf)cf.onclick=()=>{clearGroup(cf.dataset.clearF);call();paintDrawer();};
    dr.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{clearGroup(b.dataset.rm,b.dataset.g);call();paintDrawer();});
    dr.querySelectorAll('[data-rmv]').forEach(b=>b.onclick=()=>{delete SEL[key(b.dataset.f,b.dataset.g,b.dataset.rmv)];call();paintDrawer();});
  }
  // checkbox + radio taps: the box changes NOW (tick 'instant'), the call goes out at the same moment
  function wireOpts(root,repaint){
    root.querySelectorAll('.sf-opt[role="checkbox"]').forEach(b=>b.onclick=()=>{
      const k=key(b.dataset.f,b.dataset.g,b.dataset.v);
      if(SEL[k])delete SEL[k];else SEL[k]=true;
      if(O.tick!=='wait'){const on=!!SEL[k],c=b.querySelector('.chk');c.classList.toggle('on',on);c.classList.add('pop');b.setAttribute('aria-checked',on);}
      call();
      if(O.tick!=='wait')refreshChips(root,repaint);
    });
    root.querySelectorAll('.sf-opt[role="radio"]').forEach(b=>b.onclick=()=>{
      SORT=b.dataset.sort;
      if(O.tick!=='wait')root.querySelectorAll('.sf-opt[role="radio"]').forEach(x=>{const on=x===b;x.setAttribute('aria-checked',on);x.querySelector('.rad').classList.toggle('on',on);});
      call();
    });
  }
  function refreshChips(root,repaint){repaint();} // counts + Clear all follow the tap at once

  /* ---------- desktop dropdown panel (Figma desktop: one flat list of checkboxes) ---------- */
  function togglePop(f,btn){if(POP&&POP.f===f){closePop();return;}closePop();POP={f,btn};paintPop();}
  function closePop(){const p=document.getElementById('sfPop');if(p)p.remove();if(POP&&POP.btn)POP.btn.classList.remove('open');POP=null;}
  function paintPop(){
    if(!POP)return;
    let p=document.getElementById('sfPop');
    if(!p){p=document.createElement('div');p.id='sfPop';p.className='sf-pop';p.onclick=e=>e.stopPropagation();document.body.appendChild(p);}
    const btn=O.desktop&&O.desktop.querySelector(`[data-pop="${CSS.escape(POP.f)}"]`)||POP.btn;POP.btn=btn;btn.classList.add('open');
    const r=btn.getBoundingClientRect();
    p.style.top=(r.bottom+scrollY-1)+'px';p.style.minWidth=r.width+'px';p.style.width='';
    const src=shown(),st=p.querySelector('.sf-pop-bd')?p.querySelector('.sf-pop-bd').scrollTop:0;
    if(POP.f==='__sort'){
      const s=shownSort();
      p.innerHTML=`<div class="sf-pop-bd"><div class="sf-opts sf-sortlist" role="listbox">${SORTS.map(o=>`<button class="sf-sortopt" role="option" aria-selected="${o===s}" data-pick="${esc(o)}">${esc(o)}</button>`).join('')}</div></div><div class="sf-pop-veil"><i class="spin"></i></div>`;
    }else{
      const [[g,vals]]=groupsOf(POP.f);
      const pl=f=>{const v=match(f,vals);return v.length?`<div class="sf-opts">${optRows(f,g,v,shown())}</div>`:`<p class="sf-none">No brands match “${esc((Q[f]||'').trim())}”</p>`;};
      p.innerHTML=`${searchBox(POP.f)}<div class="sf-pop-bd" data-list="${esc(POP.f)}">${pl(POP.f)}</div><div class="sf-pop-veil"><i class="spin"></i></div>`;
    }
    const bd=p.querySelector('.sf-pop-bd');bd.scrollTop=st;
    // joined to the button (Jake 9 Dec): as wide as the button unless an option is longer; left edges aligned,
    // or right edges when it would run off the page; a white strip hides the panel's top line under the button
    const pw=p.offsetWidth,wide=pw>r.width+1,right=r.left+pw>innerWidth-16,lx=right?r.right-pw:r.left,R4='var(--radius-default)';
    p.style.left=(lx+scrollX)+'px';
    p.style.setProperty('--tab-l',(right?pw-r.width:0)+'px');p.style.setProperty('--tab-w',(r.width-2)+'px');
    p.style.borderRadius=`${right&&wide?R4:0} ${!right&&wide?R4:0} ${R4} ${R4}`;p.classList.toggle('is-busy',busy);
    p.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{SORT=b.dataset.pick;call();closePop();const l=O.desktop&&O.desktop.querySelector('.sf-sort .lbl');if(l&&O.tick!=='wait')l.textContent=SORT;});
    wireOpts(p,()=>{paintPop();paintDD();});
    if(POP.f!=='__sort'){const [[g,vals]]=groupsOf(POP.f);wireSearch(p,f=>{const v=match(f,vals);return v.length?`<div class="sf-opts">${optRows(f,g,v,shown())}</div>`:`<p class="sf-none">No brands match \u201c${esc((Q[f]||'').trim())}\u201d</p>`;},box=>wireOpts(box,()=>{paintPop();paintDD();}));}
  }
  // dropdown counts follow the tap at once
  function paintDD(){if(!O.desktop)return;const src=shown();const dc=O.desktop.querySelector('[data-dclear]');if(dc)dc.classList.toggle('is-off',!anyIn(src));const dv=O.desktop.querySelector('.sf-links .lnk-div');if(dv)dv.classList.toggle('is-off',!anyIn(src));O.desktop.querySelectorAll('.sf-dd[data-pop]').forEach(b=>{const f=b.dataset.pop;if(f==='__sort')return;b.innerHTML=ddInner(f,src);b.classList.toggle('is-sel',anyIn(src,f));});}
  document.addEventListener('click',()=>{if(POP)closePop();});
  addEventListener('resize',()=>{if(POP)closePop();});

  window.DG_sortFilter={
    mount(opts){
      O=Object.assign({variant:'combined',net:'fast',tick:'instant',lib:'assets/ds/icons/lib'},opts||{});
      closePop();paintPage();reorder(false);
      if(isOpen())paintDrawer();
    },
    reset(){SEL={};DONE={};SORT=SORT_DONE='Relevance';NDD=NDD_DONE=false;paintPage();reorder(false);},
    set(o){Object.assign(O,o||{});}
  };
})();
