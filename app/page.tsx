import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { JobSearch } from "@/components/job-search"
import { FeaturedJobs } from "@/components/featured-jobs"
import { JobCategories } from "@/components/job-categories"
import { FeaturedCompanies } from "@/components/featured-companies"
import { HowItWorks } from "@/components/how-it-works"
import { Footer } from "@/components/footer"
import { ScrollProgress } from "@/components/scroll-progress"
import { AnimatedBackground } from "@/components/animated-background"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <AnimatedBackground />
      <Header />
      <main>
        <HeroSection />
        <JobSearch />
        <FeaturedJobs />
        <JobCategories />
        <FeaturedCompanies />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  )
}
