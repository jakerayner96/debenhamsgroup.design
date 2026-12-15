/* DG Group Design System — Phone capture. Drop-in, 15 Dec 2026 (projects/phone-capture, Dan Gwynne: collect phone numbers at order confirmation
   for logged-in customers we don't have a number for).
   CSS: components.css "Phone capture" block (.phcap-*). Built from DS parts only: .fld (tel), .chk-row, .bd, .msg--success, .mdl + .modal-hd / .modal-x.
   Use:  DG_phoneCap.card(o)   → the inline card (order confirmation, under Thank You)
         DG_phoneCap.modal(o)  → the modal layer (bottom sheet on phones, small centred dialog from 600px: o.desk)
         DG_phoneCap.wire(root, o) → validation, Save, Not now / X; fires "dg:phone-saved" {number, offers} and "dg:phone-dismissed" on the document
         DG_phoneCap.show(o)   → true only for a signed-in customer with no number on the account (o.customer 'nonum'); never for 'hasnum' or 'guest'
   o: {brand, desk, customer:'nonum'|'hasnum'|'guest', offers:bool (show the optional SMS offers tick box, never pre-ticked), why:'delivery'|'order',
       saved:'07…' (draws the saved state), err:bool (draws the error state with o.value),
       why:'profile' = Jake's Figma (Order Confirmation Rokt 21269:3890): "Complete your profile", full-width Save details, saved = tick + "Your profile has been updated";
       field:'float' (DS .fld, label inside, default) | 'above' (DS .fld-stack, label over the box)} */
(function(root){
  const esc=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  const FN={debenhams:'Debenhams',boohoo:'boohoo',boohooman:'boohooMAN',plt:'PrettyLittleThing',karenmillen:'Karen Millen',warehouse:'Warehouse',brandroom:'The Brand Room'};
  const COPY={
    delivery:{h:'Get delivery updates by text',p:'Add your mobile number and we’ll text you when your order is on its way, and on the day it arrives.'},
    order:{h:'Add your mobile number',p:'We’ll text you about this order and any future orders, so you never miss a delivery.'},
    profile:{h:'Complete your profile',p:'Add your mobile number to make sure your account information is up to date.'}};
  const ERR='Enter a UK mobile number, like 07123 456789';
  /* UK mobile: 07…, +447…, 00447… (11 digits from the 0) */
  const clean=v=>String(v||'').replace(/[\s()-]/g,'');
  const valid=v=>/^(?:\+44|0044|0)7\d{9}$/.test(clean(v));
  const pretty=v=>{let d=clean(v).replace(/^(\+44|0044)/,'0');return d.length===11?d.slice(0,5)+' '+d.slice(5):d};
  const show=o=>(o.customer||'nonum')==='nonum';
  function form(o,id){const pro=o.why==='profile',L=pro?(o.field==='above'?'Phone Number':'Phone number'):'Mobile number',
      inp=`<input id="${id}-in" type="tel" inputmode="tel" autocomplete="tel" placeholder=" " value="${esc(o.value||'')}" data-phcap-in${o.err?` aria-invalid="true" aria-describedby="${id}-err"`:''}>`;
    return `<div class="phcap-fm">
      <div>${o.field==='above'?`<div class="fld-stack${o.err?' invalid':''}"><label for="${id}-in">${L}</label><span class="fld-stack-in">${inp}</span></div>`:`<label class="fld${o.err?' invalid':''}">${inp}<span class="lbl">${L}</span></label>`}${o.err?`<div class="fld-err" id="${id}-err">${ERR}</div>`:''}</div>
      ${o.offers?`<label class="chk-row"><input class="ck-in" type="checkbox" data-phcap-offers${o.offersOn?' checked':''}><span class="chk" aria-hidden="true"></span><span>Text me offers and news from ${esc(FN[o.brand]||'us')} too. You can stop at any time.</span></label>`:''}
    </div>`}
  const fine=`<p class="phcap-fine">We’ll save this number to your account. You can change it in Your Account at any time. Read our <a href="#">privacy notice</a>.</p>`;
  const saved=o=>`<div class="msg msg--success" role="status"><i></i><div class="body"><span style="flex:1">Saved. We’ll text updates to ${esc(pretty(o.saved))}.</span></div></div>`;
  const done=`<div class="phcap-done" role="status"><img src="assets/ds/icons/lib/icons-tick-circle-fill.svg" width="24" height="24" alt=""><b>Your profile has been updated</b></div>`;
  function card(o){o=o||{};if(!show(o))return '';const c=COPY[o.why]||COPY.delivery;
    if(o.why==='profile')return o.saved?`<section class="phcap phcap--saved" data-phcap aria-label="Mobile number">${done}</section>`
      :`<section class="phcap phcap--profile" data-phcap aria-labelledby="phcap-h"><div class="phcap-hd"><h2 id="phcap-h">${c.h}</h2><p>${c.p}</p></div>${form(o,'phcap')}<button type="button" class="bd pri" data-phcap-save>Save details</button></section>`;
    if(o.saved)return `<section class="phcap phcap--saved" data-phcap aria-label="Mobile number">${saved(o)}</section>`;
    return `<section class="phcap" data-phcap aria-labelledby="phcap-h"><div class="phcap-hd"><h2 id="phcap-h">${c.h}</h2><p>${c.p}</p></div>
      <div class="phcap-row">${form(o,'phcap')}<button type="button" class="bd pri" data-phcap-save>Save number</button></div>${fine}</section>`}
  function modal(o){o=o||{};if(!show(o))return '';const c=COPY[o.why]||COPY.delivery,lay=o.desk?'mdl--sm':'mdl--up';
    return `<div class="dopts-layer${o.desk?'':' dopts-layer--up'}" data-phcap-modal><div class="mdl-scrim" data-phcap-close></div>
      <div class="mdl ${lay} phcap-mdl" role="dialog" aria-modal="true" aria-labelledby="phcap-mt"><div class="modal-hd"><span class="mt" id="phcap-mt">${c.h}</span><button type="button" class="modal-x" data-phcap-close aria-label="Close"></button></div>
      <div class="mdl-bd" data-phcap>${o.saved?saved(o):`<p class="phcap-p">${c.p}</p>${form(o,'phcapm')}${fine}`}</div>
      <div class="mdl-ft">${o.saved?`<button type="button" class="bd pri" data-phcap-close>Done</button>`:`<button type="button" class="bd pri" data-phcap-save>Save number</button><button type="button" class="bd sec" data-phcap-close>Not now</button>`}</div></div></div>`}
  /* root: the document or the element holding the card / modal. o.onChange(next o) re-draws with the error or saved state; without it the DOM is patched in place */
  function wire(r,o){o=o||{};const doc=r.ownerDocument||r,fire=(n,d)=>doc.dispatchEvent(new CustomEvent(n,{detail:d||{}}));
    r.querySelectorAll('[data-phcap-save]').forEach(b=>b.onclick=e=>{e.preventDefault();const box=b.closest('[data-phcap-modal]')||b.closest('[data-phcap]')||r,inp=box.querySelector('[data-phcap-in]');if(!inp)return;
      const off=box.querySelector('[data-phcap-offers]'),v=inp.value;
      if(!valid(v)){if(o.onChange)o.onChange({err:true,value:v,offersOn:!!(off&&off.checked)});else{const f=inp.closest('.fld,.fld-stack');f.classList.add('invalid');inp.setAttribute('aria-invalid','true');if(!f.nextElementSibling)f.insertAdjacentHTML('afterend',`<div class="fld-err">${ERR}</div>`)}inp.focus();return}
      fire('dg:phone-saved',{number:pretty(v),offers:!!(off&&off.checked)});if(o.onChange)o.onChange({err:false,value:'',saved:v})});
    r.querySelectorAll('[data-phcap-in]').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const s=(i.closest('[data-phcap-modal]')||i.closest('[data-phcap]')).querySelector('[data-phcap-save]');if(s)s.click()}});
    r.querySelectorAll('[data-phcap-close]').forEach(b=>b.onclick=e=>{e.preventDefault();const m=b.closest('[data-phcap-modal]');fire('dg:phone-dismissed',{saved:!!o.saved});if(o.onClose)o.onClose();else if(m)m.remove()})}
  root.DG_phoneCap={card,modal,wire,show,valid,pretty,COPY,ERR};
})(typeof window!=='undefined'?window:globalThis);
