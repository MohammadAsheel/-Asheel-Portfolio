"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import Image from "next/image"

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative pt-16" id="hero">
      {/* Animated background glow */}
      <div
        className={cn(
          "absolute w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[120px] opacity-0 transition-opacity duration-1000",
          mounted && "opacity-30",
        )}
      ></div>

      <div
        className={cn(
          "text-center space-y-6 max-w-4xl px-4 opacity-0 transform translate-y-8 transition-all duration-1000",
          mounted && "opacity-100 translate-y-0",
        )}
      >
        <div className="flex justify-center mb-4">
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-teal-400/30 shadow-lg shadow-teal-500/20">
            <Image
              src="/profile.jpg"
              alt="Mohammad Asheel"
              width={192}
              height={192}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-200 drop-shadow-[0_0_15px_rgba(45,212,191,0.5)]">
            Mohammad Asheel
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 font-light">Software Engineer · Cyber Security</p>
        <p className="text-lg text-gray-500">Karnataka, Mangalore based in India</p>
        <div className="pt-4 flex flex-wrap gap-4 justify-center items-center">
          <Link
            href="#projects"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-400 text-gray-900 font-medium px-6 py-3 rounded-full hover:shadow-[0_0_15px_rgba(45,212,191,0.5)] transition-all duration-300"
          >
            View Asheel Dev
          </Link>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Link href="#about" aria-label="Scroll to About section">
          {/* ArrowDown icon removed */}
        </Link>
      </div>
    </section>
  )
}
