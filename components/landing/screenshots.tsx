import { Monitor, Tablet, Smartphone } from "lucide-react"

export function Screenshots() {
  return (
    <section className="py-20 lg:py-28 bg-[#654321]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance">
            See It In Action
          </h2>
          <p className="text-lg text-[#F5F5DC]/80 max-w-2xl mx-auto">
            Beautiful, intuitive interfaces designed for everyday use
          </p>
        </div>

        {/* Device Mockups */}
        <div className="relative flex justify-center items-end gap-4 lg:gap-8 mb-12">
          {/* Tablet */}
          <div className="hidden md:block w-48 lg:w-64 -mb-4 transform -rotate-6">
            <div className="bg-[#333333] rounded-2xl p-2 shadow-2xl">
              <div className="bg-white rounded-xl overflow-hidden aspect-[3/4]">
                <div className="bg-[#8B4513] h-8 flex items-center px-3">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-white/30" />
                    <div className="w-2 h-2 rounded-full bg-white/30" />
                    <div className="w-2 h-2 rounded-full bg-white/30" />
                  </div>
                </div>
                <div className="p-3 bg-[#FAF8F0]">
                  <div className="text-xs font-bold text-[#333333] mb-2">Dealer Management</div>
                  <div className="space-y-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex items-center gap-2 bg-white p-2 rounded-lg">
                        <div className="w-6 h-6 bg-[#8B4513]/10 rounded-full" />
                        <div className="flex-1">
                          <div className="h-2 bg-[#333333]/20 rounded w-16" />
                          <div className="h-1.5 bg-[#666666]/10 rounded w-12 mt-1" />
                        </div>
                        <div className="h-4 w-10 bg-[#28A745]/20 rounded text-[6px] flex items-center justify-center text-[#28A745]">Active</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Monitor */}
          <div className="w-full max-w-lg lg:max-w-2xl z-10">
            <div className="bg-[#333333] rounded-t-2xl p-2 shadow-2xl">
              <div className="bg-white rounded-t-xl overflow-hidden">
                <div className="bg-[#8B4513] h-8 flex items-center justify-between px-4">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <div className="text-white text-xs font-medium">Admin Dashboard</div>
                  <div className="w-16" />
                </div>
                <div className="p-4 lg:p-6 bg-[#FAF8F0] aspect-video">
                  <div className="grid grid-cols-4 gap-3 lg:gap-4 mb-4">
                    {[
                      { label: "Total Sheets", value: "45,672", color: "text-[#8B4513]" },
                      { label: "In Transit", value: "1,234", color: "text-[#4A90E2]" },
                      { label: "Delivered", value: "42,108", color: "text-[#28A745]" },
                      { label: "Dealers", value: "56", color: "text-[#654321]" },
                    ].map((stat, i) => (
                      <div key={i} className="bg-white p-2 lg:p-3 rounded-lg shadow-sm">
                        <div className="text-[8px] lg:text-xs text-[#666666]">{stat.label}</div>
                        <div className={`text-sm lg:text-lg font-bold ${stat.color}`}>{stat.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3 lg:gap-4">
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                      <div className="text-xs font-medium text-[#333333] mb-2">Recent Activity</div>
                      <div className="space-y-1.5">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="h-2 bg-[#8B4513]/10 rounded" />
                        ))}
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                      <div className="text-xs font-medium text-[#333333] mb-2">Sales Trend</div>
                      <div className="flex items-end gap-1 h-12">
                        {[40, 65, 55, 80, 70, 90, 85].map((h, i) => (
                          <div key={i} className="flex-1 bg-[#8B4513]" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#222222] h-4 rounded-b-lg" />
            <div className="bg-[#333333] h-2 w-32 mx-auto rounded-b-lg" />
          </div>

          {/* Mobile Phone */}
          <div className="hidden sm:block w-24 lg:w-32 -mb-2 transform rotate-6">
            <div className="bg-[#333333] rounded-3xl p-1.5 shadow-2xl">
              <div className="bg-white rounded-2xl overflow-hidden aspect-[9/19]">
                <div className="bg-[#8B4513] h-6 flex items-center justify-center">
                  <div className="w-12 h-1.5 bg-white/30 rounded-full" />
                </div>
                <div className="p-2 bg-[#FAF8F0]">
                  <div className="text-[8px] font-bold text-[#333333] mb-2">Scan QR</div>
                  <div className="bg-white p-3 rounded-lg mb-2 aspect-square flex items-center justify-center">
                    <div className="w-12 h-12 border-2 border-[#8B4513] rounded-lg flex items-center justify-center">
                      <div className="w-6 h-6 bg-[#8B4513]/20 rounded" />
                    </div>
                  </div>
                  <div className="bg-[#8B4513] text-white text-[6px] py-1.5 rounded text-center font-medium">
                    Scan Now
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Icons */}
        <div className="flex items-center justify-center gap-8 text-[#F5F5DC]/60">
          <div className="flex items-center gap-2">
            <Monitor className="h-5 w-5" />
            <span className="text-sm">Desktop</span>
          </div>
          <div className="flex items-center gap-2">
            <Tablet className="h-5 w-5" />
            <span className="text-sm">Tablet</span>
          </div>
          <div className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            <span className="text-sm">Mobile</span>
          </div>
        </div>
      </div>
    </section>
  )
}
