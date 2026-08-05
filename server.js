const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static(__dirname + '/public'));

const bankSoal = [
    // ===== EASY (15 soal) =====
    { id: 1, level: "EASY", pertanyaan: "Tahun berapakah VOC resmi didirikan?", pilihan: ["1596", "1602", "1619", "1799"], jawaban: 1 },
    { id: 2, level: "EASY", pertanyaan: "Apa kepanjangan dari VOC?", pilihan: ["Vereenigde Overzeese Compagnie", "Vereenigde Oostindische Compagnie", "Verenigde Oosterse Compagnie", "Verenigde Oost-Indische Confederatie"], jawaban: 1 },
    { id: 3, level: "EASY", pertanyaan: "Hak istimewa yang diberikan pemerintah Belanda kepada VOC disebut hak...", pilihan: ["Ekstirpasi", "Contingenten", "Oktroi", "Verplichte Leverantie"], jawaban: 2 },
    { id: 4, level: "EASY", pertanyaan: "Kebijakan VOC yang memaksa rakyat menyerahkan hasil bumi dengan harga yang ditentukan VOC disebut...", pilihan: ["Tanam Paksa", "Verplichte Leverantie", "Preanger Stelsel", "Landrente"], jawaban: 1 },
    { id: 5, level: "EASY", pertanyaan: "Salah satu dampak VOC bagi masyarakat Indonesia adalah...", pilihan: ["Rakyat menjadi makmur sejahtera", "Perdagangan lokal semakin maju pesat", "Rakyat menderita akibat kerja paksa dan pajak", "Hasil bumi dijual bebas ke luar negeri"], jawaban: 2 },
    { id: 6, level: "EASY", pertanyaan: "VOC merupakan gabungan dari beberapa...", pilihan: ["Angkatan laut Portugis", "Kerajaan-kerajaan di Nusantara", "Perusahaan dagang Belanda", "Serikat pekerja pribumi"], jawaban: 2 },
    { id: 7, level: "EASY", pertanyaan: "Salah satu tujuan utama VOC adalah...", pilihan: ["Menyebarkan agama ke Eropa", "Menguasai perdagangan rempah-rempah", "Membangun rel kereta api", "Mendirikan sekolah pribumi"], jawaban: 1 },
    { id: 8, level: "EASY", pertanyaan: "Salah satu hak oktroi VOC adalah boleh...", pilihan: ["Mendirikan universitas", "Membentuk partai politik", "Mencetak buku pelajaran", "Mencetak uang sendiri"], jawaban: 3 },
    { id: 9, level: "EASY", pertanyaan: "Pelayaran patroli VOC untuk memberantas perdagangan gelap rempah disebut pelayaran...", pilihan: ["Ekstirpasi", "Oktroi", "Hongi", "Kontingenten"], jawaban: 2 },
    { id: 10, level: "EASY", pertanyaan: "Tokoh dari Kerajaan Gowa yang gigih melawan monopoli VOC dan dijuluki 'Ayam Jantan dari Timur' adalah...", pilihan: ["Sultan Ageng Tirtayasa", "Pangeran Diponegoro", "Sultan Hasanuddin", "Sultan Agung"], jawaban: 2 },
    { id: 11, level: "EASY", pertanyaan: "VOC berasal dari negara...", pilihan: ["Portugis", "Belanda", "Inggris", "Spanyol"], jawaban: 1 },
    { id: 12, level: "EASY", pertanyaan: "VOC dibentuk terutama untuk memonopoli perdagangan komoditas...", pilihan: ["Kopi saja", "Batik", "Rempah-rempah", "Beras"], jawaban: 2 },
    { id: 13, level: "EASY", pertanyaan: "Kata 'oktroi' dalam sejarah VOC berarti...", pilihan: ["Pajak tahunan", "Wilayah kekuasaan", "Perjanjian damai", "Hak istimewa/piagam"], jawaban: 3 },
    { id: 14, level: "EASY", pertanyaan: "VOC menetapkan wilayah tertentu sebagai pusat produksi rempah agar mudah dikontrol, kebijakan ini disebut...", pilihan: ["Pembagian wilayah otonomi", "Pemusatan produksi rempah", "Pemekaran wilayah dagang", "Pembebasan lahan pertanian"], jawaban: 1 },
    { id: 15, level: "EASY", pertanyaan: "Salah satu bentuk penderitaan rakyat akibat kebijakan VOC adalah...", pilihan: ["Bantuan pangan rutin", "Pembangunan sekolah gratis", "Pemberian tanah secara gratis", "Kerja paksa (rodi) mengumpulkan hasil bumi"], jawaban: 3 },

    // ===== NORMAL (15 soal) =====
    { id: 16, level: "NORMAL", pertanyaan: "VOC dibentuk pada 20 Maret 1602 atas inisiatif negarawan Belanda bernama...", pilihan: ["Cornelis de Houtman", "Jan Pieterszoon Coen", "Johan van Oldenbarnevelt", "Herman Willem Daendels"], jawaban: 2 },
    { id: 17, level: "NORMAL", pertanyaan: "Selain memperoleh keuntungan dagang, tujuan VOC juga untuk memperkuat posisi Belanda dalam menghadapi persaingan dengan bangsa...", pilihan: ["Tiongkok dan Jepang", "Portugis dan Inggris", "Arab dan India", "Prancis dan Jerman"], jawaban: 1 },
    { id: 18, level: "NORMAL", pertanyaan: "Berikut ini yang BUKAN merupakan hak oktroi VOC adalah...", pilihan: ["Hak mencetak mata uang sendiri", "Hak mengangkat pegawai sendiri", "Hak mendirikan sekolah negeri", "Hak menyatakan perang dan damai"], jawaban: 2 },
    { id: 19, level: "NORMAL", pertanyaan: "Kebijakan ekstirpasi yang diterapkan VOC bertujuan untuk...", pilihan: ["Membagikan bibit rempah kepada petani secara gratis", "Menanam kembali pohon rempah di wilayah baru", "Menebang pohon rempah agar produksi tidak berlebihan sehingga harga tetap tinggi", "Melarang penanaman rempah di seluruh Nusantara"], jawaban: 2 },
    { id: 20, level: "NORMAL", pertanyaan: "Salah satu dampak ekonomi VOC yang paling dirasakan rakyat Maluku akibat kebijakan monopoli cengkih adalah...", pilihan: ["Produksi cengkih meningkat pesat tanpa batas", "Rakyat bebas menjual cengkih ke pedagang mana saja", "Harga cengkih meningkat drastis menguntungkan rakyat", "Harga cengkih dikendalikan sepihak oleh VOC sehingga rakyat merugi"], jawaban: 3 },
    { id: 21, level: "NORMAL", pertanyaan: "VOC memperoleh hak oktroi dari badan pemerintahan Belanda yang bernama...", pilihan: ["Volksraad", "Raad van Indie", "Staten-Generaal", "Heeren XVII"], jawaban: 2 },
    { id: 22, level: "NORMAL", pertanyaan: "Latar belakang utama pembentukan VOC adalah untuk mengatasi...", pilihan: ["Larangan berdagang dari Kerajaan Spanyol", "Kekurangan pelaut berpengalaman", "Persaingan tidak sehat antar pedagang Belanda sendiri", "Serangan bajak laut di Selat Malaka"], jawaban: 2 },
    { id: 23, level: "NORMAL", pertanyaan: "Gubernur Jenderal VOC diangkat berdasarkan hak oktroi yang memberi VOC kewenangan untuk...", pilihan: ["Membentuk parlemen di Batavia", "Mengangkat pejabat pemerintahan sendiri di wilayah kekuasaannya", "Menentukan raja yang berkuasa di Belanda", "Mengangkat raja-raja pribumi sebagai pegawai VOC"], jawaban: 1 },
    { id: 24, level: "NORMAL", pertanyaan: "Kebijakan Contingenten mewajibkan rakyat untuk...", pilihan: ["Menyerahkan hasil bumi dengan harga yang ditentukan VOC", "Bekerja secara paksa di perkebunan VOC", "Membayar pajak wajib berupa hasil bumi kepada VOC", "Membayar pajak berupa uang tunai kepada VOC"], jawaban: 2 },
    { id: 25, level: "NORMAL", pertanyaan: "Peristiwa pembantaian penduduk Kepulauan Banda oleh VOC dipimpin oleh...", pilihan: ["Pieter Both", "Antonio van Diemen", "Cornelis de Houtman", "Jan Pieterszoon Coen"], jawaban: 3 },
    { id: 26, level: "NORMAL", pertanyaan: "Kantor pusat VOC di Nusantara berkedudukan di kota...", pilihan: ["Ambon", "Malaka", "Batavia", "Banten"], jawaban: 2 },
    { id: 27, level: "NORMAL", pertanyaan: "Salah satu tujuan VOC adalah menghindari kerugian akibat persaingan harga rempah antar pedagang Belanda yang menyebabkan harga di Eropa...", pilihan: ["Ditentukan oleh Kerajaan Belanda", "Naik drastis karena kelangkaan", "Stabil sepanjang tahun", "Turun drastis karena kelebihan pasokan (over-supply)"], jawaban: 3 },
    { id: 28, level: "NORMAL", pertanyaan: "VOC berwenang mengangkat dan memberhentikan pegawainya sendiri berdasarkan hak oktroi yang disebut hak...", pilihan: ["Ekstirpasi", "Kontingenten", "Kepegawaian", "Segel"], jawaban: 2 },
    { id: 29, level: "NORMAL", pertanyaan: "Rakyat yang tidak mematuhi kebijakan monopoli VOC dapat dikenai hukuman berupa...", pilihan: ["Pembebasan dari kerja wajib", "Pemberian penghargaan", "Pengurangan pajak", "Penyitaan hasil panen dan hukuman fisik"], jawaban: 3 },
    { id: 30, level: "NORMAL", pertanyaan: "Salah satu dampak sosial VOC adalah munculnya kelompok penguasa lokal yang bekerja sama dengan VOC, dikenal dengan istilah...", pilihan: ["Pedagang independen", "Kaum bangsawan merdeka", "Bupati/priyayi kolaborator", "Rakyat jelata bebas pajak"], jawaban: 2 },

    // ===== HARD (15 soal) =====
    { id: 31, level: "HARD", pertanyaan: "Salah satu faktor pendorong lahirnya VOC adalah keberhasilan pelayaran Cornelis de Houtman ke Nusantara pada tahun...", pilihan: ["1619–1620", "1511–1512", "1595–1596", "1602–1603"], jawaban: 2 },
    { id: 32, level: "HARD", pertanyaan: "Tujuan VOC menyatukan kongsi dagang Belanda adalah agar harga rempah-rempah di pasar Eropa tidak...", pilihan: ["Ditentukan oleh pedagang Portugis", "Naik terlalu tinggi akibat monopoli tunggal", "Stabil karena permintaan tetap", "Jatuh akibat persaingan sesama pedagang Belanda"], jawaban: 3 },
    { id: 33, level: "HARD", pertanyaan: "Hak oktroi VOC yang memberi kewenangan untuk memiliki angkatan perang dan menyatakan perang secara mandiri disebut hak...", pilihan: ["Hak segel", "Hak preanger", "Hak untuk berperang (recht van oorlog)", "Hak ekstirpasi"], jawaban: 2 },
    { id: 34, level: "HARD", pertanyaan: "Sistem tanam wajib kopi di wilayah Priangan yang dijalankan VOC sejak akhir abad ke-17 dikenal dengan istilah...", pilihan: ["Cultuurstelsel", "Contingenten", "Preanger Stelsel", "Verplichte Leverantie"], jawaban: 2 },
    { id: 35, level: "HARD", pertanyaan: "Kebijakan monopoli VOC menyebabkan runtuhnya jalur perdagangan bebas yang sebelumnya dikuasai pedagang pribumi dari kerajaan...", pilihan: ["Ternate", "Banten", "Mataram Islam", "Makassar (Gowa-Tallo)"], jawaban: 3 },
    { id: 36, level: "HARD", pertanyaan: "Sebelum VOC terbentuk, perusahaan-perusahaan dagang Belanda yang saling bersaing dikenal dengan istilah...", pilihan: ["Handelscompagnie Independen", "Oost-Indische Genootschap", "Voorcompagnieën", "Kompeni Kecil"], jawaban: 2 },
    { id: 37, level: "HARD", pertanyaan: "Salah satu tujuan politik VOC di Nusantara, selain berdagang, adalah...", pilihan: ["Menyebarkan sistem pemerintahan demokrasi", "Membantu perluasan wilayah Kerajaan Inggris", "Menjalin aliansi militer dengan Kesultanan Mataram", "Menguasai wilayah strategis untuk kepentingan jalur pelayaran"], jawaban: 3 },
    { id: 38, level: "HARD", pertanyaan: "Berikut ini adalah hak oktroi VOC, KECUALI hak untuk...", pilihan: ["Mendirikan benteng pertahanan", "Mengadakan perjanjian dengan raja-raja lokal", "Mencetak mata uang sendiri", "Menguasai tanah jajahan atas nama pribadi Gubernur Jenderal"], jawaban: 3 },
    { id: 39, level: "HARD", pertanyaan: "Perbedaan mendasar antara kebijakan Contingenten dan Verplichte Leverantie terletak pada...", pilihan: ["Keduanya adalah istilah lain untuk pelayaran Hongi", "Contingenten dibayar dengan tenaga kerja, Verplichte Leverantie dengan uang", "Contingenten berlaku di Maluku saja, Verplichte Leverantie di Jawa saja", "Contingenten berupa pajak wajib hasil bumi, sedangkan Verplichte Leverantie berupa penyerahan hasil bumi dengan harga ditentukan VOC"], jawaban: 3 },
    { id: 40, level: "HARD", pertanyaan: "Perjanjian yang memaksa Kerajaan Gowa menerima monopoli dagang VOC dan mengakhiri perlawanan Sultan Hasanuddin adalah Perjanjian...", pilihan: ["Saragosa", "Tordesillas", "Giyanti", "Bongaya"], jawaban: 3 },
    { id: 41, level: "HARD", pertanyaan: "VOC memperoleh hak oktroi pertama kali dari Staten-Generaal Belanda untuk masa berlaku selama...", pilihan: ["Selamanya tanpa batas waktu", "10 tahun", "21 tahun", "50 tahun"], jawaban: 2 },
    { id: 42, level: "HARD", pertanyaan: "Selain aspek ekonomi, tujuan strategis VOC mendirikan benteng-benteng di wilayah Nusantara adalah untuk...", pilihan: ["Pusat penyebaran pendidikan formal", "Menjadi tempat tinggal permanen seluruh rakyat Belanda", "Membangun pusat pemerintahan kerajaan Belanda", "Melindungi jalur monopoli dagang dari pedagang saingan"], jawaban: 3 },
    { id: 43, level: "HARD", pertanyaan: "Hak oktroi VOC untuk memiliki mata uang sendiri bertujuan agar...", pilihan: ["Mata uang VOC menggantikan mata uang Spanyol secara global", "Mata uang VOC digunakan di seluruh Eropa", "VOC dapat membantu perekonomian kerajaan-kerajaan lokal", "VOC dapat mengendalikan sistem ekonomi di wilayah kekuasaannya"], jawaban: 3 },
    { id: 44, level: "HARD", pertanyaan: "Kebijakan pelayaran Hongi (Hongitochten) paling banyak diterapkan VOC di wilayah...", pilihan: ["Pulau Kalimantan", "Pulau Sumatra", "Pulau Jawa", "Kepulauan Maluku"], jawaban: 3 },
    { id: 45, level: "HARD", pertanyaan: "Bangkrutnya VOC pada akhir abad ke-18 turut dipicu oleh dampak kebijakan monopoli yang menyebabkan...", pilihan: ["Penurunan permintaan rempah di seluruh dunia secara total", "Kerja sama dagang yang terlalu adil dengan pribumi", "Kelebihan keuntungan yang tidak terkendali", "Korupsi internal dan biaya perang yang membengkak akibat mempertahankan monopoli"], jawaban: 3 }
];

const kartuKesempatan = [
    { teks: "Bantuan Dana VOC cair! Kamu mendapat 100 Gulden.", efekUang: 100 },
    { teks: "Kapalmu terkena badai. Biaya perbaikan -50 Gulden.", efekUang: -50 },
    { teks: "Pajak Pelabuhan! Bayar 150 Gulden kepada pemerintah.", efekUang: -150 },
    { teks: "Menjual rempah-rempah sukses besar! Dapat 200 Gulden.", efekUang: 200 }
];

const rooms = {};
const HARGA_BELI = 150;
const HARGA_UPGRADE = 100;
const TARIF_SEWA = { 1: 50, 2: 120, 3: 250 };

io.on('connection', (socket) => {

    socket.on('joinRoom', ({ nama, room, role, level, userId }) => {
        socket.join(room);
        socket.roomCode = room;
        socket.userId = userId;
        
        if (!rooms[room]) {
            rooms[room] = { status: 'WAITING', players: [], spectators: [], turnIndex: 0, kepemilikan: {} };
        }

        const currentRoom = rooms[room];

        if (role === 'PLAYER') {
            // Cek apakah player sudah ada sebelumnya (fitur RECONNECT / ANTI-REFRESH)
            let existingPlayer = currentRoom.players.find(p => p.userId === userId || p.nama === nama);

            if (existingPlayer) {
                // Perbarui socket ID player lama dengan socket ID baru setelah refresh
                const oldSocketId = existingPlayer.id;
                existingPlayer.id = socket.id;

                // Perbarui kepemilikan aset agar merujuk ke socket ID baru
                for (let pos in currentRoom.kepemilikan) {
                    if (currentRoom.kepemilikan[pos].pemilik === oldSocketId) {
                        currentRoom.kepemilikan[pos].pemilik = socket.id;
                    }
                }
                io.to(room).emit('logAktivitas', `🔄 ${nama} kembali ke permainan!`);
            } else {
                if (currentRoom.status === 'PLAYING') {
                    socket.emit('logAktivitas', `Game sudah dimulai, ${nama} masuk sebagai penonton.`);
                    currentRoom.spectators.push({ id: socket.id, userId, nama });
                } else {
                    currentRoom.players.push({ 
                        id: socket.id, 
                        userId: userId,
                        nama: nama, 
                        posisi: 0, 
                        uang: 1000, 
                        penjara: 0, 
                        level: level || 'normal',
                        jumlahKocok: 0 
                    });
                }
            }
        } else {
            currentRoom.spectators.push({ id: socket.id, userId, nama });
        }
        
        io.to(room).emit('updateLayar', currentRoom);
    });

    // FITUR TOMBOL KELUAR
    socket.on('leaveRoom', () => {
        const roomCode = socket.roomCode;
        if (!roomCode || !rooms[roomCode]) return;

        const room = rooms[roomCode];

        // Hapus aset properti pemain yang keluar
        for (let pos in room.kepemilikan) {
            if (room.kepemilikan[pos].pemilik === socket.id) {
                delete room.kepemilikan[pos];
            }
        }

        // Hapus dari daftar pemain / spectator
        room.players = room.players.filter(p => p.id !== socket.id);
        room.spectators = room.spectators.filter(s => s.id !== socket.id);

        if (room.players.length > 0) {
            if (room.turnIndex >= room.players.length) room.turnIndex = 0;
        }

        socket.leave(roomCode);
        io.to(roomCode).emit('logAktivitas', `🚪 Seorang pemain telah keluar dari permainan.`);
        
        if (room.players.length === 1 && room.status === 'PLAYING') {
            io.to(roomCode).emit('gameSelesai', room.players[0].nama);
        } else {
            io.to(roomCode).emit('updateLayar', room);
        }
    });

    socket.on('mulaiGame', () => {
        const room = rooms[socket.roomCode];
        if (room && room.status === 'WAITING') {
            if (room.players.length < 2) {
                socket.emit('logAktivitas', '❌ Butuh minimal 2 pemain untuk mulai!');
                return;
            }
            room.status = 'PLAYING';
            io.to(socket.roomCode).emit('logAktivitas', '🚀 PERMAINAN DIMULAI!');
            io.to(socket.roomCode).emit('updateLayar', room);
        }
    });

    socket.on('lemparDadu', () => {
        const room = rooms[socket.roomCode];
        if (!room || room.status !== 'PLAYING' || room.players.length === 0) return;

        const pemainAktif = room.players[room.turnIndex];
        if (pemainAktif.id !== socket.id) return;

        pemainAktif.jumlahKocok = (pemainAktif.jumlahKocok || 0) + 1;

        if (pemainAktif.jumlahKocok % 5 === 0 || pemainAktif.jumlahKocok % 6 === 0) {
            let targetLevel = (pemainAktif.level || 'normal').toUpperCase();
            const soalFiltered = bankSoal.filter(s => s.level === targetLevel);
            const soalAcak = soalFiltered.length > 0 ? soalFiltered[Math.floor(Math.random() * soalFiltered.length)] : bankSoal[0];
            
            socket.emit('tampilkanKuis', { soal: soalAcak, waktu: 25 });
            io.to(socket.roomCode).emit('logAktivitas', `❓ ${pemainAktif.nama} memicu Kuis Spesial (${targetLevel}) pada kocokan ke-${pemainAktif.jumlahKocok}!`);
            return;
        }

        let maxDadu = 2; 
        if (pemainAktif.level === 'easy') maxDadu = 1;
        if (pemainAktif.level === 'hard') maxDadu = 3;

        let totalAngkaDadu = 0;
        for(let i = 0; i < maxDadu; i++) {
            totalAngkaDadu += Math.floor(Math.random() * 6) + 1;
        }

        pemainAktif.posisi += totalAngkaDadu;

        if (pemainAktif.posisi > 39) {
            pemainAktif.posisi -= 40;
            pemainAktif.uang += 200; 
            io.to(socket.roomCode).emit('logAktivitas', `💰 ${pemainAktif.nama} melewati START, dapat 200 Gulden! (Dadu: ${totalAngkaDadu})`);
        } else {
            io.to(socket.roomCode).emit('logAktivitas', `🎲 ${pemainAktif.nama} mengocok dadu dan maju ${totalAngkaDadu} langkah.`);
        }

        const pos = pemainAktif.posisi;
        const kotakKuis = [2, 17, 33];
        const kotakKartu = [7, 22, 36];
        const KOTAK_MASUK_PENJARA = 30;
        
        if (pos === KOTAK_MASUK_PENJARA) {
            pemainAktif.posisi = 10;
            pemainAktif.penjara = 1;
            io.to(socket.roomCode).emit('logAktivitas', `👮 ${pemainAktif.nama} ditangkap VOC! Masuk penjara dan hilang 1 giliran.`);
            cekBangkrutDanLanjut(room, socket.roomCode);
            return;
        }

        if (kotakKuis.includes(pos)) {
            let targetLevel = (pemainAktif.level || 'normal').toUpperCase();
            const soalFiltered = bankSoal.filter(s => s.level === targetLevel);
            const soalAcak = soalFiltered.length > 0 ? soalFiltered[Math.floor(Math.random() * soalFiltered.length)] : bankSoal[0];
            socket.emit('tampilkanKuis', { soal: soalAcak, waktu: 25 });
            return;
        } 
        
        if (kotakKartu.includes(pos)) {
            const kartuAcak = kartuKesempatan[Math.floor(Math.random() * kartuKesempatan.length)];
            pemainAktif.uang += kartuAcak.efekUang;
            socket.emit('tampilkanKartu', kartuAcak.teks); // <-- SUDAH DIGANTI (Pakai socket.emit)
            io.to(socket.roomCode).emit('logAktivitas', `🃏 ${pemainAktif.nama} mendapat kartu: ${kartuAcak.teks}`);
            cekBangkrutDanLanjut(room, socket.roomCode);
            return;
        }
        
        if (pos !== 0 && pos !== 10 && pos !== 20) {
            const tanah = room.kepemilikan[pos];
            
            if (!tanah) {
                if (pemainAktif.uang >= HARGA_BELI) socket.emit('tawarkanBeli', { posisi: pos, harga: HARGA_BELI });
                else {
                    io.to(socket.roomCode).emit('logAktivitas', `❌ Uang ${pemainAktif.nama} tidak cukup untuk beli petak ${pos}.`);
                    cekBangkrutDanLanjut(room, socket.roomCode);
                }
                return;
            } else if (tanah.pemilik === pemainAktif.id) {
                if (tanah.level < 3 && pemainAktif.uang >= HARGA_UPGRADE) {
                    socket.emit('tawarkanUpgrade', { posisi: pos, harga: HARGA_UPGRADE, levelNext: tanah.level + 1 });
                    return;
                }
            } else {
                const biayaSewa = TARIF_SEWA[tanah.level];
                pemainAktif.uang -= biayaSewa;
                const bos = room.players.find(p => p.id === tanah.pemilik);
                if (bos) bos.uang += biayaSewa;
                io.to(socket.roomCode).emit('logAktivitas', `⚠️ ${pemainAktif.nama} bayar sewa ${biayaSewa}G ke ${bos ? bos.nama : 'Pemilik'}`);
            }
        }
        cekBangkrutDanLanjut(room, socket.roomCode);
    });

    socket.on('prosesBeli', (beli) => {
        const room = rooms[socket.roomCode];
        const p = room.players[room.turnIndex];
        if (beli && p.uang >= HARGA_BELI) {
            p.uang -= HARGA_BELI;
            room.kepemilikan[p.posisi] = { pemilik: p.id, level: 1 };
            io.to(socket.roomCode).emit('logAktivitas', `💰 ${p.nama} membeli properti Level 1!`);
        }
        cekBangkrutDanLanjut(room, socket.roomCode);
    });

    socket.on('prosesUpgrade', (upgrade) => {
        const room = rooms[socket.roomCode];
        const p = room.players[room.turnIndex];
        const tanah = room.kepemilikan[p.posisi];
        if (upgrade && p.uang >= HARGA_UPGRADE && tanah) {
            p.uang -= HARGA_UPGRADE;
            tanah.level += 1;
            io.to(socket.roomCode).emit('logAktivitas', `🏗️ ${p.nama} meningkatkan properti menjadi Level ${tanah.level}!`);
        }
        cekBangkrutDanLanjut(room, socket.roomCode);
    });

    socket.on('jawabKuis', ({ idSoal, indeksJawaban }) => {
        const room = rooms[socket.roomCode];
        const p = room.players[room.turnIndex];
        const soal = bankSoal.find(s => s.id === idSoal);

        if (soal && indeksJawaban === soal.jawaban) {
            p.uang += 100;
            io.to(socket.roomCode).emit('logAktivitas', `✅ Kuis Benar! ${p.nama} dapat 100G.`);
        } else {
            p.uang -= 100;
            io.to(socket.roomCode).emit('logAktivitas', `❌ Kuis Salah/Waktu Habis! ${p.nama} didenda 100G.`);
        }
        cekBangkrutDanLanjut(room, socket.roomCode);
    });

    function cekBangkrutDanLanjut(room, roomCode) {
        const p = room.players[room.turnIndex];
        
        if (p.uang <= 0) {
            io.to(roomCode).emit('logAktivitas', `☠️ ${p.nama} TELAH BANGKRUT!`);
            for (let k in room.kepemilikan) {
                if (room.kepemilikan[k].pemilik === p.id) delete room.kepemilikan[k];
            }
            room.players.splice(room.turnIndex, 1);
            
            if (room.players.length === 1) {
                io.to(roomCode).emit('gameSelesai', room.players[0].nama);
                return;
            }
            if (room.turnIndex >= room.players.length) room.turnIndex = 0;
            cekPenjara(room, roomCode); 
        } else {
            room.turnIndex = (room.turnIndex + 1) % room.players.length;
            cekPenjara(room, roomCode);
        }
    }

    function cekPenjara(room, roomCode) {
        let p = room.players[room.turnIndex];
        if (p.penjara > 0) {
            p.penjara -= 1;
            io.to(roomCode).emit('logAktivitas', `⏳ ${p.nama} terdiam di Penjara...`);
            room.turnIndex = (room.turnIndex + 1) % room.players.length;
            cekPenjara(room, roomCode); 
        } else {
            io.to(roomCode).emit('updateLayar', room);
        }
    }
});

const PORT = process.env.SERVER_PORT || 3000;
http.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));