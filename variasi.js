// Variasi soal (angka acak), soal tambahan, dan cara cepat.
const acak=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const ambil=a=>a[acak(0,a.length-1)];
const kocok=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=acak(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const fpb=(a,b)=>b?fpb(b,a%b):a;
const pecahan=(n,d)=>{const g=fpb(n,d);return d/g===1?String(n/g):`${n/g}/${d/g}`};
// k=kompetensi, benar=jawaban, salah=pengecoh, p=pembahasan, r=cara cepat
function buat(k,q,benar,salah,p,r){
 const set=[String(benar)];
 salah.map(String).forEach(s=>{if(set.length<4&&!set.includes(s))set.push(s)});
 for(let n=1;set.length<4;n++){const s=String(benar).replace(/\d+/,m=>+m+n);if(!set.includes(s))set.push(s)}
 const o=kocok(set);return {t:'pg',k,q,o,a:o.indexOf(String(benar)),p,r};
}

const GEN={SD:[
 ()=>{const d=ambil([3,4,5,6]),n=acak(1,d-1),m=d*2,x=acak(1,d),h=n*2+x;
  return buat('Bilangan rasional',`Hasil dari ${n}/${d} + ${x}/${m} adalah …`,pecahan(h,m),[pecahan(n+x,d+m),pecahan(h+1,m),pecahan(n+x,m),pecahan(h,d)],
  `${n}/${d} = ${n*2}/${m}, lalu ${n*2}/${m} + ${x}/${m} = ${h}/${m}.`,'Jika penyebut satu kelipatan yang lain, cukup ubah pecahan berpenyebut kecil.')},
 ()=>{const s=ambil([10,20,25,50,75]),x=acak(2,20)*20,h=x*s/100;
  return buat('Bilangan rasional',`${s}% dari ${x} adalah …`,h,[h+10,x-h,h*2,h+5],`${s}/100 × ${x} = ${h}.`,'10% = bagi 10. 25% = bagi 4. 50% = bagi 2. 75% = bagi 4 lalu kali 3.')},
 ()=>{const p=acak(8,25),l=acak(3,p-1),h=2*(p+l);
  return buat('Pengukuran',`Keliling persegi panjang dengan panjang ${p} cm dan lebar ${l} cm adalah …`,`${h} cm`,[`${p+l} cm`,`${p*l} cm`,`${h+2} cm`,`${2*p+l} cm`],`2 × (${p} + ${l}) = ${h} cm.`,'Jumlahkan panjang dan lebar, lalu kali dua.')},
 ()=>{const p=acak(4,12),l=acak(2,9),t=acak(2,9),h=p*l*t;
  return buat('Pengukuran',`Volume balok berukuran ${p} cm × ${l} cm × ${t} cm adalah …`,`${h} cm³`,[`${p*l+t} cm³`,`${p+l+t} cm³`,`${h+p*l} cm³`,`${h-l} cm³`],`${p} × ${l} × ${t} = ${h} cm³.`,'Kalikan dulu pasangan yang menghasilkan puluhan, misalnya 5 × 4.')},
 ()=>{const a=acak(35,80),b=acak(35,80),h=180-a-b;
  return buat('Geometri',`Dua sudut segitiga besarnya ${a}° dan ${b}°. Sudut ketiganya …`,`${h}°`,[`${a+b}°`,`${h+10}°`,`${360-a-b}°`,`${h-5}°`],`180° − ${a}° − ${b}° = ${h}°.`,'180 dikurangi jumlah dua sudut yang diketahui.')},
 ()=>{const m=acak(65,85),s=[-acak(1,5),-acak(1,5)],d=[m+s[0],m+s[1],m,m-s[0],m-s[1]];
  return buat('Data',`Rata-rata dari ${kocok(d).join(', ')} adalah …`,m,[m+1,m-1,m+2,m-2],`Jumlah ${m*5} dibagi 5 = ${m}.`,'Pilih angka patokan, jumlahkan selisihnya, bagi banyak data, lalu tambahkan ke patokan.')}
],SMP:[
 ()=>{const [a,b]=ambil([[4,12],[6,10],[8,15],[9,12],[5,8]]),d=a*b,c=ambil([a*2,b*2].filter(c=>d%c===0&&c!==a)),h=d/c;
  return buat('Bilangan',`Pekerjaan selesai oleh ${a} orang dalam ${b} hari. Dengan ${c} orang, lamanya …`,`${h} hari`,[`${Math.round(b*c/a)} hari`,`${h+2} hari`,`${b+c-a} hari`,`${h+1} hari`],`${a} × ${b} = ${c} × ${h}.`,'Berbalik nilai: kalikan pasangan yang diketahui, lalu bagi.')},
 ()=>{const x=acak(2,15),a=acak(3,8),c=acak(1,a-1),b=acak(1,20),d=(a-c)*x-b;
  return buat('Aljabar',`Jika ${a}x ${d<0?'+':'−'} ${Math.abs(d)} = ${c}x + ${b}, maka x = …`,x,[x+1,x-1,-x,x+3],`${a-c}x = ${b+d}, sehingga x = ${x}.`,'Kumpulkan x di kiri dan angka di kanan; tanda berubah saat pindah ruas.')},
 ()=>{const y=acak(2,9),x=y+acak(1,8);
  return buat('Aljabar',`Jika x + y = ${x+y} dan x − y = ${x-y}, maka x × y = …`,x*y,[x+y,x*y+y,(x+y)*(x-y),x*y-1],`x = ${x}, y = ${y}.`,'x = (jumlah + selisih) ÷ 2 dan y = (jumlah − selisih) ÷ 2.')},
 ()=>{const a=acak(2,12),b=acak(2,7),n=ambil([10,12,15,20]),h=a+(n-1)*b;
  return buat('Aljabar',`Suku ke-${n} barisan ${a}, ${a+b}, ${a+2*b}, ${a+3*b}, … adalah …`,h,[h+b,h-b,a+n*b+1,n*b],`${a} + ${n-1} × ${b} = ${h}.`,'Un = a + (n − 1) × beda.')},
 ()=>{const [a,b,c]=ambil([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),k=acak(1,3);
  return buat('Geometri dan pengukuran',`Sisi tegak segitiga siku-siku ${a*k} cm dan ${b*k} cm. Sisi miringnya …`,`${c*k} cm`,[`${(a+b)*k} cm`,`${c*k+1} cm`,`${c*k-1} cm`,`${c*k+2} cm`],`√(${(a*k)**2} + ${(b*k)**2}) = ${c*k}.`,'Hafalkan tripel 3-4-5, 5-12-13, 8-15-17, 7-24-25 beserta kelipatannya.')},
 ()=>{const m=acak(2,7),b=acak(2,7),h=pecahan(m,m+b);
  return buat('Data dan peluang',`Dalam kantong ada ${m} kelereng merah dan ${b} biru. Peluang terambil merah …`,h,[pecahan(m,b),pecahan(b,m+b),pecahan(1,m+b),pecahan(m+1,m+b)],`${m} dari ${m+b} kelereng.`,'Penyebut adalah SEMUA benda, bukan hanya warna lain.')}
]};

// Cara cepat untuk soal dasar Matematika (urutan sama dengan soal.js)
const CEPAT={SD:['Samakan ke penyebut 8.','Ubah 3/4 menjadi 0,75.','Ubah semua ke desimal.','Jumlahkan p dan l, lalu kali dua.','10 × (4 × 5) = 10 × 20.','Hitung dulu ke jam bulat terdekat.','Cari satu contoh yang membantah pernyataan.','180 dikurangi jumlah dua sudut.','Patokan 80: selisihnya −10, 0, +10, 0, 0.','Jumlahkan yang genap bulat: 12+18 dan 9+18.'],
 SMP:['Berbalik nilai: orang × hari selalu tetap.','Bagi terus dengan 2, lalu 3.','Pindahkan 2x ke kiri dan −7 ke kanan.','x = (10 + 4) ÷ 2.','Un = a + (n − 1) × beda.','Kelipatan tripel 3-4-5.','Tambahkan x dengan x, y dengan y.','Substitusi langsung ke 2x − 5.','Urutkan data dulu.','Bagian dibagi seluruhnya.']};
Object.entries(CEPAT).forEach(([j,c])=>BANK[j].Matematika.soal.forEach((q,i)=>q.r=c[i]));

// Cara cepat Bahasa Indonesia per kompetensi
const TIPS={'Informasi tersurat':'Baca pertanyaan dulu, lalu cari kata kuncinya di teks.',
 'Simpulan':'Coret pilihan yang berlebihan (semua, selalu, pasti) atau tidak ada petunjuknya di teks.',
 'Evaluasi':'Fakta bisa diperiksa. Opini sering memakai "perlu", "sebaiknya", atau "menurut".',
 'Gagasan pokok':'Baca kalimat pertama dan terakhir; pilih jawaban yang mencakup seluruh teks.'};

// Soal tambahan Bahasa Indonesia
const T_BACA="Perpustakaan sekolah kini buka sampai pukul empat sore. Sejak itu, jumlah siswa yang meminjam buku bertambah. Banyak siswa membaca sambil menunggu jemputan. Menurut pustakawan, koleksi cerita anak sebaiknya ditambah karena paling sering dicari.";
const T_AIR="Desa Sukamaju sering kekurangan air saat kemarau. Warga lalu membuat lubang resapan di halaman rumah. Saat hujan, air masuk ke lubang dan tersimpan di dalam tanah. Dua tahun kemudian, sumur warga tidak lagi cepat kering.";
[['SD',T_BACA],['SMP',T_AIR]].forEach(([j,t])=>{
 const soal=j==='SD'?[
  buat('Informasi tersurat','Sampai pukul berapa perpustakaan buka?','Empat sore',['Dua siang','Lima sore','Dua belas siang'],'Disebut pada kalimat pertama.'),
  buat('Simpulan','Mengapa peminjam buku bertambah?','Waktu buka lebih panjang',['Buku digratiskan','Ada lomba membaca','Guru mewajibkan'],'"Sejak itu" merujuk pada jam buka yang baru.'),
  buat('Evaluasi','Kalimat yang berisi pendapat adalah …','Koleksi cerita anak sebaiknya ditambah',['Perpustakaan buka sampai sore','Jumlah peminjam bertambah','Siswa membaca sambil menunggu'],'Kata "sebaiknya" menandai pendapat.')]:[
  buat('Gagasan pokok','Gagasan pokok teks tersebut adalah …','Lubang resapan membantu mengatasi kekurangan air',['Kemarau terjadi setiap tahun','Sumur harus digali lebih dalam','Halaman rumah perlu diperluas'],'Teks memaparkan masalah, tindakan, dan hasilnya.'),
  buat('Simpulan','Mengapa sumur warga tidak lagi cepat kering?','Cadangan air tanah bertambah',['Hujan turun sepanjang tahun','Warga berhenti memakai sumur','Kemarau tidak ada lagi'],'Air hujan tersimpan di dalam tanah.'),
  buat('Evaluasi','Judul yang paling tepat adalah …','Menabung Air dengan Lubang Resapan',['Indahnya Desa Sukamaju','Cara Membuat Sumur','Musim Kemarau'],'Judul mencakup inti teks.')];
 soal.forEach(q=>q.s=t);BANK[j]['Bahasa Indonesia'].soal.push(...soal);
});

const RUMUS={SD:{Matematika:['Pecahan beda penyebut: samakan penyebut dengan KPK.','Persegi: K = 4 × s, L = s × s','Persegi panjang: K = 2 × (p + l), L = p × l','Segitiga: L = ½ × alas × tinggi','Kubus: V = s³. Balok: V = p × l × t','Rata-rata = jumlah data ÷ banyak data']},
 SMP:{Matematika:['Senilai: a1/b1 = a2/b2. Berbalik nilai: a1 × b1 = a2 × b2','Barisan aritmetika: Un = a + (n−1)b, Sn = n/2 × (a + Un)','Pythagoras: c² = a² + b²','Lingkaran: K = 2πr, L = πr²','Translasi (a,b): (x+a, y+b)','Peluang = kejadian diharapkan ÷ semua kemungkinan']}};
