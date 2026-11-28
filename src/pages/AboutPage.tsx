import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Compass, GraduationCap, HeartHandshake, Sparkles, Target, Users } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { assetUrl } from '../utils/assets';

const MISSIONS = [
  'Menyediakan cerita anak yang edukatif, dwibahasa, dan ramah psikologis usia dini.',
  'Mendukung mahasiswa dan calon guru PAUD melalui modul pembelajaran PGPAUD yang sistematis.',
  'Menyediakan fitur storytelling interaktif dan narasi audio dwibahasa untuk literasi awal anak.',
  'Menghadirkan media pembelajaran digital yang interaktif, penuh warna, dan mudah digunakan.',
];

const TARGET_USERS = [
  {
    title: 'Mahasiswa PGPAUD',
    desc: 'Mempelajari teori PAUD, merancang media cerita, berlatih kuis evaluasi, dan menyusun ide microteaching.',
    icon: 'assets/items/tas.png',
    bg: '#EAF8FF',
  },
  {
    title: 'Guru PAUD',
    desc: 'Mengakses 10 buku cerita interaktif dwibahasa, narasi audio, dan inspirasi ragam main setelah membaca.',
    icon: 'assets/items/dengarkan.png',
    bg: '#FFF3F9',
  },
  {
    title: 'Dosen PGPAUD',
    desc: 'Memanfaatkan modul digital dan contoh media storytelling sebagai bahan pengayaan perkuliahan berbasis teknologi.',
    icon: 'assets/items/gambar.png',
    bg: '#F4F0FF',
  },
  {
    title: 'Orang Tua',
    desc: 'Membangun kebiasaan membaca bersama anak di rumah dengan cerita bermoral tanpa adegan menakutkan.',
    icon: 'assets/items/bahagia.png',
    bg: '#FFF9E2',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <AppLayout>
      <div className="space-y-8 sm:space-y-10">
        {/* Hero About */}
        <section
          className="kss-shell p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center"
          style={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #EAF8FF 60%, #FFF3F9 100%)',
          }}
        >
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D8F2FF] text-[#176898] font-display font-bold text-xs">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Tentang Kami
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#20233A] m-0 leading-tight">
              Mengenal Kinder Story Space
            </h1>
            <p className="text-base sm:text-lg text-[#4D5876] leading-relaxed m-0">
              Kinder Story Space hadir sebagai ruang digital edukatif yang mengintegrasikan cerita anak, teknologi, dan
              pembelajaran Pendidikan Anak Usia Dini.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/stories" className="kss-btn-primary px-6 py-3 text-sm no-underline inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Lihat Buku Cerita
              </Link>
              <Link to="/modules" className="kss-btn-secondary px-6 py-3 text-sm no-underline inline-flex items-center gap-2">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                Jelajahi Modul PGPAUD
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={assetUrl('assets/hero/about-learning.svg')}
              alt="Ilustrasi guru PAUD membacakan buku cerita bersama anak-anak di kelas ceria"
              fetchPriority="high"
              className="w-full h-auto rounded-3xl border-4 border-white shadow-lg"
            />
          </div>
        </section>

        {/* 1. Latar Belakang & 4. Tujuan Platform */}
        <section className="grid lg:grid-cols-2 gap-6">
          <div className="kss-shell p-7 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#EAF8FF] flex items-center justify-center text-[#1E7BB0]">
              <HeartHandshake className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#20233A] m-0">Latar Belakang</h2>
            <p className="text-sm sm:text-base text-[#4B5674] leading-relaxed m-0">
              Masa usia dini (0-6 tahun) adalah fase keemasan di mana literasi awal, imajinasi, bahasa, dan nilai
              karakter anak berkembang sangat pesat. Di tengah perkembangan teknologi digital, pendidik dan calon guru
              PAUD membutuhkan media pembelajaran kreatif yang tidak sekadar menarik secara visual, tetapi juga selaras
              dengan prinsip perkembangan anak usia dini dan budaya Nusantara.
            </p>
            <p className="text-sm sm:text-base text-[#4B5674] leading-relaxed m-0">
              Kinder Story Space dirancang menjembatani kebutuhan tersebut melalui cerita rakyat dan fabel interaktif
              yang ramah emosi anak, dipadukan dengan modul pembelajaran PGPAUD yang terstruktur.
            </p>
          </div>

          <div className="kss-shell p-7 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF3CC] flex items-center justify-center text-[#A37000]">
              <Target className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#20233A] m-0">Tujuan Platform</h2>
            <p className="text-sm sm:text-base text-[#4B5674] leading-relaxed m-0">
              Menjadi media pendukung pembelajaran digital yang terpadu bagi mahasiswa PGPAUD, guru PAUD, dosen, dan
              orang tua dalam:
            </p>
            <ul className="space-y-2 text-sm text-[#394463] pl-5 m-0">
              <li>Menyediakan sarana storytelling interaktif dua bahasa (Indonesia &amp; English).</li>
              <li>Memperkuat pemahaman pedagogis melalui 6 modul inti PGPAUD dan evaluasi mandiri.</li>
              <li>Menginspirasi kreativitas media ajar serta aktivitas bermain kelas berbasis cerita.</li>
              <li>Mencatat riwayat membaca dan progres belajar pengguna secara terstruktur.</li>
            </ul>
          </div>
        </section>

        {/* 2. Visi & 3. Misi */}
        <section className="grid lg:grid-cols-12 gap-6">
          <div
            className="lg:col-span-5 rounded-[2rem] p-8 border-2 border-white shadow-lg flex flex-col justify-center space-y-3"
            style={{ background: 'linear-gradient(145deg, #8ED8F5 0%, #57B8E8 100%)' }}
          >
            <span className="inline-flex items-center gap-1.5 self-start px-3.5 py-1 rounded-full bg-white/95 text-[#146596] font-display font-bold text-xs">
              <Compass className="w-4 h-4" aria-hidden="true" />
              VISI KAMI
            </span>
            <h2 className="font-display text-3xl font-bold text-white m-0 leading-snug">
              Menjadi platform edukasi digital yang mendukung pengembangan literasi, kreativitas, dan inovasi
              pembelajaran PAUD.
            </h2>
          </div>

          <div className="lg:col-span-7 kss-shell p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#20233A] m-0">Misi Kinder Story Space</h2>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {MISSIONS.map((m, idx) => (
                <div key={idx} className="rounded-2xl bg-[#F5FBFF] border-2 border-[#DAF0FF] p-4 flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#FFD66B] text-[#20233A] font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-[#394463] leading-relaxed m-0">{m}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Target Pengguna */}
        <section className="space-y-5">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FDEAF3] text-[#9E2E64] font-display font-bold text-xs mb-2">
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              Ekosistem Pendidikan Anak Usia Dini
            </span>
            <h2 className="font-display text-3xl font-bold text-[#20233A] m-0">Target Pengguna</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TARGET_USERS.map((item) => (
              <div key={item.title} className="kss-card p-6 text-center space-y-3">
                <div
                  className="w-20 h-20 rounded-3xl mx-auto flex items-center justify-center"
                  style={{ backgroundColor: item.bg }}
                >
                  <img src={assetUrl(item.icon)} alt="" loading="lazy" className="w-15 h-15 object-contain" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#20233A] m-0">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#54607E] leading-relaxed m-0">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppLayout>
  );
};
