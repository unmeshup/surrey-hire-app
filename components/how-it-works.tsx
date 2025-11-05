import { Card } from "@/components/ui/card"
import { UserPlus, Search, FileText, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up and build your professional profile in minutes",
    step: "01",
  },
  {
    icon: Search,
    title: "Search Jobs",
    description: "Browse thousands of job listings from top companies",
    step: "02",
  },
  {
    icon: FileText,
    title: "Apply",
    description: "Submit your application with just a few clicks",
    step: "03",
  },
  {
    icon: CheckCircle,
    title: "Get Hired",
    description: "Connect with employers and land your dream job",
    step: "04",
  },
]

export function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get started with SurreyHire in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Card key={step.title} className="p-6 relative">
                <div className="absolute -top-4 left-6 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                  {step.step}
                </div>
                <div className="mt-6">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
