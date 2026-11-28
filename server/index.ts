import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { getDb, logActivity, mapModuleRow, mapStoryRow, mapUserRow } from './db.js';
import { hashPassword, requireAdmin, requireAuth, signToken, verifyPassword, type AuthRequest } from './auth.js';
import { generateStorytellerOutput, isGeminiConfigured } from './ai.js';
import type { UserStatus } from '../src/types/index.js';

const app = express();
const PORT = Number(process.env.PORT || 4000);
const UPLOADS_DIR = path.resolve(process.cwd(), 'server', 'uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

// Initialize SQLite database & seed default stories/modules/admin
getDb();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.bin';
    const safeExt = /^[a-z0-9.]+$/.test(ext) ? ext : '.bin';
    cb(null, `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = [
      'image/png',
      'image/jpeg',
      'image/webp',
      'image/gif',
      'image/svg+xml',
      'application/pdf',
      'text/plain',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Format file tidak didukung. Gunakan PNG, JPG, WebP, SVG, PDF, TXT, atau DOCX.'));
    }
  },
});

const VALID_USER_STATUSES: UserStatus[] = ['Mahasiswa', 'Guru', 'Dosen', 'Orang Tua'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// ==================== HEALTH ====================
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    database: 'sqlite-ready',
    geminiConfigured: isGeminiConfigured(),
    timestamp: new Date().toISOString(),
  });
});

// ==================== AUTH ====================
app.post('/api/auth/register', (req, res) => {
  try {
    const { fullName, userStatus, email, password, institution, noInstitution } = req.body as {
      fullName?: string;
      userStatus?: UserStatus;
      email?: string;
      password?: string;
      institution?: string;
      noInstitution?: boolean;
    };

    const trimmedName = (fullName || '').trim();
    const trimmedEmail = (email || '').trim().toLowerCase();
    const finalInstitution = noInstitution ? 'Tidak Ada Instansi' : (institution || '').trim();

    if (trimmedName.length < 2) {
      res.status(400).json({ error: 'Nama lengkap minimal terdiri dari 2 karakter.' });
      return;
    }
    if (!userStatus || !VALID_USER_STATUSES.includes(userStatus)) {
      res.status(400).json({ error: 'Pilih status pengguna yang valid (Mahasiswa, Guru, Dosen, atau Orang Tua).' });
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      res.status(400).json({ error: 'Format alamat Gmail/email tidak valid.' });
      return;
    }
    if (!password || password.length < 6) {
      res.status(400).json({ error: 'Password minimal terdiri dari 6 karakter.' });
      return;
    }
    if (!noInstitution && finalInstitution.length < 2) {
      res.status(400).json({ error: 'Isi asal instansi atau pilih "Tidak Ada Instansi".' });
      return;
    }

    const db = getDb();
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(trimmedEmail);
    if (existing) {
      res.status(409).json({ error: 'Email ini sudah terdaftar. Silakan login menggunakan akun Anda.' });
      return;
    }

    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    // SECURITY: Public registration ALWAYS creates role='user'. Admin role is NEVER granted from registration.
    db.prepare(
      `INSERT INTO users (id, full_name, email, password_hash, user_status, role, institution, account_status, photo_url, created_at)
       VALUES (?, ?, ?, ?, ?, 'user', ?, 'active', NULL, ?)`
    ).run(id, trimmedName, trimmedEmail, hashPassword(password), userStatus, finalInstitution, now);

    logActivity(id, 'profile', 'Bergabung di Kinder Story Space');

    const row = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as Record<string, unknown>;
    const user = mapUserRow(row);
    const token = signToken({ sub: user.id, role: user.role });

    res.status(201).json({
      message: 'Registrasi berhasil! Selamat datang di Kinder Story Space.',
      token,
      user,
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Terjadi kesalahan saat mendaftarkan akun.' });
  }
});

app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    const trimmedEmail = (email || '').trim().toLowerCase();

    if (!EMAIL_REGEX.test(trimmedEmail) || !password) {
      res.status(400).json({ error: 'Masukkan alamat Gmail dan password dengan benar.' });
      return;
    }

    const db = getDb();
    const row = db.prepare('SELECT * FROM users WHERE email = ?').get(trimmedEmail) as
      | Record<string, unknown>
      | undefined;

    if (!row || !verifyPassword(password, String(row.password_hash))) {
      res.status(401).json({ error: 'Gmail atau password salah. Silakan periksa kembali.' });
      return;
    }

    const user = mapUserRow(row);
    if (user.accountStatus !== 'active') {
      res.status(403).json({
        error: 'Akun Anda berstatus Tidak Aktif. Hubungi Administrator PGPAUD untuk mengaktifkan kembali.',
      });
      return;
    }

    const token = signToken({ sub: user.id, role: user.role });
    res.json({
      message: `Selamat datang kembali, ${user.fullName}!`,
      token,
      user,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Gagal memproses login.' });
  }
});

app.get('/api/auth/me', requireAuth, (req: AuthRequest, res) => {
  res.json({ user: req.user });
});

app.post('/api/auth/forgot-password', (req, res) => {
  const { email } = req.body as { email?: string };
  const trimmedEmail = (email || '').trim().toLowerCase();
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    res.status(400).json({ error: 'Masukkan alamat email yang valid.' });
    return;
  }

  const db = getDb();
  const row = db.prepare('SELECT id FROM users WHERE email = ?').get(trimmedEmail) as { id: string } | undefined;

  if (!row) {
    // Avoid exposing account existence cleanly while guiding local users
    res.json({
      message: 'Jika email terdaftar, kode reset password telah dibuat.',
    });
    return;
  }

  const resetCode = crypto.randomInt(100000, 999999).toString();
  const expiresAt = Math.floor(Date.now() / 1000) + 15 * 60; // 15 minutes
  db.prepare('INSERT INTO password_resets (id, user_id, token, expires_at, used) VALUES (?, ?, ?, ?, 0)').run(
    crypto.randomUUID(),
    row.id,
    resetCode,
    expiresAt
  );

  // In local mode without SMTP, provide the generated one-time reset code directly for testing
  res.json({
    message: 'Kode verifikasi reset password berhasil dibuat (berlaku 15 menit).',
    localResetCode: resetCode,
  });
});

app.post('/api/auth/reset-password', (req, res) => {
  const { email, code, newPassword } = req.body as {
    email?: string;
    code?: string;
    newPassword?: string;
  };
  const trimmedEmail = (email || '').trim().toLowerCase();
  if (!EMAIL_REGEX.test(trimmedEmail) || !code || !newPassword || newPassword.length < 6) {
    res.status(400).json({ error: 'Lengkapi email, kode reset, dan password baru minimal 6 karakter.' });
    return;
  }

  const db = getDb();
  const userRow = db.prepare('SELECT id FROM users WHERE email = ?').get(trimmedEmail) as { id: string } | undefined;
  if (!userRow) {
    res.status(400).json({ error: 'Kode reset tidak valid atau sudah kedaluwarsa.' });
    return;
  }

  const resetRow = db
    .prepare(
      'SELECT * FROM password_resets WHERE user_id = ? AND token = ? AND used = 0 AND expires_at > ? ORDER BY expires_at DESC LIMIT 1'
    )
    .get(userRow.id, code.trim(), Math.floor(Date.now() / 1000)) as { id: string } | undefined;

  if (!resetRow) {
    res.status(400).json({ error: 'Kode reset tidak valid atau sudah kedaluwarsa.' });
    return;
  }

  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hashPassword(newPassword), userRow.id);
  db.prepare('UPDATE password_resets SET used = 1 WHERE id = ?').run(resetRow.id);
  logActivity(userRow.id, 'profile', 'Memperbarui password akun');

  res.json({ message: 'Password berhasil diperbarui! Silakan login dengan password baru Anda.' });
});

// ==================== PROFILE & UPLOAD ====================
app.put('/api/profile', requireAuth, (req: AuthRequest, res) => {
  const { fullName, institution, noInstitution, photoUrl } = req.body as {
    fullName?: string;
    institution?: string;
    noInstitution?: boolean;
    photoUrl?: string | null;
  };

  const trimmedName = (fullName || req.user!.fullName).trim();
  const finalInstitution = noInstitution
    ? 'Tidak Ada Instansi'
    : (institution ?? req.user!.institution).trim() || 'Tidak Ada Instansi';

  if (trimmedName.length < 2) {
    res.status(400).json({ error: 'Nama lengkap minimal 2 karakter.' });
    return;
  }

  const db = getDb();
  db.prepare('UPDATE users SET full_name = ?, institution = ?, photo_url = ? WHERE id = ?').run(
    trimmedName,
    finalInstitution,
    photoUrl === undefined ? req.user!.photoUrl : photoUrl,
    req.user!.id
  );
  logActivity(req.user!.id, 'profile', 'Memperbarui informasi profil');

  const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user!.id) as Record<string, unknown>;
  res.json({ user: mapUserRow(updated), message: 'Profil berhasil diperbarui.' });
});

app.post('/api/upload', requireAuth, (req: AuthRequest, res) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Gagal mengunggah file.' });
      return;
    }
    if (!req.file) {
      res.status(400).json({ error: 'Tidak ada file yang dipilih.' });
      return;
    }
    res.json({
      url: `/uploads/${req.file.filename}`,
      name: req.file.originalname,
      type: req.file.mimetype,
    });
  });
});

// ==================== STORIES ====================
app.get('/api/stories', requireAuth, (_req, res) => {
  const db = getDb();
  const rows = db
    .prepare('SELECT * FROM stories ORDER BY is_featured DESC, is_popular DESC, created_at ASC')
    .all() as Record<string, unknown>[];
  res.json({ stories: rows.map(mapStoryRow) });
});

app.get('/api/stories/:slug', requireAuth, (req: AuthRequest, res) => {
  const db = getDb();
  const slugParam = String(req.params.slug);
  const row = db
    .prepare('SELECT * FROM stories WHERE slug = ? OR id = ?')
    .get(slugParam, slugParam) as Record<string, unknown> | undefined;

  if (!row) {
    res.status(404).json({ error: 'Buku cerita tidak ditemukan.' });
    return;
  }
  const story = mapStoryRow(row);
  const progress = db
    .prepare('SELECT * FROM reading_history WHERE user_id = ? AND story_id = ?')
    .get(req.user!.id, story.id) as Record<string, unknown> | undefined;

  res.json({
    story,
    progress: progress
      ? {
          currentPage: Number(progress.current_page),
          totalPages: Number(progress.total_pages),
          progressPercent: Number(progress.progress_percent),
          completed: Boolean(progress.completed),
          chosenEnding: progress.chosen_ending ? String(progress.chosen_ending) : undefined,
          reflectionNote: progress.reflection_note ? String(progress.reflection_note) : undefined,
          lastReadAt: String(progress.last_read_at),
        }
      : null,
  });
});

app.post('/api/stories/:id/progress', requireAuth, (req: AuthRequest, res) => {
  const { currentPage, totalPages, chosenEnding, reflectionNote } = req.body as {
    currentPage?: number;
    totalPages?: number;
    chosenEnding?: string;
    reflectionNote?: string;
  };
  const db = getDb();
  const storyIdParam = String(req.params.id);
  const storyRow = db.prepare('SELECT id, title, pages_json FROM stories WHERE id = ?').get(storyIdParam) as
    | { id: string; title: string; pages_json: string }
    | undefined;

  if (!storyRow) {
    res.status(404).json({ error: 'Cerita tidak ditemukan.' });
    return;
  }

  const pagesCount = totalPages || (JSON.parse(storyRow.pages_json) as unknown[]).length || 1;
  const safePage = Math.max(1, Math.min(Number(currentPage || 1), pagesCount));
  const percent = Math.round((safePage / pagesCount) * 100);
  const completed = safePage >= pagesCount ? 1 : 0;
  const now = new Date().toISOString();

  const existing = db
    .prepare('SELECT completed, current_page FROM reading_history WHERE user_id = ? AND story_id = ?')
    .get(req.user!.id, storyRow.id) as { completed: number; current_page: number } | undefined;

  const finalCompleted = existing?.completed ? 1 : completed;
  const finalPercent = finalCompleted ? 100 : Math.max(percent, existing ? Math.round((existing.current_page / pagesCount) * 100) : 0);

  db.prepare(
    `INSERT INTO reading_history (user_id, story_id, current_page, total_pages, progress_percent, completed, chosen_ending, reflection_note, last_read_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id, story_id) DO UPDATE SET
       current_page = excluded.current_page,
       total_pages = excluded.total_pages,
       progress_percent = MAX(reading_history.progress_percent, excluded.progress_percent),
       completed = MAX(reading_history.completed, excluded.completed),
       chosen_ending = COALESCE(excluded.chosen_ending, reading_history.chosen_ending),
       reflection_note = COALESCE(excluded.reflection_note, reading_history.reflection_note),
       last_read_at = excluded.last_read_at`
  ).run(
    req.user!.id,
    storyRow.id,
    safePage,
    pagesCount,
    finalPercent,
    finalCompleted,
    chosenEnding || null,
    reflectionNote || null,
    now
  );

  if (!existing) {
    logActivity(req.user!.id, 'story', `Mulai membaca buku "${storyRow.title}"`);
  } else if (!existing.completed && completed) {
    logActivity(req.user!.id, 'story', `Menyelesaikan buku cerita "${storyRow.title}"`);
  }

  res.json({ ok: true, progressPercent: finalPercent, completed: Boolean(finalCompleted) });
});

// ==================== MODULES ====================
app.get('/api/modules', requireAuth, (req: AuthRequest, res) => {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM modules ORDER BY number ASC').all() as Record<string, unknown>[];
  const progressRows = db
    .prepare('SELECT * FROM module_progress WHERE user_id = ?')
    .all(req.user!.id) as Record<string, unknown>[];

  const progressMap = Object.fromEntries(
    progressRows.map((p) => [
      String(p.module_id),
      {
        moduleId: String(p.module_id),
        completedSubtopics: JSON.parse(String(p.completed_subtopics_json)) as string[],
        quizScore: p.quiz_score === null ? null : Number(p.quiz_score),
        quizPassed: Boolean(p.quiz_passed),
        progressPercent: Number(p.progress_percent),
        completed: Boolean(p.completed),
        reflectionAnswer: p.reflection_answer ? String(p.reflection_answer) : '',
        updatedAt: String(p.updated_at),
      },
    ])
  );

  res.json({ modules: rows.map(mapModuleRow), progressMap });
});

app.get('/api/modules/:id/handout', (req, res) => {
  const db = getDb();
  const modIdParam = String(req.params.id);
  const row = db
    .prepare('SELECT * FROM modules WHERE id = ? OR slug = ?')
    .get(modIdParam, modIdParam) as Record<string, unknown> | undefined;
  if (!row) {
    res.status(404).send('Modul tidak ditemukan.');
    return;
  }
  const mod = mapModuleRow(row);
  const content = [
    `KINDER STORY SPACE - HANDOUT MODUL ${mod.number}`,
    `Judul: ${mod.title}`,
    '====================================================',
    '',
    'TUJUAN PEMBELAJARAN:',
    ...mod.learningObjectives.map((o, i) => `${i + 1}. ${o}`),
    '',
    'MATERI INTI:',
    mod.coreMaterial,
    '',
    'SUBMATERI & PENERAPAN PAUD:',
    ...mod.subtopics.flatMap((s, i) => [
      `${i + 1}. ${s.title}`,
      `   Penjelasan: ${s.content}`,
      `   Contoh Penerapan PAUD: ${s.paudApplication}`,
      '',
    ]),
    'RANGKUMAN:',
    mod.summary,
  ].join('\n');

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${mod.slug}-handout.txt"`);
  res.send(content);
});

app.post('/api/modules/:id/progress', requireAuth, (req: AuthRequest, res) => {
  const { completedSubtopics, quizScore, reflectionAnswer } = req.body as {
    completedSubtopics?: string[];
    quizScore?: number | null;
    reflectionAnswer?: string;
  };
  const db = getDb();
  const modIdParam = String(req.params.id);
  const row = db.prepare('SELECT * FROM modules WHERE id = ?').get(modIdParam) as
    | Record<string, unknown>
    | undefined;
  if (!row) {
    res.status(404).json({ error: 'Modul tidak ditemukan.' });
    return;
  }

  const mod = mapModuleRow(row);
  const existing = db
    .prepare('SELECT * FROM module_progress WHERE user_id = ? AND module_id = ?')
    .get(req.user!.id, mod.id) as Record<string, unknown> | undefined;

  const prevSubs: string[] = existing ? JSON.parse(String(existing.completed_subtopics_json)) : [];
  const nextSubs = completedSubtopics ?? prevSubs;
  const nextQuizScore =
    quizScore !== undefined ? quizScore : existing && existing.quiz_score !== null ? Number(existing.quiz_score) : null;
  const quizPassed = nextQuizScore !== null && nextQuizScore >= 60 ? 1 : 0;

  const totalUnits = mod.subtopics.length + 1; // subtopics + quiz
  const doneUnits = Math.min(nextSubs.length, mod.subtopics.length) + (quizPassed ? 1 : 0);
  const progressPercent = Math.round((doneUnits / totalUnits) * 100);
  const completed = progressPercent >= 100 ? 1 : 0;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO module_progress (user_id, module_id, completed_subtopics_json, quiz_score, quiz_passed, progress_percent, completed, reflection_answer, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id, module_id) DO UPDATE SET
       completed_subtopics_json = excluded.completed_subtopics_json,
       quiz_score = excluded.quiz_score,
       quiz_passed = excluded.quiz_passed,
       progress_percent = excluded.progress_percent,
       completed = excluded.completed,
       reflection_answer = COALESCE(excluded.reflection_answer, module_progress.reflection_answer),
       updated_at = excluded.updated_at`
  ).run(
    req.user!.id,
    mod.id,
    JSON.stringify(nextSubs),
    nextQuizScore,
    quizPassed,
    progressPercent,
    completed,
    reflectionAnswer ?? (existing?.reflection_answer ? String(existing.reflection_answer) : null),
    now
  );

  if (quizScore !== undefined && quizScore !== null) {
    logActivity(req.user!.id, 'quiz', `Menyelesaikan kuis Modul ${mod.number}: ${mod.title} (Skor ${quizScore}%)`);
  } else if (completed && !existing?.completed) {
    logActivity(req.user!.id, 'module', `Menuntaskan Modul ${mod.number}: ${mod.title}`);
  }

  res.json({
    progress: {
      moduleId: mod.id,
      completedSubtopics: nextSubs,
      quizScore: nextQuizScore,
      quizPassed: Boolean(quizPassed),
      progressPercent,
      completed: Boolean(completed),
      reflectionAnswer: reflectionAnswer ?? '',
      updatedAt: now,
    },
  });
});

// ==================== USER DASHBOARD ====================
app.get('/api/dashboard', requireAuth, (req: AuthRequest, res) => {
  const db = getDb();
  const historyRows = db
    .prepare(
      `SELECT rh.*, s.slug as story_slug, s.title as story_title, s.cover_image as story_cover, s.category as story_category
       FROM reading_history rh
       JOIN stories s ON s.id = rh.story_id
       WHERE rh.user_id = ?
       ORDER BY rh.last_read_at DESC`
    )
    .all(req.user!.id) as Record<string, unknown>[];

  const readingHistory = historyRows.map((r) => ({
    storyId: String(r.story_id),
    storySlug: String(r.story_slug),
    storyTitle: String(r.story_title),
    storyCover: String(r.story_cover),
    storyCategory: String(r.story_category),
    currentPage: Number(r.current_page),
    totalPages: Number(r.total_pages),
    progressPercent: Number(r.progress_percent),
    completed: Boolean(r.completed),
    chosenEnding: r.chosen_ending ? String(r.chosen_ending) : undefined,
    reflectionNote: r.reflection_note ? String(r.reflection_note) : undefined,
    lastReadAt: String(r.last_read_at),
  }));

  const moduleRows = db.prepare('SELECT id, number, title, slug FROM modules ORDER BY number ASC').all() as {
    id: string;
    number: number;
    title: string;
    slug: string;
  }[];
  const progressRows = db
    .prepare('SELECT * FROM module_progress WHERE user_id = ?')
    .all(req.user!.id) as Record<string, unknown>[];
  const pMap = new Map(progressRows.map((p) => [String(p.module_id), p]));

  const moduleProgress = moduleRows.map((m) => {
    const p = pMap.get(m.id);
    return {
      moduleId: m.id,
      moduleNumber: m.number,
      moduleTitle: m.title,
      moduleSlug: m.slug,
      completedSubtopics: p ? (JSON.parse(String(p.completed_subtopics_json)) as string[]) : [],
      quizScore: p && p.quiz_score !== null ? Number(p.quiz_score) : null,
      quizPassed: p ? Boolean(p.quiz_passed) : false,
      progressPercent: p ? Number(p.progress_percent) : 0,
      completed: p ? Boolean(p.completed) : false,
      updatedAt: p ? String(p.updated_at) : null,
    };
  });

  const activityRows = db
    .prepare('SELECT * FROM activity_logs WHERE user_id = ? ORDER BY created_at DESC LIMIT 20')
    .all(req.user!.id) as Record<string, unknown>[];

  res.json({
    user: req.user,
    readingHistory,
    moduleProgress,
    activityLogs: activityRows.map((a) => ({
      id: String(a.id),
      type: String(a.type),
      title: String(a.title),
      createdAt: String(a.created_at),
    })),
  });
});

// ==================== AI ROUTES (BACKEND-ONLY GEMINI) ====================
app.post('/api/ai/storyteller', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { storyTitle, pageTitle, pageNarration, ageGroup, language, taskType, customTheme } = req.body as {
      storyTitle?: string;
      pageTitle?: string;
      pageNarration?: string;
      ageGroup?: string;
      language?: 'id' | 'en';
      taskType?: 'simplify' | 'translate' | 'moral-and-questions' | 'custom-story';
      customTheme?: string;
    };

    const result = await generateStorytellerOutput({
      storyTitle: storyTitle || 'Malin Kundang',
      pageTitle,
      pageNarration,
      ageGroup: ageGroup || '4-6 Tahun',
      language: language === 'en' ? 'en' : 'id',
      taskType: taskType || 'simplify',
      customTheme,
    });

    logActivity(req.user!.id, 'ai', `Menggunakan Kinder AI Storyteller (${result.title})`);
    res.json(result);
  } catch (err) {
    console.error('Storyteller route error:', err);
    res.status(500).json({ error: 'Gagal memproses Kinder AI Storyteller.' });
  }
});

// ==================== ADMIN ROUTES (RBAC PROTECTED) ====================
app.get('/api/admin/stats', requireAuth, requireAdmin, (_req, res) => {
  const db = getDb();
  const totalUsers = (db.prepare("SELECT COUNT(*) as c FROM users WHERE role = 'user'").get() as { c: number }).c;
  const activeUsers = (
    db.prepare("SELECT COUNT(*) as c FROM users WHERE role = 'user' AND account_status = 'active'").get() as {
      c: number;
    }
  ).c;
  const totalMahasiswa = (
    db.prepare("SELECT COUNT(*) as c FROM users WHERE role = 'user' AND user_status = 'Mahasiswa'").get() as {
      c: number;
    }
  ).c;
  const totalGuru = (
    db.prepare("SELECT COUNT(*) as c FROM users WHERE role = 'user' AND user_status = 'Guru'").get() as { c: number }
  ).c;
  const totalDosen = (
    db.prepare("SELECT COUNT(*) as c FROM users WHERE role = 'user' AND user_status = 'Dosen'").get() as { c: number }
  ).c;
  const totalOrangTua = (
    db.prepare("SELECT COUNT(*) as c FROM users WHERE role = 'user' AND user_status = 'Orang Tua'").get() as {
      c: number;
    }
  ).c;
  const totalStories = (db.prepare('SELECT COUNT(*) as c FROM stories').get() as { c: number }).c;
  const totalModules = (db.prepare('SELECT COUNT(*) as c FROM modules').get() as { c: number }).c;

  res.json({
    stats: {
      totalUsers,
      activeUsers,
      totalMahasiswa,
      totalGuru,
      totalDosen,
      totalOrangTua,
      totalStories,
      totalModules,
    },
  });
});

app.get('/api/admin/users', requireAuth, requireAdmin, (req, res) => {
  const { search = '', userStatus = '', accountStatus = '' } = req.query as Record<string, string>;
  const db = getDb();
  const rows = db.prepare('SELECT * FROM users ORDER BY created_at DESC').all() as Record<string, unknown>[];
  let users = rows.map(mapUserRow);

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    users = users.filter(
      (u) =>
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.institution.toLowerCase().includes(q)
    );
  }
  if (userStatus) {
    users = users.filter((u) => u.userStatus === userStatus);
  }
  if (accountStatus) {
    users = users.filter((u) => u.accountStatus === accountStatus);
  }

  res.json({ users });
});

app.get('/api/admin/users/:id/detail', requireAuth, requireAdmin, (req, res) => {
  const db = getDb();
  const userIdParam = String(req.params.id);
  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(userIdParam) as Record<string, unknown> | undefined;
  if (!row) {
    res.status(404).json({ error: 'Pengguna tidak ditemukan.' });
    return;
  }
  const storiesRead = (
    db.prepare('SELECT COUNT(*) as c FROM reading_history WHERE user_id = ?').get(userIdParam) as { c: number }
  ).c;
  const storiesCompleted = (
    db.prepare('SELECT COUNT(*) as c FROM reading_history WHERE user_id = ? AND completed = 1').get(userIdParam) as {
      c: number;
    }
  ).c;
  const modulesCompleted = (
    db.prepare('SELECT COUNT(*) as c FROM module_progress WHERE user_id = ? AND completed = 1').get(userIdParam) as {
      c: number;
    }
  ).c;

  res.json({
    user: mapUserRow(row),
    summary: { storiesRead, storiesCompleted, modulesCompleted },
  });
});

app.patch('/api/admin/users/:id/status', requireAuth, requireAdmin, (req: AuthRequest, res) => {
  const { accountStatus } = req.body as { accountStatus?: 'active' | 'inactive' };
  const userIdParam = String(req.params.id);
  if (accountStatus !== 'active' && accountStatus !== 'inactive') {
    res.status(400).json({ error: 'Status akun harus active atau inactive.' });
    return;
  }
  if (userIdParam === req.user!.id) {
    res.status(400).json({ error: 'Administrator tidak dapat menonaktifkan akunnya sendiri.' });
    return;
  }

  const db = getDb();
  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(userIdParam) as Record<string, unknown> | undefined;
  if (!row) {
    res.status(404).json({ error: 'Pengguna tidak ditemukan.' });
    return;
  }

  db.prepare('UPDATE users SET account_status = ? WHERE id = ?').run(accountStatus, userIdParam);
  const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(userIdParam) as Record<string, unknown>;
  res.json({
    user: mapUserRow(updated),
    message: `Status akun berhasil diubah menjadi ${accountStatus === 'active' ? 'Aktif' : 'Tidak Aktif'}.`,
  });
});

// Admin CRUD: Stories
app.post('/api/admin/stories', requireAuth, requireAdmin, (req, res) => {
  try {
    const body = req.body as Record<string, unknown>;
    const title = String(body.title || '').trim();
    if (title.length < 2) {
      res.status(400).json({ error: 'Judul cerita wajib diisi.' });
      return;
    }
    const slugBase = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const id = `story-${crypto.randomBytes(4).toString('hex')}`;
    const slug = `${slugBase}-${crypto.randomBytes(2).toString('hex')}`;
    const coverImage = String(body.coverImage || '/assets/covers/pelangi-persahabatan.svg');
    const pages = Array.isArray(body.pages) && body.pages.length > 0
      ? body.pages
      : [
          {
            pageNumber: 1,
            titleId: title,
            titleEn: String(body.titleEn || title),
            imageUrl: coverImage,
            narrationId: String(body.shortDescription || 'Narasi cerita ramah anak.'),
            narrationEn: String(body.shortDescriptionEn || 'A child-friendly story narration.'),
          },
        ];

    const db = getDb();
    const now = new Date().toISOString();
    db.prepare(
      `INSERT INTO stories (
        id, slug, title, title_en, category, short_description, short_description_en,
        moral_message, moral_message_en, age_range, reading_time_minutes, cover_image,
        languages_json, is_popular, is_featured, pages_json, activities_json, questions_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?)`
    ).run(
      id,
      slug,
      title,
      String(body.titleEn || title),
      String(body.category || 'Cerita Edukatif'),
      String(body.shortDescription || ''),
      String(body.shortDescriptionEn || body.shortDescription || ''),
      String(body.moralMessage || 'Belajar kebaikan dan saling menyayangi.'),
      String(body.moralMessageEn || 'Learning kindness and caring for others.'),
      String(body.ageRange || '4-6 Tahun'),
      Number(body.readingTimeMinutes || 5),
      coverImage,
      JSON.stringify(Array.isArray(body.languages) ? body.languages : ['id', 'en']),
      body.isPopular ? 1 : 0,
      JSON.stringify(pages),
      JSON.stringify(Array.isArray(body.postReadingActivities) ? body.postReadingActivities : []),
      JSON.stringify(Array.isArray(body.comprehensionQuestions) ? body.comprehensionQuestions : []),
      now
    );

    const created = db.prepare('SELECT * FROM stories WHERE id = ?').get(id) as Record<string, unknown>;
    res.status(201).json({ story: mapStoryRow(created), message: 'Buku cerita berhasil ditambahkan.' });
  } catch (err) {
    console.error('Create story error:', err);
    res.status(500).json({ error: 'Gagal menambahkan buku cerita.' });
  }
});

app.put('/api/admin/stories/:id', requireAuth, requireAdmin, (req, res) => {
  const db = getDb();
  const storyIdParam = String(req.params.id);
  const existing = db.prepare('SELECT * FROM stories WHERE id = ?').get(storyIdParam) as
    | Record<string, unknown>
    | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Buku cerita tidak ditemukan.' });
    return;
  }

  const current = mapStoryRow(existing);
  const b = req.body as Record<string, unknown>;

  db.prepare(
    `UPDATE stories SET
      title = ?, title_en = ?, category = ?, short_description = ?, short_description_en = ?,
      moral_message = ?, moral_message_en = ?, age_range = ?, reading_time_minutes = ?,
      cover_image = ?, languages_json = ?, is_popular = ?, pages_json = ?
     WHERE id = ?`
  ).run(
    String(b.title ?? current.title),
    String(b.titleEn ?? current.titleEn),
    String(b.category ?? current.category),
    String(b.shortDescription ?? current.shortDescription),
    String(b.shortDescriptionEn ?? current.shortDescriptionEn),
    String(b.moralMessage ?? current.moralMessage),
    String(b.moralMessageEn ?? current.moralMessageEn),
    String(b.ageRange ?? current.ageRange),
    Number(b.readingTimeMinutes ?? current.readingTimeMinutes),
    String(b.coverImage ?? current.coverImage),
    JSON.stringify(Array.isArray(b.languages) ? b.languages : current.languages),
    b.isPopular !== undefined ? (b.isPopular ? 1 : 0) : current.isPopular ? 1 : 0,
    JSON.stringify(Array.isArray(b.pages) ? b.pages : current.pages),
    storyIdParam
  );

  const updated = db.prepare('SELECT * FROM stories WHERE id = ?').get(storyIdParam) as Record<string, unknown>;
  res.json({ story: mapStoryRow(updated), message: 'Buku cerita berhasil diperbarui.' });
});

app.delete('/api/admin/stories/:id', requireAuth, requireAdmin, (req, res) => {
  const db = getDb();
  const storyIdParam = String(req.params.id);
  const resDel = db.prepare('DELETE FROM stories WHERE id = ?').run(storyIdParam);
  if (resDel.changes === 0) {
    res.status(404).json({ error: 'Buku cerita tidak ditemukan.' });
    return;
  }
  res.json({ message: 'Buku cerita berhasil dihapus.' });
});

// Admin CRUD: Modules
app.post('/api/admin/modules', requireAuth, requireAdmin, (req, res) => {
  try {
    const b = req.body as Record<string, unknown>;
    const title = String(b.title || '').trim();
    if (title.length < 2) {
      res.status(400).json({ error: 'Judul modul wajib diisi.' });
      return;
    }
    const db = getDb();
    const maxNum = (db.prepare('SELECT COALESCE(MAX(number), 0) as m FROM modules').get() as { m: number }).m;
    const id = `modul-${crypto.randomBytes(4).toString('hex')}`;
    const slug = `${title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-${crypto.randomBytes(2).toString('hex')}`;

    db.prepare(
      `INSERT INTO modules (
        id, slug, number, title, short_description, estimated_minutes, color_accent, icon_asset,
        learning_objectives_json, core_material, subtopics_json, activities_json, summary,
        reflection_prompts_json, quiz_json, attachments_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      slug,
      Number(b.number || maxNum + 1),
      title,
      String(b.shortDescription || ''),
      Number(b.estimatedMinutes || 25),
      String(b.colorAccent || '#8ED8F5'),
      String(b.iconAsset || '/assets/items/mainan.png'),
      JSON.stringify(Array.isArray(b.learningObjectives) ? b.learningObjectives : ['Memahami materi inti PGPAUD.']),
      String(b.coreMaterial || ''),
      JSON.stringify(Array.isArray(b.subtopics) ? b.subtopics : []),
      JSON.stringify(Array.isArray(b.activityExamples) ? b.activityExamples : []),
      String(b.summary || ''),
      JSON.stringify(Array.isArray(b.reflectionPrompts) ? b.reflectionPrompts : []),
      JSON.stringify(Array.isArray(b.quiz) ? b.quiz : []),
      JSON.stringify(Array.isArray(b.attachments) ? b.attachments : []),
      new Date().toISOString()
    );

    const created = db.prepare('SELECT * FROM modules WHERE id = ?').get(id) as Record<string, unknown>;
    res.status(201).json({ module: mapModuleRow(created), message: 'Modul PGPAUD berhasil ditambahkan.' });
  } catch (err) {
    console.error('Create module error:', err);
    res.status(500).json({ error: 'Gagal menambahkan modul PGPAUD.' });
  }
});

app.put('/api/admin/modules/:id', requireAuth, requireAdmin, (req, res) => {
  const db = getDb();
  const modIdParam = String(req.params.id);
  const existing = db.prepare('SELECT * FROM modules WHERE id = ?').get(modIdParam) as
    | Record<string, unknown>
    | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Modul tidak ditemukan.' });
    return;
  }

  const cur = mapModuleRow(existing);
  const b = req.body as Record<string, unknown>;

  db.prepare(
    `UPDATE modules SET
      title = ?, short_description = ?, estimated_minutes = ?, learning_objectives_json = ?,
      core_material = ?, subtopics_json = ?, summary = ?, quiz_json = ?, attachments_json = ?
     WHERE id = ?`
  ).run(
    String(b.title ?? cur.title),
    String(b.shortDescription ?? cur.shortDescription),
    Number(b.estimatedMinutes ?? cur.estimatedMinutes),
    JSON.stringify(Array.isArray(b.learningObjectives) ? b.learningObjectives : cur.learningObjectives),
    String(b.coreMaterial ?? cur.coreMaterial),
    JSON.stringify(Array.isArray(b.subtopics) ? b.subtopics : cur.subtopics),
    String(b.summary ?? cur.summary),
    JSON.stringify(Array.isArray(b.quiz) ? b.quiz : cur.quiz),
    JSON.stringify(Array.isArray(b.attachments) ? b.attachments : cur.attachments),
    modIdParam
  );

  const updated = db.prepare('SELECT * FROM modules WHERE id = ?').get(modIdParam) as Record<string, unknown>;
  res.json({ module: mapModuleRow(updated), message: 'Modul PGPAUD berhasil diperbarui.' });
});

app.delete('/api/admin/modules/:id', requireAuth, requireAdmin, (req, res) => {
  const db = getDb();
  const modIdParam = String(req.params.id);
  const resDel = db.prepare('DELETE FROM modules WHERE id = ?').run(modIdParam);
  if (resDel.changes === 0) {
    res.status(404).json({ error: 'Modul tidak ditemukan.' });
    return;
  }
  res.json({ message: 'Modul PGPAUD berhasil dihapus.' });
});

// Serve built frontend in production
const DIST_DIR = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`✨ Kinder Story Space API listening on http://localhost:${PORT}`);
  console.log(`   Database : SQLite ready (server/data/kinder.db)`);
  console.log(`   Gemini AI: ${isGeminiConfigured() ? 'Configured (Live Gemini API)' : 'Not configured (Offline Curated Mode, set GEMINI_API_KEY in .env)'}`);
});
