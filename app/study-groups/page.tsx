"use client"

import { useEffect, useState } from "react"
import { Users, Plus, Search, Lock, Globe, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { authService } from "@/lib/auth"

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

interface Subject {
  id: string
  nameAr: string
  icon: string
}

export default function StudyGroupsPage() {
  const [groups, setGroups] = useState<StudyGroup[]>([])
  const [myGroups, setMyGroups] = useState<StudyGroup[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  const [newGroupName, setNewGroupName] = useState("")
  const [newGroupDescription, setNewGroupDescription] = useState("")
  const [newGroupSubject, setNewGroupSubject] = useState("")
  const [newGroupPublic, setNewGroupPublic] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)

  const { toast } = useToast()

  const currentUser = authService.getCurrentUser()
  const isAdmin = authService.isAdmin()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [groupsResponse, subjectsResponse] = await Promise.all([fetch("/api/study-groups"), fetch("/api/subjects")])

      if (groupsResponse.ok) {
        const data = await groupsResponse.json()
        setGroups(data.groups)
      }

      if (subjectsResponse.ok) {
        const data = await subjectsResponse.json()
        setSubjects(data.subjects)
      }

      if (currentUser?.email) {
        const myGroupsResponse = await fetch(`/api/study-groups/my?userId=${currentUser.email}`)
        if (myGroupsResponse.ok) {
          const data = await myGroupsResponse.json()
          setMyGroups(data.groups)
        }
      }
    } catch (error) {
      console.error("Failed to load data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateGroup = async () => {
    if (!currentUser) {
      toast({
        title: "خطأ",
        description: "يرجى تسجيل الدخول أولاً",
        variant: "destructive",
      })
      return
    }

    if (!isAdmin) {
      toast({
        title: "غير مصرح",
        description: "فقط المشرفين والأدمن يمكنهم إنشاء مجموعات دراسية",
        variant: "destructive",
      })
      return
    }

    if (!newGroupName || !newGroupSubject) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch("/api/study-groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newGroupName,
          description: newGroupDescription,
          subjectId: newGroupSubject,
          creatorId: currentUser.email,
          creatorEmail: currentUser.email,
          isPublic: newGroupPublic,
        }),
      })

      if (response.ok) {
        toast({
          title: "تم الإنشاء",
          description: "تم إنشاء المجموعة بنجاح",
        })
        setDialogOpen(false)
        setNewGroupName("")
        setNewGroupDescription("")
        setNewGroupSubject("")
        setNewGroupPublic(true)
        loadData()
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل إنشاء المجموعة",
        variant: "destructive",
      })
    }
  }

  const handleJoinGroup = async (groupId: string) => {
    if (!currentUser) {
      toast({
        title: "خطأ",
        description: "يرجى تسجيل الدخول أولاً",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch(`/api/study-groups/${groupId}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: currentUser.email,
          userEmail: currentUser.email,
        }),
      })

      if (response.ok) {
        toast({
          title: "تم الانضمام",
          description: "تم الانضمام للمجموعة بنجاح",
        })
        loadData()
      } else {
        const data = await response.json()
        toast({
          title: "خطأ",
          description: data.error || "فشل الانضمام للمجموعة",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء الانضمام",
        variant: "destructive",
      })
    }
  }

  const getSubjectName = (subjectId: string) => {
    const subject = subjects.find((s) => s.id === subjectId)
    return subject ? `${subject.icon} ${subject.nameAr}` : "غير معروف"
  }

  const isMyGroup = (groupId: string) => {
    return myGroups.some((g) => g.id === groupId)
  }

  const filteredGroups = groups.filter((group) => group.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const GroupCard = ({ group }: { group: StudyGroup }) => {
    const isMember = isMyGroup(group.id)

    return (
      <Card className="p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-semibold">{group.name}</h3>
              {group.isPublic ? (
                <Globe className="h-4 w-4 text-green-500" />
              ) : (
                <Lock className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
            {group.description && <p className="text-muted-foreground mb-3">{group.description}</p>}
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{getSubjectName(group.subjectId)}</Badge>
              <Badge variant="outline">{group.memberCount} عضو</Badge>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {isMember ? (
            <Button className="w-full" asChild>
              <Link href={`/study-groups/${group.id}`}>فتح المجموعة</Link>
            </Button>
          ) : (
            <Button className="w-full" onClick={() => handleJoinGroup(group.id)}>
              <Users className="h-4 w-4 ml-2" />
              انضم للمجموعة
            </Button>
          )}
        </div>
      </Card>
    )
  }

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
          <Users className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">مجموعات الدراسة</h1>
            <p className="text-muted-foreground">تعاون مع زملائك في الدراسة</p>
          </div>
        </div>

        <div className="flex gap-2">
          {isAdmin && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-5 w-5 ml-2" />
                  إنشاء مجموعة
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>إنشاء مجموعة دراسية جديدة</DialogTitle>
                  <DialogDescription>أنشئ مجموعة للتعاون مع الطلاب في المادة</DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">اسم المجموعة</Label>
                    <Input
                      id="name"
                      value={newGroupName}
                      onChange={(e) => setNewGroupName(e.target.value)}
                      placeholder="مثل: مجموعة دراسة حساب التفاضل"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">الوصف (اختياري)</Label>
                    <Textarea
                      id="description"
                      value={newGroupDescription}
                      onChange={(e) => setNewGroupDescription(e.target.value)}
                      placeholder="وصف مختصر عن المجموعة"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject">المادة</Label>
                    <Select value={newGroupSubject} onValueChange={setNewGroupSubject}>
                      <SelectTrigger id="subject" className="mt-1">
                        <SelectValue placeholder="اختر المادة" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map((subject) => (
                          <SelectItem key={subject.id} value={subject.id}>
                            {subject.icon} {subject.nameAr}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="public">مجموعة عامة</Label>
                    <Switch id="public" checked={newGroupPublic} onCheckedChange={setNewGroupPublic} />
                  </div>

                  <Button className="w-full" onClick={handleCreateGroup}>
                    إنشاء المجموعة
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}

          {isAdmin && (
            <Button variant="outline" asChild>
              <Link href="/admin/study-groups">
                <Settings className="h-5 w-5 ml-2" />
                إدارة
              </Link>
            </Button>
          )}
        </div>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن مجموعة..."
            className="pr-10"
          />
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="all">جميع المجموعات</TabsTrigger>
          <TabsTrigger value="my">مجموعاتي ({myGroups.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredGroups.length === 0 ? (
            <Card className="p-12 text-center">
              <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">لا توجد مجموعات</h3>
              <p className="text-muted-foreground mb-4">
                {isAdmin ? "أنشئ أول مجموعة دراسية" : "لا توجد مجموعات متاحة حالياً"}
              </p>
              {isAdmin && (
                <Button onClick={() => setDialogOpen(true)}>
                  <Plus className="h-5 w-5 ml-2" />
                  إنشاء مجموعة
                </Button>
              )}
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {filteredGroups.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="my" className="space-y-4">
          {myGroups.length === 0 ? (
            <Card className="p-12 text-center">
              <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">لم تنضم لأي مجموعة بعد</h3>
              <p className="text-muted-foreground">انضم لمجموعة موجودة</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {myGroups.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
