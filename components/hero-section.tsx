"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section className="relative bg-linear-to-br from-primary/10 via-background to-primary/5 py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(34,197,94,0.08),transparent_50%)]" />
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/15 border border-primary/20 text-primary text-sm font-medium mb-8 shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            2,500+ Jobs Posted This Week
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance leading-tight"
          >
            Find Your Dream Job & Build Your{" "}
            <span className="bg-linear-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              Career
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground mb-10 text-pretty leading-relaxed max-w-3xl mx-auto"
          >
            Discover thousands of job opportunities from top companies. Your next career move starts here.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto text-base px-8 py-6 shadow-lg hover:shadow-xl transition-shadow">
              Browse Jobs
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8 py-6 bg-transparent">
              For Employers
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8"
          >
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-sm"
            >
              <span className="text-4xl font-bold bg-linear-to-r from-primary to-primary/70 bg-clip-text text-transparent">50K+</span>
              <span className="text-muted-foreground font-medium">Active Jobs</span>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-sm"
            >
              <span className="text-4xl font-bold bg-linear-to-r from-primary to-primary/70 bg-clip-text text-transparent">10K+</span>
              <span className="text-muted-foreground font-medium">Companies</span>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-sm"
            >
              <span className="text-4xl font-bold bg-linear-to-r from-primary to-primary/70 bg-clip-text text-transparent">100K+</span>
              <span className="text-muted-foreground font-medium">Candidates</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
