
import { Quote, Star } from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const REVIEWS = [
  {
    id: 1,
    name: "Rahim Uddin",
    role: "Event Organizer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    comment:
      "I rented a generator and sound system for a wedding. Booking was quick and the equipment was in perfect condition.",
  },
  {
    id: 2,
    name: "Sadia Rahman",
    role: "Photographer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    comment:
      "Renting a professional camera for a weekend shoot saved me a lot of money. The owner was friendly and on time.",
  },
  {
    id: 3,
    name: "Tanvir Hossain",
    role: "Contractor",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    rating: 4,
    comment:
      "Found construction machinery for our project within minutes. Flexible weekly rental made budgeting easy.",
  },
  {
    id: 4,
    name: "Nusrat Jahan",
    role: "Startup Founder",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
    comment:
      "We rented laptops for a short-term team. Secure payment and clear terms gave us complete confidence.",
  },
  {
    id: 5,
    name: "Mahmudul Hasan",
    role: "Farmer",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    rating: 4,
    comment:
      "Rented agriculture equipment during harvest season at an affordable price. A stress-free experience.",
  },
]

export default function CustomerReviews() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b0b0b] py-20 sm:py-24">

      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-secondary/20 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">

          <Badge className="mb-5 rounded-full border border-primary/30 bg-primary/20 px-4 py-1.5 text-primary hover:bg-primary/30">
            <Star className="mr-1.5 h-3.5 w-3.5 fill-primary" />
            Customer Testimonials
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Trusted by People.
            <br className="hidden sm:block" />
            <span className="text-secondary">
              Loved by Customers.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-400 sm:text-base">
            Discover what our customers say about their rental
            experience. Real stories, reliable service, and
            smarter ways to rent.
          </p>

          {/* Rating summary */}
          <div className="mt-7 flex items-center justify-center gap-3">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-accent text-accent"
                />
              ))}
            </div>

            <span className="text-sm font-semibold text-white">
              4.8/5
            </span>

            <span className="text-sm text-muted-foreground">
              Customer satisfaction
            </span>
          </div>
        </div>

        {/* Reviews Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="mx-auto mt-14 w-full sm:px-14"
        >
          <CarouselContent className="-ml-5 py-4">

            {REVIEWS.map((review) => (
              <CarouselItem
                key={review.id}
                className="basis-full pl-5 md:basis-1/2 lg:basis-1/3"
              >
                <Card className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.1] bg-white/[0.05] text-white shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:bg-white/[0.08]">

                  {/* Top accent */}
                  <div className="absolute left-0 top-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" />

                  {/* Decorative quote */}
                  <Quote className="absolute right-6 top-6 h-12 w-12 text-primary/20 transition-colors group-hover:text-primary/30" />

                  <CardContent className="flex h-full flex-col p-6 sm:p-7">

                    {/* Rating */}
                    <div className="flex items-center justify-between">

                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? "fill-accent text-accent"
                                : "fill-muted-foreground text-muted-foreground"
                            }`} 
                          />
                        ))}
                      </div>

                      <span className="rounded-full border border-accent/30 bg-accent/20 px-3 py-1 text-xs font-semibold text-accent-foreground">
                        {review.rating}.0 / 5
                      </span>
                    </div>

                    {/* Review */}
                    <p className="mt-7 flex-1 text-sm leading-7 text-neutral-300 sm:text-[15px]">
                      &ldquo;{review.comment}&rdquo;
                    </p>

                    {/* Customer Information */}
                    <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">

                      <Avatar className="h-12 w-12 border-2 border-primary/30 ring-2 ring-primary/20">
                        <AvatarImage
                          src={review.image}
                          alt={review.name}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-primary font-semibold text-primary-foreground">
                          {review.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-semibold text-white">
                          {review.name}
                        </h3>

                        <p className="mt-1 truncate text-xs text-primary/80">
                          {review.role}
                        </p>
                      </div>

                      <div className="rounded-full bg-primary/20 p-2">
                        <Quote className="h-4 w-4 text-primary" />
                      </div>

                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}

          </CarouselContent>

          {/* Navigation */}
          <CarouselPrevious className="left-0 h-10 w-10 border-white/10 bg-white/5 text-white hover:border-primary hover:bg-primary hover:text-white disabled:opacity-30" />

          <CarouselNext className="right-0 h-10 w-10 border-white/10 bg-white/5 text-white hover:border-primary hover:bg-primary hover:text-white disabled:opacity-30" />

        </Carousel>

      </div>
    </section>
  )
}
