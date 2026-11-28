import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  GraduationCap,
  HelpCircle,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { api } from '../services/api';
import { assetUrl } from '../utils/assets';
import type { ModuleProgressItem, PGPAUDModule } from '../types';

export const ModulesPage: React.FC = () => {
  const [modules, setModules] = useState<PGPAUDModule[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, ModuleProgressItem>>({});
  const [selectedId, setSelectedId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'materi' | 'aktivitas' | 'kuis'>('materi');

  // Quiz & reflection state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [reflectionText, setReflectionText] = useState('');
  const [reflectionSaved, setReflectionSaved] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .getModules()
      .then((res) => {
        if (!active) return;
        setModules(res.modules);
        setProgressMap(res.progressMap);
        if (res.modules.length > 0) {
          setSelectedId(res.modules[0].id);
          setReflectionText(res.progressMap[res.modules[0].id]?.reflectionAnswer || '');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const currentModule = modules.find((m) => m.id === selectedId) || modules[0];
  const currentProgress = currentModule ? progressMap[currentModule.id] : undefined;

  const handleSelectModule = (mod: PGPAUDModule) => {
    setSelectedId(mod.id);
    setActiveTab('materi');
    setQuizAnswers({});
    setQuizSubmitted(false);
    setReflectionSaved(false);
    setReflectionText(progressMap[mod.id]?.reflectionAnswer || '');
  };

  const handleToggleSubtopic = async (subtopicId: string) => {
    if (!currentModule) return;
    const prev = currentProgress?.completedSubtopics || [];
    const next = prev.includes(subtopicId) ? prev.filter((id) => id !== subtopicId) : [...prev, subtopicId];
    const res = await api.saveModuleProgress(currentModule.id, { completedSubtopics: next });
    setProgressMap((m) => ({ ...m, [currentModule.id]: res.progress }));
  };

  const handleSaveReflection = async () => {
    if (!currentModule) return;
    const res = await api.saveModuleProgress(currentModule.id, { reflectionAnswer: reflectionText });
    setProgressMap((m) => ({ ...m, [currentModule.id]: res.progress }));
    setReflectionSaved(true);
    setTimeout(() => setReflectionSaved(false), 3000);
  };

  const handleSubmitQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentModule || currentModule.quiz.length === 0) return;
    let correct = 0;
    for (const q of currentModule.quiz) {
      if (quizAnswers[q.id] === q.correctIndex) correct += 1;
    }
    const score = Math.round((correct / currentModule.quiz.length) * 100);
    setQuizSubmitted(true);
    const res = await api.saveModuleProgress(currentModule.id, { quizScore: score });
    setProgressMap((m) => ({ ...m, [currentModule.id]: res.progress }));
  };

  const completedModulesCount = modules.filter((m) => progressMap[m.id]?.completed).length;

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <section
          className="kss-shell p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #EAF8FF 58%, #F4EEFF 100%)',
          }}
        >
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E5DCFF] text-[#4C2F96] font-display font-bold text-xs">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              Kurikulum &amp; Pedagogi Pendidikan Anak Usia Dini
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#20233A] m-0">
              Ruang Belajar PGPAUD
            </h1>
            <p className="text-base text-[#4D5876] m-0">
              Pelajari dunia pendidikan anak usia dini melalui modul interaktif, contoh aktivitas kelas, dan kuis
              evaluasi.
            </p>
          </div>

          <div className="rounded-3xl bg-white border-2 border-[#D2EEFF] px-5 py-4 flex items-center gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF3CC] flex items-center justify-center">
              <Trophy className="w-6 h-6 text-[#B37E00]" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-[#20233A]">
                {completedModulesCount} / {modules.length}
              </div>
              <div className="text-xs font-bold text-[#5A6785]">Modul Selesai</div>
            </div>
          </div>
        </section>

        {/* 6 Modules Selector Grid */}
        <section aria-label="Katalog Modul PGPAUD">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="kss-card p-5 h-36 animate-pulse bg-[#EEF8FF]" />
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {modules.map((mod) => {
                const prog = progressMap[mod.id];
                const pct = prog?.progressPercent || 0;
                const active = currentModule?.id === mod.id;

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleSelectModule(mod)}
                    className={`text-left rounded-3xl p-5 border-2 transition cursor-pointer flex flex-col justify-between gap-3 ${
                      active
                        ? 'bg-white border-[#3BA7D9] shadow-lg scale-[1.01]'
                        : 'bg-white/90 border-[#DDF1FF] hover:border-[#8ED8F5]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 p-1.5"
                          style={{ backgroundColor: `${mod.colorAccent}38` }}
                        >
                          <img src={assetUrl(mod.iconAsset)} alt="" className="w-9 h-9 object-contain" />
                        </div>
                        <div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#227CB0]">
                            MODUL {mod.number}
                          </span>
                          <h2 className="font-display text-base font-bold text-[#20233A] m-0 leading-snug">
                            {mod.title}
                          </h2>
                        </div>
                      </div>
                      {prog?.completed && (
                        <CheckCircle2 className="w-5 h-5 text-[#229A5A] shrink-0" aria-label="Selesai" />
                      )}
                    </div>

                    <p className="text-xs text-[#54607E] m-0 line-clamp-2 leading-relaxed">{mod.shortDescription}</p>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#5A6785]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {mod.estimatedMinutes} menit
                        </span>
                        <span className="text-[#186FA3]">{pct}% selesai</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#EAF6FF] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${pct}%`, backgroundColor: '#3BA7D9' }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Active Module Study Workspace */}
        {currentModule && (
          <section className="kss-shell p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b-2 border-[#EAF6FF]">
              <div className="space-y-1">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EAF8FF] text-[#1A6D9C] font-display font-bold text-xs">
                  MODUL {currentModule.number} • {currentModule.subtopics.length} Submateri
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#20233A] m-0">
                  {currentModule.title}
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentModule.attachments.map((att) => (
                  <a
                    key={att.name}
                    href={att.url}
                    download={att.name}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF7DC] border border-[#FFD66B] text-xs font-bold text-[#6B4E00] no-underline hover:bg-[#FFECAE]"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Unduh Handout
                  </a>
                ))}
              </div>
            </div>

            {/* Module Section Tabs */}
            <div className="inline-flex flex-wrap gap-2 bg-[#EAF8FF] p-1.5 rounded-2xl">
              {(
                [
                  { id: 'materi', label: 'Materi & Submateri', icon: BookMarked },
                  { id: 'aktivitas', label: 'Aktivitas & Refleksi', icon: Sparkles },
                  { id: 'kuis', label: `Kuis Evaluasi (${currentModule.quiz.length})`, icon: HelpCircle },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-display font-semibold text-xs sm:text-sm border-0 cursor-pointer transition ${
                    activeTab === id ? 'bg-white text-[#186EA3] shadow-sm' : 'bg-transparent text-[#506080]'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>

            {activeTab === 'materi' && (
              <div className="space-y-6">
                {/* Tujuan Pembelajaran */}
                <div className="rounded-2xl bg-[#F4FBFF] border-2 border-[#D4EFFF] p-5">
                  <h3 className="font-display text-base font-bold text-[#186898] mt-0 mb-2.5">
                    🎯 Tujuan Pembelajaran
                  </h3>
                  <ul className="m-0 pl-5 space-y-1.5 text-sm text-[#2E3856]">
                    {currentModule.learningObjectives.map((obj, idx) => (
                      <li key={idx}>{obj}</li>
                    ))}
                  </ul>
                </div>

                {/* Materi Inti */}
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-[#20233A] m-0">Materi Inti</h3>
                  <p className="text-sm sm:text-base text-[#394463] leading-relaxed m-0">
                    {currentModule.coreMaterial}
                  </p>
                </div>

                {/* Penjelasan Setiap Submateri */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-[#20233A] m-0">
                      Submateri &amp; Contoh Penerapan PAUD
                    </h3>
                    <span className="text-xs font-bold text-[#5A6785]">
                      Centang setelah selesai membaca
                    </span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {currentModule.subtopics.map((sub, i) => {
                      const done = currentProgress?.completedSubtopics?.includes(sub.id) || false;
                      return (
                        <div
                          key={sub.id}
                          className={`rounded-2xl border-2 p-5 transition flex flex-col justify-between ${
                            done ? 'bg-[#F3FCF7] border-[#B2E5C9]' : 'bg-white border-[#E0F2FF]'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <h4 className="font-display text-base font-bold text-[#20233A] m-0">
                                {i + 1}. {sub.title}
                              </h4>
                              <button
                                type="button"
                                onClick={() => handleToggleSubtopic(sub.id)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border-0 cursor-pointer shrink-0 transition ${
                                  done
                                    ? 'bg-[#229A5A] text-white'
                                    : 'bg-[#EAF8FF] text-[#1A6D9C] hover:bg-[#CFEFFF]'
                                }`}
                              >
                                {done ? (
                                  <>
                                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> Dipelajari
                                  </>
                                ) : (
                                  <>
                                    <Circle className="w-3.5 h-3.5" aria-hidden="true" /> Tandai Selesai
                                  </>
                                )}
                              </button>
                            </div>
                            <p className="text-sm text-[#394463] leading-relaxed mt-2.5 mb-3">{sub.content}</p>
                          </div>
                          <div className="rounded-xl bg-[#FFF9E8] border border-[#FBE39E] p-3 text-xs text-[#5E470B]">
                            <strong>Contoh Penerapan di Kelas PAUD:</strong> {sub.paudApplication}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Rangkuman */}
                <div className="rounded-2xl bg-[#F7F3FF] border-2 border-[#E1D6FF] p-5">
                  <h3 className="font-display text-base font-bold text-[#4C3194] mt-0 mb-2">📌 Rangkuman Modul</h3>
                  <p className="text-sm text-[#393058] leading-relaxed m-0">{currentModule.summary}</p>
                </div>
              </div>
            )}

            {activeTab === 'aktivitas' && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-display text-lg font-bold text-[#20233A] m-0">
                    Contoh Aktivitas Pembelajaran PAUD
                  </h3>
                  {currentModule.activityExamples.map((act, idx) => (
                    <div key={idx} className="rounded-2xl bg-[#F4FBFF] border-2 border-[#D4EFFF] p-5 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-[#196798] m-0">{act.title}</h4>
                        <span className="px-3 py-1 rounded-full bg-white text-xs font-extrabold text-[#1A6D9C]">
                          Target: {act.ageGroup}
                        </span>
                      </div>
                      <ol className="m-0 pl-5 space-y-1.5 text-sm text-[#34405E]">
                        {act.steps.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>

                {/* Refleksi Mahasiswa/Pendidik */}
                <div className="rounded-2xl bg-[#FFF6FA] border-2 border-[#FAD5E8] p-5 space-y-3">
                  <h3 className="font-display text-base font-bold text-[#9C2B62] m-0">
                    💭 Refleksi Pendidik &amp; Calon Guru PAUD
                  </h3>
                  <ul className="m-0 pl-5 space-y-1 text-sm text-[#4B3448]">
                    {currentModule.reflectionPrompts.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                  <label htmlFor="module-reflection" className="block text-xs font-bold text-[#7A2952] pt-1">
                    Tulis catatan refleksi Anda (tersimpan di profil):
                  </label>
                  <textarea
                    id="module-reflection"
                    rows={4}
                    value={reflectionText}
                    onChange={(e) => setReflectionText(e.target.value)}
                    placeholder="Tuliskan pemahaman atau ide penerapan Anda di kelas PAUD..."
                    className="kss-input"
                  />
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSaveReflection}
                      className="kss-btn-primary px-5 py-2.5 text-xs"
                    >
                      Simpan Refleksi
                    </button>
                    {reflectionSaved && (
                      <span className="text-xs font-bold text-[#1C7A4D]">✓ Refleksi berhasil disimpan!</span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'kuis' && (
              <form onSubmit={handleSubmitQuiz} className="space-y-5 max-w-3xl">
                {currentProgress?.quizScore !== null && currentProgress?.quizScore !== undefined && (
                  <div className="rounded-2xl bg-[#EEFCF4] border-2 border-[#AEE5C5] px-4 py-3 text-sm font-bold text-[#1A6F43] flex items-center justify-between">
                    <span>Skor Kuis Tersimpan: {currentProgress.quizScore}%</span>
                    <span>{currentProgress.quizPassed ? 'Lulus Evaluasi ✓' : 'Coba Lagi'}</span>
                  </div>
                )}

                {currentModule.quiz.map((q, qIdx) => {
                  const chosen = quizAnswers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <fieldset key={q.id} className="rounded-2xl bg-[#FAFDFF] border-2 border-[#DCEFFF] p-5 space-y-3">
                      <legend className="font-display font-bold text-base text-[#20233A] px-1">
                        {qIdx + 1}. {q.question}
                      </legend>
                      <div className="space-y-2">
                        {q.options.map((opt, oIdx) => (
                          <label
                            key={oIdx}
                            className={`flex items-start gap-2.5 rounded-xl border-2 p-3 text-sm cursor-pointer transition ${
                              chosen === oIdx
                                ? 'border-[#3BA7D9] bg-[#EAF8FF] font-semibold'
                                : 'border-[#E6F4FF] bg-white hover:border-[#B8E8FF]'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`quiz-${q.id}`}
                              checked={chosen === oIdx}
                              onChange={() => {
                                setQuizSubmitted(false);
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                              }}
                              className="mt-1 accent-[#3BA7D9]"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>

                      {quizSubmitted && (
                        <div
                          className={`rounded-xl p-3 text-xs font-semibold ${
                            isCorrect ? 'bg-[#EEFCF4] text-[#1A6F43]' : 'bg-[#FFF2F4] text-[#B3263B]'
                          }`}
                        >
                          <strong>{isCorrect ? 'Benar! ' : 'Belum tepat. '}</strong>
                          {q.explanation}
                        </div>
                      )}
                    </fieldset>
                  );
                })}

                <button
                  type="submit"
                  disabled={Object.keys(quizAnswers).length < currentModule.quiz.length}
                  className="kss-btn-primary px-7 py-3 text-sm disabled:opacity-50"
                >
                  Periksa Jawaban &amp; Simpan Skor
                </button>
              </form>
            )}
          </section>
        )}
      </div>
    </AppLayout>
  );
};
