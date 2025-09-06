import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { getDemoData, getDemoStats } from '../services/demoData'

// Hook für Demo-bewusstes Datenmanagement
// Liefert Demo-Daten im Demo-Modus, echte Daten im normalen Modus
export function useDemoAwareData<T>(tableName: string, query?: any): {
  data: T[] | null
  loading: boolean
  error: any
} {
  const { isDemoMode } = useAuth()
  const [data, setData] = useState<T[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<any>(null)
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        if (isDemoMode) {
          // Im Demo-Modus: Verwende vorgefertigte Demo-Daten
          const demoData = getDemoData()
          let demoResult: any[] = []
          
          switch (tableName) {
            case 'players':
              demoResult = demoData.players
              break
            case 'cmj_tests':
              demoResult = demoData.cmjTests
              break
            case 'physio_assessments':
              demoResult = demoData.physioAssessments
              break
            case 'medical_treatments':
              demoResult = demoData.medicalTreatments
              break
            case 'document_ocr_results':
              demoResult = demoData.ocrResults
              break
            case 'appointments':
              demoResult = demoData.appointments
              break
            case 'performance_assessments':
              demoResult = demoData.performanceAssessments
              break
            default:
              demoResult = []
          }
          
          // Simuliere Netzwerk-Delay für realistisches Verhalten
          await new Promise(resolve => setTimeout(resolve, 300))
          setData(demoResult as T[])
        } else {
          // Im normalen Modus: Verwende Supabase-Daten
          let queryBuilder = supabase.from(tableName).select('*')
          
          if (query) {
            // Wende zusätzliche Query-Parameter an falls vorhanden
            Object.entries(query).forEach(([key, value]) => {
              queryBuilder = queryBuilder.eq(key, value)
            })
          }
          
          const { data: result, error } = await queryBuilder
          
          if (error) {
            setError(error)
            setData(null)
          } else {
            setData(result as T[])
          }
        }
      } catch (err) {
        setError(err)
        setData(null)
      } finally {
        setLoading(false)
      }
    }
    
    fetchData()
  }, [isDemoMode, tableName, query])
  
  return { data, loading, error }
}

// Hook für Dashboard-Statistiken
export function useDashboardStats() {
  const { isDemoMode } = useAuth()
  const [stats, setStats] = useState({
    totalPlayers: 0,
    activeInjuries: 0,
    todayAppointments: 0,
    pendingAssessments: 0,
    thisWeekTests: 0,
    criticalRiskPlayers: 0
  })
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true)
      
      if (isDemoMode) {
        // Demo-Statistiken verwenden
        await new Promise(resolve => setTimeout(resolve, 200))
        setStats(getDemoStats())
      } else {
        // Echte Statistiken berechnen
        try {
          const today = new Date().toISOString().split('T')[0]
          const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
          
          const [playersResult, appointmentsResult, physioResult, cmjResult, perfResult] = await Promise.all([
            supabase.from('players').select('id').eq('is_active', true),
            supabase.from('appointments').select('id').eq('appointment_date', today).eq('status', 'scheduled'),
            supabase.from('physio_assessments').select('id').gte('date_of_assessment', weekAgo),
            supabase.from('cmj_tests').select('id').gte('test_date', weekAgo),
            supabase.from('performance_assessments').select('risk_score').gte('risk_score', 7.0)
          ])
          
          setStats({
            totalPlayers: playersResult.data?.length || 0,
            activeInjuries: 0, // TODO: Implement injury tracking
            todayAppointments: appointmentsResult.data?.length || 0,
            pendingAssessments: physioResult.data?.length || 0,
            thisWeekTests: cmjResult.data?.length || 0,
            criticalRiskPlayers: perfResult.data?.length || 0
          })
        } catch (error) {
          console.error('Error fetching real stats:', error)
        }
      }
      
      setLoading(false)
    }
    
    fetchStats()
  }, [isDemoMode])
  
  return { stats, loading }
}

// Hook für Echtzeit-Daten mit Demo-Unterstützung
export function useDemoAwareRealtime<T>(tableName: string) {
  const { isDemoMode } = useAuth()
  const [data, setData] = useState<T[] | null>(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    if (isDemoMode) {
      // Im Demo-Modus: Statische Demo-Daten ohne Realtime
      const demoData = getDemoData()
      let demoResult: any[] = []
      
      switch (tableName) {
        case 'players':
          demoResult = demoData.players
          break
        case 'appointments':
          demoResult = demoData.appointments
          break
        case 'physio_assessments':
          demoResult = demoData.physioAssessments
          break
        case 'cmj_tests':
          demoResult = demoData.cmjTests
          break
        case 'performance_assessments':
          demoResult = demoData.performanceAssessments
          break
        default:
          demoResult = []
      }
      
      setTimeout(() => {
        setData(demoResult as T[])
        setLoading(false)
      }, 100)
    } else {
      // Im normalen Modus: Echte Realtime-Daten
      setLoading(true)
      
      const fetchData = async () => {
        const { data: initialData } = await supabase.from(tableName).select('*')
        setData(initialData as T[])
        setLoading(false)
      }
      
      fetchData()
      
      // Realtime-Subscription
      const subscription = supabase
        .channel(`${tableName}_changes`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: tableName
          },
          (payload) => {
            fetchData() // Einfache Lösung: Alle Daten neu laden
          }
        )
        .subscribe()
      
      return () => {
        subscription.unsubscribe()
      }
    }
  }, [isDemoMode, tableName])
  
  return { data, loading }
}

// Hook für Demo-Benachrichtigungen
export function useDemoNotifications() {
  const { isDemoMode } = useAuth()
  const [notifications, setNotifications] = useState<any[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  
  useEffect(() => {
    if (isDemoMode) {
      // Demo-Benachrichtigungen
      const demoNotifications = [
        {
          id: 'notif-1',
          title: 'Kritischer Risikoplayer identifiziert',
          message: 'Max Müller zeigt erhöhte Verletzungsrisiko-Werte (8.5/10)',
          type: 'warning',
          read: false,
          created_at: new Date(Date.now() - 30*60*1000).toISOString() // 30 Min ago
        },
        {
          id: 'notif-2',
          title: 'Termine heute',
          message: '2 Behandlungstermine sind für heute geplant',
          type: 'info',
          read: false,
          created_at: new Date(Date.now() - 2*60*60*1000).toISOString() // 2h ago
        },
        {
          id: 'notif-3',
          title: 'OCR-Verarbeitung abgeschlossen',
          message: 'MRT-Befund von Max Müller wurde erfolgreich digitalisiert',
          type: 'success',
          read: true,
          created_at: new Date(Date.now() - 5*60*60*1000).toISOString() // 5h ago
        }
      ]
      
      setNotifications(demoNotifications)
      setUnreadCount(demoNotifications.filter(n => !n.read).length)
    } else {
      // Echte Benachrichtigungen würden hier geladen werden
      setNotifications([])
      setUnreadCount(0)
    }
  }, [isDemoMode])
  
  return { notifications, unreadCount }
}