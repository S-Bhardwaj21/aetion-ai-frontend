"use client"

export default function CausalMLDashboard() {
  // Sample patient data
  const patientData = {
    age: 65,
    weight: 78,
    vkorc1: "AG",
    cyp2c9: "1/1",
    indication: "Atrial Fibrillation",
  }

  // Recommended dose output
  const recommendedDose = 4.5

  // Three pillars of proof
  const pillars = {
    structure: {
      title: "Causal Structure",
      description: "Identified VKORC1 and CYP2C9 as key causal factors",
      value: "92.3%",
    },
    featureImportance: {
      title: "Feature Importance",
      description: "VKORC1 contributes 45% of predictive signal",
      value: "45%",
    },
    accuracy: {
      title: "Overall Accuracy",
      description: "Model validated on 5,680 patient records",
      value: "87.6%",
    },
  }

  return (
    <div className="w-full h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-800 px-8 py-6">
        <h1 className="text-3xl font-light tracking-tight">aetion-ai</h1>
        <p className="text-gray-500 text-sm mt-1">predictive warfarin</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Section: Input Values */}
        <div className="w-1/3 border-r border-gray-800 px-8 py-6 overflow-y-auto">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6">Input Values</h2>
          <div className="space-y-6">
            {Object.entries(patientData).map(([key, value]) => (
              <div key={key}>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{key.replace(/([A-Z])/g, " $1")}</p>
                <p className="text-lg text-white font-light">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Center Section: Recommended Dose */}
        <div className="w-1/3 border-r border-gray-800 px-8 py-6 flex flex-col items-center justify-center">
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-8">Recommended Dose</p>
          <div className="text-7xl font-light text-white mb-4">{recommendedDose}</div>
          <p className="text-sm text-gray-600">mg daily</p>
          <div className="mt-12 w-full h-px bg-gray-800" />
          <p className="text-xs text-gray-600 mt-12 text-center">
            Based on pharmacogenetic analysis and causal inference modeling
          </p>
        </div>

        {/* Right Section: Three Pillars of Proof */}
        <div className="w-1/3 px-8 py-6 overflow-y-auto">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6">Proof Pillars</h2>
          <div className="space-y-8">
            {Object.entries(pillars).map(([key, pillar]) => (
              <div key={key}>
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="text-sm font-semibold text-white">{pillar.title}</h3>
                  <span className="text-2xl font-light text-gray-300">{pillar.value}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{pillar.description}</p>
                <div className="mt-4 h-px bg-gray-900" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
