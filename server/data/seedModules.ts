import type { PGPAUDModule } from '../../src/types/index.js';

export const SEED_MODULES: PGPAUDModule[] = [
  {
    id: 'modul-1-konsep-dasar',
    slug: 'konsep-dasar-paud',
    number: 1,
    title: 'Konsep Dasar Pendidikan Anak Usia Dini',
    shortDescription:
      'Memahami hakikat PAUD, tujuan strategis masa keemasan (golden age), prinsip pembelajaran berpusat pada anak, serta karakteristik unik anak usia 0-6 tahun.',
    estimatedMinutes: 25,
    colorAccent: '#8ED8F5',
    iconAsset: '/assets/items/mainan.png',
    learningObjectives: [
      'Menjelaskan pengertian dan landasan filosofis Pendidikan Anak Usia Dini (PAUD).',
      'Mengidentifikasi tujuan PAUD dalam mendukung tumbuh kembang holistik-integratif.',
      'Menerapkan prinsip-prinsip pembelajaran ramah anak usia dini di lingkungan belajar.',
      'Menganalisis karakteristik perkembangan anak usia 0-6 tahun sebagai dasar merancang aktivitas.',
    ],
    coreMaterial:
      'Pendidikan Anak Usia Dini (PAUD) adalah upaya pembinaan yang ditujukan kepada anak sejak lahir sampai dengan usia enam tahun melalui pemberian rangsangan pendidikan untuk membantu pertumbuhan dan perkembangan jasmani serta rohani agar anak memiliki kesiapan memasuki pendidikan lebih lanjut. Periode usia dini disebut masa keemasan (golden age) karena plastisitas otak berkembang sangat pesat dan fondasi karakter, literasi awal, serta kesehatan emosional terbentuk pada fase ini.',
    subtopics: [
      {
        id: 'm1-s1',
        title: 'Pengertian PAUD',
        content:
          'Berdasarkan UU Sistem Pendidikan Nasional No. 20 Tahun 2003, PAUD diselenggarakan melalui jalur formal (TK/RA), nonformal (KB/TPA/SPS), dan informal (pendidikan keluarga). PAUD bukan sekolah akademik yang memaksa anak menghafal, melainkan ekosistem stimulasi menyeluruh yang mencakup gizi, pengasuhan penuh kasih, perlindungan, serta stimulasi bermain edukatif.',
        paudApplication:
          'Guru menyambut anak di gerbang sekolah dengan sapaan hangat setinggi mata anak, memastikan rasa aman emosional sebelum kegiatan bermain dimulai.',
      },
      {
        id: 'm1-s2',
        title: 'Tujuan Pendidikan Anak Usia Dini',
        content:
          'Tujuan utama PAUD adalah membangun fondasi perkembangan anak secara holistik meliputi nilai agama & budi pekerti, jati diri, sosial emosional, fisik motorik, kognitif, bahasa, dan kreativitas seni. Tujuannya bukan menghasilkan anak yang cepat membaca secara mekanis, melainkan anak yang percaya diri, ingin tahu, berakhlak baik, dan mencintai proses belajar.',
        paudApplication:
          'Menyediakan pojok baca bergambar agar anak menumbuhkan minat literasi secara sukarela melalui gambar dan cerita, bukan paksaan mengeja.',
      },
      {
        id: 'm1-s3',
        title: 'Prinsip Pembelajaran Anak Usia Dini',
        content:
          'Prinsip inti pembelajaran PAUD meliputi: (1) Berorientasi pada kebutuhan dan tahap perkembangan anak; (2) Belajar melalui bermain yang bermakna; (3) Lingkungan kondusif, aman, dan kaya stimulasi; (4) Pembelajaran terpadu dan tematik; (5) Mengembangkan kecakapan hidup (life skills) sederhana; serta (6) Melibatkan kemitraan aktif orang tua.',
        paudApplication:
          'Mengubah kegiatan mengenal angka menjadi permainan "Toko Buah Mini" di mana anak menghitung jeruk mainan sambil berlatih antre dan mengucapkan terima kasih.',
      },
      {
        id: 'm1-s4',
        title: 'Karakteristik Anak Usia Dini',
        content:
          'Anak usia dini bersifat unik, aktif dan energik, memiliki rasa ingin tahu tinggi, imajinatif, egosentris (sedang belajar memahami sudut pandang orang lain), memiliki rentang konsentrasi singkat (sekitar 5-15 menit per kegiatan), serta belajar paling efektif melalui pengalaman konkret menggunakan pancaindra.',
        paudApplication:
          'Merancang durasi cerita maksimal 8-10 menit dengan properti boneka tangan atau kartu gambar agar perhatian anak tetap terjaga dan interaktif.',
      },
    ],
    activityExamples: [
      {
        title: 'Lingkaran Pagi & Kartu Emosi',
        ageGroup: '4-5 Tahun',
        steps: [
          'Duduk melingkar di karpet kelas bersama anak-anak.',
          'Tunjukkan kartu ekspresi wajah (senang, sedih, penasaran, bersemangat).',
          'Minta setiap anak menunjuk perasaannya hari ini dan menceritakan alasannya secara singkat.',
          'Tutup dengan lagu sapaan pagi yang ceria sebelum masuk sentra bermain.',
        ],
      },
    ],
    summary:
      'PAUD adalah pondasi tumbuh kembang anak pada masa keemasan yang menekankan stimulasi holistik melalui lingkungan aman, penuh kasih sayang, dan aktivitas bermain yang sesuai karakteristik alami anak usia dini.',
    reflectionPrompts: [
      'Bagaimana pengalaman Anda melihat perbedaan antara pembelajaran berpusat pada anak dan pembelajaran yang terlalu kaku?',
      'Langkah kecil apa yang dapat Anda lakukan sebagai calon pendidik PAUD untuk menciptakan suasana kelas yang ramah anak?',
    ],
    quiz: [
      {
        id: 'm1-q1',
        question: 'Mengapa usia 0-6 tahun disebut sebagai masa keemasan (golden age)?',
        options: [
          'Karena anak sudah mampu menghafal buku pelajaran sekolah dasar',
          'Karena perkembangan otak dan fondasi tumbuh kembang berlangsung sangat pesat',
          'Karena anak tidak memerlukan pendampingan orang tua lagi',
          'Karena semua anak memiliki kecepatan belajar yang identik',
        ],
        correctIndex: 1,
        explanation:
          'Pada usia 0-6 tahun, sambungan saraf otak berkembang sangat cepat sehingga stimulasi yang tepat membentuk fondasi kognitif, bahasa, sosial, dan karakter jangka panjang.',
      },
      {
        id: 'm1-q2',
        question: 'Manakah yang merupakan prinsip utama pembelajaran PAUD?',
        options: [
          'Menuntut semua anak duduk diam selama 60 menit penuh',
          'Memberikan ujian tulis harian sejak usia 4 tahun',
          'Belajar melalui bermain yang bermakna dan sesuai kebutuhan perkembangan anak',
          'Menyamakan hasil karya seni seluruh anak persis seperti contoh guru',
        ],
        correctIndex: 2,
        explanation:
          'Pembelajaran PAUD berpusat pada anak dengan bermain sebagai wahana belajar alami yang menstimulasi seluruh aspek perkembangan.',
      },
      {
        id: 'm1-q3',
        question: 'Karakteristik rentang konsentrasi anak usia dini umumnya bersifat...',
        options: [
          'Sangat panjang hingga 2 jam tanpa jeda',
          'Singkat sehingga membutuhkan kegiatan variatif, konkret, dan interaktif',
          'Hanya fokus saat mendengarkan ceramah tanpa gambar',
          'Tidak dipengaruhi oleh suasana lingkungan kelas',
        ],
        correctIndex: 1,
        explanation:
          'Rentang perhatian anak usia dini relatif singkat (sekitar 5-15 menit), sehingga guru perlu merancang transisi kegiatan yang aktif, konkret, dan menyenangkan.',
      },
    ],
    attachments: [
      {
        name: 'Panduan Ringkas Prinsip Pembelajaran PAUD.txt',
        url: '/api/modules/modul-1-konsep-dasar/handout',
        type: 'text/plain',
      },
    ],
    createdAt: '2026-01-05T08:00:00.000Z',
  },
  {
    id: 'modul-2-perkembangan-aud',
    slug: 'perkembangan-anak-usia-dini',
    number: 2,
    title: 'Perkembangan Anak Usia Dini',
    shortDescription:
      'Mengkaji lima domain utama perkembangan anak usia dini: kognitif, bahasa, motorik kasar & halus, sosial-emosional, serta nilai moral dan agama.',
    estimatedMinutes: 30,
    colorAccent: '#F5A7CE',
    iconAsset: '/assets/items/bahagia.png',
    learningObjectives: [
      'Menguraikan tahapan perkembangan kognitif dan bahasa anak usia dini.',
      'Membedakan stimulasi motorik kasar dan motorik halus secara tepat.',
      'Mengidentifikasi strategi pendampingan perkembangan sosial emosional anak.',
      'Mengintegrasikan pembiasaan nilai moral dan agama melalui keteladanan sehari-hari.',
    ],
    coreMaterial:
      'Perkembangan anak usia dini bersifat menyeluruh dan saling memengaruhi (interrelated). Ketika seorang anak bermain menyusun balok sambil bercerita dengan temannya, ia secara bersamaan melatih motorik halus, logika ruang (kognitif), kosakata (bahasa), berbagi giliran (sosial-emosional), serta sikap jujur dan sabar (moral).',
    subtopics: [
      {
        id: 'm2-s1',
        title: 'Perkembangan Kognitif',
        content:
          'Menurut Piaget, anak usia 2-7 tahun berada pada tahap praoperasional: anak mulai menggunakan simbol, berimajinasi, mengelompokkan benda berdasarkan warna/bentuk/ukuran, serta memahami sebab-akibat sederhana melalui eksplorasi benda nyata.',
        paudApplication:
          'Menyediakan permainan sortir kancing warna-warni atau eksperimen "Benda Tenggelam dan Terapung" di baskom air.',
      },
      {
        id: 'm2-s2',
        title: 'Perkembangan Bahasa',
        content:
          'Meliputi bahasa reseptif (menyimak & memahami instruksi/cerita), bahasa ekspresif (berbicara, bertanya, menceritakan kembali), serta keaksaraan awal (mengenal simbol gambar, bunyi huruf, dan arah membaca buku). Storytelling dwibahasa sangat efektif memperkaya kosakata sejak dini.',
        paudApplication:
          'Membacakan buku cerita bergambar secara dialogis (dialogic reading) dengan pertanyaan terbuka seperti "Menurutmu apa yang akan terjadi selanjutnya?".',
      },
      {
        id: 'm2-s3',
        title: 'Perkembangan Motorik',
        content:
          'Motorik kasar melibatkan otot besar seperti berlari, melompat, meniti garis lurus, dan melempar bola. Motorik halus melibatkan koordinasi mata dan otot jari kecil seperti meremas plastisin, meronce manik-manik, menggunting pola, dan memegang krayon dengan nyaman.',
        paudApplication:
          'Mengombinasikan senam gerak lagu di awal pagi (motorik kasar) diikuti aktivitas meronce kalung sedotan warna (motorik halus).',
      },
      {
        id: 'm2-s4',
        title: 'Perkembangan Sosial Emosional',
        content:
          'Anak belajar mengenali emosi diri (senang, sedih, marah, takut), menenangkan diri dengan bantuan orang dewasa (co-regulation), berempati terhadap teman, menunggu giliran, dan menyelesaikan konflik kecil menggunakan kata-kata.',
        paudApplication:
          'Membuat "Pojok Tenang" berisi bantal lembut dan gambar emosi dari cerita Malin Kundang agar anak belajar menamai perasaannya saat kesal.',
      },
      {
        id: 'm2-s5',
        title: 'Perkembangan Moral dan Agama',
        content:
          'Penanaman nilai spiritual dan moral anak usia dini dilakukan melalui pembiasaan konkret dan teladan hangat: berdoa sebelum kegiatan, mengucapkan tiga kata ajaib (tolong, maaf, terima kasih), menyayangi orang tua, serta merawat tanaman dan hewan.',
        paudApplication:
          'Menghubungkan pesan moral cerita rakyat seperti Malin Kundang dengan pembiasaan menyalami dan membantu orang tua di rumah.',
      },
    ],
    activityExamples: [
      {
        title: 'Eksplorasi 5 Domain lewat Cerita Interaktif',
        ageGroup: '4-6 Tahun',
        steps: [
          'Bacakan satu cerita rakyat selama 7 menit dengan ekspresi suara yang hidup.',
          'Minta anak menirukan gerakan tokoh (motorik kasar) lalu menggambar tokoh favorit (motorik halus).',
          'Diskusikan perasaan tokoh menggunakan kartu emosi (sosial emosional & moral).',
          'Hitung jumlah benda di halaman ilustrasi bersama (kognitif & bahasa).',
        ],
      },
    ],
    summary:
      'Lima aspek perkembangan anak usia dini (kognitif, bahasa, motorik, sosial emosional, serta moral dan agama) berkembang optimal bila distimulasi secara terpadu, konkret, dan penuh kasih.',
    reflectionPrompts: [
      'Domain perkembangan manakah yang paling sering terlupakan saat orang dewasa terlalu fokus pada kemampuan calistung?',
      'Bagaimana cerita anak dapat menstimulasi kelima domain perkembangan secara bersamaan?',
    ],
    quiz: [
      {
        id: 'm2-q1',
        question: 'Aktivitas meronce manik-manik dan membentuk plastisin terutama menstimulasi aspek...',
        options: ['Motorik kasar', 'Motorik halus', 'Refleks primitif', 'Hafalan abstrak'],
        correctIndex: 1,
        explanation:
          'Meronce dan membentuk plastisin melatih kekuatan jari-jari tangan serta koordinasi mata dan tangan (motorik halus).',
      },
      {
        id: 'm2-q2',
        question: 'Apa contoh pendampingan perkembangan sosial-emosional yang tepat saat anak sedang marah?',
        options: [
          'Memarahi anak agar langsung diam',
          'Menertawakan tangisan anak',
          'Memvalidasi perasaannya, membantu menenangkan diri, lalu mengajak mencari solusi',
          'Mengabaikan anak di pojok ruangan tanpa penjelasan',
        ],
        correctIndex: 2,
        explanation:
          'Pendampingan emosi (co-regulation) membantu anak mengenali perasaannya dan belajar mengekspresikan emosi secara sehat.',
      },
      {
        id: 'm2-q3',
        question: 'Teknik membacakan buku dengan menyisipkan pertanyaan terbuka kepada anak disebut...',
        options: ['Dialogic reading', 'Silent drilling', 'Speed testing', 'Monolog pasif'],
        correctIndex: 0,
        explanation:
          'Dialogic reading melibatkan anak secara aktif berdialog selama membaca sehingga perkembangan bahasa reseptif dan ekspresif meningkat pesat.',
      },
    ],
    attachments: [
      {
        name: 'Checklist Observasi 5 Aspek Perkembangan AUD.txt',
        url: '/api/modules/modul-2-perkembangan-aud/handout',
        type: 'text/plain',
      },
    ],
    createdAt: '2026-01-06T08:00:00.000Z',
  },
  {
    id: 'modul-3-strategi-pembelajaran',
    slug: 'strategi-pembelajaran-paud',
    number: 3,
    title: 'Strategi Pembelajaran PAUD',
    shortDescription:
      'Menguasai metode inti pengajaran PAUD: belajar melalui bermain, storytelling interaktif, pembelajaran berbasis proyek, tematik, dan eksplorasi.',
    estimatedMinutes: 30,
    colorAccent: '#FFD66B',
    iconAsset: '/assets/items/dengarkan.png',
    learningObjectives: [
      'Merancang kegiatan belajar melalui bermain yang terstruktur sekaligus fleksibel.',
      'Menerapkan teknik storytelling interaktif yang ramah anak usia dini.',
      'Menyusun alur pembelajaran berbasis proyek (PjBL) sederhana untuk PAUD.',
      'Mengintegrasikan pembelajaran tematik dan aktivitas eksplorasi lingkungan sekitar.',
    ],
    coreMaterial:
      'Strategi pembelajaran PAUD yang efektif menempatkan anak sebagai penjelajah aktif (active explorer) dan guru sebagai fasilitator yang peka. Alih-alih menyampaikan informasi satu arah, pendidik merancang pengalaman bermain, bercerita, berkarya, dan bereksplorasi yang membangkitkan rasa ingin tahu alami anak.',
    subtopics: [
      {
        id: 'm3-s1',
        title: 'Belajar Melalui Bermain',
        content:
          'Bermain adalah "pekerjaan" utama anak. Melalui bermain peran, bermain konstruktif (balok), dan bermain sensori, anak melatih regulasi diri, pemecahan masalah, kreativitas, dan kerja sama tanpa tekanan akademik.',
        paudApplication:
          'Membuka sentra "Pasar Nusantara" di mana anak berperan sebagai penjual dan pembeli menggunakan uang daun dan keranjang buah.',
      },
      {
        id: 'm3-s2',
        title: 'Storytelling (Bercerita Interaktif)',
        content:
          'Storytelling mengembangkan imajinasi, empati, rentang fokus, dan literasi awal. Gunakan intonasi variatif, kontak mata, gerak tubuh ekspresif, properti visual, serta jeda interaktif agar anak ikut menebak alur dan memilih solusi moral.',
        paudApplication:
          'Menggunakan cerita Malin Kundang di Kinder Story Space dengan mengajak anak memilih kostum, stiker perasaan, dan 3 akhir cerita yang penuh kasih.',
      },
      {
        id: 'm3-s3',
        title: 'Pembelajaran Berbasis Proyek (Project-Based Learning)',
        content:
          'Anak diajak mengeksplorasi satu topik nyata selama beberapa hari, misalnya "Membuat Kebun Mini Kelas". Tahapannya meliputi: memantik pertanyaan, merancang bersama, berkarya nyata, hingga memamerkan hasil proyek kepada orang tua.',
        paudApplication:
          'Proyek 5 hari "Perahu Kertas & Laut Bersih": anak mengamati benda terapung, membuat perahu dari kardus bekas, dan mempresentasikannya.',
      },
      {
        id: 'm3-s4',
        title: 'Pembelajaran Tematik',
        content:
          'Mengaitkan berbagai kegiatan bermain ke dalam satu tema dekat dengan dunia anak (contoh: Keluargaku, Hewan Kesayangan, Alam Semesta) sehingga anak membangun pemahaman yang utuh dan bermakna.',
        paudApplication:
          'Pada tema "Keluargaku", anak membaca cerita Malin Kundang, menggambar anggota keluarga, dan menyanyikan lagu "Kasih Ibu".',
      },
      {
        id: 'm3-s5',
        title: 'Aktivitas Eksplorasi',
        content:
          'Memberikan ruang anak mengamati langsung menggunakan kaca pembesar, daun kering, pasir, air, dan bahan alam (loose parts) agar keterampilan berpikir ilmiah awal tumbuh secara alami.',
        paudApplication:
          'Jalan santai eksplorasi halaman sekolah mencari 3 jenis daun berbeda tekstur, lalu mengurutkannya dari kecil ke besar.',
      },
    ],
    activityExamples: [
      {
        title: 'Sesi Storytelling 4 Langkah untuk Kelas PAUD',
        ageGroup: '3-6 Tahun',
        steps: [
          'Pemanasan: tunjukkan sampul buku dan tanyakan gambar apa yang anak lihat.',
          'Inti cerita: bacakan dengan intonasi berbeda untuk tiap tokoh dan gunakan gestur hangat.',
          'Jeda interaktif: ajak anak menebak pilihan baik yang bisa dilakukan tokoh.',
          'Tindak lanjut: hubungkan pesan cerita dengan aktivitas menggambar atau bermain peran.',
        ],
      },
    ],
    summary:
      'Kombinasi strategi bermain, storytelling interaktif, proyek nyata, pendekatan tematik, dan eksplorasi menjadikan ruang kelas PAUD hidup, bermakna, dan memicu kecintaan belajar sepanjang hayat.',
    reflectionPrompts: [
      'Bagaimana cara mengubah intonasi suara dan ekspresi wajah agar anak usia 4 tahun betah menyimak cerita?',
      'Proyek mini bertema lingkungan apa yang paling cocok untuk anak PAUD di daerah Anda?',
    ],
    quiz: [
      {
        id: 'm3-q1',
        question: 'Apa peran utama guru saat menerapkan strategi storytelling interaktif di kelas PAUD?',
        options: [
          'Membaca cepat agar buku segera selesai',
          'Melarang anak bertanya di tengah cerita',
          'Menghidupkan cerita dengan ekspresi, intonasi, dan pertanyaan dialogis yang melibatkan anak',
          'Meminta anak menyalin seluruh teks cerita ke buku tulis',
        ],
        correctIndex: 2,
        explanation:
          'Storytelling interaktif mengundang partisipasi aktif anak untuk mengamati gambar, menebak alur, dan merefleksikan nilai moral.',
      },
      {
        id: 'm3-q2',
        question: 'Manakah contoh penerapan pembelajaran berbasis proyek (PjBL) yang sesuai untuk PAUD?',
        options: [
          'Mengerjakan 50 soal matematika dalam satu hari',
          'Merancang dan merawat pot tanaman sayur kelas bersama selama seminggu lalu menceritakannya',
          'Menghafal definisi fotosintesis tingkat SMA',
          'Menonton televisi tanpa diskusi selama 2 jam',
        ],
        correctIndex: 1,
        explanation:
          'Proyek PAUD bersifat konkret, dekat dengan keseharian anak, melibatkan eksplorasi langsung, dan menghasilkan karya nyata.',
      },
    ],
    attachments: [
      {
        name: 'Template Skenario Storytelling PAUD.txt',
        url: '/api/modules/modul-3-strategi-pembelajaran/handout',
        type: 'text/plain',
      },
    ],
    createdAt: '2026-01-07T08:00:00.000Z',
  },
  {
    id: 'modul-4-media-pembelajaran',
    slug: 'media-pembelajaran-paud',
    number: 4,
    title: 'Media Pembelajaran PAUD',
    shortDescription:
      'Mengenal jenis-jenis media visual, audio, audiovisual, media digital interaktif, serta teknik merancang Alat Permainan Edukatif (APE) kreatif.',
    estimatedMinutes: 25,
    colorAccent: '#C9B9F5',
    iconAsset: '/assets/items/gambar.png',
    learningObjectives: [
      'Mengklasifikasikan media visual, audio, audiovisual, dan digital interaktif untuk PAUD.',
      'Menilai kriteria keamanan, estetika, dan kesesuaian usia pada media pembelajaran PAUD.',
      'Merancang ide media pembelajaran kreatif dari bahan ramah lingkungan maupun digital.',
    ],
    coreMaterial:
      'Media pembelajaran PAUD berfungsi menjembatani konsep abstrak menjadi pengalaman nyata yang mudah ditangkap pancaindra anak. Media yang baik harus aman (tidak tajam/beracun), berwarna cerah harmonis, mudah dipegang tangan kecil anak, tahan lama, dan merangsang imajinasi serta interaksi aktif.',
    subtopics: [
      {
        id: 'm4-s1',
        title: 'Media Visual',
        content:
          'Mencakup buku bergambar besar (big book), kartu flashcard kosakata, poster alfabet bergambar, diorama, dan papan flanel. Media visual memperkuat daya ingat anak karena anak usia dini sangat kuat dalam pemrosesan gambar.',
        paudApplication:
          'Menggunakan kartu ilustrasi karakter dan benda (rantang, perahu, baju adat) untuk permainan mencocokkan urutan alur cerita.',
      },
      {
        id: 'm4-s2',
        title: 'Media Audio',
        content:
          'Mencakup lagu anak, dongeng audio (audiobook), rekaman suara alam/hewan, serta narasi suara AI (text-to-speech). Media audio melatih keterampilan menyimak (listening comprehension), kepekaan ritme, dan pengucapan kosakata.',
        paudApplication:
          'Menggunakan fitur "Dengarkan Cerita" (AI Voice Narration) untuk mengenalkan pelafalan bahasa Indonesia dan bahasa Inggris secara bersamaan.',
      },
      {
        id: 'm4-s3',
        title: 'Media Audiovisual',
        content:
          'Menggabungkan unsur gambar bergerak dan suara, seperti video dongeng animasi pendek berdurasi 3-5 menit atau pertunjukan boneka dengan iringan musik. Penggunaannya wajib didampingi guru dengan diskusi aktif sebelum dan sesudah tayangan.',
        paudApplication:
          'Memutar klip pendek pengenalan hewan laut lalu mengajak anak menirukan gerakannya secara fisik.',
      },
      {
        id: 'm4-s4',
        title: 'Media Digital Interaktif',
        content:
          'Platform e-storybook interaktif seperti Kinder Story Space memungkinkan anak menyentuh pilihan cerita, mendengarkan narasi dua bahasa, dan berinteraksi dengan aman tanpa iklan yang mengganggu.',
        paudApplication:
          'Menampilkan e-book Malin Kundang di layar kelas atau tablet bersama orang tua untuk diskusi interaktif pemilihan akhir cerita.',
      },
      {
        id: 'm4-s5',
        title: 'Pengembangan Media Pembelajaran Kreatif',
        content:
          'Guru PAUD dapat memanfaatkan bahan alam dan barang bekas bersih (kardus, tutup botol, kain perca, stik es krim) menjadi Alat Permainan Edukatif (APE) kreatif yang hemat biaya dan mengajarkan kepedulian lingkungan.',
        paudApplication:
          'Membuat panggung boneka jari dari kotak sepatu bekas dan kertas warna untuk pementasan ulang cerita fabel.',
      },
    ],
    activityExamples: [
      {
        title: 'Membuat Panggung Cerita Mini dari Kardus Bekas',
        ageGroup: '4-6 Tahun',
        steps: [
          'Siapkan kotak kardus bersih, lubangi bagian depan seperti bingkai panggung.',
          'Hias latar belakang bersama anak menggunakan kertas biru laut dan awan putih.',
          'Tempel gambar tokoh cerita pada stik es krim yang halus ujungnya.',
          'Ajak anak menceritakan ulang alur cerita menggunakan panggung buatan sendiri.',
        ],
      },
    ],
    summary:
      'Pemilihan dan pengembangan media pembelajaran PAUD, baik konkret (APE) maupun digital interaktif, harus mengutamakan keamanan, keterlibatan aktif anak, dan keselarasan dengan tujuan perkembangan.',
    reflectionPrompts: [
      'Kriteria keamanan apa yang wajib diperiksa sebelum memberikan media buatan tangan kepada anak usia 3-4 tahun?',
      'Bagaimana mengombinasikan media digital interaktif dengan media konkret agar pengalaman belajar tetap seimbang?',
    ],
    quiz: [
      {
        id: 'm4-q1',
        question: 'Syarat terpenting dalam merancang Alat Permainan Edukatif (APE) untuk anak usia dini adalah...',
        options: [
          'Berharga sangat mahal dan diimpor',
          'Aman, tidak tajam/beracun, sesuai tahap usia, dan memicu aktivitas kreatif anak',
          'Hanya boleh dipegang oleh guru agar tidak rusak',
          'Berwarna gelap dan dipenuhi teks panjang',
        ],
        correctIndex: 1,
        explanation:
          'Keamanan fisik dan material, kesesuaian perkembangan, serta daya stimulasi kreatif merupakan prinsip utama APE PAUD.',
      },
      {
        id: 'm4-q2',
        question: 'Bagaimana penggunaan media digital interaktif yang tepat bagi anak usia dini?',
        options: [
          'Dibiarkan sendiri berjam-jam tanpa pendampingan',
          'Didampingi pendidik/orang tua secara interaktif dengan durasi terukur dan dikaitkan dengan aktivitas nyata',
          'Menggantikan seluruh aktivitas bermain fisik di luar ruangan',
          'Dipilih secara acak tanpa memeriksa kesesuaian usia',
        ],
        correctIndex: 1,
        explanation:
          'Co-viewing dan pendampingan aktif mengubah layar menjadi sarana dialog, literasi, dan inspirasi aktivitas nyata.',
      },
    ],
    attachments: [
      {
        name: 'Panduan Pembuatan APE Kreatif Ramah Anak.txt',
        url: '/api/modules/modul-4-media-pembelajaran/handout',
        type: 'text/plain',
      },
    ],
    createdAt: '2026-01-08T08:00:00.000Z',
  },
  {
    id: 'modul-5-perencanaan-pembelajaran',
    slug: 'perencanaan-pembelajaran-paud',
    number: 5,
    title: 'Perencanaan Pembelajaran PAUD',
    shortDescription:
      'Langkah sistematis merumuskan tujuan pembelajaran, menyusun RPPH/modul ajar, memilih media, melaksanakan asesmen autentik, dan mengevaluasi kegiatan.',
    estimatedMinutes: 30,
    colorAccent: '#8ED8F5',
    iconAsset: '/assets/items/tas.png',
    learningObjectives: [
      'Merumuskan tujuan pembelajaran PAUD yang terukur dan ramah anak.',
      'Menyusun rangkaian kegiatan pembukaan, inti, dan penutup secara runtut.',
      'Memilih media pembelajaran yang selaras dengan tujuan dan minat anak.',
      'Melaksanakan asesmen perkembangan autentik dan evaluasi pembelajaran berkelanjutan.',
    ],
    coreMaterial:
      'Perencanaan pembelajaran PAUD yang baik membantu guru menyiapkan lingkungan main yang kaya makna sekaligus tetap lentur mengikuti minat anak di kelas. Dalam Kurikulum Merdeka PAUD, perencanaan mencakup penentuan tujuan pembelajaran, alur kegiatan bermain, penyiapan media/bahan ajar, serta rencana asesmen autentik berbasis observasi.',
    subtopics: [
      {
        id: 'm5-s1',
        title: 'Tujuan Pembelajaran',
        content:
          'Tujuan pembelajaran dirumuskan berdasarkan Capaian Pembelajaran PAUD (Nilai Agama & Budi Pekerti, Jati Diri, Dasar Literasi & STEAM) menggunakan kata kerja yang dapat diamati saat anak bermain.',
        paudApplication:
          'Contoh tujuan: "Anak mampu menceritakan kembali pesan kasih sayang kepada orang tua dengan bahasanya sendiri setelah menyimak cerita Malin Kundang."',
      },
      {
        id: 'm5-s2',
        title: 'Penyusunan Kegiatan',
        content:
          'Struktur harian PAUD terdiri dari: (1) Penyambutan & Pembukaan (doa, sapaan, gerak lagu, pemantik cerita); (2) Kegiatan Inti (pilihan 3-4 ragam main yang merdeka dipilih anak); (3) Istirahat & Makan Sehat; serta (4) Penutup (recalling, refleksi perasaan, dan doa pulang).',
        paudApplication:
          'Menyediakan 3 pilihan ragam main setelah membaca cerita: menggambar sampul cerita, membangun perahu dari balok, atau bermain peran menyapa Ibu.',
      },
      {
        id: 'm5-s3',
        title: 'Pemilihan Media',
        content:
          'Media dipilih bukan sekadar hiasan, melainkan alat bantu pencapaian tujuan. Pastikan jumlah media memadai agar mengurangi perebutan serta mudah diakses secara mandiri oleh anak.',
        paudApplication:
          'Menyediakan krayon besar ergonomis, kertas gambar, dan buku cerita interaktif digital yang sudah dicek sebelum kelas dimulai.',
      },
      {
        id: 'm5-s4',
        title: 'Asesmen Perkembangan Anak',
        content:
          'Asesmen PAUD bersifat autentik dan non-tes! Guru menggunakan catatan anekdot, ceklis observasi, foto berseri, dan dokumentasi hasil karya anak untuk memahami kemajuan unik setiap individu tanpa memberi label angka kaku.',
        paudApplication:
          'Mencatat kutipan asli ucapan anak saat refleksi cerita sebagai bukti perkembangan bahasa dan empati dalam catatan anekdot.',
      },
      {
        id: 'm5-s5',
        title: 'Evaluasi Pembelajaran',
        content:
          'Setelah kelas selesai, guru mengevaluasi: apakah kegiatan memantik antusiasme anak? Apakah transisi berjalan lancar? Media apa yang perlu diperbaiki untuk pertemuan esok hari? Evaluasi mendorong peningkatan kualitas mengajar secara berkelanjutan.',
        paudApplication:
          'Menulis 3 poin refleksi harian guru di buku jurnal mengajar dan berbagi dokumentasi perkembangan positif kepada orang tua.',
      },
    ],
    activityExamples: [
      {
        title: 'Menyusun Mini-RPPH Bertema "Sayang Keluarga"',
        ageGroup: '5-6 Tahun (Kelompok B)',
        steps: [
          'Tetapkan 2 tujuan pembelajaran (budi pekerti & literasi bercerita).',
          'Rancang pembukaan 15 menit berupa storytelling Malin Kundang dwibahasa.',
          'Siapkan 3 ragam main inti (kartu ucapan, perahu lipat origami, permainan kartu emosi).',
          'Siapkan lembar catatan anekdot untuk mengamati 3-5 anak secara mendalam hari itu.',
        ],
      },
    ],
    summary:
      'Perencanaan pembelajaran PAUD menghubungkan tujuan, ragam main bermakna, pemilihan media tepat, asesmen autentik berbasis observasi, dan evaluasi reflektif demi layanan pendidikan anak usia dini yang berkualitas.',
    reflectionPrompts: [
      'Mengapa asesmen di PAUD lebih tepat menggunakan catatan anekdot dan hasil karya daripada tes tertulis?',
      'Bagaimana cara membuat ragam main inti tetap fleksibel ketika minat anak berkembang ke arah tak terduga?',
    ],
    quiz: [
      {
        id: 'm5-q1',
        question: 'Instrumen asesmen manakah yang paling sesuai untuk memotret perkembangan autentik anak usia dini?',
        options: [
          'Ujian pilihan ganda berbatas waktu 2 jam',
          'Catatan anekdot, ceklis observasi, foto berseri, dan dokumentasi hasil karya',
          'Peringkat nilai 1 sampai 30 di papan pengumuman',
          'Tes hafalan tanpa alat peraga',
        ],
        correctIndex: 1,
        explanation:
          'Asesmen autentik mengamati perilaku alami anak saat bermain dan berkarya sehingga menggambarkan tumbuh kembang secara jujur dan utuh.',
      },
      {
        id: 'm5-q2',
        question: 'Apa fungsi kegiatan "recalling" pada sesi penutup pembelajaran PAUD?',
        options: [
          'Memberikan hukuman bagi anak yang lambat',
          'Mengajak anak mengingat kembali pengalaman bermain, perasaan, dan pembelajaran hari itu',
          'Mengisi waktu luang tanpa tujuan',
          'Menyuruh anak menghafal jadwal pelajaran minggu depan',
        ],
        correctIndex: 1,
        explanation:
          'Recalling memperkuat daya ingat, kemampuan berbahasa ekspresif, serta refleksi diri anak terhadap kegiatan yang telah dilalui.',
      },
    ],
    attachments: [
      {
        name: 'Format Mini-RPPH & Catatan Anekdot PAUD.txt',
        url: '/api/modules/modul-5-perencanaan-pembelajaran/handout',
        type: 'text/plain',
      },
    ],
    createdAt: '2026-01-09T08:00:00.000Z',
  },
  {
    id: 'modul-6-literasi-digital-ai',
    slug: 'literasi-digital-teknologi-paud',
    number: 6,
    title: 'Literasi Digital dan Teknologi untuk PAUD',
    shortDescription:
      'Mengintegrasikan teknologi pendidikan sesuai usia, memanfaatkan AI secara etis sebagai pendamping guru, serta membangun sinergi pendampingan bersama orang tua.',
    estimatedMinutes: 25,
    colorAccent: '#FFD66B',
    iconAsset: '/assets/items/rekam.png',
    learningObjectives: [
      'Menjelaskan peran dan batas etis teknologi pendidikan pada anak usia dini.',
      'Menerapkan pedoman penggunaan media digital sesuai usia (age-appropriate screen time).',
      'Memanfaatkan Artificial Intelligence (AI) sebagai pendamping kreatif dalam merancang cerita & aktivitas PAUD.',
      'Merancang strategi pendampingan penggunaan teknologi yang sehat bersama guru dan orang tua.',
    ],
    coreMaterial:
      'Di era digital, literasi teknologi untuk PAUD bukan berarti membiarkan anak menggunakan gawai secara pasif, melainkan membekali pendidik dan orang tua kemampuan memilih konten berkualitas, mendampingi secara aktif, serta memanfaatkan teknologi seperti AI secara bijak untuk memperkaya media belajar kreatif. AI hanya berfungsi sebagai pendamping belajar: kehangatan relasi manusia dari guru, dosen, dan orang tua tetap tak tergantikan.',
    subtopics: [
      {
        id: 'm6-s1',
        title: 'Pengenalan Teknologi Pendidikan',
        content:
          'Teknologi pendidikan di PAUD mencakup buku cerita digital interaktif, audio pembelajaran, dokumentasi portofolio digital, hingga aplikasi perencanaan ajar bagi guru. Prinsip utamanya adalah teknologi menjadi alat bantu kreatif (active creation), bukan hiburan pasif (passive consumption).',
        paudApplication:
          'Guru memanfaatkan Kinder Story Space untuk menampilkan ilustrasi cerita berkualitas tinggi dan memutar narasi suara dwibahasa bersama anak.',
      },
      {
        id: 'm6-s2',
        title: 'Penggunaan Media Digital yang Sesuai Usia',
        content:
          'Merujuk rekomendasi WHO & AAP, anak usia 2-5 tahun idealnya memiliki durasi layar berkualitas tinggi maksimal 1 jam per hari dengan pendampingan aktif (co-use). Hindari konten cepat berkedip, penuh iklan, atau adegan menakutkan.',
        paudApplication:
          'Menetapkan sesi membaca buku digital 10-15 menit yang langsung dilanjutkan aktivitas non-layar seperti menggambar atau bermain peran.',
      },
      {
        id: 'm6-s3',
        title: 'Pemanfaatan AI dalam Pembelajaran',
        content:
          'Artificial Intelligence (AI) membantu mahasiswa PGPAUD dan guru menyusun variasi cerita ramah anak, menerjemahkan kosakata sederhana, merancang ide kegiatan bermain, dan membuat pertanyaan reflektif. Namun setiap keluaran AI WAJIB ditinjau ulang (human-in-the-loop) oleh pendidik untuk memastikan akurasi, nilai budaya, dan kesesuaian psikologis anak.',
        paudApplication:
          'Memanfaatkan Kinder AI Storyteller untuk menyusun variasi narasi cerita ramah anak, lalu meninjau dan menyesuaikan rancangannya dengan kondisi kelas nyata.',
      },
      {
        id: 'm6-s4',
        title: 'Pendampingan Teknologi oleh Guru dan Orang Tua',
        content:
          'Kemitraan sekolah dan keluarga sangat penting: sepakati jadwal bebas gawai saat makan dan sebelum tidur, pilih platform edukatif bebas iklan, serta ajak anak berdialog mengenai cerita yang dibaca bersama.',
        paudApplication:
          'Membagikan panduan ringkas "Tips Membaca Cerita Digital Bersama di Rumah" kepada orang tua setiap awal semester.',
      },
    ],
    activityExamples: [
      {
        title: 'Workshop Mini: Evaluasi Konten Digital Ramah Anak',
        ageGroup: 'Mahasiswa PGPAUD & Guru',
        steps: [
          'Pilih satu cerita digital atau ide aktivitas yang dihasilkan oleh Kinder AI.',
          'Periksa menggunakan 4 kriteria: keamanan emosi, kesederhanaan bahasa, nilai moral, dan potensi interaksi nyata.',
          'Revisi bagian yang masih terlalu panjang agar sesuai rentang fokus anak 4-6 tahun.',
          'Praktikkan hasilnya dalam simulasi microteaching bersama rekan sejawat.',
        ],
      },
    ],
    summary:
      'Teknologi dan AI membuka peluang besar untuk inovasi media pembelajaran PAUD jika digunakan secara seimbang, sesuai usia, didampingi secara hangat, dan selalu melalui tinjauan kritis pendidik.',
    reflectionPrompts: [
      'Mengapa materi atau cerita yang dihasilkan AI harus selalu ditinjau kembali oleh guru sebelum digunakan di kelas PAUD?',
      'Bagaimana cara Anda mengedukasi orang tua agar pendampingan gawai di rumah menjadi momen literasi bersama?',
    ],
    quiz: [
      {
        id: 'm6-q1',
        question: 'Bagaimana posisi yang tepat bagi Artificial Intelligence (AI) dalam pendidikan anak usia dini?',
        options: [
          'Menggantikan sepenuhnya peran guru dan dosen di kelas',
          'Berfungsi sebagai pendamping kreatif guru dan mahasiswa, dengan materi yang tetap wajib ditinjau pendidik',
          'Diberikan langsung kepada balita tanpa pengawasan',
          'Tidak boleh digunakan sama sekali bahkan untuk menyusun ide kegiatan',
        ],
        correctIndex: 1,
        explanation:
          'AI adalah alat bantu pendamping belajar dan perancang ide; kehangatan, penilaian pedagogis, dan tanggung jawab pendidikan tetap berada di tangan pendidik.',
      },
      {
        id: 'm6-q2',
        question: 'Prinsip "co-use" atau pendampingan aktif saat anak mengakses cerita digital berarti...',
        options: [
          'Orang dewasa duduk mendampingi, berdialog tentang gambar, dan mengaitkannya dengan kehidupan nyata',
          'Menyalakan gawai lalu meninggalkan anak agar tidak rewel',
          'Menambah volume suara setinggi mungkin',
          'Memutar video acak selama berjam-jam',
        ],
        correctIndex: 0,
        explanation:
          'Pendampingan aktif membuat pengalaman digital berubah menjadi momen komunikasi hangat dan stimulasi bahasa yang bermakna.',
      },
    ],
    attachments: [
      {
        name: 'Checklist Literasi Digital & Etika AI untuk Guru PAUD.txt',
        url: '/api/modules/modul-6-literasi-digital-ai/handout',
        type: 'text/plain',
      },
    ],
    createdAt: '2026-01-10T08:00:00.000Z',
  },
];
