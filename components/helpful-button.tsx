"use client"

import { useState } from "react"
import { ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

interface HelpfulButtonProps {
  fileId: string
  initialCount: number
}

export function HelpfulButton({ fileId, initialCount }: HelpfulButtonProps) {
  const [count, setCount] = useState(initialCount)
  const [voted, setVoted] = useState(false)
  const { toast } = useToast()

  const handleVote = async () => {
    if (voted) return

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
      const response = await fetch("/api/helpful", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileId, userEmail }),
      })

      if (response.ok) {
        setCount(count + 1)
        setVoted(true)
        toast({
          title: "شكراً لتقييمك",
          description: "تم تسجيل تقييمك بنجاح",
        })
      } else {
        const data = await response.json()
        toast({
          title: "تنبيه",
          description: data.error || "فشل التقييم",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء التقييم",
        variant: "destructive",
      })
    }
  }

  return (
    <Button variant={voted ? "default" : "outline"} size="sm" onClick={handleVote} disabled={voted} className="gap-2">
      <ThumbsUp className={`h-4 w-4 ${voted ? "fill-current" : ""}`} />
      مفيد ({count})
    </Button>
  )
}
