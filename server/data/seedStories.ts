import type { Story } from '../../src/types/index.js';

export const SEED_STORIES: Story[] = [
  {
    id: 'story-malin-kundang',
    slug: 'malin-kundang',
    title: 'Malin Kundang',
    titleEn: 'Malin Kundang: The Boy Who Remembered Home',
    category: 'Cerita Rakyat Nusantara',
    shortDescription:
      'Kisah interaktif ramah anak tentang Malin yang berlayar mengejar mimpi, belajar mengingat kasih sayang ibu, dan memilih pulang dengan hati yang rendah hati.',
    shortDescriptionEn:
      'A heartwarming, child-friendly interactive folktale about young Malin sailing to chase his dreams, remembering his mother’s love, and choosing humility and kindness.',
    moralMessage:
      'Menghormati dan menyayangi orang tua, selalu mengingat jasa ibu, serta tidak bersikap sombong walau sudah berhasil.',
    moralMessageEn:
      'Honor and love your parents, always remember their kindness, and stay humble no matter how successful you become.',
    ageRange: '4-6 Tahun',
    readingTimeMinutes: 7,
    coverImage: '/assets/malin-kundang/halaman-1.png',
    languages: ['id', 'en'],
    isPopular: true,
    isFeatured: true,
    createdAt: '2026-01-10T08:00:00.000Z',
    pages: [
      {
        pageNumber: 1,
        titleId: 'Pagi Cerah di Rumah Pinggir Pantai',
        titleEn: 'A Bright Morning by the Seaside Home',
        imageUrl: '/assets/malin-kundang/halaman-1.png',
        narrationId:
          'Di sebuah kampung kecil di tepi pantai yang biru, tinggallah seorang anak bernama Malin bersama ibunya yang sangat penyayang. Setiap pagi, Malin suka duduk di beranda rumah kayu sambil memandangi perahu yang berlayar di laut. Dari belakang, Ibu selalu datang membawa makanan hangat dengan senyum lembut. "Ayo makan dulu, Nak, supaya badanmu kuat," kata Ibu penuh kasih.',
        narrationEn:
          'In a peaceful little seaside village lived a cheerful boy named Malin with his loving mother. Every bright morning, Malin loved sitting on their wooden porch, watching boats glide across the sparkling blue sea. Behind him, Mother always brought a warm tray of food with a gentle smile. "Come eat first, dear, so you grow strong," she said warmly.',
        promptQuestionId: 'Siapa yang selalu menemani dan merawat Malin di rumah pinggir pantai?',
        promptQuestionEn: 'Who always cared for and stayed beside Malin at the seaside house?',
      },
      {
        pageNumber: 2,
        titleId: 'Bekal Rantang Penuh Kasih Ibu',
        titleEn: 'Mother’s Tiffin Box Full of Love',
        imageUrl: '/assets/malin-kundang/halaman-2.png',
        narrationId:
          'Suatu sore saat langit berwarna jingga keemasan, Malin berpamitan kepada Ibu untuk ikut berlayar belajar bekerja di negeri seberang. Malin membawa tas anyaman kesayangannya. Ibu menyiapkan rantang bunga bersusun tiga berisi masakan kesukaan Malin. "Hati-hati di perjalanan ya, Malin. Jangan lupa pulang dan selalu berbuat baik kepada semua orang," pesan Ibu sambil memeluk bekal itu ke tangan Malin.',
        narrationEn:
          'One golden sunset evening, Malin said goodbye to Mother to sail away and learn new skills across the sea. Malin wore his favorite woven sling bag. Mother handed him a three-tier floral tiffin box packed with his favorite home-cooked meals. "Stay safe on your journey, Malin. Never forget home, and always be kind," Mother whispered lovingly.',
        promptQuestionId: 'Benda istimewa apa yang diberikan Ibu sebagai bekal untuk Malin?',
        promptQuestionEn: 'What special gift did Mother hand Malin for his voyage?',
        interactionType: 'props-intro',
        choices: [
          {
            id: 'prop-rantang',
            labelId: 'Rantang Masakan Ibu',
            labelEn: 'Mother’s Floral Tiffin',
            descriptionId: 'Bekal makanan hangat buatan Ibu sebagai tanda kasih sayang.',
            descriptionEn: 'Warm homemade meals made by Mother as a token of love.',
            iconUrl: '/assets/items/rantang.png',
          },
          {
            id: 'prop-tas',
            labelId: 'Tas Anyaman Malin',
            labelEn: 'Malin’s Woven Bag',
            descriptionId: 'Tas sederhana tempat Malin menyimpan barang-barang pentingnya.',
            descriptionEn: 'A simple woven bag where Malin keeps his essentials.',
            iconUrl: '/assets/items/tas.png',
          },
          {
            id: 'prop-perahu',
            labelId: 'Perahu Berlayar',
            labelEn: 'Sailing Boat',
            descriptionId: 'Perahu kayu yang mengantar Malin menjelajahi lautan luas.',
            descriptionEn: 'The wooden boat carrying Malin across the wide ocean.',
            iconUrl: '/assets/items/pergi-lagi.png',
          },
        ],
      },
      {
        pageNumber: 3,
        titleId: 'Malin Tiba Kembali di Kampung Halaman',
        titleEn: 'Malin Returns to His Home Village',
        imageUrl: '/assets/malin-kundang/halaman-3-tidak-pakai.png',
        narrationId:
          'Bertahun-tahun berlalu. Malin tumbuh dewasa dan berhasil menjadi pedagang yang rajin hingga memiliki kapal besar yang penuh barang dagangan. Akhirnya, kapal Malin berlabuh kembali di dermaga kampung halamannya. Dari atas perahu, Malin memandangi rumah-rumah panggung, dermaga kayu, dan anak-anak yang bermain di pantai. Hatinya berdebar-debar menatap tempat masa kecilnya.',
        narrationEn:
          'Many years passed. Malin grew up and worked diligently until he became a successful trader with a sturdy wooden ship full of goods. At last, his ship anchored back at his home village pier. From the boat, Malin gazed at the stilt houses, wooden dock, and children playing on the shore. His heart beat softly as he looked at his childhood home.',
        promptQuestionId: 'Menurutmu, bagaimana perasaan Malin saat melihat kampung halamannya lagi?',
        promptQuestionEn: 'How do you think Malin felt seeing his home village again?',
        interactionType: 'outfit-toggle',
        choices: [
          {
            id: 'outfit-simple',
            labelId: 'Pakaian Sederhana',
            labelEn: 'Simple Outfit',
            descriptionId: 'Malin tampil sederhana sebelum mengenakan busana megahnya.',
            descriptionEn: 'Malin stands humbly in simple clothes before dressing up.',
            iconUrl: '/assets/items/tas.png',
            resultImage: '/assets/malin-kundang/halaman-3-tidak-pakai.png',
            resultNarrationId:
              'Malin berdiri di kapalnya dengan pakaian sederhana sambil mengingat masa kecilnya di desa pantai yang hangat.',
            resultNarrationEn:
              'Malin stood on his boat in simple clothes, quietly recalling his warm childhood days in the seaside village.',
          },
          {
            id: 'outfit-grand',
            labelId: 'Pakai Baju & Ikat Kepala Megah',
            labelEn: 'Wear Grand Attire & Headband',
            descriptionId: 'Pasangkan baju merah keemasan dan ikat kepala pedagang sukses untuk Malin.',
            descriptionEn: 'Dress Malin in his red-and-gold merchant outfit and golden headband.',
            iconUrl: '/assets/items/baju.png',
            resultImage: '/assets/malin-kundang/halaman-3-pakai-baju.png',
            resultNarrationId:
              'Malin mengenakan baju merah berselempang emas dan ikat kepala indah agar terlihat gagah saat turun ke dermaga.',
            resultNarrationEn:
              'Malin put on his crimson-and-gold traditional attire and golden headband to look dashing before stepping onto the pier.',
          },
          {
            id: 'outfit-headband',
            labelId: 'Ikat Kepala Emas',
            labelEn: 'Golden Headband',
            descriptionId: 'Ikat kepala adat berwarna emas yang dikenakan Malin saat pulang.',
            descriptionEn: 'The traditional golden headband Malin wears on his return.',
            iconUrl: '/assets/items/ikat-kepala.png',
            resultImage: '/assets/malin-kundang/halaman-3-pakai-baju.png',
            resultNarrationId:
              'Dengan ikat kepala emas yang rapi, Malin bersiap menyapa warga kampung dari dermaga kayu.',
            resultNarrationEn:
              'With his golden headband neatly wrapped, Malin prepared to greet the village from the wooden dock.',
          },
        ],
      },
      {
        pageNumber: 4,
        titleId: 'Berbusana Gagah di Dermaga Desa',
        titleEn: 'Dressed in Grand Attire at the Dock',
        imageUrl: '/assets/malin-kundang/halaman-3-pakai-baju.png',
        narrationId:
          'Kini Malin sudah mengenakan busana merah dan selendang keemasan lengkap dengan ikat kepalanya yang berkilau. Namun saat melihat pakaiannya yang mewah dan kapalnya yang besar, sejenak muncul rasa gugup di hati Malin. Ia bertanya-tanya apakah teman-teman dan orang-orang di kampung masih mengenalinya.',
        narrationEn:
          'Now Malin wore his grand red-and-gold attire along with his gleaming golden headband. Yet looking at his fine clothes and large ship, a tiny wave of nervousness crossed Malin’s heart. He wondered if everyone in his village would still recognize him.',
        promptQuestionId: 'Apakah pakaian yang mewah membuat kita boleh melupakan asal kita?',
        promptQuestionEn: 'Should wearing fancy clothes ever make us forget where we came from?',
      },
      {
        pageNumber: 5,
        titleId: 'Pertemuan Kembali dengan Ibu',
        titleEn: 'Reuniting with Mother on the Pier',
        imageUrl: '/assets/malin-kundang/halaman-4.png',
        narrationId:
          'Saat Malin melangkah turun ke dermaga kayu, seorang ibu berambut perak dengan kerudung kuning dan kebaya ungu berjalan cepat menghampirinya. "Malin... Nak, apakah itu benar kamu?" panggil Ibu dengan suara lembut dan mata berbinar penuh rindu. Malin terkejut dan terdiam sejenak karena ia merasa canggung dilihat banyak orang dengan pakaian megahnya.',
        narrationEn:
          'As Malin stepped onto the wooden dock, a silver-haired woman in a yellow headscarf and purple kebaya hurried toward him. "Malin... my son, is that really you?" Mother called softly, her eyes shining with longing. Startled, Malin froze for a moment, feeling shy and flustered in front of everyone.',
        promptQuestionId: 'Bagaimana sikap yang baik ketika bertemu orang tua setelah lama berpisah?',
        promptQuestionEn: 'What is the kindest way to greet our parents after being away for a long time?',
      },
      {
        pageNumber: 6,
        titleId: 'Mengingat Kasih Sayang Ibu',
        titleEn: 'Remembering Mother’s Loving Kindness',
        imageUrl: '/assets/malin-kundang/halaman-5.png',
        narrationId:
          'Air mata haru menetes di pipi Ibu. Ibu menggenggam kedua tangannya sambil berkata pelan, "Malin, Ibu selalu menunggumu pulang setiap hari." Seketika, terbayang kembali di benak Malin kenangan indah saat sore itu: Ibu menyerahkan rantang bunga dengan senyum penuh doa dan ayam kecil di dekat rumah kayu mereka. Hati Malin pun luluh. Ia sadar, keberhasilannya hari ini tidak pernah lepas dari doa dan cinta Ibu.',
        narrationEn:
          'Tears glistened on Mother’s cheeks as she clasped her hands and said gently, "Malin, I have waited for you to come home every single day." Suddenly, a warm memory flashed in Malin’s mind: that golden sunset when Mother handed him the floral tiffin box full of prayers, and the little rooster by their wooden home. Malin’s heart melted. He realized his success was only possible because of Mother’s love.',
        promptQuestionId: 'Ayo bantu Malin memilih! Apa yang sebaiknya Malin lakukan sekarang?',
        promptQuestionEn: 'Let’s help Malin decide! What is the right choice for Malin to make now?',
        interactionType: 'memory-choice',
        choices: [
          {
            id: 'choice-ingat',
            labelId: 'Ingat Rumah & Jasa Ibu',
            labelEn: 'Remember Home & Mother',
            descriptionId: 'Malin mengingat kasih sayang Ibu dan memilih bersikap rendah hati.',
            descriptionEn: 'Malin remembers Mother’s love and chooses humility.',
            iconUrl: '/assets/items/ingat.png',
            resultNarrationId:
              'Hebat! Malin memilih mengingat rumah masa kecilnya dan jasa Ibu. Anak yang baik tidak pernah melupakan kasih sayang orang tua.',
            resultNarrationEn:
              'Wonderful! Malin chose to remember his childhood home and Mother’s care. Good children always treasure their parents’ love.',
          },
          {
            id: 'choice-minta-maaf',
            labelId: 'Meminta Maaf & Memeluk Ibu',
            labelEn: 'Apologize & Hug Mother',
            descriptionId: 'Malin meminta maaf karena sempat ragu, lalu memeluk Ibu dengan hangat.',
            descriptionEn: 'Malin sincerely says sorry for hesitating and hugs Mother warmly.',
            iconUrl: '/assets/items/minta-maaf.png',
            resultNarrationId:
              'Pilihan penuh kasih! Dengan tulus Malin meminta maaf karena sempat terdiam gugup. Meminta maaf adalah tanda keberanian dan hati yang besar.',
            resultNarrationEn:
              'A loving choice! Malin gently apologized for hesitating. Saying sorry is a sign of courage and a big, kind heart.',
          },
          {
            id: 'choice-lupa',
            labelId: 'Kalau Lupa Rumah?',
            labelEn: 'What If He Forgets?',
            descriptionId: 'Wah, kalau sombong dan lupa Ibu, hati Ibu pasti sedih. Yuk pilih sikap yang lebih baik!',
            descriptionEn: 'Oh no, forgetting Mother would make her very sad. Let’s choose a kinder path!',
            iconUrl: '/assets/items/lupa.png',
            resultNarrationId:
              'Coba kita renungkan bersama: jika seseorang sombong dan melupakan ibunya, Ibu pasti sedih sekali. Malin belajar untuk segera sadar dan menghormati Ibu!',
            resultNarrationEn:
              'Let’s think together: if someone acts proud and forgets their mother, it hurts her heart deeply. Malin learned to pause, be humble, and honor his mother!',
          },
          {
            id: 'choice-pura-pura',
            labelId: 'Kalau Pura-Pura Tidak Lihat?',
            labelEn: 'What If He Pretends Not to See?',
            descriptionId: 'Berpura-pura tidak mengenal orang tua bukan sikap terpuji. Mari pilih memeluk Ibu!',
            descriptionEn: 'Pretending not to see our parents is unkind. Let’s choose to welcome Mother!',
            iconUrl: '/assets/items/pura-pura-tidak-lihat.png',
            resultNarrationId:
              'Berpura-pura tidak melihat orang tua membuat hati sendiri tidak tenang. Karena itu Malin menurunkan rasa gengsinya dan menyambut Ibu dengan senyuman!',
            resultNarrationEn:
              'Pretending not to see our parents only brings sadness. That is why Malin let go of his pride and welcomed Mother with a warm smile!',
          },
        ],
      },
      {
        pageNumber: 7,
        titleId: 'Pilih Akhir Cerita Penuh Kasih',
        titleEn: 'Explore the 3 Heartwarming Endings',
        imageUrl: '/assets/malin-kundang/halaman-6-ending-1.png',
        narrationId:
          'Dengan hati yang tulus, Malin memeluk ibunya erat-erat. "Maafkan Malin ya, Bu. Malin sangat rindu Ibu," ucap Malin. Ibu tersenyum bahagia. Yuk, jelajahi 3 akhir cerita hangat tentang kebersamaan Malin dan Ibunya!',
        narrationEn:
          'With a sincere and humble heart, Malin hugged his mother tightly. "I am sorry, Mother. I missed you so much," Malin said. Mother smiled joyfully. Come explore all 3 heartwarming endings of Malin and his Mother!',
        promptQuestionId: 'Dari ketiga akhir cerita di bawah ini, kegiatan mana yang paling ingin kamu lakukan bersama orang tuamu?',
        promptQuestionEn: 'Among these three heartwarming endings, which moment would you love to share with your parents?',
        interactionType: 'ending-choice',
        choices: [
          {
            id: 'ending-1',
            labelId: 'Akhir 1: Membantu Ibu di Rumah',
            labelEn: 'Ending 1: Helping Mother at Home',
            descriptionId: 'Malin membawakan keranjang sayur segar dan ayam kecil bersama Ibu.',
            descriptionEn: 'Malin carries a basket of fresh vegetables and the rooster home with Mother.',
            iconUrl: '/assets/malin-kundang/halaman-6-ending-1.png',
            resultImage: '/assets/malin-kundang/halaman-6-ending-1.png',
            resultNarrationId:
              'Akhir 1: Malin memilih membantu Ibu menyiapkan kebutuhan rumah. Dengan senyum lebar, Malin memanggul keranjang berisi sayuran segar, tomat merah, dan ayam kecil mereka menuju rumah pinggir pantai. Ibu tertawa gembira karena anaknya tetap rendah hati dan suka menolong.',
            resultNarrationEn:
              'Ending 1: Malin joyfully helped Mother carry home a big woven basket full of fresh vegetables, ripe tomatoes, and their friendly little rooster. Mother laughed happily, proud that her son remained humble and helpful.',
          },
          {
            id: 'ending-2',
            labelId: 'Akhir 2: Berlayar Bersama Ibu',
            labelEn: 'Ending 2: Sailing Together with Mother',
            descriptionId: 'Malin mengajak Ibu naik kapal megahnya melihat langit biru dan lautan.',
            descriptionEn: 'Malin takes Mother aboard his sailing ship to admire the blue sky and ocean.',
            iconUrl: '/assets/malin-kundang/halaman-6-ending-2.png',
            resultImage: '/assets/malin-kundang/halaman-6-ending-2.png',
            resultNarrationId:
              'Akhir 2: Malin mengajak Ibu naik ke atas kapal kayunya yang gagah. Sambil merangkul bahu Ibu dengan lembut, Malin menunjuk ke arah awan putih dan langit biru cerah. "Sekarang Ibu tidak perlu menunggu sendiri lagi, kita lihat indahnya lautan bersama-sama ya, Bu!" kata Malin penuh kebanggaan.',
            resultNarrationEn:
              'Ending 2: Malin invited Mother aboard his grand wooden sailing ship. Wrapping his arm gently around her shoulders, he pointed toward the fluffy white clouds and bright blue sky. "Now we can explore the beautiful ocean together, Mother!" Malin beamed.',
          },
          {
            id: 'ending-3',
            labelId: 'Akhir 3: Bercerita Saat Senja',
            labelEn: 'Ending 3: Sharing Stories at Sunset',
            descriptionId: 'Malin dan Ibu duduk hangat di beranda rumah menatap matahari terbenam.',
            descriptionEn: 'Malin and Mother sit side-by-side on the porch watching the golden sunset.',
            iconUrl: '/assets/malin-kundang/halaman-6-ending-3.png',
            resultImage: '/assets/malin-kundang/halaman-6-ending-3.png',
            resultNarrationId:
              'Akhir 3: Saat matahari sore mulai terbenam memantulkan cahaya emas di permukaan laut, Malin dan Ibu duduk berdampingan di beranda rumah kayu. Mereka berbincang hangat, mendengarkan cerita satu sama lain, dan bersyukur bisa kembali berkumpul dalam kasih sayang keluarga.',
            resultNarrationEn:
              'Ending 3: As the glowing sunset painted golden ripples across the calm ocean, Malin and Mother sat side-by-side on their wooden porch. They talked warmly, listened to each other’s stories, and felt grateful to be reunited in love.',
          },
        ],
      },
      {
        pageNumber: 8,
        titleId: 'Buku Refleksi & Pesan Sayang untuk Ibu',
        titleEn: 'Reflection Journal & Love Note for Mother',
        imageUrl: '/assets/malin-kundang/halaman-7.png',
        narrationId:
          'Cerita Malin Kundang selesai! Sekarang giliranmu bercerita. Bagaimana perasaanmu setelah membaca kisah Malin? Kamu bisa memilih stiker perasaan, menuliskan pesan sayang untuk orang tua, atau mengajak anak menggambar pengalaman baik bersama keluarga di buku catatan ini.',
        narrationEn:
          'Malin Kundang’s story is complete! Now it is your turn to share. How did you feel reading Malin’s journey? Pick an emotion sticker, write a sweet thank-you message to your parents, or invite children to draw a happy family memory together.',
        promptQuestionId: 'Pilih perasaanmu hari ini dan tulis satu pesan kebaikan untuk orang tuamu!',
        promptQuestionEn: 'Choose how you feel today and write one kind message for your parents!',
        interactionType: 'reflection-journal',
        choices: [
          {
            id: 'emo-bahagia',
            labelId: 'Bahagia',
            labelEn: 'Happy',
            iconUrl: '/assets/items/bahagia.png',
          },
          {
            id: 'emo-sedih',
            labelId: 'Terharu / Sedih',
            labelEn: 'Touched / Sad',
            iconUrl: '/assets/items/sedih.png',
          },
          {
            id: 'emo-marah',
            labelId: 'Tidak Suka Sikap Sombong',
            labelEn: 'Dislike Pride',
            iconUrl: '/assets/items/marah.png',
          },
          {
            id: 'emo-belum-tau',
            labelId: 'Masih Penasaran',
            labelEn: 'Still Curious',
            iconUrl: '/assets/items/belum-tau.png',
          },
        ],
      },
    ],
    comprehensionQuestions: [
      {
        questionId: 'Apa bekal yang diberikan Ibu kepada Malin sebelum ia berlayar?',
        questionEn: 'What meal box did Mother pack for Malin before he sailed?',
        hintId: 'Bentuknya bersusun tiga dan bermotif bunga!',
        hintEn: 'It has three tiers decorated with pretty flowers!',
      },
      {
        questionId: 'Mengapa kita harus selalu menghormati dan menyayangi orang tua?',
        questionEn: 'Why should we always honor and love our parents?',
        hintId: 'Ingat siapa yang selalu merawat dan mendoakan kita setiap hari.',
        hintEn: 'Think about who cares and prays for us every single day.',
      },
      {
        questionId: 'Hal baik apa yang bisa kamu lakukan hari ini untuk membantu Ibu atau Ayah?',
        questionEn: 'What is one kind thing you can do today to help Mom or Dad?',
        hintId: 'Contohnya merapikan mainan, mengucapkan terima kasih, atau memeluk mereka.',
        hintEn: 'For example, tidying toys, saying thank you, or giving a warm hug.',
      },
    ],
    postReadingActivities: [
      {
        id: 'act-mk-1',
        titleId: 'Kartu Ucapan Terima Kasih untuk Orang Tua',
        titleEn: 'Thank-You Card for Parents',
        descriptionId:
          'Ajak anak menggambar rumah atau rantang kesukaan lalu menempelkan stiker bintang sebagai hadiah terima kasih untuk Ibu/Ayah.',
        descriptionEn:
          'Invite children to draw a home or favorite meal and decorate it with star stickers as a thank-you gift for Mom or Dad.',
      },
      {
        id: 'act-mk-2',
        titleId: 'Bermain Peran "Pulang dengan Ramah"',
        titleEn: 'Roleplay: "Coming Home with Kindness"',
        descriptionId:
          'Latih anak mempraktikkan sapaan sopan, meminta maaf saat berbuat salah, dan menawarkan bantuan sederhana di rumah.',
        descriptionEn:
          'Practice polite greetings, sincere apologies, and offering simple help at home through playful classroom roleplay.',
      },
    ],
  },
  {
    id: 'story-kancil-buaya',
    slug: 'kancil-buaya',
    title: 'Kancil dan Buaya',
    titleEn: 'The Clever Mousedeer and the Crocodiles',
    category: 'Fabel',
    shortDescription:
      'Petualangan si Kancil cerdik yang menggunakan akal sehat dan sopan santun untuk menyeberangi sungai yang dijaga para buaya.',
    shortDescriptionEn:
      'The adventure of clever little Kancil who uses quick thinking and calmness to safely cross a tropical river lined with crocodiles.',
    moralMessage: 'Kecerdikan, tetap tenang saat menghadapi masalah, dan berpikir sebelum bertindak.',
    moralMessageEn: 'Cleverness, staying calm under pressure, and thinking carefully before acting.',
    ageRange: '3-6 Tahun',
    readingTimeMinutes: 5,
    coverImage: '/assets/covers/kancil-dan-buaya.svg',
    languages: ['id', 'en'],
    isPopular: true,
    isFeatured: false,
    createdAt: '2026-01-12T08:00:00.000Z',
    pages: [
      {
        pageNumber: 1,
        titleId: 'Kebun Buah di Seberang Sungai',
        titleEn: 'The Fruit Orchard Across the River',
        imageUrl: '/assets/covers/kancil-dan-buaya.svg',
        narrationId:
          'Di tepi hutan tropis yang rindang, Kancil berjalan santai sambil bersenandung riang. Di seberang sungai yang jernih, tampak pohon-pohon buah segar berwarna merah dan kuning yang ranum. Namun sungai itu cukup lebar dan di dalamnya ada beberapa buaya besar sedang berjemur.',
        narrationEn:
          'At the edge of a lush tropical forest, little Kancil trotted happily while humming a tune. Across the sparkling river stood fruit trees full of ripe red and golden fruits. The river was wide, and several big crocodiles were sunbathing in the water.',
        promptQuestionId: 'Mengapa Kancil tidak langsung melompat ke dalam sungai?',
        promptQuestionEn: 'Why didn’t Kancil jump straight into the river?',
      },
      {
        pageNumber: 2,
        titleId: 'Berpikir Tenang Mencari Ide',
        titleEn: 'Thinking Calmly for a Smart Idea',
        imageUrl: '/assets/covers/kancil-dan-buaya.svg',
        narrationId:
          'Kancil tidak panik. Ia duduk sebentar di bawah pohon, menarik napas, lalu tersenyum karena mendapat ide cemerlang. "Halo Pak Buaya! Aku membawa kabar gembira, Raja Hutan ingin membagikan hadiah buah lezat untuk kalian. Ayo berbaris rapi dari tepi sini sampai seberang supaya aku bisa menghitung jumlah kalian!" seru Kancil ramah.',
        narrationEn:
          'Kancil did not panic. He paused under a shady tree, took a calm breath, and smiled with a bright idea. "Hello, Crocodile Friends! The Forest King wants to share a big feast with all of you. Please line up neatly from bank to bank so I can count every single one of you!" Kancil called cheerfully.',
        promptQuestionId: 'Bagaimana cara Kancil mengajak para buaya bekerja sama?',
        promptQuestionEn: 'How did Kancil persuade the crocodiles to line up neatly?',
      },
      {
        pageNumber: 3,
        titleId: 'Satu, Dua, Tiga... Lompat!',
        titleEn: 'One, Two, Three... Hop!',
        imageUrl: '/assets/covers/kancil-dan-buaya.svg',
        narrationId:
          'Para buaya segera berbaris rapi membentuk jembatan alami melintasi sungai. Dengan langkah ringan, Kancil melompat sambil berhitung bersama anak-anak: "Satu... dua... tiga... empat... lima!" Setiap lompatan membuat Kancil semakin dekat ke tepi seberang.',
        narrationEn:
          'The crocodiles quickly formed a neat floating bridge right across the river. With light, nimble steps, Kancil hopped while counting aloud: "One... two... three... four... five!" With every hop, Kancil came closer to the sunny opposite bank.',
        promptQuestionId: 'Ayo ikut berhitung dari 1 sampai 5 seperti Kancil!',
        promptQuestionEn: 'Let’s count together from 1 to 5 just like Kancil!',
      },
      {
        pageNumber: 4,
        titleId: 'Sampai dengan Selamat dan Bijak',
        titleEn: 'Safe Across and Wise at Heart',
        imageUrl: '/assets/covers/kancil-dan-buaya.svg',
        narrationId:
          'Hop! Kancil berhasil mendarat di tepi sungai seberang dengan selamat. Ia melambaikan tangan sambil berterima kasih karena para buaya mau berbaris tertib. Kancil pun berbagi beberapa buah matang yang jatuh di pinggir sungai agar semua tetap rukun. Berpikir tenang selalu membantu kita menemukan jalan keluar yang cerdas!',
        narrationEn:
          'Hop! Kancil landed safely on the opposite riverbank. He waved and thanked the crocodiles for lining up so neatly, then tossed a few ripe fallen fruits near the shore so everyone stayed friendly. Calm thinking always helps us find smart solutions!',
      },
    ],
    comprehensionQuestions: [
      {
        questionId: 'Apa yang dilakukan Kancil sebelum menyeberang sungai?',
        questionEn: 'What did Kancil do before crossing the river?',
        hintId: 'Ia duduk tenang dan berpikir mencari ide.',
        hintEn: 'He stayed calm and thought of a clever plan.',
      },
    ],
    postReadingActivities: [
      {
        id: 'act-kb-1',
        titleId: 'Lompat Berhitung Bantal Sungai',
        titleEn: 'Counting River-Stone Hops',
        descriptionId: 'Susun 5-10 alas busa di lantai kelas dan ajak anak melompat sambil berhitung lantang.',
        descriptionEn: 'Place 5-10 soft mats across the classroom floor and let children hop while counting aloud.',
      },
    ],
  },
  {
    id: 'story-kura-kura-kelinci',
    slug: 'kura-kura-kelinci',
    title: 'Kura-Kura dan Kelinci',
    titleEn: 'The Tortoise and the Hare',
    category: 'Fabel',
    shortDescription:
      'Lomba lari ceria di padang bunga yang mengajarkan pentingnya ketekunan, fokus, dan tidak meremehkan teman lain.',
    shortDescriptionEn:
      'A cheerful meadow race teaching children the value of steady perseverance, focus, and never underestimating others.',
    moralMessage: 'Ketekunan, usaha yang konsisten, dan tidak meremehkan kemampuan orang lain.',
    moralMessageEn: 'Perseverance, steady effort, and never looking down on others.',
    ageRange: '3-6 Tahun',
    readingTimeMinutes: 5,
    coverImage: '/assets/covers/kura-kura-dan-kelinci.svg',
    languages: ['id', 'en'],
    isPopular: true,
    isFeatured: false,
    createdAt: '2026-01-14T08:00:00.000Z',
    pages: [
      {
        pageNumber: 1,
        titleId: 'Kelinci yang Lincah dan Kura-Kura yang Sabar',
        titleEn: 'Swift Hare and Patient Tortoise',
        imageUrl: '/assets/covers/kura-kura-dan-kelinci.svg',
        narrationId:
          'Di padang rumput penuh bunga aster, Kelinci terkenal sangat cepat berlari. Suatu pagi, ia mengajak Kura-Kura berlomba sampai ke pita garis akhir di dekat pohon besar. Walau langkahnya pelan, Kura-Kura tersenyum ramah dan menerima ajakan lomba dengan semangat.',
        narrationEn:
          'In a sunny daisy meadow, Hare was famous for running super fast. One morning, he invited Tortoise to a friendly race to the ribbon finish line by the big tree. Even though his steps were slow, Tortoise smiled kindly and accepted with cheerful spirit.',
      },
      {
        pageNumber: 2,
        titleId: 'Langkah Pelan Tapi Pasti',
        titleEn: 'Slow and Steady Steps',
        imageUrl: '/assets/covers/kura-kura-dan-kelinci.svg',
        narrationId:
          'Begitu peluit berbunyi, Kelinci melesat jauh di depan! Karena merasa sudah pasti menang, Kelinci berhenti di bawah pohon rindang untuk tidur siang. Sementara itu, Kura-Kura terus melangkah satu demi satu tanpa menyerah dan tetap fokus menatap garis akhir.',
        narrationEn:
          'When the whistle blew, Hare zoomed far ahead! Feeling certain he would win, Hare stopped beneath a shady tree for a long nap. Meanwhile, Tortoise kept walking step by step without giving up, keeping his eyes on the finish line.',
      },
      {
        pageNumber: 3,
        titleId: 'Garis Akhir dan Persahabatan Baru',
        titleEn: 'The Finish Line and a Kinder Friendship',
        imageUrl: '/assets/covers/kura-kura-dan-kelinci.svg',
        narrationId:
          'Saat Kelinci terbangun, ia melihat teman-teman bersorak gembira, Kura-Kura baru saja menyentuh pita garis akhir! Kelinci segera berlari menyalami Kura-Kura. "Selamat ya, Kura-Kura! Aku belajar hari ini untuk tidak sombong dan tidak meremehkan teman," ucap Kelinci tulus.',
        narrationEn:
          'When Hare woke up, everyone was cheering, Tortoise had just crossed the ribbon finish line! Hare jogged over and shook Tortoise’s hand. "Congratulations, Tortoise! Today I learned not to boast or underestimate my friends," Hare said warmly.',
      },
    ],
    comprehensionQuestions: [
      {
        questionId: 'Mengapa Kura-Kura bisa mencapai garis akhir lebih dulu?',
        questionEn: 'Why did Tortoise reach the finish line first?',
        hintId: 'Karena ia tekun dan tidak berhenti berusaha.',
        hintEn: 'Because he stayed steady and never gave up.',
      },
    ],
    postReadingActivities: [
      {
        id: 'act-kk-1',
        titleId: 'Jalan Keseimbangan Pelan Tapi Pasti',
        titleEn: 'Slow-and-Steady Balance Walk',
        descriptionId: 'Ajak anak berjalan membawa bola kecil di sendok tanpa terburu-buru untuk melatih fokus dan motorik.',
        descriptionEn: 'Invite children to walk steadily carrying a small ball on a spoon to practice patience and motor balance.',
      },
    ],
  },
  {
    id: 'story-timun-mas',
    slug: 'timun-mas',
    title: 'Timun Mas',
    titleEn: 'Timun Mas and the Magic Pouches',
    category: 'Cerita Rakyat',
    shortDescription:
      'Kisah ramah anak tentang Timun Mas yang pemberani, kreatif menggunakan kantong ajaibnya, dan pantang menyerah.',
    shortDescriptionEn:
      'A child-friendly Javanese folktale about brave little Timun Mas who uses her sparkling magic pouches creatively and never gives up.',
    moralMessage: 'Keberanian, kecerdikan memecahkan masalah, dan pantang menyerah.',
    moralMessageEn: 'Courage, creative problem-solving, and never giving up.',
    ageRange: '4-7 Tahun',
    readingTimeMinutes: 6,
    coverImage: '/assets/covers/timun-mas.jpg',
    languages: ['id', 'en'],
    isPopular: true,
    isFeatured: false,
    createdAt: '2026-01-16T08:00:00.000Z',
    pages: [
      {
        pageNumber: 1,
        titleId: 'Kebun Mentimun Keemasan',
        titleEn: 'The Golden Cucumber Garden',
        imageUrl: '/assets/covers/timun-mas.jpg',
        narrationId:
          'Dahulu kala, Mbok Srini merawat kebun mentimun yang subur dengan penuh kasih. Suatu pagi, muncullah sebuah mentimun berwarna kuning keemasan yang berkilau lembut. Dari sanalah hadir anak perempuan ceria bernama Timun Mas yang tumbuh sehat, ramah, dan pemberani.',
        narrationEn:
          'Once upon a time, kind Mbok Srini tended a sunny cucumber garden. One bright morning, a glowing golden cucumber appeared, bringing a joyful little girl named Timun Mas who grew up healthy, warm-hearted, and brave.',
      },
      {
        pageNumber: 2,
        titleId: 'Tiga Kantong Ajaib Penolong',
        titleEn: 'Three Sparkling Helper Pouches',
        imageUrl: '/assets/covers/timun-mas.jpg',
        narrationId:
          'Ketika raksasa hutan yang suka usil datang menagih janji lama, Mbok Srini membekali Timun Mas tiga kantong kecil ajaib: biji mentimun, duri bambu kecil, dan butiran garam berkilau. "Tetap tenang dan berani ya, Nak," pesan Mbok Srini.',
        narrationEn:
          'When a grumpy forest giant came knocking about an old promise, Mbok Srini gave Timun Mas three tiny magic pouches: cucumber seeds, little bamboo twigs, and sparkling sea salt. "Stay calm and be brave, my dear," she whispered.',
      },
      {
        pageNumber: 3,
        titleId: 'Keberanian Membawa Pulang',
        titleEn: 'Courage Brings Her Safely Home',
        imageUrl: '/assets/covers/timun-mas.jpg',
        narrationId:
          'Dengan langkah lincah, Timun Mas menaburkan biji mentimun yang tumbuh menjadi kebun buah rimbun, lalu bambu yang berubah jadi pagar hijau, hingga garam yang menciptakan sungai kecil berkilau sehingga si raksasa berhenti mengejar dan pulang ke hutannya. Timun Mas pun kembali ke pelukan Mbok Srini dengan gembira!',
        narrationEn:
          'Swiftly and calmly, Timun Mas tossed the seeds that bloomed into tangled vines, the twigs that grew into a leafy green hedge, and the salt that turned into a shimmering stream, making the giant turn back toward the hills. Timun Mas returned safely to Mbok Srini’s happy hug!',
      },
    ],
    comprehensionQuestions: [
      {
        questionId: 'Sifat baik apa yang dimiliki Timun Mas saat menghadapi tantangan?',
        questionEn: 'What wonderful qualities did Timun Mas show during her challenge?',
        hintId: 'Ia tetap tenang, berani, dan tidak mudah menyerah.',
        hintEn: 'She stayed calm, brave, and never gave up.',
      },
    ],
    postReadingActivities: [
      {
        id: 'act-tm-1',
        titleId: 'Menanam Biji Hijau di Kapas',
        titleEn: 'Planting Sprout Seeds in Cotton',
        descriptionId: 'Kenalkan konsep tumbuh kembang tanaman sambil menceritakan keajaiban biji mentimun Timun Mas.',
        descriptionEn: 'Introduce plant growth by sprouting green beans in damp cotton while retelling Timun Mas.',
      },
    ],
  },
  {
    id: 'story-bawang-merah-putih',
    slug: 'bawang-merah-bawang-putih',
    title: 'Bawang Merah dan Bawang Putih',
    titleEn: 'Bawang Merah and Bawang Putih',
    category: 'Cerita Rakyat',
    shortDescription:
      'Kisah kebaikan hati Bawang Putih yang selalu ramah, jujur, dan tulus menolong siapa saja yang membutuhkan.',
    shortDescriptionEn:
      'A gentle Indonesian folktale celebrating Bawang Putih’s kindness, honesty, and willingness to help everyone sincerely.',
    moralMessage: 'Kebaikan hati, ketulusan dalam menolong, dan sikap jujur akan selalu membawa kebahagiaan.',
    moralMessageEn: 'A kind heart, sincere helpfulness, and honesty always bring true happiness.',
    ageRange: '4-7 Tahun',
    readingTimeMinutes: 5,
    coverImage: '/assets/covers/bawang-merah-bawang-putih.jpg',
    languages: ['id', 'en'],
    isPopular: false,
    isFeatured: false,
    createdAt: '2026-01-18T08:00:00.000Z',
    pages: [
      {
        pageNumber: 1,
        titleId: 'Bawang Putih yang Rajin dan Ramah',
        titleEn: 'Kind and Helpful Bawang Putih',
        imageUrl: '/assets/covers/bawang-merah-bawang-putih.jpg',
        narrationId:
          'Bawang Putih adalah anak yang lembut hati dan suka membantu pekerjaan rumah tanpa mengeluh. Suatu hari saat mencuci selendang di sungai yang jernih, selendang itu hanyut terbawa air. Bawang Putih menyusuri tepi sungai dengan sabar untuk mencarinya.',
        narrationEn:
          'Bawang Putih was a gentle girl who happily helped with chores without complaining. One day while washing a scarf by the clear river, the scarf floated downstream. Bawang Putih patiently walked along the riverbank to look for it.',
      },
      {
        pageNumber: 2,
        titleId: 'Menolong Nenek di Pondok Bunga',
        titleEn: 'Helping Grandmother at the Flower Cottage',
        imageUrl: '/assets/covers/bawang-merah-bawang-putih.jpg',
        narrationId:
          'Di sebuah pondok kecil dikelilingi bunga warna-warni, seorang nenek ramah ternyata menemukan selendang tersebut. Bawang Putih dengan tulus membantu Nenek menyapu halaman dan menyiram tanaman. Sebagai rasa terima kasih, Nenek menawarkan dua labu: besar dan kecil. Bawang Putih memilih labu kecil agar tidak serakah.',
        narrationEn:
          'At a cozy flower-filled cottage, a friendly grandmother had found the scarf. Bawang Putih warmly helped sweep the yard and water the garden. Grateful, Grandmother offered two pumpkins - a giant one and a small one. Bawang Putih humbly picked the small pumpkin.',
      },
      {
        pageNumber: 3,
        titleId: 'Hadiah Kebaikan dan Hati yang Rukun',
        titleEn: 'A Gift of Kindness and a Happy Home',
        imageUrl: '/assets/covers/bawang-merah-bawang-putih.jpg',
        narrationId:
          'Ternyata labu kecil itu penuh dengan benih bunga emas dan buah-buahan lezat! Bawang Putih membagikannya bersama keluarganya. Melihat ketulusan itu, Bawang Merah pun sadar dan mulai belajar menjadi anak yang rajin dan saling menyayangi.',
        narrationEn:
          'Inside the small pumpkin were sparkling golden flower seeds and sweet fruits! Bawang Putih shared them generously with her family. Inspired by her sincerity, Bawang Merah learned to become kind and helpful too.',
      },
    ],
    comprehensionQuestions: [
      {
        questionId: 'Mengapa Bawang Putih memilih labu yang kecil?',
        questionEn: 'Why did Bawang Putih choose the smaller pumpkin?',
        hintId: 'Karena ia rendah hati dan tidak serakah.',
        hintEn: 'Because she was humble and not greedy.',
      },
    ],
    postReadingActivities: [
      {
        id: 'act-bm-1',
        titleId: 'Pohon Kebaikan Harian',
        titleEn: 'Daily Kindness Tree',
        descriptionId: 'Tempelkan daun kertas setiap kali anak melakukan satu kebaikan kecil di kelas atau rumah.',
        descriptionEn: 'Add a paper leaf to a classroom tree whenever a child does one kind act.',
      },
    ],
  },
  {
    id: 'story-semut-belalang',
    slug: 'semut-dan-belalang',
    title: 'Semut dan Belalang',
    titleEn: 'The Ants and the Grasshopper',
    category: 'Fabel',
    shortDescription:
      'Para semut mungil bekerja sama mengumpulkan makanan sebelum musim hujan, lalu berbagi hangat dengan sahabatnya Belalang.',
    shortDescriptionEn:
      'Hardworking little ants gather food together before the rainy season and warmly share a lesson in responsibility with Grasshopper.',
    moralMessage: 'Rajin, disiplin, bertanggung jawab, dan saling berbagi dalam persahabatan.',
    moralMessageEn: 'Diligence, discipline, responsibility, and caring friendship.',
    ageRange: '3-5 Tahun',
    readingTimeMinutes: 4,
    coverImage: '/assets/covers/semut-dan-belalang.svg',
    languages: ['id', 'en'],
    isPopular: false,
    isFeatured: false,
    createdAt: '2026-01-20T08:00:00.000Z',
    pages: [
      {
        pageNumber: 1,
        titleId: 'Barisan Semut yang Semangat',
        titleEn: 'The Cheerful Marching Ants',
        imageUrl: '/assets/covers/semut-dan-belalang.svg',
        narrationId:
          'Di musim kemarau yang cerah, kawanan semut kecil bekerja sama membawa butiran gandum dan buah beri ke sarang mereka. Sementara itu, Belalang hijau asyik bermain biola di atas jamur sambil bernyanyi riang sepanjang hari.',
        narrationEn:
          'On sunny days, a team of tiny ants worked together carrying golden grains and sweet berries to their cozy nest. Nearby, a cheerful green grasshopper played his little wooden violin atop a mushroom all day long.',
      },
      {
        pageNumber: 2,
        titleId: 'Hujan Turun dan Pelajaran Berharga',
        titleEn: 'Rainy Days and a Valuable Lesson',
        imageUrl: '/assets/covers/semut-dan-belalang.svg',
        narrationId:
          'Ketika musim hujan tiba, padang rumput basah dan makanan sulit dicari. Belalang kedinginan dan belum menyimpan bekal. Para semut yang baik hati mempersilakan Belalang berteduh dan berbagi makanan hangat. Sejak hari itu, Belalang berjanji membagi waktunya antara bermain musik dan bekerja dengan disiplin!',
        narrationEn:
          'When the rainy season arrived, the meadow was wet and food was scarce. Grasshopper shivered with no food stored. The kind ants invited him inside to warm up and share a meal. From then on, Grasshopper balanced music playtime with responsible preparation!',
      },
    ],
    comprehensionQuestions: [
      {
        questionId: 'Kapan waktu yang baik untuk merapikan mainan dan belajar?',
        questionEn: 'How can we balance playtime and responsibilities?',
        hintId: 'Kita bisa bermain gembira lalu merapikan tugas kita tepat waktu.',
        hintEn: 'We can enjoy playtime and still finish our small chores on time.',
      },
    ],
    postReadingActivities: [
      {
        id: 'act-sb-1',
        titleId: 'Estafet Mengumpulkan Bola Warna',
        titleEn: 'Teamwork Color-Ball Relay',
        descriptionId: 'Latih kerja sama dan tanggung jawab seperti kawanan semut dengan mengumpulkan bola warna ke keranjang.',
        descriptionEn: 'Practice ant-like teamwork by collecting colorful balls together into a shared basket.',
      },
    ],
  },
  {
    id: 'story-itik-buruk-rupa',
    slug: 'si-itik-buruk-rupa',
    title: 'Si Itik Buruk Rupa',
    titleEn: 'The Little Duckling Who Found Confidence',
    category: 'Dongeng',
    shortDescription:
      'Kisah mengharukan anak itik abu-abu yang belajar mencintai dirinya sendiri hingga tumbuh menjadi angsa putih yang anggun.',
    shortDescriptionEn:
      'A touching tale of a fluffy grey duckling who learns to appreciate uniqueness and grows into a graceful white swan.',
    moralMessage: 'Menghargai perbedaan, tidak mengejek teman, dan selalu percaya diri.',
    moralMessageEn: 'Respecting differences, never teasing others, and believing in yourself.',
    ageRange: '4-6 Tahun',
    readingTimeMinutes: 5,
    coverImage: '/assets/covers/si-itik-buruk-rupa.svg',
    languages: ['id', 'en'],
    isPopular: false,
    isFeatured: false,
    createdAt: '2026-01-22T08:00:00.000Z',
    pages: [
      {
        pageNumber: 1,
        titleId: 'Anak Itik yang Unik',
        titleEn: 'A Uniquely Fluffy Duckling',
        imageUrl: '/assets/covers/si-itik-buruk-rupa.svg',
        narrationId:
          'Di tepi kolam teratai yang damai, menetaslah beberapa anak itik kuning dan satu anak itik kecil berbulu abu-abu lembut. Karena warnanya berbeda, ia sempat merasa malu dan menyendiri. Padahal berbeda bukan berarti kurang baik: setiap makhluk punya keistimewaannya sendiri!',
        narrationEn:
          'By a peaceful lotus pond, several yellow ducklings hatched alongside one fluffy grey duckling. Because his feathers looked different, he felt shy at first. Yet being different is never bad - every creature is wonderfully special!',
      },
      {
        pageNumber: 2,
        titleId: 'Cermin Air di Kolam Teratai',
        titleEn: 'A Sparkling Reflection on the Pond',
        imageUrl: '/assets/covers/si-itik-buruk-rupa.svg',
        narrationId:
          'Musim berganti dan si itik abu-abu tumbuh semakin kuat. Suatu pagi cerah, ia menatap bayangannya di air kolam yang biru berkilau. Wah! Bulunya kini putih bersih dan sayapnya anggun sekali: ia ternyata seekor angsa indah! Ia pun tersenyum percaya diri dan selalu ramah kepada semua hewan kecil di kolam.',
        narrationEn:
          'Seasons passed and the grey duckling grew strong. One bright morning, he peered into the clear blue lotus pond. Wow! His feathers shone snow-white with graceful wings - he was a magnificent swan! Filled with confidence, he greeted every little friend at the pond with kindness.',
      },
    ],
    comprehensionQuestions: [
      {
        questionId: 'Apa yang harus kita lakukan jika ada teman yang berbeda dari kita?',
        questionEn: 'How should we treat friends who look or act differently from us?',
        hintId: 'Kita ajak bermain bersama dan menghargainya.',
        hintEn: 'We welcome them, play together, and respect their uniqueness.',
      },
    ],
    postReadingActivities: [
      {
        id: 'act-ib-1',
        titleId: 'Cermin "Aku Istimewa"',
        titleEn: '"I Am Special" Mirror Activity',
        descriptionId: 'Ajak setiap anak menyebutkan satu hal baik tentang dirinya dan satu pujian tulus untuk temannya.',
        descriptionEn: 'Invite each child to share one special thing about themselves and one kind compliment for a classmate.',
      },
    ],
  },
  {
    id: 'story-tiga-babi-kecil',
    slug: 'tiga-babi-kecil',
    title: 'Tiga Babi Kecil',
    titleEn: 'The Three Little Pigs',
    category: 'Dongeng',
    shortDescription:
      'Tiga sahabat kecil belajar merencanakan dan membangun rumah bata yang kokoh bersama-sama dengan penuh kerja keras.',
    shortDescriptionEn:
      'Three cheerful little pigs learn the joy of planning ahead, working hard, and building a cozy sturdy cottage together.',
    moralMessage: 'Kerja keras, perencanaan yang matang, dan saling membantu antar saudara.',
    moralMessageEn: 'Hard work, thoughtful planning, and helping one another.',
    ageRange: '3-6 Tahun',
    readingTimeMinutes: 5,
    coverImage: '/assets/covers/tiga-babi-kecil.jpg',
    languages: ['id', 'en'],
    isPopular: false,
    isFeatured: false,
    createdAt: '2026-01-24T08:00:00.000Z',
    pages: [
      {
        pageNumber: 1,
        titleId: 'Membangun Rumah Impian',
        titleEn: 'Building Cozy Dream Homes',
        imageUrl: '/assets/covers/tiga-babi-kecil.jpg',
        narrationId:
          'Tiga babi kecil yang ceria memutuskan membangun rumah sendiri di padang hijau. Babi Pertama membuat gubuk jerami agar cepat selesai. Babi Kedua menyusun rumah kayu sederhana. Sedangkan Babi Ketiga dengan sabar menyusun batu bata merah satu per satu agar rumahnya kuat saat angin kencang datang.',
        narrationEn:
          'Three cheerful little pigs decided to build their own cozy houses in a flower meadow. The first pig built a quick straw hut. The second built a simple wooden cabin. The third pig carefully planned and laid red bricks one by one to make a strong home.',
      },
      {
        pageNumber: 2,
        titleId: 'Angin Kencang dan Rumah Kokoh',
        titleEn: 'A Gusty Wind and a Sturdy Cottage',
        imageUrl: '/assets/covers/tiga-babi-kecil.jpg',
        narrationId:
          'Saat angin besar bertiup kencang, rumah jerami dan rumah kayu bergoyang hingga kedua saudaranya segera berlari menuju rumah batu bata Babi Ketiga. Di dalam rumah bata yang hangat dan kokoh, mereka aman bersama! Mereka pun sepakat bergotong royong merancang bangunan yang kuat di kemudian hari.',
        narrationEn:
          'When a big gusty wind blew across the meadow, the straw and wooden huts wobbled, so the two brothers hurried into the sturdy red-brick cottage. Safe and cozy inside, all three agreed that careful planning and teamwork always pay off!',
      },
    ],
    comprehensionQuestions: [
      {
        questionId: 'Mengapa rumah batu bata Babi Ketiga tetap kokoh saat angin kencang?',
        questionEn: 'Why did the third pig’s brick cottage stay strong in the wind?',
        hintId: 'Karena dibuat dengan rencana yang baik, sabar, dan bahan yang kuat.',
        hintEn: 'Because it was planned carefully with sturdy materials and patience.',
      },
    ],
    postReadingActivities: [
      {
        id: 'act-tb-1',
        titleId: 'Merancang Menara Balok Kokoh',
        titleEn: 'Building a Sturdy Block Cottage',
        descriptionId: 'Ajak anak menyusun balok kayu secara berkelompok dan uji kekokohannya bersama.',
        descriptionEn: 'Let small groups plan and build a sturdy wooden-block house together.',
      },
    ],
  },
  {
    id: 'story-gajah-baik-hati',
    slug: 'gajah-yang-baik-hati',
    title: 'Gajah yang Baik Hati',
    titleEn: 'The Gentle and Helpful Little Elephant',
    category: 'Cerita Hewan',
    shortDescription:
      'Gogo si bayi gajah bertelinga lebar senang menggunakan belalainya untuk menolong tupai dan kelinci menyeberangi sungai kecil.',
    shortDescriptionEn:
      'Gogo the gentle baby elephant loves using his trunk to help little squirrel and rabbit cross a sparkling forest stream.',
    moralMessage: 'Tolong-menolong tanpa memandang besar kecilnya teman, serta indahnya persahabatan.',
    moralMessageEn: 'Helping friends no matter how big or small, and cherishing true friendship.',
    ageRange: '3-5 Tahun',
    readingTimeMinutes: 4,
    coverImage: '/assets/covers/gajah-yang-baik-hati.svg',
    languages: ['id', 'en'],
    isPopular: true,
    isFeatured: false,
    createdAt: '2026-01-26T08:00:00.000Z',
    pages: [
      {
        pageNumber: 1,
        titleId: 'Gogo Menolong di Tepi Sungai Kecil',
        titleEn: 'Gogo Helps by the Woodland Stream',
        imageUrl: '/assets/covers/gajah-yang-baik-hati.svg',
        narrationId:
          'Di hutan pastel yang hangat, tinggallah Gogo si bayi gajah yang ramah. Suatu pagi, Tupai dan Kelinci bingung karena jembatan ranting di atas sungai kecil hanyut terbawa hujan semalam. Melihat itu, Gogo segera datang dengan senyum lebar.',
        narrationEn:
          'In a warm sunny woodland lived Gogo, a gentle baby elephant. One morning, Squirrel and Rabbit looked worried because their twig bridge across the stream had washed away. Seeing his friends, Gogo hurried over with a bright smile.',
      },
      {
        pageNumber: 2,
        titleId: 'Jembatan Belalai dan Tawa Sahabat',
        titleEn: 'A Trunk Bridge and Happy Laughter',
        imageUrl: '/assets/covers/gajah-yang-baik-hati.svg',
        narrationId:
          '"Naiklah perlahan ke belalaiku, teman-teman!" kata Gogo lembut. Satu per satu Tupai dan Kelinci menyeberang dengan aman dan senang. Mereka pun memetik bunga liar untuk menghias telinga Gogo. Menolong teman membuat hati kita penuh sukacita!',
        narrationEn:
          '"Hop gently onto my trunk, friends!" Gogo said softly. One by one, Squirrel and Rabbit crossed safely with giggles. They gathered pretty wildflowers to thank Gogo. Helping friends fills everyone’s heart with joy!',
      },
    ],
    comprehensionQuestions: [
      {
        questionId: 'Bagaimana cara Gogo membantu Tupai dan Kelinci?',
        questionEn: 'How did Gogo help Squirrel and Rabbit?',
        hintId: 'Ia menggunakan belalainya dengan lembut untuk menyeberangkan mereka.',
        hintEn: 'He gently used his trunk to help them cross the stream.',
      },
    ],
    postReadingActivities: [
      {
        id: 'act-gb-1',
        titleId: 'Permainan "Tolong Temanmu"',
        titleEn: '"Help Your Friend" Cooperative Game',
        descriptionId: 'Ajak anak berpasangan merapikan peralatan belajar bersama sambil mengucapkan "Terima kasih, teman!".',
        descriptionEn: 'Pair children up to tidy art supplies together while practicing saying "Thank you, friend!".',
      },
    ],
  },
  {
    id: 'story-pelangi-persahabatan',
    slug: 'pelangi-persahabatan',
    title: 'Pelangi Persahabatan',
    titleEn: 'The Rainbow of Friendship',
    category: 'Cerita Edukatif',
    shortDescription:
      'Lima sahabat dari latar belakang budaya berbeda menemukan bahwa perbedaan warna membuat persahabatan seindah pelangi.',
    shortDescriptionEn:
      'Five young Indonesian friends from diverse cultures discover that just like rainbow colors, our differences make friendship brighter.',
    moralMessage: 'Menghargai teman, merayakan keberagaman, dan bermain rukun bersama.',
    moralMessageEn: 'Appreciating friends, celebrating diversity, and playing together in harmony.',
    ageRange: '4-6 Tahun',
    readingTimeMinutes: 5,
    coverImage: '/assets/covers/pelangi-persahabatan.svg',
    languages: ['id', 'en'],
    isPopular: true,
    isFeatured: false,
    createdAt: '2026-01-28T08:00:00.000Z',
    pages: [
      {
        pageNumber: 1,
        titleId: 'Lima Sahabat di Bukit Hijau',
        titleEn: 'Five Friends on the Sunny Hilltop',
        imageUrl: '/assets/covers/pelangi-persahabatan.svg',
        narrationId:
          'Rani, Bima, Sari, Edo, dan Mei adalah lima sahabat di kelas PAUD Ceria. Mereka punya hobi berbeda: ada yang suka menggambar, bernyanyi, melipat pesawat kertas, menari, dan bercerita. Suatu sore setelah gerimis reda, muncullah pelangi berwarna-warni di langit biru!',
        narrationEn:
          'Rani, Bima, Sari, Edo, and Mei were five best friends at Ceria Kindergarten. Each had a favorite talent: drawing, singing, folding paper planes, dancing, and storytelling. One afternoon after a gentle drizzle, a glowing rainbow curved across the blue sky!',
      },
      {
        pageNumber: 2,
        titleId: 'Indah Karena Berbeda Warna',
        titleEn: 'Beautiful Because Every Color Shines',
        imageUrl: '/assets/covers/pelangi-persahabatan.svg',
        narrationId:
          '"Lihat! Pelangi itu indah sekali karena punya banyak warna berbeda yang bersatu," kata Rani gembira. Mereka berpegangan tangan membentuk lingkaran sambil tertawa bersama. Sama seperti pelangi, teman-teman yang berbeda suku, kesukaan, dan bakat membuat hari-hari belajar semakin penuh warna!',
        narrationEn:
          '"Look! The rainbow is so pretty because all its different colors shine side by side," Rani cheered. They held hands in a joyful circle, laughing together. Just like a rainbow, friends with different cultures and talents make learning brighter every day!',
      },
    ],
    comprehensionQuestions: [
      {
        questionId: 'Mengapa pelangi terlihat sangat indah di langit?',
        questionEn: 'Why does a rainbow look so beautiful in the sky?',
        hintId: 'Karena terdiri dari berbagai warna berbeda yang berpadu harmonis.',
        hintEn: 'Because many different colors shine harmoniously together.',
      },
    ],
    postReadingActivities: [
      {
        id: 'act-pp-1',
        titleId: 'Kolase Pelangi Cap Tangan Kelas',
        titleEn: 'Classroom Handprint Rainbow Mural',
        descriptionId: 'Buat pelangi besar dari cap tangan warna-warni setiap anak sebagai simbol persahabatan di kelas PAUD.',
        descriptionEn: 'Create a giant classroom rainbow using colorful handprints from every child to celebrate friendship.',
      },
    ],
  },
];
