"use client"

import { useEffect, useState } from "react"
import { Users, Trash2, Edit, Lock, Globe, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { authService } from "@/lib/auth"
import { useRouter } from "next/navigation"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

interface StudyGroup {
  id: string
  name: string
  description?: string
  subjectId: string
  creatorEmail: string
  memberCount: number
  isPublic: boolean
  createdAt: Date
}

export default function AdminStudyGroupsPage() {
  const [groups, setGroups] = useState<StudyGroup[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [selectedGroup, setSelectedGroup] = useState<StudyGroup | null>(null)

  const [editName, setEditName] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [editPublic, setEditPublic] = useState(true)

  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    if (!authService.isAdmin()) {
      router.push("/")
      return
    }
    loadGroups()
  }, [router])

  const loadGroups = async () => {
    try {
      const response = await fetch("/api/study-groups")
      if (response.ok) {
        const data = await response.json()
        setGroups(data.groups)
      }
    } catch (error) {
      console.error("Failed to load groups:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedGroup) return

    try {
      const response = await fetch(`/api/study-groups/${selectedGroup.id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        toast({
          title: "تم الحذف",
          description: "تم حذف المجموعة بنجاح",
        })
        setDeleteDialogOpen(false)
        setSelectedGroup(null)
        loadGroups()
      } else {
        throw new Error("Failed to delete")
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل حذف المجموعة",
        variant: "destructive",
      })
    }
  }

  const handleEdit = async () => {
    if (!selectedGroup) return

    try {
      const response = await fetch(`/api/study-groups/${selectedGroup.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editName,
          description: editDescription,
          isPublic: editPublic,
        }),
      })

      if (response.ok) {
        toast({
          title: "تم التحديث",
          description: "تم تحديث المجموعة بنجاح",
        })
        setEditDialogOpen(false)
        setSelectedGroup(null)
        loadGroups()
      } else {
        throw new Error("Failed to update")
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل تحديث المجموعة",
        variant: "destructive",
      })
    }
  }

  const openEditDialog = (group: StudyGroup) => {
    setSelectedGroup(group)
    setEditName(group.name)
    setEditDescription(group.description || "")
    setEditPublic(group.isPublic)
    setEditDialogOpen(true)
  }

  const openDeleteDialog = (group: StudyGroup) => {
    setSelectedGroup(group)
    setDeleteDialogOpen(true)
  }

  if (loading) {
    return (
      <div className="container mx-auto p-8">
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
    <div className="container mx-auto p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">إدارة المجموعات الدراسية</h1>
          <p className="text-muted-foreground">عرض وإدارة جميع المجموعات الدراسية</p>
        </div>
        <Button onClick={() => router.push("/study-groups")}>
          <Plus className="h-5 w-5 ml-2" />
          إضافة مجموعة
        </Button>
      </div>

      {groups.length === 0 ? (
        <Card className="p-12 text-center">
          <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-semibold mb-2">لا توجد مجموعات</h3>
          <p className="text-muted-foreground">لم يتم إنشاء أي مجموعات دراسية بعد</p>
        </Card>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>اسم المجموعة</TableHead>
                <TableHead>الوصف</TableHead>
                <TableHead>المنشئ</TableHead>
                <TableHead>الأعضاء</TableHead>
                <TableHead>النوع</TableHead>
                <TableHead>تاريخ الإنشاء</TableHead>
                <TableHead className="text-left">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {groups.map((group) => (
                <TableRow key={group.id}>
                  <TableCell className="font-medium">{group.name}</TableCell>
                  <TableCell className="max-w-xs truncate">{group.description || "-"}</TableCell>
                  <TableCell>{group.creatorEmail}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{group.memberCount}</Badge>
                  </TableCell>
                  <TableCell>
                    {group.isPublic ? (
                      <Badge className="gap-1">
                        <Globe className="h-3 w-3" />
                        عامة
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="gap-1">
                        <Lock className="h-3 w-3" />
                        خاصة
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>{new Date(group.createdAt).toLocaleDateString("ar-EG")}</TableCell>
                  <TableCell className="text-left">
                    <div className="flex gap-2 justify-end">
                      <Button size="sm" variant="outline" onClick={() => openEditDialog(group)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => openDeleteDialog(group)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تعديل المجموعة</DialogTitle>
            <DialogDescription>قم بتعديل بيانات المجموعة الدراسية</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-name">اسم المجموعة</Label>
              <Input id="edit-name" value={editName} onChange={(e) => setEditName(e.target.value)} className="mt-1" />
            </div>

            <div>
              <Label htmlFor="edit-description">الوصف</Label>
              <Textarea
                id="edit-description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="edit-public">مجموعة عامة</Label>
              <Switch id="edit-public" checked={editPublic} onCheckedChange={setEditPublic} />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              إلغاء
            </Button>
            <Button onClick={handleEdit}>حفظ التغييرات</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تأكيد الحذف</DialogTitle>
            <DialogDescription>
              هل أنت متأكد من حذف المجموعة "{selectedGroup?.name}"؟ سيتم حذف جميع الرسائل والملفات المرتبطة بها.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              إلغاء
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              حذف
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
