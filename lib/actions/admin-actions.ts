"use server"

// Admin-only server actions with authorization checks

import { db } from "../database"
import type { File, Subject } from "../types"
import type { ActionResult } from "./file-actions"

// In production, this would check session/JWT
async function verifyAdmin(): Promise<boolean> {
  // Placeholder for authentication check
  // In real implementation, verify JWT or session cookie
  return true // For development
}

export async function getPendingFiles(): Promise<ActionResult<File[]>> {
  try {
    const isAdmin = await verifyAdmin()
    if (!isAdmin) {
      return {
        success: false,
        error: "غير مصرح لك بالوصول",
      }
    }

    const files = await db.getFiles({ status: "pending" })

    return {
      success: true,
      data: files,
    }
  } catch (error) {
    return {
      success: false,
      error: "حدث خطأ",
    }
  }
}

export async function reviewFile(
  fileId: string,
  status: "approved" | "rejected",
  adminNote?: string,
  reviewedBy?: string,
): Promise<ActionResult> {
  try {
    const isAdmin = await verifyAdmin()
    if (!isAdmin) {
      return {
        success: false,
        error: "غير مصرح لك بالوصول",
      }
    }

    if (status !== "approved" && status !== "rejected") {
      return {
        success: false,
        error: "حالة غير صحيحة",
      }
    }

    const updatedFile = await db.updateFileStatus(fileId, status, adminNote, reviewedBy)

    if (!updatedFile) {
      return {
        success: false,
        error: "الملف غير موجود",
      }
    }

    return {
      success: true,
    }
  } catch (error) {
    return {
      success: false,
      error: "حدث خطأ",
    }
  }
}

export async function getAllFiles(): Promise<ActionResult<File[]>> {
  try {
    const isAdmin = await verifyAdmin()
    if (!isAdmin) {
      return {
        success: false,
        error: "غير مصرح لك بالوصول",
      }
    }

    const files = await db.getFiles({})

    return {
      success: true,
      data: files,
    }
  } catch (error) {
    return {
      success: false,
      error: "حدث خطأ",
    }
  }
}

export async function getAllSubjects(): Promise<ActionResult<Subject[]>> {
  try {
    const isAdmin = await verifyAdmin()
    if (!isAdmin) {
      return {
        success: false,
        error: "غير مصرح لك بالوصول",
      }
    }

    const subjects = await db.getSubjects()

    return {
      success: true,
      data: subjects,
    }
  } catch (error) {
    return {
      success: false,
      error: "حدث خطأ",
    }
  }
}

export async function createSubject(data: {
  name: string
  nameAr: string
  code: string
  description: string
  icon: string
}): Promise<ActionResult> {
  try {
    const isAdmin = await verifyAdmin()
    if (!isAdmin) {
      return {
        success: false,
        error: "غير مصرح لك بالوصول",
      }
    }

    // Validation
    if (!data.name || data.name.length < 2 || data.name.length > 100) {
      return {
        success: false,
        error: "اسم المادة يجب أن يكون بين 2 و 100 حرف",
      }
    }

    if (!data.nameAr || data.nameAr.length < 2 || data.nameAr.length > 100) {
      return {
        success: false,
        error: "الاسم العربي يجب أن يكون بين 2 و 100 حرف",
      }
    }

    if (!data.code || data.code.length < 2 || data.code.length > 20) {
      return {
        success: false,
        error: "كود المادة يجب أن يكون بين 2 و 20 حرف",
      }
    }

    if (!data.description || data.description.length > 500) {
      return {
        success: false,
        error: "الوصف يجب أن يكون أقل من 500 حرف",
      }
    }

    if (!data.icon || data.icon.length > 10) {
      return {
        success: false,
        error: "الأيقونة غير صحيحة",
      }
    }

    await db.createSubject(data)

    return {
      success: true,
    }
  } catch (error) {
    return {
      success: false,
      error: "حدث خطأ",
    }
  }
}

export async function updateSubject(
  id: string,
  data: {
    name?: string
    nameAr?: string
    code?: string
    description?: string
    icon?: string
  },
): Promise<ActionResult> {
  try {
    const isAdmin = await verifyAdmin()
    if (!isAdmin) {
      return {
        success: false,
        error: "غير مصرح لك بالوصول",
      }
    }

    // Validation
    if (data.name !== undefined && (data.name.length < 2 || data.name.length > 100)) {
      return {
        success: false,
        error: "اسم المادة يجب أن يكون بين 2 و 100 حرف",
      }
    }

    if (data.nameAr !== undefined && (data.nameAr.length < 2 || data.nameAr.length > 100)) {
      return {
        success: false,
        error: "الاسم العربي يجب أن يكون بين 2 و 100 حرف",
      }
    }

    if (data.code !== undefined && (data.code.length < 2 || data.code.length > 20)) {
      return {
        success: false,
        error: "كود المادة يجب أن يكون بين 2 و 20 حرف",
      }
    }

    if (data.description !== undefined && data.description.length > 500) {
      return {
        success: false,
        error: "الوصف يجب أن يكون أقل من 500 حرف",
      }
    }

    const updatedSubject = await db.updateSubject(id, data)

    if (!updatedSubject) {
      return {
        success: false,
        error: "المادة غير موجودة",
      }
    }

    return {
      success: true,
    }
  } catch (error) {
    return {
      success: false,
      error: "حدث خطأ",
    }
  }
}

export async function deleteSubject(id: string): Promise<ActionResult> {
  try {
    const isAdmin = await verifyAdmin()
    if (!isAdmin) {
      return {
        success: false,
        error: "غير مصرح لك بالوصول",
      }
    }

    const deleted = await db.deleteSubject(id)

    if (!deleted) {
      return {
        success: false,
        error: "المادة غير موجودة",
      }
    }

    return {
      success: true,
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "حدث خطأ",
    }
  }
}
