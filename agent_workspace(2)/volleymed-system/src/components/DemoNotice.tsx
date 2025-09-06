import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Info, Play, X } from 'lucide-react'

export default function DemoNotice() {
  const { isDemoMode, exitDemoMode } = useAuth()
  
  if (!isDemoMode) return null
  
  return (
    <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-3 shadow-lg">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Play className="w-5 h-5 flex-shrink-0" />
            <div className="flex items-center space-x-4">
              <span className="font-semibold text-sm">
                🎆 Demo-Modus aktiv
              </span>
              <span className="text-green-100 text-sm hidden md:inline">
                Sie erkunden das VolleyMed System mit vollständigen Beispieldaten
              </span>
              <div className="bg-green-400 text-green-900 px-2 py-1 rounded text-xs font-medium">
                Alle 4 Module verfügbar
              </div>
            </div>
          </div>
          <button
            onClick={exitDemoMode}
            className="text-green-100 hover:text-white transition-colors"
            title="Demo beenden"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}