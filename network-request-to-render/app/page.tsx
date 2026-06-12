"use client"

import { useState } from "react"
import SplashScreen from "@/components/splash-screen"
import WarfarinForm from "@/components/warfarin-form"
import MolecularLoader from "@/components/molecular-loader"
import PredictionResults from "@/components/prediction-results"

type AppState = "splash" | "form" | "loading" | "results"

export default function Home() {
  const [appState, setAppState] = useState<AppState>("splash")
  const [predictionData, setPredictionData] = useState(null)

  const handleSplashComplete = () => {
    setAppState("form")
  }

  const handlePrediction = (data: any) => {
    setPredictionData(data)
    setAppState("loading")
    // Wait for results - the API call is already made in the form
    setTimeout(() => {
      setAppState("results")
    }, 2000)
  }

  return (
    <div className="w-full h-screen bg-black overflow-hidden">
      {appState === "splash" && <SplashScreen onComplete={handleSplashComplete} />}
      {appState === "form" && <WarfarinForm onPrediction={handlePrediction} />}
      {appState === "loading" && <MolecularLoader />}
      {appState === "results" && predictionData && <PredictionResults data={predictionData} />}
    </div>
  )
}
