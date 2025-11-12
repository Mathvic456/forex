import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "James Richardson",
    title: "Investment Manager",
    content:
      "ForexElite has transformed how I manage my forex investments. The transparency and returns are unmatched.",
    initials: "JR",
  },
  {
    name: "Sarah Chen",
    title: "Financial Advisor",
    content:
      "I've recommended ForexElite to all my clients. The platform is secure, intuitive, and delivers consistent results.",
    initials: "SC",
  },
  {
    name: "Michael Roberts",
    title: "Hedge Fund Manager",
    content:
      "Excellent platform with professional-grade tools. The portfolio management features are exactly what we needed.",
    initials: "MR",
  },
  {
    name: "Emma Thompson",
    title: "Corporate Treasurer",
    content:
      "Managing company investments is now seamless. The real-time analytics and reporting make compliance easy.",
    initials: "ET",
  },
]

export function Testimonials() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">What Our Investors Say</h2>
        <p className="text-center text-muted-foreground mb-12">Join thousands of satisfied investors worldwide</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border hover:border-secondary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar>
                    <AvatarFallback className="bg-secondary text-secondary-foreground">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                <div className="mt-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-secondary">
                      ⭐
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
