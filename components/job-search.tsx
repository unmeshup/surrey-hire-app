"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Briefcase } from "lucide-react"

export function JobSearch() {
  return (
    <section className="py-8 -mt-8 relative z-10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-xl shadow-lg p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input placeholder="Job title, keywords..." className="pl-10 h-12" />
              </div>

              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input placeholder="Location" className="pl-10 h-12" />
              </div>

              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <select className="w-full h-12 pl-10 pr-4 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>All Categories</option>
                  <option>Technology</option>
                  <option>Marketing</option>
                  <option>Design</option>
                  <option>Sales</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  Remote
                </Button>
                <Button variant="outline" size="sm">
                  Full-time
                </Button>
                <Button variant="outline" size="sm">
                  Part-time
                </Button>
                <Button variant="outline" size="sm">
                  Contract
                </Button>
              </div>

              <Button size="lg" className="w-full sm:w-auto">
                <Search className="mr-2 w-4 h-4" />
                Search Jobs
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
