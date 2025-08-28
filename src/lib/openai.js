import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateAdCopy(prompt, brandInfo) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are an expert copywriter specializing in ad copy for small brands. Create engaging, conversion-focused ad copy that resonates with the target audience. Keep it concise and actionable.`
        },
        {
          role: 'user',
          content: `Create ad copy for: ${prompt}. Brand context: ${brandInfo}`
        }
      ],
      max_tokens: 200,
      temperature: 0.7,
    })
    
    return completion.choices[0].message.content
  } catch (error) {
    console.error('Error generating ad copy:', error)
    return 'Failed to generate ad copy. Please try again.'
  }
}