import { Package, AlertTriangle, TrendingDown } from "lucide-react"

const problems = [
  {
    icon: Package,
    title: "Lost Inventory",
    question: "Don't know where your plywood is after dispatch?",
    description: "Plywood goes missing, dealers deny receiving shipments, and you have no proof.",
  },
  {
    icon: AlertTriangle,
    title: "No Accountability",
    question: "Dealers not reporting sales accurately?",
    description: "You don't know which plywood sold when, leading to inventory chaos.",
  },
  {
    icon: TrendingDown,
    title: "No Business Insights",
    question: "Can't track dealer performance or sales trends?",
    description: "No data on which products sell fast, which dealers perform best.",
  },
]

export function Problems() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333333] mb-4 text-balance">
            Are You Facing These Challenges?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-[#8B4513] hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-[#8B4513]/10 rounded-xl flex items-center justify-center mb-6">
                <problem.icon className="h-8 w-8 text-[#8B4513]" />
              </div>
              <h3 className="text-xl font-bold text-[#333333] mb-3">{problem.title}</h3>
              <p className="text-[#8B4513] font-medium mb-3">{problem.question}</p>
              <p className="text-[#666666] leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
