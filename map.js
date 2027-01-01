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

  // pohon, batu, rumah
  const halang=[[-8,-8,3.7],[13,-4,2.8],[-13,-4,2.4]],palem=peta==='ampat'||peta==='bunaken';
  const batuDarat=peta==='ampat'?[[-9,11.5,2],[10,11,1.8],[1.5,15.8,1.5]]:[];
  halang.push(...batuDarat.map(([x,z,r])=>[x,z,r*1.15+.3]));
  // pohon: tiap jenis digabung jadi satu bentuk supaya tetap ringan
  const gabung=bagian=>{
    const P=[],N=[],W=[],G=[],U=[],c=new T.Color();
    bagian.forEach(([geo,warna,tanpaTepi])=>{
      const g=geo.index?geo.toNonIndexed():geo;g.computeBoundingBox();c.set(warna);
      const p=g.attributes.position,n=g.attributes.normal,u=g.boundingBox.getSize(new T.Vector3()),o=g.boundingBox.getCenter(new T.Vector3());
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i),uv=g.attributes.uv,kayu=geo.type==='CylinderGeometry';
        U.push(uv?(kayu?uv.getX(i)*.49:.76+uv.getX(i)*.23):.87,uv?uv.getY(i):.5);
        P.push(x,y,z);N.push(n.getX(i),n.getY(i),n.getZ(i));const f=.72+.52*(y-g.boundingBox.min.y)/Math.max(u.y,.01);W.push(Math.min(1,c.r*f),Math.min(1,c.g*f),Math.min(1,c.b*f));
        if(!tanpaTepi)G.push(o.x+(x-o.x)*(1+.11/Math.max(u.x,.5)),o.y+(y-o.y)*(1+.11/Math.max(u.y,.5)),o.z+(z-o.z)*(1+.11/Math.max(u.z,.5)));
      }
    });
    const buat=d=>{const g=new T.BufferGeometry();for(const k in d)g.setAttribute(k,new T.Float32BufferAttribute(d[k],k==='uv'?2:3));return g};
    return[buat({position:P,normal:N,color:W,uv:U}),buat({position:G})];
  };
  const taruh=(g,x,y,z)=>{g.translate(x,y,z);return g};
  const batang=(a,b,h,x,y,z)=>taruh(new T.CylinderGeometry(a,b,h,8),x,y,z);
  const gumpal=(r,x,y,z,d=1)=>taruh(new T.IcosahedronGeometry(r,d),x,y,z);
  const acakDaun=i=>{const v=Math.sin(i*12.9898)*43758.5453;return v-Math.floor(v)},V3=(x,y,z)=>new T.Vector3(x,y,z);
  // tekstur daun digambar putih-abu, lalu diberi warna per pohon
  const tajam=atur.hemat?1:2,tekstur=(w,h,isi)=>{const c=document.createElement('canvas');c.width=w*tajam;c.height=h*tajam;const x=c.getContext('2d');x.scale(tajam,tajam);isi(x);const t=new T.CanvasTexture(c);t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
  const lembar=(x,cx,cy,p,l,a,terang)=>{
    x.save();x.translate(cx,cy);x.rotate(a);
    const gr=x.createLinearGradient(-p,0,p,0);gr.addColorStop(0,`hsl(0,0%,${terang-28}%)`);gr.addColorStop(.55,`hsl(0,0%,${terang-4}%)`);gr.addColorStop(1,`hsl(0,0%,${Math.min(100,terang+6)}%)`);
    x.fillStyle=gr;x.strokeStyle='#999';x.lineWidth=2;
    x.beginPath();x.moveTo(-p,0);x.quadraticCurveTo(0,-l,p,0);x.quadraticCurveTo(0,l,-p,0);x.fill();x.stroke();
    x.fillStyle='rgba(0,0,0,.12)';x.beginPath();x.moveTo(-p,0);x.quadraticCurveTo(0,l,p,0);x.fill();
    x.strokeStyle='#fff';x.lineWidth=1.8;x.beginPath();x.moveTo(-p,0);x.lineTo(p*.75,0);x.stroke();
    x.strokeStyle='rgba(90,90,90,.45)';x.lineWidth=1.2;x.beginPath();
    for(const u of[-.45,-.1,.25])for(const k of[-1,1]){x.moveTo(p*u,0);x.lineTo(p*(u+.28),k*l*.3)}
    x.stroke();
    x.fillStyle='rgba(60,60,60,.28)';for(const[u,v]of[[-.22,.13],[.31,-.11],[.08,.19],[-.05,-.17]]){x.beginPath();x.arc(p*u,l*v,.9,0,7);x.fill()}
    x.restore();
  };
  // kiri: serat kulit kayu, kanan: bintik halus untuk kulit buah
  const serat=tekstur(512,256,x=>{
    x.fillStyle='#d8d8d8';x.fillRect(0,0,256,256);x.fillStyle='#fff';x.fillRect(256,0,256,256);x.lineCap='round';
    for(let i=0;i<80;i++){const px=acakDaun(i)*256,py=acakDaun(i+200)*256,pj=30+acakDaun(i+400)*90;
      x.strokeStyle=i%3?'#8d8d8d':'#fbfbfb';x.lineWidth=2+acakDaun(i+600)*5;x.beginPath();x.moveTo(px,py);x.bezierCurveTo(px+7,py+pj*.3,px-7,py+pj*.7,px+2,py+pj);x.stroke()}
    x.strokeStyle='#777';x.lineWidth=3;for(let i=0;i<9;i++){const px=acakDaun(i+800)*226,py=acakDaun(i+900)*226;x.beginPath();x.ellipse(px+14,py+14,6,11,0,0,7);x.stroke()}
    for(let i=0;i<1100;i++){const px=acakDaun(i+3000)*256,py=acakDaun(i+4200)*256;x.strokeStyle=i%2?'rgba(70,70,70,.35)':'rgba(255,255,255,.55)';x.lineWidth=.8;x.beginPath();x.moveTo(px,py);x.lineTo(px+acakDaun(i)*2-1,py+3+acakDaun(i+9)*6);x.stroke()}
    x.fillStyle='#777';x.fillRect(0,244,256,12);
    for(let i=0;i<500;i++){x.fillStyle=i%4?'rgba(0,0,0,.09)':'rgba(255,255,255,.9)';x.beginPath();x.arc(262+acakDaun(i+1000)*244,acakDaun(i+1600)*256,1.5+acakDaun(i+2200)*2,0,7);x.fill()}
  });
  const TEKS={
    daun:tekstur(256,256,x=>{for(let i=0;i<58;i++){const a=i*2.39996,r=Math.sqrt((i+.5)/58)*92;lembar(x,128+Math.cos(a)*r,128+Math.sin(a)*r,34,27,a+acakDaun(i)-.5,80+acakDaun(i+7)*20)}}),
    jarum:tekstur(256,128,x=>{x.lineCap='round';for(let i=0;i<150;i++){const u=i/150*225+6,k=i%2?1:-1,p=54*(1-u/330)*(.7+acakDaun(i)*.4);x.strokeStyle=`hsl(0,0%,${62+acakDaun(i+3)*38}%)`;x.lineWidth=5;x.beginPath();x.moveTo(u,64);x.lineTo(u+24,64+k*p);x.stroke()}x.strokeStyle='#c8c8c8';x.lineWidth=7;x.beginPath();x.moveTo(0,64);x.lineTo(235,64);x.stroke();x.strokeStyle='#fff';x.lineWidth=1.6;for(let i=0;i<70;i++){const u=i*3.2+8,k=i%2?1:-1;x.beginPath();x.moveTo(u,64);x.lineTo(u+26,64+k*42*(1-u/330));x.stroke()}}),
    pelepah:tekstur(512,128,x=>{for(let i=0;i<30;i++){const u=18+i*15.5,p=33*Math.sin(Math.PI*(i+2)/34)+7;[-1,1].forEach(k=>lembar(x,u+p*.65,64+k*p*.82,p,7,k*.9,70+acakDaun(i*k+40)*30))}x.strokeStyle='#ddd';x.lineWidth=6;x.beginPath();x.moveTo(0,64);x.lineTo(500,64);x.stroke()})
  };
  TEKS.pisang=tekstur(512,128,x=>{
    const gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#e8e8e8');gr.addColorStop(.5,'#fff');gr.addColorStop(1,'#cfcfcf');
    x.fillStyle=gr;x.beginPath();x.moveTo(4,64);x.bezierCurveTo(90,-14,390,-6,508,64);x.bezierCurveTo(390,134,90,142,4,64);x.fill();
    x.strokeStyle='rgba(90,90,90,.45)';x.lineWidth=2;for(let u=30;u<480;u+=17)for(const k of[-1,1]){x.beginPath();x.moveTo(u,64);x.quadraticCurveTo(u+14,64+k*30,u+34,64+k*62);x.stroke()}
    x.globalCompositeOperation='destination-out';for(let i=0;i<9;i++){const u=60+i*47,k=i%2?1:-1;x.beginPath();x.moveTo(u,64+k*66);x.lineTo(u+9,64+k*66);x.lineTo(u-14,64+k*22);x.fill()}
    x.globalCompositeOperation='source-over';x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.moveTo(4,64);x.lineTo(490,64);x.stroke();
  });
  TEKS.bambu=tekstur(256,256,x=>{for(let i=0;i<22;i++){const a=i*2.39996,r=20+acakDaun(i+90)*55;lembar(x,128+Math.cos(a)*r,128+Math.sin(a)*r,58,14,a+acakDaun(i)*.6,82+acakDaun(i+7)*18)}});
  const tembus={batas:{value:10},layar:{value:new T.Vector2(1,1)}};
  const tembusPandang=m=>{m.onBeforeCompile=sh=>{
    Object.assign(sh.uniforms,tembus);
    sh.vertexShader='varying float vDalam;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvDalam=-mvPosition.z;');
    sh.fragmentShader='uniform float batas;uniform vec2 layar;varying float vDalam;\n'+sh.fragmentShader.replace('void main() {','void main() {\nvec2 j=(gl_FragCoord.xy/layar-vec2(.5,.45))*vec2(layar.x/layar.y,1.);\nif(vDalam<batas&&length(j*vec2(.75,1.))<.45&&mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,5.)>.5)discard;');
  };return m};
  const bahanDaun={};for(const k in TEKS)bahanDaun[k]=['#ffffff','#f4ffb8','#c6f2e6'].map(w=>tembusPandang(new T.MeshBasicMaterial({color:w,map:TEKS[k],vertexColors:true,alphaTest:.45,alphaToCoverage:true,side:T.DoubleSide})));
  const matahari=V3(-.45,.75,.5).normalize(),kosong=()=>({p:[],u:[],w:[]}),UV=[[0,0],[1,0],[1,1],[0,1]];
  const rona=(warna,f)=>new T.Color(warna).multiplyScalar(f),hangat=new T.Color(0xe6ff6e),teduh=new T.Color(0x12604f);
  const segi=(d,P,W,U=UV)=>[0,1,2,0,2,3].forEach(i=>{d.p.push(P[i].x,P[i].y,P[i].z);d.u.push(...U[i]);d.w.push(W[i].r,W[i].g,W[i].b)});
  const buatGeo=d=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(d.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(d.u,2));g.setAttribute('color',new T.Float32BufferAttribute(d.w,3));return g};
  // gumpalan tajuk dari lembaran rumpun daun
  const tajuk=(d,x,y,z,r,warna,n)=>{
    for(let i=0;i<n;i++){
      const a=i*2.39996,h=1-2*(i+.5)/n,l=Math.sqrt(1-h*h),arah=V3(Math.cos(a)*l,h,Math.sin(a)*l),pusat=arah.clone().multiplyScalar(r*.82).add(V3(x,y,z));
      const t=V3(-arah.z,0,arah.x).normalize().applyAxisAngle(arah,acakDaun(i+x*9)*6.3),b=arah.clone().cross(t),s=r*.68;
      const P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,q])=>pusat.clone().addScaledVector(t,p*s).addScaledVector(b,q*s));
      const c=new T.Color(warna).lerp(hangat,Math.max(0,arah.dot(matahari))*.62).lerp(teduh,Math.max(0,.35-h)*.52).multiplyScalar(.98+(acakDaun(i*3+y)-.5)*.1);
      segi(d,P,P.map(q=>c.clone().multiplyScalar(1+(q.y-pusat.y)*.14)));
    }
  };
  // buah menyesuaikan map: jeruk (Toba), mangga (Raja Ampat), jambu air (Bunaken), duku (Musi)
  const tangkai=(x,y,z,t=.14)=>[batang(.018,.022,t,x,y+t/2,z),0x5a3a1c];
  const daunBuah=(x,y,z)=>{const geo=new T.SphereGeometry(.09,8,6);geo.scale(1.5,.25,.8);geo.rotateZ(.45);return[taruh(geo,x+.11,y,z),0x57b843]};
  const lonjong=(r,sy,x,y,z,warna)=>{const geo=new T.IcosahedronGeometry(r,2);geo.scale(1,sy,1);return[taruh(geo,x,y,z),warna]};
  const putar=(titik,x,y,z,warna)=>[taruh(new T.LatheGeometry(titik.map(([a,b])=>new T.Vector2(a,b)),12),x,y,z),warna];
  const BUAH={
    toba:(x,y,z)=>[lonjong(.18,.95,x,y,z,0xff8a14),tangkai(x,y+.15,z),daunBuah(x,y+.24,z)],
    ampat:(x,y,z)=>[lonjong(.16,1.4,x,y,z,0xffbe1f),lonjong(.105,1.4,x+.07,y+.02,z+.07,0xf2602c),tangkai(x,y+.2,z),daunBuah(x,y+.29,z)],
    bunaken:(x,y,z)=>[putar([[0,-.13],[.12,-.18],[.19,-.09],[.11,.05],[.07,.15],[0,.18]],x,y,z,0xff3f66),tangkai(x,y+.16,z),daunBuah(x,y+.25,z)],
    musi:(x,y,z)=>[...[[0,0,0],[.12,-.05,.03],[-.11,-.05,0],[.03,-.15,.08],[-.03,-.14,-.09],[.06,-.23,-.02]].map(([a,b,c])=>lonjong(.085,1.05,x+a,y+b,z+c,0xf0cc6a)),tangkai(x,y+.06,z,.18),daunBuah(x,y+.2,z)]
  };
  const rimbun=bunga=>{
    const d=kosong(),b=[[batang(.2,.4,2.5,0,1.25,0),0x8a5832]];
    [[-.85,1.75],[.75,2.05]].forEach(([m,y])=>{const c=batang(.07,.14,1.4,0,.6,0);c.rotateZ(m);b.push([taruh(c,0,y-.4,0),0x7a4a28])});
    [[0,3.35,0,1.15],[1.05,2.95,.15,.85],[-1.05,3,-.1,.9],[.15,2.9,1,.82],[-.15,3,-1,.82],[.25,4.25,.1,.85],[-.7,3.9,.55,.65],[.75,3.8,-.55,.65]].forEach(([x,y,z,r],i)=>{
      b.push([gumpal(r*.62,x,y,z),0x379a4a,1]);
      tajuk(d,x,y,z,r,[0x64d44f,0x55c24b,0x74df55,0x7ee556,0x52bd4e,0x9bef62,0x89e95c,0x60cb4c][i],17);
      if(!bunga&&i<7)for(let k=0;k<2;k++){const a=i*2.1+k*3.1,h=-.3-acakDaun(i+k*9)*.45,l=Math.sqrt(1-h*h)*r*1.22;b.push(...BUAH[peta](x+Math.cos(a)*l,y+h*r*1.22,z+Math.sin(a)*l))}
    });
    for(let i=0;i<(bunga?36:0);i++){
      const a=i*2.4,h=-.5+i/(bunga?36:8)*1.45,r=Math.sqrt(1-h*h*.6)*1.85;
      b.push([gumpal(bunga?.14:.15,Math.cos(a)*r,3.35+h*1.05,Math.sin(a)*r,0),(i%3?bunga:0xffd93d)]);
    }
    return[b,d,'daun'];
  };
  const pinus=()=>{
    const d=kosong(),b=[[batang(.14,.36,4,0,2,0),0x6e4422],[taruh(new T.ConeGeometry(.6,3.4,9),0,3,0),0x247a46,1]];
    for(let l=0;l<8;l++){
      const r=1.95-l*.21,y=1.5+l*.47,warna=[0x2f9a58,0x35a45b,0x3cae5f,0x43b863,0x4cc269,0x57cc6f,0x64d677,0x74e183][l];
      for(let k=0;k<11;k++){
        const a=k*6.283/11+l*.6,arah=V3(Math.cos(a),0,Math.sin(a)),sisi=V3(-arah.z,0,arah.x),L=r*(.88+acakDaun(l*11+k)*.24);
        const I=V3(0,y+.38,0),O=arah.clone().multiplyScalar(L).setY(y-.22),w=L*.34+.08,f=.98,cw=new T.Color(warna).lerp(hangat,Math.max(0,arah.dot(matahari))*.42).lerp(teduh,Math.max(0,.45-l*.11));
        segi(d,[I.clone().addScaledVector(sisi,-.14),O.clone().addScaledVector(sisi,-w),O.clone().addScaledVector(sisi,w),I.clone().addScaledVector(sisi,.14)],[rona(cw,f*.64),rona(cw,f*1.2),rona(cw,f*1.2),rona(cw,f*.64)]);
      }
    }
    [0,1.57].forEach(a=>{const t=V3(Math.cos(a)*.34,0,Math.sin(a)*.34),B=V3(0,4.9,0),A=V3(0,5.8,0),c=rona(0x55cc74,1.1);
      segi(d,[B.clone().sub(t),A.clone().addScaledVector(t,-.3),A.clone().addScaledVector(t,.3),B.clone().add(t)],[c,c,c,c],[[0,0],[1,.3],[1,.7],[0,1]])});
    for(let k=0;k<11;k++){const l=1+k%3,r=(1.95-l*.21)*.8,a=k*2.4;
      b.push(putar([[0,-.2],[.08,-.16],[.06,-.13],[.11,-.07],[.075,-.05],[.12,.03],[.07,.05],[.08,.11],[0,.18]],Math.cos(a)*r,1.5+l*.47-.42,Math.sin(a)*r,0xb4743a))}
    return[b,d,'jarum'];
  };
  const palma=()=>{
    const d=kosong(),b=[];
    for(let i=0;i<14;i++){const u=i/13,c=batang(.22-u*.08,.27-u*.09,.34,0,0,0);c.rotateZ(-u*.45);b.push([taruh(c,u*u*.9,.17+i*.29,0),i%2?0xb0814a:0x87592f])}
    for(let k=0;k<13;k++){
      const atas=k%3===0,a=k*6.283/13,arah=V3(Math.cos(a),0,Math.sin(a)),sisi=V3(-arah.z,0,arah.x),f=.9+.3*Math.max(0,arah.dot(matahari))+(atas?.15:0);
      const P=i=>{const u=i/9;return arah.clone().multiplyScalar(u*(atas?2.4:3.2)).add(V3(.92,4.12+Math.sin(u*2.6)*(atas?1.4:.75)-u*u*(atas?1:1.7),0))};
      for(let i=0;i<9;i++){
        const A=P(i),B=P(i+1),w=.72,turun=V3(0,-.2,0),c1=rona(0x35ad50,f*(.8+i*.055)),c2=rona(0x35ad50,f*(.855+i*.055));
        [-1,1].forEach(m=>segi(d,[A,B,B.clone().addScaledVector(sisi,m*w).add(turun),A.clone().addScaledVector(sisi,m*w).add(turun)],[c1,c2,c2,c1],[[i/9,.5],[(i+1)/9,.5],[(i+1)/9,.5+m*.5],[i/9,.5+m*.5]]));
      }
    }
    [[1.22,3.86,.22,0x8fb52e],[.64,3.9,.24,0xeba024],[.9,3.84,-.3,0x9cbf34],[1.2,3.64,-.12,0xe0921f],[.78,3.6,.1,0x8fb52e]].forEach(([x,y,z,w])=>b.push(lonjong(.21,1.2,x,y,z,w),lonjong(.1,.6,x,y+.23,z,0x7a5524)));
    return[b,d,'pelepah'];
  };
  const semak=()=>{
    const d=kosong(),b=[];
    [[0,.42,0,.6],[.58,.3,.1,.46],[-.54,.27,-.1,.42],[.05,.28,.52,.38]].forEach(([x,y,z,r],i)=>{b.push([gumpal(r*.6,x,y,z),0x24763a,1]);tajuk(d,x,y,z,r,[0x44b04c,0x5cc455,0x389a46,0x4fbb50][i],12)});
    [[.2,1.05,.2],[-.5,.72,.2],[.85,.68,.2],[.1,.62,.92]].forEach(([x,y,z],i)=>b.push([gumpal(.09,x,y,z,0),i%2?0xffffff:0xff8fc0]));
    return[b,d,'daun'];
  };
  const pisang=()=>{
    const d=kosong(),b=[[batang(.16,.27,2.7,0,1.35,0),0x8fae45],[batang(.28,.3,.5,0,.25,0),0x8a7a3a]];
    for(let k=0;k<9;k++){
      const a=k*2.4,arah=V3(Math.cos(a),0,Math.sin(a)),sisi=V3(-arah.z,0,arah.x),muda=k<3;
      const P=i=>{const u=i/8;return arah.clone().multiplyScalar(u*(muda?1.5:2.4)).add(V3(0,2.65+Math.sin(u*2.4)*(muda?1.7:1.1)-u*u*(muda?.2:1),0))};
      const f=.92+.3*Math.max(0,arah.dot(matahari))+(muda?.15:0);
      for(let i=0;i<8;i++){
        const A=P(i),B=P(i+1),turun=V3(0,-.12,0),c=rona(0x63c93c,f*(.85+i*.04));
        [-1,1].forEach(m=>segi(d,[A,B,B.clone().addScaledVector(sisi,m*.52).add(turun),A.clone().addScaledVector(sisi,m*.52).add(turun)],[c,c,c,c],[[i/8,.5],[(i+1)/8,.5],[(i+1)/8,.5+m*.5],[i/8,.5+m*.5]]));
      }
    }
    b.push([batang(.04,.04,1,.42,2.2,.1),0x6e8a2e]);
    for(let t=0;t<3;t++)for(let k=0;k<6;k++){const a=k*1.05+t*.5;b.push(lonjong(.065,2.4,.42+Math.cos(a)*.16,2.5-t*.28,.1+Math.sin(a)*.16,0xffd62e))}
    b.push(lonjong(.13,1.6,.42,1.5,.1,0x8e2b55));
    return[b,d,'pisang'];
  };
  const bambu=()=>{
    const d=kosong(),b=[];
    for(let k=0;k<8;k++){
      const a=k*2.4,r=.12+k*.07,x=Math.cos(a)*r,z=Math.sin(a)*r,h=3.4+acakDaun(k+5)*1.8,warna=k%3?0x9ccc3c:0xd6c24a;
      for(let j=0;j*.55<h;j++){const y=j*.55+.27,m=1+y*.18;b.push([batang(.065,.072,.52,x*m,y,z*m),warna],[batang(.085,.085,.045,x*m,y+.27,z*m),0x6d8f2a,1])}
      tajuk(d,x*(1+h*.18),h+.1,z*(1+h*.18),.55,0x73cc45,6);tajuk(d,x*(1+h*.13),h*.72,z*(1+h*.13),.38,0x5bb83e,3);
    }
    return[b,d,'bambu'];
  };
  const beringin=()=>{
    const d=kosong(),b=[[batang(.36,.62,2.4,0,1.2,0),0x8a6644]];
    for(let k=0;k<5;k++){const a=k*1.26;b.push([batang(.1,.18,2.4,Math.cos(a)*.4,1.15,Math.sin(a)*.4),0x7a5838])}
    [[0,3.5,0,1.35],[1.5,3.1,.2,1],[-1.5,3.15,-.1,1.05],[.2,3,1.4,.95],[-.2,3.15,-1.4,.95],[0,4.45,0,1]].forEach(([x,y,z,r],i)=>{b.push([gumpal(r*.62,x,y,z),0x2f8442,1]);tajuk(d,x,y,z,r,[0x43a548,0x3b9c44,0x52b24c,0x5dbb4e][i%4],17)});
    for(let k=0;k<22;k++){const a=k*2.4,r=.7+acakDaun(k)*1.4,p=.7+acakDaun(k+50)*1.5;b.push([batang(.018,.026,p,Math.cos(a)*r,2.85-p/2,Math.sin(a)*r),0xa88660,1])}
    return[b,d,'daun'];
  };
  const susun=([b,d,jenisDaun])=>[...gabung(b),buatGeo(d),jenisDaun];
  const ASLI={pinus:susun(pinus()),rimbun:susun(rimbun()),bunga:susun(rimbun(peta==='bunaken'?0xff6f91:0xe8382f)),palem:susun(palma()),semak:susun(semak()),pisang:susun(pisang()),bambu:susun(bambu()),beringin:susun(beringin())};
  const kulit=new T.MeshToonMaterial({vertexColors:true,side:T.DoubleSide,map:serat}),tepi=new T.MeshBasicMaterial({color:0x0d2a33,side:T.BackSide});
  tembusPandang(kulit);
  const tepiPohon=tembusPandang(tepi.clone());tepiPohon.color.set(0x3d2a14);
  const bayang=new T.CircleGeometry(2.1,20),gelap=new T.MeshBasicMaterial({color:0,map:tekstur(64,64,x=>{const r=x.createRadialGradient(32,32,5,32,32,32);r.addColorStop(0,'#000');r.addColorStop(1,'#0000');x.fillStyle=r;x.fillRect(0,0,64,64)}),transparent:true,opacity:.45,depthWrite:false});
  const goyang=[],JENIS={toba:['pinus','beringin','rimbun','pinus','bambu'],ampat:['palem','pisang','rimbun','palem'],bunaken:['palem','bunga','pisang','rimbun'],musi:['rimbun','bambu','pisang','bunga','palem']}[peta];
  function tanam(jenis,x,y,z,u,dekat=true){
    const g=new T.Group(),[isi,luar,daun,jenisDaun]=ASLI[jenis];
    g.add(new T.Mesh(isi,kulit),new T.Mesh(daun,bahanDaun[jenisDaun][Math.abs(Math.round(x*7+z*3))%3]));g.position.set(x,y,z);g.scale.setScalar(u);g.rotation.y=acak()*6.3;S.add(g);
    if(!dekat)return;
    g.add(new T.Mesh(luar,tepiPohon));
    const b=new T.Mesh(bayang,gelap);b.rotation.x=-Math.PI/2;b.position.set(x,y+.04,z);b.scale.setScalar(u*(jenis==='semak'?.5:1));S.add(b);
    goyang.push([g,x+z]);
  }
  for(let i=0;i<30;i++){
    const a=acak()*7,r=9+acak()*9.5,x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(Math.abs(z)<3||(Math.abs(x)<3&&z<0)||batuDarat.some(([bx,bz,br])=>Math.hypot(x-bx,z-bz)<br+2)||Math.hypot(x+8,z+8)<5||Math.hypot(x-13,z+4)<5.2||Math.hypot(x+13,z+4)<4.6||(peta==='toba'&&(Math.hypot(x-9,z+9)<5||Math.hypot(x+4,z+4)<2||Math.hypot(x-4.5,z+3)<2.5)))continue;
    halang.push([x,z,.6]);
    tanam(JENIS[i%JENIS.length],x,.5,z,.66+acak()*.24);
  }
  for(let i=0;i<28;i++){const a=acak()*7,r=6+acak()*13,x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(Math.abs(z)<2.5||(Math.abs(x)<2.5&&z<0)||Math.hypot(x-13,z+4)<4.3||Math.hypot(x+13,z+4)<3.9||Math.hypot(x-9,z+9)<4||Math.hypot(x-4.5,z+3)<2.5||Math.hypot(x+4,z+4)<2||halang.some(([hx,hz,hr])=>Math.hypot(x-hx,z-hz)<hr+.8))continue;
    tanam('semak',x,.5,z,.5+acak()*.4);
  }
  for(let i=0;i<30;i++){const a=acak()*7;bentuk(new T.DodecahedronGeometry(.3+acak()*.5),0x8d9bb0,Math.cos(a)*21.5,.3,Math.sin(a)*21.5)}

  // ciri khas tiap tempat
  // Danau Toba: kaldera, air terjun, rumah bolon, kapal
  const animasi=[];
  if(peta==='toba'){
    S.fog.near=45;S.fog.far=150;air.material.color.set(0x1673c4);air.material.specular.set(0x8fd4ff);
    const kanvas=(w,h,isi)=>{const c=document.createElement('canvas');c.width=w;c.height=h;isi(c.getContext('2d'));return new T.CanvasTexture(c)};
    S.background=kanvas(4,256,g=>{const a=g.createLinearGradient(0,0,0,256);a.addColorStop(0,'#2b86e3');a.addColorStop(.36,'#d6f1ff');g.fillStyle=a;g.fillRect(0,0,4,256)});
    const rata=c=>new T.MeshPhongMaterial({color:c,flatShading:true,shininess:0,side:T.DoubleSide});
    const titik=(x,y,z)=>new T.Vector3(x,y,z);
    const jaring=(v,c,p=S)=>{const g=new T.BufferGeometry().setFromPoints(v);g.computeVertexNormals();p.add(new T.Mesh(g,rata(c)))};

    // tebing kaldera dan pegunungan jauh
    const H=a=>10+4*Math.sin(a*3)+2.5*Math.sin(a*7+1)+1.5*Math.sin(a*13);
    const pita=(r0,y0,r1,y1,c)=>{const v=[],N=120,p=(i,r,y)=>{const a=i/N*Math.PI*2;return titik(Math.cos(a)*r,y(a),Math.sin(a)*r)};
      for(let i=0;i<N;i++){const A=p(i,r0,y0),B=p(i+1,r0,y0),D=p(i,r1,y1),E=p(i+1,r1,y1);v.push(A,B,D,B,E,D)}jaring(v,c)};
    pita(58,()=>-1,59,a=>H(a)*.45,0x9b7752);
    pita(59,a=>H(a)*.45,66,H,0x3e9a48);
    pita(80,()=>-1,90,a=>H(a*2+2)*1.3+2,0x5f93d6);

    // air terjun Sipiso-piso
    const deras=kanvas(64,256,g=>{g.fillStyle='#bfe9ff';g.fillRect(0,0,64,256);g.fillStyle='#fff';for(let i=0;i<90;i++)g.fillRect(Math.random()*62,Math.random()*256,2+Math.random()*4,12+Math.random()*40)});
    deras.wrapS=deras.wrapT=T.RepeatWrapping;
    const jatuh=new T.Mesh(new T.PlaneGeometry(3.4,12),new T.MeshBasicMaterial({map:deras}));
    jatuh.position.set(Math.cos(-1.25)*57,6,Math.sin(-1.25)*57);jatuh.lookAt(0,6,0);S.add(jatuh);
    for(let i=0;i<7;i++)bola(.7+acak()*.7,0xf4fbff,jatuh.position.x+(i-3)*.8,.2,jatuh.position.z+1);

    // rumah bolon beratap pelana
    const rumah=(x,z,putar)=>{
      const g=new T.Group();g.position.set(x,0,z);g.rotation.y=putar;S.add(g);
      [-1.8,0,1.8].forEach(a=>[-1.2,1.2].forEach(b=>silinder(.18,.2,1.4,0x5b3318,a,1.1,b,g)));
      balok(4.4,1.8,3,0x8a4b23,0,2.6,0,g);
      [[1.85,.22,0xc8372d],[2.05,.12,0xfff4dc],[2.2,.12,0x241814],[3.15,.14,0xfff4dc],[3.32,.2,0xc8372d]].forEach(([y,h,c])=>balok(4.46,h,3.06,c,0,y,0,g));
      balok(.1,1,.8,0x241814,2.2,2.65,0,g);balok(1.8,.16,1,0x6e4421,2.85,1.1,0,g).rotation.z=-.75;
      const v=[],N=14,p=i=>{const u=i/N*2-1;return[u*3.3,4+1.7*u*u,3.25+.4*u*u]};
      for(let i=0;i<N;i++){const[x0,r0,e0]=p(i),[x1,r1,e1]=p(i+1);
        [-2,2].forEach(k=>{const A=titik(x0,r0,0),B=titik(x1,r1,0),D=titik(x0,e0,k),E=titik(x1,e1,k);v.push(A,B,D,B,E,D)})}
      jaring(v,0x8f2f28,g);
      const bubung=Array.from({length:N+1},(_,i)=>titik(p(i)[0],p(i)[1],0));
      g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(bubung),30,.11,6),m(0xf6cf5e)));
      [-2.22,2.22].forEach(a=>{
        jaring([titik(a,3.4,-1.5),titik(a,3.4,1.5),titik(a,4.75,0)],0xc8372d,g);
        jaring([titik(a*1.01,3.55,-.7),titik(a*1.01,3.55,.7),titik(a*1.01,4.2,0)],0xfff4dc,g);
      });
    };
    rumah(-8,-8,-.7);rumah(9,-9,-2.2);

    // jalan setapak, bunga, papan nama, api unggun
    balok(38,.06,1.5,0xdcbc7e,0,.5,0);balok(1.5,.07,19,0xdcbc7e,0,.5,-9.5);
    const papan=kanvas(512,160,g=>{g.fillStyle='#7a4a22';g.fillRect(0,0,512,160);g.fillStyle='#fff4dc';g.font='70px "Lilita One",sans-serif';g.textAlign='center';g.fillText('DANAU TOBA',256,105)});
    [3.1,5.9].forEach(x=>silinder(.12,.12,1.8,0x5b3318,x,1.3,-3));
    const tanda=new T.Mesh(new T.BoxGeometry(3.6,1.1,.16),[0,1,2,3,4,5].map(i=>i===4?new T.MeshBasicMaterial({map:papan}):m(0x7a4a22)));
    tanda.position.set(4.5,2.4,-3);S.add(tanda);
    for(let i=0;i<4;i++)silinder(.14,.14,1.3,0x5b3318,-4,.65,-4,S,6).rotation.set(Math.PI/2,0,i*.8);
    const api=[[.45,1.1,0xff6a1a,0],[.25,.75,0xffd93d,.25]].map(([r,h,c,d])=>{const o=new T.Mesh(new T.ConeGeometry(r,h,7),new T.MeshBasicMaterial({color:c}));o.position.set(-4,.6+h/2,-4+d);S.add(o);return o});
    halang.push([9,-9,3.2],[3.5,-3,.7],[5.5,-3,.7],[-4,-4,.9]);

    // kapal wisata, awan, kabut
    const kapal=[0xd9342b,0xffc928,0x2aa84a].map(c=>{
      const g=new T.Group();S.add(g);
      balok(4.4,.8,1.7,0xffffff,0,.45,0,g);balok(4.45,.25,1.75,0x1f6fd0,0,.3,0,g);
      silinder(0,.86,1.5,0xffffff,2.9,.45,0,g,4).rotation.z=-Math.PI/2;
      [-1.6,0,1.4].forEach(a=>[-.7,.7].forEach(b=>silinder(.06,.06,.9,0x6e4421,a,1.3,b,g,6)));
      balok(3.6,.18,1.9,c,-.1,1.8,0,g);return g;
    });
    const awan=Array.from({length:7},(_,i)=>{const g=new T.Group();g.position.set(-70+i*23,15+acak()*5,-62-acak()*8);S.add(g);
      [[0,0,2.6],[2.4,-.5,1.8],[-2.5,-.6,1.7]].forEach(([a,b,r])=>{bola(r,0xffffff,a,b,0,g).scale.y=.7});return g});
    const kabut=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false});
    for(let i=0;i<10;i++){const a=-3+i*.33,o=bola(1,0xffffff,Math.cos(a)*55,.8,Math.sin(a)*55);o.material=kabut;o.scale.set(7,1,7)}

    for(let i=0;i<70;i++){const a=acak()*6.283,f=.1+acak()*.8,r=(59+7*f)*.995;tanam('pinus',Math.cos(a)*r,H(a)*(.45+.55*f)-.3,Math.sin(a)*r,.8+acak()*.5,false)}
    animasi.push((t,dt)=>{
      deras.offset.y+=dt*.9;
      kapal.forEach((g,i)=>{const a=i*2.1+t*.06,r=35+i*4;g.position.set(Math.cos(a)*r,Math.sin(t*2+i)*.08,Math.sin(a)*r);g.rotation.y=-a-Math.PI/2});
      awan.forEach(g=>{g.position.x+=dt*.6;if(g.position.x>85)g.position.x=-85});
      api.forEach((o,i)=>o.scale.y=1+Math.sin(t*11+i*2)*.18);
    });
  }
  if(peta==='ampat'){ // pulau karst: batu kapur bertekstur dengan tajuk hijau
    const kapur=tekstur(512,512,x=>{
      x.fillStyle='#e8e4da';x.fillRect(0,0,512,512);
      for(let i=0;i<90;i++){const px=acakDaun(i+11)*512,py=acakDaun(i+211)*380,p=50+acakDaun(i+411)*170;x.fillStyle=['rgba(90,85,75,.2)','rgba(255,255,255,.55)','rgba(150,120,80,.2)'][i%3];x.fillRect(px,py,4+acakDaun(i)*16,p)}
      x.strokeStyle='rgba(60,55,50,.45)';x.lineWidth=2.5;for(let i=0;i<70;i++){let px=acakDaun(i+31)*512,py=acakDaun(i+131)*512;x.beginPath();x.moveTo(px,py);for(let k=0;k<5;k++){px+=acakDaun(i*7+k)*30-15;py+=acakDaun(i*9+k)*26;x.lineTo(px,py)}x.stroke()}
      x.lineWidth=5;for(let y=70;y<512;y+=88){x.beginPath();for(let px=0;px<=512;px+=32)x.lineTo(px,y+Math.sin(px*.049+y)*9);x.stroke()}
      for(let i=0;i<500;i++){const py=Math.pow(acakDaun(i+900),2.2)*330;x.fillStyle=i%2?'rgba(70,140,60,.5)':'rgba(120,175,70,.42)';x.beginPath();x.arc(acakDaun(i+1700)*512,py,3+acakDaun(i+50)*9,0,7);x.fill()}
      x.fillStyle='rgba(40,70,70,.4)';x.fillRect(0,440,512,72);
    });
    kapur.wrapS=T.RepeatWrapping;kapur.repeat.x=2;
    const batuM=new T.MeshToonMaterial({color:0xc9cdc4,map:kapur}),hijauD=new T.MeshBasicMaterial({map:TEKS.daun,vertexColors:true,alphaTest:.45,side:T.DoubleSide});
    const karst=(px,pz,r,dekat)=>{
      const g=new T.Group();g.position.set(px,0,pz);g.rotation.y=acak()*6.3;S.add(g);
      const h=r*2.3,sel=acak()*9,d=kosong();
      let geo=new T.CylinderGeometry(r*.92,r,h,20,12);const p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=y/h+.5,a=Math.atan2(z,x);
        const f=(.86+.28*Math.sin(t*Math.PI*.8))*(t<.2?.86+t*.7:1)*(t>.82?1-(t-.82)*1.9:1)*(1+.15*Math.sin(a*3+y*1.7+sel)+.09*Math.sin(a*7-y*3)+.05*Math.sin(a*13+y*7+sel));
        p.setXYZ(i,x*f,y,z*f);
      }
      geo=geo.toNonIndexed();geo.computeVertexNormals();
      const batu=new T.Mesh(geo,batuM);batu.position.y=h*.42;g.add(batu);
      if(dekat&&!atur.hemat){const e=new T.Mesh(geo,tepi);e.scale.set(1.035,1.012,1.035);batu.add(e)}
      [[0,.97,0,.66],[.45,.87,.2,.44],[-.45,.86,-.1,.47],[0,.85,.5,.42],[.05,.85,-.5,.42]].forEach(([cx,cy,cz,cr],i)=>{
        const inti=new T.Mesh(new T.IcosahedronGeometry(r*cr*.75,1),m(0x2f8f47));inti.position.set(cx*r,h*cy,cz*r);g.add(inti);
        tajuk(d,cx*r,h*cy,cz*r,r*cr*1.08,[0x55c450,0x49b34a,0x66d05a,0x3fa548,0x5cc653][i],13);
      });
      // sulur menjuntai
      for(let k=0;k<9;k++){
        const a=k*.7+sel,p2=r*(.4+acakDaun(k+sel*10)*.7),x=Math.cos(a)*r*.93,z=Math.sin(a)*r*.93,y=h*.8;
        const sulur=new T.Mesh(new T.CylinderGeometry(.035,.035,p2,5),m(0x3d8f3f));sulur.position.set(x,y-p2/2,z);g.add(sulur);
        tajuk(d,x,y-p2,z,r*.13,0x55b848,3);tajuk(d,x,y,z,r*.2,0x4aa844,4);
      }
      g.add(new T.Mesh(buatGeo(d),hijauD));
      tanam('palem',px,h*1.04,pz,r*.27,false);
      if(dekat)for(let k=0;k<6;k++){const a=k*1.1+sel,batuK=new T.Mesh(new T.DodecahedronGeometry(.25+acakDaun(k+sel)*.3),batuM);batuK.position.set(px+Math.cos(a)*r*1.12,.55,pz+Math.sin(a)*r*1.12);batuK.scale.y=.7;S.add(batuK)}
    };
    batuDarat.forEach(([x,z,r])=>karst(x,z,r,true));
    for(let i=0;i<18;i++){const a=acak()*6.283,r=40+acak()*22,z=Math.sin(a)*r;karst(Math.cos(a)*r,z>14?-z:z,2+acak()*3,false)}
  }
  if(peta==='bunaken')for(let i=0;i<110;i++){const a=acak()*7,r=23.5+acak()*6,c=[0xff6f91,0xff9f43,0xb36bff,0xffd93d][i%4];
    bentuk(new T.ConeGeometry(.25+acak()*.3,.8,5),c,Math.cos(a)*r,.15,Math.sin(a)*r)}
  if(peta==='musi'){
    balok(90,.7,3,0xd9342b,0,4,-42);
    [-14,14].forEach(x=>{[-2,2].forEach(s=>balok(1.2,16,1.2,0xd9342b,x+s,7,-42));balok(6,1.2,1.6,0xd9342b,x,14.5,-42)});
    for(let x=-42;x<=42;x+=12)silinder(.8,.8,4,0xbfc5d0,x,2,-42);
  }

  // rumah panggung per map: Raja Ampat (jerami), Bunaken (sirap), Sungai Musi (limas)
  if(peta!=='toba'){
    const R2={ampat:{dinding:0xd3aa72,tiang:0x74492a,atap:0xc29c52,aksen:0x2f8f86,genteng:'jerami'},
      bunaken:{dinding:0xf3ead6,tiang:0x6a5546,atap:0x4d7690,aksen:0x35698f,genteng:'sirap'},
      musi:{dinding:0xab6a40,tiang:0x552a1e,atap:0x93362a,aksen:0xdca93a,genteng:'limas'}}[peta];
    const rumahG=new T.Group();rumahG.position.set(-8,.5,-8);rumahG.rotation.y=.7;S.add(rumahG);
    const papan=tekstur(256,256,x=>{x.fillStyle='#fff';x.fillRect(0,0,256,256);for(let i=0;i<8;i++){x.fillStyle=i%2?'rgba(0,0,0,.08)':'rgba(0,0,0,0)';x.fillRect(0,i*32,256,32);x.fillStyle='rgba(60,40,20,.5)';x.fillRect(0,i*32,256,3);x.fillRect(acakDaun(i)*220,i*32,3,32)}
      x.strokeStyle='rgba(90,60,30,.22)';x.lineWidth=2;for(let i=0;i<90;i++){const px=acakDaun(i+20)*256,py=acakDaun(i+300)*256;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+18,py+3,px+40,py);x.stroke()}});
    const genteng=tekstur(256,256,x=>{x.fillStyle='#fff';x.fillRect(0,0,256,256);
      if(R2.genteng==='jerami'){for(let r=0;r<5;r++){x.fillStyle='rgba(70,45,10,.35)';x.fillRect(0,r*52+46,256,7);x.lineWidth=3;for(let i=0;i<70;i++){const px=acakDaun(r*70+i)*256;x.strokeStyle=i%2?'rgba(100,70,20,.5)':'rgba(255,255,255,.8)';x.beginPath();x.moveTo(px,r*52);x.lineTo(px+acakDaun(i+r)*10-5,r*52+46+acakDaun(i)*10);x.stroke()}}}
      else for(let r=0;r<6;r++)for(let i=-1;i<7;i++){const px=i*40+(r%2)*20,py=r*43;x.fillStyle=(i+r)%3?'#fff':'#ddd';x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=4;x.beginPath();x.moveTo(px,py);x.lineTo(px,py+30);x.quadraticCurveTo(px+20,py+52,px+40,py+30);x.lineTo(px+40,py);x.fill();x.stroke()}});
    papan.wrapS=papan.wrapT=genteng.wrapS=genteng.wrapT=T.RepeatWrapping;
    const toonT=(w,map)=>new T.MeshToonMaterial({color:w,map,side:T.DoubleSide});
    const pasang=(geo,mat,x,y,z,garis=true)=>{
      const o=new T.Mesh(geo,mat);o.position.set(x,y,z);rumahG.add(o);
      if(garis&&!atur.hemat){geo.computeBoundingBox();const u=geo.boundingBox.getSize(new T.Vector3()),e=new T.Mesh(geo,tepi);e.scale.set(1+.06/Math.max(u.x,.1),1+.06/Math.max(u.y,.1),1+.06/Math.max(u.z,.1));o.add(e)}
      return o;
    };
    const blok=(w,h,d,warna,x,y,z,garis)=>pasang(new T.BoxGeometry(w,h,d),m(warna),x,y,z,garis);
    const bulat=(r,warna,x,y,z,garis=false)=>pasang(new T.SphereGeometry(r,12,10),m(warna),x,y,z,garis);
    const pipa=(a,b,h,warna,x,y,z,garis=true)=>pasang(new T.CylinderGeometry(a,b,h,10),m(warna),x,y,z,garis);
    // tiang panggung, lantai, tangga
    [-2.2,0,2.2].forEach(x=>[-1.4,.4,2.3].forEach(z=>{pipa(.15,.17,.75,R2.tiang,x,.38,z);pipa(.24,.28,.16,0x9aa3a8,x,.08,z,false)}));
    blok(5,.2,4.7,R2.tiang,0,.78,.5);
    for(let i=0;i<4;i++){blok(1.4,.12,.34,R2.dinding,0,.72-i*.21,3+i*.3);blok(.12,.2,.34,R2.tiang,-.74,.7-i*.21,3+i*.3,false);blok(.12,.2,.34,R2.tiang,.74,.7-i*.21,3+i*.3,false)}
    // dinding papan dan tiang sudut
    pasang(new T.BoxGeometry(4.3,2.2,3.1),toonT(R2.dinding,papan),0,1.98,0);
    [-2.15,2.15].forEach(x=>[-1.55,1.55].forEach(z=>blok(.22,2.3,.22,R2.tiang,x,2,z)));
    [.98,3.02].forEach(y=>blok(4.45,.14,3.24,R2.aksen,0,y,0,false));
    // pintu
    blok(1.04,1.72,.1,R2.tiang,0,1.74,1.58);blok(.8,1.56,.1,R2.aksen,0,1.68,1.62,false);blok(.03,1.5,.02,R2.tiang,0,1.68,1.68,false);
    [-.12,.12].forEach(x=>bulat(.05,0xffd21a,x,1.65,1.7));
    // jendela berdaun dua dengan kotak bunga
    const jendela=(x,z,putar)=>{
      const j=new T.Group();j.position.set(x,2.05,z);j.rotation.y=putar;rumahG.add(j);
      const taruhJ=(w,h,d,mat,px,py,pz)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);o.position.set(px,py,pz);j.add(o);return o};
      taruhJ(.88,.92,.08,m(R2.tiang),0,0,0);taruhJ(.72,.76,.04,new T.MeshBasicMaterial({color:0xffe7a3}),0,0,.04);
      taruhJ(.05,.76,.03,m(R2.tiang),0,0,.07);taruhJ(.72,.05,.03,m(R2.tiang),0,0,.07);
      [-1,1].forEach(k=>{const daunJ=taruhJ(.34,.86,.05,toonT(R2.aksen,papan),k*.62,0,.08);daunJ.rotation.y=k*.35});
      taruhJ(.95,.2,.24,m(R2.tiang),0,-.6,.12);
      [-.32,-.11,.11,.32].forEach((px,i)=>{const b=new T.Mesh(new T.SphereGeometry(.11,8,6),m(i%2?0xff6f91:0xffd23f));b.position.set(px,-.46,.14);j.add(b)});
    };
    jendela(-1.35,1.58,0);jendela(1.35,1.58,0);jendela(-2.18,0,-Math.PI/2);jendela(2.18,0,Math.PI/2);jendela(0,-1.58,Math.PI);
    // teras: pagar dan tiang
    [-2.35,-1.85,-1.35,-.85,.85,1.35,1.85,2.35].forEach(x=>blok(.1,.6,.1,R2.dinding,x,1.18,2.72,false));
    [-1.6,1.6].forEach(x=>blok(1.62,.1,.14,R2.tiang,x,1.5,2.72));
    [-2.35,-.82,.82,2.35].forEach(x=>pipa(.09,.11,2.2,R2.tiang,x,1.98,2.72));
    // atap bertekstur
    const limas=R2.genteng==='limas',L=5.5,D=5.4,H=1.9,y0=3.05,r=limas?2.4:L,zt=.4;
    const titik=[[-L/2,0,D/2],[L/2,0,D/2],[L/2,0,-D/2],[-L/2,0,-D/2],[-r/2,H,0],[r/2,H,0]],pos=[],uv=[];
    const muka=(idx,sumbu)=>idx.forEach(i=>{const p=titik[i];pos.push(...p);uv.push(p[sumbu]/1.5,p[1]/1.05)});
    muka([0,1,5,0,5,4],0);muka([2,3,4,2,4,5],0);if(limas){muka([1,2,5],2);muka([3,0,4],2)}
    const geoA=new T.BufferGeometry();geoA.setAttribute('position',new T.Float32BufferAttribute(pos,3));geoA.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geoA.computeVertexNormals();
    pasang(geoA,toonT(R2.atap,genteng),0,y0,zt,false);
    // tutup segitiga, lis, dan bubungan
    if(!limas)[-2.15,2.15].forEach(x=>{
      const tutup=new T.BufferGeometry().setFromPoints([new T.Vector3(x,y0,zt+2.2),new T.Vector3(x,y0,zt-2.2),new T.Vector3(x,y0+H*.81,zt)]);
      tutup.computeVertexNormals();pasang(tutup,toonT(R2.dinding),0,0,0,false);bulat(.24,R2.aksen,x,y0+.65,zt,true);
    });
    [-1,1].forEach(k=>blok(L+.1,.16,.18,R2.aksen,0,y0,zt+k*D/2));
    const bubung=pipa(.13,.13,r+.3,R2.tiang,0,y0+H,zt);bubung.rotation.z=Math.PI/2;
    [-1,1].forEach(k=>{
      if(limas){const t=pasang(new T.ConeGeometry(.16,.8,8),m(R2.aksen),k*(r/2+.15),y0+H+.34,zt);t.rotation.z=-k*.45}
      else [-1,1].forEach(q=>{const papanMiring=blok(.18,.14,Math.hypot(D/2,H)+.15,R2.tiang,k*L/2,y0+H/2,zt+q*D/4,false);papanMiring.rotation.x=q*Math.atan2(H,D/2)});
    });
    // lentera dan pot tanaman
    pipa(.1,.13,.24,0xfff0a0,.68,2.55,1.74,false).material=new T.MeshBasicMaterial({color:0xfff0a0});pipa(.03,.17,.1,R2.tiang,.68,2.72,1.74,false);
    [-1.25,1.25].forEach(x=>{pipa(.28,.2,.45,0xb5603a,x,.22,3.2);[[0,.66,0,.3],[.18,.55,.1,.2],[-.16,.56,-.06,.22]].forEach(([a,b,c,rr])=>bulat(rr,0x3fa64a,x+a,b,3.2+c,true));bulat(.08,0xff6f91,x+.05,.95,3.3)});
  }

  // dermaga kayu bertekstur, warnanya mengikuti map
  {
    const KAYUD={toba:0x9c6b41,ampat:0xbd8a55,bunaken:0xc9aa7d,musi:0x9d5c3a}[peta];
    const urat=tekstur(128,512,x=>{
      x.fillStyle='#fff';x.fillRect(0,0,128,512);
      for(let i=0;i<34;i++){const px=acakDaun(i+500)*128;x.strokeStyle=i%4?'rgba(90,50,20,.34)':'rgba(60,30,10,.58)';x.lineWidth=1+acakDaun(i+530)*3;x.beginPath();x.moveTo(px,0);for(let y=0;y<=512;y+=32)x.lineTo(px+Math.sin(y*.02+i)*5,y);x.stroke()}
      x.strokeStyle='rgba(60,30,10,.65)';x.lineWidth=3;for(let i=0;i<3;i++){const px=22+acakDaun(i+560)*84,py=90+i*150;for(const r of[13,8,3]){x.beginPath();x.ellipse(px,py,r*.7,r*1.6,0,0,7);x.stroke()}}
      x.fillStyle='rgba(40,25,10,.8)';for(const px of[34,94])for(const py of[36,476]){x.beginPath();x.arc(px,py,7,0,7);x.fill()}
      x.fillStyle='rgba(50,28,10,.4)';x.fillRect(0,0,7,512);x.fillRect(121,0,7,512);x.fillRect(0,0,128,9);x.fillRect(0,503,128,9);
    });
    const kayuM=new T.MeshToonMaterial({color:KAYUD,map:urat}),tiangM=new T.MeshToonMaterial({color:new T.Color(KAYUD).multiplyScalar(.74),map:urat}),tali=m(0xdcc38c);
    const N=24,papanI=new T.InstancedMesh(new T.BoxGeometry(.43,.14,3),kayuM,N*3),o=new T.Object3D(),k=new T.Color();papanI.frustumCulled=false;
    const buih=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false});
    dermaga.forEach(([a,b],q)=>{
      const g=new T.Group();g.rotation.y=Math.atan2(-b,a);S.add(g);
      const pasang=(geo,mat,x,y,z,induk=g)=>{const isi=new T.Mesh(geo,mat);isi.position.set(x,y,z);induk.add(isi);return isi};
      for(let i=0;i<N;i++){
        const d=19.2+i*.47,j=q*N+i,l=.84+acakDaun(j+80)*.28;
        o.position.set(a*d,.43+acakDaun(j)*.012,b*d);o.rotation.set(0,g.rotation.y+i%2*Math.PI+(acakDaun(j+40)-.5)*.035,0);o.updateMatrix();
        papanI.setMatrixAt(j,o.matrix);papanI.setColorAt(j,k.setRGB(l,l,l));
      }
      const deret=[21,24,27,30.1];
      [-1.25,1.25].forEach(z=>pasang(new T.BoxGeometry(11.2,.2,.22),tiangM,24.5,.26,z));
      [-1.62,1.62].forEach(z=>{
        deret.forEach((x,i)=>{
          const t=pasang(new T.CylinderGeometry(.17,.21,2.1,12),tiangM,x,.1,z);
          if(!atur.hemat){const e=new T.Mesh(t.geometry,tepi);e.scale.set(1.14,1.01,1.14);t.add(e)}
          pasang(new T.CylinderGeometry(.2,.2,.08,12),kayuM,x,1.18,z);
          [.86,.94].forEach(y=>{pasang(new T.TorusGeometry(.19,.038,6,14),tali,x,y,z).rotation.x=Math.PI/2});
          pasang(new T.RingGeometry(.23,.4,16),buih,x,.2,z).rotation.x=-Math.PI/2;
          if(i)pasang(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(deret[i-1],.92,z),new T.Vector3((deret[i-1]+x)/2,.55,z),new T.Vector3(x,.92,z)),12,.035,6),tali,0,0,0);
        });
        pasang(new T.BoxGeometry(.24,.28,.24),new T.MeshBasicMaterial({color:0xffe9a0}),30.1,1.37,z);
        pasang(new T.ConeGeometry(.25,.18,4),m(0x3b2a1a),30.1,1.6,z).rotation.y=Math.PI/4;
      });
      // gulungan tali dan ban pelampung
      [.53,.6,.67].forEach((y,i)=>{pasang(new T.TorusGeometry(.26-i*.04,.042,6,18),tali,29.3,y,-1.18).rotation.x=Math.PI/2});
      const ban=pasang(new T.TorusGeometry(.3,.09,8,20),m(0xe53935),27,.6,1.86);
      for(let i=0;i<4;i++)pasang(new T.TorusGeometry(.3,.096,8,6,.45),m(0xffffff),0,0,0,ban).rotation.z=i*Math.PI/2+.6;
    });
    S.add(papanI);
  }

  // rumput: tanah bercorak lembut, jumbai melengkung bergerombol, bunga dan kerikil
  const angin={value:0},injak={value:new T.Vector3()};
  {
    const dasar=new T.Color(M.tanah),nada=(h,sa,l)=>'#'+dasar.clone().offsetHSL(h,sa,l).getHexString();
    const bercak=(x,px,py,r,w,a)=>{const gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,w);gr.addColorStop(1,w+'00');x.globalAlpha=a;x.fillStyle=gr;x.fillRect(px-r,py-r,r*2,r*2);x.globalAlpha=1};
    const peta2=tekstur(1024,1024,x=>{
      x.fillStyle=nada(0,0,0);x.fillRect(0,0,1024,1024);
      for(let i=0;i<150;i++)bercak(x,acak()*1024,acak()*1024,40+acak()*100,[nada(.03,.03,.09),nada(-.02,0,-.09),nada(-.04,.02,.04)][i%3],.75);
      for(let i=0;i<14;i++)bercak(x,acak()*1024,acak()*1024,25+acak()*45,'#a58a54',.55);
      x.lineCap='round';x.lineWidth=2.2;
      for(let i=0;i<7000;i++){const px=acak()*1024,py=acak()*1024;x.strokeStyle=nada(0,0,i%3?.08:-.08);x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+1,py-6,px+(acak()-.5)*9,py-7-acak()*7);x.stroke()}
      for(let i=0;i<300;i++){const px=acak()*1024,py=acak()*1024;x.fillStyle=nada(.02,.04,i%2?.1:-.05);for(let k=0;k<3;k++){x.beginPath();x.arc(px+Math.cos(k*2.09)*3.5,py+Math.sin(k*2.09)*3.5,3.4,0,7);x.fill()}}
    });
    const datar=(geo,mat,y,px=0,pz=0)=>{const o=new T.Mesh(geo,mat);o.rotation.x=-Math.PI/2;o.position.set(px,y,pz);S.add(o);return o};
    // warna diredam supaya tidak menyilaukan di bawah lampu
    datar(new T.CircleGeometry(19.6,80),new T.MeshToonMaterial({map:peta2,color:0xbcbcbc}),.503);
    const pasir=tekstur(512,512,x=>{x.fillStyle='#fff';x.fillRect(0,0,512,512);for(let i=0;i<3500;i++){x.fillStyle=i%3?'rgba(160,120,60,.22)':'rgba(255,255,255,.9)';x.beginPath();x.arc(acakDaun(i)*512,acakDaun(i+7000)*512,.8+acakDaun(i+99)*2,0,7);x.fill()}});
    datar(new T.RingGeometry(19.9,21.95,96),new T.MeshToonMaterial({map:pasir,color:new T.Color(M.pasir).multiplyScalar(.86)}),.362);
    if(peta==='toba'){
      const jalan=(panjang,ulang)=>{const t=tekstur(128,128,x=>{x.fillStyle='#c9a66b';x.fillRect(0,0,128,128);for(let i=0;i<90;i++){x.fillStyle=['#b08c52','#dcc08a','#9c8a6a'][i%3];x.beginPath();x.ellipse(acakDaun(i)*128,12+acakDaun(i+50)*104,2+acakDaun(i+80)*5,2+acakDaun(i+90)*3,acakDaun(i)*3,0,7);x.fill()}
          x.fillStyle=nada(0,0,-.02);for(let i=0;i<22;i++)for(const y of[0,128]){x.beginPath();x.arc(i*6,y,4+acakDaun(i+y)*6,0,7);x.fill()}});
        t.wrapS=T.RepeatWrapping;t.repeat.x=ulang;return new T.MeshToonMaterial({map:t,color:0xcccccc})};
      datar(new T.PlaneGeometry(38,1.6),jalan(38,24),.534);
      datar(new T.PlaneGeometry(19,1.6),jalan(19,12),.536,0,-9.5).rotation.z=Math.PI/2;
    }

    // satu jumbai: sembilan helai melengkung, pangkalnya sewarna tanah
    const v=[],w=[],c0=dasar.clone().multiplyScalar(.93),c1=dasar.clone().offsetHSL(.01,.02,.04),c2=dasar.clone().offsetHSL(.04,.06,.15);
    for(let i=0;i<9;i++){
      const a=i*2.39996,r=(i%3)*.06+.02,co=Math.cos(a),si=Math.sin(a),h=.17+(i%4)*.06,x=co*r,z=si*r,px=-si*.032,pz=co*.032,mx=x+co*h*.18,mz=z+si*h*.18;
      const B=[x-px,0,z-pz],C=[x+px,0,z+pz],D=[mx-px*.7,h*.68,mz-pz*.7],E=[mx+px*.7,h*.68,mz+pz*.7],U=[x+co*h*.62,h,z+si*h*.62];
      [[B,c0],[C,c0],[E,c1],[B,c0],[E,c1],[D,c1],[D,c1],[E,c1],[U,c2]].forEach(([q,k])=>{v.push(...q);w.push(k.r,k.g,k.b)});
    }
    const jadiG=(pos,warna)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));if(warna)g.setAttribute('color',new T.Float32BufferAttribute(warna,3));else g.computeVertexNormals();return g};
    const daun=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
    daun.onBeforeCompile=sh=>{
      sh.uniforms.angin=angin;sh.uniforms.injak=injak;
      sh.vertexShader='uniform float angin;uniform vec3 injak;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        vec3 asal=instanceMatrix[3].xyz;
        transformed.x+=sin(angin*2.+asal.x*.6+asal.z*.8)*position.y*position.y*.55;
        transformed.y*=1.-.7*max(0.,1.-distance(asal.xz,injak.xz)/1.1);`);
    };
    const tertutup=(x,z)=>Math.hypot(x,z)>19.4||batuDarat.some(([bx,bz,br])=>Math.hypot(x-bx,z-bz)<br)||Math.hypot(x+8,z+8)<4.1||Math.hypot(x-13,z+4)<3.5||Math.hypot(x+13,z+4)<3||(peta==='toba'&&(Math.abs(z)<1||(Math.abs(x)<1&&z<0)||Math.hypot(x-9,z+9)<3.4||Math.hypot(x+4,z+4)<1.4));
    const o=new T.Object3D(),k=new T.Color();
    // titik-titik bergerombol supaya tidak terlihat ditabur rata
    const gerombol=(jumlah,per,lebar)=>{const hasil=[];while(hasil.length<jumlah){const a=acak()*6.283,r=Math.sqrt(acak())*19,cx=Math.cos(a)*r,cz=Math.sin(a)*r;for(let i=0;i<per&&hasil.length<jumlah;i++){const x=cx+(acak()-.5)*lebar,z=cz+(acak()-.5)*lebar;if(!tertutup(x,z))hasil.push([x,z])}}return hasil};
    const sebar=(geo,bahan,titik,tinggi,ukuran,ragam,warna)=>{
      const isi=new T.InstancedMesh(geo,bahan,titik.length);isi.frustumCulled=false;
      titik.forEach(([x,z],i)=>{o.position.set(x,tinggi,z);o.rotation.y=acak()*6.3;o.scale.setScalar(ukuran+acak()*ragam);o.updateMatrix();isi.setMatrixAt(i,o.matrix);if(warna)isi.setColorAt(i,warna(i))});
      S.add(isi);
    };
    sebar(jadiG(v,w),daun,gerombol(atur.hemat?550:1500,7,1.5),.5,.75,.6,()=>{const l=.94+acak()*.12;return k.setRGB(l,l,l)});
    // bunga berkelopak dan kerikil
    const kelopak=[],inti=[];
    for(let i=0;i<6;i++){const a=i*1.047,p=(r,g)=>[Math.cos(a+g)*r,0,Math.sin(a+g)*r];kelopak.push(0,0,0,...p(.12,-.45),...p(.13,.05),0,0,0,...p(.13,.05),...p(.1,.5));inti.push(0,.012,0,...p(.04,0).map((q,j)=>j===1?.012:q),...p(.04,1.05).map((q,j)=>j===1?.012:q))}
    const bunga=gerombol(atur.hemat?60:150,6,1.4),polos=w=>new T.MeshBasicMaterial({color:w,side:T.DoubleSide});
    let urut=0;const simpan=bunga.map(()=>acak()*6.3);
    [[kelopak,polos(0xffffff),true],[inti,polos(0xffc21a),false]].forEach(([pos,bahan,berwarna])=>{
      const isi=new T.InstancedMesh(jadiG(pos),bahan,bunga.length);isi.frustumCulled=false;
      bunga.forEach(([x,z],i)=>{o.position.set(x,.68+(i%3)*.035,z);o.rotation.y=simpan[i];o.scale.setScalar(.75+(i%4)*.12);o.updateMatrix();isi.setMatrixAt(i,o.matrix);if(berwarna)isi.setColorAt(i,k.set([0xffffff,0xffe066,0xffa6d1,0xd7b8ff][(i/6|0)%4]))});
      S.add(isi);
    });
    const batuG=new T.DodecahedronGeometry(.11);batuG.scale(1.3,.55,1);
    sebar(batuG,new T.MeshToonMaterial({color:0x9aa3a8}),gerombol(90,3,.9),.53,.5,.9);
  }

  // pemain
  const WARNA=[0xff7a1a,0x2f86eb,0xffc928,0x16b5b5,0x8b5cf6,0xe53935];
  const hitam=new T.MeshBasicMaterial({color:0x0a1538});
  const putih=new T.MeshBasicMaterial({color:0xffffff});
  const tepian=o=>{if(!atur.hemat){const g=o.geometry;g.computeBoundingBox();const d=g.boundingBox.getSize(new T.Vector3()),e=new T.Mesh(g,tepi);e.scale.set(1+.06/d.x,1+.06/d.y,1+.06/d.z);o.add(e)}return o};
  function orang(kunci,n,jk){
    const cewek=jk==='p',angka=[...kunci].reduce((a,c)=>a+c.charCodeAt(0),0),g=new T.Group();
    const baju=WARNA[angka%6],rompi=cewek?0xf06292:0x1d9160,rambut=[0x4a2a16,0x1f1612,0x8a4b23][angka%3],KULIT=0xffc89a,CELANA=0x2a4a94;
    const kaki=[-.17,.17].map(x=>{const k=new T.Group();k.position.set(x,.68,0);g.add(k);
      tepian(silinder(.14,.12,.56,cewek?KULIT:CELANA,0,-.28,0,k));tepian(bola(.17,0xffc928,0,-.57,.07,k)).scale.set(1,.85,1.3);return k});
    tepian(silinder(.27,.35,.7,baju,0,1.02,0,g,18));
    const rp=new T.Mesh(new T.CylinderGeometry(.29,.375,.58,18,1,true,.45,Math.PI*2-.9),new T.MeshToonMaterial({color:rompi,side:T.DoubleSide}));rp.position.y=1;g.add(rp);
    [-.22,.22].forEach(x=>tepian(balok(.16,.14,.08,rompi,x,.87,.3,g)));
    tepian(cewek?silinder(.34,.54,.34,rompi,0,.68,0,g,18):silinder(.35,.34,.18,CELANA,0,.68,0,g,18));
    const lengan=k=>{const a=new T.Group();a.position.set(k*.37,1.3,0);g.add(a);
      tepian(bola(.14,baju,0,0,0,a));tepian(silinder(.11,.1,.3,baju,0,-.15,0,a));tepian(silinder(.085,.08,.28,KULIT,0,-.42,0,a));tepian(bola(.11,KULIT,0,-.58,0,a));return a};
    const kiri=lengan(-1);lengan(1).rotation.x=-.9;
    const batangJoran=tepian(silinder(.03,.05,2.2,0x8a5a2b,.37,1.54,.98,g,6));batangJoran.rotation.x=.72;batangJoran.userData.joran=true;

    const h=new T.Group();h.position.y=1.86;g.add(h);
    tepian(bentuk(new T.SphereGeometry(.48,24,18),KULIT,0,0,0,h));
    bentuk(new T.SphereGeometry(.497,24,14,Math.PI/2+1,Math.PI*2-2,0,Math.PI*.66),rambut,0,0,0,h);
    [-.17,0,.17].forEach(x=>bola(.11,rambut,x,.29,.36,h));
    const mata=[-1,1].map(k=>{
      const e=new T.Group();e.position.set(k*.17,.02,.45);h.add(e);
      const a=bola(.075,0,0,0,0,e);a.material=hitam;a.scale.set(1,1.35,.65);
      bola(.027,0,.015,.04,.05,e).material=putih;
      balok(.14,.035,.04,rambut,k*.17,.17,.44,h);
      bola(.075,0xff8f8f,k*.3,-.12,.35,h).scale.z=.4;
      tepian(bola(.1,KULIT,k*.47,-.02,0,h));
      if(cewek){const l=balok(.09,.025,.02,0,k*.25,.1,.455,h);l.material=hitam;l.rotation.z=k*.6;
        tepian(bola(.13,rambut,k*.43,-.24,.06,h)).scale.set(.8,2,1)}
      return e;
    });
    bola(.055,0xf5b486,0,-.07,.49,h);
    const mulut=bentuk(new T.TorusGeometry(.1,.022,8,16,Math.PI),0,0,-.15,.46,h);mulut.material=hitam;mulut.rotation.z=Math.PI;
    if(cewek){[[.02,-.55,.22],[-.24,-.66,.18],[-.48,-.68,.13]].forEach(([y,z,r])=>tepian(bola(r,rambut,0,y,z,h)));bola(.09,0xff5fa2,0,.16,-.52,h)}
    const topi=new T.Group();topi.position.y=.31;topi.rotation.x=-.14;h.add(topi);
    tepian(silinder(.74,.74,.07,0xf6cf5e,0,0,0,topi,28));
    tepian(bentuk(new T.SphereGeometry(.45,24,12,0,Math.PI*2,0,Math.PI/2),0xf6cf5e,0,.02,0,topi));
    tepian(silinder(.455,.465,.13,cewek?0xff5fa2:0xe02b24,0,.11,0,topi,24));
    if(cewek)[-1,1].forEach(k=>{tepian(bentuk(new T.ConeGeometry(.12,.24,8),0xff5fa2,.38+k*.1,.14,.32,topi)).rotation.z=k*Math.PI/2});

    const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');
    x.font='36px "Lilita One",sans-serif';x.textAlign='center';x.lineWidth=8;x.strokeStyle='#0a1538';x.fillStyle='#fff';x.strokeText(n,128,44);x.fillText(n,128,44);
    const label=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));label.position.y=3.3;label.scale.set(3,.75,1);g.add(label);
    g.position.y=.5;S.add(g);return{g,kaki,lengan:kiri,mata};
  }
  const saya=orang(uid,nama,atur.jk),pos=saya.g.position;pos.set(acak()*4-2,.5,4);
  pos.x+=Math.random()*3-1.5;

  // online
  const ref=db.ref('posisi/'+id),aku=ref.child(uid),info=db.ref('.info/connected'),lain={};
  let terakhir='',waktu=0,diperingatkan=false;
  const salah=()=>{if(!diperingatkan){diperingatkan=true;toast('Teman tidak terlihat: perbarui Rules database')}};
  const data=()=>({x:+pos.x.toFixed(2),z:+pos.z.toFixed(2),r:+saya.g.rotation.y.toFixed(2),n:nama,g:atur.jk==='p'?'p':'l',p:window.dipegang||'',e:window.siarTangkap||''});
  const kirim=()=>{terakhir=JSON.stringify(data());aku.set(data()).catch(salah)};
  const sambung=info.on('value',s=>{if(s.val()){aku.onDisconnect().remove();kirim()}});
  const terima=ref.on('value',s=>{
    const v=s.val()||{};
    for(const k in v){if(k===uid)continue;
      if(!lain[k]){lain[k]=orang(k,String(v[k].n).slice(0,16),v[k].g);lain[k].g.position.set(+v[k].x||0,.5,+v[k].z||0)}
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

  // kamera: geser untuk memutar, cubit atau scroll untuk zoom
  let yaw=0,tilt=.46,jarak=13.4;
  const kv=R.domElement,sentuh=new Map(),jepit=(v,a,b)=>Math.min(b,Math.max(a,v));
  const rentang=()=>{const[a,b]=[...sentuh.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
  kv.style.cursor='grab';
  kv.onpointerdown=e=>{kv.setPointerCapture(e.pointerId);sentuh.set(e.pointerId,[e.clientX,e.clientY])};
  kv.onpointermove=e=>{
    const p=sentuh.get(e.pointerId);if(!p)return;
    const dua=sentuh.size===2,lama=dua?rentang():0,dx=e.clientX-p[0],dy=e.clientY-p[1];
    sentuh.set(e.pointerId,[e.clientX,e.clientY]);
    if(dua)jarak=jepit(jarak*lama/Math.max(1,rentang()),7,22);
    else if(sentuh.size===1){yaw-=dx*.006;tilt=jepit(tilt+dy*.004,.12,1.1)}
  };
  kv.onpointerup=kv.onpointercancel=e=>sentuh.delete(e.pointerId);
  kv.onwheel=e=>{e.preventDefault();jarak=jepit(jarak+e.deltaY*.01,7,22)};
  const dekat=()=>dermaga.find(([a,b])=>Math.hypot(pos.x-a*29,pos.z-b*29)<4);
  const pancing=pasangPancing({T,S,el,pemain:saya.g,aksi});
  // arah lempar ke air: [x, z, jauh], atau null kalau masih di tengah pulau
  const arahAir=()=>{
    const{x,z}=pos,r=Math.hypot(x,z),d=dermaga.find(([a,b])=>a*x+b*z>18&&Math.abs(b*x-a*z)<1.8);
    if(d){
      const[a,b]=d,maju=a*x+b*z;
      if(maju>=26)return[a,b,6];
      const sisi=-b*Math.sin(saya.g.rotation.y)+a*Math.cos(saya.g.rotation.y)<0?-1:1;
      return[-b*sisi,a*sisi,Math.max(5,Math.sqrt(Math.max(0,625-maju*maju)))];
    }
    return r>16.5?[x/r,z/r,Math.max(5,25.5-r)]:null;
  };
  window.hadapKamera=()=>{saya.g.rotation.y=yaw};
  const mancing=()=>{
    const arah=arahAir();
    if(!pancing.sibuk&&arah)yaw=Math.atan2(-arah[0],-arah[1])+.5;
    pancing.tekan(arah);
  };aksi.onclick=mancing;
  const turun=e=>{if(e.code.startsWith('Arrow'))e.preventDefault();tombol.add(e.code);if((e.code==='KeyE'||e.code==='Space')&&!aksi.hidden){e.preventDefault();if(!e.repeat)mancing()}};
  const naik=e=>tombol.delete(e.code),lepas=()=>tombol.clear();
  const ukur=()=>{R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};
  addEventListener('keydown',turun);addEventListener('keyup',naik);addEventListener('blur',lepas);addEventListener('resize',ukur);ukur();

  const boleh=(x,z)=>(Math.hypot(x,z)<=20.5||dermaga.some(([a,b])=>{const d=a*x+b*z,s=Math.abs(b*x-a*z);return d>18&&d<30&&s<1.2}))&&!halang.some(([hx,hz,r])=>Math.hypot(x-hx,z-hz)<r);
  const jam=new T.Clock();let t=0,raf;
  const ayun=(o,jalan)=>{
    o.kaki.forEach((k,i)=>k.rotation.x=jalan?Math.sin(t*11+i*Math.PI)*.7:0);
    o.lengan.rotation.x=jalan?Math.sin(t*11+Math.PI)*.6:0;
    o.mata.forEach(m=>m.scale.y=t%3.6<.13?.12:1);
  };
  (function putar(){
    raf=requestAnimationFrame(putar);
    const dt=Math.min(jam.getDelta(),.05),ada=(...k)=>k.some(c=>tombol.has(c))?1:0;t+=dt;
    let x=jx+ada('KeyD','ArrowRight')-ada('KeyA','ArrowLeft'),z=jz+ada('KeyS','ArrowDown')-ada('KeyW','ArrowUp');
    const p=Math.hypot(x,z);if(p>1){x/=p;z/=p}
    [x,z]=[x*Math.cos(yaw)+z*Math.sin(yaw),z*Math.cos(yaw)-x*Math.sin(yaw)];
    const jalan=p>.1&&!pancing.sibuk;
    if(jalan){
      if(boleh(pos.x+x*7*dt,pos.z))pos.x+=x*7*dt;
      if(boleh(pos.x,pos.z+z*7*dt))pos.z+=z*7*dt;
      saya.g.rotation.y=Math.atan2(x,z);
    }
    ayun(saya,jalan);
    if(t-waktu>.2&&JSON.stringify(data())!==terakhir){waktu=t;kirim()}
    for(const k in lain){const o=lain[k],q=o.g.position,dx=(+o.tuju.x||0)-q.x,dz=(+o.tuju.z||0)-q.z;
      q.x+=dx*Math.min(1,dt*8);q.z+=dz*Math.min(1,dt*8);o.g.rotation.y=+o.tuju.r||0;ayun(o,Math.hypot(dx,dz)>.08);window.aturPegang?.(T,o.g,o.tuju.p||null);
      if(o.tuju.e!==o.e){const baru=o.e!==undefined;o.e=o.tuju.e;if(baru&&o.e)window.efekOrang?.(o.e,o.g,o.tuju.n)}}
    pancing.update(t,dt);
    aksi.hidden=!pancing.sibuk&&!arahAir();
    const v=geo.attributes.position;
    for(let i=0;i<v.count;i++)v.setZ(i,.1*Math.sin(v.getX(i)*.6+t*1.4)+.08*Math.sin(v.getY(i)*.8+t));
    v.needsUpdate=true;
    animasi.forEach(f=>f(t,dt));
    angin.value=t;injak.value.copy(pos);
    goyang.forEach(([o,f])=>{o.rotation.z=Math.sin(t*1.4+f)*.03;o.rotation.x=Math.sin(t*1.1+f)*.02});
    const sx=Math.sin(yaw),sz=Math.cos(yaw),h=Math.cos(tilt)*jarak;
    C.position.set(pos.x+sx*h,pos.y+Math.sin(tilt)*jarak,pos.z+sz*h);C.lookAt(pos.x-sx*3,pos.y+2,pos.z-sz*3);
    tembus.batas.value=C.position.distanceTo(pos)-2;R.getDrawingBufferSize(tembus.layar.value);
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
