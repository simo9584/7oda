"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/hooks/use-toast"

interface Advertisement {
  id: string
  title: string
  description?: string
  imageUrl?: string
  linkUrl?: string
  position: string
  isActive: boolean
}

interface EditAdDialogProps {
  ad: Advertisement
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdUpdated: () => void
}

export function EditAdDialog({ ad, open, onOpenChange, onAdUpdated }: EditAdDialogProps) {
  const [title, setTitle] = useState(ad.title)
  const [description, setDescription] = useState(ad.description || "")
  const [imageUrl, setImageUrl] = useState(ad.imageUrl || "")
  const [linkUrl, setLinkUrl] = useState(ad.linkUrl || "")
  const [position, setPosition] = useState(ad.position)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setTitle(ad.title)
    setDescription(ad.description || "")
    setImageUrl(ad.imageUrl || "")
    setLinkUrl(ad.linkUrl || "")
    setPosition(ad.position)
  }, [ad])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setSubmitting(true)

    try {
      const response = await fetch(`/api/admin/ads/${ad.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          imageUrl,
          linkUrl,
          position,
        }),
      })

      if (!response.ok) throw new Error()

      toast({
        title: "تم بنجاح",
        description: "تم تحديث الإعلان بنجاح",
      })

      onOpenChange(false)
      onAdUpdated()
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل تحديث الإعلان",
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
          <DialogTitle>تحرير الإعلان</DialogTitle>
          <DialogDescription>تحديث معلومات الإعلان</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">عنوان الإعلان</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">الوصف</Label>
            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">رابط الصورة</Label>
            <Input id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} type="url" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkUrl">رابط الإعلان</Label>
            <Input id="linkUrl" value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} type="url" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="position">موقع الإعلان</Label>
            <Select value={position} onValueChange={setPosition}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="header">أعلى الصفحة</SelectItem>
                <SelectItem value="sidebar">الشريط الجانبي</SelectItem>
                <SelectItem value="footer">أسفل الصفحة</SelectItem>
                <SelectItem value="between-content">بين المحتوى</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              إلغاء
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "جاري التحديث..." : "تحديث"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
