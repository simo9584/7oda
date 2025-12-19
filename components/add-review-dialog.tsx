"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { toast } from "@/hooks/use-toast"

interface AddReviewDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  fileId: string
  onReviewAdded: () => void
}

export function AddReviewDialog({ open, onOpenChange, fileId, onReviewAdded }: AddReviewDialogProps) {
  const [rating, setRating] = useState(5)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [hoveredStar, setHoveredStar] = useState<number | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !content.trim()) {
      toast({
        title: "خطأ",
        description: "الرجاء ملء جميع الحقول",
        variant: "destructive",
      })
      return
    }

    setSubmitting(true)

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileId,
          rating,
          title,
          content,
        }),
      })

      if (!response.ok) throw new Error()

      toast({
        title: "تم بنجاح",
        description: "تمت إضافة مراجعتك بنجاح",
      })

      setTitle("")
      setContent("")
      setRating(5)
      onOpenChange(false)
      onReviewAdded()
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل إضافة المراجعة",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>إضافة مراجعة</DialogTitle>
          <DialogDescription>شارك رأيك حول هذا الملف لمساعدة الآخرين</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Rating */}
          <div className="space-y-2">
            <Label>التقييم</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(null)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Star
                    className={`h-8 w-8 transition-all ${
                      star <= (hoveredStar || rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">عنوان المراجعة</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: ملف ممتاز ومنظم"
              maxLength={100}
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">المراجعة</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="اكتب مراجعتك التفصيلية هنا..."
              rows={5}
              maxLength={1000}
            />
            <p className="text-xs text-muted-foreground text-left">{content.length} / 1000</p>
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              إلغاء
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "جاري الإضافة..." : "إضافة المراجعة"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
