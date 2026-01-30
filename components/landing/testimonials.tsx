import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "This system transformed how we manage inventory. We can now track every sheet from production to customer. Highly recommended!",
    name: "Rajesh Sharma",
    title: "Owner, Sharma Plywood Industries",
    initials: "RS",
  },
  {
    quote: "Finally, a solution that holds our dealers accountable. We've reduced losses by 30% in just 3 months.",
    name: "Amit Gupta",
    title: "MD, Gupta Enterprises",
    initials: "AG",
  },
  {
    quote: "The analytics dashboard gives us insights we never had before. We now know exactly which products to push.",
    name: "Priya Verma",
    title: "Operations Head, Verma Plywoods",
    initials: "PV",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333333] mb-4 text-balance">
            Trusted by Leading Manufacturers
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#FAF8F0] rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300 border border-[#8B4513]/10"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[#333333] leading-relaxed mb-6 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#8B4513] rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-bold text-[#333333]">{testimonial.name}</div>
                  <div className="text-sm text-[#666666]">{testimonial.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
