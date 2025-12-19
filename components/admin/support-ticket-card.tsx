"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Clock, CheckCircle, XCircle, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { SupportTicket } from "@/lib/types"
import { formatDistanceToNow } from "date-fns"
import { ar } from "date-fns/locale"

interface SupportTicketCardProps {
  ticket: SupportTicket
}

export function SupportTicketCard({ ticket }: SupportTicketCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const priorityColors = {
    low: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    medium: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
    high: "bg-red-500/10 text-red-600 dark:text-red-400",
  }

  const statusIcons = {
    open: Clock,
    "in-progress": MessageSquare,
    resolved: CheckCircle,
    closed: XCircle,
  }

  const StatusIcon = statusIcons[ticket.status]

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-lg border border-border bg-card transition-all hover:shadow-md"
    >
      <div className="p-4 md:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusIcon className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-foreground">{ticket.subject}</h3>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${priorityColors[ticket.priority]}`}>
                {ticket.priority === "high" ? "عاجل" : ticket.priority === "medium" ? "متوسط" : "عادي"}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground md:text-sm">
              <span className="flex items-center gap-1">
                <Mail className="h-3 w-3" />
                {ticket.email}
              </span>
              <span>{ticket.name}</span>
              <span>
                {formatDistanceToNow(ticket.createdAt, {
                  addSuffix: true,
                  locale: ar,
                })}
              </span>
            </div>
          </div>
        </div>

        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 space-y-3 border-t border-border pt-4"
          >
            <div>
              <p className="mb-1 text-xs font-medium text-muted-foreground">الرسالة:</p>
              <p className="whitespace-pre-wrap text-sm text-foreground">{ticket.message}</p>
            </div>

            {ticket.response && (
              <div className="rounded-lg bg-accent/10 p-3">
                <p className="mb-1 text-xs font-medium text-accent-foreground">الرد:</p>
                <p className="text-sm text-accent-foreground">{ticket.response}</p>
              </div>
            )}

            {ticket.status !== "closed" && ticket.status !== "resolved" && (
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="default" className="text-xs md:text-sm">
                  الرد على الرسالة
                </Button>
                <Button size="sm" variant="outline" className="text-xs md:text-sm bg-transparent">
                  تم الحل
                </Button>
                <Button size="sm" variant="ghost" className="text-xs text-destructive md:text-sm">
                  إغلاق
                </Button>
              </div>
            )}
          </motion.div>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-3 w-full text-xs md:text-sm"
        >
          {isExpanded ? "إخفاء التفاصيل" : "عرض التفاصيل"}
        </Button>
      </div>
    </motion.div>
  )
}
