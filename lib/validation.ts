// Validation utilities - Prevent malicious input and ensure data integrity

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ALLOWED_FILE_TYPE = "application/pdf"

export class ValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "ValidationError"
  }
}

export const validation = {
  email: (email: string): boolean => {
    if (!email || typeof email !== "string") return false
    return EMAIL_REGEX.test(email.trim().toLowerCase())
  },

  subjectId: (id: string): boolean => {
    if (!id || typeof id !== "string") return false
    return id.length > 0 && id.length <= 50
  },

  title: (title: string): boolean => {
    if (!title || typeof title !== "string") return false
    const trimmed = title.trim()
    return trimmed.length >= 3 && trimmed.length <= 200
  },

  description: (description?: string): boolean => {
    if (!description) return true // Optional
    if (typeof description !== "string") return false
    return description.trim().length <= 1000
  },

  fileType: (type: string): type is "exam" | "summary" | "course" => {
    return ["exam", "summary", "course"].includes(type)
  },

  rating: (rating: number): boolean => {
    return Number.isInteger(rating) && rating >= 1 && rating <= 5
  },

  pdfFile: (file: File): { valid: boolean; error?: string } => {
    if (!file) {
      return { valid: false, error: "الملف مطلوب" }
    }

    if (file.type !== ALLOWED_FILE_TYPE) {
      return { valid: false, error: "يجب أن يكون الملف بصيغة PDF فقط" }
    }

    if (file.size > MAX_FILE_SIZE) {
      return { valid: false, error: "حجم الملف يجب أن يكون أقل من 10 ميجابايت" }
    }

    return { valid: true }
  },

  sanitizeString: (input: string): string => {
    // Remove potential XSS vectors
    return input
      .trim()
      .replace(/[<>]/g, "")
      .replace(/javascript:/gi, "")
      .replace(/on\w+=/gi, "")
  },
}

export function validateUploadData(data: any): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (!validation.subjectId(data.subjectId)) {
    errors.push("معرف المادة غير صحيح")
  }

  if (!validation.title(data.title)) {
    errors.push("العنوان يجب أن يكون بين 3 و 200 حرف")
  }

  if (!validation.description(data.description)) {
    errors.push("الوصف طويل جداً (الحد الأقصى 1000 حرف)")
  }

  if (!validation.fileType(data.fileType)) {
    errors.push("نوع الملف غير صحيح")
  }

  if (!validation.email(data.uploaderEmail)) {
    errors.push("البريد الإلكتروني غير صحيح")
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

export function validateEmail(email: string): boolean {
  return validation.email(email)
}

export function validateText(text: string, minLength: number, maxLength: number): boolean {
  if (!text || typeof text !== "string") return false
  const trimmed = text.trim()
  return trimmed.length >= minLength && trimmed.length <= maxLength
}

export function sanitizeText(input: string): string {
  return validation.sanitizeString(input)
}
