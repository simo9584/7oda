"use client"

import { useEffect, useState } from "react"
import { Search, SlidersHorizontal, Download, Star, TrendingUp, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import Link from "next/link"

interface File {
  id: string
  title: string
  description?: string
  fileType: string
  subjectId: string
  downloadsCount: number
  ratingsAverage: number
  ratingsCount: number
  createdAt: Date
}

interface Subject {
  id: string
  name: string
  nameAr: string
  code: string
  icon: string
}

export default function BrowsePage() {
  const [files, setFiles] = useState<File[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState<string>("all")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("newest")
  const [minRating, setMinRating] = useState<number[]>([0])
  const [minDownloads, setMinDownloads] = useState<number[]>([0])
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [filesResponse, subjectsResponse] = await Promise.all([
        fetch("/api/files?status=approved"),
        fetch("/api/subjects"),
      ])

      if (filesResponse.ok) {
        const filesData = await filesResponse.json()
        setFiles(filesData.files)
      }

      if (subjectsResponse.ok) {
        const subjectsData = await subjectsResponse.json()
        setSubjects(subjectsData.subjects)
      }
    } catch (error) {
      console.error("Failed to load data:", error)
    } finally {
      setLoading(false)
    }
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

  const getSubjectName = (subjectId: string) => {
    const subject = subjects.find((s) => s.id === subjectId)
    return subject?.nameAr || "غير معروف"
  }

  const filteredFiles = files
    .filter((file) => {
      if (searchQuery && !file.title.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }
      if (selectedSubject !== "all" && file.subjectId !== selectedSubject) {
        return false
      }
      if (selectedType !== "all" && file.fileType !== selectedType) {
        return false
      }
      if (file.ratingsAverage < minRating[0]) {
        return false
      }
      if (file.downloadsCount < minDownloads[0]) {
        return false
      }
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case "rating":
          return b.ratingsAverage - a.ratingsAverage
        case "downloads":
          return b.downloadsCount - a.downloadsCount
        default:
          return 0
      }
    })

  const resetFilters = () => {
    setSearchQuery("")
    setSelectedSubject("all")
    setSelectedType("all")
    setSortBy("newest")
    setMinRating([0])
    setMinDownloads([0])
  }

  const FilterSection = () => (
    <div className="space-y-6">
      <div>
        <Label className="text-base font-semibold mb-3 block">المادة</Label>
        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">جميع المواد</SelectItem>
            {subjects.map((subject) => (
              <SelectItem key={subject.id} value={subject.id}>
                {subject.icon} {subject.nameAr}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-base font-semibold mb-3 block">نوع الملف</Label>
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">جميع الأنواع</SelectItem>
            <SelectItem value="exam">امتحانات</SelectItem>
            <SelectItem value="summary">تلخيصات</SelectItem>
            <SelectItem value="course">محاضرات</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div>
        <Label className="text-base font-semibold mb-3 block">الترتيب حسب</Label>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">
              <Clock className="h-4 w-4 inline ml-2" />
              الأحدث
            </SelectItem>
            <SelectItem value="oldest">
              <Clock className="h-4 w-4 inline ml-2" />
              الأقدم
            </SelectItem>
            <SelectItem value="rating">
              <Star className="h-4 w-4 inline ml-2" />
              الأعلى تقييماً
            </SelectItem>
            <SelectItem value="downloads">
              <TrendingUp className="h-4 w-4 inline ml-2" />
              الأكثر تحميلاً
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div>
        <Label className="text-base font-semibold mb-3 block">التقييم الأدنى: {minRating[0]} نجمة</Label>
        <Slider value={minRating} onValueChange={setMinRating} max={5} step={0.5} className="mt-2" />
      </div>

      <div>
        <Label className="text-base font-semibold mb-3 block">عدد التحميلات الأدنى: {minDownloads[0]}</Label>
        <Slider value={minDownloads} onValueChange={setMinDownloads} max={100} step={5} className="mt-2" />
      </div>

      <Button variant="outline" className="w-full bg-transparent" onClick={resetFilters}>
        إعادة تعيين الفلاتر
      </Button>
    </div>
  )

  if (loading) {
    return (
      <div className="container mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="flex min-h-[400px] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-primary"></div>
            <p className="text-muted-foreground">جاري التحميل...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-6 md:py-8 md:px-6">
      <div className="mb-6 md:mb-8">
        <h1 className="mb-2 text-2xl font-bold md:text-3xl">تصفح الملفات</h1>
        <p className="text-sm text-muted-foreground md:text-base">ابحث عن امتحانات، تلخيصات، ومحاضرات</p>
      </div>

      <div className="mb-4 flex gap-2 md:mb-6">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground md:h-5 md:w-5" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن ملفات..."
            className="h-10 pr-10 text-sm md:h-11 md:text-base"
          />
        </div>
        <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="h-10 shrink-0 bg-transparent md:hidden md:h-11">
              <SlidersHorizontal className="h-4 w-4" />
              <span className="mr-2">فلتر</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85vw] max-w-sm">
            <SheetHeader>
              <SheetTitle className="text-right">الفلاتر</SheetTitle>
              <SheetDescription className="text-right">قم بتخصيص نتائج البحث</SheetDescription>
            </SheetHeader>
            <div className="mt-6">
              <FilterSection />
            </div>
            <div className="mt-6">
              <Button onClick={() => setIsFilterOpen(false)} className="w-full">
                تطبيق الفلاتر
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid gap-4 md:grid-cols-4 md:gap-6">
        <div className="hidden md:block">
          <Card className="sticky top-6 p-4 md:p-6">
            <div className="mb-4 flex items-center gap-2 md:mb-6">
              <SlidersHorizontal className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-bold md:text-xl">الفلاتر</h2>
            </div>
            <FilterSection />
          </Card>
        </div>

        <div className="md:col-span-3">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground md:text-base">{filteredFiles.length} ملف</p>
            <Badge variant="secondary" className="text-xs md:text-sm">
              {files.length} إجمالي
            </Badge>
          </div>

          {filteredFiles.length === 0 ? (
            <Card className="p-8 text-center md:p-12">
              <Search className="mx-auto mb-4 h-12 w-12 opacity-50 text-muted-foreground md:h-16 md:w-16" />
              <h3 className="mb-2 text-lg font-semibold md:text-xl">لم يتم العثور على نتائج</h3>
              <p className="mb-4 text-sm text-muted-foreground md:text-base">جرب تغيير معايير البحث أو الفلاتر</p>
              <Button onClick={resetFilters} size="sm" className="md:size-default">
                إعادة تعيين الفلاتر
              </Button>
            </Card>
          ) : (
            <div className="grid gap-3 md:gap-4">
              {filteredFiles.map((file) => (
                <Card key={file.id} className="p-4 transition-shadow hover:shadow-lg md:p-6">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-4">
                    <div className="flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {getFileTypeLabel(file.fileType)}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {getSubjectName(file.subjectId)}
                        </Badge>
                      </div>
                      <h3 className="mb-2 text-base font-semibold md:text-xl">{file.title}</h3>
                      {file.description && (
                        <p className="mb-3 line-clamp-2 text-sm text-muted-foreground md:mb-4 md:text-base">
                          {file.description}
                        </p>
                      )}

                      <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground md:mb-4 md:gap-4 md:text-sm">
                        <div className="flex items-center gap-1">
                          <Download className="h-3 w-3 md:h-4 md:w-4" />
                          {file.downloadsCount} تحميل
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 md:h-4 md:w-4" />
                          {file.ratingsAverage.toFixed(1)} ({file.ratingsCount})
                        </div>
                      </div>

                      <Button asChild size="sm" className="w-full md:w-auto">
                        <Link href={`/files/${file.id}`}>عرض التفاصيل</Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
