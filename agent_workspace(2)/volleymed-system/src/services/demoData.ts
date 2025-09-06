// Demo-Daten für das VolleyMed System
// Bietet realistische medizinische Beispieldaten für alle 4 Module

export type DemoPlayer = {
  id: string
  first_name: string
  last_name: string
  jersey_number: number
  position: string
  birth_date: string
  height: number
  weight: number
  email: string
  phone?: string
  emergency_contact?: string
  is_active: boolean
}

export type DemoCMJTest = {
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

export type DemoPhysioAssessment = {
  id: string
  player_id: string
  therapist_name: string
  date_of_assessment: string
  diagnosis: string
  current_complaints: string
  pain_level: number
  medication: string
  previous_injuries: string
  inspection_findings: string
  palpation_findings: string
  therapy_goals: string
  treatment_plan: string
  koos_score?: number
  notes: string
}

export type DemoMedicalTreatment = {
  id: string
  player_id: string
  physician_name: string
  hospital_practice: string
  treatment_date: string
  diagnosis: string
  icd10_code: string
  therapy_recommendation: string
  prognosis: string
  injury_type: string
  severity: 'leicht' | 'mittel' | 'schwer'
  follow_up_required: boolean
  notes: string
}

export type DemoOCRResult = {
  id: string
  document_name: string
  processing_date: string
  confidence_score: number
  extracted_text: string
  status: 'completed' | 'processing' | 'error'
  document_type: 'befund' | 'labor' | 'mrt' | 'roentgen'
  key_findings: string[]
}

// Demo-Spieler mit realistischen Volleyballpositionen und Daten
export const demoPlayers: DemoPlayer[] = [
  {
    id: 'player-1',
    first_name: 'Max',
    last_name: 'Müller',
    jersey_number: 7,
    position: 'Außenangreifer',
    birth_date: '1995-03-15',
    height: 195,
    weight: 85,
    email: 'max.mueller@team.de',
    phone: '+49 170 1234567',
    emergency_contact: 'Lisa Müller +49 171 7654321',
    is_active: true
  },
  {
    id: 'player-2',
    first_name: 'Anna',
    last_name: 'Schmidt',
    jersey_number: 12,
    position: 'Mittelblockerin',
    birth_date: '1998-07-22',
    height: 188,
    weight: 75,
    email: 'anna.schmidt@team.de',
    phone: '+49 172 2345678',
    emergency_contact: 'Klaus Schmidt +49 173 8765432',
    is_active: true
  },
  {
    id: 'player-3',
    first_name: 'Leon',
    last_name: 'Weber',
    jersey_number: 5,
    position: 'Zuspieler',
    birth_date: '1996-11-08',
    height: 183,
    weight: 78,
    email: 'leon.weber@team.de',
    phone: '+49 174 3456789',
    is_active: true
  },
  {
    id: 'player-4',
    first_name: 'Sarah',
    last_name: 'Fischer',
    jersey_number: 9,
    position: 'Diagonalangreiferin',
    birth_date: '1997-01-30',
    height: 180,
    weight: 68,
    email: 'sarah.fischer@team.de',
    phone: '+49 175 4567890',
    is_active: true
  },
  {
    id: 'player-5',
    first_name: 'Tim',
    last_name: 'Wagner',
    jersey_number: 14,
    position: 'Libero',
    birth_date: '1999-05-12',
    height: 175,
    weight: 70,
    email: 'tim.wagner@team.de',
    phone: '+49 176 5678901',
    is_active: true
  },
  {
    id: 'player-6',
    first_name: 'Emma',
    last_name: 'Bauer',
    jersey_number: 3,
    position: 'Außenangreiferin',
    birth_date: '1994-09-18',
    height: 176,
    weight: 65,
    email: 'emma.bauer@team.de',
    is_active: true
  }
]

// CMJ-Test Beispieldaten mit realistischen Sprungwerten für Volleyballer
export const demoCMJTests: DemoCMJTest[] = [
  {
    id: 'cmj-1',
    player_id: 'player-1',
    test_date: '2024-12-01T10:00:00Z',
    jump_height_cm: 68.5,
    flight_time_ms: 742,
    ground_contact_time_ms: 185,
    left_right_balance: 52.3,
    rsi_score: 3.7,
    peak_power_watts: 4200,
    notes: 'Sehr gute Sprungkraft, leichte Asymmetrie zwischen den Beinen'
  },
  {
    id: 'cmj-2',
    player_id: 'player-2',
    test_date: '2024-12-01T10:15:00Z',
    jump_height_cm: 52.8,
    flight_time_ms: 652,
    ground_contact_time_ms: 198,
    left_right_balance: 48.9,
    rsi_score: 2.7,
    peak_power_watts: 3450,
    notes: 'Gute Sprungwerte für Position, ausgeglichene Balance'
  },
  {
    id: 'cmj-3',
    player_id: 'player-3',
    test_date: '2024-12-01T10:30:00Z',
    jump_height_cm: 45.2,
    flight_time_ms: 603,
    ground_contact_time_ms: 165,
    left_right_balance: 51.1,
    rsi_score: 2.7,
    peak_power_watts: 3100,
    notes: 'Typische Werte für Zuspieler, kurze Bodenkontaktzeit'
  },
  {
    id: 'cmj-4',
    player_id: 'player-4',
    test_date: '2024-11-28T14:20:00Z',
    jump_height_cm: 58.9,
    flight_time_ms: 689,
    ground_contact_time_ms: 172,
    left_right_balance: 49.8,
    rsi_score: 3.4,
    peak_power_watts: 3650,
    notes: 'Überdurchschnittliche Explosivkraft'
  }
]

// Physiotherapie Befunde mit realistischen Volleyballverletzungen
export const demoPhysioAssessments: DemoPhysioAssessment[] = [
  {
    id: 'physio-1',
    player_id: 'player-1',
    therapist_name: 'Dr. Maria Hoffmann',
    date_of_assessment: '2024-11-25T09:00:00Z',
    diagnosis: 'Impingement-Syndrom rechte Schulter',
    current_complaints: 'Schmerzen beim Angriffschlag, besonders bei Überkopfbewegungen',
    pain_level: 6,
    medication: 'Ibuprofen 600mg bei Bedarf',
    previous_injuries: 'Fingerbruch 2022, Knöcheldistorsion 2023',
    inspection_findings: 'Leichte Schwellung rechtes Schultergelenk, eingeschränkte Außenrotation',
    palpation_findings: 'Druckschmerz am Akromion, verhärtete Muskulatur M. supraspinatus',
    therapy_goals: '1. Schmerzreduktion 2. Wiederherstellung der Beweglichkeit 3. Kraftaufbau Rotatorenmanschette',
    treatment_plan: 'Manuelle Therapie, Elektrotherapie, Krankengymnastik 3x/Woche',
    koos_score: 78,
    notes: 'Patient sehr motiviert, gute Compliance bei Heimübungen erwartet'
  },
  {
    id: 'physio-2',
    player_id: 'player-2',
    therapist_name: 'Physiotherapeutin Sandra Klein',
    date_of_assessment: '2024-11-28T11:30:00Z',
    diagnosis: 'Patellofemorales Schmerzsyndrom links',
    current_complaints: 'Knieschmerzen beim Springen und Landen, besonders nach Training',
    pain_level: 4,
    medication: 'Keine dauerhafte Medikation',
    previous_injuries: 'Keine relevanten Vorverletzungen',
    inspection_findings: 'Keine sichtbare Schwellung, normale Kniestellung',
    palpation_findings: 'Druckschmerz retropatellar, Krepitation bei Bewegung',
    therapy_goals: '1. Schmerzfreiheit erreichen 2. Stabilisation Kniegelenk 3. Return-to-Sport',
    treatment_plan: 'Kräftigung Quadrizeps/Gluteus, Propriozeptionstraining',
    koos_score: 85,
    notes: 'Typische Überlastungssymptomatik, Trainingsmodifikation empfohlen'
  }
]

// Ärztliche Behandlungen
export const demoMedicalTreatments: DemoMedicalTreatment[] = [
  {
    id: 'medical-1',
    player_id: 'player-3',
    physician_name: 'Dr. med. Thomas Richter',
    hospital_practice: 'Sportklinik München',
    treatment_date: '2024-11-20T15:30:00Z',
    diagnosis: 'Sprunggelenksdistorsion Grad II rechts',
    icd10_code: 'S93.4',
    therapy_recommendation: 'Schonung 2 Wochen, physiotherapeutische Behandlung, Tapeverband',
    prognosis: 'Vollständige Ausheilung in 4-6 Wochen erwartet',
    injury_type: 'Traumatisch',
    severity: 'mittel',
    follow_up_required: true,
    notes: 'MRT zeigt Teilriss Außenbänder, konservative Behandlung ausreichend'
  },
  {
    id: 'medical-2',
    player_id: 'player-4',
    physician_name: 'Dr. med. Lisa Zimmermann',
    hospital_practice: 'Orthopädische Praxis Dr. Zimmermann',
    treatment_date: '2024-11-30T10:00:00Z',
    diagnosis: 'Sehnenscheidenentzündung Handgelenk links',
    icd10_code: 'M65.4',
    therapy_recommendation: 'Lokale Kälteanwendung, antientzündliche Salbe, Ruhigstellung',
    prognosis: 'Schnelle Besserung bei konsequenter Behandlung',
    injury_type: 'Überlastung',
    severity: 'leicht',
    follow_up_required: false,
    notes: 'Vermutlich durch repetitive Schlagbewegungen, präventive Maßnahmen besprechen'
  }
]

// OCR-Verarbeitungsresultate für Demo der Befund-Digitalisierung
export const demoOCRResults: DemoOCRResult[] = [
  {
    id: 'ocr-1',
    document_name: 'MRT_Schulter_Mueller_Max_20241125.pdf',
    processing_date: '2024-11-25T14:20:00Z',
    confidence_score: 94.2,
    extracted_text: 'MAGNETRESONANZTOMOGRAPHIE RECHTE SCHULTER\n\nPatient: Max Müller, geb. 15.03.1995\nUntersuchungsdatum: 25.11.2024\n\nBEFUND:\n- Impingement-Syndrom\n- Verdickung der Bursa subacromialis\n- Keine Ruptur der Rotatorenmanschette\n- Leichte Ergussbildung\n\nBEURTEILUNG:\nSubakromiales Impingement ohne Rotatorenmanschettendefekt',
    status: 'completed',
    document_type: 'mrt',
    key_findings: [
      'Impingement-Syndrom bestätigt',
      'Bursa subacromialis verdickt',
      'Rotatorenmanschette intakt',
      'Leichter Gelenkerguss'
    ]
  },
  {
    id: 'ocr-2',
    document_name: 'Laborbefund_Schmidt_Anna_20241128.pdf',
    processing_date: '2024-11-28T16:45:00Z',
    confidence_score: 98.7,
    extracted_text: 'LABORBEFUND\n\nPatientin: Anna Schmidt, geb. 22.07.1998\nAbnahmedatum: 28.11.2024\n\nENTZÜNDUNGSPARAMETER:\nCRP: 0.8 mg/dl (Norm: <0.5)\nBSG: 12/25 mm\nLeukozyten: 7.2/nl\n\nVITAMIN D:\n25-OH-Vitamin D3: 18 ng/ml (Mangel <20)',
    status: 'completed',
    document_type: 'labor',
    key_findings: [
      'Leicht erhöhtes CRP',
      'Vitamin D-Mangel festgestellt',
      'Leukozyten im Normbereich'
    ]
  }
]

// Demo-Termine für heute und die nächsten Tage
export const demoAppointments = [
  {
    id: 'app-1',
    player_id: 'player-1',
    appointment_date: new Date().toISOString().split('T')[0] + 'T14:00:00Z',
    type: 'physiotherapy',
    status: 'scheduled',
    notes: 'Schulter-Nachbehandlung'
  },
  {
    id: 'app-2',
    player_id: 'player-2',
    appointment_date: new Date().toISOString().split('T')[0] + 'T15:30:00Z',
    type: 'medical',
    status: 'scheduled',
    notes: 'Kontrolluntersuchung Knie'
  },
  {
    id: 'app-3',
    player_id: 'player-3',
    appointment_date: new Date(Date.now() + 24*60*60*1000).toISOString().split('T')[0] + 'T10:00:00Z',
    type: 'performance_test',
    status: 'scheduled',
    notes: 'CMJ Follow-up Test'
  }
]

// Performance Assessment Demo-Daten
export const demoPerformanceAssessments = [
  {
    id: 'perf-1',
    player_id: 'player-1',
    assessment_date: '2024-12-01T12:00:00Z',
    risk_score: 8.5,
    injury_risk: 'hoch',
    recommendations: 'Schulter-Stabilisation verstärken, Belastung reduzieren',
    created_by: 'Athletiktrainer Schmidt'
  },
  {
    id: 'perf-2',
    player_id: 'player-2',
    assessment_date: '2024-12-01T12:15:00Z',
    risk_score: 4.2,
    injury_risk: 'niedrig',
    recommendations: 'Training kann normal fortgesetzt werden',
    created_by: 'Athletiktrainer Schmidt'
  }
]

// Hilfsfunktionen für Demo-Daten
export const getDemoData = () => {
  return {
    players: demoPlayers,
    cmjTests: demoCMJTests,
    physioAssessments: demoPhysioAssessments,
    medicalTreatments: demoMedicalTreatments,
    ocrResults: demoOCRResults,
    appointments: demoAppointments,
    performanceAssessments: demoPerformanceAssessments
  }
}

export const getPlayerById = (id: string): DemoPlayer | undefined => {
  return demoPlayers.find(player => player.id === id)
}

export const getPlayerName = (id: string): string => {
  const player = getPlayerById(id)
  return player ? `${player.first_name} ${player.last_name}` : 'Unbekannter Spieler'
}

export const getDemoStats = () => {
  const today = new Date().toISOString().split('T')[0]
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  
  return {
    totalPlayers: demoPlayers.filter(p => p.is_active).length,
    activeInjuries: 2, // Basierend auf den Demo-Behandlungen
    todayAppointments: demoAppointments.filter(app => 
      app.appointment_date.split('T')[0] === today
    ).length,
    pendingAssessments: demoPhysioAssessments.length,
    thisWeekTests: demoCMJTests.filter(test => 
      test.test_date >= weekAgo
    ).length,
    criticalRiskPlayers: demoPerformanceAssessments.filter(assessment => 
      assessment.risk_score >= 7.0
    ).length
  }
}
