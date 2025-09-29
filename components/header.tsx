"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ${isScrolled ? "top-0 left-0 transform-none rounded-none" : "rounded-2xl"}`}
      style={{ backgroundColor: "#2A2A2A", width: isScrolled ? "100%" : "calc(100% - 2rem)", maxWidth: "1200px" }}
    >
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left Navigation */}
          <nav className="flex space-x-8">
            <a href="#" className="text-white hover:text-gray-300 transition-colors font-medium">
              Home
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition-colors font-medium">
              About
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition-colors font-medium">
              Collections
            </a>
          </nav>

          {/* Center Logo */}
          <div className="flex-shrink-0">
            <div className="text-2xl font-bold text-white">
              7<span className="text-red-500">RD</span>
              <span className="text-xs text-white ml-1">®</span>
            </div>
          </div>

          {/* Right Contact Button */}
          <div>
            <Button variant="outline" className="bg-black hover:bg-gray-800 text-white border-gray-600 font-medium">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
