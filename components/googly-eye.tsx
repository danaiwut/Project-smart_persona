"use client"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

interface GooglyEyeProps {
  size?: number
  pupilSize?: number
}

export function GooglyEye({ size = 40, pupilSize = 15 }: GooglyEyeProps) {
  const eyeRef = useRef<HTMLDivElement>(null)
  const [pupilPos, setPupilPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!eyeRef.current) return
      const rect = eyeRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const mouseX = e.clientX
      const mouseY = e.clientY

      const angle = Math.atan2(mouseY - centerY, mouseX - centerX)
      // Allow the pupil to move almost to the edge, minus a small padding
      const maxDistance = (size - pupilSize) / 2 - 2

      // Calculate distance relative to screen size so it scales naturally
      const dist = Math.hypot(mouseX - centerX, mouseY - centerY)
      // Normalize distance so it peaks at around 400px away from the eye
      const normalizedDist = Math.min(dist / 400, 1)
      const currentDistance = maxDistance * normalizedDist

      setPupilPos({
        x: Math.cos(angle) * currentDistance,
        y: Math.sin(angle) * currentDistance,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    // Initial call to set position if mouse is already on screen
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [size, pupilSize])

  return (
    <div
      ref={eyeRef}
      className="rounded-full bg-white flex items-center justify-center overflow-hidden border border-black/10 shadow-inner"
      style={{ width: size, height: size, position: "relative" }}
    >
      <motion.div
        className="rounded-full bg-black"
        style={{ width: pupilSize, height: pupilSize }}
        animate={{ x: pupilPos.x, y: pupilPos.y }}
        transition={{ type: "spring", stiffness: 400, damping: 25, mass: 0.5 }}
      />
    </div>
  )
}
