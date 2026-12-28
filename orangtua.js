// Tes diagnosa, tugas harian 20 menit, rapor untuk orang tua, kartu rumus, dan pemasangan offline.
const hariIni=()=>new Date().toLocaleDateString('id-ID');
const nilaiK=(j,m,k)=>{const r=P()[kunciP(j,m,k)];return r&&r.n?Math.round(r.b/r.n*100):null};
const status=v=>v===null?['Belum dicoba','⚪','Belum ada data. Coba kerjakan latihannya.']
 :v>=75?['Sudah kuat','🟢','Pertahankan dengan mengulang sesekali.']
 :v>=50?['Perlu diasah','🟡','Baca kartu konsep, lalu latihan 2–3 kali minggu ini.']
 :['Perlu dibantu','🔴','Dampingi anak membaca contohnya, lalu kerjakan soal bersama.'];
const semuaK=j=>MP.flatMap(m=>komps(j,m).map(k=>({m,k,v:nilaiK(j,m,k)})));
// terlemah dulu; yang belum dicoba dianggap 60
const prioritas=j=>semuaK(j).sort((a,b)=>(a.v??60)-(b.v??60));

function diagnosa(){const j=S.jenjang,d=load('tka_diag',{});
 view(`<button id="back">← Kembali</button><h1>🩺 Tes Diagnosa</h1><p>Cari tahu materi yang sudah kuat dan yang perlu dibantu. Kerjakan sendiri, tidak apa-apa kalau ada yang belum bisa.</p>
 ${MP.map((m,i)=>`<div class="card"><h2>${m}</h2><p class="mute">${d[j+'|'+m]?'Terakhir: '+esc(d[j+'|'+m]):'Belum dikerjakan'} · ${PENUH.soal} soal · ${PENUH.menit} menit</p><button class="p" data-d="${i}">Mulai</button></div>`).join('')}`);
 on('#back',dash);on('[data-d]',b=>{if(load('tka_simulasi',null)&&!confirm('Simulasi yang belum selesai akan dihapus. Mulai?'))return;
  const m=MP[+b.dataset.d];S.mapel=m;const q=kocok(BANK[j][m].soal).slice(0,PENUH.soal);
  for(let i=0;m==='Matematika'&&q.length<PENUH.soal;i++){const v=GEN[j][i%GEN[j].length]();if(!q.some(x=>x.q===v.q))q.push(v)}
  X={j,m,diag:true,q,i:0,ans:{},flag:{},end:Date.now()+PENUH.menit*60000};save('tka_simulasi',X);jalankan()});
}
const selesaiLama=selesai;
selesai=function(){if(!X.diag)return selesaiLama();stop();const x=X;X=null;
 x.q.forEach((q,i)=>catat(x.j,x.m,q.k,benar(q,x.ans[i])));
 const d=load('tka_diag',{});d[x.j+'|'+x.m]=hariIni();save('tka_diag',d);save('tka_simulasi',null);rapor();};

function rapor(){const j=S.jenjang,d=load('tka_diag',{}),h=load('tka_harian',{});
 const hari=Object.keys(h).filter(k=>k.startsWith(j+'|')).length,p=prioritas(j),lemah=p.filter(x=>x.v!==null&&x.v<75).slice(0,3);
 const ringkas=`Ringkasan belajar TKA ${j} (${hariIni()})\n`+semuaK(j).map(x=>`${status(x.v)[1]} ${x.m} - ${x.k}: ${x.v===null?'belum dicoba':x.v+'%'}`).join('\n')
  +`\nTugas harian selesai: ${hari} hari`+(lemah.length?`\nPerlu dibantu dulu: ${lemah.map(x=>x.k).join(', ')}`:'');
 view(`<button id="back">← Kembali</button><h1>👨‍👩‍👧 Rapor untuk Orang Tua</h1>
 <div class="card"><b>${lemah.length?'Dahulukan: '+esc(lemah.map(x=>x.k).join(', ')):'Belum ada materi yang lemah dari data saat ini.'}</b><p class="mute">Diagnosa selesai: ${MP.filter(m=>d[j+'|'+m]).length}/2 · Tugas harian selesai: ${hari} hari</p></div>
 ${MP.map(m=>`<div class="card"><h2>${m}</h2>${komps(j,m).map(k=>{const v=nilaiK(j,m,k),[t,i,s]=status(v);return `<p>${i} <b>${esc(k)}</b>: ${t}${v===null?'':' ('+v+'%)'}<br><span class="mute">${s}</span></p>`}).join('')}</div>`).join('')}
 <div class="row"><button class="p" id="wa">Kirim lewat WhatsApp</button><button id="salin">Salin ringkasan</button><button id="cetak">🖨️ Cetak</button></div>`);
 on('#back',dash);on('#cetak',()=>window.print());
 on('#wa',()=>window.open('https://wa.me/?text='+encodeURIComponent(ringkas),'_blank','noopener'));
 on('#salin',()=>navigator.clipboard.writeText(ringkas).then(()=>alert('Ringkasan disalin.'),()=>alert('Tidak bisa menyalin di peramban ini.')));
}

function tugas(){const j=S.jenjang,[a,b]=prioritas(j);
 view(`<button id="back">← Kembali</button><h1>📅 Tugas hari ini</h1><p class="mute">Sekitar 20 menit.</p>
 ${[a,b].map((x,i)=>`<div class="card"><h2>${i+1}. ${esc(x.k)} <span class="mute">${x.m}</span></h2>${BANK[j][x.m].materi.filter(t=>t[0].startsWith(x.k)).map(t=>`<p>${esc(t[1])}</p><p class="text">${esc(t[2])}</p>`).join('')||`<p>${esc(TIPS[x.k]||'')}</p>`}</div>`).join('')}
 <button class="p" id="mulai">Sudah dibaca, mulai latihan</button>`);
 on('#back',dash);on('#mulai',()=>{const ambilQ=(x,n)=>kocok(BANK[j][x.m].soal.filter(q=>q.k===x.k)).slice(0,n).map(q=>({...q,mp:x.m}));
  X={latihan:true,harian:true,q:[...ambilQ(a,8),...ambilQ(b,4)],i:0,ans:{},cek:{}};S.mapel=a.m;soal()});
}
// soal campuran: catat ke mapel asal soalnya
const cekLama=onCek;onCek=ok=>{const q=X.q[X.i];if(q.mp)S.mapel=q.mp;cekLama(ok)};
const tombolLama=tombolAkhir,ikatLama=ikatAkhir;
tombolAkhir=()=>X.harian&&X.cek[X.i]&&X.i===X.q.length-1?'<p><button class="p" id="harianSelesai">✅ Selesaikan tugas</button></p>':tombolLama();
ikatAkhir=()=>{ikatLama();on('#harianSelesai',()=>{const h=load('tka_harian',{});h[S.jenjang+'|'+hariIni()]=true;save('tka_harian',h);konfeti();X=null;dash()})};

function kartu(){const j=S.jenjang;
 view(`<button id="back">← Kembali</button><h1>🃏 Kartu Rumus & Konsep ${j}</h1><button class="p" id="cetak">🖨️ Cetak</button>
 ${MP.map(m=>BANK[j][m].materi.map(([t,i,c])=>`<div class="card"><p class="mute">${m}</p><h2>${esc(t)}</h2><p>${esc(i)}</p><p class="text">${esc(c)}</p></div>`).join('')).join('')}
 <div class="card"><h2>Rumus cepat Matematika</h2><ul>${RUMUS[j].Matematika.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`);
 on('#back',dash);on('#cetak',()=>window.print());
}

const dashLama=dash;
dash=function(){dashLama();const j=S.jenjang,d=load('tka_diag',{}),sudah=load('tka_harian',{})[j+'|'+hariIni()];
 app.querySelector('.hero').insertAdjacentHTML('afterend',`<div class="card"><h2>${MP.every(m=>d[j+'|'+m])?(sudah?'✅ Tugas hari ini selesai':'📅 Tugas hari ini menunggu'):'👋 Mulai di sini: tes diagnosa'}</h2>
 <div class="row"><button class="p" id="o1">${MP.every(m=>d[j+'|'+m])?'Tugas 20 menit':'🩺 Tes diagnosa'}</button><button id="o2">👨‍👩‍👧 Rapor orang tua</button><button id="o3">🃏 Kartu rumus</button>${MP.every(m=>d[j+'|'+m])?'<button id="o4">🩺 Diagnosa ulang</button>':'<button id="o5">Tugas 20 menit</button>'}</div></div>`);
 on('#o1',MP.every(m=>d[j+'|'+m])?tugas:diagnosa);on('#o2',rapor);on('#o3',kartu);on('#o4',diagnosa);on('#o5',tugas);
};
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
S.jenjang&&BANK[S.jenjang]?dash():home();
