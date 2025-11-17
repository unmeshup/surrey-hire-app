"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Bell } from 'lucide-react'
import { ThemeToggle } from "@/components/theme-toggle"
import { Logo } from "@/components/logo"
import { motion, useScroll } from "framer-motion"
import { useState, useEffect } from "react"

export function Header() {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50)
    })
    return () => unsubscribe()
  }, [scrollY])

  return (
    <motion.header
      className={`border-b border-border sticky top-0 z-50 backdrop-blur-md transition-all duration-300 ${
        isScrolled ? "shadow-lg" : ""
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <Logo className="w-10 h-10" />
              </motion.div>
              {/* </CHANGE> */}
              <motion.span
                className="text-xl font-bold text-foreground bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                SurreyHire
              </motion.span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              {[
                { href: "/", label: "Home" },
                { href: "/jobs", label: "Find Jobs" },
                { href: "/employers", label: "Employers" },
                { href: "/candidates", label: "Candidates" },
                { href: "/pricing", label: "Pricing" },
              ].map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group"
                  >
                    {item.label}
                    <motion.span
                      className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"
                      whileHover={{ width: "100%" }}
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="icon" className="relative">
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
                >
                  <Bell className="w-5 h-5" />
                </motion.div>
                <motion.span
                  className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" className="hidden sm:inline-flex bg-transparent">
                Sign In
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: "0 8px 16px rgba(34, 197, 94, 0.2)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="shadow-md">Post A Job</Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
