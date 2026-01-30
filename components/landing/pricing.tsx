import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const plans = [
  {
    name: "Basic",
    price: "₹9,999",
    period: "/month",
    description: "Perfect for small manufacturers",
    features: [
      "Up to 5,000 plywood sheets/month",
      "5 user accounts",
      "Basic checkpoints",
      "QR code generation",
      "Mobile app access",
      "Email support",
    ],
    cta: "Choose Basic",
    popular: false,
  },
  {
    name: "Professional",
    price: "₹19,999",
    period: "/month",
    description: "For growing businesses",
    features: [
      "Up to 20,000 plywood sheets/month",
      "15 user accounts",
      "Custom checkpoints",
      "Advanced analytics",
      "Dealer management",
      "Priority support",
      "WhatsApp alerts",
    ],
    cta: "Choose Professional",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large manufacturers",
    features: [
      "Unlimited plywood sheets",
      "Unlimited users",
      "Full customization",
      "Dedicated account manager",
      "API access",
      "24/7 phone support",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333333] mb-4 text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            Choose the plan that fits your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl p-8 shadow-lg border-2 ${
                plan.popular ? "border-[#8B4513] scale-105" : "border-transparent"
              } transition-all duration-300 hover:shadow-xl`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#8B4513] text-white hover:bg-[#8B4513]">
                  MOST POPULAR
                </Badge>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-[#333333] mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-4xl font-bold text-[#8B4513]">{plan.price}</span>
                  <span className="text-[#666666]">{plan.period}</span>
                </div>
                <p className="text-sm text-[#666666]">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-[#28A745] shrink-0 mt-0.5" />
                    <span className="text-[#333333] text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full h-12 font-semibold ${
                  plan.popular
                    ? "bg-[#8B4513] hover:bg-[#654321] text-white"
                    : "bg-transparent border-2 border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513]/5"
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-[#666666] mt-8">
          All plans include <span className="font-semibold">free 14-day trial</span>. No credit card required.
        </p>
      </div>
    </section>
  )
}
