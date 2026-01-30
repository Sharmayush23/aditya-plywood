import { QrCode, MapPin, UserCog, Store, BarChart3, Bell, ArrowRight } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: QrCode,
    title: "QR Code Generation",
    description: "Auto-generate unique QR for each plywood sheet. Bulk generation for large orders. Downloadable in multiple formats.",
  },
  {
    icon: MapPin,
    title: "Checkpoint Tracking",
    description: "Define custom checkpoints (Manufacturing, QC, Warehouse, etc.). Real-time status updates. Complete movement history.",
  },
  {
    icon: UserCog,
    title: "Multi-Role Access",
    description: "Different access levels: Admin, Factory, Dealer. Role-based permissions. Secure account management.",
  },
  {
    icon: Store,
    title: "Dealer Management",
    description: "Track dealer inventory in real-time. Monitor sales performance. Dealer-wise analytics and reporting.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Category-wise sales reports. Dealer performance metrics. Inventory aging analysis and trends.",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Get notified of stuck inventory. Alert on missing shipments. Performance warnings and insights.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-gradient-to-br from-[#FAF8F0] via-[#F5F5DC]/30 to-[#FAF8F0]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333333] mb-4 text-balance">
            Everything You Need to Manage Plywood
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Comprehensive features designed specifically for the plywood industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-[#8B4513]/5 group"
            >
              <div className="w-14 h-14 bg-[#8B4513]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#8B4513] transition-colors duration-300">
                <feature.icon className="h-7 w-7 text-[#8B4513] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-[#333333] mb-3">{feature.title}</h3>
              <p className="text-[#666666] leading-relaxed mb-4">{feature.description}</p>
              <Link 
                href="#" 
                className="inline-flex items-center text-[#8B4513] font-medium hover:text-[#654321] transition-colors"
              >
                Learn More
                <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
