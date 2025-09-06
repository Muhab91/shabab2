import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useDashboardStats, useDemoAwareRealtime, useDemoNotifications } from '../hooks/useDemoAware'
import RealtimeStats from './RealtimeStats'
import {
  Users,
  Activity,
  FileText,
  AlertTriangle,
  TrendingUp,
  Calendar,
  Clock,
  RefreshCw,
  Play
} from 'lucide-react'

type RecentActivity = {
  id: string
  type: string
  description: string
  timestamp: string
  playerName: string
}

export default function Dashboard() {
  const { profile, isDemoMode } = useAuth()
  const [refreshing, setRefreshing] = useState(false)
  
  // Verwende Demo-bewusste Hooks
  const { stats, loading: statsLoading } = useDashboardStats()
  const { notifications, unreadCount } = useDemoNotifications()
  const { data: playersData } = useDemoAwareRealtime<any>('players')
  
  // Demo-Aktivitäten direkt hier generieren
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])
  
  useEffect(() => {
    if (isDemoMode) {
      // Demo-Aktivitäten
      const demoActivities: RecentActivity[] = [
        {
          id: 'act-1',
          type: 'CMJ Test',
          description: 'CMJ Test durchgeführt (68.5cm)',
          timestamp: new Date(Date.now() - 30*60*1000).toISOString(),
          playerName: 'Max Müller'
        },
        {
          id: 'act-2',
          type: 'Physiotherapie',
          description: 'Impingement-Syndrom rechte Schulter',
          timestamp: new Date(Date.now() - 2*60*60*1000).toISOString(),
          playerName: 'Max Müller'
        },
        {
          id: 'act-3',
          type: 'Ärztliche Behandlung',
          description: 'Sprunggelenksdistorsion Grad II rechts',
          timestamp: new Date(Date.now() - 5*60*60*1000).toISOString(),
          playerName: 'Leon Weber'
        },
        {
          id: 'act-4',
          type: 'OCR Verarbeitung',
          description: 'MRT-Befund erfolgreich digitalisiert',
          timestamp: new Date(Date.now() - 8*60*60*1000).toISOString(),
          playerName: 'Max Müller'
        }
      ]
      setRecentActivities(demoActivities)
    } else {
      // Normale Aktivitäten (später implementieren)
      setRecentActivities([])
    }
  }, [isDemoMode])

  const handleRefresh = async () => {
    setRefreshing(true)
    // In Demo-Modus: Simuliere Refresh
    if (isDemoMode) {
      await new Promise(resolve => setTimeout(resolve, 1000))
    } else {
      // Normale Refresh-Logik hier
    }
    setTimeout(() => setRefreshing(false), 500) // UI feedback
  }

  const StatCard = ({ 
    icon: Icon, 
    title, 
    value, 
    subtitle, 
    color = 'blue' 
  }: {
    icon: React.ComponentType<any>
    title: string
    value: number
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

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Demo Mode Banner */}
      {isDemoMode && (
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg shadow-lg border-l-4 border-green-300">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <Play className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Demo-Modus aktiv</h3>
              <p className="text-green-100 text-sm">
                Sie erkunden das VolleyMed System mit vollständigen Beispieldaten. Alle Funktionen sind verfügbar und sicher zu testen.
              </p>
            </div>
            <div className="flex-shrink-0">
              <div className="bg-green-400 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                Alle 4 Module verfügbar
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Header */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Dashboard - Medizinisches Dokumentationssystem
            </h1>
            <p className="text-gray-600">
              Willkommen, {profile?.full_name}. Übersicht über alle wichtigen Kennzahlen und Aktivitäten.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            {unreadCount > 0 && (
              <div className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">
                {unreadCount} neue Benachrichtigung{unreadCount === 1 ? '' : 'en'}
              </div>
            )}
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50"
            >
              <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
              <span>Aktualisieren</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Live-Statistiken */}
      <RealtimeStats />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          title="Aktive Spieler"
          value={stats.totalPlayers}
          subtitle="Im System registriert"
          color="blue"
        />
        
        <StatCard
          icon={Calendar}
          title="Heute Termine"
          value={stats.todayAppointments}
          subtitle="Geplante Termine"
          color="green"
        />
        
        {(profile?.role === 'physiotherapist' || isDemoMode) && (
          <StatCard
            icon={FileText}
            title="Neue Befunde"
            value={stats.pendingAssessments}
            subtitle="Diese Woche"
            color="blue"
          />
        )}
        
        {(profile?.role === 'trainer' || isDemoMode) && (
          <>
            <StatCard
              icon={Activity}
              title="CMJ Tests"
              value={stats.thisWeekTests}
              subtitle="Diese Woche"
              color="green"
            />
            
            <StatCard
              icon={AlertTriangle}
              title="Risiko-Spieler"
              value={stats.criticalRiskPlayers}
              subtitle="Hoher Risikoscore"
              color="red"
            />
          </>
        )}
        
        {stats.activeInjuries > 0 && (
          <StatCard
            icon={AlertTriangle}
            title="Aktive Verletzungen"
            value={stats.activeInjuries}
            subtitle="Aktuell in Behandlung"
            color="orange"
          />
        )}
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Letzte Aktivitäten</h2>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" title="Live-Updates aktiv"></div>
              <TrendingUp size={20} className="text-blue-600" />
            </div>
          </div>
          
          <div className="space-y-4">
            {recentActivities.length === 0 ? (
              <div className="text-center py-4 text-gray-500">
                <Activity size={24} className="mx-auto mb-2 text-gray-400" />
                <p>Noch keine Aktivitäten vorhanden</p>
              </div>
            ) : (
              recentActivities.map((activity) => {
                const isRecent = new Date(activity.timestamp) > new Date(Date.now() - 60 * 60 * 1000)
                return (
                  <div key={activity.id} className={`flex items-start space-x-3 p-2 rounded-lg transition-colors ${
                    isRecent ? 'bg-blue-50 border border-blue-200' : ''
                  }`}>
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === 'CMJ Test' ? 'bg-green-500' :
                      activity.type === 'Physiotherapie' ? 'bg-blue-500' :
                      'bg-purple-500'
                    }`}></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.description}
                      </p>
                      <p className="text-sm text-gray-600">
                        {activity.playerName} - {activity.type}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.timestamp).toLocaleString('de-DE')}
                        {isRecent && <span className="ml-2 text-blue-600 font-medium">Neu</span>}
                      </p>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Schnellzugriff</h2>
            <Clock size={20} className="text-blue-600" />
          </div>
          
          <div className="space-y-3">
            {(profile?.role === 'trainer' || isDemoMode) && (
              <>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">Neuer CMJ Test</div>
                  <div className="text-sm text-gray-600">Counter Movement Jump Test durchführen</div>
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">Risikobewertung</div>
                  <div className="text-sm text-gray-600">Verletzungsrisiko bewerten</div>
                </button>
              </>
            )}
            
            {(profile?.role === 'physiotherapist' || isDemoMode) && (
              <>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">Neuer Eingangsbefund</div>
                  <div className="text-sm text-gray-600">Patientenakte erstellen</div>
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">Behandlung dokumentieren</div>
                  <div className="text-sm text-gray-600">Therapiesitzung erfassen</div>
                </button>
              </>
            )}
            
            {(profile?.role === 'physician' || isDemoMode) && (
              <>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">Neue Behandlung</div>
                  <div className="text-sm text-gray-600">Medizinische Behandlung dokumentieren</div>
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">Dokument hochladen</div>
                  <div className="text-sm text-gray-600">MRT, Röntgen oder Befund hinzufügen</div>
                </button>
              </>
            )}
            
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Termin vereinbaren</div>
              <div className="text-sm text-gray-600">Neuen Termin planen</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}