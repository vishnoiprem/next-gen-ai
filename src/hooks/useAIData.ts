import { useState, useCallback } from 'react'
import { generateAIResponse, getAvailableProviders } from '../lib/ai'

export type AIProvider = 'openai' | 'anthropic' | 'demo'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  provider?: AIProvider
}

export interface UseAIDataOptions {
  provider?: AIProvider
  onError?: (error: Error) => void
}

export function useAIData(options: UseAIDataOptions = {}) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [provider, setProvider] = useState<AIProvider>(options.provider || 'demo')
  const availableProviders = getAvailableProviders()

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
      provider
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await generateAIResponse(content, provider)
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.content,
        timestamp: new Date(),
        provider: response.provider
      }
      
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      const errorMessage = error instanceof Error ? error : new Error('Unknown error occurred')
      
      if (options.onError) {
        options.onError(errorMessage)
      }
      
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Error: ${errorMessage.message}`,
        timestamp: new Date(),
        provider
      }
      
      setMessages(prev => [...prev, errorResponse])
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, provider, options.onError])

  const clearMessages = useCallback(() => {
    setMessages([])
  }, [])

  const switchProvider = useCallback((newProvider: AIProvider) => {
    if (availableProviders.includes(newProvider)) {
      setProvider(newProvider)
    }
  }, [availableProviders])

  return {
    messages,
    isLoading,
    provider,
    availableProviders,
    sendMessage,
    clearMessages,
    switchProvider
  }
}
