// SQLite Database Connection Layer
// This file handles all database connections and provides a clean API

import Database from "better-sqlite3"
import path from "path"
import fs from "fs"
import { generateSecureId } from "./security"

// Database file path
const DB_PATH = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "zeitouna.db")
const DB_DIR = path.dirname(DB_PATH)

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true })
}

// Initialize database connection
let db: Database.Database | null = null

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH)
    db.pragma("journal_mode = WAL")
    db.pragma("foreign_keys = ON")
  }
  return db
}

// Check if database is initialized
export function isDatabaseInitialized(): boolean {
  try {
    const db = getDb()
    const result = db.prepare("SELECT value FROM settings WHERE key = 'initialized'").get() as
      | { value: string }
      | undefined
    return result?.value === "true"
  } catch {
    return false
  }
}

// Initialize database with schema
export function initializeDatabase(schema: string): void {
  const db = getDb()
  db.exec(schema)
}

// Mark database as initialized
export function markDatabaseInitialized(): void {
  const db = getDb()
  db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('initialized', 'true')").run()
}

// ======================
// USER FUNCTIONS
// ======================

export interface DbUser {
  id: string
  email: string
  password_hash: string
  name: string
  role: "student" | "professor" | "admin" | "super_admin"
  avatar?: string
  verified: number
  points: number
  rank: number
  created_at: string
  last_login?: string
  updated_at: string
}

export function createUser(data: {
  email: string
  password_hash: string
  name: string
  role?: "student" | "professor" | "admin" | "super_admin"
}): DbUser {
  const db = getDb()
  const id = generateSecureId()
  const now = new Date().toISOString()

  db.prepare(`
    INSERT INTO users (id, email, password_hash, name, role, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(id, data.email, data.password_hash, data.name, data.role || "student", now, now)

  return getUserById(id)!
}

export function getUserById(id: string): DbUser | null {
  const db = getDb()
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id) as DbUser | null
}

export function getUserByEmail(email: string): DbUser | null {
  const db = getDb()
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email) as DbUser | null
}

export function updateUser(
  id: string,
  data: Partial<{
    name: string
    avatar: string
    verified: number
    points: number
    last_login: string
  }>,
): void {
  const db = getDb()
  const updates: string[] = []
  const values: unknown[] = []

  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined) {
      updates.push(`${key} = ?`)
      values.push(value)
    }
  })

  if (updates.length > 0) {
    updates.push("updated_at = ?")
    values.push(new Date().toISOString())
    values.push(id)

    db.prepare(`UPDATE users SET ${updates.join(", ")} WHERE id = ?`).run(...values)
  }
}

export function updateUserPassword(id: string, password_hash: string): void {
  const db = getDb()
  db.prepare("UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?").run(
    password_hash,
    new Date().toISOString(),
    id,
  )
}

// ======================
// SESSION FUNCTIONS
// ======================

export interface DbSession {
  id: string
  user_id: string
  token: string
  expires_at: string
  created_at: string
}

export function createSession(userId: string): DbSession {
  const db = getDb()
  const id = generateSecureId()
  const token = generateSecureId() + generateSecureId()
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days

  db.prepare(`
    INSERT INTO sessions (id, user_id, token, expires_at)
    VALUES (?, ?, ?, ?)
  `).run(id, userId, token, expiresAt)

  return { id, user_id: userId, token, expires_at: expiresAt, created_at: new Date().toISOString() }
}

export function getSessionByToken(token: string): DbSession | null {
  const db = getDb()
  return db
    .prepare("SELECT * FROM sessions WHERE token = ? AND expires_at > datetime('now')")
    .get(token) as DbSession | null
}

export function deleteSession(token: string): void {
  const db = getDb()
  db.prepare("DELETE FROM sessions WHERE token = ?").run(token)
}

export function deleteUserSessions(userId: string): void {
  const db = getDb()
  db.prepare("DELETE FROM sessions WHERE user_id = ?").run(userId)
}

// ======================
// EMAIL VERIFICATION FUNCTIONS
// ======================

export function createEmailVerification(email: string): { code: string } {
  const db = getDb()
  const id = generateSecureId()
  const code = Math.floor(100000 + Math.random() * 900000).toString()
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString() // 15 minutes

  // Delete old verifications
  db.prepare("DELETE FROM email_verifications WHERE email = ?").run(email)

  db.prepare(`
    INSERT INTO email_verifications (id, email, code, expires_at)
    VALUES (?, ?, ?, ?)
  `).run(id, email, code, expiresAt)

  return { code }
}

export function verifyEmailCode(email: string, code: string): boolean {
  const db = getDb()
  const verification = db
    .prepare(
      `
    SELECT * FROM email_verifications 
    WHERE email = ? AND code = ? AND verified = 0 AND expires_at > datetime('now')
  `,
    )
    .get(email, code)

  if (verification) {
    db.prepare("UPDATE email_verifications SET verified = 1 WHERE email = ?").run(email)
    db.prepare("UPDATE users SET verified = 1 WHERE email = ?").run(email)
    return true
  }
  return false
}

// ======================
// PASSWORD RESET FUNCTIONS
// ======================

export function createPasswordReset(email: string): { token: string } {
  const db = getDb()
  const id = generateSecureId()
  const token = generateSecureId() + generateSecureId()
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString() // 1 hour

  // Delete old resets
  db.prepare("DELETE FROM password_resets WHERE email = ?").run(email)

  db.prepare(`
    INSERT INTO password_resets (id, email, token, expires_at)
    VALUES (?, ?, ?, ?)
  `).run(id, email, token, expiresAt)

  return { token }
}

export function verifyPasswordResetToken(token: string): string | null {
  const db = getDb()
  const reset = db
    .prepare(
      `
    SELECT email FROM password_resets 
    WHERE token = ? AND used = 0 AND expires_at > datetime('now')
  `,
    )
    .get(token) as { email: string } | undefined

  return reset?.email || null
}

export function markPasswordResetUsed(token: string): void {
  const db = getDb()
  db.prepare("UPDATE password_resets SET used = 1 WHERE token = ?").run(token)
}

// ======================
// SUBJECTS FUNCTIONS
// ======================

export interface DbSubject {
  id: string
  name: string
  name_ar: string
  code: string
  description?: string
  icon: string
  files_count: number
  created_at: string
  updated_at: string
}

export function getSubjects(): DbSubject[] {
  const db = getDb()
  return db.prepare("SELECT * FROM subjects ORDER BY name_ar").all() as DbSubject[]
}

export function getSubjectById(id: string): DbSubject | null {
  const db = getDb()
  return db.prepare("SELECT * FROM subjects WHERE id = ?").get(id) as DbSubject | null
}

export function createSubject(data: {
  name: string
  name_ar: string
  code: string
  description?: string
  icon?: string
}): DbSubject {
  const db = getDb()
  const id = generateSecureId()
  const now = new Date().toISOString()

  db.prepare(`
    INSERT INTO subjects (id, name, name_ar, code, description, icon, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, data.name, data.name_ar, data.code, data.description || null, data.icon || "📚", now, now)

  return getSubjectById(id)!
}

export function updateSubjectFilesCount(subjectId: string): void {
  const db = getDb()
  const count = db
    .prepare("SELECT COUNT(*) as count FROM files WHERE subject_id = ? AND status = 'approved'")
    .get(subjectId) as {
    count: number
  }
  db.prepare("UPDATE subjects SET files_count = ? WHERE id = ?").run(count.count, subjectId)
}

// ======================
// FILES FUNCTIONS
// ======================

export interface DbFile {
  id: string
  subject_id: string
  title: string
  description?: string
  file_url: string
  file_size: number
  file_type: "exam" | "summary" | "course"
  uploader_id: string
  uploader_email: string
  status: "pending" | "approved" | "rejected"
  admin_note?: string
  reviewed_by?: string
  reviewed_at?: string
  downloads_count: number
  ratings_average: number
  ratings_count: number
  created_at: string
  updated_at: string
}

export function createFile(data: {
  subject_id: string
  title: string
  description?: string
  file_url: string
  file_size: number
  file_type: "exam" | "summary" | "course"
  uploader_id: string
  uploader_email: string
}): DbFile {
  const db = getDb()
  const id = generateSecureId()
  const now = new Date().toISOString()

  db.prepare(`
    INSERT INTO files (id, subject_id, title, description, file_url, file_size, file_type, uploader_id, uploader_email, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    data.subject_id,
    data.title,
    data.description || null,
    data.file_url,
    data.file_size,
    data.file_type,
    data.uploader_id,
    data.uploader_email,
    now,
    now,
  )

  return getFileById(id)!
}

export function getFileById(id: string): DbFile | null {
  const db = getDb()
  return db.prepare("SELECT * FROM files WHERE id = ?").get(id) as DbFile | null
}

export function getFilesBySubject(
  subjectId: string,
  status: "approved" | "pending" | "rejected" = "approved",
): DbFile[] {
  const db = getDb()
  return db
    .prepare("SELECT * FROM files WHERE subject_id = ? AND status = ? ORDER BY created_at DESC")
    .all(subjectId, status) as DbFile[]
}

export function getPendingFiles(): DbFile[] {
  const db = getDb()
  return db.prepare("SELECT * FROM files WHERE status = 'pending' ORDER BY created_at DESC").all() as DbFile[]
}

export function updateFileStatus(
  id: string,
  status: "approved" | "rejected",
  reviewedBy: string,
  adminNote?: string,
): void {
  const db = getDb()
  const now = new Date().toISOString()
  db.prepare(`
    UPDATE files SET status = ?, reviewed_by = ?, reviewed_at = ?, admin_note = ?, updated_at = ?
    WHERE id = ?
  `).run(status, reviewedBy, now, adminNote || null, now, id)

  const file = getFileById(id)
  if (file && status === "approved") {
    updateSubjectFilesCount(file.subject_id)
  }
}

export function incrementDownloadCount(id: string): void {
  const db = getDb()
  db.prepare("UPDATE files SET downloads_count = downloads_count + 1 WHERE id = ?").run(id)
}

// ======================
// STATS FUNCTIONS
// ======================

export interface Stats {
  totalFiles: number
  totalDownloads: number
  totalContributors: number
  pendingFiles: number
  filesThisWeek: number
}

export function getStats(): Stats {
  const db = getDb()
  const totalFiles = db.prepare("SELECT COUNT(*) as count FROM files WHERE status = 'approved'").get() as {
    count: number
  }
  const totalDownloads = db.prepare("SELECT SUM(downloads_count) as total FROM files").get() as { total: number }
  const totalContributors = db
    .prepare("SELECT COUNT(DISTINCT uploader_id) as count FROM files WHERE status = 'approved'")
    .get() as {
    count: number
  }
  const pendingFiles = db.prepare("SELECT COUNT(*) as count FROM files WHERE status = 'pending'").get() as {
    count: number
  }
  const filesThisWeek = db
    .prepare(
      "SELECT COUNT(*) as count FROM files WHERE status = 'approved' AND created_at > datetime('now', '-7 days')",
    )
    .get() as {
    count: number
  }

  return {
    totalFiles: totalFiles.count,
    totalDownloads: totalDownloads.total || 0,
    totalContributors: totalContributors.count,
    pendingFiles: pendingFiles.count,
    filesThisWeek: filesThisWeek.count,
  }
}

// ======================
// SETTINGS FUNCTIONS
// ======================

export function getSetting(key: string): string | null {
  const db = getDb()
  const result = db.prepare("SELECT value FROM settings WHERE key = ?").get(key) as { value: string } | undefined
  return result?.value || null
}

export function setSetting(key: string, value: string): void {
  const db = getDb()
  db.prepare("INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES (?, ?, datetime('now'))").run(key, value)
}

// ======================
// CLOSE DATABASE
// ======================

export function closeDb(): void {
  if (db) {
    db.close()
    db = null
  }
}
