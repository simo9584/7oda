"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Upload, FileText, Check, AlertCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Subject } from "@/lib/types"
import { toast } from "@/hooks/use-toast"
import { triggerConfetti } from "./confetti-effect"
import { authService } from "@/lib/auth"

interface UploadFormProps {
  subjects: Subject[]
  preselectedSubjectId?: string
}

export function UploadForm({ subjects, preselectedSubjectId }: UploadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [currentUser, setCurrentUser] = useState(authService.getCurrentUser())
  const isStaff = currentUser && (currentUser.role === "admin" || currentUser.role === "super_admin")

  useEffect(() => {
    setCurrentUser(authService.getCurrentUser())
  }, [])

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type === "application/pdf") {
        setSelectedFile(file)
      } else {
        toast({
          title: "نوع ملف غير صحيح",
          description: "يرجى رفع ملف PDF فقط",
          variant: "destructive",
        })
      }
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      if (file.type === "application/pdf") {
        setSelectedFile(file)
      } else {
        toast({
          title: "نوع ملف غير صحيح",
          description: "يرجى رفع ملف PDF فقط",
          variant: "destructive",
        })
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const formData = new FormData(e.currentTarget)

      if (selectedFile) {
        formData.set("file", selectedFile)
      }

      if (isStaff && currentUser) {
        formData.set("uploaderEmail", currentUser.email)
      }

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      const result = await response.json()

      if (result.success) {
        setUploadSuccess(true)
        triggerConfetti()
        toast({
          title: "تم الرفع بنجاح",
          description: result.message,
        })
        setTimeout(() => {
          setUploadSuccess(false)
          setSelectedFile(null)
          ;(e.target as HTMLFormElement).reset()
        }, 3000)
      } else {
        toast({
          title: "فشل الرفع",
          description: result.error,
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Upload error:", error)
      toast({
        title: "خطأ",
        description: "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (uploadSuccess) {
    return (
      <div className="mx-auto max-w-md rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 p-8 text-center shadow-lg dark:from-green-950 dark:to-emerald-950 md:rounded-2xl md:p-12">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white md:mb-6 md:h-20 md:w-20">
          <Check className="h-8 w-8 md:h-10 md:w-10" />
        </div>
        <h2 className="mb-2 text-xl font-bold text-green-900 dark:text-green-100 md:mb-3 md:text-2xl">
          تم الرفع بنجاح!
        </h2>
        <p className="mb-2 text-sm text-green-700 dark:text-green-300 md:text-base">
          شكراً على مساهمتك في إثراء المكتبة
        </p>
        {isStaff ? (
          <p className="text-xs text-green-600 dark:text-green-400 md:text-sm">
            تم رفع الملف وسيكون متاحاً للطلاب بعد المراجعة
          </p>
        ) : (
          <p className="text-xs text-green-600 dark:text-green-400 md:text-sm">
            سيتم مراجعة الملف خلال 3 أيام وإرسال رد على بريدك الإلكتروني
          </p>
        )}
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl space-y-4 rounded-xl border border-border bg-card p-4 shadow-lg md:space-y-6 md:rounded-2xl md:p-8"
    >
      {isStaff && (
        <div className="rounded-lg border border-primary/20 bg-primary/10 p-3 text-center md:p-4">
          <p className="text-xs font-medium text-primary md:text-sm">
            أنت تقوم بالرفع كمشرف - سيتم استخدام بريدك تلقائياً
          </p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="subjectId" className="text-sm md:text-base">
          المادة الدراسية *
        </Label>
        <Select name="subjectId" defaultValue={preselectedSubjectId} required>
          <SelectTrigger className="h-10 text-sm md:h-11 md:text-base">
            <SelectValue placeholder="اختر المادة" />
          </SelectTrigger>
          <SelectContent>
            {subjects.map((subject) => (
              <SelectItem key={subject.id} value={subject.id} className="text-sm md:text-base">
                {subject.icon} {subject.nameAr} - {subject.code}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="fileType" className="text-sm md:text-base">
          نوع الملف *
        </Label>
        <Select name="fileType" required>
          <SelectTrigger className="h-10 text-sm md:h-11 md:text-base">
            <SelectValue placeholder="اختر نوع الملف" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="exam" className="text-sm md:text-base">
              امتحان سابق
            </SelectItem>
            <SelectItem value="summary" className="text-sm md:text-base">
              تلخيص
            </SelectItem>
            <SelectItem value="course" className="text-sm md:text-base">
              ورق كورس
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="title" className="text-sm md:text-base">
          عنوان الملف *
        </Label>
        <Input
          id="title"
          name="title"
          placeholder="مثال: امتحان الميدترم 2024"
          required
          minLength={3}
          maxLength={200}
          className="h-10 text-sm md:h-11 md:text-base"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-sm md:text-base">
          وصف الملف (اختياري)
        </Label>
        <Textarea
          id="description"
          name="description"
          placeholder="أضف وصفاً مختصراً للملف..."
          maxLength={1000}
          rows={3}
          className="resize-none text-sm md:text-base"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-sm md:text-base">الملف (PDF فقط) *</Label>
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative rounded-lg border-2 border-dashed p-6 text-center transition-all md:p-8 ${
            dragActive ? "border-primary bg-primary/5" : "border-border bg-muted/30"
          }`}
        >
          <input
            type="file"
            id="file"
            name="file"
            accept="application/pdf"
            onChange={handleFileChange}
            required
            className="absolute inset-0 cursor-pointer opacity-0"
          />

          {selectedFile ? (
            <div className="flex items-center justify-center gap-2 md:gap-3">
              <FileText className="h-6 w-6 text-primary md:h-8 md:w-8" />
              <div className="text-right">
                <p className="text-sm font-medium text-foreground md:text-base">{selectedFile.name}</p>
                <p className="text-xs text-muted-foreground md:text-sm">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
          ) : (
            <div>
              <Upload className="mx-auto mb-2 h-10 w-10 text-muted-foreground md:mb-3 md:h-12 md:w-12" />
              <p className="mb-1 text-sm font-medium text-foreground md:text-base">اسحب الملف هنا أو انقر للاختيار</p>
              <p className="text-xs text-muted-foreground md:text-sm">ملفات PDF فقط، الحد الأقصى 50 MB</p>
            </div>
          )}
        </div>
      </div>

      {!isStaff && (
        <div className="space-y-2">
          <Label htmlFor="uploaderEmail" className="text-sm md:text-base">
            بريدك الإلكتروني *
          </Label>
          <Input
            id="uploaderEmail"
            name="uploaderEmail"
            type="email"
            placeholder="your.email@university.edu"
            required
            className="h-10 text-sm md:h-11 md:text-base"
            dir="ltr"
          />
          <p className="flex items-start gap-2 text-xs text-muted-foreground md:text-sm">
            <AlertCircle className="mt-0.5 h-3 w-3 shrink-0 md:h-4 md:w-4" />
            <span>سنرسل لك رداً خلال 3 أيام بخصوص حالة الملف (مقبول أو مرفوض)</span>
          </p>
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        size="sm"
        className="w-full gap-2 bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 md:size-lg md:text-base"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin md:h-5 md:w-5" />
            جاري الرفع...
          </>
        ) : (
          <>
            <Upload className="h-4 w-4 md:h-5 md:w-5" />
            رفع الملف
          </>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground md:text-sm">
        بالرفع، أنت توافق على أن المحتوى لا ينتهك أي حقوق ملكية فكرية
      </p>
    </form>
  )
}
