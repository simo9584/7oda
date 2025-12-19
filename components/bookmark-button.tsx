"use client"

import { useState, useEffect } from "react"
import { Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

interface BookmarkButtonProps {
  fileId: string
}

export function BookmarkButton({ fileId }: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [folders, setFolders] = useState<string[]>([])
  const [selectedFolder, setSelectedFolder] = useState<string>("none")
  const [newFolder, setNewFolder] = useState("")
  const [open, setOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    checkBookmarkStatus()
    loadFolders()
  }, [fileId])

  const checkBookmarkStatus = async () => {
    const userEmail = localStorage.getItem("userEmail")
    if (!userEmail) return

    try {
      const response = await fetch(`/api/bookmarks/check?userId=${userEmail}&fileId=${fileId}`)
      if (response.ok) {
        const data = await response.json()
        setIsBookmarked(data.isBookmarked)
      }
    } catch (error) {
      console.error("Failed to check bookmark status:", error)
    }
  }

  const loadFolders = async () => {
    const userEmail = localStorage.getItem("userEmail")
    if (!userEmail) return

    try {
      const response = await fetch(`/api/bookmarks/folders?userId=${userEmail}`)
      if (response.ok) {
        const data = await response.json()
        setFolders(data.folders)
      }
    } catch (error) {
      console.error("Failed to load folders:", error)
    }
  }

  const handleAddBookmark = async () => {
    const userEmail = localStorage.getItem("userEmail")
    if (!userEmail) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال بريدك الإلكتروني أولاً",
        variant: "destructive",
      })
      return
    }

    try {
      const folderName = selectedFolder === "new" ? newFolder : selectedFolder || undefined

      const response = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userEmail,
          userEmail,
          fileId,
          folderName,
        }),
      })

      if (response.ok) {
        setIsBookmarked(true)
        setOpen(false)
        toast({
          title: "تمت الإضافة",
          description: "تم إضافة الملف إلى المفضلة",
        })
      } else {
        const data = await response.json()
        toast({
          title: "خطأ",
          description: data.error || "فشل إضافة الملف",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إضافة الملف",
        variant: "destructive",
      })
    }
  }

  const handleRemoveBookmark = async () => {
    const userEmail = localStorage.getItem("userEmail")
    if (!userEmail) return

    try {
      // First get the bookmark ID
      const bookmarksResponse = await fetch(`/api/bookmarks?userId=${userEmail}`)
      if (!bookmarksResponse.ok) return

      const bookmarksData = await bookmarksResponse.json()
      const bookmark = bookmarksData.bookmarks.find((b: any) => b.fileId === fileId)

      if (!bookmark) return

      const response = await fetch(`/api/bookmarks/${bookmark.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: userEmail }),
      })

      if (response.ok) {
        setIsBookmarked(false)
        toast({
          title: "تم الحذف",
          description: "تم إزالة الملف من المفضلة",
        })
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إزالة الملف",
        variant: "destructive",
      })
    }
  }

  if (isBookmarked) {
    return (
      <Button variant="default" className="gap-2" onClick={handleRemoveBookmark}>
        <Bookmark className="h-4 w-4 fill-current" />
        محفوظ
      </Button>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Bookmark className="h-4 w-4" />
          حفظ
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>حفظ في المفضلة</DialogTitle>
          <DialogDescription>اختر مجموعة أو احفظ الملف في الكل</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="folder">المجموعة</Label>
            <Select value={selectedFolder} onValueChange={setSelectedFolder}>
              <SelectTrigger id="folder" className="mt-1">
                <SelectValue placeholder="اختر مجموعة أو اترك فارغاً" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">بدون مجموعة</SelectItem>
                {folders.map((folder) => (
                  <SelectItem key={folder} value={folder}>
                    {folder}
                  </SelectItem>
                ))}
                <SelectItem value="new">+ إنشاء مجموعة جديدة</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {selectedFolder === "new" && (
            <div>
              <Label htmlFor="newFolder">اسم المجموعة الجديدة</Label>
              <Input
                id="newFolder"
                value={newFolder}
                onChange={(e) => setNewFolder(e.target.value)}
                placeholder="مثل: امتحانات نهائية"
                className="mt-1"
              />
            </div>
          )}

          <Button className="w-full" onClick={handleAddBookmark}>
            حفظ
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
