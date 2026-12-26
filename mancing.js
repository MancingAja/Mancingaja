// MANCING AJA: lempar, tunggu, tarik, hasil
// peluang (%) dari Leviathan sampai Missed
const PELUANG=[.001,.005,.01,.05,.2,.8,2,6,12,18,22,20,10,5,3,.9339];
(()=>{
const css=document.createElement('style');
css.textContent=`#peta .pesan{position:fixed;left:50%;top:36%;translate:-50%;font-size:28px;white-space:nowrap;pointer-events:none}
#peta .bar{position:fixed;left:50%;translate:-50%;bottom:104px;width:min(40vw,320px);height:28px;border:3px solid #0a1538;border-radius:20px;background:#0a153899;overflow:hidden}
#peta .bar i{display:block;height:100%;background:linear-gradient(#ffe638,#ff9a00)}
#peta .hasil{position:fixed;left:50%;top:58px;translate:-50%;display:flex;align-items:center;gap:14px;white-space:nowrap;pointer-events:none;font-size:24px;text-shadow:-2px 0 #0a1538,2px 0 #0a1538,0 -2px #0a1538,0 3px #0a1538}
#peta .hasil svg{width:96px;height:68px}
#peta .hasil b{font-weight:400;color:#ffdc2b}
#peta .bar[hidden],#peta .hasil[hidden]{display:none}`;
document.head.append(css);
// joran: nama, harga, luck (%), warna
const JORAN=[['Joran Bambu',0,0,'#c9a45c'],['Joran Kayu',500,3,'#a5662f'],['Joran Rotan',1200,7,'#e8c27a'],['Joran Fiber',2500,12,'#5fb3b3'],['Joran Pemula Pro',4000,18,'#3f8fe0'],['Joran Karbon',6500,25,'#3a4254'],['Joran Grafit',10000,35,'#6b7280'],['Joran Pelangi',15000,48,'#ff6fa8'],['Joran Baja',22000,62,'#8fa3bf'],['Joran Perunggu',32000,78,'#cd7f32'],['Joran Perak',45000,95,'#dfe7f0'],['Joran Emas',65000,115,'#ffc928'],['Joran Zamrud',90000,140,'#2fbf71'],['Joran Safir',125000,165,'#2f6bff'],['Joran Rubi',170000,195,'#e53935'],['Joran Berlian',240000,230,'#9ff0ff'],['Joran Naga',350000,280,'#19c3a6'],['Joran Phoenix',500000,340,'#ff5a1f'],['Joran Samudra',750000,410,'#1c5fd0'],['Joran Leviathan',1200000,500,'#8b2fd0']];
// bentuk tiap joran: warna kedua + ciri (r ruas, s serat, l lilitan, p pita, k anyaman, w pelangi, c cincin, g/G gulungan,
// q permata, m mahkota, K kristal, d duri, h kepala naga, y sayap, a api, t trisula, o bola sakti, * kilau)
const GAYA=[['#6f8f2f','r'],['#5a3518','s'],['#7a4a22','lr'],['#ffffff','pcg'],['#ffd21a','pcg'],['#aab6cc','kcg'],['#4cc0ff','kcG'],['#ffffff','wcG'],['#2b3242','rcG'],['#5a3a1a','lcGq'],['#4cc0ff','pcGq'],['#fff4a8','pcGm*'],['#b6ffd9','lcGqK*'],['#9ff0ff','pcGqK*'],['#ffd21a','lcGqm*'],['#ffffff','kcGqK*'],['#ffd21a','dhcG*'],['#ffd21a','lycGa*'],['#7fffd4','pdcGt*'],['#19e0c0','ldhcGo*']];
function ikonJoran(i){
  const c=JORAN[i][3],[c2,f]=GAYA[i],ada=k=>f.includes(k),N='#0a1538';
  const p=t=>[(1-t)**2*10+2*t*(1-t)*40+t*t*88,(1-t)**2*46+2*t*(1-t)*18+t*t*10];
  const garis=(a,b,w,l,x='')=>`<path d="M${Array.from({length:13},(_,k)=>p(a+(b-a)*k/12)).join('L')}" fill="none" stroke="${w}" stroke-width="${l}" stroke-linecap="round" ${x}/>`;
  const bentuk=(d,w)=>`<path d="${d}" fill="${w}" stroke="${N}" stroke-width="2" stroke-linejoin="round"/>`;
  const bulat=(x,y,r,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${w}" stroke="${N}" stroke-width="2"/>`;
  const [tx,ty]=p(1),[gx,gy]=p(.27);
  let h='';
  if(ada('y'))h+=bentuk('M26 36Q2 30 2 6Q10 18 18 18Q12 8 14 0Q28 12 30 32Z','#ff5a1f')+bentuk('M28 38Q52 48 66 36Q54 38 50 34Q62 30 64 24Q42 22 28 34Z',c2);
  const tebal=ada('r')&&i===0?7:5;
  h+=garis(0,1,N,tebal+4);
  if(ada('w'))h+=['#e53935','#ff9f1a','#ffd21a','#45d16f','#2f86eb','#b46bff'].map((w,k)=>garis(k/6,(k+1)/6,w,5)).join('');
  else h+=garis(0,1,c,tebal);
  if(ada('p'))h+=garis(.2,.95,c2,5,'stroke-dasharray="3 11"');
  if(ada('k'))h+=garis(.18,.95,c2,3,'stroke-dasharray="2 3"');
  if(ada('l'))h+=`<path d="M${Array.from({length:22},(_,k)=>{const[x,y]=p(.18+k*.036);return[x+(k&1?2:-2),y+(k&1?3:-3)]}).join('L')}" fill="none" stroke="${c2}" stroke-width="1.8"/>`;
  if(ada('s'))h+=[.35,.55,.76].map(t=>{const[x,y]=p(t);return`<ellipse cx="${x}" cy="${y}" rx="2.5" ry="1.5" fill="${c2}"/>`}).join('');
  if(ada('r'))h+=[.3,.48,.66,.82].map(t=>{const[x,y]=p(t);return`<path d="M${x-2} ${y-5}L${x+3} ${y+4}" stroke="${c2}" stroke-width="2.5"/>`}).join('');
  if(ada('d'))h+=[.38,.52,.66,.8].map(t=>{const[x,y]=p(t);return bentuk(`M${x-4} ${y-1}L${x-4} ${y-13}L${x+4} ${y-5}Z`,c2)}).join('');
  if(ada('c'))h+=[.5,.72,.9].map(t=>{const[x,y]=p(t);return`<circle cx="${x+2}" cy="${y+4}" r="2.6" fill="none" stroke="${N}" stroke-width="1.6"/>`}).join('');
  h+=garis(0,.17,N,11)+garis(0,.17,i<4?'#8a5a2b':i<10?'#d9a05b':'#2b2430',7);
  if(ada('g'))h+=bulat(gx+3,gy+7,5.5,'#9aa7c2')+bulat(gx+3,gy+7,1.8,N);
  if(ada('G'))h+=bulat(gx+3,gy+8,8,c)+bulat(gx+3,gy+8,3.5,c2)+`<path d="M${gx+3} ${gy+8}l9 5" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>`;
  if(ada('h'))h+=bentuk('M2 44L6 34L14 40L20 36L22 46Q18 58 6 54L0 50L8 48Z',c)+bentuk('M6 35L2 26L12 36Z',c2)+bulat(13,45,2.4,'#fff27a');
  if(ada('q'))h+=bentuk('M9 40l6 6-6 7-6-7Z',c2);
  h+=`<path d="M${tx} ${ty}q10 8 6 24" fill="none" stroke="#fff" stroke-width="1.3"/>`+bulat(tx+6,ty+27,3.5,'#e8281e');
  if(ada('m'))h+=bentuk(`M${tx-8} ${ty}L${tx-10} ${ty-11}L${tx-4} ${ty-6}L${tx} ${ty-13}L${tx+4} ${ty-6}L${tx+10} ${ty-11}L${tx+8} ${ty}Z`,'#ffd21a');
  if(ada('K'))h+=bentuk(`M${tx} ${ty-14}l7 9-7 10-7-10Z`,c2);
  if(ada('a'))h+=bentuk(`M${tx-7} ${ty+2}Q${tx-12} ${ty-8} ${tx-2} ${ty-10}Q${tx-4} ${ty-4} ${tx+2} ${ty-16}Q${tx+14} ${ty-4} ${tx+5} ${ty+3}Z`,'#ff9f1a')+bulat(tx,ty-2,3,'#fff27a');
  if(ada('t'))h+=bentuk(`M${tx-9} ${ty-14}l3 8h4l2-12 2 12h4l3-8-1 14h-16Z`,c2);
  if(ada('o'))h+=`<circle cx="${tx}" cy="${ty-4}" r="12" fill="${c2}" opacity=".35"/>`+bulat(tx,ty-4,6.5,c2)+`<circle cx="${tx-2}" cy="${ty-6}" r="2" fill="#fff"/>`;
  if(ada('*'))h+=[[30,10],[66,40],[52,0]].map(([x,y])=>`<path d="M${x} ${y-5}l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5Z" fill="#fff"/>`).join('');
  return`<svg viewBox="-4 -12 112 74" aria-hidden="true">${h}</svg>`;
}
// luck mengalikan peluang Leviathan sampai Quality; sisanya menyusut agar total tetap
const acakTingkat=luck=>{
  const m=1+luck/100,jml=a=>a.reduce((x,y)=>x+y),total=jml(PELUANG),langka=jml(PELUANG.slice(0,8)),sisa=(total-langka*m)/(total-langka);
  let r=Math.random()*total,i=0;
  while(i<15&&(r-=PELUANG[i]*(i<8?m:sisa))>=0)i++;
  return i;
};

const IKON_TAS='data:image/png;base64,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';
const MUAT=200;
// harga jual per peringkat, Leviathan sampai Small Fry
const HARGA=[100000,40000,20000,8000,3000,1200,600,300,150,90,60,40,25,15,0,0];
const angka=n=>n.toLocaleString('id-ID');
const bacaTas=()=>{try{const a=JSON.parse(localStorage.getItem('mancing-aja-tas'));return Array.isArray(a)?a.filter(f=>NAMA[f?.[0]]?.[f?.[1]]):[]}catch(e){return[]}};
const simpanTas=a=>{try{localStorage.setItem('mancing-aja-tas',JSON.stringify(a))}catch(e){toast('Tas tidak bisa disimpan di browser ini')}};
css.textContent+=`#peta .koin{margin-left:auto;font-weight:400;color:#ffdc2b}
#peta .tas{margin:0 12px;padding:0;background:none;border:0;box-shadow:none;position:relative}
#peta .tas img{display:block;width:64px;height:64px;object-fit:contain;filter:drop-shadow(0 3px 3px #0008)}
#peta .tas b{position:absolute;left:50%;bottom:-8px;translate:-50%;background:#0a1538;border-radius:12px;padding:0 8px;font-weight:400;font-size:13px;white-space:nowrap}
#peta .aksi.jual[hidden]{display:none}
#peta .tasku{position:fixed;inset:0;background:#072152;display:flex;flex-direction:column;padding:12px 14px 0}
#peta .tasku[hidden]{display:none}
#peta .tasku header{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding-bottom:12px}
#peta .tasku h2{margin-right:auto;font-weight:400;color:#ffdc2b}
#peta .tasku button:disabled{opacity:.5}
#peta .tasku ul{flex:1;min-height:0;overflow:auto;touch-action:pan-y;display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;align-content:start;list-style:none;padding:2px 2px 16px}
#peta .tasku li button{width:100%;padding:4px;font-size:14px;border-radius:12px;box-shadow:none}
#peta .tasku li button[aria-pressed=true]{border-color:#ffdc2b;outline:3px solid #ffdc2b}
#peta .tasku svg{display:block;width:100%;height:56px}
#peta .tasku small{display:block;font-size:11px;color:#ffdc2b}
#peta .tasku li{position:relative}
#peta .tasku li button.aman{border-color:#ffdc2b}
#peta .tasku li button.bintang{position:absolute;top:4px;right:4px;width:34px;height:34px;padding:0;font-size:20px;border-radius:50%;background:#0a1538;color:#ffdc2b;outline:none}
#peta .tasku li button.bintang:focus-visible{outline:3px solid #fff}`;

window.pasangPancing=({T,S,el,pemain,aksi})=>{
  el.insertAdjacentHTML('beforeend','<div class="pesan" aria-live="polite"></div><div class="bar" hidden><i></i></div><div class="hasil" aria-live="polite" hidden></div>');
  const cari=q=>el.querySelector(q),pesan=cari('.pesan'),bar=cari('.bar'),hasil=cari('.hasil');
  const pelampung=new T.Group();
  [[0xe8281e,0],[0xffffff,Math.PI/2]].forEach(([c,a])=>pelampung.add(new T.Mesh(new T.SphereGeometry(.24,16,8,0,Math.PI*2,a,Math.PI/2),new T.MeshBasicMaterial({color:c}))));
  const geo=new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),senar=new T.Line(geo,new T.LineBasicMaterial({color:0xffffff}));
  senar.frustumCulled=false;
  const riak=new T.Mesh(new T.RingGeometry(.5,.62,24),new T.MeshBasicMaterial({color:0xffffff,transparent:true,side:T.DoubleSide}));
  riak.rotation.x=-Math.PI/2;
  [pelampung,senar,riak].forEach(o=>{o.visible=false;S.add(o)});
  const tujuan=new T.Vector3(),ujung=new T.Vector3();
  let fase=0,w=0,batas=0,isi=0,lamaHasil; // 0 diam, 1 lempar, 2 tunggu, 3 disambar, 4 tarik
  const ganti=(f,teks='',label='Mancing')=>{fase=f;w=0;pesan.textContent=teks;aksi.textContent=label;bar.hidden=f!==4};
  const selesai=teks=>{ganti(0,teks);pelampung.visible=senar.visible=riak.visible=false};

  // tas ikan
  cari('.pergi').insertAdjacentHTML('beforebegin',`<button class="tas" aria-label="Tas ikan"><img src="${IKON_TAS}" alt=""><b></b></button>`);
  el.insertAdjacentHTML('beforeend','<div class="tasku" hidden><header><h2></h2><button class="semua">Pilih semua</button><button class="lepas"></button><button class="tutup">Tutup</button></header><ul></ul></div>');
  const tombolTas=cari('.tas'),layar=cari('.tasku'),daftar=cari('.tasku ul'),lepas=cari('.lepas');
  let tas=bacaTas(),yakin=false,jualan=false,koin=0;
  try{koin=+localStorage.getItem('mancing-aja-koin')||0}catch(e){}
  let milik={punya:[0],pakai:0},tanya=-1;
  try{const a=JSON.parse(localStorage.getItem('mancing-aja-joran'));if(a&&JORAN[a.pakai]&&Array.isArray(a.punya))milik=a}catch(e){}
  const label=()=>tombolTas.querySelector('b').textContent=`${tas.length}/${MUAT}`;
  const terpilih=()=>daftar.querySelectorAll('[data-k][aria-pressed=true]');
  const nilai=()=>[...terpilih()].reduce((a,b)=>a+HARGA[tas[+b.dataset.k][0]],0);
  const tandai=()=>{yakin=false;const k=terpilih().length;lepas.textContent=jualan?`Jual (${k}) +${angka(nilai())}`:`Lepas (${k})`;lepas.disabled=!k};
  function isiTas(){
    cari('.tasku h2').textContent=jualan?`Toko ikan · ${angka(koin)} koin`:`Tas ikan ${tas.length}/${MUAT}`;
    daftar.innerHTML=tas.map((f,k)=>[f,k]).sort((a,b)=>a[0][0]-b[0][0]).map(([[n,i,fav],k])=>{
      const t=TINGKAT[n];
      return`<li><button class="bintang" data-f="${k}" aria-label="Favorit" aria-pressed="${!!fav}">${fav?'★':'☆'}</button><button data-k="${k}" class="${fav?'aman':''}" aria-pressed="false" style="background:linear-gradient(${t[2]},${t[3]})">${ikanKe(t,i)}${NAMA[n][i]}<small>${t[0]} · ${angka(HARGA[n])} koin</small></button></li>`;
    }).join('')||'<li>Tas masih kosong.</li>';
    tandai();
  }
  tombolTas.onclick=()=>{jualan=false;selesai('');hasil.hidden=true;layar.hidden=false;isiTas()};
  cari('.tutup').onclick=()=>layar.hidden=true;
  daftar.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.f){ // bintang: tandai atau lepas favorit
      const k=+b.dataset.f,fav=tas[k][2]?0:1,kartu=b.parentNode.querySelector('[data-k]');
      tas[k][2]=fav;simpanTas(tas);
      b.textContent=fav?'★':'☆';b.setAttribute('aria-pressed',!!fav);
      kartu.classList.toggle('aman',!!fav);if(fav)kartu.setAttribute('aria-pressed','false');
      return tandai();
    }
    if(b.classList.contains('aman'))return toast('Ikan favorit aman. Matikan bintangnya dulu');
    b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');tandai();
  };
  cari('.semua').onclick=()=>{const semua=daftar.querySelectorAll('[data-k]:not(.aman)'),v=terpilih().length<semua.length;semua.forEach(b=>b.setAttribute('aria-pressed',v));tandai()};
  lepas.onclick=()=>{
    if(!yakin){yakin=true;lepas.textContent=jualan?`Yakin jual? +${angka(nilai())}`:`Yakin lepas ${terpilih().length}?`;return}
    const buang=new Set([...terpilih()].map(b=>+b.dataset.k));
    if(jualan){
      const dapatKoin=nilai();koin+=dapatKoin;labelKoin();
      try{localStorage.setItem('mancing-aja-koin',koin)}catch(e){}
      toast(`+${angka(dapatKoin)} koin`);
    }
    tas=tas.filter((f,k)=>!buang.has(k)||f[2]);simpanTas(tas);label();isiTas();
  };
  label();

  // koin dan toko ikan
  tombolTas.insertAdjacentHTML('beforebegin','<b class="koin"></b>');
  el.insertAdjacentHTML('beforeend','<button class="aksi jual" hidden>Jual ikan</button>');
  const jual=cari('.jual'),labelKoin=()=>cari('.koin').textContent=`🪙 ${angka(koin)} · 🍀 +${JORAN[milik.pakai][2]}%`;
  labelKoin();
  const toko=new T.Group();toko.position.set(13,.5,-4);toko.rotation.y=-1.05;S.add(toko);
  const bahan={},mat=c=>bahan[c]||(bahan[c]=new T.MeshToonMaterial({color:c}));
  const tepi=new T.MeshBasicMaterial({color:0x0a1538,side:T.BackSide});
  const bentuk=(geo,c,x,y,z,induk=toko,garis=true)=>{
    const o=new T.Mesh(geo,mat(c));o.position.set(x,y,z);induk.add(o);
    if(garis&&!atur.hemat){geo.computeBoundingBox();const d=geo.boundingBox.getSize(new T.Vector3()),e=new T.Mesh(geo,tepi);e.scale.set(1+.07/Math.max(d.x,.1),1+.07/Math.max(d.y,.1),1+.07/Math.max(d.z,.1));o.add(e)}
    return o;
  };
  const kotak=(w,h,d,c,x,y,z,p,gr)=>bentuk(new T.BoxGeometry(w,h,d),c,x,y,z,p,gr);
  const tabung=(a,b,h,c,x,y,z,p,gr,n=14)=>bentuk(new T.CylinderGeometry(a,b,h,n),c,x,y,z,p,gr);
  const bulat=(r,c,x,y,z,p,gr)=>bentuk(new T.SphereGeometry(r,14,10),c,x,y,z,p,gr);
  const titik3=(x,y,z)=>new T.Vector3(x,y,z),polos=c=>new T.MeshBasicMaterial({color:c});
  const ikan3d=(c,x,y,z,u)=>{
    const o=new T.Group();o.position.set(x,y,z);o.scale.setScalar(u);toko.add(o);
    bulat(.22,c,0,0,0,o).scale.set(1.7,.75,.55);
    const e=bentuk(new T.ConeGeometry(.16,.28,4),c,-.47,0,0,o);e.rotation.z=-Math.PI/2;e.scale.z=.35;
    bulat(.035,0x0a1538,.24,.05,.12,o,false);return o;
  };
  const gambar=(w,h,isiK,sifat)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');isiK(x);return new T.CanvasTexture(c)};

  // lantai papan, dinding, tiang
  kotak(5.4,.22,3.8,0x8a5a2b,0,.11,0);
  for(let i=0;i<9;i++)kotak(.56,.04,3.7,i%2?0xb9773a:0xa5662f,-2.4+i*.6,.24,0,toko,false);
  for(let i=0;i<8;i++)kotak(4.8,.34,.16,i%2?0xf4d9a6:0xe9c58b,0,.42+i*.36,-1.6,toko,false);
  kotak(4.9,.95,.14,0x1fa3c7,0,3.45,-1.62);
  [-2.45,2.45].forEach(x=>{[-1.6,1.3].forEach(z=>tabung(.14,.16,3.5,0x6e4421,x,1.95,z));kotak(.16,1.1,2.8,0x1fa3c7,x,.8,-.15)});
  // atap bergaris dan lampu hias
  const bohlam=[];
  for(let i=0;i<11;i++){
    const c=i%2?0xfff4dc:0xe53935,x=-2.5+i*.5;
    kotak(.5,.16,3.6,c,x,3.75,0,toko,false).rotation.x=.2;
    tabung(.25,.25,.12,c,x,3.35,1.79,toko,false).rotation.x=Math.PI/2;
    const o=new T.Mesh(new T.SphereGeometry(.075,8,8),polos([0xfff27a,0x7fffd4,0xff8fc0][i%3]));o.position.set(x,3.1-Math.sin(i/10*Math.PI)*.18,1.86);toko.add(o);bohlam.push(o);
  }
  // papan nama
  const plang=new T.Mesh(new T.PlaneGeometry(3.8,1.19),new T.MeshBasicMaterial({transparent:true,map:gambar(1024,320,x=>{
    x.fillStyle='#0a1538';x.fillRect(0,0,1024,320);x.strokeStyle='#ffdc2b';x.lineWidth=18;x.strokeRect(20,20,984,280);
    x.textAlign='center';x.fillStyle='#ffdc2b';x.font='140px "Lilita One",sans-serif';x.fillText('TOKO IKAN',512,170);
    x.fillStyle='#fff';x.font='58px "Lilita One",sans-serif';x.fillText('JUAL IKANMU DI SINI',512,260);
    [[95,1],[929,-1]].forEach(([px,k])=>{x.fillStyle='#4cc0ff';x.beginPath();x.ellipse(px,120,48,28,0,0,7);x.fill();x.beginPath();x.moveTo(px-k*40,120);x.lineTo(px-k*75,92);x.lineTo(px-k*75,148);x.fill()});
  })}));plang.position.set(0,4.55,1.1);toko.add(plang);
  [-1.5,1.5].forEach(x=>tabung(.07,.07,.6,0x6e4421,x,3.75,1.05));
  const emas=new T.Group();emas.position.set(0,5.75,1.1);toko.add(emas);
  tabung(.48,.48,.14,0xffc928,0,0,0,emas,true,28).rotation.x=Math.PI/2;
  tabung(.29,.29,.19,0xffa000,0,0,0,emas,false,28).rotation.x=Math.PI/2;
  // meja, es, ikan pajangan, tumpukan koin
  kotak(3.4,1,.8,0x1f6fd0,0,.75,.9);kotak(3.6,.14,1,0xd9a05b,0,1.32,.9);
  for(let i=0;i<5;i++)kotak(.07,.9,.03,0xfff4dc,-1.4+i*.7,.75,1.32,toko,false);
  kotak(2.4,.14,.8,0xdff6ff,-.35,1.46,.9);
  for(let i=0;i<22;i++)kotak(.13,.11,.13,0xffffff,-1.45+Math.random()*2.2,1.56,.58+Math.random()*.64,toko,false).rotation.set(Math.random(),Math.random(),0);
  [[0x4cc0ff,-1.15],[0xff9f1a,-.55],[0x45d16f,.05],[0xff6fa8,.62]].forEach(([c,x],i)=>{ikan3d(c,x,1.72,i%2?1:.8,.9).rotation.y=-.5+i*.2});
  [[1.22,4],[1.48,6],[1.62,3]].forEach(([x,n],k)=>{for(let i=0;i<n;i++)tabung(.11,.11,.05,0xffc928,x,1.42+i*.055,k===1?.75:1.1,toko,i===n-1)});
  // ikan gantung, ban pelampung, jaring
  kotak(4.4,.04,.04,0x3a2a1a,0,2.75,-1.4,toko,false);
  [0x7fd0ff,0xffd23f,0xb47cff,0xff7a59,0x9fb8d8].forEach((c,i)=>{ikan3d(c,-1.8+i*.9,2.33,-1.4,.95).rotation.z=Math.PI/2});
  const ban=new T.Group();ban.position.set(2.58,1.6,.2);ban.rotation.y=Math.PI/2;toko.add(ban);
  for(let i=0;i<8;i++)bentuk(new T.TorusGeometry(.42,.12,8,8,Math.PI/4),i%2?0xffffff:0xe53935,0,0,0,ban,false).rotation.z=i*Math.PI/4;
  const jala=[];
  for(let i=0;i<9;i++){const z=-1.4+i*.25;jala.push(titik3(-2.57,1.4,z),titik3(-2.57,3,z+.6),titik3(-2.57,3,z),titik3(-2.57,1.4,z+.6))}
  toko.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(jala),new T.LineBasicMaterial({color:0xfff4dc})));
  // peti, tong, lentera
  [[-2,.55,1.65],[-2.05,1.12,1.6],[2.1,.55,1.6]].forEach(([x,y,z])=>{kotak(.75,.55,.6,0xc98a4b,x,y,z);kotak(.79,.08,.64,0x8a5a2b,x,y,z,toko,false)});
  ikan3d(0x5b8cff,2.05,.95,1.55,.8).rotation.z=.3;ikan3d(0xff5a1f,2.2,.97,1.75,.7).rotation.y=2.6;
  tabung(.36,.3,.8,0x3f8fe0,3.05,.42,.8);
  [-.12,.12].forEach(x=>{const e=bentuk(new T.ConeGeometry(.17,.34,4),0x7fd0ff,3.05+x,.97,.8);e.rotation.z=Math.PI+x*2;e.scale.z=.3});
  const lampu=[-2.2,2.2].map(x=>{const o=new T.Group();o.position.set(x,3.3,1.55);toko.add(o);
    tabung(.015,.015,.35,0x0a1538,0,-.17,0,o,false);tabung(.06,.23,.14,0xc8372d,0,-.36,0,o);tabung(.17,.2,.34,0xffd23f,0,-.6,0,o).material=polos(0xfff0a0);return o});
  // penjual
  const penjual=new T.Group();penjual.position.set(.3,.25,-.15);toko.add(penjual);
  tabung(.36,.46,1.3,0x2f86eb,0,.75,0,penjual);kotak(.54,.8,.08,0xfff4dc,0,.95,.42,penjual);
  const kepala=new T.Group();kepala.position.y=1.92;penjual.add(kepala);
  bulat(.45,0xffc89a,0,0,0,kepala);
  const mata=[-.15,.15].map(x=>bulat(.06,0x0a1538,x,.04,.43,kepala,false));
  [-.15,.15].forEach(x=>{kotak(.17,.05,.05,0x3a2414,x,.18,.43,kepala,false);bulat(.07,0xff8f8f,x*1.9,-.08,.36,kepala,false)});
  [-.11,.11].forEach(x=>bulat(.1,0x3a2414,x,-.14,.44,kepala,false).scale.set(1.3,.6,.6));
  tabung(.55,.55,.06,0x2aa84a,0,.3,0,kepala);tabung(.33,.42,.3,0x2aa84a,0,.47,0,kepala);
  const lengan=[-1,1].map(k=>{const a=new T.Group();a.position.set(k*.43,1.3,0);penjual.add(a);tabung(.12,.1,.55,0x2f86eb,0,-.26,0,a);bulat(.12,0xffc89a,0,-.58,0,a);return a});
  // kucing toko
  const kucing=new T.Group();kucing.position.set(-2.95,0,1.9);toko.add(kucing);
  bulat(.3,0xffa43a,0,.32,0,kucing);bulat(.24,0xffa43a,0,.74,.08,kucing);
  [-.13,.13].forEach(x=>{bentuk(new T.ConeGeometry(.09,.18,4),0xffa43a,x,.98,.08,kucing);bulat(.035,0x0a1538,x*.7,.78,.3,kucing,false)});
  const buntut=new T.Group();buntut.position.set(0,.2,-.25);kucing.add(buntut);
  bentuk(new T.TubeGeometry(new T.QuadraticBezierCurve3(titik3(0,0,0),titik3(0,0,-.55),titik3(0,.6,-.45)),14,.06,8),0xffa43a,0,0,0,buntut,false);
  // lingkaran jual dan balon sapaan
  const zona=new T.Mesh(new T.RingGeometry(.85,1.12,32),new T.MeshBasicMaterial({color:0xffdc2b,transparent:true,side:T.DoubleSide,depthWrite:false}));
  zona.rotation.x=-Math.PI/2;zona.position.set(0,.07,3.1);toko.add(zona);
  const balon=new T.Sprite(new T.SpriteMaterial({depthTest:false,map:gambar(512,128,x=>{
    x.fillStyle='#fff';x.fillRect(0,0,512,128);x.strokeStyle='#0a1538';x.lineWidth=14;x.strokeRect(7,7,498,114);
    x.fillStyle='#0a1538';x.font='62px "Lilita One",sans-serif';x.textAlign='center';x.fillText('Jual ikanmu!',256,86);
  })}));balon.position.set(1.9,2.75,1.6);balon.scale.set(2,.5,1);toko.add(balon);
  const animasiToko=(t,dekatToko)=>{
    emas.rotation.y=t*2;emas.position.y=5.75+Math.sin(t*3)*.08;
    lampu.forEach((o,i)=>o.rotation.z=Math.sin(t*1.8+i)*.12);
    bohlam.forEach((o,i)=>o.scale.setScalar(Math.sin(t*4+i*1.7)>0?1.2:.8));
    lengan[0].rotation.z=-.15;lengan[1].rotation.z=dekatToko?2.5+Math.sin(t*9)*.35:.15;
    kepala.rotation.z=Math.sin(t*1.5)*.05;
    mata.forEach(m=>m.scale.y=t%3.2<.13?.15:1);
    buntut.rotation.y=Math.sin(t*2.5)*.5;
    balon.visible=dekatToko;
    zona.material.opacity=.55+Math.sin(t*4)*.3;zona.scale.setScalar(1+Math.sin(t*4)*.06);
  };
  const bukaToko=()=>{jualan=true;selesai('');hasil.hidden=true;layar.hidden=false;isiTas()};
  jual.onclick=bukaToko;
  const tekanE=e=>{
    if(!el.isConnected)return removeEventListener('keydown',tekanE);
    const kotakSlot=layar.hidden&&rak.hidden&&$('#koleksi').hidden&&$('#panel').hidden&&hb.children[+e.key-1];
    if(kotakSlot&&!e.repeat)return kotakSlot.click();
    if(e.code!=='KeyE'||!layar.hidden||!rak.hidden)return;
    if(!jual.hidden)bukaToko();else if(!beli.hidden)bukaRak();
  };
  addEventListener('keydown',tekanE);

  // toko pancing
  const toko2=new T.Group();toko2.position.set(-13,.5,-4);toko2.rotation.y=1.05;S.add(toko2);
  kotak(4.4,.22,3.2,0x8a5a2b,0,.11,0,toko2);
  for(let i=0;i<7;i++){
    kotak(.58,.04,3.1,i%2?0xb9773a:0xa5662f,-1.83+i*.61,.24,0,toko2,false);
    kotak(4,.34,.16,i%2?0x3a7bd5:0x2f68bd,0,.42+i*.36,-1.35,toko2,false);
  }
  [-2,2].forEach(x=>[-1.35,1.15].forEach(z=>tabung(.13,.15,3.1,0x6e4421,x,1.75,z,toko2)));
  for(let i=0;i<9;i++){
    const c=i%2?0xffdc2b:0x1f6fd0,x=-2+i*.5;
    kotak(.5,.16,3.1,c,x,3.35,0,toko2,false).rotation.x=.2;
    tabung(.25,.25,.12,c,x,3,1.52,toko2,false).rotation.x=Math.PI/2;
  }
  const plang2=new T.Mesh(new T.PlaneGeometry(3.6,1.05),new T.MeshBasicMaterial({map:gambar(1024,300,x=>{
    x.fillStyle='#0a1538';x.fillRect(0,0,1024,300);x.strokeStyle='#4cc0ff';x.lineWidth=18;x.strokeRect(18,18,988,264);
    x.textAlign='center';x.fillStyle='#ffdc2b';x.font='122px "Lilita One",sans-serif';x.fillText('TOKO PANCING',512,160);
    x.fillStyle='#fff';x.font='58px "Lilita One",sans-serif';x.fillText('TAMBAH LUCK KAMU',512,245);
  })}));plang2.position.set(0,4.15,.9);toko2.add(plang2);
  kotak(3.8,.1,.1,0x6e4421,0,2.2,-1.22,toko2);
  function buatJoran(i){
    const c=JORAN[i][3],[c2,f]=GAYA[i],ada=k=>f.includes(k),o=new T.Group();
    const sil=(a,b,h)=>new T.CylinderGeometry(a,b,h,8),kerucut=(r,h)=>new T.ConeGeometry(r,h,6),cincin=(r,l)=>new T.TorusGeometry(r,l,6,14);
    const tambah=(geo,w,x,y,z,terang,induk=o)=>{const m=new T.Mesh(geo,terang?polos(w):mat(w));m.position.set(x,y,z);induk.add(m);return m};
    o.add(new T.Mesh(sil(.042,.072,2.22),tepi));
    if(ada('w'))['#e53935','#ff9f1a','#ffd21a','#45d16f','#2f86eb','#b46bff'].forEach((w,k)=>tambah(sil(.056-k*.005,.06-k*.005,.368),w,0,-.916+k*.367,0));
    else tambah(sil(.03,.058,2.2),c,0,0,0);
    if(ada('r'))[-.45,0,.45,.85].forEach(y=>tambah(cincin(.052,.018),c2,0,y,0).rotation.x=Math.PI/2);
    if(ada('s'))[-.3,.2,.65].forEach(y=>tambah(new T.SphereGeometry(.03,6,6),c2,0,y,.04));
    if(ada('p'))[-.35,.05,.45,.85].forEach(y=>tambah(sil(.056,.058,.1),c2,0,y,0));
    if(ada('k'))for(let k=0;k<11;k++)tambah(sil(.054,.056,.05),c2,0,-.55+k*.15,0);
    if(ada('l'))tambah(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:40},(_,k)=>{const u=k/39,r=.075-u*.03;return titik3(Math.cos(u*42)*r,-.55+u*1.6,Math.sin(u*42)*r)})),120,.014,5),c2,0,0,0);
    if(ada('d'))for(let k=0;k<6;k++)tambah(kerucut(.05,.2),c2,0,-.3+k*.22,.12-k*.008).rotation.x=Math.PI/2;
    if(ada('c'))[.2,.65,1.08].forEach(y=>tambah(cincin(.045,.012),'#dfe7f0',0,y,.085));
    tambah(sil(.072,.078,.46),i<4?'#8a5a2b':i<10?'#d9a05b':'#2b2430',0,-.85,0);
    if(ada('g')||ada('G')){
      const r=ada('G')?.16:.1;
      tambah(sil(r,r,.12),ada('G')?c:'#9aa7c2',0,-.5,-.16).rotation.z=Math.PI/2;
      tambah(sil(r*.45,r*.45,.16),ada('G')?c2:'#3a4254',0,-.5,-.16).rotation.z=Math.PI/2;
    }
    if(ada('q'))tambah(new T.OctahedronGeometry(.11),c2,0,-1.17,0,true);
    if(ada('h')){
      tambah(new T.SphereGeometry(.14,10,8),c,0,-1.18,0);
      [-1,1].forEach(k=>{tambah(new T.SphereGeometry(.035,6,6),'#fff27a',k*.08,-1.16,.11,true);tambah(kerucut(.04,.22),c2,k*.11,-1.02,0).rotation.z=-k*.6});
    }
    if(ada('y'))[-1,1].forEach(k=>[0,1,2].forEach(n=>{const b=tambah(kerucut(.08,.46-n*.09),n?c2:'#ff5a1f',k*(.24-n*.02),-.45-n*.14,0);b.rotation.z=-k*(1+n*.35);b.scale.z=.25}));
    if(ada('m')){tambah(sil(.1,.07,.09),'#ffd21a',0,1.14,0);[0,1,2,3,4].forEach(k=>tambah(kerucut(.028,.11),'#ffd21a',Math.cos(k*1.257)*.075,1.23,Math.sin(k*1.257)*.075))}
    if(ada('K'))tambah(new T.OctahedronGeometry(.12),c2,0,1.3,0,true).scale.y=1.7;
    if(ada('a')){tambah(kerucut(.13,.42),'#ff6a1a',0,1.33,0,true);tambah(kerucut(.07,.28),'#fff27a',0,1.3,.09,true)}
    if(ada('t'))[-.14,0,.14].forEach(x=>{tambah(kerucut(.04,x?.26:.36),c2,x,x?1.28:1.33,0,true);tambah(sil(.02,.02,.16),c2,x/2,1.13,0).rotation.z=x?Math.PI/2:0});
    if(ada('o')){
      tambah(new T.SphereGeometry(.14,14,10),c2,0,1.27,0,true);
      tambah(new T.SphereGeometry(.24,14,10),c2,0,1.27,0,true).material=new T.MeshBasicMaterial({color:c2,transparent:true,opacity:.3,depthWrite:false});
    }
    if(ada('*')){
      const k=new T.Group();k.name='kilau';k.position.y=.9;o.add(k);
      [0,1,2].forEach(n=>tambah(new T.OctahedronGeometry(.04),'#ffffff',Math.cos(n*2.1)*.25,n*.22-.2,Math.sin(n*2.1)*.25,true,k));
    }
    return o;
  }
  [0,3,6,9,12,16,17,19].forEach((j,k)=>{const o=buatJoran(j);o.position.set(-1.55+k*.44,1.6,-1.1);o.scale.set(1.3,1,1.3);toko2.add(o)});
  kotak(2.8,.9,.7,0xd9a05b,0,.7,.85,toko2);kotak(3,.12,.9,0x8a5a2b,0,1.2,.85,toko2);
  [-1.05,-.55].forEach(x=>bentuk(new T.TorusGeometry(.17,.08,8,16),0x9aa7c2,x,1.45,.85,toko2,false));
  [.4,.8,1.2].forEach(x=>{bulat(.14,0xffffff,x,1.4,.85,toko2);bentuk(new T.SphereGeometry(.148,14,8,0,Math.PI*2,0,Math.PI/2),0xe53935,x,1.4,.85,toko2,false)});
  const paman=new T.Group();paman.position.set(0,.25,-.35);toko2.add(paman);
  tabung(.34,.44,1.3,0x2aa84a,0,.75,0,paman);bulat(.43,0xf2b98a,0,1.85,0,paman);
  [-.14,.14].forEach(x=>bulat(.055,0x0a1538,x,1.9,.41,paman,false));
  bulat(.17,0xf0f0f0,0,1.66,.37,paman,false).scale.set(1.7,.9,.7);
  tabung(.68,.68,.06,0xf6cf5e,0,2.17,0,paman);tabung(.28,.38,.32,0xf6cf5e,0,2.34,0,paman);
  const umpan=new T.Group();umpan.position.set(0,5.25,.9);toko2.add(umpan);
  [[0xe8281e,0],[0xffffff,Math.PI/2]].forEach(([c,a])=>bentuk(new T.SphereGeometry(.45,18,10,0,Math.PI*2,a,Math.PI/2),c,0,0,0,umpan));
  tabung(.05,.05,.3,0x0a1538,0,.55,0,umpan,false);
  const zona2=new T.Mesh(zona.geometry,zona.material);zona2.rotation.x=-Math.PI/2;zona2.position.set(0,.07,2.7);toko2.add(zona2);

  el.insertAdjacentHTML('beforeend','<button class="aksi beli" hidden>Toko pancing</button><div class="tasku rakku" hidden><header><h2></h2><button class="tutup">Tutup</button></header><ul></ul></div>');
  css.textContent+=`#peta .rakku ul{grid-template-columns:repeat(auto-fill,minmax(145px,1fr))}
#peta .rakku li{background:#0d4aa0;border:3px solid #0a1538;border-radius:14px;padding:6px;text-align:center;font-size:15px}
#peta .rakku li.dipakai{border-color:#ffdc2b}
#peta .rakku small{font-size:12px}
#peta .rakku svg{height:74px}
#peta .aksi.jual,#peta .aksi.beli{bottom:104px}`;
  const beli=cari('.beli'),rak=cari('.rakku'),isiJoran=rak.querySelector('ul');
  const joran=pemain.children.find(o=>o.geometry?.parameters?.height===2.2);
  if(joran)joran.visible=false;
  let model;
  const warnai=()=>{
    if(model)pemain.remove(model);
    model=buatJoran(milik.pakai);model.position.set(.37,1.54,.98);model.rotation.x=.72;model.scale.set(1.3,1,1.3);pemain.add(model);
  };
  warnai();
  function isiRak(){
    rak.querySelector('h2').textContent=`Toko pancing · ${angka(koin)} koin`;
    isiJoran.innerHTML=JORAN.map(([nm,hg,lk,c],i)=>{
      const dipakai=milik.pakai===i;
      return`<li class="${dipakai?'dipakai':''}">${ikonJoran(i)}${nm}<br><small>🍀 +${lk}% luck</small><button data-j="${i}" ${dipakai?'disabled':''}>${dipakai?'Dipakai':milik.punya.includes(i)?'Pakai':tanya===i?'Yakin beli?':`${angka(hg)} koin`}</button></li>`;
    }).join('');
  }
  isiJoran.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    const i=+b.dataset.j,[nm,hg]=JORAN[i];
    if(!milik.punya.includes(i)){
      if(koin<hg)return toast(`Koin kurang ${angka(hg-koin)}`);
      if(tanya!==i){tanya=i;return isiRak()}
      koin-=hg;milik.punya.push(i);toast(`${nm} dibeli!`);
    }
    milik.pakai=i;tanya=-1;
    try{localStorage.setItem('mancing-aja-joran',JSON.stringify(milik));localStorage.setItem('mancing-aja-koin',koin)}catch(err){}
    warnai();labelKoin();isiRak();gambarSlot();
  };
  const bukaRak=()=>{selesai('');hasil.hidden=true;tanya=-1;rak.hidden=false;isiRak()};
  beli.onclick=bukaRak;
  rak.querySelector('.tutup').onclick=()=>rak.hidden=true;

  function dapat(){
    const n=acakTingkat(JORAN[milik.pakai][2]),i=Math.random()*10|0,nm=NAMA[n][i],t=TINGKAT[n];
    let d={};try{d=JSON.parse(localStorage.getItem('mancing-aja-koleksi'))||{}}catch(e){}
    d[nm]=(d[nm]||0)+1;
    try{localStorage.setItem('mancing-aja-koleksi',JSON.stringify(d))}catch(e){toast('Koleksi tidak bisa disimpan di browser ini')}
    if(n<14){tas.push([n,i]);simpanTas(tas);label()} // Throwback dan Missed tidak masuk tas
    selesai('');
    hasil.innerHTML=`${ikanKe(t,i)}<span>${nm}</span><span>•</span><b>${t[0]}</b>`;
    hasil.hidden=false;clearTimeout(lamaHasil);lamaHasil=setTimeout(()=>hasil.hidden=true,3500);
    suaraAir();
  }

  // mancing otomatis
  aksi.insertAdjacentHTML('afterend','<button class="otomatis"></button>');
  const tombolAuto=cari('.otomatis'),asal=new T.Vector3();
  let auto=false,terakhir=null;
  const matikan=()=>{auto=false;tombolAuto.classList.remove('nyala');tombolAuto.lastChild.textContent='Otomatis'};
  tombolAuto.onclick=()=>{
    if(auto){matikan();if(fase<3)selesai('');return}
    auto=true;tombolAuto.classList.add('nyala');tombolAuto.lastChild.textContent='Stop';
    if(fase===0){w=1;aksi.onclick()}
  };

  // hotbar: 1 joran, 2 tas, 3 koleksi, 4 otomatis, 5 pengaturan
  aksi.insertAdjacentHTML('afterend','<div class="pilih" hidden></div><div class="hotbar"></div>');
  const hb=cari('.hotbar'),pilihJoran=cari('.pilih');
  const buatSlot=isiSlot=>{const b=document.createElement('button');b.innerHTML=isiSlot;return b};
  const slotJoran=buatSlot(''),slotKol=buatSlot('<kbd>3</kbd><i>📖</i>Koleksi'),slotAtur=buatSlot('<kbd>5</kbd><i>⚙️</i>Atur');
  tombolTas.insertAdjacentHTML('afterbegin','<kbd>2</kbd>');
  tombolAuto.innerHTML='<kbd>4</kbd><i>🔁</i>Otomatis';
  hb.append(slotJoran,tombolTas,slotKol,tombolAuto,slotAtur);
  function gambarSlot(){slotJoran.innerHTML=`<kbd>1</kbd>${ikonJoran(milik.pakai)}Joran`}
  gambarSlot();
  slotJoran.onclick=()=>{
    pilihJoran.hidden=!pilihJoran.hidden;
    pilihJoran.innerHTML=[...milik.punya].sort((a,b)=>a-b).map(i=>`<button data-r="${i}" class="${i===milik.pakai?'nyala':''}">${ikonJoran(i)}${JORAN[i][0]}<br>+${JORAN[i][2]}% luck</button>`).join('');
  };
  pilihJoran.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    milik.pakai=+b.dataset.r;
    try{localStorage.setItem('mancing-aja-joran',JSON.stringify(milik))}catch(err){}
    warnai();labelKoin();gambarSlot();pilihJoran.hidden=true;
  };
  slotKol.onclick=()=>{pilihJoran.hidden=true;bukaKoleksi(true)};
  slotAtur.onclick=()=>{pilihJoran.hidden=true;panel(true)};
  css.textContent+=`#koleksi,#panel{z-index:7}
#peta .koin{margin-right:12px}
#peta .hotbar{position:fixed;left:50%;translate:-50%;bottom:10px;display:flex;gap:8px;padding:7px;background:#0a153899;border-radius:20px}
#peta .hotbar button{position:relative;width:62px;height:62px;margin:0;padding:2px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;line-height:1.1;border:3px solid #0a1538;border-radius:14px;box-shadow:none;background:linear-gradient(#3fb0ff,#0a6ee0)}
#peta .hotbar button.nyala,#peta .pilih button.nyala{background:linear-gradient(#ffe638,#ff9a00)}
#peta .hotbar button:disabled{opacity:.55}
#peta .hotbar button i{font-style:normal;font-size:24px}
#peta .hotbar button svg{width:100%;height:34px}
#peta .hotbar button img{width:40px;height:40px}
#peta .hotbar .tas b{bottom:1px;font-size:10px;padding:0 5px}
#peta .hotbar kbd{position:absolute;top:1px;left:5px;font:inherit;font-size:10px}
#peta .pilih{position:fixed;left:50%;translate:-50%;bottom:104px;display:flex;gap:8px;max-width:84vw;overflow-x:auto;touch-action:pan-x;padding:8px;background:#072152;border:3px solid #0a1538;border-radius:16px}
#peta .pilih[hidden]{display:none}
#peta .pilih button{flex-shrink:0;width:104px;padding:4px;font-size:11px;box-shadow:none}
#peta .pilih svg{display:block;width:100%;height:44px}`;

  return{
    get sibuk(){return fase>0||!layar.hidden||!rak.hidden||!$('#koleksi').hidden||!$('#panel').hidden},
    tekan(arah){
      if(fase===0){
        if(!layar.hidden||!rak.hidden||!arah||w<.8)return;
        if(tas.length>=MUAT)return toast('Tas penuh. Lepas ikan dulu lewat tombol Tas'); // jeda supaya ketukan sisa tidak langsung melempar lagi
        const[a,b,j=6]=arah;pemain.rotation.y=Math.atan2(a,b);terakhir=arah;asal.copy(pemain.position);
        tujuan.set(pemain.position.x+a*j,.12,pemain.position.z+b*j);
        pelampung.visible=senar.visible=true;ganti(1,'','Batal');
      }else if(fase<3){matikan();selesai('')}
      else if(fase===3){isi=.35;ganti(4,'Ketuk terus!','TARIK!')}
      else if(fase===4)isi+=.1;
    },
    update(t,dt){
      w+=dt;
      tombolAuto.disabled=!auto&&aksi.hidden;
      if(auto){
        if(fase===0&&w>1.5){
          if(pemain.position.distanceTo(asal)>.3)matikan();
          else if(tas.length>=MUAT){matikan();toast('Tas penuh, mancing otomatis berhenti')}
          else this.tekan(terakhir);
        }else if(fase===3&&w>.5){isi=.35;ganti(4,'Menarik otomatis…','TARIK!')}
        else if(fase===4)isi+=dt*.5;
      }const jarakToko=Math.hypot(pemain.position.x-13,pemain.position.z+4);
      jual.hidden=fase>0||!layar.hidden||jarakToko>4.8;
      beli.hidden=fase>0||!rak.hidden||Math.hypot(pemain.position.x+13,pemain.position.z+4)>4.4;
      umpan.rotation.y=t*1.5;const kilau=model.getObjectByName('kilau');if(kilau)kilau.rotation.y=t*3;umpan.position.y=5.25+Math.sin(t*2)*.1;
      animasiToko(t,jarakToko<6);
      if(fase===0){if(w>2)pesan.textContent='';return}
      pemain.updateMatrixWorld();pemain.localToWorld(ujung.set(.37,2.37,1.71));
      const y=tujuan.y+Math.sin(t*3)*.04,p=pelampung.position;
      if(fase===1){
        const k=Math.min(1,w/.6);p.lerpVectors(ujung,tujuan,k);p.y+=Math.sin(k*Math.PI)*2.5;
        if(k===1){suaraAir();batas=2+Math.random()*4;ganti(2,'Menunggu ikan…','Batal')}
      }else if(fase===2){
        p.set(tujuan.x,y,tujuan.z);
        if(w>batas){suaraAir();ganti(3,'❗ Disambar!','TARIK!')}
      }else if(fase===3){
        p.set(tujuan.x,y-.15+Math.sin(t*30)*.1,tujuan.z);
        if(w>1.5)selesai('Telat, ikannya kabur!');
      }else{
        p.set(tujuan.x+Math.sin(t*9)*.5,y-.08,tujuan.z+Math.cos(t*7)*.5);
        isi-=dt*.22;bar.firstChild.style.width=Math.max(0,Math.min(100,isi*100))+'%';
        if(isi>=1)return dapat();
        if(isi<=0)return selesai('Kurang cepat, ikan lepas!');
      }
      riak.visible=fase>2;riak.position.set(p.x,tujuan.y+.09,p.z);riak.scale.setScalar(1+(t*2)%1.5);riak.material.opacity=1-((t*2)%1.5)/1.5;
      geo.setFromPoints([ujung,p]);
    }
  };
};
})();
