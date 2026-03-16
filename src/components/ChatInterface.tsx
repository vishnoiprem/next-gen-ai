import { MessageList } from './MessageList'
import { MessageInput } from './MessageInput'
import { TypingIndicator } from './TypingIndicator'
import { ProviderSelector } from './ProviderSelector'
import { useAIData } from '../hooks/useAIData'

export function ChatInterface() {
  const {
    messages,
    isLoading,
    provider,
    availableProviders,
    sendMessage,
    switchProvider
  } = useAIData()

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col">
      <div className="bg-card rounded-lg border shadow-lg flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">AI Assistant</h2>
              <p className="text-sm text-muted-foreground">Ask me anything!</p>
            </div>
            <ProviderSelector
              currentProvider={provider}
              availableProviders={availableProviders}
              onProviderChange={switchProvider}
            />
          </div>
        </div>
        
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4">
          <MessageList messages={messages} isLoading={isLoading} />
          {isLoading && <TypingIndicator />}
        </div>

        {/* Input Area */}
        <MessageInput 
          onSendMessage={sendMessage}
          isLoading={isLoading}
          placeholder="Type your message..."
        />
      </div>
    </div>
  )
}
