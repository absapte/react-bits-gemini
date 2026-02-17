"use client"
import React from "react"

interface BlurTextProps {
  text: string
  active?: boolean
  className?: string
}

const BlurText: React.FC<BlurTextProps> = ({ text, active = false, className }) => {
  return (
    <span
      className={`transition-all duration-500 cursor-pointer
        ${active ? "blur-0" : "blur-sm hover:blur-0"}
        ${className}
      `}
    >
      {text}
    </span>
  )
}

export default BlurText
