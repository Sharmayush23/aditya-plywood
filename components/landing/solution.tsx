import { Smartphone, MapPin, Users, BarChart3, Factory, QrCode, CheckCircle, Truck, Store } from "lucide-react"

const features = [
  {
    icon: Smartphone,
    title: "QR-Based Tracking",
    description: "Every sheet gets a unique QR code",
  },
  {
    icon: MapPin,
    title: "Checkpoint Management",
    description: "Track movement through fixed checkpoints",
  },
  {
    icon: Users,
    title: "Dealer Monitoring",
    description: "Know what dealers have and what they've sold",
  },
  {
    icon: BarChart3,
    title: "Real-time Reports",
    description: "Instant insights and analytics",
  },
]

const journeySteps = [
  { icon: Factory, label: "Factory", color: "bg-[#8B4513]" },
  { icon: QrCode, label: "QR Code", color: "bg-[#8B4513]" },
  { icon: CheckCircle, label: "Checkpoints", color: "bg-[#28A745]" },
  { icon: Truck, label: "Dealer", color: "bg-[#4A90E2]" },
  { icon: Store, label: "Customer", color: "bg-[#28A745]" },
]

export function Solution() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333333] mb-4 text-balance">
            One System. Complete Control.
          </h2>
        </div>

        {/* Journey Infographic */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg mb-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-0">
            {journeySteps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center shadow-lg`}>
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <span className="mt-3 text-sm font-medium text-[#333333]">{step.label}</span>
                </div>
                {index < journeySteps.length - 1 && (
                  <div className="hidden lg:block w-24 h-1 bg-gradient-to-r from-[#8B4513] to-[#28A745] mx-4 rounded-full" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
            >
              <div className="w-14 h-14 bg-[#8B4513]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-7 w-7 text-[#8B4513]" />
              </div>
              <h3 className="text-lg font-bold text-[#333333] mb-2">{feature.title}</h3>
              <p className="text-[#666666] text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
