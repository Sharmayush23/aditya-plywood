import Link from "next/link"
import { Layers, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

const quickLinks = [
  { name: "Home", href: "#" },
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "About Us", href: "#about" },
  { name: "Contact", href: "#contact" },
  { name: "Blog", href: "#" },
]

const resources = [
  { name: "Help Center", href: "#" },
  { name: "Documentation", href: "#" },
  { name: "Video Tutorials", href: "#" },
  { name: "API Docs", href: "#" },
  { name: "System Status", href: "#" },
]

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
]

export function Footer() {
  return (
    <footer className="bg-[#654321] text-[#F5F5DC]">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <Link href="#" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#8B4513] rounded-lg flex items-center justify-center">
                <Layers className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-white">ADITYA PLYWOOD</span>
                <p className="text-[10px] text-[#F5F5DC]/70 -mt-0.5">Smart Plywood Management</p>
              </div>
            </Link>
            <p className="text-sm text-[#F5F5DC]/80 leading-relaxed mb-6">
              India&apos;s leading plywood tracking and management system. Track every sheet from factory to customer with our QR-based solution.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-[#8B4513]/50 hover:bg-[#8B4513] rounded-lg flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-[#F5F5DC]/80 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Resources</h3>
            <ul className="space-y-3">
              {resources.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-[#F5F5DC]/80 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                <span className="text-sm text-[#F5F5DC]/80">
                  123 Industrial Area,<br />
                  Mumbai, Maharashtra 400001
                </span>
              </li>
              <li>
                <a href="tel:+919876543210" className="flex items-center gap-3 text-[#F5F5DC]/80 hover:text-white transition-colors">
                  <Phone className="h-5 w-5" />
                  <span className="text-sm">+91-98765-43210</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@adityaplywood.com" className="flex items-center gap-3 text-[#F5F5DC]/80 hover:text-white transition-colors">
                  <Mail className="h-5 w-5" />
                  <span className="text-sm">info@adityaplywood.com</span>
                </a>
              </li>
              <li className="text-sm text-[#F5F5DC]/80">
                <span className="font-medium text-white">Business Hours:</span><br />
                Mon-Sat, 9AM-6PM IST
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#8B4513]/30">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            <p className="text-[#F5F5DC]/70">
              © 2024 Aditya Plywood. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-[#F5F5DC]/70 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-[#F5F5DC]/70 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-[#F5F5DC]/70 hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
            <p className="text-[#F5F5DC]/70">
              Made with ❤️ in India
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
