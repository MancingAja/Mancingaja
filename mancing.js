// MANCING AJA: lempar, tunggu, tarik, hasil
// peluang (%) dari Leviathan sampai Missed
const PELUANG=[.001,.005,.01,.05,.2,.8,2,6,12,18,22,20,10,5,3,.9339];
(()=>{
const css=document.createElement('style');
css.textContent=`#peta .pesan{position:fixed;left:50%;top:36%;translate:-50%;font-size:28px;white-space:nowrap;pointer-events:none}
#peta .bar{position:fixed;left:50%;translate:-50%;bottom:34px;width:min(40vw,320px);height:28px;border:3px solid #0a1538;border-radius:20px;background:#0a153899;overflow:hidden}
#peta .bar i{display:block;height:100%;background:linear-gradient(#ffe638,#ff9a00)}
#peta .hasil{position:fixed;left:50%;top:58px;translate:-50%;display:flex;align-items:center;gap:14px;white-space:nowrap;pointer-events:none;font-size:24px;text-shadow:-2px 0 #0a1538,2px 0 #0a1538,0 -2px #0a1538,0 3px #0a1538}
#peta .hasil svg{width:96px;height:68px}
#peta .hasil b{font-weight:400;color:#ffdc2b}
#peta .bar[hidden],#peta .hasil[hidden]{display:none}`;
document.head.append(css);
const acakTingkat=()=>{let r=Math.random()*PELUANG.reduce((a,b)=>a+b),i=0;while(i<15&&(r-=PELUANG[i])>=0)i++;return i};

const MUAT=200;
// harga jual per peringkat, Leviathan sampai Small Fry
const HARGA=[100000,40000,20000,8000,3000,1200,600,300,150,90,60,40,25,15,0,0];
const angka=n=>n.toLocaleString('id-ID');
const bacaTas=()=>{try{const a=JSON.parse(localStorage.getItem('mancing-aja-tas'));return Array.isArray(a)?a.filter(f=>NAMA[f?.[0]]?.[f?.[1]]):[]}catch(e){return[]}};
const simpanTas=a=>{try{localStorage.setItem('mancing-aja-tas',JSON.stringify(a))}catch(e){toast('Tas tidak bisa disimpan di browser ini')}};
css.textContent+=`#peta .koin{margin-left:auto;font-weight:400;color:#ffdc2b}
#peta .tas{margin:0 10px}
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
#peta .tasku small{display:block;font-size:11px;color:#ffdc2b}`;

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
  cari('.pergi').insertAdjacentHTML('beforebegin','<button class="tas"></button>');
  el.insertAdjacentHTML('beforeend','<div class="tasku" hidden><header><h2></h2><button class="semua">Pilih semua</button><button class="lepas"></button><button class="tutup">Tutup</button></header><ul></ul></div>');
  const tombolTas=cari('.tas'),layar=cari('.tasku'),daftar=cari('.tasku ul'),lepas=cari('.lepas');
  let tas=bacaTas(),yakin=false,jualan=false,koin=0;
  try{koin=+localStorage.getItem('mancing-aja-koin')||0}catch(e){}
  const label=()=>tombolTas.textContent=`Tas ${tas.length}/${MUAT}`;
  const terpilih=()=>daftar.querySelectorAll('[aria-pressed=true]');
  const nilai=()=>[...terpilih()].reduce((a,b)=>a+HARGA[tas[+b.dataset.k][0]],0);
  const tandai=()=>{yakin=false;const k=terpilih().length;lepas.textContent=jualan?`Jual (${k}) +${angka(nilai())}`:`Lepas (${k})`;lepas.disabled=!k};
  function isiTas(){
    cari('.tasku h2').textContent=jualan?`Toko ikan · ${angka(koin)} koin`:`Tas ikan ${tas.length}/${MUAT}`;
    daftar.innerHTML=tas.map((f,k)=>[f,k]).sort((a,b)=>a[0][0]-b[0][0]).map(([[n,i],k])=>{
      const t=TINGKAT[n];
      return`<li><button data-k="${k}" aria-pressed="false" style="background:linear-gradient(${t[2]},${t[3]})">${ikanKe(t,i)}${NAMA[n][i]}<small>${t[0]} · ${angka(HARGA[n])} koin</small></button></li>`;
    }).join('')||'<li>Tas masih kosong.</li>';
    tandai();
  }
  tombolTas.onclick=()=>{jualan=false;selesai('');hasil.hidden=true;layar.hidden=false;isiTas()};
  cari('.tutup').onclick=()=>layar.hidden=true;
  daftar.onclick=e=>{const b=e.target.closest('button');if(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');tandai()}};
  cari('.semua').onclick=()=>{const semua=daftar.querySelectorAll('button'),v=terpilih().length<semua.length;semua.forEach(b=>b.setAttribute('aria-pressed',v));tandai()};
  lepas.onclick=()=>{
    if(!yakin){yakin=true;lepas.textContent=jualan?`Yakin jual? +${angka(nilai())}`:`Yakin lepas ${terpilih().length}?`;return}
    const buang=new Set([...terpilih()].map(b=>+b.dataset.k));
    if(jualan){
      const dapatKoin=nilai();koin+=dapatKoin;labelKoin();
      try{localStorage.setItem('mancing-aja-koin',koin)}catch(e){}
      toast(`+${angka(dapatKoin)} koin`);
    }
    tas=tas.filter((f,k)=>!buang.has(k));simpanTas(tas);label();isiTas();
  };
  label();

  // koin dan toko ikan
  tombolTas.insertAdjacentHTML('beforebegin','<b class="koin"></b>');
  el.insertAdjacentHTML('beforeend','<button class="aksi jual" hidden>Jual ikan</button>');
  const jual=cari('.jual'),labelKoin=()=>cari('.koin').textContent=`🪙 ${angka(koin)}`;
  labelKoin();
  const toko=new T.Group();toko.position.set(7,.5,6);toko.rotation.y=-.6;S.add(toko);
  const bentuk=(geo,c,x,y,z,induk=toko)=>{const o=new T.Mesh(geo,new T.MeshToonMaterial({color:c}));o.position.set(x,y,z);induk.add(o);return o};
  const kotak=(w,h,d,c,x,y,z)=>bentuk(new T.BoxGeometry(w,h,d),c,x,y,z);
  const bulat=(r,c,x,y,z)=>bentuk(new T.SphereGeometry(r,14,10),c,x,y,z);
  kotak(3,1,.9,0xa5662f,0,.5,.3);kotak(3.2,.14,1.1,0xd9a05b,0,1.07,.3);
  [-1.5,1.5].forEach(x=>[-.7,.7].forEach(z=>kotak(.16,2.6,.16,0x6e4421,x,1.3,z)));
  for(let i=0;i<7;i++)kotak(.5,.14,2,i%2?0xffffff:0xe53935,-1.5+i*.5,2.75,.15).rotation.x=.25;
  kotak(.6,.9,.4,0x2f86eb,0,1.15,-.4);bulat(.34,0xffc89a,0,1.9,-.4);kotak(.6,.18,.6,0x2aa84a,0,2.2,-.4);
  [-.12,.12].forEach(x=>bulat(.045,0x0a1538,x,1.93,-.08));
  [[-.9,0x4cc0ff],[-.35,0xff9f1a],[.9,0x45d16f]].forEach(([x,c])=>bulat(.2,c,x,1.24,.35).scale.set(1.6,.5,.7));
  const kanvas=document.createElement('canvas');kanvas.width=512;kanvas.height=128;const k2=kanvas.getContext('2d');
  k2.fillStyle='#0a1538';k2.fillRect(0,0,512,128);k2.fillStyle='#ffdc2b';k2.font='84px "Lilita One",sans-serif';k2.textAlign='center';k2.fillText('TOKO IKAN',256,94);
  const plang=new T.Mesh(new T.PlaneGeometry(2.6,.65),new T.MeshBasicMaterial({map:new T.CanvasTexture(kanvas)}));plang.position.set(0,3.45,.5);toko.add(plang);
  const emas=new T.Group();emas.position.y=4.4;toko.add(emas);
  bentuk(new T.CylinderGeometry(.42,.42,.12,24),0xffc928,0,0,0,emas).rotation.x=Math.PI/2;
  const bukaToko=()=>{jualan=true;selesai('');hasil.hidden=true;layar.hidden=false;isiTas()};
  jual.onclick=bukaToko;
  const tekanE=e=>{
    if(!el.isConnected)return removeEventListener('keydown',tekanE);
    if(e.code==='KeyE'&&!jual.hidden&&layar.hidden)bukaToko();
  };
  addEventListener('keydown',tekanE);

  function dapat(){
    const n=acakTingkat(),i=Math.random()*10|0,nm=NAMA[n][i],t=TINGKAT[n];
    let d={};try{d=JSON.parse(localStorage.getItem('mancing-aja-koleksi'))||{}}catch(e){}
    d[nm]=(d[nm]||0)+1;
    try{localStorage.setItem('mancing-aja-koleksi',JSON.stringify(d))}catch(e){toast('Koleksi tidak bisa disimpan di browser ini')}
    if(n<14){tas.push([n,i]);simpanTas(tas);label()} // Throwback dan Missed tidak masuk tas
    selesai('');
    hasil.innerHTML=`${ikanKe(t,i)}<span>${nm}</span><span>•</span><b>${t[0]}</b>`;
    hasil.hidden=false;clearTimeout(lamaHasil);lamaHasil=setTimeout(()=>hasil.hidden=true,3500);
    suaraAir();
  }

  return{
    get sibuk(){return fase>0||!layar.hidden},
    tekan(arah){
      if(fase===0){
        if(!layar.hidden||!arah||w<.8)return;
        if(tas.length>=MUAT)return toast('Tas penuh. Lepas ikan dulu lewat tombol Tas'); // jeda supaya ketukan sisa tidak langsung melempar lagi
        const[a,b]=arah;pemain.rotation.y=Math.atan2(a,b);
        tujuan.set(pemain.position.x+a*6,.12,pemain.position.z+b*6);
        pelampung.visible=senar.visible=true;ganti(1,'','Batal');
      }else if(fase<3)selesai('');
      else if(fase===3){isi=.35;ganti(4,'Ketuk terus!','TARIK!')}
      else if(fase===4)isi+=.1;
    },
    update(t,dt){
      w+=dt;emas.rotation.y=t*2;
      jual.hidden=fase>0||!layar.hidden||Math.hypot(pemain.position.x-7,pemain.position.z-6)>4;
      if(fase===0){if(w>2)pesan.textContent='';return}
      pemain.updateMatrixWorld();pemain.localToWorld(ujung.set(.37,2.37,1.71));
      const y=.12+Math.sin(t*3)*.04,p=pelampung.position;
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
      riak.visible=fase>2;riak.position.set(p.x,.22,p.z);riak.scale.setScalar(1+(t*2)%1.5);riak.material.opacity=1-((t*2)%1.5)/1.5;
      geo.setFromPoints([ujung,p]);
    }
  };
};
})();
