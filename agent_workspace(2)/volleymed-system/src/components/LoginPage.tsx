import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Play, User, Shield, Activity, FileText } from 'lucide-react'

export default function LoginPage() {
  const { signIn, loading, enterDemoMode } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const { error } = await signIn(email, password)
      if (error) {
        setError('Anmeldung fehlgeschlagen. Bitte überprüfen Sie Ihre Anmeldedaten.')
      }
    } catch (err) {
      setError('Ein unerwarteter Fehler ist aufgetreten.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDemo = () => {
    enterDemoMode()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            VolleyMed System
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Medizinisches Dokumentationssystem für Volleyballvereine
          </p>
        </div>
        
        <form className="mt-8 space-y-6 bg-white p-8 rounded-lg shadow" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                E-Mail-Adresse
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="ihre.email@verein.de"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Passwort
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-700">{error}</div>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Anmelden...' : 'Anmelden'}
          </button>
        </form>
        
        {/* Demo Mode Section */}
        <div className="bg-white p-6 rounded-lg shadow border-2 border-green-200">
          <div className="text-center mb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3">
              <Play className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Demo-Version testen
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Erkunden Sie das VolleyMed System ohne Anmeldung mit vollständigen Beispieldaten
            </p>
          </div>
          
          {/* Feature Preview */}
          <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
            <div className="flex items-center space-x-2 text-gray-600">
              <Activity className="w-4 h-4 text-blue-500" />
              <span>Athletiktrainer-Modul</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <User className="w-4 h-4 text-green-500" />
              <span>Physiotherapie-Modul</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Shield className="w-4 h-4 text-red-500" />
              <span>Ärzte-Modul</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <FileText className="w-4 h-4 text-purple-500" />
              <span>Befund-Digitalisierung</span>
            </div>
          </div>
          
          <button
            onClick={handleDemo}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <Play className="w-4 h-4" />
            <span>Demo jetzt starten</span>
          </button>
          
          <div className="mt-3 text-xs text-center text-gray-500">
            Keine Anmeldung erforderlich • Alle Funktionen verfügbar • Sichere Beispieldaten
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-xs text-gray-500">
            DSGVO-konforme medizinische Dokumentation
          </div>
        </div>
      </div>
    </div>
  )
}
