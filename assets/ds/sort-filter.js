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
  const SORTS=['Relevance','New in','Price: low to high','Price: high to low','Bestsellers','Top rated'];
  const DATA={
    'Size':{groups:[
      ["Women's",['8','10','12','14','16','18','20','22','XS','S','M','L','XL','XXL']],
      ["Men's",['XS','S','M','L','XL','XXL']],
      ['Kids',['0 to 3 months','3 to 6 months','2 to 3 years','4 to 5 years','6 to 7 years','8 to 9 years','10 to 11 years','12 to 13 years']]]},
    'Colour':{opts:['Black','White','Cream','Beige','Brown','Grey','Navy','Blue','Green','Pink','Red','Purple','Yellow','Multi']},
    'Brands':{opts:['boohoo','Coast','Karen Millen','Oasis','Warehouse','Wallis','Dorothy Perkins','Principles','Jolie Moi','Phase Eight']},
    'Style':{opts:['A-line','Bodycon','Maxi','Midi','Mini','Shirt','Slip','Smock','Wrap','Skater']},
    'Category':{opts:['Summer Dresses','Maxi Dresses','Shirt Dresses','Wedding Dresses','Tunic','Patterned Dresses','Midi Dresses','Mini Dresses','Pink Dresses','Striped Dresses','Block Coloured Dresses','Holiday Dresses','Bubble Dresses','Layered Dresses']},
    'Body Fit':{opts:['Regular','Petite','Plus','Tall','Maternity']},
    'Price':{opts:['Under £20','£20 to £50','£50 to £100','£100 to £200','£200 and over']}
  };
  const ROOT=['Size','Colour','Brands','Style','Category','Body Fit','Price'];
  const PILLS={pills:['Size','Colour','Brands','Style','Category','Body Fit','Price'],exposed:['Category','Style','Size','Colour','Brands','Body Fit','Price']};
  const DESK=['Size','Colour','Brands','Category','Body Fit','Style','Price'];

  // state — SEL is what the shopper has tapped, DONE is what the last returned call applied
  let SEL={},DONE={},SORT='Relevance',SORT_DONE='Relevance',NDD=false,NDD_DONE=false;
  let O={},token=0,busy=false,LVL={t:'root'},ACC={},GRP={},MORE={},POP=null;
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
  const key=(f,g,v)=>f+'|'+(g||'')+'|'+v;
  const shown=()=>O.tick==='wait'?DONE:SEL;                 // what a checkbox shows
  const shownSort=()=>O.tick==='wait'?SORT_DONE:SORT;
  const groupsOf=(f,flat)=>{const d=DATA[f];if(!d)return [];if(d.groups)return flat?[d.groups[0]]:d.groups;return [[null,d.opts]];};
  const valsIn=(src,f,g)=>Object.keys(src).filter(k=>{const p=k.split('|');return p[0]===f&&(g===undefined||p[1]===(g||''));}).map(k=>k.split('|')[2]);
  const anyIn=(src,f)=>Object.keys(src).some(k=>!f||k.split('|')[0]===f);
  const ic=n=>`<img src="${O.lib}/${n}.svg" alt="">`;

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
    const gridBusy=busy&&(desk||!isOpen());                  // mobile with the drawer open: the button carries it
    if(O.grid)O.grid.classList.toggle('sf-busy',gridBusy);
    let gs=document.getElementById('sfGridSpin');
    if(gridBusy&&!gs){gs=document.createElement('div');gs.id='sfGridSpin';gs.className='sf-gridspin';gs.innerHTML='<i class="spin lg"></i>';document.body.appendChild(gs);}
    if(!gridBusy&&gs)gs.remove();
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
  function nddPill(){return `<button class="sf-pill${NDD?' on':''}" data-ndd>Next Day Delivery <span class="track"></span></button>`;}
  function paintPage(){
    const m=O.mobile,d=O.desktop,v=O.variant;
    const anyF=anyIn(DONE),sortSel=SORT_DONE!=='Relevance';
    if(m){
      if(v==='live'){
        m.innerHTML=`<div class="sf-stack"><div class="sf-split"><button data-open="root">Filters <span class="fic"></span></button><button data-open="sort">Sort: ${esc(SORT_DONE)} <i class="ch"></i></button></div>
          <span class="sf-ndd${NDD?' on':''}" data-ndd role="switch" aria-checked="${NDD}"><span class="track"></span>Next Day Delivery</span></div>`;
      }else{
        let h='';
        if(v==='combined')h=nddPill()+pill('Sort & Filter','data-open="root"',anyF||sortSel,ic('icons-filter'));
        else if(v==='pills')h=pill('Filter','data-open="root"',anyF,ic('icons-filter'))+pill('Sort','data-open="sort"',sortSel,'<i class="dn"></i>')+nddPill()+PILLS.pills.map(f=>pill(f,`data-open="facet" data-f="${esc(f)}"`,anyIn(DONE,f),'<i class="dn"></i>')).join('');
        else h=nddPill()+pill('Sort','data-open="sort"',sortSel,'<i class="dn"></i>')+PILLS.exposed.map(f=>pill(f,`data-open="facet" data-f="${esc(f)}"`,anyIn(DONE,f),'<i class="dn"></i>')).join('');
        m.innerHTML=`<div class="sf-float">${h}</div>`;
      }
      m.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>open(b.dataset.open,b.dataset.f));
    }
    if(d){
      d.classList.remove('expanded');
      d.innerHTML=`${O.ndd!==false?`<span class="sf-ndd${NDD?' on':''}" data-ndd role="switch" aria-checked="${NDD}"><span class="track"></span>Next Day Delivery</span>`:''}
        <div class="sf-filters">${DESK.map(f=>`<button class="sf-dd${anyIn(DONE,f)?' is-sel':''}" data-pop="${esc(f)}">${esc(f)}<i></i></button>`).join('')}</div>
        <a href="#" class="sf-more" data-more><u>Show more filters</u></a>
        <button class="sf-dd sf-sort" data-pop="__sort">${esc(SORT_DONE)}<i></i></button>`;
      d.querySelectorAll('[data-pop]').forEach(b=>b.onclick=e=>{e.stopPropagation();togglePop(b.dataset.pop,b);});
      const more=d.querySelector('[data-more]');more.onclick=e=>{e.preventDefault();d.classList.toggle('expanded');more.firstElementChild.textContent=d.classList.contains('expanded')?'Show fewer filters':'Show more filters';};
      // applied row under the strip (Figma desktop 4th frame)
      let row=document.getElementById('sfApplied');
      if(!row){row=document.createElement('div');row.id='sfApplied';row.className='sf-bar sf-applied-row only-desktop';d.after(row);}
      const chips=chipGroups(DONE);
      row.hidden=!chips.length;
      row.innerHTML=chips.map(c=>`<span class="sf-chip">${esc(c.label)}<button aria-label="Remove ${esc(c.label)}" data-rm="${esc(c.f)}" data-g="${esc(c.g||'')}">${ic('icons-close-12')}</button></span>`).join('')+(chips.length?'<button class="sf-clear" data-clear>Clear all</button>':'');
      row.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{clearGroup(b.dataset.rm,b.dataset.g);call();paintPage();});
      const cl=row.querySelector('[data-clear]');if(cl)cl.onclick=()=>{SEL={};call();paintPage();};
    }
    document.querySelectorAll('[data-ndd]').forEach(t=>t.onclick=()=>{NDD=!NDD;document.querySelectorAll('[data-ndd]').forEach(x=>{x.classList.toggle('on',NDD);x.setAttribute('aria-checked',NDD);});call();});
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
    LVL=kind==='facet'?{t:'facet',f}:{t:kind};ACC={};GRP={};MORE={};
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
  function optRows(f,g,vals,src){
    return vals.map(v=>{const on=!!src[key(f,g,v)];return `<button class="sf-opt" role="checkbox" aria-checked="${on}" data-f="${esc(f)}" data-g="${esc(g||'')}" data-v="${esc(v)}"><span class="chk${on?' on':''}"></span>${esc(v)}</button>`;}).join('');
  }
  // 10 options, then the DS Show more (9 Dec: Jake)
  const LIMIT=10;
  function optList(f,g,vals,src){
    const k=f+'|'+(g||''),all=!!MORE[k],list=all?vals:vals.slice(0,LIMIT);
    return `<div class="sf-opts">${optRows(f,g,list,src)}</div>`+(vals.length>LIMIT?`<button class="showmore sf-showmore" data-more-k="${esc(k)}" aria-expanded="${all}">${all?'Show less':'Show more'}</button>`:'');
  }
  const sortRows=s=>SORTS.map(o=>`<button class="sf-opt" role="radio" aria-checked="${o===s}" data-sort="${esc(o)}"><span class="rad${o===s?' on':''}"></span>${esc(o)}</button>`).join('');
  // a facet's options: flat list, or (Size) a sub-accordion per group, Women's open first
  function facetBody(f,src){
    const gs=groupsOf(f);
    if(gs.length===1)return optList(f,gs[0][0],gs[0][1],src);
    if(GRP[f]===undefined)GRP[f]=0;
    return gs.map(([g,vals],i)=>{const on=GRP[f]===i;return `<div class="sf-grp${on?' open':''}"><button class="sf-grp-h" data-gf="${esc(f)}" data-gi="${i}" aria-expanded="${on}">${esc(g)}<i></i></button>${on?optList(f,g,vals,src):''}</div>`;}).join('');
  }
  function accRow(id,label,body){
    const on=!!ACC[id];
    return `<div class="acc${on?' open':''}"><button class="acc-h" data-acc="${esc(id)}" aria-expanded="${on}">${esc(label)}${ic('icons-down')}</button>${on?`<div class="acc-b">${body}</div>`:''}</div>`;
  }
  function paintDrawer(){
    const dr=document.getElementById('sfDrawer');if(!dr)return;
    const src=shown(),prev=dr.querySelector('.rows'),st=prev?prev.scrollTop:0;
    let title='Filters',body='';
    if(LVL.t==='root'){
      title=O.variant==='combined'?'Sort & Filter':'Filters';
      const chips=chipGroups(src);
      body+=chips.length?`<div class="sf-applied"><button class="sf-clear" data-clear>Clear all</button><div class="sf-chips">${chips.map(c=>`<span class="sf-chip sf-chip--x"><button aria-label="Remove ${esc(c.label)}" data-rm="${esc(c.f)}" data-g="${esc(c.g||'')}">${ic('icons-close-12')}</button>${esc(c.label)}</span>`).join('')}</div></div>`:'';
      // every section is an accordion: a tap expands it in place to its tick boxes (never a tap through to a second screen)
      body+=`<div class="acc-set sf-accs">${(O.variant==='combined'?accRow('__sort','Sort',`<div class="sf-opts">${sortRows(shownSort())}</div>`):'')+ROOT.map(f=>accRow(f,f,facetBody(f,src))).join('')}</div>`;
    }else if(LVL.t==='sort'){
      title='Sort';body=`<div class="sf-opts">${sortRows(shownSort())}</div>`;
    }else{ // single-facet drawer (pills / exposed): Clear all + a chip per value, as Figma 1665:6045 / 1783:13205
      title=LVL.f;
      const vs=Object.keys(src).filter(k=>k.split('|')[0]===LVL.f).map(k=>k.split('|'));
      body+=vs.length?`<div class="sf-applied"><button class="sf-clear" data-clear-f="${esc(LVL.f)}">Clear all</button><div class="sf-chips">${vs.map(([f,g,v])=>`<span class="sf-chip sf-chip--x"><button aria-label="Remove ${esc(v)}" data-rmv="${esc(v)}" data-f="${esc(f)}" data-g="${esc(g)}">${ic('icons-close-12')}</button>${esc(v)}</span>`).join('')}</div></div>`:'';
      body+=facetBody(LVL.f,src);
    }
    dr.setAttribute('aria-label',title);
    // header = the DS modal header (.modal-hd: title SemiBold 20, 16px close at gap 6)
    dr.innerHTML=`<div class="modal-hd"><span class="mt">${esc(title)}</span><button class="modal-x" aria-label="Close"></button></div>
      <div class="rows">${body}</div>
      <button class="sf-cta${busy?' spn':''}" aria-busy="${busy}"><span class="lbl">View products</span><i class="spin"></i></button>`;
    dr.querySelector('.rows').scrollTop=st; // a repaint keeps the scroll position
    dr.querySelector('.modal-x').onclick=close;
    dr.querySelector('.sf-cta').onclick=()=>{if(!busy)close();};
    dr.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{const id=b.dataset.acc;ACC[id]=!ACC[id];paintDrawer();});
    dr.querySelectorAll('[data-gi]').forEach(b=>b.onclick=()=>{const f=b.dataset.gf,i=+b.dataset.gi;GRP[f]=GRP[f]===i?-1:i;paintDrawer();});
    dr.querySelectorAll('[data-more-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.moreK;MORE[k]=!MORE[k];paintDrawer();});
    wireOpts(dr,paintDrawer);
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
  function refreshChips(root,repaint){if(root.querySelector('.sf-applied')||root.querySelector('[data-clear-f],[data-clear]')||root.id==='sfDrawer')repaint();} // the applied chips follow the tap at once

  /* ---------- desktop dropdown panel (Figma desktop: accordion groups, checkboxes) ---------- */
  function togglePop(f,btn){if(POP&&POP.f===f){closePop();return;}closePop();POP={f,btn,openG:0};paintPop();}
  function closePop(){const p=document.getElementById('sfPop');if(p)p.remove();if(POP&&POP.btn)POP.btn.classList.remove('open');POP=null;}
  function paintPop(){
    if(!POP)return;
    let p=document.getElementById('sfPop');
    if(!p){p=document.createElement('div');p.id='sfPop';p.className='sf-pop';p.onclick=e=>e.stopPropagation();document.body.appendChild(p);}
    const btn=O.desktop&&O.desktop.querySelector(`[data-pop="${CSS.escape(POP.f)}"]`)||POP.btn;POP.btn=btn;btn.classList.add('open');
    const r=btn.getBoundingClientRect();
    p.style.top=(r.bottom+scrollY+4)+'px';
    p.style.left=Math.min(r.left+scrollX,scrollX+innerWidth-300)+'px';
    p.style.minWidth=Math.max(r.width,240)+'px';
    const src=shown(),st=p.scrollTop;
    if(POP.f==='__sort'){
      const s=shownSort();
      p.innerHTML=SORTS.map(o=>`<button class="sf-opt" role="radio" aria-checked="${o===s}" data-sort="${esc(o)}"><span class="rad${o===s?' on':''}"></span>${esc(o)}</button>`).join('');
    }else{
      const gs=groupsOf(POP.f);
      p.innerHTML=gs.length>1
        ?gs.map(([g,vals],i)=>`<div class="sf-grp${i===POP.openG?' open':''}"><button class="sf-grp-h" data-gi="${i}" aria-expanded="${i===POP.openG}">${esc(g)}<i></i></button>${i===POP.openG?`<div class="sf-opts">${optRows(POP.f,g,vals,src)}</div>`:''}</div>`).join('')
        :`<div class="sf-opts">${optRows(POP.f,gs[0][0],gs[0][1],src)}</div>`;
    }
    p.scrollTop=st;
    p.querySelectorAll('[data-gi]').forEach(b=>b.onclick=()=>{POP.openG=+b.dataset.gi===POP.openG?-1:+b.dataset.gi;paintPop();});
    wireOpts(p,()=>{});
  }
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
