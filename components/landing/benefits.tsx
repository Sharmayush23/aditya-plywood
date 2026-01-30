import { Eye, Shield, Handshake, Brain, Smartphone, Sparkles } from "lucide-react"

const benefits = [
  {
    icon: Eye,
    title: "Complete Transparency",
    description: "Know where every plywood sheet is at any time",
  },
  {
    icon: Shield,
    title: "Prevent Theft & Loss",
    description: "Accountability at every step reduces pilferage",
  },
  {
    icon: Handshake,
    title: "Improve Dealer Relations",
    description: "Clear proof of delivery eliminates disputes",
  },
  {
    icon: Brain,
    title: "Data-Driven Decisions",
    description: "Understand which products and dealers perform best",
  },
  {
    icon: Smartphone,
    title: "No Hardware Required",
    description: "Just QR codes and mobile phones - no GPS devices",
  },
  {
    icon: Sparkles,
    title: "Easy to Use",
    description: "Minimal training required, intuitive interface",
  },
]

export function Benefits() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333333] mb-4 text-balance">
            Why Choose Aditya Plywood System?
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Benefits List */}
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-[#8B4513]/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#8B4513] transition-colors duration-300">
                  <benefit.icon className="h-6 w-6 text-[#8B4513] group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#333333] mb-1">{benefit.title}</h3>
                  <p className="text-[#666666]">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#FAF8F0] to-[#F5F5DC] rounded-2xl p-8 lg:p-12">
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-[#8B4513] rounded-full flex items-center justify-center text-white text-xl font-bold">
                    RS
                  </div>
                  <div>
                    <h4 className="font-bold text-[#333333]">Rajesh Sharma</h4>
                    <p className="text-sm text-[#666666]">Factory Owner, Mumbai</p>
                  </div>
                </div>
                <p className="text-[#333333] italic leading-relaxed">
                  &ldquo;Since implementing Aditya Plywood System, we&apos;ve reduced inventory losses by 40%. The real-time tracking gives us complete peace of mind.&rdquo;
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4 text-center shadow-md">
                  <div className="text-2xl lg:text-3xl font-bold text-[#8B4513]">40%</div>
                  <div className="text-xs text-[#666666]">Loss Reduction</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center shadow-md">
                  <div className="text-2xl lg:text-3xl font-bold text-[#28A745]">50+</div>
                  <div className="text-xs text-[#666666]">Happy Clients</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center shadow-md">
                  <div className="text-2xl lg:text-3xl font-bold text-[#4A90E2]">1M+</div>
                  <div className="text-xs text-[#666666]">Sheets Tracked</div>
                </div>
              </div>
            </div>

            {/* Decorative */}
            <div className="absolute -z-10 -top-4 -right-4 w-full h-full bg-[#8B4513]/10 rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
