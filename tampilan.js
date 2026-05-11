            //Disini tadi bagian "otak.js"
    
            // Fungsi untuk buka/tutup menu
        function toggleMenu() {
            document.getElementById("mySidebar").classList.toggle("active");
            document.getElementById("overlay").classList.toggle("active");
        }    
        
                    function showWelcomeCard(userName) {
        const chatContainer = document.getElementById('chat-container');
        const welcomeDiv = document.createElement('div');
        welcomeDiv.className = 'message ai-message welcome-card';
        welcomeDiv.innerHTML = `
            <b>Selamat join, ${userName}! 🎉</b><br><br>
            Lu udah resmi jadi temen ngobrol Zinix. Nggak usah formal, tanya apa aja bebas.<br><br>
            <b>Mau mulai dari mana?</b>
            <div class="menu-grid">
                <button class="menu-btn" onclick="quickAsk('gimana cara ngitung perkalian')">📊 Matematika</button>
                <button class="menu-btn" onclick="quickAsk('kenapa langit biru')">🔬 Sains</button>
                <button class="menu-btn" onclick="quickAsk('apa itu ai')">💻 Teknologi</button>
                <button class="menu-btn" onclick="quickAsk('ibukota jepang')">🌍 Geografi</button>
                <button class="menu-btn" onclick="quickAsk('cinta')">💖 Filosofi</button>
                <button class="menu-btn" onclick="quickAsk('random')">🎲 Fakta Random</button>
            </div>
        `;
        chatContainer.appendChild(welcomeDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        HAS_SHOWN_WELCOME = true;
    }

    function quickAsk(pertanyaan) {
    document.getElementById('userInput').value = pertanyaan;
    sendMessage();
}

function saveChat() {
    const chatContainer = document.getElementById("chat-container");
    if (chatContainer) {
        // Cara menyimpan chat
localStorage.setItem('riwayatChat', JSON.stringify(dataChat));

// Cara mengambil lagi saat aplikasi dibuka
let dataLama = JSON.parse(localStorage.getItem('riwayatChat'));

    }
}

       window.onload = function () {
    const splash = document.getElementById("splash");
    const chatContainer = document.getElementById("chat-container");
    const visited = localStorage.getItem("zinix_visited");
    const savedChat = localStorage.getItem("zinix_chat");
    
    if (!visited) {
        splash.style.display = "flex";
        setTimeout(() => {
            splash.classList.add("hide");
            const sapaan = `<div class="message ai-message">Halo! Saya Zinix 🗿🔥\n\nNama kamu siapa? 😊</div>`;
            chatContainer.innerHTML = sapaan;
            localStorage.setItem("zinix_visited", "true");
            saveChat();
        }, 3000);
    } else {
        splash.style.display = "none";
        if (savedChat) {
            chatContainer.innerHTML = savedChat;
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }
    }
};

// Tambahkan fungsi simpan ini jika belum ada atau ganti yang lama
function saveChat() {
    const chatContent = document.getElementById("chat-container").innerHTML;
    localStorage.setItem("zinix_chat", chatContent);
    if (typeof ZINIX_USER_NAME !== 'undefined' && ZINIX_USER_NAME) {
        localStorage.setItem("user_name", ZINIX_USER_NAME);
    }
}

    function saveToMemory(role, content) {
        chatMemory.push({ role: role, content: content });
        if (chatMemory.length > 10) chatMemory.shift();
    };
    
    function saveChat() {

    const chatContainer =
    document.getElementById("chat-container");

    localStorage.setItem(
        "zinix_chat",
        chatContainer.innerHTML
    );
}

    function cariDiKnowledgeBase(pesan) {
        const kb = getKB();
        pesan = pesan.toLowerCase().trim();

        const perintahSpesial = ["tanya lain", "ganti topik", "random", "lainnya", "yang lain", "topik lain"];
        for (let perintah of perintahSpesial) {
            if (pesan.includes(perintah)) return kb["tanya lain"];
        }

        const menuMap = {"1": "ibukota", "2": "bumi", "3": "ai", "4": "lampu", "5": "motivasi"};
        if (menuMap[pesan]) return kb[menuMap[pesan]];

        for (let kunci in kb) {
            if (pesan === kunci) return kb[kunci];
        }
        for (let kunci in kb) {
            let kataKunci = kunci.split(" ");
            if (kataKunci.length > 1) {
                let cocok = kataKunci.every(kata => pesan.includes(kata));
                if (cocok) return kb[kunci];
            }
        }
        for (let kunci in kb) {
            if (kunci.length > 4 && pesan.includes(kunci)) return kb[kunci];
            if (pesan.length > 4 && kunci.includes(pesan)) return kb[kunci];
        }
        return null;
    }

    function jawabBerdasarkanKonteks(pesan, userName) {
        pesan = pesan.toLowerCase();
        if ((pesan.includes("kenapa") || pesan.includes("kok") || pesan.includes("gimana")) && LAST_TOPIC) {
            if (LAST_TOPIC.includes("jantung gurita")) return getKB()["jantung gurita"];
            if (LAST_TOPIC.includes("langit biru")) return getKB()["langit biru"];
            if (LAST_TOPIC.includes("cinta")) return "**Kenapa cinta ribet " + userName + "?**\n\nKarena cinta itu ngelibatin 2 kepala, 2 ego, 2 trauma masa lalu 😂\n\nTapi justru di situ seninya. Kalo gampang namanya beli cilok 🗿🔥";
        }
        return null;
    }

    function jawabPertanyaanUmum(pesan, userName) {
        pesan = pesan.toLowerCase();
        if (pesan.includes("gimana") || pesan.includes("cara") || pesan.includes("bagaimana")) {
            if (pesan.includes("kali") || pesan.includes("perkalian")) return getKB()["perkalian"];
            if (pesan.includes("bagi") || pesan.includes("pembagian")) return getKB()["pembagian"];
            if (pesan.includes("persen") || pesan.includes("%")) return getKB()["persen"];
            return "**Caranya gini " + userName + ":**\n\n1. **Jelasin tujuannya** dulu\n2. **Pecah jadi step kecil** biar nggak pusing\n3. **Cari contoh** yang udah jadi\n4. **Praktek** langsung\n\nMau bikin apa " + userName + "? Biar saya detailkan 😊";
        }

        
        if (pesan.includes("apa itu") ||pesan.includes("kenapa") || pesan.includes("mengapa")) {
            return "**Saya belum ada data spesifiknya " + userName + " 😅**\n\nCoba tanya lebih spesifik.\n\nContoh:  `Kok bisa langit biru`, `apa itu javascript`\n\nAtau ketik `random` buat fakta wow 😂";
            }
        return null;
    }

    // FITUR BARU V3.4: BROWSING KALO DATABASE ZONK
    
    async function sendMessage() {
        const input = document.getElementById('userInput');
        const text = input.value.trim();
        const chatContainer = document.getElementById('chat-container');

        if (text!== "") {
            const userDiv = document.createElement('div');
            userDiv.className = 'message user-message';
            userDiv.innerText = text;
            chatContainer.appendChild(userDiv);
            input.value = "";
            saveToMemory("user", text);

            const typingDiv = document.createElement('div');
            typingDiv.className = 'message ai-message';
            typingDiv.id = 'typing';
            typingDiv.innerText = 'Overthinking';
            chatContainer.appendChild(typingDiv);
            chatContainer.scrollTop = chatContainer.scrollHeight;

            const aiDiv = document.createElement('div');
            aiDiv.className = 'message ai-message';
            let pesan = text.toLowerCase();
            let jawaban = "";

            var kataBukanNama = ["hai", "halo", "hi", "hey", "hallo", "p", "test", "tes", "oi", "anjir", "anjay", "anj", "wkwk", "wkwkwk", "lol", "bang", "bro", "cok", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "a", "b", "c", "d", "e", "f", ".", "Jancak"];

            // 1. KENALAN + WELCOME CARD V3.3
            if (!ZINIX_USER_NAME) {
                var polaNama = pesan.match(/(?:nama\s*(?:saya|aku|gue|ku|gw)\s*)(.+)/);
                if (polaNama && polaNama[1]) {
                    ZINIX_USER_NAME = polaNama[1].replace(/[^\w\s]/gi, '').trim();
                    ZINIX_USER_NAME = ZINIX_USER_NAME.charAt(0).toUpperCase() + ZINIX_USER_NAME.slice(1);
                    jawaban = "Salam kenal **" + ZINIX_USER_NAME + "**! 🚀\n\nUdah resmi jadi temen Zinix nih. Tanya apa? 😂";
                    aiDiv.innerHTML = jawaban.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
                    chatContainer.appendChild(aiDiv);
                    saveToMemory("ai", jawaban);
                    showWelcomeCard(ZINIX_USER_NAME);
                    document.getElementById('typing').remove();
                    chatContainer.scrollTop = chatContainer.scrollHeight;
                    return;
                }
                else if (pesan.length < 15 && pesan.indexOf(" ") === -1 && pesan.indexOf("?") === -1 && kataBukanNama.indexOf(pesan) === -1 && isNaN(pesan)) {
                    ZINIX_USER_NAME = text.trim();
                    ZINIX_USER_NAME = ZINIX_USER_NAME.charAt(0).toUpperCase() + ZINIX_USER_NAME.slice(1);
                    jawaban = "Siap **" + ZINIX_USER_NAME + "**!\n\nUdah join nih. Pilih menu di bawah ini ya!😊";
                    aiDiv.innerHTML = jawaban.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
                    chatContainer.appendChild(aiDiv);
                    saveToMemory("ai", jawaban);
                    showWelcomeCard(ZINIX_USER_NAME);
                    document.getElementById('typing').remove();
                    chatContainer.scrollTop = chatContainer.scrollHeight;
                    return;
                }
                else {
                    jawaban = "Kenalan duluh yuk. Dengan ketik 'nama saya...' ya?";
                }
            }
            // 2. CEK KONTEKS
            else if (jawabBerdasarkanKonteks(pesan, ZINIX_USER_NAME)) {
                jawaban = jawabBerdasarkanKonteks(pesan, ZINIX_USER_NAME);
            }
            // 3. DATABASE LU - PRIORITAS UTAMA
            else if (cariDiKnowledgeBase(pesan)) {
                jawaban = cariDiKnowledgeBase(pesan);
                LAST_TOPIC = jawaban;
            }
            // 4. MATEMATIKA
            else if (/^[\d\s\+\-\*\/\(\)\.x:]+$/.test(pesan) && /[\+\-\*\/x:]/.test(pesan)) {
                try {
                    let hitung = pesan.replace(/x/g, '*').replace(/:/g, '/');
                    let hasil = eval(hitung);
                    jawaban = "**Hasil:** `" + text + " = " + hasil + "`\n\nGampang " + ZINIX_USER_NAME + " 😎";
                } catch (e) { jawaban = "Format salah " + ZINIX_USER_NAME + " 😅 Contoh: `99 * 99`"; }
            }
            // 5. JAWAB UMUM
            else if (jawabPertanyaanUmum(pesan, ZINIX_USER_NAME)) {
                jawaban = jawabPertanyaanUmum(pesan, ZINIX_USER_NAME);
            }
                        // 6. MEMORI
            else if (pesan.includes("tadi") && (pesan.includes("nanya") || pesan.includes("Tadi gua tanya"))) {
                if (chatMemory.length >= 3) {
                    let lastUserMsg = chatMemory[chatMemory.length - 3].content;
                    jawaban = "Tadi lu nanya: **\"" + lastUserMsg + "\"** " + ZINIX_USER_NAME + " 🗿";
                } else {
                    jawaban = "Belum nanya apa-apa " + ZINIX_USER_NAME + " 😂";
                }
            }
            // 7. BIODATA
            else if ((pesan.includes("nama lengkap") && pesan.includes("kamu")) || pesan.includes("nama lu")) {
                jawaban = "**Nama:** Z-innovationix\n**Panggilan:** Zinix\n\nTugas saya nemenin lu " + ZINIX_USER_NAME;
            }
            else if ((pesan.includes("siapa") && pesan.includes("pembuat")) || pesan.includes("yang buat") || pesan.includes("developer")) {
                jawaban = "**Developer saya: Jainul**\n\n. Dia yang ngoding saya dari 0, DBA" + ZINIX_USER_NAME + " 🗿🔥"; //DBA adalah Dan bersama AI
            }
            // 8. SAPAAN
            else if (kataBukanNama.indexOf(pesan)!== -1) {
                jawaban = "Halo **" + ZINIX_USER_NAME + "**!\n\nAda yang bisa Zinix bantu hari ini? 😊";
            }
            // 9. KALO ZONK SEMUA → BARU BROWSING V3.4
else {
    const database = getKB(); // Simpan hasil fungsi ke variabel dulu
    const userSkrg = ZINIX_USER_NAME || "bro";
    
    jawaban = "Waduh saya belum paham itu " + userSkrg + " 😅\n\n" +
              "**Nih fakta random:**\n" + database["random"] + "\n\n" +
              "Coba tanya yang lain. Zinix masih belajar. Lu bisa kasih saran ke Jainul! 🔥";
}

            document.getElementById('typing').remove();
            aiDiv.innerHTML = jawaban.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
            chatContainer.appendChild(aiDiv);
            saveToMemory("ai", jawaban);
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }
    }

    function clearChat() {
        if(confirm("Hapus semua memori chat? Nanti Zinix akan tanya namamu lagi lhoh!\n\nYakin mau melanjutkan?")) {
            ZINIX_USER_NAME = null;
            chatMemory = [];
            HAS_SHOWN_WELCOME = false;
            LAST_TOPIC = "";
            document.getElementById('chat-container').innerHTML = '<div class="message ai-message">Hapus chat selesai.\n\nBoleh tau lagi siapa namamu? 😊</div>';
        }
    }
    
     function information() {
         if(confirm("Yakin mau Feedback? Kasih jawaban yang jujur saat Feedback, karena ini ada aturanya!\n\nZinix nanti bakal tanya nama lagi lhoh! Dan riwayat akan chat kamu akan bersih ke awal lagi. Tapi Zinix kasih alamat untuk feedbacknya.\n\nYakin mau melanjutkan? ")) {
           ZINIX_USER_NAME = null;
           chatMemory = [];
           HAS_SHOWN_WELCOME = false;
           LAST_TOPIC = "";
           
           const infoFeedback = "+6281239910572 | zinnovationix.work.chat@";
    
    navigator.clipboard.writeText(infoFeedback).then(() => {
        // Notifikasi kecil agar user tahu kalau sudah tersalin
        alert("Info feedback berhasil disalin ke papan klip! 😊");
    }).catch(err => {
        console.error('Gagal menyalin: ', err);
    });
}
          
document.getElementById('chat-container').innerHTML = '<div class="message ai-message">Ini adalah alamat Developer Z-innovationix:\n\nNomor Telepon:\n081239910582\n\nEmail:\nzinnovationix.work.chat@gmail.com\n\nDukung Developer Jainul!.</div> <div class="message ai-message">Boleh tahu lagi, siapa namamu? </div>';
      }
   
   
        function sapa() {
    alert("Terimasih telah mengunjungi Z-innovationix!\nKami sangat senang apabila ada yang pakai Zinix.\n\nAplikasi kami Z-innovationix sekarang rilis di web! Aplikasi ini belum sempurna, jadi kami meminta dukungan anda dengan cara feedback ke akun kami dan memberitahu kami apa yang seharusnya kami ada/perbaiki/tambahi. Kami sangat menghargai masukan anda.");
}
   
    function handleKeyPress(event) { if (event.key === "Enter") { sendMessage(); } } 
    
    //Aku tambahi
    function showWelcomeCard(nama) {
    const chatContainer = document.getElementById('chat-container');
    const cardDiv = document.createElement('div');
    cardDiv.className = 'message ai-message';
    cardDiv.style.border = "2px solid #00ffcc"; // Biar ada gaya kartu sedikit
    cardDiv.innerHTML = `
        <div style="text-align: center;">
            <h3>Selamat Datang, ${nama}! 🎊</h3>
            <p>Zinix siap menemani harimu. Ketik <b>"random"</b> untuk fakta unik!</p>
        </div>
    `;
    chatContainer.appendChild(cardDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}



