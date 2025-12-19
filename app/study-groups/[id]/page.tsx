"use client"

import { useEffect, useState, use } from "react"
import { Users, MessageSquare, Send, Share2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface GroupMessage {
  id: string
  userId: string
  userEmail: string
  userName?: string
  content: string
  createdAt: Date
}

interface GroupMember {
  id: string
  userId: string
  userEmail: string
  userName?: string
  role: "admin" | "member"
  joinedAt: Date
}

interface GroupFile {
  id: string
  fileId: string
  sharedBy: string
  sharedAt: Date
  file?: {
    id: string
    title: string
    fileType: string
  }
}

export default function StudyGroupDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [group, setGroup] = useState<any>(null)
  const [members, setMembers] = useState<GroupMember[]>([])
  const [messages, setMessages] = useState<GroupMessage[]>([])
  const [sharedFiles, setSharedFiles] = useState<GroupFile[]>([])
  const [loading, setLoading] = useState(true)

  const [newMessage, setNewMessage] = useState("")
  const [userName, setUserName] = useState("")

  const { toast } = useToast()

  useEffect(() => {
    loadGroupData()
    const savedName = localStorage.getItem("userName")
    if (savedName) setUserName(savedName)

    // Poll messages every 5 seconds
    const interval = setInterval(loadMessages, 5000)
    return () => clearInterval(interval)
  }, [resolvedParams.id])

  const loadGroupData = async () => {
    try {
      const [groupResponse, membersResponse, messagesResponse, filesResponse] = await Promise.all([
        fetch(`/api/study-groups/${resolvedParams.id}`),
        fetch(`/api/study-groups/${resolvedParams.id}/members`),
        fetch(`/api/study-groups/${resolvedParams.id}/messages`),
        fetch(`/api/study-groups/${resolvedParams.id}/files`),
      ])

      if (groupResponse.ok) {
        const data = await groupResponse.json()
        setGroup(data.group)
      }

      if (membersResponse.ok) {
        const data = await membersResponse.json()
        setMembers(data.members)
      }

      if (messagesResponse.ok) {
        const data = await messagesResponse.json()
        setMessages(data.messages)
      }

      if (filesResponse.ok) {
        const data = await filesResponse.json()
        setSharedFiles(data.files)
      }
    } catch (error) {
      console.error("Failed to load group data:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadMessages = async () => {
    try {
      const response = await fetch(`/api/study-groups/${resolvedParams.id}/messages`)
      if (response.ok) {
        const data = await response.json()
        setMessages(data.messages)
      }
    } catch (error) {
      console.error("Failed to load messages:", error)
    }
  }

  const handleSendMessage = async () => {
    const userEmail = localStorage.getItem("userEmail")
    if (!userEmail) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال بريدك الإلكتروني أولاً",
        variant: "destructive",
      })
      return
    }

    if (!newMessage.trim()) return

    try {
      const response = await fetch(`/api/study-groups/${resolvedParams.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userEmail,
          userEmail,
          userName: userName || undefined,
          content: newMessage,
        }),
      })

      if (response.ok) {
        setNewMessage("")
        if (userName) localStorage.setItem("userName", userName)
        loadMessages()
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل إرسال الرسالة",
        variant: "destructive",
      })
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleTimeString("ar-EG", {
      hour: "2-digit",
      minute: "2-digit",
    })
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

  if (!group) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <Card className="p-12 text-center">
          <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-semibold mb-2">المجموعة غير موجودة</h3>
          <Button asChild>
            <Link href="/study-groups">
              <ArrowRight className="h-4 w-4 ml-2" />
              العودة للمجموعات
            </Link>
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/study-groups">
            <ArrowRight className="h-4 w-4 ml-2" />
            العودة للمجموعات
          </Link>
        </Button>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{group.name}</h1>
              {group.description && <p className="text-muted-foreground mb-4">{group.description}</p>}
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{members.length} عضو</Badge>
              </div>
            </div>
            <Button variant="outline">
              <Share2 className="h-4 w-4 ml-2" />
              مشاركة
            </Button>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="chat" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="chat">الدردشة</TabsTrigger>
          <TabsTrigger value="files">الملفات ({sharedFiles.length})</TabsTrigger>
          <TabsTrigger value="members">الأعضاء ({members.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="chat">
          <Card className="p-6">
            <div className="space-y-4 mb-6 max-h-[500px] overflow-y-auto">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-muted-foreground">لا توجد رسائل بعد. ابدأ المحادثة!</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div key={message.id} className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>{(message.userName || message.userEmail)[0].toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm">{message.userName || message.userEmail}</span>
                        <span className="text-xs text-muted-foreground">{formatDate(message.createdAt)}</span>
                      </div>
                      <p className="text-sm bg-muted p-3 rounded-lg">{message.content}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <Separator className="mb-4" />

            <div className="space-y-3">
              {!localStorage.getItem("userName") && (
                <Input value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="اسمك (اختياري)" />
              )}
              <div className="flex gap-2">
                <Textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="اكتب رسالتك هنا..."
                  className="min-h-[80px] flex-1"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                />
                <Button onClick={handleSendMessage} className="self-end">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="files">
          {sharedFiles.length === 0 ? (
            <Card className="p-12 text-center">
              <Share2 className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">لا توجد ملفات مشتركة</h3>
              <p className="text-muted-foreground">شارك ملفات مفيدة مع أعضاء المجموعة</p>
            </Card>
          ) : (
            <div className="grid gap-4">
              {sharedFiles.map((sharedFile) => (
                <Card key={sharedFile.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold mb-1">{sharedFile.file?.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Badge variant="outline">{getFileTypeLabel(sharedFile.file?.fileType || "")}</Badge>
                        <span>شارك بواسطة {sharedFile.sharedBy}</span>
                      </div>
                    </div>
                    <Button asChild>
                      <Link href={`/files/${sharedFile.fileId}`}>عرض</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="members">
          <div className="grid md:grid-cols-2 gap-4">
            {members.map((member) => (
              <Card key={member.id} className="p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="text-lg">
                      {(member.userName || member.userEmail)[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">{member.userName || member.userEmail}</p>
                    <p className="text-sm text-muted-foreground">{member.role === "admin" ? "مسؤول" : "عضو"}</p>
                  </div>
                  {member.role === "admin" && <Badge>مسؤول</Badge>}
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
