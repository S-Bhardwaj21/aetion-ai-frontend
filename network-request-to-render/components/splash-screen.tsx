"use client"

import { useEffect, useState } from "react"

interface SplashScreenProps {
  onComplete: () => void
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<"blank" | "typing" | "slogan" | "fade">("blank")

  useEffect(() => {
    const blankTimer = setTimeout(() => {
      setPhase("typing")
    }, 500)

    return () => clearTimeout(blankTimer)
  }, [])

  useEffect(() => {
    if (phase === "typing") {
      const typingTimer = setTimeout(() => {
        setPhase("slogan")
      }, 2000)

      return () => clearTimeout(typingTimer)
    }
  }, [phase])

  useEffect(() => {
    if (phase === "slogan") {
      const sloganTimer = setTimeout(() => {
        setPhase("fade")
      }, 1500)

      return () => clearTimeout(sloganTimer)
    }
  }, [phase])

  useEffect(() => {
    if (phase === "fade") {
      const fadeTimer = setTimeout(() => {
        onComplete()
      }, 800)

      return () => clearTimeout(fadeTimer)
    }
  }, [phase, onComplete])

  return (
    <div className="w-full h-screen bg-black flex flex-col items-center justify-center">
      {/* Title with Typing Animation */}
      {phase === "typing" && (
        <div className="mb-4">
          <h1 className="text-6xl font-light text-white tracking-tight animate-typing">
            aetion-ai<span>.</span>
          </h1>
        </div>
      )}

      {/* Title Visible After Typing */}
      {(phase === "slogan" || phase === "fade") && (
        <div className={`mb-4 transition-opacity duration-500 ${phase === "fade" ? "opacity-0" : "opacity-100"}`}>
          <h1 className="text-6xl font-light text-white tracking-tight">
            aetion-ai<span>.</span>
          </h1>
        </div>
      )}

      {/* Slogan with Fade In */}
      {(phase === "slogan" || phase === "fade") && (
        <div
          className={`text-center text-gray-400 text-lg font-light tracking-wide transition-opacity duration-500 ${
            phase === "slogan" ? "opacity-100" : "opacity-0"
          }`}
        >
          predictive warfarin
        </div>
      )}
    </div>
  )
}
