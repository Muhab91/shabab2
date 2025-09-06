import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useDemoAwareData } from '../hooks/useDemoAware'
import { Activity, BarChart3, Users, TrendingUp, AlertTriangle } from 'lucide-react'

type CMJTest = {
  id: string
  player_id: string
  test_date: string
  jump_height_cm: number
  flight_time_ms: number
  ground_contact_time_ms: number
  left_right_balance: number
  rsi_score: number
  peak_power_watts: number
  notes?: string
}

type Player = {
  id: string
  first_name: string
  last_name: string
  position: string
  jersey_number: number
}

export default function AthletiktrainerModule() {
  const { isDemoMode } = useAuth()
  const { data: cmjTests, loading: testsLoading } = useDemoAwareData<CMJTest>('cmj_tests')
  const { data: players, loading: playersLoading } = useDemoAwareData<Player>('players')
  const [selectedPlayer, setSelectedPlayer] = useState<string>('')

  const getPlayerName = (playerId: string) => {
    const player = players?.find(p => p.id === playerId)
    return player ? `${player.first_name} ${player.last_name}` : 'Unbekannter Spieler'
  }

  const filteredTests = selectedPlayer 
    ? cmjTests?.filter(test => test.player_id === selectedPlayer) || []
    : cmjTests || []

  if (testsLoading || playersLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const StatCard = ({ icon: Icon, title, value, subtitle, color = 'blue' }: {
    icon: React.ComponentType<any>
    title: string
    value: string | number
    subtitle: string
    color?: 'blue' | 'green' | 'orange' | 'red'
  }) => {
    const colorClasses = {
      blue: 'bg-blue-50 text-blue-600',
      green: 'bg-green-50 text-green-600',
      orange: 'bg-orange-50 text-orange-600',
      red: 'bg-red-50 text-red-600'
    }

    return (
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500">{subtitle}</p>
          </div>
          <div className={`p-3 rounded-full ${colorClasses[color]}`}>
            <Icon size={24} />
          </div>
        </div>
      </div>
    )
  }

  const avgJumpHeight = filteredTests.length > 0 
    ? (filteredTests.reduce((sum, test) => sum + test.jump_height_cm, 0) / filteredTests.length).toFixed(1)
    : '0'

  const totalTests = filteredTests.length
  const highRiskPlayers = filteredTests.filter(test => test.rsi_score < 2.0).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Athletiktrainer-Modul
              {isDemoMode && <span className="ml-2 text-sm bg-green-100 text-green-800 px-2 py-1 rounded">Demo</span>}
            </h1>
            <p className="text-gray-600">
              Counter Movement Jump (CMJ) Tests und Leistungsdiagnostik für Volleyballspieler
            </p>
          </div>
        </div>
        
        {/* Player Filter */}
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">
            Spieler filtern:
          </label>
          <select
            value={selectedPlayer}
            onChange={(e) => setSelectedPlayer(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Alle Spieler</option>
            {players?.map(player => (
              <option key={player.id} value={player.id}>
                {player.first_name} {player.last_name} (#{player.jersey_number})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={BarChart3}
          title="Durchschnittliche Sprunghöhe"
          value={`${avgJumpHeight} cm`}
          subtitle="Aktuelle Periode"
          color="blue"
        />
        
        <StatCard
          icon={Activity}
          title="Durchgeführte Tests"
          value={totalTests}
          subtitle="Gefilterte Ergebnisse"
          color="green"
        />
        
        <StatCard
          icon={Users}
          title="Getestete Spieler"
          value={players?.length || 0}
          subtitle="Aktive Spieler"
          color="blue"
        />
        
        <StatCard
          icon={AlertTriangle}
          title="Risiko-Indikatoren"
          value={highRiskPlayers}
          subtitle="Niedrige RSI-Werte"
          color="red"
        />
      </div>

      {/* CMJ Test Results */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">CMJ Test Ergebnisse</h2>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Live-Daten</span>
          </div>
        </div>
        
        {filteredTests.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Activity size={48} className="mx-auto mb-4 text-gray-400" />
            <p>Keine CMJ-Tests für die ausgewählten Filter vorhanden</p>
            {isDemoMode && (
              <p className="text-sm mt-2">Im Demo-Modus stehen realistische Beispieldaten zur Verfügung</p>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Spieler
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Datum
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sprunghöhe
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Flugzeit
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    RSI Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Peak Power
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTests.map((test) => (
                  <tr key={test.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {getPlayerName(test.player_id)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(test.test_date).toLocaleDateString('de-DE')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        test.jump_height_cm >= 60 
                          ? 'bg-green-100 text-green-800'
                          : test.jump_height_cm >= 45
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {test.jump_height_cm} cm
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {test.flight_time_ms} ms
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        test.rsi_score >= 3.0
                          ? 'bg-green-100 text-green-800'
                          : test.rsi_score >= 2.0
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {test.rsi_score}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {test.peak_power_watts} W
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {test.left_right_balance}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Aktionen</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <BarChart3 className="w-6 h-6 text-blue-600 mb-2" />
            <div className="font-medium text-gray-900">Neuer CMJ Test</div>
            <div className="text-sm text-gray-600">Counter Movement Jump Test durchführen</div>
          </button>
          
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <TrendingUp className="w-6 h-6 text-green-600 mb-2" />
            <div className="font-medium text-gray-900">Leistungsanalyse</div>
            <div className="text-sm text-gray-600">Entwicklung der Spieler analysieren</div>
          </button>
          
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <AlertTriangle className="w-6 h-6 text-orange-600 mb-2" />
            <div className="font-medium text-gray-900">Risikobewertung</div>
            <div className="text-sm text-gray-600">Verletzungsrisiko einschätzen</div>
          </button>
        </div>
      </div>
    </div>
  )
}