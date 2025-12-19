"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Plus, Edit, Trash2, Eye, MousePointerClick, BarChart3 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { AddAdDialog } from "@/components/admin/add-ad-dialog"
import { EditAdDialog } from "@/components/admin/edit-ad-dialog"
import { toast } from "@/hooks/use-toast"
import { formatDistanceToNow } from "date-fns"
import { ar } from "date-fns/locale"

interface Advertisement {
  id: string
  title: string
  description?: string
  imageUrl?: string
  linkUrl?: string
  position: "header" | "sidebar" | "footer" | "between-content"
  isActive: boolean
  clicksCount: number
  viewsCount: number
  startDate?: Date
  endDate?: Date
  createdAt: Date
  updatedAt: Date
}

const positionLabels = {
  header: "أعلى الصفحة",
  sidebar: "الشريط الجانبي",
  footer: "أسفل الصفحة",
  "between-content": "بين المحتوى",
}

export default function AdsPage() {
  const [ads, setAds] = useState<Advertisement[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [editingAd, setEditingAd] = useState<Advertisement | null>(null)

  useEffect(() => {
    fetchAds()
  }, [])

  const fetchAds = async () => {
    try {
      const response = await fetch("/api/admin/ads")
      const data = await response.json()
      setAds(data.ads || [])
    } catch (error) {
      console.error("Failed to fetch ads:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleToggleActive = async (adId: string, isActive: boolean) => {
    try {
      const response = await fetch(`/api/admin/ads/${adId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive }),
      })

      if (!response.ok) throw new Error()

      setAds(ads.map((ad) => (ad.id === adId ? { ...ad, isActive } : ad)))

      toast({
        title: isActive ? "تم تفعيل الإعلان" : "تم إيقاف الإعلان",
        description: isActive ? "الإعلان الآن مرئي للمستخدمين" : "الإعلان الآن غير مرئي",
      })
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل تحديث حالة الإعلان",
        variant: "destructive",
      })
    }
  }

  const handleDelete = async (adId: string) => {
    const confirmed = window.confirm("هل أنت متأكد من حذف هذا الإعلان؟")
    if (!confirmed) return

    try {
      const response = await fetch(`/api/admin/ads/${adId}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error()

      setAds(ads.filter((ad) => ad.id !== adId))

      toast({
        title: "تم الحذف",
        description: "تم حذف الإعلان بنجاح",
      })
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل حذف الإعلان",
        variant: "destructive",
      })
    }
  }

  const totalViews = ads.reduce((sum, ad) => sum + ad.viewsCount, 0)
  const totalClicks = ads.reduce((sum, ad) => sum + ad.clicksCount, 0)
  const activeAds = ads.filter((ad) => ad.isActive).length

  if (loading) {
    return (
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center justify-center h-96">
          <div className="text-lg">جاري التحميل...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-7xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">إدارة الإعلانات</h1>
          <p className="text-muted-foreground">إضافة وتحرير الإعلانات في المنصة</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)} size="lg" className="gap-2">
          <Plus className="h-5 w-5" />
          إضافة إعلان
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الإعلانات</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{ads.length}</div>
            <p className="text-xs text-muted-foreground">{activeAds} مفعل</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المشاهدات</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">إجمالي المشاهدات</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">النقرات</CardTitle>
            <MousePointerClick className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalClicks.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">إجمالي النقرات</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">معدل النقر</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">CTR</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>جميع الإعلانات</CardTitle>
        </CardHeader>
        <CardContent>
          {ads.length === 0 ? (
            <div className="text-center py-12">
              <BarChart3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">لا توجد إعلانات حتى الآن</p>
              <p className="text-sm text-muted-foreground mt-2">ابدأ بإضافة إعلان جديد</p>
            </div>
          ) : (
            <div className="space-y-4">
              {ads.map((ad, index) => (
                <motion.div
                  key={ad.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-4 p-4 rounded-lg border border-border bg-muted/50"
                >
                  {ad.imageUrl && (
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={ad.imageUrl || "/placeholder.svg"}
                        alt={ad.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground truncate">{ad.title}</h3>
                      <Badge variant="outline">{positionLabels[ad.position]}</Badge>
                      {ad.isActive ? (
                        <Badge className="bg-green-100 text-green-700 border-green-200">مفعل</Badge>
                      ) : (
                        <Badge variant="secondary">غير مفعل</Badge>
                      )}
                    </div>
                    {ad.description && <p className="text-sm text-muted-foreground line-clamp-1">{ad.description}</p>}
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {ad.viewsCount.toLocaleString()} مشاهدة
                      </span>
                      <span className="flex items-center gap-1">
                        <MousePointerClick className="h-3 w-3" />
                        {ad.clicksCount.toLocaleString()} نقرة
                      </span>
                      <span>
                        {formatDistanceToNow(new Date(ad.createdAt), {
                          addSuffix: true,
                          locale: ar,
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2">
                      <Switch checked={ad.isActive} onCheckedChange={(checked) => handleToggleActive(ad.id, checked)} />
                      <span className="text-sm text-muted-foreground">{ad.isActive ? "مفعل" : "معطل"}</span>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setEditingAd(ad)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(ad.id)}
                      className="text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <AddAdDialog open={showAddDialog} onOpenChange={setShowAddDialog} onAdAdded={fetchAds} />

      {editingAd && (
        <EditAdDialog
          ad={editingAd}
          open={!!editingAd}
          onOpenChange={(open) => !open && setEditingAd(null)}
          onAdUpdated={fetchAds}
        />
      )}
    </div>
  )
}
