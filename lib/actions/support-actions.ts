"use server"

import { db } from "@/lib/database"
import { validateEmail, validateText, sanitizeText } from "@/lib/validation"
import { checkRateLimit } from "@/lib/security"
import type { TicketPriority } from "@/lib/types"

export async function submitSupportTicket(formData: FormData) {
  try {
    // Rate limiting - 3 tickets per hour per IP
    const rateLimitKey = "support_ticket"
    const rateLimitCheck = await checkRateLimit(rateLimitKey, 3, 3600000)

    if (!rateLimitCheck.allowed) {
      return {
        success: false,
        error: `لقد تجاوزت الحد المسموح. حاول مرة أخرى بعد ${Math.ceil(rateLimitCheck.timeUntilReset / 60000)} دقيقة`,
      }
    }

    // Extract and validate data
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const subject = formData.get("subject") as string
    const message = formData.get("message") as string
    const priority = (formData.get("priority") as TicketPriority) || "medium"

    // Validation
    if (!validateText(name, 2, 100)) {
      return { success: false, error: "الاسم يجب أن يكون بين 2 و 100 حرف" }
    }

    if (!validateEmail(email)) {
      return { success: false, error: "البريد الإلكتروني غير صالح" }
    }

    if (!validateText(subject, 5, 200)) {
      return { success: false, error: "الموضوع يجب أن يكون بين 5 و 200 حرف" }
    }

    if (!validateText(message, 20, 2000)) {
      return { success: false, error: "الرسالة يجب أن تكون بين 20 و 2000 حرف" }
    }

    // Sanitize inputs
    const sanitizedData = {
      name: sanitizeText(name),
      email: email.toLowerCase().trim(),
      subject: sanitizeText(subject),
      message: sanitizeText(message),
      priority,
    }

    // Create ticket
    const ticket = await db.createTicket(sanitizedData)

    // In production, send email notification to admin
    console.log(`[v0] New support ticket created: ${ticket.id}`)

    return {
      success: true,
      message: "تم إرسال رسالتك بنجاح. سنرد عليك في أقرب وقت ممكن.",
      ticketId: ticket.id,
    }
  } catch (error) {
    console.error("[v0] Support ticket error:", error)
    return {
      success: false,
      error: "حدث خطأ أثناء إرسال الرسالة. حاول مرة أخرى.",
    }
  }
}
