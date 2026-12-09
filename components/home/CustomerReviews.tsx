
import { Quote, Star } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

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
];

export default function CustomerReviews() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#F0EDFF] via-[#E5E0FF] to-[#D8D0FF] py-20 sm:py-24">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#6653F3]/15 blur-[120px]" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#F70063]/10 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#6653F3 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">

          <Badge className="mb-5 rounded-full border border-[#6653F3]/20 bg-white/70 px-4 py-1.5 text-[#6653F3] shadow-sm backdrop-blur-md hover:bg-white">
            <Star className="mr-1.5 h-3.5 w-3.5 fill-[#D78E10] text-[#D78E10]" />
            Customer Testimonials
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Trusted by People.
            <br className="hidden sm:block" />
            <span className="text-[#6653F3]">
              Loved by Customers.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Discover what our customers say about their rental
            experience. Real stories, reliable service, and
            smarter ways to rent.
          </p>

          {/* Rating Summary */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">

            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#D78E10] text-[#D78E10]"
                />
              ))}
            </div>

            <span className="text-sm font-bold text-slate-900">
              4.8/5
            </span>

            <span className="text-sm text-slate-500">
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
                <Card className="group relative h-full overflow-hidden rounded-2xl border border-white/80 bg-white/75 text-slate-800 shadow-lg shadow-[#6653F3]/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#6653F3]/30 hover:shadow-xl hover:shadow-[#6653F3]/10">

                  {/* Top Accent */}
                  <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-[#F70063] to-[#6653F3] transition-all duration-500 group-hover:w-full" />

                  {/* Decorative Quote */}
                  <Quote className="absolute right-6 top-6 h-12 w-12 text-[#6653F3]/10 transition-colors group-hover:text-[#6653F3]/20" />

                  <CardContent className="flex h-full flex-col p-6 sm:p-7">

                    {/* Rating */}
                    <div className="flex items-center justify-between gap-2">

                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? "fill-[#D78E10] text-[#D78E10]"
                                : "fill-slate-200 text-slate-200"
                            }`}
                          />
                        ))}
                      </div>

                      <span className="rounded-full border border-[#D78E10]/20 bg-[#D78E10]/10 px-3 py-1 text-xs font-semibold text-[#9A6200]">
                        {review.rating}.0 / 5
                      </span>
                    </div>

                    {/* Review */}
                    <p className="mt-7 flex-1 text-sm leading-7 text-slate-600 sm:text-[15px]">
                      &ldquo;{review.comment}&rdquo;
                    </p>

                    {/* Customer Information */}
                    <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-5">

                      <Avatar className="h-12 w-12 border-2 border-white shadow-md ring-2 ring-[#6653F3]/20">
                        <AvatarImage
                          src={review.image}
                          alt={review.name}
                          className="object-cover"
                        />

                        <AvatarFallback className="bg-[#6653F3]/10 font-semibold text-[#6653F3]">
                          {review.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-semibold text-slate-900">
                          {review.name}
                        </h3>

                        <p className="mt-1 truncate text-xs font-medium text-[#6653F3]">
                          {review.role}
                        </p>
                      </div>

                      <div className="rounded-full bg-[#F70063]/10 p-2">
                        <Quote className="h-4 w-4 text-[#F70063]" />
                      </div>

                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}

          </CarouselContent>

          {/* Navigation */}
          <CarouselPrevious className="left-0 h-10 w-10 border-[#6653F3]/20 bg-white text-[#6653F3] shadow-md hover:border-[#6653F3] hover:bg-[#6653F3] hover:text-white disabled:opacity-30" />

          <CarouselNext className="right-0 h-10 w-10 border-[#6653F3]/20 bg-white text-[#6653F3] shadow-md hover:border-[#6653F3] hover:bg-[#6653F3] hover:text-white disabled:opacity-30" />

        </Carousel>
      </div>
    </section>
  );
}
