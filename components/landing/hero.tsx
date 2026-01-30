"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Play, QrCode, Smartphone, BarChart3, Truck } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-br from-[#FAF8F0] via-white to-[#F5F5DC]">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%238B4513' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <Badge className="bg-[#8B4513]/10 text-[#8B4513] border-[#8B4513]/20 hover:bg-[#8B4513]/10 mb-6 text-sm py-1.5 px-4">
              India&apos;s #1 Plywood Tracking System
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#333333] leading-tight mb-6 text-balance">
              Track Every Sheet of Plywood{" "}
              <span className="text-[#8B4513]">From Factory to Customer</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-[#666666] mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              End-to-end plywood management with QR-based tracking. Know exactly where your inventory is, in real-time.
            </p>

            {/* Benefits */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <div className="flex items-center gap-2 text-[#333333]">
                <CheckCircle2 className="h-5 w-5 text-[#28A745]" />
                <span>Real-time checkpoint tracking</span>
              </div>
              <div className="flex items-center gap-2 text-[#333333]">
                <CheckCircle2 className="h-5 w-5 text-[#28A745]" />
                <span>Dealer accountability</span>
              </div>
              <div className="flex items-center gap-2 text-[#333333]">
                <CheckCircle2 className="h-5 w-5 text-[#28A745]" />
                <span>Complete visibility</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button size="lg" className="bg-[#8B4513] hover:bg-[#654321] text-white font-semibold h-14 px-8 text-lg">
                Get Started Free
              </Button>
              <Button size="lg" variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513]/5 font-semibold h-14 px-8 text-lg bg-transparent">
                <Play className="h-5 w-5 mr-2 fill-current" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Badge */}
            <p className="text-sm text-[#666666]">
              Trusted by <span className="font-semibold text-[#8B4513]">50+ plywood manufacturers</span> across India
            </p>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-[#8B4513]/10">
              {/* Dashboard Preview */}
              <div className="bg-gradient-to-br from-[#FAF8F0] to-white rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-[#333333]">Live Tracking Dashboard</h3>
                    <p className="text-sm text-[#666666]">Real-time plywood status</p>
                  </div>
                  <div className="w-12 h-12 bg-[#8B4513] rounded-xl flex items-center justify-center">
                    <QrCode className="h-7 w-7 text-white" />
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-[#8B4513]/10">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-[#28A745]/10 rounded-lg flex items-center justify-center">
                        <BarChart3 className="h-4 w-4 text-[#28A745]" />
                      </div>
                      <span className="text-xs text-[#666666]">Tracked</span>
                    </div>
                    <p className="text-2xl font-bold text-[#333333]">12,458</p>
                    <p className="text-xs text-[#28A745]">+23% this month</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-[#8B4513]/10">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-[#4A90E2]/10 rounded-lg flex items-center justify-center">
                        <Truck className="h-4 w-4 text-[#4A90E2]" />
                      </div>
                      <span className="text-xs text-[#666666]">In Transit</span>
                    </div>
                    <p className="text-2xl font-bold text-[#333333]">847</p>
                    <p className="text-xs text-[#4A90E2]">15 dealers</p>
                  </div>
                </div>

                {/* Journey Progress */}
                <div className="bg-white rounded-lg p-4 shadow-sm border border-[#8B4513]/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-[#333333]">Batch #PLY-2024-0847</span>
                    <Badge className="bg-[#28A745]/10 text-[#28A745] border-0 text-xs">In Transit</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-[#F5F5DC] rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-[#8B4513] rounded-full" />
                    </div>
                    <span className="text-xs text-[#666666]">75%</span>
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-[#666666]">
                    <span>Factory</span>
                    <span>QC</span>
                    <span>Warehouse</span>
                    <span>Dealer</span>
                  </div>
                </div>
              </div>

              {/* Floating Phone Mockup */}
              <div className="absolute -bottom-4 -right-4 w-32 bg-white rounded-2xl shadow-xl p-3 border border-[#8B4513]/10">
                <div className="bg-[#FAF8F0] rounded-xl p-3 text-center">
                  <Smartphone className="h-8 w-8 text-[#8B4513] mx-auto mb-2" />
                  <p className="text-[10px] font-medium text-[#333333]">Scan QR</p>
                  <p className="text-[8px] text-[#666666]">to track</p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 -top-8 -left-8 w-32 h-32 bg-[#8B4513]/5 rounded-full blur-2xl" />
            <div className="absolute -z-10 -bottom-8 -right-8 w-40 h-40 bg-[#4A90E2]/5 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
