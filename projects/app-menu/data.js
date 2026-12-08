/* App Menu 2027: brand content and the component list. Shared by the shell (index.html) and the page (page.html).
   Paths are from the repo root. Cutouts (img/cut) are transparent, for the floating tile style.
   A block in the menu is {id, t, ...only the settings that differ from TYPES[t].d, o:{index:{l:label, i:image}}}. */
(function(w){
const H='assets/ds/img/home2/',N='assets/ds/nav/',PL='projects/plp-alignment/img/',MH='projects/usp-banner/img/home/boohooman/',I='projects/app-menu/img/';
const CUT=k=>I+'cut/'+k+'.webp',LOGO=k=>'assets/brands/brandroom-portfolio/png/'+k+'-black.png';
const wp=(p,a)=>a.map(x=>p+x+'.webp'),seq=k=>[0,1,2,3,4,5,6,7].map(i=>k+'-'+i);
const B={
 debenhams:{t2:'Women',member:'Unlimited delivery',banner:H+'men-05.webp',
  l1:[['Women','deb-5',H+'women-01.webp'],['Men','deb-men',H+'men-04.webp'],['Beauty','deb-beauty',H+'beauty-02.webp'],['Home','deb-home',H+'home-06.webp'],['Gifts','deb-gifts',H+'home-02.webp'],['Shoes','deb-shoes',H+'acc-01.webp'],['Bags & accessories','deb-bags',H+'acc-04.webp'],['New in','deb-0',H+'women-02.webp']],
  l2:[['Dresses','deb-5',H+'women-01.webp'],['Coats & jackets','deb-7',H+'women-04.webp'],['Knitwear','deb-0',H+'women-06.webp'],['Tops','deb-1',H+'women-02.webp'],['Jeans','deb-4',H+'women-03.webp'],['Boots','deb-6',H+'acc-01.webp'],['Bags','deb-bags',H+'acc-02.webp'],['Watches','deb-watch',H+'acc-04.webp']],
  imgs:wp(H,['women-01','women-02','women-04','women-06','men-03','men-04','men-05','beauty-02','home-06','acc-04','women-03','women-05']),
  cuts:['deb-5','deb-0','deb-1','deb-7','deb-2','deb-3','deb-4','deb-6','deb-men','deb-men2','deb-beauty','deb-shoes','deb-home','deb-gifts','deb-bags','deb-watch'],
  logos:['boss','hugo','calvin-klein','dkny','guess','gant','tommy-hilfiger','ted-baker','lacoste']},
 boohoo:{t2:'Clothing',member:'boohoo Premier',banner:N+'boohoo/d-christmas.webp',
  l1:[['New in','boo-0',N+'boohoo/d-new.webp'],['Clothing','boo-3',N+'boohoo/d-womens.webp'],['Dresses','boo-6',N+'boohoo/d-dresses.webp'],['Coats & jackets','boo-2',N+'boohoo/d-outerwear.webp'],['Partywear','boo-7',N+'boohoo/d-occasion.webp'],['Christmas','boo-1',N+'boohoo/d-christmas.webp'],['Shoes','boo-4',N+'boohoo/d-shoes.webp'],['Accessories','boo-5',N+'boohoo/d-accessories.webp']],
  l2:[['Dresses','boo-3',N+'boohoo/d-dresses.webp'],['Tops','boo-6',N+'boohoo/d-womens.webp'],['Co-ords','boo-1',N+'boohoo/d-trends.webp'],['Jeans','boo-4',N+'boohoo/d-new.webp'],['Knitwear','boo-0',N+'boohoo/d-autumn.webp'],['Coats & jackets','boo-2',N+'boohoo/d-outerwear.webp'],['Jumpsuits','boo-5',N+'boohoo/d-occasion.webp'],['Skirts','boo-7',N+'boohoo/d-dsgn-studio.webp']],
  imgs:wp(N+'boohoo/d-',['womens','dresses','outerwear','new','occasion','christmas','shoes','accessories','autumn','trends']),cuts:seq('boo'),
  logos:['juicy-couture','ed-hardy','skechers','crocs','love-moschino','guess','reebok','fila','havaianas']},
 boohooman:{t2:'Clothing',member:'boohooMAN Premier',banner:MH+'cmm29703-plum-xl.webp',
  l1:[['New in','man-4',MH+'cmm24740-stone-xl.webp'],['Clothing','man-7',MH+'cmm27673-charcoal-xl.webp'],['T-shirts','man-6',MH+'cmm33255-washed-20chocolate-xl.webp'],['Joggers','man-5',MH+'cmm29703-plum-xl.webp'],['Hoodies','man-0',MH+'cmm33239-chocolate-xl.webp'],['Coats & jackets','man-2',MH+'cmm27891-ecru-xl.webp'],['Knitwear','man-3',MH+'cmm33806-ecru-xl.webp'],['Tracksuits','man-1',MH+'cmm31949-chocolate-xl.webp']],
  l2:[['Hoodies & sweatshirts','man-0',MH+'cmm33239-chocolate-xl.webp'],['T-shirts','man-6',MH+'cmm33255-washed-20chocolate-xl.webp'],['Joggers','man-5',MH+'cmm29703-plum-xl.webp'],['Jeans','man-1',MH+'cmm24740-stone-xl.webp'],['Jackets & coats','man-2',MH+'cmm27673-charcoal-xl.webp'],['Shirts','man-3',PL+'boohooman/p3.jpg'],['Tracksuits','man-7',MH+'cmm31949-chocolate-xl.webp'],['Shorts','man-4',PL+'boohooman/p1.jpg']],
  imgs:wp(MH,['cmm24740-stone-xl','cmm27673-charcoal-xl','cmm27891-ecru-xl','cmm29703-plum-xl','cmm31949-chocolate-xl','cmm33239-chocolate-xl','cmm33255-washed-20chocolate-xl','cmm33806-ecru-xl']).concat([PL+'boohooman/p0.jpg',PL+'boohooman/p2.jpg']),cuts:seq('man'),
  logos:['adidas','ea7','lyle-scott','fila','sergio-tacchini','zavetti-canada','marshall-artist','napapijri','lacoste']},
 plt:{t2:'Clothing',member:'PLT Royalty',banner:N+'plt/d-christmas.webp',
  l1:[['New in','plt-1',N+'plt/d-new-arrivals.webp'],['Clothing','plt-7',N+'plt/d-clothing.webp'],['Dresses','plt-0',N+'plt/d-dresses.webp'],['Co-ords','plt-3',N+'plt/d-co-ords.webp'],['Trending','plt-2',N+'plt/d-trending.webp'],['Coats & jackets','plt-4',N+'plt/d-outerwear.webp'],['Denim','plt-5',N+'plt/d-denim.webp'],['Shoes & accessories','plt-6',N+'plt/d-shoes-accessories.webp']],
  l2:[['Dresses','plt-1',N+'plt/d-dresses.webp'],['Tops','plt-2',N+'plt/d-tops.webp'],['Co-ords','plt-3',N+'plt/d-co-ords.webp'],['Jeans','plt-0',N+'plt/d-denim.webp'],['Knitwear','plt-4',N+'plt/d-autumn.webp'],['Coats & jackets','plt-5',N+'plt/d-outerwear.webp'],['Loungewear','plt-6',N+'plt/d-athleisure.webp'],['Skirts','plt-7',N+'plt/d-christmas.webp']],
  imgs:wp(N+'plt/d-',['new-arrivals','clothing','dresses','outerwear','denim','co-ords','shoes-accessories','tops','trending','athleisure','christmas','autumn']),cuts:seq('plt'),
  logos:['tommy-hilfiger','true-religion','juicy-couture','calvin-klein','sweaty-betty','skechers','guess','dkny','reebok']},
 karenmillen:{t2:'Clothing',member:'Karen Millen Premier',banner:I+'km/l3.jpg',
  l1:[['New in','km-0',I+'km/l2.jpg'],['Dresses','km-4',I+'km/l1.jpg'],['Coats & jackets','km-3',I+'km/l0.jpg'],['Occasionwear','km-1',I+'km/l3.jpg'],['Workwear','km-2',PL+'karenmillen/p2.jpg'],['Knitwear','km-5',PL+'karenmillen/p5.jpg'],['Tailoring','km-6',PL+'karenmillen/p6.jpg'],['Sale','km-7',I+'km/l4.jpg']],
  l2:[['Dresses','km-4',I+'km/l1.jpg'],['Coats & jackets','km-3',I+'km/l0.jpg'],['Knitwear','km-5',PL+'karenmillen/p5.jpg'],['Tailoring','km-2',PL+'karenmillen/p2.jpg'],['Tops & shirts','km-1',PL+'karenmillen/p1.jpg'],['Trousers','km-6',PL+'karenmillen/p6.jpg'],['Skirts','km-0',PL+'karenmillen/p0.jpg'],['Jumpsuits','km-7',PL+'karenmillen/p7.jpg']],
  imgs:[0,1,2,3,4,5].map(i=>I+'km/l'+i+'.jpg').concat([0,1,2,3].map(i=>PL+'karenmillen/p'+i+'.jpg')),cuts:seq('km'),
  logos:['ted-baker','vera-wang','belstaff','aquascutum','ilse-jacobsen','valentino','hunter','dkny','boss']}
};
const LOGOS='adidas aldo altra aquascutum armani-exchange belstaff birkenstock boss calvin-klein castore clarks crew-clothing crocs diadora dickies dkny ea7 ed-hardy emporio-armani farah fila fitflop fred-perry gant guess gym-king hackett havaianas hugo hunter ilse-jacobsen juicy-couture lacoste lee love-moschino lyle-scott marshall-artist napapijri reebok sergio-tacchini skechers sorel sweaty-betty ted-baker timberland tommy-hilfiger toms true-religion valentino vera-wang wrangler zavetti-canada'.split(' ');
/* The components. d = defaults. */
const TYPES={
 carousel:{name:'Carousel',d:{title:'Highlights',shape:'portrait',n:4}},
 tiles:{name:'Tiles',d:{size:'compact',img:'cutout',n:6,offer:0,offerL:'Offers end soon',offerT:'Unmissable offers'}},
 banner:{name:'Banner',d:{label:'The Christmas edit is here',n:1}},
 brands:{name:'Brands',d:{title:'Brands',link:'View all',style:'inverted',n:6}},
 bands:{name:'Full width tiles',d:{n:4}},
 grid:{name:'Full width grid',d:{layout:'mosaic',n:8}},
 cards:{name:'Square tiles',d:{n:4}}
};
const PROMO=['Just arrived','Up to 40% off','20% off knitwear','Partywear','Gifts'];
const AM={B,TYPES,LOGOS,CUT,LOGO,
 conf:b=>Object.assign({},TYPES[b.t].d,b),
 /* the images offered when you change a picture */
 pool:(brand,b)=>{const x=B[brand],c=AM.conf(b);return b.t==='brands'?LOGOS.map(LOGO):(b.t==='tiles'&&c.img==='cutout')?x.cuts.map(CUT):x.imgs},
 /* label + image of cell i: the brand default, unless the block overrides it. pics = uploaded pictures (pic_<id>: data URL) */
 item:(brand,level,b,i,pics)=>{const x=B[brand],c=AM.conf(b),o=(b.o&&b.o[i])||{},n=x.imgs.length;let d;
  if(b.t==='carousel')d=[PROMO[i%PROMO.length],x.imgs[(i*2)%n]];
  else if(b.t==='cards')d=[[x.member,'Gift cards','Student discount','Sale','Refer a friend','Help'][i%6],x.imgs[[0,7,8,6,3,5][i%6]%n]];
  else if(b.t==='banner')d=[c.label,x.banner];
  else if(b.t==='brands')d=['',LOGO(x.logos[i%x.logos.length])];
  else{const L=level===2?x.l2:x.l1,r=L[i%L.length];d=[r[0],(b.t==='tiles'&&c.img==='cutout')?CUT(r[1]):r[2]]}
  let img=o.i||d[1];if(img[0]==='@')img=(pics&&pics[img.slice(1)])||d[1];
  return {label:o.l!=null?o.l:d[0],img}}
};
w.AM=AM;
})(typeof window!=='undefined'?window:globalThis);
