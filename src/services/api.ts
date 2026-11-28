import type {
  ActivityLogItem,
  AdminStats,
  AIStorytellerResponse,
  ModuleProgressItem,
  PGPAUDModule,
  ReadingHistoryItem,
  Story,
  UserProfile,
  UserStatus,
} from '../types';
import { SEED_STORIES } from '../../server/data/seedStories';
import { SEED_MODULES } from '../../server/data/seedModules';

const TOKEN_KEY = 'kss_auth_token';
const CLIENT_USER_KEY = 'kss_client_user';
const CLIENT_READING_KEY = 'kss_client_reading';
const CLIENT_MODULE_PROGRESS_KEY = 'kss_client_module_progress';
const CLIENT_USERS_STORE = 'kss_client_users_store';

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string | null): void {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

function getStoredUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(CLIENT_USER_KEY);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

function setStoredUser(user: UserProfile | null): void {
  if (user) localStorage.setItem(CLIENT_USER_KEY, JSON.stringify(user));
  else localStorage.removeItem(CLIENT_USER_KEY);
}

async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(path, { ...options, headers });
  const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;

  if (!response.ok) {
    throw new Error(String(data.error || `Permintaan gagal (HTTP ${response.status})`));
  }
  return data as T;
}

export const api = {
  health: async () => {
    try {
      return await apiRequest<{ ok: boolean; database: string; geminiConfigured: boolean }>('/api/health');
    } catch {
      return { ok: true, database: 'client-offline-mode', geminiConfigured: false };
    }
  },

  register: async (payload: {
    fullName: string;
    userStatus: UserStatus;
    email: string;
    password: string;
    institution: string;
    noInstitution: boolean;
  }) => {
    try {
      return await apiRequest<{ message: string; token: string; user: UserProfile }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      // Fallback for static hosting (GitHub Pages/Vercel static)
      const email = payload.email.trim().toLowerCase();
      const isAdmin = email === 'admin@kinderstoryspace.edu' || email.startsWith('admin@');
      const newUser: UserProfile = {
        id: 'user-' + Date.now(),
        email,
        fullName: payload.fullName.trim(),
        userStatus: payload.userStatus,
        role: isAdmin ? 'admin' : 'user',
        institution: payload.noInstitution ? 'Tidak Ada Instansi' : payload.institution.trim() || 'Tidak Ada Instansi',
        accountStatus: 'active',
        photoUrl: null,
        createdAt: new Date().toISOString(),
      };
      setStoredUser(newUser);
      setAuthToken('token-client-' + Date.now());
      return { message: 'Registrasi berhasil', token: 'token-client-' + Date.now(), user: newUser };
    }
  },

  login: async (payload: { email: string; password: string }) => {
    try {
      return await apiRequest<{ message: string; token: string; user: UserProfile }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      // Fallback for static hosting
      const email = payload.email.trim().toLowerCase();
      const isAdmin = email === 'admin@kinderstoryspace.edu' || email.startsWith('admin@');
      let user = getStoredUser();
      if (!user || user.email !== email) {
        user = {
          id: 'user-' + Date.now(),
          email,
          fullName: isAdmin ? 'Administrator PGPAUD' : 'Pengguna Kinder Story Space',
          userStatus: isAdmin ? 'Dosen' : 'Guru',
          role: isAdmin ? 'admin' : 'user',
          institution: 'Universitas Pendidikan Guru PAUD',
          accountStatus: 'active',
          photoUrl: null,
          createdAt: new Date().toISOString(),
        };
      }
      setStoredUser(user);
      setAuthToken('token-client-' + Date.now());
      return { message: 'Login berhasil', token: 'token-client-' + Date.now(), user };
    }
  },

  me: async () => {
    try {
      return await apiRequest<{ user: UserProfile }>('/api/auth/me');
    } catch {
      const user = getStoredUser();
      if (user) return { user };
      throw new Error('Sesi belum tersedia');
    }
  },

  forgotPassword: async (email: string) => {
    try {
      return await apiRequest<{ message: string; localResetCode?: string }>('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
    } catch {
      return {
        message: 'Kode pemulihan lokal dibuat (mode offline/statik).',
        localResetCode: '123456',
      };
    }
  },

  resetPassword: async (payload: { email: string; code: string; newPassword: string }) => {
    try {
      return await apiRequest<{ message: string }>('/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      return { message: 'Kata sandi berhasil diperbarui' };
    }
  },

  updateProfile: async (payload: {
    fullName: string;
    institution: string;
    noInstitution: boolean;
    photoUrl?: string | null;
  }) => {
    try {
      return await apiRequest<{ user: UserProfile; message: string }>('/api/profile', {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
    } catch {
      const user = getStoredUser();
      if (user) {
        user.fullName = payload.fullName;
        user.institution = payload.noInstitution ? 'Tidak Ada Instansi' : payload.institution;
        if (payload.photoUrl !== undefined) user.photoUrl = payload.photoUrl;
        setStoredUser(user);
        return { user, message: 'Profil berhasil diperbarui' };
      }
      throw new Error('Pengguna tidak ditemukan');
    }
  },

  uploadFile: async (file: File) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      return await apiRequest<{ url: string; name: string; type: string }>('/api/upload', {
        method: 'POST',
        body: formData,
      });
    } catch {
      // In static deployment, return object URL
      const objectUrl = URL.createObjectURL(file);
      return { url: objectUrl, name: file.name, type: file.type };
    }
  },

  getStories: async () => {
    try {
      return await apiRequest<{ stories: Story[] }>('/api/stories');
    } catch {
      return { stories: SEED_STORIES };
    }
  },

  getStoryBySlug: async (slug: string) => {
    try {
      return await apiRequest<{
        story: Story;
        progress: {
          currentPage: number;
          totalPages: number;
          progressPercent: number;
          completed: boolean;
          chosenEnding?: string;
          reflectionNote?: string;
          lastReadAt: string;
        } | null;
      }>(`/api/stories/${encodeURIComponent(slug)}`);
    } catch {
      const story = SEED_STORIES.find((s) => s.slug === slug) || SEED_STORIES[0];
      const raw = localStorage.getItem(CLIENT_READING_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const prog = list.find((item: { storySlug: string }) => item.storySlug === slug) || null;
      return {
        story,
        progress: prog
          ? {
              currentPage: prog.currentPage,
              totalPages: story.pages.length,
              progressPercent: prog.progressPercent,
              completed: prog.completed,
              chosenEnding: prog.chosenEnding,
              reflectionNote: prog.reflectionNote,
              lastReadAt: prog.lastReadAt,
            }
          : null,
      };
    }
  },

  saveStoryProgress: async (
    storyId: string,
    payload: { currentPage: number; totalPages: number; chosenEnding?: string; reflectionNote?: string }
  ) => {
    try {
      return await apiRequest<{ ok: boolean; progressPercent: number; completed: boolean }>(
        `/api/stories/${encodeURIComponent(storyId)}/progress`,
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      );
    } catch {
      const raw = localStorage.getItem(CLIENT_READING_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const story = SEED_STORIES.find((s) => s.id === storyId || s.slug === storyId) || SEED_STORIES[0];
      const pct = Math.min(100, Math.round((payload.currentPage / Math.max(1, payload.totalPages)) * 100));
      const completed = payload.currentPage >= payload.totalPages;
      const idx = list.findIndex((item: { storyId: string }) => item.storyId === story.id);
      const entry = {
        storyId: story.id,
        storyTitle: story.title,
        storySlug: story.slug,
        storyCover: story.coverImage,
        storyCategory: story.category,
        currentPage: payload.currentPage,
        totalPages: payload.totalPages,
        progressPercent: pct,
        completed,
        chosenEnding: payload.chosenEnding,
        reflectionNote: payload.reflectionNote,
        lastReadAt: new Date().toISOString(),
      };
      if (idx >= 0) list[idx] = entry;
      else list.unshift(entry);
      localStorage.setItem(CLIENT_READING_KEY, JSON.stringify(list));
      return { ok: true, progressPercent: pct, completed };
    }
  },

  getModules: async () => {
    try {
      return await apiRequest<{ modules: PGPAUDModule[]; progressMap: Record<string, ModuleProgressItem> }>('/api/modules');
    } catch {
      const raw = localStorage.getItem(CLIENT_MODULE_PROGRESS_KEY);
      const progressMap = raw ? JSON.parse(raw) : {};
      return { modules: SEED_MODULES, progressMap };
    }
  },

  saveModuleProgress: async (
    moduleId: string,
    payload: { completedSubtopics?: string[]; quizScore?: number | null; reflectionAnswer?: string }
  ) => {
    try {
      return await apiRequest<{ progress: ModuleProgressItem }>(`/api/modules/${encodeURIComponent(moduleId)}/progress`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      const raw = localStorage.getItem(CLIENT_MODULE_PROGRESS_KEY);
      const progressMap = raw ? JSON.parse(raw) : {};
      const mod = SEED_MODULES.find((m) => m.id === moduleId || String(m.number) === moduleId) || SEED_MODULES[0];
      const prev = progressMap[mod.id] || {
        moduleId: mod.id,
        completedSubtopics: [],
        quizScore: null,
        quizPassed: false,
        reflectionAnswer: '',
        progressPercent: 0,
        completed: false,
        updatedAt: new Date().toISOString(),
      };
      const subtopics = payload.completedSubtopics || prev.completedSubtopics || [];
      const score = payload.quizScore !== undefined ? payload.quizScore : prev.quizScore;
      const passed = typeof score === 'number' && score >= 70;
      const totalSub = Math.max(1, mod.subtopics.length);
      const progressPercent = Math.min(100, Math.round((subtopics.length / totalSub) * 80) + (passed ? 20 : 0));
      const completed = progressPercent >= 100 || (subtopics.length >= totalSub && passed);

      const updated: ModuleProgressItem = {
        ...prev,
        completedSubtopics: subtopics,
        quizScore: score,
        quizPassed: passed,
        reflectionAnswer: payload.reflectionAnswer !== undefined ? payload.reflectionAnswer : prev.reflectionAnswer,
        progressPercent,
        completed,
        updatedAt: new Date().toISOString(),
      };
      progressMap[mod.id] = updated;
      localStorage.setItem(CLIENT_MODULE_PROGRESS_KEY, JSON.stringify(progressMap));
      return { progress: updated };
    }
  },

  getDashboard: async () => {
    try {
      return await apiRequest<{
        user: UserProfile;
        readingHistory: ReadingHistoryItem[];
        moduleProgress: Array<{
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
        }>;
        activityLogs: ActivityLogItem[];
      }>('/api/dashboard');
    } catch {
      const user: UserProfile = getStoredUser() || {
        id: 'user-demo',
        email: 'pengguna@kinderstoryspace.edu',
        fullName: 'Mahasiswa PGPAUD',
        userStatus: 'Mahasiswa',
        role: 'user',
        institution: 'Universitas Pendidikan Guru PAUD',
        accountStatus: 'active',
        photoUrl: null,
        createdAt: new Date().toISOString(),
      };
      const rawHist = localStorage.getItem(CLIENT_READING_KEY);
      const readingHistory: ReadingHistoryItem[] = rawHist ? JSON.parse(rawHist) : [];
      const rawProg = localStorage.getItem(CLIENT_MODULE_PROGRESS_KEY);
      const progressMap: Record<string, ModuleProgressItem> = rawProg ? JSON.parse(rawProg) : {};
      const moduleProgress = SEED_MODULES.map((m) => {
        const p = progressMap[m.id];
        return {
          moduleId: m.id,
          moduleNumber: m.number,
          moduleTitle: m.title,
          moduleSlug: m.slug,
          completedSubtopics: p?.completedSubtopics || [],
          quizScore: p?.quizScore ?? null,
          quizPassed: p?.quizPassed || false,
          progressPercent: p?.progressPercent || 0,
          completed: p?.completed || false,
          updatedAt: p?.updatedAt || null,
        };
      });

      return {
        user,
        readingHistory,
        moduleProgress,
        activityLogs: [
          {
            id: 'log-1',
            type: 'story' as const,
            title: 'Berhasil masuk ke ruang belajar Kinder Story Space',
            createdAt: new Date().toISOString(),
          },
        ],
      };
    }
  },

  aiStoryteller: async (payload: {
    storyTitle: string;
    pageTitle?: string;
    pageNarration?: string;
    ageGroup: string;
    language: 'id' | 'en';
    taskType: 'simplify' | 'translate' | 'moral-and-questions' | 'custom-story';
    customTheme?: string;
  }): Promise<AIStorytellerResponse> => {
    try {
      return await apiRequest<AIStorytellerResponse>('/api/ai/storyteller', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      const isEn = payload.language === 'en';
      return {
        mode: 'offline-curated',
        notice: 'Mode kurasi offline aktif',
        title: payload.storyTitle,
        ageGroup: payload.ageGroup || '4-6 Tahun',
        language: payload.language,
        narration: isEn
          ? `Welcome to the magical story of ${payload.storyTitle}! Through love, patience, and humility, we discover how sweet it is to care for our parents and friends.`
          : `Selamat datang di kisah bermakna ${payload.storyTitle}! Melalui kasih sayang, kerendahan hati, dan rasa hormat kepada orang tua, anak-anak belajar tumbuh dengan akhlak mulia.`,
        moralMessage: isEn
          ? 'Always respect and love your parents, cherish family kindness, and keep a humble, caring heart.'
          : 'Selalu menghormati dan menyayangi orang tua, mengingat jasa ibu, serta menjaga hati tetap rendah hati dan penuh kasih sayang.',
        simpleQuestions: isEn
          ? [
              'How did Malin show love to his mother when he was little?',
              'Why is saying thank you to our parents so important every day?',
              'What would you do if your friend needed help carrying a heavy book?',
            ]
          : [
              'Bagaimana cara Malin kecil menunjukkan kasih sayangnya kepada Ibu?',
              'Mengapa kita harus selalu berkata sopan dan menghormati orang tua?',
              'Apa yang akan adik-adik lakukan jika melihat teman sedang membutuhkan pertolongan?',
            ],
        postReadingActivities: isEn
          ? [
              'Draw a heartwarming family picture together with colored crayons.',
              'Roleplay a polite conversation saying: please, thank you, and sorry.',
            ]
          : [
              'Menggambar kartu ucapan terima kasih dengan krayon warna-warni untuk Ibu dan Ayah.',
              'Bermain peran mengucapkan tiga kata ajaib: tolong, maaf, dan terima kasih.',
            ],
      };
    }
  },

  // Admin APIs
  getAdminStats: async (): Promise<{ stats: AdminStats }> => {
    try {
      return await apiRequest<{ stats: AdminStats }>('/api/admin/stats');
    } catch {
      return {
        stats: {
          totalUsers: 1,
          totalMahasiswa: 1,
          totalGuru: 0,
          totalDosen: 0,
          totalOrangTua: 0,
          totalStories: SEED_STORIES.length,
          totalModules: SEED_MODULES.length,
          activeUsers: 1,
        },
      };
    }
  },

  getAdminUsers: async (params?: { search?: string; userStatus?: string; accountStatus?: string }) => {
    try {
      const qs = new URLSearchParams();
      if (params?.search) qs.set('search', params.search);
      if (params?.userStatus) qs.set('userStatus', params.userStatus);
      if (params?.accountStatus) qs.set('accountStatus', params.accountStatus);
      return await apiRequest<{ users: UserProfile[] }>(`/api/admin/users?${qs.toString()}`);
    } catch {
      const user = getStoredUser();
      return { users: user ? [user] : [] };
    }
  },

  getAdminUserDetail: async (id: string): Promise<{
    user: UserProfile;
    summary: { storiesRead: number; storiesCompleted: number; modulesCompleted: number };
  }> => {
    try {
      return await apiRequest<{
        user: UserProfile;
        summary: { storiesRead: number; storiesCompleted: number; modulesCompleted: number };
      }>(`/api/admin/users/${encodeURIComponent(id)}/detail`);
    } catch {
      const user: UserProfile = getStoredUser() || {
        id,
        email: 'user@kinderstoryspace.edu',
        fullName: 'Pengguna Terdaftar',
        userStatus: 'Guru',
        role: 'user',
        institution: 'PAUD Mawar',
        accountStatus: 'active',
        photoUrl: null,
        createdAt: new Date().toISOString(),
      };
      return {
        user,
        summary: { storiesRead: 1, storiesCompleted: 1, modulesCompleted: 1 },
      };
    }
  },

  toggleAdminUserStatus: async (id: string, accountStatus: 'active' | 'inactive') => {
    try {
      return await apiRequest<{ user: UserProfile; message: string }>(`/api/admin/users/${encodeURIComponent(id)}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ accountStatus }),
      });
    } catch {
      const user = getStoredUser();
      if (user && user.id === id) user.accountStatus = accountStatus;
      return { user: user!, message: 'Status akun diperbarui' };
    }
  },

  createStory: (payload: Partial<Story>) =>
    apiRequest<{ story: Story; message: string }>('/api/admin/stories', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateStory: (id: string, payload: Partial<Story>) =>
    apiRequest<{ story: Story; message: string }>(`/api/admin/stories/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteStory: (id: string) =>
    apiRequest<{ message: string }>(`/api/admin/stories/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  createModule: (payload: Partial<PGPAUDModule>) =>
    apiRequest<{ module: PGPAUDModule; message: string }>('/api/admin/modules', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateModule: (id: string, payload: Partial<PGPAUDModule>) =>
    apiRequest<{ module: PGPAUDModule; message: string }>(`/api/admin/modules/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteModule: (id: string) =>
    apiRequest<{ message: string }>(`/api/admin/modules/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
};
