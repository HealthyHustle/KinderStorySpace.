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

const TOKEN_KEY = 'kss_auth_token';

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string | null): void {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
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
  health: () => apiRequest<{ ok: boolean; database: string; geminiConfigured: boolean }>('/api/health'),

  register: (payload: {
    fullName: string;
    userStatus: UserStatus;
    email: string;
    password: string;
    institution: string;
    noInstitution: boolean;
  }) =>
    apiRequest<{ message: string; token: string; user: UserProfile }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password: string }) =>
    apiRequest<{ message: string; token: string; user: UserProfile }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  me: () => apiRequest<{ user: UserProfile }>('/api/auth/me'),

  forgotPassword: (email: string) =>
    apiRequest<{ message: string; localResetCode?: string }>('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  resetPassword: (payload: { email: string; code: string; newPassword: string }) =>
    apiRequest<{ message: string }>('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateProfile: (payload: {
    fullName: string;
    institution: string;
    noInstitution: boolean;
    photoUrl?: string | null;
  }) =>
    apiRequest<{ user: UserProfile; message: string }>('/api/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  uploadFile: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiRequest<{ url: string; name: string; type: string }>('/api/upload', {
      method: 'POST',
      body: formData,
    });
  },

  getStories: () => apiRequest<{ stories: Story[] }>('/api/stories'),

  getStoryBySlug: (slug: string) =>
    apiRequest<{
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
    }>(`/api/stories/${encodeURIComponent(slug)}`),

  saveStoryProgress: (
    storyId: string,
    payload: { currentPage: number; totalPages: number; chosenEnding?: string; reflectionNote?: string }
  ) =>
    apiRequest<{ ok: boolean; progressPercent: number; completed: boolean }>(
      `/api/stories/${encodeURIComponent(storyId)}/progress`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    ),

  getModules: () =>
    apiRequest<{ modules: PGPAUDModule[]; progressMap: Record<string, ModuleProgressItem> }>('/api/modules'),

  saveModuleProgress: (
    moduleId: string,
    payload: { completedSubtopics?: string[]; quizScore?: number | null; reflectionAnswer?: string }
  ) =>
    apiRequest<{ progress: ModuleProgressItem }>(`/api/modules/${encodeURIComponent(moduleId)}/progress`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getDashboard: () =>
    apiRequest<{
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
    }>('/api/dashboard'),

  aiStoryteller: (payload: {
    storyTitle: string;
    pageTitle?: string;
    pageNarration?: string;
    ageGroup: string;
    language: 'id' | 'en';
    taskType: 'simplify' | 'translate' | 'moral-and-questions' | 'custom-story';
    customTheme?: string;
  }) =>
    apiRequest<AIStorytellerResponse>('/api/ai/storyteller', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Admin APIs
  getAdminStats: () => apiRequest<{ stats: AdminStats }>('/api/admin/stats'),

  getAdminUsers: (params?: { search?: string; userStatus?: string; accountStatus?: string }) => {
    const qs = new URLSearchParams();
    if (params?.search) qs.set('search', params.search);
    if (params?.userStatus) qs.set('userStatus', params.userStatus);
    if (params?.accountStatus) qs.set('accountStatus', params.accountStatus);
    return apiRequest<{ users: UserProfile[] }>(`/api/admin/users?${qs.toString()}`);
  },

  getAdminUserDetail: (id: string) =>
    apiRequest<{
      user: UserProfile;
      summary: { storiesRead: number; storiesCompleted: number; modulesCompleted: number };
    }>(`/api/admin/users/${encodeURIComponent(id)}/detail`),

  toggleAdminUserStatus: (id: string, accountStatus: 'active' | 'inactive') =>
    apiRequest<{ user: UserProfile; message: string }>(`/api/admin/users/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ accountStatus }),
    }),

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
