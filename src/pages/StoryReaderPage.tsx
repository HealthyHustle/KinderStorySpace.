import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eraser,
  Heart,
  RotateCcw,
  Save,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { api } from '../services/api';
import { assetUrl } from '../utils/assets';
import { isSpeechSupported, speakStoryText, stopSpeaking } from '../utils/speech';
import type { AIStorytellerResponse, Story, StoryChoice } from '../types';

export const StoryReaderPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [pageIdx, setPageIdx] = useState(0);
  const [lang, setLang] = useState<'id' | 'en'>('id');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState(0.95);

  // Interactive page state (Malin Kundang outfit, memory choice, 3 endings, reflection journal & mini canvas)
  const [selectedChoice, setSelectedChoice] = useState<StoryChoice | null>(null);
  const [selectedEmotion, setSelectedEmotion] = useState<string>('');
  const [reflectionNote, setReflectionNote] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  // Kinder AI Storyteller panel state
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AIStorytellerResponse | null>(null);
  const [aiAgeGroup, setAiAgeGroup] = useState('4-6 Tahun');

  // Mini journal drawing canvas on Malin Kundang page 8
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [penColor, setPenColor] = useState('#3BA7D9');

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    setError('');
    setAiResult(null);

    api
      .getStoryBySlug(slug)
      .then((res) => {
        if (!active) return;
        setStory(res.story);
        if (res.progress) {
          const restoredIdx = Math.max(0, Math.min(res.progress.currentPage - 1, res.story.pages.length - 1));
          setPageIdx(restoredIdx);
          if (res.progress.reflectionNote) setReflectionNote(res.progress.reflectionNote);
        } else {
          setPageIdx(0);
        }
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Buku cerita tidak ditemukan.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      stopSpeaking();
    };
  }, [slug]);

  const currentPage = story?.pages[pageIdx];

  // Auto-save reading progress to backend DB whenever page changes
  useEffect(() => {
    if (!story) return;
    setSelectedChoice(null);
    stopSpeaking();
    setIsSpeaking(false);

    api
      .saveStoryProgress(story.id, {
        currentPage: pageIdx + 1,
        totalPages: story.pages.length,
      })
      .catch(() => {});
  }, [story, pageIdx]);

  const activeImage = selectedChoice?.resultImage || currentPage?.imageUrl || story?.coverImage || '';
  const activeNarration =
    (lang === 'en' ? selectedChoice?.resultNarrationEn : selectedChoice?.resultNarrationId) ||
    (lang === 'en' ? currentPage?.narrationEn : currentPage?.narrationId) ||
    '';

  const progressPercent = story ? Math.round(((pageIdx + 1) / story.pages.length) * 100) : 0;

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    if (!activeNarration) return;
    setIsSpeaking(true);
    speakStoryText(activeNarration, lang, {
      rate: speechRate,
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const handleChoiceSelect = (choice: StoryChoice) => {
    setSelectedChoice(choice);
    stopSpeaking();
    setIsSpeaking(false);
    if (story && currentPage?.interactionType === 'ending-choice') {
      api
        .saveStoryProgress(story.id, {
          currentPage: pageIdx + 1,
          totalPages: story.pages.length,
          chosenEnding: choice.labelId,
        })
        .catch(() => {});
    }
  };

  const handleSaveReflection = async () => {
    if (!story) return;
    const combinedNote = [selectedEmotion ? `Perasaan: ${selectedEmotion}` : '', reflectionNote.trim()]
      .filter(Boolean)
      .join(' - ');
    await api.saveStoryProgress(story.id, {
      currentPage: story.pages.length,
      totalPages: story.pages.length,
      reflectionNote: combinedNote || 'Selesai membaca cerita dengan penuh semangat!',
    });
    setSavedNotice('Refleksi & riwayat membaca berhasil tersimpan di Dashboard Profil Anda!');
    setTimeout(() => setSavedNotice(''), 4000);
  };

  const handleAskAI = async (taskType: 'simplify' | 'translate' | 'moral-and-questions') => {
    if (!story || !currentPage) return;
    setAiLoading(true);
    try {
      const targetLang = taskType === 'translate' ? (lang === 'id' ? 'en' : 'id') : lang;
      const res = await api.aiStoryteller({
        storyTitle: story.title,
        pageTitle: lang === 'en' ? currentPage.titleEn : currentPage.titleId,
        pageNarration: activeNarration,
        ageGroup: aiAgeGroup,
        language: targetLang,
        taskType,
      });
      setAiResult(res);
    } finally {
      setAiLoading(false);
    }
  };

  // Drawing canvas handlers for Page 8 reflection journal
  const getCanvasPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    const { x, y } = getCanvasPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCanvasPos(e);
    ctx.lineTo(x, y);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="kss-shell p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full border-4 border-[#8ED8F5] border-t-[#2690C9] animate-spin mx-auto" />
          <p className="font-display font-semibold text-[#4E5A78]">Membuka halaman buku cerita...</p>
        </div>
      </AppLayout>
    );
  }

  if (error || !story || !currentPage) {
    return (
      <AppLayout>
        <div className="kss-shell p-10 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#20233A]">{error || 'Cerita tidak ditemukan'}</h1>
          <Link to="/stories" className="kss-btn-primary px-6 py-3 text-sm no-underline inline-block">
            Kembali ke Katalog Buku Cerita
          </Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Top Reader Bar */}
        <div className="kss-shell px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to="/stories"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EAF8FF] hover:bg-[#D4F0FF] text-[#186898] font-display font-semibold text-sm no-underline transition"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Katalog Buku
            </Link>
            <img
              src={story.coverImage}
              alt=""
              className="w-11 h-9 rounded-lg object-cover border-2 border-[#D4EEFF] hidden sm:block"
            />
            <div>
              <h1 className="font-display text-lg sm:text-xl font-bold text-[#20233A] m-0">
                {lang === 'en' ? story.titleEn : story.title}
              </h1>
              <span className="text-xs font-bold text-[#5A6785]">
                {story.category} • Usia {story.ageRange}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Language Switch */}
            <div className="inline-flex rounded-full bg-[#EAF8FF] p-1 border-2 border-[#CBEBFF]">
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setIsSpeaking(false);
                  setLang('id');
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-0 cursor-pointer transition ${
                  lang === 'id' ? 'bg-white text-[#186EA3] shadow-sm' : 'bg-transparent text-[#556482]'
                }`}
              >
                Indonesia
              </button>
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setIsSpeaking(false);
                  setLang('en');
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-0 cursor-pointer transition ${
                  lang === 'en' ? 'bg-white text-[#186EA3] shadow-sm' : 'bg-transparent text-[#556482]'
                }`}
              >
                English
              </button>
            </div>

            {/* AI Voice Narration Button */}
            {isSpeechSupported() && (
              <button
                type="button"
                onClick={handleToggleSpeech}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 font-display font-semibold text-xs cursor-pointer transition ${
                  isSpeaking
                    ? 'bg-[#FFE5EC] border-[#F5A7CE] text-[#9E2352]'
                    : 'bg-[#FFF7DC] border-[#FFD66B] text-[#694A00] hover:bg-[#FFEAA3]'
                }`}
              >
                <img src={assetUrl('assets/items/dengarkan.png')} alt="" aria-hidden="true" className="w-5 h-5 object-contain" />
                {isSpeaking ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    Stop Suara
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    AI Bacakan Cerita
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Reading Progress Bar */}
        <div className="kss-shell px-5 py-3 flex items-center gap-4">
          <span className="font-display font-bold text-xs text-[#1D6D9E] whitespace-nowrap">
            Halaman {pageIdx + 1} dari {story.pages.length}
          </span>
          <div className="flex-1 h-3 rounded-full bg-[#E3F4FF] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPercent}%`,
                background: 'linear-gradient(90deg, #62C7F2 0%, #C9B9F5 55%, #F5A7CE 100%)',
              }}
            />
          </div>
          <span className="font-display font-bold text-xs text-[#20233A]">{progressPercent}%</span>
        </div>

        {/* Main Storybook Stage */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Story Illustration & Interactive Choices */}
          <div className="lg:col-span-7 kss-shell p-5 sm:p-6 space-y-5">
            <div className="relative rounded-3xl overflow-hidden border-4 border-[#EAF8FF] bg-[#EAF8FF] shadow-md aspect-[4/3]">
              <img
                src={assetUrl(activeImage)}
                alt={lang === 'en' ? currentPage.titleEn : currentPage.titleId}
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-white/95 text-[#20233A] font-display font-bold text-xs sm:text-sm shadow">
                  {lang === 'en' ? currentPage.titleEn : currentPage.titleId}
                </span>
              </div>
            </div>

            {/* Interactive Choice Panel (for Malin Kundang props, outfit, memory, 3 endings, emotions!) */}
            {currentPage.choices && currentPage.choices.length > 0 && (
              <div className="rounded-3xl bg-[#F4FBFF] border-2 border-[#D2EEFF] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-[#196798] m-0">
                    {currentPage.interactionType === 'outfit-toggle'
                      ? 'Interaktif: Pilih Pakaian & Ikat Kepala Malin!'
                      : currentPage.interactionType === 'memory-choice'
                      ? 'Interaktif: Bantu Malin Memilih Sikap Terbaik!'
                      : currentPage.interactionType === 'ending-choice'
                      ? 'Jelajahi 3 Pilihan Akhir Bahagia Malin & Ibu!'
                      : currentPage.interactionType === 'reflection-journal'
                      ? 'Bagaimana Perasaanmu Setelah Membaca Cerita Ini?'
                      : 'Kenali Benda-Benda Penting dalam Cerita!'}
                  </h2>
                  {selectedChoice && (
                    <button
                      type="button"
                      onClick={() => setSelectedChoice(null)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#5A6885] hover:text-[#20233A] bg-transparent border-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
                    </button>
                  )}
                </div>

                <div
                  className={`grid gap-3 ${
                    currentPage.choices.length === 3 ? 'sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
                  }`}
                >
                  {currentPage.choices.map((ch) => {
                    const isSelected =
                      currentPage.interactionType === 'reflection-journal'
                        ? selectedEmotion === ch.labelId
                        : selectedChoice?.id === ch.id;

                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          if (currentPage.interactionType === 'reflection-journal') {
                            setSelectedEmotion(ch.labelId);
                          } else {
                            handleChoiceSelect(ch);
                          }
                        }}
                        className={`rounded-2xl p-3 border-2 text-left flex flex-col items-center text-center gap-2 transition cursor-pointer ${
                          isSelected
                            ? 'bg-white border-[#3BA7D9] shadow-md scale-[1.02]'
                            : 'bg-white/80 border-[#D8F0FF] hover:border-[#8ED8F5]'
                        }`}
                      >
                        <img
                          src={ch.iconUrl}
                          alt={lang === 'en' ? ch.labelEn : ch.labelId}
                          className={`object-contain ${
                            currentPage.interactionType === 'ending-choice'
                              ? 'w-full h-20 rounded-xl object-cover'
                              : 'w-14 h-14'
                          }`}
                        />
                        <span className="font-display font-bold text-xs text-[#20233A]">
                          {lang === 'en' ? ch.labelEn : ch.labelId}
                        </span>
                        {ch.descriptionId && (
                          <span className="text-[11px] text-[#5B6785] leading-snug">
                            {lang === 'en' ? ch.descriptionEn : ch.descriptionId}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Reflection Journal & Drawing Canvas on Final Interactive Page */}
            {currentPage.interactionType === 'reflection-journal' && (
              <div className="rounded-3xl bg-[#FFFDF5] border-2 border-[#FCE3A2] p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <img src={assetUrl('assets/items/gambar.png')} alt="" className="w-8 h-8 object-contain" />
                    <h3 className="font-display text-base font-bold text-[#20233A] m-0">
                      Papan Gambar &amp; Pesan untuk Orang Tua
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {['#3BA7D9', '#F578B0', '#FFB703', '#52B788', '#7B5CD6'].map((col) => (
                      <button
                        key={col}
                        type="button"
                        aria-label={`Pilih warna ${col}`}
                        onClick={() => setPenColor(col)}
                        className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                          penColor === col ? 'border-[#20233A] scale-110' : 'border-white'
                        }`}
                        style={{ backgroundColor: col }}
                      />
                    ))}
                    <button
                      type="button"
                      onClick={clearCanvas}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#E6D6A8] text-xs font-bold text-[#5A5036] cursor-pointer ml-1"
                    >
                      <Eraser className="w-3.5 h-3.5" aria-hidden="true" /> Hapus
                    </button>
                  </div>
                </div>

                <canvas
                  ref={canvasRef}
                  width={600}
                  height={200}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  className="w-full h-44 rounded-2xl bg-white border-2 border-dashed border-[#E6D29C] touch-none cursor-crosshair"
                />

                <div>
                  <label htmlFor="reflection-note" className="block font-bold text-xs text-[#20233A] mb-1">
                    Tulis pesan sayang untuk Ibu/Ayah atau catatan refleksi kelas:
                  </label>
                  <textarea
                    id="reflection-note"
                    rows={2}
                    value={reflectionNote}
                    onChange={(e) => setReflectionNote(e.target.value)}
                    placeholder="Contoh: Terima kasih Ibu selalu menyayangi dan merawat aku..."
                    className="kss-input"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs text-[#6B5728]">
                    <img src={assetUrl('assets/items/rekam.png')} alt="" className="w-6 h-6 object-contain" />
                    <span>Ajak anak menceritakan kembali pesan ini secara lisan!</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveReflection}
                    className="kss-btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-xs"
                  >
                    <Save className="w-4 h-4" aria-hidden="true" />
                    Simpan Refleksi
                  </button>
                </div>

                {savedNotice && (
                  <div className="flex items-center gap-2 rounded-xl bg-[#EEFCF4] border border-[#AEE5C5] px-3 py-2 text-xs font-bold text-[#1A6F43]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {savedNotice}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Story Narration + Controls + Kinder AI Storyteller */}
          <div className="lg:col-span-5 space-y-5">
            <div className="kss-shell p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#EAF8FF] text-[#1A6D9C] font-display font-bold text-xs">
                  Halaman {pageIdx + 1}
                </span>
                <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#56607E]">
                  Kecepatan Suara:
                  <select
                    aria-label="Kecepatan suara narasi"
                    value={speechRate}
                    onChange={(e) => setSpeechRate(Number(e.target.value))}
                    className="rounded-lg border border-[#CBEBFF] bg-white px-2 py-0.5 text-xs"
                  >
                    <option value={0.8}>Pelan (0.8x)</option>
                    <option value={0.95}>Ramah Anak (0.95x)</option>
                    <option value={1.1}>Ceria (1.1x)</option>
                  </select>
                </label>
              </div>

              <p className="text-base sm:text-lg leading-[1.8] text-[#20233A] font-medium m-0">{activeNarration}</p>

              {(currentPage.promptQuestionId || currentPage.promptQuestionEn) && (
                <div className="rounded-2xl bg-[#FFF6FA] border-2 border-[#FAD5E8] p-3.5 text-sm">
                  <span className="font-display font-bold text-xs text-[#A12C65] block mb-1">
                    💬 Pertanyaan Interaktif untuk Anak:
                  </span>
                  <span className="text-[#3C2D46] font-semibold">
                    {lang === 'en' ? currentPage.promptQuestionEn : currentPage.promptQuestionId}
                  </span>
                </div>
              )}

              {/* Page Navigation */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E6F4FF]">
                <button
                  type="button"
                  disabled={pageIdx === 0}
                  onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
                  className="kss-btn-outline inline-flex items-center gap-1.5 px-5 py-2.5 text-sm disabled:opacity-40"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Sebelumnya
                </button>

                {pageIdx < story.pages.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setPageIdx((i) => Math.min(story.pages.length - 1, i + 1))}
                    className="kss-btn-primary inline-flex items-center gap-1.5 px-6 py-2.5 text-sm"
                  >
                    Selanjutnya
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <Link
                    to="/profile"
                    className="kss-btn-secondary inline-flex items-center gap-1.5 px-5 py-2.5 text-sm no-underline"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Selesai • Lihat Riwayat
                  </Link>
                )}
              </div>
            </div>

            {/* Moral Message Card */}
            <div className="kss-card p-5 bg-gradient-to-br from-[#FFFDF2] to-[#FFF5FA]">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#FFE598] flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-[#9C5C00]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#20233A] m-0">Pesan Moral Cerita</h2>
                  <p className="text-sm text-[#4F5A78] mt-1 mb-0 leading-relaxed">
                    {lang === 'en' ? story.moralMessageEn : story.moralMessage}
                  </p>
                </div>
              </div>
            </div>

            {/* Kinder AI Storyteller Panel */}
            <div className="kss-shell p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[#4B328A] m-0 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#8B68E8]" aria-hidden="true" />
                  Kinder AI Storyteller
                </h2>
                <select
                  aria-label="Sesuaikan usia untuk Kinder AI"
                  value={aiAgeGroup}
                  onChange={(e) => setAiAgeGroup(e.target.value)}
                  className="rounded-full border border-[#D4C5FA] bg-[#F7F3FF] px-3 py-1 text-xs font-bold text-[#4B328A]"
                >
                  <option value="3-4 Tahun">Usia 3-4 Thn</option>
                  <option value="4-6 Tahun">Usia 4-6 Thn</option>
                  <option value="6-7 Tahun">Usia 6-7 Thn</option>
                </select>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={() => handleAskAI('simplify')}
                  className="px-3.5 py-2 rounded-full bg-[#EFE9FF] hover:bg-[#E0D4FF] text-[#4B328A] font-bold text-xs border-0 cursor-pointer transition disabled:opacity-50"
                >
                  Sederhanakan Sesuai Usia
                </button>
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={() => handleAskAI('translate')}
                  className="px-3.5 py-2 rounded-full bg-[#EAF8FF] hover:bg-[#D4F0FF] text-[#186898] font-bold text-xs border-0 cursor-pointer transition disabled:opacity-50"
                >
                  Terjemahkan ke {lang === 'id' ? 'English' : 'Indonesia'}
                </button>
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={() => handleAskAI('moral-and-questions')}
                  className="px-3.5 py-2 rounded-full bg-[#FFF4D6] hover:bg-[#FFE6A1] text-[#7A5500] font-bold text-xs border-0 cursor-pointer transition disabled:opacity-50"
                >
                  Pertanyaan &amp; Aktivitas PAUD
                </button>
              </div>

              {aiLoading && (
                <p className="text-xs font-bold text-[#5E479C] m-0 animate-pulse">
                  Kinder AI Storyteller sedang menyiapkan materi cerita ramah anak...
                </p>
              )}

              {aiResult && (
                <div className="rounded-2xl bg-[#F8F6FF] border border-[#DFD2FF] p-4 space-y-2.5 text-xs">
                  {aiResult.notice && (
                    <p className="bg-[#FFF8E1] text-[#745400] px-2.5 py-1.5 rounded-xl font-semibold m-0">
                      {aiResult.notice}
                    </p>
                  )}
                  <p className="text-[#20233A] leading-relaxed m-0">{aiResult.narration}</p>
                  {aiResult.simpleQuestions.length > 0 && (
                    <div>
                      <strong className="text-[#4B328A]">Pertanyaan Sederhana:</strong>
                      <ul className="mt-1 mb-0 pl-4 space-y-0.5 text-[#434E6B]">
                        {aiResult.simpleQuestions.map((q, i) => (
                          <li key={i}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {aiResult.postReadingActivities.length > 0 && (
                    <div>
                      <strong className="text-[#1C7A4D]">Ide Aktivitas Setelah Membaca:</strong>
                      <ul className="mt-1 mb-0 pl-4 space-y-0.5 text-[#434E6B]">
                        {aiResult.postReadingActivities.map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Post-Reading Activities from Story */}
            {story.postReadingActivities.length > 0 && (
              <div className="kss-card p-5 space-y-2.5">
                <h2 className="font-display text-base font-bold text-[#20233A] m-0">
                  Ide Aktivitas Kelas Setelah Membaca
                </h2>
                {story.postReadingActivities.map((act) => (
                  <div key={act.id} className="rounded-2xl bg-[#F4FBFF] p-3 border border-[#DCEFFF]">
                    <div className="font-display font-bold text-xs text-[#196798]">
                      {lang === 'en' ? act.titleEn : act.titleId}
                    </div>
                    <p className="text-xs text-[#54607E] mt-1 mb-0">
                      {lang === 'en' ? act.descriptionEn : act.descriptionId}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
