// Authentication Service with Database
// Handles user authentication with SQLite database

import bcrypt from "bcryptjs"
import { cookies } from "next/headers"
import {
  createUser,
  getUserByEmail,
  getUserById,
  updateUser,
  updateUserPassword,
  createSession,
  getSessionByToken,
  deleteSession,
  deleteUserSessions,
  createEmailVerification,
  verifyEmailCode,
  createPasswordReset,
  verifyPasswordResetToken,
  markPasswordResetUsed,
  type DbUser,
} from "./db"

const SALT_ROUNDS = 12
const SESSION_COOKIE = "session_token"

export interface AuthUser {
  id: string
  email: string
  name: string
  role: "student" | "professor" | "admin" | "super_admin"
  avatar?: string
  verified: boolean
  points: number
  rank: number
  createdAt: Date
  lastLogin?: Date
}

function dbUserToAuthUser(dbUser: DbUser): AuthUser {
  return {
    id: dbUser.id,
    email: dbUser.email,
    name: dbUser.name,
    role: dbUser.role,
    avatar: dbUser.avatar,
    verified: dbUser.verified === 1,
    points: dbUser.points,
    rank: dbUser.rank,
    createdAt: new Date(dbUser.created_at),
    lastLogin: dbUser.last_login ? new Date(dbUser.last_login) : undefined,
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export async function signup(
  email: string,
  password: string,
  name: string,
  role: "student" | "professor" = "student",
): Promise<{ success: boolean; user?: AuthUser; error?: string }> {
  try {
    // Check if user exists
    const existingUser = getUserByEmail(email)
    if (existingUser) {
      return { success: false, error: "البريد الإلكتروني مستخدم بالفعل" }
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Create user
    const dbUser = createUser({
      email,
      password_hash: passwordHash,
      name,
      role,
    })

    // Create session
    const session = createSession(dbUser.id)

    // Set cookie
    const cookieStore = await cookies()
    cookieStore.set(SESSION_COOKIE, session.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    })

    // Create email verification
    const { code } = createEmailVerification(email)
    console.log(`[v0] Verification code for ${email}: ${code}`)

    return { success: true, user: dbUserToAuthUser(dbUser) }
  } catch (error) {
    console.error("Signup error:", error)
    return { success: false, error: "حدث خطأ أثناء إنشاء الحساب" }
  }
}

export async function login(
  email: string,
  password: string,
): Promise<{ success: boolean; user?: AuthUser; error?: string }> {
  try {
    // Get user
    const dbUser = getUserByEmail(email)
    if (!dbUser) {
      return { success: false, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" }
    }

    // Verify password
    const isValid = await verifyPassword(password, dbUser.password_hash)
    if (!isValid) {
      return { success: false, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" }
    }

    // Update last login
    updateUser(dbUser.id, { last_login: new Date().toISOString() })

    // Create session
    const session = createSession(dbUser.id)

    // Set cookie
    const cookieStore = await cookies()
    cookieStore.set(SESSION_COOKIE, session.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    })

    return { success: true, user: dbUserToAuthUser(dbUser) }
  } catch (error) {
    console.error("Login error:", error)
    return { success: false, error: "حدث خطأ أثناء تسجيل الدخول" }
  }
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (token) {
    deleteSession(token)
  }
  cookieStore.delete(SESSION_COOKIE)
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get(SESSION_COOKIE)?.value
    if (!token) return null

    const session = getSessionByToken(token)
    if (!session) return null

    const dbUser = getUserById(session.user_id)
    if (!dbUser) return null

    return dbUserToAuthUser(dbUser)
  } catch {
    return null
  }
}

export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser()
  return user !== null
}

export async function isAdmin(): Promise<boolean> {
  const user = await getCurrentUser()
  return user?.role === "admin" || user?.role === "super_admin"
}

export async function isSuperAdmin(): Promise<boolean> {
  const user = await getCurrentUser()
  return user?.role === "super_admin"
}

export async function sendVerificationCode(email: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { code } = createEmailVerification(email)
    // TODO: Send email with code
    console.log(`[v0] Verification code for ${email}: ${code}`)
    return { success: true }
  } catch (error) {
    console.error("Send verification error:", error)
    return { success: false, error: "حدث خطأ أثناء إرسال رمز التحقق" }
  }
}

export async function verifyEmail(email: string, code: string): Promise<{ success: boolean; error?: string }> {
  const isValid = verifyEmailCode(email, code)
  if (!isValid) {
    return { success: false, error: "رمز التحقق غير صحيح أو منتهي الصلاحية" }
  }
  return { success: true }
}

export async function requestPasswordReset(email: string): Promise<{ success: boolean; error?: string }> {
  try {
    const user = getUserByEmail(email)
    if (!user) {
      // Don't reveal if email exists
      return { success: true }
    }

    const { token } = createPasswordReset(email)
    // TODO: Send email with reset link
    console.log(`[v0] Password reset link: /reset-password?token=${token}`)
    return { success: true }
  } catch (error) {
    console.error("Password reset error:", error)
    return { success: false, error: "حدث خطأ أثناء طلب إعادة تعيين كلمة المرور" }
  }
}

export async function resetPassword(token: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
  try {
    const email = verifyPasswordResetToken(token)
    if (!email) {
      return { success: false, error: "رابط إعادة التعيين غير صالح أو منتهي الصلاحية" }
    }

    const user = getUserByEmail(email)
    if (!user) {
      return { success: false, error: "المستخدم غير موجود" }
    }

    const passwordHash = await hashPassword(newPassword)
    updateUserPassword(user.id, passwordHash)
    markPasswordResetUsed(token)
    deleteUserSessions(user.id)

    return { success: true }
  } catch (error) {
    console.error("Reset password error:", error)
    return { success: false, error: "حدث خطأ أثناء إعادة تعيين كلمة المرور" }
  }
}

export async function updateProfile(
  userId: string,
  data: { name?: string; avatar?: string },
): Promise<{ success: boolean; error?: string }> {
  try {
    updateUser(userId, data)
    return { success: true }
  } catch (error) {
    console.error("Update profile error:", error)
    return { success: false, error: "حدث خطأ أثناء تحديث الملف الشخصي" }
  }
}

export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const user = getUserById(userId)
    if (!user) {
      return { success: false, error: "المستخدم غير موجود" }
    }

    const isValid = await verifyPassword(currentPassword, user.password_hash)
    if (!isValid) {
      return { success: false, error: "كلمة المرور الحالية غير صحيحة" }
    }

    const passwordHash = await hashPassword(newPassword)
    updateUserPassword(userId, passwordHash)

    return { success: true }
  } catch (error) {
    console.error("Change password error:", error)
    return { success: false, error: "حدث خطأ أثناء تغيير كلمة المرور" }
  }
}
