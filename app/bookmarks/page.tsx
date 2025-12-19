"use client"

import { useEffect, useState } from "react"
import { Bookmark, FolderOpen, Trash2, FolderPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface BookmarkedFile {
  id: string
  fileId: string
  folderName?: string
  createdAt: Date
  file: {
    id: string
    title: string
    description?: string
    fileType: string
    subjectId: string
  }
}

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<BookmarkedFile[]>([])
  const [folders, setFolders] = useState<string[]>([])
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [newFolderName, setNewFolderName] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    loadBookmarks()
    loadFolders()
  }, [selectedFolder])

  const loadBookmarks = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail")
      if (!userEmail) {
        setLoading(false)
        return
      }

      const url = selectedFolder
        ? `/api/bookmarks?userId=${userEmail}&folder=${encodeURIComponent(selectedFolder)}`
        : `/api/bookmarks?userId=${userEmail}`

      const response = await fetch(url)
      if (response.ok) {
        const data = await response.json()
        setBookmarks(data.bookmarks)
      }
    } catch (error) {
      console.error("Failed to load bookmarks:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadFolders = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail")
      if (!userEmail) return

      const response = await fetch(`/api/bookmarks/folders?userId=${userEmail}`)
      if (response.ok) {
        const data = await response.json()
        setFolders(data.folders)
      }
    } catch (error) {
      console.error("Failed to load folders:", error)
    }
  }

  const handleDeleteBookmark = async (bookmarkId: string) => {
    const userEmail = localStorage.getItem("userEmail")
    if (!userEmail) return

    try {
      const response = await fetch(`/api/bookmarks/${bookmarkId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: userEmail }),
      })

      if (response.ok) {
        toast({
          title: "تم الحذف",
          description: "تم حذف الملف من المفضلة",
        })
        loadBookmarks()
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل حذف الملف من المفضلة",
        variant: "destructive",
      })
    }
  }

  const getFileTypeLabel = (type: string) => {
    switch (type) {
      case "exam":
        return "امتحان"
      case "summary":
        return "تلخيص"
      case "course":
        return "محاضرة"
      default:
        return type
    }
  }

  const filteredBookmarks = selectedFolder
    ? bookmarks.filter((b) => b.folderName === selectedFolder)
    : bookmarks.filter((b) => !b.folderName)

  if (loading) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">جاري التحميل...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Bookmark className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">المفضلة</h1>
            <p className="text-muted-foreground">الملفات المحفوظة للرجوع إليها لاحقاً</p>
          </div>
        </div>
        <Badge variant="secondary" className="text-base px-3 py-1">
          {bookmarks.length} ملف
        </Badge>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <Card className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">المجموعات</h3>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <FolderPlus className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>إضافة مجموعة جديدة</DialogTitle>
                    <DialogDescription>قم بإنشاء مجموعة لتنظيم ملفاتك المفضلة</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="folderName">اسم المجموعة</Label>
                      <Input
                        id="folderName"
                        value={newFolderName}
                        onChange={(e) => setNewFolderName(e.target.value)}
                        placeholder="مثل: امتحانات نهائية"
                        className="mt-1"
                      />
                    </div>
                    <Button className="w-full">إضافة</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-1">
              <Button
                variant={selectedFolder === null ? "secondary" : "ghost"}
                className="w-full justify-start"
                onClick={() => setSelectedFolder(null)}
              >
                <FolderOpen className="h-4 w-4 ml-2" />
                الكل ({bookmarks.filter((b) => !b.folderName).length})
              </Button>

              {folders.map((folder) => (
                <Button
                  key={folder}
                  variant={selectedFolder === folder ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setSelectedFolder(folder)}
                >
                  <FolderOpen className="h-4 w-4 ml-2" />
                  {folder} ({bookmarks.filter((b) => b.folderName === folder).length})
                </Button>
              ))}
            </div>
          </Card>
        </div>

        <div className="md:col-span-3">
          {filteredBookmarks.length === 0 ? (
            <Card className="p-12 text-center">
              <Bookmark className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">لا توجد ملفات محفوظة</h3>
              <p className="text-muted-foreground mb-4">
                {selectedFolder ? `لا توجد ملفات في مجموعة "${selectedFolder}"` : "ابدأ بإضافة ملفات إلى المفضلة"}
              </p>
              <Button asChild>
                <Link href="/browse">تصفح الملفات</Link>
              </Button>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredBookmarks.map((bookmark) => (
                <Card key={bookmark.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{getFileTypeLabel(bookmark.file.fileType)}</Badge>
                        {bookmark.folderName && <Badge variant="secondary">{bookmark.folderName}</Badge>}
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{bookmark.file.title}</h3>
                      {bookmark.file.description && (
                        <p className="text-muted-foreground mb-4">{bookmark.file.description}</p>
                      )}
                      <div className="flex items-center gap-3">
                        <Button asChild>
                          <Link href={`/files/${bookmark.fileId}`}>عرض التفاصيل</Link>
                        </Button>
                        <Button variant="outline" asChild>
                          <Link href={`/browse?subject=${bookmark.file.subjectId}`}>المادة</Link>
                        </Button>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                      onClick={() => handleDeleteBookmark(bookmark.id)}
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
