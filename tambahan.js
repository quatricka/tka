// Tambahan soal agar tiap mapel cukup untuk simulasi penuh 30 soal.
(()=>{
const x=(j,k,q,benar,salah,p,s)=>{const item=buat(k,q,benar,salah,p);if(s)item.s=s;BANK[j][s?'Bahasa Indonesia':'Matematika'].soal.push(item)};
const M=(k,q,b,s,p)=>x('SD',k,q,b,s,p);
M('Bilangan rasional','Hasil dari 7/8 − 1/4 adalah …','5/8',['6/4','3/4','1/2'],'7/8 − 2/8 = 5/8.');
M('Bilangan rasional','Bentuk desimal dari 3/5 adalah …','0,6',['0,35','0,5','3,5'],'3/5 = 6/10.');
M('Bilangan rasional','Urutan dari yang terkecil adalah …','0,4; 1/2; 75%',['75%; 1/2; 0,4','1/2; 0,4; 75%','0,4; 75%; 1/2'],'0,4 < 0,5 < 0,75.');
M('Bilangan rasional','Pita 3 meter dipotong masing-masing 1/4 meter. Banyak potongan …','12',['7','9','16'],'3 ÷ 1/4 = 12.');
M('Pengukuran','Luas persegi dengan sisi 9 cm adalah …','81 cm²',['36 cm²','18 cm²','72 cm²'],'9 × 9 = 81.');
M('Pengukuran','2,5 jam sama dengan …','150 menit',['250 menit','125 menit','90 menit'],'2,5 × 60 = 150.');
M('Pengukuran','3 kg + 400 gram sama dengan …','3.400 gram',['700 gram','3.040 gram','34.000 gram'],'3 kg = 3.000 gram.');
M('Pengukuran','Jarak 120 km ditempuh dalam 2 jam. Kecepatan rata-ratanya …','60 km/jam',['240 km/jam','118 km/jam','50 km/jam'],'120 ÷ 2 = 60.');
M('Geometri','Bangun yang memiliki tepat 3 sisi adalah …','segitiga',['persegi','lingkaran','trapesium'],'Segitiga punya 3 sisi.');
M('Geometri','Banyak titik sudut sebuah balok adalah …','8',['6','12','4'],'Balok: 6 sisi, 12 rusuk, 8 titik sudut.');
M('Geometri','Sudut yang besarnya 90° disebut sudut …','siku-siku',['lancip','tumpul','lurus'],'90° = siku-siku.');
M('Data','Modus dari data 5, 7, 6, 7, 8, 7, 5 adalah …','7',['5','6','8'],'Angka 7 muncul tiga kali.');
M('Data','Data tinggi: 130, 135, 128, 140. Selisih tertinggi dan terendah …','12 cm',['10 cm','5 cm','15 cm'],'140 − 128 = 12.');
M('Data','Rata-rata 4 nilai adalah 85. Jumlah keempat nilai …','340',['89','320','360'],'85 × 4 = 340.');

const bacaan=(j,s,daftar)=>daftar.forEach(([k,q,b,salah,p])=>x(j,k,q,b,salah,p,s));
bacaan('SD',"Setiap Minggu, Dodi dan ayahnya bersepeda ke sawah kakek. Di sana Dodi belajar menanam padi. Awalnya ia sering jatuh di lumpur, tetapi ia tidak menyerah. Sebulan kemudian, Dodi sudah bisa menanam dengan rapi.",[
 ['Informasi tersurat','Ke mana Dodi bersepeda setiap Minggu?','Ke sawah kakek',['Ke pasar','Ke sekolah','Ke taman'],'Kalimat pertama.'],
 ['Informasi tersurat','Apa yang dipelajari Dodi?','Menanam padi',['Memancing','Membajak','Menggembala'],'Kalimat kedua.'],
 ['Simpulan','Sifat Dodi adalah …','pantang menyerah',['pemalas','penakut','sombong'],'Ia terus mencoba walau jatuh.'],
 ['Evaluasi','Pesan cerita tersebut adalah …','Latihan tekun membuat kita bisa',['Sawah itu kotor','Bersepeda itu lelah','Kakek suka tanaman'],'Dodi akhirnya terampil.']]);
bacaan('SD',"Lebah madu hidup berkelompok. Dalam satu sarang terdapat satu ratu, banyak lebah pekerja, dan beberapa lebah jantan. Lebah pekerja mencari nektar bunga. Saat hinggap di bunga, serbuk sari menempel di tubuhnya dan terbawa ke bunga lain sehingga membantu penyerbukan.",[
 ['Informasi tersurat','Berapa ratu dalam satu sarang?','Satu',['Dua','Banyak','Tidak ada'],'Disebut pada kalimat kedua.'],
 ['Informasi tersurat','Siapa yang mencari nektar?','Lebah pekerja',['Lebah ratu','Lebah jantan','Semua telur'],'Kalimat ketiga.'],
 ['Simpulan','Jika lebah berkurang, yang mungkin terjadi adalah …','penyerbukan bunga berkurang',['bunga makin banyak','hujan berhenti','sarang membesar'],'Lebah membantu penyerbukan.'],
 ['Evaluasi','Judul yang tepat adalah …','Lebah Pekerja dan Kehidupan Sarang',['Cara Menanam Bunga','Ratu Kerajaan','Madu di Toko'],'Teks membahas sarang dan peran lebah.']]);
bacaan('SD',"Sinta lupa membawa pensil warna saat pelajaran menggambar. Ia hanya duduk diam. Melihat itu, Beni menggeser kotak pensilnya ke tengah meja. \"Kita pakai bersama,\" katanya. Sinta tersenyum lega dan berjanji akan merawat pensil itu.",[
 ['Informasi tersurat','Apa yang lupa dibawa Sinta?','Pensil warna',['Buku gambar','Penghapus','Bekal'],'Kalimat pertama.'],
 ['Simpulan','Mengapa Sinta duduk diam?','Tidak punya alat menggambar',['Sedang sakit','Tidak suka Beni','Sudah selesai'],'Ia lupa membawa pensil warna.'],
 ['Evaluasi','Sikap Beni yang patut ditiru adalah …','suka berbagi',['suka pamer','pendiam','pelupa'],'Ia berbagi pensil.'],
 ['Simpulan','Perasaan Sinta di akhir cerita adalah …','lega',['marah','takut','bosan'],'Ia tersenyum lega.']]);
bacaan('SD',"Sekolah kami mengadakan hari tanpa sampah plastik setiap Jumat. Siswa membawa bekal dengan wadah sendiri. Menurut saya, kegiatan ini sangat bagus. Dalam sebulan, isi tempat sampah sekolah berkurang hampir setengahnya.",[
 ['Informasi tersurat','Kapan hari tanpa sampah plastik diadakan?','Setiap Jumat',['Setiap Senin','Setiap hari','Sebulan sekali'],'Kalimat pertama.'],
 ['Evaluasi','Kalimat yang berupa opini adalah …','Kegiatan ini sangat bagus',['Siswa membawa wadah sendiri','Diadakan setiap Jumat','Sampah berkurang hampir setengah'],'Diawali "menurut saya".'],
 ['Simpulan','Sampah berkurang karena siswa …','tidak memakai bungkus sekali pakai',['tidak makan','libur setiap Jumat','membakar sampah'],'Mereka memakai wadah sendiri.'],
 ['Informasi tersurat','Di mana bekal dibawa siswa?','Dalam wadah sendiri',['Dalam kantong plastik','Dalam kertas bekas kantin','Di tangan'],'Kalimat kedua.'],
 ['Evaluasi','Tujuan teks tersebut adalah …','menceritakan kegiatan dan hasilnya',['menjual wadah makan','melarang jajan','menjelaskan pembuatan plastik'],'Teks memaparkan kegiatan dan dampaknya.']]);

bacaan('SMP',"Banyak orang membagikan berita hanya karena judulnya menarik. Padahal, judul sering dibuat berlebihan agar diklik. Sebelum membagikan, pembaca sebaiknya membaca isi berita, memeriksa sumbernya, dan membandingkannya dengan media lain. Kebiasaan sederhana ini dapat menahan penyebaran kabar bohong.",[
 ['Gagasan pokok','Gagasan pokok teks tersebut adalah …','pentingnya memeriksa berita sebelum membagikan',['judul berita harus panjang','media lain selalu benar','berita harus dilarang'],'Seluruh teks mengarah pada verifikasi.'],
 ['Simpulan','Judul dibuat berlebihan agar …','banyak orang mengeklik',['isi mudah dihafal','berita cepat dihapus','pembaca memeriksa sumber'],'Disebut pada kalimat kedua.'],
 ['Evaluasi','Kalimat yang berisi saran adalah …','Pembaca sebaiknya membaca isi berita',['Banyak orang membagikan berita','Judul sering berlebihan','Judulnya menarik'],'"Sebaiknya" menandai saran.'],
 ['Simpulan','Orang yang hanya membaca judul berisiko …','menyebarkan informasi keliru',['menjadi wartawan','kehilangan ponsel','membaca terlalu lama'],'Judul bisa menyesatkan.'],
 ['Evaluasi','Sikap penulis terhadap kabar bohong adalah …','ingin mencegahnya',['mendukungnya','tidak peduli','menganggapnya hiburan'],'Penulis menyarankan cara menahannya.'],
 ['Gagasan pokok','Judul yang paling sesuai adalah …','Periksa Dulu, Baru Bagikan',['Judul Menarik Itu Penting','Sejarah Media','Cara Menulis Berita'],'Mencakup inti saran.']]);
bacaan('SMP',"Nenek menyimpan sebuah mesin jahit tua di sudut kamar. Cat hitamnya sudah mengelupas. Ketika ibu menyarankan menjualnya, nenek hanya mengusap permukaan mesin itu lama sekali. \"Dari sinilah ibumu bisa sekolah,\" ucapnya pelan. Ibu terdiam, lalu mengambil kain lap.",[
 ['Simpulan','Mengapa nenek enggan menjual mesin jahit?','Mesin itu penuh kenangan perjuangan',['Harganya sedang turun','Mesinnya masih baru','Ibu melarangnya'],'Mesin itu membiayai sekolah ibu.'],
 ['Simpulan','Tindakan ibu mengambil kain lap menunjukkan …','ia kini menghargai mesin itu',['ia ingin segera menjualnya','ia marah','ia bosan'],'Ia ikut merawatnya.'],
 ['Evaluasi','Watak nenek tergambar melalui …','tindakan dan ucapannya',['penjelasan tetangga','surat','pakaiannya'],'Mengusap mesin dan berucap pelan.'],
 ['Gagasan pokok','Tema cerita tersebut adalah …','pengorbanan dan kenangan keluarga',['perdagangan barang bekas','kenakalan remaja','persahabatan di sekolah'],'Mesin jahit melambangkan perjuangan.'],
 ['Evaluasi','Sudut pandang cerita adalah …','orang pertama sebagai pengamat',['orang kedua','dialog drama','laporan ilmiah'],'Narator menyebut "Nenek" dan "ibu" sebagai keluarganya, dan ia hanya mengamati.']]);
bacaan('SMP',"Hutan bakau tumbuh di pesisir berlumpur. Akarnya yang rapat menahan gelombang sehingga mengurangi abrasi. Bakau juga menjadi tempat ikan kecil berlindung. Di beberapa desa, penanaman bakau kembali diikuti bertambahnya hasil tangkapan nelayan. Karena itu, penebangan bakau untuk tambak perlu dikendalikan.",[
 ['Gagasan pokok','Pokok bahasan teks adalah …','manfaat bakau dan perlunya dijaga',['cara membuat tambak','jenis-jenis ikan','kehidupan nelayan kota'],'Teks memaparkan manfaat lalu ajakan.'],
 ['Simpulan','Hasil tangkapan bertambah kemungkinan karena …','ikan punya tempat berlindung dan tumbuh',['gelombang makin besar','nelayan berkurang','air menjadi tawar'],'Bakau melindungi ikan kecil.'],
 ['Simpulan','Jika bakau ditebang, risiko yang meningkat adalah …','abrasi pantai',['gempa bumi','salju','gunung meletus'],'Akar bakau menahan gelombang.'],
 ['Evaluasi','Kalimat yang merupakan pendapat penulis adalah …','Penebangan bakau perlu dikendalikan',['Bakau tumbuh di pesisir','Akarnya rapat','Ikan kecil berlindung di bakau'],'"Perlu" menandai pendapat.'],
 ['Gagasan pokok','Kalimat utama yang merangkum manfaat fisik bakau adalah …','Akar bakau menahan gelombang',['Bakau tumbuh di lumpur','Nelayan tinggal di desa','Tambak perlu air'],'Itu manfaat fisik yang disebut.'],
 ['Evaluasi','Teks tersebut mendukung pendapatnya dengan …','penjelasan manfaat dan contoh desa',['pantun','percakapan tokoh','lelucon'],'Ada alasan dan contoh.']]);
})();
