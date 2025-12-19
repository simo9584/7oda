"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Star, ThumbsUp, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { formatDistanceToNow } from "date-fns"
import { ar } from "date-fns/locale"

interface Review {
  id: string
  fileId: string
  userId: string
  userEmail: string
  userName?: string
  rating: number
  title: string
  content: string
  helpfulCount: number
  createdAt: Date
  updatedAt: Date
}

interface ReviewsListProps {
  fileId: string
}

export function ReviewsList({ fileId }: ReviewsListProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [votedReviews, setVotedReviews] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchReviews()
  }, [fileId])

  const fetchReviews = async () => {
    try {
      const response = await fetch(`/api/reviews?fileId=${fileId}`)
      const data = await response.json()
      setReviews(data.reviews || [])
    } catch (error) {
      console.error("Failed to fetch reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleHelpful = async (reviewId: string) => {
    if (votedReviews.has(reviewId)) return

    try {
      const response = await fetch(`/api/reviews/${reviewId}/helpful`, {
        method: "POST",
      })

      if (response.ok) {
        setVotedReviews(new Set([...votedReviews, reviewId]))
        setReviews(reviews.map((r) => (r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r)))
      }
    } catch (error) {
      console.error("Failed to vote:", error)
    }
  }

  if (loading) {
    return <div className="text-center text-muted-foreground py-8">جاري التحميل...</div>
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <p>لا توجد مراجعات بعد</p>
        <p className="text-sm mt-2">كن أول من يضيف مراجعة لهذا الملف</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {reviews.map((review, index) => (
        <motion.div
          key={review.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="p-4">
            <div className="flex items-start gap-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback>
                  <User className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{review.userName || review.userEmail}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(review.createdAt), {
                          addSuffix: true,
                          locale: ar,
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-1">{review.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{review.content}</p>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleHelpful(review.id)}
                    disabled={votedReviews.has(review.id)}
                    className="gap-2 text-xs"
                  >
                    <ThumbsUp className={`h-4 w-4 ${votedReviews.has(review.id) ? "fill-primary" : ""}`} />
                    مفيد ({review.helpfulCount})
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
