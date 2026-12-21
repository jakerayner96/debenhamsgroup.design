/* Content skeleton: per-fascia content and the default page of each fascia. Shared by the shell (index.html) and the page (page.html).
   Paths are from the repo root. A block = {id, t, ...settings that differ from the type defaults (assets/ds/slices.js), o:{index:{i,t,s,c}}}.
   gap / edge = each fascia's live spacing, scraped 21 Dec 2026 (README): Debenhams 4px spacer slices, boohooMAN 2 to 8, KM / boohoo / PLT 0; every site 0 side margin.
   page = the live home (live-pages.js: the live slices, art and copy, scraped 21 Dec); the hand-built pages below are the fallback. */
(function(w){
const H='assets/ds/img/home2/',N='assets/ds/nav/',PL='projects/plp-alignment/img/',LV='projects/usp-banner/img/home/';
const hw=a=>a.map(x=>H+x+'.webp'),seq=(p,a,b,ext)=>Array.from({length:b-a+1},(_,i)=>p+(a+i)+(ext||'.jpg'));
const LOGO=k=>'assets/brands/brandroom-portfolio/png/'+k+'-black.png';
const O=(...t)=>Object.fromEntries(t.map((x,i)=>[i,typeof x==='string'?{t:x}:x]));   /* item copy overrides by position */
const B={
 debenhams:{live:'4px spacer slices, 0 or 8 in places. Tiles 2 to 8 apart.',name:'Debenhams',gap:4,edge:'bleed',
  tall:hw(['women-01','women-02','women-04','women-06','men-03','men-04','home-01','home-02','beauty-02','acc-01','women-03','women-05','men-05','home-06','beauty-11','acc-04','women-07','men-07','home-07','women-08']),
  wide:hw(['home-04','beauty-04','acc-02','home-05','beauty-06','acc-03','beauty-08','acc-06','beauty-10','beauty-03','beauty-05','beauty-12']),
  face:hw(['women-09','men-06','women-11','men-08']),
  logos:['boss','hugo','calvin-klein','dkny','guess','gant','tommy-hilfiger','ted-baker','lacoste','hackett','farah','emporio-armani','valentino','skechers','timberland','birkenstock','fred-perry','clarks'].map(LOGO),
  page:[
   {id:'d1',t:'roundels',n:12,o:O('Women','Men','Beauty','Home','Kids','Shoes','Gifts','Christmas','Electricals','Fragrance','Brands','Sale')},
   {id:'d2',t:'banner',size:'s',o:O({t:'Up to 50% off Christmas gifts',s:'',c:'Shop gifts'})},
   {id:'d3',t:'banner',o:O({t:'Beauty gift sets',s:'Wrapped and ready, from the names they love',c:'Shop beauty gift sets'})},
   {id:'d4',t:'tiles',title:'',card:'image',n:3,mob:'s15'},
   {id:'d5',t:'tiles',title:'Christmas shop',card:'title',n:4,o:O('Gifts for her','Gifts for him','Stocking fillers','Decorations')},
   {id:'d6',t:'tiles',title:'',card:'discount',n:5,o:O({t:'Boss',s:'30% off'},{t:'Joules',s:'40% off'},{t:'Phase Eight',s:'25% off'},{t:'Le Creuset',s:'20% off'},{t:'Clarins',s:'15% off'})},
   {id:'d7',t:'video',text:1,o:O({t:'Christmas. For everyone',c:'Watch the ad'})},
   {id:'d8',t:'text',title:'Introducing the cast',sub:'Meet the famous faces behind our Christmas ad and shop our exclusive edits.',cta:'Meet the cast',bg:'none'},
   {id:'d9',t:'tiles',title:'',card:'title',n:4,seed:4,o:O('Emily','Mathew','Kym','The village')},
   {id:'d10',t:'banner',seed:3,o:O({t:'Games and puzzles',s:'Something for every age around the table',c:'Shop games and puzzles'})},
   {id:'d11',t:'products',title:'Countdown to Christmas',sub:'Festive finds to elevate every room, routine and wardrobe.',tabs:'Home, Beauty gift sets, Fashion'},
   {id:'d12',t:'debrief',issue:'Christmas 2026',n:3,o:O({t:'Christmas. For everyone',s:'Welcome to Christmas in the village, starring Emily Atack, Mathew Horne and Kym Marsh.',p:'Christmas'},{t:'All the festive outfits worn by the celebs in our ad',s:'Discover the party season outfits worn by our icons.',p:'Christmas'},{t:'Hosting, sorted',s:'Tableware, glassware and the small touches guests remember.',p:'Home'})},
   {id:'d13',t:'text',title:'Welcome to Debenhams',sub:'Your digital destination for fashion, beauty and home. Consider this your one-stop shop for new season looks, cult beauty names and kitchen staples.',cta:'',align:'l'}]},
 karenmillen:{live:'0 between slices. Tiles 2 apart, rail cards 8.',name:'Karen Millen',gap:0,edge:'bleed',
  tall:[N+'karenmillen/d-dresses.webp',N+'karenmillen/d-coats-jackets.webp',N+'karenmillen/d-occasion-wear.webp',N+'karenmillen/d-new-in.webp',N+'karenmillen/d-clothing.webp',N+'karenmillen/d-homeware.webp',N+'karenmillen/d-beauty.webp',N+'karenmillen/d-sale.webp',LV+'karenmillen/bkk30132-burgundy-xl.webp',LV+'karenmillen/bkk30612-black-xl.webp',LV+'karenmillen/bkk31252-grey-xl.webp',LV+'karenmillen/bkk31254-grey-xl.webp',LV+'karenmillen/bkk31639-burgundy-xl.webp'].concat(seq(PL+'karenmillen/p',0,12)),
  face:[N+'karenmillen/d-new-in.webp',N+'karenmillen/d-dresses.webp'],
  logos:['valentino','vera-wang','ted-baker','aquascutum','belstaff','hackett','boss','dkny','guess','calvin-klein','emporio-armani','lacoste'].map(LOGO),
  page:[
   {id:'k1',t:'banner',o:O({t:'Beyond the season',s:'Karen Millen x Harper\'s Bazaar',c:'Shop the edit'})},
   {id:'k2',t:'products',title:'Beyond the slopes: the après-ski edit',sub:'Considered mountain dressing, from chalet lounging to fireside evenings.',tabs:'The ski edit, Knitwear, Coats'},
   {id:'k3',t:'tiles',title:'',card:'title',n:2,mob:'grid',o:O('Petite','Plus size')},
   {id:'k4',t:'banner',seed:2,o:O({t:'Eveningwear ready',s:'',c:'Shop eveningwear'})},
   {id:'k5',t:'tiles',title:'',card:'title',n:4,o:O('Dresses','Coats','Tailoring','Knitwear')},
   {id:'k6',t:'banner',size:'m',seed:4,o:O({t:'The Georgia Louise coat edit',s:'',c:'Shop coats'})},
   {id:'k7',t:'tiles',title:'',card:'image',n:2,mob:'grid',seed:5},
   {id:'k8',t:'tiles',title:'',card:'title',n:4,seed:7,o:O('Party','Workwear','Wedding guest','Accessories')},
   {id:'k9',t:'banner',seed:6,o:O({t:'Up to 50% off',s:'Selected lines',c:'Shop sale'})},
   {id:'k10',t:'tiles',title:'',card:'title',n:3,seed:9,o:O('New in','Bestsellers','The gift shop')},
   {id:'k11',t:'banner',seed:8,o:O({t:'The winter wardrobe',s:'',c:'Shop now'})},
   {id:'k12',t:'tiles',title:'',card:'title',n:4,seed:11,o:O('Jumpsuits','Skirts','Shirts','Jackets')}]},
 boohoo:{live:'0 everywhere, one 8px spacer.',name:'boohoo',gap:0,edge:'bleed',
  tall:['d-womens','d-dresses','d-outerwear','d-new','d-occasion','d-christmas','d-shoes','d-accessories','d-autumn','d-trends','d-beauty','d-sale','d-dsgn-studio'].map(k=>N+'boohoo/'+k+'.webp').concat(seq(PL+'boohoo/p',0,14)),
  face:[N+'boohoo/d-trends.webp',N+'boohoo/d-new.webp'],
  logos:['juicy-couture','ed-hardy','skechers','crocs','love-moschino','guess','reebok','fila','havaianas','dkny','calvin-klein','true-religion'].map(LOGO),
  page:[
   {id:'b1',t:'banner',o:O({t:'Partywear',s:'Sequins, satin and everything after dark',c:'Shop partywear'})},
   {id:'b2',t:'tiles',title:'',card:'title',n:3,mob:'grid',o:O('Dresses','Co-ords','Going out tops')},
   {id:'b3',t:'banner',seed:2,o:O({t:'The AW edit',s:'Autumn winter 26',c:'Shop the edit'})},
   {id:'b4',t:'products',title:'Shop the drop',tabs:'Partywear, Coats and jackets, Cosy shop'},
   {id:'b5',t:'banner',seed:5,o:O({t:'Christmas jumpers',s:'From £15',c:'Shop now'})},
   {id:'b6',t:'tiles',title:'Shop by category',card:'title',n:6,mob:'s25',o:O('New in','Dresses','Coats','Shoes','Accessories','Beauty')},
   {id:'b7',t:'banner',size:'s',seed:7,text:1,o:O({t:'Free next day delivery with Premier',s:'',c:'Join now'})}]},
 boohooman:{live:'2 to 8 between slices, by device. Tiles 0 to 5 apart.',name:'boohooMAN',gap:4,edge:'bleed',
  tall:['cmm24740-stone-xl','cmm27673-charcoal-xl','cmm33806-ecru-xl','cmm27891-ecru-xl','cmm29703-plum-xl','cmm31949-chocolate-xl','cmm33239-chocolate-xl','cmm33255-washed-20chocolate-xl'].map(k=>LV+'boohooman/'+k+'.webp').concat(seq(PL+'boohooman/p',0,16)),
  face:[PL+'boohooman/p3.jpg',PL+'boohooman/p5.jpg'],
  logos:['adidas','ea7','lyle-scott','fila','sergio-tacchini','zavetti-canada','marshall-artist','napapijri','lacoste','reebok','farah','gym-king'].map(LOGO),
  page:[
   {id:'m1',t:'video',text:1,o:O({t:'25% off all menswear',c:'Shop now'})},
   {id:'m2',t:'products',title:'Just landed'},
   {id:'m3',t:'tiles',title:'',card:'title',n:3,mob:'grid',o:O('Hoodies','Joggers','Jackets')},
   {id:'m4',t:'banner',size:'s',seed:3,o:O({t:'Students get 20% off',s:'',c:'Verify now'})},
   {id:'m5',t:'tiles',title:'',card:'title',n:3,mob:'grid',seed:4,o:O('Knitwear','Tracksuits','Denim')},
   {id:'m6',t:'tiles',title:'',card:'title',n:2,mob:'grid',seed:7,o:O('boohooMAN Premier','Gym wear')}]},
 plt:{live:'0 between slices and tiles. 12 to 28 around the rail and text.',name:'PLT',gap:0,edge:'bleed',
  tall:['d-new-arrivals','d-dresses','d-clothing','d-outerwear','d-denim','d-co-ords','d-shoes-accessories','d-tops','d-trending','d-athleisure','d-christmas','d-autumn','d-beauty','d-sale'].map(k=>N+'plt/'+k+'.webp').concat(seq(PL+'plt/p',0,16)),
  face:[N+'plt/d-trending.webp',N+'plt/d-tops.webp'],
  logos:['tommy-hilfiger','true-religion','juicy-couture','calvin-klein','sweaty-betty','skechers','guess','dkny','reebok','ed-hardy','love-moschino','crocs'].map(LOGO),
  page:[
   {id:'p1',t:'tiles',title:'',card:'title',n:2,mob:'grid',o:O('New in','Partywear')},
   {id:'p2',t:'banner',size:'s',seed:2,text:1,o:O({t:'Up to 60% off everything',s:'',c:'Shop now'})},
   {id:'p3',t:'video',text:1,seed:3,o:O({t:'Officially licensed NFL',c:'Shop the collection'})},
   {id:'p4',t:'tiles',title:'',card:'title',n:2,mob:'grid',seed:4,o:O('Coats','Co-ords')},
   {id:'p5',t:'tiles',title:'',card:'title',n:4,seed:6,o:O('Dresses','Tops','Denim','Shoes')},
   {id:'p6',t:'banner',seed:8,o:O({t:'The denim refresh',s:'Every fit, every wash',c:'Shop denim'})},
   {id:'p7',t:'banner',size:'s',seed:9,text:1,o:O({t:'Deliver+ for £9.99 a year',s:'',c:'Find out more'})},
   {id:'p8',t:'tiles',title:'',card:'title',n:4,seed:10,o:O('Going out','Loungewear','Bags','Beauty')},
   {id:'p9',t:'products',title:'A moment for new',sub:'Season defining styles that are as versatile as they are timeless.',tabs:'New in, Trending, Bestsellers'},
   {id:'p10',t:'tiles',title:'',card:'title',n:2,mob:'grid',seed:12,o:O('Christmas','Gifts')},
   {id:'p11',t:'text',title:'About us',sub:'PrettyLittleThing is the generation-defining style source for every kind of IT girl.',cta:'',bg:'none'}]}
};
/* the default page of each fascia = its live home, converted (live-pages.js, generated from the 21 Dec scrape). The hand-built pages above stay as the fallback. */
const LIVE=w.CS_LIVE||{};Object.keys(B).forEach(k=>{if(LIVE[k]&&LIVE[k].length)B[k].page=LIVE[k]});
const liveImgs=k=>{const a=[];(LIVE[k]||[]).forEach(b=>{Object.values(b.o||{}).forEach(o=>{if(o.i)a.push(o.i);if(o.im)a.push(o.im)})});return a};
/* image pools by kind: hero (desktop = wide when the fascia has it), wide, tall, sq, face, logo */
function pool(b,kind,desk){const x=B[b]||B.debenhams;
  if(kind==='logo')return x.logos;if(kind==='face')return x.face||x.tall;
  if(kind==='wide'||(kind==='hero'&&desk))return x.wide&&x.wide.length?x.wide:x.tall;
  return x.tall}
w.CS={B,pool,
  img:(b,desk)=>(kind,i)=>{const p=pool(b,kind,desk);return p[((i%p.length)+p.length)%p.length]},
  all:b=>{const x=B[b]||B.debenhams;return [...new Set([].concat(liveImgs(b),x.wide||[],x.tall,x.face||[]))]}};   /* the picker: live art first */
})(window);
