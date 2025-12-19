"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { MessageCircle, Reply, Trash2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"

interface Comment {
  id: string
  fileId: string
  userId: string
  userEmail: string
  userName?: string
  content: string
  parentId?: string
  createdAt: Date
  replies?: Comment[]
}

interface CommentsSectionProps {
  fileId: string
}

export function CommentsSection({ fileId }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [newComment, setNewComment] = useState("")
  const [userName, setUserName] = useState("")
  const [replyTo, setReplyTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    loadComments()
    const savedName = localStorage.getItem("userName")
    if (savedName) setUserName(savedName)
  }, [fileId])

  const loadComments = async () => {
    try {
      const response = await fetch(`/api/comments?fileId=${fileId}`)
      if (response.ok) {
        const data = await response.json()
        // Organize comments into tree structure
        const organized = organizeComments(data.comments)
        setComments(organized)
      }
    } catch (error) {
      console.error("Failed to load comments:", error)
    } finally {
      setLoading(false)
    }
  }

  const organizeComments = (allComments: Comment[]): Comment[] => {
    const commentMap = new Map<string, Comment>()
    const rootComments: Comment[] = []

    // First pass: create map
    allComments.forEach((comment) => {
      commentMap.set(comment.id, { ...comment, replies: [] })
    })

    // Second pass: organize tree
    allComments.forEach((comment) => {
      const commentWithReplies = commentMap.get(comment.id)!
      if (comment.parentId) {
        const parent = commentMap.get(comment.parentId)
        if (parent) {
          parent.replies = parent.replies || []
          parent.replies.push(commentWithReplies)
        }
      } else {
        rootComments.push(commentWithReplies)
      }
    })

    return rootComments
  }

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()

    const userEmail = localStorage.getItem("userEmail")
    if (!userEmail) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال بريدك الإلكتروني أولاً",
        variant: "destructive",
      })
      return
    }

    if (!newComment.trim()) return

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileId,
          userId: userEmail,
          userEmail,
          userName: userName || undefined,
          content: newComment,
        }),
      })

      if (response.ok) {
        toast({
          title: "تم إضافة التعليق",
          description: "تم نشر تعليقك بنجاح",
        })
        setNewComment("")
        if (userName) localStorage.setItem("userName", userName)
        loadComments()
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل إضافة التعليق",
        variant: "destructive",
      })
    }
  }

  const handleSubmitReply = async (parentId: string) => {
    const userEmail = localStorage.getItem("userEmail")
    if (!userEmail) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال بريدك الإلكتروني أولاً",
        variant: "destructive",
      })
      return
    }

    if (!replyContent.trim()) return

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileId,
          userId: userEmail,
          userEmail,
          userName: userName || undefined,
          content: replyContent,
          parentId,
        }),
      })

      if (response.ok) {
        toast({
          title: "تم إضافة الرد",
          description: "تم نشر ردك بنجاح",
        })
        setReplyContent("")
        setReplyTo(null)
        loadComments()
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل إضافة الرد",
        variant: "destructive",
      })
    }
  }

  const handleDeleteComment = async (commentId: string) => {
    const userEmail = localStorage.getItem("userEmail")
    if (!userEmail) return

    try {
      const response = await fetch(`/api/comments/${commentId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: userEmail }),
      })

      if (response.ok) {
        toast({
          title: "تم الحذف",
          description: "تم حذف التعليق بنجاح",
        })
        loadComments()
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل حذف التعليق",
        variant: "destructive",
      })
    }
  }

  const formatDate = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - new Date(date).getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 60) return `منذ ${minutes} دقيقة`
    if (hours < 24) return `منذ ${hours} ساعة`
    if (days < 7) return `منذ ${days} يوم`
    return new Date(date).toLocaleDateString("ar-EG")
  }

  const CommentCard = ({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) => {
    const userEmail = localStorage.getItem("userEmail")
    const isOwner = userEmail === comment.userEmail

    return (
      <div className={isReply ? "mr-8 mt-3" : ""}>
        <Card className={`p-4 ${isReply ? "bg-muted/30" : ""}`}>
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold">
                {(comment.userName || comment.userEmail)[0].toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-sm">{comment.userName || comment.userEmail}</p>
                <p className="text-xs text-muted-foreground">{formatDate(comment.createdAt)}</p>
              </div>
            </div>
            {isOwner && (
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDeleteComment(comment.id)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>

          <p className="text-sm mb-3 leading-relaxed">{comment.content}</p>

          {!isReply && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-xs"
              onClick={() => setReplyTo(replyTo === comment.id ? null : comment.id)}
            >
              <Reply className="h-3 w-3 ml-1" />
              رد
            </Button>
          )}

          {replyTo === comment.id && (
            <div className="mt-3 p-3 bg-muted/50 rounded-lg">
              <Textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="اكتب ردك هنا..."
                className="mb-2 min-h-[80px]"
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={() => handleSubmitReply(comment.id)}>
                  <Send className="h-4 w-4 ml-1" />
                  إرسال الرد
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setReplyTo(null)}>
                  إلغاء
                </Button>
              </div>
            </div>
          )}
        </Card>

        {comment.replies && comment.replies.length > 0 && (
          <div className="space-y-3 mt-3">
            {comment.replies.map((reply) => (
              <CommentCard key={reply.id} comment={reply} isReply />
            ))}
          </div>
        )}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <MessageCircle className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">التعليقات ({comments.length})</h2>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmitComment} className="space-y-4">
          <div>
            <Label htmlFor="userName">الاسم (اختياري)</Label>
            <Input
              id="userName"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="اسمك"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="comment">تعليقك</Label>
            <Textarea
              id="comment"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="شارك برأيك أو تجربتك مع هذا الملف..."
              className="mt-1 min-h-[120px]"
              required
            />
          </div>
          <Button type="submit" className="w-full">
            <Send className="h-4 w-4 ml-2" />
            إضافة تعليق
          </Button>
        </form>
      </Card>

      <Separator />

      {comments.length === 0 ? (
        <Card className="p-12 text-center">
          <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
          <p className="text-muted-foreground">لا توجد تعليقات بعد. كن أول من يعلق!</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </div>
      )}
    </div>
  )
}
