import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Globe,
  GraduationCap,
  Sparkles,
  Square,
  Star,
  Users,
  Volume2,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { BrandLogo } from '../components/BrandLogo';
import { api } from '../services/api';
import { assetUrl } from '../utils/assets';
import { isSpeechSupported, speakStoryText, stopSpeaking } from '../utils/speech';
import type { AIStorytellerResponse, Story } from '../types';

export const HomePage: React.FC = () => {
  const [featuredStory, setFeaturedStory] = useState<Story | null>(null);
  const [previewLang, setPreviewLang] = useState<'id' | 'en'>('id');
  const [previewPageIdx, setPreviewPageIdx] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [aiResult, setAiResult] = useState<AIStorytellerResponse | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .getStories()
      .then(({ stories }) => {
        if (!active) return;
        const malin = stories.find((s) => s.slug === 'malin-kundang') || stories[0] || null;
        setFeaturedStory(malin);
      })
      .catch(() => {});

    return () => {
      active = false;
      stopSpeaking();
    };
  }, []);

  const currentPreviewPage = featuredStory?.pages[previewPageIdx];
  const currentText = currentPreviewPage
    ? previewLang === 'en'
      ? currentPreviewPage.narrationEn
      : currentPreviewPage.narrationId
    : '';

  const handleToggleVoice = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    if (!currentText) return;
    setIsSpeaking(true);
    speakStoryText(currentText, previewLang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const handleGenerateMalinAI = async () => {
    setAiLoading(true);
    try {
      const res = await api.aiStoryteller({
        storyTitle: 'Malin Kundang',
        pageTitle: currentPreviewPage
          ? previewLang === 'en'
            ? currentPreviewPage.titleEn
            : currentPreviewPage.titleId
          : 'Malin Kundang',
        pageNarration: currentText,
        ageGroup: '4-6 Tahun',
        language: previewLang,
        taskType: 'moral-and-questions',
      });
      setAiResult(res);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <AppLayout variant="home">
      <div className="space-y-10 sm:space-y-14">
        {/* ==================== HERO SECTION ==================== */}
        <section className="kss-shell p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-3 rounded-full bg-[#EAF8FF] border-2 border-[#B8E8FF] px-4 py-2">
                <BrandLogo size="sm" />
                <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FFD66B] text-[#20233A]">
                  Media Belajar PGPAUD
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.3rem] font-bold text-[#20233A] leading-[1.12]">
                Selamat Datang di <span className="text-[#2690C9]">Dunia Cerita Anak!</span>
              </h1>

              <p className="text-base sm:text-lg text-[#4B5674] leading-relaxed max-w-xl">
                Jelajahi dunia penuh imajinasi, cerita inspiratif, dan pembelajaran menyenangkan untuk mendukung
                perkembangan anak usia dini.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/stories/malin-kundang"
                  className="kss-btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 text-base no-underline"
                >
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                  Mulai Membaca
                </Link>
                <Link
                  to="/stories"
                  className="kss-btn-secondary inline-flex items-center gap-2.5 px-7 py-3.5 text-base no-underline"
                >
                  Jelajahi Buku Cerita
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-3 max-w-md">
                <div className="rounded-2xl bg-[#F2FAFF] border border-[#D4EFFF] px-3.5 py-2.5 text-center">
                  <div className="font-display text-2xl font-bold text-[#1F83BC]">10+</div>
                  <div className="text-xs font-bold text-[#5A6685]">Buku Cerita</div>
                </div>
                <div className="rounded-2xl bg-[#FFF6FA] border border-[#FAD6E7] px-3.5 py-2.5 text-center">
                  <div className="font-display text-2xl font-bold text-[#C24782]">6</div>
                  <div className="text-xs font-bold text-[#5A6685]">Modul PGPAUD</div>
                </div>
                <div className="rounded-2xl bg-[#FFFBEA] border border-[#FCE5A2] px-3.5 py-2.5 text-center">
                  <div className="font-display text-2xl font-bold text-[#B37E00]">ID/EN</div>
                  <div className="text-xs font-bold text-[#5A6685]">Dwibahasa &amp; AI</div>
                </div>
              </div>
            </div>

            {/* Hero 3D Storybook + Proportional `aset item` Floating Objects */}
            <div className="lg:col-span-6 relative">
              <div
                className="rounded-[2rem] p-4 sm:p-6 relative"
                style={{
                  background: 'linear-gradient(145deg, #D9F4FF 0%, #EAF8FF 50%, #FFF1F8 100%)',
                  border: '2px solid #FFFFFF',
                }}
              >
                <img
                  src={assetUrl('assets/hero/hero-storybook.svg')}
                  alt="Buku cerita 3D terbuka dengan anak-anak membaca, awan, dan bintang"
                  fetchPriority="high"
                  width={800}
                  height={580}
                  className="w-full h-auto rounded-2xl"
                />

                {/* Proportional floating `aset item` badges around the hero canvas */}
                <img
                  src={assetUrl('assets/items/pergi-lagi.png')}
                  alt="Dekorasi perahu cerita"
                  className="w-16 sm:w-20 h-16 sm:h-20 object-contain absolute -top-5 -left-3 sm:-left-5 drop-shadow-lg animate-float-slow"
                />
                <img
                  src={assetUrl('assets/items/mainan.png')}
                  alt="Dekorasi kotak mainan edukatif"
                  className="w-16 sm:w-20 h-16 sm:h-20 object-contain absolute -bottom-5 -right-2 sm:-right-4 drop-shadow-lg animate-float-reverse"
                />
                <img
                  src={assetUrl('assets/items/dengarkan.png')}
                  alt="Dekorasi headphone audio cerita"
                  className="w-12 sm:w-14 h-12 sm:h-14 object-contain absolute top-4 -right-3 drop-shadow-md animate-float-reverse"
                />
                <img
                  src={assetUrl('assets/items/rantang.png')}
                  alt="Dekorasi rantang budaya"
                  className="w-12 sm:w-14 h-12 sm:h-14 object-contain absolute bottom-5 -left-3 drop-shadow-md animate-float-slow"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CERITA TERPOPULER: MALIN KUNDANG ==================== */}
        <section aria-labelledby="popular-heading" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFE9A6] text-[#6B4B00] font-display font-semibold text-xs mb-2">
                <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                Featured Interactive Story
              </span>
              <h2 id="popular-heading" className="font-display text-3xl sm:text-4xl font-bold text-[#20233A] m-0">
                Cerita Terpopuler
              </h2>
            </div>
            <Link
              to="/stories"
              className="inline-flex items-center gap-1.5 font-display font-semibold text-sm text-[#1E7BB0] hover:underline no-underline"
            >
              Lihat Semua 10 Buku Cerita
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="kss-shell p-5 sm:p-8 overflow-hidden">
            <div className="grid lg:grid-cols-12 gap-7 items-center">
              {/* Real Provided Malin Kundang Asset Cover / Page Preview */}
              <div className="lg:col-span-6 space-y-3">
                <div className="relative rounded-3xl overflow-hidden border-4 border-[#EAF8FF] shadow-lg bg-[#EAF8FF] aspect-[4/3]">
                  <img
                    src={assetUrl(currentPreviewPage?.imageUrl || 'assets/malin-kundang/halaman-1.png')}
                    alt={`Ilustrasi Malin Kundang: ${currentPreviewPage?.titleId || 'Sampul Cerita'}`}
                    className="w-full h-full object-cover transition duration-300"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 text-[#1B6B9B] font-display font-bold text-xs shadow">
                    Cerita Rakyat Nusantara
                  </span>
                  <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#20233A]/80 text-white font-bold text-xs">
                    Bagian {previewPageIdx + 1} / {featuredStory?.pages.length || 8}
                  </span>
                </div>

                {/* Interactive Page Strip using all real Malin Kundang illustrations */}
                {featuredStory && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {featuredStory.pages.map((p, idx) => (
                      <button
                        key={p.pageNumber}
                        type="button"
                        onClick={() => {
                          stopSpeaking();
                          setIsSpeaking(false);
                          setPreviewPageIdx(idx);
                        }}
                        aria-label={`Pratinjau bagian ${idx + 1}: ${p.titleId}`}
                        className={`shrink-0 w-16 h-12 rounded-xl overflow-hidden border-2 transition cursor-pointer p-0 ${
                          idx === previewPageIdx
                            ? 'border-[#3BA7D9] scale-105 shadow-md'
                            : 'border-[#DCEFFF] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={assetUrl(p.imageUrl)} alt="" loading="lazy" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Malin Kundang Details + AI Storytelling & Bilingual TTS */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#EAF8FF] text-[#1A6D9C] text-xs font-extrabold">
                    Usia {featuredStory?.ageRange || '4-6 Tahun'}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF4D6] text-[#7D5800] text-xs font-extrabold">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {featuredStory?.readingTimeMinutes || 7} Menit Membaca
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FDEAF3] text-[#9E2E64] text-xs font-extrabold">
                    3 Pilihan Akhir Bahagia
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#20233A] m-0">
                  MALIN KUNDANG
                </h3>

                <p className="text-sm sm:text-base text-[#4D5876] leading-relaxed m-0">
                  {previewLang === 'en'
                    ? featuredStory?.shortDescriptionEn
                    : featuredStory?.shortDescription ||
                      'Kisah interaktif ramah anak tentang Malin yang berlayar mengejar mimpi, mengingat kasih sayang ibu, dan memilih pulang dengan hati yang rendah hati.'}
                </p>

                {/* Language Switch + AI Voice Narration Box */}
                <div className="rounded-3xl bg-[#F4FBFF] border-2 border-[#D2EEFF] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm text-[#196594] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#F5A7CE]" aria-hidden="true" />
                      Narasi Ramah Anak ({currentPreviewPage ? (previewLang === 'en' ? currentPreviewPage.titleEn : currentPreviewPage.titleId) : 'Bagian 1'})
                    </span>
                    <div className="inline-flex rounded-full bg-white p-1 border border-[#C5E8FF]">
                      <button
                        type="button"
                        onClick={() => {
                          stopSpeaking();
                          setIsSpeaking(false);
                          setPreviewLang('id');
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-bold border-0 cursor-pointer transition ${
                          previewLang === 'id' ? 'bg-[#8ED8F5] text-[#113D59]' : 'bg-transparent text-[#5A6785]'
                        }`}
                      >
                        Indonesia
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          stopSpeaking();
                          setIsSpeaking(false);
                          setPreviewLang('en');
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-bold border-0 cursor-pointer transition ${
                          previewLang === 'en' ? 'bg-[#8ED8F5] text-[#113D59]' : 'bg-transparent text-[#5A6785]'
                        }`}
                      >
                        English
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-[#2A324D] leading-relaxed m-0">{currentText}</p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {isSpeechSupported() && (
                      <button
                        type="button"
                        onClick={handleToggleVoice}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#FFF5D4] border-2 border-[#B8E8FF] text-xs font-bold text-[#20233A] cursor-pointer transition"
                      >
                        <img src={assetUrl('assets/items/dengarkan.png')} alt="" aria-hidden="true" className="w-5 h-5 object-contain" />
                        {isSpeaking ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-current text-[#D93045]" aria-hidden="true" />
                            Hentikan Suara
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5 text-[#2388C2]" aria-hidden="true" />
                            Dengarkan Suara AI
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleGenerateMalinAI}
                      disabled={aiLoading}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EFE9FF] hover:bg-[#E1D6FF] border-2 border-[#D4C5FA] text-xs font-bold text-[#4B328A] cursor-pointer transition disabled:opacity-60"
                    >
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      {aiLoading ? 'Menyusun Narasi AI...' : 'Pesan Moral & Pertanyaan Kinder AI'}
                    </button>
                  </div>

                  {aiResult && (
                    <div className="rounded-2xl bg-white border border-[#D8C9FA] p-3.5 text-xs space-y-2">
                      {aiResult.notice && (
                        <p className="text-[11px] font-semibold text-[#7A5900] bg-[#FFF8E1] px-2.5 py-1.5 rounded-xl m-0">
                          {aiResult.notice}
                        </p>
                      )}
                      <p className="m-0 text-[#20233A]">
                        <strong>Pesan Moral:</strong> {aiResult.moralMessage}
                      </p>
                      {aiResult.simpleQuestions.length > 0 && (
                        <div>
                          <strong className="text-[#4B328A]">Pertanyaan Diskusi Anak:</strong>
                          <ul className="mt-1 mb-0 pl-4 space-y-0.5 text-[#434E6B]">
                            {aiResult.simpleQuestions.map((q, i) => (
                              <li key={i}>{q}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/stories/malin-kundang"
                    className="kss-btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-base no-underline"
                  >
                    <BookOpen className="w-5 h-5" aria-hidden="true" />
                    Baca Cerita
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setIsSpeaking(false);
                      setPreviewPageIdx((i) => ((i + 1) % (featuredStory?.pages.length || 1)));
                    }}
                    className="kss-btn-outline px-5 py-3 text-sm"
                  >
                    Lihat Bagian Berikutnya
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== INFORMASI WEBSITE ==================== */}
        <section className="kss-shell p-6 sm:p-10 relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FDEAF3] text-[#9E2E64] font-display font-semibold text-xs">
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                Untuk Mahasiswa PGPAUD, Guru, Dosen &amp; Orang Tua
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#20233A] m-0">
                Belajar Lebih Menyenangkan Lewat Cerita.
              </h2>
              <p className="font-display text-lg font-semibold text-[#1E7BB0] m-0">
                Dirancang khusus untuk mendukung tumbuh kembang anak dan inspirasi pengajaran guru PAUD.
              </p>
              <p className="text-[#4B5674] leading-relaxed m-0">
                <strong>Kinder Story Space</strong> merupakan platform media pembelajaran digital yang membantu
                mahasiswa PGPAUD, guru PAUD, dosen, dan orang tua dalam mengembangkan pengalaman belajar berbasis
                cerita, literasi awal, kreativitas seni, dan pemanfaatan teknologi Artificial Intelligence (AI) yang
                ramah anak serta aman secara pedagogis.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/modules" className="kss-btn-primary px-6 py-3 text-sm no-underline inline-flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  Buka Ruang Belajar PGPAUD
                </Link>
                <Link to="/about" className="kss-btn-outline px-6 py-3 text-sm no-underline">
                  Tentang Kinder Story Space
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-[#EAF8FF] p-4 flex flex-col items-center text-center border-2 border-white shadow-sm">
                <img src={assetUrl('assets/items/gambar.png')} alt="Ilustrasi menggambar krayon" loading="lazy" className="w-20 h-20 object-contain mb-2" />
                <span className="font-display font-bold text-sm text-[#20233A]">Kreativitas Anak</span>
                <span className="text-xs text-[#56607E]">Aktivitas menggambar &amp; refleksi</span>
              </div>
              <div className="rounded-3xl bg-[#FFF6FA] p-4 flex flex-col items-center text-center border-2 border-white shadow-sm">
                <img src={assetUrl('assets/items/rekam.png')} alt="Ilustrasi mikrofon storytelling" loading="lazy" className="w-20 h-20 object-contain mb-2" />
                <span className="font-display font-bold text-sm text-[#20233A]">Storytelling Aktif</span>
                <span className="text-xs text-[#56607E]">Latih kosakata &amp; ekspresi</span>
              </div>
              <div className="rounded-3xl bg-[#FFFBEA] p-4 flex flex-col items-center text-center border-2 border-white shadow-sm">
                <img src={assetUrl('assets/items/ikat-kepala.png')} alt="Ilustrasi budaya Nusantara" loading="lazy" className="w-20 h-20 object-contain mb-2" />
                <span className="font-display font-bold text-sm text-[#20233A]">Budaya Nusantara</span>
                <span className="text-xs text-[#56607E]">Nilai moral lokal ramah anak</span>
              </div>
              <div className="rounded-3xl bg-[#F4F0FF] p-4 flex flex-col items-center text-center border-2 border-white shadow-sm">
                <img src={assetUrl('assets/items/bahagia.png')} alt="Ilustrasi anak bahagia" loading="lazy" className="w-20 h-20 object-contain mb-2" />
                <span className="font-display font-bold text-sm text-[#20233A]">Ramah Emosi</span>
                <span className="text-xs text-[#56607E]">Tanpa adegan menakutkan</span>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== TIGA KEUNGGULAN UTAMA ==================== */}
        <section aria-labelledby="pillars-heading" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 id="pillars-heading" className="font-display text-3xl sm:text-4xl font-bold text-[#20233A] m-0">
              Tiga Keunggulan Utama
            </h2>
            <p className="text-[#56607E] mt-2">
              Satu ruang belajar ceria yang menyatukan cerita anak, bahasa, dan pedagogi PGPAUD.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Link to="/stories" className="kss-card p-7 no-underline group flex flex-col justify-between">
              <div>
                <div className="w-20 h-20 rounded-3xl bg-[#EAF8FF] flex items-center justify-center mb-5 group-hover:scale-105 transition">
                  <img src={assetUrl('assets/items/mainan.png')} alt="" loading="lazy" className="w-16 h-16 object-contain" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#D8F2FF] text-[#176898] font-display font-bold text-xs mb-2">
                  01 • LITERASI ANAK
                </span>
                <h3 className="font-display text-2xl font-bold text-[#20233A] m-0">BANYAK CERITA</h3>
                <p className="text-sm text-[#4F5A78] leading-relaxed mt-2.5">
                  Koleksi 10 buku cerita anak yang beragam, mulai dari cerita rakyat Nusantara, fabel, dongeng, cerita
                  hewan, hingga cerita edukatif sarat pesan moral.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-[#1F83BC] mt-4">
                Jelajahi Katalog <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>

            <Link to="/stories/malin-kundang" className="kss-card p-7 no-underline group flex flex-col justify-between">
              <div>
                <div className="w-20 h-20 rounded-3xl bg-[#FFF2F8] flex items-center justify-center mb-5 group-hover:scale-105 transition">
                  <img src={assetUrl('assets/items/dengarkan.png')} alt="" loading="lazy" className="w-15 h-15 object-contain" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#FCE1EE] text-[#9E2E64] font-display font-bold text-xs mb-2">
                  02 • BILINGUAL &amp; AUDIO
                </span>
                <h3 className="font-display text-2xl font-bold text-[#20233A] m-0">DUA BAHASA</h3>
                <p className="text-sm text-[#4F5A78] leading-relaxed mt-2.5">
                  Mendukung Bahasa Indonesia dan Bahasa Inggris lengkap dengan narasi suara (text-to-speech) untuk
                  membantu pengenalan kosakata sejak usia dini.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-[#B53D77] mt-4">
                <Globe className="w-4 h-4" aria-hidden="true" /> Coba Mode Dwibahasa
              </span>
            </Link>

            <Link to="/modules" className="kss-card p-7 no-underline group flex flex-col justify-between">
              <div>
                <div className="w-20 h-20 rounded-3xl bg-[#F2EDFF] flex items-center justify-center mb-5 group-hover:scale-105 transition">
                  <img src={assetUrl('assets/items/gambar.png')} alt="" loading="lazy" className="w-16 h-16 object-contain" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#E5DCFF] text-[#55389C] font-display font-bold text-xs mb-2">
                  03 • PEDAGOGI PAUD
                </span>
                <h3 className="font-display text-2xl font-bold text-[#20233A] m-0">MODUL PGPAUD</h3>
                <p className="text-sm text-[#4F5A78] leading-relaxed mt-2.5">
                  Menyediakan 6 modul pembelajaran PGPAUD lengkap dengan materi inti, contoh aktivitas kelas,
                  rangkuman, dan kuis evaluasi interaktif.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-[#5E3FB0] mt-4">
                Pelajari Modul <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>
      </div>
    </AppLayout>
  );
};
