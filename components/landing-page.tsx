"use client"
import { motion, useScroll, useTransform } from "framer-motion"
import { GooglyEye } from "./googly-eye"
import { useRef } from "react"
import Link from "next/link"
import { Button } from "./ui/button"
import { Users, Briefcase, FileText, Sparkles, ArrowRight } from "lucide-react"

export function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  // Scroll zoom and opacity transformations
  const scale = useTransform(scrollYProgress, [0, 1], [1, 2.5])
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0])

  return (
    <div className="flex flex-col bg-background text-foreground min-h-screen">
      {/* Hero Section with Scroll Zoom */}
      <div ref={containerRef} className="h-[200vh] bg-[#221f38] relative font-sans">
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
          {/* Background Stars */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Top Left */}
            <motion.div style={{ scale, opacity }} className="absolute top-[15%] left-[10%] text-[#ff4f5e]">
              <Star size={40} />
            </motion.div>
            {/* Top Right */}
            <motion.div style={{ scale, opacity }} className="absolute top-[5%] right-[30%] text-[#ff4f5e]">
              <Star size={30} />
            </motion.div>
            {/* Middle Right */}
            <motion.div style={{ scale, opacity }} className="absolute top-[20%] right-[10%] text-[#983b3b]">
              <Star size={30} />
            </motion.div>
            {/* Middle Left */}
            <motion.div style={{ scale, opacity }} className="absolute top-[45%] left-[25%] text-[#4b11f2]">
              <Star size={50} />
            </motion.div>
            {/* Bottom Left */}
            <motion.div style={{ scale, opacity }} className="absolute bottom-[20%] left-[15%] text-[#ff4f5e]">
              <Star size={35} />
            </motion.div>
            {/* Bottom Right */}
            <motion.div style={{ scale, opacity }} className="absolute bottom-[25%] right-[20%] text-[#ff4f5e]">
              <Star size={35} />
            </motion.div>
            <motion.div style={{ scale, opacity }} className="absolute bottom-[40%] right-[15%] text-[#4b11f2]">
              <Star size={45} />
            </motion.div>
            <motion.div style={{ scale, opacity }} className="absolute top-[40%] right-[5%] text-[#ffa200]">
              <Star size={25} />
            </motion.div>
            <motion.div style={{ scale, opacity }} className="absolute bottom-[10%] right-[5%] text-[#4b11f2]">
              <Star size={20} />
            </motion.div>
          </div>

          {/* Central Googly Eyes Title Area */}
          <motion.div 
            style={{ scale, opacity }} 
            className="z-10 flex flex-col items-center justify-center text-center max-w-2xl px-4"
          >
            <div className="flex gap-2 mb-4">
              <GooglyEye size={60} pupilSize={25} />
              <GooglyEye size={60} pupilSize={25} />
            </div>
            <h1 className="text-white text-4xl md:text-6xl font-bold tracking-tight mb-2">
              How to make:
            </h1>
            <h2 className="text-white text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
              Smart Persona
            </h2>
            <h3 className="text-white text-3xl md:text-4xl font-semibold mb-6">
              for your career
            </h3>
            <div className="bg-white text-black font-bold px-6 py-2 rounded-xl transform -rotate-3 text-xl inline-block shadow-lg">
              <Link href="/auth/login">Get Started</Link>
            </div>
          </motion.div>

          {/* Characters surrounding the title */}
          <motion.div style={{ scale, opacity }} className="absolute inset-0 pointer-events-none">
            {/* Top Pink Character */}
            <div className="absolute top-[-5%] left-[25%] transform -rotate-12">
              <PinkCharacter />
            </div>
            
            {/* Top Right Orange Character */}
            <div className="absolute top-[10%] right-[25%] transform rotate-12">
              <OrangeCharacter />
            </div>

            {/* Middle Left Blue Character */}
            <div className="absolute top-[50%] left-[15%] transform -rotate-[30deg]">
              <BlueCharacter />
            </div>

            {/* Middle Right Green Character */}
            <div className="absolute top-[55%] right-[15%] transform rotate-12">
              <GreenCharacter />
            </div>

            {/* Bottom Black Triangle Character */}
            <div className="absolute bottom-[15%] left-[20%] transform rotate-[20deg]">
              <BlackTriangleCharacter />
            </div>

            {/* Bottom Yellow Main Character */}
            <div className="absolute bottom-[-15%] left-1/2 transform -translate-x-1/2">
              <YellowCharacter />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Landing Page Content */}
      <div className="relative z-20 bg-[#221f38] h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#ff4f5e]/10 via-[#221f38] to-[#221f38]"></div>
          <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-[#ffa200]/5 rounded-full blur-[100px] transform translate-x-1/3 translate-y-1/3"></div>
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#4b11f2]/10 rounded-full blur-[80px]"></div>
        </div>

        <section className="w-full px-6 py-24 z-10 flex-1 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto max-w-4xl text-center space-y-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-medium text-white mb-4 shadow-sm backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-[#ff4f5e]" />
              <span>Your Next Chapter Starts Here</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Build Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4f5e] to-[#ffa200]">
                Professional Identity?
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Join thousands of professionals already using Smart Persona to stand out, connect with opportunities, and grow their careers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <Button asChild size="lg" className="group h-16 px-10 text-lg bg-[#ff4f5e] hover:bg-[#ff4f5e]/90 text-white font-bold rounded-full border-0 shadow-[0_0_40px_rgba(255,79,94,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_60px_rgba(255,79,94,0.4)]">
                <Link href="/auth/sign-up">
                  Create Your Free Account
                  <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
              
              <Button asChild size="lg" variant="outline" className="h-16 px-10 text-lg font-bold rounded-full border-2 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all hover:scale-105">
                <Link href="/auth/login">
                  Sign In
                </Link>
              </Button>
            </div>
            
            {/* Optional Trust indicators or small visual element at bottom */}
            <div className="pt-16 flex justify-center gap-8 text-sm font-medium text-white/40">
              <span>No credit card required</span>
              <span className="hidden sm:inline">•</span>
              <span>Setup in 2 minutes</span>
              <span className="hidden sm:inline">•</span>
              <span>Free forever</span>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  )
}

// SVG Star Component
function Star({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0L14.59 8.5H24L16.41 14.25L19 24L12 18.25L5 24L7.59 14.25L0 8.5H9.41L12 0Z" />
    </svg>
  )
}

// Characters
function PinkCharacter() {
  return (
    <div className="relative w-48 h-80 pointer-events-auto hover:scale-105 transition-transform duration-300">
      <div className="absolute inset-0 bg-gradient-to-b from-[#ff4f5e] to-[#ff8fab] rounded-full" />
      {/* Ears */}
      <div className="absolute top-[60%] -left-4 w-10 h-16 bg-[#ff8fab] rounded-full" />
      <div className="absolute top-[60%] -right-4 w-10 h-16 bg-[#ff8fab] rounded-full" />
      
      {/* Face area */}
      <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[80%] h-32 bg-[#ffb6c1] rounded-full flex flex-col items-center justify-center">
        {/* Mouth */}
        <div className="w-4 h-2 border-b-2 border-black rounded-full mb-4" />
        {/* Eyes */}
        <div className="flex gap-2">
          <GooglyEye size={35} pupilSize={12} />
          <GooglyEye size={45} pupilSize={16} />
        </div>
      </div>
    </div>
  )
}

function OrangeCharacter() {
  return (
    <div className="relative pointer-events-auto hover:scale-105 transition-transform duration-300">
      <div className="relative w-40 h-40">
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#ff6b35] drop-shadow-lg">
          <path d="M 50,15 C 25,15 25,45 50,45 C 25,45 25,85 50,85 C 75,85 75,45 50,45 C 75,45 75,15 50,15 Z" fill="currentColor" />
        </svg>
        
        {/* Glasses wire */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-1 bg-black z-10" />
        
        {/* Eyes with Glasses */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-1 z-20">
          <div className="rounded-full border-4 border-black bg-white p-0.5">
            <GooglyEye size={30} pupilSize={12} />
          </div>
          <div className="rounded-full border-4 border-black bg-white p-0.5">
            <GooglyEye size={35} pupilSize={14} />
          </div>
        </div>
        
        {/* Mouth */}
        <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-12 h-1 bg-black z-10" />
      </div>
      {/* Stem */}
      <div className="absolute top-[80%] left-[80%] w-20 h-24 border-l-8 border-b-8 border-[#06d6a0] rounded-bl-full transform -rotate-12" />
    </div>
  )
}

function BlueCharacter() {
  return (
    <div className="relative w-40 h-32 bg-gradient-to-br from-[#4b11f2] to-[#2b00ff] rounded-full rounded-tr-none pointer-events-auto hover:scale-105 transition-transform duration-300">
      <div className="absolute top-4 left-6 flex flex-col gap-1">
        <GooglyEye size={40} pupilSize={16} />
        <div className="ml-8 -mt-2">
          <GooglyEye size={45} pupilSize={18} />
        </div>
      </div>
    </div>
  )
}

function GreenCharacter() {
  return (
    <div className="relative w-32 h-40 bg-gradient-to-b from-[#06d6a0] to-[#01a87b] rounded-full rounded-tl-[60px] rounded-br-[60px] pointer-events-auto shadow-lg hover:scale-105 transition-transform duration-300">
      <div className="absolute top-[20%] right-4 flex flex-col gap-2">
        <GooglyEye size={35} pupilSize={14} />
        <div className="-ml-4">
          <GooglyEye size={45} pupilSize={18} />
        </div>
      </div>
    </div>
  )
}

function BlackTriangleCharacter() {
  return (
    <div className="relative w-48 h-40 pointer-events-auto hover:scale-105 transition-transform duration-300">
      <svg viewBox="0 0 100 100" className="w-full h-full text-[#111111] drop-shadow-xl">
        <path d="M 50,10 L 90,90 L 10,90 Z" fill="currentColor" stroke="currentColor" strokeWidth="10" strokeLinejoin="round" />
      </svg>
      <div className="absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full w-24 h-12 flex items-center justify-center overflow-hidden">
        {/* Simple single eye for triangle that just bounces slightly as it's not a googly eye in original image */}
        <motion.div 
          className="w-8 h-8 bg-black rounded-full"
          animate={{ x: [-2, 2, -2], y: [-1, 1, -1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
      </div>
    </div>
  )
}

function YellowCharacter() {
  return (
    <div className="relative w-[500px] h-[500px] bg-[#ffca3a] rounded-full pointer-events-auto shadow-[0_0_50px_rgba(255,202,58,0.3)] hover:scale-105 transition-transform duration-300">
      {/* Cheeks */}
      <div className="absolute top-[30%] left-[15%] w-24 h-24 bg-[#ff6b35] rounded-full opacity-80" />
      <div className="absolute top-[30%] right-[15%] w-24 h-24 bg-[#ff6b35] rounded-full opacity-80" />
      
      {/* Eyes */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 flex gap-4">
        <GooglyEye size={100} pupilSize={45} />
        <GooglyEye size={100} pupilSize={45} />
      </div>
      
      {/* Smile */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-32 h-16 border-b-8 border-black rounded-full" />
    </div>
  )
}
