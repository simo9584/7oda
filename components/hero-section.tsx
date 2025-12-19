"use client"

import type React from "react"
import { Search, BookOpen } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary to-background py-16 md:py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center">
          <div className="relative mb-6 inline-flex items-center justify-center">
            <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl" />
            <div className="relative rounded-2xl bg-primary p-5 md:p-6">
              <BookOpen className="h-10 w-10 text-primary-foreground md:h-14 md:w-14" strokeWidth={1.5} />
            </div>
          </div>

          <h1 className="font-heading mb-4 text-balance text-4xl font-normal leading-tight text-foreground md:text-5xl lg:text-6xl">
            مكتبتك الرقمية للتميز الأكاديمي
          </h1>

          <p className="mb-8 text-pretty text-lg text-muted-foreground md:text-xl lg:text-2xl">
            شارك المعرفة، حمّل الامتحانات، ابنِ مستقبلك الأكاديمي
          </p>

          <form onSubmit={handleSearch} className="mx-auto max-w-xl lg:max-w-2xl relative z-20">
            <div
              className={`relative transition-all duration-300 ${isSearchFocused ? "scale-[1.02] -translate-y-1" : ""}`}
            >
              {isSearchFocused && (
                <div
                  className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-primary via-accent to-primary opacity-30"
                  style={{ filter: "blur(12px)" }}
                />
              )}
              <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground md:right-5 z-10" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                placeholder="ابحث عن مادة أو ملف..."
                className="w-full rounded-xl border-2 border-border bg-card/80 backdrop-blur-md py-3 pr-12 pl-6 text-base transition-all focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/30 focus:bg-card md:py-4 md:text-lg relative z-10"
              />
            </div>
          </form>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.02]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>
    </section>
  )
}
