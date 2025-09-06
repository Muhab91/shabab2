import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useDemoAwareData } from '../hooks/useDemoAware'
import { Stethoscope, FileText, Users, Calendar, Activity, AlertCircle } from 'lucide-react'

type PhysioAssessment = {
  id: string
  player_id: string
  therapist_name: string
  date_of_assessment: string
  diagnosis: string
  current_complaints: string
  pain_level: number
  therapy_goals: string
  koos_score?: number
  notes: string
}

type Player = {
  id: string
  first_name: string
  last_name: string
  position: string
  jersey_number: number
}

export default function PhysiotherapieModule() {
  const { isDemoMode } = useAuth()
  const { data: assessments, loading: assessmentsLoading } = useDemoAwareData<PhysioAssessment>('physio_assessments')
  const { data: players, loading: playersLoading } = useDemoAwareData<Player>('players')
  const [selectedPatient, setSelectedPatient] = useState<string>('')

  const getPlayerName = (playerId: string) => {
    const player = players?.find(p => p.id === playerId)
    return player ? `${player.first_name} ${player.last_name}` : 'Unbekannter Patient'
  }

  const filteredAssessments = selectedPatient 
    ? assessments?.filter(assessment => assessment.player_id === selectedPatient) || []
    : assessments || []

  if (assessmentsLoading || playersLoading) {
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

  const totalAssessments = filteredAssessments.length
  const activeTreatments = filteredAssessments.filter(a => a.pain_level > 3).length
  const avgPainLevel = filteredAssessments.length > 0 
    ? (filteredAssessments.reduce((sum, a) => sum + a.pain_level, 0) / filteredAssessments.length).toFixed(1)
    : '0'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Physiotherapie-Modul
              {isDemoMode && <span className="ml-2 text-sm bg-green-100 text-green-800 px-2 py-1 rounded">Demo</span>}
            </h1>
            <p className="text-gray-600">
              Eingangsbefunde, Behandlungsdokumentation und Therapieverlauf
            </p>
          </div>
        </div>
        
        {/* Patient Filter */}
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">
            Patient filtern:
          </label>
          <select
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Alle Patienten</option>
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
          icon={FileText}
          title="Eingangsbefunde"
          value={totalAssessments}
          subtitle="Erfasste Befunde"
          color="blue"
        />
        
        <StatCard
          icon={Activity}
          title="Aktive Behandlungen"
          value={activeTreatments}
          subtitle="Schmerzniveau > 3"
          color="orange"
        />
        
        <StatCard
          icon={Users}
          title="Patienten"
          value={players?.length || 0}
          subtitle="Registrierte Spieler"
          color="green"
        />
        
        <StatCard
          icon={AlertCircle}
          title="Ø Schmerzniveau"
          value={avgPainLevel}
          subtitle="Skala 1-10"
          color={parseFloat(avgPainLevel) > 5 ? 'red' : parseFloat(avgPainLevel) > 3 ? 'orange' : 'green'}
        />
      </div>

      {/* Assessment Results */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Eingangsbefunde</h2>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Live-Daten</span>
          </div>
        </div>
        
        {filteredAssessments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Stethoscope size={48} className="mx-auto mb-4 text-gray-400" />
            <p>Keine Eingangsbefunde für die ausgewählten Filter vorhanden</p>
            {isDemoMode && (
              <p className="text-sm mt-2">Im Demo-Modus stehen realistische Behandlungsbeispiele zur Verfügung</p>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAssessments.map((assessment) => (
              <div key={assessment.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-medium text-gray-900">
                        {getPlayerName(assessment.player_id)}
                      </h3>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        assessment.pain_level <= 3
                          ? 'bg-green-100 text-green-800'
                          : assessment.pain_level <= 6
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        Schmerz: {assessment.pain_level}/10
                      </span>
                      {assessment.koos_score && (
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          KOOS: {assessment.koos_score}
                        </span>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="mb-2">
                          <span className="font-medium text-gray-700">Datum:</span>
                          <span className="ml-2 text-gray-600">
                            {new Date(assessment.date_of_assessment).toLocaleDateString('de-DE')}
                          </span>
                        </div>
                        <div className="mb-2">
                          <span className="font-medium text-gray-700">Therapeut:</span>
                          <span className="ml-2 text-gray-600">{assessment.therapist_name}</span>
                        </div>
                        <div className="mb-2">
                          <span className="font-medium text-gray-700">Diagnose:</span>
                          <span className="ml-2 text-gray-600">{assessment.diagnosis}</span>
                        </div>
                      </div>
                      
                      <div>
                        <div className="mb-2">
                          <span className="font-medium text-gray-700">Beschwerden:</span>
                          <p className="text-gray-600 text-sm mt-1">{assessment.current_complaints}</p>
                        </div>
                        <div className="mb-2">
                          <span className="font-medium text-gray-700">Therapieziele:</span>
                          <p className="text-gray-600 text-sm mt-1">{assessment.therapy_goals}</p>
                        </div>
                      </div>
                    </div>
                    
                    {assessment.notes && (
                      <div className="mt-3 p-3 bg-gray-50 rounded">
                        <span className="font-medium text-gray-700">Notizen:</span>
                        <p className="text-gray-600 text-sm mt-1">{assessment.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Aktionen</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <FileText className="w-6 h-6 text-blue-600 mb-2" />
            <div className="font-medium text-gray-900">Neuer Eingangsbefund</div>
            <div className="text-sm text-gray-600">Patientenakte erstellen</div>
          </button>
          
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <Activity className="w-6 h-6 text-green-600 mb-2" />
            <div className="font-medium text-gray-900">Behandlung dokumentieren</div>
            <div className="text-sm text-gray-600">Therapiesitzung erfassen</div>
          </button>
          
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <Calendar className="w-6 h-6 text-purple-600 mb-2" />
            <div className="font-medium text-gray-900">Termin planen</div>
            <div className="text-sm text-gray-600">Nächste Sitzung vereinbaren</div>
          </button>
        </div>
      </div>
    </div>
  )
}