import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

const companies = [
  {
    name: "Google",
    logo: "/google-logo.png",
    location: "London, UK",
    openPositions: 45,
    featured: true,
  },
  {
    name: "Microsoft",
    logo: "/microsoft-logo.png",
    location: "London, UK",
    openPositions: 38,
    featured: true,
  },
  {
    name: "Apple",
    logo: "/apple-logo-minimalist.png",
    location: "Manchester, UK",
    openPositions: 52,
    featured: false,
  },
  {
    name: "Amazon",
    logo: "/amazon-logo.png",
    location: "Leeds, UK",
    openPositions: 67,
    featured: true,
  },
  {
    name: "Meta",
    logo: "/meta-logo-abstract.png",
    location: "London, UK",
    openPositions: 41,
    featured: false,
  },
  {
    name: "Netflix",
    logo: "/netflix-logo.png",
    location: "Liverpool, UK",
    openPositions: 29,
    featured: false,
  },
];

export function FeaturedCompanies() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Featured Companies
            </h2>
            <p className="text-muted-foreground">Top companies hiring now</p>
          </div>
          <Button variant="outline">View All Companies</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <Card
              key={company.name}
              className="p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={company.logo || "/placeholder.svg"}
                  alt={company.name}
                  className="w-16 h-16 rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {company.name}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{company.location}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-sm text-muted-foreground">
                  {company.openPositions} open positions
                </span>
                <Button variant="ghost" size="sm">
                  View Jobs
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
