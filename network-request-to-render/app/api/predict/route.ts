export async function POST(request: Request) {
  try {
    const body = await request.json()

    console.log("[v0] Forwarding to Render backend:", {
      age: body.age,
      weight: body.weight,
      vkorc1: body.vkorc1,
      cyp2c9: body.cyp2c9,
      amiodarone: body.amiodarone,
    })

    const response = await fetch("https://aetion-ai-d9zj.onrender.com/api/predict_dose", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        age: body.age,
        weight: body.weight,
        vkorc1: body.vkorc1,
        cyp2c9: body.cyp2c9,
        amiodarone: body.amiodarone,
      }),
    })

    if (!response.ok) {
      console.error("[v0] Backend error:", response.status, response.statusText)
      return Response.json(
        { error: `Backend error: ${response.statusText}` },
        { status: response.status }
      )
    }

    const result = await response.json()
    console.log("[v0] Prediction result:", result)
    return Response.json(result)
  } catch (error) {
    console.error("[v0] API route error:", error)
    return Response.json(
      { error: error instanceof Error ? error.message : "Failed to process prediction" },
      { status: 500 }
    )
  }
}
