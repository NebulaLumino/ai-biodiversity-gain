import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { projectType, habitatType, areaSize, baselineHabitat, proposedHabitat, speciesOfConcern, ecologicalConnectivity, mitigationHierarchy, biodiversityMetric, description } = await req.json();

    const prompt = `You are an AI biodiversity and ecological conservation expert specializing in Biodiversity Net Gain (BNG) calculations and UK Environment Act compliance. Analyze the following project parameters and provide a comprehensive BNG calculation and enhancement strategy.

Project Profile:
- Project Type: ${projectType}
- Current Habitat Type: ${habitatType}
- Project Area Size: ${areaSize} hectares
- Baseline Habitat Condition: ${baselineHabitat}
- Proposed Habitat After Development: ${proposedHabitat}
- Species of Concern: ${speciesOfConcern}
- Ecological Connectivity: ${ecologicalConnectivity}
- Mitigation Hierarchy Applied: ${mitigationHierarchy}
- Biodiversity Metric: ${biodiversityMetric}
- Additional Notes: ${description}

Please provide a comprehensive Biodiversity Net Gain Report including:

1. **Baseline Biodiversity Value** (habitat units calculation using ${biodiversityMetric} methodology)
2. **Post-Development Biodiversity Value** (habitat units after proposed interventions)
3. **Net Gain/Loss Calculation** (absolute and percentage change in biodiversity value)
4. **Habitat Trading Unit Calculation** (if using habitat banking approach)
5. **Species-Specific Impact Assessment** (for any listed species of concern)
6. **Mitigation Hierarchy Compliance** (Avoid → Minimize → Restore/Offset — documentation of each step)
7. **Recommended Biodiversity Enhancements** (specific to ${habitatType} habitats)
8. **Ecological Connectivity Improvements** (hedgerows, green bridges, buffer zones)
9. **Habitat Management Plan** (first 30 years — long-term management and monitoring)
10. **Biodiversity Gain Site Register Entry** requirements (UK Environment Act compliance)
11. **Offsite Biodiversity Offsetting** recommendations if on-site gains are insufficient
12. **Ecosystem Service Benefits** (pollination, flood regulation, carbon sequestration, water quality)
13. **Estimated Timeline** to achieve target condition and full biodiversity units
14. **Cost Estimate** for habitat creation/enhancement and long-term management

Use specific biodiversity unit calculations and clearly distinguish between condition assessment scores.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 1800,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: 'DeepSeek API error', details: error }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'No response generated.';

    return NextResponse.json({ result: content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: 'Server error', details: message }, { status: 500 });
  }
}
