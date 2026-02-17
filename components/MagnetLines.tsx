"use client"
import React, { useEffect, useRef } from "react"

interface MagnetLinesProps {
  lines?: number
  className?: string
}

const MagnetLines: React.FC<MagnetLinesProps> = ({ lines = 6, className }) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left
      const centerX = rect.width / 2
      const moveX = (x - centerX) / 25

      container.querySelectorAll(".magnet-line").forEach((line) => {
        (line as HTMLElement).style.transform = `translateX(${moveX}px)`
      })
    }

    container.addEventListener("mousemove", handleMouseMove)
    return () => container.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div ref={containerRef} className={`relative flex flex-col gap-2 p-6 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="magnet-line h-[2px] bg-gray-400 transition-transform duration-200"
        />
      ))}
    </div>
  )
}

export default MagnetLines
