import OpenAI from 'openai'
import Anthropic from '@anthropic-ai/sdk'

// Configuration for AI providers
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY
const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

// Initialize OpenAI client
const openai = OPENAI_API_KEY ? new OpenAI({
  apiKey: OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Only for demo - in production, use backend API
}) : null

// Initialize Anthropic client
const anthropic = ANTHROPIC_API_KEY ? new Anthropic({
  apiKey: ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true // Only for demo - in production, use backend API
}) : null

export type AIProvider = 'openai' | 'anthropic' | 'demo'

export interface AIResponse {
  content: string
  provider: AIProvider
}

export async function generateAIResponse(
  message: string,
  provider: AIProvider = 'demo'
): Promise<AIResponse> {
  switch (provider) {
    case 'openai':
      if (!openai) {
        throw new Error('OpenAI API key not configured')
      }
      
      try {
        const completion = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: message }],
          max_tokens: 1000,
          temperature: 0.7,
        })
        
        return {
          content: completion.choices[0]?.message?.content || 'No response generated',
          provider: 'openai'
        }
      } catch (error) {
        console.error('OpenAI API error:', error)
        throw new Error('Failed to generate response with OpenAI')
      }

    case 'anthropic':
      if (!anthropic) {
        throw new Error('Anthropic API key not configured')
      }
      
      try {
        const response = await anthropic.messages.create({
          model: 'claude-3-haiku-20240307',
          max_tokens: 1000,
          messages: [{ role: 'user', content: message }],
          temperature: 0.7,
        })
        
        return {
          content: response.content[0]?.type === 'text' ? response.content[0].text : 'No response generated',
          provider: 'anthropic'
        }
      } catch (error) {
        console.error('Anthropic API error:', error)
        throw new Error('Failed to generate response with Anthropic')
      }

    case 'demo':
    default:
      // Demo mode with simulated responses
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const demoResponses = [
        `That's an interesting question about "${message}". As a demo AI assistant, I can tell you that this is where a real AI model would provide a thoughtful response based on my training data.`,
        `I understand you're asking about "${message}". In a production environment, I would connect to OpenAI or Anthropic to provide you with a sophisticated AI response.`,
        `Regarding "${message}", this demo response shows how the chat interface works. To get real AI responses, you'll need to configure API keys for OpenAI or Anthropic.`,
      ]
      
      const randomResponse = demoResponses[Math.floor(Math.random() * demoResponses.length)]
      
      return {
        content: randomResponse,
        provider: 'demo'
      }
  }
}

export function getAvailableProviders(): AIProvider[] {
  const providers: AIProvider[] = ['demo']
  
  if (OPENAI_API_KEY) providers.push('openai')
  if (ANTHROPIC_API_KEY) providers.push('anthropic')
  
  return providers
}
