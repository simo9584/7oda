"use client"

import { motion } from "framer-motion"
import { MessageCircle, Send, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "@/hooks/use-toast"

interface SocialShareButtonsProps {
  url: string
  title: string
  description: string
}

export function SocialShareButtons({ url, title, description }: SocialShareButtonsProps) {
  const shareText = `${title}\n\n${description}`

  const shareToWhatsApp = () => {
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText + "\n" + url)}`
    window.open(whatsappUrl, "_blank")
  }

  const shareToTelegram = () => {
    const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareText)}`
    window.open(telegramUrl, "_blank")
  }

  const shareToTwitter = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`
    window.open(twitterUrl, "_blank")
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      toast({
        title: "تم النسخ",
        description: "تم نسخ الرابط إلى الحافظة",
      })
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل نسخ الرابط",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-3">
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          onClick={shareToWhatsApp}
          variant="outline"
          className="w-full gap-2 bg-[#25D366] text-white hover:bg-[#20BA5A] border-0"
        >
          <MessageCircle className="h-5 w-5" />
          مشاركة عبر واتساب
        </Button>
      </motion.div>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          onClick={shareToTelegram}
          variant="outline"
          className="w-full gap-2 bg-[#0088cc] text-white hover:bg-[#0077b3] border-0"
        >
          <Send className="h-5 w-5" />
          مشاركة عبر تيليجرام
        </Button>
      </motion.div>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          onClick={shareToTwitter}
          variant="outline"
          className="w-full gap-2 bg-[#1DA1F2] text-white hover:bg-[#1a8cd8] border-0"
        >
          <Share2 className="h-5 w-5" />
          مشاركة عبر تويتر
        </Button>
      </motion.div>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button onClick={copyLink} variant="outline" className="w-full gap-2 bg-transparent">
          <Share2 className="h-5 w-5" />
          نسخ الرابط
        </Button>
      </motion.div>
    </div>
  )
}
