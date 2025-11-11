"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import SectionHeading from "@/components/ui/section-heading"
import { cn } from "@/lib/utils"

export default function Projects() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const projects = [
    {
      title: "Nutrition Analyzer",
      description:
        "Discover complete nutritional information for 70+ Indian foods. Search any food name to find detailed macronutrients including calories, protein, carbs, fat, fiber, and sugar content.",
      date: "2025",
      techStack: ["React", "Nutrition API", "Tailwind CSS"],
      link: "https://nutritionanalyzer121.netlify.app/",
      image: "/nutrition-analyzer.png",
    },
    {
      title: "Project 2",
      description: "Coming soon...",
      date: "TBD",
      techStack: [],
    },
  ]

  return (
    <section id="projects" className="py-20 relative scroll-mt-16">
      <SectionHeading title="Asheel Dev" subtitle="Some of my recent work" />

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className={cn(
              "opacity-0 transform translate-y-8 transition-all duration-700",
              mounted && "opacity-100 translate-y-0",
            )}
            style={{
              transitionDelay: mounted ? `${index * 200}ms` : "0ms",
            }}
          >
            <Link href={project.link || "#"} target={project.link ? "_blank" : "_self"} className="block">
              <div className="bg-gray-900/30 backdrop-blur-sm border border-gray-800/50 rounded-xl p-6 hover:border-teal-500/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(45,212,191,0.15)] h-full cursor-pointer">
                <div className="flex flex-col h-full">
                  <div className="mb-4">
                    <div className="w-full h-48 bg-gray-800/50 rounded-lg border border-gray-700/50 flex items-center justify-center overflow-hidden">
                      {project.image ? (
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          width={400}
                          height={200}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-gray-500">Project Image</span>
                      )}
                    </div>
                  </div>

                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-semibold text-gray-200">{project.title}</h3>
                      <span className="text-sm text-gray-400">{project.date}</span>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

                    {project.techStack.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.techStack.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-gray-800/50 text-teal-400 text-sm rounded-full border border-gray-700/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
