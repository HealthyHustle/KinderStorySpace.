export type UserStatus = 'Mahasiswa' | 'Guru' | 'Dosen' | 'Orang Tua';
export type UserRole = 'user' | 'admin';
export type AccountStatus = 'active' | 'inactive';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  userStatus: UserStatus;
  role: UserRole;
  institution: string;
  accountStatus: AccountStatus;
  photoUrl: string | null;
  createdAt: string;
}

export interface StoryChoice {
  id: string;
  labelId: string;
  labelEn: string;
  descriptionId?: string;
  descriptionEn?: string;
  iconUrl: string;
  resultImage?: string;
  resultNarrationId?: string;
  resultNarrationEn?: string;
  badgeColor?: string;
}

export interface StoryPage {
  pageNumber: number;
  titleId: string;
  titleEn: string;
  imageUrl: string;
  sceneTheme?: string;
  narrationId: string;
  narrationEn: string;
  promptQuestionId?: string;
  promptQuestionEn?: string;
  interactionType?: 'props-intro' | 'outfit-toggle' | 'memory-choice' | 'ending-choice' | 'reflection-journal';
  choices?: StoryChoice[];
}

export interface StoryActivity {
  id: string;
  titleId: string;
  titleEn: string;
  descriptionId: string;
  descriptionEn: string;
}

export interface StoryQuestion {
  questionId: string;
  questionEn: string;
  hintId: string;
  hintEn: string;
}

export type StoryCategory =
  | 'Cerita Rakyat Nusantara'
  | 'Fabel'
  | 'Cerita Rakyat'
  | 'Dongeng'
  | 'Cerita Hewan'
  | 'Cerita Edukatif';

export interface Story {
  id: string;
  slug: string;
  title: string;
  titleEn: string;
  category: StoryCategory;
  shortDescription: string;
  shortDescriptionEn: string;
  moralMessage: string;
  moralMessageEn: string;
  ageRange: string;
  readingTimeMinutes: number;
  coverImage: string;
  languages: ('id' | 'en')[];
  isPopular: boolean;
  isFeatured: boolean;
  createdAt: string;
  pages: StoryPage[];
  postReadingActivities: StoryActivity[];
  comprehensionQuestions: StoryQuestion[];
}

export interface ReadingHistoryItem {
  storyId: string;
  storySlug: string;
  storyTitle: string;
  storyCover: string;
  storyCategory: string;
  currentPage: number;
  totalPages: number;
  progressPercent: number;
  completed: boolean;
  chosenEnding?: string;
  reflectionNote?: string;
  lastReadAt: string;
}

export interface ModuleSubtopic {
  id: string;
  title: string;
  content: string;
  paudApplication: string;
}

export interface ModuleActivity {
  title: string;
  ageGroup: string;
  steps: string[];
}

export interface ModuleQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleAttachment {
  name: string;
  url: string;
  type: string;
}

export interface PGPAUDModule {
  id: string;
  slug: string;
  number: number;
  title: string;
  shortDescription: string;
  estimatedMinutes: number;
  colorAccent: string;
  iconAsset: string;
  learningObjectives: string[];
  coreMaterial: string;
  subtopics: ModuleSubtopic[];
  activityExamples: ModuleActivity[];
  summary: string;
  reflectionPrompts: string[];
  quiz: ModuleQuizQuestion[];
  attachments: ModuleAttachment[];
  createdAt: string;
}

export interface ModuleProgressItem {
  moduleId: string;
  completedSubtopics: string[];
  quizScore: number | null;
  quizPassed: boolean;
  progressPercent: number;
  completed: boolean;
  reflectionAnswer?: string;
  updatedAt: string;
}

export interface ActivityLogItem {
  id: string;
  type: 'story' | 'module' | 'quiz' | 'ai' | 'profile';
  title: string;
  createdAt: string;
}

export interface AdminStats {
  totalUsers: number;
  totalMahasiswa: number;
  totalGuru: number;
  totalDosen: number;
  totalOrangTua: number;
  totalStories: number;
  totalModules: number;
  activeUsers: number;
}

export interface AIStorytellerResponse {
  mode: 'gemini' | 'offline-curated';
  notice?: string;
  title: string;
  ageGroup: string;
  language: 'id' | 'en';
  narration: string;
  moralMessage: string;
  simpleQuestions: string[];
  postReadingActivities: string[];
}
