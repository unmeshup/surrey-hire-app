import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Bookmark, PoundSterling } from "lucide-react"

const jobs = [
  {
    id: 1,
    title: "Senior Product Designer",
    company: "Google Inc.",
    logo: "/google-logo.png",
    location: "London, UK",
    type: "Full-time",
    salary: "£120k - £150k",
    posted: "2 days ago",
    tags: ["Design", "UI/UX", "Figma"],
    featured: true,
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "Microsoft",
    logo: "/microsoft-logo.png",
    location: "Remote",
    type: "Full-time",
    salary: "£100k - £130k",
    posted: "1 day ago",
    tags: ["React", "TypeScript", "Next.js"],
    featured: true,
  },
  {
    id: 3,
    title: "Marketing Manager",
    company: "Apple",
    logo: "/apple-logo-minimalist.png",
    location: "Manchester, UK",
    type: "Full-time",
    salary: "£90k - £120k",
    posted: "3 days ago",
    tags: ["Marketing", "Strategy", "Growth"],
    featured: false,
  },
  {
    id: 4,
    title: "Data Scientist",
    company: "Amazon",
    logo: "/amazon-logo.png",
    location: "Leeds, UK",
    type: "Full-time",
    salary: "£130k - £160k",
    posted: "1 week ago",
    tags: ["Python", "ML", "Analytics"],
    featured: false,
  },
  {
    id: 5,
    title: "UX Researcher",
    company: "Meta",
    logo: "/meta-logo-abstract.png",
    location: "London, UK",
    type: "Contract",
    salary: "£80k - £100k",
    posted: "5 days ago",
    tags: ["Research", "UX", "Testing"],
    featured: false,
  },
  {
    id: 6,
    title: "DevOps Engineer",
    company: "Netflix",
    logo: "/netflix-logo.png",
    location: "Liverpool, Uk",
    type: "Full-time",
    salary: "£140k - £170k",
    posted: "4 days ago",
    tags: ["AWS", "Docker", "Kubernetes"],
    featured: true,
  },
]

export function FeaturedJobs() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Featured Jobs</h2>
            <p className="text-muted-foreground">Explore thousands of job opportunities</p>
          </div>
          <Button variant="outline">View All Jobs</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <Card key={job.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <img src={job.logo || "/placeholder.svg"} alt={job.company} className="w-12 h-12 rounded-lg" />
                <Button variant="ghost" size="icon">
                  <Bookmark className="w-5 h-5" />
                </Button>
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-2 hover:text-primary cursor-pointer">
                {job.title}
              </h3>
              <p className="text-muted-foreground mb-4">{job.company}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {job.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{job.type}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <PoundSterling  className="w-4 h-4" />
                  <span>{job.salary}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-sm text-muted-foreground">{job.posted}</span>
                <Button size="sm">Apply Now</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
