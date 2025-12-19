"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Plus, Edit, Trash2, BookOpen } from "lucide-react"
import type { Subject } from "@/lib/types"
import { getAllSubjects, createSubject, updateSubject, deleteSubject } from "@/lib/actions/admin-actions"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

export default function SubjectsManagementPage() {
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    nameAr: "",
    code: "",
    description: "",
    icon: "",
  })

  useEffect(() => {
    loadSubjects()
  }, [])

  async function loadSubjects() {
    setLoading(true)
    const result = await getAllSubjects()
    if (result.success && result.data) {
      setSubjects(result.data)
    }
    setLoading(false)
  }

  function openCreateDialog() {
    setEditingSubject(null)
    setFormData({
      name: "",
      nameAr: "",
      code: "",
      description: "",
      icon: "📚",
    })
    setDialogOpen(true)
  }

  function openEditDialog(subject: Subject) {
    setEditingSubject(subject)
    setFormData({
      name: subject.name,
      nameAr: subject.nameAr,
      code: subject.code,
      description: subject.description,
      icon: subject.icon,
    })
    setDialogOpen(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)

    const result = editingSubject ? await updateSubject(editingSubject.id, formData) : await createSubject(formData)

    if (result.success) {
      toast({
        title: editingSubject ? "تم التحديث" : "تم الإضافة",
        description: editingSubject ? "تم تحديث المادة بنجاح" : "تم إضافة المادة بنجاح",
      })
      setDialogOpen(false)
      loadSubjects()
    } else {
      toast({
        variant: "destructive",
        title: "خطأ",
        description: result.error || "حدث خطأ",
      })
    }

    setSubmitting(false)
  }

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذه المادة؟")) return

    const result = await deleteSubject(id)

    if (result.success) {
      toast({
        title: "تم الحذف",
        description: "تم حذف المادة بنجاح",
      })
      loadSubjects()
    } else {
      toast({
        variant: "destructive",
        title: "خطأ",
        description: result.error || "حدث خطأ",
      })
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="text-muted-foreground">جاري التحميل...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">إدارة المواد</h1>
          <p className="text-muted-foreground">إضافة وتعديل وحذف المواد الدراسية</p>
        </div>
        <Button onClick={openCreateDialog} className="gap-2">
          <Plus className="h-4 w-4" />
          إضافة مادة جديدة
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject, index) => (
          <motion.div
            key={subject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
              <div className="absolute right-0 top-0 h-1 w-full bg-gradient-to-l from-primary to-accent"></div>

              <div className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 text-2xl">
                      {subject.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">{subject.nameAr}</h3>
                      <p className="text-sm text-muted-foreground">{subject.code}</p>
                    </div>
                  </div>
                </div>

                <p className="mb-4 text-sm text-muted-foreground line-clamp-2">{subject.description}</p>

                <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="h-4 w-4" />
                  <span>{subject.filesCount} ملف</span>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => openEditDialog(subject)}
                  >
                    <Edit className="ml-2 h-4 w-4" />
                    تعديل
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                    onClick={() => handleDelete(subject.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingSubject ? "تعديل المادة" : "إضافة مادة جديدة"}</DialogTitle>
            <DialogDescription>
              {editingSubject ? "قم بتعديل بيانات المادة" : "أدخل بيانات المادة الجديدة"}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nameAr">الاسم بالعربية *</Label>
              <Input
                id="nameAr"
                value={formData.nameAr}
                onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                placeholder="مثال: حساب التفاضل والتكامل"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">الاسم بالإنجليزية *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Example: Calculus I"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="code">كود المادة *</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="مثال: MATH101"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="icon">الأيقونة *</Label>
              <Input
                id="icon"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                placeholder="مثال: 📐"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">الوصف *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="وصف مختصر للمادة"
                rows={3}
                required
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                إلغاء
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? "جاري الحفظ..." : editingSubject ? "تحديث" : "إضافة"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
