// MANCING AJA: lempar, tunggu, tarik, hasil
// peluang (%) dari Leviathan sampai Missed
const PELUANG=[.001,.005,.01,.05,.2,.8,2,6,12,18,22,20,10,5,3,.9339];
(()=>{
const css=document.createElement('style');
css.textContent=`#peta .pesan{position:fixed;left:50%;top:20%;translate:-50%;font-size:28px;white-space:nowrap;pointer-events:none}
#peta .bar{position:fixed;left:50%;translate:-50%;bottom:34px;width:min(40vw,320px);height:28px;border:3px solid #0a1538;border-radius:20px;background:#0a153899;overflow:hidden}
#peta .bar i{display:block;height:100%;background:linear-gradient(#ffe638,#ff9a00)}
#peta .hasil{position:fixed;inset:0;display:grid;place-items:center;background:#04153a99}
#peta .bar[hidden],#peta .hasil[hidden]{display:none}
#peta .hasil .kartu{width:min(80vw,380px);align-items:center;text-align:center;gap:1vh}
#peta .hasil svg{width:100%;height:32vh}`;
document.head.append(css);
const acakTingkat=()=>{let r=Math.random()*PELUANG.reduce((a,b)=>a+b),i=0;while(i<15&&(r-=PELUANG[i])>=0)i++;return i};

window.pasangPancing=({T,S,el,pemain,aksi})=>{
  el.insertAdjacentHTML('beforeend','<div class="pesan" aria-live="polite"></div><div class="bar" hidden><i></i></div><div class="hasil" hidden><div class="kartu"></div></div>');
  const cari=q=>el.querySelector(q),pesan=cari('.pesan'),bar=cari('.bar'),hasil=cari('.hasil');
  const pelampung=new T.Group();
  [[0xe8281e,0],[0xffffff,Math.PI/2]].forEach(([c,a])=>pelampung.add(new T.Mesh(new T.SphereGeometry(.24,16,8,0,Math.PI*2,a,Math.PI/2),new T.MeshBasicMaterial({color:c}))));
  const geo=new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),senar=new T.Line(geo,new T.LineBasicMaterial({color:0xffffff}));
  senar.frustumCulled=false;
  const riak=new T.Mesh(new T.RingGeometry(.5,.62,24),new T.MeshBasicMaterial({color:0xffffff,transparent:true,side:T.DoubleSide}));
  riak.rotation.x=-Math.PI/2;
  [pelampung,senar,riak].forEach(o=>{o.visible=false;S.add(o)});
  const tujuan=new T.Vector3(),ujung=new T.Vector3();
  let fase=0,w=0,batas=0,isi=0; // 0 diam, 1 lempar, 2 tunggu, 3 disambar, 4 tarik, 5 hasil
  const ganti=(f,teks='',label='Mancing')=>{fase=f;w=0;pesan.textContent=teks;aksi.textContent=label;bar.hidden=f!==4};
  const selesai=teks=>{ganti(0,teks);pelampung.visible=senar.visible=riak.visible=false};

  function dapat(){
    const n=acakTingkat(),i=Math.random()*10|0,nm=NAMA[n][i],t=TINGKAT[n];
    let d={};try{d=JSON.parse(localStorage.getItem('mancing-aja-koleksi'))||{}}catch(e){}
    const baru=!d[nm];d[nm]=(d[nm]||0)+1;
    try{localStorage.setItem('mancing-aja-koleksi',JSON.stringify(d))}catch(e){toast('Koleksi tidak bisa disimpan di browser ini')}
    selesai('');fase=5;
    const k=hasil.firstChild;k.style.background=`linear-gradient(${t[2]},${t[3]})`;
    k.innerHTML=`<h2>${n===15?'Yah, lepas!':n===14?'Dilepas lagi':baru?'Ikan baru!':'Dapat!'}</h2>${ikanKe(t,i)}<div>${nm}</div><small>${n+1}. ${t[0]} · peluang ${String(PELUANG[n]).replace('.',',')}%</small><button>Lanjut</button>`;
    hasil.hidden=false;
    k.querySelector('button').onclick=()=>{hasil.hidden=true;fase=0};
    suaraAir();
  }

  return{
    get sibuk(){return fase>0},
    get hasil(){return fase===5},
    tekan(arah){
      if(fase===0){
        if(!arah)return;
        const[a,b]=arah;pemain.rotation.y=Math.atan2(a,b);
        tujuan.set(pemain.position.x+a*6,.12,pemain.position.z+b*6);
        pelampung.visible=senar.visible=true;ganti(1,'','Batal');
      }else if(fase<3)selesai('');
      else if(fase===3){isi=.35;ganti(4,'Ketuk terus!','TARIK!')}
      else if(fase===4)isi+=.1;
    },
    update(t,dt){
      w+=dt;
      if(fase===0){if(w>2)pesan.textContent='';return}
      if(fase===5)return;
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
