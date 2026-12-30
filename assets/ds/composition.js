/* DS drop-in: Product composition (30 Dec 2026, Charlotte Atkinson for FR, projects/product-composition).
   France (AGEC anti-waste law) needs a product sheet on the PDP with the environmental qualities of the product and its packaging,
   from a file uploaded weekly. On the PDP (templates/pdp.html S.comp): a text link at the end of the Product Details & Care accordion
   opens the sheet in the DS modal (Jake, 30 Dec: two options):
     o.style 'pop'  = Option 1, pop-up, as the seller info modal: desktop .mdl--sm (512, centred) · mobile .mdl--alert (centred, 16 margins)
     o.style 'side' = Option 2, slide out: desktop .mdl--side (480, flush right, as ASOS FR) · mobile the DS slide up (.mdl--up)
   Copy in en or fr (o.lang). Data: o.data = {fabric, recycled, micro, weave, dye, make, packRecycled, updated} (defaults below = a sample row of the weekly file).
   API: DG_composition.link(o) · .sheet(o) · .modal(o) · .open(doc,o) · .mount(doc,o). Close = the DS 16px .modal-x, X or a tap outside. */
(function(root){
  const esc=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  const LIB='assets/ds/icons/lib/';
  const DATA={fabric:{en:'Main: 95% polyester, 5% elastane. Lining: 100% polyester.',fr:'Principal : 95 % polyester, 5 % élasthanne. Doublure : 100 % polyester.'},
    recycled:0,micro:true,weave:'CN',dye:'CN',make:'CN',packRecycled:30,updated:'28/12/2026'};
  const COUNTRY={CN:{en:'China',fr:'Chine'},TR:{en:'Turkey',fr:'Turquie'},IN:{en:'India',fr:'Inde'},BD:{en:'Bangladesh',fr:'Bangladesh'},PT:{en:'Portugal',fr:'Portugal'},GB:{en:'United Kingdom',fr:'Royaume-Uni'},MA:{en:'Morocco',fr:'Maroc'}};
  const T={
    en:{link:'Show more product and packaging information',title:'About This Product',
      sheet:'Product sheet: environmental qualities and characteristics',comp:'Composition',
      prod:'Environmental qualities and characteristics of the product',pack:'Environmental qualities and characteristics of the packaging',
      rec:'Recycled material',noRec:'Contains no recycled material',hasRec:n=>`Contains ${n}% recycled material`,
      mic:'Plastic microfibres',micY:'Releases plastic microfibres into the environment when washed',
      trace:'Traceability',weave:'Weaving',dye:'Dyeing and printing',make:'Making',
      packRec:n=>n?`Packaging contains ${n}% recycled material`:'Packaging contains no recycled material',
      sort:'Disposal',sortTx:'Sort your waste. Check your local council’s sorting rules.',upd:'Last updated'},
    fr:{link:'Afficher plus d’informations sur le produit et l’emballage',title:'À propos de ce produit',
      sheet:'Fiche produit relative aux qualités et caractéristiques environnementales',comp:'Composition',
      prod:'Qualités et caractéristiques environnementales du produit',pack:'Qualités et caractéristiques environnementales de l’emballage',
      rec:'Incorporation de matière recyclée',noRec:'Ne contient pas de matière recyclée',hasRec:n=>`Contient ${n} % de matière recyclée`,
      mic:'Microfibres plastiques',micY:'Rejette des microfibres plastiques dans l’environnement lors du lavage',
      trace:'Traçabilité',weave:'Pays de tissage',dye:'Pays de teinture et d’impression',make:'Pays de confection',
      packRec:n=>n?`Emballage contenant ${n} % de matière recyclée`:'Emballage ne contenant pas de matière recyclée',
      sort:'Instructions d’élimination des déchets',sortTx:'Tri sélectif des déchets. Consultez les consignes de votre commune.',upd:'Dernière mise à jour'}};
  const L=o=>T[(o&&o.lang)==='fr'?'fr':'en'];
  const D=o=>Object.assign({},DATA,(o&&o.data)||{});
  const ctry=(c,l)=>esc((COUNTRY[c]||{})[l]||c);
  const row=(k,v)=>`<div class="comp-row"><dt>${k}</dt><dd>${v}</dd></div>`;
  /* the sheet: Composition · product qualities · packaging qualities · last updated (the caption, the only grey text) */
  function sheet(o){const t=L(o),d=D(o),l=(o&&o.lang)==='fr'?'fr':'en',fab=typeof d.fabric==='string'?d.fabric:d.fabric[l];
    return `<div class="comp">
      ${o&&o.head===false?'':`<p class="comp-lede">${t.sheet}</p>`}
      <section class="comp-sec"><h3>${t.comp}</h3><p>${esc(fab)}</p></section>
      <section class="comp-sec"><h3>${t.prod}</h3><dl>
        ${row(t.rec,d.recycled?t.hasRec(d.recycled):t.noRec)}
        ${d.micro?row(t.mic,t.micY):''}
        ${row(t.trace,`${t.weave}: ${ctry(d.weave,l)}<br>${t.dye}: ${ctry(d.dye,l)}<br>${t.make}: ${ctry(d.make,l)}`)}</dl></section>
      <section class="comp-sec"><h3>${t.pack}</h3><dl>
        ${row(t.rec,t.packRec(d.packRecycled))}
        ${row(t.sort,t.sortTx)}</dl></section>
      <p class="comp-upd">${t.upd}: ${esc(d.updated)}</p></div>`}
  /* 'link': the text link at the end of Product Details & Care */
  const link=o=>`<p class="comp-lnk"><button type="button" class="lnk" data-comp-open>${L(o).link}</button></p>`;
  function modal(o){const t=L(o),desk=!!(o&&o.desk),pop=o&&o.style==='pop',side=desk&&!pop,lay=side?'mdl--side mdl-anim-side':desk?'mdl--sm':pop?'mdl--alert':'mdl--up';
    return `<div class="${side?'mdl-layer mdl-layer--side':'dopts-layer'+(desk||pop?'':' dopts-layer--up')}" data-comp-modal><div class="mdl-scrim" data-comp-close></div>
      <div class="mdl ${lay} comp-mdl" role="dialog" aria-modal="true" aria-label="${esc(t.title)}">
        <div class="modal-hd"><span class="mt">${t.title}</span><button class="modal-x" data-comp-close aria-label="Close"></button></div>
        <div class="mdl-bd">${sheet(o)}</div></div></div>`}
  function open(doc,o){doc.querySelectorAll('[data-comp-modal]').forEach(n=>n.remove());doc.body.insertAdjacentHTML('beforeend',modal(o));
    const m=doc.querySelector('[data-comp-modal]'),w=m.querySelector('.mdl'),sc=m.querySelector('.mdl-scrim');
    const close=()=>{w.classList.remove('mdl-anim-side');w.classList.add(w.classList.contains('mdl--side')?'mdl-anim-side-out':w.classList.contains('mdl--up')?'mdl-anim-down':'mdl-anim-fade-out');sc.classList.add('mdl-scrim--out');setTimeout(()=>m.remove(),300)};   /* leaves the way it came (DS rule, 3 Nov): slide out back right, slide up sinks, pop-up fades; scrim fades with it */
    m.querySelectorAll('[data-comp-close]').forEach(x=>x.onclick=close);
    doc.dispatchEvent(new CustomEvent('dg:comp-open',{detail:{lang:(o&&o.lang)||'en'}}));return m}
  function mount(doc,o){doc.querySelectorAll('[data-comp-open]').forEach(b=>b.onclick=e=>{e.preventDefault();open(doc,typeof o==='function'?o():o)})}
  root.DG_composition={link,sheet,modal,open,mount,T,DATA};
})(typeof window!=='undefined'?window:globalThis);
