// MANCING AJA: login, server, dan teman (Firebase)
(()=>{
const lobi=$('#lobi'),tampil=b=>{lobi.hidden=!b;$(b?'#tutupl':'#main').focus()};
$('#main').onclick=()=>tampil(true);
$('#tutupl').onclick=()=>tampil(false);
const tombolJk=document.querySelectorAll('[data-jk]');
const tandaiJk=()=>tombolJk.forEach(b=>b.setAttribute('aria-pressed',b.dataset.jk===(atur.jk||'l')));
tombolJk.forEach(b=>b.onclick=()=>{atur.jk=b.dataset.jk;simpan();tandaiJk()});
tandaiJk();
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
// server umum bercabang: toba, toba2, ... toba5
const UMUM=/^(toba|ampat|bunaken|musi)([2-5]?)$/;
const cabang=k=>[k,k+2,k+3,k+4,k+5];
const judulUmum=u=>`${SERVER[u[1]]} #${u[2]||1}`;
const aman=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const gagal=e=>{console.warn(e);toast('Gagal. Cek Rules database atau koneksi.')};
let uid,nama,srv='',isiServer={},teman={},status={},pantau=[],pantauTeman={};
const dengar=(jalur,fn,err=gagal)=>{const r=db.ref(jalur),f=r.on('value',s=>fn(s.val()),err);return()=>r.off('value',f)};

$('#google').onclick=()=>auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e=>{
  const p={'auth/unauthorized-domain':'Tambahkan domain web ini di Authorized domains','auth/operation-not-allowed':'Aktifkan Google di Sign-in method'};
  if(e.code!=='auth/popup-closed-by-user')toast(p[e.code]||'Login gagal: '+e.code);
});
$('#keluar').onclick=async()=>{try{await pindah('');await db.ref('status/'+uid).remove()}catch(e){}auth.signOut()};

const acakKode=()=>{const h='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return Array.from({length:6},()=>h[Math.random()*h.length|0]).join('')};
async function buatKode(){
  for(let i=0;;i++){
    const k=acakKode();
    try{await db.ref('kode/'+k).set(uid);return k}catch(e){if(i>3)throw e}
  }
}
let ruangku=null,pantauRuang=null;
function pasangRuang(r){
  ruangku=r;
  if(pantauRuang)pantauRuang();
  pantauRuang=r?dengar('servers/'+r.kode,v=>{isiServer[r.kode]=v;gambarServer()},()=>{}):null;
  gambarServer();
}
auth.onAuthStateChanged(async u=>{
  [...pantau,...Object.values(pantauTeman)].forEach(f=>f());
  pantau=[];pantauTeman={};teman={};status={};srv='';
  if(pantauRuang)pantauRuang();pantauRuang=null;ruangku=null;
  $('#masuk').hidden=!!u;$('#isi').hidden=!u;
  tombolAdmin.hidden=panelAdmin.hidden=true;acara={};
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
      ...Object.keys(SERVER).flatMap(cabang).map(id=>dengar('servers/'+id,v=>{isiServer[id]=v;gambarServer()})),
      dengar('permintaan/'+uid,gambarMinta),
      dengar('teman/'+uid,aturTeman)];
    pantau.push(...pantauAdmin());
    const r=p.ruang&&(await db.ref('ruang/'+p.ruang).once('value')).val();
    pasangRuang(r?{kode:p.ruang,nama:r.nama,peta:r.peta}:null);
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
async function masukServer(id){
  try{
    const u=UMUM.exec(id);
    let peta=u&&u[1],judul=u&&judulUmum(u);
    if(!u){
      const r=(await db.ref('ruang/'+id).once('value')).val();
      if(!r||!SERVER[r.peta])return toast('Server tidak ditemukan');
      peta=r.peta;judul=`${r.nama} · kode ${id}`;
    }
    const ada=Object.keys((await db.ref('servers/'+id).once('value')).val()||{});
    if(!ada.includes(uid)&&ada.length>=MAKS)return toast('Server penuh');
    await pindah(id);
    lobi.hidden=true;
    window.diServer={id,peta};
    bukaMap(id,{db,uid,nama,peta,judul,keluar:()=>{window.diServer=null;lobi.hidden=false;pindah('').catch(gagal)}});
  }catch(e){gagal(e)}
}
function gambarServer(){
  const jml=id=>Object.keys(isiServer[id]||{}).length;
  $('#server').innerHTML=Object.entries(SERVER).map(([k,n])=>{
    const id=cabang(k).find(c=>jml(c)<MAKS);
    return `<div class="brs"><span>${id?`${judulUmum(UMUM.exec(id))} (${jml(id)}/${MAKS})`:`${n} (penuh)`}</span><button data-s="${id||k}">Masuk</button></div>`;
  }).join('');
  const r=ruangku;
  $('#ruangku').innerHTML=r?`<div class="brs"><span>${aman(r.nama)} (${jml(r.kode)}/${MAKS})<br><small>${SERVER[r.peta]} · Kode: <b>${aman(r.kode)}</b></small></span><button data-s="${aman(r.kode)}">Masuk</button><button data-hapus="1">Hapus</button></div>`:'';
  gambarTeman();
}
$('#petaruang').innerHTML=Object.entries(SERVER).map(([id,n])=>`<option value="${id}">${n}</option>`).join('');
$('#server').onclick=e=>{const b=e.target.closest('[data-s]');if(b)masukServer(b.dataset.s)};
$('#ruangku').onclick=async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.s)return masukServer(b.dataset.s);
  try{await db.ref('ruang/'+ruangku.kode).remove();await db.ref(`users/${uid}/ruang`).remove();pasangRuang(null);toast('Server dihapus')}catch(err){gagal(err)}
};
// satu server per akun: membuat lagi akan mengganti yang lama (kodenya tetap)
$('#buat').onclick=async()=>{
  const n=($('#namaruang').value.trim()||`Server ${nama}`).slice(0,20),peta=$('#petaruang').value;
  try{
    const lama=ruangku&&ruangku.kode;
    let kode;
    for(let i=0;;i++){
      kode=lama||acakKode();
      try{await db.ref('ruang/'+kode).set({pemilik:uid,nama:n,peta});break}catch(e){if(lama||i>3)throw e}
    }
    await db.ref(`users/${uid}/ruang`).set(kode);
    pasangRuang({kode,nama:n,peta});
    $('#namaruang').value='';toast('Server siap. Kirim kodenya ke teman');
  }catch(e){gagal(e)}
};
$('#gabung').onclick=()=>{
  const k=$('#koderuang').value.trim().toUpperCase();
  if(!/^[A-Z0-9]{6}$/.test(k))return toast('Kode server harus 6 huruf atau angka');
  masukServer(k);
};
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
    const s=status[id],u=s&&s.server&&UMUM.exec(s.server),di=s&&s.server&&(u?judulUmum(u):'Server pribadi');
    return `<div class="brs"><span>${s?'🟢':'⚪'} ${aman(s?s.nama:n)}<br><small>${di||(s?'Di lobi':'Offline')}</small></span>${di&&s.server!==srv?`<button data-s="${aman(s.server)}">Gabung</button>`:''}<button data-h="${aman(id)}">Hapus</button></div>`;
  }).join('')||'<p>Belum ada teman. Kirim kode kamu ke teman.</p>';
}
$('#teman').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {s,h}=b.dataset;
  if(s)return masukServer(s);
  db.ref().update({[`teman/${uid}/${h}`]:null,[`teman/${h}/${uid}`]:null}).catch(gagal);
};

// ---------- admin, event luck, pengumuman ----------
let acara={},selisih=0;
const kini=()=>Date.now()+selisih;
const cocok=(t,d)=>t==='all'||!!d&&(t==='map:'+d.peta||t==='srv:'+d.id);
window.luckServer=()=>Object.values(acara).reduce((m,e)=>e.selesai>kini()&&cocok(e.target,window.diServer)?Math.max(m,e.x):m,1);
const namaTarget=t=>t==='all'?'Semua map':t.startsWith('map:')?`Map ${SERVER[t.slice(4)]}`:`Server ${UMUM.exec(t.slice(4))?judulUmum(UMUM.exec(t.slice(4))):t.slice(4)}`;
const gaya=document.createElement('style');
gaya.textContent=`#tombolAdmin{position:fixed;left:12px;top:52px;z-index:7;font-size:14px;padding:4px 12px;border-width:3px;background:linear-gradient(#ffe638,#ff9a00)}
#tombolAdmin[hidden],#admin[hidden],#hudLuck[hidden],#siaran[hidden]{display:none}
#admin{position:fixed;inset:0;z-index:7;display:grid;place-items:center;background:#04153acc}
#admin .kartu{font-size:15px;gap:8px}
#admin select,#admin input{font:inherit;width:60%;padding:4px 8px;border:3px solid #0a1538;border-radius:10px;user-select:text;-webkit-user-select:text}
#admin button{font-size:15px;padding:4px 16px}
#hudLuck,#siaran{position:fixed;left:50%;translate:-50%;z-index:7;pointer-events:none;color:#fff;border:3px solid #0a1538;border-radius:30px;text-align:center;text-shadow:0 2px 0 #0a1538}
#hudLuck{top:6px;padding:3px 16px;font-size:16px;white-space:nowrap;background:linear-gradient(#45d16f,#14803e)}
#siaran{top:112px;width:max-content;max-width:86vw;padding:10px 22px;font-size:20px;background:linear-gradient(#ff8fc0,#c92a7c)}`;
document.head.append(gaya);
const buat=(tag,id,isi)=>{const e=document.createElement(tag);e.id=id;e.innerHTML=isi||'';e.hidden=true;document.body.append(e);return e};
const hud=buat('div','hudLuck'),siaran=buat('div','siaran'),tombolAdmin=buat('button','tombolAdmin','👑 Admin');
const panelAdmin=buat('div','admin',`<div class="kartu"><h2>Admin</h2>
<label>Luck<select id="ax">${[2,4,6,8,12].map(x=>`<option value="${x}">x${x}</option>`).join('')}</select></label>
<label>Untuk<select id="at"></select></label>
<label>Kode server<input id="ak" maxlength="6" placeholder="kalau pilih pakai kode"></label>
<label>Lama (menit)<input id="am" type="number" min="1" max="1440" value="15"></label>
<button id="amulai">Mulai event luck</button><div id="adaftar"></div>
<label>Pengumuman<input id="ap" maxlength="120" placeholder="Tulis pesan"></label>
<button id="akirim">Kirim ke semua pemain</button><button id="atutup">Tutup</button></div>`);
const isiAcara=()=>{
  $('#adaftar').innerHTML=Object.entries(acara).filter(([,e])=>e.selesai>kini()).map(([k,e])=>`<div class="baris"><span>x${+e.x} · ${aman(namaTarget(e.target))} · ${Math.ceil((e.selesai-kini())/60000)} mnt</span><button data-stop="${aman(k)}">Stop</button></div>`).join('')||'<div>Belum ada event aktif.</div>';
};
tombolAdmin.onclick=()=>{
  const d=window.diServer,ada=Object.keys(isiServer).filter(id=>UMUM.exec(id)&&isiServer[id]);
  $('#at').innerHTML=[['all','Semua map'],...Object.entries(SERVER).map(([k,n])=>['map:'+k,'Map '+n]),
    ...(d?[['srv:'+d.id,'Server ini']]:[]),...ada.map(id=>['srv:'+id,`${judulUmum(UMUM.exec(id))} (${Object.keys(isiServer[id]).length} orang)`]),['kode','Satu server pakai kode']]
    .map(([v,n])=>`<option value="${aman(v)}">${aman(n)}</option>`).join('');
  panelAdmin.hidden=false;isiAcara();
  Object.entries(acara).forEach(([k,e])=>{if(e.selesai<=kini())db.ref('event/'+k).remove().catch(()=>{})});
};
$('#atutup').onclick=()=>panelAdmin.hidden=true;
$('#amulai').onclick=async()=>{
  let target=$('#at').value;
  if(target==='kode'){
    const k=$('#ak').value.trim();
    if(!k)return toast('Isi kode servernya');
    target='srv:'+(UMUM.exec(k.toLowerCase())?k.toLowerCase():k.toUpperCase());
  }
  const menit=Math.min(1440,Math.max(1,Math.round(+$('#am').value)||0));
  try{await db.ref('event').push({x:+$('#ax').value,target,mulai:firebase.database.ServerValue.TIMESTAMP,selesai:kini()+menit*60000});toast('Event dimulai')}catch(e){gagal(e)}
};
$('#adaftar').onclick=e=>{const b=e.target.closest('[data-stop]');if(b)db.ref('event/'+b.dataset.stop).remove().catch(gagal)};
$('#akirim').onclick=async()=>{
  const teks=$('#ap').value.trim().slice(0,120);if(!teks)return;
  try{await db.ref('pengumuman').set({teks,t:firebase.database.ServerValue.TIMESTAMP});$('#ap').value='';toast('Pengumuman terkirim')}catch(e){gagal(e)}
};
let lamaSiaran;const sudah=new Set();
function umumkan(teks){siaran.textContent='📢 '+teks;siaran.hidden=false;clearTimeout(lamaSiaran);lamaSiaran=setTimeout(()=>siaran.hidden=true,9000)}
setInterval(()=>{
  const x=window.luckServer(),sisa=Math.max(0,...Object.values(acara).filter(e=>e.x===x&&cocok(e.target,window.diServer)).map(e=>e.selesai-kini()));
  hud.hidden=x<2||sisa<=0;
  hud.textContent=`🍀 Server Luck x${x} · ${Math.floor(sisa/60000)}:${String(Math.floor(sisa/1000)%60).padStart(2,'0')}`;
},500);
function pantauAdmin(){
  db.ref('admin/'+uid).once('value').then(v=>tombolAdmin.hidden=v.val()!==true).catch(()=>{});
  const diam=()=>{};
  return[
    dengar('.info/serverTimeOffset',v=>selisih=v||0,diam),
    dengar('event',v=>{
      acara=v||{};
      Object.entries(acara).forEach(([k,e])=>{if(!sudah.has(k)){sudah.add(k);if(e.selesai>kini())umumkan(`Server Luck x${+e.x} dimulai! ${namaTarget(e.target)}`)}});
      if(!panelAdmin.hidden)isiAcara();
    },diam),
    dengar('pengumuman',v=>{if(v&&kini()-v.t<60000)umumkan(v.teks)},diam)];
}
})();
