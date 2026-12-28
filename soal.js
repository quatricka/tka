// Bank soal. Format: {t:'pg'|'mc'|'kat', k:kompetensi, s:teks bacaan (opsional), q:pertanyaan,
//   o:[pilihan atau pernyataan], a: indeks benar (pg), [indeks] (mc), [true/false] (kat), p:pembahasan}
const pg=(k,q,o,a,p,s)=>({t:'pg',k,q,o,a,p,s});
const mc=(k,q,o,a,p,s)=>({t:'mc',k,q,o,a,p,s});
const kat=(k,q,o,a,p,s)=>({t:'kat',k,q,o,a,p,s});

const T_KEBUN="Kelas V membuat kebun kecil di belakang sekolah. Mereka menanam bayam, kangkung, dan cabai. Setiap pagi, petugas piket menyiram tanaman. Setelah tiga minggu, bayam sudah bisa dipanen. Cabai belum berbuah karena masih terlalu muda. Hasil panen bayam dimasak bersama di sekolah.";
const T_LAUT="Sampah plastik sulit terurai. Sebagian sampah yang dibuang ke sungai akhirnya sampai ke laut. Di laut, penyu dapat mengira kantong plastik sebagai ubur-ubur, lalu memakannya. Untuk mengurangi masalah ini, kita bisa membawa tas belanja sendiri dan botol minum yang dapat diisi ulang.";
const T_TIDUR="Banyak remaja tidur terlalu larut karena bermain ponsel. Akibatnya, mereka mengantuk di kelas dan sulit berkonsentrasi. Menurut penulis, sekolah dan orang tua perlu bekerja sama membiasakan jam tidur yang teratur. Salah satu cara sederhana adalah menaruh ponsel di luar kamar sebelum tidur.";
const T_PASAR="Sejak pagi, Rani membantu ibunya berjualan kue di pasar. Ketika seorang pembeli memberikan uang lebih, Rani segera mengejarnya untuk mengembalikan kelebihan itu. Pembeli tersebut tersenyum dan keesokan harinya datang lagi bersama dua temannya.";

const BANK={
 SD:{
  'Matematika':{
   materi:[
    ['Bilangan rasional','Pecahan, desimal, dan persen dapat saling diubah: 1/2 = 0,5 = 50%. Untuk menjumlahkan pecahan, samakan penyebutnya dulu.','1/4 + 1/2 = 1/4 + 2/4 = 3/4'],
    ['Geometri','Persegi panjang memiliki 2 pasang sisi sama panjang dan 4 sudut siku-siku. Kubus memiliki 6 sisi, 12 rusuk, dan 8 titik sudut.','Jumlah sudut segitiga selalu 180°.'],
    ['Pengukuran','Keliling persegi panjang = 2 × (p + l). Luas = p × l. Volume balok = p × l × t.','p = 8 cm, l = 5 cm → keliling 26 cm, luas 40 cm²'],
    ['Data','Rata-rata = jumlah seluruh data ÷ banyak data. Modus = data yang paling sering muncul.','Data 6, 7, 7, 8 → rata-rata 7, modus 7']],
   soal:[
    pg('Bilangan rasional','Hasil dari 3/4 + 1/8 adalah …',['4/12','7/8','1/2','5/8'],1,'3/4 = 6/8, sehingga 6/8 + 1/8 = 7/8.'),
    pg('Bilangan rasional','Ibu memiliki 2,5 kg tepung dan memakai 3/4 kg. Sisa tepung adalah …',['1,25 kg','1,5 kg','1,75 kg','2,25 kg'],2,'3/4 = 0,75. 2,5 − 0,75 = 1,75 kg.'),
    mc('Bilangan rasional','Pilih SEMUA bilangan yang senilai dengan 1/2.',['0,5','5%','50%','4/8','0,2'],[0,2,3],'0,5, 50%, dan 4/8 bernilai setengah.'),
    pg('Pengukuran','Keliling persegi panjang dengan panjang 12 cm dan lebar 7 cm adalah …',['19 cm','38 cm','84 cm','26 cm'],1,'2 × (12 + 7) = 38 cm.'),
    pg('Pengukuran','Volume balok berukuran 10 cm × 4 cm × 5 cm adalah …',['19 cm³','90 cm³','200 cm³','220 cm³'],2,'10 × 4 × 5 = 200 cm³.'),
    pg('Pengukuran','Andi berangkat pukul 06.45 dan tiba pukul 07.20. Lama perjalanannya …',['25 menit','35 menit','45 menit','75 menit'],1,'06.45 ke 07.00 = 15 menit, ditambah 20 menit = 35 menit.'),
    kat('Geometri','Tentukan benar atau salah.',['Kubus memiliki 12 rusuk.','Semua persegi panjang adalah persegi.','Jumlah sudut segitiga 180°.'],[true,false,true],'Persegi panjang baru disebut persegi jika semua sisinya sama panjang.'),
    pg('Geometri','Sebuah segitiga memiliki dua sudut 50° dan 60°. Besar sudut ketiga adalah …',['60°','70°','80°','110°'],1,'180° − 50° − 60° = 70°.'),
    pg('Data','Nilai lima siswa: 70, 80, 90, 80, 80. Rata-ratanya …',['78','80','82','85'],1,'Jumlah 400, dibagi 5 = 80.'),
    kat('Data','Buku yang dipinjam: Senin 12, Selasa 18, Rabu 9, Kamis 18. Tentukan benar atau salah.',['Peminjaman paling sedikit terjadi hari Rabu.','Jumlah seluruhnya 57 buku.','Selasa lebih banyak daripada Kamis.'],[true,true,false],'12+18+9+18 = 57. Selasa dan Kamis sama, 18 buku.')]},
  'Bahasa Indonesia':{
   materi:[
    ['Informasi tersurat','Informasi tersurat tertulis langsung dalam teks. Cari dengan kata tanya: siapa, apa, kapan, di mana.','Baca pertanyaan dulu, lalu cari kata kuncinya di teks.'],
    ['Simpulan (inferensi)','Informasi tersirat tidak ditulis langsung. Gabungkan petunjuk dalam teks untuk menarik kesimpulan.','"Ia menggigil dan memakai jaket" → udaranya dingin.'],
    ['Evaluasi dan apresiasi','Bedakan fakta (dapat dibuktikan) dan opini (pendapat). Nilai sikap tokoh dan pesan cerita.','"Air mendidih pada 100°C" = fakta. "Teh paling enak" = opini.']],
   soal:[
    pg('Informasi tersurat','Tanaman apa yang sudah bisa dipanen setelah tiga minggu?',['Cabai','Kangkung','Bayam','Tomat'],2,'Teks menyebut bayam sudah bisa dipanen.',T_KEBUN),
    mc('Informasi tersurat','Pilih SEMUA tanaman yang ditanam kelas V.',['Bayam','Tomat','Kangkung','Cabai','Jagung'],[0,2,3],'Bayam, kangkung, dan cabai.',T_KEBUN),
    pg('Simpulan','Mengapa cabai belum berbuah?',['Tidak disiram','Masih terlalu muda','Kurang sinar matahari','Sudah dipanen'],1,'Teks menyatakan cabai masih terlalu muda.',T_KEBUN),
    kat('Evaluasi','Tentukan benar atau salah berdasarkan teks.',['Kebun dirawat secara bergiliran.','Hasil panen bayam dijual ke pasar.','Kebun berada di belakang sekolah.'],[true,false,true],'Ada petugas piket (bergiliran). Bayam dimasak bersama, bukan dijual.',T_KEBUN),
    pg('Simpulan','Mengapa penyu memakan kantong plastik?',['Plastik berbau harum','Mengiranya ubur-ubur','Tidak ada makanan lain','Plastik mudah dicerna'],1,'Penyu dapat mengira plastik sebagai ubur-ubur.',T_LAUT),
    pg('Informasi tersurat','Sifat sampah plastik menurut teks adalah …',['mudah membusuk','sulit terurai','larut dalam air','aman bagi hewan'],1,'Kalimat pertama teks.',T_LAUT),
    mc('Evaluasi','Pilih SEMUA tindakan yang sesuai dengan saran teks.',['Membawa tas belanja sendiri','Membakar plastik','Memakai botol isi ulang','Membuang plastik ke sungai'],[0,2],'Teks menyarankan tas belanja sendiri dan botol isi ulang.',T_LAUT),
    pg('Simpulan','Sifat Rani dalam cerita adalah …',['pemalu','jujur','boros','pemarah'],1,'Ia mengembalikan uang lebih.',T_PASAR),
    pg('Evaluasi','Pesan yang dapat diambil dari cerita tersebut adalah …',['Berjualan harus pagi-pagi','Kejujuran menumbuhkan kepercayaan','Pembeli selalu benar','Kue enak pasti laku'],1,'Pembeli kembali membawa teman setelah Rani berlaku jujur.',T_PASAR),
    pg('Simpulan','Kata "segera" pada cerita menunjukkan bahwa Rani …',['menunda-nunda','bertindak cepat','ragu-ragu','terpaksa'],1,'Segera berarti lekas atau cepat.',T_PASAR)]}},
 SMP:{
  'Matematika':{
   materi:[
    ['Bilangan','Perbandingan senilai: a1/b1 = a2/b2. Berbalik nilai: a1 × b1 = a2 × b2. Faktorisasi prima memecah bilangan menjadi perkalian bilangan prima.','60 = 2² × 3 × 5'],
    ['Aljabar','Selesaikan persamaan dengan melakukan operasi yang sama pada kedua ruas. SPLDV dapat diselesaikan dengan eliminasi atau substitusi.','2x + 3 = 11 → x = 4'],
    ['Geometri dan pengukuran','Pythagoras: c² = a² + b². Luas lingkaran = πr². Translasi (a,b): (x,y) → (x+a, y+b).','Segitiga siku-siku 3, 4 → sisi miring 5'],
    ['Data dan peluang','Median = nilai tengah data terurut. Peluang = banyak kejadian diharapkan ÷ banyak semua kemungkinan.','Peluang angka genap pada dadu = 3/6 = 1/2']],
   soal:[
    pg('Bilangan','Sebuah pekerjaan selesai oleh 6 orang dalam 10 hari. Jika dikerjakan 15 orang, lama pekerjaan …',['4 hari','5 hari','8 hari','25 hari'],0,'Berbalik nilai: 6 × 10 = 15 × d, d = 4.'),
    pg('Bilangan','Faktorisasi prima dari 72 adalah …',['2² × 3³','2³ × 3²','2⁴ × 3','8 × 9'],1,'72 = 8 × 9 = 2³ × 3².'),
    pg('Aljabar','Jika 3x − 7 = 2x + 5, maka nilai x adalah …',['−2','2','12','13'],2,'3x − 2x = 5 + 7, x = 12.'),
    pg('Aljabar','Jika x + y = 10 dan x − y = 4, maka x × y = …',['14','21','24','40'],1,'x = 7, y = 3, sehingga x × y = 21.'),
    pg('Aljabar','Suku ke-10 barisan 4, 7, 10, 13, … adalah …',['28','31','34','40'],1,'4 + 9 × 3 = 31.'),
    pg('Geometri dan pengukuran','Segitiga siku-siku memiliki sisi tegak 9 cm dan 12 cm. Panjang sisi miringnya …',['13 cm','15 cm','18 cm','21 cm'],1,'√(81 + 144) = √225 = 15.'),
    pg('Geometri dan pengukuran','Titik A(2, −3) ditranslasikan (−4, 5). Bayangannya …',['(6, −8)','(−2, 2)','(−2, −8)','(2, −2)'],1,'(2 − 4, −3 + 5) = (−2, 2).'),
    kat('Aljabar','Diketahui f(x) = 2x − 5. Tentukan benar atau salah.',['f(4) = 3','f(0) = 5','Jika f(x) = 9, maka x = 7'],[true,false,true],'f(4)=3, f(0)=−5, 2x−5=9 → x=7.'),
    mc('Data dan peluang','Data: 5, 7, 7, 8, 13. Pilih SEMUA pernyataan yang benar.',['Mean = 8','Median = 7','Modus = 13','Jangkauan = 8','Median = 8'],[0,1,3],'Jumlah 40 → mean 8; median 7; modus 7; jangkauan 13 − 5 = 8.'),
    pg('Data dan peluang','Dalam kantong ada 3 kelereng merah dan 5 biru. Peluang terambil merah …',['3/5','3/8','5/8','1/3'],1,'3 dari 8 kelereng.')]},
  'Bahasa Indonesia':{
   materi:[
    ['Gagasan pokok','Gagasan pokok adalah inti paragraf. Sering ada di kalimat pertama atau terakhir; kalimat lain menjelaskannya.','Tanyakan: paragraf ini terutama membahas apa?'],
    ['Simpulan (inferensi)','Gabungkan informasi beberapa kalimat untuk menemukan hal yang tidak ditulis langsung.','Perhatikan hubungan sebab dan akibat.'],
    ['Evaluasi dan apresiasi','Nilai apakah pernyataan fakta atau opini, dan apakah argumen penulis didukung alasan.','Kata "menurut saya" atau "perlu" sering menandai opini.']],
   soal:[
    pg('Gagasan pokok','Gagasan utama teks tersebut adalah …',['Ponsel berbahaya bagi mata','Remaja perlu dibiasakan tidur teratur','Sekolah harus melarang ponsel','Mengantuk itu wajar'],1,'Seluruh teks mengarah pada pembiasaan jam tidur teratur.',T_TIDUR),
    pg('Simpulan','Akibat tidur larut menurut teks adalah …',['nilai selalu turun','sulit berkonsentrasi','sering sakit','malas makan'],1,'Disebutkan mengantuk dan sulit berkonsentrasi.',T_TIDUR),
    kat('Evaluasi','Tentukan apakah pernyataan berikut merupakan OPINI (Benar) atau bukan (Salah).',['Sekolah dan orang tua perlu bekerja sama.','Teks menyebut ponsel sebagai salah satu penyebab tidur larut.'],[true,false],'"Perlu" menunjukkan pendapat. Pernyataan kedua adalah fakta tentang isi teks.',T_TIDUR),
    pg('Simpulan','Tujuan saran menaruh ponsel di luar kamar adalah …',['menghemat baterai','mengurangi godaan bermain ponsel','melindungi ponsel','menghemat listrik'],1,'Agar tidak bermain ponsel saat waktunya tidur.',T_TIDUR),
    pg('Gagasan pokok','Pokok bahasan teks tersebut adalah …',['cara hidup penyu','dampak sampah plastik dan cara menguranginya','jenis ubur-ubur','manfaat sungai'],1,'Teks membahas masalah lalu solusinya.',T_LAUT),
    mc('Simpulan','Pilih SEMUA simpulan yang didukung teks.',['Sampah di sungai dapat mencemari laut.','Semua penyu mati karena plastik.','Kebiasaan sehari-hari dapat mengurangi sampah.','Plastik cepat hancur di laut.'],[0,2],'Pilihan "semua penyu" terlalu berlebihan.',T_LAUT),
    pg('Evaluasi','Judul yang paling tepat untuk teks tersebut adalah …',['Kurangi Plastik, Selamatkan Laut','Indahnya Pantai','Penyu Pemakan Ubur-Ubur','Cara Berbelanja Hemat'],0,'Judul mencakup masalah dan solusi.',T_LAUT),
    pg('Simpulan','Watak Rani tergambar melalui …',['ucapan pembeli','tindakannya mengembalikan uang','penjelasan ibunya','penampilannya'],1,'Watak ditunjukkan lewat tindakan tokoh.',T_PASAR),
    pg('Evaluasi','Sudut pandang yang digunakan dalam cerita adalah …',['orang pertama','orang kedua','orang ketiga','campuran'],2,'Pencerita menyebut nama Rani, bukan "aku".',T_PASAR),
    pg('Gagasan pokok','Amanat cerita tersebut adalah …',['Rajin menabung','Bersikap jujur','Hemat energi','Gemar membaca'],1,'Kejujuran Rani berbuah baik.',T_PASAR)]}}
};

// Geser urutan pilihan (tetap sama setiap dibuka) agar posisi kunci bervariasi.
Object.values(BANK).forEach(ms=>Object.values(ms).forEach(d=>d.soal.forEach((q,n)=>{
  if(q.t==='kat')return;
  const L=q.o.length,r=(n*3+1)%L,geser=i=>(i-r+L)%L;
  q.o=q.o.slice(r).concat(q.o.slice(0,r));
  q.a=q.t==='pg'?geser(q.a):q.a.map(geser);
})));
