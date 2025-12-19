"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, MessageCircle, Send, CheckCircle } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { submitSupportTicket } from "@/lib/actions/support-actions"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    const formData = new FormData(e.currentTarget)
    const result = await submitSupportTicket(formData)

    setIsSubmitting(false)
    setSubmitStatus({
      success: result.success,
      message: result.success ? result.message! : result.error!,
    })

    if (result.success) {
      ;(e.target as HTMLFormElement).reset()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl"
        >
          <div className="mb-8 text-center md:mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="mb-4 inline-flex items-center justify-center rounded-2xl bg-primary p-4 md:p-5"
            >
              <Mail className="h-8 w-8 text-primary-foreground md:h-10 md:w-10" strokeWidth={1.5} />
            </motion.div>
            <h1 className="font-heading mb-3 text-3xl font-normal text-foreground md:text-4xl lg:text-5xl">
              تواصل معنا
            </h1>
            <p className="text-base text-muted-foreground md:text-lg">
              نحن هنا لمساعدتك. أرسل لنا رسالتك وسنرد عليك في أقرب وقت
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-xl border border-border bg-card p-6 shadow-lg md:p-8"
          >
            {submitStatus && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-6 flex items-start gap-3 rounded-lg p-4 ${
                  submitStatus.success ? "bg-accent/20 text-accent-foreground" : "bg-destructive/20 text-destructive"
                }`}
              >
                {submitStatus.success && <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />}
                {!submitStatus.success && <MessageCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />}
                <p className="text-sm md:text-base">{submitStatus.message}</p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
              <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 md:text-base"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 md:text-base"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-foreground">
                  الموضوع
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  minLength={5}
                  maxLength={200}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 md:text-base"
                  placeholder="ما هو موضوع رسالتك؟"
                />
              </div>

              <div>
                <label htmlFor="priority" className="mb-2 block text-sm font-medium text-foreground">
                  الأولوية
                </label>
                <select
                  id="priority"
                  name="priority"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 md:text-base"
                >
                  <option value="low">منخفضة - استفسار عام</option>
                  <option value="medium" selected>
                    متوسطة - مشكلة تحتاج حل
                  </option>
                  <option value="high">عالية - مشكلة عاجلة</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                  الرسالة
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={20}
                  maxLength={2000}
                  rows={6}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 md:text-base"
                  placeholder="اكتب رسالتك هنا بالتفصيل..."
                />
                <p className="mt-1 text-xs text-muted-foreground">20-2000 حرف</p>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full gap-2 bg-primary text-base text-primary-foreground hover:bg-primary/90 md:text-lg"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    جاري الإرسال...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    إرسال الرسالة
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-10 md:mt-12"
          >
            <h2 className="mb-4 text-center text-xl font-bold text-foreground md:mb-6 md:text-2xl">أسئلة شائعة</h2>
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
              <div className="rounded-lg border border-border bg-card p-4 md:p-5">
                <h3 className="mb-2 font-semibold text-foreground">كيف يمكنني رفع ملف؟</h3>
                <p className="text-sm text-muted-foreground">
                  اضغط على زر "رفع ملف" في الأعلى، املأ البيانات المطلوبة وارفع الملف بصيغة PDF.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 md:p-5">
                <h3 className="mb-2 font-semibold text-foreground">كم يستغرق قبول الملف؟</h3>
                <p className="text-sm text-muted-foreground">عادة ما يتم مراجعة الملفات خلال 1-3 أيام من الرفع.</p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 md:p-5">
                <h3 className="mb-2 font-semibold text-foreground">هل المنصة مجانية؟</h3>
                <p className="text-sm text-muted-foreground">نعم، جميع الخدمات مجانية تماماً لجميع الطلاب.</p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 md:p-5">
                <h3 className="mb-2 font-semibold text-foreground">كيف أعرف حالة ملفي؟</h3>
                <p className="text-sm text-muted-foreground">سنرسل لك بريد إلكتروني عند مراجعة الملف وقبوله أو رفضه.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
