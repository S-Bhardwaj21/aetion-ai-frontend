import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    console.log("[v0 Middleware] Incoming payload:", body)

    // 1. Force explicit floats/numbers for continuous variables
    const safeAge = parseFloat(body.age) || 0.0
    const safeWeight = parseFloat(body.weight) || 0.0

    // 2. Strict Integer Encodings for VKORC1 (-1639G>A)
    // Common ML training mapping: GG (Wild Type) = 0, AG (Heterozygous) = 1, AA (Homozygous Mutant) = 2
    let safeVkorc1 = 0
    if (body.vkorc1 === "GG") safeVkorc1 = 0
    else if (body.vkorc1 === "AG") safeVkorc1 = 1
    else if (body.vkorc1 === "AA") safeVkorc1 = 2

    // 3. Strict Integer Encodings for CYP2C9 alleles
    // Common ML training mapping: *1/*1 = 0, *1/*2 = 1, *1/*3 = 2, *2/*2 = 3, *2/*3 = 4, *3/*3 = 5
    let safeCyp2c9 = 0
    if (body.cyp2c9 === "1/1") safeCyp2c9 = 0
    else if (body.cyp2c9 === "1/2") safeCyp2c9 = 1
    else if (body.cyp2c9 === "1/3") safeCyp2c9 = 2
    else if (body.cyp2c9 === "2/2") safeCyp2c9 = 3
    else if (body.cyp2c9 === "2/3") safeCyp2c9 = 4
    else if (body.cyp2c9 === "3/3") safeCyp2c9 = 5

    // 4. Map Amiodarone to 1 or 0 (XGBoost requires numeric binary flags, never boolean strings)
    const safeAmiodarone = body.amiodarone === true ? 1 : 0

    // Assemble the clean payload to precisely match what input_data extracts
    const cleanPayload = {
      age: safeAge,
      weight: safeWeight,
      cyp2c9: safeCyp2c9,
      vkorc1: safeVkorc1,
      amiodarone: safeAmiodarone,
    }

    console.log("[v0 Middleware] Forwarding calibrated numeric payload to Flask:", cleanPayload)

    // 5. Connect to your live Render instance
    const response = await fetch("https://aetion-ai-d9zj.onrender.com/api/predict_dose", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cleanPayload),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0 Middleware] Backend rejected payload:", response.status, errorText)
      return NextResponse.json(
        { error: `Backend error (${response.status}): ${errorText || response.statusText}` },
        { status: response.status }
      )
    }

    const result = await response.json()
    console.log("[v0 Middleware] Server Response Success:", result)
    
    return NextResponse.json(result)

  } catch (error) {
    console.error("[v0 Middleware] Critical Edge Failure:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal array construction failure" },
      { status: 500 }
    )
  }
}
