import { Card } from "@/components/ui/card"
import { Code, Palette, TrendingUp, Megaphone, Users, Wrench, Heart, GraduationCap } from "lucide-react"

const categories = [
  { name: "Technology", icon: Code, count: 12500, color: "text-blue-500 bg-blue-500/10" },
  { name: "Design", icon: Palette, count: 8200, color: "text-purple-500 bg-purple-500/10" },
  { name: "Finance", icon: TrendingUp, count: 6800, color: "text-green-500 bg-green-500/10" },
  { name: "Marketing", icon: Megaphone, count: 9500, color: "text-orange-500 bg-orange-500/10" },
  { name: "Human Resource", icon: Users, count: 4200, color: "text-pink-500 bg-pink-500/10" },
  { name: "Engineering", icon: Wrench, count: 11000, color: "text-cyan-500 bg-cyan-500/10" },
  { name: "Healthcare", icon: Heart, count: 7300, color: "text-red-500 bg-red-500/10" },
  { name: "Education", icon: GraduationCap, count: 5600, color: "text-indigo-500 bg-indigo-500/10" },
]

export function JobCategories() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Browse by Category</h2>
          <p className="text-muted-foreground text-lg">Find the job that fits your career goals</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Card
                key={category.name}
                className="p-6 hover:shadow-lg transition-all cursor-pointer hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count.toLocaleString()} jobs</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
