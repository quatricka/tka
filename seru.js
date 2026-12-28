// Mode Petualangan: level, nyawa, bintang, XP, harian beruntun, suara, konfeti.
const G=()=>load('tka_game',{xp:0,bintang:{},hari:'',runtun:0,suara:true});
const simpanG=g=>save('tka_game',g);
function bunyi(nada){if(!G().suara)return;try{const c=bunyi.c||(bunyi.c=new AudioContext());
 nada.forEach((f,i)=>{const o=c.createOscillator(),v=c.createGain();o.frequency.value=f;v.gain.value=.08;o.connect(v).connect(c.destination);o.start(c.currentTime+i*.12);o.stop(c.currentTime+i*.12+.11)})}catch{}}
function konfeti(){for(let i=0;i<28;i++){const e=document.createElement('i');e.className='kf';e.textContent=['🎉','⭐','🎈','✨'][i%4];
 e.style.left=Math.random()*100+'vw';e.style.animationDelay=Math.random()*.4+'s';document.body.append(e);setTimeout(()=>e.remove(),2200)}}
const gelar=x=>x>=1000?'🏆 Juara':x>=500?'🚀 Penjelajah':x>=200?'🧭 Petualang':'🌱 Pemula';
function panel(){const g=G();return `<div class="card hero"><div class="row sp"><div><div class="maskot">🦉</div><b>${gelar(g.xp)}</b></div>
 <div class="stat">⭐ ${g.xp} XP<br>🔥 ${g.runtun} hari<br><button id="suara">${g.suara?'🔊':'🔇'} Suara</button></div></div></div>`}
function level(){const j=S.jenjang,m=S.mapel,q=BANK[j][m].soal,g=G(),n=Math.ceil(q.length/5),kunci=i=>i>0&&!g.bintang[`${j}|${m}|${i-1}`];
 view(`<button id="back">← Kembali</button><h1>🗺️ Petualangan ${m}</h1><p class="mute">Jawab 5 soal per level. Kamu punya 3 nyawa.</p><div class="peta">${Array.from({length:n},(_,i)=>`<button data-l="${i}" class="pulau" ${kunci(i)?'disabled':''}>${kunci(i)?'🔒':['🏝️','🌋','🏰','🌈','🪐'][i%5]}<br>Level ${i+1}<br>${'⭐'.repeat(g.bintang[`${j}|${m}|${i}`]||0)||'&nbsp;'}</button>`).join('')}</div>`);
 on('#back',dash);on('[data-l]',b=>mainLevel(+b.dataset.l));
}
function mainLevel(i){const q=BANK[S.jenjang][S.mapel].soal.slice(i*5,i*5+5);
 X={latihan:true,game:{lv:i,nyawa:3,kombo:0},q,i:0,ans:{},cek:{}};soal();}
function onCek(ok){const g=G(),h=new Date().toDateString(),kemarin=new Date(Date.now()-864e5).toDateString();
 if(g.hari!==h){g.runtun=g.hari===kemarin?g.runtun+1:1;g.hari=h}
 const w=X.game;if(ok){if(w)w.kombo++;g.xp+=10+(w&&w.kombo>2?5:0);bunyi([660,880]);konfeti()}else{if(w){w.nyawa--;w.kombo=0}bunyi([250,180])}
 simpanG(g);}
function hud(){const w=X.game;return w?`<div class="hud"><span>${'❤️'.repeat(w.nyawa)}${'🤍'.repeat(3-w.nyawa)}</span><span>${w.kombo>2?'🔥 Kombo '+w.kombo:''}</span></div>`:''}
function tombolAkhir(){const w=X.game;if(!w||!X.cek[X.i])return '';
 if(!w.nyawa)return '<p><b>💔 Nyawa habis.</b></p><button class="p" id="ulang">Coba lagi</button>';
 return X.i===X.q.length-1?'<button class="p" id="tamat">🏁 Selesaikan level</button>':'';}
function ikatAkhir(){on('#ulang',()=>mainLevel(X.game.lv));
 on('#tamat',()=>{const w=X.game,g=G(),k=`${S.jenjang}|${S.mapel}|${w.lv}`;g.bintang[k]=Math.max(g.bintang[k]||0,w.nyawa);simpanG(g);konfeti();bunyi([523,659,784,1047]);X=null;
  view(`<div class="card hero" style="text-align:center"><div class="maskot">🦉</div><h1>Level ${w.lv+1} tuntas!</h1><p class="score">${'⭐'.repeat(w.nyawa)}</p></div><button class="p" id="peta">Kembali ke peta</button>`);on('#peta',level)});}
