import { Brain, Cpu, Sparkles } from 'lucide-react'
import { AIProvider } from '../hooks/useAIData'

interface ProviderSelectorProps {
  currentProvider: AIProvider
  availableProviders: AIProvider[]
  onProviderChange: (provider: AIProvider) => void
}

const providerConfig = {
  demo: {
    name: 'Demo Mode',
    icon: Sparkles,
    description: 'Simulated responses',
    color: 'text-gray-600'
  },
  openai: {
    name: 'OpenAI',
    icon: Brain,
    description: 'GPT models',
    color: 'text-green-600'
  },
  anthropic: {
    name: 'Anthropic',
    icon: Cpu,
    description: 'Claude models',
    color: 'text-blue-600'
  }
}

export function ProviderSelector({ 
  currentProvider, 
  availableProviders, 
  onProviderChange 
}: ProviderSelectorProps) {
  if (availableProviders.length <= 1) {
    return null
  }

  return (
    <div className="flex items-center space-x-2 p-2 bg-muted rounded-lg">
      <span className="text-xs font-medium text-muted-foreground">AI Provider:</span>
      <div className="flex space-x-1">
        {availableProviders.map((provider) => {
          const config = providerConfig[provider]
          const Icon = config.icon
          const isActive = provider === currentProvider

          return (
            <button
              key={provider}
              onClick={() => onProviderChange(provider)}
              className={`
                flex items-center space-x-1 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200
                ${isActive 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'hover:bg-background text-muted-foreground hover:text-foreground'
                }
              `}
              title={config.description}
            >
              <Icon className="h-3 w-3" />
              <span>{config.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
