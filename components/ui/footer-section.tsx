"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Moon, Sun, Phone, MapPin, MessageCircle } from "lucide-react"

function Footerdemo() {
  const [isDarkMode, setIsDarkMode] = React.useState(false)

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDarkMode])

  return (
    <footer className="relative border-t bg-background text-foreground transition-colors duration-300">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          
          <div className="text-right">
            <h3 className="mb-4 text-lg font-semibold">روابط سريعة</h3>
            <nav className="space-y-2 text-sm">
              <Link href="/" className="block transition-colors hover:text-primary">
                الرئيسية
              </Link>
              <Link href="/products" className="block transition-colors hover:text-primary">
                كتالوج المنتجات
              </Link>
              <Link href="/privacy" className="block transition-colors hover:text-primary">
                سياسة الخصوصية
              </Link>
              <Link href="/dmca" className="block transition-colors hover:text-primary">
                حقوق الملكية DMCA
              </Link>
            </nav>
          </div>

          <div className="text-right">
            <h3 className="mb-4 text-lg font-semibold">تواصل معنا</h3>
            <address className="space-y-2 text-sm not-italic text-muted-foreground flex flex-col items-start">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0" /> 
                <span>بغداد، العراق</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" /> 
                <span>هاتف:</span>
                <span dir="ltr" className="font-sans font-medium text-slate-800 dark:text-slate-200">+964 783 366 6410</span>
              </p>
            </address>
          </div>

          <div className="relative text-right flex flex-col items-start">
            <h3 className="mb-4 text-lg font-semibold">تابعنا</h3>
            <div className="mb-6 flex gap-4">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href="https://wa.me/9647833666410" target="_blank" rel="noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full">
                        <MessageCircle className="h-4 w-4" />
                        <span className="sr-only">WhatsApp</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>تواصل معنا عبر الواتساب</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href="https://www.instagram.com/dentiq.iq?igsh=MXVwaTd0b3VpaHljeA==" target="_blank" rel="noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full">
                        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                        <span className="sr-only">Instagram</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>تابعنا على إنستغرام</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <div className="flex items-center gap-3">
              <Label htmlFor="dark-mode" className="text-sm font-bold cursor-pointer">
                {isDarkMode ? "الوضع الليلي" : "الوضع النهاري"}
              </Label>
              <div className="flex items-center gap-2 border border-border/60 bg-muted/30 rounded-full px-3 py-1.5 shadow-xs">
                <Sun className={`h-4 w-4 ${!isDarkMode ? 'text-amber-500' : 'text-slate-400'}`} />
                <Switch
                  id="dark-mode"
                  checked={isDarkMode}
                  onCheckedChange={setIsDarkMode}
                />
                <Moon className={`h-4 w-4 ${isDarkMode ? 'text-sky-400' : 'text-slate-400'}`} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center md:flex-row">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1 dir-rtl">
            <span>جميع الحقوق محفوظة</span>
            <span>&copy; {new Date().getFullYear()}</span>
            <span>متجر دينتيك DENTIQ.</span>
          </p>
          <nav className="flex gap-4 text-sm font-semibold">
            <Link href="/privacy" className="transition-colors hover:text-primary">
              سياسة الخصوصية
            </Link>
            <Link href="/dmca" className="transition-colors hover:text-primary">
              حقوق الملكية DMCA
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export { Footerdemo }
