// MANCING AJA: peta 3D tiap server
(()=>{
const TEMA={
  toba:{nama:'Danau Toba',benih:7,air:0x1e8fd8,tanah:0x55b84a,pasir:0xe8d08a,langit:0x9fdcff},
  ampat:{nama:'Raja Ampat',benih:21,air:0x12bfc4,tanah:0x3fae5a,pasir:0xfff0c4,langit:0xaee8ff},
  bunaken:{nama:'Bunaken',benih:33,air:0x1b6fd8,tanah:0x6cc24a,pasir:0xffe4a8,langit:0xffd9b0},
  musi:{nama:'Sungai Musi',benih:45,air:0x8f7d4a,tanah:0x5aa845,pasir:0xcdb27a,langit:0xbfe4ff}};
const css=document.createElement('style');
css.textContent=`#peta{position:fixed;inset:0;z-index:6;touch-action:none;color:#fff;text-shadow:0 2px 0 #0a1538}
#peta .atas{position:fixed;top:12px;left:14px;right:14px;display:flex;justify-content:space-between;align-items:center;font-size:20px}
#peta button{font-size:18px;padding:8px 22px;border-width:3px}
#peta .joy{position:fixed;left:24px;bottom:24px;width:130px;height:130px;border-radius:50%;background:#0a153855;border:3px solid #fff}
#peta .joy i{position:absolute;left:40px;top:40px;width:44px;height:44px;border-radius:50%;background:#fff;pointer-events:none}
#peta .aksi{position:fixed;right:24px;bottom:34px;font-size:28px;background:linear-gradient(#ffe638,#ff9a00)}
#peta .aksi[hidden]{display:none}`;
document.head.append(css);

window.bukaMap=(id,{db,uid,nama,keluar,peta,judul})=>{
  const M=TEMA[peta];if(!M||window.diMap||!window.THREE)return;
  const T=THREE,el=document.createElement('div');el.id='peta';
  let R;try{R=new T.WebGLRenderer({antialias:true})}catch(e){toast('Perangkat ini tidak mendukung 3D');keluar();return}
  window.diMap=true;document.activeElement.blur();
  R.setPixelRatio(atur.hemat?1:Math.min(devicePixelRatio,2));
  el.innerHTML='<div class="atas"><span></span><button class="pergi">Keluar</button></div><div class="joy"><i></i></div><button class="aksi" hidden>Mancing</button>';
  el.prepend(R.domElement);document.body.append(el);
  const S=new T.Scene();S.background=new T.Color(M.langit);S.fog=new T.Fog(M.langit,35,95);
  const C=new T.PerspectiveCamera(50,1,.1,200);
  S.add(new T.HemisphereLight(0xffffff,0x3a78a8,.85));
  const L=new T.DirectionalLight(0xfff2cc,.6);L.position.set(-8,14,8);S.add(L);
  const bahan={},m=c=>bahan[c]||(bahan[c]=new T.MeshToonMaterial({color:c}));
  const bentuk=(g,c,x,y,z,p=S)=>{const o=new T.Mesh(g,m(c));o.position.set(x,y,z);p.add(o);return o};
  const silinder=(a,b,h,c,x,y,z,p,n=10)=>bentuk(new T.CylinderGeometry(a,b,h,n),c,x,y,z,p);
  const bola=(r,c,x,y,z,p)=>bentuk(new T.SphereGeometry(r,14,10),c,x,y,z,p);
  const balok=(w,h,d,c,x,y,z,p)=>bentuk(new T.BoxGeometry(w,h,d),c,x,y,z,p);
  let benih=M.benih;const acak=()=>(benih=benih*16807%2147483647)/2147483647;

  // air, pulau, dermaga
  const geo=new T.PlaneGeometry(220,220,70,70);
  const air=new T.Mesh(geo,new T.MeshPhongMaterial({color:M.air,shininess:60,flatShading:true}));air.rotation.x=-Math.PI/2;S.add(air);
  silinder(22,23,.7,M.pasir,0,0,0,S,48);silinder(19.5,20,.3,M.tanah,0,.35,0,S,48);
  const dermaga=[[1,0],[-1,0],[0,-1]];
  dermaga.forEach(([a,b])=>{
    for(let d=19;d<=30;d+=.8)balok(a?.72:3,.2,a?3:.72,d*5%2<1?0xb9773a:0xa5662f,a*d,.4,b*d);
    [23,27,30].forEach(d=>[-1.4,1.4].forEach(s=>silinder(.18,.18,1.8,0x6e4421,a*d+(a?0:s),0,b*d+(a?s:0))));
  });

  // pohon, batu, rumah
  const halang=[[-8,-8,3.2]],palem=peta==='ampat'||peta==='bunaken';
  balok(5,2.6,4,0xf3d9a4,-8,1.8,-8);bentuk(new T.ConeGeometry(4.2,2.4,4),0xd9342b,-8,4.3,-8).rotation.y=Math.PI/4;balok(1.1,1.7,.1,0x6e4421,-8,1.35,-5.95);
  for(let i=0;i<46;i++){
    const a=acak()*7,r=7+acak()*11.5,x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(Math.abs(z)<3||(Math.abs(x)<3&&z<0)||Math.hypot(x+8,z+8)<5)continue;
    halang.push([x,z,.6]);
    silinder(.22,.34,palem?3.4:1.4,0x8a5a2b,x,palem?2.1:1.1,z);
    if(palem)for(let j=0;j<6;j++){const d=new T.Group();d.position.set(x,3.9,z);d.rotation.y=j*1.05;S.add(d);const daun=bentuk(new T.ConeGeometry(.45,2.4,4),0x2da352,1.1,-.2,0,d);daun.rotation.z=-1.85;daun.scale.z=.2}
    else for(let j=0;j<3;j++)bentuk(new T.ConeGeometry(1.5-j*.35,1.4,8),j%2?0x2da352:0x1f8a46,x,2.2+j*.75,z);
  }
  for(let i=0;i<30;i++){const a=acak()*7;bentuk(new T.DodecahedronGeometry(.3+acak()*.5),0x8d9bb0,Math.cos(a)*21.5,.3,Math.sin(a)*21.5)}

  // ciri khas tiap tempat
  if(peta==='toba')for(let i=0;i<12;i++){const a=i/12*6.283,h=9+acak()*10;bentuk(new T.ConeGeometry(h*1.3,h,9),0x4f86d8,Math.cos(a)*68,h/2-1,Math.sin(a)*68)}
  if(peta==='ampat')for(let i=0;i<22;i++){const a=acak()*7,r=34+acak()*24,x=Math.cos(a)*r,z=Math.min(Math.sin(a)*r,12),s=2+acak()*3;
    bola(s,0x8d9bb0,x,0,z).scale.y=1.6;bola(s*.85,0x2f9a4a,x,s*1.25,z).scale.y=.6}
  if(peta==='bunaken')for(let i=0;i<110;i++){const a=acak()*7,r=23.5+acak()*6,c=[0xff6f91,0xff9f43,0xb36bff,0xffd93d][i%4];
    bentuk(new T.ConeGeometry(.25+acak()*.3,.8,5),c,Math.cos(a)*r,.15,Math.sin(a)*r)}
  if(peta==='musi'){
    balok(90,.7,3,0xd9342b,0,4,-42);
    [-14,14].forEach(x=>{[-2,2].forEach(s=>balok(1.2,16,1.2,0xd9342b,x+s,7,-42));balok(6,1.2,1.6,0xd9342b,x,14.5,-42)});
    for(let x=-42;x<=42;x+=12)silinder(.8,.8,4,0xbfc5d0,x,2,-42);
  }

  // pemain
  const WARNA=[0xff7a1a,0x2f86eb,0x2aa84a,0xe0409a,0x8b5cf6,0xe53935];
  const hitam=new T.MeshBasicMaterial({color:0x0a1538});
  function orang(kunci,n){
    const g=new T.Group(),warna=WARNA[[...kunci].reduce((a,c)=>a+c.charCodeAt(0),0)%6];
    const kaki=[-.2,.2].map(x=>{const k=new T.Group();k.position.set(x,.65,0);g.add(k);silinder(.14,.12,.6,0x2a4a94,0,-.3,0,k);bola(.16,0xffc928,0,-.56,.06,k);return k});
    silinder(.3,.4,.7,warna,0,.95,0,g);bola(.45,0xffc89a,0,1.7,0,g);
    [-.16,.16].forEach(x=>{bola(.065,0,x,1.7,.42,g).material=hitam});
    silinder(.7,.7,.07,0xf6cf5e,0,2,0,g,24);silinder(.3,.44,.34,0xf6cf5e,0,2.19,0,g,18);silinder(.42,.45,.1,0xe02b24,0,2.09,0,g,18);
    silinder(.03,.05,2,0x8a5a2b,.45,1.6,-.25,g,6).rotation.x=-.5;
    const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');
    x.font='36px "Lilita One",sans-serif';x.textAlign='center';x.lineWidth=8;x.strokeStyle='#0a1538';x.fillStyle='#fff';x.strokeText(n,128,44);x.fillText(n,128,44);
    const label=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));label.position.y=3;label.scale.set(3,.75,1);g.add(label);
    g.position.y=.5;S.add(g);return{g,kaki};
  }
  const saya=orang(uid,nama),pos=saya.g.position;pos.set(acak()*4-2,.5,4);
  pos.x+=Math.random()*3-1.5;

  // online
  const ref=db.ref('posisi/'+id),aku=ref.child(uid),info=db.ref('.info/connected'),lain={};
  let terakhir='',waktu=0,diperingatkan=false;
  const salah=()=>{if(!diperingatkan){diperingatkan=true;toast('Teman tidak terlihat: perbarui Rules database')}};
  const data=()=>({x:+pos.x.toFixed(2),z:+pos.z.toFixed(2),r:+saya.g.rotation.y.toFixed(2),n:nama});
  const kirim=()=>{terakhir=JSON.stringify(data());aku.set(data()).catch(salah)};
  const sambung=info.on('value',s=>{if(s.val()){aku.onDisconnect().remove();kirim()}});
  const terima=ref.on('value',s=>{
    const v=s.val()||{};
    for(const k in v){if(k===uid)continue;
      if(!lain[k]){lain[k]=orang(k,String(v[k].n).slice(0,16));lain[k].g.position.set(+v[k].x||0,.5,+v[k].z||0)}
      lain[k].tuju=v[k];
    }
    for(const k in lain)if(!v[k]){S.remove(lain[k].g);delete lain[k]}
    el.querySelector('span').textContent=`${judul} · ${Object.keys(lain).length+1} pemain`;
  },salah);

  // kontrol: WASD/panah atau joystick
  const tombol=new Set(),joy=el.querySelector('.joy'),knob=joy.firstChild,aksi=el.querySelector('.aksi');
  let jx=0,jz=0,jari=null;
  const geser=e=>{const k=joy.getBoundingClientRect();let x=e.clientX-k.left-65,y=e.clientY-k.top-65;const d=Math.max(1,Math.hypot(x,y)/45);x/=d;y/=d;jx=x/45;jz=y/45;knob.style.translate=`${x}px ${y}px`};
  joy.onpointerdown=e=>{jari=e.pointerId;joy.setPointerCapture(jari);geser(e)};
  joy.onpointermove=e=>{if(e.pointerId===jari)geser(e)};
  joy.onpointerup=joy.onpointercancel=()=>{jari=null;jx=jz=0;knob.style.translate='0 0'};
  const mancing=()=>toast('Mancing segera hadir');aksi.onclick=mancing;
  const turun=e=>{if(e.code.startsWith('Arrow'))e.preventDefault();tombol.add(e.code);if(e.code==='KeyE'&&!aksi.hidden)mancing()};
  const naik=e=>tombol.delete(e.code),lepas=()=>tombol.clear();
  const ukur=()=>{R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};
  addEventListener('keydown',turun);addEventListener('keyup',naik);addEventListener('blur',lepas);addEventListener('resize',ukur);ukur();

  const boleh=(x,z)=>(Math.hypot(x,z)<=20.5||dermaga.some(([a,b])=>{const d=a*x+b*z,s=Math.abs(b*x-a*z);return d>18&&d<30&&s<1.2}))&&!halang.some(([hx,hz,r])=>Math.hypot(x-hx,z-hz)<r);
  const jam=new T.Clock();let t=0,raf;
  const ayun=(o,jalan)=>o.kaki.forEach((k,i)=>k.rotation.x=jalan?Math.sin(t*11+i*Math.PI)*.7:0);
  (function putar(){
    raf=requestAnimationFrame(putar);
    const dt=Math.min(jam.getDelta(),.05),ada=(...k)=>k.some(c=>tombol.has(c))?1:0;t+=dt;
    let x=jx+ada('KeyD','ArrowRight')-ada('KeyA','ArrowLeft'),z=jz+ada('KeyS','ArrowDown')-ada('KeyW','ArrowUp');
    const p=Math.hypot(x,z);if(p>1){x/=p;z/=p}
    if(p>.1){
      if(boleh(pos.x+x*7*dt,pos.z))pos.x+=x*7*dt;
      if(boleh(pos.x,pos.z+z*7*dt))pos.z+=z*7*dt;
      saya.g.rotation.y=Math.atan2(x,z);
    }
    ayun(saya,p>.1);
    if(t-waktu>.2&&JSON.stringify(data())!==terakhir){waktu=t;kirim()}
    for(const k in lain){const o=lain[k],q=o.g.position,dx=(+o.tuju.x||0)-q.x,dz=(+o.tuju.z||0)-q.z;
      q.x+=dx*Math.min(1,dt*8);q.z+=dz*Math.min(1,dt*8);o.g.rotation.y=+o.tuju.r||0;ayun(o,Math.hypot(dx,dz)>.08)}
    aksi.hidden=!dermaga.some(([a,b])=>Math.hypot(pos.x-a*29,pos.z-b*29)<4);
    const v=geo.attributes.position;
    for(let i=0;i<v.count;i++)v.setZ(i,.1*Math.sin(v.getX(i)*.6+t*1.4)+.08*Math.sin(v.getY(i)*.8+t));
    v.needsUpdate=true;
    C.position.set(pos.x,pos.y+10,pos.z+13);C.lookAt(pos.x,pos.y+1,pos.z);
    R.render(S,C);
  })();

  el.querySelector('.pergi').onclick=()=>{
    cancelAnimationFrame(raf);
    removeEventListener('keydown',turun);removeEventListener('keyup',naik);removeEventListener('blur',lepas);removeEventListener('resize',ukur);
    ref.off('value',terima);info.off('value',sambung);aku.onDisconnect().cancel();aku.remove().catch(()=>{});
    R.dispose();R.forceContextLoss();el.remove();window.diMap=false;keluar();
  };
};
})();
