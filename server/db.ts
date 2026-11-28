import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { SEED_STORIES } from './data/seedStories.js';
import { SEED_MODULES } from './data/seedModules.js';
import type { PGPAUDModule, Story, UserProfile, UserRole, UserStatus, AccountStatus } from '../src/types/index.js';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const DB_PATH = path.join(DATA_DIR, 'kinder.db');

let dbInstance: DatabaseSync | null = null;

function hashInitialPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      user_status TEXT NOT NULL CHECK(user_status IN ('Mahasiswa', 'Guru', 'Dosen', 'Orang Tua')),
      role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user', 'admin')),
      institution TEXT NOT NULL DEFAULT 'Tidak Ada Instansi',
      account_status TEXT NOT NULL DEFAULT 'active' CHECK(account_status IN ('active', 'inactive')),
      photo_url TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS password_resets (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      token TEXT NOT NULL UNIQUE,
      expires_at INTEGER NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS stories (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      title_en TEXT NOT NULL,
      category TEXT NOT NULL,
      short_description TEXT NOT NULL,
      short_description_en TEXT NOT NULL,
      moral_message TEXT NOT NULL,
      moral_message_en TEXT NOT NULL,
      age_range TEXT NOT NULL,
      reading_time_minutes INTEGER NOT NULL DEFAULT 5,
      cover_image TEXT NOT NULL,
      languages_json TEXT NOT NULL,
      is_popular INTEGER NOT NULL DEFAULT 0,
      is_featured INTEGER NOT NULL DEFAULT 0,
      pages_json TEXT NOT NULL,
      activities_json TEXT NOT NULL,
      questions_json TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reading_history (
      user_id TEXT NOT NULL,
      story_id TEXT NOT NULL,
      current_page INTEGER NOT NULL DEFAULT 1,
      total_pages INTEGER NOT NULL DEFAULT 1,
      progress_percent INTEGER NOT NULL DEFAULT 0,
      completed INTEGER NOT NULL DEFAULT 0,
      chosen_ending TEXT,
      reflection_note TEXT,
      last_read_at TEXT NOT NULL,
      PRIMARY KEY (user_id, story_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (story_id) REFERENCES stories(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS modules (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      number INTEGER NOT NULL,
      title TEXT NOT NULL,
      short_description TEXT NOT NULL,
      estimated_minutes INTEGER NOT NULL DEFAULT 25,
      color_accent TEXT NOT NULL DEFAULT '#8ED8F5',
      icon_asset TEXT NOT NULL DEFAULT '/assets/items/mainan.png',
      learning_objectives_json TEXT NOT NULL,
      core_material TEXT NOT NULL,
      subtopics_json TEXT NOT NULL,
      activities_json TEXT NOT NULL,
      summary TEXT NOT NULL,
      reflection_prompts_json TEXT NOT NULL,
      quiz_json TEXT NOT NULL,
      attachments_json TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS module_progress (
      user_id TEXT NOT NULL,
      module_id TEXT NOT NULL,
      completed_subtopics_json TEXT NOT NULL DEFAULT '[]',
      quiz_score INTEGER,
      quiz_passed INTEGER NOT NULL DEFAULT 0,
      progress_percent INTEGER NOT NULL DEFAULT 0,
      completed INTEGER NOT NULL DEFAULT 0,
      reflection_answer TEXT,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, module_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  dbInstance = db;
  seedInitialData(db);
  return db;
}

function seedInitialData(db: DatabaseSync): void {
  // 1. Seed initial backend-authorized Admin account if no admin exists yet
  const adminCount = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'admin'").get() as {
    count: number;
  };
  if (adminCount.count === 0) {
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin.pgpaud@gmail.com').trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'AdminKinder#2026';
    const adminName = process.env.ADMIN_NAME || 'Administrator Kinder Story Space';

    db.prepare(
      `INSERT INTO users (id, full_name, email, password_hash, user_status, role, institution, account_status, photo_url, created_at)
       VALUES (?, ?, ?, ?, ?, 'admin', ?, 'active', NULL, ?)`
    ).run(
      'admin-root',
      adminName,
      adminEmail,
      hashInitialPassword(adminPassword),
      'Dosen',
      'Program Studi PGPAUD, Kinder Story Space',
      new Date().toISOString()
    );
  }

  // 2. Seed all 10 stories if stories table is empty
  const storyCount = db.prepare('SELECT COUNT(*) as count FROM stories').get() as { count: number };
  if (storyCount.count === 0) {
    const insertStory = db.prepare(`
      INSERT INTO stories (
        id, slug, title, title_en, category, short_description, short_description_en,
        moral_message, moral_message_en, age_range, reading_time_minutes, cover_image,
        languages_json, is_popular, is_featured, pages_json, activities_json, questions_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const s of SEED_STORIES) {
      insertStory.run(
        s.id,
        s.slug,
        s.title,
        s.titleEn,
        s.category,
        s.shortDescription,
        s.shortDescriptionEn,
        s.moralMessage,
        s.moralMessageEn,
        s.ageRange,
        s.readingTimeMinutes,
        s.coverImage,
        JSON.stringify(s.languages),
        s.isPopular ? 1 : 0,
        s.isFeatured ? 1 : 0,
        JSON.stringify(s.pages),
        JSON.stringify(s.postReadingActivities),
        JSON.stringify(s.comprehensionQuestions),
        s.createdAt
      );
    }
  }

  // 3. Seed all 6 PGPAUD modules if modules table is empty
  const moduleCount = db.prepare('SELECT COUNT(*) as count FROM modules').get() as { count: number };
  if (moduleCount.count === 0) {
    const insertModule = db.prepare(`
      INSERT INTO modules (
        id, slug, number, title, short_description, estimated_minutes, color_accent, icon_asset,
        learning_objectives_json, core_material, subtopics_json, activities_json, summary,
        reflection_prompts_json, quiz_json, attachments_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const m of SEED_MODULES) {
      insertModule.run(
        m.id,
        m.slug,
        m.number,
        m.title,
        m.shortDescription,
        m.estimatedMinutes,
        m.colorAccent,
        m.iconAsset,
        JSON.stringify(m.learningObjectives),
        m.coreMaterial,
        JSON.stringify(m.subtopics),
        JSON.stringify(m.activityExamples),
        m.summary,
        JSON.stringify(m.reflectionPrompts),
        JSON.stringify(m.quiz),
        JSON.stringify(m.attachments),
        m.createdAt
      );
    }
  }
}

export function mapUserRow(row: Record<string, unknown>): UserProfile {
  return {
    id: String(row.id),
    fullName: String(row.full_name),
    email: String(row.email),
    userStatus: String(row.user_status) as UserStatus,
    role: String(row.role) as UserRole,
    institution: String(row.institution),
    accountStatus: String(row.account_status) as AccountStatus,
    photoUrl: row.photo_url ? String(row.photo_url) : null,
    createdAt: String(row.created_at),
  };
}

export function mapStoryRow(row: Record<string, unknown>): Story {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    titleEn: String(row.title_en),
    category: String(row.category) as Story['category'],
    shortDescription: String(row.short_description),
    shortDescriptionEn: String(row.short_description_en),
    moralMessage: String(row.moral_message),
    moralMessageEn: String(row.moral_message_en),
    ageRange: String(row.age_range),
    readingTimeMinutes: Number(row.reading_time_minutes),
    coverImage: String(row.cover_image),
    languages: JSON.parse(String(row.languages_json)),
    isPopular: Boolean(row.is_popular),
    isFeatured: Boolean(row.is_featured),
    pages: JSON.parse(String(row.pages_json)),
    postReadingActivities: JSON.parse(String(row.activities_json)),
    comprehensionQuestions: JSON.parse(String(row.questions_json)),
    createdAt: String(row.created_at),
  };
}

export function mapModuleRow(row: Record<string, unknown>): PGPAUDModule {
  return {
    id: String(row.id),
    slug: String(row.slug),
    number: Number(row.number),
    title: String(row.title),
    shortDescription: String(row.short_description),
    estimatedMinutes: Number(row.estimated_minutes),
    colorAccent: String(row.color_accent),
    iconAsset: String(row.icon_asset),
    learningObjectives: JSON.parse(String(row.learning_objectives_json)),
    coreMaterial: String(row.core_material),
    subtopics: JSON.parse(String(row.subtopics_json)),
    activityExamples: JSON.parse(String(row.activities_json)),
    summary: String(row.summary),
    reflectionPrompts: JSON.parse(String(row.reflection_prompts_json)),
    quiz: JSON.parse(String(row.quiz_json)),
    attachments: JSON.parse(String(row.attachments_json)),
    createdAt: String(row.created_at),
  };
}

export function logActivity(userId: string, type: string, title: string): void {
  const db = getDb();
  db.prepare('INSERT INTO activity_logs (id, user_id, type, title, created_at) VALUES (?, ?, ?, ?, ?)').run(
    crypto.randomUUID(),
    userId,
    type,
    title,
    new Date().toISOString()
  );
}
