import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Filter, Search, Sparkles, Star } from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { NativeDialog } from '../components/NativeDialog';
import { api } from '../services/api';
import { assetUrl } from '../utils/assets';
import type { AIStorytellerResponse, Story } from '../types';

const CATEGORIES = [
  'Semua',
  'Cerita Rakyat Nusantara',
  'Fabel',
  'Cerita Rakyat',
  'Dongeng',
  'Cerita Hewan',
  'Cerita Edukatif',
];

const AGE_FILTERS = ['Semua Usia', '3-5 Tahun', '3-6 Tahun', '4-6 Tahun', '4-7 Tahun'];

export const StoriesPage: React.FC = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [ageFilter, setAgeFilter] = useState('Semua Usia');
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'title' | 'duration'>('popular');
  const [collectionTab, setCollectionTab] = useState<'all' | 'popular' | 'newest'>('all');

  // Kinder AI Storyteller Studio modal state
  const [studioOpen, setStudioOpen] = useState(false);
  const [customTheme, setCustomTheme] = useState('Persahabatan di Taman PAUD');
  const [customAge, setCustomAge] = useState('4-6 Tahun');
  const [customLang, setCustomLang] = useState<'id' | 'en'>('id');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState<AIStorytellerResponse | null>(null);

  useEffect(() => {
    let active = true;
    api
      .getStories()
      .then((res) => {
        if (active) setStories(res.stories);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Gagal memuat katalog buku.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredStories = useMemo(() => {
    let list = [...stories];

    if (collectionTab === 'popular') {
      list = list.filter((s) => s.isPopular || s.isFeatured);
    } else if (collectionTab === 'newest') {
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.titleEn.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q) ||
          s.moralMessage.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      );
    }

    if (category !== 'Semua') {
      list = list.filter((s) => s.category === category);
    }

    if (ageFilter !== 'Semua Usia') {
      list = list.filter((s) => s.ageRange === ageFilter);
    }

    if (sortBy === 'popular') {
      list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || Number(b.isPopular) - Number(a.isPopular));
    } else if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'title') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'duration') {
      list.sort((a, b) => a.readingTimeMinutes - b.readingTimeMinutes);
    }

    return list;
  }, [stories, search, category, ageFilter, sortBy, collectionTab]);

  const handleGenerateCustomStory = async (e: React.FormEvent) => {
    e.preventDefault();
    setAiLoading(true);
    try {
      const res = await api.aiStoryteller({
        storyTitle: customTheme,
        customTheme,
        ageGroup: customAge,
        language: customLang,
        taskType: 'custom-story',
      });
      setAiOutput(res);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header Banner */}
        <section
          className="kss-shell p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, #EAF8FF 60%, #FFF3F9 100%)',
          }}
        >
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFD66B] text-[#20233A] font-display font-bold text-xs">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Katalog Buku Cerita Anak Interaktif
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#20233A] m-0">
              Temukan Cerita Favoritmu!
            </h1>
            <p className="text-base text-[#4D5876] m-0">
              Jelajahi berbagai cerita menarik yang penuh imajinasi dan pembelajaran.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setStudioOpen(true)}
            className="kss-btn-secondary inline-flex items-center gap-2 px-6 py-3.5 text-sm shrink-0"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Buka Kinder AI Storyteller
          </button>
        </section>

        {/* Search, Collection Tabs & Filters */}
        <section className="kss-shell p-5 space-y-4" aria-label="Pencarian dan Filter Buku Cerita">
          <div className="grid md:grid-cols-12 gap-3.5 items-center">
            {/* Search */}
            <div className="md:col-span-5 relative">
              <Search
                className="w-4 h-4 text-[#5D7596] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                enterKeyHint="search"
                aria-label="Cari judul, kategori, atau pesan moral cerita"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari buku cerita (misal: Malin Kundang, Fabel, kejujuran)..."
                className="kss-input pl-10"
              />
            </div>

            {/* Age Filter */}
            <div className="md:col-span-3">
              <label htmlFor="age-filter" className="visually-hidden">
                Filter Rentang Usia
              </label>
              <select
                id="age-filter"
                value={ageFilter}
                onChange={(e) => setAgeFilter(e.target.value)}
                className="kss-input"
              >
                {AGE_FILTERS.map((age) => (
                  <option key={age} value={age}>
                    {age}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="md:col-span-4 flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#4C6D91] shrink-0" aria-hidden="true" />
              <label htmlFor="sort-stories" className="visually-hidden">
                Urutkan Buku
              </label>
              <select
                id="sort-stories"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="kss-input"
              >
                <option value="popular">Urutkan: Buku Populer</option>
                <option value="newest">Urutkan: Buku Terbaru</option>
                <option value="title">Urutkan: Judul A-Z</option>
                <option value="duration">Urutkan: Durasi Tercepat</option>
              </select>
            </div>
          </div>

          {/* Quick Tabs (Semua / Populer / Terbaru) + Category Chips */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#E6F4FF]">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-2 transition cursor-pointer ${
                      active
                        ? 'bg-[#3BA7D9] text-white border-[#3BA7D9]'
                        : 'bg-[#F4FBFF] text-[#3B4C6B] border-[#D6EEFF] hover:border-[#8ED8F5]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex rounded-full bg-[#EAF8FF] p-1 border border-[#CBEBFF]">
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'popular', label: 'Buku Populer' },
                  { id: 'newest', label: 'Buku Terbaru' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCollectionTab(tab.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold border-0 cursor-pointer transition ${
                    collectionTab === tab.id ? 'bg-white text-[#1A73A8] shadow-sm' : 'bg-transparent text-[#556482]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Loading / Error / Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="kss-card p-4 animate-pulse space-y-3">
                <div className="aspect-[4/3] rounded-2xl bg-[#DFF2FF]" />
                <div className="h-5 w-3/4 rounded bg-[#DFF2FF]" />
                <div className="h-4 w-full rounded bg-[#EEF8FF]" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="kss-shell p-8 text-center text-[#B3263B] font-bold">{error}</div>
        ) : filteredStories.length === 0 ? (
          <div className="kss-shell p-10 text-center space-y-3">
            <img src={assetUrl('assets/items/belum-tau.png')} alt="" className="w-20 h-20 mx-auto object-contain" />
            <h2 className="font-display text-2xl font-bold text-[#20233A] m-0">Cerita tidak ditemukan</h2>
            <p className="text-sm text-[#56607E]">Coba ubah kata kunci atau reset filter kategori dan usia.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('Semua');
                setAgeFilter('Semua Usia');
                setCollectionTab('all');
              }}
              className="kss-btn-primary px-6 py-2.5 text-sm"
            >
              Tampilkan Semua Buku
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredStories.map((story, idx) => (
              <article key={story.id} className="kss-card overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] bg-[#EAF8FF] overflow-hidden">
                  <img
                    src={assetUrl(story.coverImage)}
                    alt={`Sampul buku cerita ${story.title}`}
                    loading={idx < 4 ? undefined : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    className="w-full h-full object-cover"
                  />
                  {story.isPopular && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFD66B] text-[#20233A] font-display font-bold text-[11px] shadow">
                      <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                      Populer
                    </span>
                  )}
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/95 text-[#1B6B9B] font-extrabold text-[11px] shadow">
                    {story.languages.map((l) => l.toUpperCase()).join(' / ')}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EAF8FF] text-[#1A6D9C] text-[11px] font-extrabold">
                      {story.category}
                    </span>
                    <h2 className="font-display text-xl font-bold text-[#20233A] m-0 leading-snug">
                      {story.title}
                    </h2>
                    <p className="text-xs text-[#54607E] leading-relaxed m-0 line-clamp-3">
                      {story.shortDescription}
                    </p>
                    <p className="text-[11px] font-bold text-[#6A4A9E] bg-[#F6F2FF] rounded-xl px-2.5 py-1.5 m-0">
                      Pesan Moral: {story.moralMessage}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-[#EDF7FF]">
                    <div className="flex items-center justify-between text-xs font-bold text-[#5A6785]">
                      <span>Usia {story.ageRange}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#3BA7D9]" aria-hidden="true" />
                        {story.readingTimeMinutes} menit
                      </span>
                    </div>
                    <Link
                      to={`/stories/${story.slug}`}
                      className="kss-btn-primary w-full py-2.5 text-sm no-underline inline-flex items-center justify-center gap-1.5"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      Baca Sekarang
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Kinder AI Storyteller Native <dialog> */}
      <NativeDialog
        open={studioOpen}
        onClose={() => setStudioOpen(false)}
        title="Kinder AI Storyteller Studio"
      >
        <div className="space-y-4">
          <p className="text-sm text-[#4D5876] m-0">
            Rancang narasi cerita anak ramah usia dini, pesan moral, terjemahan Bahasa Inggris, pertanyaan sederhana,
            dan ide aktivitas kelas PAUD bersama Kinder AI Storyteller.
          </p>

          <form onSubmit={handleGenerateCustomStory} className="space-y-3.5">
            <div>
              <label htmlFor="ai-story-theme" className="block font-bold text-sm text-[#20233A] mb-1">
                Tema atau Judul Cerita
              </label>
              <input
                id="ai-story-theme"
                type="text"
                required
                value={customTheme}
                onChange={(e) => setCustomTheme(e.target.value)}
                placeholder="Contoh: Menjaga Kebersihan Sungai Bersama Kura-Kura"
                className="kss-input"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="ai-story-age" className="block font-bold text-sm text-[#20233A] mb-1">
                  Target Usia Anak
                </label>
                <select
                  id="ai-story-age"
                  value={customAge}
                  onChange={(e) => setCustomAge(e.target.value)}
                  className="kss-input"
                >
                  <option value="3-4 Tahun">3-4 Tahun (Kelompok Bermain)</option>
                  <option value="4-6 Tahun">4-6 Tahun (TK A &amp; TK B)</option>
                  <option value="6-7 Tahun">6-7 Tahun (Transisi SD Awal)</option>
                </select>
              </div>

              <div>
                <label htmlFor="ai-story-lang" className="block font-bold text-sm text-[#20233A] mb-1">
                  Bahasa Narasi
                </label>
                <select
                  id="ai-story-lang"
                  value={customLang}
                  onChange={(e) => setCustomLang(e.target.value as 'id' | 'en')}
                  className="kss-input"
                >
                  <option value="id">Bahasa Indonesia</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={aiLoading}
              className="kss-btn-primary w-full py-3 text-sm disabled:opacity-60"
            >
              {aiLoading ? 'Kinder AI sedang merangkai cerita...' : 'Hasilkan Cerita Ramah Anak'}
            </button>
          </form>

          {aiOutput && (
            <div className="rounded-2xl bg-[#F4FBFF] border-2 border-[#CBEBFF] p-4 space-y-3">
              {aiOutput.notice && (
                <div className="rounded-xl bg-[#FFF8E1] border border-[#FFD66B] px-3 py-2 text-xs font-semibold text-[#6F5000]">
                  {aiOutput.notice}
                </div>
              )}
              <h2 className="font-display text-lg font-bold text-[#20233A] m-0">{aiOutput.title}</h2>
              <p className="text-sm text-[#2D3654] leading-relaxed m-0">{aiOutput.narration}</p>
              <div className="rounded-xl bg-white p-3 border border-[#E2F2FF] text-xs">
                <strong className="text-[#196B9C]">Pesan Moral:</strong> {aiOutput.moralMessage}
              </div>
              {aiOutput.simpleQuestions.length > 0 && (
                <div className="text-xs">
                  <strong className="text-[#4B328A]">Pertanyaan Sederhana untuk Anak:</strong>
                  <ul className="mt-1 mb-0 pl-4 space-y-1">
                    {aiOutput.simpleQuestions.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
              )}
              {aiOutput.postReadingActivities.length > 0 && (
                <div className="text-xs">
                  <strong className="text-[#1C7A4D]">Ide Aktivitas Setelah Membaca:</strong>
                  <ul className="mt-1 mb-0 pl-4 space-y-1">
                    {aiOutput.postReadingActivities.map((act, i) => (
                      <li key={i}>{act}</li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="text-[11px] text-[#64708C] italic m-0">
                *Catatan: Hasil Kinder AI Storyteller berfungsi sebagai inspirasi kreatif dan tetap perlu ditinjau
                pendidik sebelum dibacakan di kelas.
              </p>
            </div>
          )}
        </div>
      </NativeDialog>
    </AppLayout>
  );
};
