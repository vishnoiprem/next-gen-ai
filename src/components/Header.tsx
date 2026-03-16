import { Brain, Sparkles } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-primary" />
            <div className="flex items-center space-x-1">
              <h1 className="text-2xl font-bold">Next Gen</h1>
              <Sparkles className="h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold">AI</h1>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            Powered by Advanced AI Models
          </div>
        </div>
      </div>
    </header>
  )
}
