// MANCING AJA: login, server, dan teman (Firebase)
(()=>{
const lobi=$('#lobi'),tampil=b=>{lobi.hidden=!b;$(b?'#tutupl':'#main').focus()};
$('#main').onclick=()=>tampil(true);
$('#tutupl').onclick=()=>tampil(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lobi.hidden)tampil(false)});
if(!window.firebase||!firebase.auth||!firebase.database){$('#google').onclick=()=>toast('Tidak bisa terhubung. Cek internet, lalu muat ulang.');return}

firebase.initializeApp({
  apiKey:"AIzaSyD32SWe1k_3JxOocBvRPk1hdRAYyzma6Q8",
  authDomain:"mancing-aja.firebaseapp.com",
  databaseURL:"https://mancing-aja-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId:"mancing-aja",
  appId:"1:394913413040:web:3b8e4570ff7f9031a7c875"
});
const auth=firebase.auth(),db=firebase.database();
const SERVER={toba:'Danau Toba',ampat:'Raja Ampat',bunaken:'Bunaken',musi:'Sungai Musi'},MAKS=20;
const aman=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const gagal=e=>{console.warn(e);toast('Gagal. Cek Rules database atau koneksi.')};
let uid,nama,srv='',isiServer={},teman={},status={},pantau=[],pantauTeman={};
const dengar=(jalur,fn,err=gagal)=>{const r=db.ref(jalur),f=r.on('value',s=>fn(s.val()),err);return()=>r.off('value',f)};

$('#google').onclick=()=>auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e=>{
  const p={'auth/unauthorized-domain':'Tambahkan domain web ini di Authorized domains','auth/operation-not-allowed':'Aktifkan Google di Sign-in method'};
  if(e.code!=='auth/popup-closed-by-user')toast(p[e.code]||'Login gagal: '+e.code);
});
$('#keluar').onclick=async()=>{try{await pindah('');await db.ref('status/'+uid).remove()}catch(e){}auth.signOut()};

async function buatKode(){
  const h='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for(let i=0;;i++){
    const k=Array.from({length:6},()=>h[Math.random()*h.length|0]).join('');
    try{await db.ref('kode/'+k).set(uid);return k}catch(e){if(i>3)throw e}
  }
}
auth.onAuthStateChanged(async u=>{
  [...pantau,...Object.values(pantauTeman)].forEach(f=>f());
  pantau=[];pantauTeman={};teman={};status={};srv='';
  $('#masuk').hidden=!!u;$('#isi').hidden=!u;
  if(!u)return;
  uid=u.uid;
  try{
    const p=(await db.ref('users/'+uid).once('value')).val()||{};
    p.nama=p.nama||(u.displayName||'Pemancing').split(' ')[0].slice(0,16);
    p.kode=p.kode||await buatKode();
    await db.ref('users/'+uid).set(p);
    nama=p.nama;$('#nick').value=nama;$('#kodeku').textContent=p.kode;
    pantau=[
      dengar('.info/connected',ok=>ok&&hadir()),
      dengar('servers',v=>{isiServer=v||{};gambarServer()}),
      dengar('permintaan/'+uid,gambarMinta),
      dengar('teman/'+uid,aturTeman)];
  }catch(e){gagal(e)}
});

// kehadiran dan server
function hadir(){
  const s=db.ref('status/'+uid);s.onDisconnect().remove();s.set({nama,server:srv}).catch(gagal);
  if(srv){const r=db.ref(`servers/${srv}/${uid}`);r.onDisconnect().remove();r.set(nama).catch(gagal)}
}
async function pindah(baru){
  if(srv){const r=db.ref(`servers/${srv}/${uid}`);await r.onDisconnect().cancel();await r.remove()}
  srv=baru;hadir();gambarServer();
}
function masukServer(id){
  if(id!==srv&&Object.keys(isiServer[id]||{}).length>=MAKS)return toast('Server penuh');
  pindah(id===srv?'':id).then(()=>{
    if(!srv)return;
    lobi.hidden=true;
    bukaMap(srv,{db,uid,nama,keluar:()=>{lobi.hidden=false;pindah('').catch(gagal)}});
  }).catch(gagal);
}
function gambarServer(){
  $('#server').innerHTML=Object.entries(SERVER).map(([id,n])=>{
    const o=Object.values(isiServer[id]||{});
    return `<div class="brs"><span>${n} (${o.length}/${MAKS})${id===srv?`<br><small>${o.map(aman).join(', ')}</small>`:''}</span><button data-s="${id}">${id===srv?'Keluar':'Masuk'}</button></div>`;
  }).join('');
  gambarTeman();
}
$('#server').onclick=e=>{const b=e.target.closest('[data-s]');if(b)masukServer(b.dataset.s)};
$('#gantinick').onclick=()=>{
  const n=$('#nick').value.trim().slice(0,16);if(!n)return;
  nama=n;db.ref(`users/${uid}/nama`).set(n).catch(gagal);hadir();toast('Nama disimpan');
};

// teman
$('#tambah').onclick=async()=>{
  const k=$('#kodet').value.trim().toUpperCase();
  if(!/^[A-Z0-9]{6}$/.test(k))return toast('Kode teman harus 6 huruf atau angka');
  try{
    const t=(await db.ref('kode/'+k).once('value')).val();
    if(!t||t===uid)return toast('Kode tidak ditemukan');
    if(teman[t])return toast('Sudah berteman');
    await db.ref(`permintaan/${t}/${uid}`).set(nama);
    $('#kodet').value='';toast('Permintaan terkirim');
  }catch(e){gagal(e)}
};
function gambarMinta(v){
  $('#minta').innerHTML=Object.entries(v||{}).map(([id,n])=>`<div class="brs"><span>${aman(n)} ingin berteman</span><button data-ya="${aman(id)}" data-n="${aman(n)}">Terima</button><button data-no="${aman(id)}">Tolak</button></div>`).join('');
}
$('#minta').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {ya,no,n}=b.dataset;
  db.ref().update(ya?{[`teman/${uid}/${ya}`]:n,[`teman/${ya}/${uid}`]:nama,[`permintaan/${uid}/${ya}`]:null}:{[`permintaan/${uid}/${no}`]:null}).catch(gagal);
};
function aturTeman(v){
  teman=v||{};
  Object.keys(pantauTeman).forEach(id=>{if(!teman[id]){pantauTeman[id]();delete pantauTeman[id];delete status[id]}});
  Object.keys(teman).forEach(id=>{if(!pantauTeman[id])pantauTeman[id]=dengar('status/'+id,s=>{status[id]=s;gambarTeman()},()=>{})});
  gambarTeman();
}
function gambarTeman(){
  $('#teman').innerHTML=Object.entries(teman).map(([id,n])=>{
    const s=status[id],di=s&&SERVER[s.server];
    return `<div class="brs"><span>${s?'🟢':'⚪'} ${aman(s?s.nama:n)}<br><small>${di||(s?'Di lobi':'Offline')}</small></span>${di&&s.server!==srv?`<button data-s="${aman(s.server)}">Gabung</button>`:''}<button data-h="${aman(id)}">Hapus</button></div>`;
  }).join('')||'<p>Belum ada teman. Kirim kode kamu ke teman.</p>';
}
$('#teman').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {s,h}=b.dataset;
  if(s)return masukServer(s);
  db.ref().update({[`teman/${uid}/${h}`]:null,[`teman/${h}/${uid}`]:null}).catch(gagal);
};
})();
