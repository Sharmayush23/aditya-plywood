import { PlusCircle, QrCode, Smartphone, Truck, TrendingUp } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: PlusCircle,
    title: "Add Plywood to System",
    description: "Admin/Factory staff creates plywood records. System auto-generates unique QR codes for each sheet or batch.",
  },
  {
    number: "02",
    icon: QrCode,
    title: "Print & Attach QR Codes",
    description: "QR codes are printed and pasted on plywood sheets. Each code contains complete tracking information.",
  },
  {
    number: "03",
    icon: Smartphone,
    title: "Scan at Every Checkpoint",
    description: "Staff scans QR at Manufacturing, QC, Warehouse, Dispatch, and more. Location updates in real-time.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Track Through Dealers",
    description: "Assign plywood to dealers on dispatch. Dealers scan when received and when sold to customers.",
  },
  {
    number: "05",
    icon: TrendingUp,
    title: "Get Complete Visibility",
    description: "Admin sees real-time dashboard with all data. Track performance, inventory, and sales from anywhere.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333333] mb-4 text-balance">
            Simple. Fast. Effective.
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Get started in minutes with our straightforward setup process
          </p>
        </div>

        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#8B4513]/20 -translate-x-1/2" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <div key={index} className={`lg:flex items-center gap-8 ${index > 0 ? 'lg:mt-16' : ''}`}>
                {/* Left Content (odd items) */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:order-2 lg:pl-16'}`}>
                  <div className={`bg-[#FAF8F0] rounded-2xl p-8 shadow-md border border-[#8B4513]/10 ${index % 2 === 1 ? 'lg:ml-0' : ''}`}>
                    <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                      <span className="text-4xl font-bold text-[#8B4513]/20">{step.number}</span>
                      <div className={`w-14 h-14 bg-[#8B4513] rounded-xl flex items-center justify-center shadow-lg`}>
                        <step.icon className="h-7 w-7 text-white" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-[#333333] mb-3">{step.title}</h3>
                    <p className="text-[#666666] leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Center Circle */}
                <div className="hidden lg:flex w-12 h-12 bg-[#8B4513] rounded-full items-center justify-center text-white font-bold shadow-lg z-10 shrink-0">
                  {index + 1}
                </div>

                {/* Right Spacer (odd items) */}
                <div className={`hidden lg:block lg:w-1/2 ${index % 2 === 0 ? 'lg:order-2' : ''}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
