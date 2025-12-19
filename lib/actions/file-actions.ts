"use server"

// Server Actions for file operations with strong validation and security

import { db } from "../database"
import { validation, validateUploadData, ValidationError } from "../validation"
import { rateLimiters, getClientIP, sanitizeFileName } from "../security"
import type { File, FileStatus } from "../types"

export interface UploadResult {
  success: boolean
  message: string
  fileId?: string
}

export interface ActionResult<T = any> {
  success: boolean
  data?: T
  error?: string
}

export async function uploadFile(formData: FormData): Promise<UploadResult> {
  try {
    // Rate limiting
    const ip = await getClientIP()
    const rateLimit = rateLimiters.upload.check(ip)

    if (!rateLimit.allowed) {
      return {
        success: false,
        message: "لقد تجاوزت الحد الأقصى للرفع. يرجى المحاولة لاحقاً",
      }
    }

    const uploaderEmail = formData.get("uploaderEmail") as string

    if (!uploaderEmail) {
      return {
        success: false,
        message: "البريد الإلكتروني مطلوب",
      }
    }

    const data = {
      subjectId: formData.get("subjectId") as string,
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      fileType: formData.get("fileType") as string,
      uploaderEmail,
    }

    // Validate all fields
    const validationResult = validateUploadData(data)
    if (!validationResult.valid) {
      return {
        success: false,
        message: validationResult.errors.join(", "),
      }
    }

    // Validate file
    const file = formData.get("file") as File
    const fileValidation = validation.pdfFile(file)
    if (!fileValidation.valid) {
      return {
        success: false,
        message: fileValidation.error!,
      }
    }

    const isStaffEmail = uploaderEmail.includes("admin@zeitouna.edu") || uploaderEmail.includes("moderator")

    // Sanitize inputs
    const sanitizedData = {
      subjectId: data.subjectId,
      title: validation.sanitizeString(data.title),
      description: data.description ? validation.sanitizeString(data.description) : undefined,
      fileType: data.fileType as "exam" | "summary" | "course",
      uploaderEmail: data.uploaderEmail.toLowerCase().trim(),
      fileUrl: `/uploads/${sanitizeFileName(file.name)}`, // In production, upload to Blob storage
      fileSize: file.size,
      status: (isStaffEmail ? "approved" : "pending") as FileStatus,
    }

    // Create file record
    const newFile = await db.createFile(sanitizedData)

    return {
      success: true,
      message: isStaffEmail
        ? "تم رفع الملف بنجاح وإتاحته للطلاب مباشرة!"
        : "تم رفع الملف بنجاح! سيتم مراجعته خلال 3 أيام",
      fileId: newFile.id,
    }
  } catch (error) {
    console.error("[v0] Upload error:", error)
    return {
      success: false,
      message: "حدث خطأ أثناء رفع الملف. يرجى المحاولة مرة أخرى",
    }
  }
}

export async function getFilesBySubject(subjectId: string, fileType?: string): Promise<ActionResult<File[]>> {
  try {
    if (!validation.subjectId(subjectId)) {
      throw new ValidationError("معرف المادة غير صحيح")
    }

    const files = await db.getFiles({
      subjectId,
      fileType,
      status: "approved",
    })

    return {
      success: true,
      data: files,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "حدث خطأ",
    }
  }
}

export async function rateFile(fileId: string, rating: number): Promise<ActionResult> {
  try {
    // Rate limiting
    const ip = await getClientIP()
    const rateLimit = rateLimiters.rating.check(ip)

    if (!rateLimit.allowed) {
      return {
        success: false,
        error: "لقد تجاوزت الحد الأقصى للتقييمات",
      }
    }

    // Validate rating
    if (!validation.rating(rating)) {
      throw new ValidationError("التقييم يجب أن يكون بين 1 و 5")
    }

    await db.addRating(fileId, rating, ip)

    return {
      success: true,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "حدث خطأ",
    }
  }
}

export async function incrementDownload(fileId: string): Promise<ActionResult> {
  try {
    // Rate limiting
    const ip = await getClientIP()
    const rateLimit = rateLimiters.download.check(ip)

    if (!rateLimit.allowed) {
      return {
        success: false,
        error: "لقد تجاوزت الحد الأقصى للتحميل",
      }
    }

    await db.incrementDownloads(fileId)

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

export async function searchFiles(query: string): Promise<ActionResult<File[]>> {
  try {
    if (!query || query.trim().length < 2) {
      return {
        success: false,
        error: "يجب أن يكون البحث على الأقل حرفين",
      }
    }

    const sanitizedQuery = validation.sanitizeString(query)
    const results = await db.searchFiles(sanitizedQuery)

    return {
      success: true,
      data: results,
    }
  } catch (error) {
    return {
      success: false,
      error: "حدث خطأ أثناء البحث",
    }
  }
}
