import { Bot, User } from 'lucide-react'
import { Message } from '../hooks/useAIData'

interface MessageListProps {
  messages: Message[]
  isLoading?: boolean
}

export function MessageList({ messages, isLoading = false }: MessageListProps) {
  if (messages.length === 0 && !isLoading) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p className="text-lg font-medium">Start a conversation</p>
        <p className="text-sm">Ask me anything! I'm here to help.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex items-start space-x-3 animate-fadeIn ${
            message.role === 'user' ? 'justify-end' : 'justify-start'
          }`}
        >
          {message.role === 'assistant' && (
            <div className="flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
            </div>
          )}
          
          <div
            className={`max-w-xs lg:max-w-md xl:max-w-lg 2xl:max-w-xl px-4 py-3 rounded-2xl shadow-sm ${
              message.role === 'user'
                ? 'bg-primary text-primary-foreground ml-auto'
                : 'bg-muted border'
            }`}
          >
            <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
              {message.content}
            </p>
            <div className="mt-1 text-xs opacity-70">
              {message.timestamp.toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
              {message.provider && (
                <span className="ml-2 font-medium">
                  {message.provider === 'demo' ? 'Demo' : 
                   message.provider === 'openai' ? 'GPT' : 'Claude'}
                </span>
              )}
            </div>
          </div>
          
          {message.role === 'user' && (
            <div className="flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <User className="h-4 w-4 text-secondary-foreground" />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
