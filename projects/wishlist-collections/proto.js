/* Wishlist collections prototype (9 Dec 2026) — the shopper-state layer, added after projects/master/master.js.
   page.html has already put the DS wishlist store (assets/ds/wishlist.js, localStorage dg-wishlist:<brand>) in the state the panel picked
   (first wishlist · no collections yet · has collections). This tells the shell where the store is now, as the shopper taps hearts and makes collections. */
(function(){
  const tell=()=>{try{if(window.DG_wishlist&&DG_wishlist.state)parent.postMessage({protoWl:DG_wishlist.state()},'*')}catch(e){}};
  document.addEventListener('dg:wishlist-change',()=>setTimeout(tell,0));
  if(document.readyState==='complete')setTimeout(tell,100);else addEventListener('load',()=>setTimeout(tell,100));
})();
