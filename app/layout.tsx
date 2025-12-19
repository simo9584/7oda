import type React from "react"
import type { Metadata } from "next"
import { Inter, DM_Serif_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  title: "الزيتونة - منصتك الأكاديمية لمشاركة المعرفة",
  description:
    "منصة شاملة لمشاركة الامتحانات السابقة، التلخيصات، والمذكرات الجامعية. انضم إلى آلاف الطلاب في بناء مكتبة رقمية تعاونية للتفوق الأكاديمي",
  generator: "v0.app",
  keywords: ["امتحانات", "جامعة", "تلخيصات", "مذكرات", "طلاب", "دراسة"],
  authors: [{ name: "الزيتونة" }],
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${dmSerif.variable}`}>
      <body className={`font-sans antialiased`}>
        <ThemeProvider>
          {children}
          <Toaster />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
