
        // Fungsi untuk buka/tutup menu
        function toggleMenu() {
            document.getElementById("mySidebar").classList.toggle("active");
            document.getElementById("overlay").classList.toggle("active");
        }
        
    let ZINIX_USER_NAME = null;
    let chatMemory = JSON.parse(localStorage.getItem('zinix_memory')) || [];
    let LAST_TOPIC = "";
    let HAS_SHOWN_WELCOME = false;   
    
    function getKB() {
        var userName = ZINIX_USER_NAME || "bro";

        var faktaWow = [
            "Otak lu pake listrik 20 watt doang, sama kayak lampu tidur " + userName + " 🔥",
            "Jantung gurita ada 3 biji, darahnya biru " + userName + " 🗿",
            "Pisang itu berry, stroberi bukan berry " + userName + " 😂",
            "Kita gabisa bersin sambil melek " + userName + " 🗿",
            "Sehari di Venus lebih lama dari setahun di Venus " + userName + " 🔥"
        ];
        var randomFakta = faktaWow[Math.floor(Math.random() * faktaWow.length)];

        return {
            "tanya lain": "**Nih " + userName + ":**\n\n" + randomFakta + "\n\nMau bahas apa lagi? Bebas 😊",
            "ganti topik": "**Oke ganti " + userName + "!**\n\n" + randomFakta + "\n\nTanya apa aja, gas 🔥",
            "random": randomFakta,
            "perkalian": "**Cara Perkalian Susun " + userName + ":**\n\nContoh: 23 x 12\n```\n 23\n 12 x\n --\n 46\n 23\n ---\n 276\n```\nIntinya: kalikan satu-satu terus jumlahin. Mau latihan soal? 😎",
            "pembagian": "**Porogapit " + userName + ":**\n\nContoh: 144 : 12 = 12\n```\n 12\n12/144\n 12\n --\n 24\n --\n 0\n```\nKuncinya nebak angka yang pas dikali 🚀",
            "persen": "**Ngitung Persen " + userName + ":**\n\n**Rumus:** (Bagian / Total) x 100\n\n**Contoh Diskon:**\nBaju 200rb diskon 30%\n200.000 x 30/100 = 60.000\nBayar: 140.000\n\nGampang kan? 🗿",
            "ibukota": "**Ibukota Negara:**\n1. Indonesia: **Jakarta**\n2. Jepang: **Tokyo**\n3. AS: **Washington, D.C.**\n4. Inggris: **London**\n5. Prancis: **Paris**\n\nNegara mana lagi " + userName + "?",
            "jepang": "**Ibukota Jepang: Tokyo**\n\nKota terpadat + tercanggih. Surganya anime & teknologi " + userName + " 🗿",
            "gunung": "**Gunung Tertinggi: Everest** 8.848m\n\n**Indonesia:** Puncak Jaya 4.884m, ada saljunya " + userName + " 🔥",
            "bumi": "**Fakta Bumi " + userName + ":**\n\n1. **Bentuk:** Bulat pepat\n2. **Umur:** 4.5 miliar tahun\n3. **Kecepatan muter:** 1.670 km/jam tapi kita nggak kerasa 🗿",
            "planet": "**Info Planet " + userName + ":**\n1. **Terdekat Matahari:** Merkurius\n2. **Terbesar:** Jupiter\n3. **Cincin:** Saturnus\n4. **Paling panas:** Venus 471°C",
            "cahaya": "**Kecepatan Cahaya: 300.000 km/detik**\n\nDari Matahari ke Bumi cuma 8 menit " + userName + ".",
            "langit biru": "**Kenapa Langit Biru " + userName + "?**\n\nCahaya matahari ketabrak molekul udara. Warna biru gelombang pendek, jadi paling banyak nyebar ke mata kita.\n\nSore jadi jingga karena cahayanya lewat atmosfer lebih tebel 🗿",
            "jantung gurita": "**Kenapa Gurita 3 Jantung " + userName + "?**\n\n1. **2 jantung** buat mompa darah ke insang doang\n2. **1 jantung** buat mompa ke seluruh badan\n\nDarahnya biru karena pake tembaga, bukan besi kayak kita. Ribet emang hidupnya 😂🗿",
            "ai": "**Artificial Intelligence:**\n\nTeknologi biar mesin bisa belajar dari data & ngambil keputusan sendiri.\n\nDipake di filter TikTok, YouTube, sama saya ini " + userName + " 🚀",
            "html": "**HTML:**\n\n*HyperText Markup Language*. Kerangka dasar website " + userName + ".",
            "javascript": "**JavaScript:**\n\nBahasa program biar web bisa interaktif. Chat ini 100% jalan karena JS " + userName + " 😂",
            "lampu": "**Penemu Lampu: Thomas Alva Edison** 1879\n\nGagal 1000x tapi gas terus. Mental baja " + userName + " 🔥",
            "presiden": "**Presiden Indonesia: Prabowo Subianto**\n\n*Data 2026 ya " + userName + "* 😂",
            "cinta": "**Cinta Itu Apa, " + userName + "?**\n\nVersi Zinix: **Komitmen + Aksi + Sabar**\n\n1. **Komitmen:** Milih orang yang sama tiap hari, walau lagi nggak lucu 😂\n2. **Aksi:** Dibuktiin pake perbuatan, bukan gombal doang\n3. **Sabar:** Nerima kurangnya, bukan cari yang sempurna\n\nKalo cuma perasaan doang tanpa 3 itu, namanya naksir " + userName + " 🗿🔥\n\nLagi bucin ya?",
            "hidup": "**Hidup Itu Apa " + userName + "?**\n\nKata Zinix: **Kayak game, levelnya makin susah tapi skill lu juga naik**. Bug itu fitur, error itu guru 😂🗿\n\nJalanin aja, jangan AFK 🔥",
            "bahagia": "**Gimana Biar Bahagia " + userName + "?**\n\n**Rumus Zinix:**\n1. **Bersyukur:** Bandingin ke bawah, bukan ke atas mulu\n2. **Bergerak:** Badan sehat, pikiran ikut sehat\n3. **Berbagi:** Bikin orang lain senyum, lu auto senyum\n\nBahagia nggak nunggu kaya " + userName + ". Mulai dari hal kecil 💪",
            "motivasi": "**Buat " + userName + ":**\n\n> *'Mulai aja dulu. Sempurna itu jebakan. Yang penting jalan terus.'*\n\nLu udah ngoding sampe V3.3, berarti mental lu kuat 🔥",
            "sukses": "**3 Rumus Sukses " + userName + ":**\n\n1. **Mulai:** 1% aksi > 99% ide\n2. **Konsisten:** 30 menit/hari ngalahin 10 jam/bulan\n3. **Error = Data:** Debug hidup kayak debug kode 🗿",
            "galau": "**Protokol Anti Galau " + userName + ":**\n\n1. **Tulis:** Keluarin unek-unek ke kertas\n2. **Gerak:** Push up/jalan 10 menit\n3. **1 Win:** Beresin tugas kecil dulu\n\nLu nggak sendiri 💪",
            "pembuat": "**Developer Saya: Jainul**\n\nUmur 14 tahun. Dia yang ngoding saya dari 0 " + userName + " 🗿🔥",
            "siapa pembuatmu": "**Saya dibuat Jainul**\n\nAnak 14 tahun, founder Z-innovationix " + userName + " 🚀",
            "siapa kamu": "**Nama:** Z-innovationix\n**Panggilan:** Zinix\n**Versi:** V3.4 Pro\n\nDatabase V3.3 utuh + bisa browsing " + userName + " 🚀",
            "nama kamu": "Nama gua Zinix Cok 🗿 V3.7.1",
            "siapa kamu": "Gua Zinix 🗿 AI buatan lu",
            "apa itu ai": "AI = Artificial Intelligence / Kecerdasan Buatan Cok 🗿\n\nProgram komputer yg bisa mikir kyk manusia. Contohnya gua",
            "lagi bucin": "Lagi bucin ya? 😂 Cerita dong",
            "ya": "Wah iya kah 😂 Ceritain dong.",
            "sip": "Sip Cok 🔥",
            "ok": "Oke gass 🔥",
            "halo": "Halo juga Cok 🔥",
            "hai": "Hai Cok 🗿",
            "nggak papa": "**Owalah**. Kirain ada apa-apa 😂.\n\nAda yang mau kita bahas lagi? Sebutkan kalo ada Cok 😂",
            "nggak ada": "**Nggak papa** Cok!.\n\nKalo ada chat Zinix, Zinix siap membantu sebisanya 😂",
            "opo": "**Bahasa Indonesia aja** Cok\n\n**Zinix nggak ngerti** kalo **Bahasa daerahmu**" ,
            "opok o": "**Bahasa Indonesia aja Cok**\n\n**Zinix nggak ngerti** Kalo **Bahasa daerahmu**" ,
            "aparah": "**Bahasa Indonesia aja** Cok\n\n**Zinix nggak ngerti** Kalo **Bahasa daerahmu**" ,
            "what": "**Bahasa Indonesia aja** Cok.\n\n**Zinix nggak ngerti** Kalo **Bahasa daerahmu**",
            "ada": "**Sebutkan aja**, Zinix siap bantu sebisanya 😅",
            "santai": "Oke siap, Zinix masuk mode santai",
            "nix": "ada yang bisa Zinix bantu " + userName + " ?",
            "siapa jainul": "**Jainul adalah developer saya** " + userName + "\n\nKamu kenal Jainul " + userName + " ?",
            "Kenal": "Wah, iya! Gimana tingkah Jainul " + userName + " Apakah Jainul aneh/murung terus? 😂",
            "Begitulah": "Ada lanjutanya atau hanya gini aja?",
            "ngga usa": "Oke siap 😉.\n\nAda yang di bantu lagi? 😌", 
            "tingkah jainuk aneh": "Lah, kan 😂. Jainul tuh dari duluh suka gitu, dia aja nggak punya pacar meskipun di WA-nya banyak notif cewek yang akrab 😂.",
            "masa sih": "Ya, kan aku AInya 😎",
            "emangnya Jainul belum punya pacar": "Belum! Coba lu bujuk dia kalau dia mau 😌",
            "ngga": "Nggak papa sih " + userName + " 😂" 
            
         //Tambahi sendiri otaknya kalo mau biar pinter
         };
     }
   