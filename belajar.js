// Jalur belajar, progres, simulasi penuh TKA, dan record nilai.
const PENUH={soal:30,menit:75};   // per mata pelajaran, mengikuti TKA SD/SMP 2026
const MP=['Matematika','Bahasa Indonesia'];
const komps=(j,m)=>[...new Set(BANK[j][m].soal.map(q=>q.k))];
const P=()=>load('tka_progres',{});
const kunciP=(j,m,k)=>`${j}|${m}|${k}`;
function catat(j,m,k,ok){const p=P(),r=p[kunciP(j,m,k)]||{b:0,n:0};r.b+=ok?1:0;r.n++;p[kunciP(j,m,k)]=r;save('tka_progres',p)}
const kategori=s=>s>=75?'Baik':s>=50?'Memadai':'Kurang';
const batangP=v=>`<div class="bar"><i style="width:${v}%"></i></div>`;

const onCekAsli=onCek;
onCek=ok=>{catat(S.jenjang,S.mapel,X.q[X.i].k,ok);onCekAsli(ok)};

// ---------- Belajar ----------
function belajar(){const j=S.jenjang,m=S.mapel,p=P();
 view(`<button id="back">← Kembali</button><h1>📖 Belajar ${m}</h1><p class="mute">Tiap unit: baca materi, lalu latihan. Unit tuntas jika benar minimal 75%.</p>
 ${komps(j,m).map((k,i)=>{const t=(p[kunciP(j,m,k)]||{}).tuntas;return `<div class="card"><h2>${t?'✅':i+1+'.'} ${esc(k)}</h2><button class="p" data-u="${i}">${t?'Ulangi':'Mulai'}</button></div>`}).join('')}`);
 on('#back',dash);on('[data-u]',b=>unit(komps(j,m)[+b.dataset.u]));
}
function unit(k){const d=BANK[S.jenjang][S.mapel],materi=d.materi.filter(x=>x[0].startsWith(k));
 view(`<button id="back">← Kembali</button><h1>${esc(k)}</h1>${materi.map(([t,i,c])=>`<div class="card"><h2>📖 ${esc(t)}</h2><p>${esc(i)}</p><p class="text"><b>Contoh:</b> ${esc(c)}</p></div>`).join('')}
 ${TIPS[k]?`<div class="card"><b>Cara cepat:</b> ${esc(TIPS[k])}</div>`:''}<button class="p" id="mulai">✏️ Lanjut latihan</button>`);
 on('#back',belajar);on('#mulai',()=>{X={latihan:true,unit:k,q:kocok(d.soal.filter(q=>q.k===k)).slice(0,8),i:0,ans:{},cek:{}};soal()});
}
const tombolAsli=tombolAkhir,ikatAsli=ikatAkhir;
tombolAkhir=()=>X.unit&&X.cek[X.i]&&X.i===X.q.length-1?'<p><button class="p" id="unitSelesai">🏁 Lihat hasil unit</button></p>':tombolAsli();
ikatAkhir=()=>{ikatAsli();on('#unitSelesai',()=>{const k=X.unit,n=X.q.length,b=X.q.filter((q,i)=>benar(q,X.ans[i])).length,lulus=b/n>=.75;
 if(lulus){const p=P(),key=kunciP(S.jenjang,S.mapel,k);p[key]={...(p[key]||{b:0,n:0}),tuntas:true};save('tka_progres',p);konfeti()}
 X=null;view(`<div class="card hero" style="text-align:center"><div class="maskot">🦉</div><h1>${lulus?'Unit tuntas!':'Sedikit lagi!'}</h1><p>${b} dari ${n} benar</p></div><button class="p" id="lagi">Kembali ke daftar unit</button>`);on('#lagi',belajar)})};

// ---------- Progres ----------
function progres(){const j=S.jenjang,p=P(),g=G();
 view(`<button id="back">← Kembali</button><h1>📈 Progres ${j}</h1><div class="card">⭐ ${g.xp} XP · 🔥 ${g.runtun} hari · ${gelar(g.xp)}</div>
 ${MP.map(m=>{const ks=komps(j,m),t=ks.filter(k=>(p[kunciP(j,m,k)]||{}).tuntas).length;return `<div class="card"><h2>${m}</h2><p>Unit tuntas: <b>${t}/${ks.length}</b></p>${batangP(t/ks.length*100)}
 ${ks.map(k=>{const r=p[kunciP(j,m,k)]||{b:0,n:0},v=r.n?Math.round(r.b/r.n*100):0;return `<p>${esc(k)}: <b>${r.n?v+'% benar':'belum dicoba'}</b> <span class="mute">${r.n?`(${r.b}/${r.n})`:''}</span></p>${batangP(v)}`}).join('')}</div>`}).join('')}`);
 on('#back',dash);
}

// ---------- Simulasi penuh ----------
function penuh(){const j=S.jenjang,nama=load('tka_nama','');
 view(`<button id="back">← Kembali</button><h1>🎯 Simulasi Full TKA ${j}</h1><div class="card"><p>Dua sesi berurutan:</p>${MP.map((m,i)=>`<p><b>Sesi ${i+1}: ${m}</b><br>${PENUH.soal} soal · ${PENUH.menit} menit</p>`).join('')}
 <p><label>Nama peserta<br><input id="nama" maxlength="40" value="${esc(nama)}"></label></p><button class="p" id="mulai">Mulai sesi 1</button></div>`);
 on('#back',dash);on('#mulai',()=>{const n=document.getElementById('nama').value.trim();if(!n)return alert('Isi nama peserta dulu.');
  if(load('tka_simulasi',null)&&!confirm('Simulasi yang belum selesai akan dihapus. Mulai baru?'))return;
  save('tka_nama',n);sesi({nama:n,ke:0,hasil:[]},j)});
}
function sesi(full,j){const m=MP[full.ke];S.mapel=m;
 const q=kocok(BANK[j][m].soal).slice(0,PENUH.soal);
 // lengkapi dengan variasi angka bila bank Matematika belum cukup
 for(let i=0;m==='Matematika'&&q.length<PENUH.soal;i++){const v=GEN[j][i%GEN[j].length]();if(!q.some(x=>x.q===v.q))q.push(v)}
 X={j,m,full,q,i:0,ans:{},flag:{},end:Date.now()+PENUH.menit*60000};save('tka_simulasi',X);jalankan();}
const selesaiAsli=selesai;
selesai=function(){const x=X;x.q=daftar();x.q.forEach((q,i)=>catat(x.j,x.m,q.k,benar(q,x.ans[i])));
 if(!x.full)return selesaiAsli();
 stop();const b=x.q.filter((q,i)=>benar(q,x.ans[i])).length;
 x.full.hasil.push({m:x.m,b,n:x.q.length,skor:Math.round(b/x.q.length*100),q:x.q,ans:x.ans});X=null;
 if(x.full.ke===0){x.full.ke=1;save('tka_simulasi',null);save('tka_jeda',{j:x.j,full:x.full});return jeda()}
 const h=x.full.hasil,rata=Math.round((h[0].skor+h[1].skor)/2),R=load('tka_record',[]);
 R.unshift({nama:x.full.nama,j:x.j,tgl:new Date().toLocaleDateString('id-ID'),mtk:h[0].skor,bi:h[1].skor,rata});
 save('tka_record',R.slice(0,100));save('tka_simulasi',null);save('tka_jeda',null);
 view(`<div class="card hero" style="text-align:center"><h1>Hasil Simulasi Full</h1><p>${esc(x.full.nama)}</p><p class="score">${rata}</p><p>${kategori(rata)} (rata-rata latihan)</p></div>
 ${h.map((r,i)=>`<div class="card"><h2>${r.m}: ${r.skor}</h2><p>${r.b}/${r.n} benar · ${kategori(r.skor)}</p><button data-b="${i}">Lihat pembahasan</button><div id="b${i}"></div></div>`).join('')}
 <p class="mute">Bukan skor resmi TKA.</p><button class="p" id="rec">🏅 Record nilai</button> <button id="back">Beranda</button>`);
 on('#back',dash);on('#rec',record);
 on('[data-b]',t=>{const r=h[+t.dataset.b];document.getElementById('b'+t.dataset.b).innerHTML=r.q.map((q,n)=>`<div class="card"><p class="mute">Soal ${n+1}</p>${isiSoal(q)}${form(q,r.ans[n],t.dataset.b+'_'+n,true)}${bahas(q,r.ans[n])}</div>`).join('');t.disabled=true});
};
function jeda(){const d=load('tka_jeda',null);
 view(`<div class="card hero" style="text-align:center"><div class="maskot">🦉</div><h1>Sesi 1 selesai!</h1><p>Istirahat dulu, minum air, lalu lanjutkan.</p></div><button class="p" id="lanjut2">Mulai sesi 2: ${MP[1]}</button> <button id="back">Nanti</button>`);
 on('#back',dash);on('#lanjut2',()=>{save('tka_jeda',null);sesi(d.full,d.j)});
}

// ---------- Record nilai ----------
function record(){const R=load('tka_record',[]),g=R.filter(r=>r.j===S.jenjang).slice(0,10).reverse();
 const grafik=g.length?`<svg class="gbr" viewBox="0 0 320 130" role="img" aria-label="Grafik rata-rata nilai">${g.map((r,i)=>`<rect x="${8+i*31}" y="${105-r.rata}" width="22" height="${r.rata}" rx="3" fill="#6c5ce7"/><text x="${19+i*31}" y="122" font-size="11" text-anchor="middle" fill="currentColor">${r.rata}</text>`).join('')}</svg>`:'';
 view(`<button id="back">← Kembali</button><h1>🏅 Record Nilai TKA</h1>
 ${R.length?`<div class="card"><b>${S.jenjang}: 10 simulasi terakhir</b>${grafik||'<p class="mute">Belum ada.</p>'}</div>
 <div class="card" style="overflow-x:auto"><table class="tb"><tr><th>Tanggal</th><th>Nama</th><th>Jenjang</th><th>MTK</th><th>B. Indo</th><th>Rata</th></tr>${R.map(r=>`<tr><td>${esc(r.tgl)}</td><td>${esc(r.nama)}</td><td>${r.j}</td><td>${r.mtk}</td><td>${r.bi}</td><td><b>${r.rata}</b></td></tr>`).join('')}</table></div>
 <div class="row"><button class="p" id="csv">⬇️ Unduh CSV</button><button id="cetak">🖨️ Cetak</button><button id="hapus">Hapus semua</button></div>`
 :'<div class="card">Belum ada record. Selesaikan Simulasi Full TKA dulu.</div>'}
 <p class="mute">Record tersimpan di perangkat ini saja. Unduh CSV sebagai cadangan.</p>`);
 on('#back',dash);on('#cetak',()=>window.print());
 on('#hapus',()=>{if(confirm('Hapus semua record nilai?')){save('tka_record',[]);record()}});
 on('#csv',()=>{const sel=v=>{let s=String(v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
  const isi=[['Tanggal','Nama','Jenjang','Matematika','Bahasa Indonesia','Rata-rata'],...R.map(r=>[r.tgl,r.nama,r.j,r.mtk,r.bi,r.rata])].map(b=>b.map(sel).join(',')).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+isi],{type:'text/csv'}));a.download='record-nilai-tka.csv';a.click();});
}

// ---------- Beranda ----------
dash=function(){stop();X=null;const j=S.jenjang,sim=load('tka_simulasi',null),jd=load('tka_jeda',null),h=load('tka_riwayat',[]).filter(r=>r.j===j);
 view(`<div class="row sp"><h1>Jenjang ${j}</h1><button id="ganti">Ganti jenjang</button></div>${panel()}
 ${sim&&sim.j===j?`<div class="card"><b>Simulasi ${esc(sim.m)} belum selesai.</b><p><button class="p" id="lanjut">Lanjutkan</button></p></div>`:''}
 ${jd&&jd.j===j?'<div class="card"><b>Sesi 2 simulasi full belum dikerjakan.</b><p><button class="p" id="sesi2">Lanjutkan</button></p></div>':''}
 <div class="card"><button class="p" data-g="penuh">🎯 Simulasi Full TKA</button> <button data-g="progres">📈 Progres</button> <button data-g="record">🏅 Record nilai</button></div>
 ${MP.map((m,n)=>`<div class="card mapel${n}"><h2>${['🔢','📚'][n]} ${m}</h2><div class="row">
 ${[['belajar','📖 Belajar'],['level','🗺️ Petualangan'],['latihan','Latihan'],...(n?[]:[['variasi','Variasi soal']]),['materi','Rumus & materi'],['sim','Simulasi singkat']].map(([a,t])=>`<button ${a==='belajar'?'class="p"':''} data-a="${a}" data-m="${m}">${t}</button>`).join('')}</div></div>`).join('')}
 ${h.length?`<div class="card"><h2>Simulasi singkat terakhir</h2>${h.slice(0,5).map(r=>`<div>${esc(r.tgl)} · ${esc(r.m)} · <b>${r.skor}</b></div>`).join('')}</div>`:''}`);
 on('#ganti',home);on('#suara',()=>{const g=G();g.suara=!g.suara;simpanG(g);dash()});
 on('#lanjut',()=>{X=sim;S.mapel=X.m;jalankan()});on('#sesi2',jeda);
 on('[data-g]',b=>({penuh,progres,record})[b.dataset.g]());
 on('[data-a]',b=>{S.mapel=b.dataset.m;({belajar,level,materi,variasi,latihan:pilihLatihan,sim:mulaiSim})[b.dataset.a]()});
};
S.jenjang&&BANK[S.jenjang]?dash():home();
