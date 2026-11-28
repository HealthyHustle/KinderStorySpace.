import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  BookOpen,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  Edit3,
  GraduationCap,
  LogOut,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { AppLayout } from '../components/AppLayout';
import { NativeDialog } from '../components/NativeDialog';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { assetUrl } from '../utils/assets';
import type { ActivityLogItem, ReadingHistoryItem } from '../types';

interface ModuleDashItem {
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  moduleSlug: string;
  completedSubtopics: string[];
  quizScore: number | null;
  quizPassed: boolean;
  progressPercent: number;
  completed: boolean;
  updatedAt: string | null;
}

export const ProfilePage: React.FC = () => {
  const { user, logout, setUserProfile } = useAuth();
  const navigate = useNavigate();

  const [readingHistory, setReadingHistory] = useState<ReadingHistoryItem[]>([]);
  const [moduleProgress, setModuleProgress] = useState<ModuleDashItem[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLogItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit profile dialog state
  const [editOpen, setEditOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [institution, setInstitution] = useState('');
  const [noInstitution, setNoInstitution] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    let active = true;
    api
      .getDashboard()
      .then((res) => {
        if (!active) return;
        setUserProfile(res.user);
        setReadingHistory(res.readingHistory);
        setModuleProgress(res.moduleProgress);
        setActivityLogs(res.activityLogs);
        setFullName(res.user.fullName);
        setNoInstitution(res.user.institution === 'Tidak Ada Instansi');
        setInstitution(res.user.institution === 'Tidak Ada Instansi' ? '' : res.user.institution);
        setPhotoUrl(res.user.photoUrl);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [setUserProfile]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await api.uploadFile(file);
      setPhotoUrl(uploaded.url);
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'Gagal mengunggah foto profil.');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.updateProfile({
        fullName,
        institution,
        noInstitution,
        photoUrl,
      });
      setUserProfile(res.user);
      setEditOpen(false);
      setToast(res.message);
      setTimeout(() => setToast(''), 3500);
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'Gagal menyimpan perubahan profil.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const completedBooks = readingHistory.filter((h) => h.completed);
  const inProgressBooks = readingHistory.filter((h) => !h.completed);
  const completedModules = moduleProgress.filter((m) => m.completed).length;

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <AppLayout>
      <div className="space-y-8">
        {toast && (
          <div
            role="status"
            className="rounded-2xl bg-[#EEFCF4] border-2 border-[#AEE5C5] px-5 py-3 text-sm font-bold text-[#1A6F43] flex items-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            {toast}
          </div>
        )}

        {/* A & B. Profile Information & Live Account Status Badge */}
        <section
          className="kss-shell p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #EAF8FF 62%, #FFF3F9 100%)',
          }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#FFD66B] via-[#F5A7CE] to-[#8ED8F5] p-1 shadow-md shrink-0">
              <div className="w-full h-full rounded-[1.25rem] bg-white overflow-hidden flex items-center justify-center">
                {user?.photoUrl ? (
                  <img src={user.photoUrl} alt={user.fullName} className="w-full h-full object-cover" />
                ) : (
                  <img
                    src={assetUrl('assets/items/bahagia.png')}
                    alt="Avatar default Kinder Story Space"
                    className="w-20 h-20 object-contain"
                  />
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#20233A] m-0">
                  {user?.fullName}
                </h1>
                {/* Live Database Account Status Badge */}
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold ${
                    user?.accountStatus === 'active'
                      ? 'bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]'
                      : 'bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      user?.accountStatus === 'active' ? 'bg-[#16A34A]' : 'bg-[#DC2626]'
                    }`}
                  />
                  {user?.accountStatus === 'active' ? 'Aktif' : 'Tidak Aktif'}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#EAF8FF] text-[#176898] border border-[#B8E8FF] text-xs font-extrabold">
                  {user?.userStatus}
                </span>
                {user?.role === 'admin' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF3CC] text-[#7A5600] text-xs font-extrabold">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> Administrator
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[#4D5876]">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#3BA7D9]" aria-hidden="true" />
                  {user?.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#C24782]" aria-hidden="true" />
                  {user?.institution}
                </span>
                {user?.createdAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#7C5AC2]" aria-hidden="true" />
                    Bergabung {formatDate(user.createdAt)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* E. Account Settings Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            {user?.role === 'admin' && (
              <Link to="/admin" className="kss-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm no-underline">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Admin Dashboard
              </Link>
            )}
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              className="kss-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
            >
              <Edit3 className="w-4 h-4" aria-hidden="true" />
              Edit Profil
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="kss-btn-outline inline-flex items-center gap-2 px-5 py-2.5 text-sm text-[#A1284F] border-[#F8C8DD] hover:bg-[#FFF0F6]"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              Logout
            </button>
          </div>
        </section>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="kss-card p-5">
            <span className="text-xs font-extrabold text-[#5A6785]">Buku Dibaca</span>
            <div className="font-display text-3xl font-bold text-[#1D7BB0] mt-1">{readingHistory.length}</div>
          </div>
          <div className="kss-card p-5">
            <span className="text-xs font-extrabold text-[#5A6785]">Buku Selesai</span>
            <div className="font-display text-3xl font-bold text-[#1B8A51] mt-1">{completedBooks.length}</div>
          </div>
          <div className="kss-card p-5">
            <span className="text-xs font-extrabold text-[#5A6785]">Modul Selesai</span>
            <div className="font-display text-3xl font-bold text-[#6A48B8] mt-1">
              {completedModules} / {moduleProgress.length || 6}
            </div>
          </div>
          <div className="kss-card p-5">
            <span className="text-xs font-extrabold text-[#5A6785]">Status Pengguna</span>
            <div className="font-display text-2xl font-bold text-[#C24782] mt-1">{user?.userStatus}</div>
          </div>
        </div>

        {/* Main Dashboard Grid: C. Riwayat Buku Cerita + D. Informasi Pembelajaran */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* C. Riwayat Buku Cerita */}
          <section className="lg:col-span-7 kss-shell p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#20233A] m-0 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#2690C9]" aria-hidden="true" />
                Riwayat Buku Cerita
              </h2>
              <Link to="/stories" className="text-xs font-bold text-[#1D7BB0] hover:underline no-underline">
                Jelajahi Katalog →
              </Link>
            </div>

            {loading ? (
              <p className="text-sm text-[#56607E]">Memuat riwayat membaca...</p>
            ) : readingHistory.length === 0 ? (
              <div className="rounded-3xl bg-[#F4FBFF] border-2 border-dashed border-[#CBEBFF] p-8 text-center space-y-3">
                <img src={assetUrl('assets/items/pergi-lagi.png')} alt="" className="w-16 h-16 mx-auto object-contain" />
                <p className="text-sm font-semibold text-[#4D5876] m-0">
                  Belum ada buku cerita yang dibaca. Yuk mulai petualangan literasi pertama Anda!
                </p>
                <Link to="/stories/malin-kundang" className="kss-btn-primary px-6 py-2.5 text-xs no-underline inline-block">
                  Baca Malin Kundang Sekarang
                </Link>
              </div>
            ) : (
              <div className="space-y-5">
                {inProgressBooks.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-bold text-[#A66E00] uppercase tracking-wider m-0">
                      Sedang Dibaca / Belum Selesai ({inProgressBooks.length})
                    </h3>
                    {inProgressBooks.map((item) => (
                      <div
                        key={item.storyId}
                        className="rounded-2xl bg-[#FFFDF4] border-2 border-[#FCE5A2] p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                      >
                        <img
                          src={item.storyCover}
                          alt={item.storyTitle}
                          className="w-24 h-18 rounded-xl object-cover shrink-0 border border-[#F5D882]"
                        />
                        <div className="flex-1 min-w-0 space-y-1.5 w-full">
                          <div className="font-display font-bold text-base text-[#20233A]">{item.storyTitle}</div>
                          <div className="text-xs text-[#5E6A88]">
                            Halaman {item.currentPage} dari {item.totalPages} • Terakhir dibaca {formatDate(item.lastReadAt)}
                          </div>
                          <div className="h-2 rounded-full bg-[#FBEEC5] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#F2AE2E]"
                              style={{ width: `${item.progressPercent}%` }}
                            />
                          </div>
                        </div>
                        <Link
                          to={`/stories/${item.storySlug}`}
                          className="kss-btn-primary px-4 py-2 text-xs no-underline shrink-0"
                        >
                          Lanjutkan Membaca
                        </Link>
                      </div>
                    ))}
                  </div>
                )}

                {completedBooks.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-bold text-[#1B7A49] uppercase tracking-wider m-0">
                      Telah Selesai Dibaca ({completedBooks.length})
                    </h3>
                    {completedBooks.map((item) => (
                      <div
                        key={item.storyId}
                        className="rounded-2xl bg-[#F4FCF7] border-2 border-[#BFEAD2] p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                      >
                        <img
                          src={item.storyCover}
                          alt={item.storyTitle}
                          className="w-24 h-18 rounded-xl object-cover shrink-0 border border-[#AEE3C6]"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-base text-[#20233A]">{item.storyTitle}</span>
                            <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] text-[10px] font-extrabold">
                              100% Selesai
                            </span>
                          </div>
                          <div className="text-xs text-[#5E6A88]">Terakhir dibaca {formatDate(item.lastReadAt)}</div>
                          {item.reflectionNote && (
                            <p className="text-xs italic text-[#2B5941] m-0">“{item.reflectionNote}”</p>
                          )}
                        </div>
                        <Link
                          to={`/stories/${item.storySlug}`}
                          className="kss-btn-outline px-4 py-2 text-xs no-underline shrink-0"
                        >
                          Baca Lagi
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* D. Informasi Pembelajaran & Riwayat Aktivitas */}
          <div className="lg:col-span-5 space-y-6">
            <section className="kss-shell p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#20233A] m-0 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#6A48B8]" aria-hidden="true" />
                  Progress Modul PGPAUD
                </h2>
                <Link to="/modules" className="text-xs font-bold text-[#5E3FB0] hover:underline no-underline">
                  Buka Modul →
                </Link>
              </div>

              <div className="space-y-3">
                {moduleProgress.map((mod) => (
                  <div key={mod.moduleId} className="rounded-2xl bg-[#FAFDFF] border border-[#DCEFFF] p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-xs text-[#20233A]">
                        Modul {mod.moduleNumber}: {mod.moduleTitle}
                      </span>
                      <span className="text-xs font-extrabold text-[#1C74A8]">{mod.progressPercent}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#E5F4FF] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${mod.progressPercent}%`,
                          background: mod.completed ? '#22A05E' : '#3BA7D9',
                        }}
                      />
                    </div>
                    {mod.quizScore !== null && (
                      <div className="text-[11px] font-bold text-[#5A6785]">
                        Skor Kuis Evaluasi: <span className="text-[#1C7A4D]">{mod.quizScore}%</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section className="kss-shell p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-[#20233A] m-0 flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#C24782]" aria-hidden="true" />
                Riwayat Aktivitas Terbaru
              </h2>
              {activityLogs.length === 0 ? (
                <p className="text-xs text-[#56607E]">Belum ada catatan aktivitas.</p>
              ) : (
                <ul className="m-0 p-0 list-none space-y-2.5">
                  {activityLogs.slice(0, 8).map((log) => (
                    <li
                      key={log.id}
                      className="rounded-xl bg-[#FAFDFF] border border-[#E5F4FF] px-3.5 py-2.5 flex items-start justify-between gap-3 text-xs"
                    >
                      <span className="font-semibold text-[#2E3856]">{log.title}</span>
                      <span className="text-[11px] text-[#6A7694] whitespace-nowrap">
                        {formatDate(log.createdAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </div>

      {/* Edit Profile Native <dialog> */}
      <NativeDialog open={editOpen} onClose={() => setEditOpen(false)} title="Pengaturan Profil Akun">
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-[#EAF8FF] border-2 border-[#B8E8FF] overflow-hidden flex items-center justify-center shrink-0">
              {photoUrl ? (
                <img src={photoUrl} alt="Pratinjau foto profil" className="w-full h-full object-cover" />
              ) : (
                <img src={assetUrl('assets/items/bahagia.png')} alt="Avatar default" className="w-16 h-16 object-contain" />
              )}
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="profile-photo-upload"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EAF8FF] hover:bg-[#D4F0FF] text-xs font-bold text-[#186898] cursor-pointer"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                {uploading ? 'Mengunggah...' : 'Upload Foto Profil (Opsional)'}
              </label>
              <input
                id="profile-photo-upload"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handlePhotoUpload}
                className="visually-hidden"
              />
              {photoUrl && (
                <button
                  type="button"
                  onClick={() => setPhotoUrl(null)}
                  className="block text-xs font-bold text-[#B3263B] bg-transparent border-0 cursor-pointer p-0"
                >
                  Gunakan Avatar Ilustrasi Default
                </button>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="edit-fullname" className="block font-bold text-sm text-[#20233A] mb-1">
              Nama Lengkap
            </label>
            <input
              id="edit-fullname"
              type="text"
              required
              minLength={2}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="kss-input"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="edit-institution" className="block font-bold text-sm text-[#20233A]">
                Asal Instansi
              </label>
              <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E75A8] cursor-pointer">
                <input
                  type="checkbox"
                  checked={noInstitution}
                  onChange={(e) => {
                    setNoInstitution(e.target.checked);
                    if (e.target.checked) setInstitution('');
                  }}
                  className="accent-[#3BA7D9]"
                />
                Tidak Ada Instansi
              </label>
            </div>
            <input
              id="edit-institution"
              type="text"
              disabled={noInstitution}
              required={!noInstitution}
              value={noInstitution ? 'Tidak Ada Instansi' : institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="kss-input disabled:bg-[#EEF6FB]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setEditOpen(false)} className="kss-btn-outline px-5 py-2.5 text-sm">
              Batal
            </button>
            <button type="submit" disabled={saving || uploading} className="kss-btn-primary px-6 py-2.5 text-sm">
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </NativeDialog>
    </AppLayout>
  );
};
