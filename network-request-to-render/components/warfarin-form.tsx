"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface WarfarinFormProps {
  onPrediction: (data: any) => void
}

export default function WarfarinForm({ onPrediction }: WarfarinFormProps) {
  const [formData, setFormData] = useState({
    age: "",
    weight: "",
    vkorc1: "AG",
    cyp2c9: "1/1",
    amiodarone: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
    // Clear error for this field
    setErrors((prev) => {
      const newErrors = { ...prev }
      delete newErrors[name]
      return newErrors
    })
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.age || isNaN(Number(formData.age)) || Number(formData.age) < 18) {
      newErrors.age = "Valid age required (18+)"
    }
    if (!formData.weight || isNaN(Number(formData.weight)) || Number(formData.weight) < 20) {
      newErrors.weight = "Valid weight required (20+ kg)"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsLoading(true)
    setErrors({})
    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          age: Number(formData.age),
          weight: Number(formData.weight),
          vkorc1: formData.vkorc1,
          cyp2c9: formData.cyp2c9,
          amiodarone: formData.amiodarone,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Prediction failed")
      }

      const result = await response.json()
      console.log("[v0] Prediction received:", result)
      setIsLoading(false)
      onPrediction({
        ...formData,
        prediction: result,
      })
    } catch (error) {
      console.error("[v0] Prediction error:", error)
      setIsLoading(false)
      setErrors({
        submit: error instanceof Error ? error.message : "Failed to get prediction. Please try again.",
      })
    }
  }

  return (
    <div className="w-full h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-light tracking-tight mb-2">aetion-ai</h1>
          <p className="text-gray-500 text-sm">predictive warfarin</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Age */}
          <div className="space-y-2">
            <label className="text-xs uppercase text-gray-500 tracking-wider block">Age (years)</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              placeholder="Enter age"
              className="w-full bg-gray-950 border border-gray-800 text-white px-4 py-3 text-sm focus:outline-none focus:border-gray-700 transition"
            />
            {errors.age && <p className="text-xs text-red-500">{errors.age}</p>}
          </div>

          {/* Weight */}
          <div className="space-y-2">
            <label className="text-xs uppercase text-gray-500 tracking-wider block">Weight (kg)</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleInputChange}
              placeholder="Enter weight"
              className="w-full bg-gray-950 border border-gray-800 text-white px-4 py-3 text-sm focus:outline-none focus:border-gray-700 transition"
            />
            {errors.weight && <p className="text-xs text-red-500">{errors.weight}</p>}
          </div>

          {/* VKORC1 Genotype */}
          <div className="space-y-2">
            <label className="text-xs uppercase text-gray-500 tracking-wider block">VKORC1 Genotype</label>
            <select
              name="vkorc1"
              value={formData.vkorc1}
              onChange={handleInputChange}
              className="w-full bg-gray-950 border border-gray-800 text-white px-4 py-3 text-sm focus:outline-none focus:border-gray-700 transition"
            >
              <option value="GG">GG</option>
              <option value="AG">AG</option>
              <option value="AA">AA</option>
            </select>
          </div>

          {/* CYP2C9 Genotype */}
          <div className="space-y-2">
            <label className="text-xs uppercase text-gray-500 tracking-wider block">CYP2C9 Genotype</label>
            <select
              name="cyp2c9"
              value={formData.cyp2c9}
              onChange={handleInputChange}
              className="w-full bg-gray-950 border border-gray-800 text-white px-4 py-3 text-sm focus:outline-none focus:border-gray-700 transition"
            >
              <option value="1/1">1/1</option>
              <option value="1/2">1/2</option>
              <option value="1/3">1/3</option>
              <option value="2/2">2/2</option>
              <option value="2/3">2/3</option>
              <option value="3/3">3/3</option>
            </select>
          </div>

          {/* Amiodarone Toggle */}
          <div className="flex items-center justify-between py-3 border-t border-gray-800">
            <label className="text-xs uppercase text-gray-500 tracking-wider">Amiodarone Interaction</label>
            <button
              type="button"
              onClick={() => setFormData((prev) => ({ ...prev, amiodarone: !prev.amiodarone }))}
              className={`w-12 h-6 rounded-full transition ${
                formData.amiodarone ? "bg-gray-700" : "bg-gray-900"
              } border border-gray-800 relative`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition ${
                  formData.amiodarone ? "translate-x-6" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full mt-8 bg-white text-black hover:bg-gray-200 font-light py-3 text-sm uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Processing..." : "Run Prediction"}
          </Button>

          {/* Error Message */}
          {errors.submit && (
            <p className="text-xs text-red-500 text-center mt-4">{errors.submit}</p>
          )}
        </form>

        {/* Footer Info */}
        <p className="text-xs text-gray-600 text-center mt-8">
          Using causal inference and pharmacogenetic analysis for accurate warfarin dosing
        </p>
      </div>
    </div>
  )
}
