import React, { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Edit3,
  Eye,
  GraduationCap,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserCheck,
  Users,
  UserX,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { NativeDialog } from '../components/NativeDialog';
import { api } from '../services/api';
import { assetUrl } from '../utils/assets';
import type { AdminStats, PGPAUDModule, Story, StoryCategory, UserProfile } from '../types';

type AdminTab = 'overview' | 'stories' | 'modules' | 'users';

export const AdminDashboardPage: React.FC = () => {
  const [tab, setTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [stories, setStories] = useState<Story[]>([]);
  const [modules, setModules] = useState<PGPAUDModule[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  // User search/filter
  const [userSearch, setUserSearch] = useState('');
  const [userStatusFilter, setUserStatusFilter] = useState('');
  const [accountStatusFilter, setAccountStatusFilter] = useState('');
  const [userDetail, setUserDetail] = useState<{
    user: UserProfile;
    summary: { storiesRead: number; storiesCompleted: number; modulesCompleted: number };
  } | null>(null);

  // Story modal state
  const [storyDialogOpen, setStoryDialogOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<Story | null>(null);
  const [storyForm, setStoryForm] = useState({
    title: '',
    titleEn: '',
    category: 'Cerita Edukatif' as StoryCategory,
    shortDescription: '',
    shortDescriptionEn: '',
    moralMessage: '',
    moralMessageEn: '',
    ageRange: '4-6 Tahun',
    readingTimeMinutes: 5,
    coverImage: '/assets/covers/pelangi-persahabatan.svg',
    isPopular: false,
    page1TitleId: '',
    page1NarrationId: '',
    page1NarrationEn: '',
    page1ImageUrl: '',
  });

  // Module modal state
  const [moduleDialogOpen, setModuleDialogOpen] = useState(false);
  const [editingModule, setEditingModule] = useState<PGPAUDModule | null>(null);
  const [moduleForm, setModuleForm] = useState({
    title: '',
    shortDescription: '',
    estimatedMinutes: 25,
    coreMaterial: '',
    summary: '',
    objectiveText: '',
    subtopicTitle: '',
    subtopicContent: '',
    subtopicPaud: '',
    quizQuestion: '',
    quizOptionA: '',
    quizOptionB: '',
    quizOptionC: '',
    quizCorrectIndex: 0,
    attachmentName: '',
    attachmentUrl: '',
  });

  // Delete confirm modal
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'story' | 'module'; id: string; title: string } | null>(
    null
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [sRes, stRes, mRes, uRes] = await Promise.all([
        api.getAdminStats(),
        api.getStories(),
        api.getModules(),
        api.getAdminUsers({
          search: userSearch,
          userStatus: userStatusFilter,
          accountStatus: accountStatusFilter,
        }),
      ]);
      setStats(sRes.stats);
      setStories(stRes.stories);
      setModules(mRes.modules);
      setUsers(uRes.users);
    } finally {
      setLoading(false);
    }
  }, [userSearch, userStatusFilter, accountStatusFilter]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleUploadAsset = async (
    file: File,
    onDone: (res: { url: string; name: string; type: string }) => void
  ) => {
    try {
      const uploaded = await api.uploadFile(file);
      onDone(uploaded);
      showToast(`File "${uploaded.name}" berhasil diunggah.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal mengunggah file.');
    }
  };

  // Story CRUD handlers
  const openCreateStory = () => {
    setEditingStory(null);
    setStoryForm({
      title: '',
      titleEn: '',
      category: 'Cerita Edukatif',
      shortDescription: '',
      shortDescriptionEn: '',
      moralMessage: '',
      moralMessageEn: '',
      ageRange: '4-6 Tahun',
      readingTimeMinutes: 5,
      coverImage: '/assets/covers/pelangi-persahabatan.svg',
      isPopular: false,
      page1TitleId: 'Halaman Pembuka',
      page1NarrationId: '',
      page1NarrationEn: '',
      page1ImageUrl: '/assets/covers/pelangi-persahabatan.svg',
    });
    setStoryDialogOpen(true);
  };

  const openEditStory = (story: Story) => {
    setEditingStory(story);
    const p1 = story.pages[0];
    setStoryForm({
      title: story.title,
      titleEn: story.titleEn,
      category: story.category,
      shortDescription: story.shortDescription,
      shortDescriptionEn: story.shortDescriptionEn,
      moralMessage: story.moralMessage,
      moralMessageEn: story.moralMessageEn,
      ageRange: story.ageRange,
      readingTimeMinutes: story.readingTimeMinutes,
      coverImage: story.coverImage,
      isPopular: story.isPopular,
      page1TitleId: p1?.titleId || story.title,
      page1NarrationId: p1?.narrationId || '',
      page1NarrationEn: p1?.narrationEn || '',
      page1ImageUrl: p1?.imageUrl || story.coverImage,
    });
    setStoryDialogOpen(true);
  };

  const handleSaveStory = async (e: React.FormEvent) => {
    e.preventDefault();
    const pagesPayload = editingStory
      ? editingStory.pages.map((p, idx) =>
          idx === 0
            ? {
                ...p,
                titleId: storyForm.page1TitleId || p.titleId,
                narrationId: storyForm.page1NarrationId || p.narrationId,
                narrationEn: storyForm.page1NarrationEn || p.narrationEn,
                imageUrl: storyForm.page1ImageUrl || storyForm.coverImage,
              }
            : p
        )
      : [
          {
            pageNumber: 1,
            titleId: storyForm.page1TitleId || storyForm.title,
            titleEn: storyForm.titleEn || storyForm.title,
            imageUrl: storyForm.page1ImageUrl || storyForm.coverImage,
            narrationId: storyForm.page1NarrationId || storyForm.shortDescription,
            narrationEn: storyForm.page1NarrationEn || storyForm.shortDescriptionEn || storyForm.shortDescription,
          },
        ];

    const payload: Partial<Story> = {
      title: storyForm.title,
      titleEn: storyForm.titleEn || storyForm.title,
      category: storyForm.category,
      shortDescription: storyForm.shortDescription,
      shortDescriptionEn: storyForm.shortDescriptionEn || storyForm.shortDescription,
      moralMessage: storyForm.moralMessage,
      moralMessageEn: storyForm.moralMessageEn || storyForm.moralMessage,
      ageRange: storyForm.ageRange,
      readingTimeMinutes: Number(storyForm.readingTimeMinutes),
      coverImage: storyForm.coverImage,
      languages: ['id', 'en'],
      isPopular: storyForm.isPopular,
      pages: pagesPayload,
    };

    if (editingStory) {
      const res = await api.updateStory(editingStory.id, payload);
      showToast(res.message);
    } else {
      const res = await api.createStory(payload);
      showToast(res.message);
    }
    setStoryDialogOpen(false);
    await loadAll();
  };

  // Module CRUD handlers
  const openCreateModule = () => {
    setEditingModule(null);
    setModuleForm({
      title: '',
      shortDescription: '',
      estimatedMinutes: 25,
      coreMaterial: '',
      summary: '',
      objectiveText: 'Memahami konsep inti pembelajaran PAUD',
      subtopicTitle: 'Pengantar Materi',
      subtopicContent: '',
      subtopicPaud: '',
      quizQuestion: '',
      quizOptionA: '',
      quizOptionB: '',
      quizOptionC: '',
      quizCorrectIndex: 0,
      attachmentName: '',
      attachmentUrl: '',
    });
    setModuleDialogOpen(true);
  };

  const openEditModule = (mod: PGPAUDModule) => {
    setEditingModule(mod);
    const s1 = mod.subtopics[0];
    const q1 = mod.quiz[0];
    const a1 = mod.attachments[0];
    setModuleForm({
      title: mod.title,
      shortDescription: mod.shortDescription,
      estimatedMinutes: mod.estimatedMinutes,
      coreMaterial: mod.coreMaterial,
      summary: mod.summary,
      objectiveText: mod.learningObjectives.join('\n'),
      subtopicTitle: s1?.title || '',
      subtopicContent: s1?.content || '',
      subtopicPaud: s1?.paudApplication || '',
      quizQuestion: q1?.question || '',
      quizOptionA: q1?.options[0] || '',
      quizOptionB: q1?.options[1] || '',
      quizOptionC: q1?.options[2] || '',
      quizCorrectIndex: q1?.correctIndex ?? 0,
      attachmentName: a1?.name || '',
      attachmentUrl: a1?.url || '',
    });
    setModuleDialogOpen(true);
  };

  const handleSaveModule = async (e: React.FormEvent) => {
    e.preventDefault();
    const objectives = moduleForm.objectiveText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const nextSubtopics = editingModule
      ? editingModule.subtopics.map((s, idx) =>
          idx === 0
            ? {
                ...s,
                title: moduleForm.subtopicTitle || s.title,
                content: moduleForm.subtopicContent || s.content,
                paudApplication: moduleForm.subtopicPaud || s.paudApplication,
              }
            : s
        )
      : [
          {
            id: `sub-${Date.now()}`,
            title: moduleForm.subtopicTitle || 'Submateri Utama',
            content: moduleForm.subtopicContent || moduleForm.coreMaterial,
            paudApplication: moduleForm.subtopicPaud || 'Diterapkan melalui aktivitas bermain di kelas PAUD.',
          },
        ];

    const nextQuiz =
      moduleForm.quizQuestion.trim() && moduleForm.quizOptionA.trim() && moduleForm.quizOptionB.trim()
        ? [
            {
              id: editingModule?.quiz[0]?.id || `q-${Date.now()}`,
              question: moduleForm.quizQuestion.trim(),
              options: [moduleForm.quizOptionA, moduleForm.quizOptionB, moduleForm.quizOptionC].filter((o) => o.trim()),
              correctIndex: Number(moduleForm.quizCorrectIndex),
              explanation: 'Evaluasi pemahaman konsep PGPAUD sesuai materi modul.',
            },
            ...(editingModule?.quiz.slice(1) || []),
          ]
        : editingModule?.quiz || [];

    const nextAttachments =
      moduleForm.attachmentName && moduleForm.attachmentUrl
        ? [{ name: moduleForm.attachmentName, url: moduleForm.attachmentUrl, type: 'application/octet-stream' }]
        : editingModule?.attachments || [];

    const payload: Partial<PGPAUDModule> = {
      title: moduleForm.title,
      shortDescription: moduleForm.shortDescription,
      estimatedMinutes: Number(moduleForm.estimatedMinutes),
      coreMaterial: moduleForm.coreMaterial,
      summary: moduleForm.summary,
      learningObjectives: objectives.length > 0 ? objectives : ['Memahami materi modul PGPAUD.'],
      subtopics: nextSubtopics,
      quiz: nextQuiz,
      attachments: nextAttachments,
    };

    if (editingModule) {
      const res = await api.updateModule(editingModule.id, payload);
      showToast(res.message);
    } else {
      const res = await api.createModule(payload);
      showToast(res.message);
    }
    setModuleDialogOpen(false);
    await loadAll();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'story') {
      const res = await api.deleteStory(deleteTarget.id);
      showToast(res.message);
    } else {
      const res = await api.deleteModule(deleteTarget.id);
      showToast(res.message);
    }
    setDeleteTarget(null);
    await loadAll();
  };

  const handleToggleUserStatus = async (u: UserProfile) => {
    const nextStatus = u.accountStatus === 'active' ? 'inactive' : 'active';
    try {
      const res = await api.toggleAdminUserStatus(u.id, nextStatus);
      showToast(res.message);
      await loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal mengubah status akun.');
    }
  };

  const handleViewUserDetail = async (id: string) => {
    const res = await api.getAdminUserDetail(id);
    setUserDetail(res);
  };

  return (
    <AppLayout>
      <div className="space-y-7">
        {/* Admin Header */}
        <section
          className="kss-shell p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4"
          style={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #EAF8FF 58%, #FFF7DC 100%)',
          }}
        >
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFE494] text-[#6B4B00] font-display font-bold text-xs">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Role-Based Access Control • Administrator Terotorisasi
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#20233A] m-0">
              Admin Dashboard | Kinder Story Space
            </h1>
            <p className="text-sm text-[#4D5876] m-0">
              Kelola koleksi buku cerita anak, modul pembelajaran PGPAUD, serta data dan status akun pengguna secara
              real-time dari database.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border-2 border-[#D4EEFF]">
            {(
              [
                { id: 'overview', label: 'Overview', icon: ShieldCheck },
                { id: 'stories', label: 'Buku Cerita', icon: BookOpen },
                { id: 'modules', label: 'Modul PGPAUD', icon: GraduationCap },
                { id: 'users', label: 'Pengguna', icon: Users },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-display font-semibold text-xs sm:text-sm border-0 cursor-pointer transition ${
                  tab === id ? 'bg-[#3BA7D9] text-white shadow-sm' : 'bg-transparent text-[#4B5878] hover:bg-[#EAF8FF]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </section>

        {toast && (
          <div
            role="status"
            className="rounded-2xl bg-[#EEFCF4] border-2 border-[#AEE5C5] px-5 py-3 text-sm font-bold text-[#1A6F43] flex items-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            {toast}
          </div>
        )}

        {/* A. OVERVIEW STATS */}
        {tab === 'overview' && (
          <section className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Pengguna', val: stats?.totalUsers ?? 0, bg: '#EAF8FF', color: '#176898' },
                { label: 'Total Mahasiswa', val: stats?.totalMahasiswa ?? 0, bg: '#F4F0FF', color: '#5A3BA3' },
                { label: 'Total Guru PAUD', val: stats?.totalGuru ?? 0, bg: '#FFF3F9', color: '#A8326A' },
                { label: 'Total Dosen', val: stats?.totalDosen ?? 0, bg: '#FFF8E0', color: '#9C6D00' },
                { label: 'Total Orang Tua', val: stats?.totalOrangTua ?? 0, bg: '#EEFCF4', color: '#1B7A49' },
                { label: 'Total Buku Cerita', val: stats?.totalStories ?? 0, bg: '#EAF8FF', color: '#176898' },
                { label: 'Total Modul PGPAUD', val: stats?.totalModules ?? 0, bg: '#F4F0FF', color: '#5A3BA3' },
                { label: 'Akun Aktif', val: stats?.activeUsers ?? 0, bg: '#EEFCF4', color: '#1B7A49' },
              ].map((card) => (
                <div
                  key={card.label}
                  className="kss-card p-5"
                  style={{ backgroundColor: card.bg }}
                >
                  <span className="text-xs font-extrabold text-[#4F5B78]">{card.label}</span>
                  <div className="font-display text-4xl font-bold mt-1" style={{ color: card.color }}>
                    {loading ? '...' : card.val}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setTab('stories')}
                className="kss-card p-6 text-left cursor-pointer space-y-2"
              >
                <BookOpen className="w-7 h-7 text-[#2690C9]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#20233A] m-0">Manajemen Buku Cerita</h2>
                <p className="text-xs text-[#54607E] m-0">
                  Tambah, ubah, hapus buku cerita, unggah cover &amp; ilustrasi halaman.
                </p>
              </button>
              <button
                type="button"
                onClick={() => setTab('modules')}
                className="kss-card p-6 text-left cursor-pointer space-y-2"
              >
                <GraduationCap className="w-7 h-7 text-[#6A48B8]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#20233A] m-0">Manajemen Modul PGPAUD</h2>
                <p className="text-xs text-[#54607E] m-0">
                  Kelola materi inti, submateri, kuis evaluasi, dan file pendukung.
                </p>
              </button>
              <button
                type="button"
                onClick={() => setTab('users')}
                className="kss-card p-6 text-left cursor-pointer space-y-2"
              >
                <Users className="w-7 h-7 text-[#C24782]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#20233A] m-0">Manajemen Pengguna</h2>
                <p className="text-xs text-[#54607E] m-0">
                  Cari akun, lihat Gmail terotorisasi, tinjau detail, aktif/nonaktifkan akun.
                </p>
              </button>
            </div>
          </section>
        )}

        {/* B. MANAJEMEN BUKU CERITA */}
        {tab === 'stories' && (
          <section className="kss-shell p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-bold text-[#20233A] m-0">
                Manajemen Buku Cerita ({stories.length})
              </h2>
              <button
                type="button"
                onClick={openCreateStory}
                className="kss-btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-sm"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Tambah Buku Cerita
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {stories.map((story) => (
                <div key={story.id} className="rounded-2xl border-2 border-[#DCEFFF] bg-white p-4 flex flex-col gap-3">
                  <img
                    src={assetUrl(story.coverImage)}
                    alt={story.title}
                    className="w-full aspect-[4/3] rounded-xl object-cover bg-[#EAF8FF]"
                  />
                  <div className="flex-1 space-y-1">
                    <span className="text-[11px] font-extrabold text-[#1A6D9C]">{story.category}</span>
                    <h3 className="font-display text-lg font-bold text-[#20233A] m-0">{story.title}</h3>
                    <p className="text-xs text-[#56607E] m-0">
                      Usia {story.ageRange} • {story.pages.length} Halaman • {story.readingTimeMinutes} Menit
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-[#EDF7FF]">
                    <button
                      type="button"
                      onClick={() => openEditStory(story)}
                      className="kss-btn-outline flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget({ type: 'story', id: story.id, title: story.title })}
                      className="px-3.5 py-2 rounded-full bg-[#FFF0F3] hover:bg-[#FFD6DE] text-[#B3263B] font-bold text-xs border border-[#FAC6D1] cursor-pointer inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" /> Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* C. MANAJEMEN MODUL PGPAUD */}
        {tab === 'modules' && (
          <section className="kss-shell p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-bold text-[#20233A] m-0">
                Manajemen Modul PGPAUD ({modules.length})
              </h2>
              <button
                type="button"
                onClick={openCreateModule}
                className="kss-btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-sm"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Tambah Modul PGPAUD
              </button>
            </div>

            <div className="space-y-3">
              {modules.map((mod) => (
                <div
                  key={mod.id}
                  className="rounded-2xl border-2 border-[#DCEFFF] bg-white p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-extrabold text-[#5A3BA3]">
                      MODUL {mod.number} • {mod.subtopics.length} Submateri • {mod.quiz.length} Soal Kuis
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#20233A] m-0">{mod.title}</h3>
                    <p className="text-xs text-[#54607E] m-0 max-w-2xl">{mod.shortDescription}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModule(mod)}
                      className="kss-btn-outline inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" /> Edit Modul
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget({ type: 'module', id: mod.id, title: mod.title })}
                      className="px-3.5 py-2 rounded-full bg-[#FFF0F3] hover:bg-[#FFD6DE] text-[#B3263B] font-bold text-xs border border-[#FAC6D1] cursor-pointer inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" /> Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* D. MANAJEMEN PENGGUNA (Accessible Responsive Table with Container Queries) */}
        {tab === 'users' && (
          <section className="kss-shell p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-bold text-[#20233A] m-0">
                Manajemen Akun Pengguna ({users.length})
              </h2>
              <span className="text-xs font-bold text-[#5A6785]">
                Data Gmail dilindungi RBAC khusus Administrator
              </span>
            </div>

            {/* Search & Filters */}
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#5D7596] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Cari berdasarkan nama atau Gmail"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Cari nama atau Gmail..."
                  className="kss-input pl-10"
                />
              </div>
              <select
                aria-label="Filter status pengguna"
                value={userStatusFilter}
                onChange={(e) => setUserStatusFilter(e.target.value)}
                className="kss-input"
              >
                <option value="">Semua Status Pengguna</option>
                <option value="Mahasiswa">Mahasiswa</option>
                <option value="Guru">Guru</option>
                <option value="Dosen">Dosen</option>
                <option value="Orang Tua">Orang Tua</option>
              </select>
              <select
                aria-label="Filter status akun"
                value={accountStatusFilter}
                onChange={(e) => setAccountStatusFilter(e.target.value)}
                className="kss-input"
              >
                <option value="">Semua Status Akun</option>
                <option value="active">Aktif</option>
                <option value="inactive">Tidak Aktif</option>
              </select>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="users-table-caption"
              className="table-wrapper"
            >
              <table
                className="kss-table"
                style={
                  {
                    '--label-2': '"Gmail"',
                    '--label-3': '"Status Pengguna"',
                    '--label-4': '"Asal Instansi"',
                    '--label-5': '"Status Akun"',
                    '--label-6': '"Tanggal Registrasi"',
                    '--label-7': '"Aksi"',
                  } as React.CSSProperties
                }
              >
                <caption id="users-table-caption">
                  Daftar Pengguna Terdaftar Kinder Story Space
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Nama Lengkap</th>
                    <th scope="col">Gmail</th>
                    <th scope="col">Status Pengguna</th>
                    <th scope="col">Asal Instansi</th>
                    <th scope="col">Status Akun</th>
                    <th scope="col">Tanggal Registrasi</th>
                    <th scope="col">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <th scope="row">
                        <div className="flex items-center gap-2">
                          <span>{u.fullName}</span>
                          {u.role === 'admin' && (
                            <span className="px-2 py-0.5 rounded-full bg-[#FFE699] text-[#6B4E00] text-[10px] font-extrabold">
                              ADMIN
                            </span>
                          )}
                        </div>
                      </th>
                      <td className="font-mono text-xs">{u.email}</td>
                      <td>{u.userStatus}</td>
                      <td>{u.institution}</td>
                      <td>
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-extrabold ${
                            u.accountStatus === 'active'
                              ? 'bg-[#DCFCE7] text-[#166534]'
                              : 'bg-[#FEE2E2] text-[#991B1B]'
                          }`}
                        >
                          {u.accountStatus === 'active' ? 'Aktif' : 'Tidak Aktif'}
                        </span>
                      </td>
                      <td>
                        {new Date(u.createdAt).toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleViewUserDetail(u.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EAF8FF] hover:bg-[#D4F0FF] text-[#186898] font-bold text-xs border-0 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" /> Detail
                          </button>
                          {u.role !== 'admin' && (
                            <button
                              type="button"
                              onClick={() => handleToggleUserStatus(u)}
                              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-bold text-xs border-0 cursor-pointer ${
                                u.accountStatus === 'active'
                                  ? 'bg-[#FFF0F3] hover:bg-[#FFD6DE] text-[#B3263B]'
                                  : 'bg-[#EEFCF4] hover:bg-[#D1F7E2] text-[#166534]'
                              }`}
                            >
                              {u.accountStatus === 'active' ? (
                                <>
                                  <UserX className="w-3.5 h-3.5" aria-hidden="true" /> Nonaktifkan
                                </>
                              ) : (
                                <>
                                  <UserCheck className="w-3.5 h-3.5" aria-hidden="true" /> Aktifkan
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>

      {/* Add/Edit Story Native <dialog> */}
      <NativeDialog
        open={storyDialogOpen}
        onClose={() => setStoryDialogOpen(false)}
        title={editingStory ? `Edit Buku: ${editingStory.title}` : 'Tambah Buku Cerita Baru'}
      >
        <form onSubmit={handleSaveStory} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="st-title" className="block font-bold text-xs mb-1">
                Judul Cerita (Indonesia)
              </label>
              <input
                id="st-title"
                required
                value={storyForm.title}
                onChange={(e) => setStoryForm({ ...storyForm, title: e.target.value })}
                className="kss-input"
              />
            </div>
            <div>
              <label htmlFor="st-title-en" className="block font-bold text-xs mb-1">
                Judul Cerita (English)
              </label>
              <input
                id="st-title-en"
                value={storyForm.titleEn}
                onChange={(e) => setStoryForm({ ...storyForm, titleEn: e.target.value })}
                className="kss-input"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="st-cat" className="block font-bold text-xs mb-1">
                Kategori
              </label>
              <select
                id="st-cat"
                value={storyForm.category}
                onChange={(e) => setStoryForm({ ...storyForm, category: e.target.value as StoryCategory })}
                className="kss-input"
              >
                <option value="Cerita Rakyat Nusantara">Cerita Rakyat Nusantara</option>
                <option value="Fabel">Fabel</option>
                <option value="Cerita Rakyat">Cerita Rakyat</option>
                <option value="Dongeng">Dongeng</option>
                <option value="Cerita Hewan">Cerita Hewan</option>
                <option value="Cerita Edukatif">Cerita Edukatif</option>
              </select>
            </div>
            <div>
              <label htmlFor="st-age" className="block font-bold text-xs mb-1">
                Target Usia
              </label>
              <input
                id="st-age"
                value={storyForm.ageRange}
                onChange={(e) => setStoryForm({ ...storyForm, ageRange: e.target.value })}
                className="kss-input"
              />
            </div>
            <div>
              <label htmlFor="st-dur" className="block font-bold text-xs mb-1">
                Waktu Baca (Menit)
              </label>
              <input
                id="st-dur"
                type="number"
                min={1}
                max={30}
                value={storyForm.readingTimeMinutes}
                onChange={(e) => setStoryForm({ ...storyForm, readingTimeMinutes: Number(e.target.value) })}
                className="kss-input"
              />
            </div>
          </div>

          <div>
            <label htmlFor="st-cover-upload" className="block font-bold text-xs mb-1">
              Cover Buku (Upload Gambar atau URL)
            </label>
            <div className="flex items-center gap-2">
              <input
                value={storyForm.coverImage}
                onChange={(e) => setStoryForm({ ...storyForm, coverImage: e.target.value })}
                className="kss-input flex-1"
              />
              <label
                htmlFor="st-cover-upload"
                className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl bg-[#EAF8FF] text-[#186898] font-bold text-xs cursor-pointer shrink-0"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" /> Upload
              </label>
              <input
                id="st-cover-upload"
                type="file"
                accept="image/*"
                className="visually-hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUploadAsset(f, (res) => setStoryForm((p) => ({ ...p, coverImage: res.url })));
                }}
              />
            </div>
          </div>

          <div>
            <label htmlFor="st-desc" className="block font-bold text-xs mb-1">
              Deskripsi Singkat
            </label>
            <textarea
              id="st-desc"
              rows={2}
              required
              value={storyForm.shortDescription}
              onChange={(e) => setStoryForm({ ...storyForm, shortDescription: e.target.value })}
              className="kss-input"
            />
          </div>

          <div>
            <label htmlFor="st-moral" className="block font-bold text-xs mb-1">
              Pesan Moral
            </label>
            <input
              id="st-moral"
              required
              value={storyForm.moralMessage}
              onChange={(e) => setStoryForm({ ...storyForm, moralMessage: e.target.value })}
              className="kss-input"
            />
          </div>

          <div className="rounded-2xl bg-[#F4FBFF] p-4 space-y-3 border border-[#D4EEFF]">
            <h2 className="font-display text-sm font-bold text-[#186898] m-0">
              Narasi &amp; Ilustrasi Halaman 1
            </h2>
            <input
              placeholder="Judul Halaman 1"
              value={storyForm.page1TitleId}
              onChange={(e) => setStoryForm({ ...storyForm, page1TitleId: e.target.value })}
              className="kss-input"
            />
            <textarea
              rows={2}
              placeholder="Narasi Bahasa Indonesia..."
              value={storyForm.page1NarrationId}
              onChange={(e) => setStoryForm({ ...storyForm, page1NarrationId: e.target.value })}
              className="kss-input"
            />
            <textarea
              rows={2}
              placeholder="Narasi English..."
              value={storyForm.page1NarrationEn}
              onChange={(e) => setStoryForm({ ...storyForm, page1NarrationEn: e.target.value })}
              className="kss-input"
            />
            <div className="flex items-center gap-2">
              <input
                placeholder="URL Ilustrasi Halaman"
                value={storyForm.page1ImageUrl}
                onChange={(e) => setStoryForm({ ...storyForm, page1ImageUrl: e.target.value })}
                className="kss-input flex-1"
              />
              <label
                htmlFor="st-page-upload"
                className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-white border border-[#B8E8FF] text-[#186898] font-bold text-xs cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" /> Ilustrasi
              </label>
              <input
                id="st-page-upload"
                type="file"
                accept="image/*"
                className="visually-hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUploadAsset(f, (res) => setStoryForm((p) => ({ ...p, page1ImageUrl: res.url })));
                }}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setStoryDialogOpen(false)}
              className="kss-btn-outline px-5 py-2.5 text-sm"
            >
              Batal
            </button>
            <button type="submit" className="kss-btn-primary px-6 py-2.5 text-sm">
              {editingStory ? 'Simpan Perubahan' : 'Tambahkan Buku'}
            </button>
          </div>
        </form>
      </NativeDialog>

      {/* Add/Edit Module Native <dialog> */}
      <NativeDialog
        open={moduleDialogOpen}
        onClose={() => setModuleDialogOpen(false)}
        title={editingModule ? `Edit Modul ${editingModule.number}` : 'Tambah Modul PGPAUD Baru'}
      >
        <form onSubmit={handleSaveModule} className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label htmlFor="mod-title" className="block font-bold text-xs mb-1">
                Judul Modul
              </label>
              <input
                id="mod-title"
                required
                value={moduleForm.title}
                onChange={(e) => setModuleForm({ ...moduleForm, title: e.target.value })}
                className="kss-input"
              />
            </div>
            <div>
              <label htmlFor="mod-min" className="block font-bold text-xs mb-1">
                Durasi (Menit)
              </label>
              <input
                id="mod-min"
                type="number"
                min={5}
                value={moduleForm.estimatedMinutes}
                onChange={(e) => setModuleForm({ ...moduleForm, estimatedMinutes: Number(e.target.value) })}
                className="kss-input"
              />
            </div>
          </div>

          <div>
            <label htmlFor="mod-desc" className="block font-bold text-xs mb-1">
              Deskripsi Singkat
            </label>
            <textarea
              id="mod-desc"
              rows={2}
              required
              value={moduleForm.shortDescription}
              onChange={(e) => setModuleForm({ ...moduleForm, shortDescription: e.target.value })}
              className="kss-input"
            />
          </div>

          <div>
            <label htmlFor="mod-obj" className="block font-bold text-xs mb-1">
              Tujuan Pembelajaran (1 baris per tujuan)
            </label>
            <textarea
              id="mod-obj"
              rows={2}
              value={moduleForm.objectiveText}
              onChange={(e) => setModuleForm({ ...moduleForm, objectiveText: e.target.value })}
              className="kss-input"
            />
          </div>

          <div>
            <label htmlFor="mod-core" className="block font-bold text-xs mb-1">
              Materi Inti
            </label>
            <textarea
              id="mod-core"
              rows={3}
              required
              value={moduleForm.coreMaterial}
              onChange={(e) => setModuleForm({ ...moduleForm, coreMaterial: e.target.value })}
              className="kss-input"
            />
          </div>

          <div className="rounded-2xl bg-[#F4FBFF] p-4 space-y-2.5 border border-[#D4EEFF]">
            <h2 className="font-display text-sm font-bold text-[#186898] m-0">Submateri &amp; Kuis Utama</h2>
            <input
              placeholder="Judul Submateri"
              value={moduleForm.subtopicTitle}
              onChange={(e) => setModuleForm({ ...moduleForm, subtopicTitle: e.target.value })}
              className="kss-input"
            />
            <textarea
              rows={2}
              placeholder="Penjelasan Submateri"
              value={moduleForm.subtopicContent}
              onChange={(e) => setModuleForm({ ...moduleForm, subtopicContent: e.target.value })}
              className="kss-input"
            />
            <input
              placeholder="Contoh Penerapan di PAUD"
              value={moduleForm.subtopicPaud}
              onChange={(e) => setModuleForm({ ...moduleForm, subtopicPaud: e.target.value })}
              className="kss-input"
            />
            <input
              placeholder="Pertanyaan Kuis Evaluasi (Opsional)"
              value={moduleForm.quizQuestion}
              onChange={(e) => setModuleForm({ ...moduleForm, quizQuestion: e.target.value })}
              className="kss-input"
            />
            <div className="grid sm:grid-cols-3 gap-2">
              <input
                placeholder="Opsi A"
                value={moduleForm.quizOptionA}
                onChange={(e) => setModuleForm({ ...moduleForm, quizOptionA: e.target.value })}
                className="kss-input"
              />
              <input
                placeholder="Opsi B"
                value={moduleForm.quizOptionB}
                onChange={(e) => setModuleForm({ ...moduleForm, quizOptionB: e.target.value })}
                className="kss-input"
              />
              <input
                placeholder="Opsi C"
                value={moduleForm.quizOptionC}
                onChange={(e) => setModuleForm({ ...moduleForm, quizOptionC: e.target.value })}
                className="kss-input"
              />
            </div>
          </div>

          <div>
            <label htmlFor="mod-file-upload" className="block font-bold text-xs mb-1">
              Unggah File Pendukung (PDF / TXT / DOCX / Gambar)
            </label>
            <div className="flex items-center gap-2">
              <input
                readOnly
                value={moduleForm.attachmentName || 'Belum ada file baru'}
                className="kss-input flex-1 bg-[#F7FBFF]"
              />
              <label
                htmlFor="mod-file-upload"
                className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl bg-[#EAF8FF] text-[#186898] font-bold text-xs cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" /> Pilih File
              </label>
              <input
                id="mod-file-upload"
                type="file"
                className="visually-hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    handleUploadAsset(f, (res) =>
                      setModuleForm((p) => ({ ...p, attachmentName: res.name, attachmentUrl: res.url }))
                    );
                  }
                }}
              />
            </div>
          </div>

          <div>
            <label htmlFor="mod-summary" className="block font-bold text-xs mb-1">
              Rangkuman
            </label>
            <textarea
              id="mod-summary"
              rows={2}
              value={moduleForm.summary}
              onChange={(e) => setModuleForm({ ...moduleForm, summary: e.target.value })}
              className="kss-input"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setModuleDialogOpen(false)}
              className="kss-btn-outline px-5 py-2.5 text-sm"
            >
              Batal
            </button>
            <button type="submit" className="kss-btn-primary px-6 py-2.5 text-sm">
              {editingModule ? 'Simpan Modul' : 'Tambah Modul'}
            </button>
          </div>
        </form>
      </NativeDialog>

      {/* User Detail Dialog */}
      <NativeDialog
        open={Boolean(userDetail)}
        onClose={() => setUserDetail(null)}
        title="Detail Akun Pengguna"
      >
        {userDetail && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#F4FBFF] border border-[#D4EEFF] p-4 space-y-2 text-sm">
              <div><strong>Nama Lengkap:</strong> {userDetail.user.fullName}</div>
              <div><strong>Gmail:</strong> {userDetail.user.email}</div>
              <div><strong>Status Pengguna:</strong> {userDetail.user.userStatus}</div>
              <div><strong>Asal Instansi:</strong> {userDetail.user.institution}</div>
              <div>
                <strong>Status Akun:</strong>{' '}
                {userDetail.user.accountStatus === 'active' ? 'Aktif' : 'Tidak Aktif'}
              </div>
              <div>
                <strong>Tanggal Registrasi:</strong>{' '}
                {new Date(userDetail.user.createdAt).toLocaleString('id-ID')}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-[#EAF8FF] p-3">
                <div className="font-display text-2xl font-bold text-[#186898]">{userDetail.summary.storiesRead}</div>
                <div className="text-xs font-bold text-[#5A6785]">Buku Dibaca</div>
              </div>
              <div className="rounded-2xl bg-[#EEFCF4] p-3">
                <div className="font-display text-2xl font-bold text-[#1B7A49]">
                  {userDetail.summary.storiesCompleted}
                </div>
                <div className="text-xs font-bold text-[#5A6785]">Buku Selesai</div>
              </div>
              <div className="rounded-2xl bg-[#F4F0FF] p-3">
                <div className="font-display text-2xl font-bold text-[#5A3BA3]">
                  {userDetail.summary.modulesCompleted}
                </div>
                <div className="text-xs font-bold text-[#5A6785]">Modul Selesai</div>
              </div>
            </div>
          </div>
        )}
      </NativeDialog>

      {/* Destructive Delete Confirmation Dialog (autofocus on safe Cancel action!) */}
      <NativeDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Konfirmasi Hapus Data"
      >
        {deleteTarget && (
          <div className="space-y-4">
            <p className="text-sm text-[#394463] m-0">
              Apakah Anda yakin ingin menghapus{' '}
              <strong>{deleteTarget.type === 'story' ? 'buku cerita' : 'modul PGPAUD'}</strong>{' '}
              berjudul <strong>“{deleteTarget.title}”</strong>? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                autoFocus
                onClick={() => setDeleteTarget(null)}
                className="kss-btn-outline px-5 py-2.5 text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-5 py-2.5 rounded-full bg-[#D93045] hover:bg-[#B82034] text-white font-display font-semibold text-sm border-0 cursor-pointer"
              >
                Ya, Hapus Permanen
              </button>
            </div>
          </div>
        )}
      </NativeDialog>
    </AppLayout>
  );
};
