"use client"

import { useEffect, useState } from "react"
import { Bell, Check, CheckCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

interface Notification {
  id: string
  type: string
  title: string
  message: string
  link?: string
  read: boolean
  createdAt: Date
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<"all" | "unread">("all")

  useEffect(() => {
    loadNotifications()
  }, [])

  const loadNotifications = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail")
      if (!userEmail) {
        setLoading(false)
        return
      }

      const response = await fetch(`/api/notifications?userId=${userEmail}`)
      if (response.ok) {
        const data = await response.json()
        setNotifications(data.notifications)
      }
    } catch (error) {
      console.error("Failed to load notifications:", error)
    } finally {
      setLoading(false)
    }
  }

  const markAsRead = async (id: string) => {
    try {
      const response = await fetch(`/api/notifications/${id}/read`, {
        method: "POST",
      })

      if (response.ok) {
        setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
      }
    } catch (error) {
      console.error("Failed to mark as read:", error)
    }
  }

  const markAllAsRead = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail")
      if (!userEmail) return

      const response = await fetch("/api/notifications/mark-all-read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: userEmail }),
      })

      if (response.ok) {
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
      }
    } catch (error) {
      console.error("Failed to mark all as read:", error)
    }
  }

  const filteredNotifications = filter === "unread" ? notifications.filter((n) => !n.read) : notifications

  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "file_approved":
        return "✅"
      case "file_rejected":
        return "❌"
      case "new_comment":
        return "💬"
      case "comment_reply":
        return "↩️"
      case "achievement_earned":
        return "🏆"
      case "study_group_invite":
        return "👥"
      case "new_member":
        return "👋"
      default:
        return "🔔"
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

  if (loading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8">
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
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Bell className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">الإشعارات</h1>
            <p className="text-muted-foreground">تابع آخر التحديثات والأخبار</p>
          </div>
        </div>
        {unreadCount > 0 && (
          <Badge variant="destructive" className="text-base px-3 py-1">
            {unreadCount} جديد
          </Badge>
        )}
      </div>

      <div className="flex gap-2 mb-6">
        <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")} className="flex-1">
          الكل ({notifications.length})
        </Button>
        <Button
          variant={filter === "unread" ? "default" : "outline"}
          onClick={() => setFilter("unread")}
          className="flex-1"
        >
          غير المقروءة ({unreadCount})
        </Button>
        {unreadCount > 0 && (
          <Button variant="ghost" size="icon" onClick={markAllAsRead} title="تحديد الكل كمقروء">
            <CheckCheck className="h-5 w-5" />
          </Button>
        )}
      </div>

      {filteredNotifications.length === 0 ? (
        <Card className="p-12 text-center">
          <Bell className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-semibold mb-2">لا توجد إشعارات</h3>
          <p className="text-muted-foreground">
            {filter === "unread" ? "لقد قرأت جميع الإشعارات" : "ستظهر الإشعارات هنا"}
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <Card
              key={notification.id}
              className={`p-4 transition-all hover:shadow-md ${
                !notification.read ? "bg-primary/5 border-primary/20" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className={`font-semibold ${!notification.read ? "text-primary" : ""}`}>
                      {notification.title}
                    </h3>
                    <span className="text-sm text-muted-foreground whitespace-nowrap">
                      {formatDate(notification.createdAt)}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-3">{notification.message}</p>
                  <div className="flex items-center gap-2">
                    {notification.link && (
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <Link href={notification.link} onClick={() => markAsRead(notification.id)}>
                          عرض التفاصيل ←
                        </Link>
                      </Button>
                    )}
                    {!notification.read && (
                      <>
                        <Separator orientation="vertical" className="h-4" />
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto p-0 text-sm"
                          onClick={() => markAsRead(notification.id)}
                        >
                          <Check className="h-4 w-4 ml-1" />
                          تحديد كمقروء
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
