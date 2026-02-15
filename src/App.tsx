import { useState } from 'react'
import './index.css'

function App() {
  const [count, setCount] = useState(0)
  const deployedAt = import.meta.env.VITE_DEPLOYED_AT || new Date().toISOString()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500">
      <div className="max-w-4xl mx-auto p-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
          <h1 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-purple-600-to-pink-600 bg-clip-text text-transparent bg-clip-text text-transparent bg-clip-text">
            Coolify Deployment Test
          </h1>
          
          <div className="text-center space-y-4">
            <p className="text-gray-600">
              This project was deployed to Coolify at:
            </p>
            <p className="text-sm font-mono text-purple-600 bg-purple-50 p-2 rounded">
              {deployedAt}
            </p>
            
            <div className="bg-gray-100 rounded-lg p-6">
              <p className="text-2xl font-semibold mb-4">
                Counter: {count}
              </p>
              <div className="flex gap-4 justify-center">
                <button 
                  onClick={() => setCount(c => c - 1)}
                  className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                >
                  Decrease
                </button>
                <button 
                  onClick={() => setCount(c => c + 1)}
                  className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                >
                  Increase
                </button>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">
                Deployment Checklist:
              </h3>
              <ul className="text-sm space-y-2 text-left">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Project builds successfully</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Deployed to Coolify platform</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Live site accessible at URL</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Interactive components working</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
