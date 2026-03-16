# Next Gen AI

A modern, next-generation AI chat interface built with React, TypeScript, and TailwindCSS. Features integration with OpenAI and Anthropic AI models, with a beautiful responsive design.

## Features

- 🤖 **Multiple AI Providers**: Support for OpenAI (GPT) and Anthropic (Claude) models
- 💬 **Modern Chat Interface**: Clean, responsive chat UI with typing indicators
- 🎨 **Beautiful Design**: Built with TailwindCSS and shadcn/ui components
- ⚡ **Fast & Responsive**: Built with Vite for optimal development experience
- 🔧 **TypeScript**: Full TypeScript support for better development experience
- 🌙 **Dark Mode Ready**: Designed with CSS variables for easy theming
- 📱 **Mobile Friendly**: Fully responsive design

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables** (optional):
   ```bash
   cp .env.example .env
   ```
   Add your API keys to `.env`:
   ```
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## Usage

### Demo Mode
The app works out of the box in demo mode, providing simulated AI responses without requiring API keys.

### Live AI Integration
To connect with real AI models, add your API keys to the `.env` file:

- **OpenAI**: Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
- **Anthropic**: Get your API key from [Anthropic Console](https://console.anthropic.com/)

## Project Structure

```
src/
├── components/          # React components
│   ├── ChatInterface.tsx    # Main chat UI component
│   └── Header.tsx           # App header
├── hooks/              # Custom React hooks
│   └── useChat.ts          # Chat state management
├── lib/                # Utility libraries
│   ├── ai.ts              # AI provider integrations
│   └── utils.ts           # General utilities
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with CSS variables
- **Icons**: Lucide React
- **State Management**: React hooks + TanStack Query
- **Routing**: React Router
- **AI Integration**: OpenAI & Anthropic SDKs

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New AI Providers

1. Update the `AIProvider` type in `src/lib/ai.ts`
2. Add the provider logic to the `generateAIResponse` function
3. Update the `getAvailableProviders` function

## Security Notes

⚠️ **Important**: This demo app includes API keys in the browser for simplicity. In production:

- Use a backend proxy to handle API calls
- Never expose API keys in client-side code
- Implement proper authentication and rate limiting
- Consider using serverless functions for AI API integration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
