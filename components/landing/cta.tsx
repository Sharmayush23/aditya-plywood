import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-gradient-to-br from-[#8B4513] to-[#654321] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 border-[40px] border-white/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 border-[60px] border-white/20 rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">
          Ready to Transform Your Plywood Business?
        </h2>
        <p className="text-lg lg:text-xl text-[#F5F5DC]/90 mb-10 max-w-2xl mx-auto">
          Join 50+ manufacturers already using Aditya Plywood System to track inventory, improve accountability, and grow their business.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button size="lg" className="bg-white text-[#8B4513] hover:bg-[#F5F5DC] font-semibold h-14 px-10 text-lg">
            Start Free Trial
          </Button>
          <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 font-semibold h-14 px-10 text-lg bg-transparent">
            Schedule Demo
          </Button>
        </div>

        <p className="text-sm text-[#F5F5DC]/70">
          No credit card required • Setup in minutes • Cancel anytime
        </p>
      </div>
    </section>
  )
}
