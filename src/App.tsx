import { Routes, Route } from 'react-router-dom'
import { ChatInterface } from './components/ChatInterface'
import { Header } from './components/Header'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto py-6">
        <Routes>
          <Route path="/" element={<ChatInterface />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
