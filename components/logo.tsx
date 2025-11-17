"use client"

import { motion } from "framer-motion"

export function Logo({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <rect width="40" height="40" rx="8" className="fill-primary" />
        
        <path
          d="M12 14C12 12.5 13 11 15 11C17 11 18 12 18 13.5C18 15 17 15.5 15.5 16L13.5 16.8C11.5 17.6 10 18.5 10 21C10 23.5 11.5 25 14 25C16.5 25 18 23.5 18 22"
          className="stroke-primary-foreground"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        <path
          d="M22 11V29M22 20H28M28 11V29"
          className="stroke-primary-foreground"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  )
}
