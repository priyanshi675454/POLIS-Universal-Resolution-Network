// =============================================
// POLIS - AI CLASSIFIER (OpenRouter)
// =============================================

export interface ClassifyResult {
  domain: string
  priority: string
  aiSummary: string
  suggestedOrg: string
  title: string
}

export async function classifyProblem(description: string, location?: string): Promise<ClassifyResult> {
  const prompt = `You are POLIS, a problem resolution AI. Analyze the following problem and return a JSON object only.

Problem description: "${description}"
${location ? `Location: "${location}"` : ''}

Return ONLY this JSON (no extra text, no markdown):
{
  "domain": "one of: civic | hr | legal | medical | tech | environmental | other",
  "priority": "one of: critical | high | medium | low",
  "aiSummary": "2-sentence clear summary of the problem and what needs to happen",
  "suggestedOrg": "name of org/dept that should resolve this (e.g. 'City Municipality', 'HR Department', 'IT Support Team', 'Hospital Admin')",
  "title": "short 6-8 word title for this problem"
}

Rules:
- civic = roads, water, electricity, public services, government
- hr = employee complaints, workplace issues, payroll
- legal = contracts, disputes, compliance, rights
- medical = health, hospital, pharmacy, emergency
- tech = software, internet, hardware, app issues
- environmental = pollution, waste, trees, noise
- critical = danger to life or major disruption
- high = significant impact, needs action within 48hrs
- medium = important but not urgent, within 7 days
- low = minor issue, within 30 days`

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'openai/gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    }),
  })

  if (!response.ok) {
    throw new Error(`OpenRouter API error: ${response.status}`)
  }

  const data = await response.json()
  const text = data.choices[0].message.content
  
  try {
    const clean = text.replace(/```json|```/g, '').trim()
    return JSON.parse(clean) as ClassifyResult
  } catch {
    // Fallback if parsing fails
    return {
      domain: 'other',
      priority: 'medium',
      aiSummary: description.substring(0, 200),
      suggestedOrg: 'Relevant Authority',
      title: description.substring(0, 50),
    }
  }
}
