"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, Phone, Mail, X, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Pricing", href: "#pricing" },
  { name: "About Us", href: "#about" },
  { name: "Contact", href: "#contact" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-[#654321] text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-[#F5F5DC] transition-colors">
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">+91-98765-43210</span>
            </a>
            <a href="mailto:info@adityaplywood.com" className="flex items-center gap-1.5 hover:text-[#F5F5DC] transition-colors">
              <Mail className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">info@adityaplywood.com</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="#" className="hover:text-[#F5F5DC] transition-colors">
              Login
            </Link>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-[#F5F5DC] text-[#F5F5DC] hover:bg-[#F5F5DC] hover:text-[#654321] h-7 text-xs bg-transparent"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`bg-white transition-shadow duration-300 ${scrolled ? "shadow-md" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#8B4513] rounded-lg flex items-center justify-center">
              <Layers className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-[#654321] tracking-tight">ADITYA PLYWOOD</span>
              <p className="text-[10px] text-[#666666] -mt-0.5">Smart Plywood Management System</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[#333333] hover:text-[#8B4513] font-medium transition-colors text-sm"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button className="bg-[#8B4513] hover:bg-[#654321] text-white font-semibold">
              Request Demo
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-[#654321]">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-white">
              <div className="flex flex-col gap-6 mt-8">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[#333333] hover:text-[#8B4513] font-medium text-lg transition-colors"
                    >
                      {link.name}
                    </Link>
                  </SheetClose>
                ))}
                <Button className="bg-[#8B4513] hover:bg-[#654321] text-white font-semibold mt-4">
                  Request Demo
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
